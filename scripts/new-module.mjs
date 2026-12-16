#!/usr/bin/env node
// TẠO MODULE TRỐNG từ khung mẫu, tự cấp mã. Cách thường dùng là nhập bằng Proposal Builder.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import library from '../proposal-builder/library.cjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [type, flag, name] = process.argv.slice(2);
const allowed = ['POS', 'CDP', 'CRM', 'FLOW'];

if (!allowed.includes(type) || flag !== '--name' || !name?.trim()) {
  console.error(`Cách dùng: node scripts/new-module.mjs <${allowed.join('|')}> --name "Tên module"`);
  process.exitCode = 2;
} else {
  const template = path.join(root, 'proposal-builder', 'templates', 'modules', type === 'FLOW' ? 'flow' : 'section');
  const id = library.nextId(root, type, true);
  const destination = path.join(library.baseOf(root, type), id);
  fs.mkdirSync(destination);
  for (const file of fs.readdirSync(template)) {
    if (file.endsWith('.md')) continue;
    const text = fs.readFileSync(path.join(template, file), 'utf8').replaceAll('__NAME__', name.trim()).replaceAll('__ID__', id.toLowerCase()).replaceAll('__SLUG__', id.toLowerCase());
    fs.writeFileSync(path.join(destination, file), text, { flag: 'wx' });
  }
  library.writeJson(path.join(destination, 'module.json'), { id, name: name.trim(), version: '1.0.0', status: 'draft', description: '', tags: [], ...(type === 'FLOW' ? { type: 'Mobile Journey' } : {}), html: type === 'FLOW' ? 'flow.html' : 'index.html' });
  console.log(`Đã tạo ${id} ở ${path.relative(root, destination)}. Sửa nội dung rồi chạy node scripts/validate-library.mjs.`);
}
