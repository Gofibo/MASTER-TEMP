'use strict';
// LƯU TRỮ: đọc/ghi quote.json của từng khách trong quote-builder/clients/<slug>/.
// Tách khỏi quote-engine.cjs (tính toán thuần) để engine không đụng tới file.

const fs = require('node:fs');
const path = require('node:path');
const { file: workspaceFile } = require('../proposal-builder/workspace.cjs');
const engine = require('./quote-engine.cjs');

const clientsDir = (root) => workspaceFile(root, 'quote-builder', 'clients');

function slugify(name) {
  const base = String(name || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '') // bỏ dấu
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || 'khach';
}

function uniqueSlug(root, name) {
  const base = slugify(name);
  let slug = base, n = 2;
  while (fs.existsSync(path.join(clientsDir(root), slug))) slug = `${base}-${n++}`;
  return slug;
}

function quoteFile(root, slug) {
  return path.join(clientsDir(root), slug, 'quote.json');
}

function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const temp = `${file}.tmp`;
  fs.writeFileSync(temp, JSON.stringify(data, null, 2) + '\n');
  fs.renameSync(temp, file);
}

function listClients(root) {
  const dir = clientsDir(root);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
    .map((entry) => {
      const file = quoteFile(root, entry.name);
      if (!fs.existsSync(file)) return null;
      const quote = JSON.parse(fs.readFileSync(file, 'utf8'));
      const stat = fs.statSync(file);
      return { slug: entry.name, customerName: quote.customerName, updatedAt: stat.mtime.toISOString() };
    })
    .filter(Boolean)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

function loadQuote(root, slug) {
  const file = quoteFile(root, slug);
  if (!fs.existsSync(file)) throw new engine.UserError(`Không tìm thấy khách "${slug}".`);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function saveQuote(root, slug, quote) {
  writeJson(quoteFile(root, slug), quote);
  return quote;
}

function createQuote(root, customerName) {
  const clean = String(customerName || '').trim();
  if (!clean) throw new engine.UserError('Hãy điền tên khách hàng.');
  const slug = uniqueSlug(root, clean);
  const quote = engine.emptyQuote(clean);
  saveQuote(root, slug, quote);
  return { slug, quote };
}

module.exports = { slugify, listClients, loadQuote, saveQuote, createQuote };
