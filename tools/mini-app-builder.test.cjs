'use strict';
// KIỂM THỬ MINI APP BUILDER: chạy trên bản sao của repo, không đụng hồ sơ khách và thư viện thật.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawn } = require('node:child_process');
const library = require('../proposal-builder/library.cjs');
const proposals = require('../proposal-builder/proposals.cjs');

const root = path.resolve(__dirname, '..');
function sandbox(t) {
  const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'cnv-mini-')));
  for (const item of ['index.html', 'master', 'templates', 'proposal-builder', 'library/sections', 'library/loyalty-flows', 'library/use-cases', 'library/pricing', 'library/module-codes.json', ...['core', 'frame', 'features', 'tools', 'clients'].map((name) => `mini-app-builder/${name}`)]) fs.cpSync(path.join(root, item), path.join(temp, item), { recursive: true });
  for (const slug of fs.readdirSync(path.join(temp, 'mini-app-builder/clients'))) if (!['h2b-global', 'demo-spa', 'demo-noi-that'].includes(slug)) fs.rmSync(path.join(temp, 'mini-app-builder/clients', slug), { recursive: true });
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  // Nạp từ bản sao để phần ghép app cũng đọc, ghi trong bản sao.
  return { temp, minis: require(path.join(temp, 'proposal-builder/mini-apps.cjs')), client: (slug) => library.readJson(path.join(temp, 'mini-app-builder/clients', slug, 'client.json')) };
}
const refuses = (pattern) => (error) => error.status >= 400 && error.status < 500 && pattern.test(`${error.message} ${(error.extra?.issues || []).join(' ')}`);

test('Khách mới từ nội dung mẫu: xuất được ngay, có nhắc phần cần thay', (t) => {
  const { temp, minis, client } = sandbox(t);
  const { slug } = minis.create(temp, { name: 'Tiệm Đồ Gỗ Ánh' });
  assert.equal(slug, 'tiem-do-go-anh');
  assert.equal(minis.create(temp, { name: 'Tiệm Đồ Gỗ Ánh' }).slug, 'tiem-do-go-anh-2');
  assert.throws(() => minis.create(temp, { name: ' ' }), refuses(/điền tên/));
  assert.ok(client(slug).needsConfirm.some((note) => note.startsWith('products: ')));
  const { clicks } = minis.exportClient(temp, { slug });
  assert.ok(clicks > 100);
  const out = minis.exportedFolder(temp, { slug });
  assert.match(fs.readFileSync(path.join(out, 'index.html'), 'utf8'), /Tiệm Đồ Gỗ Ánh/);
  assert.ok(!fs.readFileSync(path.join(out, 'index.html'), 'utf8').includes('cnv:mini'), 'phần chỉ dùng lúc xem trước không nằm trong bản giao');
  assert.ok(minis.describe(temp, slug).exported.same);
  const note = client(slug).needsConfirm[0];
  minis.save(temp, { slug, confirmed: note });
  assert.ok(!client(slug).needsConfirm.includes(note));
});

test('Nhân bản: mọi khách có sẵn đều chép được, không sót tên khách cũ', (t) => {
  const { temp, minis, client } = sandbox(t);
  for (const from of ['h2b-global', 'demo-spa', 'demo-noi-that']) {
    const { slug } = minis.create(temp, { name: `Khách Chép ${from.length}`, from });
    assert.ok(!client(slug).brand.logo && !client(slug).contact.hotline, 'không mang logo, hotline khách cũ');
    minis.exportClient(temp, { slug });
    const code = fs.readFileSync(path.join(minis.exportedFolder(temp, { slug }), 'demo.js'), 'utf8');
    assert.ok(!/H2B|Spa Demo|Nội Thất Demo/.test(code), from);
  }
});

test('Bật tắt: bật từng tính năng cho từng khách đều xuất được; bật lại thì nội dung cũ còn nguyên', (t) => {
  const { temp, minis, client } = sandbox(t);
  const { slug } = minis.create(temp, { name: 'Khách Bật Tắt' });
  const all = minis.describe(temp, slug).features;
  // Spa Demo chưa món nào có giá: Flash Sale bị chặn, điền giá rồi thì chạy.
  minis.save(temp, { slug: 'demo-spa', features: ['products', 'zalo-oa', 'flash-sale'] });
  assert.throws(() => minis.exportClient(temp, { slug: 'demo-spa' }), refuses(/phải có giá/));
  const priced = path.join(temp, 'mini-app-builder/clients/demo-spa/data/products.json'), items = library.readJson(priced);
  items.products[0].price = 200000;
  library.writeJson(priced, items);
  for (const target of [slug, 'demo-spa', 'h2b-global']) {
    const first = client(target).features;
    for (const feature of all) {
      const wanted = new Set(); const add = (id) => { wanted.add(id); all.find((item) => item.id === id).requires.forEach(add); };
      add(feature.id); add('zalo-oa');
      minis.save(temp, { slug: target, features: [...wanted] });
      minis.exportClient(temp, { slug: target });
    }
    minis.save(temp, { slug: target, features: all.map(({ id }) => id) });
    minis.exportClient(temp, { slug: target });
    minis.save(temp, { slug: target, features: first });
  }
  const file = path.join(temp, 'mini-app-builder/clients/demo-spa/data/products.json'), before = fs.readFileSync(file, 'utf8');
  minis.save(temp, { slug: 'demo-spa', features: ['news'] });
  minis.save(temp, { slug: 'demo-spa', features: ['news', 'products', 'zalo-oa'] });
  assert.equal(fs.readFileSync(file, 'utf8'), before);
  // Tắt Zalo OA không kéo tính năng nào khác tắt theo.
  const others = all.map(({ id }) => id).filter((id) => id !== 'zalo-oa');
  minis.save(temp, { slug: 'h2b-global', features: others });
  assert.deepEqual(minis.describe(temp, 'h2b-global').active.sort(), [...others].sort());
  minis.exportClient(temp, { slug: 'h2b-global' });
  // Thiếu thứ bắt buộc thì vẫn tắt theo: Giỏ hàng cần Sản phẩm.
  minis.save(temp, { slug: 'demo-spa', features: ['news', 'cart'] });
  assert.deepEqual(minis.describe(temp, 'demo-spa').active, ['news']);
  assert.throws(() => minis.save(temp, { slug: 'demo-spa', features: ['khong-co'] }), refuses(/thư viện/));
});

test('Thông tin khách: lưu đúng, từ chối màu sai, không ghi khi không đổi gì', (t) => {
  const { temp, minis, client } = sandbox(t);
  const file = path.join(temp, 'mini-app-builder/clients/h2b-global/client.json'), before = fs.readFileSync(file, 'utf8');
  minis.save(temp, { slug: 'h2b-global', brand: { name: 'H2B Global' }, theme: { brand: '#111111' }, options: { products: { featured: 4 } }, features: client('h2b-global').features });
  assert.equal(fs.readFileSync(file, 'utf8'), before);
  minis.save(temp, { slug: 'demo-spa', brand: { name: 'An Spa' }, theme: { brand: '#336699', corners: 'sharp' }, contact: { hotline: '1900 1234' }, options: { products: { label: 'Liệu trình' } } });
  const saved = client('demo-spa');
  assert.deepEqual([saved.brand.name, saved.theme.brand, saved.theme.corners, saved.contact.hotline, saved.options.products.label], ['An Spa', '#336699', 'sharp', '1900 1234', 'Liệu trình']);
  assert.ok(!saved.needsConfirm.some((note) => note.startsWith('contact.hotline')));
  assert.equal(library.readJson(path.join(temp, 'mini-app-builder/clients/demo-spa/data/zalo-oa.json')).name, 'An Spa');
  assert.throws(() => minis.save(temp, { slug: 'demo-spa', theme: { brand: 'red' } }), refuses(/màu/));
  assert.throws(() => minis.save(temp, { slug: 'demo-spa', brand: { name: '' } }), refuses(/điền tên/));
  assert.throws(() => minis.save(temp, { slug: '../core', brand: {} }), refuses(/Không tìm thấy/));
  const image = { slug: 'demo-spa', kind: 'logo', type: 'image/svg+xml', data: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>').toString('base64') };
  minis.setImage(temp, image);
  assert.ok(minis.previewFile(temp, 'demo-spa', client('demo-spa').brand.logo));
  assert.match(minis.previewFile(temp, 'demo-spa', 'index.html'), /is-filled"[^>]*><img src="assets\/logo-/, 'bản xem riêng có logo khách');
  minis.save(temp, { slug: 'demo-spa', options: { offers: { redeemAtStore: true } } });
  assert.equal(client('demo-spa').options.offers.redeemAtStore, true);
  assert.throws(() => minis.setImage(temp, { ...image, type: 'text/html' }), refuses(/PNG/));
  minis.setImage(temp, { slug: 'demo-spa', kind: 'logo', data: null });
  assert.equal(client('demo-spa').brand.logo, undefined);
  assert.match(minis.previewFile(temp, 'demo-spa', 'index.html'), /<strong>An Spa<\/strong>/);
  assert.doesNotMatch(minis.previewFile(temp, 'demo-spa', 'index.html'), /LOGO|\{\{/);
});

test('Đưa vào thư viện: cấp mã mới, lần sau cập nhật đúng mã đó, ghép được vào proposal', (t) => {
  const { temp, minis } = sandbox(t);
  const first = minis.toLibrary(temp, { slug: 'demo-spa' });
  assert.match(first.id, /^SEC-MINIAPP-\d{3}$/);
  assert.equal(first.version, '1.0.0');
  assert.throws(() => minis.toLibrary(temp, { slug: 'demo-spa' }), refuses(/đúng bản này/));
  minis.save(temp, { slug: 'demo-spa', theme: { brand: '#336699' } });
  assert.equal(minis.describe(temp, 'demo-spa').library.same, false);
  const second = minis.toLibrary(temp, { slug: 'demo-spa' });
  assert.deepEqual([second.id, second.version, second.updated], [first.id, '1.1.0', true]);
  for (const { id, version } of library.listModules(temp)) library.approve(temp, { id, version });
  assert.ok(minis.describe(temp, 'demo-spa').library.approved);
  const { id } = proposals.create(temp, { name: 'Spa thử' });
  proposals.setLogo(temp, { id, type: 'image/svg+xml', data: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>').toString('base64') });
  proposals.add(temp, { id, module: second.id });
  const { path: home } = proposals.exportProposal(temp, { id });
  assert.ok(fs.existsSync(path.join(home, 'sections/mini-app/demo.js')));
});

test('Còn lỗi thì không xuất, báo rõ lỗi gì', (t) => {
  const { temp, minis } = sandbox(t);
  const file = path.join(temp, 'mini-app-builder/clients/demo-spa/data/offers.json'), data = library.readJson(file);
  data.vouchers[0].code = '';
  library.writeJson(file, data);
  assert.throws(() => minis.exportClient(temp, { slug: 'demo-spa' }), refuses(/Ưu đãi/));
  assert.throws(() => minis.toLibrary(temp, { slug: 'demo-spa' }), refuses(/Ưu đãi/));
  assert.ok(minis.describe(temp, 'demo-spa').errors.length);
  assert.throws(() => minis.exportedFolder(temp, { slug: 'demo-spa' }), refuses(/Chưa có bản xuất/));
});

test('Máy chủ: xem trước chạy, trang lạ không gọi được chức năng ghi', async (t) => {
  const { temp } = sandbox(t), port = 20000 + Math.floor(Math.random() * 20000), home = `http://127.0.0.1:${port}`;
  const server = spawn(process.execPath, [path.join(temp, 'proposal-builder/server.js')], { env: { ...process.env, CNV_BUILDER_PORT: String(port), CNV_BUILDER_NO_OPEN: '1' }, stdio: ['ignore', 'pipe', 'inherit'] });
  t.after(() => server.kill());
  await new Promise((resolve) => server.stdout.once('data', resolve));
  assert.equal((await (await fetch(`${home}/api/minis`)).json()).length, 3);
  const fresh = async () => (await (await fetch(`${home}/api/fresh`)).json()).fresh, later = new Date(Date.now() + 60000);
  assert.equal(await fresh(), true);
  // Phần ghép app đổi thì dùng ngay bản mới; chính Builder đổi thì báo cần mở lại.
  const tool = path.join(temp, 'mini-app-builder/tools/build.cjs');
  await fetch(`${home}/mini/demo-spa/`);
  fs.writeFileSync(tool, fs.readFileSync(tool, 'utf8').replace('--ink:#111;', '--ink:#123;')); fs.utimesSync(tool, later, later);
  assert.match(await (await fetch(`${home}/mini/demo-spa/client.css`)).text(), /--ink:#123;/);
  const code = path.join(temp, 'proposal-builder/mini-apps.cjs'); fs.utimesSync(code, later, later);
  assert.equal(await fresh(), false);
  assert.match(await (await fetch(`${home}/mini/demo-spa/`)).text(), /Spa Demo/);
  assert.equal((await fetch(`${home}/mini/demo-spa/demo.js`)).status, 200);
  assert.equal((await fetch(`${home}/mini/demo-spa/client.json`)).status, 404);
  assert.equal((await fetch(`${home}/mini/khong-co/`)).status, 404);
  const post = (origin) => fetch(`${home}/api/mini-create`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin }, body: JSON.stringify({ name: 'Khách Qua Máy Chủ' }) });
  assert.equal((await post('http://evil.test')).status, 403);
  assert.deepEqual(await (await post(home)).json(), { slug: 'khach-qua-may-chu' });
});
