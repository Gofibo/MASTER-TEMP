'use strict';

// Bài kiểm thử cần chụp preview ngay, không chờ độ trễ gộp lần lưu.
process.env.CNV_THUMB_DEBOUNCE_MS = '0';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const seed = require('./_seed.cjs');
const os = require('node:os');
const { Readable, Writable } = require('node:stream');

const library = require('../proposal-builder/library.cjs');
const miniApps = require('../proposal-builder/mini-apps.cjs');
const proposals = require('../proposal-builder/proposals.cjs');
const { startServer, assetCacheControl } = require('../proposal-builder/server.js');

const repoRoot = path.resolve(__dirname, '..');

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const PNG_1X1 = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64'
);

function createSandbox(t) {
  const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'gofibo-thumbs-')));
  for (const item of [
    'master', 'templates', 'proposal-builder', 'mini-app-builder',
    'library/sections', 'library/loyalty-flows', 'library/use-cases', 'library/module-codes.json',
  ]) {
    seed.copyItem(item, temp);
  }
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  return temp;
}

function makeInvoker(srv) {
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

  return {
    get: (reqPath) => invoke('GET', reqPath),
    head: (reqPath) => invoke('HEAD', reqPath),
    post: (endpoint, body) => invoke('POST', `/api/${endpoint}`, {
      headers: { 'content-type': 'application/json', origin: base },
      body: JSON.stringify(body),
    }),
  };
}

test('GOFIBO red G icons exist with valid binary signatures & HTML favicon references', () => {
  // 1. master/assets/gofibo-favicon.png
  const favicon = fs.readFileSync(path.join(repoRoot, 'master/assets/gofibo-favicon.png'));
  assert.deepEqual(favicon.subarray(0, 8), PNG_MAGIC, 'gofibo-favicon.png must have PNG magic header');

  // 2. desktop-app/build/icon.icns
  const icns = fs.readFileSync(path.join(repoRoot, 'desktop-app/build/icon.icns'));
  assert.equal(icns.subarray(0, 4).toString('ascii'), 'icns', 'icon.icns must have icns magic header');

  // 3. desktop-app/build/icon.ico (ICO header with 6 sizes)
  const ico = fs.readFileSync(path.join(repoRoot, 'desktop-app/build/icon.ico'));
  assert.equal(ico.readUInt16LE(0), 0, 'ICO reserved field must be 0');
  assert.equal(ico.readUInt16LE(2), 1, 'ICO type field must be 1');
  assert.equal(ico.readUInt16LE(4), 6, 'icon.ico must contain 6 icon sizes');

  // 4. cloudflare-tracking/mobile/icon-192.png & icon-512.png
  const icon192 = fs.readFileSync(path.join(repoRoot, 'cloudflare-tracking/mobile/icon-192.png'));
  assert.deepEqual(icon192.subarray(0, 8), PNG_MAGIC);
  assert.equal(icon192.readUInt32BE(16), 192);
  assert.equal(icon192.readUInt32BE(20), 192);

  const icon512 = fs.readFileSync(path.join(repoRoot, 'cloudflare-tracking/mobile/icon-512.png'));
  assert.deepEqual(icon512.subarray(0, 8), PNG_MAGIC);
  assert.equal(icon512.readUInt32BE(16), 512);
  assert.equal(icon512.readUInt32BE(20), 512);

  // 5. HTML favicon references
  const builderHtml = fs.readFileSync(path.join(repoRoot, 'proposal-builder/index.html'), 'utf8');
  assert.match(builderHtml, /href="\.\.\/master\/assets\/gofibo-favicon\.png"/);
  const templateHtml = fs.readFileSync(path.join(repoRoot, 'master/template.html'), 'utf8');
  assert.match(templateHtml, /href="master\/assets\/gofibo-favicon\.png"/);

  // 6. desktop-app/main.js sets Windows AppUserModelId & uses nativeImage + offscreen capturer
  const mainJs = fs.readFileSync(path.join(repoRoot, 'desktop-app/main.js'), 'utf8');
  assert.match(mainJs, /setAppUserModelId\(['"]vn\.gofibo\.proposal-builder['"]\)/);
  assert.match(mainJs, /nativeImage\.createFromPath\(iconPath\)/);
  assert.match(mainJs, /createThumbnailCapturer/);
});

test('library.listModules & miniApps.listFeatures detect thumbnails, and exportProposal excludes preview.png', (t) => {
  const temp = createSandbox(t);
  const mods = library.listModules(temp);
  const overview = mods.find((m) => m.type === 'OVERVIEW');
  const crm = mods.find((m) => m.type === 'CRM');
  assert.ok(overview && crm);

  // Initially no thumbnail on overview
  fs.rmSync(path.join(overview.directory, 'preview.png'), { force: true });
  fs.rmSync(path.join(overview.directory, 'preview.webp'), { force: true });
  fs.rmSync(path.join(overview.directory, 'preview.jpg'), { force: true });
  const beforeMod = library.listModules(temp).find((m) => m.id === overview.id);
  assert.equal(beforeMod.thumbnail, undefined);

  // Write preview.png to overview & preview.webp to crm
  fs.writeFileSync(path.join(overview.directory, 'preview.png'), PNG_1X1);
  fs.writeFileSync(path.join(crm.directory, 'preview.webp'), PNG_1X1);

  const afterOverview = library.listModules(temp).find((m) => m.id === overview.id);
  assert.equal(afterOverview.thumbnail, 'preview.png');
  assert.equal(typeof afterOverview.thumbnailStamp, 'number');
  assert.ok(afterOverview.thumbnailStamp > 0);

  const afterCrm = library.listModules(temp).find((m) => m.id === crm.id);
  assert.equal(afterCrm.thumbnail, 'preview.webp');
  assert.equal(typeof afterCrm.thumbnailStamp, 'number');

  // Create proposal using overview + crm, approve all modules, export, and verify NO preview.* copied!
  const { id } = proposals.create(temp, { name: 'Khách Xuất Sạch', consultant: 'GOFIBO' });
  proposals.add(temp, { id, module: crm.id });
  for (const mod of library.listModules(temp)) library.approve(temp, mod);
  const exported = proposals.exportProposal(temp, { id });

  const walk = (dir, out = []) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full, out);
      else out.push(entry.name);
    }
    return out;
  };
  const exportedFiles = walk(exported.path);
  assert.equal(exportedFiles.some((name) => /^preview\./i.test(name)), false, 'exportProposal must NEVER copy preview.* into exported client proposal');

  // miniApps.listFeatures detects preview.png
  const featureDir = path.join(temp, 'mini-app-builder', 'features', 'products');
  fs.rmSync(path.join(featureDir, 'preview.png'), { force: true });
  const beforeFeat = miniApps.listFeatures(temp).find((f) => f.id === 'products');
  assert.equal(beforeFeat.thumbnail, undefined);

  fs.writeFileSync(path.join(featureDir, 'preview.png'), PNG_1X1);
  const afterFeat = miniApps.listFeatures(temp).find((f) => f.id === 'products');
  assert.match(afterFeat.thumbnail, /^\/api\/feature-thumbnail\?id=products&v=\d+$/);
});

test('server.js: thumbnails without capturer report canCaptureThumbnails=false & unsupported=true', async (t) => {
  const temp = createSandbox(t);
  const srv = await startServer({ root: temp, port: 0, embedded: true, noAutoOpen: true });
  t.after(() => srv.close());

  const { get, post } = makeInvoker(srv);
  const state = (await get('/api/state')).json();
  assert.equal(state.canCaptureThumbnails, false);

  const overview = state.modules.find((m) => m.type === 'OVERVIEW');
  fs.rmSync(path.join(temp, overview.folder, 'preview.png'), { force: true });

  const modRes = await post('module-thumbnail', { id: overview.id });
  assert.equal(modRes.status, 200);
  assert.deepEqual(modRes.json(), { id: overview.id, thumbnail: '', unsupported: true });

  const featRes = await post('feature-thumbnail', { id: 'products' });
  assert.equal(featRes.status, 200);
  assert.deepEqual(featRes.json(), { id: 'products', thumbnail: '', unsupported: true });

  // assetCacheControl caches library/**/preview.{png,webp,jpg} for 3600s
  assert.equal(assetCacheControl(['library', 'sections', 'overview', 'preview.png'], '.png'), 'public, max-age=3600');
  assert.equal(assetCacheControl(['library', 'loyalty-flows', 'ELE-FLOW-001', 'preview.webp'], '.webp'), 'public, max-age=3600');
  assert.equal(assetCacheControl(['library', 'sections', 'overview', 'index.html'], '.html'), 'no-store');
});

test('server.js: __thumb wrapper, module/feature thumbnail capture, dedup, cache hit, force, and import auto-capture', async (t) => {
  const temp = createSandbox(t);
  const calls = [];
  let failNext = false;

  const mockCapturer = async (job) => {
    calls.push(job);
    await new Promise((resolve) => setTimeout(resolve, 40));
    if (failNext) {
      failNext = false;
      throw new Error('simulated capture failure');
    }
    fs.mkdirSync(path.dirname(job.outputPath), { recursive: true });
    fs.writeFileSync(job.outputPath, PNG_1X1);
  };

  const srv = await startServer({ root: temp, port: 0, embedded: true, noAutoOpen: true, captureThumbnail: mockCapturer });
  t.after(() => srv.close());

  const { get, head, post } = makeInvoker(srv);

  // 1. state.canCaptureThumbnails === true
  const state = (await get('/api/state')).json();
  assert.equal(state.canCaptureThumbnails, true);

  const overview = state.modules.find((m) => m.type === 'OVERVIEW');
  const loyalty = state.modules.find((m) => m.type === 'LOYALTY');
  assert.ok(overview && loyalty);

  // 2. GET /__thumb/module/:id (normal module)
  const thumbWrap = await get(`/__thumb/module/${encodeURIComponent(overview.id)}`);
  assert.equal(thumbWrap.status, 200);
  assert.match(thumbWrap.headers['content-type'], /^text\/html/);
  const wrapHtml = thumbWrap.text();
  assert.match(wrapHtml, /window\.name=/);
  assert.match(wrapHtml, /location\.replace\(/);
  assert.ok(wrapHtml.includes('Khách hàng mẫu'));
  assert.ok(wrapHtml.includes(`/${overview.folder}/${overview.html}`));

  // 3. GET /__thumb/module/:id (LOYALTY module attaches up to 4 sample flows)
  const loyaltyWrap = await get(`/__thumb/module/${encodeURIComponent(loyalty.id)}`);
  assert.equal(loyaltyWrap.status, 200);
  const nameMatch = /window\.name=("(?:[^"\\]|\\.)*");/.exec(loyaltyWrap.text());
  assert.ok(nameMatch, 'window.name assignment must be present');
  const parsedWindowName = JSON.parse(JSON.parse(nameMatch[1]));
  assert.equal(parsedWindowName.customer, 'Khách hàng mẫu');
  assert.equal(parsedWindowName.number, 1);
  assert.ok(Array.isArray(parsedWindowName.flows));
  assert.ok(parsedWindowName.flows.length >= 1 && parsedWindowName.flows.length <= 4);
  assert.ok(parsedWindowName.flows[0].url.startsWith(`http://127.0.0.1:${srv.port}/library/loyalty-flows/`));

  // Invalid __thumb routes return 404
  assert.equal((await get('/__thumb/module/SEC-NOPE-999')).status, 404);
  assert.equal((await get('/__thumb/other/foo')).status, 404);

  // 4. POST /api/module-thumbnail: concurrent dedup + cache hit + force: true
  fs.rmSync(path.join(temp, overview.folder, 'preview.png'), { force: true });
  const beforeBuilds = srv.getStateBuildCount();

  const [r1, r2] = await Promise.all([
    post('module-thumbnail', { id: overview.id }),
    post('module-thumbnail', { id: overview.id }),
  ]);
  assert.equal(r1.status, 200);
  assert.equal(r2.status, 200);
  assert.equal(calls.length, 1, 'concurrent module-thumbnail requests must deduplicate into 1 capture');
  assert.equal(calls[0].url, `http://127.0.0.1:${srv.port}/__thumb/module/${encodeURIComponent(overview.id)}`);
  assert.equal(calls[0].width, 1280);
  assert.equal(calls[0].height, 720);
  assert.equal(calls[0].targetWidth, 640);
  assert.equal(r1.json().thumbnail, 'preview.png');
  assert.equal(r1.json().thumbnailStamp, r2.json().thumbnailStamp);

  // State cache was invalidated and now includes overview thumbnail
  const stateAfterCapture = (await get('/api/state')).json();
  assert.ok(srv.getStateBuildCount() > beforeBuilds);
  assert.equal(stateAfterCapture.modules.find((m) => m.id === overview.id).thumbnail, 'preview.png');

  // Static preview.png served with Cache-Control: public, max-age=3600
  const staticThumb = await get(`/${overview.folder}/preview.png`);
  assert.equal(staticThumb.status, 200);
  assert.equal(staticThumb.headers['cache-control'], 'public, max-age=3600');
  assert.deepEqual(staticThumb.buffer, PNG_1X1);

  // Cache hit without force does not call capturer
  const r3 = await post('module-thumbnail', { id: overview.id });
  assert.equal(r3.status, 200);
  assert.equal(calls.length, 1, 'existing preview.png without force must return immediately');

  // force: true triggers new capture
  const r4 = await post('module-thumbnail', { id: overview.id, force: true });
  assert.equal(r4.status, 200);
  assert.equal(calls.length, 2, 'force: true must re-capture module thumbnail');

  // Unknown module returns 404
  assert.equal((await post('module-thumbnail', { id: 'SEC-MISSING-999' })).status, 404);

  // 5. Feature thumbnails: GET 404 + traversal guard + POST capture + GET 200 + dedup + cache hit + force
  fs.rmSync(path.join(temp, 'mini-app-builder', 'features', 'products', 'preview.png'), { force: true });
  assert.equal((await get('/api/feature-thumbnail?id=products')).status, 404);
  assert.equal((await get('/api/feature-thumbnail?id=../package')).status, 404);
  assert.equal((await get('/api/feature-thumbnail?id=nonexistent')).status, 404);
  assert.equal((await post('feature-thumbnail', { id: '../package' })).status, 404);

  const callsBeforeFeat = calls.length;
  const [f1, f2] = await Promise.all([
    post('feature-thumbnail', { id: 'products' }),
    post('feature-thumbnail', { id: 'products' }),
  ]);
  assert.equal(f1.status, 200);
  assert.equal(f2.status, 200);
  assert.equal(calls.length, callsBeforeFeat + 1, 'concurrent feature-thumbnail requests must deduplicate');
  const featJob = calls.at(-1);
  assert.equal(featJob.url, `http://127.0.0.1:${srv.port}/tinh-nang/products/index.html`);
  assert.equal(featJob.width, 390);
  assert.equal(featJob.height, 700);
  assert.equal(featJob.targetWidth, 360);
  assert.match(f1.json().thumbnail, /^\/api\/feature-thumbnail\?id=products&v=\d+$/);

  const featImg = await get(f1.json().thumbnail);
  assert.equal(featImg.status, 200);
  assert.equal(featImg.headers['content-type'], 'image/png');
  assert.equal(featImg.headers['cache-control'], 'public, max-age=3600');
  assert.deepEqual(featImg.buffer, PNG_1X1);

  const featHead = await head('/api/feature-thumbnail?id=products');
  assert.equal(featHead.status, 200);
  assert.equal(featHead.buffer.length, 0);

  // Cache hit without force
  await post('feature-thumbnail', { id: 'products' });
  assert.equal(calls.length, callsBeforeFeat + 1);

  // force: true re-captures
  await post('feature-thumbnail', { id: 'products', force: true });
  assert.equal(calls.length, callsBeforeFeat + 2);

  // 6. Auto-capture triggered on POST /api/import (fire-and-forget)
  const sampleHtml = '<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Test</title></head><body><main><p class="eyebrow"><span data-section-number></span>CRM</p><h1>Section Test</h1></main></body></html>';
  const checked = (await post('check', {
    type: 'CRM',
    files: [{ path: 'index.html', data: Buffer.from(sampleHtml).toString('base64') }],
  })).json();
  assert.deepEqual(checked.errors, []);
  assert.ok(checked.token);

  const callsBeforeImport = calls.length;
  const imported = await post('import', {
    token: checked.token,
    name: 'CRM Auto Thumb',
    description: 'Kiểm tra tự chụp thumbnail sau khi nhập',
    tags: [],
  });
  assert.equal(imported.status, 200);
  const newModId = imported.json().id;
  assert.ok(newModId);

  // Wait briefly for fire-and-forget background capture to finish
  await new Promise((resolve) => setTimeout(resolve, 120));
  assert.equal(calls.length, callsBeforeImport + 1, 'import must trigger background thumbnail capture');
  assert.equal(calls.at(-1).url, `http://127.0.0.1:${srv.port}/__thumb/module/${encodeURIComponent(newModId)}`);
  assert.ok(fs.existsSync(calls.at(-1).outputPath), 'preview.png must be created for imported module');

  // Verify a failing background capture NEVER breaks POST /api/import
  const checked2 = (await post('check', {
    type: 'CRM',
    files: [{ path: 'index.html', data: Buffer.from(sampleHtml).toString('base64') }],
  })).json();
  failNext = true;
  const imported2 = await post('import', {
    token: checked2.token,
    name: 'CRM Capture Fail Safe',
    description: 'Lỗi chụp ảnh không làm hỏng import',
    tags: [],
  });
  assert.equal(imported2.status, 200);
  await new Promise((resolve) => setTimeout(resolve, 100));
});

test('syncAiGuides exports AI reference docs & prompts to workspace/huong-dan-ai and exposes APIs', async (t) => {
  const workspace = require('../proposal-builder/workspace.cjs');
  const { migrate } = require('../proposal-builder/migrate-workspace.cjs');
  const { createServer } = require('../proposal-builder/server.js');
  const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'gofibo-guides-')));
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));

  // Bộ cài đầy đủ = he-thong/ + các bản chép sẵn ở workspace/.
  const installed = path.join(temp, 'installed');
  for (const item of ['master', 'mini-app-builder', 'library/sections', 'library/loyalty-flows', 'library/module-codes.json', 'huong-dan-ai']) seed.copyItem(item, installed);
  const wsDir = path.join(temp, 'My-Workspace');
  migrate(installed, wsDir);

  const guidesDir = path.join(wsDir, 'huong-dan-ai');
  assert.ok(fs.existsSync(guidesDir), 'migrate must create huong-dan-ai inside workspace');
  for (const name of ['PROMPT_MAU_CHO_AI.md', 'HUONG_DAN_SU_DUNG_A_DEN_Z.md', 'VISUAL_GUIDELINE.md', 'LOYALTY_FLOW_GUIDELINE.md', 'MODULE_AUTHORING.md', 'MINIAPP_FEATURE_GUIDELINE.md', 'tokens.css']) {
    assert.ok(fs.existsSync(path.join(guidesDir, name)), `missing ${name} in workspace/huong-dan-ai`);
  }

  // User custom notes inside huong-dan-ai must be preserved on re-sync
  const customNote = path.join(guidesDir, 'GHI_CHU_RIENG.md');
  fs.writeFileSync(customNote, 'My note\n');
  const wsRoot = workspace.open(installed, wsDir);
  const resync = workspace.syncAiGuides(wsRoot);
  assert.equal(resync.synced, 0, 'unchanged guides should not rewrite unnecessarily');
  assert.equal(fs.readFileSync(customNote, 'utf8'), 'My note\n');

  // Test server APIs GET /api/workspace, GET /api/ai-guides, POST /api/open-guides
  let openedTarget = null;
  const srv = createServer({
    root: wsRoot,
    port: 8765,
    embedded: true,
    openOnComputer: (target, isFile) => { openedTarget = { target, isFile }; },
  });
  const client = makeInvoker({ ...srv, port: 8765 });

  const wsInfo = await client.get('/api/workspace');
  assert.equal(wsInfo.status, 200);
  assert.equal(wsInfo.json().guidesDirectory, guidesDir);

  const guidesApi = await client.get('/api/ai-guides');
  assert.equal(guidesApi.status, 200);
  assert.equal(guidesApi.json().directory, guidesDir);
  assert.ok(guidesApi.json().files.includes('PROMPT_MAU_CHO_AI.md'));
  assert.match(guidesApi.json().promptDoc, /Prompt tạo Section tự do/);

  const openRes = await client.post('open-guides', {});
  assert.equal(openRes.status, 200);
  assert.equal(openedTarget.target, guidesDir);
  assert.equal(openedTarget.isFile, false);
});
