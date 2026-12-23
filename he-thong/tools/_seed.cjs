'use strict';
// Trợ giúp cho kiểm thử: dựng lại "bộ cài đầy đủ" từ repo.
// Repo tách làm hai: he-thong/ (code + mẫu) và workspace/ (thư viện, tính năng, knowledge, hướng dẫn AI).
// Bộ cài thật gộp cả hai vào một thư mục hệ thống, nên kiểm thử cũng phải gộp như vậy.
const fs = require('node:fs');
const path = require('node:path');
const system = path.resolve(__dirname, '..');
const workspace = path.resolve(system, '..', 'workspace');
// [thư mục trong workspace/, đường dẫn tương ứng trong bộ cài]
const SEEDS = [
  ['library/sections', 'library/sections'],
  ['library/loyalty-flows', 'library/loyalty-flows'],
  ['library/module-codes.json', 'library/module-codes.json'],
  ['library/mini-app-features', 'mini-app-builder/features'],
  ['knowledge', 'knowledge'],
  ['huong-dan-ai', 'huong-dan-ai'],
];
const merge = (from, to) => { if (fs.existsSync(from)) fs.cpSync(from, to, { recursive: true, force: true }); };
// Chép một mục của bộ cài (ví dụ 'library/sections') vào `target`, gộp cả phần nằm ở workspace/.
function copyItem(item, target) {
  merge(path.join(system, item), path.join(target, item));
  for (const [from, to] of SEEDS) if (to === item || to.startsWith(item + '/')) merge(path.join(workspace, from), path.join(target, to));
}
module.exports = { system, workspace, SEEDS, copyItem };

// Bộ cài đầy đủ trong thư mục tạm (dùng cho kiểm thử cần "hệ thống" thật để migrate sang workspace). Dựng một lần mỗi tiến trình.
const os = require('node:os');
let installedDir = null;
function installedSystem() {
  if (installedDir) return installedDir;
  installedDir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'cnv-installed-')));
  const skip = new Set(['docs', 'desktop-app', 'node_modules']);
  for (const name of fs.readdirSync(system)) if (!skip.has(name)) fs.cpSync(path.join(system, name), path.join(installedDir, name), { recursive: true });
  fs.mkdirSync(path.join(installedDir, 'docs'));
  for (const name of fs.readdirSync(path.join(system, 'docs'))) if (name.endsWith('.md')) fs.copyFileSync(path.join(system, 'docs', name), path.join(installedDir, 'docs', name));
  for (const [from, to] of SEEDS) merge(path.join(workspace, from), path.join(installedDir, to));
  process.on('exit', () => fs.rmSync(installedDir, { recursive: true, force: true }));
  return installedDir;
}
module.exports.installedSystem = installedSystem;
