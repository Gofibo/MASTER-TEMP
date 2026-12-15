// Kiểm tra cú pháp JS trong index.html (gộp các thẻ <script> không có thuộc tính rồi node --check).
//   node syntax-check.js <thư mục dự án | đường dẫn index.html>
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

let p = process.argv[2] || '.';
if (fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
const html = fs.readFileSync(p, 'utf8');
const code = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n;\n');
const tmp = path.join(os.tmpdir(), `zmd-chk-${process.pid}.js`);
fs.writeFileSync(tmp, code);
try {
  execFileSync(process.execPath, ['--check', tmp], { stdio: ['ignore', 'pipe', 'pipe'] });
  console.log('SYNTAX_OK');
} catch (e) {
  console.log('SYNTAX_ERROR\n' + e.stderr.toString());
  process.exitCode = 1;
} finally { fs.unlinkSync(tmp); }
