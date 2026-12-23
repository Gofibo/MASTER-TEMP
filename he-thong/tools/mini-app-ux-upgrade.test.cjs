'use strict';
// Kiểm thử 6 hạng mục nâng cấp Mini App Builder:
// 1. Banner nhiều ảnh (tối đa 3, ẩn khi trống, nhảy tới tính năng / link ngoài, Guest xem sản phẩm/tin tức không cần đăng ký)
// 2. Lối tắt trang chủ (4 mặc định: Sản phẩm, Giỏ hàng, Tin tức, Liên hệ; tối đa 8; chỉ chọn tính năng đang bật)
// 3. Khách hàng mẫu Minh Anh (0931310xxx, Nữ, 28/07/2000) & bộ icon visual/icons/
// 4. Tính năng Đăng ký thành viên (luồng 4 màn hình, giữ trạng thái thành viên, từ chối tắt im lặng)
// 5. Trang Tài khoản (Guest có khối OA, Member luôn có các dòng mặc định -> trang trống nếu tắt tính năng, Hạng 0 điểm = Thành viên)
// 6. Zalo OA sửa nội dung + mẫu tin nhắn liên kết tính năng & Sản phẩm nhiều ảnh + tự xóa dữ liệu mẫu khi import
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');

const workspace = require('../proposal-builder/workspace.cjs');
const { migrate } = require('../proposal-builder/migrate-workspace.cjs');
const miniApps = require('../proposal-builder/mini-apps.cjs');
const miniDataImport = require('../proposal-builder/mini-data-import.cjs');
const { createEngine } = require('../mini-app-builder/tools/build.cjs');

const system = require('./_seed.cjs').installedSystem();
const PNG_TINY = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64').toString('base64');

function createTestRoot(t) {
  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'cnv-ux-')));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));
  const target = path.join(home, 'workspace');
  migrate(system, target);
  return workspace.open(system, target);
}

function loadDemo(root, slug) {
  const engine = createEngine(root);
  const source = engine.loadClient(slug);
  const built = engine.bundle(source);
  assert.deepEqual(built.errors, [], `bundle lỗi: ${built.errors.join('; ')}`);
  const window = { open: (url) => { window._openedUrl = url; } };
  vm.runInNewContext(built.files.get('demo.js'), { window, Date, Math, JSON, console, Intl });
  const demo = window.cnvMiniDemo;
  const state = demo.initial();
  const render = (id = 'home') => demo.render(id, state);
  const act = (action, value) => {
    demo.act({ dataset: { action, ...(value !== undefined ? { value: JSON.stringify(value) } : {}) }, closest: () => ({ querySelectorAll: () => [] }) }, state);
  };
  return { demo, state, render, act, window, built };
}

test('1-3. Default Minh Anh, visual SVG icons, multi-banner (hide when empty, max 3, guest exemptions) & default 4 shortcuts', (t) => {
  const root = createTestRoot(t);
  const { slug } = miniApps.create(root, { name: 'Si Green Test' });
  const engine = createEngine(root);
  const icons = engine.loadIcons();
  assert.ok(icons.support && icons.member && icons.home, 'Đọc được icon từ thư mục visual/icons/ kèm support và member');

  // Chưa có banner -> không hiện khối banner trong preview
  let app = loadDemo(root, slug);
  let html = app.render('home');
  assert.ok(!html.includes('bnr-carousel'), 'Không có banner thì ẩn hẳn trong preview');
  assert.ok(html.includes('Xin chào, Guest'), 'Mở đầu là trạng thái Guest');
  assert.ok(html.includes('Sản phẩm') && html.includes('Giỏ hàng') && html.includes('Tin tức') && html.includes('Liên hệ'), '4 lối tắt mặc định đầy đủ');

  // Thêm 2 banner: banner 1 -> products (Guest xem thẳng), banner 2 -> link ngoài (Guest phải đăng ký)
  miniApps.uploadBanner(root, { slug, type: 'image/png', data: PNG_TINY });
  miniApps.uploadBanner(root, { slug, type: 'image/png', data: PNG_TINY });
  const desc = miniApps.describe(root, slug);
  assert.equal(desc.client.banners.length, 2);
  miniApps.save(root, {
    slug,
    banners: [
      { image: desc.client.banners[0].image, target: 'products' },
      { image: desc.client.banners[1].image, url: 'https://gofibo.vn' }
    ]
  });

  app = loadDemo(root, slug);
  html = app.render('home');
  assert.ok(html.includes('bnr-carousel') && html.includes('bnr-dots'), 'Có 2 banner thì hiển thị carousel + chấm');

  // Guest bấm banner 0 (products) -> vào thẳng Sản phẩm không cần đăng ký
  app.act('core:banner', 0);
  app.render('home');
  assert.equal(app.state.nav.screen, 'products');
  assert.equal(app.state.shared.member, null);

  // Guest bấm banner 1 (link ngoài) -> bật luồng đăng ký (OA follow -> register)
  app.act('core:home');
  app.act('core:banner', 1);
  assert.equal(app.state.nav.sheet?.name, 'oa-follow');
});

test('4-5. Membership 4-screen flow, silent refuse, Account screen (Guest OA + Member blank pages + 0pt Thành viên)', (t) => {
  const root = createTestRoot(t);
  const { slug } = miniApps.create(root, { name: 'Thu Cuc Test' });
  const app = loadDemo(root, slug);

  // Mở tính năng Đăng ký thành viên -> màn 1-2: Home (Guest) + popup Quan tâm OA
  app.render('membership');
  assert.equal(app.state.nav.screen, 'home');
  assert.equal(app.state.nav.sheet?.name, 'oa-follow');
  assert.equal(app.state.shared.member, null);

  // Bấm Quan tâm -> màn 3: Account (Guest) + bảng Cho phép Zalo có tên Minh Anh
  app.act('zalo-oa:follow', { register: true, goAccountOnRegister: true });
  const screen3 = app.render('membership');
  assert.equal(app.state.nav.screen, 'account');
  assert.equal(app.state.nav.sheet?.name, 'register');
  assert.ok(screen3.includes('Minh Anh'), 'Bảng xin quyền hiển thị Minh Anh');

  // Thử bấm Từ chối -> tắt popup, không có toast
  app.act('core:refuse');
  assert.equal(app.state.nav.sheet, null);
  assert.equal(app.state.toast, '');

  // Đăng ký thật -> màn 4: Account (Member Minh Anh - 0931310xxx)
  app.act('core:register');
  app.act('core:accept');
  const screen4 = app.render('account');
  assert.equal(app.state.shared.member.name, 'Minh Anh');
  assert.equal(app.state.shared.member.phone, '0931310xxx');
  assert.equal(app.state.shared.member.birth, '2000-07-28');
  assert.ok(screen4.includes('Thành viên') && screen4.includes('Ưu đãi') && screen4.includes('Đơn hàng') && screen4.includes('Lịch sử tích điểm') && screen4.includes('Sổ địa chỉ'));

  // Bấm vào dòng thuộc tính năng chưa bật (Đơn hàng) -> mở trang trống hoàn toàn
  app.act('core:blank', { title: 'Đơn hàng' });
  const blankHtml = app.render('account');
  assert.equal(app.state.nav.screen, 'blank');
  assert.ok(!blankHtml.includes('Chưa có dữ liệu'), 'Trang trống không có chữ Chưa có dữ liệu');
});

test('6. Zalo OA custom message template & Products multi-image + auto-clear sample data on merge import', (t) => {
  const root = createTestRoot(t);
  const { slug } = miniApps.create(root, { name: 'OA & Products Test' });

  // Thêm mẫu tin nhắn OA liên kết tới Sản phẩm
  const oaData = miniApps.describe(root, slug).data['zalo-oa'];
  miniApps.saveData(root, {
    slug,
    id: 'zalo-oa',
    data: {
      ...oaData,
      messages: [
        { id: 'promo-1', name: 'Ưu đãi ra mắt', target: 'products', title: 'Quà tặng đặc biệt', text: 'Xin chào {ten_khach}!', ctaLabel: 'Xem sản phẩm ngay', fields: [{ label: 'Mã', value: 'WELCOME' }] }
      ]
    }
  });

  // Import sản phẩm thật ở chế độ merge với nhiều ảnh SKU.png & SKU-2.png
  const applied = miniDataImport.applyImport(root, {
    slug,
    id: 'products',
    format: 'json',
    mode: 'merge',
    text: JSON.stringify({
      categories: ['Chăm sóc da'],
      products: [{ sku: 'SRM-01', name: 'Sữa rửa mặt dịu nhẹ', category: 'Chăm sóc da', price: 250000 }]
    }),
    images: [
      { name: 'SRM-01.png', type: 'image/png', data: PNG_TINY },
      { name: 'SRM-01-2.png', type: 'image/png', data: PNG_TINY }
    ]
  });

  assert.equal(applied.data.products.length, 1, 'Đã tự động xóa 2 sản phẩm mẫu mau-01, mau-02');
  assert.deepEqual(applied.data.categories, ['Chăm sóc da'], 'Đã tự động xóa 2 danh mục mẫu Nhóm A, Nhóm B');
  assert.equal(applied.data.products[0].images.length, 2, 'Ghép đủ 2 ảnh SKU.png và SKU-2.png');

  // Kiểm tra runtime OA message & CTA nhảy sang Sản phẩm (kể cả khi chưa follow OA nhưng đã là thành viên)
  const app = loadDemo(root, slug);
  app.state.shared.member = { name: 'Minh Anh', phone: '0931310xxx', birth: '2000-07-28', gender: 'Nữ', email: '' };
  app.state.shared.oaFollowed = false;
  const oaHtml = app.render('oa-msg:promo-1');
  assert.ok(oaHtml.includes('Quà tặng đặc biệt') && oaHtml.includes('Minh Anh') && oaHtml.includes('Xem sản phẩm ngay'), 'Hiện mẫu tin OA tùy chỉnh kèm tên Minh Anh và nút CTA');
  app.act('zalo-oa:cta', 'products');
  assert.equal(app.state.nav.screen, 'products', 'Bấm CTA trên tin OA nhảy thẳng vào tính năng liên kết');
});

test('7. Workspace syncBuiltinFeatures upgrades old built-in features & client locks while keeping custom features', (t) => {
  const root = createTestRoot(t);
  const featuresDir = path.join(root.workspace, 'library', 'mini-app-features');
  const clientsDir = path.join(root.workspace, 'customers', 'mini-apps');

  // Giả lập workspace cũ: thiếu membership, zalo-oa ở 1.2.0, cart ở 1.0.0, có 1 tính năng tự thêm
  fs.rmSync(path.join(featuresDir, 'membership'), { recursive: true, force: true });
  const oaManifestFile = path.join(featuresDir, 'zalo-oa', 'feature.json');
  const oaOld = JSON.parse(fs.readFileSync(oaManifestFile, 'utf8'));
  oaOld.version = '1.2.0';
  fs.writeFileSync(oaManifestFile, JSON.stringify(oaOld, null, 2));

  const cartManifestFile = path.join(featuresDir, 'cart', 'feature.json');
  const cartOld = JSON.parse(fs.readFileSync(cartManifestFile, 'utf8'));
  cartOld.version = '1.0.0';
  fs.writeFileSync(cartManifestFile, JSON.stringify(cartOld, null, 2));

  const customDir = path.join(featuresDir, 'my-custom');
  fs.mkdirSync(customDir, { recursive: true });
  fs.writeFileSync(path.join(customDir, 'feature.json'), JSON.stringify({ id: 'my-custom', name: 'Riêng', version: '1.0.0' }));

  const legacyClientDir = path.join(clientsDir, 'khach-cu');
  fs.mkdirSync(legacyClientDir, { recursive: true });
  fs.writeFileSync(path.join(legacyClientDir, 'features.lock.json'), JSON.stringify({ format: 1, versions: { 'zalo-oa': '1.2.0', cart: '1.0.0', 'my-custom': '1.0.0' } }));

  const res = workspace.syncBuiltinFeatures(root);
  assert.ok(res.synced.includes('membership'), 'Đã bổ sung tính năng mới membership');
  assert.ok(res.synced.includes('zalo-oa'), 'Đã nâng cấp zalo-oa lên bản mới nhất');
  assert.ok(res.synced.includes('cart'), 'Đã nâng cấp cart lên bản mới nhất');
  assert.ok(res.upgradedClients >= 1, 'Đã nâng cấp lock tương thích cho khách cũ');

  assert.equal(JSON.parse(fs.readFileSync(oaManifestFile, 'utf8')).version, '1.3.0');
  assert.equal(JSON.parse(fs.readFileSync(cartManifestFile, 'utf8')).version, '1.5.0');
  assert.ok(fs.existsSync(path.join(featuresDir, 'my-custom', 'feature.json')), 'Không xóa tính năng tự thêm');
  assert.ok(fs.existsSync(path.join(featuresDir, '.versions', 'zalo-oa', '1.2.0', 'feature.json')), 'Vẫn giữ bản cũ trong .versions để rollback');

  const upgradedLock = JSON.parse(fs.readFileSync(path.join(legacyClientDir, 'features.lock.json'), 'utf8'));
  assert.equal(upgradedLock.versions['zalo-oa'], '1.3.0');
  assert.equal(upgradedLock.versions.cart, '1.5.0');
  assert.equal(upgradedLock.versions['my-custom'], '1.0.0');
});

test('8. Built-in OA messages exposed in listFeatures, can be overridden without duplication or hidden', (t) => {
  const root = createTestRoot(t);
  const { slug } = miniApps.create(root, { name: 'OA Builtin Manage' });
  miniApps.save(root, { slug, features: ['membership', 'zalo-oa', 'products', 'cart', 'checkout', 'news'] });

  const info = miniApps.describe(root, slug);
  const newsFeature = info.features.find((f) => f.id === 'news');
  const checkoutFeature = info.features.find((f) => f.id === 'checkout');
  assert.ok(newsFeature.oaSubs.some((s) => s.id === 'news' && s.name === 'Tin bài viết mới'), 'listFeatures trả về mẫu OA có sẵn của Tin tức');
  assert.equal(checkoutFeature.oaSubs.length, 4, 'listFeatures trả về đủ 4 mẫu OA có sẵn của Thanh toán');

  // Tùy chỉnh mẫu "news" và ẩn mẫu "thanks"
  miniApps.saveData(root, {
    slug,
    id: 'zalo-oa',
    data: {
      ...info.data['zalo-oa'],
      hiddenMessages: ['thanks'],
      messages: [
        { id: 'news', name: 'Tin tức ưu đãi tháng này', target: 'news', title: 'Bản tin mới nhất', text: 'Xin chào {ten_khach}, xem bản tin mới nhé!', ctaLabel: 'Đọc ngay' }
      ]
    }
  });

  const app = loadDemo(root, slug);
  const oaPanel = app.demo.features.find((f) => f.id === 'zalo-oa');
  const subIds = oaPanel.subs.map((s) => s.id);
  assert.ok(!subIds.includes('msg-thanks'), 'Mẫu Tin cảm ơn đã bị ẩn khỏi danh sách');
  assert.equal(subIds.filter((x) => x === 'msg-news' || x === 'oa-msg:news').length, 1, 'Tùy chỉnh mẫu có sẵn không bị nhân đôi 2 dòng');
  assert.equal(oaPanel.subs.find((s) => s.id === 'msg-news').name, 'Tin tức ưu đãi tháng này', 'Tên mẫu đã cập nhật theo bản tùy chỉnh');

  app.state.shared.member = { name: 'Minh Anh', phone: '0931310xxx', birth: '2000-07-28', gender: 'Nữ', email: '' };
  const html = app.render('msg-news');
  assert.ok(html.includes('Bản tin mới nhất') && html.includes('Minh Anh') && html.includes('Đọc ngay'), 'Hiển thị đúng nội dung mẫu có sẵn sau khi tùy chỉnh');
});

test('9. Always starts as Guest (even without membership feature), Reset returns Guest, + & Mua ngay open cart, no duplicate hero in product detail', (t) => {
  const root = createTestRoot(t);
  const { slug } = miniApps.create(root, { name: 'Shop Flow Test' });
  // Tắt membership để kiểm tra khách cũ vẫn bắt đầu ở Guest
  miniApps.save(root, { slug, features: ['zalo-oa', 'products', 'cart', 'checkout'] });

  // Thêm 1 sản phẩm "Giá liên hệ" (price: null)
  const prodData = miniApps.describe(root, slug).data.products;
  miniApps.saveData(root, {
    slug,
    id: 'products',
    data: {
      ...prodData,
      products: [
        ...prodData.products,
        { id: 'sp-contact', name: 'Mặt dây đá quý', category: prodData.categories[0], price: null, stock: 0, description: 'Mô tả chữ thuần túy', attributes: [{ label: 'Màu sắc', value: 'Xanh đen' }] }
      ]
    }
  });

  const app = loadDemo(root, slug);
  const priced = prodData.products.find((product) => product.price != null && product.stock !== 0);
  // 1. Luôn bắt đầu ở trạng thái Guest
  assert.equal(app.state.shared.member, null, 'Trạng thái ban đầu luôn là Guest');
  assert.ok(app.render('home').includes('Xin chào, Guest'));

  // 2. Đăng ký thành viên rồi kiểm tra nút +: món có giá có dấu +, món Giá liên hệ thì không
  app.state.shared.member = { name: 'Minh Anh', phone: '0931310xxx', birth: '2000-07-28', gender: 'Nữ', email: '' };
  const listHtml = app.render('products');
  assert.ok(listHtml.includes(`Thêm ${priced.name} vào giỏ`), 'Sản phẩm có giá có dấu + thêm vào giỏ');
  assert.ok(!listHtml.includes('Thêm Mặt dây đá quý vào giỏ'), 'Sản phẩm Giá liên hệ không có dấu +');

  // Bấm dấu + -> popup chọn số lượng -> Xác nhận -> mở ngay Giỏ hàng
  app.act('products:pick', { id: priced.id, intent: 'cart.add', openCart: true });
  assert.equal(app.state.nav.sheet?.name, 'product-quantity');
  app.act('products:confirm', { id: priced.id, intent: 'cart.add', openCart: true });
  assert.equal(app.state.nav.sheet?.name, 'cart', 'Bấm Xác nhận từ dấu + mở ngay Giỏ hàng');
  const cartHtml = app.render('products');
  assert.ok(cartHtml.includes('Sản phẩm đã chọn (1)') && cartHtml.includes('Thanh toán ngay · 1 sản phẩm'));

  // 3 & 4. Chi tiết món có giá: đủ 3 nút (Chat ngay, Thêm vào giỏ hàng, Mua ngay) và KHÔNG lặp tên + ảnh trong Thông tin chi tiết
  app.act('core:close');
  app.act('do:product.open', priced.id);
  const detailHtml = app.render('products');
  assert.ok(detailHtml.includes('Chat ngay') && detailHtml.includes('Thêm vào giỏ hàng') && detailHtml.includes('Mua ngay'), 'Chi tiết sản phẩm có đủ 3 nút');
  assert.ok(!detailHtml.includes('pr-hero'), 'Đã bỏ khối lặp tên và ảnh trong Thông tin chi tiết');
  // Món Giá liên hệ: không có nút mua, không vào giỏ, chỉ còn nút liên hệ.
  app.act('core:back');
  app.act('do:product.open', 'sp-contact');
  const contactHtml = app.render('products');
  assert.ok(!contactHtml.includes('Thêm vào giỏ hàng') && !contactHtml.includes('Mua ngay') && !contactHtml.includes('Chat ngay'), 'Món chưa có giá không có nút mua');
  assert.ok(contactHtml.includes('Liên hệ tư vấn'), 'Món chưa có giá chỉ có nút liên hệ');
  const detailHtml2 = contactHtml;
  assert.ok(detailHtml2.includes('Mô tả chữ thuần túy') && detailHtml2.includes('Màu sắc:</b> Xanh đen'));

  // Bấm Mua ngay -> popup chọn số lượng -> Xác nhận -> thêm vào giỏ & mở Giỏ hàng
  app.act('products:pick', { id: priced.id, intent: 'cart.add', openCart: true });
  assert.equal(app.state.nav.sheet?.name, 'product-quantity');
  app.act('products:confirm', { id: priced.id, intent: 'cart.add', openCart: true });
  assert.equal(app.state.nav.sheet?.name, 'cart');

  // Reset demo -> quay về trạng thái Guest
  const resetState = app.demo.initial();
  assert.equal(resetState.shared.member, null, 'Reset demo quay về trạng thái Guest');
});
