'use strict';
// KIỂM THỬ PHASE 2 MINI APP BUILDER:
// 1. Khởi tạo tính năng đơn giản (screen.js, data.sample.json, styles.css) & CSS token aliases (--bg, --radius, --font)
// 2. CLI scripts/new-feature.mjs & GET /api/feature-starter
// 3. AI Data Import Engine (JSON + CSV + 4-tier image auto-matching + validation + merge/replace + AI Prompt)
// 4. Products (sku) & Offers evaluateVoucher (percent + maxDiscount, amount, min, categories, skus, stackWithFlashSale, backward compat)
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const { EventEmitter } = require('node:events');
const { spawnSync } = require('node:child_process');

const workspace = require('../proposal-builder/workspace.cjs');
const { migrate } = require('../proposal-builder/migrate-workspace.cjs');
const miniApps = require('../proposal-builder/mini-apps.cjs');
const miniFeatures = require('../proposal-builder/mini-features.cjs');
const miniDataImport = require('../proposal-builder/mini-data-import.cjs');
const { createServer } = require('../proposal-builder/server.js');
const { createEngine } = require('../mini-app-builder/tools/build.cjs');
const { createChecker } = require('../mini-app-builder/tools/check.cjs');
const library = require('../proposal-builder/library.cjs');

const system = require('./_seed.cjs').installedSystem();
const SVG_TINY = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><rect width="16" height="16" fill="#2f5d50"/></svg>').toString('base64');
const PNG_TINY = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64').toString('base64');

function createTestWorkspace(t) {
  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'cnv-p2-')));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const target = path.join(home, 'workspace');
  migrate(system, target);
  const root = workspace.open(system, target);
  return { home, target, root };
}

function invokeServer(app, { method = 'GET', url, headers = {}, body = null }) {
  return new Promise((resolve) => {
    const port = app.getActivePort();
    const req = new EventEmitter();
    req.method = method;
    req.url = url;
    req.headers = { host: `127.0.0.1:${port}`, ...headers };

    const chunks = [];
    let statusCode = 200;
    let resHeaders = {};
    const res = {
      writeHead(code, hdrs = {}) {
        statusCode = code;
        resHeaders = hdrs;
        return this;
      },
      end(data) {
        if (data !== undefined) chunks.push(Buffer.isBuffer(data) ? data : Buffer.from(String(data)));
        const raw = Buffer.concat(chunks).toString('utf8');
        let json = null;
        try { json = JSON.parse(raw); } catch { /* non-json */ }
        resolve({ status: statusCode, headers: resHeaders, text: raw, json });
      },
    };

    app.handleRequest(req, res);
    if (body !== null) {
      const buf = Buffer.from(typeof body === 'string' ? body : JSON.stringify(body));
      req.emit('data', buf);
    }
    req.emit('end');
  });
}

function openMiniRuntime(engine, source, features) {
  const result = engine.bundle(source, features);
  assert.deepEqual(result.errors, [], `bundle errors: ${result.errors.join('; ')}`);
  const win = {};
  vm.runInNewContext(result.files.get('demo.js'), { window: win, Date, Math, JSON, Intl });
  const demo = win.cnvMiniDemo;
  const state = demo.initial();
  const checker = createChecker(engine);
  let html = demo.render('home', state);
  const buttons = () => [...html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].map(([, tag, label]) => ({
    tag,
    text: checker.textOf(label) || (tag.match(/aria-label="([^"]*)"/) || [])[1],
  }));
  return {
    demo,
    state,
    result,
    html: () => html,
    text: () => checker.textOf(html),
    buttons: () => buttons().map((b) => b.text),
    show(id) { html = demo.render(id, state); },
    press(text, form = {}) {
      const found = buttons().findLast((b) => b.text === text);
      assert.ok(found, `Không thấy nút "${text}" trong: ${buttons().map((b) => b.text).join(' | ')}`);
      const attr = (name) => {
        const m = found.tag.match(new RegExp(`data-${name}="([^"]*)"`));
        return m && m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&');
      };
      const inputs = Object.entries(form).map(([bind, value]) => ({ dataset: { bind }, value }));
      demo.act(
        {
          dataset: { action: attr('action'), value: attr('value') ?? undefined },
          closest: () => ({ querySelectorAll: (q) => (q === '[data-bind]' ? inputs : []) }),
        },
        state,
      );
      html = demo.render('home', state);
    },
  };
}

test('1. Simplified feature package (screen.js, data.sample.json, styles.css) & CSS token aliases', (t) => {
  const { root } = createTestWorkspace(t);
  const frameCss = fs.readFileSync(path.join(system, 'mini-app-builder/frame/mini-app.css'), 'utf8');
  assert.match(frameCss, /--bg\s*:\s*var\(--screen/);
  assert.match(frameCss, /--radius\s*:\s*var\(--r-m/);
  assert.match(frameCss, /--font\s*:\s*var\(--app-font/);

  const starter = miniFeatures.starterBundle(root, { id: 'vong-quay', name: 'Vòng quay may mắn', slots: 'home.shortcut,home.block' });
  assert.deepEqual(starter.files.map((f) => f.path), ['feature.json', 'screen.js', 'data.sample.json', 'styles.css']);
  const cssContent = starter.files.find((f) => f.path === 'styles.css').content;
  assert.match(cssContent, /var\(--bg\)/);
  assert.match(cssContent, /var\(--radius\)/);
  assert.match(cssContent, /var\(--font\)/);

  // Nạp gói 4 file chuẩn mới qua mini-features.checked + save
  const packed = starter.files.map((f) => ({ path: f.path, data: Buffer.from(f.content).toString('base64') }));
  const checked = miniFeatures.checked(root, { files: packed });
  assert.deepEqual(checked.errors, []);
  const saved = miniFeatures.save(root, { token: checked.token });
  assert.equal(saved.id, 'vong-quay');

  // Từ chối khi gửi lẫn cả screen.js và feature.js
  assert.throws(
    () => miniFeatures.checked(root, { files: [...packed, { path: 'feature.js', data: packed[1].data }] }),
    /Chỉ dùng một trong hai/,
  );

  // Bật tính năng mới cho 1 khách, kiểm tra ensureData() đọc data.sample.json và client.css có alias tokens
  const { slug } = miniApps.create(root, { name: 'Khách Token' });
  miniApps.save(root, { slug, theme: { brand: '#1D4ED8', background: '#F8FAFC', corners: 'round' }, features: ['products', 'vong-quay'] });
  const clientCss = miniApps.previewFile(root, slug, 'client.css');
  assert.match(clientCss, /--screen:#F8FAFC; --bg:var\(--screen\);/);
  assert.match(clientCss, /--app-font:[^;]+; --font:var\(--app-font\);/);
  assert.match(clientCss, /--r-m:20px; --r-l:24px; --radius:var\(--r-m\);/);
  assert.match(clientCss, /\.mini \.sab \.vong-quay-hero/);
  const data = miniApps.describe(root, slug).data['vong-quay'];
  assert.equal(data.title, 'Vòng quay may mắn mẫu');
});

test('2. CLI scripts/new-feature.mjs & GET /api/feature-starter', async (t) => {
  const { target, root } = createTestWorkspace(t);

  // Chạy CLI scaffold + tự chạy sab.cjs check-feature
  const run = spawnSync(
    process.execPath,
    [path.join(system, 'scripts/new-feature.mjs'), 'lucky-wheel', '--name', 'Vòng quay may mắn', '--slot', 'home.shortcut,home.block'],
    { encoding: 'utf8', env: { ...process.env, CNV_WORKSPACE_DIR: target } },
  );
  assert.equal(run.status, 0, `stdout: ${run.stdout}\nstderr: ${run.stderr}`);
  assert.match(run.stdout, /Tính năng "lucky-wheel" đạt/);
  const dir = workspace.file(root, 'mini-app-builder', 'features', 'lucky-wheel');
  for (const name of ['feature.json', 'screen.js', 'data.sample.json', 'styles.css']) {
    assert.ok(fs.existsSync(path.join(dir, name)), `missing ${name}`);
  }

  // Từ chối tạo trùng, từ chối mã dành cho lõi
  const dup = spawnSync(process.execPath, [path.join(system, 'scripts/new-feature.mjs'), 'lucky-wheel', '--name', 'Trùng'], {
    encoding: 'utf8', env: { ...process.env, CNV_WORKSPACE_DIR: target },
  });
  assert.notEqual(dup.status, 0);
  const reserved = spawnSync(process.execPath, [path.join(system, 'scripts/new-feature.mjs'), 'core', '--name', 'Lõi'], {
    encoding: 'utf8', env: { ...process.env, CNV_WORKSPACE_DIR: target },
  });
  assert.notEqual(reserved.status, 0);

  // Kiểm tra endpoint GET /api/feature-starter
  const app = createServer({ root, embedded: true, port: 8799 });
  const res = await invokeServer(app, { url: '/api/feature-starter?id=qua-tang&name=Qu%C3%A0%20t%E1%BA%B7ng' });
  assert.equal(res.status, 200);
  assert.equal(res.json.id, 'qua-tang');
  assert.equal(res.json.name, 'Quà tặng');
  assert.equal(res.json.files.length, 4);
  assert.match(res.json.guide, /--bg, --radius, --font/);
  const packed = res.json.files.map((f) => ({ path: f.path, data: Buffer.from(f.content).toString('base64') }));
  assert.deepEqual(miniFeatures.checked(root, { files: packed }).errors, []);
});

test('3. AI Data Import Engine: JSON & CSV, 4-tier image matching, merge vs replace, validation & APIs', async (t) => {
  const { root } = createTestWorkspace(t);
  const { slug } = miniApps.create(root, { name: 'Cà Phê Cầu Đất' });
  miniApps.save(root, { slug, features: ['products', 'offers', 'flash-sale', 'news', 'checkout', 'cart', 'zalo-oa'] });
  const clientFolder = workspace.file(root, 'mini-app-builder', 'clients', slug);
  const productsFile = path.join(clientFolder, 'data/products.json');
  const originalProductsText = fs.readFileSync(productsFile, 'utf8');

  // 3A. Preview JSON (có bọc markdown fence) với 4 mức tự ghép ảnh + oldPrice < price warning
  const jsonPayload = {
    slug,
    id: 'products',
    format: 'json',
    mode: 'replace',
    text: '```json\n' + JSON.stringify({
      categories: ['Cà phê hạt', 'Trà'],
      products: [
        { id: 'sp-exact', sku: 'SKU-EX', name: 'Cà phê Robusta', category: 'Cà phê hạt', price: 150000, oldPrice: 180000, image: 'custom-photo.png' },
        { id: 'sp-sku', sku: 'CF-ARA-250', name: 'Cà phê Arabica 250g', category: 'Cà phê hạt', price: 185000, oldPrice: 220000 },
        { id: 'sp-by-id', sku: 'NO-MATCH', name: 'Phin pha Inox', category: 'Dụng cụ', price: 95000, oldPrice: 80000 },
        { id: 'sp-slug', sku: '', name: 'Trà Đào Cam Sả', category: 'Trà', price: 55000 },
      ],
    }) + '\n```',
    images: [
      { name: 'folder/custom-photo.png', type: 'image/png', data: PNG_TINY },       // Tier 1: exact image name
      { name: 'cf-ara-250.svg', type: 'image/svg+xml', data: SVG_TINY },            // Tier 2: SKU stem match
      { name: 'SP-BY-ID.svg', type: 'image/svg+xml', data: SVG_TINY },              // Tier 3: ID stem match
      { name: '../../tra-dao-cam-sa.svg', type: 'image/svg+xml', data: SVG_TINY },  // Tier 4: slug match + path traversal stripped
    ],
  };

  const preview = miniDataImport.previewImport(root, jsonPayload);
  assert.equal(preview.ok, true);
  assert.equal(preview.summary.total, 4);
  assert.equal(preview.summary.added, 4);
  assert.equal(preview.summary.matchedImages, 4);
  assert.equal(preview.summary.errorsCount, 0);
  assert.equal(preview.summary.warningsCount, 1); // sp-by-id has oldPrice < price
  assert.equal(preview.rows[0].matchedImage, 'custom-photo.png');
  assert.equal(preview.rows[1].matchedImage, 'cf-ara-250.svg');
  assert.equal(preview.rows[2].matchedImage, 'SP-BY-ID.svg');
  assert.equal(preview.rows[2].status, 'warn');
  assert.equal(preview.rows[3].matchedImage, 'tra-dao-cam-sa.svg');
  // Preview KHÔNG ghi gì xuống đĩa!
  assert.equal(fs.readFileSync(productsFile, 'utf8'), originalProductsText);
  assert.ok(!fs.existsSync(path.join(clientFolder, 'assets')));

  // 3B. Apply JSON -> lưu ảnh an toàn vào assets/, ghi products.json, gỡ needsConfirm, xuất gói sạch
  const applied = miniDataImport.applyImport(root, jsonPayload);
  assert.equal(applied.applied, true);
  assert.equal(applied.savedImages.length, 4);
  const savedProducts = library.readJson(productsFile);
  assert.equal(savedProducts.products.length, 4);
  assert.equal(savedProducts.products[2].oldPrice, null, 'oldPrice < price được chuẩn hóa về null');
  for (const p of savedProducts.products) {
    assert.match(p.image, /^assets\/products-[a-z0-9-]+-[0-9a-f]{8}\.(png|svg)$/);
    assert.ok(fs.existsSync(path.join(clientFolder, p.image)));
  }
  const clientAfter = library.readJson(path.join(clientFolder, 'client.json'));
  assert.ok(!clientAfter.needsConfirm.some((n) => n.startsWith('products: ')));

  // 3C. CSV Import (UTF-8 BOM + dấu phẩy trong ngoặc kép + tiêu đề tiếng Việt + chế độ merge giữ ảnh cũ)
  const csvProducts = '\uFEFFmã sku,tên sản phẩm,danh mục,giá bán,giá gốc,tồn kho,mô tả\n'
    + 'CF-ARA-250,"Cà phê Arabica Cầu Đất, rang mộc",Cà phê hạt,"190.000đ","230.000đ",40,"Chua thanh, hậu ngọt"\n'
    + 'DC-PHIN,"Phin Nhôm Cao Cấp",Dụng cụ,120000,,25,"Bền đẹp"\n';
  const prevImageBeforeMerge = savedProducts.products[1].image;
  const csvPreview = miniDataImport.previewImport(root, { slug, id: 'products', format: 'csv', mode: 'merge', text: csvProducts });
  assert.equal(csvPreview.ok, true);
  assert.equal(csvPreview.summary.updated, 1);
  assert.equal(csvPreview.summary.added, 1);
  assert.equal(csvPreview.rows[0].action, 'update');
  assert.equal(csvPreview.rows[1].action, 'add');

  miniDataImport.applyImport(root, { slug, id: 'products', format: 'csv', mode: 'merge', text: csvProducts });
  const afterMerge = library.readJson(productsFile);
  assert.equal(afterMerge.products.length, 5);
  const arabica = afterMerge.products.find((p) => p.sku === 'CF-ARA-250');
  assert.equal(arabica.name, 'Cà phê Arabica Cầu Đất, rang mộc');
  assert.equal(arabica.price, 190000);
  assert.equal(arabica.image, prevImageBeforeMerge, 'merge giữ nguyên ảnh cũ khi không gửi ảnh mới');

  // 3D. Validation errors: trùng SKU, giá âm, ảnh sai định dạng, ảnh > 5MB, tổng ảnh > 30MB
  const badProducts = miniDataImport.previewImport(root, {
    slug,
    id: 'products',
    format: 'csv',
    text: 'sku,name,category,price\nDUP1,Món 1,Trà,50000\nDUP1,Món 2,Trà,-1000\n',
    images: [
      { name: 'evil.html', type: 'text/html', data: Buffer.from('<script>').toString('base64') },
      { name: 'huge.png', type: 'image/png', size: 6 * 1024 * 1024 },
    ],
  });
  assert.equal(badProducts.ok, false);
  assert.ok(badProducts.errors.some((e) => /Trùng mã SKU/.test(e)));
  assert.ok(badProducts.errors.some((e) => /Giá bán phải lớn hơn 0/.test(e)));
  assert.ok(badProducts.errors.some((e) => /PNG, JPG, WEBP hoặc SVG/.test(e)));
  assert.ok(badProducts.warnings.some((w) => /vượt quá 5 MB/.test(w)));

  const tooManyImages = miniDataImport.previewImport(root, {
    slug,
    id: 'products',
    format: 'csv',
    text: 'sku,name,category,price\nOK1,Món OK,Trà,50000\n',
    images: Array.from({ length: 8 }, (_, idx) => ({ name: `img-${idx}.png`, type: 'image/png', size: 4 * 1024 * 1024 })),
  });
  assert.equal(tooManyImages.ok, false);
  assert.ok(tooManyImages.errors.some((e) => /30 MB/.test(e)));

  assert.throws(() => miniDataImport.applyImport(root, {
    slug, id: 'products', format: 'csv', text: 'sku,name,category,price\nDUP1,Món 1,Trà,50000\nDUP1,Món 2,Trà,-1000\n',
  }), (err) => err.status === 422);

  // 3E. Offers CSV Import với các trường mới + kiểm lỗi voucher sai
  const csvOffers = 'code,title,description,type,value,maxDiscount,min,validDays,categories,skus,stackWithFlashSale\n'
    + 'caphe15,Giảm 15% cà phê,Áp dụng nhóm Cà phê hạt,percent,15,50000,200000,30,Cà phê hạt,,false\n'
    + 'skuvip,Giảm 30K Phin,Chỉ áp dụng Phin Nhôm,amount,30000,,0,15,,DC-PHIN,true\n';
  const offersApplied = miniDataImport.applyImport(root, { slug, id: 'offers', format: 'csv', mode: 'replace', text: csvOffers });
  assert.equal(offersApplied.applied, true);
  assert.equal(offersApplied.data.vouchers[0].code, 'CAPHE15');
  assert.equal(offersApplied.data.vouchers[0].maxDiscount, 50000);
  assert.equal(offersApplied.data.vouchers[0].stackWithFlashSale, false);
  assert.deepEqual(offersApplied.data.vouchers[0].categories, ['Cà phê hạt']);
  assert.deepEqual(offersApplied.data.vouchers[1].skus, ['DC-PHIN']);

  const badOffers = miniDataImport.previewImport(root, {
    slug, id: 'offers', format: 'json', text: JSON.stringify([{ code: 'ERR', title: 'Lỗi', type: 'percent', value: 150 }]),
  });
  assert.equal(badOffers.ok, false);
  assert.ok(badOffers.errors.some((e) => /100%/.test(e)));

  // 3F. Flash Sale import theo SKU (tự quy chiếu sang product.id) & News import
  const fsApplied = miniDataImport.applyImport(root, {
    slug,
    id: 'flash-sale',
    format: 'json',
    mode: 'replace',
    text: JSON.stringify({ minutes: 90, items: [{ sku: 'DC-PHIN', price: 80000, total: 50, sold: 10 }] }),
  });
  assert.equal(fsApplied.applied, true);
  assert.equal(fsApplied.data.items[0].id, afterMerge.products.find((p) => p.sku === 'DC-PHIN').id);

  const newsApplied = miniDataImport.applyImport(root, {
    slug,
    id: 'news',
    format: 'csv',
    mode: 'replace',
    text: 'id,title,category,product,body\nbai-khai-truong,Khai trương quán mới,Khuyến mãi,CF-ARA-250,"Đoạn 1||Đoạn 2"\n',
    images: [{ name: 'bai-khai-truong.svg', type: 'image/svg+xml', data: SVG_TINY }],
  });
  assert.equal(newsApplied.applied, true);
  assert.deepEqual(newsApplied.data.articles[0].body, ['Đoạn 1', 'Đoạn 2']);
  assert.equal(newsApplied.data.articles[0].product, arabica.id);
  assert.match(newsApplied.data.articles[0].image, /^assets\/news-/);

  // Xuất bản kiểm tra toàn bộ gói sau khi nhập AI: 0 lỗi!
  const exported = miniApps.exportClient(root, { slug });
  assert.ok(exported.clicks > 50);

  // 3G. Kiểm tra các HTTP API mới qua server.js (bao gồm Origin guard)
  const app = createServer({ root, embedded: true, port: 8798 });
  const promptRes = await invokeServer(app, { url: `/api/mini-ai-prompt?slug=${slug}&id=offers` });
  assert.equal(promptRes.status, 200);
  assert.match(promptRes.json.prompt, /Cà Phê Cầu Đất/);
  assert.match(promptRes.json.prompt, /CF-ARA-250/);
  assert.match(promptRes.json.csvHeader, /maxDiscount/);
  assert.ok(Array.isArray(promptRes.json.schemaExample.vouchers));

  const forbidden = await invokeServer(app, {
    method: 'POST',
    url: '/api/mini-data-import-preview',
    headers: { 'content-type': 'application/json', origin: 'http://evil.test' },
    body: { slug, id: 'products', format: 'csv', text: 'name,category,price\nA,Trà,10000' },
  });
  assert.equal(forbidden.status, 403);

  const okPreview = await invokeServer(app, {
    method: 'POST',
    url: '/api/mini-data-import-preview',
    headers: { 'content-type': 'application/json', origin: 'http://127.0.0.1:8798' },
    body: { slug, id: 'products', format: 'csv', text: 'sku,name,category,price\nNEW1,Trà Xanh,Trà,45000' },
  });
  assert.equal(okPreview.status, 200);
  assert.equal(okPreview.json.ok, true);
  assert.equal(okPreview.json.summary.added, 1);

  const okApply = await invokeServer(app, {
    method: 'POST',
    url: '/api/mini-data-import-apply',
    headers: { 'content-type': 'application/json', origin: 'http://127.0.0.1:8798' },
    body: { slug, id: 'products', format: 'csv', mode: 'merge', text: 'sku,name,category,price\nNEW1,Trà Xanh,Trà,45000' },
  });
  assert.equal(okApply.status, 200);
  assert.equal(okApply.json.applied, true);

  // 3H. Các kiểm tra bổ sung sau Code Review:
  // - SVG response có header CSP sandbox
  const firstSvg = savedProducts.products.find((p) => p.image.endsWith('.svg')).image;
  const svgRes = await invokeServer(app, { url: `/mini/${slug}/${firstSvg}` });
  assert.equal(svgRes.status, 200);
  assert.equal(svgRes.headers['Content-Security-Policy'], "default-src 'none'; sandbox");

  // - Ảnh data rỗng bị chặn; ảnh metadata-only (không có data) preview OK nhưng apply bị từ chối 400
  const emptyDataPreview = miniDataImport.previewImport(root, {
    slug, id: 'products', format: 'csv', text: 'sku,name,category,price\nIMG1,Món Ảnh,Trà,30000\n',
    images: [{ name: 'IMG1.png', type: 'image/png', data: '' }],
  });
  assert.equal(emptyDataPreview.ok, false);
  assert.ok(emptyDataPreview.errors.some((e) => /đang trống/.test(e)));

  const metaOnlyPayload = {
    slug, id: 'products', format: 'csv', text: 'sku,name,category,price\nIMG1,Món Ảnh,Trà,30000\n',
    images: [{ name: 'IMG1.png', type: 'image/png', size: 1024 }],
  };
  assert.equal(miniDataImport.previewImport(root, metaOnlyPayload).ok, true);
  assert.throws(() => miniDataImport.applyImport(root, metaOnlyPayload), (err) => err.status === 400);

  // - CSV chứa dấu ngoặc kép giữa chuỗi (vd Tivi 55") không làm hỏng cột; merge giữ sku cũ & condition/maxUses cũ
  const csvInch = 'name,category,price\nTivi 55" 4K,Điện máy,9500000\n';
  const inchPreview = miniDataImport.previewImport(root, { slug, id: 'products', format: 'csv', text: csvInch });
  assert.equal(inchPreview.ok, true);
  assert.equal(inchPreview.previewData.products.at(-1).name, 'Tivi 55" 4K');

  // Merge cập nhật voucher giữ nguyên condition/maxUses khi CSV mới không gửi cột đó
  miniDataImport.applyImport(root, {
    slug, id: 'offers', format: 'json', mode: 'replace',
    text: JSON.stringify([{ id: 'vc-keep', code: 'KEEP10', title: 'Cũ', description: 'Mô tả', type: 'percent', value: 10, condition: 'first-order', maxUses: 2 }]),
  });
  const mergedVoucher = miniDataImport.applyImport(root, {
    slug, id: 'offers', format: 'csv', mode: 'merge',
    text: 'code,title,description,type,value,categories,skus\nKEEP10,Mới,Mô tả mới,percent,12,ca phe hat,cfara250\n',
  });
  assert.equal(mergedVoucher.data.vouchers[0].condition, 'first-order');
  assert.equal(mergedVoucher.data.vouchers[0].maxUses, 2);
  assert.deepEqual(mergedVoucher.data.vouchers[0].categories, ['Cà phê hạt']);
  assert.deepEqual(mergedVoucher.data.vouchers[0].skus, ['CF-ARA-250']);
});

test('4. Products (sku) & Offers evaluateVoucher runtime calculation & backward compatibility', (t) => {
  const { root } = createTestWorkspace(t);
  const engine = createEngine(root);
  const featureIds = ['products', 'cart', 'checkout', 'flash-sale', 'offers'];
  const features = featureIds.map((id) => engine.loadFeature(id));

  // Dữ liệu khớp chính xác ví dụ thực tế trong docs/specs/mini-app-business-logic.md mục 3.2
  const source = engine.sampleClient(features, {
    brand: { name: 'Quán Thử Ưu Đãi' },
    contact: { hotline: '1900 1234' },
  });
  source.data.products = {
    categories: ['Cà phê hạt', 'Dụng cụ pha', 'Trà thảo mộc'],
    products: [
      { id: 'sp-a', sku: 'CF-ARA-250', name: 'Cà phê Arabica 250g', size: '250g', category: 'Cà phê hạt', price: 185000, oldPrice: 220000, stock: 50, image: '', description: 'Arabica Cầu Đất' },
      { id: 'sp-b', sku: 'DC-PHIN', name: 'Phin pha Inox', size: 'Cỡ vừa', category: 'Dụng cụ pha', price: 120000, oldPrice: null, stock: 30, image: '', description: 'Phin inox' },
      { id: 'sp-legacy', name: 'Món cũ không SKU', size: '', category: 'Cà phê hạt', price: 100000, oldPrice: null, stock: 10, image: '', description: 'Tương thích ngược' },
    ],
  };
  source.data['flash-sale'] = {
    illustrative: false,
    minutes: 120,
    items: [{ id: 'sp-b', price: 80000, total: 50, sold: 10 }],
  };
  source.data.offers = {
    illustrative: false,
    vouchers: [
      { id: 'v1', code: 'CAPHE15', title: 'Giảm 15% nhóm Cà phê', description: 'Đơn từ 200k', type: 'percent', value: 15, maxDiscount: 50000, min: 200000, validDays: 30, categories: ['Cà phê hạt'], skus: [], stackWithFlashSale: false },
      { id: 'v2', code: 'GIAM100K', title: 'Giảm 100K', description: 'Đơn từ 500k', type: 'amount', value: 100000, min: 500000, validDays: 30, stackWithFlashSale: true },
      { id: 'v3', code: 'NOFLASH', title: 'Giảm 30K không Flash', description: 'Không dùng chung Flash Sale', type: 'amount', value: 30000, min: 0, validDays: 30, stackWithFlashSale: false },
      { id: 'v4', code: 'VIPDUOC', title: 'Giảm 20% Trà', description: 'Chỉ nhóm Trà thảo mộc', type: 'percent', value: 20, min: 0, validDays: 30, categories: ['Trà thảo mộc'] },
      { id: 'v5', code: 'SKUVIP', title: 'Giảm 40K Arabica', description: 'Chỉ định SKU', type: 'amount', value: 40000, min: 0, validDays: 30, skus: ['CF-ARA-250'] },
      { id: 'v6', code: 'LEGACY10', title: 'Voucher cũ 10%', description: 'Không có trường mới', type: 'percent', value: 10, min: 0, validDays: 30 },
    ],
  };

  const app = openMiniRuntime(engine, source, features);

  // 4A. Kiểm tra phiên bản offers/checkout đã nâng lên 1.1.0, badge SKU & placeholder tìm kiếm
  assert.equal(engine.loadFeature('offers').manifest.version, '1.1.0');
  assert.equal(engine.loadFeature('checkout').manifest.version, '1.4.0');
  app.show('product-detail'); // mở sp-a có SKU
  assert.ok(app.text().includes('SKU: CF-ARA-250'));
  app.show('products');
  assert.match(app.html(), /Tìm theo tên hoặc mã SKU/);
  app.press('Tìm', { 'products.q': 'DC-PHIN' });
  assert.ok(app.text().includes('Phin pha Inox'));

  // 4B. Thẻ voucher hiển thị nhãn "Tối đa 50.000đ" cho CAPHE15
  app.state.shared.member = { ...source.client.member };
  app.show('offers');
  assert.ok(app.text().includes('Tối đa 50.000đ'));

  // 4C. Giỏ gồm 2× Arabica (370.000đ, thường) + 1× Phin (80.000đ, Flash Sale) => subtotal = 450.000đ
  app.show('product-detail'); // sp-a
  app.press('Thêm vào giỏ hàng');
  app.press('+');
  app.press('Xác nhận');

  app.show('flash-sale');
  app.press('Phin pha Inox'); // mở chi tiết món Flash Sale 80.000đ
  app.press('Thêm vào giỏ hàng');
  app.press('Xác nhận');

  app.show('cart');
  app.press('Thanh toán ngay · 3 sản phẩm');
  assert.ok(app.text().includes('450.000đ'));

  // Test GIAM100K (min 500k, subtotal 450k -> thiếu 50.000đ)
  app.press('Áp dụng', { 'offers.code': 'GIAM100K' });
  assert.match(app.state.toast, /Cần mua thêm 50\.000đ/);

  // Test VIPDUOC (chỉ áp dụng nhóm Trà thảo mộc)
  app.press('Áp dụng', { 'offers.code': 'VIPDUOC' });
  assert.match(app.state.toast, /Chỉ áp dụng cho nhóm: Trà thảo mộc/);

  // Test CAPHE15: 15% × 370.000 = 55.500 -> kẹp trần maxDiscount còn 50.000đ
  app.press('Áp dụng', { 'offers.code': 'CAPHE15' });
  assert.match(app.state.toast, /Đã áp dụng mã CAPHE15/);
  assert.ok(app.text().includes('−50.000đ'));

  // Bỏ mã và thử SKUVIP (chỉ định CF-ARA-250 -> giảm 40.000đ)
  app.press('Bỏ mã');
  app.press('Áp dụng', { 'offers.code': 'SKUVIP' });
  assert.ok(app.text().includes('−40.000đ'));

  // Bỏ mã và thử LEGACY10 (tương thích ngược: không có maxDiscount/categories/skus/stackWithFlashSale -> giảm 10% × 450.000 = 45.000đ)
  app.press('Bỏ mã');
  app.press('Áp dụng', { 'offers.code': 'LEGACY10' });
  assert.ok(app.text().includes('−45.000đ'));

  // 4D. Giỏ CHỈ có món Flash Sale (Phin 80.000đ): NOFLASH phải báo "Không áp dụng chung với hàng Flash Sale", SKUVIP báo chỉ định sản phẩm
  app.show('flash-sale');
  app.press('Mua ngay');
  app.press('Xác nhận');
  app.press('Bỏ mã');
  app.press('Áp dụng', { 'offers.code': 'NOFLASH' });
  assert.match(app.state.toast, /Không áp dụng chung với hàng Flash Sale/);

  app.press('Áp dụng', { 'offers.code': 'SKUVIP' });
  assert.match(app.state.toast, /Chỉ áp dụng cho sản phẩm chỉ định/);

  // Kiểm tra trên Sheet chọn mã cũng hiển thị đúng lý do tiếng Việt
  app.press('Xem tất cả');
  assert.ok(app.text().includes('Không áp dụng chung với hàng Flash Sale'));
  assert.ok(app.text().includes('Chỉ áp dụng cho nhóm: Trà thảo mộc'));
  assert.ok(app.text().includes('Chỉ áp dụng cho sản phẩm chỉ định'));

  // 4E. Tương thích ngược: gọi slot checkout.discount chỉ truyền { subtotal } (không truyền items) & amount bị kẹp không vượt quá eligibleSubtotal
  const legacyCheckout = {
    id: 'checkout',
    css: '',
    check: () => ({ errors: [], warnings: [] }),
    manifest: { id: 'checkout', name: 'Thanh toán cũ', icon: 'wallet', status: 'approved', requires: [], opens: ['checkout.discount', 'checkout.shipping'], handles: ['buy.now'], screens: ['legacy-pay'], panel: { intro: 'a', purpose: 'b', steps: 'c' } },
    js: `SAB.feature('checkout', {
      screens: {
        'legacy-pay'() {
          const part = SAB.slot('checkout.discount', { subtotal: 400000 })[0];
          const cap = SAB.read('evaluateVoucher', { voucher: { id: 'x', code: 'BIG', type: 'amount', value: 100000, min: 0 }, context: { subtotal: 60000 } });
          return { title: 'Cũ', body: '<p>Giam: ' + part.amount + ' | Cap: ' + cap.discount + '</p>' + part.html };
        }
      },
      handles: { 'buy.now': () => SAB.go('legacy-pay') }
    });`,
  };
  const legacySource = engine.sampleClient([engine.loadFeature('offers')], { brand: { name: 'Khách Cũ' } });
  legacySource.client.features = ['offers', 'checkout'];
  legacySource.data.offers = {
    illustrative: false,
    vouchers: [{ id: 'old1', code: 'OLD20', title: 'Giảm 20% tối đa 50k', description: 'Cũ', type: 'percent', value: 20, maxDiscount: 50000, min: 0, validDays: 30 }],
  };
  const legacyApp = openMiniRuntime(engine, legacySource, [engine.loadFeature('offers'), legacyCheckout]);
  legacyApp.show('legacy-pay');
  legacyApp.press('Áp dụng', { 'offers.code': 'OLD20' });
  assert.ok(legacyApp.text().includes('Giam: 50000 | Cap: 60000'), legacyApp.text());

  // Test chuẩn hóa dấu & gạch ngang ở category/SKU + thông báo "(không tính hàng Flash Sale)" khi trừ Flash Sale làm thiếu min
  const normSource = engine.sampleClient(features, { brand: { name: 'Quán Chuẩn Hóa' }, contact: { hotline: '1900 1234' } });
  normSource.data.products = source.data.products;
  normSource.data['flash-sale'] = source.data['flash-sale'];
  normSource.data.offers = {
    illustrative: false,
    vouchers: [
      { id: 'n1', code: 'NORM1', title: 'Khớp không dấu', description: 'Test norm', type: 'amount', value: 25000, min: 0, validDays: 30, categories: ['ca phe hat'], skus: ['cfara250'] },
      { id: 'n2', code: 'MINFLASH', title: 'Đơn từ 400k không Flash', description: 'Test min flash', type: 'amount', value: 30000, min: 400000, validDays: 30, stackWithFlashSale: false },
    ],
  };
  const normApp = openMiniRuntime(engine, normSource, features);
  normApp.state.shared.member = { ...normSource.client.member };
  normApp.show('product-detail'); normApp.press('Thêm vào giỏ hàng'); normApp.press('+'); normApp.press('Xác nhận');
  normApp.show('flash-sale'); normApp.press('Phin pha Inox'); normApp.press('Thêm vào giỏ hàng'); normApp.press('Xác nhận');
  normApp.show('cart'); normApp.press('Thanh toán ngay · 3 sản phẩm');
  normApp.press('Áp dụng', { 'offers.code': 'NORM1' });
  assert.ok(normApp.text().includes('−25.000đ'), 'category không dấu & sku bỏ gạch ngang vẫn khớp');
  normApp.press('Bỏ mã');
  normApp.press('Áp dụng', { 'offers.code': 'MINFLASH' });
  assert.match(normApp.state.toast, /Cần mua thêm 30\.000đ \(không tính hàng Flash Sale\)/);

  // Kiểm tra products/check.cjs & offers/check.cjs
  const prodCheck = engine.loadFeature('products').check;
  assert.equal(prodCheck({ categories: ['A'], products: [{ id: 'p1', name: 'Món 1', category: 'A', price: 10000 }] }, { on: new Set() }).errors.length, 0);
  assert.ok(prodCheck({ categories: ['A'], products: [{ id: 'p1', sku: 'S1', name: 'Món 1', category: 'A', price: 10000 }, { id: 'p2', sku: 's1', name: 'Món 2', category: 'A', price: 10000 }] }, { on: new Set() }).errors.some((e) => /trùng mã SKU/.test(e)));
  const offersCheck = engine.loadFeature('offers').check;
  assert.equal(offersCheck({ vouchers: [{ id: 'v1', code: 'C1', title: 'T', description: 'D', type: 'percent', value: 10, maxDiscount: 20000, categories: ['A'], skus: ['S1'], stackWithFlashSale: false }] }, { on: new Set() }).errors.length, 0);
  assert.ok(offersCheck({ vouchers: [{ id: 'v1', code: 'C1', title: 'T', description: 'D', type: 'percent', value: 10, maxDiscount: -5 }] }, { on: new Set() }).errors.length > 0);
  assert.ok(offersCheck({ vouchers: [{ id: 'v1', code: 'C1', title: 'T', description: 'D', type: 'percent', value: 10, stackWithFlashSale: 'yes' }] }, { on: new Set() }).errors.length > 0);
});
