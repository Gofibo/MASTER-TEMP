
'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { buildProposal, BuildError } = require('./build-proposal.cjs');
const { importLibrary, ImportError } = require('./import-library.cjs');
const { readGroups, readTags, saveTags } = require('./automation-tags.cjs');

const root = path.resolve(__dirname, '..');
const library = path.join(root, 'library');
const port = Number(process.env.CNV_BUILDER_PORT || 8765);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('CNV_BUILDER_PORT phải là cổng từ 1 đến 65535.');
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

function metadataPaths(folder, recursive = false) {
  if (!fs.existsSync(folder)) return [];
  const found = [];
  for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
    const directory = path.join(folder, entry.name);
    const metadata = path.join(directory, 'metadata.json');
    if (fs.existsSync(metadata)) found.push(path.relative(root, metadata).split(path.sep).join('/'));
    if (recursive) found.push(...metadataPaths(directory, true));
  }
  return found.sort((a, b) => a.localeCompare(b));
}

const server = http.createServer((request, response) => {
  if (request.headers.host !== `127.0.0.1:${port}`) {
    response.writeHead(403).end('Host not allowed');
    return;
  }
  // Ghi vào thư viện: nhập module mới hoặc gắn thẻ cho luồng.
  const libraryActions = { '/__builder/import-library': importLibrary, '/__builder/flow-tags': saveTags };
  const libraryAction = libraryActions[request.url?.split('?')[0]];
  if (libraryAction) {
    const origin = `http://127.0.0.1:${port}`;
    const send = (status, data) => response.writeHead(status, {'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}).end(JSON.stringify(data));
    if (request.method !== 'POST') return send(405,{error:'Chỉ hỗ trợ POST.'});
    if (request.headers.origin !== origin || !String(request.headers['content-type'] || '').toLowerCase().startsWith('application/json')) return send(403,{error:'Yêu cầu không được phép.'});
    let size = 0, chunks = [], tooLarge = false;
    request.on('data', chunk => { if (tooLarge) return; size += chunk.length; if(size > 60*1024*1024){tooLarge=true;chunks=[];} else chunks.push(chunk); });
    request.on('end', () => {
      if (tooLarge) return send(413,{error:'Package vượt giới hạn upload.'});
      try { send(201,libraryAction(root,JSON.parse(Buffer.concat(chunks).toString('utf8')))); }
      catch(error) { const status = error instanceof ImportError ? error.status : error instanceof SyntaxError ? 400 : 500; if(status===500) console.error(error); send(status,{error:status===500?'Không lưu được. Xem cửa sổ đang chạy Builder.':error.message}); }
    });
    return;
  }

  if (request.url?.split('?')[0] === '/__builder/build') {
    const origin = `http://127.0.0.1:${port}`;
    if (request.method !== 'POST') return response.writeHead(405, {Allow: 'POST'}).end();
    if ((request.headers.origin && request.headers.origin !== origin) ||
        !String(request.headers['content-type'] || '').toLowerCase().startsWith('application/json')) {
      return response.writeHead(403).end('Build request not allowed');
    }
    let body = '';
    let tooLarge = false;
    request.setEncoding('utf8');
    request.on('data', chunk => {
      if (tooLarge) return;
      body += chunk;
      if (body.length > 1024 * 1024) { tooLarge = true; body = ''; }
    });
    request.on('end', () => {
      if (tooLarge) return response.writeHead(413).end('Build request too large');
      try {
        const result = buildProposal(JSON.parse(body));
        response.writeHead(201, {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store'});
        response.end(JSON.stringify(result));
      } catch (error) {
        const status = error instanceof BuildError ? error.status : error instanceof SyntaxError ? 400 : 500;
        response.writeHead(status, {'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store'});
        response.end(JSON.stringify({error: status === 500 ? 'Build thất bại. Kiểm tra source và thử lại.' : error.message}));
        if (status === 500) process.stderr.write(`Build failed: ${error.stack}\n`);
      }
    });
    return;
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  if (request.url?.split('?')[0] === '/__builder/catalog') {
    try {
      const body = JSON.stringify({
        sections: metadataPaths(path.join(library, 'sections')),
        flows: metadataPaths(path.join(library, 'loyalty-flows'), true),
        tags: readTags(root),
        groups: readGroups(root),
        source: 'filesystem',
      });
      response.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(body),
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      });
      response.end(request.method === 'HEAD' ? undefined : body);
    } catch (error) {
      response.writeHead(500).end(`Library scan failed: ${error.message}`);
    }
    return;
  }

  let relative;
  try {
    relative = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname).replace(/^\/+/, '');
  } catch {
    response.writeHead(400).end();
    return;
  }
  const segments = relative.split('/');
  if (segments.some((segment) => segment === '..' || segment.startsWith('.') || segment.includes('\\') || segment.includes('\0'))) {
    response.writeHead(403).end();
    return;
  }
  const file = path.join(root, ...segments, relative.endsWith('/') ? 'index.html' : '');
  const resolved = path.resolve(file || path.join(root, 'index.html'));
  if (resolved !== root && !resolved.startsWith(root + path.sep)) {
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
      if (real !== root && !real.startsWith(root + path.sep)) {
        response.writeHead(403).end('Forbidden');
        return;
      }
      response.writeHead(200, {
        'Content-Type': mime[path.extname(target).toLowerCase()] || 'application/octet-stream',
        'Content-Length': targetStat.size,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      });
      if (request.method === 'HEAD') response.end();
      else fs.createReadStream(target).pipe(response);
    });
  });
});

server.listen(port, '127.0.0.1', () => {
  const url = `http://127.0.0.1:${server.address().port}/proposal-builder/`;
  process.stdout.write(`Builder dang chay tai ${url}\nDong cua so nay de dung Builder.\n`);
  if (process.platform === 'darwin' && process.env.CNV_BUILDER_NO_OPEN !== '1') {
    const opener = spawn('open', [url], { detached: true, stdio: 'ignore' });
    opener.on('error', () => process.stdout.write(`Khong tu mo duoc trinh duyet. Hay mo ${url}\n`));
    opener.unref();
  }
  if (process.platform === 'win32' && process.env.CNV_BUILDER_NO_OPEN !== '1') {
    const opener = spawn('rundll32.exe', ['url.dll,FileProtocolHandler', url], {
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
    });
    opener.on('error', () => process.stdout.write(`Khong tu mo duoc trinh duyet. Hay mo ${url}\n`));
    opener.unref();
  }
});

server.on('error', (error) => {
  process.stderr.write(`Khong khoi dong duoc Builder: ${error.message}. Kiem tra cong ${port} co dang duoc su dung khong.\n`);
  process.exitCode = 1;
});
