#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const flowTypes = new Set(['Static Image', 'Motion', 'Code-based', 'Mobile Journey']);
const statuses = new Set(['draft', 'review', 'approved', 'archived']);
const errors = [];
const warnings = [];
const ids = { section: new Map(), flow: new Map() };
let packageCount = 0;

const rel = (file) => path.relative(root, file).split(path.sep).join('/');
const error = (file, message) => errors.push(`${rel(file)}: ${message}`);
const warning = (file, message) => warnings.push(`${rel(file)}: ${message}`);

function walkPackages(base, recursive, visit) {
  if (!fs.existsSync(base)) return;
  for (const entry of fs.readdirSync(base, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.') || entry.name.startsWith('_')) continue;
    const directory = path.join(base, entry.name);
    const metadata = path.join(directory, 'metadata.json');
    if (fs.existsSync(metadata)) visit(directory, metadata);
    else if (!recursive) error(directory, 'Thiếu metadata.json.');
    if (recursive) walkPackages(directory, true, visit);
  }
}

function parseMetadata(file) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch (cause) { error(file, `JSON không hợp lệ (${cause.message}).`); return null; }
}

function packageFile(directory, value, file, field) {
  if (typeof value !== 'string' || !value.trim()) { error(file, `Thiếu đường dẫn ${field}.`); return; }
  if (path.isAbsolute(value) || value.includes('\\') || /^[a-z][a-z\d+.-]*:/i.test(value)) {
    error(file, `${field} phải là đường dẫn tương đối trong package: ${value}`); return;
  }
  const resolved = path.resolve(directory, value.split(/[?#]/)[0]);
  const packageRoot = path.resolve(directory);
  if (resolved !== packageRoot && !resolved.startsWith(packageRoot + path.sep)) {
    error(file, `${field} trỏ ra ngoài package: ${value}`); return;
  }
  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) error(file, `${field} không tồn tại: ${value}`);
  return resolved;
}

function checkDocument(directory, value, file, field, isFlow = false) {
  const htmlFile = packageFile(directory, value, file, field);
  if (!htmlFile) return;
  if (!/\.html?$/i.test(htmlFile)) { error(file, `${field} phải trỏ tới file HTML.`); return; }
  const html = fs.readFileSync(htmlFile, 'utf8');
  if (!/<html\b/i.test(html) || !/<body\b/i.test(html)) error(file, `${value} cần là tài liệu HTML hoàn chỉnh có html và body.`);
  if (isFlow && !/<(?:article|main)\b/i.test(html)) error(file, `${value} cần có article hoặc main làm gốc nội dung flow.`);
}

function checkPackage(kind, directory, metadataFile) {
  packageCount += 1;
  const meta = parseMetadata(metadataFile);
  if (!meta || typeof meta !== 'object' || Array.isArray(meta)) return;
  const entryHtml = meta.html || meta.src;
  const required = ['id', 'name', 'version', 'status'];
  for (const key of required) if (typeof meta[key] !== 'string' || !meta[key].trim()) error(metadataFile, `Thiếu trường bắt buộc "${key}".`);
  if (typeof entryHtml !== 'string' || !entryHtml.trim()) error(metadataFile, 'Thiếu trường html (hoặc src trong package legacy).');
  if (!/^[0-9]+\.[0-9]+\.[0-9]+$/.test(meta.version || '')) error(metadataFile, 'version phải theo MAJOR.MINOR.PATCH.');
  if (!statuses.has(meta.status)) error(metadataFile, `status phải là một trong: ${[...statuses].join(', ')}.`);
  const legacyPendingFlow = kind === 'flow' && meta.id === 'PENDING';
  if (typeof meta.simulation !== 'boolean' && !legacyPendingFlow) error(metadataFile, 'simulation phải là boolean.');

  if (kind === 'section') {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(meta.id || '')) error(metadataFile, 'Section ID chỉ dùng chữ thường, số và dấu gạch ngang.');
    checkDocument(directory, entryHtml, metadataFile, 'html/src');
    checkDocument(directory, meta.printSrc, metadataFile, 'printSrc');
  } else {
    if (meta.id === 'PENDING') warning(metadataFile, 'Flow chưa có ID chính thức; chỉ dùng cho package draft/customer-specific cũ.');
    else if (!/^LOY-\d{3,}$/.test(meta.id || '')) error(metadataFile, 'Loyalty Flow ID cần dạng LOY-###.');
    if (!flowTypes.has(meta.type)) error(metadataFile, `type phải là một trong: ${[...flowTypes].join(', ')}.`);
    if (!['shared', 'customer-specific'].includes(meta.scope)) error(metadataFile, 'scope phải là shared hoặc customer-specific.');
    if (meta.scope === 'customer-specific' && (typeof meta.customer !== 'string' || !meta.customer.trim())) error(metadataFile, 'Flow customer-specific cần có customer.');
    if (legacyPendingFlow) packageFile(directory, entryHtml, metadataFile, 'html');
    else checkDocument(directory, entryHtml, metadataFile, 'html', true);
  }

  const seen = ids[kind];
  if (meta.id && meta.id !== 'PENDING') {
    const prior = seen.get(meta.id.toLowerCase());
    if (prior) error(metadataFile, `ID trùng với ${rel(prior)}.`);
    else seen.set(meta.id.toLowerCase(), metadataFile);
  }
  if (meta.assets !== undefined) {
    if (!Array.isArray(meta.assets)) error(metadataFile, 'assets phải là danh sách đường dẫn tương đối.');
    else for (const asset of meta.assets) packageFile(directory, asset, metadataFile, 'assets');
  }
  if (meta.guideline) {
    const guide = path.resolve(directory, meta.guideline);
    if (!fs.existsSync(guide) || !fs.statSync(guide).isFile()) error(metadataFile, `Không tìm thấy guideline: ${meta.guideline}`);
  }
}

walkPackages(path.join(root, 'library', 'sections'), false, (dir, meta) => checkPackage('section', dir, meta));
walkPackages(path.join(root, 'library', 'loyalty-flows'), true, (dir, meta) => checkPackage('flow', dir, meta));

for (const message of warnings) console.warn(`WARN ${message}`);
for (const message of errors) console.error(`ERROR ${message}`);
if (errors.length) {
  console.error(`Library validation failed: ${errors.length} error(s), ${warnings.length} warning(s), ${packageCount} package(s).`);
  process.exitCode = 1;
} else {
  console.log(`Library validation passed: ${packageCount} package(s), ${warnings.length} warning(s).`);
}
