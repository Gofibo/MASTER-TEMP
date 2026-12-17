'use strict';
// LUẬT CHO GÓI MINI APP KIỂU CŨ (không có index.html): mục 16.6 trong docs/SECTION_02_ZALO_MINI_APP.md.
// Gói có index.html là trang hoàn chỉnh, chỉ qua checkSection trong import-library.cjs.
// Trả về mọi lỗi một lần để người dùng dán lại cho AI sửa.
const vm = require('node:vm');
const { selectors } = require('./flow-rules.cjs');

const FRAME = ['index.html', 'mini-app.css', 'mini-app.js'];
const PARTS = 'app-content|app-feedback|app-row|app-action|member-card|ticket';

// Chạy thử demo.js trong vùng cách ly: không có trang web, mạng hay file nào bên trong, chỉ nhận về một chuỗi chữ.
const PROBE = `(() => {
  const errors = [], demo = window.cnvMiniDemo;
  const missing = ['features','icon','initial','render','act'].filter(key => !demo || !(key === 'features' ? Array.isArray(demo.features) : typeof demo[key] === 'function'));
  if (missing.length) return JSON.stringify(['demo.js phải gán window.cnvMiniDemo đủ 5 phần features, icon, initial, render, act. Đang thiếu: ' + missing.join(', ') + '.']);
  const ids = new Set();
  const visit = (item, where, fields) => {
    if (!item || typeof item !== 'object') { errors.push(where + ' không hợp lệ.'); return; }
    const empty = fields.filter(key => typeof item[key] !== 'string' || !item[key].trim());
    if (empty.length) errors.push(where + ' thiếu: ' + empty.join(', ') + '.');
    if (!/^[A-Za-z0-9_-]+$/.test(item.id || '')) errors.push(where + ' có id không hợp lệ. Chỉ dùng chữ không dấu, số, gạch ngang.');
    else if (ids.has(item.id)) errors.push('Trùng id: ' + item.id + '.');
    ids.add(item.id);
  };
  if (!demo.features.length) errors.push('Danh sách features đang trống.');
  const screens = [];
  demo.features.forEach((feature, index) => {
    visit(feature, 'Tính năng thứ ' + (index + 1), ['id','icon','name','short','intro','purpose','steps']);
    if (!feature) return;
    let icon = ''; try { icon = String(demo.icon(feature.icon)); } catch {}
    if (!/<svg/.test(icon) || icon.includes('undefined')) errors.push('Không có hình cho icon "' + feature.icon + '".');
    screens.push(feature.id);
    for (const sub of feature.subs || []) { visit(sub, 'Mục con của ' + feature.id, ['id','name','intro','purpose','steps']); if (sub) screens.push(sub.id); }
  });
  for (const id of screens) {
    let html;
    try { html = demo.render(id, demo.initial()); } catch (error) { errors.push('Màn hình "' + id + '" bị lỗi khi hiển thị: ' + error.message); continue; }
    if (typeof html !== 'string' || !html.trim()) { errors.push('render chưa có màn hình cho "' + id + '".'); continue; }
    if (/<script|\\son[a-z]+\\s*=/i.test(html)) errors.push('Màn hình "' + id + '" không được có script hay onclick.');
    for (const match of html.matchAll(/data-go="([^"]*)"/g)) if (!demo.features.some(item => item && item.id === match[1])) errors.push('Nút ở màn hình "' + id + '" chuyển tới tính năng không có: ' + match[1] + '.');
  }
  return JSON.stringify(errors);
})()`;

function probe(source) {
  try {
    const context = vm.createContext(Object.create(null), { codeGeneration: { strings: false, wasm: false } });
    vm.runInContext('globalThis.window = globalThis;', context);
    vm.runInContext(source, context, { timeout: 1000, filename: 'demo.js' });
    const result = vm.runInContext(PROBE, context, { timeout: 2000 });
    return typeof result === 'string' ? JSON.parse(result).map(String) : ['demo.js không đọc được.'];
  } catch (error) {
    return [`demo.js không chạy được: ${String(error?.message).slice(0, 200)}`];
  }
}

// files: Map tên file -> nội dung chữ (JS, CSS). names: mọi file trong gói.
function checkMiniApp(files, names) {
  const errors = [];
  const source = files.get('demo.js');
  const extra = names.filter((name) => /\.(html?|css|m?js)$/i.test(name) && !['demo.js', 'client.css', ...FRAME].includes(name)); // File khung đi kèm được nhận, lúc ghép Builder thay bằng khung chuẩn.
  if (extra.length) errors.push(`Gói không có index.html chỉ nhận demo.js, client.css và thư mục assets. Bỏ: ${extra.join(', ')}.`);
  if (!source) return [...errors, 'Thiếu file demo.js ở ngoài cùng thư mục.'];
  if (/<script|\son[a-z]+\s*=\s*\\?["']/i.test(source)) errors.push('demo.js không được chèn <script> hay onclick. Dùng data-go, data-action hoặc data-use.');
  if (/\b(?:fetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|import\s*\(|document\.cookie)/.test(source)) errors.push('demo.js không được gọi mạng hay lưu dữ liệu.');
  if (/(?:src|href)\s*=\s*\\?["'](?:https?:)?\/\//i.test(source)) errors.push('demo.js không được tải ảnh hay thư viện từ mạng. Để file trong assets.');
  errors.push(...probe(source));

  const css = files.get('client.css') || '';
  if (/@import|url\(\s*["']?\s*(?:https?:)?\/\//i.test(css)) errors.push('client.css không được dùng @import hay tải gì từ mạng.');
  if (/position\s*:\s*fixed/i.test(css)) errors.push('client.css không dùng position: fixed.');
  const wrong = selectors(css).filter((item) => item !== '.mini .phone' && !new RegExp(`^\\.mini\\s+(?:\\.phone\\s+)?\\.(?:${PARTS})(?![\\w-])`).test(item));
  if (wrong.length) errors.push(`Trong client.css, mọi bộ chọn phải nằm trong .mini .app-content (hoặc .mini .phone để đổi màu). Đang sai: ${wrong.slice(0, 5).join(' · ')}`);
  for (const match of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/\.mini\s+\.phone\s*\{([^}]*)\}/g)) {
    const other = match[1].split(';').map((line) => line.split(':')[0].trim()).filter((name) => name && !/^--client-[\w-]+$/.test(name));
    if (other.length) errors.push(`.mini .phone chỉ được khai báo biến --client-* (không giới hạn số lượng). Bỏ: ${other.join(', ')}.`);
  }
  return errors;
}

// Ghép phần của khách vào khung chuẩn. Khung đã có sẵn client.css thì không chèn hai lần.
function wrapMiniApp(files, readFrame) {
  for (const name of FRAME) files.set(name, readFrame(name));
  if (!files.has('client.css')) files.set('client.css', Buffer.from(''));
  const html = files.get('index.html').toString('utf8').replace(/\s*<link\b[^>]*client\.css[^>]*>/gi, '')
    .replace(/<link\b[^>]*mini-app\.css[^>]*>/i, '$&<link rel="stylesheet" href="client.css">');
  files.set('index.html', Buffer.from(html));
}

module.exports = { checkMiniApp, wrapMiniApp };
