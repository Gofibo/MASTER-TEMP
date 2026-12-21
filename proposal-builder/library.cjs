'use strict';
// THƯ VIỆN: đọc module, cấp mã, duyệt và đọc danh mục thẻ.
const fs = require('node:fs');
const path = require('node:path');
const { file: workspaceFile } = require('./workspace.cjs');

class UserError extends Error { constructor(message, status = 400, extra = {}) { super(message); this.status = status; this.extra = extra; } }
const fail = (message, status, extra) => { throw new UserError(message, status, extra); };

// Loại module: tên hiển thị, tên tab mặc định, tên thư mục trong proposal. upload: nhập được bằng thư mục.
const TYPES = {
  OVERVIEW: { name: 'Tổng quan', label: 'Tổng quan', dir: 'overview', upload: true, freeform: true },
  MINIAPP: { name: 'Mini App', label: 'Mô phỏng Zalo Mini App', dir: 'mini-app', upload: true },
  LOYALTY: { name: 'Loyalty', label: 'Loyalty', dir: 'loyalty' },
  POS: { name: 'POS', label: 'Kết nối POS', dir: 'pos', upload: true, freeform: true },
  CDP: { name: 'CDP', label: 'Nền tảng quản trị CDP', dir: 'cdp', upload: true, freeform: true },
  CRM: { name: 'CRM', label: 'CRM', dir: 'crm', upload: true, freeform: true },
  // Báo giá (Final Quote): dựng trong Quote Builder, công cụ riêng (quyết định 45 — ROADMAP). Mỗi bản
  // xuất ra là một module trong thư viện, có version như Mini App. upload:true vì ngoài đường Quote Builder
  // tự tính giá, còn chấp nhận tải lên một trang HTML tự soạn (không đối chiếu thư viện giá).
  QUOTE: { name: 'Báo giá', label: 'Báo giá', dir: 'bao-gia', upload: true },
  FLOW: { name: 'Luồng Loyalty', label: '', dir: 'luong', upload: true },
};
const TYPE_CODE = /^[A-Z][A-Z0-9]{1,15}$/;
const TYPE_DIR = /^[a-z0-9][a-z0-9-]*$/;
const ID = /^(?:SEC-([A-Z][A-Z0-9]{1,15})|ELE-(FLOW))-(\d{3,})$/;
const typeOf = (id) => {
  const match = ID.exec(id || '');
  if (!match || match[1] === 'FLOW') return null;
  return match[1] || match[2];
};
const prefixOf = (type) => (type === 'FLOW' ? 'ELE-FLOW' : `SEC-${type}`);
const baseOf = (root, type) => workspaceFile(root, 'library', type === 'FLOW' ? 'loyalty-flows' : 'sections');
const oldFolder = (root, id, version) => workspaceFile(root, 'library', 'old-versions', `${id}@${version}`);
const sectionTypesFile = (root) => workspaceFile(root, 'library', 'section-types.json');
const stripVietnamese = (value) => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
const slugifyDir = (value) => stripVietnamese(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/, '');

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));
// Ghi qua file tạm để không bao giờ để lại file dở dang.
function writeJson(file, data) {
  const temp = `${file}.tmp`;
  fs.writeFileSync(temp, JSON.stringify(data, null, 2) + '\n');
  fs.renameSync(temp, file);
}

function readCustomTypes(root) {
  const file = sectionTypesFile(root);
  if (!fs.existsSync(file)) return {};
  const data = readJson(file);
  const raw = data && typeof data === 'object' && data.types && typeof data.types === 'object' ? data.types : {};
  const custom = {};
  for (const [code, entry] of Object.entries(raw)) {
    if (!TYPE_CODE.test(code) || Object.hasOwn(TYPES, code) || !entry || typeof entry !== 'object') continue;
    const name = String(entry.name || '').trim();
    const label = String(entry.label || name).trim();
    const dir = String(entry.dir || '').trim();
    if (!name || !TYPE_DIR.test(dir)) continue;
    custom[code] = { name, label, dir, upload: true, freeform: true, custom: true };
  }
  return custom;
}
function getTypes(root) {
  return { ...TYPES, ...readCustomTypes(root) };
}
function addSectionType(root, { name, label, code } = {}) {
  const cleanName = String(name ?? '').trim();
  if (!cleanName || cleanName.length > 60) fail('Tên loại section cần từ 1 đến 60 ký tự.');
  const rawLabel = label === undefined || label === null || String(label).trim() === '' ? cleanName : String(label).trim();
  if (!rawLabel || rawLabel.length > 80) fail('Tên tab mặc định cần từ 1 đến 80 ký tự.');

  const allTypes = getTypes(root);
  let finalCode;
  if (code !== undefined && code !== null && String(code).trim() !== '') {
    finalCode = String(code).trim().toUpperCase();
    if (!TYPE_CODE.test(finalCode)) fail('Mã loại section cần từ 2 đến 16 ký tự (chữ in hoa A–Z và số 0–9, bắt đầu bằng chữ cái).');
    if (finalCode === 'FLOW' || Object.hasOwn(allTypes, finalCode)) fail(`Mã loại section “${finalCode}” đã tồn tại.`, 409);
  } else {
    let base = stripVietnamese(cleanName).toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!base) fail('Không tạo được mã tự động từ tên này. Hãy nhập mã loại section.');
    if (!/^[A-Z]/.test(base)) base = `S${base}`;
    base = base.slice(0, 14);
    if (base.length < 2) base = `${base}1`;
    finalCode = base;
    for (let n = 2; finalCode === 'FLOW' || Object.hasOwn(allTypes, finalCode); n += 1) {
      const suffix = String(n);
      finalCode = `${base.slice(0, 16 - suffix.length)}${suffix}`;
    }
    if (!TYPE_CODE.test(finalCode)) fail('Mã loại section cần từ 2 đến 16 ký tự (chữ in hoa A–Z và số 0–9, bắt đầu bằng chữ cái).');
  }

  const baseDir = slugifyDir(cleanName) || finalCode.toLowerCase();
  if (!TYPE_DIR.test(baseDir)) fail('Không tạo được tên thư mục hợp lệ cho loại section này.');
  const usedDirs = new Set(Object.values(allTypes).map((item) => item.dir));
  let dir = baseDir;
  for (let n = 2; usedDirs.has(dir); n += 1) dir = `${baseDir}-${n}`;

  const custom = readCustomTypes(root);
  const entry = { name: cleanName, label: rawLabel, dir, upload: true, freeform: true, custom: true };
  custom[finalCode] = entry;
  const file = sectionTypesFile(root);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  writeJson(file, { types: custom });
  return { code: finalCode, type: entry, types: getTypes(root) };
}
function removeSectionType(root, { code } = {}) {
  const targetCode = String(code ?? '').trim().toUpperCase();
  if (!TYPE_CODE.test(targetCode)) fail('Mã loại section không hợp lệ.');
  if (Object.hasOwn(TYPES, targetCode)) fail('Không thể xóa loại section mặc định của hệ thống.');
  const custom = readCustomTypes(root);
  if (!Object.hasOwn(custom, targetCode)) fail(`Không tìm thấy loại section ${targetCode}.`, 404);
  if (listModules(root).some((item) => item.type === targetCode)) {
    fail('Không xóa được vì thư viện đang có module thuộc loại này.', 409);
  }
  const outputBase = workspaceFile(root, 'output');
  if (fs.existsSync(outputBase)) {
    for (const entry of fs.readdirSync(outputBase, { withFileTypes: true })) {
      if (!entry.isDirectory() || /^[._]/.test(entry.name)) continue;
      const proposalFile = path.join(outputBase, entry.name, 'proposal.json');
      if (!fs.existsSync(proposalFile)) continue;
      let proposal;
      try { proposal = readJson(proposalFile); } catch { continue; }
      if (Array.isArray(proposal?.sections) && proposal.sections.some((item) => item?.type === targetCode)) {
        fail('Không xóa được vì đang có proposal sử dụng loại section này.', 409);
      }
    }
  }
  delete custom[targetCode];
  const file = sectionTypesFile(root);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  writeJson(file, { types: custom });
  return { removed: targetCode, types: getTypes(root) };
}

const THUMBNAIL_FILES = ['preview.png', 'preview.webp', 'preview.jpg'];
function detectThumbnail(dir) {
  for (const fileName of THUMBNAIL_FILES) {
    const full = path.join(dir, fileName);
    if (!fs.existsSync(full)) continue;
    try {
      const stat = fs.statSync(full);
      if (stat.isFile()) return { thumbnail: fileName, thumbnailStamp: Math.round(stat.mtimeMs) };
    } catch { /* ignore */ }
  }
  return null;
}

function listModules(root) {
  const found = [];
  for (const folder of ['sections', 'loyalty-flows']) {
    const base = workspaceFile(root, 'library', folder);
    if (!fs.existsSync(base)) continue;
    for (const entry of fs.readdirSync(base, { withFileTypes: true })) {
      const dir = path.join(base, entry.name);
      const file = path.join(dir, 'module.json');
      if (!entry.isDirectory() || /^[._]/.test(entry.name) || !fs.existsSync(file)) continue;
      const meta = readJson(file);
      const thumb = detectThumbnail(dir);
      found.push({ ...meta, type: typeOf(meta.id), flowType: meta.type, folder: `library/${folder}/${entry.name}`, directory: dir, ...(thumb || {}) });
    }
  }
  return found.sort((a, b) => a.id.localeCompare(b.id));
}
const findModule = (root, id) => listModules(root).find((item) => item.id === id) || fail(`Không tìm thấy ${id} trong thư viện.`, 404);

// Mã kế tiếp: số lớn nhất từng cấp, ghi ở library/module-codes.json, nên mã của module đã xóa không bị dùng lại.
function nextId(root, type, commit = false) {
  const file = workspaceFile(root, 'library', 'module-codes.json');
  const codes = fs.existsSync(file) ? readJson(file) : {};
  const prefix = prefixOf(type);
  const used = listModules(root).filter((item) => item.type === type).map((item) => Number(ID.exec(item.id)[3]));
  const number = Math.max(codes[prefix] || 0, ...used) + 1;
  if (commit) writeJson(file, { ...codes, [prefix]: number });
  return `${prefix}-${String(number).padStart(3, '0')}`;
}

// Trạng thái của đúng phiên bản đang dùng trong proposal, kể cả khi thư viện đã có bản mới hơn.
function versionFile(root, id, version) {
  const current = listModules(root).find((item) => item.id === id);
  if (current?.version === version) return path.join(current.directory, 'module.json');
  const old = path.join(oldFolder(root, id, version), 'module.json');
  return fs.existsSync(old) ? old : null;
}
function isApproved(root, id, version) {
  const file = versionFile(root, id, version);
  return Boolean(file) && readJson(file).status === 'approved';
}
function approve(root, { id, version }) {
  const file = typeOf(id) && /^\d+\.\d+\.\d+$/.test(version || '') && versionFile(root, id, version);
  if (!file) fail('Không tìm thấy phiên bản này trong thư viện.', 404);
  writeJson(file, { ...readJson(file), status: 'approved' });
  return { id, version };
}

function checkDetails(root, type, { name, description, tags }) {
  const clean = { name: String(name || '').trim().slice(0, 200), description: String(description || '').trim().slice(0, 2000) };
  if (!clean.name) fail('Hãy điền tên.');
  const known = (type === 'FLOW' ? readTags(root) : readUseCases(root)).map((item) => item.tag);
  if (!Array.isArray(tags) || tags.some((tag) => !known.includes(tag))) fail('Có thẻ không nằm trong danh mục.');
  return { ...clean, tags: known.filter((tag) => tags.includes(tag)) };
}
// Sửa tên, mô tả hoặc thẻ. Mã và phiên bản giữ nguyên.
function updateModule(root, input) {
  const module = findModule(root, input.id);
  const file = path.join(module.directory, 'module.json');
  const meta = readJson(file);
  if ('name' in input) Object.assign(meta, checkDetails(root, module.type, input));
  writeJson(file, meta);
  return { id: module.id };
}

/* DANH MỤC THẺ: luồng dùng automation-tags.md, section dùng catalog.md. */
const readLines = (root, file) => fs.readFileSync(workspaceFile(root, 'library', 'use-cases', file), 'utf8').split(/\r?\n/);

// Nhóm hiển thị: tên các nút phân loại trong mục Loyalty, theo thứ tự trong bảng.
function readGroups(root) {
  return readLines(root, 'automation-tags.md')
    .map((line) => /^\| `(nhom-[a-z-]+)` \| (.+?) \|/.exec(line))
    .filter(Boolean)
    .map((row) => ({ id: row[1], name: row[2] }));
}
function readTags(root) {
  const tags = [];
  let group = '';
  for (const line of readLines(root, 'automation-tags.md')) {
    if (line.startsWith('### ')) group = line.slice(4).replace(/ \(\d+\)$/, '');
    const row = /^\| `((?:LOY-automation\.|MES-)[a-z0-9_]+)` \| (.+?) \|/.exec(line);
    if (row) tags.push({ tag: row[1], name: row[2], group, display: /`(nhom-[a-z-]+)` \|\s*$/.exec(line)?.[1] });
  }
  return tags;
}
// Thư mục cố định của section Báo Giá: đúng thứ tự hiển thị trong Thư viện.
const PRICE_FOLDERS = [
  ['core', 'Nền tảng Lõi'],
  ['addon', 'Add-on'],
  ['custom', 'Tuỳ Biến'],
  ['ops', 'Vận Hành'],
  ['token', 'Token'],
  ['service', 'Dịch vụ'],
];
function readPricing(root) {
  const data = readJson(workspaceFile(root, 'library', 'pricing', 'price-items.json'));
  return { folders: PRICE_FOLDERS, gift: data.gift, items: data.items, content: data.content || [] };
}

function readUseCases(root) {
  const lines = readLines(root, 'catalog.md');
  const groups = new Map(lines.map((line) => /^\| `([a-z]+)` \| (.+?) \|/.exec(line)).filter(Boolean).map((row) => [row[1], row[2].split(/[(,]/)[0].trim()]));
  return lines.map((line) => /^\| `(([a-z]+)\.[a-z0-9_]+)` \| (.+?) \|/.exec(line)).filter(Boolean)
    .map((row) => ({ tag: row[1], name: row[3], group: groups.get(row[2]) || row[2] }));
}

module.exports = { UserError, fail, TYPES, TYPE_CODE, ID, getTypes, addSectionType, removeSectionType, typeOf, prefixOf, baseOf, oldFolder, readJson, writeJson, listModules, findModule, nextId, isApproved, approve, checkDetails, updateModule, readGroups, readTags, readUseCases, readPricing };
