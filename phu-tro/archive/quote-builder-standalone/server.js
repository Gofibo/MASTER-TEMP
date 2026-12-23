'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const workspace = require('../proposal-builder/workspace.cjs');
const { spawn } = require('node:child_process');
const engine = require('./quote-engine.cjs');
const store = require('./store.cjs');

const root = workspace.fromEnvironment(path.resolve(__dirname, '..'));
const port = Number(process.env.CNV_QUOTE_PORT || 8766);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('CNV_QUOTE_PORT phải là cổng từ 1 đến 65535.');
const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
};
const MAX_BODY = 2 * 1024 * 1024;

function withTotals(quote, slug) {
  return {
    slug,
    quote,
    phaseTotals: quote.phases.map((phase) => engine.phaseTotal(phase)),
    totals: engine.quoteTotal(quote),
  };
}

function mutate(slug, fn) {
  const quote = store.loadQuote(root, slug);
  const updated = fn(quote) || quote;
  store.saveQuote(root, slug, updated);
  return withTotals(updated, slug);
}

const modulesArray = () => [...engine.loadModules(root).values()];

const reads = {
  modules: () => modulesArray(),
  clients: () => store.listClients(root),
  quote: (query) => withTotals(store.loadQuote(root, query.get('slug')), query.get('slug')),
};

const writes = {
  create: (input) => { const { slug, quote } = store.createQuote(root, input.customerName); return withTotals(quote, slug); },
  'add-phase': (input) => mutate(input.slug, (q) => engine.addPhase(q, input.name)),
  'rename-phase': (input) => mutate(input.slug, (q) => { q.phases[input.phaseIndex].name = String(input.name || '').trim() || q.phases[input.phaseIndex].name; return q; }),
  'set-customer-name': (input) => mutate(input.slug, (q) => { q.customerName = String(input.customerName || '').trim() || q.customerName; return q; }),
  'set-quote-date': (input) => mutate(input.slug, (q) => { q.quoteDate = String(input.quoteDate || q.quoteDate); return q; }),
  'add-module': (input) => mutate(input.slug, (q) => engine.addModuleToPhase(q, input.phaseIndex, engine.loadModules(root), input.moduleId, input.cycleKey)),
  'remove-module': (input) => mutate(input.slug, (q) => engine.removeModuleFromPhase(q, input.phaseIndex, input.moduleId)),
  'override-price': (input) => mutate(input.slug, (q) => {
    const item = q.phases[input.phaseIndex]?.items.find((entry) => entry.moduleId === input.moduleId);
    if (!item) throw new engine.UserError('Không tìm thấy dòng này.');
    const price = Number(input.price);
    if (!Number.isFinite(price)) throw new engine.UserError('Giá phải là một số.');
    item.price = price;
    item.confirm = false;
    return q;
  }),
  'set-gift-flag': (input) => mutate(input.slug, (q) => engine.setGiftFlag(q, input.phaseIndex, input.moduleId, input.gift, input.giftNote)),
  'add-custom-line': (input) => mutate(input.slug, (q) => engine.addCustomLine(q, input.phaseIndex, input.name, Number(input.price), input.note)),
  'remove-custom-line': (input) => mutate(input.slug, (q) => engine.removeCustomLine(q, input.phaseIndex, input.lineIndex)),
  'set-operations': (input) => mutate(input.slug, (q) => engine.setOperations(q, engine.loadModules(root), input.moduleId, input.months)),
  'set-gift-bundle': (input) => mutate(input.slug, (q) => engine.setGiftBundle(q, engine.loadModules(root), input.moduleId, input.month, input.year)),
};

function handleApi(request, response, url) {
  const send = (status, data) => response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }).end(JSON.stringify(data));
  const run = (action, input) => {
    try { send(200, action(input)); } catch (error) {
      if (error instanceof engine.UserError) return send(400, { error: error.message });
      console.error(error);
      send(500, { error: 'Không làm được việc này. Xem cửa sổ đang chạy Quote Builder để biết chi tiết.' });
    }
  };
  const name = url.pathname.slice('/api/'.length);
  if (request.method === 'GET' && Object.hasOwn(reads, name)) return run(reads[name], url.searchParams);
  if (request.method !== 'POST' || !Object.hasOwn(writes, name)) return send(404, { error: 'Không có chức năng này.' });
  if (request.headers.origin !== `http://127.0.0.1:${port}`) return send(403, { error: 'Yêu cầu không được phép.' });
  let size = 0, chunks = [];
  request.on('data', (chunk) => { size += chunk.length; if (size > MAX_BODY) chunks = []; else chunks.push(chunk); });
  request.on('end', () => {
    if (size > MAX_BODY) return send(413, { error: 'Dữ liệu gửi lên quá lớn.' });
    let input;
    try { input = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}'); } catch { return send(400, { error: 'Dữ liệu gửi lên bị lỗi.' }); }
    run(writes[name], input);
  });
}

let lastPing = null;
setInterval(() => { if (lastPing !== null && Date.now() - lastPing > 300000) process.exit(0); }, 15000).unref();

const server = http.createServer((request, response) => {
  if (request.headers.host !== `127.0.0.1:${port}`) { response.writeHead(403).end('Host not allowed'); return; }
  let url;
  try { url = new URL(request.url, `http://127.0.0.1:${port}`); } catch { response.writeHead(400).end(); return; }
  if (url.pathname === '/api/__ping') { lastPing = Date.now(); response.writeHead(200).end('ok'); return; }
  if (url.pathname.startsWith('/api/')) return handleApi(request, response, url);
  if (request.method !== 'GET' && request.method !== 'HEAD') { response.writeHead(405, { Allow: 'GET, HEAD' }).end(); return; }

  let relative;
  try { relative = decodeURIComponent(url.pathname).replace(/^\/+/, ''); } catch { response.writeHead(400).end(); return; }
  const segments = relative.split('/');
  if (segments.some((segment) => segment === '..' || segment.startsWith('.') || segment.includes('\\') || segment.includes('\0'))) {
    response.writeHead(403).end();
    return;
  }
  const file = workspace.file(root, ...segments, relative.endsWith('/') || relative === '' ? 'index.html' : '');
  const resolved = path.resolve(file || workspace.file(root, 'quote-builder', 'index.html'));
  if (!workspace.canServe(root, resolved, ...segments)) { response.writeHead(403).end(); return; }

  fs.stat(resolved, (error, stat) => {
    const target = !error && stat.isDirectory() ? path.join(resolved, 'index.html') : resolved;
    fs.stat(target, (targetError, targetStat) => {
      if (targetError || !targetStat.isFile()) { response.writeHead(404).end('Not found'); return; }
      const real = fs.realpathSync(target);
      if (!workspace.canServe(root, real, ...segments)) { response.writeHead(403).end('Forbidden'); return; }
      response.writeHead(200, {
        'Content-Type': mime[path.extname(target).toLowerCase()] || 'application/octet-stream',
        'Content-Length': targetStat.size,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      });
      if (request.method === 'HEAD') response.end(); else fs.createReadStream(target).pipe(response);
    });
  });
});

server.listen(port, '127.0.0.1', () => {
  const url = `http://127.0.0.1:${server.address().port}/quote-builder/`;
  process.stdout.write(`Quote Builder dang chay tai ${url}\nDong cua so nay de dung.\n`);
  if (process.platform === 'darwin' && process.env.CNV_BUILDER_NO_OPEN !== '1') {
    const opener = spawn('open', [url], { detached: true, stdio: 'ignore' });
    opener.on('error', () => process.stdout.write(`Khong tu mo duoc trinh duyet. Hay mo ${url}\n`));
    opener.unref();
  }
});

server.on('error', (error) => {
  process.stderr.write(`Khong khoi dong duoc Quote Builder: ${error.message}. Kiem tra cong ${port} co dang duoc su dung khong.\n`);
  process.exitCode = 1;
});
