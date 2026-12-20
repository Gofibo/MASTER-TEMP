import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.mjs';
import {createRequire} from 'node:module';
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
const require=createRequire(import.meta.url),p=require('../proposal-builder/publishing.cjs');
test('link IDs survive domain changes and public responses omit credentials',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'tracking-'));
 try{p.settings(root,{worker:'https://test.workers.dev',adminToken:'test-secret'});const d=p.link(root,{proposalId:'abc',recipient:'Khách',url:'https://example.github.io/proposals/abc/'});assert.equal(new URL(d.links[0].url).searchParams.get('r'),d.links[0].id);p.sent(root,{id:d.links[0].id});p.settings(root,{worker:'https://test.workers.dev',website:'https://proposal.example.com'});assert.equal(p.read(root).links[0].id,d.links[0].id);assert.ok(p.read(root).links[0].sentAt);assert.equal(p.publicRead(root).settings.adminToken,undefined);assert.equal(p.read(root).settings.adminToken,'test-secret');p.settings(root,{repo:'user/repo',githubToken:'github-secret'});assert.equal(p.publicRead(root).settings.githubToken,undefined);assert.equal(p.publicRead(root).settings.hasGithubToken,true);}finally{fs.rmSync(root,{recursive:true});}
});
test('stats require admin authentication; collector rejects wrong origins',async()=>{
 const env={SITE_ORIGIN:'https://example.github.io',ADMIN_TOKEN:'secret'};
 assert.equal((await worker.fetch(new Request('https://t/stats?link=x'),env)).status,401);
 assert.equal((await worker.fetch(new Request('https://t/events',{method:'POST',headers:{origin:'https://evil.example'},body:'{}'}),env)).status,403);
 assert.equal((await worker.fetch(new Request('https://t/events',{method:'POST',headers:{origin:env.SITE_ORIGIN},body:'{}'}),env)).status,400);
});
test('collector bounds duration and uses idempotent inserts',async()=>{
 let binds,sql;const env={SITE_ORIGIN:'https://example.github.io',DB:{prepare(s){sql=s;return{bind(...args){binds=args;return{async run(){}};}};}}};
 const event={link:'12345678-1234-1234-1234-123456789abc',session:'12345678-1234-1234-1234-123456789def',seq:1,kind:'pulse',proposal:'abc',section:'Báo giá',seconds:999,depth:150};
 const r=await worker.fetch(new Request('https://t/events',{method:'POST',headers:{origin:env.SITE_ORIGIN},body:JSON.stringify(event)}),env);assert.equal(r.status,200);assert.match(sql,/INSERT OR IGNORE/);assert.equal(binds[6],20);assert.equal(binds[7],100);
});

test('real SQL: separate links, duplicate delivery, section totals and date filters',async()=>{
 const {DatabaseSync}=await import('node:sqlite');
 const db=new DatabaseSync(':memory:');
 db.exec(fs.readFileSync(new URL('./schema.sql',import.meta.url),'utf8'));
 const env={SITE_ORIGIN:'https://example.github.io,https://proposal.example.com',ADMIN_TOKEN:'secret',DB:{prepare(sql){return{bind(...values){const stmt=db.prepare(sql);return{async run(){return stmt.run(...values);},async all(){return{results:stmt.all(...values)};},async first(){return stmt.get(...values);}};}};}}};
 const link='11111111-1111-1111-1111-111111111111',other='22222222-2222-2222-2222-222222222222',session='33333333-3333-3333-3333-333333333333';
 const emit=async(e)=>worker.fetch(new Request('https://t/events',{method:'POST',headers:{origin:'https://proposal.example.com'},body:JSON.stringify({link,session,proposal:'demo',section:'Tổng quan',seconds:0,depth:0,...e})}),env);
 try {
  assert.equal((await emit({seq:0,kind:'open'})).status,200);
  await emit({seq:1,kind:'pulse',seconds:15,depth:80});
  await emit({seq:1,kind:'pulse',seconds:15,depth:80});
  await emit({seq:2,kind:'pulse',section:'Báo giá',seconds:10,depth:50});
  await emit({seq:3,kind:'click',target:'Liên hệ Zalo'});
  await emit({link:other,seq:4,kind:'pulse',seconds:20});
  await emit({seq:5,kind:'pulse',seconds:20});
  db.prepare("UPDATE events SET created='2020-01-01T00:00:00.000Z' WHERE seq=5").run();
  const response=await worker.fetch(new Request('https://t/stats?link='+link+'&days=7',{headers:{authorization:'Bearer secret'}}),env);
  assert.equal(response.status,200);const data=await response.json();
  assert.equal(data.summary.views,1);assert.equal(data.summary.seconds,25);assert.equal(data.summary.depth,80);
  assert.equal(data.sessions.length,1);assert.equal(data.sections.find(x=>x.section==='Báo giá').seconds,10);assert.equal(data.clicks[0].count,1);
  assert.equal((await worker.fetch(new Request('https://t/stats?link='+link+'&days=1',{headers:{authorization:'Bearer secret'}}),env)).status,400);
  assert.equal((await emit(null)).status,400);
 } finally {db.close();}
});

test('worker returns a controlled failure when database is unavailable',async()=>{
 const response=await worker.fetch(new Request('https://t/stats?link=11111111-1111-1111-1111-111111111111',{headers:{authorization:'Bearer secret'}}),{ADMIN_TOKEN:'secret'});
 assert.equal(response.status,503);assert.deepEqual(await response.json(),{error:'Tracking database unavailable'});
});

test('browser collector excludes previews and hidden-frame clicks',async()=>{
 const vm=await import('node:vm');const source=fs.readFileSync(new URL('../master/tracking.js',import.meta.url),'utf8');
 const listeners={},events=[];let time=0,interval;
 const frameWindow={};const frame={contentWindow:frameWindow,getClientRects:()=>[]};
 const context={URLSearchParams,crypto:{randomUUID:()=> '33333333-3333-3333-3333-333333333333'},location:{search:'?r=11111111-1111-1111-1111-111111111111',hash:''},matchMedia:()=>({matches:false}),performance:{now:()=>time},Date,fetch:(url,options)=>{events.push(JSON.parse(options.body));return Promise.resolve();},setInterval:fn=>{interval=fn;},addEventListener:(name,fn)=>listeners[name]=fn,document:{hidden:false,querySelector:()=>({textContent:'Tổng quan'}),querySelectorAll:()=>[frame],createElement:()=>({style:{}}),body:{append(){}}}};
 context.window=context;context.parent=context;context.CNV_TRACKING={endpoint:'https://t',proposal:'demo'};
 vm.runInNewContext(source,context);assert.equal(events[0].kind,'open');assert.equal(events[0].section,'Tổng quan');
 listeners.message({source:frameWindow,data:{type:'cnv:tracking',action:'click',target:'Hidden'}});assert.equal(events.length,1);
 frame.getClientRects=()=>[{}];listeners.message({source:frameWindow,data:{type:'cnv:tracking',action:'click',target:'Zalo'}});assert.equal(events[1].target,'Zalo');
 time=15000;interval();assert.equal(events.at(-1).seconds,15);
 context.document.hidden=true;listeners.visibilitychange();time=30000;interval();assert.equal(events.filter(x=>x.seconds>0).length,1);
 const preview={...context,window:{parent:{}},fetch:()=>{throw Error('Preview must never track');}};vm.runInNewContext(source,preview);
});

test('mobile pairing is single use; cookies are scoped, read-only, and revocable',async()=>{
 const {DatabaseSync}=await import('node:sqlite');const db=new DatabaseSync(':memory:');db.exec(fs.readFileSync(new URL('./schema.sql',import.meta.url),'utf8'));
 const DB={prepare(sql){return{bind(...values){const stmt=db.prepare(sql);return{async run(){return stmt.run(...values);},async all(){return{results:stmt.all(...values)};},async first(){return stmt.get(...values)||null;}};}};},async batch(statements){return Promise.all(statements.map(x=>x.run()));}};
 const env={SITE_ORIGIN:'https://proposal.example.com',ADMIN_TOKEN:'secret',DB};
 const origin='https://tracking.example.com';
 const req=(route,method='GET',body,cookie,authorized=false)=>new Request(origin+route,{method,headers:{...(method==='POST'?{Origin:origin,'Content-Type':'application/json'}:{}),...(cookie?{Cookie:cookie}:{}),...(authorized?{Authorization:'Bearer secret'}:{})},body:body?JSON.stringify(body):undefined});
 try{
  assert.equal((await worker.fetch(req('/mobile/pair','POST',{}),env)).status,401);
  const pair=await(await worker.fetch(req('/mobile/pair','POST',{},null,true),env)).json();const token=new URLSearchParams(new URL(pair.url).hash.slice(1)).get('pair');
  const response=await worker.fetch(req('/mobile/api/session','POST',{token}),env);assert.equal(response.status,200);const setCookie=response.headers.get('set-cookie');assert.match(setCookie,/Secure; HttpOnly; SameSite=Strict/);const cookie=setCookie.split(';')[0];
  assert.equal((await worker.fetch(req('/mobile/api/session','POST',{token}),env)).status,401);
  const link={id:'11111111-1111-1111-1111-111111111111',proposalId:'demo',name:'Demo',recipient:'Khách A',url:'https://proposal.example.com/demo/',createdAt:new Date().toISOString()};
  assert.equal((await worker.fetch(req('/links','POST',{links:[link]},null,true),env)).status,200);
  assert.equal((await worker.fetch(req('/mobile/api/links'),env)).status,401);
  const list=await(await worker.fetch(req('/mobile/api/links','GET',null,cookie),env)).json();assert.equal(list.links[0].recipient,'Khách A');
  assert.equal((await worker.fetch(req('/links','POST',{links:[link]},cookie),env)).status,401);
  assert.equal((await worker.fetch(req('/mobile/api/stats?link=11111111-1111-1111-1111-111111111111','GET',null,cookie),env)).status,200);
  assert.equal((await worker.fetch(new Request(origin+'/mobile/api/logout',{method:'POST',headers:{Origin:'https://evil.example',Cookie:cookie}}),env)).status,403);
  assert.equal((await worker.fetch(req('/mobile/api/logout','POST',{},cookie),env)).status,200);
  assert.equal((await worker.fetch(req('/mobile/api/links','GET',null,cookie),env)).status,401);
  const pair2=await(await worker.fetch(req('/mobile/pair','POST',{},null,true),env)).json();db.prepare('UPDATE mobile_pairs SET expires=0').run();const token2=new URLSearchParams(new URL(pair2.url).hash.slice(1)).get('pair');
  assert.equal((await worker.fetch(req('/mobile/api/session','POST',{token:token2}),env)).status,401);
  const p3=await(await worker.fetch(req('/mobile/pair','POST',{},null,true),env)).json();const t3=new URLSearchParams(new URL(p3.url).hash.slice(1)).get('pair');const r3=await worker.fetch(req('/mobile/api/session','POST',{token:t3}),env);const c3=r3.headers.get('set-cookie').split(';')[0];
  assert.equal((await worker.fetch(req('/mobile/revoke','POST',{}),env)).status,401);assert.equal((await worker.fetch(req('/mobile/revoke','POST',{},null,true),env)).status,200);assert.equal((await worker.fetch(req('/mobile/api/links','GET',null,c3),env)).status,401);
 }finally{db.close();}
});
