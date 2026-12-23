#!/usr/bin/env node
// KHỞI TẠO NHANH TÍNH NĂNG SAB: sinh đủ 4 file chuẩn (feature.json, screen.js, data.sample.json, styles.css) rồi tự kiểm tra.
// Cách dùng: node scripts/new-feature.mjs <ma-tinh-nang> --name "Tên hiển thị" [--slot home.block,tab] [--requires products]
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import workspace from '../proposal-builder/workspace.cjs';
import miniFeatures from '../proposal-builder/mini-features.cjs';

const system = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = workspace.fromEnvironment(system);

const args = process.argv.slice(2);
const id = args[0] && !args[0].startsWith('--') ? args[0] : '';
function readFlag(names) {
  for (const name of names) {
    const idx = args.indexOf(`--${name}`);
    if (idx >= 0 && args[idx + 1] && !args[idx + 1].startsWith('--')) return args[idx + 1];
  }
  return undefined;
}
const name = readFlag(['name']);
const slots = readFlag(['slot', 'slots']);
const requires = readFlag(['requires']);
const skipCheck = args.includes('--no-check');

if (!id || !name) {
  console.error('Cách dùng: node scripts/new-feature.mjs <ma-tinh-nang> --name "Tên hiển thị" [--slot home.shortcut,home.block] [--requires products]');
  process.exitCode = 2;
} else {
  try {
    const bundle = miniFeatures.starterBundle(root, { id, name, slots, requires });
    const featuresDir = workspace.file(root, 'mini-app-builder', 'features');
    const targetDir = path.join(featuresDir, bundle.id);
    if (fs.existsSync(targetDir)) {
      console.error(`Lỗi: Tính năng "${bundle.id}" đã tồn tại tại ${targetDir}.`);
      process.exitCode = 1;
    } else {
      fs.mkdirSync(targetDir, { recursive: true });
      try {
        for (const file of bundle.files) {
          fs.writeFileSync(path.join(targetDir, file.path), file.content, { encoding: 'utf8', flag: 'wx' });
        }
      } catch (writeError) {
        fs.rmSync(targetDir, { recursive: true, force: true });
        throw writeError;
      }
      const relDir = path.relative(typeof root === 'string' ? root : root.workspace, targetDir);
      console.log(`Đã tạo tính năng "${bundle.name}" (${bundle.id}) tại ${relDir}/`);
      console.log(`Các file: ${bundle.files.map((f) => f.path).join(', ')}`);

      if (!skipCheck) {
        const check = spawnSync(process.execPath, [path.join(system, 'mini-app-builder/tools/sab.cjs'), 'check-feature', bundle.id], {
          encoding: 'utf8',
          env: process.env,
        });
        if (check.stdout) process.stdout.write(check.stdout);
        if (check.stderr) process.stderr.write(check.stderr);
        if (check.status !== 0) {
          process.exitCode = check.status || 1;
        }
      }
      if (!process.exitCode) {
        console.log(`Xem thử trong Builder: /tinh-nang/${bundle.id}/`);
        console.log(`Hoặc chạy lệnh: node mini-app-builder/tools/sab.cjs preview-feature ${bundle.id}`);
      }
    }
  } catch (error) {
    console.error(`Lỗi: ${error.message}`);
    process.exitCode = 1;
  }
}
