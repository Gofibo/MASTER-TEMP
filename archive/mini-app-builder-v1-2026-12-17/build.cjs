'use strict';
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = __dirname;
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug = value => String(value || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
const color = value => /^#[0-9a-f]{6}$/i.test(value || '');

function validate(config) {
  if (!config || typeof config !== 'object') throw new Error('Cần dữ liệu cấu hình JSON.');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(config.slug || '')) throw new Error('slug chỉ gồm chữ thường, số và dấu gạch ngang.');
  if (!config.brand?.name?.trim() || !color(config.brand.primary) || !color(config.brand.soft)) throw new Error('Cần brand.name, brand.primary và brand.soft (#RRGGBB).');
  if (!Array.isArray(config.products) || !config.products.length) throw new Error('Cần ít nhất một sản phẩm.');
  if (!Array.isArray(config.categories) || !config.categories.length) throw new Error('Cần ít nhất một danh mục.');
  if (!config.modules || ['commerce','news','loyalty'].some(id=>typeof config.modules[id]!=='boolean')) throw new Error('Cần chọn các module commerce, news, loyalty.');
  if (!Array.isArray(config.news)) throw new Error('news phải là danh sách.');
  if (!Array.isArray(config.vouchers) || config.vouchers.length < 4) throw new Error('Cần ít nhất 4 voucher mẫu.');
  if (!Array.isArray(config.tiers) || !config.tiers.length) throw new Error('Cần ít nhất một hạng thành viên.');
  if (!(Number(config.pointsPerVnd) > 0)) throw new Error('pointsPerVnd phải lớn hơn 0 (ví dụ 500 nghĩa là 500đ = 1 điểm).');
  const ids = new Set();
  for (const p of config.products) {
    if (!p.id || ids.has(p.id) || !p.name || !Number.isFinite(Number(p.price)) || Number(p.price) < 0) throw new Error('Sản phẩm cần id duy nhất, tên và giá hợp lệ.');
    ids.add(p.id);
  }
  const tiers = config.tiers.map(t => Number(t.threshold));
  if (tiers[0] !== 0 || tiers.some((n,i) => !Number.isInteger(n) || n < 0 || (i > 0 && n <= tiers[i-1]))) throw new Error('Ngưỡng hạng phải tăng dần, bắt đầu từ 0.');
  for (const v of config.vouchers) {
    if (!v.id || !v.title || !['online','offline','gift'].includes(v.type) || !Number.isInteger(Number(v.cost)) || Number(v.cost) < 0) throw new Error('Voucher cần id, tên, loại và điểm đổi hợp lệ.');
    if (v.type === 'online' && !['fixed','percent'].includes(v.discountType)) throw new Error('Voucher online cần discountType fixed hoặc percent.');
  }
  return config;
}

function svgImage(label, a, b, kind) {
  const safe = esc(label).slice(0, 60);
  const icon = kind === 'news' ? '<path d="M175 188h290v330H175z" fill="white" opacity=".64"/><path d="M205 235h230M205 280h230M205 325h170" stroke="white" stroke-width="18" stroke-linecap="round"/>' : '<rect x="242" y="180" width="156" height="292" rx="45" fill="white" opacity=".72"/><rect x="260" y="208" width="120" height="220" rx="28" fill="white" opacity=".72"/><circle cx="320" cy="303" r="35" fill="'+esc(a)+'" opacity=".45"/>';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640" viewBox="0 0 640 640"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${esc(a)}"/><stop offset="1" stop-color="${esc(b)}"/></linearGradient></defs><rect width="640" height="640" rx="32" fill="url(#g)"/><circle cx="565" cy="95" r="150" fill="white" opacity=".16"/><circle cx="68" cy="565" r="190" fill="white" opacity=".12"/>${icon}<text x="320" y="555" text-anchor="middle" fill="#20332e" font-family="Arial,sans-serif" font-size="28" font-weight="700">${safe}</text></svg>`;
}

function makePackage(config, configPath, outputDir) {
  validate(config);
  const target = path.resolve(outputDir || path.join(root, 'customers', config.slug));
  const customers = path.join(root, 'customers') + path.sep;
  if (!target.startsWith(customers)) throw new Error('Đầu ra phải nằm trong customers/<mã-khách-hàng>/.');
  fs.mkdirSync(path.join(target, 'assets'), {recursive:true});
  let assetIndex = 0;
  function asset(value, fallback, kind) {
    if (value && typeof value === 'string') {
      const abs = path.resolve(path.dirname(configPath), value);
      if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) throw new Error(`Không tìm thấy asset: ${value}`);
      const ext = path.extname(abs).toLowerCase();
      if (!['.svg','.png','.jpg','.jpeg','.webp','.avif'].includes(ext)) throw new Error(`Asset không hỗ trợ: ${value}`);
      const name = `${slug(path.basename(abs, ext)) || 'image'}-${assetIndex++}${ext}`;
      fs.copyFileSync(abs, path.join(target, 'assets', name));
      return `assets/${name}`;
    }
    const name = `${kind}-${assetIndex++}.svg`;
    fs.writeFileSync(path.join(target, 'assets', name), svgImage(fallback, config.brand.soft, config.brand.primary, kind));
    return `assets/${name}`;
  }
  const ready = structuredClone(config);
  ready.brand.logoImage = asset(config.brand.logo, config.brand.name, 'logo');
  ready.brand.bannerImage = asset(config.brand.banner, config.brand.name, 'banner');
  ready.products.forEach(p => {p.image = asset(p.image, p.name, 'product');});
  ready.news.forEach(n => {n.image = asset(n.image, n.title, 'news');});
  const template = fs.readFileSync(path.join(source, 'template.html'), 'utf8');
  const css = fs.readFileSync(path.join(source, 'style.css'), 'utf8');
  const runtime = fs.readFileSync(path.join(source, 'runtime.js'), 'utf8');
  const json = JSON.stringify(ready).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
  const html = template.replaceAll('__BRAND_NAME__', esc(config.brand.name));
  fs.writeFileSync(path.join(target, 'index.html'), html);
  fs.writeFileSync(path.join(target, 'assets','style.css'), css);
  fs.writeFileSync(path.join(target, 'assets','config.js'), `window.MINI_APP_CONFIG=${json};`);
  fs.writeFileSync(path.join(target, 'assets','runtime.js'), runtime);
  const print = `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(config.brand.name)} — Mô phỏng Mini App</title><style>body{font:16px Arial,sans-serif;color:#17232b;max-width:900px;margin:32px auto;padding:0 24px}h1{color:${esc(config.brand.primary)}}section{break-inside:avoid;border-top:1px solid #ddd;padding:16px 0}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.card{border:1px solid #ddd;padding:12px;border-radius:10px}img{width:100%;height:150px;object-fit:cover}@media print{body{margin:0}}</style></head><body><h1>${esc(config.brand.name)} — Zalo Mini App</h1><p>Bản mô phỏng luồng: quan tâm OA, đăng ký thành viên, khám phá sản phẩm, đặt hàng, theo dõi đơn, tích điểm và đổi voucher.</p><section><h2>Trang chủ và sản phẩm</h2><div class="grid">${ready.products.slice(0,6).map(p=>`<div class="card"><img src="${esc(p.image)}" alt=""><h3>${esc(p.name)}</h3><p>${Number(p.price).toLocaleString('vi-VN')}đ</p></div>`).join('')}</div></section><section><h2>Hạng thành viên</h2>${ready.tiers.map(t=>`<p><strong>${esc(t.name)}</strong> — từ ${Number(t.threshold).toLocaleString('vi-VN')} điểm: ${esc(t.benefits || '')}</p>`).join('')}</section><section><h2>Voucher</h2>${ready.vouchers.map(v=>`<p>${esc(v.title)} — ${esc(v.type)} — ${Number(v.cost).toLocaleString('vi-VN')} điểm</p>`).join('')}</section><section><h2>Luồng đặt hàng</h2><p>Guest → đăng ký thành viên → chọn hàng → thanh toán → xác nhận đơn → theo dõi trạng thái → đánh giá. Điểm được cộng sau khi chuyển khoản thành công hoặc khi đơn trả lúc nhận hàng đã giao.</p></section></body></html>`;
  fs.writeFileSync(path.join(target, 'print.html'), print);
  return target;
}

if (require.main === module) {
  try {
    const input = path.resolve(process.argv[2] || path.join(source, 'sample.json'));
    const config = JSON.parse(fs.readFileSync(input, 'utf8'));
    process.stdout.write(makePackage(config, input, process.argv[3]) + '\n');
  } catch (error) { process.stderr.write(error.message + '\n'); process.exitCode = 1; }
}
module.exports = {validate, makePackage};
