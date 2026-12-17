'use strict';
// GIAO DIỆN MINI APP BUILDER: danh sách khách, thông tin khách, bật tắt tính năng, xem trước, hai đường ra.
// Dùng chung tiện ích với builder.js (h, button, api, attempt, toast, deviceView…).
let mini = null;         // Khách đang mở.
let miniUnit = '';       // Mục đang xem trong khung xem trước.
let miniIssues = [];     // Lỗi máy tìm thấy ở lần xuất gần nhất.
let miniTimer = null, miniSaving = Promise.resolve(), miniError = '', miniDraft = null;

/* ---------- DANH SÁCH KHÁCH ---------- */
let minis = [];
const initialOf = (name) => name.trim()[0]?.toUpperCase() || '?';
const miniMark = (item) => (item.logo ? h('img', { class: 'mini-mark', src: `/mini/${item.slug}/${item.logo}`, alt: '' }) : h('span', { class: 'mini-mark', style: `background:${item.color}`, 'aria-hidden': 'true' }, initialOf(item.name)));
async function openMini(slug) {
  if (miniDraft && miniDraft.slug !== slug) { toast(`Phần vừa gõ chưa lưu được: ${miniError}`); miniDraft = null; }
  if (!slug) { mini = null; minis = await api('minis'); return show('minis'); }
  if (mini?.slug !== slug) { miniUnit = ''; miniIssues = []; miniError = ''; }
  try { mini = await api(`mini?slug=${encodeURIComponent(slug)}`); } catch (error) { mini = null; toast(error.message); location.hash = 'mini-app'; return; }
  buildMiniForm();
  show('mini');
  reloadMini();
}
function renderMinis() {
  $('mini-create').from.replaceChildren(h('option', { value: '' }, 'Bắt đầu từ nội dung mẫu'), ...minis.map((item) => h('option', { value: item.slug }, `Chép từ ${item.name}`)));
  $('mini-list').replaceChildren(...minis.map((item) => h('button', { type: 'button', class: 'home__item home__item--mini', onclick: () => { location.hash = `m/${item.slug}`; } }, miniMark(item),
    h('span', { class: 'home__text' }, h('strong', {}, item.name), h('span', { class: 'muted' }, `${item.features} tính năng · sửa lần cuối ${when(item.updatedAt)}`),
      h('span', { class: 'tagline' }, item.exportedAt ? badge('Đã xuất', 'ok') : badge('Chưa xuất', 'wait'), item.module && badge(`Thư viện: ${item.module}`, 'new'))))));
  if (!minis.length) $('mini-list').append(h('p', {}, 'Chưa có khách nào.'));
}
$('mini-create').addEventListener('submit', attempt(async (event) => {
  event.preventDefault();
  const form = event.target;
  const { slug } = await api('mini-create', { name: form.elements.name.value, from: form.elements.from.value });
  form.reset();
  location.hash = `m/${slug}`;
}));

/* ---------- TỰ LƯU ---------- */
// Chỉ gửi những gì vừa đổi, nên không ghi đè phần được sửa từ bên ngoài.
function miniChange(part, key, value, delay = 500) {
  miniDraft = { slug: mini.slug, ...miniDraft };
  if (key) { miniDraft[part] = { ...miniDraft[part], [key]: value }; mini.client[part] = { ...mini.client[part], [key]: value }; } else { miniDraft[part] = value; mini.client[part] = value; }
  clearTimeout(miniTimer);
  miniTimer = setTimeout(() => miniFlush(), delay);
  renderMiniFoot();
}
async function miniFlush() {
  clearTimeout(miniTimer);
  miniTimer = null;
  if (miniDraft) {
    const body = miniDraft;
    miniDraft = null;
    miniSaving = miniSaving.then(async () => {
      try {
        await api('mini-save', body);
        miniError = '';
        if (!miniDraft && mini?.slug === body.slug) await miniReload();
      } catch (error) {
        miniError = error.message;
        // Giữ lại phần chưa lưu để lần gõ sau gửi kèm.
        if (mini?.slug === body.slug) { miniDraft = { ...body, ...miniDraft }; for (const part of ['brand', 'theme', 'contact', 'member', 'options']) if (body[part]) miniDraft[part] = { ...body[part], ...miniDraft[part] }; }
        renderMiniFoot();
      }
    });
  }
  return miniSaving;
}
addEventListener('pagehide', () => { if (miniDraft) fetch('/api/mini-save', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(miniDraft) }); });
async function miniReload() {
  const next = await api(`mini?slug=${encodeURIComponent(mini.slug)}`);
  if (miniDraft || mini?.slug !== next.slug) return;
  mini = next;
  miniIssues = [];
  renderMini();
  reloadMini();
}
// Lưu phần đang gõ trước, rồi mới làm việc khác.
async function miniReady() {
  await miniFlush();
  if (miniError) throw new Error(`Chưa lưu được: ${miniError}`);
}

/* ---------- XEM TRƯỚC ---------- */
const miniStage = deviceView('Mini App', h('a', { class: 'link', id: 'mini-alone', target: '_blank', rel: 'noopener' }, 'Mở xem riêng'));
$('mini-stage').append(miniStage.element);
let miniCount = 0;
function reloadMini() {
  $('mini-alone').href = `/mini/${mini.slug}/`;
  miniStage.show(`/mini/${mini.slug}/?v=${++miniCount}#${encodeURIComponent(miniUnit)}`);
}
addEventListener('message', ({ data, source }) => { if (data?.type === 'cnv:mini' && source === $('mini-stage').querySelector('iframe')?.contentWindow) miniUnit = String(data.unit); });
// Nội dung được sửa từ bên ngoài (ví dụ nhờ AI) thì màn này tự cập nhật.
setInterval(async () => {
  if (!mini || $('mini').hidden || document.hidden || miniDraft) return;
  const { slug, stamp } = mini;
  try { const next = await api(`mini-stamp?slug=${encodeURIComponent(slug)}`); if (mini?.slug === slug && mini.stamp === stamp && next.stamp !== stamp && !miniDraft) await miniReload(); } catch { /* Lần sau thử lại. */ }
}, 1500);

/* ---------- THÔNG TIN KHÁCH ---------- */
function text(label, part, key, props = {}) {
  // Ô có unit: bấm vào thì khung xem trước mở đúng màn hình đang dùng nội dung đó.
  return h('label', { class: 'field' }, label, h(props.long ? 'textarea' : 'input', { value: mini.client[part]?.[key] || '', maxLength: props.max || 160, placeholder: props.hint || '', 'data-mini': `${part}.${key}`,
    onfocus: () => { if (props.unit && miniUnit !== props.unit) { miniUnit = props.unit; reloadMini(); } }, oninput: (event) => miniChange(part, key, event.target.value) }));
}
function buildMiniForm() {
  const color = (label, key, fallback) => {
    const value = mini.client.theme?.[key] || fallback;
    const code = h('input', { value: value.toUpperCase(), maxLength: 7, 'data-mini': `theme.${key}`, 'aria-label': `${label}, mã màu`, oninput: (event) => { if (/^#[0-9a-f]{6}$/i.test(event.target.value)) { picker.value = event.target.value; miniChange('theme', key, event.target.value); } } });
    const picker = h('input', { type: 'color', value, 'aria-label': label, oninput: (event) => { code.value = event.target.value.toUpperCase(); miniChange('theme', key, event.target.value, 250); } });
    return h('div', { class: 'field' }, label, h('div', { class: 'color' }, picker, code));
  };
  const image = (kind, label, hint) => {
    const send = attempt(async (data) => { await miniReady(); await api('mini-image', { slug: mini.slug, kind, ...data }); await miniReload(); });
    const pick = async (file) => { if (file) await send({ type: file.type, data: file.size ? await readBase64(file) : '' }); };
    const box = h('label', { class: `logo logo--${kind}` }, h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/svg+xml', 'aria-label': `Chọn ${label}`, onchange: (event) => { pick(event.target.files[0]); event.target.value = ''; } }), h('span', { id: `mini-${kind}` }));
    for (const name of ['dragover', 'dragleave', 'drop']) box.addEventListener(name, (event) => { event.preventDefault(); box.classList.toggle('is-over', name === 'dragover'); if (name === 'drop') pick(event.dataTransfer.files[0]); });
    return h('div', { class: 'field' }, label, box, h('div', { class: 'tagline' }, hint, button('Bỏ ảnh', () => send({ data: null }), 'link', { id: `mini-${kind}-remove`, 'aria-label': `Bỏ ${label}` })));
  };
  $('mini-form').replaceChildren(
    h('section', { class: 'block' }, h('div', { class: 'block__head' }, h('h2', {}, 'Thông tin khách'), h('a', { class: 'link', href: '#mini-app' }, 'Danh sách khách')),
      h('div', { class: 'form form--mini' }, text('Tên khách hàng', 'brand', 'name', { max: 120 }),
        h('div', { class: 'pair' }, image('logo', 'Logo', 'Không có thì dùng chữ cái đầu'), image('banner', 'Banner trang chủ', 'Ảnh ngang')),
        text('Câu giới thiệu ngắn', 'brand', 'tagline', { hint: 'Ví dụ: Một giờ cho riêng bạn' }),
        h('div', { class: 'pair' }, color('Màu thương hiệu', 'brand', '#2f5d50'), color('Màu nền app', 'background', '#f4f5f6')),
        h('div', { class: 'field' }, 'Kiểu góc', h('div', { class: 'segment', id: 'mini-corners', role: 'group', 'aria-label': 'Kiểu góc' }, [['sharp', 'Vuông'], ['soft', 'Bo vừa'], ['round', 'Bo tròn']].map(([id, name]) => button(name, () => { miniChange('theme', 'corners', id, 50); renderMini(); }, '', { 'data-corner': id })))),
        text('Người dùng mẫu trong app', 'member', 'name', { max: 80 }))),
    h('section', { class: 'block' }, h('div', { class: 'block__head' }, h('h2', {}, 'Tính năng'), h('span', { class: 'muted', id: 'mini-total' })), h('ul', { class: 'rows', id: 'mini-features' })),
    h('section', { class: 'block', id: 'mini-notes' }));
  $('mini-form').scrollTop = 0;
}

/* ---------- TÍNH NĂNG ---------- */
const featureOf = (id) => mini.features.find((item) => item.id === id);
// Tính năng đang bật thật sự: thiếu thứ nó cần thì tự tắt theo.
function activeFeatures() {
  const on = new Set(mini.client.features);
  for (let size = -1; size !== on.size;) { size = on.size; for (const id of on) if (featureOf(id)?.requires.some((need) => !on.has(need))) on.delete(id); }
  return on;
}
function toggleFeature(feature, turnOn) {
  const wanted = new Set(mini.client.features), before = activeFeatures(), also = [];
  if (turnOn) {
    const add = (id) => { if (!before.has(id) && id !== feature.id) also.push(featureOf(id).name); wanted.add(id); featureOf(id).requires.forEach(add); };
    add(feature.id);
    for (const other of mini.features) if (other.replaces === feature.id || feature.replaces === other.id) wanted.delete(other.id);
    miniUnit = `feature:${feature.id}`;
  } else wanted.delete(feature.id);
  miniChange('features', null, [...wanted], 50);
  const now = activeFeatures();
  if (!turnOn) also.push(...[...before].filter((id) => id !== feature.id && !now.has(id)).map((id) => featureOf(id).name));
  if (also.length) toast(`${turnOn ? 'Đã bật' : 'Đã tắt'} ${feature.name}. ${also.join(', ')} ${turnOn ? 'được bật kèm vì cần có' : 'tắt theo vì không chạy riêng được'}.`);
  renderMini();
  document.querySelector(`[data-feature="${feature.id}"]`)?.focus({ preventScroll: true });
}
function featureRow(feature, on) {
  const active = on.has(feature.id), waiting = !active && mini.client.features.includes(feature.id);
  const missing = feature.requires.filter((id) => !on.has(id)).map((id) => featureOf(id).name);
  const set = (key, value) => miniChange('options', feature.id, { ...mini.client.options?.[feature.id], [key]: value });
  const options = active ? Object.entries(feature.options).map(([key, rule]) => rule.type === 'boolean'
    ? h('label', { class: 'check check--wide' }, h('input', { type: 'checkbox', checked: mini.client.options?.[feature.id]?.[key] ?? rule.default, onchange: (event) => set(key, event.target.checked) }), h('span', {}, rule.note))
    : h('label', { class: 'field', title: rule.note }, rule.label || rule.note, h('input', { type: rule.type === 'number' ? 'number' : 'text', min: 1, max: 50, maxLength: 60, value: mini.client.options?.[feature.id]?.[key] ?? rule.default, 'data-mini': `options.${feature.id}.${key}`,
    oninput: (event) => set(key, event.target.value) }))) : [];
  // Thông tin cửa hàng nằm trong phần mô tả của OA. Không có OA thì chỉ cần hotline cho nút Liên hệ.
  const unit = active ? 'feature:zalo-oa' : '', shop = feature.id !== 'zalo-oa' ? null : active
    ? h('div', { class: 'form form--mini' }, h('p', { class: 'row__note' }, 'Thông tin cửa hàng, hiện trong phần mô tả của OA:'), text('Giới thiệu', 'brand', 'intro', { max: 600, long: true, unit }),
      h('div', { class: 'pair' }, text('Ngành hàng', 'brand', 'industry', { max: 120, unit }), text('Hotline', 'contact', 'hotline', { max: 40, unit })), text('Địa chỉ', 'contact', 'address', { max: 240, unit }))
    : h('div', { class: 'form form--mini' }, text('Hotline cho nút Liên hệ', 'contact', 'hotline', { max: 40 }));
  return h('li', { class: `row${active ? '' : ' is-off'}` },
    h('div', { class: 'row__top' }, h('strong', {}, feature.name), !feature.approved && badge('Nháp', 'wait'),
      h('label', { class: 'switch', title: active ? 'Đang bật' : 'Đang tắt' }, h('input', { type: 'checkbox', checked: active, 'data-feature': feature.id, 'aria-label': `Bật ${feature.name}`, onchange: (event) => toggleFeature(feature, event.target.checked) }), h('span'))),
    h('p', { class: 'row__note' }, waiting ? `Đang tắt theo ${missing.join(', ')}.` : feature.about, !active && !waiting && missing.length ? ` Bật thì ${missing.join(', ')} bật kèm.` : ''),
    options.length ? h('div', { class: 'pair' }, options) : null, shop);
}

function renderMini() {
  if (!mini) return;
  const typing = $('mini-features').contains(document.activeElement) && /^(text|number|textarea)$/.test(document.activeElement.type);
  const on = activeFeatures();
  for (const input of $('mini-form').querySelectorAll('[data-mini]')) {
    const [part, key] = input.dataset.mini.split('.');
    // Ô đang gõ giữ nguyên, ô khác lấy bản mới nhất.
    if (part !== 'options' && part !== 'theme' && input !== document.activeElement) input.value = mini.client[part]?.[key] || '';
  }
  for (const kind of ['logo', 'banner']) {
    const name = mini.client.brand[kind];
    $(`mini-${kind}`).replaceChildren(name ? h('img', { src: `/mini/${mini.slug}/${name}`, alt: '' }) : 'Kéo thả ảnh vào đây hoặc bấm để chọn');
    $(`mini-${kind}-remove`).hidden = !name;
  }
  for (const item of $('mini-corners').children) item.setAttribute('aria-pressed', String(item.dataset.corner === (mini.client.theme?.corners || 'soft')));
  $('mini-total').textContent = `Đang bật ${on.size}/${mini.features.length}`;
  if (!typing) $('mini-features').replaceChildren(...mini.features.map((feature) => featureRow(feature, on)));
  const notes = (mini.client.needsConfirm || []).filter((note) => { const id = /^([a-z-]+)(?=[:.,])/.exec(note)?.[1]; return !id || !featureOf(id) || on.has(id); });
  $('mini-notes').hidden = !notes.length;
  $('mini-notes').replaceChildren(h('h2', {}, `Nhắc việc trước khi gửi khách (${notes.length})`), h('p', {}, 'Những chỗ trong app còn dùng nội dung mẫu, chưa phải của khách này. Danh sách chỉ mình cậu thấy, không hiện trong app và không chặn xuất. Thay xong hoặc thấy để vậy được thì bấm Bỏ nhắc.'),
    ...notes.map((note) => h('div', { class: 'issue issue--note' }, noteText(note), button('Bỏ nhắc', attempt(async () => { await miniReady(); await api('mini-save', { slug: mini.slug, confirmed: note }); await miniReload(); }), 'btn btn--small'))));
  renderMiniFoot();
}
// Lời nhắc ghi kèm mã tính năng; hiện ra thì đổi thành tên.
function noteText(note) {
  const at = note.indexOf(':');
  if (at < 0) return note;
  const names = note.slice(0, at).split(',').map((part) => { const id = part.trim().split('.')[0]; return id === 'contact' ? 'Hotline' : featureOf(id)?.name || part.trim(); });
  return `${[...new Set(names)].join(', ')}: ${note.slice(at + 1).trim()}`;
}

/* ---------- HAI ĐƯỜNG RA ---------- */
function renderMiniFoot() {
  if (!mini) return;
  const { exported, library } = mini, issues = miniIssues.length ? miniIssues : mini.errors;
  $('mini-foot').replaceChildren(...[
    miniError ? h('div', { class: 'issue' }, `Chưa lưu được: ${miniError}`) : h('p', { class: 'tagline' }, miniDraft ? 'Đang lưu…' : `Đã tự lưu ${when(mini.updatedAt)}`,
      exported?.exists && (exported.same ? badge(exported.draft ? 'Bản xem thử mới nhất' : 'Đã xuất bản mới nhất', 'ok') : badge('Có thay đổi chưa xuất', 'wait')),
      library && badge(`${library.id} · ${library.version}${library.same ? (library.approved ? ' · Đã duyệt' : ' · Nháp') : ' · bản cũ hơn'}`, library.same && library.approved ? 'ok' : 'wait')),
    issues.length ? h('div', { class: 'errors' }, h('strong', {}, `Còn ${issues.length} lỗi cần xử lý`), h('ol', {}, issues.slice(0, 5).map((text) => h('li', {}, text))), issues.length > 5 && h('span', {}, `và ${issues.length - 5} lỗi khác`)) : null,
    h('div', { class: 'out' }, button('Xuất bản gửi khách', exportMini, 'btn btn--main', { id: 'mini-export' }),
      exported?.exists && button('Mở thư mục', attempt(() => api('mini-open', { slug: mini.slug })))),
    h('div', { class: 'out' }, button(library ? 'Cập nhật vào thư viện' : 'Đưa vào thư viện proposal', libraryMini, 'btn', { id: 'mini-library' }),
      library?.same && !library.approved && button('Duyệt', attempt(async () => { await api('approve', { id: library.id, version: library.version }); await miniReload(); toast('Đã duyệt. Giờ thêm được vào proposal.'); }))),
  ].filter(Boolean));
}
const runOut = (id, name, done) => attempt(async () => {
  await miniReady();
  const control = $(id), label = control.textContent;
  control.disabled = true;
  control.textContent = 'Đang kiểm tra…';
  try {
    const result = await api(name, { slug: mini.slug });
    await miniReload();
    toast(done(result));
  } catch (error) {
    miniIssues = error.data?.issues || [];
    renderMiniFoot();
    throw error;
  } finally { if (control.isConnected) { control.disabled = false; control.textContent = label; } }
});
const exportMini = runOut('mini-export', 'mini-export', ({ clicks, draft }) => (draft.length ? `Đã xuất bản xem thử, vì còn tính năng Nháp: ${draft.join(', ')}.` : `Máy đã bấm thử ${clicks.toLocaleString('vi-VN')} lượt, không lỗi. Gửi cả thư mục cho khách, nhấp đúp index.html là xem được.`));
const libraryMini = runOut('mini-library', 'mini-library', ({ id, version, updated }) => `${updated ? 'Đã cập nhật' : 'Đã đưa vào'} thư viện: ${id} · ${version}. Bấm Duyệt rồi thêm vào proposal.`);
