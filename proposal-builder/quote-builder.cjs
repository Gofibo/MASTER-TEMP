'use strict';
// QUOTE BUILDER (SaaS v2): dựng "Final Quote" độc lập với mọi Proposal.
// - Mỗi bản nháp nằm ở proposal-builder/quotes/<id>/quote.json (tự nâng cấp v1 → v2 trong bộ nhớ & khi lưu).
// - Render ra gói HTML/CSS/JS tĩnh hiện đại, chạy 100% offline, hỗ trợ in PDF A4 chuẩn (?print=1).
// - Xuất vào thư viện qua đúng đường Nhập module (checkPackage / saveModule) thành SEC-QUOTE-00X.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { file: workspaceFile } = require('./workspace.cjs');
const library = require('./library.cjs');
const pricing = require('./pricing.cjs');
const { checkPackage, saveModule } = require('./import-library.cjs');

const { fail, readJson, writeJson, readPricing } = library;
const RENDER_VERSION = 'saas-v2';

const slugify = (value) => String(value || '')
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/đ/g, 'd')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 50)
  .replace(/-+$/, '');

const escHtml = (value) => String(value ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const safeJson = (value) => JSON.stringify(value)
  .replace(/</g, '\\u003c')
  .replace(/>/g, '\\u003e')
  .replace(/&/g, '\\u0026')
  .replace(/\u2028/g, '\\u2028')
  .replace(/\u2029/g, '\\u2029');

const homeOf = (root) => workspaceFile(root, 'proposal-builder', 'quotes');

function folderOf(root, id) {
  if (!/^[a-z0-9-]+$/.test(id || '')) fail('Không tìm thấy báo giá này.', 404);
  const folder = path.join(homeOf(root), String(id));
  if (!fs.existsSync(path.join(folder, 'quote.json'))) fail('Không tìm thấy báo giá này.', 404);
  return folder;
}

const quoteFile = (folder) => path.join(folder, 'quote.json');
const statusFile = (folder) => path.join(folder, 'status.json');
const readStatus = (folder) => {
  const file = statusFile(folder);
  return fs.existsSync(file) ? readJson(file) : {};
};
const writeStatus = (folder, change) => writeJson(statusFile(folder), { ...readStatus(folder), ...change });

function defaultQuote(root, name) {
  const { content } = readPricing(root);
  return {
    schemaVersion: 2,
    client: String(name || '').trim().slice(0, 120),
    date: new Date().toISOString().slice(0, 10),
    validDays: 15,
    heading: { title: 'Báo giá giải pháp', titleHl: '', desc: '' },
    paymentTerms: [
      { id: 't1', label: 'Đợt 1 · Ký hợp đồng', pct: 50, note: 'Khởi tạo hạ tầng & triển khai' },
      { id: 't2', label: 'Đợt 2 · Nghiệm thu & Go-live', pct: 50, note: 'Bàn giao & đào tạo vận hành' },
    ],
    show: {
      summary: true,
      gifts: true,
      after: content.find((item) => item.kind === 'aftersale')?.id || null,
      notes: content.find((item) => item.kind === 'notes')?.id || null,
      paymentTerms: true,
      metered: true,
    },
    stages: [
      { id: 'p1', label: 'GIAI ĐOẠN 01', name: 'Triển khai', timeline: '', discount: { type: 'none', value: 0, note: '' }, items: [] },
      { id: 'p2', label: 'GIAI ĐOẠN 02', name: 'Mở rộng', timeline: '', discount: { type: 'none', value: 0, note: '' }, items: [] },
    ],
  };
}

function readNormalizedQuote(root, folder) {
  return pricing.normalizeQuote(root, readJson(quoteFile(folder)));
}

function sanitize(root, raw, beforeRaw) {
  const before = pricing.normalizeQuote(root, beforeRaw);
  const allowedLegacyIds = new Set();
  for (const stage of before.stages || []) {
    for (const item of stage.items || []) {
      if (item.priceId) allowedLegacyIds.add(item.priceId);
    }
  }
  return pricing.normalizeQuote(root, raw, before, { strictCatalog: true, allowedLegacyIds });
}

/* ĐỌC */
function list(root) {
  const base = homeOf(root);
  if (!fs.existsSync(base)) return [];
  const modules = library.listModules(root);
  return fs.readdirSync(base)
    .filter((id) => !id.startsWith('_') && !id.startsWith('.') && fs.existsSync(quoteFile(path.join(base, id))))
    .map((id) => {
      const folder = path.join(base, id);
      const quote = readNormalizedQuote(root, folder);
      const status = readStatus(folder);
      const computed = pricing.describeQuote(root, { ...quote, id, logo: status.logo || '' });
      const mod = status.library && modules.find((item) => item.id === status.library.id);
      return {
        id,
        client: quote.client,
        updatedAt: fs.statSync(quoteFile(folder)).mtime.toISOString(),
        stageCount: quote.stages.length,
        netYear1: computed.summary.netYear1,
        netYear1Txt: computed.summary.netYear1Txt,
        total: computed.summary.netYear1,
        totalTxt: computed.summary.netYear1Txt,
        netTotalTxt: computed.summary.netYear1Txt,
        validUntil: computed.validUntil,
        library: mod ? { id: mod.id, version: mod.version, approved: mod.status === 'approved' } : null,
      };
    })
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

function fingerprint(quote, logo) {
  return crypto.createHash('sha1').update(`${RENDER_VERSION}|${JSON.stringify(quote)}|${logo || ''}`).digest('hex');
}

function describe(root, id) {
  const folder = folderOf(root, id);
  const quote = readNormalizedQuote(root, folder);
  const status = readStatus(folder);
  const computed = pricing.describeQuote(root, { ...quote, id, logo: status.logo || '' });
  const hash = fingerprint(quote, status.logo);
  const mod = status.library && library.listModules(root).find((item) => item.id === status.library.id);
  const answer = {
    id,
    quote,
    computed,
    logo: status.logo || null,
    updatedAt: fs.statSync(quoteFile(folder)).mtime.toISOString(),
    library: null,
  };
  if (mod) {
    answer.library = {
      id: mod.id,
      version: mod.version,
      approved: mod.status === 'approved',
      same: status.library.hash === hash && status.library.version === mod.version,
    };
  }
  return answer;
}

/* TẠO MỚI, TỰ LƯU, NHÂN BẢN */
function allocateId(root, name) {
  const slug = slugify(name) || 'bao-gia';
  const base = homeOf(root);
  fs.mkdirSync(base, { recursive: true });
  let id = slug;
  for (let n = 2; fs.existsSync(path.join(base, id)); n += 1) id = `${slug}-${n}`;
  return id;
}

function create(root, { name } = {}) {
  const clean = String(name || '').trim().slice(0, 120);
  if (!clean) fail('Hãy điền tên khách hàng.');
  const id = allocateId(root, clean);
  const folder = path.join(homeOf(root), id);
  fs.mkdirSync(folder, { recursive: true });
  writeJson(quoteFile(folder), defaultQuote(root, clean));
  return { id };
}

function save(root, { id, quote } = {}) {
  const folder = folderOf(root, id);
  const before = readJson(quoteFile(folder));
  const clean = sanitize(root, quote, before);
  writeJson(quoteFile(folder), clean);
  built.delete(id);
  const status = readStatus(folder);
  const computed = pricing.describeQuote(root, { ...clean, id, logo: status.logo || '' });
  return { id, quote: clean, computed };
}

function duplicate(root, { id, name } = {}) {
  const sourceFolder = folderOf(root, id);
  const sourceQuote = readNormalizedQuote(root, sourceFolder);
  const sourceStatus = readStatus(sourceFolder);
  const nextClient = String(name || '').trim().slice(0, 120) || `${sourceQuote.client || id} (Bản sao)`.slice(0, 120);
  const nextId = allocateId(root, nextClient);
  const targetFolder = path.join(homeOf(root), nextId);
  fs.mkdirSync(targetFolder, { recursive: true });
  try {
    const clonedQuote = { ...sourceQuote, client: nextClient };
    writeJson(quoteFile(targetFolder), clonedQuote);
    if (sourceStatus.logo) {
      const safeLogo = resolveLogoPath(sourceFolder, sourceStatus.logo);
      if (safeLogo) {
        const targetLogo = path.resolve(targetFolder, safeLogo.rel);
        const targetPrefix = path.resolve(targetFolder) + path.sep;
        if (targetLogo.startsWith(targetPrefix)) {
          fs.mkdirSync(path.dirname(targetLogo), { recursive: true });
          fs.copyFileSync(safeLogo.abs, targetLogo);
          writeStatus(targetFolder, { logo: safeLogo.rel });
        }
      }
    }
    return { id: nextId };
  } catch (error) {
    fs.rmSync(targetFolder, { recursive: true, force: true });
    throw error;
  }
}

// Logo khách hàng riêng cho Quote Builder (PNG, JPG, WEBP, SVG <= 5 MB).
const LOGO = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/svg+xml': 'svg' };
function setLogo(root, { id, type, data } = {}) {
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

/* ---------- BỘ DỰNG TRANG TĨNH SAAS v2 (HTML + CSS + JS, 100% OFFLINE & PRINT A4) ---------- */

const SAAS_QUOTE_CSS = `/* SAAS FINAL QUOTE v2 — White-label design tokens, 100% offline, A4 print-ready */
.quote {
  background: var(--cnv-soft-grey, #f5f6fa);
  color: var(--cnv-heading, #17192d);
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
}
.quote, .quote *, .quote *::before, .quote *::after {
  box-sizing: border-box;
  min-width: 0;
}

/* Header / Hero */
.quote-hero {
  position: relative;
  padding: 48px var(--cnv-page-padding, 48px) 64px;
  color: var(--cnv-on-dark, #ffffff);
}
.quote-hero__inner {
  max-width: var(--cnv-max-width, 1440px);
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px 36px;
}
.quote-hero__text {
  flex: 1 1 520px;
  max-width: 760px;
}
.quote-hero .eyebrow {
  color: var(--cnv-accent-pink, #ff7aa8);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.quote-hero h1 {
  font-size: clamp(28px, 3.2vw, 40px);
  line-height: 1.18;
  letter-spacing: -0.025em;
  margin: 10px 0 10px;
  color: var(--cnv-on-dark, #ffffff);
}
.quote-hero h1 em {
  font-style: normal;
  background: linear-gradient(135deg, var(--cnv-accent-pink, #ff7aa8), var(--cnv-accent-violet, #a78bfa));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.quote-hero__desc {
  color: var(--cnv-on-dark-muted, #cbd5e1);
  font-size: 15px;
  line-height: 1.55;
  max-width: 640px;
}
.quote-hero__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  margin-top: 18px;
}
.quote-meta-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 12.5px;
  line-height: 1.3;
  color: var(--cnv-on-dark-muted, #cbd5e1);
  background: var(--cnv-surface-glass, rgba(255, 255, 255, 0.08));
  border: 1px solid var(--cnv-border-glass, rgba(255, 255, 255, 0.16));
}
.quote-meta-pill b {
  color: var(--cnv-on-dark, #ffffff);
  font-weight: 600;
}
.quote-meta-pill--accent {
  background: rgba(255, 122, 168, 0.14);
  border-color: rgba(255, 122, 168, 0.35);
}
.quote-hero__customer {
  flex: none;
  min-width: 230px;
  max-width: 300px;
  padding: 18px 22px;
  border-radius: 16px;
  background: var(--cnv-surface-glass, rgba(255, 255, 255, 0.08));
  border: 1px solid var(--cnv-border-glass, rgba(255, 255, 255, 0.16));
  text-align: center;
}
.quote-hero__customer .eyebrow {
  color: var(--cnv-on-dark-muted, #cbd5e1);
  font-size: 11px;
  letter-spacing: 0.12em;
}
.quote-hero__logo {
  min-height: 36px;
  margin-top: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.quote-hero__logo:empty {
  display: none;
}
.quote-hero__logo img {
  max-height: 44px;
  max-width: 170px;
  object-fit: contain;
}
.quote-hero__customer strong {
  display: block;
  margin-top: 8px;
  font-size: 16px;
  font-weight: 700;
  color: var(--cnv-on-dark, #ffffff);
  word-break: break-word;
}

/* Main Container */
.quote-container {
  max-width: var(--cnv-max-width, 1440px);
  margin: -34px auto 0;
  padding: 0 var(--cnv-page-padding, 48px) 64px;
  display: grid;
  gap: 24px;
  position: relative;
  z-index: 1;
}

/* 4 Financial KPI Summary Section */
.quote-kpi-card {
  background: var(--cnv-white, #ffffff);
  border: 1px solid var(--cnv-border, #e5e7eb);
  border-radius: 20px;
  padding: 24px;
  box-shadow: var(--cnv-shadow-md, 0 12px 28px -4px rgba(16, 19, 34, 0.08));
  display: grid;
  gap: 18px;
}
.quote-kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 14px;
}
.quote-kpi {
  padding: 18px 20px;
  border-radius: 14px;
  background: var(--cnv-soft-grey, #f5f6fa);
  border: 1px solid var(--cnv-border, #e5e7eb);
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.quote-kpi__label {
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--cnv-muted, #64748b);
}
.quote-kpi__val {
  font-size: 24px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  color: var(--cnv-heading, #17192d);
  word-break: break-word;
}
.quote-kpi__val--strike {
  color: var(--cnv-muted, #64748b);
  text-decoration: line-through;
  text-decoration-thickness: 1.5px;
}
.quote-kpi__sub {
  font-size: 12.5px;
  color: var(--cnv-muted, #64748b);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
.quote-kpi--saving {
  background: #f0fdf4;
  border-color: #bbf7d0;
}
.quote-kpi--saving .quote-kpi__val {
  color: var(--cnv-success, #16a34a);
}
.quote-kpi--primary {
  background: var(--cnv-gradient-dark, linear-gradient(135deg, #101322 0%, #1b1d35 60%, #352152 100%));
  border-color: transparent;
  color: var(--cnv-on-dark, #ffffff);
}
.quote-kpi--primary .quote-kpi__label {
  color: var(--cnv-on-dark-muted, #cbd5e1);
}
.quote-kpi--primary .quote-kpi__val {
  font-size: 28px;
  color: var(--cnv-on-dark, #ffffff);
}
.quote-kpi--primary .quote-kpi__sub {
  color: var(--cnv-on-dark-muted, #cbd5e1);
}

.quote-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 700;
  line-height: 1.4;
  white-space: nowrap;
}
.quote-pill--green {
  background: #dcfce7;
  color: #15803d;
}
.quote-pill--violet {
  background: var(--cnv-soft-violet, #f3efff);
  color: var(--cnv-secondary, #6b5ce7);
}
.quote-pill--pink {
  background: var(--cnv-soft-pink, #fff3f7);
  color: var(--cnv-primary-dark, #c91e50);
}
.quote-pill--amber {
  background: #fef3c7;
  color: #b45309;
}
.quote-pill--slate {
  background: #e2e8f0;
  color: #334155;
}

/* Breakdown Bar in Summary & Stage */
.quote-breakdown {
  padding-top: 14px;
  border-top: 1px solid var(--cnv-border, #e5e7eb);
  display: grid;
  gap: 10px;
}
.quote-breakdown__bar {
  display: flex;
  height: 10px;
  border-radius: 999px;
  overflow: hidden;
  background: var(--cnv-soft-grey, #f5f6fa);
}
.quote-breakdown__seg {
  height: 100%;
}
.quote-breakdown__legend {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 20px;
  font-size: 13px;
  color: var(--cnv-body, #475569);
}
.quote-breakdown__legend li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.quote-breakdown__legend b {
  color: var(--cnv-heading, #17192d);
  font-variant-numeric: tabular-nums;
}
.quote-dot {
  width: 9px;
  height: 9px;
  border-radius: 999px;
  display: inline-block;
  flex: none;
}
.quote-color--0, .quote-folder--core { background: var(--cnv-primary, #e8365d); }
.quote-color--1, .quote-folder--addon { background: var(--cnv-secondary, #6b5ce7); }
.quote-color--2, .quote-folder--custom { background: var(--cnv-accent-pink, #ff7aa8); }
.quote-color--3, .quote-folder--ops { background: var(--cnv-accent-violet, #a78bfa); }
.quote-color--4, .quote-folder--token { background: var(--cnv-primary-dark, #c91e50); }
.quote-color--5, .quote-folder--service { background: #0ea5e9; }

.quote-gift-strip {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px 16px;
  padding: 12px 16px;
  border-radius: 12px;
  background: var(--cnv-soft-violet, #f3efff);
  border: 1px solid rgba(107, 92, 231, 0.2);
  font-size: 13.5px;
  color: var(--cnv-heading, #17192d);
}
.quote-gift-strip b {
  color: var(--cnv-secondary, #6b5ce7);
  font-variant-numeric: tabular-nums;
}

/* Stages */
.quote-stages {
  display: grid;
  gap: 24px;
}
.quote-stage {
  background: var(--cnv-white, #ffffff);
  border: 1px solid var(--cnv-border, #e5e7eb);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: var(--cnv-shadow-sm, 0 2px 8px rgba(16, 19, 34, 0.04));
}
.quote-stage__head {
  padding: 20px 26px;
  background: var(--cnv-gradient-light, linear-gradient(135deg, #fff3f7 0%, #ffffff 50%, #f3efff 100%));
  border-bottom: 1px solid var(--cnv-border, #e5e7eb);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px 24px;
}
.quote-stage__title-wrap {
  display: grid;
  gap: 4px;
}
.quote-stage__eyebrow-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.quote-stage__head .eyebrow {
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: var(--cnv-primary-dark, #c91e50);
}
.quote-stage__head h2 {
  font-size: 21px;
  line-height: 1.25;
  color: var(--cnv-heading, #17192d);
}
.quote-stage__total-badge {
  padding: 8px 16px;
  border-radius: 999px;
  background: var(--cnv-white, #ffffff);
  border: 1px solid var(--cnv-border, #e5e7eb);
  font-weight: 800;
  font-size: 16px;
  font-variant-numeric: tabular-nums;
  color: var(--cnv-heading, #17192d);
  white-space: nowrap;
}

/* Transparent SaaS Pricing Table */
.quote-table-wrap {
  width: 100%;
  overflow-x: auto;
}
.quote-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}
.quote-table thead th {
  padding: 12px 14px;
  font-size: 11.5px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--cnv-muted, #64748b);
  background: #fafbfe;
  border-bottom: 1px solid var(--cnv-border, #e5e7eb);
  text-align: left;
  white-space: nowrap;
}
.quote-table thead th.num,
.quote-table tbody td.num {
  text-align: right;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.quote-table thead th.col-no,
.quote-table tbody td.col-no {
  width: 48px;
  text-align: center;
  padding-left: 20px;
}
.quote-table thead th:last-child,
.quote-table tbody td:last-child {
  padding-right: 24px;
}
.quote-table tbody tr {
  border-bottom: 1px solid var(--cnv-border, #e5e7eb);
}
.quote-table tbody tr:last-child {
  border-bottom: 0;
}
.quote-table tbody td {
  padding: 14px;
  vertical-align: top;
}
.quote-no-badge {
  display: inline-grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 700;
  color: var(--cnv-white, #ffffff);
}
.quote-item__title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-weight: 700;
  font-size: 14.5px;
  color: var(--cnv-heading, #17192d);
  line-height: 1.35;
}
.quote-item__sub {
  margin-top: 3px;
  font-size: 12.5px;
  color: var(--cnv-muted, #64748b);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
}
.quote-item__promo-note {
  margin-top: 4px;
  font-size: 12.5px;
  color: var(--cnv-success, #16a34a);
  font-weight: 500;
}
.quote-it__lk {
  all: unset;
  cursor: pointer;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--cnv-primary, #e8365d);
}
.quote-it__lk:hover {
  text-decoration: underline;
}
.quote-it__print-note {
  display: none;
  margin-top: 4px;
  font-size: 11.5px;
  color: var(--cnv-muted, #64748b);
  line-height: 1.4;
}
.quote-qty {
  font-weight: 600;
  color: var(--cnv-heading, #17192d);
  white-space: nowrap;
}
.quote-unit {
  display: block;
  font-size: 12px;
  color: var(--cnv-muted, #64748b);
}
.quote-price-list {
  color: var(--cnv-body, #475569);
}
.quote-price-list--strike {
  color: var(--cnv-muted, #64748b);
  text-decoration: line-through;
}
.quote-price-saving {
  color: var(--cnv-success, #16a34a);
  font-weight: 600;
}
.quote-price-net {
  font-weight: 800;
  font-size: 15px;
  color: var(--cnv-heading, #17192d);
}
.quote-price-net--free {
  color: var(--cnv-success, #16a34a);
}
.quote-price-renewal {
  color: var(--cnv-body, #475569);
  font-weight: 600;
}
.quote-price-renewal__list {
  display: block;
  font-size: 11.5px;
  font-weight: 400;
  color: var(--cnv-muted, #64748b);
  text-decoration: line-through;
}

/* Stage Footer */
.quote-stage__foot {
  background: #fafbfe;
  border-top: 1px solid var(--cnv-border, #e5e7eb);
  padding: 16px 26px 20px;
  display: grid;
  gap: 8px;
}
.quote-foot-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: baseline;
  gap: 6px 16px;
  font-size: 13.5px;
  color: var(--cnv-body, #475569);
}
.quote-foot-row b {
  color: var(--cnv-heading, #17192d);
  font-variant-numeric: tabular-nums;
}
.quote-foot-row--saving b {
  color: var(--cnv-success, #16a34a);
}
.quote-foot-row--gift b {
  color: var(--cnv-secondary, #6b5ce7);
}
.quote-foot-total {
  margin-top: 6px;
  padding-top: 14px;
  border-top: 1px solid var(--cnv-border, #e5e7eb);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 10px 24px;
}
.quote-foot-total__left {
  font-size: 13.5px;
  color: var(--cnv-body, #475569);
}
.quote-foot-total__left b {
  color: var(--cnv-heading, #17192d);
}
.quote-foot-total__val {
  font-size: 28px;
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  background: var(--cnv-gradient-brand, linear-gradient(135deg, #c91e50 0%, #e8365d 50%, #6b5ce7 100%));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.quote-stage__chart {
  padding: 0 26px 18px;
  background: #fafbfe;
}

/* Stream B (Metered), Stream C (Confirm), Payment Schedule Cards */
.quote-card {
  background: var(--cnv-white, #ffffff);
  border: 1px solid var(--cnv-border, #e5e7eb);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: var(--cnv-shadow-sm, 0 2px 8px rgba(16, 19, 34, 0.04));
}
.quote-card--metered {
  border-color: rgba(107, 92, 231, 0.35);
}
.quote-card--confirm {
  border-color: rgba(217, 119, 6, 0.45);
  background: #fffbeb;
}
.quote-card__head {
  padding: 16px 24px;
  border-bottom: 1px solid var(--cnv-border, #e5e7eb);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px 16px;
}
.quote-card--metered .quote-card__head {
  background: var(--cnv-soft-violet, #f3efff);
}
.quote-card--confirm .quote-card__head {
  background: #fef3c7;
  border-bottom-color: rgba(217, 119, 6, 0.25);
}
.quote-card__head h3 {
  font-size: 16px;
  font-weight: 700;
  color: var(--cnv-heading, #17192d);
}
.quote-card__note {
  padding: 12px 24px;
  font-size: 13px;
  color: var(--cnv-muted, #64748b);
  background: #fafbfe;
  border-top: 1px solid var(--cnv-border, #e5e7eb);
}
.quote-card--confirm .quote-card__note {
  background: #fffbeb;
  color: #92400e;
  border-top-color: rgba(217, 119, 6, 0.2);
}
.quote-payment-foot td {
  font-weight: 700;
  background: #fafbfe;
  border-top: 2px solid var(--cnv-border, #e5e7eb);
}

/* Footer Accordions */
.quote-footer {
  display: grid;
  gap: 12px;
}
.quote-footer details {
  background: var(--cnv-white, #ffffff);
  border: 1px solid var(--cnv-border, #e5e7eb);
  border-radius: 14px;
  padding: 16px 22px;
}
.quote-footer summary {
  cursor: pointer;
  font-weight: 700;
  font-size: 15px;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 4px 12px;
  color: var(--cnv-heading, #17192d);
}
.quote-footer summary span + span {
  color: var(--cnv-muted, #64748b);
  font-weight: 500;
  font-size: 13px;
}
.quote-footer .gift-list {
  list-style: none;
  margin: 14px 0 0;
  padding: 0;
  display: grid;
  gap: 8px;
  font-size: 14px;
}
.quote-footer .gift-list li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding-top: 8px;
  border-top: 1px solid var(--cnv-border, #e5e7eb);
}
.quote-footer .gift-list li:first-child {
  padding-top: 0;
  border-top: 0;
}
.aftersale-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 12px;
  font-size: 13.5px;
}
.aftersale-table th {
  text-align: left;
  font-size: 11.5px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--cnv-muted, #64748b);
  padding: 8px 10px;
  border-bottom: 1px solid var(--cnv-border, #e5e7eb);
}
.aftersale-table td {
  padding: 9px 10px;
  border-bottom: 1px solid var(--cnv-border, #e5e7eb);
  vertical-align: top;
}
.aftersale-table tr:last-child td {
  border-bottom: 0;
}
.aftersale-note {
  color: var(--cnv-muted, #64748b);
  font-size: 12.5px;
}
.aftersale-value {
  white-space: nowrap;
  font-weight: 600;
}
.notes-list {
  margin: 12px 0 0;
  padding-left: 20px;
  display: grid;
  gap: 6px;
  font-size: 13.5px;
  color: var(--cnv-body, #475569);
}

/* Detail Dialog */
.quote-detail {
  border: 0;
  border-radius: 16px;
  padding: 22px 24px;
  max-width: 440px;
  width: calc(100% - 36px);
  box-shadow: 0 20px 48px rgba(16, 19, 34, 0.22);
}
.quote-detail[open] {
  display: grid;
  gap: 10px;
}
.quote-detail::backdrop {
  background: rgba(16, 19, 34, 0.45);
}
.quote-detail h3 {
  margin: 0;
  font-size: 17px;
  color: var(--cnv-heading, #17192d);
}
.quote-detail p {
  margin: 0;
  color: var(--cnv-body, #475569);
  font-size: 14px;
  line-height: 1.55;
  white-space: pre-line;
}
.quote-detail button {
  justify-self: end;
  cursor: pointer;
  border: 0;
  background: none;
  color: var(--cnv-primary, #e8365d);
  font-weight: 700;
  font-size: 14px;
  padding: 6px 4px;
}
.quote-empty {
  background: var(--cnv-white, #ffffff);
  border: 1px dashed var(--cnv-border, #e5e7eb);
  border-radius: 16px;
  padding: 40px 24px;
  text-align: center;
  color: var(--cnv-muted, #64748b);
}

/* Responsive */
@media (max-width: 1099px) {
  .quote-kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 767px) {
  .quote-hero {
    padding: 32px 16px 48px;
  }
  .quote-container {
    padding: 0 16px 48px;
    margin-top: -24px;
  }
  .quote-kpi-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .quote-stage__head,
  .quote-stage__foot,
  .quote-card__head {
    padding-inline: 16px;
  }
  .quote-table thead th,
  .quote-table tbody td {
    padding: 10px 8px;
    font-size: 12.5px;
  }
  .quote-foot-total__val {
    font-size: 22px;
  }
}

/* A4 Print / PDF Export */
@page {
  size: A4 portrait;
  margin: 12mm 11mm;
}
@media print {
  * {
    print-color-adjust: exact !important;
    -webkit-print-color-adjust: exact !important;
  }
  .quote {
    background: #ffffff !important;
  }
  .quote-hero {
    padding: 18px 20px 22px !important;
    border-radius: 14px;
    margin-bottom: 14px;
  }
  .quote-hero h1 {
    font-size: 22px !important;
    margin: 6px 0 !important;
  }
  .quote-hero h1 em {
    background: none !important;
    -webkit-background-clip: border-box !important;
    background-clip: border-box !important;
    color: var(--cnv-primary-dark, #c91e50) !important;
    -webkit-text-fill-color: currentColor !important;
  }
  .quote-hero__desc {
    font-size: 12px !important;
  }
  .quote-hero__customer {
    min-width: 170px;
    padding: 10px 14px;
  }
  .quote-container {
    max-width: none !important;
    margin: 0 !important;
    padding: 0 !important;
    gap: 14px !important;
  }
  .quote-kpi-card {
    padding: 14px !important;
    box-shadow: none !important;
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .quote-kpi-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    gap: 8px !important;
  }
  .quote-kpi {
    padding: 10px 12px !important;
  }
  .quote-kpi__val {
    font-size: 16px !important;
  }
  .quote-kpi--primary .quote-kpi__val {
    font-size: 18px !important;
  }
  .quote-stage,
  .quote-card {
    box-shadow: none !important;
    border-radius: 12px !important;
  }
  .quote-stage__head {
    padding: 12px 16px !important;
    break-after: avoid;
    page-break-after: avoid;
  }
  .quote-stage__head h2 {
    font-size: 16px !important;
  }
  .quote-table-wrap {
    overflow: visible !important;
  }
  .quote-table {
    font-size: 11px !important;
  }
  .quote-table thead {
    display: table-header-group;
  }
  .quote-table thead th,
  .quote-table tbody td {
    padding: 7px 8px !important;
  }
  .quote-table tbody tr,
  .quote-stage__foot,
  .quote-card,
  .quote-footer details {
    break-inside: avoid;
    page-break-inside: avoid;
  }
  .quote-foot-total__val {
    font-size: 20px !important;
    background: none !important;
    -webkit-background-clip: border-box !important;
    background-clip: border-box !important;
    color: var(--cnv-primary-dark, #c91e50) !important;
    -webkit-text-fill-color: currentColor !important;
  }
  h2, h3, h4 {
    break-after: avoid;
    page-break-after: avoid;
  }
  .quote-it__lk,
  .quote-detail {
    display: none !important;
  }
  .quote-it__print-note {
    display: block !important;
  }
}
`;

const SAAS_QUOTE_JS = `/* SAAS FINAL QUOTE v2: render toàn bộ từ dữ liệu server đã tính sẵn (window.CNV_SECTION_QUOTE).
   Không tính toán lại tiền ở trình duyệt; chạy 100% offline không cần fetch/module. */
(() => {
  const quote = window.CNV_SECTION_QUOTE || window.CNV_SECTION?.quote;
  const $ = (id) => document.getElementById(id);
  const el = (tag, props = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [key, val] of Object.entries(props)) {
      if (key.startsWith('aria-') || key.startsWith('data-')) node.setAttribute(key, String(val));
      else node[key] = val;
    }
    for (const child of children) {
      if (child !== null && child !== undefined && child !== false) node.append(child);
    }
    return node;
  };
  const fmtVnd = (n) => {
    const rounded = Math.round(Number(n) || 0);
    return String(Math.abs(rounded)).replace(/\\B(?=(\\d{3})+(?!\\d))/g, '.') + 'đ';
  };
  const fmtPct = (n) => String(n).replace('.', ',');

  function openDetail(line, trigger) {
    const box = $('q-detail');
    if (!box) return;
    box.querySelector('h3').textContent = line.name || '';
    box.querySelector('p').textContent = line.note || '';
    if (typeof window.cnvOpenSectionDialog === 'function') {
      window.cnvOpenSectionDialog(box, trigger);
    } else {
      if (box.open) box.close();
      box.showModal();
    }
  }

  $('q-detail-close')?.addEventListener('click', () => $('q-detail')?.close());
  $('q-detail')?.addEventListener('click', (event) => {
    if (event.target === event.currentTarget) event.currentTarget.close();
  });

  function promoBadge(line) {
    if (line.promo === 'free') {
      return el('span', { className: 'quote-pill quote-pill--green' }, line.freeR ? 'Miễn phí (kể cả gia hạn)' : 'Tặng miễn phí');
    }
    if (line.promo === 'discount_percent' && line.discountValue > 0) {
      return el('span', { className: 'quote-pill quote-pill--green' }, '−' + fmtPct(line.discountValue) + '%');
    }
    if (line.promo === 'discount_amount' && line.linePromoY > 0) {
      return el('span', { className: 'quote-pill quote-pill--green' }, '−' + fmtVnd(line.linePromoY));
    }
    if (line.promo === 'bonus' && line.months > 0) {
      return el('span', { className: 'quote-pill quote-pill--violet' }, '+' + line.months + ' tháng');
    }
    return null;
  }

  function renderMeta(q) {
    const pills = [];
    if (q.quoteCode) pills.push(el('span', { className: 'quote-meta-pill' }, 'Mã: ', el('b', {}, q.quoteCode)));
    if (q.dateTxt || q.date) pills.push(el('span', { className: 'quote-meta-pill' }, 'Ngày lập: ', el('b', {}, q.dateTxt || q.date)));
    if (q.validUntil) pills.push(el('span', { className: 'quote-meta-pill quote-meta-pill--accent' }, 'Hiệu lực đến: ', el('b', {}, q.validUntil)));
    const activeStages = (q.stages || []).filter((s) => (s.fixedLines?.length || 0) + (s.meteredLines?.length || 0) + (s.confirmLines?.length || 0) > 0).length || (q.stages || []).length;
    if (activeStages > 0) pills.push(el('span', { className: 'quote-meta-pill' }, el('b', {}, activeStages + ' giai đoạn')));
    $('q-meta')?.replaceChildren(...pills);
  }

  function renderSummary(q) {
    const s = q.summary;
    if (!s || q.show?.summary === false || !s.fixedCount) return null;
    const hasDiscount = s.totalDiscount > 0;
    const renewalHasDiscount = s.listRenewal > s.netRenewal && s.netRenewal > 0;

    const kpi1 = el('div', { className: 'quote-kpi' },
      el('span', { className: 'quote-kpi__label' }, 'Tổng giá niêm yết'),
      el('b', { className: 'quote-kpi__val' + (hasDiscount ? ' quote-kpi__val--strike' : '') }, s.listTotalTxt),
      el('span', { className: 'quote-kpi__sub' }, s.fixedCount + ' hạng mục ngân sách cố định'));

    const kpi2 = el('div', { className: 'quote-kpi' + (hasDiscount ? ' quote-kpi--saving' : '') },
      el('span', { className: 'quote-kpi__label' }, 'Tổng ưu đãi & tiết kiệm'),
      el('b', { className: 'quote-kpi__val' }, hasDiscount ? s.totalDiscountTxt : '0đ'),
      el('span', { className: 'quote-kpi__sub' },
        s.savingPct > 0 ? el('span', { className: 'quote-pill quote-pill--green' }, 'Tiết kiệm ' + fmtPct(s.savingPct) + '%') : 'Áp dụng giá niêm yết'));

    const kpi3 = el('div', { className: 'quote-kpi quote-kpi--primary' },
      el('span', { className: 'quote-kpi__label' }, 'Thành tiền triển khai / Năm 1'),
      el('b', { className: 'quote-kpi__val' }, s.netYear1Txt),
      el('span', { className: 'quote-kpi__sub' }, 'Chưa bao gồm phí lưu lượng (nếu có)'));

    const kpi4 = el('div', { className: 'quote-kpi' },
      el('span', { className: 'quote-kpi__label' }, 'Dự kiến gia hạn / năm sau'),
      el('b', { className: 'quote-kpi__val' }, s.netRenewal > 0 ? s.netRenewalTxt : '0đ'),
      el('span', { className: 'quote-kpi__sub' },
        s.netRenewal === 0
          ? 'Không phát sinh gia hạn'
          : (renewalHasDiscount ? ('/ năm (niêm yết ' + s.listRenewalTxt + ')') : '/ năm')));

    const children = [el('div', { className: 'quote-kpi-grid' }, kpi1, kpi2, kpi3, kpi4)];

    // Thanh tỷ trọng theo giai đoạn (nếu >= 2 giai đoạn có giá trị) hoặc theo nhóm thư mục
    const barItems = (s.stagesChart && s.stagesChart.length >= 2)
      ? s.stagesChart.map((part) => ({ name: part.label + ' · ' + part.name, pct: part.pct, amountTxt: part.amountTxt, cls: 'quote-color--' + part.color }))
      : (s.foldersChart && s.foldersChart.length >= 2)
        ? s.foldersChart.map((part) => ({ name: part.name, pct: part.pct, amountTxt: part.amountTxt, cls: 'quote-folder--' + part.id }))
        : [];

    if (barItems.length >= 2) {
      children.push(el('div', { className: 'quote-breakdown' },
        el('div', { className: 'quote-breakdown__bar' },
          ...barItems.map((part) => el('span', { className: 'quote-breakdown__seg ' + part.cls, style: 'width:' + part.pct + '%', title: part.name + ': ' + part.pct + '%' }))),
        el('ul', { className: 'quote-breakdown__legend' },
          ...barItems.map((part) => el('li', {},
            el('i', { className: 'quote-dot ' + part.cls }),
            el('span', {}, part.name),
            el('b', {}, part.amountTxt + ' (' + fmtPct(part.pct) + '%)'))))));
    }

    if (s.giftValue > 0) {
      children.push(el('div', { className: 'quote-gift-strip' },
        el('span', {}, 'Quà tặng thêm thời gian sử dụng (không trừ vào tổng thanh toán)'),
        el('b', {}, '+' + s.giftValueTxt)));
    }

    return el('section', { className: 'quote-kpi-card', 'aria-label': 'Tổng hợp tài chính' }, ...children);
  }

  function renderStage(stage) {
    const fixed = stage.fixedLines || [];
    if (!fixed.length) return null;

    const tbodyRows = fixed.map((line, idx) => {
      const hasSaving = line.lineSavingY > 0;
      const renewalDiscounted = line.lineListR > line.lineNetR && line.lineListR > 0;
      const promoCell = line.lineSavingY > 0
        ? el('span', { className: 'quote-price-saving' }, line.lineSavingYTxt)
        : (line.promo === 'bonus' && line.months > 0
          ? el('span', { className: 'quote-pill quote-pill--violet' }, '+' + line.months + ' tháng')
          : el('span', { className: 'quote-unit' }, '—'));

      const detailBtn = line.note
        ? el('button', { type: 'button', className: 'quote-it__lk', onclick: (ev) => openDetail(line, ev.currentTarget) }, 'Xem chi tiết')
        : null;

      return el('tr', {},
        el('td', { className: 'col-no' }, el('span', { className: 'quote-no-badge quote-folder--' + (line.folder || 'addon') }, String(idx + 1))),
        el('td', {},
          el('div', { className: 'quote-item__title' },
            el('span', {}, line.name),
            promoBadge(line)),
          el('div', { className: 'quote-item__sub' },
            line.group && el('span', {}, line.group),
            detailBtn),
          line.promoNote && el('div', { className: 'quote-item__promo-note' }, line.promoNote),
          line.note && el('div', { className: 'quote-it__print-note' }, line.note)),
        el('td', {},
          el('span', { className: 'quote-qty' }, '×' + line.qty + ' · ' + (line.cycleLabel || 'Năm đầu')),
          line.unit && el('span', { className: 'quote-unit' }, line.unit)),
        el('td', { className: 'num' },
          el('span', { className: 'quote-price-list' + (hasSaving ? ' quote-price-list--strike' : '') }, line.lineListYTxt)),
        el('td', { className: 'num' }, promoCell),
        el('td', { className: 'num' },
          el('span', { className: 'quote-price-net' + (line.promo === 'free' ? ' quote-price-net--free' : '') }, line.lineNetYTxt)),
        el('td', { className: 'num' },
          el('span', { className: 'quote-price-renewal' }, line.lineNetRTxt),
          renewalDiscounted && el('span', { className: 'quote-price-renewal__list' }, line.lineListRTxt)));
    });

    const discountLabel = stage.discount?.type === 'percent' && stage.discount.value > 0
      ? ('Chiết khấu giai đoạn (' + fmtPct(stage.discount.value) + '%)' + (stage.discount.note ? ' · ' + stage.discount.note : ''))
      : ('Chiết khấu giai đoạn' + (stage.discount?.note ? ' · ' + stage.discount.note : ''));

    const footRows = [
      el('div', { className: 'quote-foot-row' }, el('span', {}, 'Tổng giá niêm yết ' + stage.label), el('b', {}, stage.listTotalTxt)),
    ];
    if (stage.lineSavings > 0) {
      footRows.push(el('div', { className: 'quote-foot-row quote-foot-row--saving' }, el('span', {}, 'Ưu đãi theo hạng mục'), el('b', {}, stage.lineSavingsTxt)));
    }
    if (stage.stageDiscount > 0) {
      footRows.push(el('div', { className: 'quote-foot-row quote-foot-row--saving' }, el('span', {}, discountLabel), el('b', {}, stage.stageDiscountTxt)));
    }
    if (stage.giftValue > 0) {
      footRows.push(el('div', { className: 'quote-foot-row quote-foot-row--gift' }, el('span', {}, 'Quà tặng thêm thời gian sử dụng (không trừ vào tổng)'), el('b', {}, '+' + stage.giftValueTxt)));
    }

    const chartBlock = (stage.chart && stage.chart.length >= 2)
      ? el('div', { className: 'quote-stage__chart' },
        el('div', { className: 'quote-breakdown' },
          el('div', { className: 'quote-breakdown__bar' },
            ...stage.chart.map((part) => el('span', { className: 'quote-breakdown__seg quote-folder--' + part.id, style: 'width:' + part.pct + '%', title: part.name + ': ' + part.pct + '%' }))),
          el('ul', { className: 'quote-breakdown__legend' },
            ...stage.chart.map((part) => el('li', {},
              el('i', { className: 'quote-dot quote-folder--' + part.id }),
              el('span', {}, part.name),
              el('b', {}, fmtPct(part.pct) + '%'))))))
      : null;

    return el('section', { className: 'quote-stage' },
      el('div', { className: 'quote-stage__head' },
        el('div', { className: 'quote-stage__title-wrap' },
          el('div', { className: 'quote-stage__eyebrow-row' },
            el('p', { className: 'eyebrow' }, stage.label),
            stage.timeline && el('span', { className: 'quote-pill quote-pill--violet' }, stage.timeline)),
          el('h2', {}, stage.name)),
        el('span', { className: 'quote-stage__total-badge' }, stage.netYear1Txt)),
      el('div', { className: 'quote-table-wrap' },
        el('table', { className: 'quote-table' },
          el('thead', {},
            el('tr', {},
              el('th', { className: 'col-no' }, 'STT'),
              el('th', {}, 'Hạng mục'),
              el('th', {}, 'SL / Chu kỳ'),
              el('th', { className: 'num' }, 'Niêm yết'),
              el('th', { className: 'num' }, 'Ưu đãi'),
              el('th', { className: 'num' }, 'Thành tiền Năm 1'),
              el('th', { className: 'num' }, 'Gia hạn / năm'))),
          el('tbody', {}, ...tbodyRows))),
      el('div', { className: 'quote-stage__foot' },
        ...footRows,
        el('div', { className: 'quote-foot-total' },
          el('div', { className: 'quote-foot-total__left' },
            'Thành tiền ' + stage.label + ' · Dự kiến gia hạn hằng năm: ',
            el('b', {}, stage.netRenewal > 0 ? stage.netRenewalTxt : '0đ')),
          el('span', { className: 'quote-foot-total__val' }, stage.netYear1Txt))),
      chartBlock);
  }

  function renderMetered(q) {
    const items = q.summary?.meteredLines || [];
    if (!items.length || q.show?.metered === false) return null;
    return el('section', { className: 'quote-card quote-card--metered' },
      el('div', { className: 'quote-card__head' },
        el('h3', {}, 'Chi phí theo lưu lượng (Token / Metered)'),
        el('span', { className: 'quote-pill quote-pill--violet' }, 'Không cộng vào ngân sách cố định')),
      el('div', { className: 'quote-table-wrap' },
        el('table', { className: 'quote-table' },
          el('thead', {},
            el('tr', {},
              el('th', { className: 'col-no' }, 'STT'),
              el('th', {}, 'Hạng mục'),
              el('th', {}, 'Giai đoạn'),
              el('th', {}, 'Đơn vị'),
              el('th', { className: 'num' }, 'Đơn giá tham chiếu'))),
          el('tbody', {}, ...items.map((line, i) => el('tr', {},
            el('td', { className: 'col-no' }, String(i + 1)),
            el('td', {},
              el('div', { className: 'quote-item__title' }, line.name),
              (line.promoNote || line.note) && el('div', { className: 'quote-item__sub' }, line.promoNote || line.note)),
            el('td', {}, line.stageLabel || ''),
            el('td', {}, line.unit || 'lưu lượng'),
            el('td', { className: 'num' }, line.y > 0 ? (line.yTxt + (line.qty > 1 ? ' (×' + line.qty + ')' : '')) : 'Theo thực tế')))))),
      el('div', { className: 'quote-card__note' }, 'Các hạng mục trên được tính theo lượng sử dụng thực tế phát sinh, không cộng vào tổng ngân sách cố định ở trên.'));
  }

  function renderConfirm(q) {
    const items = q.summary?.confirmLines || [];
    if (!items.length) return null;
    return el('section', { className: 'quote-card quote-card--confirm' },
      el('div', { className: 'quote-card__head' },
        el('h3', {}, 'Hạng mục cần xác nhận giá (' + items.length + ')'),
        el('span', { className: 'quote-pill quote-pill--amber' }, 'Chưa cộng vào tổng')),
      el('div', { className: 'quote-table-wrap' },
        el('table', { className: 'quote-table' },
          el('thead', {},
            el('tr', {},
              el('th', { className: 'col-no' }, 'STT'),
              el('th', {}, 'Hạng mục'),
              el('th', {}, 'Giai đoạn'),
              el('th', {}, 'SL / ĐVT'),
              el('th', { className: 'num' }, 'Trạng thái'))),
          el('tbody', {}, ...items.map((line, i) => el('tr', {},
            el('td', { className: 'col-no' }, String(i + 1)),
            el('td', {},
              el('div', { className: 'quote-item__title' }, line.name),
              (line.promoNote || line.note) && el('div', { className: 'quote-item__sub' }, line.promoNote || line.note)),
            el('td', {}, line.stageLabel || ''),
            el('td', {}, '×' + line.qty + (line.unit ? ' ' + line.unit : '')),
            el('td', { className: 'num' }, el('span', { className: 'quote-pill quote-pill--amber' }, 'Cần xác nhận'))))))),
      el('div', { className: 'quote-card__note' }, 'Các hạng mục này chưa có đơn giá chính thức và chưa được cộng vào tổng ngân sách cố định. Cần xác nhận lại trước khi ký hợp đồng.'));
  }

  function renderPayment(q) {
    const rows = q.paymentSchedule || [];
    if (!rows.length || q.show?.paymentTerms === false) return null;
    const totalPct = q.paymentPctTotal ?? rows.reduce((s, r) => s + (Number(r.pct) || 0), 0);
    const totalAmt = rows.reduce((s, r) => s + (Number(r.amount) || 0), 0);
    return el('section', { className: 'quote-card quote-payment' },
      el('div', { className: 'quote-card__head' },
        el('h3', {}, 'Lộ trình thanh toán'),
        Math.abs(totalPct - 100) >= 0.001
          ? el('span', { className: 'quote-pill quote-pill--amber' }, 'Tổng tỷ lệ: ' + fmtPct(totalPct) + '%')
          : el('span', { className: 'quote-pill quote-pill--slate' }, rows.length + ' đợt · 100%')),
      el('div', { className: 'quote-table-wrap' },
        el('table', { className: 'quote-table' },
          el('thead', {},
            el('tr', {},
              el('th', {}, 'Đợt thanh toán'),
              el('th', { className: 'num' }, 'Tỷ lệ'),
              el('th', { className: 'num' }, 'Số tiền (VNĐ)'),
              el('th', {}, 'Mốc nghiệm thu & Ghi chú'))),
          el('tbody', {},
            ...rows.map((term) => el('tr', {},
              el('td', {}, el('strong', {}, term.label)),
              el('td', { className: 'num' }, fmtPct(term.pct) + '%'),
              el('td', { className: 'num' }, el('strong', {}, term.amountTxt)),
              el('td', {}, term.note || '—'))),
            el('tr', { className: 'quote-payment-foot' },
              el('td', {}, 'Tổng cộng theo lộ trình'),
              el('td', { className: 'num' }, fmtPct(totalPct) + '%'),
              el('td', { className: 'num' }, fmtVnd(totalAmt)),
              el('td', {}, 'Áp dụng cho tổng thành tiền triển khai / Năm 1'))))));
  }

  function renderFooter(q) {
    const blocks = [];
    if (q.show?.gifts && q.gift) {
      const items = q.gift.items || [];
      blocks.push(el('details', {},
        el('summary', {},
          el('span', {}, q.gift.title),
          el('span', {}, 'Tổng trị giá ' + fmtVnd(q.gift.total))),
        el('ul', { className: 'gift-list' },
          ...items.map((item) => el('li', {},
            el('span', {}, item.name + (item.conditional ? ' *' : '')),
            el('span', {}, item.value ? fmtVnd(item.value) : '—'))))));
    }
    if (q.after) {
      blocks.push(el('details', {},
        el('summary', {},
          el('span', {}, 'Chế độ sau bán hàng'),
          el('span', {}, q.after.name)),
        el('table', { className: 'aftersale-table' },
          el('thead', {}, el('tr', {}, ...(q.after.columns || []).map((col) => el('th', {}, col)))),
          el('tbody', {}, ...(q.after.rows || []).map((row) => el('tr', {},
            el('td', {}, row.name),
            el('td', { className: 'aftersale-note' }, row.note || ''),
            el('td', { className: 'aftersale-value' }, row.value)))))));
    }
    if (q.notes) {
      blocks.push(el('details', {},
        el('summary', {}, el('span', {}, 'Lưu ý & Điều khoản')),
        el('ol', { className: 'notes-list' }, ...(q.notes.items || []).map((text) => el('li', {}, text)))));
    }
    return blocks;
  }

  function expandAllDetails() {
    for (const node of document.querySelectorAll('.quote-footer details')) node.open = true;
  }

  window.addEventListener('beforeprint', expandAllDetails);

  document.addEventListener('DOMContentLoaded', () => {
    if (!quote) {
      $('q-stages')?.replaceChildren(el('p', { className: 'quote-empty' }, 'Chưa có dữ liệu báo giá.'));
      return;
    }
    $('q-title').textContent = quote.customer?.title || quote.heading?.title || 'Báo giá giải pháp';
    $('q-title-hl').textContent = quote.customer?.titleHl || quote.heading?.titleHl || '';
    $('q-desc').textContent = quote.customer?.desc || quote.heading?.desc || '';
    renderMeta(quote);

    const summaryEl = renderSummary(quote);
    $('q-summary')?.replaceChildren(...(summaryEl ? [summaryEl] : []));

    const stageEls = (quote.stages || []).map(renderStage).filter(Boolean);
    const meteredEl = renderMetered(quote);
    const confirmEl = renderConfirm(quote);
    const paymentEl = renderPayment(quote);

    const hasAnyContent = stageEls.length > 0 || Boolean(meteredEl) || Boolean(confirmEl);
    $('q-stages')?.replaceChildren(...(stageEls.length ? stageEls : (!hasAnyContent ? [el('p', { className: 'quote-empty' }, 'Chưa có hạng mục nào trong báo giá.')] : [])));
    $('q-extras')?.replaceChildren(...[meteredEl, confirmEl, paymentEl].filter(Boolean));
    $('q-footer')?.replaceChildren(...renderFooter(quote));

    if (new URLSearchParams(location.search).get('print') === '1') {
      expandAllDetails();
      setTimeout(() => window.print(), 300);
    }
  });
})();
`;

function renderHtml(quote, computed, logoFile) {
  const title = escHtml(quote.heading?.title || 'Báo giá giải pháp');
  const client = escHtml(quote.client || '[TÊN KHÁCH HÀNG]');
  const logoHtml = logoFile
    ? `<div class="quote-hero__logo is-filled" data-slot="customer-logo"><img src="${escHtml(logoFile)}" alt="Logo ${client}"></div>`
    : '<div class="quote-hero__logo" data-slot="customer-logo"></div>';
  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <title>${title}</title>
  <link rel="stylesheet" href="../../../master/tokens.css">
  <link rel="stylesheet" href="../_shared/section.css">
  <link rel="stylesheet" href="quote.css">
</head>
<body class="cnv-section quote">
  <main>
    <header class="quote-hero dark-section">
      <div class="quote-hero__inner">
        <div class="quote-hero__text">
          <p class="eyebrow" id="sequence"><span data-section-number></span>BÁO GIÁ GIẢI PHÁP</p>
          <h1><span id="q-title"></span> <em id="q-title-hl"></em></h1>
          <p class="quote-hero__desc" id="q-desc"></p>
          <div class="quote-hero__meta" id="q-meta"></div>
        </div>
        <div class="quote-hero__customer">
          <p class="eyebrow">Khách hàng</p>
          ${logoHtml}
          <strong data-slot="customer-name">${client}</strong>
        </div>
      </div>
    </header>
    <div class="quote-container">
      <div id="q-summary"></div>
      <div class="quote-stages" id="q-stages"></div>
      <div class="quote-stages" id="q-extras"></div>
      <div class="quote-footer" id="q-footer"></div>
    </div>
  </main>
  <dialog class="quote-detail" id="q-detail"><h3></h3><p></p><button type="button" id="q-detail-close">Đóng</button></dialog>
  <script>window.CNV_SECTION_QUOTE = ${safeJson(computed)};</script>
  <script src="quote.js"></script>
</body>
</html>
`;
}

function resolveLogoPath(folder, relLogo) {
  if (typeof relLogo !== 'string' || !relLogo.trim()) return null;
  const cleanRel = relLogo.trim();
  if (path.isAbsolute(cleanRel) || cleanRel.includes('\\') || cleanRel.includes('\0')) return null;
  const base = path.resolve(folder);
  const abs = path.resolve(base, cleanRel);
  if (!abs.startsWith(base + path.sep)) return null;
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) return null;
  const ext = path.extname(abs).slice(1).toLowerCase();
  if (!ext || !/^[a-z0-9]+$/.test(ext)) return null;
  return { abs, rel: cleanRel, fileName: `logo.${ext}` };
}

/* DỰNG TRANG TĨNH: nướng sẵn số liệu vào index.html, không phụ thuộc máy chủ lúc chạy trong proposal hay mở từ ổ đĩa. */
function render(root, id) {
  const folder = folderOf(root, id);
  const quote = readNormalizedQuote(root, folder);
  const status = readStatus(folder);
  const safeLogo = resolveLogoPath(folder, status.logo);
  const logo = safeLogo ? safeLogo.rel : '';
  const logoFile = safeLogo ? safeLogo.fileName : '';
  const computed = pricing.describeQuote(root, { ...quote, id, logo });

  const files = new Map();
  files.set('index.html', Buffer.from(renderHtml(quote, computed, logoFile), 'utf8'));
  files.set('quote.css', Buffer.from(SAAS_QUOTE_CSS, 'utf8'));
  files.set('quote.js', Buffer.from(SAAS_QUOTE_JS, 'utf8'));
  if (safeLogo) {
    files.set(logoFile, fs.readFileSync(safeLogo.abs));
  }
  return { files, hash: fingerprint(quote, logo), client: quote.client, computed };
}

const built = new Map();
function cacheStamp(folder) {
  const qMtime = fs.statSync(quoteFile(folder)).mtimeMs;
  const sFile = statusFile(folder);
  const sMtime = fs.existsSync(sFile) ? fs.statSync(sFile).mtimeMs : 0;
  return `${qMtime}:${sMtime}`;
}

function cached(root, id) {
  const folder = folderOf(root, id);
  const stamp = cacheStamp(folder);
  const old = built.get(id);
  if (old?.stamp === stamp && old.root === root) return old;
  const next = { root, stamp, ...render(root, id) };
  built.set(id, next);
  return next;
}

// Xem trước tự phục vụ ở /bao-gia/<id>/, khác độ sâu thư mục thật của library/sections/<id>/,
// nên 2 đường dẫn dùng chung (master, _shared) được viết lại riêng ở đây. File xuất vào thư viện giữ nguyên.
function previewHtml(content) {
  return content.toString('utf8')
    .replaceAll('../../../master/', '../../master/')
    .replaceAll('../_shared/', '../../library/sections/_shared/');
}

function previewFile(root, id, name) {
  const file = name || 'index.html';
  const content = cached(root, id).files.get(file);
  if (content === undefined) return null;
  return file === 'index.html' ? previewHtml(content) : content;
}

/* XUẤT VÀO THƯ VIỆN: qua đúng đường Nhập module, giữ version cũ và trạng thái Nháp/Đã duyệt. */
function toLibrary(root, { id } = {}) {
  const folder = folderOf(root, id);
  const { files, hash, client } = render(root, id);
  const last = readStatus(folder).library;
  const mod = last && library.listModules(root).find((item) => item.id === last.id);
  if (mod && last.hash === hash && last.version === mod.version) {
    fail(`Thư viện đang có đúng bản này rồi (${mod.id} · ${mod.version}).`);
  }
  const list = [...files].map(([name, content]) => ({ path: name, data: Buffer.from(content).toString('base64') }));
  const ready = checkPackage(root, mod ? { id: mod.id, files: list } : { type: 'QUOTE', files: list });
  if (ready.errors.length) fail('Còn lỗi cần xử lý trước.', 422, { issues: ready.errors });
  const saved = saveModule(
    root,
    ready,
    mod
      ? { name: mod.name, description: mod.description, tags: mod.tags }
      : { name: `Báo giá ${client}`, description: `Báo giá dựng bằng Quote Builder cho ${client}.`, tags: [] }
  );
  writeStatus(folder, { library: { id: saved.id, version: saved.version, hash } });
  built.delete(id);
  return { ...saved, updated: Boolean(mod) };
}

function deleteQuote(root, { id } = {}) {
  const folder = folderOf(root, id);
  const trashBase = path.join(homeOf(root), '_da-xoa');
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  let trashName = `${id}-${stamp}`;
  for (let n = 2; fs.existsSync(path.join(trashBase, trashName)); n += 1) trashName = `${id}-${stamp}-${n}`;
  const trashDir = path.join(trashBase, trashName);
  fs.mkdirSync(trashBase, { recursive: true });
  fs.renameSync(folder, trashDir);
  built.delete(id);
  return { id, deleted: true, trashedTo: trashDir };
}

module.exports = {
  list,
  describe,
  create,
  save,
  duplicate,
  deleteQuote,
  setLogo,
  render,
  previewFile,
  toLibrary,
};
