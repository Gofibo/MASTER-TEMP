'use strict';
// CHỤP ẢNH bằng trình duyệt thật (Chromium của Playwright hoặc CHROME_PATH), kèm dò tràn ngang và lỗi trang.
//   node mini-app-builder/tools/shots.cjs <index.html> <thư mục ảnh> [rộng] [tính năng[:nút>nút]] ...
// Ví dụ bước: "products", "products>Chia sẻ" (mở Sản phẩm rồi bấm nút có chữ hoặc nhãn đó).
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');

function browserPath() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const cache = path.join(os.homedir(), 'Library/Caches/ms-playwright');
  const found = fs.existsSync(cache) ? fs.readdirSync(cache).filter((name) => name.startsWith('chromium_headless_shell')).flatMap((name) => fs.readdirSync(path.join(cache, name)).map((sub) => path.join(cache, name, sub, 'chrome-headless-shell'))).filter(fs.existsSync) : [];
  if (!found.length) throw new Error('Chưa có trình duyệt để chụp. Đặt CHROME_PATH trỏ tới Chrome.');
  return found.pop();
}

async function openBrowser() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'sab-'));
  const child = spawn(browserPath(), ['--remote-debugging-port=0', `--user-data-dir=${profile}`, '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const address = await new Promise((done, fail) => { let text = ''; child.stderr.on('data', (part) => { text += part; const match = text.match(/ws:\/\/\S+/); if (match) done(match[0]); }); child.on('exit', () => fail(new Error('Trình duyệt không mở được.'))); });
  const socket = new WebSocket(address), waiting = new Map(), listeners = [];
  await new Promise((done) => socket.addEventListener('open', done));
  let count = 0;
  socket.addEventListener('message', ({ data }) => { const message = JSON.parse(data); if (message.id) { const { done, fail } = waiting.get(message.id); waiting.delete(message.id); message.error ? fail(new Error(message.error.message)) : done(message.result); } else listeners.forEach((listen) => listen(message)); });
  const send = (method, params = {}, sessionId) => new Promise((done, fail) => { waiting.set(++count, { done, fail }); socket.send(JSON.stringify({ id: count, method, params, sessionId })); });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const call = (method, params) => send(method, params, sessionId), problems = [];
  listeners.push(({ method, params }) => { if (method === 'Runtime.exceptionThrown') problems.push(params.exceptionDetails.exception?.description || params.exceptionDetails.text); if (method === 'Log.entryAdded' && params.entry.level === 'error') problems.push(params.entry.text); });
  for (const domain of ['Page', 'Runtime', 'Log']) await call(`${domain}.enable`);
  const run = async (expression) => { const { result, exceptionDetails } = await call('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (exceptionDetails) throw new Error(exceptionDetails.exception?.description || exceptionDetails.text); return result.value; };
  return { call, run, problems,
    async go(file, width, height) {
      await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 768 });
      const loaded = new Promise((done) => listeners.push(({ method }) => method === 'Page.loadEventFired' && done()));
      await call('Page.navigate', { url: `file://${path.resolve(file)}` });
      await loaded; await run('document.fonts.ready.then(() => new Promise((done) => setTimeout(done, 1100)))');
    },
    async shot(file, selector) {
      // Mở cửa sổ cao bằng cả trang rồi mới chụp; chụp vượt cửa sổ làm mất vài khối.
      const [width, height] = await run('[innerWidth, document.documentElement.scrollHeight]');
      await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 768 });
      await run('new Promise((done) => requestAnimationFrame(() => setTimeout(done, 200)))');
      const clip = selector && await run(`(() => { const box = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return { x: box.x + scrollX, y: box.y + scrollY, width: box.width, height: box.height, scale: 1 }; })()`);
      const { data } = await call('Page.captureScreenshot', { format: 'png', ...(clip ? { clip } : {}) });
      fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, Buffer.from(data, 'base64'));
    },
    close() { socket.close(); child.removeAllListeners('exit'); child.kill(); fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 }); } };
}

// Bấm thật trong trang. Bước đầu chọn mục bên ngoài điện thoại, các bước sau bấm nút trong điện thoại.
const press = (text) => `(() => { const visible = [...document.querySelectorAll('#screen button')].filter((button) => { const box = button.getBoundingClientRect(); if (!box.width) return false; button.scrollIntoView({ block: 'center' }); const now = button.getBoundingClientRect(), top = document.elementFromPoint(now.x + now.width / 2, now.y + now.height / 2); return !top || button.contains(top); }); const want = ${JSON.stringify(text)}; const name = (button) => (button.getAttribute('aria-label') || button.innerText).trim(); const target = visible.find((button) => name(button) === want) || visible.find((button) => name(button).includes(want)); if (!target) throw new Error('Không thấy nút: ' + want); target.click(); })()`;
const overflow = `[...document.querySelectorAll('#screen *')].filter((node) => { const box = node.getBoundingClientRect(), frame = document.querySelector('#screen').getBoundingClientRect(); return box.width && (box.right > frame.right + 1 || box.left < frame.left - 1) && !node.closest('.chips,.bk-days,svg,.pr-zoom,.pr-gal'); }).map((node) => node.className || node.tagName).slice(0, 5)`;

module.exports = { openBrowser, press, overflow };

if (require.main === module) (async () => {
  const [page, folder, ...rest] = process.argv.slice(2);
  const width = /^\d+$/.test(rest[0]) ? Number(rest.shift()) : 1440;
  const browser = await openBrowser();
  try {
    for (const trail of rest.length ? rest : ['home']) {
      await browser.go(page, width, width < 768 ? 844 : 1000);
      const [id, ...steps] = trail.split('>');
      const unit = id.includes(':') ? id : `feature:${id}`;
      if (id !== 'home') await browser.run(`(document.querySelector('[data-unit="${unit.startsWith('feature:') ? unit : `feature:${unit}`}"]') || (() => { throw new Error('Không thấy mục ${id}') })()).click()`);
      for (const step of steps) await browser.run(press(step));
      await browser.run('new Promise((done) => setTimeout(done, 350))');
      const wide = await browser.run(overflow), pageWide = await browser.run('document.documentElement.scrollWidth > innerWidth');
      const name = `${trail.replace(/[^\p{L}\p{N}]+/gu, '-')}-${width}.png`;
      await browser.shot(path.join(folder, name), process.env.PHONE ? '.phone' : undefined);
      console.log(`${name}${wide.length ? `  TRÀN: ${wide.join(', ')}` : ''}${pageWide ? '  TRANG TRÀN NGANG' : ''}`);
    }
    if (browser.problems.length) { console.log('LỖI TRANG:', [...new Set(browser.problems)].join('\n')); process.exitCode = 1; }
  } finally { browser.close(); }
})().catch((error) => { console.error(error.message); process.exit(1); });
