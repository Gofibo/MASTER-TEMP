'use strict';
// GIÁ & BỘ TÍNH TOÁN SAAS cho Quote Builder (Schema v2):
// - Đọc library/pricing/price-items.json (nguồn giá duy nhất), nhóm theo folder, tính báo giá phía server.
// - Không bao giờ tin tổng tiền hay đơn giá niêm yết chưa kiểm duyệt từ trình duyệt.
// - Tự động tương thích ngược 100% với quote.json v1 (không schemaVersion, 2 giai đoạn cố định).
const { file: workspaceFile } = require('./workspace.cjs');
const { readJson, writeJson, fail, readPricing } = require('./library.cjs');

const MONTHS = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
const MAX_MONEY = 10_000_000_000;
const MAX_STAGES = 6;
const MAX_ITEMS_PER_STAGE = 80;
const MAX_PAYMENT_TERMS = 6;

const VALID_FOLDERS = new Set(['core', 'addon', 'custom', 'ops', 'token', 'service']);
const VALID_CYCLES = new Set(['year1', 'one-time', 'monthly', 'metered']);
const VALID_PROMOS = new Set(['none', 'discount_percent', 'discount_amount', 'free', 'bonus']);
const VALID_DISCOUNT_TYPES = new Set(['none', 'percent', 'amount']);

const CYCLE_LABELS = {
  year1: 'Năm đầu',
  'one-time': '1 lần',
  monthly: 'Theo tháng',
  metered: 'Lưu lượng',
};

function load(root) {
  return readJson(workspaceFile(root, 'library', 'pricing', 'price-items.json'));
}

const cleanText = (value, max) => String(value ?? '').trim().slice(0, max);
const clampInt = (value, min, max, fallback = min) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, Math.round(n)));
};
const clampPct = (value) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(100, Math.round(n * 10) / 10));
};

function normalizeCycle(rawCycle, folder) {
  const c = String(rawCycle || '').trim().toLowerCase();
  if (c === 'metered' || folder === 'token') return 'metered';
  if (c === 'one-time') return 'one-time';
  if (c === 'monthly' || c === 'month' || c === 'month1' || c === 'month2+' || c === '3-thang' || c === '6-thang') return 'monthly';
  return 'year1';
}

function cycleLabel(cycle) {
  return CYCLE_LABELS[cycle] || CYCLE_LABELS.year1;
}

const fmtMoney = (n) => {
  const rounded = Math.round(Number(n) || 0);
  const abs = Math.abs(rounded).toLocaleString('vi-VN').replace(/,/g, '.');
  return rounded < 0 ? `−${abs}đ` : `${abs}đ`;
};

function parseIsoDate(dateText) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateText || ''));
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const dt = new Date(Date.UTC(year, month - 1, day));
  if (dt.getUTCFullYear() !== year || dt.getUTCMonth() !== month - 1 || dt.getUTCDate() !== day) return null;
  return dt;
}

function formatVnDate(dt) {
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = dt.getUTCFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function formatIsoDate(dt) {
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = dt.getUTCFullYear();
  return `${yyyy}-${mm}-${dd}`;
}

function computeValidUntil(isoDate, validDays) {
  const days = clampInt(validDays, 1, 365, 15);
  const base = parseIsoDate(isoDate) || parseIsoDate(new Date().toISOString().slice(0, 10));
  const until = new Date(base.getTime() + days * 86400000);
  return {
    date: formatIsoDate(base),
    dateTxt: formatVnDate(base),
    validDays: days,
    validUntil: formatVnDate(until),
    validUntilIso: formatIsoDate(until),
  };
}

// Danh mục cho Quote Builder: mỗi item giữ 'folder' (core/addon/custom/ops/token/service) + normalizedCycle.
function catalog(root) {
  const { folders, items, content } = readPricing(root);
  const clean = items.map(({ id, name, group, unit, cycle, price, confirm, note, folder }) => ({
    id,
    name,
    group,
    unit,
    cycle,
    normalizedCycle: normalizeCycle(cycle, folder),
    price,
    confirm,
    note,
    folder,
  }));
  const byFolder = {};
  for (const [id] of folders) byFolder[id] = clean.filter((item) => item.folder === id);
  const content_ = {
    aftersale: content.filter((item) => item.kind === 'aftersale'),
    notes: content.filter((item) => item.kind === 'notes'),
  };
  return { folders, items: clean, byFolder, content: content_ };
}

// Lưu hạng mục Tuỳ Biến vĩnh viễn vào library/pricing/price-items.json (luôn ghi folder 'custom').
function addCustomItem(root, input = {}) {
  const clean = cleanText(input?.name, 200);
  if (!clean) fail('Hãy điền tên hạng mục.');
  const amount = clampInt(input?.price, 0, MAX_MONEY, 0);
  const cycle = VALID_CYCLES.has(input?.cycle) ? input.cycle : normalizeCycle(input?.cycle, 'custom');
  const unit = cleanText(input?.unit, 60) || 'gói';
  const group = cleanText(input?.group, 80) || 'Tuỳ biến';
  const note = cleanText(input?.note, 500);
  const confirm = Boolean(input?.confirm);

  const file = workspaceFile(root, 'library', 'pricing', 'price-items.json');
  const data = readJson(file);
  const slug = clean.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40) || 'hang_muc';
  const used = new Set(data.items.map((item) => item.id));
  let id = `custom.${slug}`;
  for (let n = 2; used.has(id); n += 1) id = `custom.${slug}_${n}`;
  const item = {
    id,
    name: clean,
    group,
    unit,
    cycle,
    price: confirm && (input?.price === null || input?.price === undefined || input?.price === '') ? null : amount,
    confirm,
    note,
    folder: 'custom',
  };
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

// Tiêu đề ưu đãi tháng theo ngày báo giá đã lưu: chỉ đổi chữ tháng/năm, giá trị gói giữ cố định.
function giftFor(root, dateText) {
  const gift = load(root).gift;
  const match = /^(\d{4})-(\d{2})-\d{2}$/.exec(dateText || '');
  const month = match ? match[2] : MONTHS[new Date().getMonth()];
  const year = match ? match[1] : String(new Date().getFullYear());
  return { ...gift, title: gift.title.replace('{month}', String(Number(month))).replace('{year}', year) };
}

function sanitizeSafeId(raw, fallback, used) {
  const base = String(raw || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24) || fallback;
  let id = base;
  for (let n = 2; used.has(id); n += 1) {
    const suffix = `-${n}`;
    id = `${base.slice(0, 24 - suffix.length)}${suffix}`;
  }
  used.add(id);
  return id;
}

function defaultStages() {
  return [
    { id: 'p1', label: 'GIAI ĐOẠN 01', name: 'Triển khai', timeline: '', discount: { type: 'none', value: 0, note: '' }, items: [] },
    { id: 'p2', label: 'GIAI ĐOẠN 02', name: 'Mở rộng', timeline: '', discount: { type: 'none', value: 0, note: '' }, items: [] },
  ];
}

// Chuẩn hóa & tự động nâng cấp quote.json v1 → v2 trong bộ nhớ (không mất dữ liệu).
// options.strictCatalog = true (dùng khi save từ trình duyệt): từ chối priceId lạ không có trong catalog
// (trừ allowedLegacyIds đã có sẵn trong file trước khi sửa).
function normalizeQuote(root, raw, fallback = null, options = {}) {
  const { items: catalogItems, content } = readPricing(root);
  const byId = new Map(catalogItems.map((item) => [item.id, item]));
  const knownContent = (kind) => new Set(content.filter((item) => item.kind === kind).map((item) => item.id));
  const contentId = (kind, value) => (value && knownContent(kind).has(value) ? value : null);
  const strictCatalog = Boolean(options.strictCatalog);
  const allowedLegacyIds = options.allowedLegacyIds instanceof Set ? options.allowedLegacyIds : new Set();

  const src = raw && typeof raw === 'object' ? raw : {};
  const fb = fallback && typeof fallback === 'object' ? fallback : {};
  const isLegacyV1 = !(Number(src.schemaVersion) >= 2);

  const today = new Date().toISOString().slice(0, 10);
  const date = parseIsoDate(src.date) ? src.date : (parseIsoDate(fb.date) ? fb.date : today);
  const validDays = (src.validDays !== undefined && src.validDays !== null && src.validDays !== '')
    ? clampInt(src.validDays, 1, 365, 15)
    : clampInt(fb.validDays, 1, 365, 15);

  const srcHeading = src.heading || src.customer || {};
  const fbHeading = fb.heading || fb.customer || {};
  const heading = {
    title: srcHeading.title !== undefined ? cleanText(srcHeading.title, 200) : cleanText(fbHeading.title, 200),
    titleHl: srcHeading.titleHl !== undefined ? cleanText(srcHeading.titleHl, 200) : cleanText(fbHeading.titleHl, 200),
    desc: srcHeading.desc !== undefined ? cleanText(srcHeading.desc, 500) : cleanText(fbHeading.desc, 500),
  };

  // Payment terms: chấp nhận cả pct (chuẩn spec v2) và percent (alias).
  const rawTerms = Array.isArray(src.paymentTerms)
    ? src.paymentTerms
    : (isLegacyV1 ? [] : (Array.isArray(fb.paymentTerms) ? fb.paymentTerms : []));
  const usedTermIds = new Set();
  const paymentTerms = rawTerms.slice(0, MAX_PAYMENT_TERMS)
    .filter((term) => term && typeof term === 'object')
    .map((term, index) => {
      const pctRaw = term.pct !== undefined ? term.pct : term.percent;
      return {
        id: sanitizeSafeId(term.id, `t${index + 1}`, usedTermIds),
        label: cleanText(term.label, 80) || `Đợt ${index + 1}`,
        pct: clampPct(pctRaw),
        note: cleanText(term.note, 200),
      };
    });

  const srcShow = src.show && typeof src.show === 'object' ? src.show : {};
  const fbShow = fb.show && typeof fb.show === 'object' ? fb.show : {};
  const show = {
    summary: srcShow.summary !== undefined ? Boolean(srcShow.summary) : (fbShow.summary !== undefined ? Boolean(fbShow.summary) : true),
    gifts: srcShow.gifts !== undefined ? Boolean(srcShow.gifts) : (fbShow.gifts !== undefined ? Boolean(fbShow.gifts) : true),
    after: srcShow.after !== undefined ? contentId('aftersale', srcShow.after) : contentId('aftersale', fbShow.after),
    notes: srcShow.notes !== undefined ? contentId('notes', srcShow.notes) : contentId('notes', fbShow.notes),
    paymentTerms: srcShow.paymentTerms !== undefined
      ? Boolean(srcShow.paymentTerms)
      : (isLegacyV1 ? false : (fbShow.paymentTerms !== undefined ? Boolean(fbShow.paymentTerms) : true)),
    metered: srcShow.metered !== undefined ? Boolean(srcShow.metered) : (fbShow.metered !== undefined ? Boolean(fbShow.metered) : true),
  };

  // Stages: 1..6 giai đoạn linh hoạt
  const rawStages = Array.isArray(src.stages) && src.stages.length
    ? src.stages.slice(0, MAX_STAGES)
    : (Array.isArray(fb.stages) && fb.stages.length ? fb.stages.slice(0, MAX_STAGES) : defaultStages());

  const usedStageIds = new Set();
  const usedLineIds = new Set();

  const stages = rawStages.map((stage, idx) => {
    const s = stage && typeof stage === 'object' ? stage : {};
    const stageId = sanitizeSafeId(s.id, `p${idx + 1}`, usedStageIds);
    const defaultLabel = `GIAI ĐOẠN ${String(idx + 1).padStart(2, '0')}`;
    const label = cleanText(s.label, 60) || defaultLabel;
    const name = cleanText(s.name, 80) || (idx === 0 ? 'Triển khai' : `Giai đoạn ${idx + 1}`);
    const timeline = cleanText(s.timeline, 80);

    const rawDisc = s.discount && typeof s.discount === 'object' ? s.discount : {};
    const discType = VALID_DISCOUNT_TYPES.has(rawDisc.type) ? rawDisc.type : 'none';
    const discValue = discType === 'percent'
      ? clampPct(rawDisc.value)
      : (discType === 'amount' ? clampInt(rawDisc.value, 0, MAX_MONEY, 0) : 0);
    const discount = {
      type: discType,
      value: discValue,
      note: cleanText(rawDisc.note, 200),
    };

    const rawItems = Array.isArray(s.items) ? s.items : [];
    const items = [];
    for (let rawIdx = 0; rawIdx < rawItems.length; rawIdx += 1) {
      const item = rawItems[rawIdx];
      if (items.length >= MAX_ITEMS_PER_STAGE) break;
      if (!item || typeof item !== 'object') continue;

      const hasPriceId = typeof item.priceId === 'string' && item.priceId.trim() !== '';
      let priceId = null;
      let custom = null;
      let cat = null;

      if (hasPriceId) {
        const candidateId = item.priceId.trim();
        cat = byId.get(candidateId) || null;
        if (strictCatalog && !cat && !allowedLegacyIds.has(candidateId)) continue;
        priceId = candidateId;
      } else if (item.custom && typeof item.custom === 'object') {
        const customName = cleanText(item.custom.name, 200);
        if (!customName) continue;
        const customFolder = VALID_FOLDERS.has(item.custom.folder) ? item.custom.folder : 'custom';
        const customCycle = normalizeCycle(item.custom.cycle || item.cycle, customFolder);
        custom = {
          name: customName,
          group: cleanText(item.custom.group, 80) || 'Tuỳ biến',
          folder: customFolder,
          cycle: customCycle,
          unit: cleanText(item.custom.unit, 60) || 'gói',
          note: cleanText(item.custom.note, 500),
        };
      } else {
        continue;
      }

      const folder = cat ? cat.folder : (custom ? custom.folder : 'addon');
      const rawCycle = item.cycle || (cat ? cat.cycle : (custom ? custom.cycle : 'year1'));
      const cycle = normalizeCycle(rawCycle, folder);
      if (custom) custom.cycle = cycle;

      const qty = clampInt(item.qty, 1, 1000, 1);
      const y = clampInt(item.y, 0, MAX_MONEY, 0);
      const hasListY = item.listY !== undefined && item.listY !== null && item.listY !== '';
      // Neo listY theo giá niêm yết thư viện (nếu là mục catalog có giá chuẩn) và KHÔNG nâng listY lên y khi lưu
      // để tránh ratcheting tạo ưu đãi ảo khi người dùng gõ nhầm giá cao rồi hạ lại.
      const listY = cat && cat.price != null
        ? clampInt(cat.price, 0, MAX_MONEY, 0)
        : (hasListY ? clampInt(item.listY, 0, MAX_MONEY, y) : y);

      const noRenewal = cycle === 'one-time' || cycle === 'metered';
      const r = noRenewal ? 0 : clampInt(item.r, 0, MAX_MONEY, 0);
      const hasListR = item.listR !== undefined && item.listR !== null && item.listR !== '';
      const catRenewal = cat ? (cat.renewal != null ? cat.renewal : cat.price) : null;
      const listR = noRenewal
        ? 0
        : (cat && catRenewal != null
          ? clampInt(catRenewal, 0, MAX_MONEY, 0)
          : (hasListR ? clampInt(item.listR, 0, MAX_MONEY, r) : r));

      const confirm = item.confirm !== undefined
        ? Boolean(item.confirm)
        : Boolean(cat && (cat.confirm || cat.price === null) && y === 0);

      const promo = VALID_PROMOS.has(item.promo) ? item.promo : 'none';
      const discountValue = promo === 'discount_percent'
        ? clampPct(item.discountValue)
        : (promo === 'discount_amount' ? clampInt(item.discountValue, 0, MAX_MONEY, 0) : 0);
      const freeR = promo === 'free' ? Boolean(item.freeR) : false;
      const months = promo === 'bonus' ? clampInt(item.months, 0, 36, 0) : 0;
      const promoNote = cleanText(item.promoNote, 200);

      // Fallback lineId tất định (không dùng randomBytes) để fingerprint() và library.same luôn ổn định giữa các lần đọc.
      const baseLineId = cleanText(item.lineId, 40) || `l-${stageId}-${rawIdx + 1}`;
      let lineId = baseLineId;
      for (let n = 2; usedLineIds.has(lineId); n += 1) {
        const suffix = `-${n}`;
        lineId = `${baseLineId.slice(0, 40 - suffix.length)}${suffix}`;
      }
      usedLineIds.add(lineId);

      items.push({
        lineId,
        priceId,
        custom,
        on: item.on !== false,
        qty,
        cycle,
        listY,
        y,
        listR,
        r,
        confirm,
        promo,
        discountValue,
        freeR,
        months,
        promoNote,
      });
    }

    return { id: stageId, label, name, timeline, discount, items };
  });

  return {
    schemaVersion: 2,
    client: cleanText(src.client, 120) || cleanText(fb.client, 120),
    date,
    validDays,
    heading,
    paymentTerms,
    show,
    stages,
  };
}

// Tính báo giá phía server (nguồn sự thật duy nhất):
// Tách rạch ròi 3 luồng (Stream A: Cố định · Stream B: Lưu lượng/Token · Stream C: Cần xác nhận),
// tính đủ 4 chỉ số tài chính minh bạch + lộ trình thanh toán chính xác từng đồng + cảnh báo.
function describeQuote(root, rawQuote) {
  const { folders, items } = readPricing(root);
  const byId = new Map(items.map((item) => [item.id, item]));
  const normalized = normalizeQuote(root, rawQuote);
  const dateInfo = computeValidUntil(normalized.date, normalized.validDays);
  const warnings = [];
  let missingCount = 0;

  const stages = normalized.stages.map((stage) => {
    const lines = stage.items.map((line) => {
      const cat = line.priceId ? byId.get(line.priceId) : null;
      const isCustom = !line.priceId && Boolean(line.custom);
      const missing = Boolean(line.priceId && !cat);
      if (missing && line.on) missingCount += 1;

      const name = isCustom ? line.custom.name : (cat?.name || '(hạng mục đã gỡ khỏi thư viện giá)');
      const folder = isCustom ? line.custom.folder : (cat?.folder || 'addon');
      const unit = isCustom ? line.custom.unit : (cat?.unit || 'gói');
      const group = isCustom ? line.custom.group : (cat?.group || '');
      const note = isCustom ? line.custom.note : (cat?.note || '');
      const cycle = normalizeCycle(line.cycle, folder);
      const isMetered = cycle === 'metered' || folder === 'token';
      const isConfirm = !isMetered && Boolean(line.confirm);
      const stream = !line.on ? 'off' : (isMetered ? 'metered' : (isConfirm ? 'confirm' : 'fixed'));

      const qty = line.qty;
      const listY = Math.max(line.listY, line.y);
      const y = line.y;
      const noRenewal = cycle === 'one-time' || isMetered;
      const listR = noRenewal ? 0 : Math.max(line.listR, line.r);
      const r = noRenewal ? 0 : line.r;

      const lineListY = listY * qty;
      const lineBaseY = y * qty;
      const lineListR = listR * qty;
      const lineBaseR = r * qty;

      let linePromoY = 0;
      let lineNetY = lineBaseY;
      let lineNetR = lineBaseR;
      let lineGiftY = 0;

      if (stream === 'fixed') {
        if (line.promo === 'discount_percent') {
          linePromoY = Math.round((lineBaseY * line.discountValue) / 100);
          lineNetY = Math.max(0, lineBaseY - linePromoY);
        } else if (line.promo === 'discount_amount') {
          linePromoY = Math.min(lineBaseY, line.discountValue);
          lineNetY = Math.max(0, lineBaseY - linePromoY);
        } else if (line.promo === 'free') {
          linePromoY = lineBaseY;
          lineNetY = 0;
          lineNetR = line.freeR ? 0 : lineBaseR;
        } else if (line.promo === 'bonus') {
          lineGiftY = cycle === 'monthly'
            ? lineBaseY * line.months
            : Math.round((lineBaseY * line.months) / 12);
        }
      } else {
        // Luồng B (metered), Luồng C (confirm), hoặc đang tắt: không cộng vào ngân sách cố định.
        lineNetY = 0;
        lineNetR = 0;
      }

      const lineNegotiatedSavingY = stream === 'fixed' ? Math.max(0, lineListY - lineBaseY) : 0;
      const lineSavingY = stream === 'fixed' ? Math.max(0, lineListY - lineNetY) : 0;
      const lineSavingR = stream === 'fixed' ? Math.max(0, lineListR - lineNetR) : 0;

      return {
        ...line,
        cycle,
        cycleLabel: cycleLabel(cycle),
        stream,
        isCustom,
        missing,
        name,
        folder,
        unit,
        group,
        note,
        stageId: stage.id,
        stageLabel: stage.label,
        stageName: stage.name,
        listY,
        y,
        listR,
        r,
        lineListY,
        lineBaseY,
        linePromoY,
        lineNegotiatedSavingY,
        lineSavingY,
        lineNetY,
        lineListR,
        lineBaseR,
        lineSavingR,
        lineNetR,
        lineGiftY,
        // Legacy aliases
        gift: lineGiftY,
        lineTotal: lineNetY,
        lineRenewal: lineNetR,
        // Formatted strings
        listYTxt: fmtMoney(listY),
        yTxt: fmtMoney(y),
        listRTxt: fmtMoney(listR),
        rTxt: fmtMoney(r),
        lineListYTxt: fmtMoney(lineListY),
        lineBaseYTxt: fmtMoney(lineBaseY),
        linePromoYTxt: linePromoY > 0 ? `−${fmtMoney(linePromoY)}` : '0đ',
        lineSavingYTxt: lineSavingY > 0 ? `−${fmtMoney(lineSavingY)}` : '0đ',
        lineNetYTxt: line.promo === 'free' && stream === 'fixed' ? 'Miễn phí' : fmtMoney(lineNetY),
        lineListRTxt: fmtMoney(lineListR),
        lineNetRTxt: (line.promo === 'free' && line.freeR && stream === 'fixed') ? 'Miễn phí' : (noRenewal ? '—' : fmtMoney(lineNetR)),
        giftTxt: fmtMoney(lineGiftY),
        lineGiftYTxt: fmtMoney(lineGiftY),
      };
    });

    const fixedLines = lines.filter((line) => line.stream === 'fixed');
    const meteredLines = lines.filter((line) => line.stream === 'metered');
    const confirmLines = lines.filter((line) => line.stream === 'confirm');

    const groups = folders
      .map(([id, name]) => ({
        id,
        name,
        lines: fixedLines.filter((line) => line.folder === id),
      }))
      .filter((group) => group.lines.length)
      .map((group) => ({
        ...group,
        groupTotal: group.lines.reduce((sum, line) => sum + line.lineNetY, 0),
        groupListTotal: group.lines.reduce((sum, line) => sum + line.lineListY, 0),
      }));

    const listTotal = fixedLines.reduce((sum, line) => sum + line.lineListY, 0);
    const afterLine = fixedLines.reduce((sum, line) => sum + line.lineNetY, 0);
    const lineSavings = fixedLines.reduce((sum, line) => sum + line.lineSavingY, 0);
    const listRenewal = fixedLines.reduce((sum, line) => sum + line.lineListR, 0);
    const netRenewal = fixedLines.reduce((sum, line) => sum + line.lineNetR, 0);
    const giftValue = fixedLines.reduce((sum, line) => sum + line.lineGiftY, 0);

    let stageDiscount = 0;
    if (stage.discount.type === 'percent') {
      stageDiscount = Math.round((afterLine * stage.discount.value) / 100);
    } else if (stage.discount.type === 'amount') {
      stageDiscount = Math.min(afterLine, stage.discount.value);
    }
    stageDiscount = Math.max(0, Math.min(afterLine, stageDiscount));

    const netYear1 = Math.max(0, afterLine - stageDiscount);
    const totalDiscount = lineSavings + stageDiscount;
    const savingPct = listTotal > 0 ? Math.round((totalDiscount / listTotal) * 1000) / 10 : 0;

    // Tỷ trọng theo nhóm thư mục trong giai đoạn (tính trên afterLine để các phần cộng lại ~100%)
    const chart = afterLine > 0
      ? groups
        .filter((group) => group.groupTotal > 0)
        .map((group) => ({
          id: group.id,
          name: group.name,
          groupTotal: group.groupTotal,
          groupTotalTxt: fmtMoney(group.groupTotal),
          pct: Math.round((group.groupTotal / afterLine) * 1000) / 10,
        }))
      : [];

    return {
      id: stage.id,
      label: stage.label,
      name: stage.name,
      timeline: stage.timeline,
      discount: stage.discount,
      lines,
      fixedLines,
      meteredLines,
      meteredItems: meteredLines,
      confirmLines,
      confirmItems: confirmLines,
      groups,
      chart,
      // 4 chỉ số tài chính chuẩn + alias tương thích ngược
      listTotal,
      afterLine,
      lineSavings,
      stageDiscount,
      totalDiscount,
      savingsTotal: totalDiscount,
      special: totalDiscount,
      savingPct,
      savingsPercent: savingPct,
      netYear1,
      netTotal: netYear1,
      total: netYear1,
      listRenewal,
      netRenewal,
      renewalTotal: netRenewal,
      renewal: netRenewal,
      giftValue,
      // Chuỗi định dạng sẵn
      listTotalTxt: fmtMoney(listTotal),
      afterLineTxt: fmtMoney(afterLine),
      lineSavingsTxt: lineSavings > 0 ? `−${fmtMoney(lineSavings)}` : '0đ',
      stageDiscountTxt: stageDiscount > 0 ? `−${fmtMoney(stageDiscount)}` : '0đ',
      totalDiscountTxt: totalDiscount > 0 ? `−${fmtMoney(totalDiscount)}` : '0đ',
      savingsTotalTxt: totalDiscount > 0 ? `−${fmtMoney(totalDiscount)}` : '0đ',
      specialTxt: `−${fmtMoney(totalDiscount)}`,
      netYear1Txt: fmtMoney(netYear1),
      netTotalTxt: fmtMoney(netYear1),
      totalTxt: fmtMoney(netYear1),
      listRenewalTxt: fmtMoney(listRenewal),
      netRenewalTxt: fmtMoney(netRenewal),
      renewalTotalTxt: fmtMoney(netRenewal),
      renewalTxt: fmtMoney(netRenewal),
      giftValueTxt: fmtMoney(giftValue),
    };
  });

  const allFixed = stages.flatMap((s) => s.fixedLines);
  const allMetered = stages.flatMap((s) => s.meteredLines);
  const allConfirm = stages.flatMap((s) => s.confirmLines);

  const sumListTotal = stages.reduce((sum, s) => sum + s.listTotal, 0);
  const sumAfterLine = stages.reduce((sum, s) => sum + s.afterLine, 0);
  const sumLineSavings = stages.reduce((sum, s) => sum + s.lineSavings, 0);
  const sumStageDiscount = stages.reduce((sum, s) => sum + s.stageDiscount, 0);
  const sumTotalDiscount = stages.reduce((sum, s) => sum + s.totalDiscount, 0);
  const sumNetYear1 = stages.reduce((sum, s) => sum + s.netYear1, 0);
  const sumListRenewal = stages.reduce((sum, s) => sum + s.listRenewal, 0);
  const sumNetRenewal = stages.reduce((sum, s) => sum + s.netRenewal, 0);
  const sumGiftValue = stages.reduce((sum, s) => sum + s.giftValue, 0);
  const sumSavingPct = sumListTotal > 0 ? Math.round((sumTotalDiscount / sumListTotal) * 1000) / 10 : 0;

  // Tỷ trọng theo giai đoạn (cho thanh trực quan trong thẻ Tổng hợp)
  const stagesChart = sumNetYear1 > 0
    ? stages
      .filter((s) => s.netYear1 > 0)
      .map((s, i) => ({
        id: s.id,
        label: s.label,
        name: s.name,
        amount: s.netYear1,
        amountTxt: s.netYear1Txt,
        pct: Math.round((s.netYear1 / sumNetYear1) * 1000) / 10,
        color: i % 6,
      }))
    : [];

  // Tỷ trọng theo thư mục toàn dự án
  const foldersChart = sumAfterLine > 0
    ? folders
      .map(([id, name]) => {
        const amount = allFixed.filter((l) => l.folder === id).reduce((acc, l) => acc + l.lineNetY, 0);
        return { id, name, amount, amountTxt: fmtMoney(amount), pct: Math.round((amount / sumAfterLine) * 1000) / 10 };
      })
      .filter((g) => g.amount > 0)
    : [];

  const summary = {
    listTotal: sumListTotal,
    afterLine: sumAfterLine,
    lineSavings: sumLineSavings,
    stageDiscount: sumStageDiscount,
    totalDiscount: sumTotalDiscount,
    savingsTotal: sumTotalDiscount,
    special: sumTotalDiscount,
    savingPct: sumSavingPct,
    savingsPercent: sumSavingPct,
    netYear1: sumNetYear1,
    netTotal: sumNetYear1,
    total: sumNetYear1,
    listRenewal: sumListRenewal,
    netRenewal: sumNetRenewal,
    renewalTotal: sumNetRenewal,
    renewal: sumNetRenewal,
    giftValue: sumGiftValue,
    fixedCount: allFixed.length,
    meteredCount: allMetered.length,
    confirmCount: allConfirm.length,
    meteredLines: allMetered,
    meteredItems: allMetered,
    confirmLines: allConfirm,
    confirmItems: allConfirm,
    stagesChart,
    foldersChart,
    lines: allFixed.map((line, i) => ({
      name: line.qty > 1 ? `${line.name} (×${line.qty})` : line.name,
      price: line.lineNetY,
      priceTxt: line.promo === 'free' ? 'Miễn phí' : line.lineNetYTxt,
      color: i % 6,
    })),
    // Formatted strings
    listTotalTxt: fmtMoney(sumListTotal),
    afterLineTxt: fmtMoney(sumAfterLine),
    lineSavingsTxt: sumLineSavings > 0 ? `−${fmtMoney(sumLineSavings)}` : '0đ',
    stageDiscountTxt: sumStageDiscount > 0 ? `−${fmtMoney(sumStageDiscount)}` : '0đ',
    totalDiscountTxt: sumTotalDiscount > 0 ? `−${fmtMoney(sumTotalDiscount)}` : '0đ',
    savingsTotalTxt: sumTotalDiscount > 0 ? `−${fmtMoney(sumTotalDiscount)}` : '0đ',
    specialTxt: fmtMoney(sumTotalDiscount),
    netYear1Txt: fmtMoney(sumNetYear1),
    netTotalTxt: fmtMoney(sumNetYear1),
    totalTxt: fmtMoney(sumNetYear1),
    listRenewalTxt: fmtMoney(sumListRenewal),
    netRenewalTxt: fmtMoney(sumNetRenewal),
    renewalTotalTxt: fmtMoney(sumNetRenewal),
    renewalTxt: fmtMoney(sumNetRenewal),
    giftValueTxt: fmtMoney(sumGiftValue),
  };

  // Lộ trình thanh toán: làm tròn từng đợt, đợt cuối có pct > 0 nhận phần dư khi tổng pct === 100%
  const paymentPctTotal = Math.round(normalized.paymentTerms.reduce((sum, t) => sum + t.pct, 0) * 10) / 10;
  const exactHundred = normalized.paymentTerms.length > 0 && Math.abs(paymentPctTotal - 100) < 0.001;
  let lastPositiveIdx = -1;
  if (exactHundred) {
    for (let i = normalized.paymentTerms.length - 1; i >= 0; i -= 1) {
      if (normalized.paymentTerms[i].pct > 0) {
        lastPositiveIdx = i;
        break;
      }
    }
  }
  let allocated = 0;
  const paymentSchedule = normalized.paymentTerms.map((term, idx) => {
    let amount;
    if (exactHundred && idx === lastPositiveIdx) {
      amount = Math.max(0, sumNetYear1 - allocated);
    } else {
      amount = Math.round((sumNetYear1 * term.pct) / 100);
      allocated += amount;
    }
    return {
      id: term.id,
      label: term.label,
      pct: term.pct,
      percent: term.pct,
      amount,
      amountTxt: fmtMoney(amount),
      note: term.note,
    };
  });

  if (normalized.paymentTerms.length > 0 && !exactHundred) {
    warnings.push(`Tổng tỷ lệ lộ trình thanh toán đang là ${paymentPctTotal}% (cần bằng 100%).`);
  }
  if (allConfirm.length > 0) {
    warnings.push(`Có ${allConfirm.length} hạng mục đang ở trạng thái “Cần xác nhận” (chưa cộng vào tổng cố định).`);
  }
  if (missingCount > 0) {
    warnings.push(`Có ${missingCount} hạng mục không còn tồn tại trong thư viện giá hiện tại.`);
  }

  const quoteCode = cleanText(rawQuote?.quoteCode || (rawQuote?.id ? `BG-${String(rawQuote.id).toUpperCase()}` : ''), 40);

  return {
    schemaVersion: 2,
    quoteCode,
    date: dateInfo.date,
    dateTxt: dateInfo.dateTxt,
    validDays: dateInfo.validDays,
    validUntil: dateInfo.validUntil,
    validUntilIso: dateInfo.validUntilIso,
    customer: normalized.heading,
    heading: normalized.heading,
    client: normalized.client,
    logo: cleanText(rawQuote?.logo, 200),
    show: normalized.show,
    stages,
    summary,
    grand: summary,
    paymentTerms: normalized.paymentTerms,
    paymentSchedule,
    paymentPctTotal,
    warnings,
    gift: giftFor(root, dateInfo.date),
    after: findContent(root, 'aftersale', normalized.show.after),
    notes: findContent(root, 'notes', normalized.show.notes),
  };
}

module.exports = {
  MAX_MONEY,
  MAX_STAGES,
  MAX_ITEMS_PER_STAGE,
  MAX_PAYMENT_TERMS,
  VALID_FOLDERS,
  VALID_CYCLES,
  VALID_PROMOS,
  VALID_DISCOUNT_TYPES,
  normalizeCycle,
  cycleLabel,
  computeValidUntil,
  normalizeQuote,
  catalog,
  findItem,
  findContent,
  addCustomItem,
  giftFor,
  describeQuote,
  fmtMoney,
};
