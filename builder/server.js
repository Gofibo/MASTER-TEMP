
'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const host = '127.0.0.1';
const port = 8765;

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4'
};

function scan(folder) {
  return fs
    .readdirSync(path.join(root, folder), {
      withFileTypes: true
    })
    .filter(e =>
      e.isDirectory() &&
      !e.name.startsWith('_') &&
      !e.name.startsWith('.')
    )
    .map(e => `${folder}/${e.name}/metadata.json`)
    .filter(p => fs.existsSync(path.join(root, p)))
    .sort();
}

function catalog() {
  const sections = scan('library/sections');

  const order = [
    'overview',
    'mini-app',
    'loyalty',
    'pos',
    'cdp',
    'crm'
  ];

  const rank = p => {
    const i = order.indexOf(p.split('/')[2]);
    return i < 0 ? 999 : i;
  };

  sections.sort(
    (a, b) => rank(a) - rank(b) || a.localeCompare(b)
  );

  return {
    sections,
    flows: scan('library/loyalty-flows'),
    source: 'filesystem'
  };
}

const server = http.createServer((req, res) => {

  const send = (
    status,
    body,
    type = 'text/plain; charset=utf-8'
  ) => {
    res.writeHead(status, {
      'Content-Type': type,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    });

    res.end(req.method === 'HEAD' ? undefined : body);
  };

  try {
    if (req.headers.host !== `${host}:${port}`) {
      return send(403, 'Host not allowed');
    }

    if (!['GET', 'HEAD'].includes(req.method)) {
      return send(405, 'Method not allowed');
    }

    const url = new URL(
      req.url,
      `http://${host}:${port}`
    );

    if (url.pathname === '/builder/catalog.json') {
      return send(
        200,
        JSON.stringify(catalog()),
        mime['.json']
      );
    }

    const parts = decodeURIComponent(url.pathname)
      .split('/')
      .filter(Boolean);

    if (
      parts.some(p =>
        p.startsWith('.') ||
        p.includes('\\') ||
        p.includes('\0')
      )
    ) {
      return send(403, 'Forbidden');
    }

    let target = path.resolve(root, ...parts);

    if (!fs.existsSync(target)) {
      return send(404, 'Not found');
    }

    if (fs.statSync(target).isDirectory()) {
      target = path.join(target, 'index.html');
    }

    if (!fs.existsSync(target)) {
      return send(404, 'Not found');
    }

    const real = fs.realpathSync(target);

    if (
      !real.startsWith(root + path.sep) ||
      !fs.statSync(real).isFile()
    ) {
      return send(403, 'Forbidden');
    }

    const type = mime[
      path.extname(real).toLowerCase()
    ];

    if (!type) {
      return send(403, 'Unsupported file type');
    }

    send(200, fs.readFileSync(real), type);

  } catch (e) {
    send(500, 'Local server error: ' + e.message);
  }
});

server.on('error', e => {
  console.error(
    e.code === 'EADDRINUSE'
      ? 'Cổng 8765 đang được sử dụng. Hãy đóng Builder cũ.'
      : e.message
  );

  process.exitCode = 1;
});

server.listen(port, host, () => {
  console.log(
    `Builder: http://${host}:${port}/builder/`
  );
});
