'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { Readable, Writable } = require('node:stream');
const vm = require('node:vm');

const pricing = require('../proposal-builder/pricing.cjs');
const quoteBuilder = require('../proposal-builder/quote-builder.cjs');
const proposals = require('../proposal-builder/proposals.cjs');
const library = require('../proposal-builder/library.cjs');
const { checkPackage } = require('../proposal-builder/import-library.cjs');
const { startServer } = require('../proposal-builder/server.js');

const repoRoot = path.resolve(__dirname, '..');

const PNG_1X1 = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==',
  'base64'
);

function createSandbox(t) {
  const temp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'gofibo-quote-saas-')));
  for (const item of [
    'master',
    'templates',
    'proposal-builder',
    'mini-app-builder',
    'library/sections',
    'library/loyalty-flows',
    'library/use-cases',
    'library/pricing',
    'library/module-codes.json',
  ]) {
    fs.cpSync(path.join(repoRoot, item), path.join(temp, item), { recursive: true });
  }
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  return temp;
}

test('v1 -> v2 auto-migration preserves all legacy redwok quote data without data loss', (t) => {
  const temp = createSandbox(t);

  // redwok/quote.json is a genuine v1 file (no schemaVersion, no qty, no listY/listR, no discount, no validDays/paymentTerms)
  const rawV1 = JSON.parse(fs.readFileSync(path.join(temp, 'proposal-builder/quotes/redwok/quote.json'), 'utf8'));
  assert.equal(rawV1.schemaVersion, undefined);
  assert.equal(rawV1.stages.length, 2);
  assert.equal(rawV1.stages[0].items.length, 5);

  // Reading via describe() migrates seamlessly in memory
  const desc = quoteBuilder.describe(temp, 'redwok');
  assert.equal(desc.quote.schemaVersion, 2);
  assert.equal(desc.quote.client, 'REDWOK');
  assert.equal(desc.quote.date, '2026-12-18');
  assert.equal(desc.quote.validDays, 15);
  assert.deepEqual(desc.quote.paymentTerms, []);
  assert.equal(desc.quote.show.summary, true);
  assert.equal(desc.quote.show.gifts, true);
  assert.equal(desc.quote.show.paymentTerms, false);
  assert.equal(desc.quote.show.metered, true);
  assert.equal(desc.quote.stages.length, 2);
  assert.equal(desc.quote.stages[0].items.length, 5);
  assert.equal(desc.quote.stages[0].timeline, '');
  assert.deepEqual(desc.quote.stages[0].discount, { type: 'none', value: 0, note: '' });

  for (const item of desc.quote.stages[0].items) {
    assert.equal(item.qty, 1);
    assert.equal(item.listY, item.y);
    assert.equal(item.listR, item.r);
    assert.equal(item.custom, null);
    assert.equal(item.confirm, false);
  }

  // Exact totals & legacy aliases preserved
  assert.equal(desc.computed.validUntil, '02/01/2027');
  assert.equal(desc.computed.summary.netYear1, 62200000);
  assert.equal(desc.computed.summary.total, 62200000);
  assert.equal(desc.computed.grand.netTotal, 62200000);
  assert.equal(desc.computed.summary.netRenewal, 62200000);
  assert.equal(desc.computed.summary.renewal, 62200000);
  assert.equal(desc.computed.stages[0].total, 62200000);
  assert.equal(desc.computed.stages[0].totalTxt, '62.200.000đ');

  // Saving persists v2 cleanly on disk without losing any item
  quoteBuilder.save(temp, { id: 'redwok', quote: desc.quote });
  const savedOnDisk = JSON.parse(fs.readFileSync(path.join(temp, 'proposal-builder/quotes/redwok/quote.json'), 'utf8'));
  assert.equal(savedOnDisk.schemaVersion, 2);
  assert.equal(savedOnDisk.stages[0].items.length, 5);

  // Legacy v1 item with catalog confirm=true & y=0 auto-sets confirm=true
  const v1ConfirmQuote = pricing.normalizeQuote(temp, {
    client: 'Legacy Confirm',
    date: '2026-12-20',
    stages: [{
      id: 'p1',
      label: 'GIAI ĐOẠN 01',
      name: 'Triển khai',
      items: [{ priceId: 'integration.pos_erp_sync:custom_request', on: true, y: 0, r: 0, promo: 'none' }],
    }],
  });
  assert.equal(v1ConfirmQuote.stages[0].items[0].confirm, true);
});

test('Exact Spec 2.1/2.3 SaaS calculation + all 5 line promo modes + qty + negotiated price delta', (t) => {
  const temp = createSandbox(t);
  const { id } = quoteBuilder.create(temp, { name: 'Công ty TNHH Cà Phê Phương Nam' });

  // Exact scenario from docs/specs/quote-builder-saas.md sections 2.1 & 2.3
  const specQuote = {
    schemaVersion: 2,
    client: 'Công ty TNHH Cà Phê Phương Nam',
    date: '2026-12-20',
    validDays: 15,
    heading: {
      title: 'Báo giá giải pháp',
      titleHl: 'Zalo Mini App & CDP Loyalty',
      desc: 'Đề xuất lộ trình triển khai cho hệ thống 5 chi nhánh.',
    },
    paymentTerms: [
      { id: 't1', label: 'Đợt 1 · Ký hợp đồng', pct: 50, note: 'Khởi tạo hạ tầng & thiết kế Mini App' },
      { id: 't2', label: 'Đợt 2 · Nghiệm thu & Go-live', pct: 50, note: 'Bàn giao tài khoản và đào tạo vận hành' },
    ],
    show: { summary: true, gifts: true, after: 'service.aftersale:cloud', notes: 'service.notes:standard', paymentTerms: true, metered: true },
    stages: [
      {
        id: 'p1',
        label: 'GIAI ĐOẠN 01',
        name: 'Triển khai nền tảng lõi',
        timeline: 'Tháng 1–2 · 4 tuần',
        discount: { type: 'percent', value: 5, note: 'Ưu đãi ký hợp đồng trong tháng 12' },
        items: [
          {
            lineId: 'l-01',
            priceId: 'sales.miniapp_store:basic_year1',
            custom: null,
            on: true,
            qty: 1,
            cycle: 'year1',
            listY: 10800000,
            y: 10800000,
            listR: 10800000,
            r: 5400000,
            confirm: false,
            promo: 'none',
            discountValue: 0,
            freeR: false,
            months: 0,
            promoNote: '',
          },
          {
            lineId: 'l-02',
            priceId: 'data.customer_360:cdp_pro',
            custom: null,
            on: true,
            qty: 1,
            cycle: 'year1',
            listY: 15000000,
            y: 15000000,
            listR: 15000000,
            r: 15000000,
            confirm: false,
            promo: 'bonus',
            discountValue: 0,
            freeR: false,
            months: 3,
            promoNote: 'Tặng thêm 3 tháng sử dụng',
          },
          {
            lineId: 'l-03',
            priceId: null,
            custom: {
              name: 'Tích hợp POS nội bộ chi nhánh',
              group: 'Tuỳ biến',
              folder: 'custom',
              cycle: 'one-time',
              unit: 'chi nhánh',
              note: 'Đồng bộ đơn hàng & điểm thưởng theo thời gian thực',
            },
            on: true,
            qty: 5,
            cycle: 'one-time',
            listY: 2000000,
            y: 2000000,
            listR: 999999, // Must be forced to 0 because one-time!
            r: 999999,
            confirm: false,
            promo: 'discount_percent',
            discountValue: 20,
            freeR: false,
            months: 0,
            promoNote: 'Ưu đãi triển khai từ 5 chi nhánh',
          },
          {
            lineId: 'l-04',
            priceId: 'data.customer_360:cdp_token_topup',
            custom: null,
            on: true,
            qty: 1,
            cycle: 'metered',
            listY: 1200000,
            y: 1200000,
            listR: 500000,
            r: 500000,
            confirm: false,
            promo: 'none',
            discountValue: 0,
            freeR: false,
            months: 0,
            promoNote: 'Tính theo lượng token thực tế vượt định mức gói',
          },
        ],
      },
    ],
  };

  quoteBuilder.save(temp, { id, quote: specQuote });
  const { computed } = quoteBuilder.describe(temp, id);
  const s1 = computed.stages[0];

  assert.equal(computed.validUntil, '04/01/2027');
  assert.equal(s1.listTotal, 35800000);
  assert.equal(s1.afterLine, 33800000);
  assert.equal(s1.lineSavings, 2000000);
  assert.equal(s1.stageDiscount, 1690000);
  assert.equal(s1.totalDiscount, 3690000);
  assert.equal(s1.savingsTotal, 3690000);
  assert.equal(s1.savingPct, 10.3);
  assert.equal(s1.savingsPercent, 10.3);
  assert.equal(s1.netYear1, 32110000);
  assert.equal(s1.netTotal, 32110000);
  assert.equal(s1.total, 32110000);
  assert.equal(s1.netRenewal, 20400000);
  assert.equal(s1.renewalTotal, 20400000);
  assert.equal(s1.listRenewal, 25800000);
  assert.equal(s1.giftValue, 3750000);
  assert.equal(s1.meteredLines.length, 1);
  assert.equal(s1.meteredItems.length, 1);
  assert.equal(s1.fixedLines.length, 3);
  assert.equal(s1.confirmLines.length, 0);

  // One-time custom item forced r=0, listR=0
  const posLine = s1.fixedLines.find((l) => l.lineId === 'l-03');
  assert.equal(posLine.r, 0);
  assert.equal(posLine.listR, 0);
  assert.equal(posLine.lineNetY, 8000000);

  // Grand summary & payment schedule exact match
  assert.equal(computed.grand.netTotal, 32110000);
  assert.equal(computed.paymentSchedule.length, 2);
  assert.equal(computed.paymentSchedule[0].amount, 16055000);
  assert.equal(computed.paymentSchedule[1].amount, 16055000);
  assert.equal(computed.paymentSchedule[0].amount + computed.paymentSchedule[1].amount, 32110000);

  // Now test all 5 line promo modes + negotiated delta + monthly bonus + listY < y clamping
  const promoCheck = pricing.describeQuote(temp, {
    schemaVersion: 2,
    client: 'Promo Matrix',
    date: '2026-12-20',
    stages: [{
      id: 'p1',
      label: 'GIAI ĐOẠN 01',
      name: 'Ma trận ưu đãi',
      discount: { type: 'none', value: 0, note: '' },
      items: [
        // 1. Negotiated delta (listY 15M vs y 12M, qty 2 => list 30M, net 24M, saving 6M)
        {
          lineId: 'm1',
          custom: { name: 'Negotiated', folder: 'core', cycle: 'year1', unit: 'gói' },
          on: true,
          qty: 2,
          listY: 15000000,
          y: 12000000,
          listR: 12000000,
          r: 10000000,
          promo: 'none',
        },
        // 2. discount_amount exceeding lineBaseY => clamped to 0, never negative
        {
          lineId: 'm2',
          custom: { name: 'Flat Discount Capped', folder: 'addon', cycle: 'one-time', unit: 'gói' },
          on: true,
          qty: 1,
          listY: 5000000,
          y: 5000000,
          promo: 'discount_amount',
          discountValue: 9000000,
        },
        // 3. free with freeR=false => Year1=0, Renewal=6M
        {
          lineId: 'm3',
          custom: { name: 'Free Y1 Only', folder: 'addon', cycle: 'year1', unit: 'gói' },
          on: true,
          qty: 1,
          listY: 6000000,
          y: 6000000,
          listR: 6000000,
          r: 6000000,
          promo: 'free',
          freeR: false,
        },
        // 4. free with freeR=true => Year1=0, Renewal=0
        {
          lineId: 'm4',
          custom: { name: 'Free Both', folder: 'addon', cycle: 'year1', unit: 'gói' },
          on: true,
          qty: 1,
          listY: 4000000,
          y: 4000000,
          listR: 4000000,
          r: 4000000,
          promo: 'free',
          freeR: true,
        },
        // 5. bonus on monthly cycle: y=1M, qty=2, months=3 => gift = 1M*2*3 = 6M (not deducted from net 2M!)
        {
          lineId: 'm5',
          custom: { name: 'Ops Monthly Bonus', folder: 'ops', cycle: 'monthly', unit: 'tháng' },
          on: true,
          qty: 2,
          listY: 500000, // listY < y => must clamp listY to 1,000,000 so saving is 0, never negative!
          y: 1000000,
          listR: 0,
          r: 0,
          promo: 'bonus',
          months: 3,
        },
        // 6. Disabled item (on: false) => excluded completely
        {
          lineId: 'm6',
          custom: { name: 'Disabled', folder: 'service', cycle: 'one-time', unit: 'buổi' },
          on: false,
          qty: 10,
          listY: 1000000,
          y: 1000000,
          promo: 'none',
        },
      ],
    }],
  });

  const st = promoCheck.stages[0];
  assert.equal(st.fixedLines.length, 5);
  // m1: list 30M, net 24M, saving 6M, renewal 20M
  // m2: list 5M, net 0, saving 5M, renewal 0
  // m3: list 6M, net 0, saving 6M, renewal 6M
  // m4: list 4M, net 0, saving 4M, renewal 0
  // m5: list 2M (clamped from 1M), net 2M, saving 0, gift 6M
  assert.equal(st.listTotal, 47000000);
  assert.equal(st.netYear1, 26000000);
  assert.equal(st.totalDiscount, 21000000);
  assert.equal(st.netRenewal, 26000000);
  assert.equal(st.giftValue, 6000000);
  const m5 = st.fixedLines.find((l) => l.lineId === 'm5');
  assert.equal(m5.listY, 1000000);
  assert.equal(m5.lineSavingY, 0);
  assert.equal(m5.lineGiftY, 6000000);
});

test('Multi-stage (1, 3, 6 stages + >6 clamp) & stage-level percent/amount discounts with non-negative clamping', (t) => {
  const temp = createSandbox(t);
  const { id } = quoteBuilder.create(temp, { name: 'Multi Stage Corp' });

  // 8 stages sent -> clamped to 6; forged priceId dropped; forged totals ignored
  const stagesInput = Array.from({ length: 8 }, (_, i) => ({
    id: `stage-${i + 1}`,
    label: `GIAI ĐOẠN 0${i + 1}`,
    name: `Pha ${i + 1}`,
    timeline: `Tháng ${i + 1}`,
    discount: i === 0
      ? { type: 'percent', value: 10, note: 'CK 10%' }
      : i === 1
        ? { type: 'amount', value: 50000000, note: 'CK vượt tổng -> kẹp về 0' }
        : { type: 'none', value: 0, note: '' },
    items: [
      {
        priceId: 'sales.miniapp_store:basic_year1',
        on: true,
        qty: 1,
        listY: 10000000,
        y: 10000000,
        listR: 5000000,
        r: 5000000,
        promo: 'none',
      },
      // Forged unknown priceId must be rejected by sanitize()!
      {
        priceId: 'forged.evil_item:999',
        on: true,
        qty: 1,
        y: 99999999,
      },
    ],
  }));

  quoteBuilder.save(temp, {
    id,
    quote: {
      schemaVersion: 2,
      client: 'Multi Stage Corp',
      date: '2026-12-20',
      stages: stagesInput,
      computed: { grand: { netTotal: 1 } }, // Forged browser computed ignored
    },
  });

  const desc = quoteBuilder.describe(temp, id);
  assert.equal(desc.quote.stages.length, 6, 'Max 6 stages enforced');
  assert.equal(desc.quote.stages[0].items.length, 1, 'Forged priceId rejected');

  // Stage 1: 10M - 10% = 9M
  assert.equal(desc.computed.stages[0].stageDiscount, 1000000);
  assert.equal(desc.computed.stages[0].netYear1, 9000000);
  // Stage 2: 10M - 50M capped => stageDiscount = 10M, netYear1 = 0 (never negative!)
  assert.equal(desc.computed.stages[1].stageDiscount, 10000000);
  assert.equal(desc.computed.stages[1].netYear1, 0);
  // Stages 3..6: 4 * 10M = 40M; catalog list price for basic_year1 is 10.8M * 6 = 64.8M
  assert.equal(desc.computed.grand.netTotal, 49000000);
  assert.equal(desc.computed.grand.listTotal, 64800000);
  assert.equal(desc.computed.grand.savingsTotal, 15800000);

  // Also verify 1-stage and 3-stage quotes work cleanly
  quoteBuilder.save(temp, {
    id,
    quote: { ...desc.quote, stages: desc.quote.stages.slice(0, 1) },
  });
  assert.equal(quoteBuilder.describe(temp, id).quote.stages.length, 1);

  quoteBuilder.save(temp, {
    id,
    quote: { ...desc.quote, stages: desc.quote.stages.slice(0, 3) },
  });
  assert.equal(quoteBuilder.describe(temp, id).quote.stages.length, 3);
});

test('3-stream separation (Fixed vs Metered/Token vs Confirm) + quote-local custom vs permanent addCustomItem', (t) => {
  const temp = createSandbox(t);
  const priceFile = path.join(temp, 'library/pricing/price-items.json');
  const beforeCount = JSON.parse(fs.readFileSync(priceFile, 'utf8')).items.length;

  // Permanent addCustomItem supports optional cycle, unit, group, note and always uses folder='custom'
  const perm = pricing.addCustomItem(temp, {
    name: 'Tích hợp ERP SAP riêng',
    price: 35000000,
    cycle: 'one-time',
    unit: 'dự án',
    group: 'Tích hợp Enterprise',
    note: 'Đồng bộ đơn hàng & công nợ 2 chiều',
  });
  assert.equal(perm.folder, 'custom');
  assert.equal(perm.cycle, 'one-time');
  assert.equal(perm.unit, 'dự án');
  assert.equal(perm.group, 'Tích hợp Enterprise');
  assert.equal(JSON.parse(fs.readFileSync(priceFile, 'utf8')).items.length, beforeCount + 1);

  // Quote-specific custom item MUST NOT write to price-items.json
  const { id } = quoteBuilder.create(temp, { name: 'Stream Isolation Co' });
  quoteBuilder.save(temp, {
    id,
    quote: {
      schemaVersion: 2,
      client: 'Stream Isolation Co',
      date: '2026-12-20',
      stages: [{
        id: 'p1',
        label: 'GIAI ĐOẠN 01',
        name: 'Tách luồng chuẩn',
        items: [
          // Stream A (fixed): permanent custom item
          { priceId: perm.id, on: true, qty: 1, listY: 35000000, y: 35000000, cycle: 'one-time', confirm: false },
          // Stream A (fixed): quote-local custom item
          {
            priceId: null,
            custom: { name: 'Đào tạo onsite tại HCM', group: 'Dịch vụ', folder: 'service', cycle: 'one-time', unit: 'buổi', note: '2 buổi trực tiếp' },
            on: true,
            qty: 2,
            listY: 3000000,
            y: 3000000,
            confirm: false,
          },
          // Stream B (metered): catalog token folder item (even if price=1,800,000 & cycle='year', folder='token' -> metered!)
          { priceId: 'sales.multi_store:order_routing', on: true, qty: 1, listY: 1800000, y: 1800000, confirm: false },
          // Stream B (metered): quote-local custom metered item
          {
            priceId: null,
            custom: { name: 'Phí ZNS theo tin nhắn', group: 'Token', folder: 'token', cycle: 'metered', unit: 'tin', note: 'Theo đơn giá Zalo' },
            on: true,
            qty: 1,
            listY: 300,
            y: 300,
            confirm: false,
          },
          // Stream C (confirm): catalog confirm item + quote-local confirm item
          { priceId: 'integration.pos_erp_sync:custom_request', on: true, qty: 1, listY: 10000000, y: 10000000, confirm: true },
          {
            priceId: null,
            custom: { name: 'Tuỳ biến báo cáo BI', group: 'Tuỳ biến', folder: 'custom', cycle: 'one-time', unit: 'gói', note: 'Chờ BA khảo sát' },
            on: true,
            qty: 1,
            listY: 5000000,
            y: 5000000,
            confirm: true,
          },
        ],
      }],
    },
  });

  // price-items.json count unchanged by quote-local custom items
  assert.equal(JSON.parse(fs.readFileSync(priceFile, 'utf8')).items.length, beforeCount + 1);

  const { computed } = quoteBuilder.describe(temp, id);
  // Fixed subtotal = 35M + 2*3M = 41M ONLY! Metered & Confirm excluded!
  assert.equal(computed.summary.netYear1, 41000000);
  assert.equal(computed.summary.listTotal, 41000000);
  assert.equal(computed.summary.fixedCount, 2);
  assert.equal(computed.summary.meteredCount, 2);
  assert.equal(computed.summary.confirmCount, 2);
  assert.equal(computed.summary.meteredItems.length, 2);
  assert.equal(computed.summary.confirmItems.length, 2);
  assert.ok(computed.warnings.some((w) => w.includes('Cần xác nhận')));
});

test('paymentTerms exact VND rounding adjustment + percent alias + validDays calendar math', (t) => {
  const temp = createSandbox(t);

  // Uneven total 10,000,001đ split 33.3% / 33.3% / 33.4% must sum to EXACT 10,000,001đ!
  const calc = pricing.describeQuote(temp, {
    schemaVersion: 2,
    client: 'Rounding Precision',
    date: '2024-02-28',
    validDays: 1, // Leap year test -> 29/02/2024
    paymentTerms: [
      { label: 'Đợt 1', percent: 33.3, note: 'Ký HĐ' },
      { label: 'Đợt 2', percent: 33.3, note: 'UAT' },
      { label: 'Đợt 3', percent: 33.4, note: 'Go-live' },
    ],
    stages: [{
      id: 'p1',
      label: 'GIAI ĐOẠN 01',
      name: 'Gói lẻ',
      items: [{
        custom: { name: 'Hạng mục lẻ', folder: 'core', cycle: 'one-time', unit: 'gói' },
        on: true,
        qty: 1,
        listY: 10000001,
        y: 10000001,
      }],
    }],
  });

  assert.equal(calc.validUntil, '29/02/2024');
  assert.equal(calc.paymentPctTotal, 100);
  assert.equal(calc.warnings.length, 0);
  assert.equal(calc.paymentSchedule.length, 3);
  const sumSchedule = calc.paymentSchedule.reduce((s, r) => s + r.amount, 0);
  assert.equal(sumSchedule, 10000001);
  assert.equal(calc.paymentSchedule[0].pct, 33.3);
  assert.equal(calc.paymentSchedule[0].percent, 33.3);

  // Non-100% payment terms warns but does not throw
  const warnCalc = pricing.describeQuote(temp, {
    schemaVersion: 2,
    client: 'Partial Terms',
    date: '2026-12-20',
    validDays: 999, // clamped to 365
    paymentTerms: [{ label: 'Đợt 1', pct: 60, note: '' }],
    stages: [{
      id: 'p1',
      label: 'GIAI ĐOẠN 01',
      name: 'Test',
      items: [{ custom: { name: 'A', folder: 'core', cycle: 'one-time' }, on: true, qty: 1, y: 10000000 }],
    }],
  });
  assert.equal(warnCalc.validDays, 365);
  assert.equal(warnCalc.paymentSchedule[0].amount, 6000000);
  assert.ok(warnCalc.warnings.some((w) => w.includes('60%')));
});

test('quoteBuilder.duplicate & HTTP POST /api/quote-duplicate clone cleanly with logo & reset library link', async (t) => {
  const temp = createSandbox(t);
  const { id } = quoteBuilder.create(temp, { name: 'Khách Gốc SaaS' });
  quoteBuilder.setLogo(temp, { id, type: 'image/png', data: PNG_1X1.toString('base64') });
  quoteBuilder.save(temp, {
    id,
    quote: {
      ...quoteBuilder.describe(temp, id).quote,
      stages: [{
        id: 'p1',
        label: 'GIAI ĐOẠN 01',
        name: 'Triển khai',
        timeline: '4 tuần',
        discount: { type: 'percent', value: 5, note: 'CK' },
        items: [{ priceId: 'sales.miniapp_store:basic_year1', on: true, qty: 2, listY: 10800000, y: 10800000, listR: 5400000, r: 5400000 }],
      }],
    },
  });
  // Export original to library
  quoteBuilder.toLibrary(temp, { id });
  assert.ok(quoteBuilder.describe(temp, id).library);

  // Duplicate via HTTP endpoint (in-process via handleRequest, works in any sandbox)
  const srv = await startServer({ root: temp, port: 0, embedded: true, noAutoOpen: true });
  t.after(() => srv.close());
  const origin = `http://127.0.0.1:${srv.port}`;

  const invoke = (method, reqPath, { headers = {}, body = null } = {}) => new Promise((resolve) => {
    const req = new Readable({ read() {} });
    req.method = method;
    req.url = reqPath;
    req.headers = { host: `127.0.0.1:${srv.port}`, ...headers };
    const chunks = [];
    let status = 200;
    const res = new Writable({
      write(chunk, _enc, cb) { chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)); cb(); },
    });
    res.writeHead = (code) => { status = code; return res; };
    res.on('finish', () => {
      const buf = Buffer.concat(chunks);
      resolve({ status, text: () => buf.toString('utf8'), json: () => JSON.parse(buf.toString('utf8')) });
    });
    srv.handleRequest(req, res);
    if (body !== null) req.push(Buffer.from(String(body), 'utf8'));
    req.push(null);
  });

  const res = await invoke('POST', '/api/quote-duplicate', {
    headers: { 'content-type': 'application/json', origin },
    body: JSON.stringify({ id }),
  });
  assert.equal(res.status, 200);
  const dup = res.json();
  assert.ok(dup.id && dup.id !== id);

  const dupDesc = quoteBuilder.describe(temp, dup.id);
  assert.equal(dupDesc.quote.client, 'Khách Gốc SaaS (Bản sao)');
  assert.equal(dupDesc.logo, 'assets/logo.png');
  assert.equal(dupDesc.library, null, 'Duplicated quote must be a fresh draft without original library link');
  assert.equal(dupDesc.computed.summary.netYear1, Math.round(21600000 * 0.95));

  // Verify live preview route serves rendered HTML & CSS & JS
  const htmlRes = await invoke('GET', `/bao-gia/${dup.id}/`);
  assert.equal(htmlRes.status, 200);
  const html = htmlRes.text();
  assert.ok(html.includes('../../master/tokens.css'));
  assert.ok(html.includes('../../library/sections/_shared/section.css'));
  assert.ok(html.includes('window.CNV_SECTION_QUOTE'));
  assert.equal((await invoke('GET', `/bao-gia/${dup.id}/quote.css`)).status, 200);
  assert.equal((await invoke('GET', `/bao-gia/${dup.id}/quote.js`)).status, 200);
});

test('Modern SaaS HTML/CSS/JS output passes checkPackage, saveModule, approve, proposals.add & exportProposal', (t) => {
  const temp = createSandbox(t);
  const { id } = quoteBuilder.create(temp, { name: 'Alpha Retail </script><img src=x onerror=1>' });
  quoteBuilder.setLogo(temp, { id, type: 'image/png', data: PNG_1X1.toString('base64') });

  const base = quoteBuilder.describe(temp, id).quote;
  quoteBuilder.save(temp, {
    id,
    quote: {
      ...base,
      date: '2026-12-20',
      validDays: 20,
      heading: {
        title: 'Báo giá giải pháp',
        titleHl: 'Omnichannel Loyalty',
        desc: 'Gói chuẩn triển khai toàn quốc </script>',
      },
      paymentTerms: [
        { id: 't1', label: 'Đợt 1 · Ký HĐ', pct: 40, note: 'Khởi tạo' },
        { id: 't2', label: 'Đợt 2 · UAT', pct: 40, note: 'Kiểm thử' },
        { id: 't3', label: 'Đợt 3 · Go-live', pct: 20, note: 'Nghiệm thu' },
      ],
      stages: [
        {
          id: 'p1',
          label: 'GIAI ĐOẠN 01',
          name: 'Nền tảng lõi',
          timeline: 'Tháng 1–2',
          discount: { type: 'percent', value: 10, note: 'Ưu đãi ký sớm' },
          items: [
            { priceId: 'sales.miniapp_store:basic_year1', on: true, qty: 1, listY: 10800000, y: 10800000, listR: 10800000, r: 5400000, promo: 'none' },
            { priceId: 'data.customer_360:cdp_token_topup', on: true, qty: 1, listY: 1200000, y: 1200000, cycle: 'metered' },
            { priceId: 'integration.pos_erp_sync:custom_request', on: true, qty: 1, confirm: true },
          ],
        },
        {
          id: 'p2',
          label: 'GIAI ĐOẠN 02',
          name: 'Mở rộng chi nhánh',
          timeline: 'Tháng 3–4',
          discount: { type: 'amount', value: 1000000, note: 'Hỗ trợ mở rộng' },
          items: [
            {
              priceId: null,
              custom: { name: 'Tích hợp POS chi nhánh', group: 'Tuỳ biến', folder: 'custom', cycle: 'one-time', unit: 'chi nhánh', note: 'Sync realtime' },
              on: true,
              qty: 5,
              listY: 2000000,
              y: 2000000,
              promo: 'discount_percent',
              discountValue: 15,
              promoNote: 'Giảm 15% gói 5 chi nhánh',
            },
          ],
        },
      ],
    },
  });

  // Render package directly and inspect offline/security/print guarantees
  const rendered = quoteBuilder.render(temp, id);
  const html = rendered.files.get('index.html').toString('utf8');
  const css = rendered.files.get('quote.css').toString('utf8');
  const js = rendered.files.get('quote.js').toString('utf8');

  // Script injection escaped safely
  assert.equal(html.includes('</script><img'), false);
  assert.ok(html.includes('\\u003c/script'));
  // Zero external resource URLs (HTML tags/attributes, CSS, JS)
  assert.equal(/<(?:script|img|link|iframe|source)\b[^>]*\b(?:src|href)\s*=\s*["'](?:https?:|\/\/)/i.test(html), false);
  assert.equal(/https?:\/\//i.test(css), false);
  assert.equal(/https?:\/\//i.test(js), false);
  // White-label check: no hardcoded CNVCDP brand in template markup/CSS/JS
  assert.equal(/CNVCDP/i.test(css), false);
  assert.equal(/CNVCDP/i.test(js), false);
  // Print A4 rules & offline auto-print hook present
  assert.ok(css.includes('@page') && css.includes('@media print') && css.includes('break-inside: avoid'));
  assert.ok(css.includes('.quote-hero h1 em') && css.includes('-webkit-text-fill-color: currentColor !important'));
  assert.ok(js.includes('beforeprint') && js.includes('window.print()'));
  assert.ok(js.includes('node.setAttribute(key, String(val))'));
  assert.ok(js.includes('line.linePromoY > 0'));
  // Verify quote.js is valid JavaScript syntax
  assert.doesNotThrow(() => new vm.Script(js, { filename: 'quote.js' }));

  // checkPackage passes with ZERO errors
  const fileList = [...rendered.files].map(([name, buf]) => ({ path: name, data: Buffer.from(buf).toString('base64') }));
  const checked = checkPackage(temp, { type: 'QUOTE', files: fileList });
  assert.deepEqual(checked.errors, []);

  // toLibrary() -> saveModule() -> approve() -> proposals.add() -> proposals.exportProposal()
  const savedMod = quoteBuilder.toLibrary(temp, { id });
  assert.match(savedMod.id, /^SEC-QUOTE-\d{3,}$/);
  assert.equal(savedMod.version, '1.0.0');
  assert.equal(savedMod.updated, false);

  // Re-exporting unchanged quote rejects duplicate export cleanly
  assert.throws(() => quoteBuilder.toLibrary(temp, { id }), /đúng bản này rồi/);

  // Approve and add to Proposal + export Proposal
  library.approve(temp, savedMod);
  for (const mod of library.listModules(temp)) library.approve(temp, mod);
  const prop = proposals.create(temp, { name: 'Alpha Retail Proposal', consultant: 'GOFIBO Sales' });
  proposals.add(temp, { id: prop.id, module: savedMod.id });
  proposals.exportProposal(temp, { id: prop.id });

  const exportedQuoteHtmlPath = path.join(temp, 'output', prop.id, 'sections', 'bao-gia', 'index.html');
  assert.ok(fs.existsSync(exportedQuoteHtmlPath));
  const exportedQuoteHtml = fs.readFileSync(exportedQuoteHtmlPath, 'utf8');
  assert.ok(exportedQuoteHtml.includes('../../master/tokens.css'));
  assert.ok(exportedQuoteHtml.includes('../../master/section.js'));
  assert.ok(exportedQuoteHtml.includes('window.CNV_SECTION_QUOTE'));
});

test('Review hardening: list() summary/approved fields, anti-ratcheting listY/listR, deterministic lineId, safe logo path', (t) => {
  const temp = createSandbox(t);
  const { id } = quoteBuilder.create(temp, { name: 'Hardening Test Co' });

  // 1. Anti-ratcheting for catalog & custom items
  quoteBuilder.save(temp, {
    id,
    quote: {
      schemaVersion: 2,
      client: 'Hardening Test Co',
      date: '2026-12-20',
      stages: [{
        id: 'p1',
        label: 'GIAI ĐOẠN 01',
        name: 'Anti-ratchet',
        items: [
          // Catalog item basic_year1 (cat.price = 10.8M): user temporarily types y = 20M
          { lineId: 'c1', priceId: 'sales.miniapp_store:basic_year1', on: true, qty: 1, listY: 20000000, y: 20000000, listR: 20000000, r: 20000000 },
          // Custom item: listY = 5M, user temporarily types y = 8M
          { lineId: 'c2', custom: { name: 'Custom Service', folder: 'custom', cycle: 'year1', unit: 'gói' }, on: true, qty: 1, listY: 5000000, y: 8000000, listR: 5000000, r: 8000000 },
        ],
      }],
    },
  });

  // Stored listY/listR MUST NOT ratchet upward to 20M or 8M!
  const storedHigh = quoteBuilder.describe(temp, id);
  assert.equal(storedHigh.quote.stages[0].items[0].listY, 10800000);
  assert.equal(storedHigh.quote.stages[0].items[0].listR, 10800000);
  assert.equal(storedHigh.quote.stages[0].items[1].listY, 5000000);
  assert.equal(storedHigh.quote.stages[0].items[1].listR, 5000000);
  // Transient computed listY uses max(listY, y) so savings are never negative
  assert.equal(storedHigh.computed.stages[0].fixedLines[0].lineSavingY, 0);
  assert.equal(storedHigh.computed.stages[0].fixedLines[1].lineSavingY, 0);

  // User corrects y back down to 10.8M and 5M -> zero fake savings!
  quoteBuilder.save(temp, {
    id,
    quote: {
      ...storedHigh.quote,
      stages: [{
        ...storedHigh.quote.stages[0],
        items: [
          { ...storedHigh.quote.stages[0].items[0], y: 10800000, r: 10800000 },
          { ...storedHigh.quote.stages[0].items[1], y: 5000000, r: 5000000 },
        ],
      }],
    },
  });
  const storedNormal = quoteBuilder.describe(temp, id);
  assert.equal(storedNormal.computed.summary.totalDiscount, 0);
  assert.equal(storedNormal.computed.summary.netYear1, 15800000);

  // 2. list() exposes total, totalTxt, netTotalTxt & library.approved (draft -> approved)
  const mod = quoteBuilder.toLibrary(temp, { id });
  let entry = quoteBuilder.list(temp).find((q) => q.id === id);
  assert.equal(entry.total, 15800000);
  assert.equal(entry.totalTxt, '15.800.000đ');
  assert.equal(entry.netTotalTxt, '15.800.000đ');
  assert.equal(entry.netYear1Txt, '15.800.000đ');
  assert.equal(entry.library.id, mod.id);
  assert.equal(entry.library.approved, false);

  library.approve(temp, mod);
  entry = quoteBuilder.list(temp).find((q) => q.id === id);
  assert.equal(entry.library.approved, true);

  // 3. Deterministic fallback lineId for legacy v1 items without lineId keeps fingerprint/library.same stable
  const v1NoLineId = {
    client: 'No LineId V1',
    date: '2026-12-20',
    stages: [{ id: 'p1', label: 'GIAI ĐOẠN 01', name: 'P1', items: [{ priceId: 'sales.miniapp_store:basic_year1', on: true, y: 10800000, r: 5400000 }] }],
  };
  const normA = pricing.normalizeQuote(temp, v1NoLineId);
  const normB = pricing.normalizeQuote(temp, v1NoLineId);
  assert.equal(normA.stages[0].items[0].lineId, 'l-p1-1');
  assert.deepEqual(normA, normB);

  // 4. Tampered/missing logo in status.json never embeds broken <img> or traverses outside quote folder
  const statusPath = path.join(temp, 'proposal-builder/quotes', id, 'status.json');
  const prevStatus = JSON.parse(fs.readFileSync(statusPath, 'utf8'));
  fs.writeFileSync(statusPath, JSON.stringify({ ...prevStatus, logo: '../../package.json' }));
  const renderedTraversal = quoteBuilder.render(temp, id);
  assert.equal(renderedTraversal.files.get('index.html').toString('utf8').includes('<img'), false);
  const dupTraversal = quoteBuilder.duplicate(temp, { id, name: 'Safe Clone' });
  assert.equal(quoteBuilder.describe(temp, dupTraversal.id).logo, null);
});
