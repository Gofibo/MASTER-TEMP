// Kiểm tra máy đã đủ đồ nghề để dùng bộ skill chưa (Windows / macOS / Linux).
//   node doctor.js
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const ok = (m) => console.log('  ✔ ' + m), bad = (m) => { console.log('  ✘ ' + m); fail++; };
let fail = 0;
console.log('Máy:', process.platform, process.arch, '| Node', process.version);

const major = +process.versions.node.split('.')[0];
major >= 18 ? ok('Node >= 18') : bad('Cần Node 18 trở lên (tải tại nodejs.org)');

try { const { edgePath } = require('./_edge'); ok('Trình duyệt: ' + edgePath()); }
catch (e) { bad(e.message); }

const tryCmd = (c) => { try { execSync(c, { stdio: 'ignore' }); return true } catch { return false } };
if (process.platform === 'win32') tryCmd('powershell -NoProfile -Command "exit 0"') ? ok('PowerShell (resize ảnh)') : bad('Không có PowerShell – không resize được ảnh');
else if (process.platform === 'darwin') tryCmd('sips --help') ? ok('sips có sẵn trên macOS (resize ảnh)') : bad('Không thấy lệnh sips');
else tryCmd('convert -version') ? ok('ImageMagick (resize ảnh)') : bad('Cài ImageMagick để resize ảnh: sudo apt install imagemagick');

const root = path.resolve(__dirname, '..');
for (const t of ['chung', 'daily']) fs.existsSync(path.join(root, 'templates', t, 'index.html')) ? ok('Khuôn templates/' + t) : bad('Thiếu templates/' + t);

try {
  const code = execSync(`node "${path.join(__dirname, 'syntax-check.js')}" "${path.join(root, 'templates', 'chung')}"`).toString().trim();
  code.includes('SYNTAX_OK') ? ok('Chạy thử syntax-check trên khuôn Chung: SYNTAX_OK') : bad('syntax-check lỗi: ' + code);
} catch (e) { bad('syntax-check không chạy được'); }

console.log(fail ? `\nCòn ${fail} mục cần xử lý.` : '\nSẵn sàng. Dựng dự án mới: node scripts/new-project.js --help');
process.exitCode = fail ? 1 : 0;
