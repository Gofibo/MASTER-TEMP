#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const workspace = require('../proposal-builder/workspace.cjs');
const system = path.resolve(__dirname, '..');
const [target, ...rest] = process.argv.slice(2);
try {
  if (!target || rest.length) throw new Error('Dùng: node scripts/use-workspace.cjs <đường-dẫn> | --legacy');
  const config = path.join(system, workspace.CONFIG);
  if (target === '--legacy') {
    fs.rmSync(config, { force: true });
    console.log('Đã chọn dữ liệu trong repo. Đóng và mở lại Builder để áp dụng.');
  } else {
    const root = workspace.open(system, target);
    fs.writeFileSync(config + '.tmp', JSON.stringify({ workspace: root.workspace }, null, 2) + '\n');
    fs.renameSync(config + '.tmp', config);
    console.log(`Đã chọn: ${root.workspace}\nĐóng và mở lại Builder để áp dụng. Bản gốc và dữ liệu trong các thư mục khác được giữ nguyên.`);
  }
} catch (error) { console.error(`Không đổi thư mục: ${error.message}`); process.exitCode = 1; }
