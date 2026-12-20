import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.mjs';
import {createRequire} from 'node:module';
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
const require=createRequire(import.meta.url),p=require('../proposal-builder/publishing.cjs');
test('link IDs survive domain changes and public responses omit credentials',()=>{
 const root=fs.mkdtempSync(path.join(os.tmpdir(),'tracking-'));
 try{p.settings(root,{worker:'https://test.workers.dev',adminToken:'test-secret'});const d=p.link(root,{proposalId:'abc',recipient:'Khách',url:'https://example.github.io/proposals/abc/'});assert.equal(new URL(d.links[0].url).searchParams.get('r'),d.links[0].id);p.sent(root,{id:d.links[0].id});p.settings(root,{worker:'https://test.workers.dev',website:'https://proposal.example.com'});assert.equal(p.read(root).links[0].id,d.links[0].id);assert.ok(p.read(root).links[0].sentAt);assert.equal(p.publicRead(root).settings.adminToken,undefined);assert.equal(p.read(root).settings.adminToken,'test-secret');}finally{fs.rmSync(root,{recursive:true});}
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
