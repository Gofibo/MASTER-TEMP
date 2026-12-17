#!/usr/bin/env node
'use strict';
// LỆNH SAB
//   node mini-app-builder/tools/sab.cjs build <khách> [--only a,b] [--brand #RRGGBB] [--out tên]
//   node mini-app-builder/tools/sab.cjs check-feature <tính năng>             kiểm tra một tính năng trong thư viện
//   node mini-app-builder/tools/sab.cjs add-feature <thư mục>                 kiểm tra rồi nạp tính năng mới, trạng thái Nháp
//   node mini-app-builder/tools/sab.cjs preview-feature <tính năng>           bản xem thử bằng dữ liệu mẫu
const fs = require('node:fs');
const path = require('node:path');
const { HOME, FEATURES, loadClient, loadFeature, listFeatures, sampleClient, bundle, writeOut, readJson } = require('./build.cjs');
const { checkBundle, checkFeature } = require('./check.cjs');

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
      const target = path.join(HOME, 'dist', draft ? `${out}-xem-thu` : out);
      writeOut(result.files, target);
      console.log(`Đã bấm thử ${report.clicks} lượt trên ${report.pages} trạng thái màn hình, không lỗi.\n${draft ? 'Bản xem thử' : 'Gói'}: ${target}`);
    }
  } else if (command === 'check-feature' && name) {
    const errors = checkFeature(loadFeature(name));
    print('Lỗi:', errors);
    if (errors.length) process.exitCode = 1; else console.log(`Tính năng "${name}" đạt.`);
  } else if (command === 'add-feature' && name) {
    const folder = path.resolve(name), file = path.join(folder, 'feature.json');
    if (!fs.existsSync(file)) throw new Error('Thư mục chưa có feature.json.');
    const { id, version } = readJson(file), feature = loadFeature(id, folder), target = path.join(FEATURES, id);
    if (fs.existsSync(target)) throw new Error(`Thư viện đã có "${id}" bản ${loadFeature(id).manifest.version}. Sửa trực tiếp trong features/${id} rồi tăng số bản.`);
    const missing = ['feature.js', 'sample.json', 'check.cjs'].filter((part) => !fs.existsSync(path.join(folder, part)));
    const errors = missing.length ? missing.map((part) => `Thiếu ${part}.`) : checkFeature(feature);
    if (errors.length) { print('CHƯA NẠP, còn lỗi:', errors); process.exitCode = 1; } else {
      fs.mkdirSync(target);
      for (const part of ['feature.json', 'feature.js', 'feature.css', 'check.cjs', 'sample.json']) if (fs.existsSync(path.join(folder, part))) fs.copyFileSync(path.join(folder, part), path.join(target, part));
      // Tính năng mới luôn vào ở trạng thái Nháp, người dùng duyệt rồi mới được xuất gói.
      fs.writeFileSync(path.join(target, 'feature.json'), fs.readFileSync(file, 'utf8').replace(/("status":\s*)"[^"]*"/, '$1"draft"'));
      console.log(`Đã nạp "${id}" bản ${version}, trạng thái Nháp.`);
    }
  } else if (command === 'preview-feature' && name) {
    const want = new Set(), add = (id) => { if (want.has(id)) return; want.add(id); loadFeature(id).manifest.requires.forEach(add); };
    add(name); loadFeature(name).manifest.uses.filter((id) => listFeatures().includes(id)).forEach(add);
    const list = [...want].map((id) => loadFeature(id)), source = sampleClient(list), result = bundle(source, list), report = checkBundle(result, source);
    if (report.errors.length) { print('CHƯA XUẤT, còn lỗi:', report.errors); process.exitCode = 1; } else {
      const target = path.join(HOME, 'dist', `tinh-nang-${name}-xem-thu`);
      writeOut(result.files, target);
      console.log(`Bản xem thử: ${target}`);
    }
  } else { console.log('Dùng: sab.cjs build <khách> [--only a,b] [--brand #RRGGBB] [--out tên] | check-feature <tính năng> | add-feature <thư mục> | preview-feature <tính năng>'); process.exitCode = 1; }
} catch (error) { console.error(`Lỗi: ${error.message}`); process.exitCode = 1; }
