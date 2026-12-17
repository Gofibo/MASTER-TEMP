#!/usr/bin/env node
'use strict';
// LỆNH SAB
//   node mini-app-builder/tools/sab.cjs build <khách> [--only a,b] [--brand #RRGGBB] [--out tên]
//   node mini-app-builder/tools/sab.cjs check-feature <tính năng>
const path = require('node:path');
const { HOME, loadClient, loadFeature, bundle, writeOut } = require('./build.cjs');
const { checkBundle, checkManifest } = require('./check.cjs');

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
    const errors = checkManifest(loadFeature(name));
    print('Lỗi:', errors);
    if (errors.length) process.exitCode = 1; else console.log(`Tính năng "${name}" đúng tờ khai.`);
  } else { console.log('Dùng: sab.cjs build <khách> [--only a,b] [--brand #RRGGBB] [--out tên] | check-feature <tính năng>'); process.exitCode = 1; }
} catch (error) { console.error(`Lỗi: ${error.message}`); process.exitCode = 1; }
