'use strict';
// Chạy: node --test mini-app-builder/tests/sab.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const os = require('node:os');
const fs = require('node:fs');
const vm = require('node:vm');
const { HOME, sampleClient, loadClient, loadFeature, listFeatures, bundle, writeOut, themeOf, contrast, rgb, scopeCss } = require('../tools/build.cjs');
const { checkBundle, checkManifest, textOf } = require('../tools/check.cjs');

const client = (features, more = {}) => { const source = sampleClient(features.filter((id) => listFeatures().includes(id)).map((id) => loadFeature(id)), more); source.client.features = features; return source; };

// Tính năng giả lập, chỉ để thử cách nối.
const fake = (id, name, handles, requires = []) => ({ id, css: '', check: () => ({ errors: [], warnings: [] }),
  manifest: { id, name, icon: 'box', status: 'approved', requires, handles, panel: { intro: 'a', purpose: 'b', steps: 'c' } },
  js: `SAB.feature('${id}', { initial: () => ({ got: [] }), screens: { '${id}': () => ({ title: '${name}', body: '<p>Đã nhận ' + SAB.my('${id}').got.length + '</p>' }) }, handles: { ${handles.map((intent) => `'${intent}': (value) => { SAB.my('${id}').got.push(value); SAB.go('${id}'); }`).join(', ')} } });` });
const CART = () => fake('cart', 'Giỏ', ['cart.add']), CHECKOUT = () => { const feature=fake('checkout', 'Trả tiền', ['buy.now']); feature.manifest.opens=['checkout.discount','checkout.shipping']; return feature; };

function open(source, features = source.client.features.map((id) => loadFeature(id)), opts = {}) {
  const result = bundle(source, features), window = {};
  assert.deepEqual(result.errors, []);
  vm.runInNewContext(result.files.get('demo.js'), { window });
  const demo = window.cnvMiniDemo, state = demo.initial();
  // Từ v1.2.5 app mở lên là khách chưa đăng ký. Các bài kiểm thử mặc định cho khách đăng ký sẵn; bài nào cần khách mới thì tự đặt member = null.
  if (!opts.guest) state.shared.member = { ...source.client.member };
  let html = demo.render('home', state);
  const buttons = () => [...html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].map(([, tag, label]) => ({ tag, text: textOf(label) || (tag.match(/aria-label="([^"]*)"/) || [])[1] }));
  return { demo, state, result, buttons: () => buttons().map(({ text }) => text), text: () => textOf(html), html: () => html,
    show(id) { html = demo.render(id, state); },
    press(text, form = {}) {
      const found = buttons().findLast((button) => button.text === text);
      assert.ok(found, `Không thấy nút "${text}" trong: ${buttons().map((button) => button.text).join(' | ')}`);
      const value = (name) => { const match = found.tag.match(new RegExp(`data-${name}="([^"]*)"`)); return match && match[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&'); };
      const inputs = Object.entries(form).map(([bind, input]) => ({ dataset: { bind }, value: input }));
      demo.act({ dataset: { action: value('action'), value: value('value') ?? undefined }, closest: () => ({ querySelectorAll: (query) => query === '[data-bind]' ? inputs : [] }) }, state);
      html = demo.render('home', state);
    } };
}

test('Tờ khai khớp với tính năng thật', () => { for (const id of listFeatures()) assert.deepEqual(checkManifest(loadFeature(id)), [], id); });

test('Mọi tổ hợp bật tắt đều sạch và nạp được vào Proposal Builder', () => {
  const all = listFeatures();
  const sets = [[], all, ...all.map((id) => [id]), ...all.map((id) => all.filter((other) => other !== id))];
  for (const set of sets) { const source = client(set); assert.deepEqual(checkBundle(bundle(source), source).errors, [], `bật: ${set.join(', ') || 'không gì'}`); }
});

test('Nút mua đổi theo Giỏ hàng và Thanh toán', () => {
  // Giỏ hàng luôn đi kèm Thanh toán nên không có trường hợp chỉ có Giỏ.
  const cases = [[[], ['Liên hệ tư vấn']], [[CHECKOUT()], ['Chat ngay', 'Mua ngay']], [[CART(), CHECKOUT()], ['Chat ngay', 'Thêm vào giỏ hàng', 'Mua ngay']]];
  for (const [extra, want] of cases) {
    const app = open(client(['products', ...extra.map(({ id }) => id)]), [loadFeature('products'), ...extra]);
    app.show('product-detail');
    assert.deepEqual(app.buttons().filter((text) => ['Chat ngay', 'Thêm vào giỏ hàng', 'Mua ngay', 'Liên hệ tư vấn'].includes(text)), want);
  }
});

test('Sản phẩm chưa có giá: không có nút mua, không vào được giỏ, chỉ còn nút liên hệ', () => {
  const app = open(client(['products', 'cart', 'checkout', 'zalo-oa']), [loadFeature('products'), CART(), CHECKOUT(), loadFeature('zalo-oa')]);
  app.show('products');
  assert.ok(!app.buttons().some((text) => text.includes('Thêm Món mẫu chưa có giá vào giỏ')), 'danh sách không có dấu +');
  assert.ok(app.buttons().some((text) => text.includes('Thêm Món mẫu một vào giỏ')), 'món có giá vẫn có dấu +');
  app.press('Món mẫu chưa có giá Giá liên hệ');
  assert.ok(app.text().includes('Giá liên hệ'));
  assert.ok(!app.buttons().includes('Mua ngay') && !app.buttons().includes('Thêm vào giỏ hàng') && !app.buttons().includes('Chat ngay'));
  assert.ok(app.buttons().includes('Liên hệ tư vấn'));
  app.press('Liên hệ tư vấn'); assert.equal(app.state.nav.overlay.name, 'oa-chat', 'mở khung chat Zalo OA');
});

test('Khách chưa đăng ký bấm mua: đăng ký xong thì làm tiếp việc đang dở', () => {
  const app = open(client(['products', 'checkout']), [loadFeature('products'), CHECKOUT()]);
  app.show('product-detail'); app.state.shared.member = null;
  app.press('Mua ngay'); app.press('Cho phép'); app.press('+'); app.press('Xác nhận');
  assert.equal(JSON.stringify(app.state.features.checkout.got), '[{"id":"mau-01","quantity":2,"openCart":true}]');
});

test('Từ chối đăng ký thì không tự làm tiếp việc cũ về sau', () => {
  const app = open(client(['offers']));
  app.show('account'); app.state.shared.member = null;
  app.press('Ưu đãi'); app.press('Từ chối');
  assert.equal(app.state.resume, null);
});

test('Voucher: lưu, dùng tại cửa hàng một lần; chữ trạng thái đổi theo', () => {
  const app = open(client(['offers']));
  app.show('offers'); app.press('Lưu'); app.press('Dùng ngay'); app.press('Giả lập: nhân viên xác nhận');
  assert.ok(app.text().includes('Đã dùng') && !app.buttons().includes('Dùng ngay'));
  assert.equal(app.state.shared.usedVouchers.length, 1);
});

test('Voucher có bán qua app thì Dùng ngay mở danh sách sản phẩm; voucher sinh nhật chỉ dùng trong tháng sinh', () => {
  const source = client(['products', 'offers', 'checkout']), other = (new Date().getMonth() + 1) % 12 + 1;
  source.data.offers.vouchers = [{ ...source.data.offers.vouchers[1] }, { ...source.data.offers.vouchers[1], id: 'sn', condition: 'birthday-month' }];
  source.client.member.birth = `2000-${String(other).padStart(2, '0')}-10`;
  const app = open(source, [loadFeature('products'), loadFeature('offers'), CHECKOUT()]);
  app.show('offers'); app.press('Lưu');
  assert.ok(app.text().includes(`Dùng trong tháng ${other}`));
  app.press('Lưu'); app.press('Dùng ngay');
  assert.equal(app.state.nav.screen, 'products');
});

// Đi trọn một đơn bằng tính năng thật, trả bằng chuyển khoản.
const SHOP = ['products', 'cart', 'checkout', 'flash-sale', 'offers', 'points', 'tiers', 'news', 'zalo-oa'];
const tap = (app, start) => app.press(app.buttons().find((text) => text.startsWith(start)));
// Mua ngay: có Giỏ hàng thì món vào giỏ rồi mở giỏ để bấm Thanh toán ngay; không có Giỏ thì sang thẳng Thanh toán.
const buy = (app) => { app.press('Mua ngay'); app.press('Xác nhận'); if (app.state.nav.sheet?.name === 'cart') tap(app, 'Thanh toán ngay'); };
const order = (app, pay = 'Chuyển khoản ngân hàng') => { app.press('Chọn phương thức thanh toán'); app.press(pay); app.press('Đặt hàng'); return app.state.shared.orders[0]; };
const shop = (change = () => {}, features = SHOP) => { const source = client(features); delete source.data['flash-sale']; source.client.features = features.filter((id) => id !== 'flash-sale' ); change(source); return open(source); };

test('Đơn hàng: tiền khớp từ giỏ đến đơn, voucher dùng một lần, điểm chỉ cộng khi đã nhận', () => {
  const app = shop((source) => {
    Object.assign(source.data.products.products[0], { price: 200000, oldPrice: null });
    source.data.offers.vouchers = [{ id: 'v', code: 'GIAM10', type: 'percent', value: 10, min: 0, title: 'Giảm 10%', description: 'Đơn đầu', condition: 'first-order', validDays: 30 }];
  });
  app.show('product-detail'); app.press('Thêm vào giỏ hàng'); app.press('+'); app.press('Xác nhận');
  app.show('cart'); tap(app, 'Thanh toán ngay');
  app.press('Áp dụng', { 'offers.code': 'giam10' });
  assert.ok(app.text().includes('390.000đ'), '400.000 − 40.000 + 30.000');
  const first = order(app);
  assert.equal(JSON.stringify([first.subtotal, first.discount, first.ship, first.total, first.status]), '[400000,40000,30000,390000,"wait"]');
  assert.equal(app.state.shared.usedVouchers.join(), 'v');
  assert.equal(Object.keys(app.state.features.cart.items).length, 0);
  app.press('Tôi đã chuyển khoản'); app.press('Giả lập: cửa hàng giao hàng');
  assert.equal(app.state.shared.pointEntries.length, 0);
  app.press('Đã nhận hàng');
  assert.equal(app.state.shared.pointEntries.map((entry) => entry.points).join(), '390');
  app.show('product-detail'); buy(app);
  app.press('Áp dụng', { 'offers.code': 'GIAM10' });
  assert.equal(order(app).discount, 0, 'voucher đã dùng thì không giảm nữa');
});

test('Hạng: miễn phí giao và nhân điểm theo hạng lúc đặt', () => {
  const app = shop((source) => { source.data.products.products[0].price = 100000; });
  app.state.shared.pointEntries.push({ label: 'Trước đó', amount: 1e6, date: '', points: 1000 });
  app.show('product-detail'); buy(app);
  const placed = order(app, 'Thanh toán khi nhận hàng');
  assert.equal(placed.ship, 0);
  assert.equal(placed.status, 'process');
  app.press('Giả lập: cửa hàng giao hàng'); app.press('Đã nhận hàng');
  assert.equal(app.state.shared.pointEntries[0].points, 150);
});

test('Flash Sale: hết giờ về giá thường, đơn đã đặt giữ giá', () => {
  const app = open(client(['products', 'checkout', 'flash-sale']));
  app.show('product-detail'); buy(app);
  const placed = order(app); assert.equal(placed.items[0].price, 90000);
  app.state.features['flash-sale'].end = 0;
  app.show('product-detail'); assert.ok(!app.text().includes('90.000đ'));
  buy(app);
  assert.ok(order(app).items[0].price > 90000);
  assert.equal(placed.items[0].price, 90000);
});

test('Có Giỏ hàng thì Mua ngay đưa món vào giỏ rồi mở giỏ để thanh toán; Giỏ hàng luôn đi kèm Thanh toán', () => {
  const app = shop();
  app.show('product-detail'); app.press('Mua ngay'); app.press('Xác nhận');
  assert.equal(app.state.nav.sheet.name, 'cart', 'mở giỏ ngay sau khi chọn số lượng');
  assert.equal(app.state.features.cart.items['mau-01'], 1);
  tap(app, 'Thanh toán ngay'); assert.equal(app.state.nav.screen, 'checkout');
  order(app);
  assert.equal(Object.keys(app.state.features.cart.items).length, 0, 'đặt xong thì món rời khỏi giỏ');
  // Bật Giỏ hàng mà thiếu Thanh toán thì Giỏ hàng tự tắt theo.
  const { list: withCart } = require('../tools/build.cjs').resolve(['products', 'cart'].map((id) => loadFeature(id)));
  assert.deepEqual(withCart.map(({ id }) => id), ['products']);
});

test('Tin Zalo ghi đúng số tiền của đơn mẫu; không bán qua app thì điểm đến từ cửa hàng', () => {
  const app = shop(); app.show('msg-order');
  const total = app.state.features.checkout.sample.total.toLocaleString('vi-VN');
  assert.ok(app.text().includes(`${total}đ`));
  app.press('Xem chi tiết đơn hàng'); assert.ok(app.text().includes(`${total}đ`));
  assert.equal(open(client(['points'])).state.shared.pointEntries.length, 2);
});

test('Đặt lịch: điền form, gửi là thấy tin Zalo đúng giờ; trả tiền tại cửa hàng thì tự cộng điểm', () => {
  const app = open(client(['booking', 'zalo-oa', 'points']));
  app.show('home'); app.state.shared.member = null;
  app.press('Đặt lịch'); app.press('Quan tâm'); app.press('Cho phép');
  assert.equal(app.state.nav.screen, 'booking', 'đăng ký xong thì vào thẳng form');
  app.press('Gửi đặt lịch'); assert.equal(app.state.shared.bookings.length, 0, 'chưa chọn giờ thì chưa gửi');
  app.press(app.buttons().filter((text) => /\d\d\/\d\d$/.test(text))[1]);
  const time = app.buttons().find((text) => /^\d\d:\d\d$/.test(text)); app.press(time);
  app.press('Gửi đặt lịch', { 'booking.note': 'Đến sớm' });
  const [item] = app.state.shared.bookings;
  assert.equal(JSON.stringify([item.time, item.note]), JSON.stringify([time, 'Đến sớm']));
  assert.equal(app.state.nav.overlay.name, 'oa-message');
  for (const text of ['Xác nhận lịch hẹn', item.id, time, item.day.split('-').reverse().join('/'), 'Đến sớm']) assert.ok(app.text().includes(text), text);
  const before = app.state.shared.pointEntries.length;
  app.press('Giả lập: khách đến và thanh toán');
  assert.equal(app.state.shared.pointEntries.length, before + 1);
  assert.equal(app.state.shared.pointEntries[0].points, 450);
  assert.ok(app.text().includes('Thanh toán tại cửa hàng'));

  // Không có Zalo OA: vẫn đặt được, xác nhận hiện ngay trong app.
  const alone = open(client(['booking']));
  alone.show('booking'); alone.press(alone.buttons().find((text) => /^\d\d:\d\d$/.test(text))); alone.press('Gửi đặt lịch');
  assert.equal(alone.state.nav.sheet.name, 'booking-done');
  assert.ok(alone.text().includes(alone.state.shared.bookings[0].id) && !alone.text().includes('Zalo OA'));
});

test('Tin tức có tin gửi qua OA; thông tin cửa hàng không nằm ở Trang chủ hay khung chat', () => {
  const app = open(client(['news', 'zalo-oa']));
  app.show('msg-news'); app.press(app.buttons().find((text) => text.startsWith('Bài viết mẫu')));
  assert.equal(app.state.nav.screen, 'article');
  // Mọi tính năng có việc cần báo khách đều có tin OA; tắt OA thì không còn mục tin nào.
  const full = open(client([...SHOP, 'booking']));
  for (const [id, label, screen] of [['msg-points', 'Xem lịch sử tích điểm', 'points'], ['msg-tier', 'Xem quyền lợi', 'tiers'], ['msg-flash-sale', 'Xem Flash Sale', 'flash-sale']]) { full.show(id); full.press(label); assert.equal(full.state.nav.screen, screen); }
  const source = client(['products', 'zalo-oa']);
  Object.assign(source.client, { brand: { name: 'Tiệm Thử', industry: 'Ngành thử', intro: 'Lời giới thiệu thử' }, contact: { hotline: '1900 1234', address: 'Số 1 phố Thử' } });
  const home = open(source), facts = ['Ngành thử', 'Lời giới thiệu thử', '1900 1234', 'Số 1 phố Thử'];
  home.show('home'); for (const text of facts) assert.ok(!home.text().includes(text), text);
  home.show('zalo-oa'); for (const text of facts) assert.ok(!home.text().includes(text), text);
});

test('Trang chủ: Flash Sale có khu riêng, không lẫn với 4 sản phẩm thường; hết giờ thì khu đó mất', () => {
  const source = loadClient('demo-ban-hang', { demo: true }), app = open(source), cards = () => (app.html().match(/class="pr-card"/g) || []).length, tiles = () => (app.html().match(/class="fl-tile"/g) || []).length;
  app.show('home');
  assert.equal(cards(), 4); assert.ok(tiles() >= 3);
  for (const { id } of source.data['flash-sale'].items) { const { name } = source.data.products.products.find((product) => product.id === id); assert.ok(!app.html().split('class="pr-grid"')[1].split('class="ne-grid')[0].includes(name), name); }
  app.press('Flash Sale'); assert.equal(app.state.nav.screen, 'flash-sale');
  app.state.features['flash-sale'].end = 0; app.show('home');
  assert.equal(tiles(), 0); assert.equal(cards(), 4);
});

// Khu 3 (demo/) là dữ liệu kiểm thử của lõi. Khu clients/ là khách, kiểm thử lõi không quét để một case dở không làm đỏ cả bộ.
test('Mọi hồ sơ demo đều tạo gói được, không lẫn hồ sơ khác', () => {
  for (const slug of fs.readdirSync(path.join(HOME, 'demo')).filter((name) => fs.existsSync(path.join(HOME, 'demo', name, 'client.json')))) { const source = loadClient(slug, { demo: true }); assert.deepEqual(checkBundle(bundle(source), source).errors, [], slug); }
});

test('Trang dịch vụ có nút Đặt lịch khi không bán qua app, điền sẵn tên dịch vụ', () => {
  const app = open(client(['products', 'booking', 'zalo-oa']));
  app.show('product-detail'); app.press('Đặt lịch');
  assert.equal(app.state.form['booking.note'], 'Món mẫu một');
  const sells = open(client(['products', 'checkout', 'booking', 'zalo-oa'])); sells.show('product-detail');
  assert.ok(!sells.buttons().includes('Đặt lịch') && sells.buttons().includes('Mua ngay'));
});

test('Nạp tính năng mới: gói sai bị từ chối và nói rõ lỗi, không đụng vào thư viện', () => {
  const { execFileSync } = require('node:child_process');
  const folder = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'sab-moi-')), 'qua-tang'), before = listFeatures();
  fs.cpSync(path.join(HOME, '../../workspace/library/mini-app-features/news'), folder, { recursive: true });
  const file = path.join(folder, 'feature.json'), manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
  const infer=(value)=>Array.isArray(value)?{type:'array',items:infer(value[0] ?? '')}:value && typeof value==='object'?{type:'object',properties:Object.fromEntries(Object.entries(value).map(([key,part])=>[key,infer(part)]))}:{type:typeof value==='number'?'number':typeof value==='boolean'?'boolean':'string'};
  fs.writeFileSync(file, JSON.stringify({ ...manifest, id: 'qua-tang',engine:{min:'1.0.0',maxExclusive:'2.0.0'},dataSchema:infer(JSON.parse(fs.readFileSync(path.join(folder,'sample.json'),'utf8'))) }));
  assert.throws(() => execFileSync(process.execPath, [path.join(HOME, 'tools/sab.cjs'), 'add-feature', folder], { encoding: 'utf8' }), (error) => /đăng ký sai mã/.test(error.stdout));
  assert.deepEqual(listFeatures(), before);
});

test('Tắt tính năng thì tính năng cần nó tự tắt, có báo', () => {
  const result = bundle(client(['cart']), [{ ...CART(), manifest: { ...CART().manifest, requires: ['products'] } }]);
  assert.equal(result.list.length, 0);
  assert.ok(result.warnings.some((text) => text.includes('"cart"') && text.includes('"products"')));
});

test('Hai tính năng cùng nhận một việc thì không cho xuất', () => {
  assert.ok(bundle(client(['a', 'b']), [fake('a', 'A', ['buy.now']), fake('b', 'B', ['buy.now'])]).errors.some((text) => text.includes('cùng nhận việc')));
});

test('Bộ kiểm tra bắt được nút chết, chữ lỗi, giá 0đ, màn hình trống và mã sai', () => {
  const broken = (body) => { const feature = fake('loi', 'Lỗi', []); feature.js = `SAB.feature('loi', { screens: { loi: () => ({ title: 'Lỗi', body: ${JSON.stringify(body)} }) }, actions: { none() {} } });`; const source = client(['loi']); return checkBundle(bundle(source, [feature]), source).errors.join('\n'); };
  assert.match(broken('<button type="button" data-action="loi:none">Nút chết</button>'), /không có gì xảy ra/);
  assert.match(broken('<button type="button" data-action="loi:khac">Nút lạc</button>'), /Bấm bị lỗi/);
  assert.match(broken('<p>NaNđ</p>'), /chữ lỗi/);
  assert.match(broken('<p>Giá 0đ</p>'), /0đ/);
  assert.match(broken(''), /trống/);
  const source = client(['products']); source.data.products.products[0].id = 1;
  assert.match(bundle(source).errors.join(), /mã phải là chữ|cần nội dung chữ/);
});

test('Không bán qua app mà thiếu hotline thì không cho xuất', () => {
  const source = client(['products'], { contact: {} });
  assert.match(checkBundle(bundle(source), source).errors.join(), /hotline/);
});

test('Dữ liệu khách có ký tự lạ không làm hỏng trang', () => {
  const source = client(['products'], { brand: { name: 'A & B "Shop"' } });
  source.data.products.products[0].name = '</script><img src=x onerror=alert(1)>';
  const app = open(source); app.show('products');
  assert.ok(!app.result.files.get('demo.js').includes('</script>') && app.text().includes('<img src=x'));
});

test('Màu thương hiệu nào cũng đọc được', () => {
  for (const brand of ['#111111', '#ffffff', '#f2c230', '#f5e9d8', '#e8365d', '#808080', '#00a86b', '#1a3cff']) {
    const theme = themeOf({ theme: { brand } });
    assert.ok(contrast(rgb(theme.brand), rgb(theme.onBrand)) >= 4.5, `chữ trên nền ${brand}`);
    for (const back of ['#ffffff', theme.soft]) assert.ok(contrast(rgb(theme.brandText), rgb(back)) >= 4.5, `chữ nhấn ${brand} trên ${back}`);
  }
});

test('CSS của tính năng không lọt ra ngoài điện thoại', () => {
  assert.equal(scopeCss('.a, .b:is(.c, .d) { color: red; } @media (max-width:1px) { .e { top: 0; } } @keyframes k { from { top: 0; } }').replace(/\s+/g, ' ').trim(),
    '.mini .sab .a, .mini .sab .b:is(.c, .d) { color: red; } @media (max-width:1px) { .mini .sab .e { top: 0; } } @keyframes k { from { top: 0; } }');
});

test('Lõi và tính năng không chứa tên khách nào', () => {
  // Chỉ khu clients/ (khách thật) mới có tên khách cần tránh; hồ sơ demo là tên giả định.
  const names = fs.readdirSync(path.join(HOME, 'clients')).filter((slug) => fs.existsSync(path.join(HOME, 'clients', slug, 'client.json'))).flatMap((slug) => { const { brand } = loadClient(slug).client; return [brand.name, brand.shortName].filter(Boolean); });
  const walk = (folder) => fs.readdirSync(folder, { withFileTypes: true }).flatMap((entry) => entry.isDirectory() ? walk(path.join(folder, entry.name)) : [path.join(folder, entry.name)]);
  for (const file of [path.join(HOME, 'core'), path.join(HOME, '../../workspace/library/mini-app-features'), path.join(HOME, 'frame')].flatMap((dir) => walk(dir))) { const text = fs.readFileSync(file, 'utf8'); for (const name of names) assert.ok(!text.includes(name), `${file} còn "${name}"`); }
});

test('Trình duyệt thật: tìm bằng Enter, đồng bộ danh sách, toàn màn hình giữ trạng thái, Reset', async (t) => {
  const { openBrowser, press, overflow } = require('../tools/shots.cjs');
  let browser;
  try { browser = await openBrowser(); } catch (error) { return t.skip(error.message); }
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'sab-goi-'));
  try {
    writeOut(bundle(client(['products', 'offers'])).files, folder);
    for (const width of [1440, 390, 320]) {
      await browser.go(path.join(folder, 'index.html'), width, 900);
      assert.ok(await browser.run('document.documentElement.scrollWidth <= innerWidth'), `trang tràn ở ${width}`);
      for (const tab of ['Sản phẩm', 'Ưu đãi', 'Tài khoản']) { await browser.run(press(tab)); assert.deepEqual(await browser.run(overflow), [], `${tab} tràn ở ${width}`); }
    }
    await browser.go(path.join(folder, 'index.html'), 1440, 1000);
    await browser.run(press('Sản phẩm'));
    assert.equal(await browser.run('document.querySelector(".feature.is-active").innerText.replace(/\\s+/g, " ").trim()'), '2 Sản phẩm');
    await browser.run(`(() => { const input = document.querySelector('[data-enter]'); input.value = 'chưa có giá'; input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); })()`);
    assert.equal(await browser.run('document.querySelectorAll(".pr-card").length'), 1);
    await browser.run('document.querySelector("#expand").click()');
    assert.ok(await browser.run('document.querySelector("#fullscreen").open && document.querySelectorAll("#fullscreen .pr-card").length === 1'));
    await browser.run('document.querySelector("#exit").click(); new Promise((done) => setTimeout(done, 50))');
    assert.ok(await browser.run('!document.querySelector("#fullscreen").open && document.querySelectorAll("#preview-slot .pr-card").length === 1'));
    await browser.run('document.querySelector("#reset").click()');
    assert.ok(await browser.run('document.querySelector("#screen .bnr") !== null'));
    assert.deepEqual(browser.problems, []);
  } finally { browser.close(); fs.rmSync(folder, { recursive: true, force: true }); }
});

test('Bảo hành: kích hoạt bằng hóa đơn hoặc thẻ cào, xem danh sách, gửi và theo dõi yêu cầu', () => {
  const app = open(client(['warranty', 'zalo-oa']));
  const mine = () => app.state.features.warranty;
  const tap = (start) => app.press(app.buttons().find((text) => text.startsWith(start)));
  // Khách chưa đăng ký: bấm lối tắt Bảo hành ở Trang chủ thì được mời đăng ký, xong vào đúng khu Bảo hành.
  app.show('home'); app.state.shared.member = null;
  tap('Bảo hành'); app.press('Quan tâm'); app.press('Cho phép');
  assert.equal(app.state.nav.screen, 'warranty');
  for (const text of ['Sản phẩm đã kích hoạt', 'Kích hoạt bảo hành', 'Yêu cầu bảo hành']) assert.ok(app.text().includes(text), text);

  // Kích hoạt: quét, kiểm tra, xác thực. Chưa có ảnh hóa đơn thì chưa gửi được.
  const before = mine().activated.length;
  tap('Kích hoạt bảo hành'); app.press('Giả lập: quét mã QR trên sản phẩm');
  assert.equal(app.state.nav.screen, 'warranty-form');
  assert.ok(app.html().includes('MAU-200') && app.html().includes('SNMAU0000002'), 'mã và seri lấy từ sản phẩm vừa quét');
  app.press('Tiếp tục'); assert.ok(app.text().includes('SẢN PHẨM CHÍNH HÃNG') && app.text().includes('Chưa kích hoạt'));
  app.press('Tiếp tục'); assert.equal(app.state.nav.screen, 'warranty-verify');
  app.press('Gửi yêu cầu'); assert.equal(mine().activated.length, before, 'thiếu ảnh hóa đơn thì chưa kích hoạt');
  app.press('Thêm ảnh'); app.press('Gửi yêu cầu');
  assert.equal(mine().activated.length, before + 1);
  assert.equal(app.state.nav.screen, 'warranty-done');
  assert.ok(app.text().includes('Kích hoạt bảo hành thành công') && app.text().includes('Sản phẩm mẫu 2'));
  // Có Zalo OA thì có thêm tin xác nhận kích hoạt, mang đúng sản phẩm và hạn bảo hành.
  app.press('Xem tin xác nhận từ Zalo OA');
  assert.equal(app.state.nav.overlay.name, 'oa-message');
  const end = new Date(mine().activated[0].at); end.setMonth(end.getMonth() + 24);
  for (const text of ['Kích hoạt bảo hành thành công', 'SNMAU0000002', end.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' })]) assert.ok(app.text().includes(text), text);
  app.press('Xem chi tiết bảo hành'); assert.equal(app.state.nav.screen, 'warranty-detail');

  // Thẻ cào: nhập mã quá ngắn thì không kích hoạt, đủ dài thì kích hoạt.
  app.show('warranty-scan'); app.press('Giả lập: quét mã QR trên sản phẩm'); app.press('Tiếp tục'); app.press('Tiếp tục');
  tap('Mã bảo mật trên thẻ cào'); app.press('Gửi yêu cầu', { 'warranty.card': 'abc' });
  assert.equal(mine().activated.length, before + 1);
  app.press('Gửi yêu cầu', { 'warranty.card': 'ABCD1234' });
  assert.equal(mine().activated.length, before + 2);
  assert.equal(mine().activated[0].via, 'card');
  // Hết sản phẩm mẫu chưa kích hoạt thì quét báo rõ, không treo.
  app.show('warranty-scan'); app.press('Giả lập: quét mã QR trên sản phẩm');
  assert.ok(app.text().includes('đều đã kích hoạt'));

  // Yêu cầu bảo hành: thiếu mô tả thì chưa gửi, đủ thì vào danh sách ở trạng thái Đang xử lý.
  app.show('warranty-requests'); app.press('Tạo yêu cầu mới');
  const count = mine().requests.length;
  app.press('Gửi yêu cầu'); assert.equal(mine().requests.length, count, 'chưa mô tả thì chưa gửi');
  app.press('Thêm ảnh'); app.press('Thêm ảnh');
  app.press('Gửi yêu cầu', { 'warranty.type': 'Yêu cầu bảo hành sản phẩm', 'warranty.item': 'Sản phẩm mẫu 2 (SNMAU0000002)', 'warranty.desc': 'Loa rè khi mở to <b>quá</b>' });
  const [request] = mine().requests;
  assert.equal(JSON.stringify([mine().requests.length, request.status, request.itemId, request.photos, request.type]), JSON.stringify([count + 1, 'processing', 'bh-02', 2, 'Yêu cầu bảo hành sản phẩm']));
  assert.equal(app.state.nav.screen, 'warranty-requests');
  assert.ok(app.text().includes(request.id) && app.text().includes('Đang xử lý'));
  tap('Đã phản hồi'); assert.ok(!app.text().includes(request.id), 'tab lọc đúng trạng thái');
  tap('Tất cả'); app.press(app.buttons().find((text) => text.includes(request.id)));
  assert.equal(app.state.nav.screen, 'warranty-request');
  assert.ok(app.text().includes('Loa rè khi mở to <b>quá</b>'), 'nội dung khách gõ hiện nguyên văn, không thành thẻ HTML');
});

test('Bảo hành: tắt OA thì không có nút xem tin; Reset đưa về như ban đầu', () => {
  const app = open(client(['warranty']));
  app.state.shared.member = { name: 'Minh Anh', phone: '0931310xxx' }; app.show('warranty-scan');
  app.press('Giả lập: quét mã QR trên sản phẩm'); app.press('Tiếp tục'); app.press('Tiếp tục'); app.press('Thêm ảnh'); app.press('Gửi yêu cầu');
  assert.ok(app.text().includes('Kích hoạt bảo hành thành công') && !app.text().includes('Zalo OA'));
  const fresh = app.demo.initial();
  assert.equal(fresh.features.warranty.activated.length, 1, 'bấm Reset thì về một sản phẩm mẫu');
});

test('Bảo hành chỉ có lối tắt ở Trang chủ, không có dòng trong Tài khoản', () => {
  const app = open(client(['warranty', 'zalo-oa']));
  app.show('home'); assert.ok(app.buttons().includes('Bảo hành'));
  app.show('account'); assert.ok(!app.buttons().includes('Bảo hành'));
});

test('Thanh chân trang: Trang chủ và Tài khoản cũng đổi được', () => {
  const ids = ['products', 'offers', 'news', 'booking', 'cart', 'checkout'];
  const app = open(client(ids, { tabs: ['news', 'home', 'offers', 'products', 'cart'] })); app.show('home');
  const bar = app.html().match(/<nav class="tabs"[\s\S]*?<\/nav>/)[0];
  assert.equal((bar.match(/<button/g) || []).length, 5);
  assert.ok(!bar.includes('Tài khoản'), 'bỏ Tài khoản khỏi thanh');
  const order = ['Tin tức', 'Trang chủ', 'Ưu đãi'].map((name) => bar.indexOf(name));
  assert.deepEqual(order, [...order].sort((a, b) => a - b)); assert.ok(order.every((at) => at > 0));
});

test('Thanh chân trang: đủ 5 nút thì nút giữa nổi bật; chọn được 3 nút ở giữa', () => {
  const ids = ['products', 'offers', 'news', 'booking', 'cart', 'checkout'];
  const labels = (app) => app.html().match(/<nav class="tabs"[\s\S]*?<\/nav>/)[0];
  const app = open(client(ids)); app.show('home');
  let bar = labels(app);
  assert.equal((bar.match(/<button/g) || []).length, 5);
  assert.equal((bar.match(/class="main"/g) || []).length, 1);
  // Nút nổi bật là nút thứ 3 trong 5 nút.
  assert.ok(bar.indexOf('class="main"') > bar.indexOf('Trang chủ') && bar.indexOf('class="main"') < bar.indexOf('Tài khoản'));
  // Khách chọn riêng: Đặt lịch, Giỏ hàng, Tin tức, theo đúng thứ tự đó.
  const chosen = client(ids, { tabs: ['booking', 'cart', 'news'] }); const custom = open(chosen); custom.show('home');
  bar = labels(custom);
  const order = ['Trang chủ', 'Đặt lịch', 'Giỏ hàng', 'Tin tức', 'Tài khoản'].map((name) => bar.indexOf(name));
  assert.deepEqual(order, [...order].sort((a, b) => a - b)); assert.ok(order.every((at) => at > 0));
  assert.ok(bar.match(/class="main"[^>]*>[\s\S]*?Giỏ hàng/), 'nút giữa là Giỏ hàng');
  // Ít hơn 5 nút thì không có nút nổi bật.
  const few = open(client(['products', 'news'])); few.show('home');
  assert.equal((labels(few).match(/class="main"/g) || []).length, 0);
});

test('Săn thưởng: đăng ký, chờ duyệt, xem hoa hồng, rút tiền và chia sẻ sản phẩm', () => {
  const app = open(client(['affiliate', 'products']));
  const mine = () => app.state.features.affiliate;
  const tap = (start) => app.press(app.buttons().find((text) => text.startsWith(start)));
  // Khách chưa đăng ký thành viên: bấm Affiliate thì được mời đăng ký, xong vào trang giới thiệu.
  app.show('home'); app.state.shared.member = null;
  tap('Affiliate'); app.press('Cho phép');
  assert.equal(app.state.nav.screen, 'affiliate');
  assert.ok(app.text().includes('Quyền lợi'));
  app.press('Đăng ký tham gia');
  assert.equal(mine().status, 'pending'); assert.equal(app.state.nav.screen, 'affiliate-pending');
  // Chờ duyệt: sản phẩm chưa có nhãn hoa hồng. Admin từ chối thì quay về trang giới thiệu.
  app.show('products'); assert.ok(!app.html().includes('af-tag')); app.show('product-detail'); assert.ok(!app.html().includes('af-info'), 'chưa duyệt thì chưa có khung hoa hồng');
  app.show('affiliate-pending'); app.press('Giả lập: Admin từ chối');
  assert.equal(mine().status, 'none'); assert.equal(app.state.nav.screen, 'affiliate');
  app.press('Đăng ký tham gia'); app.press('Giả lập: Admin duyệt');
  assert.equal(mine().status, 'approved'); assert.equal(app.state.nav.screen, 'affiliate-dash');
  // Số liệu tính từ dữ liệu mẫu: 100.000đ đã đối soát, 60.000đ chờ đối soát.
  assert.ok(app.text().includes('100.000đ') && app.text().includes('60.000đ') && app.text().includes('160.000đ'));
  app.show('products'); assert.ok(app.html().includes('af-tag') && app.text().includes('Hoa hồng 12.000đ'), 'nhãn hoa hồng = 10% giá'); app.show('product-detail'); assert.ok(app.text().includes('Thông tin hoa hồng') && app.text().includes('Hoa hồng (10%)'), 'khung hoa hồng ở trang chi tiết');
  // Rút hoa hồng: chỉ rút phần đã đối soát, rút xong thì không còn gì để rút.
  app.show('affiliate-dash'); app.press('Rút hoa hồng'); app.state.nav.sheet && assert.equal(app.state.nav.sheet.name, 'affiliate-withdraw');
  app.press('Gửi yêu cầu rút'); assert.equal(mine().withdrawn, 100000);
  assert.ok(app.text().includes('Chưa có'), 'rút hết thì hiện Chưa có');
  // Thành viên: xem chi tiết một người, lọc theo hoạt động.
  app.show('affiliate-dash'); app.press('Người giới thiệu'); assert.equal(mine().tab, 'mem');
  tap('N Người mẫu A'); assert.equal(app.state.nav.screen, 'affiliate-member');
  assert.ok(app.text().includes('Đã đặt đơn #MAU-001'));
  app.press('Hoa hồng'); assert.ok(app.text().includes('Hoa hồng đơn #MAU-001') && !app.text().includes('Đã xem'));
  // Chia sẻ: bắt buộc chọn bạn mới gửi.
  app.show('affiliate-share'); app.press('Chia sẻ'); assert.equal(app.state.nav.sheet.name, 'affiliate-friends');
  app.press(app.buttons().find((text) => text.startsWith('Gửi cho'))); assert.ok(app.state.toast.includes('ít nhất một người'));
  tap('A An'); assert.equal(mine().friends.join(), 'An');
  app.press('Gửi cho 1 người bạn đã chọn'); assert.ok(app.state.toast.includes('MAU2026'));
});

test('Đại lý và Giá sỉ: đăng ký, duyệt, giá theo bậc, đơn tối thiểu, miễn ship, hạng', () => {
  const source = client(['agent', 'wholesale', 'products', 'cart', 'checkout']);
  source.data.products.products[0].stock = 50; // đủ hàng để mua tới bậc giá cao
  source.data.checkout.shipping.freeFrom = null; // chỉ quyền lợi đại lý mới miễn ship
  const app = open(source);
  const mine = () => app.state.features.agent;
  // Khách lẻ: giá bán lẻ, chưa có nhãn hay khung đại lý.
  app.show('products'); assert.ok(app.text().includes('120.000đ') && !app.html().includes('ws-tag'));
  app.show('product-detail'); assert.ok(!app.text().includes('Bảng giá đại lý'));
  // Đăng ký: thiếu thông tin thì chưa gửi; gửi rồi vẫn là khách lẻ cho tới khi được duyệt.
  app.show('agent-form'); app.press('Gửi đăng ký'); assert.equal(mine().status, 'none');
  app.press('Gửi đăng ký', { 'agent.shop': 'Cửa hàng <b>A</b>', 'agent.address': '1 Đường B' });
  assert.equal(mine().status, 'pending'); assert.equal(app.state.nav.screen, 'agent-pending');
  assert.ok(app.text().includes('Cửa hàng <b>A</b>') && !app.html().includes('<b>A</b></b>'), 'tên cửa hàng được chống chèn mã');
  app.show('products'); assert.ok(!app.html().includes('ws-tag'), 'đang chờ duyệt vẫn giá lẻ');
  app.show('agent-pending'); app.press('Giả lập: Admin từ chối'); assert.equal(mine().status, 'none');
  app.show('agent-form'); app.press('Gửi đăng ký', { 'agent.shop': 'Cửa hàng A', 'agent.address': '1 Đường B' });
  app.press('Giả lập: Admin duyệt'); assert.equal(mine().status, 'approved'); assert.equal(app.state.nav.screen, 'agent-policy');
  assert.ok(app.text().includes('Điều kiện đặt hàng đại lý') && app.text().includes('Từ 12'), 'chính sách có bảng bậc giá của Giá sỉ');
  // Đại lý: giá bậc đầu −10%, nhãn giá thấp nhất −30%, khung bảng giá ở trang chi tiết.
  app.show('products'); assert.ok(app.text().includes('108.000đ') && app.text().includes('Giá đại lý từ 84.000đ'));
  app.show('product-detail'); assert.ok(app.text().includes('Bảng giá đại lý') && app.text().includes('96.000đ') && app.text().includes('84.000đ'));
  // Đơn tối thiểu: mua 1 món thì giỏ cảnh báo và không sang Thanh toán được.
  app.press('Mua ngay'); assert.ok(app.text().includes('mua thêm 5 để đạt −20%'), 'gợi ý lên bậc ở bảng chọn số lượng');
  app.press('Xác nhận'); assert.ok(app.text().includes('Còn thiếu 392.000đ'));
  tap(app, 'Thanh toán ngay'); assert.notEqual(app.state.nav.screen, 'checkout'); assert.ok(app.state.toast.includes('tối thiểu'));
  // Mua 6 món: lên bậc −20%, đủ 576.000đ thì thanh toán được, miễn ship, đơn ghi đúng giá đã chốt.
  app.show('product-detail'); app.press('Thêm vào giỏ hàng'); for (let step = 0; step < 4; step++) app.press('+'); app.press('Xác nhận');
  app.show('cart'); assert.ok(!app.text().includes('Còn thiếu'));
  tap(app, 'Thanh toán ngay'); assert.equal(app.state.nav.screen, 'checkout');
  assert.ok(app.text().includes('Quyền lợi đại lý'));
  const placed = order(app);
  assert.equal(JSON.stringify([placed.items[0].quantity, placed.items[0].price, placed.subtotal, placed.ship]), '[6,96000,576000,0]');
  // Hạng: đơn đã đặt cộng vào doanh số; thu hồi quyền thì về giá lẻ.
  app.show('wholesale-rank'); assert.ok(app.text().includes('Hạng đại lý') && app.text().includes('đạt hạng Bạc'));
  app.show('agent-policy'); app.press('Giả lập: Admin thu hồi quyền'); assert.equal(mine().status, 'none');
  app.show('products'); assert.ok(app.text().includes('120.000đ') && !app.html().includes('ws-tag'));
});
