'use strict';
// GIÁ: đọc library/pricing/price-items.json (nguồn giá duy nhất), tính báo giá.
// Không bao giờ tin đơn giá do trình duyệt gửi lên — luôn tra lại theo id ở đây.
const path = require('node:path');
const { readJson } = require('./library.cjs');

const MONTHS = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];

function load(root) {
  return readJson(path.join(root, 'library', 'pricing', 'price-items.json'));
}

// Danh sách cho ô chọn hạng mục trong Builder: không lộ phần "_meta.excluded" hay ghi chú nội bộ dài dòng.
function catalog(root) {
  return load(root).items.map(({ id, name, group, unit, cycle, price, confirm, note }) => ({ id, name, group, unit, cycle, price, confirm, note }));
}

function findItem(root, id) {
  return load(root).items.find((item) => item.id === id);
}

// Tiêu đề ưu đãi tháng theo ngày báo giá đã lưu (TS mục 6, ROADMAP quyết định 5): chỉ đổi chữ tháng/năm, giá trị gói giữ cố định.
function giftFor(root, dateText) {
  const gift = load(root).gift;
  const match = /^(\d{4})-(\d{2})-\d{2}$/.exec(dateText || '');
  const month = match ? match[2] : MONTHS[new Date().getMonth()];
  const year = match ? match[1] : String(new Date().getFullYear());
  return { ...gift, title: gift.title.replace('{month}', String(Number(month))).replace('{year}', year) };
}

// Ghép báo giá đã lưu (chỉ có priceId/qty/scope/unitPrice đã chốt) với thư viện giá hiện tại để hiện cho người dùng.
// unitPrice trong proposal.json là số đã chốt lúc thêm dòng — không ghi đè ở đây, chỉ báo priceChanged nếu thư viện giá đã đổi.
function describeQuote(root, quote) {
  const list = load(root).items;
  const lines = (quote.items || []).map((line) => {
    const found = list.find((item) => item.id === line.priceId);
    const currentPrice = found && !found.confirm ? found.price : null;
    return { ...line, name: found?.name || '(hạng mục đã gỡ khỏi thư viện giá)', unit: found?.unit || '', cycle: found?.cycle || '',
      note: found?.note || '', total: line.confirm ? null : line.unitPrice * line.qty,
      priceChanged: !line.confirm && currentPrice !== null && currentPrice !== line.unitPrice, currentPrice };
  });
  const hasUnconfirmed = lines.some((line) => line.confirm);
  const subtotal = lines.reduce((sum, line) => sum + (line.total || 0), 0);
  const adjustTotal = (quote.adjustments || []).reduce((sum, item) => sum + item.amount, 0);
  return { ...quote, items: lines, subtotal, grandTotal: hasUnconfirmed ? null : subtotal + adjustTotal, hasUnconfirmed, gift: giftFor(root, quote.date) };
}

module.exports = { catalog, findItem, giftFor, describeQuote };
