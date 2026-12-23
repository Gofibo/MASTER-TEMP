'use strict';
// Sao chép, không di chuyển. Chỉ công bố workspace khi cả dữ liệu và bản sao lưu đã được đối chiếu.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const workspace = require('./workspace.cjs');
// Chỉ chép phần thư viện chuẩn (và knowledge) mà bộ cài mang theo. Dữ liệu khách (customers/) không bao giờ nằm trong
// danh sách này: không chép từ hệ thống sang, cũng không đi theo bộ cài đến tay khách khác.
const SOURCES = [
  'library/sections', 'library/loyalty-flows', 'library/old-versions',
  'library/module-codes.json', 'library/section-types.json', 'mini-app-builder/features',
  'knowledge',
];
const REQUIRED = ['library/sections', 'library/loyalty-flows', 'library/module-codes.json', 'mini-app-builder/features'];
const DIRECTORIES = ['library/sections', 'library/loyalty-flows', 'library/old-versions', 'library/mini-app-features', 'customers/proposals', 'customers/mini-apps', 'customers/mini-app-exports'];
function inventory(system) {
  const entries = [], directories = [];
  function visit(logical) {
    if (logical === 'library/sections/_shared') return; // Tài nguyên chuẩn thuộc bộ cài.
    const source = path.join(system, logical), stat = fs.lstatSync(source);
    if (stat.isSymbolicLink()) throw new Error(`Chưa chuyển được liên kết tượng trưng: ${logical}. Hãy dùng file/thư mục thật.`);
    if (stat.isDirectory()) {
      directories.push(logical);
      for (const name of fs.readdirSync(source).sort()) visit(`${logical}/${name}`);
    } else if (stat.isFile()) {
      const content = fs.readFileSync(source);
      entries.push({ source: logical, bytes: content.length, sha256: crypto.createHash('sha256').update(content).digest('hex') });
    } else throw new Error(`Không hỗ trợ loại file: ${logical}`);
  }
  for (const source of REQUIRED) if (!fs.existsSync(path.join(system, source))) throw new Error(`Thiếu dữ liệu nguồn: ${source}`);
  for (const source of SOURCES) if (fs.existsSync(path.join(system, source))) visit(source);
  return { entries, directories };
}
function verify(file, entry) {
  const content = fs.readFileSync(file);
  if (content.length !== entry.bytes || crypto.createHash('sha256').update(content).digest('hex') !== entry.sha256) throw new Error(`File không khớp sau khi sao chép: ${entry.source}`);
}
function migrate(system, destination, { dryRun = false } = {}) {
  const root = workspace.context(system, destination);
  if (fs.existsSync(root.workspace)) throw new Error('Thư mục đích đã tồn tại. Chọn đường dẫn mới để tránh ghi đè dữ liệu.');
  const { entries, directories } = inventory(root.system);
  const summary = { destination: root.workspace, files: entries.length, bytes: entries.reduce((sum, entry) => sum + entry.bytes, 0) };
  if (dryRun) return { ...summary, dryRun: true };
  fs.mkdirSync(path.dirname(root.workspace), { recursive: true });
  const staging = fs.mkdtempSync(path.join(path.dirname(root.workspace), '.cnv-migrate-'));
  const stagedRoot = { system: root.system, workspace: staging };
  const backup = path.join(staging, 'backups', 'before-migration');
  try {
    for (const directory of DIRECTORIES) fs.mkdirSync(path.join(staging, directory), { recursive: true });
    for (const directory of directories) {
      fs.mkdirSync(workspace.file(stagedRoot, directory), { recursive: true });
      fs.mkdirSync(path.join(backup, directory), { recursive: true });
    }
    for (const entry of entries) {
      const original = path.join(root.system, entry.source);
      const target = workspace.file(stagedRoot, entry.source);
      const copy = path.join(backup, entry.source);
      for (const file of [target, copy]) {
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.copyFileSync(original, file, fs.constants.COPYFILE_EXCL);
        verify(file, entry);
      }
    }
    // Detect changed source files and added/deleted files while migration was running.
    const after = inventory(root.system);
    if (JSON.stringify(after) !== JSON.stringify({ entries, directories })) throw new Error('Dữ liệu nguồn vừa thay đổi. Đóng Builder rồi chạy chuyển dữ liệu lại.');
    const manifest = { kind: 'cnv-proposal-workspace', format: workspace.FORMAT, createdAt: new Date().toISOString() };
    fs.writeFileSync(path.join(staging, workspace.MARKER), JSON.stringify(manifest, null, 2) + '\n', { flag: 'wx' });
    fs.writeFileSync(path.join(staging, 'migration.json'), JSON.stringify({ ...summary, source: root.system, entries }, null, 2) + '\n');
    workspace.syncAiGuides(stagedRoot);
    // Open validates layout before the directory is published for runtime use.
    workspace.open(root.system, staging);
    if (fs.existsSync(root.workspace)) throw new Error('Thư mục đích vừa được tạo bởi chương trình khác. Không ghi đè.');
    fs.renameSync(staging, root.workspace);
    return { ...summary, backup: path.join(root.workspace, 'backups', 'before-migration') };
  } catch (error) {
    fs.rmSync(staging, { recursive: true, force: true });
    throw error;
  }
}
module.exports = { migrate, inventory };
