#!/usr/bin/env node
'use strict';
const path = require('node:path');
const { migrate } = require('../proposal-builder/migrate-workspace.cjs');
const args = process.argv.slice(2);
const to = args.indexOf('--to');
const from = args.indexOf('--from');
if ((from >= 0 && (!args[from + 1] || args[from + 1].startsWith('--'))) || to < 0 || !args[to + 1] || args[to + 1].startsWith('--') || args.some((arg, index) => index !== to + 1 && !(from >= 0 && index === from + 1) && !['--to', '--from', '--dry-run'].includes(arg))) {
  console.error('Dùng: node scripts/migrate-workspace.cjs --to "/đường/dẫn/thư-mục-mới" [--from "<thư mục bản sao lưu>"] [--dry-run]');
  process.exitCode = 1;
} else {
  try {
    const result = migrate(from >= 0 ? path.resolve(args[from + 1]) : path.resolve(__dirname, '..'), args[to + 1], { dryRun: args.includes('--dry-run') });
    console.log(`${result.dryRun ? 'Dự kiến chuyển' : 'Đã chuyển và đối chiếu'} ${result.files} file (${result.bytes} byte).\nThư mục: ${result.destination}`);
    if (result.backup) console.log(`Bản sao lưu: ${result.backup}\nBản gốc được giữ nguyên. Đặt CNV_WORKSPACE_DIR trỏ tới thư mục mới khi chạy Builder.`);
  } catch (error) { console.error(`Không chuyển dữ liệu: ${error.message}`); process.exitCode = 1; }
}
