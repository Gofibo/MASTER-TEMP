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
  for (const item of ['master', 'templates', 'proposal-builder', 'library/sections', 'library/loyalty-flows', 'library/use-cases', 'library/pricing', 'library/module-codes.json', ...['core', 'frame', 'features', 'tools', 'demo'].map((name) => `mini-app-builder/${name}`)]) fs.cpSync(path.join(root, item), path.join(temp, item), { recursive: true });
  // Bài kiểm thử dựng từ hồ sơ demo (khu demo/), không dùng khách thật trong clients/.
  fs.mkdirSync(path.join(temp, 'mini-app-builder/clients'), { recursive: true });
  fs.cpSync(path.join(temp, 'mini-app-builder/demo/demo-ban-hang'), path.join(temp, 'mini-app-builder/clients/demo-ban-hang'), { recursive: true });
  // Hồ sơ demo luôn dùng bản mới nhất, kể cả Nháp. Bài thử này kiểm luồng giao khách nên ghim bản đã duyệt và bỏ tính năng chưa có bản duyệt.
  {
    const base = path.join(temp, 'mini-app-builder/clients/demo-ban-hang'), library = path.join(temp, 'mini-app-builder/features'), info = JSON.parse(fs.readFileSync(path.join(base, 'client.json'), 'utf8')), versions = {};
    const approved = (id) => { const folder = path.join(library, '.versions', id); const found = fs.existsSync(folder) ? fs.readdirSync(folder).filter((name) => { const file = path.join(folder, name, 'feature.json'); return fs.existsSync(file) && JSON.parse(fs.readFileSync(file, 'utf8')).status === 'approved'; }).sort((x, y) => x.localeCompare(y, undefined, { numeric: true })) : []; return found.pop(); };
    info.features = info.features.filter((id) => { const version = approved(id); if (version) versions[id] = version; return Boolean(version); });
    info.shortcuts = (info.shortcuts || []).filter((id) => info.features.includes(id) || ['account'].includes(id));
    fs.writeFileSync(path.join(base, 'client.json'), JSON.stringify(info, null, 2));
    fs.writeFileSync(path.join(base, 'features.lock.json'), JSON.stringify({ format: 1, versions }, null, 2));
  }
  // Hai khách mẫu của bài kiểm thử, dựng từ hồ sơ demo-ban-hang. Đổi tên để không lẫn với hồ sơ gốc.
  // khach-mau chưa món nào có giá, để thử luật "phải có giá" của Flash Sale.
  const clientsDir = path.join(temp, 'mini-app-builder/clients');
  for (const [slug, name] of [['khach-mau', 'Khách Mẫu'], ['khach-mau-2', 'Khách Mẫu Hai']]) {
    fs.cpSync(path.join(clientsDir, 'demo-ban-hang'), path.join(clientsDir, slug), { recursive: true });
    const files = [path.join(clientsDir, slug, 'client.json'), ...fs.readdirSync(path.join(clientsDir, slug, 'data')).map((file) => path.join(clientsDir, slug, 'data', file))];
    for (const file of files) fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replaceAll('Demo Bán Hàng', name).replaceAll('Demo', name));
    if (slug === 'khach-mau') {
      const file = path.join(clientsDir, slug, 'data/products.json'), data = JSON.parse(fs.readFileSync(file, 'utf8'));
      for (const product of data.products) { product.price = null; delete product.oldPrice; }
      fs.writeFileSync(file, JSON.stringify(data, null, 2));
      const info = path.join(clientsDir, slug, 'client.json'), meta = JSON.parse(fs.readFileSync(info, 'utf8'));
      meta.features = ['products', 'zalo-oa', 'news', 'offers']; meta.shortcuts = ['products', 'news', 'offers', 'zalo-oa'];
      fs.writeFileSync(info, JSON.stringify(meta, null, 2));
    }
  }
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
  for (const from of ['demo-ban-hang', 'khach-mau', 'khach-mau-2']) {
    const { slug } = minis.create(temp, { name: `Khách Chép ${from.length}`, from });
    assert.ok(!client(slug).brand.logo && !client(slug).contact.hotline, 'không mang logo, hotline khách cũ');
    minis.exportClient(temp, { slug });
    const code = fs.readFileSync(path.join(minis.exportedFolder(temp, { slug }), 'demo.js'), 'utf8');
    assert.ok(!/Demo Bán Hàng|Khách Mẫu/.test(code) || from === 'demo-ban-hang' || !/Demo Bán Hàng/.test(code), from);
  }
});

test('Bật tắt: bật từng tính năng cho từng khách đều xuất được; bật lại thì nội dung cũ còn nguyên', (t) => {
  const { temp, minis, client } = sandbox(t);
  const { slug } = minis.create(temp, { name: 'Khách Bật Tắt' });
  // Chỉ thử tính năng đã duyệt: bản Nháp chưa giao khách, và có thể đòi bản lõi mới hơn bản các khách đang ghim.
  const all = minis.describe(temp, slug).features.filter((feature) => feature.status === 'approved');
  // Khách Mẫu chưa món nào có giá: Flash Sale bị chặn (giá flash phải thấp hơn giá thường), điền giá rồi thì chạy.
  minis.save(temp, { slug: 'khach-mau', features: ['products', 'zalo-oa', 'flash-sale'] });
  assert.throws(() => minis.exportClient(temp, { slug: 'khach-mau' }), refuses(/giá flash phải lớn hơn 0/));
  const priced = path.join(temp, 'mini-app-builder/clients/khach-mau/data/products.json'), items = library.readJson(priced);
  for (const product of items.products) product.price = 2000000;
  library.writeJson(priced, items);
  for (const target of [slug, 'khach-mau', 'demo-ban-hang']) {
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
  const file = path.join(temp, 'mini-app-builder/clients/khach-mau/data/products.json'), before = fs.readFileSync(file, 'utf8');
  minis.save(temp, { slug: 'khach-mau', features: ['news'] });
  minis.save(temp, { slug: 'khach-mau', features: ['news', 'products', 'zalo-oa'] });
  assert.equal(fs.readFileSync(file, 'utf8'), before);
  // Tắt Zalo OA không kéo tính năng nào khác tắt theo.
  const others = all.map(({ id }) => id).filter((id) => id !== 'zalo-oa');
  minis.save(temp, { slug: 'demo-ban-hang', features: others });
  assert.deepEqual(minis.describe(temp, 'demo-ban-hang').active.sort(), [...others].sort());
  minis.exportClient(temp, { slug: 'demo-ban-hang' });
  // Thiếu thứ bắt buộc thì vẫn tắt theo: Giỏ hàng cần Sản phẩm.
  minis.save(temp, { slug: 'khach-mau', features: ['news', 'cart'] });
  assert.deepEqual(minis.describe(temp, 'khach-mau').active, ['news']);
  assert.throws(() => minis.save(temp, { slug: 'khach-mau', features: ['khong-co'] }), refuses(/thư viện/));
});

test('Thông tin khách: lưu đúng, từ chối màu sai, không ghi khi không đổi gì', (t) => {
  const { temp, minis, client } = sandbox(t);
  const file = path.join(temp, 'mini-app-builder/clients/demo-ban-hang/client.json'), before = fs.readFileSync(file, 'utf8');
  minis.save(temp, { slug: 'demo-ban-hang', brand: { name: 'Demo Bán Hàng' }, theme: { brand: '#111111' }, options: { products: { featured: 4 } }, features: client('demo-ban-hang').features });
  assert.equal(fs.readFileSync(file, 'utf8'), before);
  minis.save(temp, { slug: 'khach-mau', brand: { name: 'An Spa' }, theme: { brand: '#336699', corners: 'sharp' }, contact: { hotline: '1900 1234' }, options: { products: { label: 'Liệu trình' } } });
  const saved = client('khach-mau');
  assert.deepEqual([saved.brand.name, saved.theme.brand, saved.theme.corners, saved.contact.hotline, saved.options.products.label], ['An Spa', '#336699', 'sharp', '1900 1234', 'Liệu trình']);
  assert.ok(!saved.needsConfirm.some((note) => note.startsWith('contact.hotline')));
  assert.equal(library.readJson(path.join(temp, 'mini-app-builder/clients/khach-mau/data/zalo-oa.json')).name, 'An Spa');
  assert.throws(() => minis.save(temp, { slug: 'khach-mau', theme: { brand: 'red' } }), refuses(/màu/));
  assert.throws(() => minis.save(temp, { slug: 'khach-mau', brand: { name: '' } }), refuses(/điền tên/));
  assert.throws(() => minis.save(temp, { slug: '../core', brand: {} }), refuses(/Không tìm thấy/));
  const image = { slug: 'khach-mau', kind: 'logo', type: 'image/svg+xml', data: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>').toString('base64') };
  minis.setImage(temp, image);
  assert.ok(minis.previewFile(temp, 'khach-mau', client('khach-mau').brand.logo));
  assert.match(minis.previewFile(temp, 'khach-mau', 'index.html'), /is-filled"[^>]*><img src="assets\/logo-/, 'bản xem riêng có logo khách');
  minis.save(temp, { slug: 'khach-mau', options: { offers: { redeemAtStore: true } } });
  assert.equal(client('khach-mau').options.offers.redeemAtStore, true);
  assert.throws(() => minis.setImage(temp, { ...image, type: 'text/html' }), refuses(/PNG/));
  minis.setImage(temp, { slug: 'khach-mau', kind: 'logo', data: null });
  assert.equal(client('khach-mau').brand.logo, undefined);
  assert.match(minis.previewFile(temp, 'khach-mau', 'index.html'), /<strong>An Spa<\/strong>/);
  assert.doesNotMatch(minis.previewFile(temp, 'khach-mau', 'index.html'), /LOGO|\{\{/);
});

test('Đưa vào thư viện: cấp mã mới, lần sau cập nhật đúng mã đó, ghép được vào proposal', (t) => {
  const { temp, minis } = sandbox(t);
  const first = minis.toLibrary(temp, { slug: 'khach-mau' });
  assert.match(first.id, /^SEC-MINIAPP-\d{3}$/);
  assert.equal(first.version, '1.0.0');
  assert.throws(() => minis.toLibrary(temp, { slug: 'khach-mau' }), refuses(/đúng bản này/));
  minis.save(temp, { slug: 'khach-mau', theme: { brand: '#336699' } });
  assert.equal(minis.describe(temp, 'khach-mau').library.same, false);
  const second = minis.toLibrary(temp, { slug: 'khach-mau' });
  assert.deepEqual([second.id, second.version, second.updated], [first.id, '1.1.0', true]);
  for (const { id, version } of library.listModules(temp)) library.approve(temp, { id, version });
  assert.ok(minis.describe(temp, 'khach-mau').library.approved);
  const { id } = proposals.create(temp, { name: 'Spa thử' });
  proposals.setLogo(temp, { id, type: 'image/svg+xml', data: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>').toString('base64') });
  proposals.add(temp, { id, module: second.id });
  const { path: home } = proposals.exportProposal(temp, { id });
  assert.ok(fs.existsSync(path.join(home, 'sections/mini-app/demo.js')));
});

test('Còn lỗi thì không xuất, báo rõ lỗi gì', (t) => {
  const { temp, minis } = sandbox(t);
  const file = path.join(temp, 'mini-app-builder/clients/khach-mau/data/offers.json'), data = library.readJson(file);
  data.vouchers[0].code = '';
  library.writeJson(file, data);
  assert.throws(() => minis.exportClient(temp, { slug: 'khach-mau' }), refuses(/Ưu đãi/));
  assert.throws(() => minis.toLibrary(temp, { slug: 'khach-mau' }), refuses(/Ưu đãi/));
  assert.ok(minis.describe(temp, 'khach-mau').errors.length);
  assert.throws(() => minis.exportedFolder(temp, { slug: 'khach-mau' }), refuses(/Chưa có bản xuất/));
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
  await fetch(`${home}/mini/khach-mau/`);
  fs.writeFileSync(tool, fs.readFileSync(tool, 'utf8').replace('--ink:#111;', '--ink:#123;')); fs.utimesSync(tool, later, later);
  assert.match(await (await fetch(`${home}/mini/khach-mau/client.css`)).text(), /--ink:#123;/);
  const code = path.join(temp, 'proposal-builder/mini-apps.cjs'); fs.utimesSync(code, later, later);
  assert.equal(await fresh(), false);
  assert.match(await (await fetch(`${home}/mini/khach-mau/`)).text(), /Khách Mẫu/);
  assert.equal((await fetch(`${home}/mini/khach-mau/demo.js`)).status, 200);
  assert.equal((await fetch(`${home}/mini/khach-mau/client.json`)).status, 404);
  assert.equal((await fetch(`${home}/mini/khong-co/`)).status, 404);
  const post = (origin) => fetch(`${home}/api/mini-create`, { method: 'POST', headers: { 'Content-Type': 'application/json', Origin: origin }, body: JSON.stringify({ name: 'Khách Qua Máy Chủ' }) });
  assert.equal((await post('http://evil.test')).status, 403);
  assert.deepEqual(await (await post(home)).json(), { slug: 'khach-qua-may-chu' });
});

test('App mẫu: liệt kê từ khu demo, tạo dự án mới từ app mẫu, xem thử được', (t) => {
  const { temp, minis, client } = sandbox(t);
  const list = minis.listTemplates(temp);
  assert.deepEqual(list.map((item) => item.slug), ['demo-ban-hang', 'demo-dich-vu']);
  assert.ok(list.every((item) => item.name && item.features.length));
  // Xem thử app mẫu và ảnh của nó.
  assert.ok(String(minis.previewTemplate(temp, 'demo-ban-hang', 'index.html')).includes('<'));
  assert.ok(minis.previewTemplate(temp, 'demo-ban-hang', 'assets/logo.png').length > 100);
  assert.throws(() => minis.previewTemplate(temp, '../clients', 'index.html'), refuses(/app mẫu/));
  // Tạo từ app mẫu: tên mới, không mang tên mẫu, tính năng đã duyệt theo sang khách (Nháp thì không), mẫu không bị sửa.
  const before = fs.readFileSync(path.join(root, 'mini-app-builder/demo/demo-ban-hang/client.json'), 'utf8');
  const { slug } = minis.create(temp, { name: 'Khách Từ Mẫu', template: 'demo-ban-hang' });
  const made = client(slug);
  assert.equal(made.brand.name, 'Khách Từ Mẫu');
  assert.ok(!JSON.stringify(made).includes('Demo Bán Hàng'), 'không còn tên app mẫu trong hồ sơ');
  const folder = path.join(temp, 'mini-app-builder/clients', slug);
  const draft = (id) => JSON.parse(fs.readFileSync(path.join(temp, 'mini-app-builder/features', id, 'feature.json'), 'utf8')).status !== 'approved';
  for (const id of made.features) assert.ok(!draft(id) || JSON.parse(fs.readFileSync(path.join(folder, 'features.lock.json'), 'utf8')).versions[id], `${id} còn Nháp mà không ghim bản đã duyệt`);
  assert.ok(['affiliate', 'agent', 'wholesale'].every((id) => made.features.includes(id)), 'tính năng đã duyệt của app mẫu theo sang khách mới');
  assert.ok(fs.existsSync(path.join(folder, 'assets/sp-01.png')) && fs.existsSync(path.join(folder, 'data/affiliate.json')));
  assert.ok(!fs.readFileSync(path.join(folder, 'data/zalo-oa.json'), 'utf8').includes('Demo Bán Hàng'));
  assert.equal(fs.readFileSync(path.join(root, 'mini-app-builder/demo/demo-ban-hang/client.json'), 'utf8'), before, 'app mẫu không bị sửa');
  assert.ok(!fs.existsSync(path.join(root, 'mini-app-builder/demo/demo-ban-hang/features.lock.json')), 'không ghi file khóa vào app mẫu');
  minis.exportClient(temp, { slug });
  assert.throws(() => minis.create(temp, { name: 'X', template: 'khong-co' }), refuses(/app mẫu/));
});
