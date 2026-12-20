'use strict';
// QUOTE ENGINE — tính toán thuần (không đụng file, không đụng mạng) cho Quote Builder.
// Theo docs/specs/quote-builder-spec.md. Giá được CHỐT (snapshot) ngay khi ghép module vào
// giai đoạn — engine không đọc lại price-modules.json cho các dòng đã chốt, chỉ dùng lúc thêm mới.

const fs = require('node:fs');
const path = require('node:path');
const { file: workspaceFile } = require('../proposal-builder/workspace.cjs');

class UserError extends Error { constructor(message) { super(message); } }
const fail = (message) => { throw new UserError(message); };

function loadModules(root) {
  const file = workspaceFile(root, 'library', 'pricing', 'price-modules.json');
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  return new Map(data.modules.map((m) => [m.id, m]));
}

/* ----- Một quote rỗng ----- */
function emptyQuote(customerName) {
  return {
    customerName: String(customerName || ''),
    quoteDate: new Date().toISOString().slice(0, 10),
    phases: [{ name: 'Giai đoạn 1', items: [], customLines: [] }],
    operations: null, // { moduleId, name, monthlyPrices:{month1,month2plus}, months, confirm }
    giftBundle: null, // snapshot của module PRICE-PROMO khi chọn, hoặc null nếu không dùng
  };
}

function addPhase(quote, name) {
  const index = quote.phases.length + 1;
  quote.phases.push({ name: name || `Giai đoạn ${index}`, items: [], customLines: [] });
  return quote;
}

/* ----- Ghép module vào giai đoạn (chốt giá tại thời điểm này) ----- */
// cycleKey: mức giá trong module.prices muốn dùng (vd "year1", "renewal", "default"...)
function addModuleToPhase(quote, phaseIndex, modulesById, moduleId, cycleKey, overridePrice) {
  const phase = quote.phases[phaseIndex] || fail('Không có giai đoạn này.');
  const module = modulesById.get(moduleId) || fail(`Không tìm thấy module ${moduleId} trong thư viện.`);
  if (module.billing === 'monthly_roadmap') fail('Module Vận hành không ghép vào giai đoạn — dùng khối Vận hành riêng (setOperations).');
  const priceEntry = module.prices[cycleKey] || fail(`Module ${moduleId} không có mức giá "${cycleKey}".`);

  // Chặn trùng cấp: cùng productGroup trong cùng giai đoạn thì module mới THAY THẾ module cũ, không cộng thêm.
  if (module.productGroup) {
    phase.items = phase.items.filter((item) => item.productGroup !== module.productGroup);
  }

  phase.items.push({
    moduleId: module.id,
    productGroup: module.productGroup || null,
    name: module.name,
    unit: priceEntry.unit,
    cycle: priceEntry.cycle,
    cycleKey,
    price: overridePrice ?? priceEntry.price,
    confirm: priceEntry.price === null,
    gift: false,
    giftNote: '',
  });
  return quote;
}

function removeModuleFromPhase(quote, phaseIndex, moduleId) {
  const phase = quote.phases[phaseIndex] || fail('Không có giai đoạn này.');
  phase.items = phase.items.filter((item) => item.moduleId !== moduleId);
  return quote;
}

// Bật/tắt "Tặng kèm" (ROADMAP quyết định 47): giá vẫn hiện, không cộng vào tổng giai đoạn.
function setGiftFlag(quote, phaseIndex, moduleId, gift, giftNote) {
  const phase = quote.phases[phaseIndex] || fail('Không có giai đoạn này.');
  const item = phase.items.find((entry) => entry.moduleId === moduleId) || fail('Không tìm thấy dòng này trong giai đoạn.');
  if (gift && !String(giftNote || '').trim()) fail('Tặng kèm phải ghi chú điều kiện áp dụng.');
  item.gift = Boolean(gift);
  item.giftNote = gift ? String(giftNote).trim() : '';
  return quote;
}

/* ----- Dòng giá tự do: tên/giá tự gõ, giá có thể âm (điều chỉnh/giảm giá riêng) ----- */
function addCustomLine(quote, phaseIndex, name, price, note) {
  const phase = quote.phases[phaseIndex] || fail('Không có giai đoạn này.');
  const clean = String(name || '').trim();
  if (!clean) fail('Dòng giá tự do phải có tên.');
  if (!Number.isFinite(price)) fail('Giá phải là một số.');
  phase.customLines.push({ name: clean, price, note: String(note || '').trim() });
  return quote;
}

function removeCustomLine(quote, phaseIndex, lineIndex) {
  const phase = quote.phases[phaseIndex] || fail('Không có giai đoạn này.');
  phase.customLines.splice(lineIndex, 1);
  return quote;
}

/* ----- Vận hành: khối riêng, không ghép theo giai đoạn (ROADMAP quyết định 49) -----
   tổng = giá tháng đầu + (số tháng - 1) × giá từ tháng 2 */
function setOperations(quote, modulesById, moduleId, months) {
  if (moduleId === null) { quote.operations = null; return quote; }
  const module = modulesById.get(moduleId) || fail(`Không tìm thấy module ${moduleId} trong thư viện.`);
  if (module.billing !== 'monthly_roadmap') fail(`${moduleId} không phải module Vận hành.`);
  const m = Number(months);
  if (!Number.isInteger(m) || m < 1) fail('Số tháng phải là số nguyên từ 1 trở lên.');
  const month1 = module.prices.month1 ?? module.prices.default;
  const month2plus = module.prices.month2plus ?? null;
  quote.operations = {
    moduleId: module.id,
    name: module.name,
    months: m,
    month1Price: month1?.price ?? null,
    month2plusPrice: month2plus?.price ?? null,
    confirm: month1?.price == null || (m > 1 && month2plus?.price == null),
  };
  return quote;
}

function operationsTotal(quote) {
  const op = quote.operations;
  if (!op || op.confirm) return op && op.confirm ? null : 0;
  return op.month1Price + (op.months - 1) * (op.month2plusPrice ?? 0);
}

/* ----- Gói khuyến mãi tháng (module loại promo, giá trị tách riêng, KHÔNG trừ vào tổng) ----- */
function setGiftBundle(quote, modulesById, moduleId, quoteMonth, quoteYear) {
  if (moduleId === null) { quote.giftBundle = null; return quote; }
  const module = modulesById.get(moduleId) || fail(`Không tìm thấy module ${moduleId} trong thư viện.`);
  if (module.type !== 'promo') fail(`${moduleId} không phải module khuyến mãi.`);
  quote.giftBundle = {
    moduleId: module.id,
    title: module.name.replace('{month}', String(quoteMonth)).replace('{year}', String(quoteYear)),
    total: module.prices.default?.price ?? null,
    items: module.giftItems || [],
  };
  return quote;
}

/* ----- Tổng ----- */
function phaseTotal(phase) {
  let confirmPending = false;
  let total = 0;
  for (const item of phase.items) {
    if (item.gift) continue; // tặng kèm: không cộng vào tổng
    if (item.price === null) { confirmPending = true; continue; }
    total += item.price;
  }
  for (const line of phase.customLines) total += line.price;
  return { total, confirmPending };
}

function quoteTotal(quote) {
  let total = 0, confirmPending = false;
  for (const phase of quote.phases) {
    const t = phaseTotal(phase);
    total += t.total;
    confirmPending = confirmPending || t.confirmPending;
  }
  const opsTotal = operationsTotal(quote);
  if (opsTotal === null) confirmPending = true; else total += opsTotal;
  return { total, confirmPending, operationsTotal: opsTotal };
}

module.exports = {
  UserError,
  loadModules,
  emptyQuote,
  addPhase,
  addModuleToPhase,
  removeModuleFromPhase,
  setGiftFlag,
  addCustomLine,
  removeCustomLine,
  setOperations,
  operationsTotal,
  setGiftBundle,
  phaseTotal,
  quoteTotal,
};
