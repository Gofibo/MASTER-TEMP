// Kiểm tra: node scripts/validate.mjs <slug>
// 1) module.json hợp lệ  2) proposal ghim đúng khóa/phiên bản  3) nội dung đúng schema.json
// 4) HTML đã dựng có data-module/data-unit đúng quy ước  5) shell Master Layout: tabs ↔ section khớp 1-1.
// Thoát mã 1 nếu có lỗi.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slug = process.argv[2] || 'demo';
const J = (p) => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const errors = [];
const err = (m) => errors.push(m);

function check(schema, v, where) {
  if (!schema) return;
  const t = schema.type;
  if (t === 'object') {
    if (typeof v !== 'object' || v === null || Array.isArray(v)) return err(`${where}: phải là object`);
    for (const k of schema.required || []) if (!(k in v)) err(`${where}.${k}: thiếu`);
    for (const k of Object.keys(v)) {
      if (schema.properties && !(k in schema.properties)) err(`${where}.${k}: trường không có trong schema`);
      else check(schema.properties?.[k], v[k], `${where}.${k}`);
    }
  } else if (t === 'array') {
    if (!Array.isArray(v)) return err(`${where}: phải là mảng`);
    if (schema.minItems != null && v.length < schema.minItems) err(`${where}: cần ít nhất ${schema.minItems} mục`);
    if (schema.maxItems != null && v.length > schema.maxItems) err(`${where}: tối đa ${schema.maxItems} mục`);
    v.forEach((x, i) => check(schema.items, x, `${where}[${i}]`));
  } else if (t === 'string') {
    if (typeof v !== 'string') return err(`${where}: phải là chuỗi`);
    if (schema.maxLength && [...v].length > schema.maxLength) err(`${where}: dài ${[...v].length} ký tự, tối đa ${schema.maxLength}`);
    if (schema.pattern && !new RegExp(schema.pattern).test(v)) err(`${where}: "${v}" không đúng định dạng`);
  } else if (t === 'integer') {
    if (!Number.isInteger(v)) return err(`${where}: phải là số nguyên`);
    if (schema.minimum != null && v < schema.minimum) err(`${where}: nhỏ hơn ${schema.minimum}`);
    if (schema.maximum != null && v > schema.maximum) err(`${where}: lớn hơn ${schema.maximum}`);
  } else if (t === 'boolean' && typeof v !== 'boolean') err(`${where}: phải là true/false`);
}

const client = J(`clients/${slug}/client.json`);
if (!Array.isArray(client.modules) || client.modules.length === 0) err('client.json: "modules" phải là mảng có ít nhất 1 module');
if (!client.contact?.consultant) err('client.json: thiếu contact.consultant');
if (!client.contact?.zalo) err('client.json: thiếu contact.zalo');
const ids = new Set();
const tabLabels = new Set();
let html = '';
for (const entry of client.modules) {
  const [kind, id] = entry.module.split(':');
  if (!entry.tab) err(`${entry.module}: thiếu nhãn "tab" trong client.json`);
  else if (tabLabels.has(entry.tab)) err(`${entry.module}: nhãn tab "${entry.tab}" trùng với module khác`);
  else tabLabels.add(entry.tab);
  const dir = `sections/${id}`;
  if (!fs.existsSync(path.join(ROOT, dir, 'module.json'))) { err(`${entry.module}: không có module.json`); continue; }
  const man = J(`${dir}/module.json`);
  if (man.key !== entry.module) err(`${dir}: key "${man.key}" không khớp`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(man.id)) err(`${man.key}: id phải là kebab-case`);
  if (man.version !== entry.version) err(`${man.key}: proposal ghim ${entry.version}, thư viện có ${man.version}`);
  for (const f of ['entry', 'schema', 'guideline', 'version', 'status', 'requires']) if (!(f in man)) err(`${man.key}: module.json thiếu "${f}"`);
  if (ids.has(man.key)) err(`${man.key}: khai báo hai lần`); ids.add(man.key);
  if (!html) html = fs.readFileSync(path.join(ROOT, 'dist', slug, 'index.html'), 'utf8');
  check(J(`${dir}/${man.schema}`), J(`clients/${slug}/${entry.content}`), entry.content);
  if (!html.includes(`data-module="${man.key}"`)) err(`${man.key}: HTML dựng ra thiếu data-module`);
  if (!html.includes(`id="mod-${kind}-${id}"`)) err(`${man.key}: thiếu DOM id mod-${kind}-${id}`);
  if (man.kind === 'section' && !html.includes(`data-tab-target="mod-${kind}-${id}"`)) err(`${man.key}: Master Layout thiếu tab trỏ tới section này`);
  if (man.kind === 'section' && !html.includes(`data-tab-section id="tab-${id}"`)) err(`${man.key}: HTML thiếu khối data-tab-section id="tab-${id}"`);
  const unitRe = /^[a-z]+:[A-Za-z0-9_-]+$/;
  for (const m of html.matchAll(/data-unit="([^"]*)"/g)) if (!unitRe.test(m[1])) err(`${man.key}: data-unit "${m[1]}" sai định dạng`);
  if (!/data-unit="/.test(html)) err(`${man.key}: không có data-unit nào`);
}
if (html) {
  if (!html.includes('site-header')) err('HTML dựng ra thiếu shell Master Layout (header)');
  if (!html.includes('site-footer')) err('HTML dựng ra thiếu shell Master Layout (footer)');
  const tabCount = (html.match(/data-tab-target=/g) || []).length;
  const secCount = (html.match(/data-tab-section /g) || []).length;
  if (tabCount !== client.modules.length) err(`Master Layout: ${tabCount} tab nhưng proposal khai báo ${client.modules.length} module`);
  if (secCount !== client.modules.length) err(`Master Layout: ${secCount} khối data-tab-section nhưng proposal khai báo ${client.modules.length} module`);
} else {
  err('Chưa có HTML dựng — chạy node scripts/build.mjs trước khi validate');
}
if (errors.length) { console.error('LỖI:\n- ' + errors.join('\n- ')); process.exit(1); }
console.log(`Hợp lệ: ${client.modules.length} module qua Master Layout trong proposal "${slug}".`);