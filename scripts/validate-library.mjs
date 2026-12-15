#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import automation from '../proposal-builder/automation-tags.cjs';
import flowRules from '../proposal-builder/flow-rules.cjs';
import overviewRules from '../proposal-builder/overview-rules.cjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const flowTypes = new Set(['Static Image', 'Motion', 'Code-based', 'Mobile Journey']);
const statuses = new Set(['draft', 'review', 'approved', 'archived']);
const automationTags = new Set(automation.readTags(root).map((item) => item.tag));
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

// Luồng theo khung chuẩn phải đạt đủ điều kiện như khi nhập vào Builder. Luồng cũ chỉ báo nhắc.
const flowBase = fs.readFileSync(path.join(root, 'templates', 'modules', 'flow', flowRules.BASE), 'utf8');
function checkFlowRules(directory, entryHtml, metadataFile) {
  const entry = path.join(directory, entryHtml || '');
  if (!fs.existsSync(entry) || !flowRules.isKitFlow(fs.readFileSync(entry, 'utf8'))) { warning(metadataFile, 'Luồng cũ, chưa theo khung chuẩn.'); return; }
  const names = fs.readdirSync(directory, { recursive: true }).map((name) => name.split(path.sep).join('/'));
  const files = new Map(names.filter((name) => /\.(html|css)$/i.test(name)).map((name) => [name, fs.readFileSync(path.join(directory, name), 'utf8')]));
  for (const message of flowRules.checkFlow(files, names)) error(metadataFile, message);
  if (files.get(flowRules.BASE) !== flowBase) error(metadataFile, 'flow-base.css khác bản chuẩn trong templates/modules/flow.');
}

// Trang Tổng quan: file khung phải đúng bản chuẩn; bản của từng khách phải đạt đủ điều kiện nhập.
function checkOverviewRules(directory, meta, metadataFile) {
  const names = fs.readdirSync(directory, { recursive: true }).map((name) => name.split(path.sep).join('/'));
  const files = new Map(names.filter((name) => /\.(html|css|js)$/i.test(name)).map((name) => [name, fs.readFileSync(path.join(directory, name), 'utf8')]));
  for (const base of overviewRules.BASES) {
    if (files.get(base) !== fs.readFileSync(path.join(root, 'templates', 'modules', 'overview', base), 'utf8')) error(metadataFile, `${base} khác bản chuẩn trong templates/modules/overview.`);
  }
  if (meta.id === 'overview') return; // Trang mẫu còn nguyên nội dung mẫu.
  const sample = fs.readFileSync(path.join(root, 'library', 'sections', 'overview', overviewRules.ENTRY), 'utf8');
  for (const message of overviewRules.checkOverview(files, names, sample)) error(metadataFile, message);
}

function checkPackage(kind, directory, metadataFile) {
  packageCount += 1;
  const meta = parseMetadata(metadataFile);
  if (!meta || typeof meta !== 'object' || Array.isArray(meta)) return;
  const entryHtml = meta.html || meta.src;
  const required = ['name', 'version', 'status', ...(kind === 'section' ? ['id'] : [])];
  for (const key of required) if (typeof meta[key] !== 'string' || !meta[key].trim()) error(metadataFile, `Thiếu trường bắt buộc "${key}".`);
  if (typeof entryHtml !== 'string' || !entryHtml.trim()) error(metadataFile, 'Thiếu trường html (hoặc src trong package legacy).');
  if (!/^[0-9]+\.[0-9]+\.[0-9]+$/.test(meta.version || '')) error(metadataFile, 'version phải theo MAJOR.MINOR.PATCH.');
  if (!statuses.has(meta.status)) error(metadataFile, `status phải là một trong: ${[...statuses].join(', ')}.`);
  if (typeof meta.simulation !== 'boolean') error(metadataFile, 'simulation phải là boolean.');

  if (kind === 'section') {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(meta.id || '')) error(metadataFile, 'Section ID chỉ dùng chữ thường, số và dấu gạch ngang.');
    checkDocument(directory, entryHtml, metadataFile, 'html/src');
    checkDocument(directory, meta.printSrc, metadataFile, 'printSrc');
    if (meta.module === 'overview') checkOverviewRules(directory, meta, metadataFile);
  } else {
    if (/[#%?]/.test(path.basename(directory))) error(metadataFile, 'Tên thư mục luồng không dùng được các ký tự # % ?.');
    if (!Array.isArray(meta.automations) || !meta.automations.length) warning(metadataFile, 'Luồng chưa gắn thẻ automation.');
    else for (const tag of meta.automations) if (!automationTags.has(tag)) error(metadataFile, `Thẻ không có trong danh mục: ${tag}`);
    if (!flowTypes.has(meta.type)) error(metadataFile, `type phải là một trong: ${[...flowTypes].join(', ')}.`);
    if (!['shared', 'customer-specific'].includes(meta.scope)) error(metadataFile, 'scope phải là shared hoặc customer-specific.');
    if (meta.scope === 'customer-specific' && (typeof meta.customer !== 'string' || !meta.customer.trim())) error(metadataFile, 'Flow customer-specific cần có customer.');
    checkDocument(directory, entryHtml, metadataFile, 'html', true);
    checkFlowRules(directory, entryHtml, metadataFile);
  }

  const seen = ids[kind];
  if (kind === 'section' && meta.id) {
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
walkPackages(path.join(root, 'library', 'loyalty-flows'), false, (dir, meta) => checkPackage('flow', dir, meta));

for (const message of warnings) console.warn(`WARN ${message}`);
for (const message of errors) console.error(`ERROR ${message}`);
if (errors.length) {
  console.error(`Library validation failed: ${errors.length} error(s), ${warnings.length} warning(s), ${packageCount} package(s).`);
  process.exitCode = 1;
} else {
  console.log(`Library validation passed: ${packageCount} package(s), ${warnings.length} warning(s).`);
}
