'use strict';
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const assert=require('node:assert/strict');
const {importLibrary}=require('../proposal-builder/import-library.cjs');
const packageDir=path.resolve(__dirname,'../customers/demo-shop');
const scratch=fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()),'mini-app-import-'));
try{
  fs.mkdirSync(path.join(scratch,'library','sections'),{recursive:true});
  function files(dir,prefix=''){
    return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(path.join(dir,e.name),prefix+e.name+'/'):[{path:prefix+e.name,data:fs.readFileSync(path.join(dir,e.name)).toString('base64')}]);
  }
  const result=importLibrary(scratch,{kind:'section',name:'Mini App Demo Shop',version:'1.0.0',scope:'customer-specific',customer:'Demo Shop',html:'index.html',printSrc:'print.html',files:files(packageDir)});
  assert.equal(result.id,'mini-app-demo-shop');
  assert.ok(fs.existsSync(path.join(scratch,result.path,'index.html')));
  assert.ok(fs.existsSync(path.join(scratch,result.path,'print.html')));
  process.stdout.write('Import Section customer-specific: OK\n');
}finally{
  const base=path.resolve(fs.realpathSync(os.tmpdir()))+path.sep;
  if(!path.resolve(scratch).startsWith(base)||!path.basename(scratch).startsWith('mini-app-import-'))throw new Error('Đường dẫn dọn dẹp không an toàn');
  fs.rmSync(scratch,{recursive:true,force:true});
}
