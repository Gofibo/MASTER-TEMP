'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawn } = require('node:child_process');
const library = require('../proposal-builder/library.cjs');
const proposals = require('../proposal-builder/proposals.cjs');
const { checkPackage, saveModule } = require('../proposal-builder/import-library.cjs');

const root = path.resolve(__dirname, '..');

// Mỗi test chạy trên một bản sao của repo, không đụng tới thư viện và output thật.
function sandbox(t) {
  const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'cnv-builder-')));
  for (const item of ['index.html', 'master', 'templates', 'proposal-builder', 'proposals', 'library/sections', 'library/loyalty-flows', 'library/use-cases', 'library/module-codes.json']) fs.cpSync(path.join(root, item), path.join(temp, item), { recursive: true });
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  return temp;
}
const approveAll = (temp) => { for (const { id, version } of library.listModules(temp)) library.approve(temp, { id, version }); };
const pack = (files) => Object.entries(files).map(([name, text]) => ({ path: name, data: Buffer.from(text).toString('base64') }));
const listFiles = (folder) => fs.readdirSync(folder, { recursive: true }).map(String).sort();
const refuses = (pattern, status) => (error) => error instanceof library.UserError && pattern.test(error.message) && (!status || error.status === status);
const miniDemo = `
window.cnvMiniDemo = {
  features: [{ id:'home', name:'Màn hình thử', short:'Thử', icon:'dot', intro:'Giới thiệu', purpose:'Mục đích', steps:'Thao tác' }],
  icon: () => '<svg viewBox="0 0 2 2"><circle cx="1" cy="1" r="1"/></svg>',
  initial: () => ({}),
  render: id => id === 'home' ? '<h3>Màn hình thử</h3>' : '',
  act: () => {}
};`;

// Dựng proposal mẫu từ proposals/demo, thêm một CRM thứ hai.
function sampleProposal(temp) {
  const demo = library.readJson(path.join(temp, 'proposals', 'demo', 'proposal.json'));
  const { id } = proposals.create(temp, { name: demo.customer.name });
  proposals.setLogo(temp, { id, type: 'image/png', data: fs.readFileSync(path.join(temp, 'proposals', 'demo', demo.customer.logo)).toString('base64') });
  for (const { module, flows = [] } of demo.sections) {
    if (module !== 'SEC-OVERVIEW-001') proposals.add(temp, { id, module });
    for (const flow of flows) proposals.add(temp, { id, module: flow });
  }
  proposals.add(temp, { id, module: 'SEC-CRM-001' });
  return id;
}

test('Bản xuất đủ file, không cần máy chủ, không lộ tờ khai nội bộ', (t) => {
  const temp = sandbox(t);
  const id = sampleProposal(temp);
  const mini = checkPackage(temp, { type: 'MINIAPP', files: pack({ 'demo.js': miniDemo }) });
  const savedMini = saveModule(temp, mini, { name: 'Mini App kiểm thử', tags: [] });
  proposals.add(temp, { id, module: savedMini.id });
  approveAll(temp);
  const home = proposals.exportProposal(temp, { id }).path;
  const files = listFiles(home);
  assert.deepEqual(library.readJson(path.join(home, 'proposal.json')).sections.map((item) => item.dir), ['overview', 'loyalty', 'pos', 'cdp', 'crm', 'crm-2', 'mini-app']);
  assert.deepEqual(files.filter((name) => /module\.json|metadata\.json|\.md$|\.tmp$/.test(name)), []);
  for (const name of files.filter((item) => /\.(html|js)$/.test(item))) {
    const source = fs.readFileSync(path.join(home, name), 'utf8');
    assert.doesNotMatch(source, /type="module"|\bfetch\(|contentWindow\.document|frameElement/, name);
    if (!name.endsWith('.html')) continue;
    for (const [, link] of source.replace(/<script>window\.CNV_PROPOSAL.*?<\/script>/s, '').matchAll(/<(?:script|link|img)\b[^>]*?(?:src|href)="([^"]+)"/g)) {
      if (!/^(?:#|data:)/.test(link)) assert.ok(fs.existsSync(path.resolve(home, path.dirname(name), link)), `${name} thiếu ${link}`);
    }
  }
  assert.match(fs.readFileSync(path.join(home, 'index.html'), 'utf8'), /window\.CNV_PROPOSAL = .*Tiệm Mộc/);
});

test('Sửa tay không mất khi tự lưu, đổi thứ tự, bật tắt, thay logo, xuất lại', (t) => {
  const temp = sandbox(t);
  const id = sampleProposal(temp);
  approveAll(temp);
  proposals.exportProposal(temp, { id });
  const page = path.join(temp, 'output', id, 'sections', 'crm', 'index.html');
  const original = fs.readFileSync(page, 'utf8');
  fs.writeFileSync(page, original + '<!-- sửa tay -->');
  const order = (enabled) => proposals.save(temp, { id, sections: [{ dir: 'overview', enabled: false }, { dir: 'crm', label: 'Chăm sóc', enabled }, { dir: 'loyalty', flows: ['luong-2', 'luong'] }] });
  order(false);
  proposals.setLogo(temp, { id, type: 'image/svg+xml', data: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>').toString('base64') });
  proposals.exportProposal(temp, { id });
  assert.ok(!fs.existsSync(page), 'phần đang tắt không nằm trong bản giao');
  order(true);
  proposals.exportProposal(temp, { id });
  const saved = proposals.describe(temp, id);
  assert.match(fs.readFileSync(page, 'utf8'), /sửa tay/);
  assert.deepEqual(saved.sections.map((item) => item.dir).slice(0, 4), ['overview', 'crm', 'loyalty', 'pos']);
  assert.equal(saved.sections[0].enabled, true, 'Tổng quan không tắt được');
  assert.deepEqual(saved.sections[2].flows.map((flow) => flow.module), ['ELE-FLOW-001', 'ELE-FLOW-002']);
  assert.ok(saved.sections[1].edited && !saved.sections[2].edited);
  assert.ok(fs.existsSync(path.join(temp, 'output', '_noi-bo', id, 'ban-truoc', 'index.html')));
  for (const action of ['replace', 'remove']) assert.throws(() => proposals[action](temp, { id, dir: 'crm' }), (error) => error.status === 409 && error.extra.confirm);
  proposals.replace(temp, { id, dir: 'crm', confirm: true });
  assert.ok(!proposals.describe(temp, id).sections[1].edited);
  // Chỉ proposal thật được liệt kê: bỏ qua thư mục nội bộ và thư mục lạ.
  fs.mkdirSync(path.join(temp, 'output', 'anh-duyet'));
  assert.deepEqual(proposals.listProposals(temp).map((item) => item.id), [id]);
});

test('Dừng xuất khi thiếu tên, Loyalty trống, thiếu file, chưa duyệt', (t) => {
  const temp = sandbox(t);
  const { id } = proposals.create(temp, { name: 'An Biên' });
  assert.equal(proposals.create(temp, { name: 'An Biên' }).id, 'an-bien-2');
  proposals.add(temp, { id, module: 'SEC-LOYALTY-001' });
  proposals.add(temp, { id, module: 'SEC-CRM-001' });
  proposals.save(temp, { id, name: ' ' });
  fs.rmSync(path.join(temp, 'output', id, 'sections', 'crm', 'crm.css'));
  assert.throws(() => proposals.exportProposal(temp, { id }), (error) => {
    const text = error.extra.issues.map((issue) => issue.text).join('\n');
    return /Chưa có tên khách/.test(text) && /chưa có luồng/.test(text) && /thiếu file: \.\/crm\.css/.test(text) && error.extra.issues.some((issue) => issue.approve?.id === 'SEC-CRM-001');
  });
  assert.ok(!fs.existsSync(path.join(temp, 'output', id, 'index.html')));
  assert.throws(() => proposals.add(temp, { id, module: 'SEC-LOYALTY-001' }), refuses(/chỉ có một phần Loyalty/));
  assert.throws(() => proposals.remove(temp, { id, dir: 'overview' }), refuses(/Tổng quan/));
});

test('Mở file chỉ nhận mã đã có và không ra ngoài output', (t) => {
  const temp = sandbox(t);
  const { id } = proposals.create(temp, { name: 'An Biên' });
  assert.ok(proposals.resolveOpen(temp, { id, dir: 'overview', what: 'file' }).endsWith(path.join('overview', '01-overview.html')));
  for (const input of [{ id: '../library', what: 'folder' }, { id: '_noi-bo', what: 'folder' }, { id, dir: '../../..', what: 'file' }, { id, what: '/etc/hosts' }]) assert.throws(() => proposals.resolveOpen(temp, input), library.UserError);
  const page = path.join(temp, 'output', id, 'sections', 'overview', '01-overview.html');
  fs.rmSync(page);
  fs.symlinkSync(path.join(temp, 'index.html'), page);
  assert.throws(() => proposals.resolveOpen(temp, { id, dir: 'overview', what: 'file' }), refuses(/ngoài thư mục/));
});

test('Nhập luồng, Mini App, section: kiểm tra không ghi gì, lỗi báo đủ, cập nhật giữ mã', (t) => {
  const temp = sandbox(t);
  const read = (name) => fs.readFileSync(path.join(temp, 'library', name), 'utf8');
  const before = listFiles(path.join(temp, 'library'));
  const html = read('loyalty-flows/ELE-FLOW-001/flow.html').replace(/.*tokens\.css.*\n/, '');
  const flow = { 'flow.html': html, 'flow.css': read('loyalty-flows/ELE-FLOW-001/flow.css'), 'flow-base.css': '/* bị sửa */' };
  const badFlow = checkPackage(temp, { type: 'FLOW', files: pack({ ...flow, 'flow.html': html.replace('</article>', '<button>Xem toàn màn hình</button></article>'), 'flow.css': 'h1, .cf-screen b { color: red }' }) });
  assert.match(badFlow.errors.join('\n'), /toàn màn hình[\s\S]*Đang sai: h1/);
  assert.throws(() => saveModule(temp, badFlow, { name: 'Lỗi', tags: [] }), library.UserError);

  assert.equal(library.listModules(temp).some(({ id }) => id === 'SEC-MINIAPP-001'), false);
  const badMini = checkPackage(temp, { type: 'MINIAPP', files: pack({ 'demo.js': miniDemo.replace("id === 'home'", "id === 'other'"), 'client.css': '.phone { width: 1px }', 'extra.html': '<p>' }) }).errors.join('\n');
  assert.match(badMini, /Bỏ: extra\.html[\s\S]*"home"[\s\S]*Đang sai: \.phone/);
  assert.match(checkPackage(temp, { type: 'MINIAPP', files: pack({ 'demo.js': 'while (true) {}' }) }).errors.join('\n'), /không chạy được/);
  assert.match(checkPackage(temp, { type: 'MINIAPP', files: pack({ 'demo.js': 'this.constructor.constructor("return process")()' }) }).errors.join('\n'), /không chạy được/);
  const page = read('sections/crm/index.html');
  const badCrm = checkPackage(temp, { type: 'CRM', files: pack({ 'index.html': page.replace('</body>', '<script type="module">fetch("x")</script><img src="https://a.vn/b.png"></body>') }) }).errors.join('\n');
  assert.match(badCrm, /type="module"[\s\S]*fetch[\s\S]*crm\.css[\s\S]*Không tải gì từ mạng/);

  const goodFlow = checkPackage(temp, { type: 'FLOW', files: pack(flow) });
  const goodMini = checkPackage(temp, { type: 'MINIAPP', files: pack({ 'demo.js': miniDemo, 'client.css': '.mini .phone { --client-brand: #123456; }', 'index.html': '<p>Standalone preview</p>' }) });
  assert.equal(goodMini.files.get('demo.js').toString('utf8'), miniDemo);
  const miniFrame = goodMini.files.get('index.html').toString('utf8');
  assert.match(miniFrame, /id="screen"/);
  assert.doesNotMatch(miniFrame, /Standalone preview|app-header|app-nav|Tiệm thành viên/);
  const goodCrm = checkPackage(temp, { type: 'CRM', files: pack({ 'index.html': page, 'crm.css': read('sections/crm/crm.css'), 'print.html': 'bỏ' }) });
  for (const checked of [goodFlow, goodMini, goodCrm]) assert.deepEqual(checked.errors, []);
  assert.deepEqual(listFiles(path.join(temp, 'library')), before, 'kiểm tra và xem trước không để lại gì');

  const tag = 'LOY-automation.birthday_reward';
  assert.throws(() => saveModule(temp, goodFlow, { name: 'Luồng', tags: ['LOY-automation.khong_co'] }), refuses(/danh mục/));
  const saved = saveModule(temp, goodFlow, { name: 'An Biên Bảo Hành', description: '', tags: [tag] });
  assert.deepEqual(saved, { id: 'ELE-FLOW-007', version: '1.0.0', name: 'An Biên Bảo Hành' });
  assert.equal(read('loyalty-flows/ELE-FLOW-007/flow-base.css'), fs.readFileSync(path.join(temp, 'templates/modules/flow/flow-base.css'), 'utf8'));
  const nextMiniId = library.nextId(temp, 'MINIAPP');
  assert.equal(saveModule(temp, goodMini, { name: 'Mini App', tags: [] }).id, nextMiniId);
  assert.match(read(`sections/${nextMiniId}/index.html`), /mini-app\.css"><link rel="stylesheet" href="client\.css">/);
  assert.equal(saveModule(temp, goodCrm, { name: 'CRM', tags: [] }).id, 'SEC-CRM-002');

  // Cập nhật: giữ mã, tăng phiên bản, về Nháp, giữ bản cũ; proposal đang dùng không đổi và vẫn tính là đã duyệt.
  library.approve(temp, { id: saved.id, version: '1.0.0' });
  const { id } = proposals.create(temp, { name: 'An Biên' });
  proposals.add(temp, { id, module: saved.id });
  const copied = path.join(temp, 'output', id, 'sections', 'loyalty', 'flows', 'luong', 'flow.html');
  const old = fs.readFileSync(copied, 'utf8');
  const update = checkPackage(temp, { id: saved.id, files: pack({ ...flow, 'flow.html': html.replace('</h1>', ' bản mới</h1>') }) });
  assert.deepEqual(saveModule(temp, update, { name: 'An Biên', tags: [tag] }), { id: 'ELE-FLOW-007', version: '1.1.0', name: 'An Biên' });
  assert.ok(fs.existsSync(path.join(temp, 'library', 'old-versions', 'ELE-FLOW-007@1.0.0', 'flow.html')));
  assert.ok(!library.isApproved(temp, saved.id, '1.1.0'));
  assert.equal(fs.readFileSync(copied, 'utf8'), old);
  const used = proposals.describe(temp, id).sections[1].flows[0];
  assert.ok(used.approved && used.newVersion === '1.1.0');

  // Mã đã cấp không dùng lại, kể cả khi module bị xóa.
  fs.rmSync(path.join(temp, 'library', 'loyalty-flows', saved.id), { recursive: true });
  assert.equal(library.nextId(temp, 'FLOW'), 'ELE-FLOW-008');
});

test('Nhập trang Tổng quan: so khung, thay file khung chuẩn, thay trang đang dùng', (t) => {
  const temp = sandbox(t);
  const sample = fs.readFileSync(path.join(temp, 'library', 'sections', 'overview', '01-overview.html'), 'utf8').replace(/.*tokens\.css.*\n/, '');
  const slot = (html, name, content) => html.replace(new RegExp(`(<(\\w+)[^>]*data-slot="${name}"[^>]*>)[\\s\\S]*?(</\\2>${name.startsWith('hero') ? '' : '\\s*</div>\\s*</section>'})`), (_, open, tag, close) => open + content + close);
  let good = slot(sample, 'hero-title', 'Giữ khách quay lại bằng <em>thẻ hội viên</em>');
  good = slot(good, 'hero-description', 'Một thẻ dùng chung cho mọi cửa hàng.');
  good = slot(good, 'hero-image', '<img src="assets/hero.svg" alt="Thẻ hội viên">');
  for (const name of ['current-state', 'goals', 'proposed-solution']) good = slot(good, name, `<div><h3>Ý chính ${name}</h3><p>Nội dung của khách.</p></div>`);
  const check = (html, css = '.overview__content .box { color: red }') => checkPackage(temp, { type: 'OVERVIEW', files: pack({ '01-overview.html': html, 'overview.css': css, 'overview-base.css': '/* bị sửa */', 'overview-base.js': '', 'assets/hero.svg': '<svg xmlns="http://www.w3.org/2000/svg"/>' }) });
  assert.match(check(sample).errors.join('\n'), /Còn nội dung mẫu chưa thay/);
  assert.match(check(good.replace('BỐI CẢNH', 'TÌNH HÌNH'), 'h3 { color: red }').errors.join('\n'), /Phần khung ngoài các slot[\s\S]*Đang sai: h3/);
  const { id: module } = saveModule(temp, check(good), { name: 'Tổng quan An Biên', tags: [] });
  assert.equal(module, 'SEC-OVERVIEW-002');
  assert.equal(fs.readFileSync(path.join(temp, 'library/sections', module, 'overview-base.css'), 'utf8'), fs.readFileSync(path.join(root, 'templates/modules/overview/overview-base.css'), 'utf8'));
  const { id } = proposals.create(temp, { name: 'An Biên' });
  proposals.add(temp, { id, module });
  assert.deepEqual(proposals.load(temp, id).sections.map((item) => item.module), [module]);
  assert.throws(() => checkPackage(temp, { id: 'SEC-OVERVIEW-001', files: [] }), refuses(/khung chuẩn/));
});

test('Máy chủ chặn yêu cầu ghi từ trang khác', async (t) => {
  const temp = sandbox(t);
  const port = 20000 + (process.pid % 20000);
  const server = spawn(process.execPath, [path.join(temp, 'proposal-builder', 'server.js')], { env: { ...process.env, CNV_BUILDER_PORT: String(port), CNV_BUILDER_NO_OPEN: '1' }, stdio: ['ignore', 'pipe', 'inherit'] });
  t.after(() => server.kill());
  await new Promise((resolve) => server.stdout.once('data', resolve));
  const home = `http://127.0.0.1:${port}`;
  const post = (headers, name = 'create') => fetch(`${home}/api/${name}`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify({ name: 'An Biên' }) });
  for (const headers of [{}, { Origin: 'null' }, { Origin: 'http://evil.test' }]) assert.equal((await post(headers)).status, 403);
  assert.equal((await post({ Origin: home })).status, 200);
  assert.equal((await post({ Origin: home }, 'constructor')).status, 404);
  assert.match(await (await fetch(`${home}/xem/an-bien/`)).text(), /window\.CNV_PROPOSAL/);
  assert.equal((await fetch(`${home}/xem/an-bien/%2e%2e%2f%2e%2e%2fREADME.md`)).status, 403);
});

test('Mỗi thẻ luồng thuộc một nhóm hiển thị', () => {
  const groups = library.readGroups(root).map((group) => group.id);
  assert.equal(groups.length, 8);
  assert.equal(library.readTags(root).length, 85);
  assert.deepEqual(library.readTags(root).filter((item) => !groups.includes(item.display)), []);
});

test('File hướng dẫn luồng khớp khung và bản mẫu', () => {
  const read = (...parts) => fs.readFileSync(path.join(root, ...parts), 'utf8').trim();
  const brief = read('templates', 'modules', 'flow', 'HUONG_DAN_THIET_KE_LUONG.md');
  const sample = ['library', 'loyalty-flows', 'ELE-FLOW-001'];
  assert.ok(brief.includes(read('templates', 'modules', 'flow', 'flow-base.css')), 'flow-base.css trong file hướng dẫn đã cũ');
  assert.ok(brief.includes(read(...sample, 'flow.css')), 'flow.css mẫu trong file hướng dẫn đã cũ');
  assert.ok(brief.includes(read(...sample, 'flow.html').replace(/.*tokens\.css.*\n/, '')), 'flow.html mẫu trong file hướng dẫn đã cũ');
});

test('Tổng quan: hướng dẫn, khung, bản mẫu và thiết kế khớp nhau', () => {
  const read = (...parts) => fs.readFileSync(path.join(root, ...parts), 'utf8');
  const sample = read('library', 'sections', 'overview', '01-overview.html');
  const brief = read('templates', 'modules', 'overview', 'HUONG_DAN_THIET_KE_TONG_QUAN.md');
  for (const base of ['overview-base.css', 'overview-base.js']) {
    const text = read('templates', 'modules', 'overview', base);
    assert.equal(read('library', 'sections', 'overview', base), text, `${base} trong thư viện khác bản chuẩn`);
    assert.ok(brief.includes(text.trim()), `${base} trong file hướng dẫn đã cũ`);
  }
  assert.ok(brief.includes(sample.replace(/.*tokens\.css.*\n/, '').trim()), 'Trang mẫu trong file hướng dẫn đã cũ');
  const design = read('design', 's01-overview', 'S01Overview.dc.html')
    .replace('../../master/', '../../../master/').replaceAll('../../library/sections/overview/', '');
  assert.equal(sample, design, 'Trang Tổng quan và bản thiết kế đã lệch nhau');
});
