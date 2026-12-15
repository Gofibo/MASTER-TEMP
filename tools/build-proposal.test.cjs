'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const {buildProposal, BuildError} = require('../proposal-builder/build-proposal.cjs');

const root = path.resolve(__dirname, '..');
const demo = JSON.parse(fs.readFileSync(path.join(root, 'proposals', 'demo', 'proposal.json'), 'utf8'));

test('Build exports only selected packages and preserves working references', () => {
  const slug = `builder-test-${process.pid}-${Date.now()}`;
  const destination = path.join(root, 'output', slug);
  const proposal = JSON.parse(JSON.stringify(demo));
  proposal.id = slug;
  proposal.sections = proposal.sections.filter(section => ['overview', 'loyalty'].includes(section.id));
  proposal.loyaltyPrograms[0].flows = proposal.loyaltyPrograms[0].flows.filter(flow => flow.id === 'LOY-001-point-redemption');
  try {
    const result = buildProposal(proposal);
    assert.equal(result.sections, 2);
    assert.equal(result.flows, 1);
    assert.ok(fs.existsSync(path.join(destination, 'index.html')));
    assert.ok(fs.existsSync(path.join(destination, 'sections', 'overview', '01-overview.html')));
    assert.ok(fs.existsSync(path.join(destination, 'sections', 'loyalty', 'gallery.js')));
    assert.ok(!fs.existsSync(path.join(destination, 'sections', 'crm')));
    assert.ok(fs.existsSync(path.join(destination, 'loyalty-flows', 'loy-001-point-redemption', 'flow.html')));
    assert.ok(!fs.existsSync(path.join(destination, 'loyalty-flows', 'loy-002-earn-points')));
    const built = JSON.parse(fs.readFileSync(path.join(destination, 'proposal.json'), 'utf8'));
    assert.equal(built.loyaltyPrograms[0].flows[0].metadata, 'loyalty-flows/loy-001-point-redemption/metadata.json');
    assert.equal(built.customer.logo, 'assets/customer-logo.png');
    assert.match(fs.readFileSync(path.join(destination, 'sections', 'overview', '01-overview.html'), 'utf8'), /"\.\.\/\.\.\/master\/tokens\.css"/);
    assert.match(fs.readFileSync(path.join(destination, 'index.html'), 'utf8'), /CNV_BUILDER_OUTPUT = true/);
    for (const file of ['tokens.css', 'visual/fonts.css', 'features/start.js', 'assets/cnv-cdp-logo.png']) {
      assert.ok(fs.existsSync(path.join(destination, 'master', file)), `Thiếu master/${file}`);
    }
    for (const relative of ['index.html', 'sections/overview/01-overview.html', 'sections/loyalty/index.html',
      'loyalty-flows/loy-001-point-redemption/flow.html']) {
      const file = path.join(destination, relative);
      const html = fs.readFileSync(file, 'utf8');
      for (const match of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
        const link = match[1];
        if (!link || link.startsWith('#') || /^(?:https?:|data:|blob:|javascript:)/i.test(link)) continue;
        const target = path.resolve(path.dirname(file), link.split(/[?#]/)[0]);
        assert.ok(fs.existsSync(target), `${relative} references missing ${link}`);
      }
    }
    assert.throws(() => buildProposal(proposal), error => error instanceof BuildError && error.status === 409);
  } finally {
    fs.rmSync(destination, {recursive: true, force: true});
  }
});

test('Build rejects unsafe project identifiers', () => {
  assert.throws(() => buildProposal({...demo, id: '../escape'}), BuildError);
});

test('Build rejects draft packages outside simulation mode', () => {
  assert.throws(() => buildProposal({...demo, id: `approval-test-${process.pid}`, simulation: false}),
    error => error instanceof BuildError && /chưa được duyệt/.test(error.message));
});

test('Build rejects flows that are not in the library', () => {
  const proposal = JSON.parse(JSON.stringify(demo));
  proposal.id = `missing-test-${process.pid}`;
  proposal.loyaltyPrograms[0].flows[0].id = 'Không có luồng này';
  assert.throws(() => buildProposal(proposal), BuildError);
});

test('Imported flow keeps its Vietnamese folder name, takes tags, and builds', () => {
  const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'cnv-library-')));
  try {
    for (const folder of ['index.html', 'master', 'library', 'proposals', 'proposal-builder', 'templates']) {
      fs.cpSync(path.join(root, folder), path.join(temp, folder), {recursive: true});
    }
    const builder = file => require(path.join(temp, 'proposal-builder', file));
    const {importLibrary} = builder('import-library.cjs');
    const {saveTags} = builder('automation-tags.cjs');
    const name = 'An Biên Bảo Hành';
    const sample = path.join(temp, 'library', 'loyalty-flows', 'LOY-001-point-redemption');
    const file = (as, text) => ({path: as, data: Buffer.from(text).toString('base64')});
    const read = as => fs.readFileSync(path.join(sample, as), 'utf8');
    const html = read('flow.html').replace(/.*tokens\.css.*\n/, '');
    const input = {kind: 'flow', name: name.normalize('NFD'), version: '1.0.0', description: 'Thử', type: 'Mobile Journey',
      scope: 'shared', html: 'flow.html', files: [file('flow.html', html), file('flow.css', read('flow.css')), file('flow-base.css', '/* bản bị sửa */')]};
    // Bản sai: có nút toàn màn hình, CSS lan ra ngoài màn hình. Phải báo đủ lỗi trong một lần.
    const bad = {...input, files: [file('flow.html', html.replace('</article>', '<button>Xem toàn màn hình</button></article>')), file('flow.css', 'h1, .cf-screen b { color: red }')]};
    assert.throws(() => importLibrary(temp, bad), error => /toàn màn hình/.test(error.message) && /Đang sai: h1/.test(error.message));
    assert.equal(importLibrary(temp, input).id, name);
    const saved = as => fs.readFileSync(path.join(temp, 'library', 'loyalty-flows', name, as), 'utf8');
    assert.match(saved('flow.html'), /master\/tokens\.css/);
    assert.equal(saved('flow-base.css'), read('flow-base.css'));
    assert.throws(() => importLibrary(temp, input), error => error.status === 409);

    const tags = ['LOY-automation.warranty_reminder', 'LOY-automation.birthday_reward', 'MES-birthday_gift'];
    assert.deepEqual(saveTags(temp, {flow: name, tags}).automations.sort(), [...tags].sort());
    assert.throws(() => saveTags(temp, {flow: name, tags: ['LOY-automation.khong_co']}), /danh mục/);
    assert.throws(() => saveTags(temp, {flow: '../sections', tags}), error => error.status === 404);

    const proposal = JSON.parse(JSON.stringify(demo));
    proposal.id = 'an-bien';
    proposal.loyaltyPrograms[0].flows = [{id: name, version: '1.0.0', metadata: `../../library/loyalty-flows/${name}/metadata.json`}];
    builder('build-proposal.cjs').buildProposal(proposal);
    assert.ok(fs.existsSync(path.join(temp, 'output', 'an-bien', 'loyalty-flows', 'an-bien-bao-hanh', 'flow.html')));
  } finally {
    fs.rmSync(temp, {recursive: true, force: true});
  }
});

test('Every tag belongs to one of the customer-facing groups', () => {
  const {readGroups, readTags} = require('../proposal-builder/automation-tags.cjs');
  const groups = readGroups(root).map(group => group.id);
  assert.equal(groups.length, 8);
  assert.equal(readTags(root).length, 85);
  assert.deepEqual(readTags(root).filter(item => !groups.includes(item.display)), []);
});

test('The flow brief embeds the exact frame and sample', () => {
  const read = (...parts) => fs.readFileSync(path.join(root, ...parts), 'utf8').trim();
  const brief = read('templates', 'modules', 'flow', 'HUONG_DAN_THIET_KE_LUONG.md');
  const sample = ['library', 'loyalty-flows', 'LOY-001-point-redemption'];
  assert.ok(brief.includes(read('templates', 'modules', 'flow', 'flow-base.css')), 'flow-base.css trong file hướng dẫn đã cũ');
  assert.ok(brief.includes(read(...sample, 'flow.css')), 'flow.css mẫu trong file hướng dẫn đã cũ');
  assert.ok(brief.includes(read(...sample, 'flow.html').replace(/.*tokens\.css.*\n/, '')), 'flow.html mẫu trong file hướng dẫn đã cũ');
});

test('The Overview brief, frame, sample and design stay identical', () => {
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

test('A customer Overview is checked, imported with the standard frame, and builds', () => {
  const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'cnv-overview-')));
  try {
    for (const folder of ['index.html', 'master', 'library', 'proposals', 'proposal-builder', 'templates']) {
      fs.cpSync(path.join(root, folder), path.join(temp, folder), {recursive: true});
    }
    const {importLibrary} = require(path.join(temp, 'proposal-builder', 'import-library.cjs'));
    const sample = fs.readFileSync(path.join(temp, 'library', 'sections', 'overview', '01-overview.html'), 'utf8').replace(/.*tokens\.css.*\n/, '');
    const slot = (html, name, content) => html.replace(new RegExp(`(<(\\w+)[^>]*data-slot="${name}"[^>]*>)[\\s\\S]*?(</\\2>${name.startsWith('hero') ? '' : '\\s*</div>\\s*</section>'})`), (_, open, tag, close) => open + content + close);
    let good = slot(sample, 'hero-title', 'Giữ khách quay lại bằng <em>thẻ hội viên</em>');
    good = slot(good, 'hero-description', 'Một thẻ dùng chung cho mọi cửa hàng.');
    good = slot(good, 'hero-image', '<img src="assets/hero.svg" alt="Thẻ hội viên">');
    for (const name of ['current-state', 'goals', 'proposed-solution']) good = slot(good, name, `<div><h3>Ý chính ${name}</h3><p>Nội dung của khách.</p></div>`);
    const input = (html, css = '.overview__content .box { color: red }') => ({kind: 'overview', name: 'Tổng quan An Biên', version: '1.0.0', scope: 'customer-specific', customer: 'An Biên',
      files: Object.entries({'01-overview.html': html, 'overview.css': css, 'overview-base.css': '/* bị sửa */', 'overview-base.js': '', 'assets/hero.svg': '<svg xmlns="http://www.w3.org/2000/svg"/>'})
        .map(([as, text]) => ({path: as, data: Buffer.from(text).toString('base64')}))});

    assert.throws(() => importLibrary(temp, input(sample)), /Còn nội dung mẫu chưa thay/);
    assert.throws(() => importLibrary(temp, input(good.replace('BỐI CẢNH', 'TÌNH HÌNH'), 'h3 { color: red }')),
      error => /Phần khung ngoài các slot/.test(error.message) && /Đang sai: h3/.test(error.message));
    assert.equal(importLibrary(temp, input(good)).id, 'tong-quan-an-bien');

    const saved = path.join(temp, 'library', 'sections', 'tong-quan-an-bien');
    assert.match(fs.readFileSync(path.join(saved, '01-overview.html'), 'utf8'), /master\/tokens\.css/);
    assert.equal(fs.readFileSync(path.join(saved, 'overview-base.css'), 'utf8'), fs.readFileSync(path.join(root, 'templates', 'modules', 'overview', 'overview-base.css'), 'utf8'));
    assert.equal(JSON.parse(fs.readFileSync(path.join(saved, 'metadata.json'), 'utf8')).module, 'overview');

    const proposal = JSON.parse(JSON.stringify(demo));
    proposal.id = 'an-bien';
    Object.assign(proposal.sections.find(section => section.id === 'overview'), {id: 'tong-quan-an-bien'});
    require(path.join(temp, 'proposal-builder', 'build-proposal.cjs')).buildProposal(proposal);
    assert.ok(fs.existsSync(path.join(temp, 'output', 'an-bien', 'sections', 'tong-quan-an-bien', 'overview-base.js')));
  } finally {
    fs.rmSync(temp, {recursive: true, force: true});
  }
});
