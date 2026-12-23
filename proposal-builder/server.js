'use strict';

const publishing = require('./publishing.cjs');
const setupService = require('./setup-service.cjs').createService();
const publicationJobs = require('./publication-jobs.cjs');
const githubPublisher = require('./github-publisher.cjs');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const workspace = require('./workspace.cjs');
const crypto = require('node:crypto');
const { spawn } = require('node:child_process');
const library = require('./library.cjs');
const pricing = require('./pricing.cjs');
const proposals = require('./proposals.cjs');
const consultants = require('./consultants.cjs');
const miniApps = require('./mini-apps.cjs');
const miniFeatures = require('./mini-features.cjs');
const miniDataImport = require('./mini-data-import.cjs');
const quoteBuilder = require('./quote-builder.cjs');
const { checkPackage, saveModule } = require('./import-library.cjs');

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.gif': 'image/gif', '.webm': 'video/webm', '.mjs': 'text/javascript; charset=utf-8', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg', '.vtt': 'text/vtt',
};
const MAX_BODY = 60 * 1024 * 1024;
const STATE_CACHE_TTL_MS = 3000;
const CACHEABLE_MASTER_ASSET = /^\.(woff2?|ttf|otf|png|jpe?g|webp|svg|avif|ico|gif)$/;

// Khung xem trước chạy cách ly như khi mở từ ổ đĩa, nên phông chữ cần được cho phép riêng.
const fontAccess = (type) => (/^\.(woff2?|ttf|otf)$/.test(type) ? { 'Access-Control-Allow-Origin': '*' } : {});
const svgSandbox = (type) => (type === '.svg' ? { 'Content-Security-Policy': "default-src 'none'; sandbox" } : {});

function assetCacheControl(segments, ext) {
  const logical = segments.join('/');
  if ((logical.startsWith('master/assets/') || logical.includes('/master/assets/')) && CACHEABLE_MASTER_ASSET.test(ext)) {
    return 'public, max-age=86400';
  }
  if (logical.startsWith('library/') && /(?:^|\/)preview\.(?:png|webp|jpg)$/i.test(logical)) {
    return 'public, max-age=3600';
  }
  return 'no-store';
}

/* MỞ FILE, THƯ MỤC: đường dẫn do proposals.resolveOpen suy ra, chạy thẳng chương trình, không qua shell.
   Chỉ bỏ qua khi CNV_BUILDER_NO_OPEN === '1' (unit test), KHÔNG bỏ qua khi chạy trong Electron (embedded/noAutoOpen). */
function openOnComputer(target, isFile, spawnImpl = spawn) {
  if (process.env.CNV_BUILDER_NO_OPEN === '1') return false;
  let command, args = [target];
  if (process.platform === 'win32') {
    const code = path.join(process.env.LOCALAPPDATA || '', 'Programs', 'Microsoft VS Code', 'Code.exe');
    command = !isFile ? 'explorer.exe' : fs.existsSync(code) ? code : 'notepad.exe';
  } else if (process.platform === 'darwin') {
    // Ưu tiên phần mềm sửa code; TextEdit mở HTML theo kiểu văn bản có thể làm hỏng file.
    const editor = isFile && ['Visual Studio Code', 'Cursor', 'Sublime Text', 'Zed'].find((name) => fs.existsSync(`/Applications/${name}.app`));
    command = 'open';
    args = !isFile ? [target] : editor ? ['-a', editor, target] : ['-t', target];
  } else command = 'xdg-open';
  const child = spawnImpl(command, args, { detached: true, stdio: 'ignore' });
  child.on('error', () => process.stderr.write(`Khong mo duoc ${target}\n`));
  child.unref();
  return true;
}

function autoOpenBrowser(url) {
  if (process.platform === 'darwin') {
    const opener = spawn('open', [url], { detached: true, stdio: 'ignore' });
    opener.on('error', () => process.stdout.write(`Khong tu mo duoc trinh duyet. Hay mo ${url}\n`));
    opener.unref();
  } else if (process.platform === 'win32') {
    const opener = spawn('rundll32.exe', ['url.dll,FileProtocolHandler', url], {
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
    });
    opener.on('error', () => process.stdout.write(`Khong tu mo duoc trinh duyet. Hay mo ${url}\n`));
    opener.unref();
  }
}

// Chính Builder vừa được cập nhật thì phải đóng và mở lại; giao diện hỏi để nhắc người dùng.
const codeTime = () => Math.max(...fs.readdirSync(__dirname).filter((name) => /\.cjs$|^server\.js$/.test(name)).map((name) => fs.statSync(path.join(__dirname, name)).mtimeMs));

function createServer(options = {}) {
  const root = options.root !== undefined ? options.root : workspace.fromEnvironment(path.resolve(__dirname, '..'));
  const activeSetupService = options.setupService || setupService;
  try { workspace.syncBuiltinFeatures(root); } catch { /* Không chặn khởi động server nếu chỉ đọc. */ }
  miniFeatures.initialize(root);
  try { workspace.syncAiGuides(root); } catch { /* Không chặn khởi động server nếu chỉ đọc. */ }
  const embedded = Boolean(options.embedded || process.env.CNV_BUILDER_EMBEDDED === '1');
  const stateTtlMs = options.stateTtlMs ?? STATE_CACHE_TTL_MS;
  const openHandler = options.openOnComputer || openOnComputer;
  const captureThumbnail = typeof options.captureThumbnail === 'function' ? options.captureThumbnail : null;
  const startedWith = codeTime();

  let activePort = options.port !== undefined ? Number(options.port) : Number(process.env.CNV_BUILDER_PORT || 8765);
  let pending = null;
  let stateCache = null; // { value, at }
  let stateBuildCount = 0;
  const inFlightModuleThumbs = new Map();
  const inFlightFeatureThumbs = new Map();

  function invalidateStateCache() {
    stateCache = null;
  }

  const encodeUrlPath = (value) => String(value || '').split('/').filter(Boolean).map(encodeURIComponent).join('/');
  const safeInlineJson = (value) => JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

  function resolveFeatureDir(id) {
    if (typeof id !== 'string' || !id || !miniApps.listFeatures(root).some((item) => item.id === id)) {
      library.fail('Không tìm thấy tính năng này.', 404);
    }
    const base = workspace.file(root, 'mini-app-builder', 'features');
    const dir = workspace.file(root, 'mini-app-builder', 'features', id);
    if (!workspace.inside(workspace.canonical(base), workspace.canonical(dir))) {
      library.fail('Không tìm thấy tính năng này.', 404);
    }
    return dir;
  }

  function readFeatureThumbnail(id) {
    let dir;
    try {
      dir = resolveFeatureDir(id);
    } catch {
      return null;
    }
    const canonicalDir = workspace.canonical(dir);
    for (const fileName of ['preview.png', 'preview.webp', 'preview.jpg']) {
      const fullPath = path.join(dir, fileName);
      if (!fs.existsSync(fullPath)) continue;
      let stat;
      try { stat = fs.statSync(fullPath); } catch { continue; }
      if (!stat.isFile()) continue;
      if (!workspace.inside(canonicalDir, workspace.canonical(fullPath))) continue;
      const ext = path.extname(fileName).toLowerCase();
      return { buffer: fs.readFileSync(fullPath), mime: mime[ext] || 'application/octet-stream' };
    }
    return null;
  }

  function renderModuleThumbWrapper(id) {
    const mod = library.findModule(root, id);
    const sampleData = { customer: 'Khách hàng mẫu', number: 1 };
    if (mod.type === 'LOYALTY') {
      const display = new Map(library.readTags(root).map((item) => [item.tag, item.display]));
      const sampleFlows = library.listModules(root)
        .filter((item) => item.type === 'FLOW')
        .slice(0, 4)
        .flatMap((flow) => {
          const flowFile = path.join(flow.directory, flow.html);
          if (!fs.existsSync(flowFile)) return [];
          const flowUrl = `http://127.0.0.1:${activePort}/${encodeUrlPath(flow.folder)}/${encodeUrlPath(flow.html)}`;
          return [{
            name: flow.name,
            description: flow.description || '',
            type: flow.flowType || 'Mobile Journey',
            url: flowUrl,
            programs: [...new Set((flow.tags || []).map((tag) => display.get(tag)).filter(Boolean))],
            html: fs.readFileSync(flowFile, 'utf8'),
          }];
        });
      sampleData.flows = sampleFlows;
      sampleData.programs = library.readGroups(root).filter((group) => sampleFlows.some((flow) => flow.programs.includes(group.id)));
    }
    const safeModuleUrl = `/${encodeUrlPath(mod.folder)}/${encodeUrlPath(mod.html)}`;
    const safeJson = safeInlineJson(JSON.stringify(sampleData));
    const safeTarget = safeInlineJson(safeModuleUrl);
    return `<!doctype html><meta charset="utf-8"><title>Preview</title><script>window.name=${safeJson};location.replace(${safeTarget});</script>`;
  }

  async function captureModuleThumbnail(id, { force = false } = {}) {
    const mod = library.findModule(root, typeof id === 'string' ? id : '');
    const outPath = path.join(mod.directory, 'preview.png');
    if (!force && fs.existsSync(outPath)) {
      const stat = fs.statSync(outPath);
      if (stat.isFile()) {
        return { id: mod.id, thumbnail: 'preview.png', thumbnailStamp: Math.round(stat.mtimeMs) };
      }
    }
    if (!captureThumbnail) {
      return { id: mod.id, thumbnail: '', unsupported: true };
    }
    if (inFlightModuleThumbs.has(mod.id)) {
      return inFlightModuleThumbs.get(mod.id);
    }
    const job = (async () => {
      await captureThumbnail({
        url: `http://127.0.0.1:${activePort}/__thumb/module/${encodeURIComponent(mod.id)}`,
        outputPath: outPath,
        width: 1280,
        height: 720,
        targetWidth: 640,
      });
      invalidateStateCache();
      if (!fs.existsSync(outPath)) {
        library.fail('Không tạo được ảnh xem trước cho module.', 500);
      }
      const stat = fs.statSync(outPath);
      return { id: mod.id, thumbnail: 'preview.png', thumbnailStamp: Math.round(stat.mtimeMs) };
    })().finally(() => {
      if (inFlightModuleThumbs.get(mod.id) === job) inFlightModuleThumbs.delete(mod.id);
    });
    inFlightModuleThumbs.set(mod.id, job);
    return job;
  }

  async function captureFeatureThumbnail(id, { force = false } = {}) {
    const featureId = typeof id === 'string' ? id : '';
    const featureDir = resolveFeatureDir(featureId);
    const outPath = path.join(featureDir, 'preview.png');
    if (!force && fs.existsSync(outPath)) {
      const stat = fs.statSync(outPath);
      if (stat.isFile()) {
        const stamp = Math.round(stat.mtimeMs);
        return { id: featureId, thumbnail: `/api/feature-thumbnail?id=${encodeURIComponent(featureId)}&v=${stamp}` };
      }
    }
    if (!captureThumbnail) {
      return { id: featureId, thumbnail: '', unsupported: true };
    }
    if (inFlightFeatureThumbs.has(featureId)) {
      return inFlightFeatureThumbs.get(featureId);
    }
    const job = (async () => {
      await captureThumbnail({
        url: `http://127.0.0.1:${activePort}/tinh-nang/${encodeURIComponent(featureId)}/index.html`,
        outputPath: outPath,
        width: 390,
        height: 700,
        targetWidth: 360,
      });
      invalidateStateCache();
      if (!fs.existsSync(outPath)) {
        library.fail('Không tạo được ảnh xem trước cho tính năng.', 500);
      }
      const stat = fs.statSync(outPath);
      const stamp = Math.round(stat.mtimeMs);
      return { id: featureId, thumbnail: `/api/feature-thumbnail?id=${encodeURIComponent(featureId)}&v=${stamp}` };
    })().finally(() => {
      if (inFlightFeatureThumbs.get(featureId) === job) inFlightFeatureThumbs.delete(featureId);
    });
    inFlightFeatureThumbs.set(featureId, job);
    return job;
  }

  // Gộp các lần lưu liên tiếp: chỉ chụp 1 lần sau khi ngừng lưu một lúc (đặt CNV_THUMB_DEBOUNCE_MS=0 để chụp ngay).
  const thumbTimers = new Map();
  const thumbDelay = () => { const v = Number(process.env.CNV_THUMB_DEBOUNCE_MS); return Number.isFinite(v) && v >= 0 ? v : 2500; };
  function debounceThumbnail(key, run) {
    const wait = thumbDelay();
    const fire = () => { thumbTimers.delete(key); Promise.resolve().then(run).catch(() => {}); };
    clearTimeout(thumbTimers.get(key));
    if (wait === 0) { fire(); return; }
    const timer = setTimeout(fire, wait);
    timer.unref?.();
    thumbTimers.set(key, timer);
  }

  function scheduleModuleThumbnail(id) {
    if (!captureThumbnail || !id) return;
    debounceThumbnail('m:' + id, () => captureModuleThumbnail(id, { force: true }));
  }

  function scheduleFeatureThumbnail(id) {
    if (!captureThumbnail || !id) return;
    debounceThumbnail('f:' + id, () => captureFeatureThumbnail(id, { force: true }));
  }

  function check(input) {
    pending = null;
    const result = checkPackage(root, input || {});
    if (result.errors.length) return { errors: result.errors };
    const token = crypto.randomBytes(12).toString('hex');
    pending = { token, result };
    const folder = result.type === 'FLOW' ? 'loyalty-flows' : 'sections';
    return { errors: [], token, id: result.id || library.nextId(root, result.type), preview: `/nhap/${token}/library/${folder}/moi/${result.html}` };
  }

  function importPending(input) {
    if (!pending || pending.token !== input?.token) library.fail('Gói này không còn trong bộ nhớ. Hãy chọn lại thư mục.', 409);
    const saved = saveModule(root, pending.result, input);
    pending = null;
    return saved;
  }

  function readState() {
    const now = Date.now();
    if (stateCache && now - stateCache.at < stateTtlMs) {
      return stateCache.value;
    }
    stateBuildCount += 1;
    const list = proposals.listProposals(root);
    const value = {
      canCaptureThumbnails: Boolean(captureThumbnail),
      types: library.getTypes(root),
      groups: library.readGroups(root),
      flowTags: library.readTags(root),
      sectionTags: library.readUseCases(root),
      proposals: list,
      consultants: consultants.list(root),
      pricing: library.readPricing(root),
      priceCatalog: pricing.catalog(root),
      quotes: quoteBuilder.list(root),
      features: miniApps.listFeatures(root),
      modules: library.listModules(root).map(({ directory, guideline, ...item }) => ({
        ...item,
        usedBy: list.filter((entry) => entry.modules.includes(item.id)).map((entry) => entry.name),
      })),
    };
    stateCache = { value, at: now };
    return value;
  }

  const reads = {
    'setup-state': () => activeSetupService.status(root),
    'setup-github-detect': () => activeSetupService.detectGithub(root),
    'setup-github-status': () => activeSetupService.loginStatus(root),
    'setup-repositories': () => activeSetupService.repositories(root),
    'publication-job': (query) => publicationJobs.get(root, query.get('id')),
    'github-connection': () => githubPublisher.connection(publishing.read(root).settings),
    publishing: () => publishing.publicRead(root),
    'publishing-health': () => publishing.health(root),
    'publishing-stats': (query) => publishing.stats(root, query),
    workspace: () => ({ mode: typeof root === 'string' ? 'legacy' : 'workspace', directory: typeof root === 'string' ? root : root.workspace, guidesDirectory: workspace.guidesDir(root) }),
    'ai-guides': () => {
      const dir = workspace.guidesDir(root);
      const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((name) => /\.(md|css)$/i.test(name)).sort() : [];
      const promptPath = path.join(dir, 'PROMPT_MAU_CHO_AI.md');
      const promptDoc = fs.existsSync(promptPath) ? fs.readFileSync(promptPath, 'utf8') : '';
      return { directory: dir, files, promptDoc };
    },
    fresh: () => ({ fresh: codeTime() === startedWith }),
    state: () => readState(),
    consultants: () => ({ consultants: consultants.list(root) }),
    proposal: (query) => proposals.describe(root, query.get('id')),
    stamp: (query) => proposals.stamp(root, query.get('id')),
    minis: () => miniApps.listClients(root),
    'mini-templates': () => miniApps.listTemplates(root),
    'feature-versions': (query) => miniFeatures.versions(root, query.get('id')),
    'feature-starter': (query) => miniFeatures.starterBundle(root, {
      id: query.get('id') || undefined,
      name: query.get('name') || undefined,
      slots: query.get('slots') || undefined,
      requires: query.get('requires') || undefined,
    }),
    'mini-ai-prompt': (query) => miniDataImport.buildAiPrompt(root, {
      slug: query.get('slug'),
      id: query.get('id'),
    }),
    mini: (query) => miniApps.describe(root, query.get('slug')),
    'mini-stamp': (query) => ({ stamp: miniApps.stampOf(root, query.get('slug')) }),
    quotes: () => quoteBuilder.list(root),
    quote: (query) => quoteBuilder.describe(root, query.get('id')),
  };

  const writes = {
    'setup-step': (input) => activeSetupService.step(root, input),
    'setup-defer': () => activeSetupService.defer(root),
    'setup-reset': (input) => { if (publicationJobs.isBusy(root)) throw new library.UserError('Đang xuất bản proposal. Chờ hoàn tất rồi hủy kết nối.', 409); return activeSetupService.reset(root, input); },
    'setup-github-cancel': () => activeSetupService.cancelLogin(root),
    'setup-github-start': () => activeSetupService.login(root),
    'setup-github-use': () => activeSetupService.useGithub(root),
    'setup-cloudflare': (input) => activeSetupService.cloudToken(root, input),
    'setup-account': (input) => activeSetupService.selectAccount(root, input),
    'setup-choice': (input) => activeSetupService.choose(root, input),
    'setup-start': (input) => activeSetupService.start(root, input),
    'setup-custom-domain': (input) => activeSetupService.setCustomDomain(root, input),
    'publication-start': (input) => publicationJobs.start(root, input),
    'mobile-sync': () => publicationJobs.sync(root),
    'mobile-revoke': () => publicationJobs.revoke(root),
    'mobile-pair': () => publicationJobs.pair(root),
    'publishing-settings': async (input) => {
      const prevWebsite = publishing.read(root).settings.website || '';
      publishing.settings(root, input);
      const next = publishing.publicRead(root);
      let originSyncWarning;
      if (next.settings.website && next.settings.website !== prevWebsite) {
        try {
          await activeSetupService.syncOrigins(root, next.settings.website);
        } catch (error) {
          originSyncWarning = error instanceof library.UserError ? error.message : 'Chưa tự động cập nhật SITE_ORIGIN trên Worker.';
        }
      }
      return { ...next, ...(originSyncWarning ? { originSyncWarning } : {}) };
    },
    'publishing-link': (input) => { publishing.link(root, input); return publishing.publicRead(root); },
    'publishing-link-update': (input) => publicationJobs.updateLink(root, input),
    'publishing-link-delete': (input) => publicationJobs.deleteLink(root, input),
    'publishing-sent': (input) => { publishing.sent(root, input); return publishing.publicRead(root); },
    'feature-check': (input) => miniFeatures.checked(root, input),
    'feature-import': (input) => {
      const saved = miniFeatures.save(root, input);
      scheduleFeatureThumbnail(saved?.id);
      return saved;
    },
    'feature-approve': (input) => miniFeatures.approve(root, input),
    'module-thumbnail': (input) => captureModuleThumbnail(input?.id, { force: Boolean(input?.force) }),
    'feature-thumbnail': (input) => captureFeatureThumbnail(input?.id, { force: Boolean(input?.force) }),
    'mini-feature-check': (input) => miniFeatures.change(root, input, { apply: false }),
    'mini-feature-version': (input) => miniFeatures.change(root, input),
    'mini-feature-rollback': (input) => miniFeatures.change(root, input, { rollback: true }),
    create: (input) => proposals.create(root, input),
    save: (input) => proposals.save(root, input),
    add: (input) => proposals.add(root, input),
    replace: (input) => proposals.replace(root, input),
    remove: (input) => proposals.remove(root, input),
    'proposal-duplicate': (input) => proposals.duplicate(root, input),
    'proposal-delete': (input) => proposals.deleteProposal(root, input),
    logo: (input) => proposals.setLogo(root, input),
    consultant: (input) => proposals.setConsultant(root, input),
    'consultant-delete': (input) => { consultants.remove(root, input?.id); return { consultants: consultants.list(root) }; },
    export: (input) => proposals.exportProposal(root, input),
    open: (input) => { openHandler(proposals.resolveOpen(root, input), input.what === 'file'); return {}; },
    'open-guides': () => {
      try { workspace.syncAiGuides(root); } catch { /* ignore */ }
      const dir = workspace.guidesDir(root);
      if (!fs.existsSync(dir)) library.fail('Chưa tìm thấy thư mục tài liệu AI.', 404);
      openHandler(dir, false);
      return { directory: dir };
    },
    check,
    import: (input) => {
      const saved = importPending(input);
      scheduleModuleThumbnail(saved?.id);
      return saved;
    },
    approve: (input) => library.approve(root, input),
    module: (input) => library.updateModule(root, input),
    'section-type-create': (input) => library.addSectionType(root, input),
    'section-type-delete': (input) => {
      const result = library.removeSectionType(root, input);
      if (pending && pending.result.type === result.removed) pending = null;
      return result;
    },
    'mini-create': (input) => miniApps.create(root, input),
    'mini-save': (input) => miniApps.save(root, input),
    'mini-delete': (input) => miniApps.deleteClient(root, input),
    'mini-image': (input) => miniApps.setImage(root, input),
    'mini-banner': (input) => miniApps.uploadBanner(root, input),
    'mini-data-save': (input) => miniApps.saveData(root, input),
    'mini-data-import-preview': (input) => miniDataImport.previewImport(root, input),
    'mini-data-import-apply': (input) => miniDataImport.applyImport(root, input),
    'mini-feature-asset': (input) => miniApps.featureAsset(root, input),
    'mini-data-image': (input) => miniApps.setDataImage(root, input),
    'mini-export': (input) => miniApps.exportClient(root, input),
    'mini-library': (input) => {
      const saved = miniApps.toLibrary(root, input);
      scheduleModuleThumbnail(saved?.id);
      return saved;
    },
    'mini-open': (input) => { openHandler(miniApps.exportedFolder(root, input), false); return {}; },
    'quote-create': (input) => quoteBuilder.create(root, input),
    'quote-save': (input) => quoteBuilder.save(root, input),
    'quote-duplicate': (input) => quoteBuilder.duplicate(root, input),
    'quote-delete': (input) => quoteBuilder.deleteQuote(root, input),
    'quote-library': (input) => {
      const saved = quoteBuilder.toLibrary(root, input);
      scheduleModuleThumbnail(saved?.id);
      return saved;
    },
    'quote-custom-item': (input) => pricing.addCustomItem(root, input),
    'quote-logo': (input) => quoteBuilder.setLogo(root, input),
  };

  function handleApi(request, response, url) {
    const send = (status, data) => response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }).end(JSON.stringify(data));
    const run = async (action, input, isWrite = false) => {
      try {
        const result = await action(input);
        if (isWrite) invalidateStateCache();
        send(200, result);
      } catch (error) {
        if (isWrite) invalidateStateCache();
        if (error instanceof library.UserError) return send(error.status, { error: error.message, ...error.extra });
        console.error(error);
        send(500, { error: 'Không làm được việc này. Xem cửa sổ đang chạy Builder để biết chi tiết.' });
      }
    };
    const name = url.pathname.slice('/api/'.length);
    if ((request.method === 'GET' || request.method === 'HEAD') && name === 'consultant-logo') {
      const id = url.searchParams.get('id') || '';
      const logo = consultants.getLogo(root, id);
      if (!logo) {
        response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }).end('Not found');
        return;
      }
      response.writeHead(200, {
        'Content-Type': logo.mime,
        'Content-Length': logo.buffer.length,
        'Cache-Control': 'public, max-age=3600',
        'Content-Security-Policy': "default-src 'none'; sandbox",
        'X-Content-Type-Options': 'nosniff',
      });
      response.end(request.method === 'HEAD' ? undefined : logo.buffer);
      return;
    }
    if ((request.method === 'GET' || request.method === 'HEAD') && name === 'feature-thumbnail') {
      const id = url.searchParams.get('id') || '';
      const thumb = readFeatureThumbnail(id);
      if (!thumb) {
        response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }).end('Not found');
        return;
      }
      response.writeHead(200, {
        'Content-Type': thumb.mime,
        'Content-Length': thumb.buffer.length,
        'Cache-Control': 'public, max-age=3600',
        'X-Content-Type-Options': 'nosniff',
      });
      response.end(request.method === 'HEAD' ? undefined : thumb.buffer);
      return;
    }
    if (request.method === 'GET' && Object.hasOwn(reads, name)) return run(reads[name], url.searchParams, false);
    if (request.method !== 'POST' || !Object.hasOwn(writes, name)) return send(404, { error: 'Không có chức năng này.' });
    if (request.headers.origin !== `http://127.0.0.1:${activePort}` || !String(request.headers['content-type'] || '').toLowerCase().startsWith('application/json')) return send(403, { error: 'Yêu cầu không được phép.' });
    let size = 0, chunks = [];
    request.on('data', (chunk) => { size += chunk.length; if (size > MAX_BODY) chunks = []; else chunks.push(chunk); });
    request.on('end', () => {
      if (size > MAX_BODY) return send(413, { error: 'Dữ liệu gửi lên vượt giới hạn 60 MB.' });
      let input;
      try { input = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch { return send(400, { error: 'Dữ liệu gửi lên bị lỗi.' }); }
      if (!input || typeof input !== 'object') return send(400, { error: 'Dữ liệu gửi lên bị lỗi.' });
      run(writes[name], input, true);
    });
  }

  // Tắt theo cửa sổ: chỉ áp dụng khi chạy standalone (trình duyệt). Khi nhúng trong Electron (embedded) KHÔNG tự tắt.
  let lastPing = null;
  let idleTimer = null;
  if (!embedded) {
    idleTimer = setInterval(() => { if (lastPing !== null && Date.now() - lastPing > 300000) process.exit(0); }, 15000);
    idleTimer.unref();
  }

  const handleRequest = (request, response) => {
    if (request.headers.host !== `127.0.0.1:${activePort}`) {
      response.writeHead(403).end('Host not allowed');
      return;
    }
    let url;
    try { url = new URL(request.url, `http://127.0.0.1:${activePort}`); } catch { response.writeHead(400).end(); return; }
    if (url.pathname === '/api/__ping') { lastPing = Date.now(); response.writeHead(200).end('ok'); return; }
    if (url.pathname.startsWith('/api/')) return handleApi(request, response, url);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    const sendContent = (name, content, cacheControl = 'no-store') => {
      const type = path.extname(name).toLowerCase();
      response.writeHead(200, { 'Content-Type': mime[type] || 'application/octet-stream', 'Content-Length': Buffer.byteLength(content), 'Cache-Control': cacheControl, 'X-Content-Type-Options': 'nosniff', ...fontAccess(type), ...svgSandbox(type) });
      response.end(request.method === 'HEAD' ? undefined : content);
    };

    let relative;
    try {
      relative = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    } catch {
      response.writeHead(400).end();
      return;
    }
    const segments = relative.split('/');
    if (segments.some((part) => part.startsWith('.proposal-') || part === '.cnv-workspace.json')) { response.writeHead(403).end(); return; }
    if (segments.some((segment) => segment === '..' || segment.startsWith('.') || segment.includes('\\') || segment.includes('\0'))) {
      response.writeHead(403).end();
      return;
    }
    if (segments[0] === '__thumb') {
      if (segments[1] !== 'module' || segments.length !== 3) {
        response.writeHead(404).end('Not found');
        return;
      }
      try {
        const html = renderModuleThumbWrapper(segments[2]);
        sendContent('index.html', html, 'no-store');
      } catch (error) {
        response.writeHead(error instanceof library.UserError ? error.status : 500).end('Not found');
      }
      return;
    }
    // Gói đang nhập: file của gói lấy từ bộ nhớ, phần dùng chung (master, _shared) lấy từ thư viện.
    if (segments[0] === 'nhap') {
      if (!pending || pending.token !== segments[1]) { response.writeHead(404).end('Not found'); return; }
      segments.splice(0, 2);
      if (/^library\/(sections|loyalty-flows)\/moi\//.test(segments.join('/'))) {
        const name = segments.slice(3).join('/');
        const content = pending.result.files.get(name);
        if (!content) { response.writeHead(404).end('Not found'); return; }
        sendContent(name, segments[1] === 'sections' && name === pending.result.html ? proposals.attachBridge(content.toString('utf8'), '/master') : content);
        return;
      }
    }
    if (segments[0] === 'feature-import') {
      try {
        const name = segments.slice(2).join('/') || 'index.html';
        const content = miniFeatures.previewPending(root, segments[1], name);
        if (content === null) response.writeHead(404).end('Not found'); else sendContent(name, content);
      } catch (error) { response.writeHead(error.status || 500).end(error.status ? error.message : 'Không dựng được gói xem thử.'); }
      return;
    }
    // Báo giá đang làm trong Quote Builder: dựng tại chỗ từ bản nháp mới nhất.
    if (segments[0] === 'bao-gia') {
      try {
        const name = segments.slice(2).join('/') || 'index.html', content = quoteBuilder.previewFile(root, segments[1], name);
        if (content === null) response.writeHead(404).end('Not found'); else sendContent(name, content);
      } catch (error) { response.writeHead(error.status || 500, { 'Content-Type': 'text/plain; charset=utf-8' }).end(error.status ? error.message : 'Không dựng được báo giá này.'); }
      return;
    }
    // Xem trước riêng 1 tính năng trong thư viện SAB: dựng khách mẫu chỉ gồm tính năng đó.
    if (segments[0] === 'tinh-nang') {
      try {
        const version = segments[2] === 'versions' ? segments[3] : undefined;
        const name = segments.slice(version ? 4 : 2).join('/') || 'index.html', content = miniApps.previewFeature(root, segments[1], name, version);
        if (content === null) response.writeHead(404).end('Not found'); else sendContent(name, content);
      } catch (error) { response.writeHead(error.status || 500, { 'Content-Type': 'text/plain; charset=utf-8' }).end(error.status ? error.message : 'Không dựng được tính năng này.'); }
      return;
    }
    // App mẫu (khu demo/): xem thử trước khi chọn làm khuôn cho dự án mới.
    if (segments[0] === 'mau') {
      try {
        const name = segments.slice(2).join('/') || 'index.html', content = miniApps.previewTemplate(root, segments[1], name);
        if (content === null) response.writeHead(404).end('Not found'); else sendContent(name, content);
      } catch (error) { response.writeHead(error.status || 500, { 'Content-Type': 'text/plain; charset=utf-8' }).end(error.status ? error.message : 'Không ghép được app mẫu này.'); }
      return;
    }
    // Mini App đang làm: ghép tại chỗ từ hồ sơ khách mới nhất.
    if (segments[0] === 'mini') {
      try {
        const name = segments.slice(2).join('/') || 'index.html', content = miniApps.previewFile(root, segments[1], name);
        if (content === null) response.writeHead(404).end('Not found'); else sendContent(name, content);
      } catch (error) { response.writeHead(error.status || 500, { 'Content-Type': 'text/plain; charset=utf-8' }).end(error.status ? error.message : 'Không ghép được Mini App này.'); }
      return;
    }
    // Xem trước proposal đang làm: trang chính dựng tại chỗ, khung lấy bản mới nhất.
    if (segments[0] === 'xem') {
      try {
        const proposal = proposals.load(root, segments[1]);
        if (!segments[2]) { sendContent('index.html', proposals.renderIndex(root, proposal)); return; }
      } catch (error) { response.writeHead(error.status || 500).end('Not found'); return; }
      const rest = segments.slice(2);
      const real = rest[0] !== 'master' ? ['output', segments[1], ...rest] : rest[1] === 'shared' ? ['library', 'sections', '_shared', ...rest.slice(2)] : rest;
      segments.splice(0, segments.length, ...real);
    }
    const file = workspace.file(root, ...segments, relative.endsWith('/') ? 'index.html' : '');
    const resolved = path.resolve(file || workspace.file(root, 'master', 'template.html'));
    if (!workspace.canServe(root, resolved, ...segments)) {
      response.writeHead(403).end();
      return;
    }

    fs.stat(resolved, (error, stat) => {
      const target = !error && stat.isDirectory() ? path.join(resolved, 'index.html') : resolved;
      fs.stat(target, (targetError, targetStat) => {
        if (targetError || !targetStat.isFile()) {
          response.writeHead(404).end('Not found');
          return;
        }
        const real = fs.realpathSync(target);
        if (!workspace.canServe(root, real, ...segments)) {
          response.writeHead(403).end('Forbidden');
          return;
        }
        // Xem riêng một section trong thư viện: gắn cầu nối giống như khi nằm trong proposal.
        if (/^library\/sections\/[^_][^/]*\/[^/]+\.html$/.test(segments.join('/'))) {
          sendContent(target, proposals.attachBridge(fs.readFileSync(target, 'utf8'), '/master'));
          return;
        }
        const ext = path.extname(target).toLowerCase();
        response.writeHead(200, {
          ...fontAccess(ext),
          ...svgSandbox(ext),
          'Content-Type': mime[ext] || 'application/octet-stream',
          'Content-Length': targetStat.size,
          'Cache-Control': assetCacheControl(segments, ext),
          'X-Content-Type-Options': 'nosniff',
        });
        if (request.method === 'HEAD') response.end();
        else fs.createReadStream(target).pipe(response);
      });
    });
  };

  const server = http.createServer(handleRequest);

  server.on('close', () => {
    if (idleTimer) {
      clearInterval(idleTimer);
      idleTimer = null;
    }
  });

  return {
    server,
    handleRequest,
    setActivePort: (nextPort) => { activePort = nextPort; },
    getActivePort: () => activePort,
    invalidateStateCache,
    getStateBuildCount: () => stateBuildCount,
    hasIdleTimer: () => Boolean(idleTimer),
  };
}

function startServer(options = {}) {
  const embedded = Boolean(options.embedded || process.env.CNV_BUILDER_EMBEDDED === '1');
  const noAutoOpen = Boolean(options.noAutoOpen || embedded || process.env.CNV_BUILDER_NO_AUTO_OPEN === '1' || process.env.CNV_BUILDER_NO_OPEN === '1');
  const requestedPort = options.port !== undefined ? Number(options.port) : Number(process.env.CNV_BUILDER_PORT || 8765);
  const minPort = embedded || options.port !== undefined ? 0 : 1;
  if (!Number.isInteger(requestedPort) || requestedPort < minPort || requestedPort > 65535) {
    throw new Error('CNV_BUILDER_PORT phải là cổng từ 1 đến 65535.');
  }
  const app = createServer({ ...options, embedded, port: requestedPort });
  const { server } = app;

  return new Promise((resolve, reject) => {
    const tryListen = (targetPort, allowFallback) => {
      const onError = (error) => {
        server.removeListener('listening', onListening);
        if (allowFallback && error.code === 'EADDRINUSE' && targetPort !== 0) {
          tryListen(0, false);
          return;
        }
        reject(error);
      };
      const onListening = () => {
        server.removeListener('error', onError);
        const actualPort = server.address().port;
        app.setActivePort(actualPort);
        const url = `http://127.0.0.1:${actualPort}/proposal-builder/`;
        process.stdout.write(`Builder dang chay tai ${url}\nDong cua so nay de dung Builder.\n`);
        if (!noAutoOpen) autoOpenBrowser(url);
        resolve({
          port: actualPort,
          url,
          server,
          handleRequest: app.handleRequest,
          close: () => new Promise((done) => server.close(() => done())),
          invalidateStateCache: app.invalidateStateCache,
          getStateBuildCount: app.getStateBuildCount,
          hasIdleTimer: app.hasIdleTimer,
        });
      };
      server.once('error', onError);
      server.once('listening', onListening);
      server.listen(targetPort, '127.0.0.1');
    };
    tryListen(requestedPort, embedded);
  });
}

if (require.main === module) {
  startServer().catch((error) => {
    const fallbackPort = process.env.CNV_BUILDER_PORT || 8765;
    process.stderr.write(`Khong khoi dong duoc Builder: ${error.message}. Kiem tra cong ${fallbackPort} co dang duoc su dung khong.\n`);
    process.exitCode = 1;
  });
}

module.exports = { createServer, startServer, openOnComputer, assetCacheControl };
