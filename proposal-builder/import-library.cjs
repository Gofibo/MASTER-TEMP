'use strict';
// NHẬP MODULE: kiểm tra gói (không ghi gì), rồi lưu vào thư viện khi người dùng đã xem trước và khai báo.
const fs = require('node:fs');
const path = require('node:path');
const { file: workspaceFile } = require('./workspace.cjs');
const { fail, getTypes, baseOf, oldFolder, readJson, writeJson, findModule, nextId, checkDetails } = require('./library.cjs');
const { BASE, checkFlow } = require('./flow-rules.cjs');
const { checkMiniApp, wrapMiniApp } = require('./mini-app-rules.cjs');

const MAX_BYTES = 40 * 1024 * 1024;
const EXT = new Set(['.html','.css','.js','.json','.svg','.png','.jpg','.jpeg','.webp','.avif','.gif','.ico','.woff','.woff2','.ttf','.otf','.mp4','.webm','.ogg','.mp3','.wav','.vtt','.txt','.md']);
const TOKENS = '../../../master/tokens.css';

const unsafePath = (value) => typeof value !== 'string' || !value || value.length > 240 || value.includes('\\')
  || value.split('/').some((part) => !part || part.startsWith('.') || /[<>:"|?*\x00-\x1f]/.test(part) || /[. ]$/.test(part) || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(part));

function readFiles(list, errors) {
  if (!Array.isArray(list) || !list.length || list.length > 2000) fail('Thư mục cần có từ 1 đến 2000 file.');
  const files = new Map(), lower = new Set();
  let bytes = 0;
  for (const { path: name, data } of list) {
    if (unsafePath(name)) { errors.push(`Tên file không dùng được: ${String(name).slice(0, 120)}`); continue; }
    if (/(^|\/)(module|metadata)\.json$/i.test(name)) continue; // Tờ khai do Builder tự tạo.
    if (!EXT.has(path.extname(name).toLowerCase())) { errors.push(`Loại file chưa hỗ trợ: ${name}`); continue; }
    if (lower.has(name.toLowerCase())) { errors.push(`Trùng tên file: ${name}`); continue; }
    if (typeof data !== 'string' || data.length % 4 || !/^[A-Za-z0-9+/]*={0,2}$/.test(data)) fail(`Không đọc được file: ${name}`);
    const content = Buffer.from(data, 'base64');
    bytes += content.length;
    if (bytes > MAX_BYTES) fail('Thư mục vượt 40 MB.', 413);
    lower.add(name.toLowerCase());
    files.set(name, content);
  }
  return files;
}

// Trang section tự do (Mini App, CRM, CDP, POS, Báo giá): một trang index.html chạy được khi mở từ ổ đĩa.
function checkSection(text, names) {
  const errors = [];
  const html = text.get('index.html');
  if (!html) return ['Thiếu file index.html ở ngoài cùng thư mục.'];
  if (!/<!doctype html>/i.test(html) || !/<html\b/i.test(html) || !/<body\b/i.test(html)) errors.push('index.html phải là trang HTML đầy đủ, bắt đầu bằng <!doctype html>.');
  const extra = names.filter((name) => /\.html?$/i.test(name) && name !== 'index.html');
  if (extra.length) errors.push(`Chỉ dùng một trang index.html. Bỏ: ${extra.join(', ')}.`);
  if (!/data-section-number/.test(html) && !/\beyebrow\b/.test(html)) errors.push('index.html thiếu chỗ điền số thứ tự: thêm <span data-section-number></span> vào dòng nhãn nhỏ đầu trang.');
  const code = [...text].filter(([name]) => /\.(html|js)$/i.test(name)).map(([, value]) => value).join('\n');
  if (/<script\b[^>]*type\s*=\s*["']module|^\s*(?:import|export)\s/im.test(code)) errors.push('Không dùng script kiểu module (type="module", import, export), vì mở từ ổ đĩa sẽ không chạy. Dùng script thường.');
  if (/\bfetch\s*\(|XMLHttpRequest/.test(code)) errors.push('Không dùng fetch hay XMLHttpRequest, vì mở từ ổ đĩa sẽ không chạy. Viết sẵn nội dung trong trang.');
  if (/\b(?:window\.)?(?:parent|top)\.(?:document|CNV|location)|frameElement/.test(code)) errors.push('Không đọc trang bên ngoài (parent, frameElement). Mở hộp phóng to bằng cnvOpenSectionDialog trong ../_shared/dialog.js.');
  return errors;
}

// Mọi file được nhắc tới trong HTML, CSS, JS phải có trong gói; không tải gì từ mạng.
function checkReferences(root, type, text, files) {
  const errors = new Set();
  function reference(raw, from) {
    const link = raw.trim().split(/[?#]/)[0];
    if (!link || /^(data:|blob:|mailto:|tel:|javascript:)/i.test(link)) return;
    if (/^(https?:|\/\/)/i.test(link)) { errors.add(`Không tải gì từ mạng: ${link} (trong ${from}).`); return; }
    let decoded = link;
    try { decoded = decodeURIComponent(link); } catch { /* Giữ nguyên, sẽ báo thiếu file ở dưới. */ }
    const target = path.posix.normalize(path.posix.join(path.posix.dirname(from), decoded));
    if (files.has(target)) return;
    if ((target === TOKENS && /\.html$/i.test(from)) || (type !== 'FLOW' && target.startsWith('../_shared/'))) {
      const shared = target === TOKENS ? workspaceFile(root, 'master', 'tokens.css')
        : workspaceFile(root, 'library', 'sections', '_shared', target.slice('../_shared/'.length));
      if (fs.existsSync(shared)) return;
    }
    errors.add(`Thiếu file ${link} (được dùng trong ${from}).`);
  }
  for (const [name, source] of text) {
    if (/\.html$/i.test(name)) for (const match of source.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(?:script|img|source|video|audio|iframe|link)\b[^>]*?\b(?:src|href|poster)\s*=\s*(["'])(.*?)\1/gi)) reference(match[2], name);
    if (/\.(html|css)$/i.test(name)) for (const match of source.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/url\(\s*(?:["']([^"']*)["']|([^)'"\s]+))\s*\)/gi)) reference(match[1] ?? match[2], name);
    if (/\.js$/i.test(name)) for (const match of source.matchAll(/["'`=](assets\/[\w./-]+\.\w+)/g)) if (!files.has(match[1])) errors.add(`Thiếu file ${match[1]} (được dùng trong ${name}).`);
  }
  return [...errors];
}

// Bước 1: kiểm tra. Không ghi gì xuống ổ đĩa; trả về danh sách lỗi hoặc gói đã ghép khung để xem trước.
function checkPackage(root, { type, id, files: list }) {
  const types = getTypes(root);
  const updating = id ? findModule(root, id) : null;
  if (updating?.type === 'LOYALTY' || (updating?.type === 'OVERVIEW' && updating.frame)) fail('Đây là khung chuẩn của hệ thống. Hãy nhập thành module mới.');
  const kind = updating ? updating.type : type;
  const typeInfo = Object.hasOwn(types, kind) ? types[kind] : null;
  if (!typeInfo?.upload) fail('Hãy chọn loại module.');
  const errors = [];
  const files = readFiles(list, errors);
  if (typeInfo.freeform || kind === 'QUOTE') { // Bản in không còn dùng.
    const main = files.get('index.html')?.toString('utf8') || '';
    for (const name of ['print.html', 'print.css']) if (!main.includes(name)) files.delete(name);
  }
  const readText = () => new Map([...files].filter(([name]) => /\.(html|css|js)$/i.test(name)).map(([name, data]) => [name, data.toString('utf8')]));
  const names = [...files.keys()];
  const standard = (folder, name) => fs.readFileSync(workspaceFile(root, ...folder.split('/'), name));
  let html = 'index.html', anchor = /([ \t]*)(<link\b[^>]*stylesheet|<\/head>)/i;

  if (kind === 'FLOW') {
    html = 'flow.html';
    errors.push(...checkFlow(readText(), names));
    files.set(BASE, standard('proposal-builder/templates/modules/flow', BASE));
  } else if (kind === 'MINIAPP' && !files.has('index.html')) { // Gói kiểu cũ chỉ có phần trong điện thoại: ghép vào khung mẫu.
    errors.push(...checkMiniApp(readText(), names));
    wrapMiniApp(files, (name) => standard('proposal-builder/templates/modules/mini-app/frame', name));
  } else errors.push(...checkSection(readText(), names));

  // Tự nối bảng màu chung nếu gói chưa có.
  const page = files.get(html)?.toString('utf8');
  const complete = kind === 'MINIAPP' && names.includes('index.html'); // Mini App có trang riêng: giữ nguyên, không chèn gì.
  if (page && !complete && !page.includes(TOKENS)) files.set(html, Buffer.from(page.replace(anchor, `$1<link rel="stylesheet" href="${TOKENS}">\n$&`)));
  for (const error of checkReferences(root, kind, readText(), files)) if (!errors.includes(error)) errors.push(error);
  return { type: kind, id: updating?.id, html, files, errors };
}

function nextVersion(root, module) {
  let [major, minor] = module.version.split('.').map(Number);
  do minor += 1; while (fs.existsSync(oldFolder(root, module.id, `${major}.${minor}.0`)));
  return `${major}.${minor}.0`;
}

// Bước 2: lưu. Module mới được cấp mã; module đang có giữ mã, tăng phiên bản, về Nháp và cất bản cũ.
function saveModule(root, checked, details) {
  if (checked.errors.length) fail('Gói này còn lỗi, chưa lưu được.');
  const types = getTypes(root);
  if (!Object.hasOwn(types, checked.type) || !types[checked.type]?.upload) {
    fail('Loại module này không còn tồn tại trong hệ thống.', 409);
  }
  const updating = checked.id ? findModule(root, checked.id) : null;
  const clean = checkDetails(root, checked.type, details);
  const base = baseOf(root, checked.type);
  const previous = updating ? readJson(path.join(updating.directory, 'module.json')) : {};
  const staging = fs.mkdtempSync(path.join(base, '.import-'));
  try {
    for (const [name, data] of checked.files) {
      const target = path.join(staging, ...name.split('/'));
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, data, { flag: 'wx' });
    }
    const id = updating ? updating.id : nextId(root, checked.type, true);
    const version = updating ? nextVersion(root, updating) : '1.0.0';
    const { archived, ...kept } = previous;
    const meta = { ...kept, id, ...clean, version, status: 'draft', html: checked.html, ...(checked.type === 'FLOW' ? { type: previous.type || 'Mobile Journey' } : {}) };
    writeJson(path.join(staging, 'module.json'), meta);
    const target = updating ? updating.directory : path.join(base, id);
    if (updating) {
      const old = oldFolder(root, id, updating.version);
      fs.mkdirSync(path.dirname(old), { recursive: true });
      fs.renameSync(target, old);
      try { fs.renameSync(staging, target); } catch (error) { fs.renameSync(old, target); throw error; }
    } else {
      if (fs.existsSync(target)) fail('Thư mục đã tồn tại.', 409);
      fs.renameSync(staging, target);
    }
    return { id, version, name: clean.name };
  } catch (error) {
    fs.rmSync(staging, { recursive: true, force: true });
    throw error;
  }
}

module.exports = { checkPackage, saveModule };
