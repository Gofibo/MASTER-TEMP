'use strict';
// LỊCH SỬ TƯ VẤN VIÊN: lưu danh sách hồ sơ tư vấn và logo đã dùng gần đây để chọn nhanh.
// Lưu trong <workspace-or-root>/.proposal-consultants.json (mode 0o600, ghi nguyên tử)
// và logo tại <workspace-or-root>/.proposal-consultants/<id>.<ext>.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { fail } = require('./library.cjs');

const MAX_PROFILES = 30;
const MAX_LOGO_BYTES = 5 * 1024 * 1024;
const ID_RE = /^[a-zA-Z0-9_-]{4,64}$/;
const EXT_MIME = {
  png: 'image/png',
  jpg: 'image/jpeg',
  webp: 'image/webp',
  svg: 'image/svg+xml',
};

const baseDir = (root) => path.resolve(typeof root === 'string' ? root : root.workspace);
const storeFile = (root) => path.join(baseDir(root), '.proposal-consultants.json');
const logoDir = (root) => path.join(baseDir(root), '.proposal-consultants');

function normalizeExt(ext) {
  if (typeof ext !== 'string') return '';
  const clean = ext.trim().toLowerCase().replace(/^\./, '');
  if (clean === 'jpeg') return 'jpg';
  return Object.hasOwn(EXT_MIME, clean) ? clean : '';
}

function normalizeKey({ name, email, zalo }) {
  const n = String(name || '').trim().toLowerCase().replace(/\s+/g, ' ');
  const e = String(email || '').trim().toLowerCase();
  const rawZalo = String(zalo || '').trim();
  const digits = rawZalo.replace(/\D/g, '');
  const z = digits || rawZalo.toLowerCase();
  return `${n}|${e}|${z}`;
}

function safeLogoPath(root, id, ext) {
  if (typeof id !== 'string' || !ID_RE.test(id)) return null;
  const cleanExt = normalizeExt(ext);
  if (!cleanExt) return null;
  const dir = logoDir(root);
  const filePath = path.resolve(dir, `${id}.${cleanExt}`);
  if (!filePath.startsWith(path.resolve(dir) + path.sep)) return null;
  return filePath;
}

function writeAtomic(target, data, mode = 0o600) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const tmp = `${target}.${process.pid}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  fs.writeFileSync(tmp, data, { mode });
  fs.renameSync(tmp, target);
  try { fs.chmodSync(target, mode); } catch { /* Windows/FS không hỗ trợ chmod */ }
}

function readRaw(root) {
  const file = storeFile(root);
  if (!fs.existsSync(file)) return [];
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.profiles) ? parsed.profiles : [];
    return list.filter((item) => item && typeof item === 'object' && typeof item.id === 'string' && ID_RE.test(item.id));
  } catch {
    return [];
  }
}

function writeRaw(root, profiles) {
  writeAtomic(storeFile(root), JSON.stringify({ profiles }, null, 2) + '\n', 0o600);
}

function removeLogoFiles(root, id, keepExt = '') {
  const dir = logoDir(root);
  if (!fs.existsSync(dir)) return;
  for (const ext of Object.keys(EXT_MIME)) {
    if (ext === keepExt) continue;
    const target = safeLogoPath(root, id, ext);
    if (target && fs.existsSync(target)) fs.rmSync(target, { force: true });
  }
}

function decorate(root, item) {
  const ext = normalizeExt(item.logoExt);
  const filePath = ext ? safeLogoPath(root, item.id, ext) : null;
  const hasLogo = Boolean(filePath && fs.existsSync(filePath));
  return {
    id: item.id,
    name: String(item.name || ''),
    email: String(item.email || ''),
    zalo: String(item.zalo || ''),
    logoExt: hasLogo ? ext : '',
    hasLogo,
    logoUrl: hasLogo ? `/api/consultant-logo?id=${encodeURIComponent(item.id)}&v=${encodeURIComponent(item.lastUsedAt || '')}` : '',
    lastUsedAt: String(item.lastUsedAt || ''),
  };
}

function list(root) {
  return readRaw(root)
    .map((item) => decorate(root, item))
    .sort((a, b) => String(b.lastUsedAt).localeCompare(String(a.lastUsedAt)));
}

function record(root, input = {}) {
  const name = String(input.name || '').trim().slice(0, 120);
  const email = String(input.email || '').trim().slice(0, 254);
  const zalo = String(input.zalo || '').trim().slice(0, 40);
  const ext = normalizeExt(input.logoExt);
  const hasBuffer = Buffer.isBuffer(input.logoBuffer) && input.logoBuffer.length > 0;

  if (hasBuffer) {
    if (!ext) fail('Logo cần là ảnh PNG, JPG, WEBP hoặc SVG.');
    if (input.logoBuffer.length > MAX_LOGO_BYTES) fail('Logo cần dưới 5 MB.');
  }

  if (!name && !email && !zalo && !hasBuffer) return null;

  const profiles = readRaw(root);
  const key = normalizeKey({ name, email, zalo });
  const now = new Date().toISOString();

  let entry = profiles.find((item) => normalizeKey(item) === key);
  if (entry) {
    entry.name = name;
    entry.email = email;
    entry.zalo = zalo;
    entry.lastUsedAt = now;
  } else {
    let id = crypto.randomBytes(6).toString('hex');
    while (profiles.some((item) => item.id === id)) id = crypto.randomBytes(6).toString('hex');
    entry = { id, name, email, zalo, logoExt: '', lastUsedAt: now };
    profiles.push(entry);
  }

  if (hasBuffer && ext) {
    const target = safeLogoPath(root, entry.id, ext);
    if (!target) fail('Không lưu được logo người tư vấn.');
    writeAtomic(target, input.logoBuffer, 0o600);
    removeLogoFiles(root, entry.id, ext);
    entry.logoExt = ext;
  }

  profiles.sort((a, b) => String(b.lastUsedAt || '').localeCompare(String(a.lastUsedAt || '')));
  if (profiles.length > MAX_PROFILES) {
    const evicted = profiles.splice(MAX_PROFILES);
    for (const old of evicted) removeLogoFiles(root, old.id);
  }

  writeRaw(root, profiles);
  return decorate(root, entry);
}

function getLogo(root, id) {
  if (typeof id !== 'string' || !ID_RE.test(id)) return null;
  const entry = readRaw(root).find((item) => item.id === id);
  if (!entry) return null;
  const ext = normalizeExt(entry.logoExt);
  if (!ext) return null;
  const target = safeLogoPath(root, entry.id, ext);
  if (!target || !fs.existsSync(target)) return null;
  return {
    buffer: fs.readFileSync(target),
    mime: EXT_MIME[ext],
    ext,
  };
}

function remove(root, id) {
  if (typeof id !== 'string' || !ID_RE.test(id)) fail('Không tìm thấy hồ sơ tư vấn.', 404);
  const profiles = readRaw(root);
  const index = profiles.findIndex((item) => item.id === id);
  if (index === -1) fail('Không tìm thấy hồ sơ tư vấn.', 404);
  profiles.splice(index, 1);
  removeLogoFiles(root, id);
  writeRaw(root, profiles);
  return { id, removed: true };
}

module.exports = { list, record, getLogo, remove };
