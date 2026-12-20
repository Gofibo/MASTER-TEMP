'use strict';
// GIAO DIỆN PROPOSAL BUILDER: danh sách proposal, màn làm proposal, thư viện, nhập module.
const $ = (id) => document.getElementById(id);
let state = null;     // Thư viện, danh mục thẻ, danh sách proposal.
let current = null;   // Proposal đang mở.
let activeTab = '';   // Tab đang xem trong khung xem trước.

/* ---------- TIỆN ÍCH ---------- */
function h(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null || value === false) continue;
    if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else if (key === 'class') node.className = value;
    else if (key in node && !/^(list|sandbox|type)$/.test(key)) node[key] = value;
    else node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...children.flat().filter((child) => child !== null && child !== undefined && child !== false));
  return node;
}
const button = (label, onclick, cls = 'btn', props = {}) => h('button', { type: 'button', class: cls, onclick, ...props }, label);

async function api(name, body) {
  let response;
  try {
    response = await fetch(`/api/${name}`, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
  } catch { throw new Error('Mất kết nối với Builder. Hãy mở lại file Open-Builder rồi thử tiếp.'); }
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data.error), { data });
  return data;
}
let toastTimer;
function toast(message) {
  clearTimeout(toastTimer);
  $('toast').textContent = message;
  $('toast').hidden = false;
  // Hộp thoại đang mở nằm trên cùng, nên đưa thông báo vào trong nó.
  ([...document.querySelectorAll('dialog[open]')].pop() || document.body).append($('toast'));
  toastTimer = setTimeout(() => { $('toast').hidden = true; }, 5000);
}
// Bọc mọi việc bấm nút: lỗi thì báo cho người dùng.
const attempt = (action) => async (...args) => { try { return await action(...args); } catch (error) { toast(error.message); } };

function ask(title, text, yes) {
  return new Promise((resolve) => {
    const box = $('ask');
    box.replaceChildren(h('h2', {}, title), h('p', {}, text), h('div', { class: 'end' }, button('Thôi', () => box.close()), button(yes, () => box.close('yes'), 'btn btn--main')));
    box.returnValue = '';
    box.addEventListener('close', () => resolve(box.returnValue === 'yes'), { once: true });
    box.showModal();
  });
}
// Việc có thể làm mất phần sửa tay: máy chủ từ chối lần đầu, người dùng đồng ý thì gửi lại.
async function apiWithConfirm(name, body) {
  try { return await api(name, body); } catch (error) {
    if (!error.data?.confirm) throw error;
    if (!await ask('Phần này đã được sửa tay', 'Nếu tiếp tục, proposal sẽ không dùng phần cậu đã sửa nữa.', 'Vẫn tiếp tục')) return null;
    return api(name, { ...body, confirm: true });
  }
}
function openSheet(dialog, title, ...content) {
  dialog.replaceChildren(h('div', { class: 'sheet__head' }, h('h2', {}, title), button('Đóng', () => dialog.close())), ...content);
  if (!dialog.open) dialog.showModal();
}
const badge = (text, kind) => h('span', { class: `badge badge--${kind}` }, text);
const statusBadge = (approved) => (approved ? badge('Đã duyệt', 'ok') : badge('Nháp', 'wait'));
const kindName = (type) => state.types[type].name;
const when = (iso) => new Date(iso).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });

/* ---------- KHUNG XEM: máy tính hoặc điện thoại, thu nhỏ cho vừa chỗ ---------- */
// Khung chạy cách ly (sandbox) nên giống hệt lúc mở từ ổ đĩa, và không gọi được chức năng của Builder.
const SANDBOX = 'allow-scripts allow-popups';
function deviceView(title, ...extra) {
  // Mini App Builder xem điện thoại là chính: mở sẵn cỡ điện thoại và thu cho thấy trọn máy.
  const whole = title === 'Mini App';
  let phone = innerWidth <= 820 || whole;
  const area = h('div', { class: 'device__area' });
  const modes = [['Máy tính', false], ['Điện thoại', true]].map(([label, value]) => button(label, () => { phone = value; fit(); }, ''));
  const fit = () => {
    modes.forEach((item, index) => item.setAttribute('aria-pressed', String(Boolean(index) === phone)));
    const frame = area.querySelector('iframe');
    if (!frame || !area.clientWidth) return;
    const width = phone ? 390 : 1440;
    const scale = Math.min(1, area.clientWidth / width, phone ? area.clientHeight / (whole ? 844 : 700) : 1);
    Object.assign(frame.style, { width: `${width}px`, height: `${Math.min(phone ? 844 : Infinity, area.clientHeight / scale)}px`, transform: `scale(${scale})`, left: `${Math.max(0, (area.clientWidth - width * scale) / 2)}px` });
  };
  new ResizeObserver(fit).observe(area);
  const element = h('div', { class: 'device' }, h('div', { class: 'device__bar' }, h('strong', {}, title), ...extra, h('div', { class: 'segment', role: 'group', 'aria-label': 'Cỡ màn hình' }, modes)), area);
  return { element, show(src, name = '') { area.replaceChildren(h('iframe', { title, sandbox: SANDBOX, name, src })); fit(); } };
}

// Dữ liệu điền thử khi xem riêng một module. Khung Loyalty cần có luồng thì mới thấy gì.
async function sampleData(module) {
  const data = { customer: 'Tên khách', number: 1 };
  if (module.type !== 'LOYALTY') return JSON.stringify(data);
  data.flows = await Promise.all(state.modules.filter((item) => item.type === 'FLOW').map(async (item) => ({
    name: item.name, description: item.description, type: item.flowType, programs: groupsOf(item), url: `${location.origin}/${item.folder}/${item.html}`, html: await (await fetch(`/${item.folder}/${item.html}`)).text(),
  })));
  data.programs = state.groups.filter((group) => data.flows.some((flow) => flow.programs.includes(group.id)));
  return JSON.stringify(data);
}
const groupsOf = (module) => [...new Set(module.tags.map((tag) => state.flowTags.find((item) => item.tag === tag)?.display).filter(Boolean))];

/* ---------- CHUYỂN MÀN HÌNH ---------- */
const refresh = async () => { state = await api('state'); };
async function route() {
  await flush();
  await miniFlush();
  const hash = decodeURIComponent(location.hash.slice(1));
  await refresh();
  if (hash === 'tracking') show('tracking');
  else if (hash === 'publishing') show('publishing');
  else if (hash === 'thu-vien') show('library');
  else if (hash === 'mini-app' || hash.startsWith('m/')) await openMini(hash.startsWith('m/') ? hash.slice(2) : ''); // Xem mini-app.js
  else if (hash === 'bao-gia' || hash.startsWith('bg/')) await openQuote(hash.startsWith('bg/') ? hash.slice(3) : ''); // Xem quote-app.js
  else if (hash.startsWith('p/')) {
    if (current?.id !== hash.slice(2)) activeTab = '';
    try { current = await api(`proposal?id=${encodeURIComponent(hash.slice(2))}`); } catch (error) { current = null; toast(error.message); location.hash = ''; return; }
    show('work');
    reloadPreview();
  } else { current = null; show('home'); }
}
function show(screen) {
  for (const id of ['home', 'work', 'minis', 'mini', 'quotes', 'quote', 'library', 'publishing', 'tracking']) $(id).hidden = id !== screen;
  const tab = { publishing: 'publishing', tracking: 'tracking', library: 'library', minis: 'mini', mini: 'mini', quotes: 'quote', quote: 'quote' }[screen] || 'proposal';
  for (const item of document.querySelectorAll('[data-screen]')) item.setAttribute('aria-current', item.dataset.screen === tab ? 'page' : 'false');
  ({ publishing: renderPublishing, tracking: renderTracking, home: renderHome, work: renderWork, minis: renderMinis, mini: renderMini, quotes: renderQuotes, quote: renderQuoteForm, library: renderLibrary })[screen]();
}
const SCREEN_HASH = { library: 'thu-vien', mini: 'mini-app', quote: 'bao-gia' };
for (const item of document.querySelectorAll('[data-screen]')) {
  item.addEventListener('click', () => { location.hash = ({publishing:'publishing',tracking:'tracking'})[item.dataset.screen] || SCREEN_HASH[item.dataset.screen] || (current ? `p/${current.id}` : ''); });
}

function renderHome() {
  $('proposals').replaceChildren(...state.proposals.map((item) => h('button', { type: 'button', class: 'home__item', onclick: () => { location.hash = `p/${item.id}`; } },
    h('strong', {}, item.name), h('span', { class: 'muted' }, `Sửa lần cuối ${when(item.updatedAt)}`), h('span', {}, item.exportedAt ? badge(`Đã xuất ${when(item.exportedAt)}`, 'ok') : badge('Chưa xuất', 'wait')))));
  if (!state.proposals.length) $('proposals').append(h('p', {}, 'Chưa có proposal nào.'));
}
$('create').addEventListener('submit', attempt(async (event) => {
  event.preventDefault();
  const logoFile = event.target.consultantLogo.files[0];
  if (!logoFile) throw new Error('Hãy chọn logo người tư vấn.');
  const { id } = await api('create', { name: event.target.name.value, consultant: event.target.consultant.value,
    email: event.target.email.value, zalo: event.target.zalo.value, logoType: logoFile.type, logoData: await readBase64(logoFile) });
  event.target.reset();
  location.hash = `p/${id}`;
}));

/* ---------- TỰ LƯU ---------- */
let saveTimer = null, saving = Promise.resolve(), saveError = '';
const draft = () => ({ id: current.id, name: current.customer.name, sections: current.sections.map(({ dir, label, enabled, flows }) => ({ dir, label, enabled, flows: flows?.map((flow) => flow.dir) })) });
function changed(delay = 500) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => flush(), delay);
  renderFoot();
}
async function flush() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
    const body = draft();
    saving = saving.then(async () => {
      try {
        await api('save', body);
        saveError = '';
        if (!saveTimer && current?.id === body.id) await reload();
      } catch (error) { saveError = error.message; renderFoot(); }
    });
  }
  return saving;
}
// Đóng cửa sổ khi chưa kịp lưu thì gửi nốt.
addEventListener('pagehide', () => { if (saveTimer) fetch('/api/save', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(draft()) }); });

async function reload() {
  const next = await api(`proposal?id=${current.id}`);
  if (saveTimer || current?.id !== next.id) return; // Người dùng vừa gõ tiếp: giữ bản trên màn hình.
  current = next;
  renderWork();
  reloadPreview();
}
// Thêm, bỏ, thay, đổi logo: lưu phần đang gõ trước, rồi mới làm.
const change = (name, body) => attempt(async () => {
  await flush();
  const result = await apiWithConfirm(name, { id: current.id, ...body });
  if (result) await reload();
  return result;
})();

/* ---------- MÀN LÀM PROPOSAL ---------- */
const stage = deviceView('Xem trước');
$('stage').append(stage.element);
let previewCount = 0;
function reloadPreview() { stage.show(`/xem/${current.id}/?v=${++previewCount}#${activeTab}`); }
addEventListener('message', ({ data, source }) => { if (data?.type === 'cnv:tab' && source === $('stage').querySelector('iframe')?.contentWindow) activeTab = data.id; });
// File section vừa được sửa bên ngoài thì khung xem trước tự tải lại.
setInterval(async () => {
  if (!current || $('work').hidden || document.hidden || saveTimer) return;
  const { id, stamp } = current;
  try { const next = await api(`stamp?id=${id}`); if (current?.id === id && current.stamp === stamp && next.stamp !== stamp) await reload(); } catch { /* Lần sau thử lại. */ }
}, 1500);

function issueList(test) {
  return current.issues.filter(test).map((issue) => h('div', { class: 'issue' }, issue.text,
    issue.approve && button('Duyệt', () => approveUsed(issue.approve), 'btn btn--small')));
}
const approveUsed = (target) => change('approve', { ...target });

function renderWork() {
  if (!current) return;
  const focused = document.activeElement?.dataset?.key;
  const range = focused && [document.activeElement.selectionStart, document.activeElement.selectionEnd];
  const scroll = document.querySelector('.panel__scroll').scrollTop;
  if ($('client-name').value !== current.customer.name) $('client-name').value = current.customer.name;
  $('logo-view').replaceChildren(current.customer.logo ? h('img', { src: `/output/${current.id}/${current.customer.logo}`, alt: 'Logo khách hàng' }) : 'Kéo thả logo vào đây hoặc bấm để chọn');
  $('logo-remove').hidden = !current.customer.logo;
  $('client-issues').replaceChildren(...issueList((issue) => issue.where === 'customer'));
  $('sections-issues').replaceChildren(...issueList((issue) => issue.where === 'sections'));
  $('sections').replaceChildren(...current.sections.map(sectionRow));
  renderFoot();
  document.querySelector('.panel__scroll').scrollTop = scroll;
  if (focused) {
    const input = document.querySelector(`[data-key="${focused}"]`);
    input?.focus({ preventScroll: true });
    if (input?.setSelectionRange) input.setSelectionRange(...range);
  }
}
function moveItem(list, from, to) {
  if (to < 0 || to >= list.length || from === to) return;
  list.splice(to, 0, ...list.splice(from, 1));
  renderWork();
  changed(100);
}
// Kéo bằng tay nắm; điện thoại và bàn phím dùng nút lên, xuống.
function makeSortable(row, grip, list, index) {
  grip.addEventListener('pointerdown', () => { row.draggable = true; });
  grip.addEventListener('pointerup', () => { row.draggable = false; });
  row.addEventListener('dragstart', (event) => { event.stopPropagation(); event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', ''); makeSortable.from = { list, index }; row.classList.add('is-dragging'); });
  row.addEventListener('dragend', () => { row.draggable = false; row.classList.remove('is-dragging'); makeSortable.from = null; });
  row.addEventListener('dragover', (event) => { if (makeSortable.from?.list === list) { event.preventDefault(); event.stopPropagation(); row.classList.add('is-target'); } });
  row.addEventListener('dragleave', () => row.classList.remove('is-target'));
  row.addEventListener('drop', (event) => { if (makeSortable.from?.list !== list) return; event.preventDefault(); event.stopPropagation(); moveItem(list, makeSortable.from.index, index); });
}
function commonParts(item, list, index, name, target) {
  const grip = h('span', { class: 'icon-btn grip', title: 'Kéo để đổi thứ tự', 'aria-hidden': 'true' }, '⠿');
  const arrows = [button('↑', () => moveItem(list, index, index - 1), 'icon-btn', { 'aria-label': `Đưa ${name} lên`, disabled: index === 0 }), button('↓', () => moveItem(list, index, index + 1), 'icon-btn', { 'aria-label': `Đưa ${name} xuống`, disabled: index === list.length - 1 })];
  const info = h('div', { class: 'tagline' }, h('span', { title: item.moduleName }, `${item.module} · ${item.version}`), statusBadge(item.approved), item.edited && badge('Đã sửa tay', 'new'), item.newVersion && badge(`Thư viện có bản ${item.newVersion}`, 'new'));
  const actions = [
    button('Mở file', attempt(async () => { await api('open', { id: current.id, ...target, what: 'file' }); toast('Đã mở file. Sửa và lưu xong, khung xem trước tự cập nhật.'); }), 'link'),
    item.newVersion ? button('Lấy bản mới', () => change('replace', target), 'link') : item.edited && button('Lấy lại bản thư viện', () => change('replace', target), 'link'),
  ];
  return { grip, arrows, info, actions };
}
function sectionRow(section, index) {
  const name = section.label || kindName(section.type);
  const { grip, arrows, info, actions } = commonParts(section, current.sections, index, name, { dir: section.dir });
  const overview = section.type === 'OVERVIEW';
  const row = h('li', { class: `row${section.enabled ? '' : ' is-off'}` },
    h('div', { class: 'row__top' }, grip,
      h('input', { class: 'name', value: section.label, maxLength: 80, 'aria-label': 'Tên tab', 'data-key': `label-${section.dir}`, placeholder: 'Tên tab', oninput: (event) => { section.label = event.target.value; changed(); } }),
      arrows,
      h('label', { class: 'switch', title: overview ? 'Tổng quan luôn có trong proposal' : 'Bật hoặc tắt phần này' }, h('input', { type: 'checkbox', checked: section.enabled, disabled: overview, 'aria-label': `Bật ${name}`, onchange: (event) => { section.enabled = event.target.checked; renderWork(); changed(50); } }), h('span'))),
    h('div', { class: 'row__body' }, info,
      h('div', { class: 'row__actions' }, actions,
        overview ? button('Đổi trang khác', () => openPicker('OVERVIEW'), 'link') : button('Bỏ', () => change('remove', { dir: section.dir }), 'link', { 'aria-label': `Bỏ ${name}` }))),
    issueList((issue) => issue.dir === section.dir && !issue.flow),
    section.flows && h('div', { class: 'flows' },
      h('div', { class: 'block__head' }, h('h3', {}, `Luồng (${section.flows.length})`), button('+ Thêm luồng', () => openPicker('FLOW'), 'btn btn--small')),
      h('ol', { class: 'rows' }, section.flows.map((flow, position) => flowRow(section, flow, position)))));
  makeSortable(row, grip, current.sections, index);
  return row;
}
function flowRow(section, flow, index) {
  const { grip, arrows, info, actions } = commonParts(flow, section.flows, index, flow.name, { dir: section.dir, flow: flow.dir });
  const row = h('li', { class: 'row' }, h('div', { class: 'row__top' }, grip, h('strong', {}, flow.name), arrows),
    h('div', { class: 'row__body' }, info, h('div', { class: 'row__actions' }, actions, button('Bỏ', () => change('remove', { dir: section.dir, flow: flow.dir }), 'link', { 'aria-label': `Bỏ ${flow.name}` }))),
    issueList((issue) => issue.flow === flow.dir && issue.dir === section.dir));
  makeSortable(row, grip, section.flows, index);
  return row;
}

function renderFoot() {
  if (!current) return;
  const count = current.issues.length;
  const open = (what, label) => button(label, attempt(() => api('open', { id: current.id, what })));
  const exported = current.exportedAt;
  $('foot').replaceChildren(
    saveError ? h('div', { class: 'issue' }, `Chưa lưu được: ${saveError}`, button('Thử lại', () => changed(0), 'btn btn--small')) : h('p', { class: 'tagline' }, saveTimer ? 'Đang lưu…' : `Đã tự lưu ${when(current.updatedAt)}`,
      exported && (exported === current.updatedAt ? badge('Đã xuất bản mới nhất', 'ok') : badge('Có thay đổi chưa xuất', 'wait')), count ? badge(`Còn ${count} mục cần xử lý`, 'wait') : null),
    h('div', { class: 'actions' }, button('Xuất proposal', exportNow, 'btn btn--main', { id: 'export' }), button('Xuất bản & tạo link',attempt(async()=>{await flush();await createTrackingLink(current.id);})), exported && open('folder', 'Mở thư mục'), current.hasPrevious && open('previous', 'Bản lần trước')));
}
const exportNow = attempt(async () => {
  await flush();
  try {
    await api('export', { id: current.id });
    toast('Đã xuất. Gửi cả thư mục cho khách, nhấp đúp index.html là xem được.');
  } catch (error) {
    toast(error.message);
    if (!error.data?.issues) return;
  }
  await reload();
  document.querySelector('.panel .issue')?.scrollIntoView({ block: 'center' });
});

$('client-name').addEventListener('input', (event) => { current.customer.name = event.target.value; changed(); });
const readBase64 = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => resolve(reader.result.slice(reader.result.indexOf(',') + 1));
  reader.onerror = () => reject(new Error(`Không đọc được file ${file.name}.`));
  reader.readAsDataURL(file);
});
const setLogo = attempt(async (file) => { if (file) await change('logo', { type: file.type, data: file.size ? await readBase64(file) : '' }); });
$('logo').querySelector('input').addEventListener('change', (event) => { setLogo(event.target.files[0]); event.target.value = ''; });
for (const name of ['dragover', 'dragleave', 'drop']) $('logo').addEventListener(name, (event) => {
  event.preventDefault();
  $('logo').classList.toggle('is-over', name === 'dragover');
  if (name === 'drop') setLogo(event.dataTransfer.files[0]);
});
$('logo-remove').addEventListener('click', () => change('logo', { data: null }));
$('add-section').addEventListener('click', () => openPicker(''));
$('edit-consultant').addEventListener('click', () => openConsultant());

// Thông tin người làm proposal: tên, email, Zalo, logo. Sửa được sau khi tạo, không bắt buộc đổi logo mỗi lần.
function openConsultant() {
  const info = current.consultant || {};
  const name = h('input', { value: info.name || '', maxLength: 120, required: true });
  const email = h('input', { type: 'email', value: info.email || '', maxLength: 254 });
  const zalo = h('input', { value: info.zalo || '', maxLength: 40 });
  const fileInput = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/svg+xml' });
  const box = $('details');
  const save = attempt(async () => {
    if (!name.value.trim()) throw new Error('Hãy điền tên người làm proposal.');
    const file = fileInput.files[0];
    const body = { id: current.id, consultant: name.value, email: email.value, zalo: zalo.value };
    if (file) Object.assign(body, { logoType: file.type, logoData: await readBase64(file) });
    await api('consultant', body);
    box.close();
    toast('Đã lưu thông tin người làm proposal.');
    await reload();
  });
  box.replaceChildren(h('h2', {}, 'Thông tin người làm proposal'),
    h('div', { class: 'form' },
      h('label', { class: 'field' }, 'Tên', name),
      h('label', { class: 'field' }, 'Email', email),
      h('label', { class: 'field' }, 'Zalo', zalo),
      h('label', { class: 'field' }, 'Đổi logo (bỏ trống nếu giữ nguyên)',
        info.logo ? h('img', { src: `/output/${current.id}/${info.logo}`, alt: 'Logo người tư vấn hiện tại', style: 'max-height:48px;display:block;margin-bottom:6px' }) : null,
        fileInput)),
    h('div', { class: 'end' }, button('Thôi', () => box.close()), button('Lưu', save, 'btn btn--main')));
  box.showModal();
}
for (const item of document.querySelectorAll('.work__switch button')) item.addEventListener('click', () => { item.closest('.work').dataset.view = item.dataset.view; markView(); });
const markView = () => { for (const item of document.querySelectorAll('.work__switch button')) item.setAttribute('aria-pressed', String(item.dataset.view === item.closest('.work').dataset.view)); };
markView();

// Chọn module để thêm. type rỗng: mọi phần trừ luồng và Tổng quan.
const openPicker = attempt(async (type) => {
  await refresh();
  const has = (id) => current.sections.some((item) => item.module === id || item.flows?.some((flow) => flow.module === id));
  const list = state.modules.filter((item) => (type ? item.type === type && !has(item.id) : !['FLOW', 'OVERVIEW'].includes(item.type) && !(item.type === 'LOYALTY' && has(item.id))));
  const pick = (module) => async () => { const done = await change('add', { module: module.id }); if (done) $('picker').close(); };
  const title = { FLOW: 'Thêm luồng Loyalty', OVERVIEW: 'Chọn trang Tổng quan' }[type] || 'Thêm phần vào proposal';
  openSheet($('picker'), title, h('div', { class: 'sheet__scroll' }, h('div', { class: 'cards' },
    list.length ? list.map((module) => card(module, [button('Xem trước', () => openViewer(module), 'link'), button(type === 'OVERVIEW' ? 'Dùng trang này' : 'Thêm', pick(module), 'btn btn--main btn--small')])) : h('p', { class: 'empty' }, 'Không còn mục nào để thêm. Nhập thêm ở màn Thư viện.'))));
});

/* ---------- THƯ VIỆN ---------- */
const filter = { shelf: 'section', kind: '', tag: '', text: '' };
function card(module, actions) {
  const thumb = h('button', { type: 'button', class: 'thumb', 'aria-label': `Xem trước ${module.name}`, onclick: () => openViewer(module) });
  // Chỉ dựng ảnh nhỏ khi thẻ hiện ra trên màn hình.
  new IntersectionObserver(async ([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    const frame = h('iframe', { sandbox: SANDBOX, tabIndex: -1, title: '', 'aria-hidden': 'true', scrolling: 'no', name: await sampleData(module), src: `/${module.folder}/${module.html}` });
    frame.style.transform = `scale(${thumb.clientWidth / 1280})`;
    thumb.append(frame);
  }).observe(thumb);
  const tags = module.type === 'FLOW' ? state.flowTags : state.sectionTags;
  return h('article', { class: 'card' }, thumb, h('div', { class: 'card__body' },
    h('div', { class: 'tagline' }, `${module.id} · ${module.version}`, statusBadge(module.status === 'approved')),
    h('h3', {}, module.name), module.description && h('p', { title: module.description }, module.description),
    h('div', { class: 'tagline' }, module.tags.map((tag) => h('span', { class: 'badge' }, tags.find((item) => item.tag === tag)?.name || tag))),
    h('div', { class: 'tagline' }, module.usedBy.length ? `Đang dùng: ${module.usedBy.join(', ')}` : 'Chưa proposal nào dùng'),
    h('div', { class: 'card__actions' }, actions)));
}
const money = (n) => `${Math.round(n).toLocaleString('vi-VN').replace(/,/g, '.')}đ`;
const CYCLE_LABEL = { year1: 'năm đầu', renewal: 'gia hạn/năm', year: '/năm', metered: 'theo lượng dùng', 'one-time': 'một lần' };
function priceCard(item) {
  const folderName = (state.pricing.folders.find(([id]) => id === item.folder) || [item.folder, item.folder])[1];
  const price = !item.confirm && item.price != null ? money(item.price) : null;
  return h('article', { class: 'card card--price' }, h('div', { class: 'card__body' },
    h('div', { class: 'tagline' }, item.id, badge(folderName, 'new')),
    h('h3', {}, item.name),
    h('div', { class: 'tagline' }, item.group, '· ' + (CYCLE_LABEL[item.cycle] || item.unit)),
    h('div', { class: 'price' }, price || badge('Cần xác nhận', 'wait')),
    item.note && h('p', { title: item.note }, item.note)));
}
function renderPricing() {
  const items = state.pricing.items;
  const kinds = state.pricing.folders.filter(([id]) => items.some((item) => item.folder === id));
  $('kinds').replaceChildren(...[['', 'Tất cả'], ...kinds].map(([id, name]) => button(`${name} (${items.filter((item) => !id || item.folder === id).length})`, () => { filter.kind = id; renderLibrary(); }, '', { 'aria-pressed': String(filter.kind === id) })));
  $('tag').hidden = true;
  $('tag').replaceChildren();
  filter.tag = '';
  const plain = (text) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  const words = plain(filter.text).split(/\s+/).filter(Boolean);
  const found = items.filter((item) => (!filter.kind || item.folder === filter.kind) && words.every((word) => plain([item.id, item.name, item.group, item.note || ''].join(' ')).includes(word)));
  $('cards').replaceChildren(...found.map(priceCard));
  if (!found.length) $('cards').append(h('p', { class: 'empty' }, 'Không tìm thấy mục nào.'));
}
// Xem trước 1 tính năng SAB trong khung điện thoại: dựng khách mẫu tại chỗ, không cần trang demo tĩnh.
function featureCard(feature, all) {
  const src = `/tinh-nang/${feature.id}/index.html`;
  const thumb = h('button', { type: 'button', class: 'thumb', 'aria-label': `Xem trước ${feature.name}`, onclick: () => openFeatureViewer(feature) });
  new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    const frame = h('iframe', { sandbox: SANDBOX, tabIndex: -1, title: '', 'aria-hidden': 'true', scrolling: 'no', src });
    frame.style.transform = `scale(${thumb.clientWidth / 390})`;
    thumb.append(frame);
  }).observe(thumb);
  const needs = feature.requires.map((id) => all.find((item) => item.id === id)?.name || id);
  return h('article', { class: 'card' }, thumb, h('div', { class: 'card__body' },
    h('div', { class: 'tagline' }, `${feature.id} · ${feature.version}`, statusBadge(feature.approved)),
    h('h3', {}, feature.name),
    feature.about && h('p', { title: feature.about }, feature.about),
    needs.length ? h('div', { class: 'tagline' }, `Cần có: ${needs.join(', ')}`) : null,
    h('div', { class: 'card__actions' }, button('Xem trước', () => openFeatureViewer(feature), 'link'),
      button('Cập nhật bản mới',()=>openFeatureImport(feature),'link'),
      button('Các phiên bản',()=>showFeatureVersions(feature),'link'),
      !feature.approved && button('Duyệt',()=>approveFeature(feature),'btn btn--small'))));
}
const openFeatureViewer = attempt(async (feature) => {
  const view = deviceView('Mini App');
  openSheet($('viewer'), feature.name, view.element);
  view.show(`/tinh-nang/${feature.id}/versions/${feature.version}/index.html`);
});
function renderFeatures() {
  $('kinds').replaceChildren();
  $('tag').hidden = true;
  $('tag').replaceChildren();
  filter.tag = '';
  const items = state.features;
  const plain = (text) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  const words = plain(filter.text).split(/\s+/).filter(Boolean);
  const found = items.filter((item) => words.every((word) => plain([item.id, item.name, item.about || ''].join(' ')).includes(word)));
  $('cards').replaceChildren(...found.map((item) => featureCard(item, items)));
  if (!found.length) $('cards').append(h('p', { class: 'empty' }, 'Không tìm thấy mục nào.'));
}
function renderLibrary() {
  $('open-import').textContent = filter.shelf === 'feature' ? '+ Nhập tính năng' : '+ Nhập module';
  $('open-import').hidden = filter.shelf === 'pricing';
  for (const item of $('shelf').children) item.setAttribute('aria-pressed', String(item.dataset.shelf === filter.shelf));
  if (filter.shelf === 'pricing') { renderPricing(); return; }
  if (filter.shelf === 'feature') { renderFeatures(); return; }
  $('tag').hidden = false;
  const flow = filter.shelf === 'element';
  const shelf = state.modules.filter((item) => (item.type === 'FLOW') === flow);
  const kinds = flow ? state.groups.map((group) => [group.id, group.name]) : Object.entries(state.types).filter(([type]) => shelf.some((item) => item.type === type)).map(([type, item]) => [type, item.name]);
  const inKind = (module, kind) => !kind || (flow ? groupsOf(module).includes(kind) : module.type === kind);
  $('kinds').replaceChildren(...[['', 'Tất cả'], ...kinds].map(([id, name]) => button(`${name} (${shelf.filter((item) => inKind(item, id)).length})`, () => { filter.kind = id; renderLibrary(); }, '', { 'aria-pressed': String(filter.kind === id) })));
  const tags = (flow ? state.flowTags : state.sectionTags).filter((item) => shelf.some((module) => module.tags.includes(item.tag)));
  $('tag').replaceChildren(h('option', { value: '' }, 'Mọi thẻ'), ...tags.map((item) => h('option', { value: item.tag }, item.name)));
  $('tag').value = tags.some((item) => item.tag === filter.tag) ? filter.tag : (filter.tag = '');
  const plain = (text) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
  const words = plain(filter.text).split(/\s+/).filter(Boolean);
  const found = shelf.filter((item) => inKind(item, filter.kind) && (!filter.tag || item.tags.includes(filter.tag)) && words.every((word) => plain([item.id, item.name, item.description, ...(item.keywords || [])].join(' ')).includes(word)));
  const after = (action) => attempt(async () => { await action(); await refresh(); renderLibrary(); });
  $('cards').replaceChildren(...found.map((module) => card(module, [
    button('Thêm vào proposal', () => addFromLibrary(module), 'btn btn--small'),
    module.status !== 'approved' && button('Duyệt', after(() => api('approve', { id: module.id, version: module.version })), 'btn btn--main btn--small'),
    button('Xem trước', () => openViewer(module), 'link'),
    state.types[module.type].upload && !(module.frame && module.type === 'OVERVIEW') && button('Cập nhật bản mới', () => (module.type === 'QUOTE' ? updateQuote(module) : openImport(module)), 'link'),
    button('Sửa thông tin', () => openDetails(module), 'link'),
  ])));
  if (!found.length) $('cards').append(h('p', { class: 'empty' }, 'Không tìm thấy mục nào.'));
}
for (const item of $('shelf').children) item.addEventListener('click', () => { Object.assign(filter, { shelf: item.dataset.shelf, kind: '', tag: '' }); renderLibrary(); });
$('search').addEventListener('input', (event) => { filter.text = event.target.value; renderLibrary(); });
$('tag').addEventListener('change', (event) => { filter.tag = event.target.value; renderLibrary(); });
$('open-import').addEventListener('click', () => filter.shelf === 'feature' ? openFeatureImport() : openImport(null));

async function addFromLibrary(module) {
  const add = attempt(async (id, name) => {
    if (await apiWithConfirm('add', { id, module: module.id })) { toast(`Đã thêm “${module.name}” vào ${name}.`); await refresh(); renderLibrary(); }
  });
  if (current) return add(current.id, current.customer.name || current.id);
  const box = $('details');
  box.replaceChildren(h('h2', {}, 'Thêm vào proposal nào?'), h('div', { class: 'form' }, state.proposals.map((item) => button(item.name, () => { box.close(); add(item.id, item.name); }))),
    !state.proposals.length ? h('p', {}, 'Chưa có proposal nào. Tạo proposal trước ở màn Proposal.') : '', h('div', { class: 'end' }, button('Đóng', () => box.close(), 'link')));
  box.showModal();
}
const openViewer = attempt(async (module) => {
  const view = deviceView(`${module.id} · ${module.version}`);
  openSheet($('viewer'), module.name, view.element);
  view.show(`/${module.folder}/${module.html}`, await sampleData(module));
});
$('viewer').addEventListener('close', () => $('viewer').replaceChildren());

/* ---------- KHAI BÁO: tên, mô tả, thẻ ---------- */
function detailsForm(type, module = {}) {
  const tags = type === 'FLOW' ? state.flowTags : state.sectionTags;
  const chosen = new Set(module.tags || []);
  const name = h('input', { value: module.name || '', maxLength: 200, required: true });
  const description = h('textarea', { value: module.description || '', maxLength: 2000 });
  const count = h('span', { class: 'muted' });
  const list = h('div', { class: 'tags__list' });
  const search = h('input', { type: 'search', placeholder: 'Tìm thẻ', 'aria-label': 'Tìm thẻ', oninput: () => draw() });
  function draw() {
    const groups = new Map();
    for (const item of tags) if (item.name.toLowerCase().includes(search.value.trim().toLowerCase())) groups.set(item.group, [...(groups.get(item.group) || []), item]);
    list.replaceChildren(...[...groups].flatMap(([group, items]) => [h('h4', {}, group), ...items.map((item) => h('label', { title: item.tag }, h('input', { type: 'checkbox', checked: chosen.has(item.tag), onchange: (event) => { if (event.target.checked) chosen.add(item.tag); else chosen.delete(item.tag); mark(); } }), item.name))]));
  }
  const mark = () => { count.textContent = chosen.size ? ` · đã chọn ${chosen.size}` : ''; };
  draw();
  mark();
  const element = h('div', { class: 'form' }, h('label', { class: 'field' }, 'Tên', name), h('label', { class: 'field' }, 'Mô tả', description), h('div', { class: 'tags' }, h('strong', {}, 'Thẻ', count), search, list));
  return { element, value: () => ({ name: name.value, description: description.value, tags: [...chosen] }) };
}
// Báo giá (QUOTE): "Cập nhật bản mới" có 2 đường — sửa trong Quote Builder (chỉ khi mã này từng được dựng
// ở đó) hoặc tải lên một trang HTML tự soạn, như mọi module khác.
const updateQuote = attempt(async (module) => {
  const linked = (await api('quotes')).find((item) => item.library?.id === module.id);
  const box = $('details');
  box.replaceChildren(h('h2', {}, `Cập nhật ${module.id}`),
    h('div', { class: 'form' },
      linked ? button('Sửa trong Quote Builder', () => { box.close(); location.hash = `bg/${linked.id}`; }, 'btn btn--main')
        : h('p', { class: 'muted' }, 'Mã này chưa có bản nháp trong Quote Builder (lần trước có thể đã tải lên HTML tự soạn). Hãy tải lên bản HTML mới.'),
      button('Tải lên module mới', () => { box.close(); openImport(module); }, linked ? '' : 'btn btn--main')),
    h('div', { class: 'end' }, button('Thôi', () => box.close(), 'link')));
  box.showModal();
});
function openDetails(module) {
  const form = detailsForm(module.type, module);
  const box = $('details');
  const save = attempt(async () => { await api('module', { id: module.id, ...form.value() }); box.close(); await refresh(); renderLibrary(); });
  box.replaceChildren(h('h2', {}, `Thông tin ${module.id}`), form.element, h('div', { class: 'end' }, button('Thôi', () => box.close()), button('Lưu', save, 'btn btn--main')));
  box.showModal();
}

/* ---------- NHẬP MODULE: chọn thư mục → tự kiểm tra → xem trước → khai báo → lưu ---------- */
function openImport(module) {
  let type = module?.type || '';
  const side = h('div', { class: 'import__side' });
  const body = h('div', { class: 'import' });
  const result = h('div', { class: 'form' });
  const blank = () => h('div', { class: 'import__empty' }, h('p', {}, 'Bản xem trước hiện ở đây sau khi chọn thư mục.'));
  const input = h('input', { type: 'file', webkitdirectory: true, multiple: true, 'aria-label': 'Chọn thư mục', onchange: attempt(run) });
  const pick = h('label', { class: 'pick' }, h('span', {}, 'Chọn thư mục AI đã giao'), h('small', {}, 'Builder tự kiểm tra, chưa lưu gì vào thư viện.'), input);
  const kinds = h('div', { class: 'chips' }, Object.entries(state.types).filter(([, item]) => item.upload).map(([id, item]) => button(item.name, () => { type = id; reset(); }, '', { 'data-kind': id })));
  function reset() {
    for (const item of kinds.children) item.setAttribute('aria-pressed', String(item.dataset.kind === type));
    pick.hidden = !type;
    result.replaceChildren();
    body.replaceChildren(side, blank());
  }
  async function run() {
    const files = [...input.files].map((file) => [file.webkitRelativePath.split('/').slice(1).join('/') || file.name, file]).filter(([path]) => !path.split('/').some((part) => part.startsWith('.')));
    input.value = '';
    if (!files.length) return;
    result.replaceChildren(h('p', {}, 'Đang kiểm tra…'));
    body.replaceChildren(side, blank());
    let checked;
    try {
      checked = await api('check', { type, id: module?.id, files: await Promise.all(files.map(async ([path, file]) => ({ path, data: file.size ? await readBase64(file) : '' }))) });
    } catch (error) { checked = { errors: [error.message] }; }
    if (checked.errors.length) {
      const text = `Gói chưa đạt điều kiện nhập. Sửa các điểm sau rồi giao lại đủ file:\n${checked.errors.map((error, index) => `${index + 1}. ${error}`).join('\n')}`;
      result.replaceChildren(h('div', { class: 'errors', role: 'alert' }, h('strong', {}, `Có ${checked.errors.length} điểm cần sửa`), h('ol', {}, checked.errors.map((error) => h('li', {}, error))),
        button('Chép danh sách để gửi lại AI', attempt(async () => { await navigator.clipboard.writeText(text); toast('Đã chép. Dán vào khung chat của AI đã làm gói này.'); }), 'btn btn--small')));
      return;
    }
    const form = detailsForm(type, module || {});
    const save = attempt(async () => {
      const saved = await api('import', { token: checked.token, ...form.value() });
      $('import').close();
      await refresh();
      Object.assign(filter, { shelf: type === 'FLOW' ? 'element' : 'section', kind: '', tag: '', text: '' });
      $('search').value = '';
      renderLibrary();
      toast(`Đã lưu ${saved.id}, phiên bản ${saved.version}, ở trạng thái Nháp. Bấm Duyệt để dùng khi xuất.`);
    });
    side.classList.add('is-ready');
    result.replaceChildren(h('p', { class: 'tagline' }, badge('Đạt điều kiện', 'ok'), `Mã ${checked.id}`), form.element, button('Lưu vào thư viện', save, 'btn btn--main'));
    const view = deviceView('Xem trước, chưa lưu');
    body.replaceChildren(side, view.element);
    view.show(checked.preview, JSON.stringify({ customer: 'Tên khách', number: 1 }));
  }
  side.append(...(module ? [h('p', {}, `Giữ nguyên mã ${module.id}. Lưu xong phiên bản tăng lên và trở về Nháp. Bản ${module.version} vẫn được giữ lại, proposal đang dùng không đổi.`)] : [h('div', { class: 'form' }, h('strong', {}, 'Loại module'), kinds)]), pick, result);
  openSheet($('import'), module ? `Cập nhật “${module.name}”` : 'Nhập module', body);
  reset();
}
$('import').addEventListener('close', () => $('import').replaceChildren());

addEventListener('hashchange', attempt(route));
addEventListener('DOMContentLoaded', attempt(route)); // Chờ mini-app.js nạp xong.
// Máy chủ còn chạy bản cũ (sau khi cập nhật) thì nhắc mở lại. Bản quá cũ chưa có chức năng này cũng tính là cũ.
async function checkFresh() { try { $('stale').hidden = (await api('fresh')).fresh; } catch (error) { $('stale').hidden = !error.data; } }
checkFresh();
setInterval(() => { if (!document.hidden) checkFresh(); }, 20000);
