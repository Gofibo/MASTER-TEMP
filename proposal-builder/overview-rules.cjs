'use strict';
// LUẬT NHẬP TỔNG QUAN: cùng danh sách "Điều kiện bắt buộc" trong templates/modules/overview/HUONG_DAN_THIET_KE_TONG_QUAN.md.
// Trả về mọi lỗi một lần để người dùng dán lại cho AI sửa.
const { selectors } = require('./flow-rules.cjs');

const ENTRY = '01-overview.html';
const BASES = ['overview-base.css', 'overview-base.js'];
const SLOTS = ['customer-name', 'hero-title', 'hero-description', 'hero-image', 'current-state', 'goals', 'proposed-solution'];

// Tách trang thành phần khung và nội dung từng slot.
function split(source) {
  let html = source.normalize('NFC').replace(/<!--[\s\S]*?-->/g, '');
  const slots = {};
  for (const name of SLOTS) {
    const open = new RegExp(`<([a-z][a-z0-9]*)\\b[^>]*\\bdata-slot="${name}"[^>]*>`, 'i').exec(html);
    if (!open) continue;
    const start = open.index + open[0].length;
    const tags = new RegExp(`<(/?)${open[1]}\\b[^>]*>`, 'gi');
    tags.lastIndex = start;
    let depth = 1, tag;
    while (depth && (tag = tags.exec(html))) depth += tag[1] ? -1 : 1;
    if (depth) continue;
    slots[name] = html.slice(start, tag.index);
    html = html.slice(0, start) + html.slice(tag.index);
  }
  // Tên trang và bảng màu chung được phép khác.
  const frame = html.replace(/<title>[\s\S]*?<\/title>/i, '').replace(/<link\b[^>]*tokens\.css[^>]*>/i, '')
    .replace(/\s+/g, ' ').replace(/ ?([<>]) ?/g, '$1').trim();
  return { slots, frame };
}

const plain = (html = '') => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

// files: Map tên file -> nội dung chữ (HTML, CSS). sample: trang mẫu trong library/sections/overview.
function checkOverview(files, names, sample) {
  const errors = [];
  const source = files.get(ENTRY);
  if (!source) return [`Thiếu file ${ENTRY} ở ngoài cùng thư mục.`];
  const page = split(source), model = split(sample);

  const missing = SLOTS.filter((name) => !(name in page.slots));
  if (missing.length) errors.push(`Thiếu hoặc đóng thẻ sai ở vị trí ghép: ${missing.join(', ')}.`);
  else if (page.frame !== model.frame) {
    let at = 0;
    while (page.frame[at] === model.frame[at]) at += 1;
    const near = (text) => text.slice(Math.max(0, at - 30), at + 60) || '(hết file)';
    errors.push(`Phần khung ngoài các slot phải giữ nguyên như trang mẫu.\n   Bản chuẩn: ${near(model.frame)}\n   Đang là: ${near(page.frame)}`);
  }

  const { slots } = page;
  const title = slots['hero-title'] || '';
  if ((title.match(/<em>[^<]+<\/em>/g) || []).length !== 1) errors.push('Tiêu đề Hero phải có đúng một cụm từ khóa đặt trong thẻ <em> để chuyển màu.');
  if ((slots['hero-image']?.match(/<img\b/gi) || []).length !== 1) errors.push('Vị trí ảnh Hero phải có đúng một thẻ <img>.');
  for (const name of SLOTS) if (slots[name] !== undefined && !plain(slots[name]) && !/<(?:img|video|svg)\b/i.test(slots[name])) errors.push(`Vị trí ghép ${name} đang trống.`);

  // Câu chữ của trang mẫu không được sót lại.
  const samples = [plain(model.slots['hero-title']), plain(model.slots['hero-description']),
    ...SLOTS.slice(4).flatMap((name) => [...(model.slots[name] || '').matchAll(/<p>([\s\S]*?)<\/p>/g)].map((match) => plain(match[1])))];
  const words = SLOTS.map((name) => plain(slots[name])).join(' | ');
  const left = samples.filter((text) => text && words.includes(text));
  if (left.length) errors.push(`Còn nội dung mẫu chưa thay: ${left.slice(0, 4).map((text) => `"${text}"`).join(' · ')}`);

  const content = Object.values(slots).join('\n');
  if (/<h[12]\b/i.test(content)) errors.push('Trong nội dung chỉ dùng tiêu đề từ <h3>. Khung đã có <h1> và <h2>.');
  if (/<script\b|\son[a-z]+\s*=/i.test(content) || names.some((name) => /\.m?js$/i.test(name) && !BASES.includes(name))) errors.push('Không tự thêm JavaScript. Chuyển động viết bằng CSS trong overview.css.');
  if (/<style\b|<iframe\b|<form\b/i.test(content)) errors.push('Không dùng thẻ <style>, <iframe> hoặc <form>. CSS riêng viết trong overview.css.');
  if ((content.match(/<img\b[^>]*>/gi) || []).some((tag) => !/\balt\s*=\s*["'][^"']+/.test(tag))) errors.push('Mọi ảnh <img> phải có mô tả alt.');
  const extra = names.filter((name) => (/\.html?$/i.test(name) && name !== ENTRY) || (/\.css$/i.test(name) && !['overview.css', BASES[0]].includes(name)));
  if (extra.length) errors.push(`Bỏ các file thừa: ${extra.join(', ')}. Chỉ dùng một trang HTML và hai file CSS.`);

  if (!files.has('overview.css')) errors.push('Thiếu file overview.css. Không có giao diện riêng thì để file trống.');
  const css = files.get('overview.css') || '';
  if (/(?:src|href|poster)\s*=\s*["']\s*(?:https?:)?\/\//i.test(content) || /url\(\s*["']?\s*(?:https?:)?\/\/|@import/i.test(css + content)) errors.push('Không tải gì từ mạng (ảnh, phông, thư viện). Mọi file phải nằm trong thư mục.');
  const wrong = selectors(css).filter((item) => !/^\.overview__content(?![\w-])/.test(item));
  if (wrong.length) errors.push(`Trong overview.css, mọi bộ chọn phải bắt đầu bằng .overview__content. Đang sai: ${wrong.slice(0, 5).join(' · ')}`);
  if (/position\s*:\s*fixed|\d(?:vh|dvh|svh)\b/i.test(css)) errors.push('Trong overview.css không dùng position: fixed và đơn vị vh.');
  return errors;
}

module.exports = { ENTRY, BASES, checkOverview };
