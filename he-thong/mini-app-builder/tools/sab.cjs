#!/usr/bin/env node
'use strict';
// LỆNH SAB
//   node mini-app-builder/tools/sab.cjs build <khách> [--only a,b] [--brand #RRGGBB] [--out tên]
//   node mini-app-builder/tools/sab.cjs check-feature <tính năng>             kiểm tra một tính năng trong thư viện
//   node mini-app-builder/tools/sab.cjs add-feature <thư mục>                 kiểm tra rồi nạp tính năng mới, trạng thái Nháp
//   node mini-app-builder/tools/sab.cjs preview-feature <tính năng>           bản xem thử bằng dữ liệu mẫu
const fs = require('node:fs');
const path = require('node:path');
const { context, DIST, loadClient, loadFeature, listFeatures, sampleClient, bundle, writeOut, readJson } = require('./build.cjs');
const { checkBundle } = require('./check.cjs');

const [command, name, ...rest] = process.argv.slice(2);
const flag = (key) => { const at = rest.indexOf(`--${key}`); return at < 0 ? undefined : rest[at + 1]; };
const print = (title, list) => { if (list.length) console.log(`${title}\n${list.map((text) => `  - ${text}`).join('\n')}`); };

try {
  if (command === 'build' && name) {
    const only = flag('only')?.split(',').filter(Boolean), out = flag('out') || name;
    if (!/^[a-z0-9-]+$/.test(out)) throw new Error('Tên thư mục xuất chỉ gồm chữ thường không dấu, số và gạch ngang.');
    const source = loadClient(name, { only, brand: flag('brand') });
    const result = bundle(source), report = checkBundle(result, source);
    print('Cần để ý:', report.warnings);
    if (report.errors.length) { print('CHƯA XUẤT, còn lỗi:', report.errors); process.exitCode = 1; } else {
      // Còn tính năng Nháp thì chỉ là bản xem thử, không phải gói để giao.
      const draft = result.list.some(({ manifest }) => manifest.status !== 'approved');
      const target = path.join(DIST, draft ? `${out}-xem-thu` : out);
      writeOut(result.files, target);
      console.log(`Đã bấm thử ${report.clicks} lượt trên ${report.pages} trạng thái màn hình, không lỗi.\n${draft ? 'Bản xem thử' : 'Gói'}: ${target}`);
    }
  } else if (command === 'check-feature' && name) {
    const errors = require('../../proposal-builder/mini-features.cjs').check(context,{id:name}).errors;
    print('Lỗi:', errors);
    if (errors.length) process.exitCode = 1; else console.log(`Tính năng "${name}" đạt.`);
  } else if (['add-feature','update-feature'].includes(command) && name) {
    const manager=require('../../proposal-builder/mini-features.cjs');
    const folder=path.resolve(name), manifest=readJson(path.join(folder,'feature.json'));
    const files=fs.readdirSync(folder).filter((file)=>!file.startsWith('.')).map((file)=>({path:file,data:fs.readFileSync(path.join(folder,file)).toString('base64')}));
    const result=manager.checked(context,{id:command==='update-feature'?manifest.id:undefined,files});
    if(result.errors.length) {print('CHƯA NẠP, còn lỗi:',result.errors);process.exitCode=1;}
    else {const saved=manager.save(context,{token:result.token});console.log(`Đã nạp "${saved.id}" bản ${saved.version}, trạng thái Nháp.`);}
  } else if (command === 'approve-feature' && name && rest[0]) {
    const saved=require('../../proposal-builder/mini-features.cjs').approve(context,{id:name,version:rest[0]});
    console.log(`Đã duyệt ${saved.id} · ${saved.version}.`);
  } else if (command === 'preview-feature' && name) {
    const want = new Set(), add = (id) => { if (want.has(id)) return; want.add(id); loadFeature(id).manifest.requires.forEach(add); };
    add(name); loadFeature(name).manifest.uses.filter((id) => listFeatures().includes(id)).forEach(add);
    const list = [...want].map((id) => loadFeature(id)), source = sampleClient(list), result = bundle(source, list), report = checkBundle(result, source);
    if (report.errors.length) { print('CHƯA XUẤT, còn lỗi:', report.errors); process.exitCode = 1; } else {
      const target = path.join(DIST, `tinh-nang-${name}-xem-thu`);
      writeOut(result.files, target);
      console.log(`Bản xem thử: ${target}`);
    }
  } else { console.log('Dùng: sab.cjs build <khách> [--only a,b] [--brand #RRGGBB] [--out tên] | check-feature <tính năng> | add-feature <thư mục> | update-feature <thư mục> | approve-feature <mã> <phiên bản> | preview-feature <tính năng>'); process.exitCode = 1; }
} catch (error) { console.error(`Lỗi: ${error.message}`); process.exitCode = 1; }
