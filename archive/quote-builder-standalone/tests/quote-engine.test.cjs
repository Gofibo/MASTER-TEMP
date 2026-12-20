'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const engine = require('../quote-engine.cjs');

const root = path.resolve(__dirname, '..', '..');

test('nạp được thư viện module giá', () => {
  const modules = engine.loadModules(root);
  assert.ok(modules.size > 0);
  assert.ok(modules.has('PRICE-CORE-001'));
});

test('chặn trùng cấp: chọn 2 module cùng productGroup trong 1 giai đoạn thì module sau thay module trước', () => {
  const modules = engine.loadModules(root);
  const cdpTiers = [...modules.values()].filter((m) => m.productGroup === 'cdp');
  assert.ok(cdpTiers.length >= 2, 'cần ít nhất 2 cấp CDP để test');
  let quote = engine.emptyQuote('Khách test');
  quote = engine.addModuleToPhase(quote, 0, modules, cdpTiers[0].id, 'default');
  quote = engine.addModuleToPhase(quote, 0, modules, cdpTiers[1].id, 'default');
  assert.equal(quote.phases[0].items.length, 1, 'phải chỉ còn 1 dòng CDP trong giai đoạn');
  assert.equal(quote.phases[0].items[0].moduleId, cdpTiers[1].id);
});

test('module không có productGroup thì cộng dồn được nhiều cái', () => {
  const modules = engine.loadModules(root);
  const features = [...modules.values()].filter((m) => m.type === 'feature' && !m.productGroup && m.prices.default?.price != null).slice(0, 2);
  assert.equal(features.length, 2);
  let quote = engine.emptyQuote('Khách test');
  quote = engine.addModuleToPhase(quote, 0, modules, features[0].id, 'default');
  quote = engine.addModuleToPhase(quote, 0, modules, features[1].id, 'default');
  assert.equal(quote.phases[0].items.length, 2);
});

test('giá chốt tại thời điểm ghép: sửa price-modules trong bộ nhớ sau khi ghép không ảnh hưởng quote', () => {
  const modules = engine.loadModules(root);
  const any = [...modules.values()].find((m) => m.prices.default?.price != null);
  let quote = engine.emptyQuote('Khách test');
  quote = engine.addModuleToPhase(quote, 0, modules, any.id, 'default');
  const snapshotPrice = quote.phases[0].items[0].price;
  any.prices.default.price = 999999999; // giả lập thư viện đổi giá sau này
  assert.equal(quote.phases[0].items[0].price, snapshotPrice, 'giá trong quote không được đổi theo thư viện');
});

test('sửa tay giá sau khi ghép (overridePrice)', () => {
  const modules = engine.loadModules(root);
  const any = [...modules.values()].find((m) => m.prices.default?.price != null);
  let quote = engine.emptyQuote('Khách test');
  quote = engine.addModuleToPhase(quote, 0, modules, any.id, 'default', 12345);
  assert.equal(quote.phases[0].items[0].price, 12345);
});

test('dòng giá tự do: cho phép âm (giảm giá riêng)', () => {
  let quote = engine.emptyQuote('Khách test');
  quote = engine.addCustomLine(quote, 0, 'Ưu đãi giảm riêng', -10000000, 'thương lượng riêng với khách');
  const t = engine.phaseTotal(quote.phases[0]);
  assert.equal(t.total, -10000000);
});

test('dòng giá tự do: không có tên thì báo lỗi', () => {
  const quote = engine.emptyQuote('Khách test');
  assert.throws(() => engine.addCustomLine(quote, 0, '  ', 1000), engine.UserError);
});

test('tặng kèm: giá hiện nhưng không cộng vào tổng giai đoạn, bắt buộc có ghi chú', () => {
  const modules = engine.loadModules(root);
  const any = [...modules.values()].find((m) => m.prices.default?.price != null && m.billing !== 'monthly_roadmap');
  let quote = engine.emptyQuote('Khách test');
  quote = engine.addModuleToPhase(quote, 0, modules, any.id, 'default');
  assert.throws(() => engine.setGiftFlag(quote, 0, any.id, true, ''), engine.UserError, 'thiếu ghi chú phải báo lỗi');
  quote = engine.setGiftFlag(quote, 0, any.id, true, 'Tặng kèm khi mua combo Chuyên nghiệp');
  const t = engine.phaseTotal(quote.phases[0]);
  assert.equal(t.total, 0, 'module đã tặng kèm không cộng vào tổng');
  assert.equal(quote.phases[0].items[0].price, any.prices.default.price, 'giá vẫn hiển thị để biết giá trị');
});

test('Vận hành: không cho ghép như module thường vào giai đoạn', () => {
  const modules = engine.loadModules(root);
  const ops = [...modules.values()].find((m) => m.billing === 'monthly_roadmap');
  const quote = engine.emptyQuote('Khách test');
  assert.throws(() => engine.addModuleToPhase(quote, 0, modules, ops.id, 'month1'), engine.UserError);
});

test('Vận hành: tổng = tháng đầu + (số tháng-1) × từ tháng 2, cộng vào tổng chung', () => {
  const modules = engine.loadModules(root);
  const ops = [...modules.values()].find((m) => m.billing === 'monthly_roadmap' && m.prices.month1 && m.prices.month2plus);
  let quote = engine.emptyQuote('Khách test');
  quote = engine.setOperations(quote, modules, ops.id, 3);
  const expected = ops.prices.month1.price + 2 * ops.prices.month2plus.price;
  assert.equal(engine.operationsTotal(quote), expected);
  const totals = engine.quoteTotal(quote);
  assert.equal(totals.total, expected);
});

test('Vận hành: chỉ 1 tháng thì tổng = giá tháng đầu, không cộng tháng 2', () => {
  const modules = engine.loadModules(root);
  const ops = [...modules.values()].find((m) => m.billing === 'monthly_roadmap' && m.prices.month1 && m.prices.month2plus);
  let quote = engine.emptyQuote('Khách test');
  quote = engine.setOperations(quote, modules, ops.id, 1);
  assert.equal(engine.operationsTotal(quote), ops.prices.month1.price);
});

test('Giai đoạn sau nâng cấp cấp cao hơn: tính đủ giá cấp mới, không trừ giai đoạn trước', () => {
  const modules = engine.loadModules(root);
  const cdpTiers = [...modules.values()].filter((m) => m.productGroup === 'cdp').sort((a, b) => a.prices.default.price - b.prices.default.price);
  let quote = engine.emptyQuote('Khách test');
  quote = engine.addModuleToPhase(quote, 0, modules, cdpTiers[0].id, 'default');
  quote = engine.addPhase(quote);
  quote = engine.addModuleToPhase(quote, 1, modules, cdpTiers[cdpTiers.length - 1].id, 'default');
  const totals = engine.quoteTotal(quote);
  assert.equal(totals.total, cdpTiers[0].prices.default.price + cdpTiers[cdpTiers.length - 1].prices.default.price);
});

test('Module giá null (confirm) thì báo cần xác nhận, không tự cộng 0', () => {
  const modules = engine.loadModules(root);
  const unresolved = [...modules.values()].find((m) => Object.values(m.prices).some((p) => p.price === null));
  assert.ok(unresolved, 'cần có ít nhất 1 module đang chờ xác nhận giá để test');
  const cycleKey = Object.keys(unresolved.prices).find((k) => unresolved.prices[k].price === null);
  let quote = engine.emptyQuote('Khách test');
  quote = engine.addModuleToPhase(quote, 0, modules, unresolved.id, cycleKey);
  const totals = engine.quoteTotal(quote);
  assert.equal(totals.confirmPending, true);
});

test('Gói khuyến mãi tháng: giá trị tách riêng, không cộng vào tổng', () => {
  const modules = engine.loadModules(root);
  const promo = [...modules.values()].find((m) => m.type === 'promo');
  let quote = engine.emptyQuote('Khách test');
  quote = engine.setGiftBundle(quote, modules, promo.id, 12, 2026);
  const totals = engine.quoteTotal(quote);
  assert.equal(totals.total, 0);
  assert.equal(quote.giftBundle.title.includes('12/2026'), true);
});
