'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('fs'),os=require('os'),path=require('path');
const publisher=require('../proposal-builder/github-publisher.cjs');
test('atomic upload replaces only one proposal tree and does not force push',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'publish-'));fs.writeFileSync(path.join(dir,'index.html'),'<h1>Demo</h1>');fs.writeFileSync(path.join(dir,'proposal.json'),'SECRET');fs.writeFileSync(path.join(dir,'.credential'),'SECRET');
 const calls=[];
 const fetcher=async(url,options)=>{const route=url.replace('https://api.github.com',''),body=options.body?JSON.parse(options.body):null;calls.push({route,method:options.method,body});let data;
 if(route==='/repos/user/proposals')data={default_branch:'main'};
 else if(route.endsWith('/git/ref/heads/main'))data={object:{sha:'head'}};
 else if(route.endsWith('/git/commits/head'))data={tree:{sha:'root-tree'}};
 else if(route.includes('/git/trees/root-tree?'))data={tree:[{path:'public/demo/index.html',sha:publisher.gitBlob(Buffer.from('<h1>Demo</h1>'))},{path:'public/other/index.html',sha:'other'}]};
 else if(route.endsWith('/git/blobs'))data={sha:'marker-blob'};
 else if(route.endsWith('/git/trees'))data={sha:body.base_tree?'new-root':'proposal-tree'};
 else if(route.endsWith('/git/commits'))data={sha:'new-commit'};
 else if(route.endsWith('/git/refs/heads/main'))data={object:{sha:'new-commit'}};
 else throw Error(route);
 return Response.json(data);
 };
 try{
 const result=await publisher.push({repo:'user/proposals',publishFolder:'public'},dir,'demo','publication',()=>{},{token:'test',fetcher});
 assert.equal(result.commit,'new-commit');assert.equal(calls.filter(x=>x.route.endsWith('/git/blobs')).length,1);
 const trees=calls.filter(x=>x.route.endsWith('/git/trees'));assert.deepEqual(trees[1].body,{base_tree:'root-tree',tree:[{path:'public/demo',mode:'040000',type:'tree',sha:'proposal-tree'}]});
 assert.deepEqual(calls.at(-1).body,{sha:'new-commit',force:false});assert.ok(!JSON.stringify(calls).includes('SECRET'));
 }finally{fs.rmSync(dir,{recursive:true});}
});
test('old deployment marker never counts as published',async()=>{
 let count=0;await publisher.waitForDeployment('https://example.com','demo','new',{interval:1,fetcher:async()=>Response.json({publication:++count<3?'old':'new'}),sleep:async()=>{}});assert.equal(count,3);
 await assert.rejects(publisher.waitForDeployment('https://example.com','demo','new',{timeout:5,interval:1,fetcher:async()=>Response.json({publication:'old'})}),/hosting chưa xác nhận/);
});
test('publisher rejects symlinks and missing entrypoint before uploading',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'publish-'));
 try{assert.throws(()=>publisher.collect(dir),/index.html/);fs.writeFileSync(path.join(dir,'index.html'),'Demo');fs.symlinkSync('/etc/hosts',path.join(dir,'escape'));assert.throws(()=>publisher.collect(dir),/symlink/);}finally{fs.rmSync(dir,{recursive:true});}
});
test('GitHub error messages never echo provider body or token',async()=>{
 const api=publisher.githubClient('private-token',async()=>Response.json({message:'private-token'}, {status:401}));await assert.rejects(api('/repos/user/repo'),error=>!error.message.includes('private-token')&&error.message.includes('Token GitHub'));
});
