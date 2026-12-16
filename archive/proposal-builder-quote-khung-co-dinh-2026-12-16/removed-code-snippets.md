# Đoạn code đã gỡ khỏi các file đang hoạt động (2026-12-16)

Chép nguyên văn trước khi xoá, để không mất chất xám khi dọn `SEC-QUOTE` sang trang tự do. Xem `../../docs/specs/bao-gia-tien-do-phuong-an-khung-co-dinh-2026-12-16.md` để biết bối cảnh đầy đủ.

## `proposal-builder/proposals.cjs`

Hằng số, comment đầu file và 2 hàm mặc định (đặt ngay sau các `require`):

```js
// TIẾN ĐỘ & BÁO GIÁ (SEC-QUOTE): 2 tab bật/tắt độc lập trong cùng section, dữ liệu điền tay, lưu thẳng trong proposal.json.
// Nếu cả hai tab tắt, section coi như không có gì để hiện: ẩn khỏi index khi xuất (xem renderIndex, findIssues) nhưng vẫn giữ trong Builder để bật lại.
const PROGRESS_STATUS = ['todo', 'doing', 'waiting', 'done'];
const DATE = /^\d{4}-\d{2}-\d{2}$/;
// Mốc mẫu theo timeline chuẩn 21 ngày đã có trong library/pricing/price-library.md mục 8 (đăng ký template 3, dựng Mini App 5, hướng dẫn vận hành 12, bàn giao 1).
// Không tự bịa ngày cụ thể: để trống ngày dự kiến/xong, người dùng tự điền.
function defaultProgress() {
  return {
    enabled: true, updatedAt: new Date().toISOString(),
    items: [
      { id: 'm1', name: 'Đăng ký template', status: 'todo', planned: '', done: '', note: 'Mốc mẫu theo timeline chuẩn (3 ngày).' },
      { id: 'm2', name: 'Dựng Mini App', status: 'todo', planned: '', done: '', note: 'Mốc mẫu theo timeline chuẩn (5 ngày).' },
      { id: 'm3', name: 'Hướng dẫn vận hành', status: 'todo', planned: '', done: '', note: 'Mốc mẫu theo timeline chuẩn (12 ngày).' },
      { id: 'm4', name: 'Bàn giao', status: 'todo', planned: '', done: '', note: 'Mốc mẫu theo timeline chuẩn (1 ngày).' },
    ],
  };
}
function defaultQuote() {
  return { enabled: false, date: new Date().toISOString().slice(0, 10), items: [], adjustments: [], terms: '' };
}
```

`require` đã gỡ: `const pricing = require('./pricing.cjs');`

Trong `add()`, nhánh tạo section mới đã gỡ phần seed cho `QUOTE`:

```js
section = { ...newSection(root, proposal, module), label: TYPES[module.type].label, enabled: true,
  ...(module.type === 'LOYALTY' ? { flows: [] } : {}),
  ...(module.type === 'QUOTE' ? { progress: defaultProgress(), quote: defaultQuote() } : {}) };
```

Hai hàm xử lý việc người dùng làm (đặt sau `setLogo`):

```js
// Tab Tiến độ: người dùng tự điền tay, không có công thức tính (ROADMAP quyết định 9, TS mục 6A).
function setProgress(root, { id, dir, enabled, items }) {
  const proposal = load(root, id);
  const section = findSection(proposal, dir);
  if (section.type !== 'QUOTE') fail('Phần này không có Tiến độ.');
  const clean = (Array.isArray(items) ? items : []).slice(0, 60).map((input, index) => ({
    id: String(input?.id || '').slice(0, 40) || `m${index + 1}`,
    name: String(input?.name || '').trim().slice(0, 160),
    status: PROGRESS_STATUS.includes(input?.status) ? input.status : 'todo',
    planned: DATE.test(input?.planned || '') ? input.planned : '',
    done: DATE.test(input?.done || '') ? input.done : '',
    note: String(input?.note || '').trim().slice(0, 300),
  })).filter((item) => item.name);
  section.progress = { enabled: Boolean(enabled), updatedAt: new Date().toISOString(), items: clean };
  store(root, proposal);
  return { id };
}

// Tab Báo giá: giá luôn tra lại từ library/pricing/, không tin số do trình duyệt gửi lên.
// Mỗi dòng "chốt" đơn giá tại lúc thêm (snapshot vào unitPrice) để mở lại báo giá cũ không tự đổi khi thư viện giá có bản mới;
// chỉ đổi khi người dùng bấm "Lấy giá mới nhất" (refresh:true) cho đúng dòng đó — theo HUONG_DAN_THIET_KE_BAO_GIA.md mục 6.2.
function setQuote(root, { id, dir, enabled, date, items, adjustments, terms }) {
  const proposal = load(root, id);
  const section = findSection(proposal, dir);
  if (section.type !== 'QUOTE') fail('Phần này không có Báo giá.');
  const cleanDate = DATE.test(date || '') ? date : (section.quote?.date || new Date().toISOString().slice(0, 10));
  const previous = new Map((section.quote?.items || []).map((item) => [item.lineId, item]));
  const cleanItems = (Array.isArray(items) ? items : []).slice(0, 60).map((input) => {
    const priceId = String(input?.priceId || '');
    const qty = Number(input?.qty);
    if (!priceId || !Number.isFinite(qty) || qty <= 0 || qty > 100000) fail('Hạng mục báo giá thiếu lựa chọn hoặc số lượng không hợp lệ.');
    const scope = String(input?.scope || '').trim().slice(0, 300);
    const lineId = typeof input?.lineId === 'string' && input.lineId ? input.lineId.slice(0, 60) : crypto.randomBytes(8).toString('hex');
    const existing = previous.get(lineId);
    if (existing && existing.priceId === priceId && !input?.refresh) return { lineId, priceId, scope, qty, unitPrice: existing.unitPrice, confirm: existing.confirm };
    const found = pricing.findItem(root, priceId);
    if (!found) fail(`Không tìm thấy hạng mục giá: ${priceId}`);
    return { lineId, priceId, scope, qty, unitPrice: found.confirm ? null : found.price, confirm: Boolean(found.confirm) };
  });
  const cleanAdjustments = (Array.isArray(adjustments) ? adjustments : []).slice(0, 10).map((input) => {
    const amount = Math.round(Number(input?.amount) || 0);
    if (Math.abs(amount) > 10_000_000_000) fail('Số tiền điều chỉnh không hợp lệ.');
    return { label: String(input?.label || '').trim().slice(0, 120) || 'Điều chỉnh', amount };
  });
  section.quote = { enabled: Boolean(enabled), date: cleanDate, items: cleanItems, adjustments: cleanAdjustments, terms: String(terms || '').trim().slice(0, 2000) };
  store(root, proposal);
  return { id };
}
```

Trong `findIssues()`, dòng bỏ qua kiểm tra khi cả 2 tab tắt:

```js
// Tiến độ & Báo giá với cả hai tab tắt: không hiện khi xuất (xem renderIndex), nên không cần kiểm phần này nữa.
if (section.type === 'QUOTE' && !section.progress?.enabled && !section.quote?.enabled) continue;
```

Trong `describe()`, phần ghép giá hiện hành vào bản mô tả:

```js
...(section.quote ? { quote: pricing.describeQuote(root, section.quote) } : {})
```

Trong `renderIndex()`, bộ lọc ẩn section khi cả 2 tab tắt và nhánh dựng dữ liệu riêng cho `QUOTE`:

```js
// Tiến độ & Báo giá với cả hai tab tắt không có gì để hiện: bỏ khỏi trang xuất (xem findIssues cho lý do không chặn Xuất vì việc này).
const sections = proposal.sections.filter((item) => item.enabled)
  .filter((item) => item.type !== 'QUOTE' || item.progress?.enabled || item.quote?.enabled)
  .map((section) => {
    const entry = { id: section.dir, kind: section.type, label: section.label || TYPES[section.type].label, src: `sections/${section.dir}/${section.html}` };
    if (section.type === 'QUOTE') {
      return { ...entry,
        ...(section.progress?.enabled && { progress: section.progress }),
        ...(section.quote?.enabled && { quote: pricing.describeQuote(root, section.quote) }) };
    }
    if (section.type !== 'LOYALTY') return entry;
    ...
```

`module.exports` đã bớt `setProgress, setQuote`.

## `proposal-builder/server.js`

```js
const pricing = require('./pricing.cjs');
```

Trong `readState()`: `priceCatalog: pricing.catalog(root),`

Trong `writes`:

```js
progress: (input) => proposals.setProgress(root, input),
quote: (input) => proposals.setQuote(root, input),
```

## `proposal-builder/builder.js`

Trong `sampleData()`:

```js
if (module.type === 'QUOTE') data.progress = { enabled: true, updatedAt: new Date().toISOString(), items: [{ id: 'm1', name: 'Đăng ký template', status: 'doing', planned: '', done: '', note: '' }] };
```

Trong `sectionRow()`, phần tử cuối mảng con của `<li>`:

```js
section.type === 'QUOTE' && quoteSection(section));
```

Trong `setInterval` tự tải lại khung xem trước, điều kiện dừng có tính `subTimers.size`:

```js
if (!current || $('work').hidden || document.hidden || saveTimer || subTimers.size) return;
```

Toàn bộ khối (hằng số, hạ tầng lưu riêng, 3 hàm dựng giao diện):

```js
/* ---------- TIẾN ĐỘ & BÁO GIÁ: 2 tab bật/tắt độc lập, dữ liệu điền tay (không qua thư viện module) ---------- */
const PROGRESS_STATUS = [['todo', 'Chưa làm'], ['doing', 'Đang làm'], ['waiting', 'Chờ khách'], ['done', 'Xong']];
const vnd = (value) => (value === null || value === undefined ? 'Cần xác nhận' : `${Math.round(value).toLocaleString('vi-VN')} đ`);
const groupBy = (list, key) => list.reduce((map, item) => { (map[item[key]] ||= []).push(item); return map; }, {});
const subTimers = new Map();
const subPending = new Map();
// Lưu riêng cho Tiến độ/Báo giá (khác API tự lưu chung của sections), gộp theo tổ hợp phím gõ liên tiếp.
function saveSub(key, name, body) {
  clearTimeout(subTimers.get(key));
  subPending.set(key, { name, body });
  subTimers.set(key, setTimeout(attempt(async () => { subPending.delete(key); await api(name, body); await reload(); }), 500));
}
// Đóng cửa sổ khi chưa kịp lưu Tiến độ/Báo giá thì gửi nốt, giống cơ chế của api/save.
addEventListener('pagehide', () => { for (const { name, body } of subPending.values()) fetch(`/api/${name}`, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); });

function quoteSection(section) {
  return h('div', { class: 'quote-block' }, progressEditor(section), quoteEditor(section));
}

function progressEditor(section) {
  const data = section.progress;
  const payload = () => ({ id: current.id, dir: section.dir, enabled: data.enabled, items: data.items });
  const save = () => saveSub(`${section.dir}:progress`, 'progress', payload());
  const row = (item, index) => h('li', { class: 'quote-row' },
    h('input', { class: 'quote-row__name', value: item.name, maxLength: 160, placeholder: 'Tên mốc', 'data-key': `pg-name-${section.dir}-${index}`, oninput: (e) => { item.name = e.target.value; save(); } }),
    h('select', { 'aria-label': 'Trạng thái', onchange: (e) => { item.status = e.target.value; save(); renderWork(); } }, PROGRESS_STATUS.map(([value, label]) => h('option', { value, selected: item.status === value }, label))),
    h('input', { type: 'date', 'aria-label': 'Ngày dự kiến', value: item.planned, 'data-key': `pg-planned-${section.dir}-${index}`, oninput: (e) => { item.planned = e.target.value; save(); } }),
    h('input', { type: 'date', 'aria-label': 'Ngày xong', value: item.done, 'data-key': `pg-done-${section.dir}-${index}`, oninput: (e) => { item.done = e.target.value; save(); } }),
    h('input', { class: 'quote-row__note', value: item.note, maxLength: 300, placeholder: 'Ghi chú', 'data-key': `pg-note-${section.dir}-${index}`, oninput: (e) => { item.note = e.target.value; save(); } }),
    button('Bỏ', () => { data.items.splice(index, 1); save(); renderWork(); }, 'icon-btn', { 'aria-label': `Bỏ mốc ${item.name || index + 1}` }));
  return h('div', { class: 'quote-tab' },
    h('div', { class: 'block__head' },
      h('label', { class: 'switch', title: 'Bật hoặc tắt tab Tiến độ' }, h('input', { type: 'checkbox', checked: data.enabled, 'aria-label': 'Bật tab Tiến độ', onchange: (e) => { data.enabled = e.target.checked; save(); renderWork(); } }), h('span')),
      h('h3', {}, 'Tiến độ'), data.updatedAt && h('span', { class: 'muted' }, `Cập nhật ${when(data.updatedAt)}`),
      button('+ Thêm mốc', () => { data.items.push({ id: `m${Date.now()}`, name: '', status: 'todo', planned: '', done: '', note: '' }); save(); renderWork(); }, 'btn btn--small')),
    data.items.length ? h('ol', { class: 'quote-rows' }, data.items.map(row)) : h('p', { class: 'muted' }, 'Chưa có mốc nào. Bấm “+ Thêm mốc” để bắt đầu.'));
}

function quoteEditor(section) {
  const data = section.quote;
  const payload = (extra = {}) => ({
    id: current.id, dir: section.dir, enabled: data.enabled, date: data.date, terms: data.terms,
    items: data.items.map((item) => ({ lineId: item.lineId, priceId: item.priceId, scope: item.scope, qty: item.qty, refresh: item.refresh })),
    adjustments: data.adjustments, ...extra,
  });
  const save = () => saveSub(`${section.dir}:quote`, 'quote', payload());
  const picker = h('select', { 'aria-label': 'Chọn hạng mục để thêm' },
    h('option', { value: '' }, 'Chọn hạng mục từ thư viện giá…'),
    ...Object.entries(groupBy(state.priceCatalog, 'group')).map(([group, items]) => h('optgroup', { label: group },
      items.map((item) => h('option', { value: item.id }, `${item.name}${item.confirm ? ' — cần xác nhận' : ''}`)))));
  const addLine = () => {
    if (!picker.value) return;
    data.items.push({ lineId: '', priceId: picker.value, scope: '', qty: 1 });
    picker.value = '';
    save();
    renderWork();
  };
  const lineRow = (line, index) => h('li', { class: 'quote-row quote-row--price' },
    h('div', { class: 'quote-row__item' }, h('strong', {}, line.name), line.priceChanged && button('Lấy giá mới nhất', () => { line.refresh = true; save(); }, 'link')),
    h('input', { class: 'quote-row__scope', value: line.scope, maxLength: 300, placeholder: 'Phạm vi', 'data-key': `q-scope-${section.dir}-${index}`, oninput: (e) => { line.scope = e.target.value; save(); } }),
    h('input', { type: 'number', min: 1, max: 100000, value: line.qty, 'aria-label': 'Số lượng', 'data-key': `q-qty-${section.dir}-${index}`, oninput: (e) => { line.qty = Number(e.target.value) || 1; save(); } }),
    h('span', { class: 'quote-row__money' }, vnd(line.unitPrice)),
    h('span', { class: 'quote-row__money' }, vnd(line.total)),
    button('Bỏ', () => { data.items.splice(index, 1); save(); renderWork(); }, 'icon-btn', { 'aria-label': `Bỏ ${line.name}` }));
  const adjustRow = (item, index) => h('li', { class: 'quote-row' },
    h('input', { value: item.label, maxLength: 120, placeholder: 'Điều chỉnh (ví dụ: Ưu đãi riêng)', 'data-key': `q-adj-label-${section.dir}-${index}`, oninput: (e) => { item.label = e.target.value; save(); } }),
    h('input', { type: 'number', value: item.amount, 'aria-label': 'Số tiền (âm là giảm giá)', 'data-key': `q-adj-amount-${section.dir}-${index}`, oninput: (e) => { item.amount = Number(e.target.value) || 0; save(); } }),
    button('Bỏ', () => { data.adjustments.splice(index, 1); save(); renderWork(); }, 'icon-btn', { 'aria-label': `Bỏ điều chỉnh ${item.label}` }));
  return h('div', { class: 'quote-tab' },
    h('div', { class: 'block__head' },
      h('label', { class: 'switch', title: 'Bật hoặc tắt tab Báo giá' }, h('input', { type: 'checkbox', checked: data.enabled, 'aria-label': 'Bật tab Báo giá', onchange: (e) => { data.enabled = e.target.checked; save(); renderWork(); } }), h('span')),
      h('h3', {}, 'Báo giá')),
    !data.enabled && !section.progress.enabled && h('p', { class: 'issue' }, 'Cả hai tab đang tắt — phần này sẽ không hiện trong bản xuất.'),
    h('label', { class: 'field' }, 'Ngày báo giá', h('input', { type: 'date', value: data.date, oninput: (e) => { data.date = e.target.value; save(); } })),
    h('div', { class: 'quote-add' }, picker, button('+ Thêm hạng mục', addLine, 'btn btn--small')),
    data.items.length ? h('ol', { class: 'quote-rows' }, data.items.map(lineRow)) : h('p', { class: 'muted' }, 'Chưa có hạng mục nào.'),
    h('div', { class: 'block__head' }, h('h3', {}, 'Điều chỉnh (nếu có)'), button('+ Thêm điều chỉnh', () => { data.adjustments.push({ label: '', amount: 0 }); save(); renderWork(); }, 'btn btn--small')),
    data.adjustments.length ? h('ol', { class: 'quote-rows' }, data.adjustments.map(adjustRow)) : null,
    h('label', { class: 'field' }, 'Điều khoản', h('textarea', { value: data.terms, maxLength: 2000, placeholder: 'Thanh toán, hiệu lực, gia hạn, phí chưa bao gồm…', oninput: (e) => { data.terms = e.target.value; save(); } })),
    h('div', { class: 'quote-total' },
      h('span', {}, `Tạm tính: ${vnd(data.subtotal)}`),
      h('strong', {}, `Tổng cộng: ${data.hasUnconfirmed ? 'Cần xác nhận' : vnd(data.grandTotal)}`)),
    data.gift && h('p', { class: 'muted' }, `${data.gift.title} — luôn kèm theo, không trừ vào tiền phải trả.`));
}
```

## `proposal-builder/builder.css`

```css
/* Tiến độ & Báo giá: 2 tab bật/tắt độc lập, điền tay trong Builder */
.quote-block { display: grid; gap: 16px; margin-top: 10px; padding-top: 10px; border-top: 1px dashed var(--cnv-border); }
.quote-tab { display: grid; gap: 10px; padding: 12px; border-radius: 12px; background: var(--cnv-soft-grey); }
.quote-tab .block__head { flex-wrap: wrap; gap: 8px 12px; }
.quote-tab .block__head h3 { flex: none; }
.quote-rows { list-style: none; display: grid; gap: 6px; margin: 0; padding: 0; }
.quote-row { display: grid; grid-template-columns: 1fr 1fr auto; gap: 6px; align-items: center; padding: 6px; border-radius: 8px; background: var(--cnv-white); }
.quote-row input, .quote-row select { min-height: 36px; }
.quote-row--price { grid-template-columns: 1.4fr 1.4fr 70px 110px 110px auto; }
.quote-row__item { display: flex; flex-direction: column; gap: 2px; font-size: 13px; font-weight: 600; }
.quote-row__money { font-size: 13px; text-align: right; white-space: nowrap; }
.quote-add { display: flex; gap: 8px; }
.quote-add select { flex: 1; }
.quote-total { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 16px; padding: 10px 12px; border-radius: 10px; background: var(--cnv-soft-pink); font-size: 13px; color: var(--cnv-primary-dark); }
@media (max-width: 1099px) {
  .quote-row, .quote-row--price { grid-template-columns: 1fr; }
}
```

## `master/master.js`

Trong `createPanel()`, phần nhúng dữ liệu riêng của `QUOTE` vào `frame.name`:

```js
...(section.progress && { progress: section.progress }),
...(section.quote && { quote: section.quote }),
```

## `tools/builder.test.cjs`

Trong `sampleProposal()`, dòng thêm `SEC-QUOTE-001` kiểu khung cũ vào proposal mẫu:

```js
proposals.add(temp, { id, module: 'SEC-QUOTE-001' });
```

Và test riêng cho khung cố định (đứng ngay trước test "Mỗi thẻ luồng thuộc một nhóm hiển thị"):

```js
test('Tiến độ & Báo giá: mặc định, 2 tab bật/tắt độc lập, giá chốt tại lúc thêm, ẩn khi cả hai tab tắt', (t) => {
  const temp = sandbox(t);
  // library/pricing/price-items.json là nguồn giá duy nhất: không trùng mã, gói quà cộng đúng bằng tổng đã ghi.
  const catalog = pricing.catalog(temp);
  assert.ok(catalog.length > 20);
  const catalogIds = catalog.map((item) => item.id);
  assert.deepEqual(catalogIds.filter((id, index) => catalogIds.indexOf(id) !== index), []);
  const gift = pricing.giftFor(temp, '2026-12-16');
  assert.equal(gift.items.reduce((sum, item) => sum + item.value, 0), gift.total);

  library.approve(temp, { id: 'SEC-QUOTE-001', version: '1.0.0' });
  library.approve(temp, { id: 'SEC-OVERVIEW-001', version: '1.0.0' });
  const { id } = proposals.create(temp, { name: 'Tiệm Mộc' });
  proposals.add(temp, { id, module: 'SEC-QUOTE-001' });
  const dir = 'tien-do-bao-gia';

  // Mặc định: Tiến độ bật sẵn với mốc mẫu theo timeline chuẩn, Báo giá tắt và trống.
  let described = proposals.describe(temp, id);
  let quoteSection = described.sections.find((item) => item.dir === dir);
  assert.equal(quoteSection.progress.enabled, true);
  assert.equal(quoteSection.progress.items.length, 4);
  assert.deepEqual(quoteSection.progress.items.map((item) => item.status), ['todo', 'todo', 'todo', 'todo']);
  assert.equal(quoteSection.quote.enabled, false);
  assert.deepEqual(quoteSection.quote.items, []);

  // Chỉ Tiến độ bật: hiện trong trang xuất, không có khóa "quote".
  let rendered = JSON.parse(proposals.renderIndex(temp, proposals.load(temp, id)).match(/CNV_PROPOSAL = (.*?);<\/script>/s)[1]);
  let entry = rendered.sections.find((item) => item.id === dir);
  assert.ok(entry.progress && !entry.quote);

  // Báo giá: thêm một hạng mục rõ giá và một hạng mục "cần xác nhận" → tổng phải là "cần xác nhận".
  proposals.setQuote(temp, { id, dir, enabled: true,
    items: [{ priceId: 'sales.flash_sales', qty: 2, scope: 'Flash Sale toàn bộ gian hàng' }, { priceId: 'sales.miniapp_store:pro_renewal', qty: 1, scope: 'Gia hạn Mini App Pro' }] });
  described = proposals.describe(temp, id);
  quoteSection = described.sections.find((item) => item.dir === dir);
  assert.equal(quoteSection.quote.items[0].total, 10000000);
  assert.equal(quoteSection.quote.items[1].confirm, true);
  assert.equal(quoteSection.quote.hasUnconfirmed, true);
  assert.equal(quoteSection.quote.grandTotal, null);
  assert.match(quoteSection.quote.gift.title, /tháng 12\/2026/);

  // Bỏ dòng chưa chắc giá, thêm điều chỉnh giảm giá: tổng tính được, trừ đúng điều chỉnh.
  const lineId = quoteSection.quote.items[0].lineId;
  proposals.setQuote(temp, { id, dir, enabled: true, date: '2027-01-05',
    items: [{ lineId, priceId: 'sales.flash_sales', qty: 2, scope: 'Flash Sale toàn bộ gian hàng' }],
    adjustments: [{ label: 'Ưu đãi riêng', amount: -1000000 }] });
  described = proposals.describe(temp, id);
  quoteSection = described.sections.find((item) => item.dir === dir);
  assert.equal(quoteSection.quote.hasUnconfirmed, false);
  assert.equal(quoteSection.quote.grandTotal, 10000000 - 1000000);
  assert.match(quoteSection.quote.gift.title, /tháng 1\/2027/);

  // Giá đã chốt lúc thêm không tự đổi khi thư viện giá có bản mới; chỉ đổi khi bấm "Lấy giá mới nhất".
  const priceFile = path.join(temp, 'library', 'pricing', 'price-items.json');
  const priceData = library.readJson(priceFile);
  priceData.items.find((item) => item.id === 'sales.flash_sales').price = 6000000;
  library.writeJson(priceFile, priceData);
  described = proposals.describe(temp, id);
  let line = described.sections.find((item) => item.dir === dir).quote.items[0];
  assert.equal(line.unitPrice, 5000000, 'giá đã chốt phải giữ nguyên');
  assert.equal(line.priceChanged, true, 'phải báo thư viện giá đã đổi');
  proposals.setQuote(temp, { id, dir, enabled: true, date: '2027-01-05', items: [{ lineId, priceId: 'sales.flash_sales', qty: 2, scope: '', refresh: true }] });
  line = proposals.describe(temp, id).sections.find((item) => item.dir === dir).quote.items[0];
  assert.equal(line.unitPrice, 6000000, 'bấm Lấy giá mới nhất phải cập nhật đơn giá');

  // Cả hai tab tắt: không hiện khi xuất nhưng vẫn giữ dữ liệu, không chặn Xuất.
  proposals.setProgress(temp, { id, dir, enabled: false, items: quoteSection.progress.items });
  proposals.setQuote(temp, { id, dir, enabled: false, date: '2027-01-05', items: [{ lineId, priceId: 'sales.flash_sales', qty: 2, scope: '' }] });
  const issues = proposals.findIssues(temp, proposals.load(temp, id));
  assert.deepEqual(issues.filter((issue) => issue.dir === dir), [], 'cả hai tab tắt không được tạo lỗi chặn xuất');
  rendered = JSON.parse(proposals.renderIndex(temp, proposals.load(temp, id)).match(/CNV_PROPOSAL = (.*?);<\/script>/s)[1]);
  assert.ok(!rendered.sections.some((item) => item.id === dir), 'cả hai tab tắt thì không hiện trong trang xuất');
  assert.equal(proposals.load(temp, id).sections.find((item) => item.dir === dir).quote.items.length, 1, 'dữ liệu vẫn được giữ lại để bật lại sau');
  const exported = proposals.exportProposal(temp, { id });
  assert.ok(!fs.readFileSync(path.join(exported.path, 'index.html'), 'utf8').includes(`"id":"${dir}"`));
});
```
