'use strict';

const fs = require('node:fs');
const path = require('node:path');

const libraryRoot = path.resolve(__dirname, '..', 'library');
const MAX_FILES = 250;
const MAX_FILE_BYTES = 20 * 1024 * 1024;
const MAX_TOTAL_BYTES = 40 * 1024 * 1024;

class ImportError extends Error {
  constructor(message, status = 400) { super(message); this.status = status; }
}

function cleanText(value, label, max = 200) {
  if (typeof value !== 'string' || !value.trim() || value.trim().length > max) {
    throw new ImportError(`${label} không hợp lệ.`);
  }
  return value.trim();
}

function safeRelative(value) {
  if (typeof value !== 'string' || !value || value.length > 600 || value.includes('\\') || value.startsWith('/')) {
    throw new ImportError('Tên file không hợp lệ.');
  }
  const parts = value.split('/');
  if (parts.length > 10 || parts.some((part) => !part || part === '.' || part === '..' ||
      part.startsWith('.') || part.length > 160 || /[<>:"|?*\x00-\x1f]/.test(part) ||
      /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part))) {
    throw new ImportError(`Đường dẫn file không an toàn: ${value}`);
  }
  return parts.join('/');
}

function decodeFile(value) {
  if (typeof value !== 'string' || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(value)) {
    throw new ImportError('Dữ liệu file không phải Base64 hợp lệ.');
  }
  const bytes = Buffer.from(value, 'base64');
  if (bytes.length > MAX_FILE_BYTES) throw new ImportError('Một file vượt giới hạn 20 MB.', 413);
  return bytes;
}

function slugify(value) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50);
}

function localReference(value, sourceFile, names) {
  const reference = value.trim();
  if (!reference || reference.startsWith('#') || /^(?:https?:|data:|blob:|mailto:|tel:|javascript:|\/\/)/i.test(reference)) return;
  let pathname;
  try { pathname = decodeURIComponent(reference.split(/[?#]/)[0]); }
  catch { throw new ImportError(`Đường dẫn trong ${sourceFile} không hợp lệ: ${reference}`); }
  if (!pathname) return;
  if (pathname.startsWith('/') || pathname.includes('\\')) {
    throw new ImportError(`Đường dẫn trong ${sourceFile} phải nằm trong folder package: ${reference}`);
  }
  const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(sourceFile), pathname));
  if (resolved === '..' || resolved.startsWith('../') || !names.has(resolved.toLowerCase())) {
    throw new ImportError(`${sourceFile} tham chiếu file chưa có trong folder: ${reference}`);
  }
}

function checkReferences(files, names) {
  for (const file of files) {
    if (!/\.(?:html?|css)$/i.test(file.relative)) continue;
    const content = file.bytes.toString('utf8');
    if (/\.html?$/i.test(file.relative)) {
      for (const match of content.matchAll(/\b(?:src|href|poster)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) {
        localReference(match[1] ?? match[2], file.relative, names);
      }
    }
    for (const match of content.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)/gi)) {
      localReference(match[1] ?? match[2] ?? match[3], file.relative, names);
    }
  }
}

function existingIds(base, recursive = false) {
  const ids = new Set();
  if (!fs.existsSync(base)) return ids;
  function visit(directory) {
    for (const entry of fs.readdirSync(directory, {withFileTypes: true})) {
      if (!entry.isDirectory() || entry.name.startsWith('.') || entry.isSymbolicLink()) continue;
      const child = path.join(directory, entry.name);
      const metadata = path.join(child, 'metadata.json');
      if (fs.existsSync(metadata)) {
        try {
          const record = JSON.parse(fs.readFileSync(metadata, 'utf8'));
          if (record.id) ids.add(String(record.id).toLowerCase());
        } catch { /* Existing malformed metadata does not block a different package. */ }
      }
      if (recursive) visit(child);
    }
  }
  visit(base);
  return ids;
}

function importPackage(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new ImportError('Thông tin package không hợp lệ.');
  const kind = input.kind;
  if (kind !== 'section' && kind !== 'flow') throw new ImportError('Chọn Section hoặc Loyalty Flow.');
  const id = cleanText(input.id, 'ID', 64);
  if (!/^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(id) || id.toUpperCase() === 'PENDING') {
    throw new ImportError('ID chỉ dùng chữ, số, gạch ngang hoặc gạch dưới và không được là PENDING.');
  }
  const name = cleanText(input.name, 'Tên package');
  const version = cleanText(input.version, 'Phiên bản', 30);
  if (!/^\d+\.\d+\.\d+$/.test(version)) throw new ImportError('Phiên bản cần có dạng 1.0.0.');
  const description = typeof input.description === 'string' ? input.description.trim().slice(0, 1000) : '';
  const scope = input.scope || 'shared';
  if (!['shared', 'customer-specific'].includes(scope)) throw new ImportError('Phạm vi package không hợp lệ.');
  const type = typeof input.type === 'string' ? input.type.trim().slice(0, 100) : '';
  const html = safeRelative(input.html);
  if (!/\.html?$/i.test(html)) throw new ImportError('File chính cần là HTML.');
  if (!Array.isArray(input.files) || input.files.length < 1 || input.files.length > MAX_FILES) {
    throw new ImportError(`Chọn folder có từ 1 đến ${MAX_FILES} file.`);
  }
  const files = [];
  const names = new Set();
  let total = 0;
  for (const item of input.files) {
    if (!item || typeof item !== 'object') throw new ImportError('Danh sách file không hợp lệ.');
    if (String(item.path || '').split('/').at(-1) === '.DS_Store') {
      throw new ImportError('Folder chứa .DS_Store. Hãy xóa file này rồi chọn lại folder.');
    }
    const relative = safeRelative(item.path);
    if (relative.toLowerCase() === 'metadata.json') throw new ImportError('Builder sẽ tự tạo metadata.json; hãy bỏ file đó khỏi folder.');
    if (names.has(relative.toLowerCase())) throw new ImportError(`File trùng tên: ${relative}`);
    names.add(relative.toLowerCase());
    const bytes = decodeFile(item.data);
    total += bytes.length;
    if (total > MAX_TOTAL_BYTES) throw new ImportError('Folder vượt giới hạn 40 MB.', 413);
    files.push({relative, bytes});
  }
  if (!names.has(html.toLowerCase())) throw new ImportError(`Không tìm thấy file HTML chính: ${html}`);
  checkReferences(files, names);
  const htmlFile = files.find((file) => file.relative.toLowerCase() === html.toLowerCase());
  if (!/<(?:html|main|article|body)\b/i.test(htmlFile.bytes.toString('utf8'))) {
    throw new ImportError('File HTML chính không có cấu trúc trang hiển thị.');
  }

  const base = path.join(libraryRoot, kind === 'section' ? 'sections' : 'loyalty-flows');
  if (!fs.existsSync(base) || fs.realpathSync(base) !== path.resolve(base)) {
    throw new ImportError('Thư mục thư viện không an toàn.');
  }
  if (existingIds(base, kind === 'flow').has(id.toLowerCase())) throw new ImportError(`ID ${id} đã có trong thư viện.`, 409);
  const suffix = slugify(name);
  const folder = kind === 'section' ? id.toLowerCase() : `${id}-${suffix || 'flow'}`;
  const destination = path.join(base, folder);
  if (fs.existsSync(destination)) throw new ImportError(`Thư mục ${folder} đã tồn tại.`, 409);
  const metadata = {
    id, name, version, status: 'draft', simulation: true,
    ...(kind === 'flow' ? {type: type || 'Mobile Journey', scope} : {}),
    description, html,
    ...(kind === 'section' ? {printSrc: html} : {}),
    assets: files.filter((file) => file.relative !== html).map((file) => file.relative)
  };
  const preview = files.find((file) => /(?:^|\/)preview\.(?:png|jpe?g|webp|avif|svg)$/i.test(file.relative));
  if (preview) metadata.preview = preview.relative;

  const staging = fs.mkdtempSync(path.join(base, '.import-'));
  try {
    for (const file of files) {
      const target = path.join(staging, ...file.relative.split('/'));
      fs.mkdirSync(path.dirname(target), {recursive: true});
      fs.writeFileSync(target, file.bytes, {flag: 'wx'});
    }
    fs.writeFileSync(path.join(staging, 'metadata.json'), JSON.stringify(metadata, null, 2) + '\n', {flag: 'wx'});
    if (existingIds(base, kind === 'flow').has(id.toLowerCase()) || fs.existsSync(destination)) {
      throw new ImportError(`ID hoặc thư mục của ${id} vừa được thêm bởi thao tác khác.`, 409);
    }
    fs.renameSync(staging, destination);
    const relative = path.relative(path.resolve(__dirname, '..'), path.join(destination, 'metadata.json')).split(path.sep).join('/');
    return {kind, id, folder, path: relative, metadata};
  } catch (error) {
    fs.rmSync(staging, {recursive: true, force: true});
    throw error;
  }
}

module.exports = {importPackage, ImportError};
