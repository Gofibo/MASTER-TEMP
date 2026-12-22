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
const toastEl = $('toast');
let toastTimer;
function toast(message) {
  clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.hidden = false;
  // Hộp thoại đang mở nằm trên cùng, nên đưa thông báo vào trong nó.
  ([...document.querySelectorAll('dialog[open]')].pop() || document.body).append(toastEl);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
    document.body.append(toastEl);
  }, 5000);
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
const kindName = (type) => state?.types?.[type]?.name || type;
const when = (iso) => new Date(iso).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });
const plainText = (text) => String(text || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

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
const groupsOf = (module) => [...new Set((module.tags || []).map((tag) => state.flowTags.find((item) => item.tag === tag)?.display).filter(Boolean))];

/* ---------- CHUYỂN MÀN HÌNH ---------- */
const refresh = async () => { state = await api('state'); };
async function route() {
  await flush();
  if (typeof miniFlushAll === 'function') await miniFlushAll();
  else if (typeof miniFlush === 'function') await miniFlush();
  if (typeof quoteFlush === 'function') await quoteFlush();
  const hash = decodeURIComponent(location.hash.slice(1));
  if (!state || !hash || hash === 'thu-vien' || hash === 'tracking' || hash === 'publishing') await refresh();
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

/* ---------- GỢI Ý HỒ SƠ NGƯỜI TƯ VẤN ---------- */
function attachConsultantPicker({ anchor, nameInput, emailInput, zaloInput, onSelect, onDelete }) {
  const inputs = [nameInput, emailInput, zaloInput];
  const dropdown = h('div', { class: 'consultant-picker', role: 'listbox', 'aria-label': 'Hồ sơ người tư vấn đã lưu', hidden: true });
  anchor.append(dropdown);
  let activeInput = null;
  let filtering = false;

  const profiles = () => (Array.isArray(state?.consultants) ? state.consultants : []);
  const close = () => { dropdown.hidden = true; };
  const insidePicker = (target) => dropdown.contains(target) || inputs.some((el) => el === target || el.contains?.(target));

  function draw() {
    const all = profiles();
    if (!all.length) return close();
    const query = filtering && activeInput ? plainText(activeInput.value.trim()) : '';
    const list = query ? all.filter((item) => plainText([item.name, item.email, item.zalo].filter(Boolean).join(' ')).includes(query)) : all;
    if (!list.length) return close();
    dropdown.replaceChildren(
      h('div', { class: 'consultant-picker__head' }, 'Hồ sơ đã dùng gần đây'),
      ...list.map((profile) => {
        const sub = [profile.email, profile.zalo].filter(Boolean).join(' · ');
        const avatar = profile.hasLogo && profile.logoUrl
          ? h('img', { class: 'consultant-picker__logo', src: profile.logoUrl, alt: '' })
          : h('span', { class: 'consultant-picker__avatar', 'aria-hidden': 'true' }, (profile.name || '?').trim()[0]?.toUpperCase() || '?');
        const pickBtn = h('button', {
          type: 'button',
          class: 'consultant-picker__item',
          role: 'option',
          onclick: () => {
            nameInput.value = profile.name || '';
            emailInput.value = profile.email || '';
            zaloInput.value = profile.zalo || '';
            onSelect?.(profile);
            close();
          },
        }, avatar, h('span', { class: 'consultant-picker__info' }, h('strong', {}, profile.name || 'Không tên'), sub && h('small', {}, sub)));
        const delBtn = h('button', {
          type: 'button',
          class: 'icon-btn consultant-picker__del',
          'aria-label': `Xóa hồ sơ ${profile.name || ''}`,
          title: 'Xóa khỏi danh sách gợi ý',
          onclick: attempt(async (event) => {
            event.stopPropagation();
            const res = await api('consultant-delete', { id: profile.id });
            if (state) state.consultants = Array.isArray(res?.consultants) ? res.consultants : profiles().filter((item) => item.id !== profile.id);
            onDelete?.(profile.id);
            draw();
            toast('Đã xóa hồ sơ khỏi danh sách gợi ý.');
          }),
        }, '×');
        return h('div', { class: 'consultant-picker__row' }, pickBtn, delBtn);
      }),
    );
    dropdown.hidden = false;
  }

  for (const input of inputs) {
    input.addEventListener('focus', () => { activeInput = input; filtering = false; draw(); });
    input.addEventListener('click', () => { activeInput = input; filtering = false; draw(); });
    input.addEventListener('input', () => { activeInput = input; filtering = true; draw(); });
  }
  const onOutsidePointer = (event) => { if (!dropdown.hidden && !insidePicker(event.target)) close(); };
  const onOutsideFocus = (event) => { if (!dropdown.hidden && !insidePicker(event.target)) close(); };
  const onKeyDown = (event) => {
    if (event.key === 'Escape' && !dropdown.hidden) {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  };
  document.addEventListener('pointerdown', onOutsidePointer);
  document.addEventListener('focusin', onOutsideFocus);
  document.addEventListener('keydown', onKeyDown, true);
  return {
    close,
    cleanup() {
      document.removeEventListener('pointerdown', onOutsidePointer);
      document.removeEventListener('focusin', onOutsideFocus);
      document.removeEventListener('keydown', onKeyDown, true);
      dropdown.remove();
    },
  };
}

function duplicateProposal(item) {
  const box = $('details');
  const nameInput = h('input', { value: `${item.name} (bản sao)`, maxLength: 120, required: true, placeholder: 'Tên khách hàng mới' });
  const submit = attempt(async (event) => {
    if (event) event.preventDefault();
    const nextName = nameInput.value.trim();
    if (!nextName) throw new Error('Hãy điền tên cho proposal nhân bản.');
    const { id } = await api('proposal-duplicate', { id: item.id, name: nextName });
    box.close();
    await refresh();
    toast(`Đã nhân bản thành “${nextName}”.`);
    location.hash = `p/${id}`;
  });
  box.replaceChildren(
    h('h2', {}, 'Nhân bản proposal'),
    h('form', { class: 'form', onsubmit: submit },
      h('p', { class: 'muted' }, `Tạo bản sao đầy đủ cấu trúc và nội dung từ “${item.name}”.`),
      h('label', { class: 'field' }, 'Tên khách hàng mới', nameInput),
      h('div', { class: 'end' },
        button('Thôi', () => box.close()),
        h('button', { type: 'submit', class: 'btn btn--main' }, 'Nhân bản'))));
  box.showModal();
  nameInput.select();
}
const deleteProposal = attempt(async (item) => {
  if (!await ask('Xóa proposal?', `Proposal “${item.name}” sẽ bị xóa vĩnh viễn. Không thể hoàn tác.`, 'Xóa proposal')) return;
  await api('proposal-delete', { id: item.id });
  if (current?.id === item.id) current = null;
  await refresh();
  renderHome();
  toast(`Đã xóa proposal “${item.name}”.`);
});

function renderHome() {
  $('proposals').replaceChildren(...state.proposals.map((item) => h('article', { class: 'home__item' },
    h('button', { type: 'button', class: 'home__open', onclick: () => { location.hash = `p/${item.id}`; } },
      h('strong', {}, item.name),
      h('span', { class: 'muted' }, `Sửa lần cuối ${when(item.updatedAt)}`),
      h('span', {}, item.exportedAt ? badge(`Đã xuất ${when(item.exportedAt)}`, 'ok') : badge('Chưa xuất', 'wait'))),
    h('div', { class: 'home__actions' },
      button('Nhân bản', (event) => { event.stopPropagation(); duplicateProposal(item); }, 'btn btn--small'),
      button('Xóa', (event) => { event.stopPropagation(); deleteProposal(item); }, 'link link--danger')))));
  if (!state.proposals.length) $('proposals').append(h('p', {}, 'Chưa có proposal nào.'));
}

const createForm = $('create');
let createLogoId = '';
let createLogoObjectUrl = '';
function clearCreateLogoPreview() {
  if (createLogoObjectUrl) { URL.revokeObjectURL(createLogoObjectUrl); createLogoObjectUrl = ''; }
  createLogoId = '';
  createForm.consultantLogo.value = '';
  $('create-logo-preview').hidden = true;
  $('create-logo-img').removeAttribute('src');
  $('create-logo-label').textContent = '';
}
function showCreateLogoPreview(src, label) {
  $('create-logo-img').src = src;
  $('create-logo-label').textContent = label;
  $('create-logo-preview').hidden = false;
}
createForm.consultantLogo.addEventListener('change', () => {
  if (createLogoObjectUrl) { URL.revokeObjectURL(createLogoObjectUrl); createLogoObjectUrl = ''; }
  createLogoId = '';
  const file = createForm.consultantLogo.files[0];
  if (file) {
    createLogoObjectUrl = URL.createObjectURL(file);
    showCreateLogoPreview(createLogoObjectUrl, file.name);
  } else {
    clearCreateLogoPreview();
  }
});
$('create-logo-clear').addEventListener('click', clearCreateLogoPreview);
const createConsultantPicker = attachConsultantPicker({
  anchor: $('create-consultant-fields'),
  nameInput: createForm.consultant,
  emailInput: createForm.email,
  zaloInput: createForm.zalo,
  onSelect: (profile) => {
    if (createLogoObjectUrl) { URL.revokeObjectURL(createLogoObjectUrl); createLogoObjectUrl = ''; }
    createForm.consultantLogo.value = '';
    if (profile.hasLogo && profile.logoUrl) {
      createLogoId = profile.id;
      showCreateLogoPreview(profile.logoUrl, `Logo đã lưu · ${profile.name}`);
    } else {
      clearCreateLogoPreview();
    }
  },
  onDelete: (deletedId) => {
    if (createLogoId && createLogoId === deletedId) clearCreateLogoPreview();
  },
});

createForm.addEventListener('submit', attempt(async (event) => {
  event.preventDefault();
  createConsultantPicker.close();
  const logoFile = event.target.consultantLogo.files[0];
  const payload = {
    name: event.target.name.value,
    consultant: event.target.consultant.value,
    email: event.target.email.value,
    zalo: event.target.zalo.value,
  };
  if (logoFile) Object.assign(payload, { logoType: logoFile.type, logoData: await readBase64(logoFile) });
  else if (createLogoId) payload.consultantLogoId = createLogoId;
  const { id } = await api('create', payload);
  event.target.reset();
  clearCreateLogoPreview();
  refresh().catch(() => {});
  location.hash = `p/${id}`;
}));

/* ---------- TỰ LƯU ---------- */
let saveTimer = null, saving = Promise.resolve(), saveError = '';
const draft = () => ({ id: current.id, name: current.customer.name, sections: current.sections.map(({ dir, label, enabled, flows }) => ({ dir, label, enabled, flows: flows?.map((flow) => flow.dir) })) });
function changed(delay = 650) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => flush(), delay);
  renderFoot();
}
async function flush() {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
    if (!current) return saving;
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
  if (!current || $('work').hidden || document.hidden || saveTimer || document.querySelector('dialog[open]')) return;
  const { id, stamp } = current;
  try { const next = await api(`stamp?id=${id}`); if (current?.id === id && current.stamp === stamp && next.stamp !== stamp) await reload(); } catch { /* Lần sau thử lại. */ }
}, 4000);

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
  const name = h('input', { value: info.name || '', maxLength: 120, required: true, placeholder: 'Họ và tên người tư vấn', autocomplete: 'off' });
  const email = h('input', { type: 'email', value: info.email || '', maxLength: 254, placeholder: 'email@congty.vn', autocomplete: 'off' });
  const zalo = h('input', { type: 'tel', value: info.zalo || '', maxLength: 40, placeholder: 'Số Zalo / điện thoại', autocomplete: 'off' });
  const fileInput = h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/svg+xml' });
  const previewImg = h('img', { alt: 'Logo người tư vấn' });
  const previewLabel = h('span', { class: 'muted' });
  const clearBtn = button('Bỏ chọn logo', () => clearLogoChoice(), 'link');
  const previewBox = h('div', { class: 'creator-logo-preview', hidden: true }, previewImg, previewLabel, clearBtn);
  const currentLogoSrc = info.logo ? `/output/${current.id}/${info.logo}` : '';
  const box = $('details');

  let consultantLogoId = '';
  let previewObjectUrl = '';
  let clearExistingLogo = false;
  function showPreview(src, label) {
    if (src) {
      previewImg.src = src;
      previewLabel.textContent = label;
      previewBox.hidden = false;
    } else {
      previewImg.removeAttribute('src');
      previewLabel.textContent = '';
      previewBox.hidden = true;
    }
  }
  function clearLogoChoice() {
    if (previewObjectUrl) { URL.revokeObjectURL(previewObjectUrl); previewObjectUrl = ''; }
    consultantLogoId = '';
    fileInput.value = '';
    clearExistingLogo = Boolean(currentLogoSrc);
    showPreview('', '');
  }
  function restoreExistingPreview() {
    if (!clearExistingLogo && currentLogoSrc) showPreview(currentLogoSrc, 'Logo hiện tại của proposal');
    else showPreview('', '');
  }
  restoreExistingPreview();

  fileInput.addEventListener('change', () => {
    if (previewObjectUrl) { URL.revokeObjectURL(previewObjectUrl); previewObjectUrl = ''; }
    consultantLogoId = '';
    const file = fileInput.files[0];
    if (file) {
      clearExistingLogo = false;
      previewObjectUrl = URL.createObjectURL(file);
      showPreview(previewObjectUrl, file.name);
    } else {
      restoreExistingPreview();
    }
  });

  const fieldsWrap = h('div', { class: 'consultant-picker-wrap' },
    h('label', { class: 'field' }, 'Tên', name),
    h('label', { class: 'field' }, 'Email', email),
    h('label', { class: 'field' }, 'Zalo', zalo));

  const picker = attachConsultantPicker({
    anchor: fieldsWrap,
    nameInput: name,
    emailInput: email,
    zaloInput: zalo,
    onSelect: (profile) => {
      if (previewObjectUrl) { URL.revokeObjectURL(previewObjectUrl); previewObjectUrl = ''; }
      fileInput.value = '';
      if (profile.hasLogo && profile.logoUrl) {
        clearExistingLogo = false;
        consultantLogoId = profile.id;
        showPreview(profile.logoUrl, `Logo đã lưu · ${profile.name}`);
      } else {
        consultantLogoId = '';
        restoreExistingPreview();
      }
    },
    onDelete: (deletedId) => {
      if (consultantLogoId && consultantLogoId === deletedId) {
        consultantLogoId = '';
        restoreExistingPreview();
      }
    },
  });

  const save = attempt(async () => {
    if (!name.value.trim()) throw new Error('Hãy điền tên người làm proposal.');
    const file = fileInput.files[0];
    const body = { id: current.id, consultant: name.value, email: email.value, zalo: zalo.value };
    if (file) Object.assign(body, { logoType: file.type, logoData: await readBase64(file) });
    else if (consultantLogoId) body.consultantLogoId = consultantLogoId;
    else if (clearExistingLogo) body.logoData = null;
    await api('consultant', body);
    box.close();
    toast('Đã lưu thông tin người làm proposal.');
    refresh().catch(() => {});
    await reload();
  });

  box.replaceChildren(h('h2', {}, 'Thông tin người làm proposal'),
    h('div', { class: 'form' },
      fieldsWrap,
      h('label', { class: 'field' }, 'Đổi logo (bỏ trống nếu giữ nguyên)', fileInput),
      previewBox),
    h('div', { class: 'end' }, button('Thôi', () => box.close()), button('Lưu', save, 'btn btn--main')));
  box.addEventListener('close', () => {
    picker.cleanup();
    if (previewObjectUrl) { URL.revokeObjectURL(previewObjectUrl); previewObjectUrl = ''; }
  }, { once: true });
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
  let busy = false;
  const pick = (module) => async () => {
    if (busy) return;
    busy = true;
    try {
      const done = await change('add', { module: module.id });
      if (done) $('picker').close();
    } finally {
      busy = false;
    }
  };
  const title = { FLOW: 'Thêm luồng Loyalty', OVERVIEW: 'Chọn trang Tổng quan' }[type] || 'Thêm phần vào proposal';
  const pFilter = { kind: '', tag: '', text: '' };
  const isFlow = type === 'FLOW';
  const showKinds = type === '' || isFlow;
  const presentTypes = [...new Set(list.map((item) => item.type))];
  const kinds = isFlow
    ? state.groups.filter((group) => list.some((item) => groupsOf(item).includes(group.id))).map((group) => [group.id, group.name])
    : type === ''
      ? [
        ...Object.entries(state.types || {}).filter(([code]) => presentTypes.includes(code)).map(([code, item]) => [code, item.name]),
        ...presentTypes.filter((code) => !state.types?.[code]).map((code) => [code, kindName(code)]),
      ]
      : [];
  const inKind = (module, kind) => !kind || (isFlow ? groupsOf(module).includes(kind) : module.type === kind);
  const availTags = (isFlow ? state.flowTags : state.sectionTags).filter((item) => list.some((module) => (module.tags || []).includes(item.tag)));

  const placeholder = isFlow
    ? 'Tìm luồng theo tên, mã, mô tả…'
    : type === 'OVERVIEW'
      ? 'Tìm trang Tổng quan theo tên, mã, mô tả…'
      : 'Tìm phần theo tên, mã, loại, mô tả…';
  const searchInput = h('input', {
    type: 'search',
    placeholder,
    'aria-label': 'Tìm kiếm mục để thêm',
    oninput: (event) => { pFilter.text = event.target.value; draw(); },
  });
  const tagSelect = h('select', {
    'aria-label': 'Lọc theo thẻ',
    hidden: !availTags.length,
    onchange: (event) => { pFilter.tag = event.target.value; draw(); },
  }, h('option', { value: '' }, 'Mọi thẻ'), ...availTags.map((item) => h('option', { value: item.tag }, item.name)));
  const chipsWrap = h('div', {
    class: 'chips',
    role: 'group',
    'aria-label': isFlow ? 'Lọc theo nhóm luồng' : 'Lọc theo loại phần',
    hidden: !showKinds || !kinds.length,
  });
  const metaWrap = h('div', { class: 'picker__meta' });
  const cardsWrap = h('div', { class: 'cards' });

  function resetFilters() {
    pFilter.kind = '';
    pFilter.tag = '';
    pFilter.text = '';
    searchInput.value = '';
    tagSelect.value = '';
    draw();
    searchInput.focus({ preventScroll: true });
  }

  function draw() {
    const words = plainText(pFilter.text).split(/\s+/).filter(Boolean);
    const bySearchAndTag = list.filter((item) => {
      if (pFilter.tag && !(item.tags || []).includes(pFilter.tag)) return false;
      if (!words.length) return true;
      const keywords = Array.isArray(item.keywords) ? item.keywords : item.keywords ? [item.keywords] : [];
      const hay = plainText([item.id, item.name, item.description, ...keywords, kindName(item.type)].join(' '));
      return words.every((word) => hay.includes(word));
    });
    if (showKinds && kinds.length) {
      chipsWrap.replaceChildren(...[['', 'Tất cả'], ...kinds].map(([id, name]) => {
        const count = bySearchAndTag.filter((item) => inKind(item, id)).length;
        return button(`${name} (${count})`, () => { pFilter.kind = id; draw(); }, '', { 'aria-pressed': String(pFilter.kind === id) });
      }));
    }
    const found = bySearchAndTag.filter((item) => inKind(item, pFilter.kind));
    const hasFilter = Boolean(pFilter.text.trim() || pFilter.kind || pFilter.tag);
    metaWrap.replaceChildren(
      h('span', { role: 'status' }, `Đang hiện ${found.length} / ${list.length} mục`),
      hasFilter && button('Xóa bộ lọc', resetFilters, 'link'),
    );
    if (!list.length) {
      cardsWrap.replaceChildren(h('p', { class: 'empty' }, 'Không còn mục nào để thêm. Nhập thêm ở màn Thư viện.'));
      return;
    }
    if (!found.length) {
      cardsWrap.replaceChildren(h('div', { class: 'picker__empty' },
        h('p', {}, 'Không có mục nào khớp bộ lọc hiện tại.'),
        button('Xóa bộ lọc', resetFilters, 'btn btn--small')));
      return;
    }
    cardsWrap.replaceChildren(...found.map((module) => card(module, [
      button('Xem trước', () => openViewer(module), 'link'),
      button(type === 'OVERVIEW' ? 'Dùng trang này' : 'Thêm', pick(module), 'btn btn--main btn--small'),
    ])));
  }

  const tools = h('div', { class: 'picker__tools' },
    h('div', { class: 'picker__bar' }, searchInput, tagSelect),
    chipsWrap,
    metaWrap);
  draw();
  openSheet($('picker'), title, tools, h('div', { class: 'sheet__scroll' }, cardsWrap));
  searchInput.focus({ preventScroll: true });
});
$('picker').addEventListener('close', () => $('picker').replaceChildren());

/* ---------- THƯ VIỆN ---------- */
const filter = { shelf: 'section', kind: '', tag: '', text: '' };
function thumbWireframe(variant) {
  if (variant === 'phone') {
    return h('div', { class: 'thumb__frame thumb__frame--phone', 'aria-hidden': 'true' },
      h('span', { class: 'thumb__bar' }),
      h('span', { class: 'thumb__box thumb__box--accent' }),
      h('span', { class: 'thumb__line' }),
      h('span', { class: 'thumb__line thumb__line--short' }));
  }
  if (variant === 'flow') {
    return h('div', { class: 'thumb__frame thumb__frame--flow', 'aria-hidden': 'true' },
      h('span', { class: 'thumb__node thumb__node--active' }),
      h('span', { class: 'thumb__node' }),
      h('span', { class: 'thumb__node' }));
  }
  return h('div', { class: 'thumb__frame', 'aria-hidden': 'true' },
    h('span', { class: 'thumb__bar' }),
    h('div', { class: 'thumb__cols' },
      h('span', { class: 'thumb__box thumb__box--accent' }),
      h('span', { class: 'thumb__box' })),
    h('span', { class: 'thumb__line thumb__line--short' }));
}
function resolveThumbSrc(thumbnail, folder = '', stamp = '') {
  if (typeof thumbnail !== 'string') return '';
  const raw = thumbnail.trim();
  if (!raw || /^(?:javascript|vbscript|data):/i.test(raw)) return '';
  let url;
  if (/^(?:https?:\/\/|\/)/i.test(raw)) {
    url = raw;
  } else {
    const clean = raw.replace(/^\.?\//, '');
    const dir = String(folder || '').replace(/^\/+|\/+$/g, '');
    url = dir ? `/${dir}/${clean}` : `/${clean}`;
  }
  const version = stamp !== undefined && stamp !== null ? String(stamp).trim() : '';
  if (version && !/[?&]v=/.test(url)) {
    url += `${url.includes('?') ? '&' : '?'}v=${encodeURIComponent(version)}`;
  }
  return url;
}
function showThumbWireframe(thumbButton, variant) {
  if (!thumbButton) return;
  thumbButton.classList.remove('thumb--photo');
  if (thumbButton.querySelector('.thumb__wire')) return;
  const wire = h('div', { class: 'thumb__wire' }, thumbWireframe(variant));
  const cue = thumbButton.querySelector('.thumb__cue');
  if (cue) thumbButton.insertBefore(wire, cue);
  else thumbButton.append(wire);
}
function mountThumbImage(thumbButton, src, variant, { animate = false } = {}) {
  if (!thumbButton || !src) return;
  thumbButton.querySelector('.thumb__img')?.remove();
  const img = h('img', { class: animate ? 'thumb__img is-entering' : 'thumb__img', src, alt: '', loading: 'lazy' });
  let settled = false;
  const reveal = () => {
    if (settled || !img.isConnected) return;
    settled = true;
    thumbButton.classList.add('thumb--photo');
    thumbButton.querySelector('.thumb__wire')?.remove();
    if (animate) requestAnimationFrame(() => img.classList.remove('is-entering'));
  };
  const fail = () => {
    if (settled) return;
    settled = true;
    img.remove();
    showThumbWireframe(thumbButton, variant);
  };
  img.addEventListener('error', fail, { once: true });
  if (animate) img.addEventListener('load', reveal, { once: true });
  thumbButton.prepend(img);
  if (animate && img.complete && img.naturalWidth > 0) reveal();
}
// Hàng đợi nền chụp ảnh thu nhỏ (1 mục/lần, nghỉ 120ms giữa các mục để UI luôn mượt 60fps).
const thumbQueue = {
  attempted: new Set(),
  queued: new Map(),
  inFlight: new Map(),
  pending: [],
  running: false,
  scheduled: false,
  unsupported: false,
  keyOf(kind, id, version = '') {
    return `${kind}:${id}:${version || ''}`;
  },
  clearFor(kind, id) {
    const prefix = `${kind}:${id}:`;
    for (const key of [...this.attempted]) if (key.startsWith(prefix)) this.attempted.delete(key);
  },
  enqueue({ kind, id, version = '', folder = '', variant = 'desktop', thumbButton }) {
    if (!kind || !id || !thumbButton) return;
    if (!state?.canCaptureThumbnails || this.unsupported) return;
    const key = this.keyOf(kind, id, version);
    if (this.attempted.has(key)) {
      const active = this.inFlight.get(key);
      if (active) active.thumbButton = thumbButton;
      return;
    }
    const existing = this.queued.get(key);
    if (existing) {
      existing.thumbButton = thumbButton;
      return;
    }
    const item = { key, kind, id, version, folder, variant, thumbButton };
    this.queued.set(key, item);
    this.pending.push(item);
    if (!this.running && !this.scheduled) {
      this.scheduled = true;
      setTimeout(() => {
        this.scheduled = false;
        this.drain();
      }, 50);
    }
  },
  async drain() {
    if (this.running) return;
    this.running = true;
    try {
      while (this.pending.length) {
        if (this.unsupported || !state?.canCaptureThumbnails) {
          this.pending.length = 0;
          this.queued.clear();
          break;
        }
        const item = this.pending.shift();
        this.queued.delete(item.key);
        if (!item.thumbButton?.isConnected) continue;
        if (this.attempted.has(item.key)) continue;

        const existingEntry = item.kind === 'feature'
          ? state?.features?.find((f) => f.id === item.id)
          : state?.modules?.find((m) => m.id === item.id);
        if (existingEntry?.thumbnail) {
          const existingSrc = resolveThumbSrc(
            existingEntry.thumbnail,
            item.kind === 'module' ? (existingEntry.folder || item.folder) : '',
            item.kind === 'module' ? existingEntry.thumbnailStamp : '',
          );
          if (existingSrc) {
            mountThumbImage(item.thumbButton, existingSrc, item.variant, { animate: true });
            continue;
          }
        }

        this.attempted.add(item.key);
        this.inFlight.set(item.key, item);
        try {
          const endpoint = item.kind === 'feature' ? 'feature-thumbnail' : 'module-thumbnail';
          const res = await api(endpoint, { id: item.id });
          if (res?.unsupported) {
            this.unsupported = true;
            this.pending.length = 0;
            this.queued.clear();
            break;
          }
          if (res?.thumbnail) {
            const targetEntry = item.kind === 'feature'
              ? state?.features?.find((f) => f.id === item.id)
              : state?.modules?.find((m) => m.id === item.id);
            if (targetEntry) {
              targetEntry.thumbnail = res.thumbnail;
              if (item.kind === 'module' && res.thumbnailStamp !== undefined) {
                targetEntry.thumbnailStamp = res.thumbnailStamp;
              }
            }
            const nextSrc = resolveThumbSrc(
              res.thumbnail,
              item.kind === 'module' ? (targetEntry?.folder || item.folder) : '',
              item.kind === 'module' ? (res.thumbnailStamp ?? targetEntry?.thumbnailStamp ?? '') : '',
            );
            if (nextSrc && item.thumbButton?.isConnected) {
              mountThumbImage(item.thumbButton, nextSrc, item.variant, { animate: true });
            }
          }
        } catch {
          // Bỏ qua lỗi chụp lẻ để không lặp vô hạn và giữ wireframe ổn định.
        } finally {
          this.inFlight.delete(item.key);
        }

        if (this.pending.length) {
          await new Promise((resolve) => setTimeout(resolve, 120));
        }
      }
    } finally {
      this.running = false;
    }
  },
};
function thumbPreview({ kindLabel, metaLabel, variant, thumbnail, thumbnailStamp, folder, name, onclick, isFeature = false, capture = null }) {
  const thumbSrc = resolveThumbSrc(thumbnail, folder, thumbnailStamp);
  const classes = ['thumb'];
  if (thumbSrc) classes.push('thumb--photo');
  if (isFeature) classes.push('thumb--feature');
  const btn = h('button', { type: 'button', class: classes.join(' '), 'aria-label': `Xem trước ${name}`, onclick },
    h('div', { class: 'thumb__top' },
      h('span', { class: 'thumb__kind' }, kindLabel),
      h('span', { class: 'thumb__meta' }, metaLabel)),
    !thumbSrc && h('div', { class: 'thumb__wire' }, thumbWireframe(variant)),
    h('span', { class: 'thumb__cue' }, 'Bấm để xem trước'));
  if (thumbSrc) {
    mountThumbImage(btn, thumbSrc, variant, { animate: false });
  } else if (capture && state?.canCaptureThumbnails) {
    thumbQueue.enqueue({ ...capture, variant, thumbButton: btn });
  }
  return btn;
}
function card(module, actions) {
  const variant = module.type === 'FLOW' ? 'flow' : module.type === 'MINIAPP' ? 'phone' : 'desktop';
  const thumb = thumbPreview({
    kindLabel: kindName(module.type),
    metaLabel: `${module.id} · ${module.version}`,
    variant,
    thumbnail: module.thumbnail || '',
    thumbnailStamp: module.thumbnailStamp || '',
    folder: module.folder || '',
    name: module.name,
    onclick: () => openViewer(module),
    capture: { kind: 'module', id: module.id, version: module.version || '', folder: module.folder || '' },
  });
  const tags = module.type === 'FLOW' ? state.flowTags : state.sectionTags;
  return h('article', { class: 'card' }, thumb, h('div', { class: 'card__body' },
    h('div', { class: 'tagline' }, `${module.id} · ${module.version}`, statusBadge(module.status === 'approved')),
    h('h3', {}, module.name), module.description && h('p', { title: module.description }, module.description),
    h('div', { class: 'tagline' }, (module.tags || []).map((tag) => h('span', { class: 'badge' }, tags.find((item) => item.tag === tag)?.name || tag))),
    h('div', { class: 'tagline' }, module.usedBy?.length ? `Đang dùng: ${module.usedBy.join(', ')}` : 'Chưa proposal nào dùng'),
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
  const words = plainText(filter.text).split(/\s+/).filter(Boolean);
  const found = items.filter((item) => (!filter.kind || item.folder === filter.kind) && words.every((word) => plainText([item.id, item.name, item.group, item.note || ''].join(' ')).includes(word)));
  $('cards').replaceChildren(...found.map(priceCard));
  if (!found.length) $('cards').append(h('p', { class: 'empty' }, 'Không tìm thấy mục nào.'));
}
// Xem trước 1 tính năng SAB trong khung điện thoại: chỉ mở iframe khi người dùng bấm xem trước.
function featureCard(feature, all) {
  const thumb = thumbPreview({
    kindLabel: 'Tính năng Mini App',
    metaLabel: `${feature.id} · ${feature.version}`,
    variant: 'phone',
    thumbnail: feature.thumbnail || '',
    name: feature.name,
    isFeature: true,
    onclick: () => openFeatureViewer(feature),
    capture: { kind: 'feature', id: feature.id, version: feature.version || '' },
  });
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
  const words = plainText(filter.text).split(/\s+/).filter(Boolean);
  const found = items.filter((item) => words.every((word) => plainText([item.id, item.name, item.about || ''].join(' ')).includes(word)));
  $('cards').replaceChildren(...found.map((item) => featureCard(item, items)));
  if (!found.length) $('cards').append(h('p', { class: 'empty' }, 'Không tìm thấy mục nào.'));
}
const deleteSectionType = attempt(async (code, name, onAfter) => {
  const label = name || kindName(code);
  if (!await ask('Xóa loại section?', `Loại section “${label}” (${code}) sẽ bị xóa khỏi danh sách.`, 'Xóa loại section')) return false;
  await api('section-type-delete', { code });
  await refresh();
  if (filter.kind === code) filter.kind = '';
  if (!$('library').hidden) renderLibrary();
  onAfter?.();
  toast(`Đã xóa loại section “${label}”.`);
  return true;
});

function openSectionTypeModal({ onCreated, onChanged } = {}) {
  const box = $('details');
  const nameInput = h('input', { maxLength: 60, required: true, placeholder: 'Ví dụ: Hồ sơ năng lực, Case Study, Lộ trình triển khai' });
  const labelInput = h('input', { maxLength: 80, placeholder: 'Để trống để dùng giống tên loại section' });
  const codeInput = h('input', { maxLength: 16, placeholder: 'Ví dụ: CASESTUDY' });
  const submitBtn = h('button', { type: 'submit', class: 'btn btn--main' }, 'Tạo loại section');
  const customWrap = h('div', { class: 'type-list', hidden: true });

  function renderCustomList() {
    const customs = Object.entries(state?.types || {}).filter(([, item]) => item?.custom);
    customWrap.hidden = !customs.length;
    if (!customs.length) { customWrap.replaceChildren(); return; }
    customWrap.replaceChildren(
      h('strong', {}, 'Loại section tự tạo'),
      h('div', { class: 'type-list__items' }, customs.map(([code, item]) => {
        const count = (state?.modules || []).filter((m) => m.type === code).length;
        return h('div', { class: 'type-list__row' },
          h('div', { class: 'type-list__info' },
            h('strong', {}, item.name),
            h('small', {}, `${code} · Tab: ${item.label || item.name} · ${count} module`)),
          count === 0
            ? button('Xóa', () => deleteSectionType(code, item.name, () => { renderCustomList(); onChanged?.(); }), 'link link--danger', { 'aria-label': `Xóa loại section ${item.name}` })
            : badge('Đang dùng', 'ok'));
      })));
  }

  const submit = attempt(async (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    if (!name) throw new Error('Hãy điền tên loại section.');
    const payload = { name };
    const label = labelInput.value.trim();
    const code = codeInput.value.trim();
    if (label) payload.label = label;
    if (code) payload.code = code;
    submitBtn.disabled = true;
    try {
      const created = await api('section-type-create', payload);
      await refresh();
      box.close();
      if (!$('library').hidden) renderLibrary();
      if (onCreated) onCreated(created.code, created.type);
      else onChanged?.();
      toast(`Đã tạo loại section “${created.type?.name || name}” (${created.code}).`);
    } finally {
      submitBtn.disabled = false;
    }
  });

  renderCustomList();
  box.replaceChildren(
    h('h2', {}, 'Tạo loại section mới'),
    h('form', { class: 'form', onsubmit: submit },
      h('p', { class: 'muted' }, 'Dùng cho các trang tự do mới (Hồ sơ năng lực, Case Study, Lộ trình triển khai…) để nhập module và thêm vào proposal.'),
      h('label', { class: 'field' }, 'Tên loại section', nameInput),
      h('label', { class: 'field' }, 'Tên tab mặc định trong proposal', labelInput),
      h('label', { class: 'field' }, 'Mã loại (tùy chọn)', codeInput, h('small', { class: 'muted' }, 'Để trống để máy tự tạo mã')),
      h('div', { class: 'end' }, button('Thôi', () => box.close()), submitBtn)),
    customWrap);
  box.showModal();
  nameInput.focus({ preventScroll: true });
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
  const kinds = flow
    ? state.groups.map((group) => [group.id, group.name])
    : Object.entries(state.types || {}).filter(([type, item]) => type !== 'FLOW' && (item.custom || shelf.some((m) => m.type === type))).map(([type, item]) => [type, item.name]);
  if (filter.kind && !kinds.some(([id]) => id === filter.kind)) filter.kind = '';
  const inKind = (module, kind) => !kind || (flow ? groupsOf(module).includes(kind) : module.type === kind);
  const chipNodes = [['', 'Tất cả'], ...kinds].map(([id, name]) => {
    const count = shelf.filter((item) => inKind(item, id)).length;
    const chipBtn = button(`${name} (${count})`, () => { filter.kind = id; renderLibrary(); }, '', { 'aria-pressed': String(filter.kind === id) });
    if (!flow && id && state.types?.[id]?.custom && count === 0) {
      return h('span', { class: 'chip-pill' },
        chipBtn,
        button('×', () => deleteSectionType(id, name), 'chip-pill__del', { 'aria-label': `Xóa loại section ${name}`, title: 'Xóa loại section này' }));
    }
    return chipBtn;
  });
  if (!flow) chipNodes.push(button('+ Loại section mới', () => openSectionTypeModal(), 'chip-add'));
  $('kinds').replaceChildren(...chipNodes);
  const tags = (flow ? state.flowTags : state.sectionTags).filter((item) => shelf.some((module) => (module.tags || []).includes(item.tag)));
  $('tag').replaceChildren(h('option', { value: '' }, 'Mọi thẻ'), ...tags.map((item) => h('option', { value: item.tag }, item.name)));
  $('tag').value = tags.some((item) => item.tag === filter.tag) ? filter.tag : (filter.tag = '');
  const words = plainText(filter.text).split(/\s+/).filter(Boolean);
  const found = shelf.filter((item) => inKind(item, filter.kind) && (!filter.tag || (item.tags || []).includes(filter.tag)) && words.every((word) => plainText([item.id, item.name, item.description, ...(item.keywords || []), kindName(item.type)].join(' ')).includes(word)));
  const after = (action) => attempt(async () => { await action(); await refresh(); renderLibrary(); });
  $('cards').replaceChildren(...found.map((module) => card(module, [
    button('Thêm vào proposal', () => addFromLibrary(module), 'btn btn--small'),
    module.status !== 'approved' && button('Duyệt', after(() => api('approve', { id: module.id, version: module.version })), 'btn btn--main btn--small'),
    button('Xem trước', () => openViewer(module), 'link'),
    state?.types?.[module.type]?.upload && !(module.frame && module.type === 'OVERVIEW') && button('Cập nhật bản mới', () => (module.type === 'QUOTE' ? updateQuote(module) : openImport(module)), 'link'),
    button('Sửa thông tin', () => openDetails(module), 'link'),
  ])));
  if (!found.length) {
    if (!flow && filter.kind && state.types?.[filter.kind]?.custom && !shelf.some((item) => item.type === filter.kind)) {
      $('cards').append(h('div', { class: 'picker__empty' },
        h('p', {}, `Chưa có module nào thuộc loại “${kindName(filter.kind)}”.`),
        button('+ Nhập module ngay', () => openImport(null, filter.kind), 'btn btn--main btn--small')));
    } else {
      $('cards').append(h('p', { class: 'empty' }, 'Không tìm thấy mục nào.'));
    }
  }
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
function openImport(module, initialType = '') {
  let type = module?.type || (initialType && state?.types?.[initialType]?.upload ? initialType : '');
  const side = h('div', { class: 'import__side' });
  const body = h('div', { class: 'import' });
  const result = h('div', { class: 'form' });
  const blank = () => h('div', { class: 'import__empty' }, h('p', {}, 'Bản xem trước hiện ở đây sau khi chọn thư mục.'));
  const input = h('input', { type: 'file', webkitdirectory: true, multiple: true, 'aria-label': 'Chọn thư mục', onchange: attempt(run) });
  const pick = h('label', { class: 'pick' }, h('span', {}, 'Chọn thư mục AI đã giao'), h('small', {}, 'Builder tự kiểm tra, chưa lưu gì vào thư viện.'), input);
  const kinds = h('div', { class: 'chips' });
  function renderKinds() {
    kinds.replaceChildren(
      ...Object.entries(state.types || {}).filter(([, item]) => item.upload).map(([id, item]) => button(item.name, () => { type = id; reset(); }, '', { 'data-kind': id, 'aria-pressed': String(id === type) })),
      button('+ Loại section mới', () => openSectionTypeModal({
        onCreated: (code) => {
          type = code;
          renderKinds();
          reset();
        },
        onChanged: () => {
          const cleared = Boolean(type && !state?.types?.[type]?.upload);
          if (cleared) type = '';
          renderKinds();
          if (cleared) reset();
        },
      }), 'chip-add'),
    );
  }
  function reset() {
    for (const item of kinds.children) if (item.dataset.kind) item.setAttribute('aria-pressed', String(item.dataset.kind === type));
    pick.hidden = !type;
    result.replaceChildren();
    body.replaceChildren(side, blank());
  }
  renderKinds();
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
      thumbQueue.clearFor('module', saved.id);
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
  const aiGuidesBox = h('div', { class: 'starter-box' },
    h('strong', {}, 'Tài liệu & Prompt chuẩn cho AI'),
    h('p', { class: 'muted' }, 'Tài liệu tham chiếu nằm sẵn trong thư mục huong-dan-ai/ của Workspace — kéo thả cho AI để tạo module đạt chuẩn 100%.'),
    h('div', { class: 'card__actions' },
      button('Mở thư mục tài liệu AI', attempt(async () => {
        const res = await api('open-guides', {});
        toast(`Đã mở thư mục tài liệu AI (${res.directory}).`);
      }), 'btn btn--small'),
      button('Chép Prompt mẫu cho AI', attempt(async () => {
        const res = await api('ai-guides');
        const text = res.promptDoc || 'Xem file PROMPT_MAU_CHO_AI.md trong thư mục huong-dan-ai/.';
        await navigator.clipboard.writeText(text);
        toast('Đã chép bộ Prompt mẫu chuẩn cho AI. Dán vào Claude/ChatGPT kèm tài liệu trong huong-dan-ai/.');
      }), 'link')));
  side.append(...(module ? [h('p', {}, `Giữ nguyên mã ${module.id}. Lưu xong phiên bản tăng lên và trở về Nháp. Bản ${module.version} vẫn được giữ lại, proposal đang dùng không đổi.`)] : [h('div', { class: 'form' }, h('strong', {}, 'Loại module'), kinds)]), aiGuidesBox, pick, result);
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
