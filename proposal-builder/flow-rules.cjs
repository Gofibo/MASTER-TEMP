'use strict';
// LUẬT NHẬP LUỒNG: cùng danh sách "Điều kiện bắt buộc" trong templates/modules/flow/HUONG_DAN_THIET_KE_LUONG.md.
// Trả về mọi lỗi một lần để người dùng dán lại cho AI sửa.

const BASE = 'flow-base.css';
const isKitFlow = (html) => /class\s*=\s*["'][^"']*\bcf-flow\b/.test(html);

// Lấy từng bộ chọn CSS, bỏ qua @media và nội dung @keyframes.
function selectors(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const found = [];
  let buffer = '', depth = 0, keyframes = 0;
  for (const char of clean) {
    if (char === '{') {
      const head = buffer.trim();
      depth += 1;
      if (/^@(-webkit-)?keyframes/.test(head)) keyframes = depth;
      else if (!keyframes && !head.startsWith('@')) found.push(head);
      else if (/^@font-face/.test(head)) found.push(head);
      buffer = '';
    } else if (char === '}') {
      if (keyframes === depth) keyframes = 0;
      depth -= 1;
      buffer = '';
    } else if (char === ';') buffer = '';
    else buffer += char;
  }
  // Dấu phẩy trong ngoặc như :is(a, b) không tách thành bộ chọn mới.
  return found.flatMap((head) => head.split(/,(?![^(]*\))/).map((item) => item.trim()));
}

// files: Map tên file -> nội dung chữ. Chỉ cần HTML và CSS.
function checkFlow(files, names = [...files.keys()]) {
  const errors = [];
  const html = (files.get('flow.html') || '').replace(/<!--[\s\S]*?-->/g, '');
  if (!html) return ['Thiếu file flow.html ở ngoài cùng thư mục.'];
  if (!/<!doctype html>/i.test(html) || !/<body\b/i.test(html)) errors.push('flow.html phải là trang HTML đầy đủ, bắt đầu bằng <!doctype html>.');
  if ((html.match(/<article\b/gi) || []).length !== 1 || !isKitFlow(html)) errors.push('flow.html phải có đúng một thẻ <article class="cf-flow"> bọc toàn bộ luồng.');

  const base = html.search(/href\s*=\s*["'](?:\.\/)?flow-base\.css/), own = html.search(/href\s*=\s*["'](?:\.\/)?flow\.css/);
  if (base < 0 || own < 0 || base > own) errors.push('flow.html phải nạp flow-base.css trước, rồi tới flow.css.');
  if (!files.has('flow.css')) errors.push('Thiếu file flow.css.');

  if ((html.match(/<h1\b/gi) || []).length !== 1) errors.push('Cần đúng một tiêu đề <h1> trong phần cf-head.');
  if (!/\bcf-origin\b/.test(html)) errors.push('Thiếu nhãn nguồn gốc cf-origin ("Thiết kế mới · minh họa" hoặc "Case Study").');
  const phones = (html.match(/class\s*=\s*["']cf-phone["']/g) || []).length;
  const screens = (html.match(/class\s*=\s*["']cf-screen(?: [^"']*)?["']/g) || []).length;
  if (!phones && !/\bcf-(media|logic)\b/.test(html)) errors.push('Luồng chưa có màn hình nào (cf-phone), sơ đồ (cf-logic) hoặc ảnh (cf-media).');
  if (phones !== screens) errors.push(`Mỗi cf-phone phải chứa đúng một cf-screen (đang có ${phones} máy, ${screens} màn hình).`);

  if (/to[àa]n\s+m[àa]n\s+h[ìi]nh|xem to[àa]n b[ộo]|requestFullscreen|data-flow-fullscreen/i.test(html.normalize('NFC'))) errors.push('Luồng không được có nút hay chữ "Xem toàn màn hình". Phần Loyalty đã có nút này.');
  if (/<script\b|\son[a-z]+\s*=/i.test(html) || names.some((name) => /\.m?js$/i.test(name))) errors.push('Không dùng JavaScript. Chuyển động viết bằng CSS trong flow.css.');
  if (/<style\b|<iframe\b|<form\b/i.test(html)) errors.push('Không dùng thẻ <style>, <iframe> hoặc <form>. CSS riêng viết trong flow.css.');

  for (const tag of html.match(/<img\b[^>]*>/gi) || []) {
    if (!/\balt\s*=/.test(tag)) { errors.push('Mọi ảnh <img> phải có mô tả alt.'); break; }
  }
  const css = files.get('flow.css') || '';
  if (/(?:src|href|poster)\s*=\s*["']\s*(?:https?:)?\/\//i.test(html) || /url\(\s*["']?\s*(?:https?:)?\/\/|@import/i.test(css)) errors.push('Không tải gì từ mạng (ảnh, phông, thư viện). Mọi file phải nằm trong thư mục luồng.');
  const wrong = selectors(css).filter((item) => !/^\.cf-screen(?![\w-])/.test(item));
  if (wrong.length) errors.push(`Trong flow.css, mọi bộ chọn phải bắt đầu bằng .cf-screen. Đang sai: ${wrong.slice(0, 5).join(' · ')}`);
  if (/position\s*:\s*fixed|\d(?:vw|vh|dvh|svh)\b/i.test(css)) errors.push('Trong flow.css không dùng position: fixed và đơn vị vw, vh. Màn hình có cỡ cố định 393 × 852px.');
  for (const name of files.keys()) if (/\.css$/i.test(name) && ![BASE, 'flow.css'].includes(name)) errors.push(`Chỉ dùng flow-base.css và flow.css, bỏ file ${name}.`);
  return errors;
}

module.exports = { BASE, isKitFlow, checkFlow, selectors };
