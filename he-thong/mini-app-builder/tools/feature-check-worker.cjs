'use strict';
// Kiểm tra gói trong tiến trình riêng, để một vòng lặp lỗi không giữ treo Builder.
const fs = require('node:fs');
const { createEngine } = require('./build.cjs');
const { createChecker } = require('./check.cjs');
try {
  const input=JSON.parse(fs.readFileSync(0,'utf8'));
  const runtime=createEngine(input.root), checker=createChecker(runtime);
  const result=input.mode==='feature' ? {errors:checker.checkFeature(runtime.loadFeature(input.id,input.folder))} : checker.checkBundle(runtime.bundle(input.source),input.source);
  process.stdout.write(JSON.stringify({...result,errors:result.errors.slice(0,100)}));
} catch(error) {process.stdout.write(JSON.stringify({errors:[error.message]}));}
