// Tiện ích chung cho các script kiểm tra: tìm trình duyệt (Edge / Chrome, Windows / macOS / Linux),
// đọc index.html, chèn state / script.
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

// Thứ tự ưu tiên: biến môi trường EDGE (hoặc BROWSER_PATH) → Edge → Chrome → Chromium.
const CANDIDATES = [
  process.env.EDGE, process.env.BROWSER_PATH,
  // Windows
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  // macOS
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  // Linux
  '/usr/bin/microsoft-edge', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].filter(Boolean);

function edgePath() {
  const p = CANDIDATES.find(x => fs.existsSync(x));
  if (!p) throw new Error('Không tìm thấy Edge/Chrome – cài một trong hai hoặc đặt biến môi trường EDGE=<đường dẫn tới file chạy>');
  return p;
}

function readApp(srcDir) {
  const html = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf8');
  // Khóa sessionStorage của dự án: lấy từ load()  →  JSON.parse(sessionStorage.<key>)
  const m = html.match(/JSON\.parse\(sessionStorage\.(\w+)\)/);
  const key = process.env.KEY || (m && m[1]);
  if (!key) throw new Error('Không tìm thấy khóa sessionStorage trong index.html – đặt KEY=<khóa>');
  return { html, key };
}

const toUrl = p => 'file://' + (process.platform === 'win32' ? '/' : '') + path.resolve(p).replace(/\\/g, '/');
const baseHref = srcDir => toUrl(srcDir).replace(/\/?$/, '/');
const fileUrl = p => toUrl(p);
const tmpFile = name => path.join(os.tmpdir(), `zmd-${process.pid}-${name}`);

function runEdge(args) {
  return execFileSync(edgePath(), ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', ...args],
    { stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 }).toString();
}

module.exports = { readApp, baseHref, fileUrl, tmpFile, runEdge, edgePath };
