// Dựng proposal cho một khách: node scripts/build.mjs <slug>
// Đọc clients/<slug>/client.json, tra registry (quét module.json), ghép các section
// vào shell Master Layout (header/tabs/footer) theo khóa + phiên bản, ghi ra dist/<slug>/
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slug = process.argv[2];
if (!slug) { console.error('Dùng: node scripts/build.mjs <slug-khach>'); process.exit(1); }

const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const get = (obj, p) => p.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);
const RAW = new Set(['logo_slot', 'features_json']);

// Mẫu nhỏ: {{a.b}}, {{#each arr}}…{{/each}} với {{@n}} (số thứ tự từ 1)
function render(tpl, ctx) {
  tpl = tpl.replace(/\{\{#each ([\w.]+)\}\}([\s\S]*?)\{\{\/each\}\}/g, (_, p, body) => {
    const arr = get(ctx, p) || [];
    return arr.map((item, i) => render(body, { ...ctx, ...(typeof item === 'object' ? item : { this: item }), '@n': i + 1 })).join('');
  });
  return tpl.replace(/\{\{(@?[\w.]+)\}\}/g, (_, p) => {
    const v = p === '@n' ? ctx['@n'] : get(ctx, p);
    if (v === undefined || v === null) throw new Error('Thiếu giá trị cho {{' + p + '}}');
    return RAW.has(p) ? String(v) : esc(v);
  });
}

const client = JSON.parse(read(`clients/${slug}/client.json`));
const hex = /^#[0-9A-Fa-f]{6}$/;
for (const k of ['color', 'soft', 'screen_bg']) if (!hex.test(client.brand[k])) throw new Error('Màu khách không hợp lệ: brand.' + k);
if (!Array.isArray(client.modules) || client.modules.length === 0) throw new Error('client.json: "modules" phải là mảng có ít nhất 1 module');
if (!client.contact?.consultant) throw new Error('client.json: thiếu contact.consultant (footer Master Layout)');
if (!client.contact?.zalo) throw new Error('client.json: thiếu contact.zalo (footer Master Layout)');

const logoSlot = client.logo
  ? `<div class="logo-slot" style="width:240px;height:96px"><img src="${esc(client.logo.src)}" alt="${esc(client.logo.alt || client.name)}"></div>`
  : `<div class="logo-slot logo-slot--empty" role="img" aria-label="Vị trí logo khách hàng"><b>LOGO KHÁCH HÀNG</b><small>PNG/SVG nền trong · tối đa 200×72</small></div>`;

// Registry: quét mọi sections/*/module.json (Builder thật sẽ quét cả shared/, flows/)
const registry = {};
for (const d of fs.readdirSync(path.join(ROOT, 'sections'))) {
  const mp = `sections/${d}/module.json`;
  if (!fs.existsSync(path.join(ROOT, mp))) continue;
  const man = JSON.parse(read(mp));
  if (man.key !== `${man.kind}:${man.id}`) throw new Error(`${mp}: key phải là kind:id`);
  registry[man.key] = { ...man, dir: `sections/${d}` };
}
fs.writeFileSync(path.join(ROOT, 'registry.json'), JSON.stringify(registry, null, 2));
const PROVIDED = new Set(['shared:tokens', 'shared:base']); // do core/ cung cấp

let css = read('core/tokens.css') + '\n' + read('core/base.css') + '\n' + read('core/shell.css') + '\n' + read('core/print.css');
let js = read('core/shell.js');
let body = '';
const used = [];
const tabs = [];
for (const entry of client.modules) {
  const man = registry[entry.module];
  if (!man) throw new Error('Module không có trong registry: ' + entry.module);
  if (man.version !== entry.version) throw new Error(`${entry.module}: proposal ghim ${entry.version} nhưng thư viện có ${man.version}`);
  if (man.status === 'archived') throw new Error(entry.module + ' đã lưu trữ');
  if (man.status !== 'approved') console.warn(`Cảnh báo: ${entry.module} ở trạng thái "${man.status}" — chưa được chọn vào bản gửi khách`);
  if (!entry.tab) throw new Error(`${entry.module}: thiếu nhãn "tab" trong client.json`);
  if (man.kind !== 'section') throw new Error(`${entry.module}: Master Layout chỉ ghép được module kind "section"`);
  for (const r of man.requires || []) {
    const k = r.split('@')[0];
    if (!PROVIDED.has(k) && !registry[k]) throw new Error(`${entry.module} cần ${k} nhưng không có trong registry`);
  }
  const content = JSON.parse(read(`clients/${slug}/${entry.content}`));
  const ctx = {
    ...content, client, module: man, logo_slot: logoSlot,
    count: content.features?.length, count_pad: ('0' + (content.features?.length || 0)).slice(-2),
    features_json: JSON.stringify(content.features).replace(/</g, '\\u003c'),
  };
  const sectionHtml = render(read(`${man.dir}/${man.entry.html}`), ctx);
  const domId = `mod-${man.kind}-${man.id}`;
  // Mỗi section là 1 tab của Master Layout: ẩn mặc định, tab đầu mở (shell.js giữ hash deep-link)
  body += `<div data-tab-section id="tab-${man.id}" ${used.length ? 'hidden' : ''}>\n${sectionHtml}\n</div>\n`;
  css += '\n' + read(`${man.dir}/${man.entry.css}`);
  js += '\n' + read(`${man.dir}/${man.entry.js}`);
  used.push({ module: entry.module, version: man.version, tab: entry.tab });
  tabs.push({ id: domId, label: entry.tab });
}

/* Shell Master Layout: logo CNV + tabs (từ nhãn khóa) + nút PDF + logo khách; footer consultant/Zalo */
const cnvLogo = `<svg viewBox="0 0 160 40" role="img" aria-label="CNVCDP" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="40" rx="8" fill="#FFF3F7"/><text x="12" y="26" font-family="Be Vietnam Pro, sans-serif" font-size="15" font-weight="700" fill="#C91E50">CNVCDP</text></svg>`;
const clientLogoCell = client.logo
  ? `<div class="site-header__client"><img src="${esc(client.logo.src)}" alt="${esc(client.logo.alt || client.name)}"></div>`
  : `<div class="site-header__client logo-slot logo-slot--empty" role="img" aria-label="Vị trí logo khách hàng"><b>LOGO</b></div>`;
const tabBtns = tabs.map((t) => `<button type="button" class="tab" data-tab-target="${t.id}" aria-current="page">${esc(t.label)}</button>`).join('\n        ');
const shell = `<header class="site-header">
    <div class="site-header__in">
      <div class="site-header__logo">${cnvLogo}</div>
      <nav class="site-nav" aria-label="Các phần của đề xuất">
        ${tabBtns}
      </nav>
      <div class="site-header__aside">
        <button type="button" class="btn-pdf" data-print>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>
          Xuất PDF
        </button>
        <div class="site-header__divider" aria-hidden="true"></div>
        ${clientLogoCell}
      </div>
    </div>
  </header>
  <main>
${body}  </main>
  <footer class="site-footer">
    <div class="site-footer__in">
      <div class="site-footer__contact">
        <b>Consultant — ${esc(client.contact.consultant)}</b>
        <span>Zalo — ${esc(client.contact.zalo)}</span>
      </div>
      <div class="site-footer__aside">
        <span>Trân trọng cảm ơn quý khách!</span>
        <div class="site-footer__logo">${cnvLogo}</div>
      </div>
    </div>
  </footer>`;

const html = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(client.page_title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/site.css">
</head>
<body data-proposal="${esc(client.slug)}">
${shell}
<script src="assets/site.js" defer></script>
</body>
</html>
`;

const out = path.join(ROOT, 'dist', slug);
fs.mkdirSync(path.join(out, 'assets'), { recursive: true });
css += `\n:root{--client-brand:${client.brand.color};--client-brand-soft:${client.brand.soft};--client-screen-bg:${client.brand.screen_bg}}\n`;
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.writeFileSync(path.join(out, 'assets/site.css'), css);
fs.writeFileSync(path.join(out, 'assets/site.js'), js);
fs.writeFileSync(path.join(out, 'modules.json'), JSON.stringify(used, null, 2));
console.log(`Đã dựng dist/${slug}/index.html — ${tabs.length} section qua Master Layout.`);
