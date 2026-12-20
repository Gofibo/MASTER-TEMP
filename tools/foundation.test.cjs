'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const net = require('node:net');
const { Readable, Writable } = require('node:stream');
const vm = require('node:vm');

const workspace = require('../proposal-builder/workspace.cjs');
const { migrate } = require('../proposal-builder/migrate-workspace.cjs');
const consultants = require('../proposal-builder/consultants.cjs');
const proposals = require('../proposal-builder/proposals.cjs');
const miniApps = require('../proposal-builder/mini-apps.cjs');
const quoteBuilder = require('../proposal-builder/quote-builder.cjs');
const library = require('../proposal-builder/library.cjs');
const { startServer, openOnComputer } = require('../proposal-builder/server.js');

const repoRoot = path.resolve(__dirname, '..');

function createSandbox(t) {
  const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'gofibo-foundation-')));
  for (const item of [
    'master', 'templates', 'proposal-builder', 'mini-app-builder',
    'library/sections', 'library/loyalty-flows', 'library/use-cases', 'library/pricing', 'library/module-codes.json',
  ]) {
    fs.cpSync(path.join(repoRoot, item), path.join(temp, item), { recursive: true });
  }
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  return temp;
}

const PNG_1X1 = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64'
);
const SVG_SAMPLE = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4"/></svg>');

test('Consultant history: record, dedupe, logo reuse/update, max 30 cap, path traversal guard, remove', (t) => {
  const temp = createSandbox(t);

  assert.deepEqual(consultants.list(temp), []);
  assert.equal(consultants.record(temp, {}), null);

  const first = consultants.record(temp, {
    name: '  Trần   An  ',
    email: 'AN@GOFIBO.VN',
    zalo: '0901 234 567',
    logoBuffer: PNG_1X1,
    logoExt: 'png',
  });
  assert.ok(first.id);
  assert.equal(first.hasLogo, true);
  assert.equal(first.logoExt, 'png');
  assert.match(first.logoUrl, new RegExp(`^/api/consultant-logo\\?id=${first.id}&v=.+`));

  // File mode is 0o600 on POSIX
  if (process.platform !== 'win32') {
    const mode = fs.statSync(path.join(temp, '.proposal-consultants.json')).mode & 0o777;
    assert.equal(mode, 0o600);
  }

  // Dedupe by normalized name+email+zalo and preserve existing logo when omitted
  const deduped = consultants.record(temp, {
    name: 'Trần An',
    email: 'an@gofibo.vn',
    zalo: '0901-234-567',
  });
  assert.equal(deduped.id, first.id);
  assert.equal(deduped.hasLogo, true);
  assert.equal(consultants.list(temp).length, 1);

  // Replace logo with different extension cleans up old file
  consultants.record(temp, {
    name: 'Trần An',
    email: 'an@gofibo.vn',
    zalo: '0901234567',
    logoBuffer: SVG_SAMPLE,
    logoExt: 'svg',
  });
  const logo = consultants.getLogo(temp, first.id);
  assert.equal(logo.mime, 'image/svg+xml');
  assert.equal(logo.ext, 'svg');
  assert.deepEqual(logo.buffer, SVG_SAMPLE);
  assert.equal(fs.existsSync(path.join(temp, '.proposal-consultants', `${first.id}.png`)), false);

  // Path traversal rejected
  assert.equal(consultants.getLogo(temp, '../package'), null);
  assert.equal(consultants.getLogo(temp, '../../etc/passwd'), null);

  // Cap at 30 profiles and delete evicted logos
  const ids = [];
  for (let i = 0; i < 32; i += 1) {
    const rec = consultants.record(temp, {
      name: `Tư vấn ${i}`,
      email: `tv${i}@gofibo.vn`,
      zalo: `09000000${String(i).padStart(2, '0')}`,
      logoBuffer: PNG_1X1,
      logoExt: 'png',
    });
    ids.push(rec.id);
  }
  const all = consultants.list(temp);
  assert.equal(all.length, 30);

  // Remove profile deletes logo too
  const victim = all[0].id;
  consultants.remove(temp, victim);
  assert.equal(consultants.list(temp).length, 29);
  assert.equal(consultants.getLogo(temp, victim), null);
});

test('Proposals create & setConsultant support logoData, consultantLogoId, optional logo, and auto-record history', (t) => {
  const temp = createSandbox(t);

  // 1) Create without logo (optional)
  const p1 = proposals.create(temp, { name: 'Khách Không Logo', consultant: 'Minh Anh', email: 'ma@gofibo.vn', zalo: '0911222333' });
  const loaded1 = proposals.load(temp, p1.id);
  assert.deepEqual(loaded1.consultant, { name: 'Minh Anh', email: 'ma@gofibo.vn', zalo: '0911222333', logo: '' });
  assert.equal(consultants.list(temp).length, 1);

  // 2) Create with logoData
  const p2 = proposals.create(temp, {
    name: 'Khách Có Logo',
    consultant: 'Lê Bình',
    email: 'binh@gofibo.vn',
    zalo: '0988777666',
    logoType: 'image/png',
    logoData: PNG_1X1.toString('base64'),
  });
  const savedProfile = consultants.list(temp).find((c) => c.email === 'binh@gofibo.vn');
  assert.ok(savedProfile && savedProfile.hasLogo);
  assert.equal(proposals.load(temp, p2.id).consultant.logo, 'assets/consultant-logo.png');

  // 3) Create reusing saved consultantLogoId
  const p3 = proposals.create(temp, {
    name: 'Khách Tái Dùng Logo',
    consultant: 'Lê Bình',
    email: 'binh@gofibo.vn',
    zalo: '0988777666',
    consultantLogoId: savedProfile.id,
  });
  const loaded3 = proposals.load(temp, p3.id);
  assert.equal(loaded3.consultant.logo, 'assets/consultant-logo.png');
  assert.deepEqual(fs.readFileSync(path.join(temp, 'output', p3.id, 'assets', 'consultant-logo.png')), PNG_1X1);

  // 4) setConsultant reusing consultantLogoId on p1
  proposals.setConsultant(temp, { id: p1.id, consultantLogoId: savedProfile.id });
  assert.equal(proposals.load(temp, p1.id).consultant.logo, 'assets/consultant-logo.png');
  assert.deepEqual(fs.readFileSync(path.join(temp, 'output', p1.id, 'assets', 'consultant-logo.png')), PNG_1X1);

  // 5) Changing consultant identity in setConsultant without passing logo MUST NOT contaminate new consultant profile with old logo
  proposals.setConsultant(temp, { id: p2.id, consultant: 'Người Mới', email: 'moi@gofibo.vn', zalo: '0977666555' });
  const newProfile = consultants.list(temp).find((c) => c.email === 'moi@gofibo.vn');
  assert.ok(newProfile);
  assert.equal(newProfile.hasLogo, false, 'new consultant must not inherit previous consultant logo in history');
});

test('Safe soft-delete & proposal duplicate across Proposals, Mini Apps, and Quotes', (t) => {
  const temp = createSandbox(t);

  // Proposal duplicate + soft-delete
  const { id } = proposals.create(temp, {
    name: 'Biscafun Test',
    consultant: 'GOFIBO Sales',
    logoType: 'image/png',
    logoData: PNG_1X1.toString('base64'),
  });
  proposals.add(temp, { id, module: 'SEC-CRM-001' });
  for (const mod of library.listModules(temp)) library.approve(temp, mod);
  proposals.exportProposal(temp, { id });
  assert.ok(fs.existsSync(path.join(temp, 'output', id, 'index.html')));
  assert.ok(proposals.load(temp, id).exportedAt);

  // Duplicate with default name
  const dup = proposals.duplicate(temp, { id });
  const dupLoaded = proposals.load(temp, dup.id);
  assert.equal(dupLoaded.customer.name, 'Biscafun Test (Bản sao)');
  assert.equal(dupLoaded.exportedAt, undefined);
  assert.equal(fs.existsSync(path.join(temp, 'output', dup.id, 'index.html')), false);
  assert.ok(fs.existsSync(path.join(temp, 'output', dup.id, 'assets', 'consultant-logo.png')));
  assert.equal(dupLoaded.sections.length, 2);

  // Duplicate with custom name
  const dupCustom = proposals.duplicate(temp, { id, name: 'Khách Mới Clone' });
  assert.equal(proposals.load(temp, dupCustom.id).customer.name, 'Khách Mới Clone');

  // Soft-delete original proposal (has _noi-bo/<id> from export!)
  const delProp = proposals.deleteProposal(temp, { id });
  assert.equal(delProp.deleted, true);
  assert.equal(fs.existsSync(path.join(temp, 'output', id)), false);
  assert.equal(fs.existsSync(path.join(temp, 'output', '_noi-bo', id)), false);
  assert.ok(delProp.trashedTo.includes(path.join('output', '_noi-bo', '_da-xoa', `${id}-`)));
  assert.ok(fs.existsSync(path.join(delProp.trashedTo, 'proposal.json')));
  assert.ok(fs.existsSync(path.join(delProp.trashedTo, '_noi-bo', 'ban-vua-xuat')));
  assert.equal(proposals.listProposals(temp).some((p) => p.id === id), false);

  // Mini App soft-delete + ignore underscore dirs
  const mini = miniApps.create(temp, { name: 'Mini Xóa Thử' });
  assert.ok(miniApps.listClients(temp).some((c) => c.slug === mini.slug));
  const delMini = miniApps.deleteClient(temp, { slug: mini.slug });
  assert.equal(delMini.deleted, true);
  assert.ok(delMini.trashedTo.includes(path.join('mini-app-builder', 'clients', '_da-xoa', `${mini.slug}-`)));
  assert.ok(fs.existsSync(path.join(delMini.trashedTo, 'client.json')));
  assert.equal(miniApps.listClients(temp).some((c) => c.slug === mini.slug || c.slug.startsWith('_')), false);

  // Quote soft-delete + ignore underscore dirs
  const q = quoteBuilder.create(temp, { name: 'Báo Giá Xóa Thử' });
  assert.ok(quoteBuilder.list(temp).some((item) => item.id === q.id));
  const delQuote = quoteBuilder.deleteQuote(temp, { id: q.id });
  assert.equal(delQuote.deleted, true);
  assert.ok(delQuote.trashedTo.includes(path.join('proposal-builder', 'quotes', '_da-xoa', `${q.id}-`)));
  assert.ok(fs.existsSync(path.join(delQuote.trashedTo, 'quote.json')));
  assert.equal(quoteBuilder.list(temp).some((item) => item.id === q.id || item.id.startsWith('_')), false);
});

test('workspace.cjs: CNV_WORKSPACE_DIR=legacy bypasses .cnv-workspace.json & open() tolerates missing customers/quote-builder', (t) => {
  const home = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'gofibo-ws-legacy-')));
  t.after(() => fs.rmSync(home, { recursive: true, force: true }));

  const source = path.join(home, 'system');
  for (const dir of ['library/sections', 'library/loyalty-flows', 'library/pricing', 'mini-app-builder/features']) {
    fs.mkdirSync(path.join(source, dir), { recursive: true });
  }
  fs.writeFileSync(path.join(source, 'library/module-codes.json'), '{}');

  const wsDir = path.join(home, 'ws');
  migrate(source, wsDir);
  // Ensure customers/quote-builder is NOT required by workspace.open()
  fs.rmSync(path.join(wsDir, 'customers', 'quote-builder'), { recursive: true, force: true });
  assert.equal(workspace.open(source, wsDir).workspace, wsDir);
  // Also succeeds if customers/quote-builder IS present (backward compatibility)
  fs.mkdirSync(path.join(wsDir, 'customers', 'quote-builder'), { recursive: true });
  assert.equal(workspace.open(source, wsDir).workspace, wsDir);

  // Write .cnv-workspace.json pointing to wsDir
  fs.writeFileSync(path.join(source, '.cnv-workspace.json'), JSON.stringify({ workspace: wsDir }));

  const prev = process.env.CNV_WORKSPACE_DIR;
  t.after(() => {
    if (prev === undefined) delete process.env.CNV_WORKSPACE_DIR;
    else process.env.CNV_WORKSPACE_DIR = prev;
  });

  delete process.env.CNV_WORKSPACE_DIR;
  assert.equal(workspace.fromEnvironment(source).workspace, wsDir);

  process.env.CNV_WORKSPACE_DIR = 'legacy';
  assert.equal(workspace.fromEnvironment(source), source);

  process.env.CNV_WORKSPACE_DIR = 'LEGACY';
  assert.equal(workspace.fromEnvironment(source), source);
});

test('GOFIBO white-label: master/template.html & master/master.js render neutral title and sync consultant logo in header & footer', (t) => {
  const temp = createSandbox(t);
  const template = fs.readFileSync(path.join(temp, 'master', 'template.html'), 'utf8');
  assert.doesNotMatch(template, /CNVCDP|Nguyễn Phi|phinv1@cnv\.vn|0943452098/);
  assert.match(template, /<title>Đề xuất giải pháp<\/title>/);
  assert.match(template, /id="brand-logo"[^>]*src="master\/assets\/gofibo-logo\.png"/);

  const { id } = proposals.create(temp, {
    name: 'Acme Retail',
    consultant: 'Hoàng Nam',
    email: 'nam@gofibo.vn',
    zalo: '0909 111 222',
    logoType: 'image/png',
    logoData: PNG_1X1.toString('base64'),
  });
  const rendered = proposals.renderIndex(temp, proposals.load(temp, id));
  assert.match(rendered, /<title>Đề xuất giải pháp \| Acme Retail<\/title>/);
  assert.doesNotMatch(rendered, /<title>CNVCDP/);

  // Run master/master.js in lightweight VM DOM to verify logo & contact rendering
  function runMaster(proposalData) {
    const makeEl = (id, tag = 'div') => {
      const el = {
        id,
        tagName: tag.toUpperCase(),
        hidden: false,
        textContent: '',
        src: '',
        alt: '',
        href: '',
        dataset: {},
        style: {},
        children: [],
        attributes: {},
        classList: {
          toggle() {},
          add() {},
          remove() {},
        },
        append(...nodes) { this.children.push(...nodes); },
        before() {},
        remove() {},
        replaceChildren() { this.children = []; },
        setAttribute(k, v) { this.attributes[k] = v; },
        removeAttribute(k) { delete this.attributes[k]; if (k === 'href') this.href = ''; },
        addEventListener() {},
        contains() { return false; },
        querySelector(sel) {
          if (sel === 'span') return this._span;
          if (sel === 'strong') return this._strong;
          return null;
        },
        getBoundingClientRect() { return { height: 500 }; },
      };
      el._span = { textContent: '' };
      el._strong = { textContent: '' };
      return el;
    };

    const byId = {
      'master-header': makeEl('master-header', 'header'),
      'brand-logo': makeEl('brand-logo', 'img'),
      'customer-brand': makeEl('customer-brand'),
      'desktop-tabs': makeEl('desktop-tabs'),
      'mobile-tabs': makeEl('mobile-tabs'),
      'mobile-menu': makeEl('mobile-menu'),
      'menu-toggle': makeEl('menu-toggle', 'button'),
      'section-host': makeEl('section-host', 'main'),
      'section-empty': makeEl('section-empty'),
      'consultant-name-wrap': makeEl('consultant-name-wrap'),
      'consultant-name': makeEl('consultant-name', 'strong'),
      'consultant-email': makeEl('consultant-email', 'a'),
      'consultant-zalo': makeEl('consultant-zalo', 'a'),
      'consultant-footer-logo': makeEl('consultant-footer-logo', 'img'),
    };
    byId['consultant-email'].hidden = true;
    byId['consultant-zalo'].hidden = true;
    byId['consultant-footer-logo'].hidden = true;
    byId['consultant-name-wrap'].hidden = true;

    const brandLink = makeEl('brand-link', 'a');
    const doc = {
      title: 'Đề xuất giải pháp',
      documentElement: { style: {} },
      body: {},
      getElementById: (k) => byId[k] || null,
      querySelector: (sel) => (sel === '.brand-logo' ? byId['brand-logo'] : sel === '.brand-link' ? brandLink : null),
      createElement: (tag) => makeEl('', tag),
      addEventListener() {},
    };
    const win = {
      CNV_PROPOSAL: proposalData,
      location: { href: 'http://127.0.0.1:8765/xem/acme/', hash: '' },
      parent: null,
      scrollY: 0,
      addEventListener() {},
      dispatchEvent() {},
      scrollTo() {},
    };
    win.window = win;
    win.parent = win;

    const code = fs.readFileSync(path.join(temp, 'master', 'master.js'), 'utf8');
    vm.runInNewContext(code, {
      window: win,
      document: doc,
      location: win.location,
      history: { replaceState() {} },
      CustomEvent: class CustomEvent { constructor(type, init) { this.type = type; this.detail = init?.detail; } },
      URL,
      setTimeout,
      decodeURIComponent,
      encodeURIComponent,
    });
    return { byId, doc };
  }

  // Case A: consultant with logo, email, zalo
  const withLogo = runMaster({
    title: 'Đề xuất giải pháp | Acme',
    customer: { name: 'Acme', logo: '' },
    consultant: { name: 'Hoàng Nam', email: 'nam@gofibo.vn', zalo: '0909 111 222', logo: 'assets/consultant-logo.png' },
    sections: [{ id: 'overview', kind: 'OVERVIEW', label: 'Tổng quan', src: 'sections/overview/01-overview.html' }],
  });
  assert.equal(withLogo.byId['brand-logo'].src, 'http://127.0.0.1:8765/xem/acme/assets/consultant-logo.png');
  assert.equal(withLogo.byId['consultant-footer-logo'].src, 'http://127.0.0.1:8765/xem/acme/assets/consultant-logo.png');
  assert.equal(withLogo.byId['consultant-footer-logo'].hidden, false);
  assert.equal(withLogo.byId['consultant-name'].textContent, 'Hoàng Nam');
  assert.equal(withLogo.byId['consultant-name-wrap'].hidden, false);
  assert.equal(withLogo.byId['consultant-email'].hidden, false);
  assert.equal(withLogo.byId['consultant-email'].href, 'mailto:nam@gofibo.vn');
  assert.equal(withLogo.byId['consultant-zalo'].hidden, false);
  assert.equal(withLogo.byId['consultant-zalo'].href, 'https://zalo.me/0909111222');

  // Case B: consultant without logo/email/zalo uses GOFIBO fallback and hides empty contacts
  const withoutLogo = runMaster({
    title: 'Đề xuất giải pháp | Acme',
    customer: { name: 'Acme', logo: '' },
    consultant: { name: '', email: '', zalo: '', logo: '' },
    sections: [{ id: 'overview', kind: 'OVERVIEW', label: 'Tổng quan', src: 'sections/overview/01-overview.html' }],
  });
  assert.equal(withoutLogo.byId['brand-logo'].src, 'http://127.0.0.1:8765/xem/acme/master/assets/gofibo-logo.png');
  assert.equal(withoutLogo.byId['consultant-footer-logo'].src, 'http://127.0.0.1:8765/xem/acme/master/assets/gofibo-logo.png');
  assert.equal(withoutLogo.byId['consultant-name-wrap'].hidden, true);
  assert.equal(withoutLogo.byId['consultant-email'].hidden, true);
  assert.equal(withoutLogo.byId['consultant-zalo'].hidden, true);
});

test('server.js: embedded EADDRINUSE fallback, readState cache + invalidation, consultant/delete APIs, asset caching, openOnComputer flags', async (t) => {
  const temp = createSandbox(t);

  // Occupy a port to test EADDRINUSE fallback in embedded mode
  const blocker = net.createServer();
  await new Promise((resolve) => blocker.listen(0, '127.0.0.1', resolve));
  const occupiedPort = blocker.address().port;
  t.after(() => new Promise((resolve) => blocker.close(() => resolve())));

  const srv = await startServer({ root: temp, port: occupiedPort, embedded: true, noAutoOpen: true, stateTtlMs: 3000 });
  t.after(() => srv.close());

  assert.notEqual(srv.port, occupiedPort, 'embedded mode falls back to free port on EADDRINUSE');
  assert.equal(srv.hasIdleTimer(), false, 'embedded mode disables 5-minute idle exit timer');

  const base = `http://127.0.0.1:${srv.port}`;
  const invoke = (method, reqPath, { headers = {}, body = null } = {}) => new Promise((resolve) => {
    const req = new Readable({ read() {} });
    req.method = method;
    req.url = reqPath;
    req.headers = { host: `127.0.0.1:${srv.port}`, ...headers };

    const chunks = [];
    let statusCode = 200;
    const resHeaders = {};
    const res = new Writable({
      write(chunk, _enc, cb) { chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)); cb(); },
    });
    res.writeHead = (code, hdrs = {}) => {
      statusCode = code;
      for (const [k, v] of Object.entries(hdrs)) resHeaders[k.toLowerCase()] = String(v);
      return res;
    };
    res.on('finish', () => {
      const buf = Buffer.concat(chunks);
      resolve({
        status: statusCode,
        headers: resHeaders,
        buffer: buf,
        text: () => buf.toString('utf8'),
        json: () => JSON.parse(buf.toString('utf8')),
      });
    });

    srv.handleRequest(req, res);
    if (body !== null) req.push(Buffer.isBuffer(body) ? body : Buffer.from(String(body), 'utf8'));
    req.push(null);
  });

  const get = (reqPath) => invoke('GET', reqPath);
  const post = (endpoint, body) => invoke('POST', `/api/${endpoint}`, {
    headers: { 'content-type': 'application/json', origin: base },
    body: JSON.stringify(body),
  });

  // readState caching: 2 consecutive GET /api/state only build state once
  const s1 = (await get('/api/state')).json();
  const s2 = (await get('/api/state')).json();
  assert.equal(srv.getStateBuildCount(), 1);
  assert.deepEqual(s1.consultants, []);
  assert.deepEqual(s2.consultants, []);

  // POST /api/create invalidates readState cache and records consultant
  const created = (await post('create', {
    name: 'Khách Server',
    consultant: 'Tư vấn Server',
    email: 'srv@gofibo.vn',
    zalo: '0912345678',
    logoType: 'image/png',
    logoData: PNG_1X1.toString('base64'),
  })).json();
  assert.ok(created.id);

  const s3 = (await get('/api/state')).json();
  assert.equal(srv.getStateBuildCount(), 2, 'POST write invalidates readState cache');
  assert.equal(s3.consultants.length, 1);
  const cid = s3.consultants[0].id;

  // GET /api/consultants
  const consResp = (await get('/api/consultants')).json();
  assert.equal(consResp.consultants.length, 1);

  // GET /api/consultant-logo?id=<id>
  const logoResp = await get(`/api/consultant-logo?id=${cid}`);
  assert.equal(logoResp.status, 200);
  assert.equal(logoResp.headers['content-type'], 'image/png');
  assert.equal(logoResp.headers['cache-control'], 'public, max-age=3600');
  assert.equal(logoResp.headers['content-security-policy'], "default-src 'none'; sandbox");
  assert.deepEqual(logoResp.buffer, PNG_1X1);

  // Direct dotfile access blocked
  assert.equal((await get('/.proposal-consultants.json')).status, 403);
  assert.equal((await get(`/.proposal-consultants/${cid}.png`)).status, 403);

  // Static caching under master/assets/ vs no-store elsewhere
  const assetResp = await get('/master/assets/gofibo-logo.png');
  assert.equal(assetResp.status, 200);
  assert.equal(assetResp.headers['cache-control'], 'public, max-age=86400');

  const htmlResp = await get('/proposal-builder/index.html');
  assert.equal(htmlResp.status, 200);
  assert.equal(htmlResp.headers['cache-control'], 'no-store');

  // Proposal duplicate + delete via API
  const dupResp = (await post('proposal-duplicate', { id: created.id, name: 'Bản Sao API' })).json();
  assert.ok(dupResp.id);
  const delPropResp = (await post('proposal-delete', { id: dupResp.id })).json();
  assert.equal(delPropResp.deleted, true);

  // Mini App delete via API
  const miniCreated = (await post('mini-create', { name: 'Mini API' })).json();
  const delMiniResp = (await post('mini-delete', { slug: miniCreated.slug })).json();
  assert.equal(delMiniResp.deleted, true);

  // Quote delete via API
  const quoteCreated = (await post('quote-create', { name: 'Quote API' })).json();
  const delQuoteResp = (await post('quote-delete', { id: quoteCreated.id })).json();
  assert.equal(delQuoteResp.deleted, true);

  // Consultant delete via API
  const delConsResp = (await post('consultant-delete', { id: cid })).json();
  assert.deepEqual(delConsResp.consultants, []);
  assert.equal((await get(`/api/consultant-logo?id=${cid}`)).status, 404);

  // openOnComputer: skipped ONLY when CNV_BUILDER_NO_OPEN === '1', NOT when CNV_BUILDER_NO_AUTO_OPEN === '1'
  const prevNoOpen = process.env.CNV_BUILDER_NO_OPEN;
  const prevNoAutoOpen = process.env.CNV_BUILDER_NO_AUTO_OPEN;
  const prevEmbedded = process.env.CNV_BUILDER_EMBEDDED;
  t.after(() => {
    if (prevNoOpen === undefined) delete process.env.CNV_BUILDER_NO_OPEN; else process.env.CNV_BUILDER_NO_OPEN = prevNoOpen;
    if (prevNoAutoOpen === undefined) delete process.env.CNV_BUILDER_NO_AUTO_OPEN; else process.env.CNV_BUILDER_NO_AUTO_OPEN = prevNoAutoOpen;
    if (prevEmbedded === undefined) delete process.env.CNV_BUILDER_EMBEDDED; else process.env.CNV_BUILDER_EMBEDDED = prevEmbedded;
  });

  const spawned = [];
  const fakeSpawn = (cmd, args) => {
    spawned.push({ cmd, args });
    return { on() {}, unref() {} };
  };

  process.env.CNV_BUILDER_NO_OPEN = '1';
  process.env.CNV_BUILDER_NO_AUTO_OPEN = '1';
  assert.equal(openOnComputer('/tmp/demo', false, fakeSpawn), false);
  assert.equal(spawned.length, 0);

  delete process.env.CNV_BUILDER_NO_OPEN;
  process.env.CNV_BUILDER_NO_AUTO_OPEN = '1';
  process.env.CNV_BUILDER_EMBEDDED = '1';
  assert.equal(openOnComputer('/tmp/demo', false, fakeSpawn), true);
  assert.equal(spawned.length, 1);
});
