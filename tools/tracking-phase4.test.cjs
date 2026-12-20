'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');

const publishing = require('../proposal-builder/publishing.cjs');
const publicationJobs = require('../proposal-builder/publication-jobs.cjs');
const cloudflare = require('../proposal-builder/cloudflare-setup.cjs');
const { createService } = require('../proposal-builder/setup-service.cjs');
const github = require('../proposal-builder/github-publisher.cjs');
const proposals = require('../proposal-builder/proposals.cjs');
const workspace = require('../proposal-builder/workspace.cjs');
const { createServer } = require('../proposal-builder/server.js');

const REPO_ROOT = path.resolve(__dirname, '..');

function createTempDir(t, prefix = 'phase4-') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

function makeFakeDom() {
  const elementsById = new Map();
  const makeNode = (tag) => {
    const node = {
      tagName: tag.toUpperCase(),
      style: {},
      attributes: {},
      children: [],
      childNodes: [],
      hidden: false,
      textContent: '',
      _id: '',
      set id(val) {
        if (this._id) elementsById.delete(this._id);
        this._id = String(val);
        if (this._id) elementsById.set(this._id, this);
      },
      get id() { return this._id; },
      setAttribute(k, v) { this.attributes[k] = String(v); },
      getAttribute(k) { return this.attributes[k] ?? null; },
      append(...items) {
        for (const item of items) {
          this.children.push(item);
          this.childNodes.push(item);
        }
      },
    };
    return node;
  };
  const shell = makeNode('div');
  const body = makeNode('body');
  const flattenText = (node) => [node.textContent || '', ...(node.children || []).map(flattenText)].join(' ');
  const collectNodes = (node, out = []) => {
    out.push(node);
    for (const child of node.children || []) collectNodes(child, out);
    return out;
  };
  const document = {
    hidden: false,
    documentElement: { scrollHeight: 1000 },
    body,
    createElement: makeNode,
    getElementById: (id) => elementsById.get(id) || null,
    querySelector: (sel) => {
      if (sel === '.site-shell') return shell;
      if (sel === '[aria-selected="true"]') return { textContent: 'Fallback Tab' };
      return null;
    },
    querySelectorAll: () => [],
  };
  return { document, shell, body, flattenText, collectNodes };
}

test('master/template.html includes noindex,nofollow meta tag and master.js sets CNV_ACTIVE_SECTION', () => {
  const template = fs.readFileSync(path.join(REPO_ROOT, 'master', 'template.html'), 'utf8');
  assert.match(template, /<meta\s+name="robots"\s+content="noindex,nofollow"\s*\/?>/i);

  const masterJs = fs.readFileSync(path.join(REPO_ROOT, 'master', 'master.js'), 'utf8');
  const setIdx = masterJs.indexOf('window.CNV_ACTIVE_SECTION =');
  const dispatchIdx = masterJs.indexOf("window.dispatchEvent(new CustomEvent('cnv:tracking-section'");
  assert.ok(setIdx > 0 && dispatchIdx > setIdx, 'master.js must set window.CNV_ACTIVE_SECTION before dispatching cnv:tracking-section');
});

test('random publish slug persists per proposal, is exposed in publicRead, and publication-jobs preserves existing link path', async (t) => {
  const root = createTempDir(t, 'phase4-slug-');
  publishing.settings(root, {
    repo: 'owner/proposals',
    branch: 'main',
    publishFolder: 'public',
    website: 'https://proposal-demo.pages.dev',
    worker: 'https://tracking.workers.dev',
    adminToken: 'admin-token',
    githubToken: 'gh-token',
  });

  const slug1 = publishing.getOrCreatePublishSlug(root, 'redwok');
  assert.match(slug1, /^redwok-[0-9a-f]{6}$/);
  assert.equal(publishing.getOrCreatePublishSlug(root, 'redwok'), slug1);
  assert.equal(publishing.publicRead(root).publishSlugs.redwok, slug1);

  // Also test extractPublishSlug helper for legacy & suffixed URLs
  assert.equal(
    publicationJobs.extractPublishSlug('https://proposal-demo.pages.dev/redwok/?r=11111111-1111-1111-1111-111111111111', 'https://proposal-demo.pages.dev'),
    'redwok'
  );
  assert.equal(
    publicationJobs.extractPublishSlug(`https://proposal.tenmien.vn/${slug1}/?r=11111111-1111-1111-1111-111111111111`, 'https://proposal.tenmien.vn'),
    slug1
  );
  assert.equal(
    publicationJobs.extractPublishSlug('https://user.github.io/proposals/redwok/?r=11111111-1111-1111-1111-111111111111', 'https://user.github.io/proposals'),
    'redwok'
  );

  // Stub proposals + github + global fetch for publicationJobs.start
  const origLoad = proposals.load;
  const origExport = proposals.exportProposal;
  const origList = proposals.listProposals;
  const origPush = github.push;
  const origWait = github.waitForDeployment;
  const origFetch = global.fetch;

  const pushedSlugs = [];
  const waitedSlugs = [];
  const syncedPayloads = [];

  proposals.load = () => ({ id: 'redwok', customer: { name: 'RedWok' } });
  proposals.exportProposal = () => ({ id: 'redwok', path: root });
  proposals.listProposals = () => [{ id: 'redwok', name: 'RedWok' }];
  github.push = async (_settings, _dir, slug, marker) => {
    pushedSlugs.push(slug);
    return { commit: 'abc123', branch: 'main', marker };
  };
  github.waitForDeployment = async (_website, slug) => {
    waitedSlugs.push(slug);
  };
  global.fetch = async (url, opts) => {
    if (String(url).endsWith('/links')) syncedPayloads.push(JSON.parse(opts.body));
    return Response.json({ ok: true });
  };
  t.after(() => {
    proposals.load = origLoad;
    proposals.exportProposal = origExport;
    proposals.listProposals = origList;
    github.push = origPush;
    github.waitForDeployment = origWait;
    global.fetch = origFetch;
  });

  const future = new Date(Date.now() + 86400000 * 5).toISOString();
  const jobNew = publicationJobs.start(root, { proposalId: 'redwok', recipient: 'Anh Minh', expiresAt: future });
  let statusNew;
  for (let i = 0; i < 100; i++) {
    statusNew = publicationJobs.get(root, jobNew.id);
    if (statusNew.phase === 'ready' || statusNew.phase === 'error') break;
    await new Promise((r) => setTimeout(r, 10));
  }
  assert.equal(statusNew.phase, 'ready');
  assert.equal(pushedSlugs[0], slug1);
  assert.equal(waitedSlugs[0], slug1);
  assert.equal(new URL(statusNew.link.url).pathname, `/${slug1}/`);
  assert.equal(statusNew.link.expiresAt, future);
  assert.equal(statusNew.link.revoked, false);
  assert.equal(syncedPayloads[0].links[0].expiresAt, future);

  // Now create a legacy link (without random suffix) and verify updating it preserves `/redwok/`
  const withLegacy = publishing.link(root, {
    proposalId: 'redwok',
    recipient: 'Khách cũ',
    url: 'https://proposal-demo.pages.dev/redwok/',
  });
  const legacyLink = withLegacy.links[0];
  const jobUpdate = publicationJobs.start(root, { proposalId: 'redwok', linkId: legacyLink.id });
  let statusUpdate;
  for (let i = 0; i < 100; i++) {
    statusUpdate = publicationJobs.get(root, jobUpdate.id);
    if (statusUpdate.phase === 'ready' || statusUpdate.phase === 'error') break;
    await new Promise((r) => setTimeout(r, 10));
  }
  assert.equal(statusUpdate.phase, 'ready');
  assert.equal(pushedSlugs[1], 'redwok');
  assert.equal(waitedSlugs[1], 'redwok');
  assert.equal(new URL(statusUpdate.link.url).pathname, '/redwok/');
});

test('setCustomDomain auto-syncs Worker SITE_ORIGIN with combined deduplicated origins and supports manual fallback', async (t) => {
  assert.equal(
    cloudflare.normalizeOrigins(['https://proposal-a.pages.dev/', 'https://proposal.tenmien.vn/path', 'https://proposal-a.pages.dev', 'http://insecure.test']),
    'https://proposal-a.pages.dev,https://proposal.tenmien.vn'
  );

  // 1. Auto-sync with Cloudflare setup credentials present
  const root = createTempDir(t, 'phase4-domain-auto-');
  const uploaded = [];
  let failPut = false;
  const service = createService({
    fetcher: async (url, opts) => {
      if (opts.method === 'PUT' && url.includes('/workers/scripts/')) {
        if (failPut) return Response.json({ success: false, errors: [{ code: 10000 }] }, { status: 500 });
        const meta = JSON.parse(await opts.body.get('metadata').text());
        uploaded.push({ url, meta });
        return Response.json({ success: true, result: { id: 'worker' } });
      }
      throw new Error('Unexpected fetch: ' + url);
    },
  });
  service.write(root, {
    version: 1,
    id: 'abc123456789',
    step: 4,
    github: { token: 'gh', login: 'me' },
    cloudflare: { token: 'cf-token', accounts: [{ id: 'acc1', name: 'Main' }], verified: true },
    choice: { accountId: 'acc1', repoMode: 'create', repoName: 'proposals' },
    resources: {
      repo: 'me/proposals',
      branch: 'main',
      website: 'https://proposal-me-abc123.pages.dev',
      worker: 'https://proposal-tracking-abc.me.workers.dev',
      workerName: 'proposal-tracking-abc',
      databaseId: 'db-uuid',
      adminToken: 'secret-admin',
    },
    completed: ['repo', 'hosting', 'database', 'tracking', 'pipeline', 'verify'],
    phase: 'ready',
    message: '',
  });
  publishing.settings(root, {
    repo: 'me/proposals',
    website: 'https://proposal-me-abc123.pages.dev',
    worker: 'https://proposal-tracking-abc.me.workers.dev',
    adminToken: 'secret-admin',
  });

  const res = await service.setCustomDomain(root, { website: 'https://proposal.tenmien.vn/' });
  assert.equal(res.ok, true);
  assert.equal(res.syncedWorker, true);
  assert.equal(res.origins, 'https://proposal-me-abc123.pages.dev,https://proposal.tenmien.vn');
  assert.equal(res.settings.website, 'https://proposal.tenmien.vn');
  assert.equal(publishing.read(root).settings.website, 'https://proposal.tenmien.vn');
  assert.equal(service.read(root).resources.customWebsite, 'https://proposal.tenmien.vn');
  assert.equal(service.read(root).resources.origins, 'https://proposal-me-abc123.pages.dev,https://proposal.tenmien.vn');
  assert.equal(uploaded.length, 1);
  assert.equal(
    uploaded[0].meta.bindings.find((b) => b.name === 'SITE_ORIGIN').text,
    'https://proposal-me-abc123.pages.dev,https://proposal.tenmien.vn'
  );

  // Changing custom domain again preserves prior customWebsite origin so older links stay tracked
  const res2 = await service.setCustomDomain(root, { website: 'https://proposal2.tenmien.vn' });
  assert.equal(res2.origins, 'https://proposal-me-abc123.pages.dev,https://proposal.tenmien.vn,https://proposal2.tenmien.vn');
  assert.equal(publishing.read(root).settings.website, 'https://proposal2.tenmien.vn');

  // Failed Cloudflare PUT leaves publishing.settings.website unchanged (no partial desync)
  failPut = true;
  await assert.rejects(() => service.setCustomDomain(root, { website: 'https://broken.tenmien.vn' }), /Cloudflare/);
  assert.equal(publishing.read(root).settings.website, 'https://proposal2.tenmien.vn');
  failPut = false;

  // Reject invalid / non-HTTPS domain
  await assert.rejects(() => service.setCustomDomain(root, { website: 'http://proposal.tenmien.vn' }), /HTTPS/);
  await assert.rejects(() => service.setCustomDomain(root, { website: 'https://proposal.tenmien.vn/?x=1' }), /query/);

  // 2. Manual setup fallback (no Cloudflare credentials)
  const manualRoot = createTempDir(t, 'phase4-domain-manual-');
  const manualService = createService({
    fetcher: async () => { throw new Error('Should not call Cloudflare API in manual mode'); },
  });
  const manualRes = await manualService.setCustomDomain(manualRoot, { website: 'https://custom.example.vn' });
  assert.equal(manualRes.ok, true);
  assert.equal(manualRes.syncedWorker, false);
  assert.equal(manualRes.origins, 'https://custom.example.vn');
  assert.equal(publishing.read(manualRoot).settings.website, 'https://custom.example.vn');
  assert.match(manualRes.message, /SITE_ORIGIN/);
});

test('server API endpoints: setup-custom-domain, publishing-settings sync, publishing-link-update & delete', async (t) => {
  const tmpDir = createTempDir(t, 'phase4-server-');
  fs.mkdirSync(path.join(tmpDir, 'library', 'mini-app-features'), { recursive: true });
  fs.mkdirSync(path.join(tmpDir, 'customers', 'proposals'), { recursive: true });
  const root = workspace.context(REPO_ROOT, tmpDir);
  let syncedOriginCalls = [];
  const fakeSetupService = createService({
    fetcher: async (url, opts) => {
      if (opts.method === 'PUT' && url.includes('/workers/scripts/')) {
        const meta = JSON.parse(await opts.body.get('metadata').text());
        syncedOriginCalls.push(meta.bindings.find((b) => b.name === 'SITE_ORIGIN').text);
        return Response.json({ success: true, result: { id: 'worker' } });
      }
      throw new Error('Unexpected fetch: ' + url);
    },
  });
  fakeSetupService.write(root, {
    version: 1,
    id: 'srv123456789',
    step: 4,
    github: { token: 'gh', login: 'me' },
    cloudflare: { token: 'cf-token', accounts: [{ id: 'acc1', name: 'Main' }], verified: true },
    choice: { accountId: 'acc1', repoMode: 'create', repoName: 'proposals' },
    resources: {
      repo: 'me/proposals',
      branch: 'main',
      website: 'https://proposal-me.pages.dev',
      worker: 'https://worker.me.workers.dev',
      workerName: 'proposal-tracking-srv',
      databaseId: 'db-1',
      adminToken: 'admin-1',
    },
    completed: ['repo', 'hosting', 'database', 'tracking', 'pipeline', 'verify'],
    phase: 'ready',
    message: '',
  });
  publishing.settings(root, {
    repo: 'me/proposals',
    website: 'https://proposal-me.pages.dev',
    worker: 'https://worker.me.workers.dev',
    adminToken: 'admin-1',
  });
  const created = publishing.link(root, {
    proposalId: 'demo',
    recipient: 'Khách VIP',
    url: 'https://proposal-me.pages.dev/demo-a1b2c3/',
  });
  const linkId = created.links[0].id;

  const origFetch = global.fetch;
  let workerOnline = false;
  global.fetch = async (url, opts) => {
    if (!workerOnline) throw new Error('offline');
    return Response.json({ ok: true });
  };
  t.after(() => { global.fetch = origFetch; });

  const app = createServer({ root, port: 8765, embedded: true, setupService: fakeSetupService });
  const { EventEmitter } = require('node:events');
  const post = (endpoint, body) => new Promise((resolve) => {
    const req = new EventEmitter();
    req.method = 'POST';
    req.url = `/api/${endpoint}`;
    req.headers = {
      host: '127.0.0.1:8765',
      origin: 'http://127.0.0.1:8765',
      'content-type': 'application/json',
    };
    const res = {
      status: 200,
      headers: {},
      writeHead(status, headers) { this.status = status; this.headers = headers || {}; return this; },
      end(payload) {
        resolve({
          status: this.status,
          json: async () => JSON.parse(String(payload || '{}')),
        });
      },
    };
    app.handleRequest(req, res);
    req.emit('data', Buffer.from(JSON.stringify(body)));
    req.emit('end');
  });

  // 1. Custom domain endpoint
  const rDomain = await post('setup-custom-domain', { website: 'https://proposal.brand.vn' });
  assert.equal(rDomain.status, 200);
  const dDomain = await rDomain.json();
  assert.equal(dDomain.syncedWorker, true);
  assert.equal(syncedOriginCalls[0], 'https://proposal-me.pages.dev,https://proposal.brand.vn');

  // 2. publishing-settings website change also triggers SITE_ORIGIN sync (preserving previous custom origin)
  const rSettings = await post('publishing-settings', {
    repo: 'me/proposals',
    website: 'https://proposal2.brand.vn',
    worker: 'https://worker.me.workers.dev',
  });
  assert.equal(rSettings.status, 200);
  assert.equal(syncedOriginCalls[1], 'https://proposal-me.pages.dev,https://proposal.brand.vn,https://proposal2.brand.vn');

  // 3. publishing-link-update while Worker offline: saves locally & returns syncWarning
  const exp = new Date(Date.now() + 86400000 * 3).toISOString();
  const rUpdate = await post('publishing-link-update', { id: linkId, expiresAt: exp, revoked: true });
  assert.equal(rUpdate.status, 200);
  const dUpdate = await rUpdate.json();
  assert.equal(dUpdate.links[0].expiresAt, exp);
  assert.equal(dUpdate.links[0].revoked, true);
  assert.ok(dUpdate.syncWarning);

  // 4. publishing-link-update clear limit & unlock while Worker online: no syncWarning
  workerOnline = true;
  const rUnlock = await post('publishing-link-update', { id: linkId, expiresAt: null, revoked: false });
  assert.equal(rUnlock.status, 200);
  const dUnlock = await rUnlock.json();
  assert.equal(dUnlock.links[0].expiresAt, null);
  assert.equal(dUnlock.links[0].revoked, false);
  assert.equal(dUnlock.syncWarning, undefined);

  // 5. publishing-link-delete removes link locally
  const rDelete = await post('publishing-link-delete', { id: linkId });
  assert.equal(rDelete.status, 200);
  const dDelete = await rDelete.json();
  assert.equal(dDelete.links.length, 0);
  assert.equal(publishing.read(root).links.length, 0);
});

test('master/tracking.js: clean section names (no hash split), no disclaimer, and XSS-safe expired/revoked gates', async () => {
  const source = fs.readFileSync(path.join(REPO_ROOT, 'master', 'tracking.js'), 'utf8');

  async function runTracker({ checkResponse, checkReject = false, eventsStatus = 200, activeSection, hash = '#01-overview', consultant }) {
    const dom = makeFakeDom();
    const listeners = {};
    const events = [];
    let time = 0;
    let intervalFn = null;
    let intervalStarted = false;
    let cleared = false;
    let nextEventsStatus = eventsStatus;

    const context = {
      URL,
      URLSearchParams,
      crypto: { randomUUID: () => '33333333-3333-3333-3333-333333333333' },
      location: {
        search: '?r=11111111-1111-1111-1111-111111111111',
        hash,
        href: 'https://proposal.brand.vn/redwok-a1b2c3/?r=11111111-1111-1111-1111-111111111111' + hash,
      },
      matchMedia: () => ({ matches: false }),
      performance: { now: () => time },
      Date,
      Promise,
      fetch: (url, options) => {
        if (String(url).includes('/check?')) {
          if (checkReject) return Promise.reject(new Error('network error'));
          return Promise.resolve(Response.json(checkResponse));
        }
        events.push(JSON.parse(options.body));
        return Promise.resolve(Response.json({ ok: nextEventsStatus === 200 }, { status: nextEventsStatus }));
      },
      setInterval: (fn) => { intervalStarted = true; intervalFn = fn; return 42; },
      clearInterval: (id) => { if (id === 42) cleared = true; },
      addEventListener: (name, fn) => { listeners[name] = fn; },
      document: dom.document,
      CNV_ACTIVE_SECTION: activeSection,
      CNV_TRACKING: { endpoint: 'https://tracking.workers.dev', proposal: 'redwok' },
      CNV_PROPOSAL: { consultant },
    };
    context.window = context;
    context.parent = context;

    vm.runInNewContext(source, context);
    // Allow microtasks from /check promise to settle
    await new Promise((r) => setTimeout(r, 15));
    return {
      dom,
      listeners,
      events,
      setEventsStatus: (s) => { nextEventsStatus = s; },
      tick: (ms) => { time += ms; if (intervalFn) intervalFn(); },
      isIntervalStarted: () => intervalStarted,
      isCleared: () => cleared,
    };
  }

  // Case 1: Active link -> clean section name, no hashchange overwrite, no disclaimer text
  const activeRun = await runTracker({
    checkResponse: { active: true, expiresAt: null },
    activeSection: { id: '01-overview', label: 'Tổng quan giải pháp' },
    hash: '#01-overview',
    consultant: { name: 'Lan Anh', email: 'lan@gofibo.vn', zalo: '0909 123 456' },
  });
  assert.equal(activeRun.events[0].kind, 'open');
  assert.equal(activeRun.events[0].section, 'Tổng quan giải pháp');
  assert.equal(activeRun.listeners.hashchange, undefined, 'hashchange listener must be removed');
  assert.equal(activeRun.dom.body.children.length, 0, 'no tracking disclaimer should be appended');
  assert.equal(activeRun.dom.shell.hidden, false);

  activeRun.listeners['cnv:tracking-section']({ detail: { id: '05-pricing', label: 'Báo giá chi tiết' } });
  assert.equal(activeRun.events.at(-1).section, 'Báo giá chi tiết');

  // Case 2: Expired link -> hides shell, clears interval, blocks future events, mounts XSS-safe card
  const xssName = '<img src=x onerror=alert(1)>';
  const expiredRun = await runTracker({
    checkResponse: { active: false, reason: 'expired', expiresAt: '2026-01-01T00:00:00.000Z' },
    activeSection: { id: '01-overview', label: 'Tổng quan' },
    consultant: {
      name: xssName,
      email: 'sales@gofibo.vn',
      zalo: '0909-111-222',
      logo: 'assets/consultant-logo.png',
    },
  });
  assert.equal(expiredRun.dom.shell.hidden, true);
  assert.equal(expiredRun.isIntervalStarted(), false, 'expired link must not start pulse interval');
  assert.equal(expiredRun.events.length, 0, 'expired link must not emit any /events requests');
  expiredRun.tick(15000);
  expiredRun.listeners['cnv:tracking-section']({ detail: { id: '02-demo', label: 'Demo' } });
  assert.equal(expiredRun.events.length, 0, 'blocked tracker must not send further events');

  const gate = expiredRun.dom.document.getElementById('cnv-expired-gate');
  assert.ok(gate, 'expired gate element should be mounted');
  const fullText = expiredRun.dom.flattenText(gate);
  assert.match(fullText, /Đường dẫn đề xuất đã hết thời hạn hiển thị/);
  assert.ok(fullText.includes(xssName), 'XSS payload must be placed safely in textContent');
  const nodes = expiredRun.dom.collectNodes(gate);
  assert.ok(!nodes.some((n) => 'innerHTML' in n), 'must not use innerHTML');
  const links = nodes.filter((n) => n.tagName === 'A');
  assert.ok(links.some((a) => a.href === 'mailto:sales@gofibo.vn'));
  assert.ok(links.some((a) => a.href === 'https://zalo.me/0909111222'));
  const imgs = nodes.filter((n) => n.tagName === 'IMG');
  assert.equal(imgs.length, 1);
  assert.match(imgs[0].src, /^https:\/\/proposal\.brand\.vn\/redwok-a1b2c3\/assets\/consultant-logo\.png$/);

  // Case 3: Revoked link -> displays revoked title and rejects unsafe mailto characters
  const revokedRun = await runTracker({
    checkResponse: { active: false, reason: 'revoked', expiresAt: null },
    activeSection: { id: '01-overview', label: 'Tổng quan' },
    consultant: { name: 'Minh', email: 'bad@x.com?subject=hack' },
  });
  assert.equal(revokedRun.dom.shell.hidden, true);
  assert.equal(revokedRun.events.length, 0);
  const revokedGate = revokedRun.dom.document.getElementById('cnv-expired-gate');
  assert.match(revokedRun.dom.flattenText(revokedGate), /Đường dẫn đề xuất hiện đã tạm khóa/);
  assert.equal(revokedRun.dom.collectNodes(revokedGate).filter((n) => n.tagName === 'A').length, 0);

  // Case 4: Mid-session 410 response stops tracking & clears interval immediately
  const midSession = await runTracker({
    checkResponse: { active: true, expiresAt: null },
    activeSection: { id: '01-overview', label: 'Tổng quan' },
    consultant: { name: 'An' },
  });
  assert.equal(midSession.events.length, 1);
  assert.equal(midSession.isIntervalStarted(), true);
  midSession.setEventsStatus(410);
  midSession.tick(15000);
  await new Promise((r) => setTimeout(r, 15));
  assert.equal(midSession.isCleared(), true, '410 response must clear pulse interval');
  const after410 = midSession.events.length;
  midSession.tick(15000);
  midSession.listeners['cnv:tracking-section']({ detail: { id: '02-demo', label: 'Demo' } });
  assert.equal(midSession.events.length, after410, 'no further events after 410');

  // Case 5: Network failure on /check fails open and starts tracking
  const offlineCheck = await runTracker({
    checkReject: true,
    activeSection: { id: '01-overview', label: 'Tổng quan' },
    consultant: { name: 'An' },
  });
  assert.equal(offlineCheck.dom.shell.hidden, false);
  assert.equal(offlineCheck.events[0]?.kind, 'open');
});
