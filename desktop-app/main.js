'use strict';
// Bọc Proposal Builder (web app Node.js có sẵn) thành app macOS.
// - Dữ liệu hệ thống (code, khung mặc định, font, tông màu) nằm trong gói app, thay mới mỗi lần cập nhật.
// - Dữ liệu khách (proposal, module thêm vào thư viện, Mini App của khách) nằm ở thư mục workspace người dùng tự chọn,
//   ngoài gói app, không bị đụng tới khi cập nhật. Xem proposal-builder/workspace.cjs.
const { app, BrowserWindow, dialog, shell } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const https = require('node:https');

const PORT = 8765;
const REPO = 'Gofibo/MASTER-TEMP'; // Dùng để kiểm tra bản mới qua GitHub Releases.
const SYSTEM = app.isPackaged ? path.join(process.resourcesPath, 'app') : path.resolve(__dirname, '..');
const PREFS = path.join(app.getPath('userData'), 'workspace.json');

function readPrefs() {
  try { return JSON.parse(fs.readFileSync(PREFS, 'utf8')); } catch { return null; }
}
function writePrefs(data) {
  fs.mkdirSync(path.dirname(PREFS), { recursive: true });
  fs.writeFileSync(PREFS, JSON.stringify(data, null, 2));
}

// Lần đầu mở app: hỏi (hoặc tạo) thư mục dữ liệu, tách khỏi gói app.
async function ensureWorkspace() {
  const saved = readPrefs();
  if (saved?.workspace && fs.existsSync(path.join(saved.workspace, 'workspace.json'))) return saved.workspace;
  const { filePaths, canceled } = await dialog.showOpenDialog({
    title: 'Chọn thư mục lưu dữ liệu',
    message: 'Chọn (hoặc tạo mới) thư mục lưu proposal, thư viện module và dữ liệu khách. Thư mục này tách riêng khỏi app — cập nhật app sau này không đụng tới.',
    defaultPath: path.join(app.getPath('documents'), 'CNV-Workspace'),
    buttonLabel: 'Dùng thư mục này',
    properties: ['openDirectory', 'createDirectory'],
  });
  if (canceled || !filePaths[0]) { app.quit(); return null; }
  const target = filePaths[0];
  if (!fs.existsSync(path.join(target, 'workspace.json'))) {
    if (fs.readdirSync(target).length) {
      const { response } = await dialog.showMessageBox({
        type: 'warning', buttons: ['Chọn thư mục khác', 'Hủy'], defaultId: 0, cancelId: 1,
        message: 'Thư mục này chưa trống', detail: 'Hãy chọn một thư mục trống hoặc chưa tồn tại để tạo dữ liệu mới.',
      });
      void response; app.quit(); return null;
    }
    fs.rmdirSync(target); // migrate() tự tạo thư mục đích, không được có sẵn (dù trống).
    const { migrate } = require(path.join(SYSTEM, 'proposal-builder', 'migrate-workspace.cjs'));
    migrate(SYSTEM, target);
  }
  writePrefs({ workspace: target });
  return target;
}

function startServer(workspaceDir) {
  process.env.CNV_WORKSPACE_DIR = workspaceDir;
  process.env.CNV_BUILDER_PORT = String(PORT);
  process.env.CNV_BUILDER_NO_OPEN = '1';
  require(path.join(SYSTEM, 'proposal-builder', 'server.js'));
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1024, minHeight: 700,
    title: 'CNV Proposal Builder',
    webPreferences: { contextIsolation: true, nodeIntegration: false },
  });
  win.loadURL(`http://127.0.0.1:${PORT}/proposal-builder/`);
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  checkForUpdate(win);
}

// So version đang chạy với bản mới nhất trên GitHub Releases. Không tự thay app (bỏ qua chữ ký Apple
// thì macOS không cho tự thay ngầm) — chỉ báo và dẫn tới trang tải về.
function checkForUpdate(win) {
  const request = https.get({
    hostname: 'api.github.com', path: `/repos/${REPO}/releases/latest`,
    headers: { 'User-Agent': 'cnv-proposal-desktop', Accept: 'application/vnd.github+json' },
  }, (response) => {
    let body = '';
    response.on('data', (chunk) => { body += chunk; });
    response.on('end', () => {
      if (response.statusCode !== 200) return;
      try {
        const release = JSON.parse(body);
        const latest = String(release.tag_name || '').replace(/^v/, '');
        const running=app.getVersion(), left=latest.split('-')[0].split('.').map(Number), right=running.split('-')[0].split('.').map(Number);
        const newer=left.some((part,index)=>part>right[index]&&left.slice(0,index).every((value,i)=>value===right[i]));
        const stableUpgrade=latest.split('-')[0]===running.split('-')[0]&&running.includes('-')&&!latest.includes('-');
        if (latest && (newer||stableUpgrade)) showBanner(win, latest, release.html_url);
      } catch { /* Không kiểm tra được thì thôi, không chặn người dùng dùng app. */ }
    });
  });
  request.on('error', () => {}); // Không mạng cũng phải mở được app bình thường.
  request.end();
}
function showBanner(win, version, url) {
  win.webContents.once('dom-ready', () => {
    win.webContents.executeJavaScript(`(() => {
      const bar = document.createElement('p');
      bar.className = 'stale';
      bar.setAttribute('role', 'status');
      bar.innerHTML = 'Đã có bản ${version}. <a href="#" id="cnv-update-link" style="color:inherit;text-decoration:underline">Mở trang tải về</a>';
      document.body.prepend(bar);
      bar.querySelector('#cnv-update-link').addEventListener('click', (event) => { event.preventDefault(); window.open(${JSON.stringify(url)}, '_blank'); });
    })();`).catch(() => {});
  });
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const [win] = BrowserWindow.getAllWindows();
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });
  app.whenReady().then(async () => {
    const workspaceDir = await ensureWorkspace();
    if (!workspaceDir) return;
    startServer(workspaceDir);
    createWindow();
    app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  });
  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
}
