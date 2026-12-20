'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');
const { Readable, Writable } = require('node:stream');

const library = require('../proposal-builder/library.cjs');
const proposals = require('../proposal-builder/proposals.cjs');
const { checkPackage, saveModule } = require('../proposal-builder/import-library.cjs');
const { migrate } = require('../proposal-builder/migrate-workspace.cjs');
const workspace = require('../proposal-builder/workspace.cjs');
const { startServer } = require('../proposal-builder/server.js');

const repoRoot = path.resolve(__dirname, '..');

function createSandbox(t) {
  const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'gofibo-freeform-')));
  for (const item of [
    'master', 'templates', 'proposal-builder', 'mini-app-builder',
    'library/sections', 'library/loyalty-flows', 'library/use-cases', 'library/pricing', 'library/module-codes.json',
  ]) {
    fs.cpSync(path.join(repoRoot, item), path.join(temp, item), { recursive: true });
  }
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  return temp;
}

const pack = (files) => Object.entries(files).map(([name, text]) => ({
  path: name,
  data: Buffer.from(text, 'utf8').toString('base64'),
}));

const sampleFreeformHtml = (title = 'Case Study Thực Tế') => `<!doctype html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <title>${title}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="page">
    <p class="eyebrow"><span data-section-number></span> · ${title}</p>
    <h1>${title}</h1>
    <p>Nội dung tự do cho khách hàng.</p>
  </main>
</body>
</html>
`;

const sampleCss = 'body { font-family: sans-serif; color: #111; }\n';

test('Built-in freeform markers, ID regex, and custom section type creation/validation', (t) => {
  const temp = createSandbox(t);

  // Built-in freeform flags preserved in TYPES and getTypes(root)
  for (const code of ['OVERVIEW', 'POS', 'CDP', 'CRM']) {
    assert.equal(library.TYPES[code].freeform, true, `${code} must be marked freeform: true`);
    assert.equal(library.getTypes(temp)[code].freeform, true);
  }
  assert.equal(library.TYPES.MINIAPP.freeform, undefined);
  assert.equal(library.TYPES.LOYALTY.freeform, undefined);
  assert.equal(library.TYPES.FLOW.freeform, undefined);

  // Dynamic ID regex & typeOf guard
  assert.equal(library.typeOf('SEC-CASESTUDY-001'), 'CASESTUDY');
  assert.equal(library.typeOf('SEC-TIMELINE-012'), 'TIMELINE');
  assert.equal(library.typeOf('ELE-FLOW-005'), 'FLOW');
  assert.equal(library.typeOf('SEC-FLOW-001'), null, 'SEC-FLOW-* must be rejected');
  assert.equal(library.typeOf('SEC-A-001'), null, '1-char code must be rejected');

  // Auto-code from Vietnamese name
  const created1 = library.addSectionType(temp, { name: 'Hồ sơ năng lực' });
  assert.equal(created1.code, 'HOSONANGLUC');
  assert.deepEqual(created1.type, {
    name: 'Hồ sơ năng lực',
    label: 'Hồ sơ năng lực',
    dir: 'ho-so-nang-luc',
    upload: true,
    freeform: true,
    custom: true,
  });
  assert.ok(created1.types.HOSONANGLUC);

  const created2 = library.addSectionType(temp, { name: 'Lộ trình', label: 'Lộ trình triển khai' });
  assert.equal(created2.code, 'LOTRINH');
  assert.equal(created2.type.label, 'Lộ trình triển khai');
  assert.equal(created2.type.dir, 'lo-trinh');

  // Explicit code (normalized uppercase)
  const created3 = library.addSectionType(temp, { name: 'Case Study Khách Hàng', code: 'caseStudy' });
  assert.equal(created3.code, 'CASESTUDY');
  assert.equal(created3.type.dir, 'case-study-khach-hang');

  // Dir collision with built-in QUOTE ('bao-gia') produces unique dir
  const created4 = library.addSectionType(temp, { name: 'Báo giá', code: 'BAOGIAVIP' });
  assert.equal(created4.code, 'BAOGIAVIP');
  assert.equal(created4.type.dir, 'bao-gia-2');

  // Auto-disambiguation when code is omitted and base collides (built-in, FLOW, or custom)
  const autoDup = library.addSectionType(temp, { name: 'Lộ trình' });
  assert.equal(autoDup.code, 'LOTRINH2');
  assert.equal(autoDup.type.dir, 'lo-trinh-2');

  const autoBuiltIn = library.addSectionType(temp, { name: 'CRM' });
  assert.equal(autoBuiltIn.code, 'CRM2');

  const autoFlow = library.addSectionType(temp, { name: 'Flow' });
  assert.equal(autoFlow.code, 'FLOW2');

  const long1 = library.addSectionType(temp, { name: 'Lộ trình triển khai toàn diện giai đoạn một' });
  const long2 = library.addSectionType(temp, { name: 'Lộ trình triển khai toàn diện giai đoạn hai' });
  assert.equal(long1.code.length, 14);
  assert.equal(long2.code, `${long1.code}2`);
  assert.ok(long2.code.length <= 16);

  // Persisted to library/section-types.json
  const persisted = library.readJson(path.join(temp, 'library', 'section-types.json'));
  assert.ok(persisted.types.HOSONANGLUC && persisted.types.LOTRINH && persisted.types.LOTRINH2 && persisted.types.CASESTUDY && persisted.types.BAOGIAVIP && persisted.types.CRM2 && persisted.types.FLOW2);

  // Validation & explicit duplicate / built-in protection rejections
  assert.throws(() => library.addSectionType(temp, { name: '' }), (e) => e instanceof library.UserError && e.status === 400);
  assert.throws(() => library.addSectionType(temp, { name: 'a'.repeat(61) }), (e) => e instanceof library.UserError && e.status === 400);
  assert.throws(() => library.addSectionType(temp, { name: 'Hợp lệ', label: 'b'.repeat(81) }), (e) => e instanceof library.UserError && e.status === 400);
  assert.throws(() => library.addSectionType(temp, { name: 'Bad Code', code: '1BAD' }), (e) => e instanceof library.UserError && e.status === 400);
  assert.throws(() => library.addSectionType(temp, { name: 'Bad Code', code: 'A-B' }), (e) => e instanceof library.UserError && e.status === 400);
  assert.throws(() => library.addSectionType(temp, { name: 'Bad Code', code: 'X' }), (e) => e instanceof library.UserError && e.status === 400);
  assert.throws(() => library.addSectionType(temp, { name: 'Bad Code', code: 'ABCDEFGHIJKLMNOPQ' }), (e) => e instanceof library.UserError && e.status === 400);
  assert.throws(() => library.addSectionType(temp, { name: 'Duplicate Builtin', code: 'CRM' }), (e) => e instanceof library.UserError && e.status === 409);
  assert.throws(() => library.addSectionType(temp, { name: 'Custom Flow', code: 'FLOW' }), (e) => e instanceof library.UserError && e.status === 409);
  assert.throws(() => library.addSectionType(temp, { name: 'Other', code: 'CASESTUDY' }), (e) => e instanceof library.UserError && e.status === 409);
});

test('Import freeform HTML into custom section type, build/reorder/toggle/export proposal, and delete protection', (t) => {
  const temp = createSandbox(t);

  // 1. Create custom section type
  const { code, type } = library.addSectionType(temp, {
    name: 'Case Study',
    label: 'Case Study thực tế',
    code: 'CASESTUDY',
  });
  assert.equal(code, 'CASESTUDY');
  assert.equal(type.dir, 'case-study');

  // 2. Reject invalid package (missing index.html / uses fetch)
  const bad = checkPackage(temp, {
    type: 'CASESTUDY',
    files: pack({ 'page.html': '<!doctype html><html><body>hi</body></html>' }),
  });
  assert.ok(bad.errors.length > 0);

  // 3. Check & save valid freeform package (with unused print.html & print.css that must be stripped)
  const checked = checkPackage(temp, {
    type: 'CASESTUDY',
    files: pack({
      'index.html': sampleFreeformHtml('Case Study F&B'),
      'style.css': sampleCss,
      'print.html': '<!doctype html><html><body>old print</body></html>',
      'print.css': 'body { color: black; }',
    }),
  });
  assert.deepEqual(checked.errors, []);
  assert.equal(checked.files.has('print.html'), false, 'unused print.html must be stripped for freeform types');
  assert.equal(checked.files.has('print.css'), false, 'unused print.css must be stripped for freeform types');
  assert.match(checked.files.get('index.html').toString('utf8'), /\.\.\/\.\.\/\.\.\/master\/tokens\.css/);

  const saved = saveModule(temp, checked, {
    name: 'Case Study Chuỗi F&B',
    description: 'Triển khai thực tế 120 cửa hàng',
    tags: [],
  });
  assert.equal(saved.id, 'SEC-CASESTUDY-001');
  assert.equal(saved.version, '1.0.0');

  // listModules picks up custom section type
  const listed = library.listModules(temp).find((m) => m.id === 'SEC-CASESTUDY-001');
  assert.ok(listed);
  assert.equal(listed.type, 'CASESTUDY');
  assert.equal(listed.status, 'draft');

  // Approve module
  library.approve(temp, { id: saved.id, version: saved.version });
  assert.equal(library.isApproved(temp, saved.id, saved.version), true);

  // 4. Deleting custom type while in use in library MUST fail with 409
  assert.throws(
    () => library.removeSectionType(temp, { code: 'CASESTUDY' }),
    (error) => error instanceof library.UserError
      && error.status === 409
      && error.message === 'Không xóa được vì thư viện đang có module thuộc loại này.'
  );

  // Built-in protection & 404 for unknown custom type
  assert.throws(() => library.removeSectionType(temp, { code: 'CRM' }), (e) => e instanceof library.UserError && e.status === 400);
  assert.throws(() => library.removeSectionType(temp, { code: 'FLOW' }), (e) => e instanceof library.UserError && e.status === 400);
  assert.throws(() => library.removeSectionType(temp, { code: 'NOTEXIST' }), (e) => e instanceof library.UserError && e.status === 404);

  // 5. Add custom section to proposal, add a second copy, reorder, rename, toggle, export
  for (const mod of library.listModules(temp)) library.approve(temp, { id: mod.id, version: mod.version });
  const { id } = proposals.create(temp, { name: 'Khách Case Study' });
  const added1 = proposals.add(temp, { id, module: 'SEC-CASESTUDY-001' });
  assert.equal(added1.dir, 'case-study');
  const added2 = proposals.add(temp, { id, module: 'SEC-CASESTUDY-001' });
  assert.equal(added2.dir, 'case-study-2');

  // Reorder (put case-study before overview? overview stays enabled, reorder works) + disable second copy + rename first
  proposals.save(temp, {
    id,
    sections: [
      { dir: 'overview', enabled: true },
      { dir: 'case-study', label: 'Dự án tiêu biểu', enabled: true },
      { dir: 'case-study-2', label: 'Bản nháp ẩn', enabled: false },
    ],
  });

  // Export proposal
  const exported = proposals.exportProposal(temp, { id });
  const indexHtml = fs.readFileSync(path.join(exported.path, 'index.html'), 'utf8');
  assert.match(indexHtml, /"id":"case-study"/);
  assert.match(indexHtml, /"kind":"CASESTUDY"/);
  assert.match(indexHtml, /"label":"Dự án tiêu biểu"/);
  assert.match(indexHtml, /"src":"sections\/case-study\/index\.html"/);
  assert.doesNotMatch(indexHtml, /"id":"case-study-2"/, 'disabled custom section must not be in exported index.html');

  const sectionHtmlPath = path.join(exported.path, 'sections', 'case-study', 'index.html');
  assert.ok(fs.existsSync(sectionHtmlPath), 'sections/case-study/index.html must exist');
  const sectionHtml = fs.readFileSync(sectionHtmlPath, 'utf8');
  assert.match(sectionHtml, /<script src="\.\.\/\.\.\/master\/section\.js"><\/script>/);
  assert.match(sectionHtml, /href="\.\.\/\.\.\/master\/tokens\.css"/);
  assert.match(sectionHtml, /Case Study F&B/);
  assert.equal(fs.existsSync(path.join(exported.path, 'sections', 'case-study-2')), false, 'disabled custom section must be parked');

  // Re-enable case-study-2 and export again
  proposals.save(temp, {
    id,
    sections: [
      { dir: 'overview', enabled: true },
      { dir: 'case-study-2', enabled: true },
      { dir: 'case-study', enabled: true },
    ],
  });
  proposals.exportProposal(temp, { id });
  const indexHtml2 = fs.readFileSync(path.join(exported.path, 'index.html'), 'utf8');
  assert.ok(indexHtml2.indexOf('"id":"case-study-2"') < indexHtml2.indexOf('"id":"case-study"'), 'reordered sections must preserve order in index.html');
  assert.ok(fs.existsSync(path.join(exported.path, 'sections', 'case-study-2', 'index.html')));

  // 6. validate-library.mjs passes with custom section type + module in sandbox
  fs.cpSync(path.join(repoRoot, 'scripts'), path.join(temp, 'scripts'), { recursive: true });
  fs.cpSync(path.join(repoRoot, 'docs'), path.join(temp, 'docs'), { recursive: true });
  const validateOut = execFileSync(process.execPath, [path.join(temp, 'scripts', 'validate-library.mjs')], {
    env: { ...process.env, CNV_WORKSPACE_DIR: 'legacy' },
    encoding: 'utf8',
  });
  assert.match(validateOut, /Library validation passed: 31 package\(s\)/);

  // 7. Deleting custom type blocked when proposal uses it (even if library module is gone)
  fs.rmSync(path.join(temp, 'library', 'sections', 'SEC-CASESTUDY-001'), { recursive: true, force: true });
  assert.throws(
    () => library.removeSectionType(temp, { code: 'CASESTUDY' }),
    (error) => error instanceof library.UserError
      && error.status === 409
      && error.message === 'Không xóa được vì đang có proposal sử dụng loại section này.'
  );

  // 8. proposals.load() tolerates missing custom type in section-types.json and rejects prototype keys / FLOW
  const typesFile = path.join(temp, 'library', 'section-types.json');
  const savedTypesJson = library.readJson(typesFile);
  library.writeJson(typesFile, { types: {} });
  const resilientLoaded = proposals.load(temp, id);
  assert.equal(resilientLoaded.sections.some((s) => s.type === 'CASESTUDY'), true);
  assert.equal(proposals.listProposals(temp).some((p) => p.id === id), true);
  assert.match(proposals.renderIndex(temp, resilientLoaded), /"kind":"CASESTUDY"/);
  library.writeJson(typesFile, savedTypesJson);

  // Prototype-key / invalid section type in proposal.json must be rejected by load()
  const badPropDir = path.join(temp, 'output', 'bad-proto-proposal');
  fs.mkdirSync(badPropDir, { recursive: true });
  library.writeJson(path.join(badPropDir, 'proposal.json'), {
    customer: { name: 'Bad' },
    sections: [{ dir: 'evil', type: 'constructor', module: 'SEC-CRM-001', version: '1.0.0', html: 'index.html', enabled: true }],
  });
  assert.throws(() => proposals.load(temp, 'bad-proto-proposal'), (e) => e instanceof library.UserError && e.status === 404);
  library.writeJson(path.join(badPropDir, 'proposal.json'), {
    customer: { name: 'Bad Flow' },
    sections: [{ dir: 'evil', type: 'FLOW', module: 'ELE-FLOW-001', version: '1.0.0', html: 'flow.html', enabled: true }],
  });
  assert.throws(() => proposals.load(temp, 'bad-proto-proposal'), (e) => e instanceof library.UserError && e.status === 404);

  // 9. saveModule re-verifies custom type still exists before saving (prevents orphan module)
  library.addSectionType(temp, { name: 'Gói Tạm', code: 'TEMPSEC' });
  const pendingChecked = checkPackage(temp, {
    type: 'TEMPSEC',
    files: pack({ 'index.html': sampleFreeformHtml('Tạm'), 'style.css': sampleCss }),
  });
  assert.deepEqual(pendingChecked.errors, []);
  library.removeSectionType(temp, { code: 'TEMPSEC' });
  assert.throws(
    () => saveModule(temp, pendingChecked, { name: 'Orphan Attempt', description: '', tags: [] }),
    (e) => e instanceof library.UserError && e.status === 409
  );
  assert.equal(library.listModules(temp).some((m) => m.type === 'TEMPSEC'), false);

  // 10. Create unused custom type and delete it cleanly
  library.addSectionType(temp, { name: 'Bảng giá đối tác', code: 'PARTNER' });
  assert.ok(library.getTypes(temp).PARTNER);
  const removed = library.removeSectionType(temp, { code: 'PARTNER' });
  assert.equal(removed.removed, 'PARTNER');
  assert.equal(removed.types.PARTNER, undefined);
  assert.equal(library.getTypes(temp).PARTNER, undefined);
});

test('Workspace mode & migrate-workspace.cjs preserve library/section-types.json', (t) => {
  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'gofibo-freeform-ws-')));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));

  const source = path.join(home, 'system');
  for (const item of [
    'master', 'templates', 'proposal-builder', 'mini-app-builder',
    'library/sections', 'library/loyalty-flows', 'library/use-cases', 'library/pricing', 'library/module-codes.json',
  ]) {
    fs.cpSync(path.join(repoRoot, item), path.join(source, item), { recursive: true });
  }

  library.addSectionType(source, { name: 'Lộ trình triển khai', code: 'TIMELINE' });
  const wsDir = path.join(home, 'workspace');
  migrate(source, wsDir);

  assert.ok(fs.existsSync(path.join(wsDir, 'library', 'section-types.json')));
  const root = workspace.open(source, wsDir);
  assert.ok(library.getTypes(root).TIMELINE);

  // Add another custom type only inside workspace (does not mutate system)
  library.addSectionType(root, { name: 'Cam kết SLA', code: 'SLA' });
  assert.ok(library.getTypes(root).SLA);
  assert.equal(library.getTypes(source).SLA, undefined);
});

test('server.js API: /api/state, /api/section-type-create, /api/section-type-delete, and check/import flow', async (t) => {
  const temp = createSandbox(t);
  const srv = await startServer({ root: temp, port: 0, embedded: true, noAutoOpen: true, stateTtlMs: 3000 });
  t.after(() => srv.close());

  const base = `http://127.0.0.1:${srv.port}`;
  const invoke = (method, reqPath, { headers = {}, body = null } = {}) => new Promise((resolve) => {
    const req = new Readable({ read() {} });
    req.method = method;
    req.url = reqPath;
    req.headers = { host: `127.0.0.1:${srv.port}`, ...headers };

    const chunks = [];
    let statusCode = 200;
    const res = new Writable({
      write(chunk, _enc, cb) { chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)); cb(); },
    });
    res.writeHead = (code) => { statusCode = code; return res; };
    res.on('finish', () => {
      const buf = Buffer.concat(chunks);
      resolve({ status: statusCode, json: () => JSON.parse(buf.toString('utf8')) });
    });

    srv.handleRequest(req, res);
    if (body !== null) req.push(Buffer.from(String(body), 'utf8'));
    req.push(null);
  });

  const get = (reqPath) => invoke('GET', reqPath);
  const post = (endpoint, body) => invoke('POST', `/api/${endpoint}`, {
    headers: { 'content-type': 'application/json', origin: base },
    body: JSON.stringify(body),
  });

  const s1 = (await get('/api/state')).json();
  assert.equal(s1.types.CRM.freeform, true);
  assert.equal(s1.types.TIMELINE, undefined);

  // Create custom section type via API
  const createRes = await post('section-type-create', { name: 'Lộ trình', label: 'Lộ trình 90 ngày' });
  assert.equal(createRes.status, 200);
  const created = createRes.json();
  assert.equal(created.code, 'LOTRINH');
  assert.equal(created.type.label, 'Lộ trình 90 ngày');
  assert.equal(created.type.freeform, true);
  assert.equal(created.type.custom, true);

  // Cache invalidated: GET /api/state includes LOTRINH
  const s2 = (await get('/api/state')).json();
  assert.ok(s2.types.LOTRINH);

  // Upload freeform package via /api/check + /api/import
  const checkRes = await post('check', {
    type: 'LOTRINH',
    files: pack({ 'index.html': sampleFreeformHtml('Lộ trình 90 ngày'), 'style.css': sampleCss }),
  });
  assert.equal(checkRes.status, 200);
  const checkData = checkRes.json();
  assert.deepEqual(checkData.errors, []);
  assert.equal(checkData.id, 'SEC-LOTRINH-001');

  const importRes = await post('import', {
    token: checkData.token,
    name: 'Lộ trình triển khai chuẩn',
    description: '3 giai đoạn',
    tags: [],
  });
  assert.equal(importRes.status, 200);
  assert.equal(importRes.json().id, 'SEC-LOTRINH-001');

  // Delete blocked while module exists (409)
  const delBlocked = await post('section-type-delete', { code: 'LOTRINH' });
  assert.equal(delBlocked.status, 409);

  // Create & delete unused custom type while check is pending clears pending token
  const createdUnused = (await post('section-type-create', { name: 'Đội ngũ', code: 'TEAM' })).json();
  assert.equal(createdUnused.code, 'TEAM');
  const teamCheck = (await post('check', {
    type: 'TEAM',
    files: pack({ 'index.html': sampleFreeformHtml('Đội ngũ'), 'style.css': sampleCss }),
  })).json();
  assert.ok(teamCheck.token);
  const delOk = await post('section-type-delete', { code: 'TEAM' });
  assert.equal(delOk.status, 200);
  assert.equal(delOk.json().removed, 'TEAM');
  assert.equal((await get('/api/state')).json().types.TEAM, undefined);

  // Pending upload for deleted TEAM type must have been cleared
  const staleImport = await post('import', {
    token: teamCheck.token,
    name: 'Đội ngũ bị xóa loại',
    description: '',
    tags: [],
  });
  assert.equal(staleImport.status, 409);
});
