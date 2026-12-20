'use strict';
// GIAO DIỆN QUOTE BUILDER (SaaS v2): danh sách báo giá, dựng báo giá đa giai đoạn (1..6),
// trình chọn hạng mục thông minh, điều khoản thương mại, xem trước trực tiếp, xuất vào thư viện & PDF.
// Dùng chung tiện ích với builder.js ($, h, button, api, attempt, toast, ask, openSheet, deviceView, badge, when, money, plainText, readBase64, state, refresh, show).

let quotes = [];       // Danh sách tóm tắt ở màn "Đang có".
let quote = null;      // Báo giá đang mở: { id, quote, computed, logo, updatedAt, library }.
let quoteTimer = null;
let quoteSaving = Promise.resolve();
let quoteError = '';
let quoteDirtyRev = 0; // Tránh ghi đè input khi người dùng đang gõ trong lúc save/reload đang bay.
let quoteLogoStamp = Date.now();
let quoteCount = 0;

const MAX_STAGES = 6;
const MAX_PAYMENT_TERMS = 6;

const DEFAULT_FOLDERS = [
  ['core', 'Nền tảng Lõi'],
  ['addon', 'Add-on'],
  ['custom', 'Tuỳ Biến'],
  ['ops', 'Vận Hành'],
  ['token', 'Token'],
  ['service', 'Dịch vụ'],
];

const CYCLE_META = {
  year1: { label: 'Năm đầu / Gia hạn', short: 'Năm đầu', hasRenewal: true },
  'one-time': { label: 'Thu 1 lần', short: '1 lần', hasRenewal: false },
  monthly: { label: 'Theo tháng', short: 'Theo tháng', hasRenewal: true },
  metered: { label: 'Token / lưu lượng', short: 'Token / lưu lượng', hasRenewal: false },
};

const PROMO_OPTIONS = [
  ['none', 'Không'],
  ['discount_percent', 'Giảm %'],
  ['discount_amount', 'Giảm tiền'],
  ['free', 'Tặng miễn phí'],
  ['bonus', 'Tặng tháng'],
];

const STAGE_DISCOUNT_OPTIONS = [
  ['none', 'Không chiết khấu'],
  ['percent', 'Giảm %'],
  ['amount', 'Giảm tiền (đ)'],
];

/* ---------- TIỆN ÍCH DỮ LIỆU & ĐỊNH DẠNG ---------- */
const makeLineId = () => `l-${Math.random().toString(36).slice(2, 10)}`;

function makeStageId(stages) {
  const used = new Set((stages || []).map((s) => s.id));
  for (let n = 1; n <= 20; n += 1) {
    const id = `p${n}`;
    if (!used.has(id)) return id;
  }
  return `p${Date.now().toString(36).slice(-4)}`;
}

function makeTermId(terms) {
  const used = new Set((terms || []).map((t) => t.id));
  for (let n = 1; n <= 20; n += 1) {
    const id = `t${n}`;
    if (!used.has(id)) return id;
  }
  return `t${Date.now().toString(36).slice(-4)}`;
}

function normalizeCycle(rawCycle, folder) {
  if (rawCycle === 'metered' || folder === 'token') return 'metered';
  if (rawCycle === 'one-time') return 'one-time';
  if (/^(month|month1|month2\+|monthly|3-thang|6-thang)$/i.test(String(rawCycle || ''))) return 'monthly';
  return 'year1';
}

function getFolders() {
  return state?.pricing?.folders?.length ? state.pricing.folders : DEFAULT_FOLDERS;
}

function getFolderName(folderId) {
  const found = getFolders().find(([id]) => id === folderId);
  return found ? found[1] : (folderId || 'Khác');
}

function getCatalogItems() {
  return state?.priceCatalog?.items || state?.pricing?.items || [];
}

function getCatalogItem(priceId) {
  if (!priceId) return null;
  return getCatalogItems().find((entry) => entry.id === priceId) || null;
}

function getItemDisplay(item) {
  if (item.priceId) {
    const cat = getCatalogItem(item.priceId);
    return {
      name: cat?.name || '(đã gỡ khỏi thư viện giá)',
      group: cat?.group || '',
      folder: cat?.folder || 'addon',
      unit: cat?.unit || 'gói',
      note: cat?.note || '',
      missing: !cat,
      isCustom: false,
    };
  }
  const c = item.custom || {};
  return {
    name: c.name || 'Hạng mục báo riêng',
    group: c.group || getFolderName(c.folder || 'custom'),
    folder: c.folder || 'custom',
    unit: c.unit || 'gói',
    note: c.note || '',
    missing: false,
    isCustom: true,
  };
}

function formatNumDots(value) {
  const n = Math.max(0, Math.round(Number(value) || 0));
  return n.toLocaleString('vi-VN').replace(/,/g, '.');
}

function parseDigits(value, max = 10000000000) {
  const cleaned = String(value ?? '').replace(/\D/g, '');
  if (!cleaned) return 0;
  return Math.max(0, Math.min(max, Number(cleaned) || 0));
}

function formatValidUntil(isoDate, validDays) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(isoDate || ''));
  if (!match) return '';
  const dt = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])));
  dt.setUTCDate(dt.getUTCDate() + Math.max(1, Math.min(365, Math.round(Number(validDays) || 15))));
  const dd = String(dt.getUTCDate()).padStart(2, '0');
  const mm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const yyyy = dt.getUTCFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function clampPct(value) {
  const normalized = String(value ?? '').replace(',', '.').replace(/[^0-9.]/g, '');
  const parts = normalized.split('.');
  const clean = parts.length > 1 ? `${parts[0]}.${parts.slice(1).join('')}` : normalized;
  const n = Number(clean);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(100, Math.round(n * 10) / 10));
}

function termPercent(term) {
  const raw = term?.percent ?? term?.pct ?? 0;
  return clampPct(raw);
}

function setTermPercent(term, val) {
  const pct = clampPct(val);
  term.percent = pct;
  term.pct = pct;
}

function ensureQuoteShape(q) {
  if (!q || typeof q !== 'object') return;
  q.schemaVersion = 2;
  q.client = String(q.client ?? '');
  q.date = /^\d{4}-\d{2}-\d{2}$/.test(q.date || '') ? q.date : new Date().toISOString().slice(0, 10);
  q.validDays = Math.max(1, Math.min(365, Math.round(Number(q.validDays)) || 15));
  q.heading = q.heading && typeof q.heading === 'object'
    ? { title: String(q.heading.title ?? ''), titleHl: String(q.heading.titleHl ?? ''), desc: String(q.heading.desc ?? '') }
    : { title: 'Báo giá giải pháp', titleHl: '', desc: '' };
  if (!q.show || typeof q.show !== 'object') q.show = {};
  if (q.show.summary === undefined) q.show.summary = true;
  if (q.show.gifts === undefined) q.show.gifts = true;
  if (q.show.after === undefined) q.show.after = null;
  if (q.show.notes === undefined) q.show.notes = null;
  if (q.show.metered === undefined) q.show.metered = true;
  if (!Array.isArray(q.paymentTerms)) q.paymentTerms = [];
  for (let i = 0; i < q.paymentTerms.length; i += 1) {
    const term = q.paymentTerms[i] || {};
    const pct = termPercent(term);
    q.paymentTerms[i] = {
      id: term.id || makeTermId(q.paymentTerms),
      label: String(term.label ?? ''),
      percent: pct,
      pct,
      note: String(term.note ?? ''),
    };
  }
  if (q.show.paymentTerms === undefined) q.show.paymentTerms = q.paymentTerms.length > 0;
  if (!Array.isArray(q.stages) || !q.stages.length) {
    q.stages = [{ id: 'p1', label: 'GIAI ĐOẠN 01', name: 'Triển khai', timeline: '', discount: { type: 'none', value: 0, note: '' }, items: [] }];
  }
  q.stages = q.stages.slice(0, MAX_STAGES).map((stage, idx) => {
    const st = stage || {};
    const disc = st.discount && typeof st.discount === 'object' ? st.discount : {};
    const discType = ['none', 'percent', 'amount'].includes(disc.type) ? disc.type : 'none';
    const items = (Array.isArray(st.items) ? st.items : []).map((raw) => {
      const cat = raw?.priceId ? getCatalogItem(raw.priceId) : null;
      const folder = cat?.folder || raw?.custom?.folder || 'addon';
      const cycle = normalizeCycle(raw?.cycle || raw?.custom?.cycle || cat?.cycle, folder);
      const y = Math.max(0, Math.round(Number(raw?.y)) || 0);
      const listY = raw?.listY !== undefined && raw?.listY !== null ? Math.max(0, Math.round(Number(raw.listY)) || 0) : y;
      const hasRenewal = CYCLE_META[cycle]?.hasRenewal !== false;
      const r = hasRenewal ? Math.max(0, Math.round(Number(raw?.r)) || 0) : 0;
      const listR = hasRenewal
        ? (raw?.listR !== undefined && raw?.listR !== null ? Math.max(0, Math.round(Number(raw.listR)) || 0) : r)
        : 0;
      return {
        lineId: String(raw?.lineId || makeLineId()),
        priceId: raw?.priceId || null,
        custom: raw?.priceId ? null : (raw?.custom || { name: 'Hạng mục báo riêng', group: 'Tuỳ biến', folder: 'custom', cycle, unit: 'gói', note: '' }),
        on: raw?.on !== false,
        qty: Math.max(1, Math.min(1000, Math.round(Number(raw?.qty)) || 1)),
        cycle,
        listY,
        y,
        listR,
        r,
        confirm: Boolean(raw?.confirm),
        promo: ['none', 'discount_percent', 'discount_amount', 'free', 'bonus'].includes(raw?.promo) ? raw.promo : 'none',
        discountValue: raw?.promo === 'discount_percent'
          ? clampPct(raw?.discountValue)
          : Math.max(0, Math.round(Number(raw?.discountValue)) || 0),
        freeR: Boolean(raw?.freeR),
        months: Math.max(0, Math.min(36, Math.round(Number(raw?.months)) || 0)),
        promoNote: String(raw?.promoNote ?? ''),
      };
    });
    return {
      id: st.id || `p${idx + 1}`,
      label: String(st.label || `GIAI ĐOẠN ${String(idx + 1).padStart(2, '0')}`),
      name: String(st.name ?? ''),
      timeline: String(st.timeline ?? ''),
      discount: {
        type: discType,
        value: discType === 'percent' ? clampPct(disc.value) : Math.max(0, Math.round(Number(disc.value)) || 0),
        note: String(disc.note ?? ''),
      },
      items,
    };
  });
}

function getQuoteMetrics(computed) {
  const g = computed?.grand || null;
  const s = computed?.summary || null;
  const stages = Array.isArray(computed?.stages) ? computed.stages : [];
  const listTotal = g?.listTotal ?? s?.listTotal ?? 0;
  const netTotal = g?.netTotal ?? g?.netYear1 ?? g?.total ?? s?.netYear1 ?? s?.total ?? 0;
  const savingsTotal = g?.savingsTotal ?? g?.totalDiscount ?? s?.totalDiscount ?? s?.special ?? 0;
  const savingsPercent = g?.savingsPercent ?? g?.savingPct ?? s?.savingPct
    ?? (listTotal > 0 ? Math.round((savingsTotal / listTotal) * 1000) / 10 : 0);
  const renewalTotal = g?.renewalTotal ?? g?.netRenewal ?? g?.renewal ?? s?.netRenewal ?? s?.renewal ?? 0;
  const giftValue = g?.giftValue ?? s?.giftValue ?? 0;
  const meteredCount = g?.meteredCount
    ?? (Array.isArray(s?.meteredLines) ? s.meteredLines.length
      : stages.reduce((acc, st) => acc + (st.meteredCount ?? st.meteredLines?.length ?? 0), 0));
  const confirmCount = g?.confirmCount
    ?? (Array.isArray(s?.confirmLines) ? s.confirmLines.length
      : stages.reduce((acc, st) => acc + (st.confirmCount ?? st.confirmLines?.length ?? 0), 0));
  const paymentSchedule = g?.paymentSchedule ?? computed?.paymentSchedule ?? [];
  return {
    listTotal,
    listTotalTxt: g?.listTotalTxt ?? s?.listTotalTxt ?? money(listTotal),
    savingsTotal,
    savingsAbsTxt: money(savingsTotal),
    savingsTotalTxt: savingsTotal > 0 ? `−${money(savingsTotal)}` : '0đ',
    savingsPercent,
    netTotal,
    netTotalTxt: g?.netTotalTxt ?? g?.totalTxt ?? s?.totalTxt ?? money(netTotal),
    renewalTotal,
    renewalTotalTxt: g?.renewalTotalTxt ?? g?.renewalTxt ?? s?.renewalTxt ?? money(renewalTotal),
    giftValue,
    giftValueTxt: g?.giftValueTxt ?? s?.giftValueTxt ?? money(giftValue),
    meteredCount,
    confirmCount,
    paymentSchedule,
    warnings: Array.isArray(computed?.warnings) ? computed.warnings : [],
  };
}

function getStageMetrics(st) {
  const total = st?.total ?? st?.netYear1 ?? 0;
  const listTotal = st?.listTotal ?? 0;
  const savingsTotal = st?.savingsTotal ?? st?.totalDiscount ?? st?.special ?? 0;
  const renewal = st?.renewal ?? st?.netRenewal ?? 0;
  const meteredCount = st?.meteredCount ?? st?.meteredLines?.length ?? 0;
  const confirmCount = st?.confirmCount ?? st?.confirmLines?.length ?? 0;
  return {
    total,
    totalTxt: st?.totalTxt ?? money(total),
    listTotal,
    savingsTotal,
    renewal,
    renewalTxt: st?.renewalTxt ?? money(renewal),
    meteredCount,
    confirmCount,
    lines: Array.isArray(st?.lines) ? st.lines : [],
  };
}

// Ước tính nhanh 1 dòng để hiện ngay trên tiêu đề thẻ khi người dùng đang gõ (máy chủ vẫn là nguồn tính duy nhất).
function estimateLineNet(item) {
  if (!item.on) return null;
  if (item.cycle === 'metered') return { text: 'Theo lưu lượng', kind: 'new' };
  if (item.confirm) return { text: 'Cần xác nhận', kind: 'wait' };
  const base = (Number(item.y) || 0) * Math.max(1, Number(item.qty) || 1);
  if (item.promo === 'free') return { text: 'Miễn phí', kind: 'ok' };
  if (item.promo === 'discount_percent') {
    const net = Math.max(0, base - Math.round((base * Math.min(100, Number(item.discountValue) || 0)) / 100));
    return { text: money(net), kind: 'price' };
  }
  if (item.promo === 'discount_amount') {
    const net = Math.max(0, base - Math.min(base, Number(item.discountValue) || 0));
    return { text: money(net), kind: 'price' };
  }
  return { text: money(base), kind: 'price' };
}

/* ---------- Ô NHẬP SỐ KHÔNG MẤT CON TRỎ ---------- */
function qMoneyInput(value, oninput, props = {}) {
  const input = h('input', {
    type: 'text',
    inputmode: 'numeric',
    value: formatNumDots(value),
    oninput: (event) => {
      const num = parseDigits(event.target.value, props.max ?? 10000000000);
      oninput(num);
    },
    onblur: (event) => {
      const num = parseDigits(event.target.value, props.max ?? 10000000000);
      event.target.value = formatNumDots(num);
    },
    ...props,
  });
  return input;
}

function qIntInput(value, { min = 0, max = 1000, fallback = 0, oninput, ...props }) {
  return h('input', {
    type: 'text',
    inputmode: 'numeric',
    value: String(value),
    oninput: (event) => {
      const raw = event.target.value.replace(/\D/g, '');
      const parsed = raw === '' ? fallback : Math.max(min, Math.min(max, Number(raw) || fallback));
      oninput(parsed);
    },
    onblur: (event) => {
      const raw = event.target.value.replace(/\D/g, '');
      const parsed = raw === '' ? fallback : Math.max(min, Math.min(max, Number(raw) || fallback));
      event.target.value = String(parsed);
    },
    ...props,
  });
}

function qPctInput(value, { oninput, ...props }) {
  return h('input', {
    type: 'text',
    inputmode: 'decimal',
    value: String(clampPct(value)),
    oninput: (event) => {
      oninput(clampPct(event.target.value));
    },
    onblur: (event) => {
      const pct = clampPct(event.target.value);
      event.target.value = String(pct);
    },
    ...props,
  });
}

/* ---------- DANH SÁCH BÁO GIÁ ---------- */
async function openQuote(id) {
  if (!id) {
    quote = null;
    quotes = await api('quotes');
    return show('quotes');
  }
  try {
    quote = await api(`quote?id=${encodeURIComponent(id)}`);
    ensureQuoteShape(quote.quote);
    quoteError = '';
  } catch (error) {
    quote = null;
    toast(error.message);
    location.hash = 'bao-gia';
    return;
  }
  show('quote');
  reloadQuoteStage();
}

function duplicateQuote(item) {
  const box = $('details');
  const label = item.client || item.id;
  const nameInput = h('input', {
    value: `${label} (bản sao)`,
    maxLength: 120,
    required: true,
    placeholder: 'Tên khách hàng mới',
  });
  const submit = attempt(async (event) => {
    if (event) event.preventDefault();
    const nextName = nameInput.value.trim();
    if (!nextName) throw new Error('Hãy điền tên khách hàng cho bản sao.');
    const { id } = await api('quote-duplicate', { id: item.id, name: nextName });
    box.close();
    quotes = await api('quotes');
    toast(`Đã nhân bản báo giá thành “${nextName}”.`);
    location.hash = `bg/${id}`;
  });
  box.replaceChildren(
    h('h2', {}, 'Nhân bản báo giá'),
    h('form', { class: 'form', onsubmit: submit },
      h('p', { class: 'muted' }, `Sao chép toàn bộ giai đoạn, hạng mục, ưu đãi và lộ trình thanh toán từ “${label}”.`),
      h('label', { class: 'field' }, 'Tên khách hàng mới', nameInput),
      h('div', { class: 'end' },
        button('Thôi', () => box.close()),
        h('button', { type: 'submit', class: 'btn btn--main' }, 'Nhân bản'))));
  box.showModal();
  nameInput.select();
}

const deleteQuote = attempt(async (item) => {
  const label = item.client || item.id;
  if (!await ask('Xóa báo giá?', `Báo giá “${label}” sẽ bị xóa vĩnh viễn. Không thể hoàn tác.`, 'Xóa báo giá')) return;
  await api('quote-delete', { id: item.id });
  if (quote?.id === item.id) quote = null;
  quotes = await api('quotes');
  renderQuotes();
  toast(`Đã xóa báo giá “${label}”.`);
});

function renderQuotes() {
  $('quote-list').replaceChildren(...quotes.map((item) => {
    const stageCount = item.stageCount ?? item.stagesCount ?? null;
    const totalTxt = item.totalTxt ?? item.netTotalTxt ?? (typeof item.total === 'number' ? money(item.total) : null);
    const metaParts = [];
    if (stageCount != null) metaParts.push(`${stageCount} giai đoạn`);
    if (item.itemCount != null) metaParts.push(`${item.itemCount} hạng mục`);
    const lib = item.library;
    const libBadge = lib
      ? badge(
        `Thư viện: ${lib.id} · ${lib.version}${lib.approved === true ? ' · Đã duyệt' : lib.approved === false ? ' · Nháp' : ''}`,
        lib.approved === false ? 'wait' : 'ok',
      )
      : badge('Chưa xuất', 'wait');

    return h('article', { class: 'home__item' },
      h('button', { type: 'button', class: 'home__open', onclick: () => { location.hash = `bg/${item.id}`; } },
        h('strong', {}, item.client || item.id),
        (totalTxt || metaParts.length) ? h('div', { class: 'quote-card__summary' },
          totalTxt && h('span', { class: 'quote-card__total' }, totalTxt),
          metaParts.length ? h('span', { class: 'muted' }, metaParts.join(' · ')) : null) : null,
        h('span', { class: 'muted' }, `Sửa lần cuối ${when(item.updatedAt)}`),
        h('span', {}, libBadge)),
      h('div', { class: 'home__actions' },
        button('Nhân bản', (event) => { event.stopPropagation(); duplicateQuote(item); }, 'btn btn--small'),
        button('Xóa', (event) => { event.stopPropagation(); deleteQuote(item); }, 'link link--danger')));
  }));
  if (!quotes.length) $('quote-list').append(h('p', {}, 'Chưa có báo giá nào.'));
}

$('quote-create').addEventListener('submit', attempt(async (event) => {
  event.preventDefault();
  const { id } = await api('quote-create', { name: event.target.name.value });
  event.target.reset();
  location.hash = `bg/${id}`;
}));

/* ---------- TỰ LƯU & ĐỒNG BỘ MÁY CHỦ ---------- */
function quoteChanged(delay = 650) {
  quoteDirtyRev += 1;
  clearTimeout(quoteTimer);
  quoteTimer = setTimeout(() => quoteFlush(), delay);
  renderQuoteFoot();
}

async function quoteFlush() {
  if (quoteTimer) {
    clearTimeout(quoteTimer);
    quoteTimer = null;
    if (!quote) return quoteSaving;
    const rev = quoteDirtyRev;
    const body = { id: quote.id, quote: quote.quote };
    quoteSaving = quoteSaving.then(async () => {
      try {
        await api('quote-save', body);
        quoteError = '';
        if (!quoteTimer && quoteDirtyRev === rev && quote?.id === body.id) {
          await quoteReload(rev);
        }
      } catch (error) {
        quoteError = error.message;
        renderQuoteFoot();
      }
    });
  }
  return quoteSaving;
}

addEventListener('pagehide', () => {
  if (quoteTimer && quote) {
    fetch('/api/quote-save', {
      method: 'POST',
      keepalive: true,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: quote.id, quote: quote.quote }),
    });
  }
});

function isTypingInQuoteForm() {
  const active = document.activeElement;
  const formEl = $('quote-form');
  if (!active || !formEl || !formEl.contains(active)) return false;
  return /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName) && Boolean(active.dataset?.key);
}

async function quoteReload(expectedRev, { forceRender = false } = {}) {
  if (!quote) return;
  const targetId = quote.id;
  const next = await api(`quote?id=${encodeURIComponent(targetId)}`);
  if (quoteTimer || quote?.id !== next.id) return;
  if (expectedRev !== undefined && quoteDirtyRev !== expectedRev) return;
  if (!forceRender && isTypingInQuoteForm()) {
    // Giữ nguyên quote.quote đang gắn với các ô input để không làm mất focus hay ghi vào object cũ;
    // chỉ cập nhật số liệu máy chủ tính và trạng thái lưu/thư viện.
    quote.computed = next.computed;
    quote.updatedAt = next.updatedAt;
    quote.library = next.library;
    quote.logo = next.logo;
    updateQuoteSummaryNodes();
    renderQuoteFoot();
    reloadQuoteStage();
    return;
  }
  ensureQuoteShape(next.quote);
  quote = next;
  renderQuoteForm();
  reloadQuoteStage();
}

/* ---------- XEM TRƯỚC ---------- */
const quoteStage = deviceView('Báo giá', h('a', { class: 'link', id: 'quote-alone', target: '_blank', rel: 'noopener' }, 'Mở xem riêng'));
$('quote-stage').append(quoteStage.element);

function reloadQuoteStage() {
  if (!quote) return;
  $('quote-alone').href = `/bao-gia/${quote.id}/`;
  quoteStage.show(`/bao-gia/${quote.id}/?v=${++quoteCount}`);
}

/* ---------- TRÌNH CHỌN HẠNG MỤC SAAS (SEARCH + 6 FOLDERS + BÁO RIÊNG) ---------- */
function buildCustomItemPanel(stage, { onAdded, onClose }) {
  const nameInput = h('input', { placeholder: 'VD: Tích hợp POS nội bộ chi nhánh', maxLength: 200, required: true });
  const cycleSelect = h('select', {},
    ...Object.entries(CYCLE_META).map(([val, meta]) => h('option', { value: val, selected: val === 'one-time' }, meta.label)));
  const folderSelect = h('select', {},
    ...getFolders().map(([id, label]) => h('option', { value: id, selected: id === 'custom' }, label)));
  const unitInput = h('input', { value: 'gói', placeholder: 'gói, chi nhánh, buổi…', maxLength: 40 });
  let yVal = 0;
  let rVal = 0;
  const yInput = qMoneyInput(0, (v) => { yVal = v; }, { placeholder: '0' });
  const rInput = qMoneyInput(0, (v) => { rVal = v; }, { placeholder: '0' });
  const rField = h('label', { class: 'field' }, 'Giá gia hạn / năm (đ)', rInput);
  const yFieldLabel = h('span', {}, 'Giá năm đầu / 1 lần (đ)');
  const yField = h('label', { class: 'field' }, yFieldLabel, yInput);
  const noteInput = h('input', { placeholder: 'Mô tả phạm vi hoặc cách tính (không bắt buộc)', maxLength: 200 });
  const saveToLibraryCheck = h('input', { type: 'checkbox' });

  const syncCycleFields = () => {
    const c = cycleSelect.value;
    const hasRenewal = CYCLE_META[c]?.hasRenewal !== false;
    rField.hidden = !hasRenewal;
    if (!hasRenewal) { rVal = 0; rInput.value = '0'; }
    yFieldLabel.textContent = c === 'metered'
      ? 'Đơn giá tham chiếu (đ)'
      : c === 'one-time'
        ? 'Giá triển khai 1 lần (đ)'
        : c === 'monthly'
          ? 'Giá theo tháng (đ)'
          : 'Giá năm đầu (đ)';
  };
  cycleSelect.addEventListener('change', syncCycleFields);
  syncCycleFields();

  const submit = attempt(async (event) => {
    if (event) event.preventDefault();
    const cleanName = nameInput.value.trim();
    if (!cleanName) return toast('Hãy điền tên hạng mục báo riêng.');
    const cycle = cycleSelect.value;
    const folder = folderSelect.value || 'custom';
    const unit = unitInput.value.trim() || 'gói';
    const note = noteInput.value.trim();
    const hasRenewal = CYCLE_META[cycle]?.hasRenewal !== false;
    const finalY = Math.max(0, Math.round(yVal) || 0);
    const finalR = hasRenewal ? Math.max(0, Math.round(rVal) || 0) : 0;

    if (saveToLibraryCheck.checked) {
      const created = await api('quote-custom-item', {
        name: cleanName,
        price: finalY,
        renewalPrice: finalR,
        cycle,
        unit,
        group: getFolderName(folder),
        note,
        folder: 'custom',
      });
      await refresh();
      stage.items.push({
        lineId: makeLineId(),
        priceId: created.id,
        custom: null,
        on: true,
        qty: 1,
        cycle: normalizeCycle(created.cycle || cycle, created.folder || 'custom'),
        listY: finalY,
        y: finalY,
        listR: finalR,
        r: finalR,
        confirm: false,
        promo: 'none',
        discountValue: 0,
        freeR: false,
        months: 0,
        promoNote: '',
      });
      toast(`Đã lưu “${cleanName}” vào thư viện giá và thêm vào giai đoạn.`);
    } else {
      stage.items.push({
        lineId: makeLineId(),
        priceId: null,
        custom: {
          name: cleanName,
          group: getFolderName(folder),
          folder,
          cycle,
          unit,
          note,
        },
        on: true,
        qty: 1,
        cycle,
        listY: finalY,
        y: finalY,
        listR: finalR,
        r: finalR,
        confirm: false,
        promo: 'none',
        discountValue: 0,
        freeR: false,
        months: 0,
        promoNote: '',
      });
      toast(`Đã thêm hạng mục báo riêng “${cleanName}”.`);
    }
    quoteChanged(0);
    renderQuoteForm();
    onAdded();
  });

  return h('form', { class: 'quote-custom-box', onsubmit: submit },
    h('div', { class: 'quote-custom-box__head' },
      h('strong', {}, 'Thêm hạng mục báo riêng'),
      button('Đóng', onClose, 'link')),
    h('div', { class: 'quote-custom-box__grid' },
      h('label', { class: 'field quote-custom-box__wide' }, 'Tên hạng mục', nameInput),
      h('label', { class: 'field' }, 'Chu kỳ thu phí', cycleSelect),
      h('label', { class: 'field' }, 'Nhóm hạng mục', folderSelect),
      h('label', { class: 'field' }, 'Đơn vị tính', unitInput),
      yField,
      rField,
      h('label', { class: 'field quote-custom-box__wide' }, 'Ghi chú / mô tả', noteInput)),
    h('div', { class: 'quote-custom-box__foot' },
      h('label', { class: 'check check--wide' }, saveToLibraryCheck, 'Lưu luôn vào thư viện giá chung (Tuỳ Biến)'),
      h('div', { class: 'end' },
        button('Huỷ', onClose, 'btn btn--small'),
        h('button', { type: 'submit', class: 'btn btn--main btn--small' }, '+ Thêm vào giai đoạn'))));
}

function openQuoteItemPicker(stage) {
  const folders = getFolders();
  const stateFilter = { text: '', folder: '' };
  let showCustomForm = false;

  const buildIndex = () => getCatalogItems().map((item) => ({
    item,
    normCycle: normalizeCycle(item.cycle, item.folder),
    hay: plainText([item.id, item.name, item.group, item.note || '', getFolderName(item.folder)].join(' ')),
  }));
  let indexed = buildIndex();

  const countInStage = (priceId) => stage.items.filter((line) => line.priceId === priceId).length;

  const searchInput = h('input', {
    type: 'search',
    placeholder: 'Tìm hạng mục theo tên, mã, nhóm, ghi chú…',
    'aria-label': 'Tìm hạng mục giá',
    oninput: (event) => {
      stateFilter.text = event.target.value;
      draw();
    },
  });

  const customToggleBtn = button('+ Thêm hạng mục báo riêng', () => {
    showCustomForm = !showCustomForm;
    renderCustomSlot();
  }, 'btn btn--small');

  const customSlot = h('div', { class: 'quote-custom-slot', hidden: true });
  const chipsWrap = h('div', { class: 'chips', role: 'group', 'aria-label': 'Lọc theo 6 nhóm SaaS' });
  const metaWrap = h('div', { class: 'picker__meta' });
  const cardsWrap = h('div', { class: 'cards' });

  function renderCustomSlot() {
    customToggleBtn.setAttribute('aria-pressed', String(showCustomForm));
    customSlot.hidden = !showCustomForm;
    if (!showCustomForm) {
      customSlot.replaceChildren();
      return;
    }
    customSlot.replaceChildren(buildCustomItemPanel(stage, {
      onAdded: () => {
        showCustomForm = false;
        indexed = buildIndex();
        renderCustomSlot();
        draw();
      },
      onClose: () => {
        showCustomForm = false;
        renderCustomSlot();
      },
    }));
  }

  function resetFilters() {
    stateFilter.text = '';
    stateFilter.folder = '';
    searchInput.value = '';
    draw();
    searchInput.focus({ preventScroll: true });
  }

  function addCatalogItem(entry) {
    const item = entry.item;
    const cycle = entry.normCycle;
    const hasRenewal = CYCLE_META[cycle]?.hasRenewal !== false;
    const isConfirm = cycle !== 'metered' && (Boolean(item.confirm) || item.price == null);
    const price = item.price != null ? Math.max(0, Math.round(Number(item.price)) || 0) : 0;
    const renewal = hasRenewal ? price : 0;
    stage.items.push({
      lineId: makeLineId(),
      priceId: item.id,
      custom: null,
      on: true,
      qty: 1,
      cycle,
      listY: price,
      y: price,
      listR: renewal,
      r: renewal,
      confirm: isConfirm,
      promo: 'none',
      discountValue: 0,
      freeR: false,
      months: 0,
      promoNote: '',
    });
    quoteChanged(0);
    renderQuoteForm();
    toast(`Đã thêm “${item.name}” vào ${stage.name || stage.label}.`);
    draw();
  }

  function draw() {
    const words = plainText(stateFilter.text).split(/\s+/).filter(Boolean);
    const bySearch = words.length
      ? indexed.filter((entry) => words.every((w) => entry.hay.includes(w)))
      : indexed;

    chipsWrap.replaceChildren(
      ...[['', 'Tất cả'], ...folders].map(([id, label]) => {
        const count = id ? bySearch.filter((e) => e.item.folder === id).length : bySearch.length;
        return button(`${label} (${count})`, () => {
          stateFilter.folder = id;
          draw();
        }, '', { 'aria-pressed': String(stateFilter.folder === id) });
      }),
    );

    const found = stateFilter.folder
      ? bySearch.filter((e) => e.item.folder === stateFilter.folder)
      : bySearch;

    const hasFilter = Boolean(stateFilter.text.trim() || stateFilter.folder);
    metaWrap.replaceChildren(
      h('span', { role: 'status' }, `Đang hiện ${found.length} / ${indexed.length} hạng mục · Giai đoạn đang có ${stage.items.length} dòng`),
      hasFilter && button('Xóa bộ lọc', resetFilters, 'link'),
    );

    if (!found.length) {
      cardsWrap.replaceChildren(h('div', { class: 'picker__empty' },
        h('p', {}, 'Không tìm thấy hạng mục nào khớp bộ lọc.'),
        h('div', { class: 'end' },
          hasFilter && button('Xóa bộ lọc', resetFilters, 'btn btn--small'),
          button('+ Thêm hạng mục báo riêng', () => { showCustomForm = true; renderCustomSlot(); }, 'btn btn--main btn--small'))));
      return;
    }

    cardsWrap.replaceChildren(...found.map((entry) => {
      const item = entry.item;
      const cycleInfo = CYCLE_META[entry.normCycle] || CYCLE_META.year1;
      const usedCount = countInStage(item.id);
      const isMetered = entry.normCycle === 'metered';
      const isConfirm = !isMetered && (Boolean(item.confirm) || item.price == null);

      const priceNode = isMetered
        ? h('div', { class: 'price quote-pick-price' },
          badge('Theo lưu lượng', 'new'),
          item.price != null && item.price > 0 ? h('small', { class: 'muted' }, `${money(item.price)} / ${item.unit || 'đơn vị'}`) : null)
        : isConfirm
          ? h('div', { class: 'price' }, badge('Cần xác nhận', 'wait'))
          : h('div', { class: 'price' }, money(item.price));

      return h('article', { class: `card card--price quote-pick-card${usedCount ? ' is-selected' : ''}` },
        h('div', { class: 'card__body' },
          h('div', { class: 'tagline' },
            badge(getFolderName(item.folder), 'new'),
            h('span', { class: 'badge' }, cycleInfo.short),
            usedCount > 0 && badge(`Đã thêm ×${usedCount}`, 'ok')),
          h('h3', {}, item.name),
          h('div', { class: 'tagline' }, item.group, item.unit ? `· ${item.unit}` : ''),
          priceNode,
          item.note && h('p', { title: item.note }, item.note),
          h('div', { class: 'card__actions' },
            button(usedCount > 0 ? '+ Thêm nữa' : '+ Thêm', () => addCatalogItem(entry), usedCount > 0 ? 'btn btn--small' : 'btn btn--main btn--small'))));
    }));
  }

  const tools = h('div', { class: 'picker__tools' },
    h('div', { class: 'picker__bar' }, searchInput, customToggleBtn),
    chipsWrap,
    metaWrap);

  draw();
  openSheet($('picker'), `Thêm hạng mục · ${stage.name || stage.label}`, tools, h('div', { class: 'sheet__scroll' }, customSlot, cardsWrap));
  searchInput.focus({ preventScroll: true });
}

/* ---------- DÒNG HẠNG MỤC TRONG GIAI ĐOẠN ---------- */
function quoteItemRow(stage, item, index, computedLine) {
  const disp = getItemDisplay(item);
  const cycleInfo = CYCLE_META[item.cycle] || CYCLE_META.year1;
  const hasRenewal = cycleInfo.hasRenewal;
  const est = estimateLineNet(item);
  const linePriceEl = h('span', { class: `quote-item__net${est?.kind === 'ok' ? ' is-free' : ''}` },
    est ? est.text : 'Đã tắt');
  const confirmPill = h('span', { class: 'badge badge--wait', hidden: !item.confirm }, 'Cần xác nhận');
  const qtyPill = h('span', { class: 'badge', hidden: !(item.qty > 1) }, `×${item.qty}`);

  const refreshLinePreview = () => {
    const nextEst = estimateLineNet(item);
    linePriceEl.textContent = nextEst ? nextEst.text : 'Đã tắt';
    linePriceEl.className = `quote-item__net${nextEst?.kind === 'ok' ? ' is-free' : ''}`;
    confirmPill.hidden = !item.confirm;
    qtyPill.hidden = !(item.qty > 1);
    qtyPill.textContent = `×${item.qty}`;
  };

  const moveItem = (delta) => {
    const target = index + delta;
    if (target < 0 || target >= stage.items.length) return;
    const [moved] = stage.items.splice(index, 1);
    stage.items.splice(target, 0, moved);
    quoteChanged(0);
    renderQuoteForm();
  };

  const yHint = item.listY > 0 && item.listY !== item.y
    ? h('small', { class: 'quote-item__hint' }, `Niêm yết: ${money(item.listY)}`)
    : null;
  const rHint = hasRenewal && item.listR > 0 && item.listR !== item.r
    ? h('small', { class: 'quote-item__hint' }, `Niêm yết: ${money(item.listR)}`)
    : null;

  const yLabel = item.cycle === 'metered'
    ? 'Đơn giá tham chiếu (đ)'
    : item.cycle === 'one-time'
      ? 'Đơn giá 1 lần (đ)'
      : item.cycle === 'monthly'
        ? 'Đơn giá / tháng (đ)'
        : 'Đơn giá năm đầu (đ)';

  const showPromoBlock = item.cycle !== 'metered';
  const showPromoNote = item.promo !== 'none' || item.cycle === 'metered' || Boolean(item.promoNote);

  const promoExtra = [];
  if (showPromoBlock && item.promo === 'discount_percent') {
    promoExtra.push(h('label', { class: 'field quote-promo-num' }, 'Mức giảm (%)',
      qPctInput(item.discountValue, {
        'data-key': `it-${item.lineId}-disc`,
        oninput: (val) => { item.discountValue = val; refreshLinePreview(); quoteChanged(); },
      })));
  } else if (showPromoBlock && item.promo === 'discount_amount') {
    promoExtra.push(h('label', { class: 'field quote-promo-num' }, 'Giảm tiền (đ)',
      qMoneyInput(item.discountValue, (val) => { item.discountValue = val; refreshLinePreview(); quoteChanged(); }, {
        'data-key': `it-${item.lineId}-disc`,
      })));
  } else if (showPromoBlock && item.promo === 'free') {
    promoExtra.push(h('label', { class: 'check' },
      h('input', {
        type: 'checkbox',
        checked: item.freeR,
        disabled: !hasRenewal,
        onchange: (event) => { item.freeR = event.target.checked; quoteChanged(); },
      }),
      'Miễn phí cả gia hạn'));
  } else if (showPromoBlock && item.promo === 'bonus') {
    promoExtra.push(h('label', { class: 'field quote-promo-num' }, 'Số tháng tặng thêm',
      qIntInput(item.months, {
        min: 0,
        max: 36,
        fallback: 0,
        'data-key': `it-${item.lineId}-months`,
        oninput: (val) => { item.months = val; quoteChanged(); },
      })));
  }

  return h('li', { class: `row quote-item${item.on ? '' : ' is-off'}` },
    h('div', { class: 'quote-item__head' },
      h('div', { class: 'quote-item__title' },
        h('strong', {}, disp.name),
        h('div', { class: 'quote-item__badges' },
          h('span', { class: 'badge' }, getFolderName(disp.folder)),
          h('span', { class: `badge${item.cycle === 'metered' ? ' badge--new' : ''}` }, cycleInfo.short),
          disp.isCustom && badge('Báo riêng', 'new'),
          qtyPill,
          confirmPill,
          linePriceEl)),
      h('div', { class: 'quote-item__ctrl' },
        button('↑', () => moveItem(-1), 'icon-btn', { disabled: index === 0, 'aria-label': 'Đưa lên trên', title: 'Đưa lên trên' }),
        button('↓', () => moveItem(1), 'icon-btn', { disabled: index === stage.items.length - 1, 'aria-label': 'Đưa xuống dưới', title: 'Đưa xuống dưới' }),
        h('label', { class: 'switch' },
          h('input', {
            type: 'checkbox',
            checked: item.on,
            'aria-label': `Bật ${disp.name}`,
            onchange: (event) => { item.on = event.target.checked; quoteChanged(0); renderQuoteForm(); },
          }),
          h('span')),
        button('×', () => { stage.items.splice(index, 1); quoteChanged(0); renderQuoteForm(); }, 'icon-btn quote-item__del', {
          'aria-label': `Bỏ ${disp.name}`,
          title: 'Bỏ hạng mục',
        }))),
    h('div', { class: 'quote-item__body' },
      h('div', { class: 'quote-item__grid' },
        h('label', { class: 'field' }, `SL (${disp.unit || 'gói'})`,
          qIntInput(item.qty, {
            min: 1,
            max: 1000,
            fallback: 1,
            'data-key': `it-${item.lineId}-qty`,
            oninput: (val) => { item.qty = val; refreshLinePreview(); quoteChanged(); },
          })),
        h('label', { class: 'field' }, 'Chu kỳ',
          h('select', {
            'data-key': `it-${item.lineId}-cycle`,
            disabled: disp.folder === 'token',
            title: disp.folder === 'token' ? 'Hạng mục Token luôn tính theo lưu lượng' : undefined,
            onchange: (event) => {
              item.cycle = event.target.value;
              if (!CYCLE_META[item.cycle]?.hasRenewal) { item.r = 0; item.listR = 0; item.freeR = false; }
              if (item.cycle === 'metered') { item.promo = 'none'; item.discountValue = 0; item.months = 0; }
              quoteChanged(0);
              renderQuoteForm();
            },
          }, ...Object.entries(CYCLE_META).map(([val, meta]) => h('option', { value: val, selected: item.cycle === val }, meta.label)))),
        h('label', { class: 'field' }, yLabel,
          qMoneyInput(item.y, (val) => { item.y = val; refreshLinePreview(); quoteChanged(); }, {
            'data-key': `it-${item.lineId}-y`,
          }),
          yHint),
        hasRenewal && h('label', { class: 'field' }, 'Đơn giá gia hạn (đ)',
          qMoneyInput(item.r, (val) => { item.r = val; quoteChanged(); }, {
            'data-key': `it-${item.lineId}-r`,
          }),
          rHint)),
      h('div', { class: 'quote-item__flags' },
        h('label', { class: 'check' },
          h('input', {
            type: 'checkbox',
            checked: item.confirm,
            onchange: (event) => {
              item.confirm = event.target.checked;
              refreshLinePreview();
              quoteChanged(0);
            },
          }),
          'Cần xác nhận giá'),
        computedLine?.missing && badge('Đã gỡ khỏi thư viện', 'wait')),
      showPromoBlock && h('div', { class: 'quote-item__promo' },
        h('div', { class: 'segment quote-promo-seg', role: 'group', 'aria-label': 'Ưu đãi hạng mục' },
          ...PROMO_OPTIONS.map(([val, label]) => button(label, () => {
            item.promo = val;
            if (val === 'bonus' && !item.months) item.months = 3;
            if (val === 'discount_percent' && (!item.discountValue || item.discountValue > 100)) item.discountValue = 10;
            quoteChanged(0);
            renderQuoteForm();
          }, '', { 'aria-pressed': String(item.promo === val) }))),
        promoExtra.length ? h('div', { class: 'quote-promo-extra' }, ...promoExtra) : null),
      showPromoNote && h('label', { class: 'field quote-item__note' },
        item.cycle === 'metered' ? 'Ghi chú cách tính lưu lượng' : 'Lý do / điều kiện ưu đãi',
        h('input', {
          value: item.promoNote,
          maxLength: 200,
          placeholder: item.cycle === 'metered' ? 'VD: Tính theo lượng token vượt định mức gói' : 'VD: Ưu đãi triển khai từ 5 chi nhánh',
          'data-key': `it-${item.lineId}-note`,
          oninput: (event) => { item.promoNote = event.target.value; quoteChanged(); },
        }))));
}

/* ---------- KHỐI GIAI ĐOẠN (1..6) ---------- */
function quoteStageBlock(stage, stageIndex, allStages) {
  const computedStage = quote?.computed?.stages?.[stageIndex];
  const stMetrics = getStageMetrics(computedStage);
  const activeCount = stage.items.filter((i) => i.on).length;
  const disc = stage.discount || (stage.discount = { type: 'none', value: 0, note: '' });

  const moveStage = (delta) => {
    const target = stageIndex + delta;
    if (target < 0 || target >= allStages.length) return;
    const [moved] = allStages.splice(stageIndex, 1);
    allStages.splice(target, 0, moved);
    quoteChanged(0);
    renderQuoteForm();
  };

  const removeStage = attempt(async () => {
    if (allStages.length <= 1) return;
    if (stage.items.length > 0) {
      const ok = await ask(
        'Xóa giai đoạn?',
        `Giai đoạn “${stage.name || stage.label}” đang có ${stage.items.length} hạng mục. Xóa giai đoạn sẽ bỏ toàn bộ các hạng mục này.`,
        'Xóa giai đoạn',
      );
      if (!ok) return;
    }
    allStages.splice(stageIndex, 1);
    quoteChanged(0);
    renderQuoteForm();
  });

  const discBadgeText = disc.type === 'percent' && disc.value > 0
    ? `−${disc.value}%`
    : disc.type === 'amount' && disc.value > 0
      ? `−${money(disc.value)}`
      : '';

  return h('article', { class: 'quote-stage', 'data-stage-id': stage.id },
    h('div', { class: 'quote-stage__head' },
      h('div', { class: 'quote-stage__top' },
        h('input', {
          class: 'quote-stage__label',
          value: stage.label,
          maxLength: 60,
          'aria-label': 'Nhãn giai đoạn',
          'data-key': `st-${stage.id}-label`,
          oninput: (event) => { stage.label = event.target.value; quoteChanged(); },
        }),
        h('span', { class: 'quote-stage__total', 'data-stage-total': stage.id }, stMetrics.totalTxt),
        h('div', { class: 'quote-stage__actions' },
          button('↑', () => moveStage(-1), 'icon-btn', { disabled: stageIndex === 0, 'aria-label': 'Đưa giai đoạn lên', title: 'Đưa giai đoạn lên' }),
          button('↓', () => moveStage(1), 'icon-btn', { disabled: stageIndex === allStages.length - 1, 'aria-label': 'Đưa giai đoạn xuống', title: 'Đưa giai đoạn xuống' }),
          allStages.length > 1 && button('×', removeStage, 'icon-btn quote-item__del', { 'aria-label': 'Xóa giai đoạn', title: 'Xóa giai đoạn' }))),
      h('div', { class: 'quote-stage__meta' },
        h('label', { class: 'field' }, 'Tên giai đoạn',
          h('input', {
            value: stage.name,
            maxLength: 80,
            placeholder: 'VD: Triển khai nền tảng lõi',
            'data-key': `st-${stage.id}-name`,
            oninput: (event) => { stage.name = event.target.value; quoteChanged(); },
          })),
        h('label', { class: 'field' }, 'Thời gian / tiến độ',
          h('input', {
            value: stage.timeline,
            maxLength: 80,
            placeholder: 'VD: Tháng 1–2 · 4 tuần',
            'data-key': `st-${stage.id}-timeline`,
            oninput: (event) => { stage.timeline = event.target.value; quoteChanged(); },
          }))),
      h('div', { class: 'quote-stage__bar' },
        h('span', { class: 'tagline' },
          `${activeCount}/${stage.items.length} hạng mục đang bật`,
          stMetrics.renewal > 0 && `· Gia hạn ${stMetrics.renewalTxt}/năm`,
          stMetrics.confirmCount > 0 && badge(`${stMetrics.confirmCount} cần xác nhận`, 'wait'),
          stMetrics.meteredCount > 0 && badge(`${stMetrics.meteredCount} lưu lượng`, 'new')),
        button('+ Thêm hạng mục', () => openQuoteItemPicker(stage), 'btn btn--main btn--small'))),
    stage.items.length
      ? h('ol', { class: 'rows quote-items' }, stage.items.map((item, idx) => quoteItemRow(stage, item, idx, stMetrics.lines[idx])))
      : h('p', { class: 'quote-stage__empty muted' }, 'Chưa có hạng mục nào. Bấm “+ Thêm hạng mục” để chọn từ thư viện giá hoặc thêm mục báo riêng.'),
    h('div', { class: 'quote-discount' },
      h('div', { class: 'quote-discount__head' },
        h('strong', {}, 'Chiết khấu giai đoạn'),
        discBadgeText && badge(discBadgeText, 'ok')),
      h('div', { class: 'segment quote-discount__seg', role: 'group', 'aria-label': 'Loại chiết khấu giai đoạn' },
        ...STAGE_DISCOUNT_OPTIONS.map(([val, label]) => button(label, () => {
          disc.type = val;
          if (val === 'none') { disc.value = 0; }
          else if (val === 'percent' && disc.value > 100) { disc.value = 5; }
          quoteChanged(0);
          renderQuoteForm();
        }, '', { 'aria-pressed': String(disc.type === val) }))),
      disc.type !== 'none' && h('div', { class: 'quote-discount__fields' },
        disc.type === 'percent'
          ? h('label', { class: 'field' }, 'Mức chiết khấu (%)',
            qPctInput(disc.value, {
              'data-key': `st-${stage.id}-disc-val`,
              oninput: (val) => { disc.value = val; quoteChanged(); },
            }))
          : h('label', { class: 'field' }, 'Số tiền chiết khấu (đ)',
            qMoneyInput(disc.value, (val) => { disc.value = val; quoteChanged(); }, {
              'data-key': `st-${stage.id}-disc-val`,
            })),
        h('label', { class: 'field' }, 'Lý do ưu đãi',
          h('input', {
            value: disc.note,
            maxLength: 200,
            placeholder: 'VD: Ưu đãi ký hợp đồng trong tháng',
            'data-key': `st-${stage.id}-disc-note`,
            oninput: (event) => { disc.note = event.target.value; quoteChanged(); },
          })))));
}

/* ---------- KHỐI KPI NHANH & LỘ TRÌNH THANH TOÁN ---------- */
function renderKpiBarContent(container) {
  if (!quote || !container) return;
  const m = getQuoteMetrics(quote.computed);
  container.replaceChildren(
    h('div', { class: 'quote-kpi-bar__grid' },
      h('div', { class: 'quote-kpi-card quote-kpi-card--main' },
        h('span', { class: 'quote-kpi-card__label' }, 'Thành tiền Năm 1'),
        h('strong', {}, m.netTotalTxt)),
      h('div', { class: 'quote-kpi-card' },
        h('span', { class: 'quote-kpi-card__label' }, m.savingsTotal > 0 ? `Tiết kiệm (−${m.savingsPercent}%)` : 'Tiết kiệm'),
        h('strong', { class: m.savingsTotal > 0 ? 'is-saving' : '' }, m.savingsTotal > 0 ? m.savingsTotalTxt : '0đ')),
      h('div', { class: 'quote-kpi-card' },
        h('span', { class: 'quote-kpi-card__label' }, 'Gia hạn / năm'),
        h('strong', {}, m.renewalTotalTxt))),
    (m.confirmCount > 0 || m.meteredCount > 0) && h('div', { class: 'quote-kpi-bar__flags' },
      m.confirmCount > 0 && badge(`${m.confirmCount} hạng mục cần xác nhận (chưa cộng tổng)`, 'wait'),
      m.meteredCount > 0 && badge(`${m.meteredCount} hạng mục theo lưu lượng (tách riêng)`, 'new')));
}

function updateQuoteSummaryNodes() {
  if (!quote) return;
  renderKpiBarContent(document.getElementById('quote-kpi-bar'));
  const m = getQuoteMetrics(quote.computed);
  for (let i = 0; i < (quote.quote?.stages || []).length; i += 1) {
    const st = quote.quote.stages[i];
    const el = document.querySelector(`[data-stage-total="${CSS.escape(st.id)}"]`);
    if (el) el.textContent = getStageMetrics(quote.computed?.stages?.[i]).totalTxt;
  }
  for (let i = 0; i < (quote.quote?.paymentTerms || []).length; i += 1) {
    const term = quote.quote.paymentTerms[i];
    const amtEl = document.querySelector(`[data-pt-amt="${i}"]`);
    if (amtEl) {
      amtEl.textContent = m.paymentSchedule?.[i]?.amountTxt || money(Math.round((m.netTotal * termPercent(term)) / 100));
    }
  }
}

function paymentTermsBlock(q, metrics) {
  const sumPaymentPct = () => Math.round(q.paymentTerms.reduce((acc, t) => acc + termPercent(t), 0) * 10) / 10;
  const isFullPct = (total) => Math.abs(total - 100) < 0.001;
  const sumPct = sumPaymentPct();
  const sumBadge = h('span', { class: `badge badge--${isFullPct(sumPct) || !q.paymentTerms.length ? 'ok' : 'wait'}` }, `Tổng: ${sumPct}%`);
  const warnBox = h('div', { class: 'issue issue--note', hidden: !q.paymentTerms.length || isFullPct(sumPct) },
    `Tổng tỷ lệ thanh toán hiện là ${sumPct}% — nên điều chỉnh bằng 100% để khớp chính xác tổng báo giá.`);

  const amountNodes = [];
  const updatePaymentLive = () => {
    const total = sumPaymentPct();
    const ok = isFullPct(total);
    sumBadge.textContent = `Tổng: ${total}%`;
    sumBadge.className = `badge badge--${ok || !q.paymentTerms.length ? 'ok' : 'wait'}`;
    warnBox.hidden = !q.paymentTerms.length || ok;
    warnBox.textContent = `Tổng tỷ lệ thanh toán hiện là ${total}% — nên điều chỉnh bằng 100% để khớp chính xác tổng báo giá.`;
    q.paymentTerms.forEach((term, idx) => {
      if (amountNodes[idx]) {
        amountNodes[idx].textContent = money(Math.round((metrics.netTotal * termPercent(term)) / 100));
      }
    });
  };

  const applyPreset = (presets) => {
    q.paymentTerms = presets.map(([label, pct, note], idx) => ({
      id: `t${idx + 1}`,
      label,
      percent: pct,
      pct,
      note,
    }));
    q.show.paymentTerms = true;
    quoteChanged(0);
    renderQuoteForm();
  };

  const addTerm = () => {
    if (q.paymentTerms.length >= MAX_PAYMENT_TERMS) return;
    const remain = Math.max(0, Math.round((100 - sumPaymentPct()) * 10) / 10);
    const nextIdx = q.paymentTerms.length + 1;
    q.paymentTerms.push({
      id: makeTermId(q.paymentTerms),
      label: `Đợt ${nextIdx}`,
      percent: remain,
      pct: remain,
      note: '',
    });
    q.show.paymentTerms = true;
    quoteChanged(0);
    renderQuoteForm();
  };

  const rows = q.paymentTerms.map((term, idx) => {
    const serverAmt = metrics.paymentSchedule?.[idx]?.amountTxt;
    const amtEl = h('span', { class: 'quote-payment-row__amt', 'data-pt-amt': String(idx) },
      serverAmt || money(Math.round((metrics.netTotal * termPercent(term)) / 100)));
    amountNodes[idx] = amtEl;

    return h('div', { class: 'quote-payment-row' },
      h('div', { class: 'quote-payment-row__top' },
        h('input', {
          value: term.label,
          maxLength: 80,
          placeholder: `Đợt ${idx + 1} · Mốc thanh toán`,
          'aria-label': `Tên đợt ${idx + 1}`,
          'data-key': `pt-${idx}-label`,
          oninput: (event) => { term.label = event.target.value; quoteChanged(); },
        }),
        h('div', { class: 'quote-payment-row__pct' },
          qPctInput(termPercent(term), {
            'aria-label': `Tỷ lệ phần trăm đợt ${idx + 1}`,
            'data-key': `pt-${idx}-pct`,
            oninput: (val) => { setTermPercent(term, val); updatePaymentLive(); quoteChanged(); },
          }),
          h('span', { class: 'muted' }, '%')),
        amtEl,
        button('×', () => {
          q.paymentTerms.splice(idx, 1);
          quoteChanged(0);
          renderQuoteForm();
        }, 'icon-btn quote-item__del', { 'aria-label': `Xóa đợt ${idx + 1}`, title: 'Xóa đợt' })),
      h('input', {
        value: term.note,
        maxLength: 200,
        placeholder: 'Ghi chú nghiệm thu / bàn giao (không bắt buộc)',
        'aria-label': `Ghi chú đợt ${idx + 1}`,
        'data-key': `pt-${idx}-note`,
        oninput: (event) => { term.note = event.target.value; quoteChanged(); },
      }));
  });

  return h('div', { class: 'quote-payments' },
    h('div', { class: 'block__head' },
      h('div', { class: 'quote-payments__title' },
        h('h3', {}, 'Lộ trình thanh toán'),
        q.paymentTerms.length > 0 && sumBadge),
      button('+ Thêm đợt', addTerm, 'btn btn--small', { disabled: q.paymentTerms.length >= MAX_PAYMENT_TERMS })),
    h('div', { class: 'quote-payments__presets' },
      h('span', { class: 'muted' }, 'Mẫu nhanh:'),
      button('50% – 50%', () => applyPreset([
        ['Đợt 1 · Ký hợp đồng', 50, 'Khởi tạo hệ thống & triển khai'],
        ['Đợt 2 · Nghiệm thu & Go-live', 50, 'Bàn giao tài khoản & đào tạo vận hành'],
      ]), 'link'),
      button('40% – 40% – 20%', () => applyPreset([
        ['Đợt 1 · Ký hợp đồng', 40, 'Khởi tạo hạ tầng & thiết kế'],
        ['Đợt 2 · Hoàn tất cài đặt', 40, 'Kiểm thử & cấu hình tính năng'],
        ['Đợt 3 · Nghiệm thu vận hành', 20, 'Bàn giao & đào tạo đội ngũ'],
      ]), 'link')),
    warnBox,
    rows.length ? h('div', { class: 'quote-payments__list' }, ...rows) : h('p', { class: 'muted' }, 'Chưa thiết lập đợt thanh toán. Chọn mẫu nhanh hoặc bấm “+ Thêm đợt”.'));
}

/* ---------- DỰNG FORM CHÍNH ---------- */
function renderQuoteForm() {
  if (!quote) return;
  ensureQuoteShape(quote.quote);
  const q = quote.quote;
  const metrics = getQuoteMetrics(quote.computed);

  const activeEl = document.activeElement;
  const focused = activeEl?.dataset?.key;
  const canSelect = focused && typeof activeEl.setSelectionRange === 'function'
    && /^(text|search|url|tel|password)$/i.test(activeEl.type || '');
  const range = canSelect ? [activeEl.selectionStart, activeEl.selectionEnd] : null;
  const scroll = $('quote-form').scrollTop;

  const setClient = (event) => { q.client = event.target.value; quoteChanged(); };
  const setHeading = (key) => (event) => { q.heading[key] = event.target.value; quoteChanged(); };

  const setQuoteLogo = attempt(async (file) => {
    if (!file) return;
    await quoteFlush();
    await api('quote-logo', { id: quote.id, type: file.type, data: file.size ? await readBase64(file) : '' });
    quoteLogoStamp = Date.now();
    await quoteReload(undefined, { forceRender: true });
  });
  const removeQuoteLogo = attempt(async () => {
    await quoteFlush();
    await api('quote-logo', { id: quote.id, type: '', data: null });
    quoteLogoStamp = Date.now();
    await quoteReload(undefined, { forceRender: true });
  });

  const logoInput = h('input', {
    type: 'file',
    accept: 'image/png,image/jpeg,image/webp,image/svg+xml',
    onchange: (event) => { setQuoteLogo(event.target.files[0]); event.target.value = ''; },
  });
  const logoExt = quote.logo ? String(quote.logo.split('.').pop() || '').replace(/[^a-z0-9]/gi, '') : '';
  const logoBox = h('label', { class: 'logo' },
    logoInput,
    quote.logo && logoExt
      ? h('img', { src: `/bao-gia/${encodeURIComponent(quote.id)}/logo.${logoExt}?v=${quoteLogoStamp}`, alt: 'Logo khách hàng' })
      : h('span', {}, 'Kéo thả logo vào đây hoặc bấm để chọn'));

  for (const evtName of ['dragover', 'dragleave', 'drop']) {
    logoBox.addEventListener(evtName, (event) => {
      event.preventDefault();
      logoBox.classList.toggle('is-over', evtName === 'dragover');
      if (evtName === 'drop') setQuoteLogo(event.dataTransfer?.files?.[0]);
    });
  }

  const validUntilNote = h('small', { class: 'muted' },
    formatValidUntil(q.date, q.validDays) ? `Hiệu lực đến ${formatValidUntil(q.date, q.validDays)}` : '');
  const refreshValidUntil = () => {
    const formatted = formatValidUntil(q.date, q.validDays);
    validUntilNote.textContent = formatted ? `Hiệu lực đến ${formatted}` : '';
  };

  const kpiBar = h('div', { class: 'quote-kpi-bar', id: 'quote-kpi-bar' });
  renderKpiBarContent(kpiBar);

  const addStage = () => {
    if (q.stages.length >= MAX_STAGES) return;
    const nextNum = q.stages.length + 1;
    q.stages.push({
      id: makeStageId(q.stages),
      label: `GIAI ĐOẠN ${String(nextNum).padStart(2, '0')}`,
      name: `Giai đoạn ${nextNum}`,
      timeline: '',
      discount: { type: 'none', value: 0, note: '' },
      items: [],
    });
    quoteChanged(0);
    renderQuoteForm();
  };

  const setShow = (key) => (event) => { q.show[key] = event.target.checked; quoteChanged(0); };
  const setContent = (key) => (event) => { q.show[key] = event.target.value || null; quoteChanged(0); };
  const contentPicker = (label, key, kind) => {
    const options = state?.priceCatalog?.content?.[kind] || [];
    return h('label', { class: 'field' }, label,
      h('select', { onchange: setContent(key) },
        h('option', { value: '', selected: !q.show[key] }, 'Không hiện'),
        ...options.map((item) => h('option', { value: item.id, selected: item.id === q.show[key] }, item.name))));
  };

  $('quote-form').replaceChildren(
    h('section', { class: 'block' },
      h('div', { class: 'block__head' },
        h('h2', {}, 'Khách hàng & Thương mại'),
        h('a', { class: 'link', href: '#bao-gia' }, 'Danh sách báo giá')),
      h('div', { class: 'client' },
        logoBox,
        h('div', { class: 'client__name' },
          h('label', { class: 'field' }, 'Tên khách hàng',
            h('input', { value: q.client, maxLength: 120, 'data-key': 'q-client', oninput: setClient })),
          quote.logo && button('Bỏ logo', removeQuoteLogo, 'link'))),
      h('div', { class: 'form quote-meta-form' },
        h('label', { class: 'field' }, 'Tiêu đề',
          h('input', { value: q.heading.title, maxLength: 200, 'data-key': 'q-title', oninput: setHeading('title') })),
        h('label', { class: 'field' }, 'Tiêu đề nổi bật',
          h('input', { value: q.heading.titleHl, maxLength: 200, placeholder: 'VD: Zalo Mini App & CDP Loyalty', 'data-key': 'q-titleHl', oninput: setHeading('titleHl') })),
        h('label', { class: 'field' }, 'Mô tả ngắn',
          h('input', { value: q.heading.desc, maxLength: 500, placeholder: 'Tóm tắt phạm vi đề xuất cho khách hàng', 'data-key': 'q-desc', oninput: setHeading('desc') })),
        h('div', { class: 'pair' },
          h('label', { class: 'field' }, 'Ngày báo giá',
            h('input', {
              type: 'date',
              value: q.date,
              'data-key': 'q-date',
              onchange: (event) => { q.date = event.target.value; refreshValidUntil(); quoteChanged(0); },
            })),
          h('label', { class: 'field' }, 'Hiệu lực báo giá (ngày)',
            qIntInput(q.validDays, {
              min: 1,
              max: 365,
              fallback: 15,
              'data-key': 'q-validDays',
              oninput: (val) => { q.validDays = val; refreshValidUntil(); quoteChanged(); },
            }),
            validUntilNote))),
      kpiBar),
    h('section', { class: 'block' },
      h('div', { class: 'block__head' },
        h('div', {},
          h('h2', {}, 'Các giai đoạn triển khai'),
          h('span', { class: 'tagline' }, `${q.stages.length} / ${MAX_STAGES} giai đoạn`)),
        q.stages.length < MAX_STAGES && button('+ Thêm giai đoạn', addStage, 'btn btn--small')),
      h('div', { class: 'quote-stages' }, ...q.stages.map((stage, idx) => quoteStageBlock(stage, idx, q.stages)))),
    h('section', { class: 'block' },
      paymentTermsBlock(q, metrics)),
    h('section', { class: 'block' },
      h('div', { class: 'block__head' }, h('h3', {}, 'Hiển thị trong báo giá')),
      h('div', { class: 'form quote-show-form' },
        h('div', { class: 'quote-show-checks' },
          h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: q.show.summary !== false, onchange: setShow('summary') }), 'Hiện bảng tổng hợp tài chính'),
          h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: q.show.gifts !== false, onchange: setShow('gifts') }), 'Ưu đãi tháng'),
          h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: q.show.paymentTerms !== false, onchange: setShow('paymentTerms') }), 'Hiện lộ trình thanh toán'),
          h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: q.show.metered !== false, onchange: setShow('metered') }), 'Hiện bảng phí lưu lượng')),
        contentPicker('Chế độ sau bán hàng', 'after', 'aftersale'),
        contentPicker('Lưu ý', 'notes', 'notes'))));

  $('quote-form').scrollTop = scroll;
  if (focused) {
    const input = document.querySelector(`[data-key="${CSS.escape(focused)}"]`);
    if (input) {
      input.focus({ preventScroll: true });
      if (range && typeof input.setSelectionRange === 'function') {
        try { input.setSelectionRange(...range); } catch { /* bỏ qua nếu input không hỗ trợ selection */ }
      }
    }
  }
  renderQuoteFoot();
}

/* ---------- CHÂN TRANG DÍNH & XUẤT / DUYỆT ---------- */
const approveQuoteModule = attempt(async () => {
  const lib = quote?.library;
  if (!lib || lib.approved) return;
  await api('approve', { id: lib.id, version: lib.version });
  await refresh();
  await quoteReload(undefined, { forceRender: true });
  toast(`Đã duyệt ${lib.id} · ${lib.version} — có thể thêm vào proposal ngay.`);
});

const quoteToLibrary = attempt(async () => {
  await quoteFlush();
  const { id, version, updated } = await api('quote-library', { id: quote.id });
  await refresh();
  toast(`${updated ? 'Đã cập nhật' : 'Đã đưa vào'} thư viện: ${id} · ${version}. Bấm “Duyệt” ngay bên dưới để dùng trong proposal.`);
  await quoteReload(undefined, { forceRender: true });
});

const openQuotePdf = attempt(async () => {
  if (!quote) return;
  await quoteFlush();
  window.open(`/bao-gia/${encodeURIComponent(quote.id)}/?print=1`, '_blank', 'noopener');
});

function renderQuoteFoot() {
  if (!quote) return;
  const m = getQuoteMetrics(quote.computed);
  const lib = quote.library;
  const canQuickApprove = Boolean(lib?.same && !lib.approved);
  const exportLabel = lib ? 'Cập nhật vào thư viện' : 'Xuất báo giá vào thư viện';

  $('quote-foot').replaceChildren(
    quoteError
      ? h('div', { class: 'issue' }, `Chưa lưu được: ${quoteError}`, button('Thử lại', () => quoteChanged(0), 'btn btn--small'))
      : h('div', { class: 'tagline' },
        quoteTimer ? 'Đang lưu…' : `Đã tự lưu ${when(quote.updatedAt)}`,
        lib && badge(
          `${lib.id} · ${lib.version}${lib.same ? (lib.approved ? ' · Đã duyệt' : ' · Nháp') : ' · chưa xuất bản mới'}`,
          lib.same && lib.approved ? 'ok' : 'wait',
        )),
    h('div', { class: 'quote-foot__metrics' },
      h('span', { class: 'quote-foot__total' }, 'Năm 1: ', h('strong', {}, m.netTotalTxt)),
      m.savingsTotal > 0 && h('span', { class: 'quote-foot__saving' }, `Tiết kiệm ${m.savingsAbsTxt}`),
      h('span', { class: 'muted' }, `Gia hạn: ${m.renewalTotalTxt}/năm`),
      m.confirmCount > 0 && badge(`${m.confirmCount} cần xác nhận`, 'wait'),
      m.meteredCount > 0 && badge(`${m.meteredCount} lưu lượng`, 'new')),
    h('div', { class: 'actions' },
      button(exportLabel, quoteToLibrary, canQuickApprove ? 'btn' : 'btn btn--main', {
        disabled: Boolean(lib?.same),
        title: lib?.same ? 'Thư viện đang có đúng bản mới nhất này' : undefined,
      }),
      canQuickApprove && button('Duyệt', approveQuoteModule, 'btn btn--main'),
      button('Xuất PDF', openQuotePdf, 'btn')));
}
