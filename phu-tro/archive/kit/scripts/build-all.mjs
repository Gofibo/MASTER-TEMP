// Dựng tất cả khách: node scripts/build-all.mjs  (dùng làm Build command trên Cloudflare Pages)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
fs.rmSync(path.join(ROOT, 'dist'), { recursive: true, force: true });
for (const d of fs.readdirSync(path.join(ROOT, 'clients'))) {
  if (!fs.existsSync(path.join(ROOT, 'clients', d, 'client.json'))) continue;
  execFileSync('node', [path.join(ROOT, 'scripts/build.mjs'), d], { stdio: 'inherit' });
}
// Trang gốc: không lộ danh sách proposal, chặn công cụ tìm kiếm
fs.mkdirSync(path.join(ROOT, 'dist'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'dist/index.html'), '<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>CNVCDP</title>');
fs.writeFileSync(path.join(ROOT, 'dist/robots.txt'), 'User-agent: *\nDisallow: /\n');
