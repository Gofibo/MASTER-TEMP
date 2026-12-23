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
 const context={URLSearchParams,crypto:{randomUUID:()=> '33333333-3333-3333-3333-333333333333'},location:{search:'?r=11111111-1111-1111-1111-111111111111',hash:'',href:'https://example.github.io/demo/?r=11111111-1111-1111-1111-111111111111'},matchMedia:()=>({matches:false}),performance:{now:()=>time},Date,fetch:(url,options)=>{if(String(url).includes('/check?'))return Promise.resolve(Response.json({active:true,expiresAt:null}));events.push(JSON.parse(options.body));return Promise.resolve(Response.json({ok:true}));},setInterval:fn=>{interval=fn;return 1;},clearInterval:()=>{},addEventListener:(name,fn)=>listeners[name]=fn,document:{hidden:false,querySelector:()=>({textContent:'Tổng quan'}),querySelectorAll:()=>[frame],createElement:()=>({style:{}}),body:{append(){}}}};
 context.window=context;context.parent=context;context.CNV_TRACKING={endpoint:'https://t',proposal:'demo'};
 vm.runInNewContext(source,context);await new Promise(r=>setTimeout(r,10));assert.equal(events[0].kind,'open');assert.equal(events[0].section,'Tổng quan');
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

test('Phase 4: /check, 410 event blocking, multi-origin CORS, link pruning, and legacy DB migration',async()=>{
 const {DatabaseSync}=await import('node:sqlite');
 const db=new DatabaseSync(':memory:');
 db.exec(fs.readFileSync(new URL('./schema.sql',import.meta.url),'utf8'));
 const DB={
  prepare(sql){
   return{
    bind(...values){
     const stmt=db.prepare(sql);
     return{
      async run(){return stmt.run(...values);},
      async all(){return{results:stmt.all(...values)};},
      async first(){return stmt.get(...values)||null;},
     };
    },
   };
  },
  async batch(statements){return Promise.all(statements.map(x=>x.run()));},
 };
 const pagesOrigin='https://proposal-demo.pages.dev';
 const customOrigin='https://proposal.tenmien.vn';
 const env={SITE_ORIGIN:`${pagesOrigin},${customOrigin}`,ADMIN_TOKEN:'secret',DB};
 const origin='https://tracking.example.com';
 const activeId='aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
 const expiredId='bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';
 const revokedId='cccccccc-cccc-cccc-cccc-cccccccccccc';
 const sessionId='dddddddd-dddd-dddd-dddd-dddddddddddd';
 const futureIso=new Date(Date.now()+86400000*7).toISOString();
 const pastIso=new Date(Date.now()-86400000).toISOString();
 const nowIso=new Date().toISOString();

 try{
  const syncRes=await worker.fetch(new Request(origin+'/links',{
   method:'POST',
   headers:{Authorization:'Bearer secret','Content-Type':'application/json'},
   body:JSON.stringify({links:[
    {id:activeId,proposalId:'demo',name:'Demo',recipient:'A',url:`${customOrigin}/demo-a1b2c3/?r=${activeId}`,createdAt:nowIso,expiresAt:futureIso,revoked:false},
    {id:expiredId,proposalId:'demo',name:'Demo',recipient:'B',url:`${pagesOrigin}/demo-a1b2c3/?r=${expiredId}`,createdAt:nowIso,expiresAt:pastIso,revoked:false},
    {id:revokedId,proposalId:'demo',name:'Demo',recipient:'C',url:`${pagesOrigin}/demo-a1b2c3/?r=${revokedId}`,createdAt:nowIso,expiresAt:null,revoked:true},
   ]}),
  }),env);
  assert.equal(syncRes.status,200);

  // Preflight & multi-origin CORS on /check
  const preflight=await worker.fetch(new Request(origin+'/check?link='+activeId,{method:'OPTIONS',headers:{Origin:customOrigin}}),env);
  assert.equal(preflight.status,204);
  assert.equal(preflight.headers.get('access-control-allow-origin'),customOrigin);

  // Forbidden origin rejected on /check
  const badOrigin=await worker.fetch(new Request(origin+'/check?link='+activeId,{headers:{Origin:'https://evil.example'}}),env);
  assert.equal(badOrigin.status,403);

  // Active link via pages.dev origin
  const cActive=await worker.fetch(new Request(origin+'/check?link='+activeId,{headers:{Origin:pagesOrigin}}),env);
  assert.equal(cActive.status,200);
  assert.equal(cActive.headers.get('access-control-allow-origin'),pagesOrigin);
  assert.deepEqual(await cActive.json(),{active:true,expiresAt:futureIso});

  // Expired link via custom origin
  const cExpired=await worker.fetch(new Request(origin+'/check?link='+expiredId,{headers:{Origin:customOrigin}}),env);
  assert.equal(cExpired.status,200);
  assert.deepEqual(await cExpired.json(),{active:false,reason:'expired',expiresAt:pastIso});

  // Revoked link
  const cRevoked=await worker.fetch(new Request(origin+'/check?link='+revokedId,{headers:{Origin:customOrigin}}),env);
  assert.equal(cRevoked.status,200);
  assert.deepEqual(await cRevoked.json(),{active:false,reason:'revoked',expiresAt:null});

  // POST /events accepts active on both origins, rejects expired & revoked with 410 without inserting
  const postEvent=(link,reqOrigin,seq)=>worker.fetch(new Request(origin+'/events',{
   method:'POST',
   headers:{Origin:reqOrigin,'Content-Type':'text/plain'},
   body:JSON.stringify({link,session:sessionId,seq,kind:'open',proposal:'demo',section:'Tổng quan',seconds:0,depth:0}),
  }),env);
  assert.equal((await postEvent(activeId,pagesOrigin,0)).status,200);
  assert.equal((await postEvent(activeId,customOrigin,1)).status,200);
  assert.equal((await postEvent(expiredId,customOrigin,0)).status,410);
  assert.equal((await postEvent(revokedId,pagesOrigin,0)).status,410);
  assert.equal(db.prepare('SELECT COUNT(*) as c FROM events WHERE link IN (?,?)').get(expiredId,revokedId).c,0);
  assert.equal(db.prepare('SELECT COUNT(*) as c FROM events WHERE link=?').get(activeId).c,2);

  // Mobile API exposes expiresAt and revoked, and pruning removes deleted links
  const pair=await(await worker.fetch(new Request(origin+'/mobile/pair',{method:'POST',headers:{Authorization:'Bearer secret'}}),env)).json();
  const token=new URLSearchParams(new URL(pair.url).hash.slice(1)).get('pair');
  const sess=await worker.fetch(new Request(origin+'/mobile/api/session',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({token})}),env);
  const cookie=sess.headers.get('set-cookie').split(';')[0];

  const list1=await(await worker.fetch(new Request(origin+'/mobile/api/links',{headers:{Cookie:cookie}}),env)).json();
  assert.equal(list1.links.length,3);
  const revRow=list1.links.find(x=>x.id===revokedId);
  assert.equal(revRow.revoked,true);
  assert.equal(revRow.expiresAt,null);
  assert.equal(list1.links.find(x=>x.id===activeId).expiresAt,futureIso);

  // Prune to 1 link
  await worker.fetch(new Request(origin+'/links',{
   method:'POST',
   headers:{Authorization:'Bearer secret','Content-Type':'application/json'},
   body:JSON.stringify({links:[{id:activeId,proposalId:'demo',name:'Demo',recipient:'A',url:`${customOrigin}/demo-a1b2c3/?r=${activeId}`,createdAt:nowIso,expiresAt:futureIso,revoked:false}]}),
  }),env);
  const list2=await(await worker.fetch(new Request(origin+'/mobile/api/links',{headers:{Cookie:cookie}}),env)).json();
  assert.deepEqual(list2.links.map(x=>x.id),[activeId]);

  // Prune empty list clears all links
  await worker.fetch(new Request(origin+'/links',{
   method:'POST',
   headers:{Authorization:'Bearer secret','Content-Type':'application/json'},
   body:JSON.stringify({links:[]}),
  }),env);
  const list3=await(await worker.fetch(new Request(origin+'/mobile/api/links',{headers:{Cookie:cookie}}),env)).json();
  assert.equal(list3.links.length,0);
 }finally{db.close();}

 // Legacy D1 schema without expires_at/revoked migrates cleanly on sync and fails open on /check
 const legacyDb=new DatabaseSync(':memory:');
 legacyDb.exec(`
  CREATE TABLE events (link TEXT, session TEXT, seq INTEGER, proposal TEXT, section TEXT, kind TEXT, seconds INTEGER, depth INTEGER, target TEXT, device TEXT, created TEXT, PRIMARY KEY(link,session,seq));
  CREATE TABLE links (id TEXT PRIMARY KEY, proposal TEXT NOT NULL, name TEXT NOT NULL, recipient TEXT NOT NULL, url TEXT NOT NULL, created TEXT NOT NULL, sent TEXT);
 `);
 const legacyEnv={
  SITE_ORIGIN:pagesOrigin,
  ADMIN_TOKEN:'secret',
  DB:{
   prepare(sql){
    return{
     bind(...values){
      const stmt=legacyDb.prepare(sql);
      return{
       async run(){return stmt.run(...values);},
       async all(){return{results:stmt.all(...values)};},
       async first(){return stmt.get(...values)||null;},
      };
     },
    };
   },
   async batch(statements){return Promise.all(statements.map(x=>x.run()));},
  },
 };
 try{
  const checkBefore=await worker.fetch(new Request(origin+'/check?link='+activeId,{headers:{Origin:pagesOrigin}}),legacyEnv);
  assert.equal(checkBefore.status,200);
  assert.deepEqual(await checkBefore.json(),{active:true,expiresAt:null});
  const syncLegacy=await worker.fetch(new Request(origin+'/links',{
   method:'POST',
   headers:{Authorization:'Bearer secret','Content-Type':'application/json'},
   body:JSON.stringify({links:[{id:revokedId,proposalId:'demo',name:'Demo',recipient:'C',url:`${pagesOrigin}/demo/?r=${revokedId}`,createdAt:nowIso,expiresAt:null,revoked:true}]}),
  }),legacyEnv);
  assert.equal(syncLegacy.status,200);
  const checkAfter=await worker.fetch(new Request(origin+'/check?link='+revokedId,{headers:{Origin:pagesOrigin}}),legacyEnv);
  assert.deepEqual(await checkAfter.json(),{active:false,reason:'revoked',expiresAt:null});
 }finally{legacyDb.close();}
});
