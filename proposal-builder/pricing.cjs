'use strict';
// GIÁ cho Quote Builder: đọc library/pricing/price-items.json (nguồn giá duy nhất), nhóm theo folder, tính báo giá.
// Không bao giờ tin đơn giá do trình duyệt gửi lên — luôn tra lại theo id ở đây.
const path = require('node:path');
const { file: workspaceFile } = require('./workspace.cjs');
const { readJson, writeJson, fail, readPricing } = require('./library.cjs');

const MONTHS = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];

function load(root) {
  return readJson(workspaceFile(root, 'library', 'pricing', 'price-items.json'));
}

// Danh mục cho Quote Builder: mỗi item giữ 'folder' (core/addon/custom/ops/token/service, xem library.cjs),
// gộp sẵn theo folder để màn chọn hạng mục không bao giờ trộn Add-on vào Nền tảng Lõi hay ngược lại.
function catalog(root) {
  const { folders, items, content } = readPricing(root);
  const clean = items.map(({ id, name, group, unit, cycle, price, confirm, note, folder }) => ({ id, name, group, unit, cycle, price, confirm, note, folder }));
  const byFolder = {};
  for (const [id] of folders) byFolder[id] = clean.filter((item) => item.folder === id);
  // Nội dung không phải giá tiền (Chế độ sau bán hàng, Lưu ý): module giá riêng, chọn trong Quote Builder
  // thay vì chỉ bật/tắt một khối chữ cố định — để sau này thêm gói khác (vd on-premise) không cần sửa code.
  const content_ = { aftersale: content.filter((item) => item.kind === 'aftersale'), notes: content.filter((item) => item.kind === 'notes') };
  return { folders, items: clean, byFolder, content: content_ };
}

// Module giá Tuỳ Biến: hạng mục đàm phán riêng cho 1 khách (ROADMAP quyết định 43), khai thẳng vào thư viện
// giá từ Quote Builder — không còn phải sửa tay price-items.json. Luôn ghi folder 'custom', không cho chọn folder khác.
function addCustomItem(root, { name, price }) {
  const clean = String(name || '').trim().slice(0, 200);
  if (!clean) fail('Hãy điền tên hạng mục.');
  const amount = Math.max(0, Math.round(Number(price)) || 0);
  const file = workspaceFile(root, 'library', 'pricing', 'price-items.json');
  const data = readJson(file);
  const slug = clean.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40) || 'hang-muc';
  const used = new Set(data.items.map((item) => item.id));
  let id = `custom.${slug}`;
  for (let n = 2; used.has(id); n += 1) id = `custom.${slug}_${n}`;
  const item = { id, name: clean, group: 'Tuỳ biến', unit: 'gói', cycle: 'year1', price: amount, confirm: false, note: '', folder: 'custom' };
  data.items.push(item);
  writeJson(file, data);
  return item;
}

function findItem(root, id) {
  return load(root).items.find((item) => item.id === id);
}
function findContent(root, kind, id) {
  if (!id) return null;
  return (load(root).content || []).find((item) => item.kind === kind && item.id === id) || null;
}

// Tiêu đề ưu đãi tháng theo ngày báo giá đã lưu (TS mục 6, ROADMAP quyết định 5): chỉ đổi chữ tháng/năm, giá trị gói giữ cố định.
function giftFor(root, dateText) {
  const gift = load(root).gift;
  const match = /^(\d{4})-(\d{2})-\d{2}$/.exec(dateText || '');
  const month = match ? match[2] : MONTHS[new Date().getMonth()];
  const year = match ? match[1] : String(new Date().getFullYear());
  return { ...gift, title: gift.title.replace('{month}', String(Number(month))).replace('{year}', year) };
}

const fmtMoney = (n) => `${Math.round(n).toLocaleString('vi-VN').replace(/,/g, '.')}đ`;

// Tính báo giá để hiển thị trong khung SEC-QUOTE: mỗi dòng trỏ priceId trong thư viện, giá (y/r) và ưu đãi
// do người dùng chỉnh tay trong Builder (xem proposals.cjs setQuote) — ở đây chỉ tra tên/đơn vị/folder theo
// thư viện hiện tại và CỘNG lại, không bao giờ tin tổng tiền do trình duyệt tự tính.
function describeQuote(root, quote) {
  const { folders, items } = readPricing(root);
  const byId = new Map(items.map((item) => [item.id, item]));
  const stages = (quote?.stages || []).map((stage) => {
    const lines = (stage.items || []).map((line) => {
      const cat = byId.get(line.priceId);
      const y = Math.max(0, Number(line.y) || 0), r = Math.max(0, Number(line.r) || 0);
      const months = Math.max(0, Math.min(36, Number(line.months) || 0));
      const gift = line.promo === 'bonus' ? Math.round((y * months) / 12) : 0;
      return { ...line, y, r, months, name: cat?.name || '(hạng mục đã gỡ khỏi thư viện giá)', folder: cat?.folder || 'addon',
        unit: cat?.unit || '', group: cat?.group || '', note: cat?.note || '', missing: !cat,
        yTxt: fmtMoney(y), rTxt: fmtMoney(r), giftTxt: fmtMoney(gift), gift,
        lineTotal: line.promo === 'free' ? 0 : y, lineRenewal: (line.promo === 'free' && line.freeR) ? 0 : r };
    });
    const groups = folders.map(([id, name]) => ({ id, name, lines: lines.filter((line) => line.on && line.folder === id) })).filter((group) => group.lines.length)
      .map((group) => ({ ...group, groupTotal: group.lines.reduce((sum, line) => sum + line.lineTotal, 0) }));
    const on = lines.filter((line) => line.on);
    const listTotal = on.reduce((sum, line) => sum + line.y, 0);
    const special = on.reduce((sum, line) => sum + (line.promo === 'free' ? line.y : 0), 0);
    const renewal = on.reduce((sum, line) => sum + line.lineRenewal, 0);
    const giftValue = on.reduce((sum, line) => sum + line.gift, 0);
    const total = Math.max(0, listTotal - special);
    // Tỷ lệ mỗi nhóm module trong tổng tiền của giai đoạn, để vẽ biểu đồ — tính sẵn ở đây, quote.js chỉ vẽ.
    const chart = total > 0 ? groups.filter((group) => group.groupTotal > 0).map((group) => ({ id: group.id, name: group.name, groupTotal: group.groupTotal, pct: Math.round((group.groupTotal / total) * 1000) / 10 })) : [];
    return { id: stage.id, label: stage.label, name: stage.name, lines, groups, chart, listTotal, special, renewal, giftValue, total,
      listTotalTxt: fmtMoney(listTotal), specialTxt: `−${fmtMoney(special)}`, renewalTxt: fmtMoney(renewal), giftValueTxt: fmtMoney(giftValue), totalTxt: fmtMoney(total) };
  });
  const show = quote?.show || {};
  // Tổng ngân sách gộp cả hai giai đoạn: khung tối hiển thị ở đầu trang báo giá (ROADMAP quyết định 46),
  // liệt kê từng hạng mục kèm màu riêng — chỉ để xem, không cho khách tick bật/tắt.
  const allOn = stages.flatMap((stage) => stage.lines.filter((line) => line.on));
  const summary = {
    listTotal: stages.reduce((sum, s) => sum + s.listTotal, 0), total: stages.reduce((sum, s) => sum + s.total, 0),
    special: stages.reduce((sum, s) => sum + s.special, 0), renewal: stages.reduce((sum, s) => sum + s.renewal, 0),
    giftValue: stages.reduce((sum, s) => sum + s.giftValue, 0),
    lines: allOn.map((line, i) => ({ name: line.name, price: line.lineTotal, priceTxt: line.promo === 'free' ? 'Miễn phí' : line.yTxt, color: i % 6 })),
  };
  summary.listTotalTxt = fmtMoney(summary.listTotal); summary.totalTxt = fmtMoney(summary.total);
  summary.specialTxt = fmtMoney(summary.special); summary.renewalTxt = fmtMoney(summary.renewal); summary.giftValueTxt = fmtMoney(summary.giftValue);
  return { date: quote?.date || '', customer: quote?.customer || {}, client: quote?.client || '', logo: quote?.logo || '', show, stages, summary, gift: giftFor(root, quote?.date),
    after: findContent(root, 'aftersale', show.after),
    notes: findContent(root, 'notes', show.notes) };
}

module.exports = { catalog, findItem, findContent, addCustomItem, giftFor, describeQuote, fmtMoney };
