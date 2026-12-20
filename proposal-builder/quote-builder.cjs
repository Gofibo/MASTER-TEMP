'use strict';
// QUOTE BUILDER: công cụ riêng dựng "Final Quote" (một bản báo giá hoàn chỉnh), tách khỏi Proposal Builder
// (ROADMAP quyết định 45). Mỗi bản nháp nằm ở proposal-builder/quotes/<id>/quote.json, độc lập với mọi
// proposal. Bấm "Xuất báo giá" mới đóng gói thành module SEC-QUOTE-00X trong thư viện, qua đúng đường
// Nhập module (checkPackage/saveModule) như Mini App, nên giữ version cũ tự động.
const fs = require('node:fs');
const path = require('node:path');
const { file: workspaceFile } = require('./workspace.cjs');
const crypto = require('node:crypto');
const library = require('./library.cjs');
const pricing = require('./pricing.cjs');
const { checkPackage, saveModule } = require('./import-library.cjs');

const { fail, readJson, writeJson, readPricing } = library;
const PROMO = new Set(['none', 'free', 'bonus']);
const slugify = (value) => value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50).replace(/-+$/, '');

const homeOf = (root) => workspaceFile(root, 'proposal-builder', 'quotes');
function folderOf(root, id) {
  if (!/^[a-z0-9-]+$/.test(id || '')) fail('Không tìm thấy báo giá này.', 404);
  const folder = path.join(homeOf(root), String(id));
  if (!fs.existsSync(path.join(folder, 'quote.json'))) fail('Không tìm thấy báo giá này.', 404);
  return folder;
}
const quoteFile = (folder) => path.join(folder, 'quote.json');
const readStatus = (folder) => { const file = path.join(folder, 'status.json'); return fs.existsSync(file) ? readJson(file) : {}; };
const writeStatus = (folder, change) => writeJson(path.join(folder, 'status.json'), { ...readStatus(folder), ...change });

function defaultQuote(root, name) {
  const { content } = readPricing(root);
  return {
    client: String(name || '').trim().slice(0, 120),
    date: new Date().toISOString().slice(0, 10),
    heading: { title: 'Báo giá giải pháp', titleHl: '', desc: '' },
    // after/notes trỏ tới mã module nội dung (library/pricing content), không còn là cờ bật/tắt khối chữ cố định.
    show: { gifts: true, after: content.find((item) => item.kind === 'aftersale')?.id || null, notes: content.find((item) => item.kind === 'notes')?.id || null },
    stages: [
      { id: 'p1', label: 'GIAI ĐOẠN 01', name: 'Triển khai', items: [] },
      { id: 'p2', label: 'GIAI ĐOẠN 02', name: 'Mở rộng', items: [] },
    ],
  };
}
// Không tin bất kỳ gì từ trình duyệt ngoài priceId (phải có thật trong thư viện), on/promo/freeR (cờ) và y/r/months (số đã kẹp biên).
// Tên hạng mục, đơn vị, nhóm luôn tra lại theo thư viện khi hiển thị (pricing.describeQuote), không lưu ở đây.
function sanitize(root, raw, before) {
  const { items, content } = readPricing(root);
  const known = new Set(items.map((item) => item.id));
  const knownContent = (kind) => new Set(content.filter((item) => item.kind === kind).map((item) => item.id));
  const text = (value, max) => String(value ?? '').trim().slice(0, max);
  const num = (value, max) => Math.max(0, Math.min(max, Math.round(Number(value)) || 0));
  const contentId = (kind, value) => (value && knownContent(kind).has(value) ? value : null);
  const stages = Array.isArray(raw?.stages) ? raw.stages.slice(0, 2) : [];
  const base = before.stages;
  return {
    client: text(raw?.client, 120) || before.client,
    date: /^\d{4}-\d{2}-\d{2}$/.test(raw?.date) ? raw.date : before.date,
    heading: { title: text(raw?.heading?.title, 200), titleHl: text(raw?.heading?.titleHl, 200), desc: text(raw?.heading?.desc, 500) },
    show: { gifts: raw?.show?.gifts !== false, after: contentId('aftersale', raw?.show?.after), notes: contentId('notes', raw?.show?.notes) },
    stages: base.map((defStage, index) => {
      const stage = stages[index] || {};
      const items = Array.isArray(stage.items) ? stage.items : [];
      return {
        id: defStage.id, label: text(stage.label, 60) || defStage.label, name: text(stage.name, 80) || defStage.name,
        items: items.filter((item) => known.has(item?.priceId)).slice(0, 60).map((item) => ({
          lineId: text(item.lineId, 40) || crypto.randomBytes(8).toString('hex'),
          priceId: item.priceId, on: item.on !== false,
          y: num(item.y, 1000000000), r: num(item.r, 1000000000),
          promo: PROMO.has(item.promo) ? item.promo : 'none',
          freeR: Boolean(item.freeR), months: num(item.months, 36),
        })),
      };
    }),
  };
}

/* ĐỌC */
function list(root) {
  const base = homeOf(root);
  if (!fs.existsSync(base)) return [];
  return fs.readdirSync(base).filter((id) => fs.existsSync(quoteFile(path.join(base, id)))).map((id) => {
    const folder = path.join(base, id), quote = readJson(quoteFile(folder)), status = readStatus(folder);
    const module = status.library && library.listModules(root).find((item) => item.id === status.library.id);
    return { id, client: quote.client, updatedAt: fs.statSync(quoteFile(folder)).mtime.toISOString(), library: module ? { id: module.id, version: module.version } : null };
  }).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
function fingerprint(quote, logo) { return crypto.createHash('sha1').update(JSON.stringify(quote) + '|' + (logo || '')).digest('hex'); }
function describe(root, id) {
  const folder = folderOf(root, id), quote = readJson(quoteFile(folder)), status = readStatus(folder);
  const computed = pricing.describeQuote(root, { date: quote.date, customer: quote.heading, client: quote.client, logo: status.logo || '', show: quote.show, stages: quote.stages });
  const hash = fingerprint(quote, status.logo);
  const module = status.library && library.listModules(root).find((item) => item.id === status.library.id);
  const answer = { id, quote, computed, logo: status.logo || null, updatedAt: fs.statSync(quoteFile(folder)).mtime.toISOString(), library: null };
  if (module) answer.library = { id: module.id, version: module.version, approved: module.status === 'approved', same: status.library.hash === hash && status.library.version === module.version };
  return answer;
}

/* TẠO MỚI, TỰ LƯU */
function create(root, { name }) {
  const clean = String(name || '').trim().slice(0, 120);
  if (!clean) fail('Hãy điền tên khách hàng.');
  const slug = slugify(clean) || 'bao-gia';
  const base = homeOf(root);
  fs.mkdirSync(base, { recursive: true });
  let id = slug;
  for (let n = 2; fs.existsSync(path.join(base, id)); n += 1) id = `${slug}-${n}`;
  const folder = path.join(base, id);
  fs.mkdirSync(folder, { recursive: true });
  writeJson(quoteFile(folder), defaultQuote(root, clean));
  return { id };
}
function save(root, { id, quote }) {
  const folder = folderOf(root, id), before = readJson(quoteFile(folder));
  writeJson(quoteFile(folder), sanitize(root, quote, before));
  return { id };
}

// Logo khách hàng riêng cho Quote Builder: báo giá có thể xuất PDF thẳng cho khách mà không qua Proposal
// nào cả, nên không dùng được logo của Proposal (proposals.cjs setLogo) — phải có ô logo của chính nó.
const LOGO = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/svg+xml': 'svg' };
function setLogo(root, { id, type, data }) {
  const folder = folderOf(root, id);
  const assets = path.join(folder, 'assets');
  if (data === null) {
    if (fs.existsSync(assets)) fs.rmSync(assets, { recursive: true, force: true });
    writeStatus(folder, { logo: '' });
  } else {
    if (!LOGO[type] || typeof data !== 'string') fail('Logo cần là ảnh PNG, JPG, WEBP hoặc SVG.');
    const content = Buffer.from(data, 'base64');
    if (!content.length || content.length > 5 * 1024 * 1024) fail('Logo cần dưới 5 MB.');
    fs.mkdirSync(assets, { recursive: true });
    for (const name of fs.readdirSync(assets)) if (/^logo\./.test(name)) fs.rmSync(path.join(assets, name));
    const name = `logo.${LOGO[type]}`;
    fs.writeFileSync(path.join(assets, name), content);
    writeStatus(folder, { logo: `assets/${name}` });
  }
  built.delete(id);
  return { id };
}

/* DỰNG TRANG TĨNH: nướng sẵn số liệu vào index.html, không phụ thuộc máy chủ lúc chạy trong proposal. */
const TEMPLATE = (root) => path.join(typeof root === 'string' ? root : root.system, 'library', 'sections', 'quote');
function render(root, id) {
  const folder = folderOf(root, id), quote = readJson(quoteFile(folder)), status = readStatus(folder);
  const logo = status.logo || '';
  const computed = pricing.describeQuote(root, { date: quote.date, customer: quote.heading, client: quote.client, logo, show: quote.show, stages: quote.stages });
  const files = new Map();
  for (const name of fs.readdirSync(TEMPLATE(root))) {
    if (name === 'module.json') continue;
    let content = fs.readFileSync(path.join(TEMPLATE(root), name));
    if (name === 'index.html') {
      const logoFile = logo ? `logo.${logo.split('.').pop()}` : '';
      const html = content.toString('utf8')
        .replace('<title>Báo giá giải pháp</title>', `<title>${(quote.heading.title || 'Báo giá giải pháp').replace(/</g, '&lt;')}</title>`)
        .replace('<strong data-slot="customer-name">[TÊN KHÁCH HÀNG]</strong>', `<strong data-slot="customer-name">${(quote.client || '').replace(/</g, '&lt;')}</strong>`)
        .replace('<div class="quote-hero__logo" data-slot="customer-logo"></div>', logoFile ? `<div class="quote-hero__logo" data-slot="customer-logo"><img src="${logoFile}" alt="Logo ${(quote.client || 'khách hàng').replace(/</g, '&lt;')}"></div>` : '<div class="quote-hero__logo" data-slot="customer-logo"></div>')
        .replace('<script src="quote.js">', `<script>window.CNV_SECTION_QUOTE = ${JSON.stringify(computed)};</script>\n  <script src="quote.js">`);
      content = Buffer.from(html, 'utf8');
    }
    files.set(name, content);
  }
  if (logo) files.set(`logo.${logo.split('.').pop()}`, fs.readFileSync(path.join(folder, logo)));
  return { files, hash: fingerprint(quote, logo), client: quote.client };
}
const built = new Map();
function cached(root, id) {
  const folder = folderOf(root, id), stamp = fs.statSync(quoteFile(folder)).mtimeMs, old = built.get(id);
  if (old?.stamp === stamp && old.root === root) return old;
  const next = { root, stamp, ...render(root, id) };
  built.set(id, next);
  return next;
}
// Xem trước tự phục vụ ở /bao-gia/<id>/, khác độ sâu thư mục thật của library/sections/quote/,
// nên 2 đường dẫn dùng chung (master, _shared) cần tính lại riêng cho đúng chỗ này. File xuất vào
// thư viện (render() ở trên) GIỮ NGUYÊN đường dẫn gốc, vì proposals.cjs copyModule sẽ tự thay khi
// chép vào một proposal thật — không được sửa ở đây kẻo hỏng lúc chép.
function previewHtml(content) {
  return content.toString('utf8').replace('../../../master/', '../../master/').replace('../_shared/', '../../library/sections/_shared/');
}
function previewFile(root, id, name) {
  const file = name || 'index.html';
  const content = cached(root, id).files.get(file);
  if (content === undefined) return null;
  return file === 'index.html' ? previewHtml(content) : content;
}

/* XUẤT VÀO THƯ VIỆN: qua đúng đường Nhập module, nên giữ version cũ và trạng thái Nháp/Đã duyệt như mọi module khác. */
function toLibrary(root, { id }) {
  const folder = folderOf(root, id), { files, hash, client } = render(root, id);
  const last = readStatus(folder).library, module = last && library.listModules(root).find((item) => item.id === last.id);
  if (module && last.hash === hash && last.version === module.version) fail(`Thư viện đang có đúng bản này rồi (${module.id} · ${module.version}).`);
  const list = [...files].map(([name, content]) => ({ path: name, data: Buffer.from(content).toString('base64') }));
  const ready = checkPackage(root, module ? { id: module.id, files: list } : { type: 'QUOTE', files: list });
  if (ready.errors.length) fail('Còn lỗi cần xử lý trước.', 422, { issues: ready.errors });
  const saved = saveModule(root, ready, module ? { name: module.name, description: module.description, tags: module.tags }
    : { name: `Báo giá ${client}`, description: `Báo giá dựng bằng Quote Builder cho ${client}.`, tags: [] });
  writeStatus(folder, { library: { id: saved.id, version: saved.version, hash } });
  built.delete(id);
  return { ...saved, updated: Boolean(module) };
}

module.exports = { list, describe, create, save, setLogo, previewFile, toLibrary };
