'use strict';
// Bọc GOFIBO Proposal Builder (web app Node.js có sẵn) thành app macOS.
// - Dữ liệu hệ thống (code, khung mặc định, font, tông màu) nằm trong gói app, thay mới mỗi lần cập nhật.
// - Dữ liệu khách (proposal, module thêm vào thư viện, Mini App của khách) nằm ở thư mục workspace người dùng tự chọn,
//   ngoài gói app, không bị đụng tới khi cập nhật. Xem proposal-builder/workspace.cjs.
const { app, BrowserWindow, dialog, shell, Menu, nativeImage } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const https = require('node:https');

if (process.platform === 'win32') {
  app.setAppUserModelId('vn.gofibo.proposal-builder');
}

const PORT = 8765;
const REPO = 'Gofibo/MASTER-TEMP'; // Dùng để kiểm tra bản mới qua GitHub Releases.
const SYSTEM = app.isPackaged ? path.join(process.resourcesPath, 'app') : path.resolve(__dirname, '..');
const PREFS = path.join(app.getPath('userData'), 'workspace.json');

let activePort = PORT;
let activeWorkspace = null;
let serverHandle = null;

function readPrefs() {
  try { return JSON.parse(fs.readFileSync(PREFS, 'utf8')); } catch { return null; }
}
function writePrefs(data) {
  fs.mkdirSync(path.dirname(PREFS), { recursive: true });
  fs.writeFileSync(PREFS, JSON.stringify(data, null, 2));
}

// Lần đầu mở app (hoặc khi người dùng chọn Đổi thư mục dữ liệu): hỏi hoặc tạo thư mục dữ liệu, tách khỏi gói app.
async function ensureWorkspace(forceChoose = false) {
  const saved = readPrefs();
  const workspaceMod = require(path.join(SYSTEM, 'proposal-builder', 'workspace.cjs'));
  if (!forceChoose && saved?.workspace && fs.existsSync(path.join(saved.workspace, 'workspace.json'))) {
    try {
      workspaceMod.open(SYSTEM, saved.workspace);
      return saved.workspace;
    } catch {
      // Thư mục đã lưu bị hỏng hoặc không hợp lệ -> rơi xuống vòng chọn thư mục mới.
    }
  }

  let defaultPath = saved?.workspace ? path.dirname(saved.workspace) : path.join(app.getPath('documents'), 'GOFIBO-Workspace');
  while (true) {
    const { filePaths, canceled } = await dialog.showOpenDialog({
      title: 'Chọn thư mục lưu dữ liệu',
      message: 'Chọn (hoặc tạo mới) thư mục lưu proposal, thư viện module và dữ liệu khách. Thư mục này tách riêng khỏi app — cập nhật app sau này không đụng tới.',
      defaultPath,
      buttonLabel: 'Dùng thư mục này',
      properties: ['openDirectory', 'createDirectory'],
    });
    if (canceled || !filePaths[0]) {
      if (!forceChoose) app.quit();
      return null;
    }
    const target = filePaths[0];
    defaultPath = path.dirname(target);
    if (!fs.existsSync(path.join(target, 'workspace.json'))) {
      try {
        // Kiểm tra đường dẫn hợp lệ (không nằm trong gói app, không chứa lẫn nhau) TRƯỚC khi xóa thư mục trống.
        workspaceMod.context(SYSTEM, target);
        const meaningful = fs.readdirSync(target).filter((name) => name !== '.DS_Store' && name !== 'desktop.ini' && name !== 'Thumbs.db');
        if (meaningful.length) {
          const { response } = await dialog.showMessageBox({
            type: 'warning',
            buttons: ['Chọn thư mục khác', 'Hủy'],
            defaultId: 0,
            cancelId: 1,
            message: 'Thư mục này chưa trống',
            detail: 'Hãy chọn một thư mục trống hoặc chưa tồn tại để tạo dữ liệu mới.',
          });
          if (response === 0) continue;
          if (!forceChoose) app.quit();
          return null;
        }
        for (const junk of ['.DS_Store', 'desktop.ini', 'Thumbs.db']) fs.rmSync(path.join(target, junk), { force: true });
        fs.rmdirSync(target); // migrate() tự tạo thư mục đích, không được có sẵn (dù trống).
        const { migrate } = require(path.join(SYSTEM, 'proposal-builder', 'migrate-workspace.cjs'));
        migrate(SYSTEM, target);
      } catch (error) {
        const { response } = await dialog.showMessageBox({
          type: 'error',
          buttons: ['Chọn thư mục khác', 'Hủy'],
          defaultId: 0,
          cancelId: 1,
          message: 'Không thể khởi tạo thư mục dữ liệu',
          detail: error.message || String(error),
        });
        if (response === 0) continue;
        if (!forceChoose) app.quit();
        return null;
      }
    } else {
      try {
        workspaceMod.open(SYSTEM, target);
      } catch (error) {
        const { response } = await dialog.showMessageBox({
          type: 'error',
          buttons: ['Chọn thư mục khác', 'Hủy'],
          defaultId: 0,
          cancelId: 1,
          message: 'Thư mục dữ liệu không hợp lệ',
          detail: error.message || String(error),
        });
        if (response === 0) continue;
        if (!forceChoose) app.quit();
        return null;
      }
    }
    writePrefs({ workspace: target });
    return target;
  }
}

// Chụp ảnh xem trước (preview.png) bằng cửa sổ offscreen ẩn, chạy tuần tự từng việc một (concurrency = 1).
function createThumbnailCapturer() {
  let queue = Promise.resolve();

  async function runCapture({ url, outputPath, width = 1280, height = 720, targetWidth = 640 }) {
    const parsed = new URL(String(url));
    if (parsed.protocol !== 'http:' || parsed.hostname !== '127.0.0.1') {
      throw new Error('Chỉ cho phép chụp ảnh xem trước từ máy chủ nội bộ.');
    }
    const win = new BrowserWindow({
      width,
      height,
      show: false,
      backgroundColor: '#ffffff',
      webPreferences: {
        offscreen: true,
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
      },
    });
    win.webContents.setAudioMuted(true);
    win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));

    let timer = null;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('Quá thời gian chụp ảnh xem trước (10s).')), 10000);
    });

    try {
      await Promise.race([
        (async () => {
          const isWrapperUrl = (href) => {
            try { return new URL(href).pathname.startsWith('/__thumb/'); } catch { return false; }
          };
          const loaded = new Promise((resolve, reject) => {
            let settled = false;
            const cleanup = () => {
              if (!win.isDestroyed()) {
                win.webContents.removeListener('did-finish-load', onFinish);
                win.webContents.removeListener('did-fail-load', onFail);
              }
            };
            const onFinish = () => {
              if (settled) return;
              if (isWrapperUrl(win.webContents.getURL())) return;
              settled = true;
              cleanup();
              resolve();
            };
            const onFail = (_event, errorCode, errorDescription, _validatedURL, isMainFrame) => {
              if (settled || !isMainFrame || errorCode === -3) return;
              settled = true;
              cleanup();
              reject(new Error(`Không tải được trang xem trước (${errorCode}: ${errorDescription}).`));
            };
            win.webContents.on('did-finish-load', onFinish);
            win.webContents.on('did-fail-load', onFail);
          });

          try {
            await win.loadURL(parsed.href);
          } catch (error) {
            if (!error || (error.code !== 'ERR_ABORTED' && error.errno !== -3)) throw error;
          }
          await loaded;

          try {
            await win.webContents.executeJavaScript('(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => true)');
          } catch { /* ignore font readiness errors */ }
          await new Promise((resolve) => setTimeout(resolve, 450));

          const image = await win.webContents.capturePage();
          const resized = targetWidth && targetWidth > 0 ? image.resize({ width: targetWidth }) : image;
          const png = resized.toPNG();

          fs.mkdirSync(path.dirname(outputPath), { recursive: true });
          const tempPath = `${outputPath}.tmp`;
          fs.writeFileSync(tempPath, png);
          fs.renameSync(tempPath, outputPath);
        })(),
        timeout,
      ]);
    } finally {
      if (timer) clearTimeout(timer);
      if (!win.isDestroyed()) win.destroy();
    }
  }

  return function captureThumbnail(job) {
    const task = queue.then(() => runCapture(job));
    queue = task.catch(() => {});
    return task;
  };
}

async function bootServer(workspaceDir) {
  process.env.CNV_WORKSPACE_DIR = workspaceDir;
  process.env.CNV_BUILDER_EMBEDDED = '1';
  process.env.CNV_BUILDER_NO_AUTO_OPEN = '1';
  const { startServer } = require(path.join(SYSTEM, 'proposal-builder', 'server.js'));
  const captureThumbnail = createThumbnailCapturer();
  serverHandle = await startServer({ port: PORT, embedded: true, noAutoOpen: true, captureThumbnail });
  activePort = serverHandle.port;
  activeWorkspace = workspaceDir;
  return serverHandle;
}

async function switchWorkspace() {
  const next = await ensureWorkspace(true);
  if (!next || next === activeWorkspace) return;
  // Đóng toàn bộ cửa sổ trước để sự kiện pagehide kịp lưu các thay đổi đang mở.
  const windows = BrowserWindow.getAllWindows().filter((w) => !w.isDestroyed());
  if (windows.length) {
    await Promise.race([
      Promise.all(windows.map((w) => new Promise((resolve) => {
        w.once('closed', resolve);
        w.close();
      }))),
      new Promise((resolve) => setTimeout(resolve, 1500)),
    ]);
  }
  if (serverHandle) {
    try {
      serverHandle.server?.closeAllConnections?.();
      await serverHandle.close();
    } catch { /* ignore */ }
  }
  app.relaunch();
  app.quit();
}

function setupAppMenu() {
  const isMac = process.platform === 'darwin';
  const dataMenu = {
    label: 'Dữ liệu',
    submenu: [
      {
        label: isMac ? 'Mở thư mục dữ liệu trong Finder' : 'Mở thư mục dữ liệu trong Explorer',
        accelerator: 'CmdOrCtrl+Shift+O',
        click: () => { if (activeWorkspace) shell.openPath(activeWorkspace); },
      },
      {
        label: 'Mở thư mục tài liệu AI (huong-dan-ai)',
        click: () => {
          if (!activeWorkspace) return;
          const guidesPath = path.join(activeWorkspace, 'huong-dan-ai');
          shell.openPath(fs.existsSync(guidesPath) ? guidesPath : activeWorkspace);
        },
      },
      {
        label: 'Đổi thư mục dữ liệu...',
        click: () => { switchWorkspace(); },
      },
    ],
  };

  const template = [
    ...(isMac ? [{
      label: app.name,
      submenu: [
        { role: 'about', label: 'Giới thiệu GOFIBO Proposal Builder' },
        { type: 'separator' },
        { role: 'services' },
        { type: 'separator' },
        { role: 'hide' },
        { role: 'hideOthers' },
        { role: 'unhide' },
        { type: 'separator' },
        { role: 'quit', label: 'Thoát GOFIBO Proposal Builder' },
      ],
    }] : []),
    { role: 'editMenu' },
    dataMenu,
    {
      label: 'Hiển thị',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
      ],
    },
    { role: 'windowMenu' },
  ];

  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

function createWindow() {
  const iconPath = process.platform === 'win32' ? path.join(__dirname, 'build', 'icon.ico') : undefined;
  const win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1024, minHeight: 700,
    title: 'GOFIBO Proposal Builder',
    ...(iconPath && fs.existsSync(iconPath) ? { icon: nativeImage.createFromPath(iconPath) } : {}),
    webPreferences: { contextIsolation: true, nodeIntegration: false },
  });
  win.loadURL(`http://127.0.0.1:${activePort}/proposal-builder/`);
  win.webContents.setWindowOpenHandler(({ url }) => {
    try {
      const parsed = new URL(url);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:') {
        shell.openExternal(parsed.href);
      }
    } catch { /* Bỏ qua URL không hợp lệ */ }
    return { action: 'deny' };
  });
  checkForUpdate(win);
  return win;
}

// So version đang chạy với bản mới nhất trên GitHub Releases. Không tự thay app (bỏ qua chữ ký Apple
// thì macOS không cho tự thay ngầm) — chỉ báo và dẫn tới trang tải về.
function checkForUpdate(win) {
  const request = https.get({
    hostname: 'api.github.com', path: `/repos/${REPO}/releases/latest`,
    headers: { 'User-Agent': 'gofibo-proposal-desktop', Accept: 'application/vnd.github+json' },
  }, (response) => {
    let body = '';
    response.on('data', (chunk) => { body += chunk; });
    response.on('end', () => {
      if (response.statusCode !== 200) return;
      try {
        const release = JSON.parse(body);
        const latest = String(release.tag_name || '').replace(/^v/, '');
        const running = app.getVersion();
        const left = latest.split('-')[0].split('.').map(Number);
        const right = running.split('-')[0].split('.').map(Number);
        const newer = left.some((part, index) => part > right[index] && left.slice(0, index).every((value, i) => value === right[i]));
        const stableUpgrade = latest.split('-')[0] === running.split('-')[0] && running.includes('-') && !latest.includes('-');
        if (latest && (newer || stableUpgrade)) showBanner(win, latest, release.html_url);
      } catch { /* Không kiểm tra được thì thôi, không chặn người dùng dùng app. */ }
    });
  });
  request.on('error', () => {}); // Không mạng cũng phải mở được app bình thường.
  request.end();
}
function showBanner(win, version, url) {
  let parsedUrl;
  try {
    parsedUrl = new URL(String(url || ''));
  } catch {
    return;
  }
  if (parsedUrl.protocol !== 'https:' || parsedUrl.hostname !== 'github.com') return;
  const safeUrl = parsedUrl.href;
  const safeVersion = String(version || '').slice(0, 64);
  const inject = () => {
    if (win.isDestroyed()) return;
    win.webContents.executeJavaScript(`(() => {
      const bar = document.createElement('p');
      bar.className = 'stale';
      bar.setAttribute('role', 'status');
      bar.append(document.createTextNode('Đã có bản ' + ${JSON.stringify(safeVersion)} + '. '));
      const link = document.createElement('a');
      link.href = ${JSON.stringify(safeUrl)};
      link.id = 'cnv-update-link';
      link.style.color = 'inherit';
      link.style.textDecoration = 'underline';
      link.textContent = 'Mở trang tải về';
      link.addEventListener('click', (event) => {
        event.preventDefault();
        window.open(${JSON.stringify(safeUrl)}, '_blank', 'noopener,noreferrer');
      });
      bar.append(link);
      document.body.prepend(bar);
    })();`).catch(() => {});
  };
  if (win.isDestroyed()) return;
  if (!win.webContents.isLoadingMainFrame()) inject();
  else win.webContents.once('dom-ready', inject);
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
    try {
      await bootServer(workspaceDir);
    } catch (error) {
      dialog.showErrorBox('Không khởi động được máy chủ nội bộ', error.message || String(error));
      app.quit();
      return;
    }
    setupAppMenu();
    createWindow();
    app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
  });
  app.on('before-quit', () => {
    if (serverHandle) serverHandle.close().catch(() => {});
  });
  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
}
