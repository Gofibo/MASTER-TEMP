'use strict';
// GIAO DIỆN QUOTE BUILDER: danh sách báo giá, dựng một Final Quote (2 giai đoạn cố định), xem trước, xuất vào thư viện.
// Dùng chung tiện ích với builder.js (h, button, api, attempt, toast, deviceView, badge, when, money…).
let quotes = [];       // Danh sách tóm tắt, màn "Đang có".
let quote = null;      // Báo giá đang mở: { id, quote: { client, date, heading, show, stages }, computed, library }.
let quoteTimer = null, quoteSaving = Promise.resolve(), quoteError = '';

/* ---------- DANH SÁCH ---------- */
async function openQuote(id) {
  if (!id) { quote = null; quotes = await api('quotes'); return show('quotes'); }
  try { quote = await api(`quote?id=${encodeURIComponent(id)}`); } catch (error) { quote = null; toast(error.message); location.hash = 'bao-gia'; return; }
  renderQuoteForm();
  show('quote');
  reloadQuoteStage();
}
function renderQuotes() {
  $('quote-list').replaceChildren(...quotes.map((item) => h('button', { type: 'button', class: 'home__item', onclick: () => { location.hash = `bg/${item.id}`; } },
    h('strong', {}, item.client || item.id), h('span', { class: 'muted' }, `Sửa lần cuối ${when(item.updatedAt)}`),
    h('span', {}, item.library ? badge(`Thư viện: ${item.library.id} · ${item.library.version}`, 'ok') : badge('Chưa xuất', 'wait')))));
  if (!quotes.length) $('quote-list').append(h('p', {}, 'Chưa có báo giá nào.'));
}
$('quote-create').addEventListener('submit', attempt(async (event) => {
  event.preventDefault();
  const { id } = await api('quote-create', { name: event.target.name.value });
  event.target.reset();
  location.hash = `bg/${id}`;
}));

/* ---------- TỰ LƯU: luôn gửi cả bản nháp, vì cả báo giá chỉ là một khối nhỏ. ---------- */
function quoteChanged(delay = 400) {
  clearTimeout(quoteTimer);
  quoteTimer = setTimeout(() => quoteFlush(), delay);
  renderQuoteFoot();
}
async function quoteFlush() {
  if (quoteTimer) {
    clearTimeout(quoteTimer);
    quoteTimer = null;
    const body = { id: quote.id, quote: quote.quote };
    quoteSaving = quoteSaving.then(async () => {
      try { await api('quote-save', body); quoteError = ''; if (!quoteTimer && quote?.id === body.id) await quoteReload(); }
      catch (error) { quoteError = error.message; renderQuoteFoot(); }
    });
  }
  return quoteSaving;
}
addEventListener('pagehide', () => { if (quoteTimer && quote) fetch('/api/quote-save', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: quote.id, quote: quote.quote }) }); });
async function quoteReload() {
  const next = await api(`quote?id=${encodeURIComponent(quote.id)}`);
  if (quoteTimer || quote?.id !== next.id) return;
  quote = next;
  // Server trả về một bản sao mới (sanitize dựng lại toàn bộ object), nên phải vẽ lại cả form:
  // nút/ô đang gắn với các "giai đoạn" cũ sẽ ghi vào object đã chết nếu không vẽ lại.
  renderQuoteForm();
  reloadQuoteStage();
}

/* ---------- XEM TRƯỚC ---------- */
const quoteStage = deviceView('Báo giá', h('a', { class: 'link', id: 'quote-alone', target: '_blank', rel: 'noopener' }, 'Mở xem riêng'));
$('quote-stage').append(quoteStage.element);
let quoteCount = 0;
function reloadQuoteStage() {
  $('quote-alone').href = `/bao-gia/${quote.id}/`;
  quoteStage.show(`/bao-gia/${quote.id}/?v=${++quoteCount}`);
}

/* ---------- FORM ---------- */
const qNumInput = (value, oninput) => h('input', { type: 'text', inputmode: 'numeric', value: String(value), oninput: (event) => oninput(Math.max(0, Number(event.target.value.replace(/\D/g, '')) || 0)) });
// Thêm module giá Tuỳ Biến (ROADMAP quyết định 43): khai thẳng trong Quote Builder, không sửa tay price-items.json.
function customItemForm(stage) {
  const name = h('input', { placeholder: 'Tên hạng mục', maxLength: 200 });
  const price = qNumInput(0, () => {});
  const submit = attempt(async () => {
    if (!name.value.trim()) return toast('Hãy điền tên hạng mục.');
    const item = await api('quote-custom-item', { name: name.value.trim(), price: Number(price.value.replace(/\D/g, '')) || 0 });
    await refresh(); // nạp lại state.priceCatalog cho có item vừa tạo
    stage.items.push({ lineId: Math.random().toString(36).slice(2), priceId: item.id, on: true, y: item.price || 0, r: item.price || 0, promo: 'none', freeR: false, months: 0 });
    quoteChanged(0); renderQuoteForm();
    openQuoteItemPicker(stage); // vẽ lại hộp để thấy ngay item mới trong danh sách Tuỳ Biến
  });
  return h('div', { class: 'form', style: 'grid-template-columns:2fr 1fr auto;display:grid;gap:10px;align-items:end;margin-bottom:12px' },
    h('label', { class: 'field' }, 'Tên hạng mục', name), h('label', { class: 'field' }, 'Giá (đ)', price),
    button('+ Thêm hạng mục Tuỳ Biến', submit, 'btn btn--small'));
}
function openQuoteItemPicker(stage) {
  const used = new Set(stage.items.map((item) => item.priceId));
  const addItem = (item) => () => {
    stage.items.push({ lineId: Math.random().toString(36).slice(2), priceId: item.id, on: true, y: item.price || 0, r: item.price || 0, promo: 'none', freeR: false, months: 0 });
    quoteChanged(0); renderQuoteForm(); $('picker').close();
  };
  const sections = state.pricing.folders.map(([id, name]) => {
    const items = state.priceCatalog.byFolder[id] || [];
    if (!items.length && id !== 'custom') return null;
    return h('div', {}, h('h3', { style: 'margin:18px 0 8px' }, name),
      id === 'custom' && customItemForm(stage),
      items.length ? h('div', { class: 'cards' }, ...items.map((item) => h('article', { class: 'card card--price' }, h('div', { class: 'card__body' },
        h('h3', {}, item.name), h('div', { class: 'tagline' }, item.group),
        h('div', { class: 'price' }, item.confirm || item.price == null ? badge('Cần xác nhận', 'wait') : money(item.price)),
        h('div', { class: 'card__actions' }, button(used.has(item.id) ? 'Đã thêm' : '+ Thêm', addItem(item), 'btn btn--small', { disabled: used.has(item.id) })))))) : h('p', { class: 'muted' }, 'Chưa có hạng mục tuỳ biến nào.'));
  }).filter(Boolean);
  openSheet($('picker'), `Thêm hạng mục · ${stage.label}`, h('div', { class: 'sheet__scroll' }, ...sections));
}
function quoteItemRow(stage, item, index) {
  const cat = state.priceCatalog.items.find((entry) => entry.id === item.priceId);
  return h('li', { class: `row${item.on ? '' : ' is-off'}` },
    h('div', { class: 'row__top' },
      h('strong', { style: 'flex:1;min-width:0' }, cat?.name || '(đã gỡ khỏi thư viện giá)'),
      h('label', { class: 'switch' }, h('input', { type: 'checkbox', checked: item.on, 'aria-label': `Bật ${cat?.name || 'hạng mục'}`, onchange: (event) => { item.on = event.target.checked; quoteChanged(); renderQuoteForm(); } }), h('span'))),
    h('div', { class: 'row__body' },
      h('div', { class: 'pair' },
        h('label', { class: 'field' }, 'Năm đầu (đ)', qNumInput(item.y, (value) => { item.y = value; quoteChanged(); })),
        h('label', { class: 'field' }, 'Gia hạn (đ)', qNumInput(item.r, (value) => { item.r = value; quoteChanged(); }))),
      h('div', { class: 'segment', role: 'group', 'aria-label': 'Kiểu ưu đãi', style: 'margin-top:10px' },
        ...[['none', 'Không'], ['free', 'Tặng miễn phí'], ['bonus', 'Tặng thêm tháng']].map(([value, label]) => button(label, () => { item.promo = value; if (value === 'bonus' && !item.months) item.months = 3; quoteChanged(); renderQuoteForm(); }, '', { 'aria-pressed': String(item.promo === value) }))),
      item.promo === 'free' && h('label', { class: 'check', style: 'margin-top:10px' }, h('input', { type: 'checkbox', checked: item.freeR, onchange: (event) => { item.freeR = event.target.checked; quoteChanged(); } }), 'Miễn phí cả khi gia hạn'),
      item.promo === 'bonus' && h('label', { class: 'field', style: 'margin-top:10px;max-width:160px' }, 'Số tháng tặng thêm', qNumInput(item.months, (value) => { item.months = Math.min(36, value); quoteChanged(); })),
      h('div', { class: 'row__actions', style: 'margin-top:10px' }, button('Bỏ hạng mục', () => { stage.items.splice(index, 1); quoteChanged(); renderQuoteForm(); }, 'link'))));
}
function quoteStageBlock(stage) {
  return h('div', { class: 'content-block' },
    h('div', { class: 'block__head' }, h('h3', {}, h('input', { value: stage.name, maxLength: 80, style: 'font-weight:700;border:0;padding:0;min-height:auto', oninput: (event) => { stage.name = event.target.value; quoteChanged(); } })),
      button('+ Thêm hạng mục', () => openQuoteItemPicker(stage), 'btn btn--small')),
    stage.items.length ? h('ol', { class: 'rows' }, stage.items.map((item, index) => quoteItemRow(stage, item, index))) : h('p', { class: 'muted' }, 'Chưa có hạng mục nào.'));
}
function renderQuoteForm() {
  if (!quote) return;
  const q = quote.quote;
  const focused = document.activeElement?.dataset?.key;
  const range = focused && document.activeElement.setSelectionRange && [document.activeElement.selectionStart, document.activeElement.selectionEnd];
  const scroll = $('quote-form').scrollTop;
  const setClient = (event) => { q.client = event.target.value; quoteChanged(); };
  const setHeading = (key) => (event) => { q.heading[key] = event.target.value; quoteChanged(); };
  // Logo khách hàng riêng của Quote Builder: báo giá có thể xuất PDF thẳng cho khách, không qua Proposal nào cả.
  const setQuoteLogo = attempt(async (file) => {
    if (!file) return;
    await api('quote-logo', { id: quote.id, type: file.type, data: file.size ? await readBase64(file) : '' });
    await quoteReload();
  });
  const removeQuoteLogo = attempt(async () => { await api('quote-logo', { id: quote.id, type: '', data: null }); await quoteReload(); });
  const logoInput = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/svg+xml', onchange: (event) => { setQuoteLogo(event.target.files[0]); event.target.value = ''; } });
  const logoBox = h('label', { class: 'logo' }, logoInput, quote.logo ? h('img', { src: `/bao-gia/${quote.id}/logo.${quote.logo.split('.').pop()}?v=${Date.now()}` }) : h('span', {}, 'Kéo thả logo vào đây hoặc bấm để chọn'));
  const setShow = (key) => (event) => { q.show[key] = event.target.checked; quoteChanged(); };
  const setContent = (key) => (event) => { q.show[key] = event.target.value || null; quoteChanged(); };
  const contentPicker = (label, key, kind) => {
    const options = state.priceCatalog.content[kind] || [];
    return h('label', { class: 'field' }, label, h('select', { onchange: setContent(key) },
      h('option', { value: '', selected: !q.show[key] }, 'Không hiện'),
      ...options.map((item) => h('option', { value: item.id, selected: item.id === q.show[key] }, item.name))));
  };
  $('quote-form').replaceChildren(
    h('section', { class: 'block' }, h('div', { class: 'block__head' }, h('h2', {}, 'Khách hàng'), h('a', { class: 'link', href: '#bao-gia' }, 'Danh sách báo giá')),
      h('div', { class: 'client' }, logoBox,
        h('div', { class: 'client__name' }, h('label', { class: 'field' }, 'Tên khách hàng', h('input', { value: q.client, maxLength: 120, 'data-key': 'q-client', oninput: setClient })),
          quote.logo && button('Bỏ logo', removeQuoteLogo, 'link'))),
      h('div', { class: 'form' },
        h('label', { class: 'field' }, 'Tiêu đề', h('input', { value: q.heading.title, maxLength: 200, 'data-key': 'q-title', oninput: setHeading('title') })),
        h('label', { class: 'field' }, 'Tiêu đề nổi bật', h('input', { value: q.heading.titleHl, maxLength: 200, 'data-key': 'q-titleHl', oninput: setHeading('titleHl') })),
        h('label', { class: 'field' }, 'Mô tả', h('input', { value: q.heading.desc, maxLength: 500, 'data-key': 'q-desc', oninput: setHeading('desc') })),
        h('label', { class: 'field', style: 'max-width:200px' }, 'Ngày báo giá', h('input', { type: 'date', value: q.date, onchange: (event) => { q.date = event.target.value; quoteChanged(); } })))),
    h('section', { class: 'block' }, ...q.stages.map(quoteStageBlock)),
    h('section', { class: 'block' }, h('div', { class: 'block__head' }, h('h3', {}, 'Hiện trong báo giá')),
      h('div', { class: 'form' },
        h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: q.show.gifts, onchange: setShow('gifts') }), 'Ưu đãi tháng'),
        contentPicker('Chế độ sau bán hàng', 'after', 'aftersale'),
        contentPicker('Lưu ý', 'notes', 'notes'))));
  $('quote-form').scrollTop = scroll;
  if (focused) {
    const input = document.querySelector(`[data-key="${focused}"]`);
    input?.focus({ preventScroll: true });
    if (range) input.setSelectionRange(...range);
  }
  renderQuoteFoot();
}

/* ---------- XUẤT ---------- */
function renderQuoteFoot() {
  if (!quote) return;
  const total1 = quote.computed.stages[0]?.totalTxt || '0đ', total2 = quote.computed.stages[1]?.totalTxt || '0đ';
  const lib = quote.library;
  $('quote-foot').replaceChildren(
    quoteError ? h('div', { class: 'issue' }, `Chưa lưu được: ${quoteError}`, button('Thử lại', () => quoteChanged(0), 'btn btn--small')) : h('p', { class: 'tagline' }, quoteTimer ? 'Đang lưu…' : `Đã tự lưu ${when(quote.updatedAt)}`,
      lib && badge(`${lib.id} · ${lib.version}${lib.same ? (lib.approved ? ' · Đã duyệt, đã xuất' : ' · Nháp, đã xuất') : ' · có thay đổi chưa xuất'}`, lib.same ? 'ok' : 'wait')),
    h('p', { class: 'tagline' }, `Giai đoạn 01: ${total1} · Giai đoạn 02: ${total2}`),
    h('div', { class: 'actions' },
      button(lib ? 'Xuất lại vào thư viện' : 'Xuất báo giá', quoteToLibrary, 'btn btn--main'),
      h('a', { class: 'btn', href: `/bao-gia/${quote.id}/?print=1`, target: '_blank', rel: 'noopener' }, 'Xuất PDF')));
}
const quoteToLibrary = attempt(async () => {
  await quoteFlush();
  const { id, version, updated } = await api('quote-library', { id: quote.id });
  toast(`${updated ? 'Đã cập nhật' : 'Đã đưa vào'} thư viện: ${id} · ${version}. Bấm Duyệt ở màn Thư viện rồi thêm vào proposal.`);
  await quoteReload();
});
