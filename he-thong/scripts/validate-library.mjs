#!/usr/bin/env node
// KIỂM TRA THƯ VIỆN: mọi module trong library/ có tờ khai module.json đúng, đủ file và đạt luật của loại đó.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import library from '../proposal-builder/library.cjs';
import workspace from '../proposal-builder/workspace.cjs';
import flowRules from '../proposal-builder/flow-rules.cjs';
import overviewRules from '../proposal-builder/overview-rules.cjs';

const system = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const root = workspace.fromEnvironment(system);
const flowTypes = new Set(['Static Image', 'Motion', 'Code-based', 'Mobile Journey']);
const tagsOf = { flow: new Set(library.readTags(root).map((item) => item.tag)), section: new Set(library.readUseCases(root).map((item) => item.tag)) };
const types = library.getTypes(root);
const codes = library.readJson(workspace.file(root, 'library', 'module-codes.json'));
const errors = [];
const warnings = [];
const seen = new Map();
let packageCount = 0;

const rel = (file) => path.relative(typeof root === 'string' ? root : root.workspace, file).split(path.sep).join('/');
const error = (file, message) => errors.push(`${rel(file)}: ${message}`);
const warning = (file, message) => warnings.push(`${rel(file)}: ${message}`);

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
const flowBase = fs.readFileSync(workspace.file(root, 'proposal-builder', 'templates', 'modules', 'flow', flowRules.BASE), 'utf8');
// Bản khung 1.0 đã lưu trong các luồng cũ, trước khi đổi thiết kế đầu luồng.
const flowBaseV1Hash = '19a317a075bd3283bd3c5e7bd5480450c23f19a951dd73b087eb9f0024c9dd7b';
function checkFlowRules(directory, entryHtml, metadataFile) {
  const entry = path.join(directory, entryHtml || '');
  if (!fs.existsSync(entry) || !flowRules.isKitFlow(fs.readFileSync(entry, 'utf8'))) { warning(metadataFile, 'Luồng cũ, chưa theo khung chuẩn.'); return; }
  const names = fs.readdirSync(directory, { recursive: true }).map((name) => name.split(path.sep).join('/'));
  const files = new Map(names.filter((name) => /\.(html|css)$/i.test(name)).map((name) => [name, fs.readFileSync(path.join(directory, name), 'utf8')]));
  for (const message of flowRules.checkFlow(files, names)) error(metadataFile, message);
  const base = files.get(flowRules.BASE);
  const isPreviousBase = base && createHash('sha256').update(base.replaceAll('\r\n', '\n')).digest('hex') === flowBaseV1Hash;
  if (base !== flowBase && !isPreviousBase) error(metadataFile, 'flow-base.css không khớp với phiên bản khung chuẩn đã phát hành.');
}

// Trang Tổng quan: file khung phải đúng bản chuẩn; bản của từng khách phải đạt đủ điều kiện nhập.
function checkOverviewRules(directory, meta, metadataFile) {
  const names = fs.readdirSync(directory, { recursive: true }).map((name) => name.split(path.sep).join('/'));
  const files = new Map(names.filter((name) => /\.(html|css|js)$/i.test(name)).map((name) => [name, fs.readFileSync(path.join(directory, name), 'utf8')]));
  for (const base of overviewRules.BASES) {
    if (files.get(base) !== fs.readFileSync(workspace.file(root, 'proposal-builder', 'templates', 'modules', 'overview', base), 'utf8')) error(metadataFile, `${base} khác bản chuẩn trong proposal-builder/templates/modules/overview.`);
  }
  if (meta.frame) return; // Trang mẫu còn nguyên nội dung mẫu.
  const sample = fs.readFileSync(workspace.file(root, 'library', 'sections', 'overview', overviewRules.ENTRY), 'utf8');
  for (const message of overviewRules.checkOverview(files, names, sample)) error(metadataFile, message);
}

function checkPackage(kind, directory) {
  const file = path.join(directory, 'module.json');
  if (fs.existsSync(path.join(directory, 'metadata.json'))) error(directory, 'Còn metadata.json của chuẩn cũ.');
  if (!fs.existsSync(file)) { error(directory, 'Thiếu module.json.'); return; }
  packageCount += 1;
  let meta;
  try { meta = library.readJson(file); } catch (cause) { error(file, `JSON không hợp lệ (${cause.message}).`); return; }
  const type = library.typeOf(meta.id);
  if (!type || (type === 'FLOW') !== (kind === 'flow') || !types[type]) { error(file, `Mã module không đúng dạng hoặc loại chưa được khai báo: ${meta.id}`); return; }
  if (seen.has(meta.id)) error(file, `Mã trùng với ${rel(seen.get(meta.id))}.`);
  seen.set(meta.id, file);
  if (Number(meta.id.split('-').pop()) > (codes[library.prefixOf(type)] || 0)) error(file, 'Mã lớn hơn số cuối đã cấp trong library/module-codes.json.');
  if (typeof meta.name !== 'string' || !meta.name.trim()) error(file, 'Thiếu tên.');
  if (!/^\d+\.\d+\.\d+$/.test(meta.version || '')) error(file, 'version phải có dạng 1.0.0.');
  if (!['draft', 'approved'].includes(meta.status)) error(file, 'status phải là draft hoặc approved.');
  for (const field of ['scope', 'customer', 'printSrc', 'automations']) if (field in meta) error(file, `Trường "${field}" đã bỏ.`);
  if (!Array.isArray(meta.tags)) error(file, 'Thiếu danh sách thẻ.');
  else {
    for (const tag of meta.tags) if (!tagsOf[kind].has(tag)) error(file, `Thẻ không có trong danh mục: ${tag}`);
    if (!meta.tags.length) warning(file, 'Chưa gắn thẻ.');
  }
  checkDocument(directory, meta.html, file, 'html', kind === 'flow');
  if (kind === 'flow') {
    if (!flowTypes.has(meta.type)) error(file, `type phải là một trong: ${[...flowTypes].join(', ')}.`);
    checkFlowRules(directory, meta.html, file);
  } else if (type === 'OVERVIEW') checkOverviewRules(directory, meta, file);
  if (meta.guideline) {
    const logical = path.posix.normalize(path.posix.join('library', kind === 'flow' ? 'loyalty-flows' : 'sections', path.basename(directory), meta.guideline));
    // Tài liệu hướng dẫn nay nằm ở huong-dan-ai/ (workspace hoặc bản đi kèm bộ cài), phần còn lại vẫn ở docs/.
    const name = path.posix.basename(meta.guideline);
    const homes = [workspace.file(root, logical), path.join(system, 'docs', name), path.join(system, 'huong-dan-ai', name)];
    if (typeof root !== 'string') homes.push(path.join(root.workspace, 'huong-dan-ai', name));
    if (!homes.some((home) => fs.existsSync(home))) error(file, `Không tìm thấy guideline: ${meta.guideline}`);
  }
}

for (const [folder, kind] of [['sections', 'section'], ['loyalty-flows', 'flow']]) {
  const base = workspace.file(root, 'library', folder);
  for (const entry of fs.readdirSync(base, { withFileTypes: true })) if (entry.isDirectory() && !/^[._]/.test(entry.name)) checkPackage(kind, path.join(base, entry.name));
}

for (const message of warnings) console.warn(`WARN ${message}`);
for (const message of errors) console.error(`ERROR ${message}`);
if (errors.length) {
  console.error(`Library validation failed: ${errors.length} error(s), ${warnings.length} warning(s), ${packageCount} package(s).`);
  process.exitCode = 1;
} else {
  console.log(`Library validation passed: ${packageCount} package(s), ${warnings.length} warning(s).`);
}
