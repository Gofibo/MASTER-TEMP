'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {createService}=require('../proposal-builder/setup-service.cjs');
const cf=require('../proposal-builder/cloudflare-setup.cjs');
const pub=require('../proposal-builder/publishing.cjs');
const {UserError}=require('../proposal-builder/library.cjs');
const sampleSecret='DO-NOT-EXPOSE-PRIVATE-CREDENTIAL';
function harness(t,{failOnce='',verifyFailOnce=false}={}){
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'setup-test-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 const calls=[],resources={repos:new Map(),pages:new Map(),databases:[]};let failed=false;
 const fetcher=async(url,options={})=>{
  const method=options.method||'GET',body=options.body instanceof FormData?options.body:options.body?JSON.parse(options.body):undefined;calls.push({url,method,body});
  const ok=result=>Response.json(url.startsWith('https://api.cloudflare.com')?{success:true,result}:result);
  const missing=()=>Response.json({message:'Not found'},{status:404});
  if(url==='https://api.github.com/user')return ok({login:'newuser'});
  if(url.includes('/accounts?'))return ok([{id:'accountA',name:'My Cloudflare'}]);
  if(url.endsWith('/pages/projects')&&method==='GET')return ok([...resources.pages.values()]);
  if(url.includes('/d1/database?'))return ok(resources.databases);
  if(url.endsWith('/workers/scripts')&&method==='GET')return ok([]);
  if(url.startsWith('https://api.github.com/repos/newuser/')&&method==='GET'&&!url.includes('/git/')&&!url.includes('/actions/')&&!url.includes('/contents/'))return resources.repos.has(url)?ok(resources.repos.get(url)):missing();
  if(url==='https://api.github.com/user/repos'&&method==='POST'){const result={full_name:'newuser/'+body.name,description:body.description,default_branch:'main'};resources.repos.set('https://api.github.com/repos/'+result.full_name,result);return ok(result);}
  if(url.match(/\/pages\/projects\/[^/]+$/)&&method==='GET'){const name=url.split('/').at(-1);return resources.pages.has(name)?ok(resources.pages.get(name)):missing();}
  if(url.endsWith('/pages/projects')&&method==='POST'){const result={name:body.name,subdomain:body.name+'.pages.dev'};resources.pages.set(body.name,result);return ok(result);}
  if(url.endsWith('/d1/database')&&method==='POST'){if(failOnce==='database'&&!failed){failed=true;return Response.json({success:false,errors:[{code:10000}]},{status:403});}const d={uuid:'databaseA',name:body.name};resources.databases.push(d);return ok(d);}
  if(url.includes('/query'))return ok([{success:true,results:[]}]);
  if(url.endsWith('/workers/subdomain'))return ok({subdomain:'newuser'});
  if(url.match(/\/workers\/scripts\/[^/]+$/)&&method==='PUT')return ok({id:'worker'});
  if(url.includes('/workers/scripts/')&&url.endsWith('/subdomain'))return ok({enabled:true});
  if(url.endsWith('/actions/permissions'))return ok({enabled:true});
  if(url.includes('/contents/'))return missing();
  if(url.includes('/git/ref/heads/'))return ok({object:{sha:'head'}});
  if(url.endsWith('/git/commits/head'))return ok({tree:{sha:'tree'}});
  if(url.endsWith('/git/trees'))return ok({sha:'nextTree'});
  if(url.endsWith('/git/commits'))return ok({sha:'nextCommit'});
  if(url.includes('/git/refs/heads/'))return ok({object:{sha:'nextCommit'}});
  if(url.endsWith('/health'))return Response.json({ok:true});
  if(url.endsWith('/events'))return Response.json({ok:true});
  if(url.includes('/stats?'))return Response.json({summary:{views:1}});
  throw Error('Unhandled mock endpoint '+url);
 };
 let verificationFailed=false;
 const service=createService({fetcher,wait:async()=>{if(verifyFailOnce&&!verificationFailed){verificationFailed=true;throw new UserError('Hosting chưa sẵn sàng, thử lại.',504);}},auth:{existingToken:async()=>sampleSecret,status:()=>({phase:'idle'}),secret:async(repo,name,value,token)=>{assert.equal(value,sampleSecret);assert.equal(token,sampleSecret);}}});
 return {root,service,calls,resources};
}
async function connected(h){await h.service.githubToken(h.root,sampleSecret);await h.service.choose(h.root,{repoMode:'create',repoName:'proposals'});await h.service.cloudToken(h.root,{token:sampleSecret});}
async function finished(h){for(let i=0;i<100;i++){const s=h.service.status(h.root);if(s.phase!=='running')return s;await new Promise(r=>setTimeout(r,5));}throw Error('Setup did not settle');}
test('fresh user completes all real orchestration steps, with no credentials in status/workflow',async t=>{
 const h=harness(t);await connected(h);h.service.start(h.root);const s=await finished(h);assert.equal(s.phase,'ready');assert.deepEqual(s.completed,['repo','hosting','database','tracking','pipeline','verify']);assert.ok(!JSON.stringify(s).includes(sampleSecret));assert.equal(pub.read(h.root).settings.repo,'newuser/proposals');assert.equal(pub.publicRead(h.root).settings.githubToken,undefined);
 const commitTrees=h.calls.filter(x=>x.method==='POST'&&x.url.endsWith('/git/trees'));const contents=JSON.stringify(commitTrees.map(x=>x.body));assert.ok(contents.includes('secrets.PROPOSAL_CLOUDFLARE_'));assert.ok(!contents.includes(sampleSecret));assert.ok(h.calls.some(x=>x.url.endsWith('/query')&&x.body.sql==='DELETE FROM events WHERE link=?'));
 const before=h.calls.length;h.service.start(h.root);assert.equal(h.calls.length,before);
});
test('missing Cloudflare permission is actionable and resume does not duplicate prior resources',async t=>{
 const h=harness(t,{failOnce:'database'});await connected(h);h.service.start(h.root);let s=await finished(h);assert.equal(s.phase,'error');assert.equal(s.failedStep,'database');assert.match(s.message,/D1: Edit/);assert.equal(h.resources.repos.size,1);assert.equal(h.resources.pages.size,1);
 // A new token for the same account may repair permissions without losing checkpoints.
 await h.service.cloudToken(h.root,{token:sampleSecret});h.service.start(h.root);s=await finished(h);assert.equal(s.phase,'ready');assert.equal(h.resources.repos.size,1);assert.equal(h.resources.pages.size,1);assert.equal(h.resources.databases.length,1);
 assert.equal(h.calls.filter(x=>x.url.endsWith('/user/repos')&&x.method==='POST').length,1);
});
test('state survives restart, enforces dependency order, and preserves existing publishing setup',async t=>{
 const h=harness(t);await assert.rejects(Promise.resolve().then(()=>h.service.start(h.root)),/kết nối GitHub/);assert.throws(()=>h.service.step(h.root,{step:3}),/Kết nối GitHub/);
 pub.settings(h.root,{repo:'owner/existing',website:'https://existing.example',worker:'https://tracking.example',adminToken:'old-secret'});await connected(h);assert.equal(pub.read(h.root).settings.repo,'owner/existing');assert.throws(()=>h.service.start(h.root),/Xác nhận/);
 const s=h.service.read(h.root);s.phase='running';s.completed=['repo'];h.service.write(h.root,s);const next=createService();assert.equal(next.status(h.root).phase,'paused');assert.equal(next.status(h.root).completed[0],'repo');assert.ok(!JSON.stringify(next.status(h.root)).includes(sampleSecret));
});
test('Cloudflare template requests documented scoped permissions; payload includes installable mobile',async()=>{
 const url=new URL(cf.tokenURL());const groups=JSON.parse(url.searchParams.get('permissionGroupKeys'));assert.deepEqual(groups.map(x=>x.key),['account_settings','page','workers_scripts','d1']);assert.ok(!groups.some(x=>/billing|dns/.test(x.key)));
 const body=cf.workerParts({databaseId:'id'},'private-admin','https://example.com');const metadata=JSON.parse(await body.get('metadata').text());assert.equal(metadata.bindings.find(x=>x.name==='DB').id,'id');const assets=await body.get('embedded-assets.mjs').text();assert.ok(assets.includes('manifest.webmanifest'));assert.ok(assets.includes('icon-512.png'));assert.ok(!assets.includes('private-admin'));assert.ok(body.has('mobile-api.mjs'));
});

test('retry after a failed deployment generates a new marker and retriggers publishing',async t=>{
 const h=harness(t,{verifyFailOnce:true});await connected(h);h.service.start(h.root);let s=await finished(h);assert.equal(s.phase,'error');assert.equal(s.failedStep,'verify');const first=h.service.read(h.root).resources.checkMarker;h.service.start(h.root);s=await finished(h);assert.equal(s.phase,'ready');assert.notEqual(h.service.read(h.root).resources.checkMarker,first);assert.equal(h.resources.repos.size,1);assert.equal(h.resources.pages.size,1);assert.equal(h.calls.filter(x=>x.url.endsWith('/git/commits')&&x.method==='POST').length,2);
});

test('disconnect clears only local connections, preserves proposals and links, and requires fresh login after restart',async t=>{
 const h=harness(t);await connected(h);h.service.start(h.root);await finished(h);
 const dir=path.join(h.root,'proposals','customer');fs.mkdirSync(dir,{recursive:true});
 const bytes=Buffer.from('{"name":"Customer","sections":["overview"]}');fs.writeFileSync(path.join(dir,'proposal.json'),bytes);
 pub.link(h.root,{proposalId:'customer',recipient:'Client',url:'https://original.example/customer/'});
 const links=pub.read(h.root).links,oldId=h.service.status(h.root).id,calls=h.calls.length;
 const login=path.join(h.root,'.proposal-github-login');fs.mkdirSync(login);fs.writeFileSync(path.join(login,'hosts.yml'),sampleSecret);
 // Use the real local auth cleanup, not a mock of the reset being tested.
 const service=createService();
 await assert.rejects(service.reset(h.root,{}),/Xác nhận/);assert.equal(pub.read(h.root).settings.repo,'newuser/proposals');
 const state=await service.reset(h.root,{confirm:true});assert.equal(state.step,0);assert.equal(state.configured,false);assert.equal(state.finished,false);assert.deepEqual(state.completed,[]);assert.equal(state.github.connected,false);assert.equal(state.cloudflare.connected,false);assert.notEqual(state.id,oldId);
 assert.deepEqual(pub.read(h.root),{settings:{},links});assert.deepEqual(fs.readFileSync(path.join(dir,'proposal.json')),bytes);assert.equal(fs.existsSync(login),false);assert.equal(h.calls.length,calls);
 for(const file of ['.proposal-publishing.json','.proposal-setup.json'])assert.ok(!fs.readFileSync(path.join(h.root,file),'utf8').includes(sampleSecret));
 const restarted=createService({auth:{existingToken:async()=>sampleSecret}});assert.deepEqual(await restarted.detectGithub(h.root),{available:false});await assert.rejects(restarted.useGithub(h.root),/đăng nhập tài khoản/);
});

test('reset refuses active provisioning and does not erase its credentials or checkpoints',async t=>{
 const h=harness(t);await connected(h);h.service.start(h.root);
 await assert.rejects(h.service.reset(h.root,{confirm:true}),/Đang tạo website/);
 assert.equal(h.service.read(h.root).github.token,sampleSecret);assert.equal((await finished(h)).phase,'ready');
});

test('an in-flight GitHub validation cannot reconnect after reset',async t=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'setup-reset-race-'));t.after(()=>fs.rmSync(root,{recursive:true,force:true}));
 let release;const pending=new Promise(resolve=>{release=resolve;});
 const service=createService({fetcher:async()=>{await pending;return Response.json({login:'olduser'});}});
 const before=service.githubToken(root,sampleSecret);await service.reset(root,{confirm:true});release();await assert.rejects(before,/đã được hủy/);
 assert.equal(service.status(root).github.connected,false);assert.equal(service.status(root).step,0);
});
