'use strict';
// GIAO DIỆN MINI APP BUILDER: danh sách khách, thông tin khách, bật tắt tính năng, xem trước, hai đường ra.
// Dùng chung tiện ích với builder.js (h, button, api, attempt, toast, deviceView…).
let mini = null;         // Khách đang mở.
let miniUnit = '';       // Mục đang xem trong khung xem trước.
let miniIssues = [];     // Lỗi máy tìm thấy ở lần xuất gần nhất.
let miniTimer = null, miniSaving = Promise.resolve(), miniError = '', miniDraft = null;
let dataDraft = {}, dataTimers = {}; // Nội dung (sản phẩm, Flash Sale, voucher, bài viết) đang chờ lưu, theo mã tính năng.

/* ---------- DANH SÁCH KHÁCH ---------- */
let minis = [], templates = [];
const initialOf = (name) => name.trim()[0]?.toUpperCase() || '?';
const miniMark = (item) => (item.logo ? h('img', { class: 'mini-mark', src: `/mini/${item.slug}/${item.logo}`, alt: '' }) : h('span', { class: 'mini-mark', style: `background:${item.color}`, 'aria-hidden': 'true' }, initialOf(item.name)));
async function openMini(slug) {
  if (miniDraft && miniDraft.slug !== slug) { toast(`Phần vừa gõ chưa lưu được: ${miniError}`); miniDraft = null; }
  if (!slug) { mini = null; [minis, templates] = await Promise.all([api('minis'), api('mini-templates')]); return show('minis'); }
  if (mini?.slug !== slug) { miniUnit = ''; miniIssues = []; miniError = ''; dataDraft = {}; }
  try { mini = await api(`mini?slug=${encodeURIComponent(slug)}`); } catch (error) { mini = null; toast(error.message); location.hash = 'mini-app'; return; }
  buildMiniForm();
  show('mini');
  reloadMini();
}
const deleteMini = attempt(async (item) => {
  if (!await ask('Xóa Mini App?', `Mini App “${item.name}” sẽ bị xóa vĩnh viễn. Không thể hoàn tác.`, 'Xóa Mini App')) return;
  await api('mini-delete', { slug: item.slug });
  if (mini?.slug === item.slug) mini = null;
  minis = await api('minis');
  renderMinis();
  toast(`Đã xóa Mini App “${item.name}”.`);
});
const templateMark = (item) => (item.logo ? h('img', { class: 'mini-mark', src: `/mau/${item.slug}/${item.logo}`, alt: '' }) : h('span', { class: 'mini-mark', style: `background:${item.color}`, 'aria-hidden': 'true' }, initialOf(item.name)));
function pickTemplate(slug) {
  const form = $('mini-create');
  form.from.value = `t:${slug}`;
  form.elements.name.focus();
  renderTemplates();
}
function renderTemplates() {
  const chosen = $('mini-create').from.value;
  $('mini-templates').replaceChildren(...templates.map((item) => h('article', { class: `home__item${chosen === `t:${item.slug}` ? ' home__item--picked' : ''}` },
    h('button', { type: 'button', class: 'home__open home__open--mini', onclick: () => pickTemplate(item.slug) },
      templateMark(item),
      h('span', { class: 'home__text' }, h('strong', {}, item.name), h('span', { class: 'muted' }, `${item.description || item.industry} · ${item.features.length} tính năng`),
        h('span', { class: 'tagline' }, chosen === `t:${item.slug}` ? badge('Đang chọn', 'ok') : badge('Bấm để dùng mẫu này', 'new')))),
    h('div', { class: 'home__actions' }, h('a', { class: 'link', href: `/mau/${item.slug}/`, target: '_blank', rel: 'noopener' }, 'Xem thử')))));
  if (!templates.length) $('mini-templates').append(h('p', {}, 'Chưa có app mẫu.'));
}
function renderMinis() {
  const previous = $('mini-create').from.value;
  $('mini-create').from.replaceChildren(
    ...(templates.length ? [h('optgroup', { label: 'App mẫu' }, ...templates.map((item) => h('option', { value: `t:${item.slug}` }, `Từ app mẫu: ${item.name}`)))] : []),
    h('optgroup', { label: 'Khác' }, h('option', { value: '' }, 'Bắt đầu từ nội dung trống'), ...minis.map((item) => h('option', { value: `c:${item.slug}` }, `Chép từ khách: ${item.name}`))));
  const options = [...$('mini-create').from.options].map((option) => option.value);
  $('mini-create').from.value = previous && options.includes(previous) ? previous : (templates[0] ? `t:${templates[0].slug}` : '');
  renderTemplates();
  $('mini-list').replaceChildren(...minis.map((item) => h('article', { class: 'home__item' },
    h('button', { type: 'button', class: 'home__open home__open--mini', onclick: () => { location.hash = `m/${item.slug}`; } },
      miniMark(item),
      h('span', { class: 'home__text' }, h('strong', {}, item.name), h('span', { class: 'muted' }, `${item.features} tính năng · sửa lần cuối ${when(item.updatedAt)}`),
        h('span', { class: 'tagline' }, item.exportedAt ? badge('Đã xuất', 'ok') : badge('Chưa xuất', 'wait'), item.module && badge(`Thư viện: ${item.module}`, 'new')))),
    h('div', { class: 'home__actions' },
      button('Xóa', (event) => { event.stopPropagation(); deleteMini(item); }, 'link link--danger')))));
  if (!minis.length) $('mini-list').append(h('p', {}, 'Chưa có khách nào.'));
}
$('mini-create').from.addEventListener('change', renderTemplates);
$('mini-create').addEventListener('submit', attempt(async (event) => {
  event.preventDefault();
  const form = event.target;
  const [kind, source] = form.elements.from.value.split(/:(.*)/s);
  const { slug } = await api('mini-create', { name: form.elements.name.value, ...(kind === 't' ? { template: source } : kind === 'c' ? { from: source } : {}) });
  form.reset();
  location.hash = `m/${slug}`;
}));

/* ---------- TỰ LƯU ---------- */
// Chỉ gửi những gì vừa đổi, nên không ghi đè phần được sửa từ bên ngoài.
function miniChange(part, key, value, delay = 650) {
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
// Nội dung (sản phẩm, Flash Sale, voucher, bài viết): mỗi tính năng tự lưu nguyên khối dữ liệu của mình.
function dataChange(id, next) {
  mini.data[id] = next;
  dataDraft[id] = next;
  clearTimeout(dataTimers[id]);
  dataTimers[id] = setTimeout(() => dataFlush(id), 650);
  renderMiniFoot();
}
async function dataFlush(id) {
  clearTimeout(dataTimers[id]);
  delete dataTimers[id];
  if (dataDraft[id] === undefined || !mini) return;
  const data = dataDraft[id], slug = mini.slug;
  delete dataDraft[id];
  miniSaving = miniSaving.then(async () => {
    try { await api('mini-data-save', { slug, id, data }); miniError = ''; }
    catch (error) {
      miniError = (error.data?.issues || [error.message]).join(' · ');
      if (dataDraft[id] === undefined && mini?.slug === slug) dataDraft[id] = data;
      renderMiniFoot();
    }
  });
  return miniSaving;
}
async function miniFlushAll() {
  await miniFlush();
  for (const id of Object.keys(dataDraft)) await dataFlush(id);
}
addEventListener('pagehide', () => {
  if (miniDraft) fetch('/api/mini-save', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(miniDraft) });
  if (mini) for (const [id, data] of Object.entries(dataDraft)) fetch('/api/mini-data-save', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug: mini.slug, id, data }) });
});
async function miniReload(force = false) {
  const next = await api(`mini?slug=${encodeURIComponent(mini.slug)}`);
  if (!force && (miniDraft || Object.keys(dataDraft).length)) return;
  if (mini?.slug !== next.slug) return;
  mini = next;
  miniIssues = [];
  renderMini();
  reloadMini();
}
// Lưu phần đang gõ trước, rồi mới làm việc khác.
async function miniReady() {
  await miniFlushAll();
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
  if (!mini || $('mini').hidden || document.hidden || miniDraft || Object.keys(dataDraft).length || document.querySelector('dialog[open]')) return;
  const { slug, stamp } = mini;
  try { const next = await api(`mini-stamp?slug=${encodeURIComponent(slug)}`); if (mini?.slug === slug && mini.stamp === stamp && next.stamp !== stamp && !miniDraft && !Object.keys(dataDraft).length) await miniReload(); } catch { /* Lần sau thử lại. */ }
}, 4000);

/* ---------- THÔNG TIN KHÁCH ---------- */
function text(label, part, key, props = {}) {
  return h('label', { class: 'field' }, label, h(props.long ? 'textarea' : 'input', { value: mini.client[part]?.[key] || '', maxLength: props.max || 160, placeholder: props.hint || '', 'data-mini': `${part}.${key}`, oninput: (event) => miniChange(part, key, event.target.value) }));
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
        image('logo', 'Logo', 'Không có thì dùng chữ cái đầu'),
        h('div', { class: 'pair' }, color('Màu thương hiệu', 'brand', '#2f5d50'), color('Màu nền app', 'background', '#f4f5f6')),
        h('div', { class: 'field' }, 'Kiểu góc', h('div', { class: 'segment', id: 'mini-corners', role: 'group', 'aria-label': 'Kiểu góc' }, [['sharp', 'Vuông'], ['soft', 'Bo vừa'], ['round', 'Bo tròn']].map(([id, name]) => button(name, () => { miniChange('theme', 'corners', id, 50); renderMini(); }, '', { 'data-corner': id })))),
        h('div', { class: 'field', id: 'mini-banners' }),
        h('div', { id: 'mini-hotline', hidden: true }, text('Hotline cho nút Liên hệ (khi tắt Zalo OA)', 'contact', 'hotline', { max: 40 })))),
    h('section', { class: 'block' }, h('div', { class: 'block__head' }, h('h2', {}, 'Lối tắt trang chủ'), h('span', { class: 'muted', id: 'mini-shortcuts-count' })), h('div', { id: 'mini-shortcuts' })),
    h('section', { class: 'block' }, h('div', { class: 'block__head' }, h('h2', {}, 'Thanh chân trang'), h('span', { class: 'muted' }, 'Tối đa 5 nút')), h('div', { id: 'mini-tabs' })),
    h('section', { class: 'block' }, h('div', { class: 'block__head' }, h('h2', {}, 'Tính năng'), h('span', { class: 'muted', id: 'mini-total' }), button('+ Tính Năng', openFeaturePicker, 'btn btn--small')), h('ul', { class: 'rows', id: 'mini-features' })),
    h('section', { class: 'block', id: 'mini-notes' }));
  $('mini-form').scrollTop = 0;
}

async function compressImageFile(file, { maxWidth = 1200, aspect16x9 = false } = {}) {
  const mime = inferImageMime(file);
  if (!mime || mime === 'image/svg+xml' || typeof createImageBitmap !== 'function') {
    return { type: mime || file.type, data: file.size ? await readBase64(file) : '' };
  }
  try {
    const bmp = await createImageBitmap(file);
    let sx = 0, sy = 0, sw = bmp.width, sh = bmp.height;
    if (aspect16x9 && sw > 0 && sh > 0) {
      const targetRatio = 16 / 9, curRatio = sw / sh;
      if (curRatio > targetRatio) { sw = Math.round(sh * targetRatio); sx = Math.round((bmp.width - sw) / 2); }
      else if (curRatio < targetRatio) { sh = Math.round(sw / targetRatio); sy = Math.round((bmp.height - sh) / 2); }
    }
    const scale = sw > maxWidth ? maxWidth / sw : 1;
    const dw = Math.max(1, Math.round(sw * scale)), dh = Math.max(1, Math.round(sh * scale));
    const canvas = document.createElement('canvas');
    canvas.width = dw; canvas.height = dh;
    canvas.getContext('2d').drawImage(bmp, sx, sy, sw, sh, 0, 0, dw, dh);
    bmp.close?.();
    const outType = mime === 'image/png' ? 'image/png' : 'image/jpeg';
    const dataUrl = canvas.toDataURL(outType, 0.85);
    return { type: outType, data: dataUrl.split(',')[1] || '' };
  } catch {
    return { type: mime || file.type, data: file.size ? await readBase64(file) : '' };
  }
}

function currentBanners() {
  if (Array.isArray(mini.client.banners)) return mini.client.banners;
  return mini.client.brand?.banner ? [{ image: mini.client.brand.banner }] : [];
}

function renderBannersSection(on) {
  const box = $('mini-banners');
  if (!box) return;
  const list = currentBanners();
  const activeList = mini.features.filter((f) => on.has(f.id));
  const saveList = (next) => { miniChange('banners', null, next, 120); renderMini(); };
  const upload = attempt(async (file, index) => {
    if (!file) return;
    await miniReady();
    const payload = await compressImageFile(file, { maxWidth: 1200, aspect16x9: true });
    await api('mini-banner', { slug: mini.slug, ...payload, ...(Number.isInteger(index) ? { index } : {}) });
    await miniReload(true);
  });
  const cards = list.map((item, idx) => {
    const missingTarget = Boolean(item.target && !on.has(item.target));
    return h('div', { class: 'banner-item' },
      h('div', { class: 'banner-item__top' },
        h('img', { class: 'banner-item__thumb', src: `/mini/${mini.slug}/${item.image}`, alt: `Banner ${idx + 1}` }),
        h('div', { class: 'banner-item__meta' },
          h('strong', {}, `Banner ${idx + 1}`),
          missingTarget && badge('Tính năng đích đang tắt', 'wait'),
          h('div', { class: 'banner-item__actions' },
            idx > 0 && button('↑', () => { const next = [...list]; [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]]; saveList(next); }, 'btn btn--small', { title: 'Đưa lên' }),
            idx < list.length - 1 && button('↓', () => { const next = [...list]; [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]]; saveList(next); }, 'btn btn--small', { title: 'Đưa xuống' }),
            button('Xoá', () => saveList(list.filter((_, j) => j !== idx)), 'link link--danger')))),
      h('div', { class: 'pair' },
        h('label', { class: 'field' }, 'Nhảy tới tính năng',
          h('select', {
            onchange: (event) => {
              const target = event.target.value;
              const next = list.map((b, j) => j === idx ? { image: b.image, ...(target ? { target } : (b.url ? { url: b.url } : {})) } : b);
              saveList(next);
            }
          },
          h('option', { value: '', selected: !item.target }, '— Không gắn tính năng —'),
          ...activeList.map((f) => h('option', { value: f.id, selected: item.target === f.id }, f.name)),
          missingTarget ? h('option', { value: item.target, selected: true }, `${featureOf(item.target)?.name || item.target} (đang tắt)`) : null)),
        h('label', { class: 'field' }, 'Hoặc link ngoài (https://)',
          h('input', {
            type: 'url',
            value: item.target ? '' : (item.url || ''),
            disabled: Boolean(item.target),
            placeholder: item.target ? 'Đang gắn tính năng' : 'https://...',
            oninput: (event) => {
              const url = event.target.value.trim();
              const next = list.map((b, j) => j === idx ? { image: b.image, ...(url ? { url } : {}) } : b);
              miniChange('banners', null, next, 500);
            }
          }))));
  });
  const addBox = list.length < 3 ? h('label', { class: 'banner-add' },
    h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/svg+xml', onchange: (event) => { upload(event.target.files[0]); event.target.value = ''; } }),
    h('span', {}, `+ Thêm banner (${list.length}/3 · tỉ lệ 16:9, tự lướt sau 3 giây)`)) : null;
  box.replaceChildren(
    h('div', { class: 'banner-head' }, h('span', {}, `Banner trang chủ (${list.length}/3)`), h('small', { class: 'muted' }, 'Không có banner sẽ tự ẩn trong app')),
    h('div', { class: 'banner-list' }, ...cards),
    addBox);
}

const DEFAULT_SHORTCUT_IDS = ['products', 'cart', 'news', 'zalo-oa'];
const SHORTCUT_DEFAULT_LABELS = { 'zalo-oa': 'Liên hệ', products: 'Sản phẩm', cart: 'Giỏ hàng', news: 'Tin tức', offers: 'Ưu đãi', 'flash-sale': 'Flash Sale', booking: 'Đặt lịch', checkout: 'Đơn hàng', points: 'Tích điểm', tiers: 'Hạng TV', membership: 'Đăng ký', account: 'Tài khoản' };

function resolvedShortcuts(on) {
  const raw = Array.isArray(mini.client.shortcuts) && mini.client.shortcuts.length ? mini.client.shortcuts : null;
  const list = [];
  const seen = new Set();
  if (raw) {
    for (const entry of raw) {
      const id = typeof entry === 'string' ? entry : entry?.id;
      if (!id || seen.has(id) || (id !== 'account' && !on.has(id))) continue;
      seen.add(id);
      list.push({ id, label: (typeof entry === 'object' && entry?.label) || '' });
    }
  } else {
    for (const id of DEFAULT_SHORTCUT_IDS) {
      if (on.has(id) && !seen.has(id)) { seen.add(id); list.push({ id, label: '' }); }
    }
    for (const f of mini.features) {
      if (list.length >= 4) break;
      if (on.has(f.id) && !seen.has(f.id)) { seen.add(f.id); list.push({ id: f.id, label: '' }); }
    }
  }
  if (!list.length) {
    const first = mini.features.find((f) => on.has(f.id));
    list.push({ id: first ? first.id : 'account', label: '' });
  }
  return list.slice(0, 8);
}

function renderShortcutsSection(on) {
  const box = $('mini-shortcuts');
  if (!box) return;
  const list = resolvedShortcuts(on);
  const saveList = (next) => {
    const payload = next.map((item) => item.label ? { id: item.id, label: item.label.slice(0, 14) } : item.id);
    miniChange('shortcuts', null, payload, 120);
    renderMini();
  };
  $('mini-shortcuts-count').textContent = `${list.length}/8 nút (4 nút/hàng)`;
  const chosenIds = new Set(list.map((item) => item.id));
  const available = mini.features.filter((f) => on.has(f.id) && !chosenIds.has(f.id));
  const rows = list.map((item, idx) => {
    const defLabel = SHORTCUT_DEFAULT_LABELS[item.id] || featureOf(item.id)?.name || item.id;
    return h('div', { class: 'shortcut-row' },
      h('span', { class: 'shortcut-row__idx' }, String(idx + 1)),
      h('strong', { class: 'shortcut-row__name' }, featureOf(item.id)?.name || 'Tài khoản'),
      h('input', {
        class: 'shortcut-row__label',
        value: item.label || '',
        maxLength: 14,
        placeholder: defLabel,
        'aria-label': `Tên nút ${defLabel}`,
        oninput: (event) => {
          const val = event.target.value.trim().slice(0, 14);
          const next = list.map((s, j) => j === idx ? { ...s, label: val } : s);
          miniChange('shortcuts', null, next.map((s) => s.label ? { id: s.id, label: s.label } : s.id), 450);
        }
      }),
      idx > 0 && button('↑', () => { const next = [...list]; [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]]; saveList(next); }, 'btn btn--small', { title: 'Đưa lên' }),
      idx < list.length - 1 && button('↓', () => { const next = [...list]; [next[idx + 1], next[idx]] = [next[idx], next[idx + 1]]; saveList(next); }, 'btn btn--small', { title: 'Đưa xuống' }),
      button('Bỏ', () => {
        if (list.length <= 1) return toast('Cần giữ lại ít nhất 1 lối tắt.');
        saveList(list.filter((_, j) => j !== idx));
      }, 'link', { disabled: list.length <= 1 }));
  });
  const addBar = list.length < 8 && available.length
    ? h('div', { class: 'shortcut-add' },
      h('span', { class: 'muted' }, 'Thêm nút:'),
      ...available.map((f) => button(`+ ${SHORTCUT_DEFAULT_LABELS[f.id] || f.name}`, () => saveList([...list, { id: f.id, label: '' }]), 'btn btn--small')))
    : null;
  box.replaceChildren(...[h('div', { class: 'shortcut-list' }, ...rows), addBar].filter(Boolean));
}

const DEFAULT_TAB_IDS = ['products', 'cart', 'booking', 'offers', 'news'];
// Thanh chân trang: tối đa 5 nút theo thứ tự. Trang chủ và Tài khoản cũng đổi được.
// Chưa chọn (dạng cũ, chỉ lưu 3 nút giữa) thì lấy mặc định: Trang chủ, 3 nút giữa, Tài khoản.
function resolvedTabs(on) {
  const can = (id) => on.has(id) && featureOf(id)?.tab;
  const raw = Array.isArray(mini.client.tabs) ? mini.client.tabs : null;
  // Dạng mới: đủ 5 vị trí, giữ nguyên vị trí (ô trống là ''), kể cả khi không còn Trang chủ hay Tài khoản.
  if (raw && (raw.length >= 5 || raw.some((id) => id === 'home' || id === 'account'))) return Array.from({ length: 5 }, (_, at) => { const id = raw[at]; return id === 'home' || id === 'account' || can(id) ? id : ''; });
  const middle = (raw && raw.filter(can).length ? raw.filter(can) : DEFAULT_TAB_IDS.filter(can)).slice(0, 3);
  return ['home', ...middle, 'account'];
}
function renderTabsSection(on) {
  const box = $('mini-tabs');
  if (!box) return;
  const list = resolvedTabs(on), choices = mini.features.filter((f) => on.has(f.id) && f.tab);
  const nameOf = (id) => id === 'home' ? 'Trang chủ' : id === 'account' ? 'Tài khoản' : (SHORTCUT_DEFAULT_LABELS[id] || featureOf(id)?.name || id);
  const options = [{ id: 'home' }, { id: 'account' }, ...choices];
  const save = (next) => { miniChange('tabs', null, Array.from({ length: 5 }, (_, at) => next[at] || ''), 120); renderMini(); };
  const titles = ['Nút 1 (trái nhất)', 'Nút 2', 'Nút 3 (giữa, nổi bật khi đủ 5 nút)', 'Nút 4', 'Nút 5 (phải nhất)'];
  const slot = (index) => {
    const taken = new Set(list.filter((id, at) => id && at !== index));
    return h('div', { class: 'shortcut-row' },
      h('span', { class: 'shortcut-row__idx' }, String(index + 1)),
      h('strong', { class: 'shortcut-row__name' }, titles[index]),
      h('select', { class: 'shortcut-row__label', 'aria-label': titles[index], onchange: (event) => { const next = [...list]; next[index] = event.target.value; save(next); } },
        h('option', { value: '', selected: !list[index] }, '(Để trống)'),
        ...options.filter((f) => !taken.has(f.id)).map((f) => h('option', { value: f.id, selected: list[index] === f.id }, nameOf(f.id)))));
  };
  box.replaceChildren(...[
    h('p', { class: 'muted' }, 'Tối đa 5 nút, chọn tự do kể cả Trang chủ và Tài khoản. Đủ 5 nút thì nút giữa nổi bật hơn. Nút để trống sẽ bị ẩn, các nút sau dồn lên.'),
    h('div', { class: 'shortcut-list' }, ...titles.map((_, index) => slot(index))),
    choices.length ? null : h('p', { class: 'muted' }, 'Chưa có tính năng nào dùng được ở thanh chân trang.')
  ].filter(Boolean));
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
function openFeaturePicker() {
  const added = new Set(mini.client.features);
  const list = mini.features.filter((feature) => !added.has(feature.id));
  openSheet($('picker'), 'Thêm tính năng', h('div', { class: 'sheet__scroll' }, h('div', { class: 'cards' },
    list.length ? list.map((feature) => h('article', { class: 'card' }, h('div', { class: 'card__body' },
      h('div', { class: 'tagline' }, feature.id, !feature.approved && badge('Nháp', 'wait')),
      h('h3', {}, feature.name),
      feature.about && h('p', {}, feature.about),
      h('div', { class: 'card__actions' }, button('Thêm', () => { toggleFeature(feature, true); $('picker').close(); }, 'btn btn--main btn--small')))))
      : h('p', { class: 'empty' }, 'Mọi tính năng trong thư viện đã được thêm cho khách này.'))));
}
function featureRow(feature, on) {
  const active = on.has(feature.id), waiting = !active;
  const missing = feature.requires.filter((id) => !on.has(id)).map((id) => featureOf(id).name);
  const set = (key, value) => miniChange('options', feature.id, { ...mini.client.options?.[feature.id], [key]: value });
  const options = active ? Object.entries(feature.options).map(([key, rule]) => rule.type === 'boolean'
    ? h('label', { class: 'check check--wide' }, h('input', { type: 'checkbox', checked: mini.client.options?.[feature.id]?.[key] ?? rule.default, onchange: (event) => set(key, event.target.checked) }), h('span', {}, rule.note))
    : h('label', { class: 'field', title: rule.note }, rule.label || rule.note, h('input', { type: rule.type === 'number' ? 'number' : 'text', min: 1, max: 50, maxLength: 60, value: mini.client.options?.[feature.id]?.[key] ?? rule.default, 'data-mini': `options.${feature.id}.${key}`,
    oninput: (event) => set(key, event.target.value) }))) : [];
  const editContent = active && (CONTENT_EDITORS[feature.id] || feature.dataSchema) ? button('Sửa nội dung', () => openMiniContent(feature.id), 'btn btn--small') : null;
  return h('li', { class: `row${active ? '' : ' is-off'}` },
    h('div', { class: 'row__top' }, h('strong', {}, feature.name), badge(feature.version,'new'), !feature.approved && badge('Nháp', 'wait'),
      editContent,
      button('Bỏ tính năng', () => toggleFeature(feature, false), 'link', { 'data-feature': feature.id })),
    h('p', { class: 'row__note' }, waiting ? `Đang tắt vì thiếu ${missing.join(', ')}.` : feature.about),
    h('div',{class:'card__actions'}, feature.versions?.length>1 && button(feature.latestVersion!==feature.version?'Có bản mới · Xem thử':'Chọn phiên bản',()=>changeFeatureVersion(feature),'link'),
      feature.canRollback && button('Quay lại bản trước',()=>rollbackFeature(feature),'link')),
    options.length ? h('div', { class: 'pair' }, options) : null);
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
  const typingInBanners = $('mini-banners')?.contains(document.activeElement) && document.activeElement.tagName === 'INPUT';
  const typingInShortcuts = $('mini-shortcuts')?.contains(document.activeElement) && document.activeElement.tagName === 'INPUT';
  const logoName = mini.client.brand.logo;
  $('mini-logo').replaceChildren(logoName ? h('img', { src: `/mini/${mini.slug}/${logoName}`, alt: '' }) : 'Kéo thả ảnh vào đây hoặc bấm để chọn');
  $('mini-logo-remove').hidden = !logoName;
  for (const item of $('mini-corners').children) item.setAttribute('aria-pressed', String(item.dataset.corner === (mini.client.theme?.corners || 'soft')));
  if (!typingInBanners) renderBannersSection(on);
  if (!typingInShortcuts) renderShortcutsSection(on);
  renderTabsSection(on);
  // Không có OA thì nút Liên hệ gọi hotline, nên mới cần khai số.
  $('mini-hotline').hidden = on.has('zalo-oa');
  const shown = mini.features.filter((feature) => mini.client.features.includes(feature.id));
  $('mini-total').textContent = `Đang dùng ${shown.length}/${mini.features.length} tính năng`;
  if (!typing) $('mini-features').replaceChildren(...shown.map((feature) => featureRow(feature, on)));
  const notes = (mini.client.needsConfirm || []).filter((note) => { const id = /^([a-z-]+)(?=[:.,])/.exec(note)?.[1]; return !id || !featureOf(id) || on.has(id); });
  $('mini-notes').hidden = !notes.length;
  $('mini-notes').replaceChildren(h('h2', {}, `Nhắc việc trước khi gửi khách (${notes.length})`), h('p', {}, 'Những chỗ trong app còn dùng nội dung mẫu, chưa phải của khách này. Danh sách chỉ mình cậu thấy, không hiện trong app và không chặn xuất. Thay xong hoặc thấy để vậy được thì bấm Bỏ nhắc.'),
    ...notes.map((note) => h('div', { class: 'issue issue--note' }, noteText(note), button('Bỏ nhắc', attempt(async () => { await miniReady(); await api('mini-save', { slug: mini.slug, confirmed: note }); await miniReload(); }), 'btn btn--small'))));
  renderMiniContent();
  renderMiniFoot();
}
// Lời nhắc ghi kèm mã tính năng; hiện ra thì đổi thành tên.
function noteText(note) {
  const at = note.indexOf(':');
  if (at < 0) return note;
  const names = note.slice(0, at).split(',').map((part) => { const id = part.trim().split('.')[0]; return id === 'contact' ? 'Hotline' : featureOf(id)?.name || part.trim(); });
  return `${[...new Set(names)].join(', ')}: ${note.slice(at + 1).trim()}`;
}

/* ---------- NỘI DUNG (sản phẩm, Flash Sale, voucher, bài viết) ---------- */
const IMAGE_MIME_MAP = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml' };
function inferImageMime(file) {
  if (file?.type && Object.values(IMAGE_MIME_MAP).includes(file.type)) return file.type;
  const ext = String(file?.name || '').split('.').pop().toLowerCase();
  return IMAGE_MIME_MAP[ext] || '';
}
async function copyPlainText(text) {
  if (navigator.clipboard?.writeText) {
    try { await navigator.clipboard.writeText(text); return; } catch { /* Dùng cách dự phòng bên dưới. */ }
  }
  const area = h('textarea', { value: text, readOnly: true, style: 'position:fixed;opacity:0;pointer-events:none' });
  ([...document.querySelectorAll('dialog[open]')].pop() || document.body).append(area);
  area.select();
  const copied = document.execCommand('copy');
  area.remove();
  if (!copied) throw new Error('Không thể sao chép tự động. Hãy thử lại.');
}
const copyAiPrompt = attempt(async (featureId) => {
  if (!mini) return;
  await miniFlushAll();
  const res = await api(`mini-ai-prompt?slug=${encodeURIComponent(mini.slug)}&id=${encodeURIComponent(featureId)}`);
  if (!res?.prompt) throw new Error('Chưa lấy được mẫu hướng dẫn cho AI.');
  await copyPlainText(res.prompt);
  toast('Đã chép hướng dẫn + mẫu chuẩn. Dán vào AI kèm bảng/ảnh sản phẩm của khách!');
});
function aiImportBar(featureId) {
  return h('div', { class: 'ai-import-bar' },
    h('div', { class: 'ai-import-bar__copy' },
      h('strong', {}, 'Nhập nhanh từ AI / Excel'),
      h('small', { class: 'muted' }, 'Chép mẫu cho AI trích xuất từ bảng giá khách, rồi dán JSON/CSV kèm ảnh.')),
    h('div', { class: 'ai-import-bar__actions' },
      button('Chép mẫu cho AI', () => copyAiPrompt(featureId), 'btn btn--small'),
      button('Nhập dữ liệu (AI / JSON / CSV + Ảnh)', () => openAiDataImport(featureId), 'btn btn--main btn--small')));
}
function openAiDataImport(featureId) {
  if (!mini) return;
  const dialog = $('feature-version');
  const featureName = featureOf(featureId)?.name || featureId;
  let format = 'json';
  let mode = 'merge';
  let imageItems = [];
  let previewRev = 0;
  let lastPreview = null;
  let lastPayload = null;
  let busy = false;

  const cleanup = () => {
    previewRev += 1;
    for (const item of imageItems) if (item.objectUrl) URL.revokeObjectURL(item.objectUrl);
    imageItems = [];
    dialog.replaceChildren();
  };
  dialog.addEventListener('close', cleanup, { once: true });

  const formatButtons = [];
  const modeButtons = [];
  const dataFileNote = h('small', { class: 'muted' }, 'Hỗ trợ file .json hoặc .csv (UTF-8), hoặc dán trực tiếp bên dưới.');
  const textarea = h('textarea', {
    class: 'ai-import__textarea',
    rows: 8,
    placeholder: 'Dán kết quả JSON từ AI vào đây (có thể để nguyên khối ```json ... ```)...',
    'aria-label': 'Nội dung JSON hoặc CSV',
    oninput: () => invalidate(),
  });
  const imageCount = h('small', { class: 'muted' }, 'Chưa chọn ảnh nào.');
  const imageList = h('div', { class: 'ai-import__files' });
  const clearImagesBtn = button('Xóa tất cả ảnh', () => clearImages(), 'link link--danger', { hidden: true });
  const previewBox = h('div', { class: 'ai-import__preview' });
  const previewBtn = button('Kiểm tra & xem đối chiếu', () => runPreview(), 'btn');
  const applyBtn = button('Áp dụng dữ liệu', () => runApply(), 'btn btn--main', { disabled: true });

  function invalidate() {
    previewRev += 1;
    lastPreview = null;
    lastPayload = null;
    applyBtn.disabled = true;
  }
  function setFormat(next) {
    format = next;
    for (const btn of formatButtons) btn.setAttribute('aria-pressed', String(btn.dataset.format === format));
    textarea.placeholder = format === 'csv'
      ? 'Dán nội dung CSV từ Excel vào đây (dòng đầu là tiêu đề cột)...'
      : 'Dán kết quả JSON từ AI vào đây (có thể để nguyên khối ```json ... ```)...';
    invalidate();
  }
  function setMode(next) {
    mode = next;
    for (const btn of modeButtons) btn.setAttribute('aria-pressed', String(btn.dataset.mode === mode));
    invalidate();
  }
  function clearImages() {
    for (const item of imageItems) if (item.objectUrl) URL.revokeObjectURL(item.objectUrl);
    imageItems = [];
    renderImages();
    invalidate();
  }
  function renderImages() {
    imageCount.textContent = imageItems.length
      ? `Đã chọn ${imageItems.length} ảnh sẵn sàng tự ghép theo SKU / tên file.`
      : 'Chưa chọn ảnh nào.';
    clearImagesBtn.hidden = !imageItems.length;
    imageList.replaceChildren(...imageItems.map((item, idx) => h('span', { class: 'ai-import__file-chip', title: item.name },
      h('span', {}, item.name),
      button('×', () => {
        if (item.objectUrl) URL.revokeObjectURL(item.objectUrl);
        imageItems.splice(idx, 1);
        renderImages();
        invalidate();
      }, 'ai-import__file-del', { 'aria-label': `Bỏ ảnh ${item.name}` }))));
  }
  function addImageFiles(fileList) {
    const incoming = [...(fileList || [])];
    if (!incoming.length) return;
    let added = 0;
    let skipped = 0;
    for (const file of incoming) {
      const rel = file.webkitRelativePath || file.name;
      if (rel.split('/').some((part) => part.startsWith('.'))) continue;
      const mime = inferImageMime(file);
      if (!mime) { skipped += 1; continue; }
      const key = file.name.toLowerCase();
      const existingIndex = imageItems.findIndex((item) => item.key === key);
      const entry = { key, name: file.name, type: mime, file, objectUrl: URL.createObjectURL(file) };
      if (existingIndex >= 0) {
        if (imageItems[existingIndex].objectUrl) URL.revokeObjectURL(imageItems[existingIndex].objectUrl);
        imageItems[existingIndex] = entry;
      } else {
        imageItems.push(entry);
      }
      added += 1;
    }
    renderImages();
    invalidate();
    if (skipped && !added) toast('Chỉ hỗ trợ ảnh định dạng PNG, JPG, WEBP hoặc SVG.');
  }
  const loadDataFile = attempt(async (file) => {
    if (!file) return;
    const text = await file.text();
    textarea.value = text;
    const lower = file.name.toLowerCase();
    if (lower.endsWith('.csv')) setFormat('csv');
    else if (lower.endsWith('.json')) setFormat('json');
    else invalidate();
    dataFileNote.textContent = `Đã nạp file: ${file.name} (${text.length.toLocaleString('vi-VN')} ký tự)`;
  });

  const dataFileInput = h('input', {
    type: 'file',
    accept: '.json,.csv,application/json,text/csv,text/plain',
    'aria-label': 'Chọn file JSON hoặc CSV',
    onchange: (event) => { loadDataFile(event.target.files[0]); event.target.value = ''; },
  });
  const dataDrop = h('label', { class: 'pick ai-import__drop' },
    h('span', {}, 'Chọn hoặc kéo thả file .json / .csv'),
    dataFileNote,
    dataFileInput);
  for (const ev of ['dragover', 'dragleave', 'drop']) {
    dataDrop.addEventListener(ev, (event) => {
      event.preventDefault();
      dataDrop.classList.toggle('is-over', ev === 'dragover');
      if (ev === 'drop') loadDataFile(event.dataTransfer.files[0]);
    });
  }

  const imageFilesInput = h('input', {
    type: 'file',
    accept: 'image/png,image/jpeg,image/webp,image/svg+xml',
    multiple: true,
    'aria-label': 'Chọn nhiều ảnh',
    onchange: (event) => { addImageFiles(event.target.files); event.target.value = ''; },
  });
  const imageFolderInput = h('input', {
    type: 'file',
    webkitdirectory: true,
    multiple: true,
    'aria-label': 'Chọn cả thư mục ảnh',
    onchange: (event) => { addImageFiles(event.target.files); event.target.value = ''; },
  });
  const imageDrop = h('label', { class: 'pick ai-import__drop' },
    h('span', {}, 'Chọn nhiều ảnh hoặc kéo thả ảnh vào đây'),
    h('small', {}, 'Đặt tên ảnh theo mã SKU (vd: SP-001.jpg) để tự ghép ảnh!'),
    imageFilesInput);
  for (const ev of ['dragover', 'dragleave', 'drop']) {
    imageDrop.addEventListener(ev, (event) => {
      event.preventDefault();
      imageDrop.classList.toggle('is-over', ev === 'dragover');
      if (ev === 'drop') addImageFiles(event.dataTransfer.files);
    });
  }
  const folderPickBtn = h('label', { class: 'btn btn--small ai-import__folder-btn' },
    'Chọn cả thư mục ảnh',
    imageFolderInput);

  for (const [id, label] of [['json', 'JSON (từ AI)'], ['csv', 'CSV (Excel)']]) {
    formatButtons.push(button(label, () => setFormat(id), '', { 'data-format': id, 'aria-pressed': String(id === format) }));
  }
  for (const [id, label] of [['merge', 'Cập nhật & thêm mới (giữ cũ)'], ['replace', 'Thay toàn bộ danh sách']]) {
    modeButtons.push(button(label, () => setMode(id), '', { 'data-mode': id, 'aria-pressed': String(id === mode) }));
  }

  function statusPill(status) {
    if (status === 'error') return h('span', { class: 'status-pill status-pill--error' }, 'Lỗi');
    if (status === 'warn') return h('span', { class: 'status-pill status-pill--warn' }, 'Cảnh báo');
    return h('span', { class: 'status-pill status-pill--ok' }, 'Hợp lệ');
  }
  function matchedImageCell(matched) {
    if (!matched) return h('span', { class: 'muted' }, '—');
    const name = String(matched);
    const local = imageItems.find((item) => item.name === name || item.name.toLowerCase() === name.toLowerCase());
    let src = local?.objectUrl || '';
    if (!src && /^assets\/[^?#]+$/.test(name) && !name.includes('..')) src = `/mini/${mini.slug}/${name}`;
    return h('div', { class: 'import-thumb', title: name },
      src && h('img', { src, alt: '' }),
      h('span', {}, name));
  }
  function renderPreviewResult(res) {
    const summary = res?.summary || {};
    const rows = Array.isArray(res?.rows) ? res.rows : [];
    const errors = Array.isArray(res?.errors) ? res.errors : [];
    const warnings = Array.isArray(res?.warnings) ? res.warnings : [];
    const total = summary.total ?? rows.length;
    const added = summary.added ?? 0;
    const updated = summary.updated ?? 0;
    const matchedImages = summary.matchedImages ?? 0;
    const errorsCount = summary.errorsCount ?? errors.length;
    const warningsCount = summary.warningsCount ?? warnings.length;
    const stat = (label, value, tone = '') => h('span', { class: `import-stat${tone ? ` import-stat--${tone}` : ''}` },
      h('span', {}, label), h('strong', {}, String(value)));

    const nodes = [
      h('div', { class: 'import-summary', role: 'status' },
        stat('Tổng', total),
        stat('Thêm mới', added, added ? 'ok' : ''),
        stat('Cập nhật', updated, updated ? 'info' : ''),
        stat('Khớp ảnh', matchedImages, matchedImages ? 'ok' : ''),
        warningsCount > 0 && stat('Cảnh báo', warningsCount, 'warn'),
        stat('Lỗi', errorsCount, errorsCount ? 'error' : 'ok')),
    ];
    if (errors.length) {
      nodes.push(h('div', { class: 'errors', role: 'alert' },
        h('strong', {}, `Phát hiện ${errors.length} lỗi cần sửa trước khi áp dụng`),
        h('ol', {}, errors.map((msg) => h('li', {}, String(msg))))));
    }
    if (warnings.length) {
      nodes.push(h('div', { class: 'import-warn' },
        h('strong', {}, `Lưu ý (${warnings.length})`),
        h('ol', {}, warnings.map((msg) => h('li', {}, String(msg))))));
    }
    if (rows.length) {
      const indexOffset = rows[0]?.index === 0 ? 1 : 0;
      nodes.push(h('div', { class: 'import-preview-wrap' },
        h('table', { class: 'import-preview-table' },
          h('thead', {}, h('tr', {},
            h('th', {}, '#'),
            h('th', {}, 'Mã / Khóa'),
            h('th', {}, 'Tên hiển thị'),
            h('th', {}, 'Trạng thái'),
            h('th', {}, 'Ảnh khớp'),
            h('th', {}, 'Chi tiết'))),
          h('tbody', {}, rows.map((row, idx) => {
            const num = typeof row.index === 'number' ? row.index + indexOffset : idx + 1;
            const msgs = Array.isArray(row.messages) ? row.messages : (row.messages ? [row.messages] : []);
            const rowCls = row.status === 'error' ? 'is-error' : (row.status === 'warn' ? 'is-warn' : '');
            return h('tr', { class: rowCls },
              h('td', {}, String(num)),
              h('td', {}, h('code', { class: 'import-code' }, row.key || '—')),
              h('td', {}, row.label || '—'),
              h('td', {}, statusPill(row.status)),
              h('td', {}, matchedImageCell(row.matchedImage)),
              h('td', {}, msgs.length ? msgs.join(' · ') : h('span', { class: 'muted' }, 'Sẵn sàng')));
          })))));
    } else if (!errors.length) {
      nodes.push(h('p', { class: 'muted' }, 'Không tìm thấy dòng dữ liệu nào trong nội dung vừa dán.'));
    }
    previewBox.replaceChildren(...nodes);
  }

  const runPreview = attempt(async () => {
    if (busy) return;
    if (!textarea.value.trim()) throw new Error('Hãy dán dữ liệu JSON/CSV hoặc chọn file trước khi kiểm tra.');
    const rev = previewRev;
    const snap = {
      slug: mini.slug,
      id: featureId,
      format,
      text: textarea.value,
      mode,
      imageItems: [...imageItems],
    };
    busy = true;
    previewBtn.disabled = true;
    applyBtn.disabled = true;
    previewBtn.textContent = 'Đang kiểm tra…';
    previewBox.replaceChildren(h('p', { class: 'muted' }, 'Đang kiểm tra dữ liệu và đối chiếu ảnh…'));
    try {
      await miniReady();
      if (rev !== previewRev || !dialog.open) return;
      const previewPayload = {
        slug: snap.slug,
        id: snap.id,
        format: snap.format,
        text: snap.text,
        images: snap.imageItems.map((item) => ({ name: item.name, type: item.type, size: item.file.size || 0 })),
        mode: snap.mode,
      };
      const res = await api('mini-data-import-preview', previewPayload);
      if (rev !== previewRev || !dialog.open) return;
      lastPreview = res;
      lastPayload = snap;
      renderPreviewResult(res);
      const summaryErrors = res?.summary?.errorsCount || 0;
      const topErrors = Array.isArray(res?.errors) ? res.errors.length : 0;
      applyBtn.disabled = !(res && res.ok !== false && summaryErrors === 0 && topErrors === 0);
    } catch (error) {
      if (rev !== previewRev || !dialog.open) return;
      lastPreview = null;
      lastPayload = null;
      applyBtn.disabled = true;
      const issues = error.data?.errors || error.data?.issues || [error.message];
      previewBox.replaceChildren(h('div', { class: 'errors', role: 'alert' },
        h('strong', {}, 'Chưa kiểm tra được dữ liệu'),
        h('ol', {}, issues.map((msg) => h('li', {}, String(msg))))));
    } finally {
      busy = false;
      if (previewBtn.isConnected) {
        previewBtn.disabled = false;
        previewBtn.textContent = 'Kiểm tra & xem đối chiếu';
      }
    }
  });

  const runApply = attempt(async () => {
    if (busy || !lastPayload || !lastPreview) return;
    const rev = previewRev;
    const snap = lastPayload;
    const preview = lastPreview;
    if (snap.mode === 'replace') {
      const total = preview.summary?.total ?? (preview.rows?.length || 0);
      if (!await ask('Thay toàn bộ danh sách?', `Toàn bộ dữ liệu hiện tại của “${featureName}” sẽ được thay bằng ${total} mục mới.`, 'Thay toàn bộ')) return;
      if (rev !== previewRev || !dialog.open) return;
    }
    busy = true;
    applyBtn.disabled = true;
    previewBtn.disabled = true;
    applyBtn.textContent = 'Đang áp dụng…';
    try {
      await miniReady();
      if (rev !== previewRev || !dialog.open) return;
      const matchedNames = new Set(
        (Array.isArray(preview.rows) ? preview.rows : [])
          .map((row) => String(row?.matchedImage || '').trim().toLowerCase())
          .filter(Boolean)
      );
      const images = await Promise.all(
        snap.imageItems
          .filter((item) => matchedNames.has(item.name.toLowerCase()))
          .map(async (item) => ({
            name: item.name,
            type: item.type,
            data: item.file.size ? await readBase64(item.file) : '',
          }))
      );
      if (rev !== previewRev || !dialog.open) return;
      const applied = await api('mini-data-import-apply', {
        slug: snap.slug,
        id: snap.id,
        format: snap.format,
        text: snap.text,
        images,
        mode: snap.mode,
      });
      clearTimeout(dataTimers[featureId]);
      delete dataTimers[featureId];
      delete dataDraft[featureId];
      miniError = '';
      dialog.close();
      await miniReload(true);
      if (contentOpenId === featureId) renderMiniContent();
      const s = applied?.summary || preview?.summary || {};
      const parts = [];
      if (s.added) parts.push(`${s.added} thêm mới`);
      if (s.updated) parts.push(`${s.updated} cập nhật`);
      if (s.matchedImages) parts.push(`${s.matchedImages} ảnh khớp`);
      toast(`Đã áp dụng dữ liệu ${featureName}${parts.length ? ` (${parts.join(', ')})` : ''}.`);
    } catch (error) {
      if (applyBtn.isConnected) applyBtn.disabled = rev !== previewRev;
      throw error;
    } finally {
      busy = false;
      if (previewBtn.isConnected) previewBtn.disabled = false;
      if (applyBtn.isConnected) applyBtn.textContent = 'Áp dụng dữ liệu';
    }
  });

  const body = h('div', { class: 'sheet__scroll' },
    h('div', { class: 'ai-import' },
      h('div', { class: 'ai-import__controls' },
        h('div', { class: 'field' }, 'Định dạng dữ liệu', h('div', { class: 'segment', role: 'group', 'aria-label': 'Định dạng dữ liệu' }, formatButtons)),
        h('div', { class: 'field' }, 'Chế độ áp dụng', h('div', { class: 'segment', role: 'group', 'aria-label': 'Chế độ áp dụng' }, modeButtons)),
        button('Chép mẫu cho AI', () => copyAiPrompt(featureId), 'btn btn--small')),
      h('div', { class: 'ai-import__grid' },
        h('div', { class: 'ai-import__panel' },
          h('strong', {}, '1. File hoặc nội dung JSON / CSV'),
          dataDrop,
          textarea),
        h('div', { class: 'ai-import__panel' },
          h('strong', {}, '2. Thư mục ảnh (tùy chọn)'),
          imageDrop,
          h('div', { class: 'ai-import__img-tools' }, folderPickBtn, clearImagesBtn),
          imageCount,
          imageList)),
      h('div', { class: 'ai-import__actions' },
        h('small', { class: 'muted' }, 'Kiểm tra và xem đối chiếu trước khi lưu vào Mini App.'),
        h('div', { class: 'end' }, previewBtn, applyBtn)),
      previewBox));

  openSheet(dialog, `Nhập dữ liệu · ${featureName}`, body);
}

function dataImageField(id, item, label = 'Ảnh') {
  const send = attempt(async (payload) => { await miniReady(); await api('mini-data-image', { slug: mini.slug, id, itemId: item.id, ...payload }); await miniReload(); });
  const pick = async (file) => { if (file) await send({ type: file.type, data: file.size ? await readBase64(file) : '' }); };
  const box = h('label', { class: 'logo logo--data' }, h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/svg+xml', 'aria-label': `Chọn ${label}`, onchange: (event) => { pick(event.target.files[0]); event.target.value = ''; } }),
    h('span', {}, item.image ? h('img', { src: `/mini/${mini.slug}/${item.image}`, alt: '' }) : 'Kéo thả ảnh vào đây hoặc bấm để chọn'));
  for (const name of ['dragover', 'dragleave', 'drop']) box.addEventListener(name, (event) => { event.preventDefault(); box.classList.toggle('is-over', name === 'dragover'); if (name === 'drop') pick(event.dataTransfer.files[0]); });
  return h('div', { class: 'field' }, label, box, item.image && button('Bỏ ảnh', () => send({ data: null }), 'link'));
}
const newId = (prefix) => `${prefix}-${Date.now().toString(36)}`;

function productImagesField(product, upd) {
  const list = Array.isArray(product.images) && product.images.length ? product.images : (product.image ? [product.image] : []);
  const send = attempt(async (payload) => { await miniReady(); await api('mini-data-image', { slug: mini.slug, id: 'products', itemId: product.id, field: 'images', ...payload }); await miniReload(true); });
  const pick = async (files) => {
    const picked = [...(files || [])].slice(0, Math.max(0, 6 - list.length));
    for (const file of picked) {
      const compressed = await compressImageFile(file, { maxWidth: 1200 });
      await send(compressed);
    }
  };
  const setOrder = (next) => {
    upd('images', next);
    upd('image', next[0] || '');
    renderMiniContent();
  };
  return h('div', { class: 'field' }, `Ảnh sản phẩm (${list.length}/6 · ảnh đầu là ảnh đại diện)`,
    h('div', { class: 'img-strip' },
      ...list.map((src, idx) => h('div', { class: 'img-strip__item' },
        h('img', { src: `/mini/${mini.slug}/${src}`, alt: `Ảnh ${idx + 1}` }),
        idx === 0 && h('span', { class: 'img-strip__badge' }, 'Ảnh chính'),
        h('div', { class: 'img-strip__actions' },
          idx > 0 && button('Chính', () => { const next = [src, ...list.filter((_, j) => j !== idx)]; setOrder(next); }, 'link'),
          button('Xoá', () => send({ data: null, imageIndex: idx }), 'link link--danger')))),
      list.length < 6 && h('label', { class: 'img-strip__add' },
        h('input', { type: 'file', multiple: true, accept: 'image/png,image/jpeg,image/webp,image/svg+xml', onchange: (event) => { pick(event.target.files); event.target.value = ''; } }),
        h('span', {}, '+ Thêm ảnh'))));
}

function productsEditor() {
  const current = () => mini.data.products || { categories: [], products: [] };
  const data = current();
  const set = (next, redraw = false) => { dataChange('products', next); if (redraw) renderMiniContent(); };
  const row = (product, index) => {
    const upd = (key, value) => {
      const cur = current();
      const next = [...cur.products];
      next[index] = { ...next[index], [key]: value };
      set({ ...cur, products: next });
    };
    const cats = [...(data.categories || [])];
    if (product.category && !cats.includes(product.category)) cats.push(product.category);
    return h('div', { class: 'content-row' },
      h('div', { class: 'trio trio--product' },
        h('label', { class: 'field' }, 'Tên', h('input', { value: product.name || '', maxLength: 120, oninput: (event) => upd('name', event.target.value) })),
        h('label', { class: 'field' }, 'Mã SKU', h('input', { value: product.sku || '', maxLength: 40, placeholder: 'VD: SP-001', oninput: (event) => upd('sku', event.target.value) })),
        h('label', { class: 'field' }, 'Nhóm hàng', h('select', { onchange: (event) => upd('category', event.target.value) }, cats.map((name) => h('option', { value: name, selected: name === product.category }, name))))),
      h('div', { class: 'trio' },
        h('label', { class: 'field' }, 'Giá', h('input', { type: 'number', min: 0, value: product.price ?? '', placeholder: 'Chưa rõ giá', oninput: (event) => upd('price', event.target.value === '' ? null : Number(event.target.value)) })),
        h('label', { class: 'field' }, 'Giá gốc (nếu đang giảm)', h('input', { type: 'number', min: 0, value: product.oldPrice ?? '', oninput: (event) => upd('oldPrice', event.target.value === '' ? null : Number(event.target.value)) })),
        h('label', { class: 'field' }, 'Tồn kho', h('input', { type: 'number', min: 0, value: product.stock ?? '', placeholder: 'Không giới hạn', oninput: (event) => upd('stock', event.target.value === '' ? null : Number(event.target.value)) }))),
      h('label', { class: 'field' }, 'Mô tả ngắn', h('textarea', { maxLength: 400, value: product.description || '', oninput: (event) => upd('description', event.target.value) })),
      productImagesField(product, upd),
      button('Xoá sản phẩm', () => { const cur = current(); set({ ...cur, products: cur.products.filter((_, j) => j !== index) }, true); }, 'link link--danger'));
  };
  return h('div', { class: 'content-block' }, h('h3', {}, 'Sản phẩm'),
    aiImportBar('products'),
    h('label', { class: 'field' }, 'Nhóm hàng (cách nhau bằng dấu phẩy)', h('input', { value: (data.categories || []).join(', '), oninput: (event) => { const cur = current(); set({ ...cur, categories: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) }); } })),
    h('div', { class: 'rows' }, (data.products || []).map(row)),
    button('Thêm sản phẩm', () => { const cur = current(); set({ ...cur, products: [...(cur.products || []), { id: newId('sp'), sku: '', name: '', category: cur.categories?.[0] || '', price: null, oldPrice: null, stock: null, image: '', images: [], description: '', attributes: [] }] }, true); }, 'btn btn--small'));
}

function flashSaleEditor() {
  const current = () => mini.data['flash-sale'] || { illustrative: true, minutes: 135, items: [] };
  const data = current();
  const set = (next, redraw = false) => { dataChange('flash-sale', next); if (redraw) renderMiniContent(); };
  const products = mini.data.products?.products || [];
  const row = (item, index) => {
    const product = products.find((candidate) => candidate.id === item.id);
    const upd = (key, value) => {
      const cur = current();
      const next = [...cur.items];
      next[index] = { ...next[index], [key]: value };
      set({ ...cur, items: next });
    };
    return h('div', { class: 'content-row' },
      h('div', { class: 'pair' },
        h('label', { class: 'field' }, 'Sản phẩm', h('select', { onchange: (event) => upd('id', event.target.value) }, products.map((candidate) => h('option', { value: candidate.id, selected: candidate.id === item.id }, candidate.sku ? `${candidate.name || candidate.id} (${candidate.sku})` : (candidate.name || candidate.id))))),
        h('label', { class: 'field' }, 'Giá Flash Sale', h('input', { type: 'number', min: 0, value: item.price ?? '', oninput: (event) => upd('price', Number(event.target.value) || 0) }))),
      h('div', { class: 'pair' },
        h('label', { class: 'field' }, 'Tổng số suất', h('input', { type: 'number', min: 1, value: item.total ?? '', oninput: (event) => upd('total', Number(event.target.value) || 0) })),
        h('label', { class: 'field' }, 'Đã bán', h('input', { type: 'number', min: 0, value: item.sold ?? 0, oninput: (event) => upd('sold', Number(event.target.value) || 0) }))),
      product && h('p', { class: 'tagline' }, `Giá thường: ${product.price ? product.price.toLocaleString('vi-VN') + 'đ' : 'chưa có'}`),
      button('Xoá', () => { const cur = current(); set({ ...cur, items: cur.items.filter((_, j) => j !== index) }, true); }, 'link link--danger'));
  };
  return h('div', { class: 'content-block' }, h('h3', {}, 'Flash Sale'),
    aiImportBar('flash-sale'),
    h('label', { class: 'field' }, 'Còn lại (phút)', h('input', { type: 'number', min: 1, value: data.minutes || '', oninput: (event) => { const cur = current(); set({ ...cur, minutes: Number(event.target.value) || 0 }); } })),
    h('div', { class: 'rows' }, (data.items || []).map(row)),
    button('Thêm sản phẩm giảm giá', () => {
      const first = products.find((item) => item.price > 0);
      if (!first) return toast('Cần có sản phẩm đã có giá trước.');
      const cur = current();
      set({ ...cur, items: [...(cur.items || []), { id: first.id, price: Math.max(1, Math.round(first.price * .75 / 1000) * 1000), total: 50, sold: 0 }] }, true);
    }, 'btn btn--small'));
}

function offersEditor() {
  const current = () => mini.data.offers || { illustrative: true, vouchers: [] };
  const data = current();
  const set = (next, redraw = false) => { dataChange('offers', next); if (redraw) renderMiniContent(); };
  const row = (voucher, index) => {
    const upd = (key, value) => {
      const cur = current();
      const next = [...cur.vouchers];
      next[index] = { ...next[index], [key]: value };
      set({ ...cur, vouchers: next });
    };
    const maxDiscountField = h('label', { class: 'field', hidden: voucher.type !== 'percent' }, 'Giảm tối đa (đ)',
      h('input', {
        type: 'number',
        min: 1,
        value: voucher.maxDiscount ?? '',
        placeholder: 'Không giới hạn',
        oninput: (event) => upd('maxDiscount', event.target.value === '' ? null : Number(event.target.value)),
      }));
    return h('div', { class: 'content-row' },
      h('div', { class: 'trio' },
        h('label', { class: 'field' }, 'Mã nhập', h('input', { value: voucher.code || '', maxLength: 20, oninput: (event) => { const clean = event.target.value.toUpperCase().replace(/\s+/g, ''); event.target.value = clean; upd('code', clean); } })),
        h('label', { class: 'field' }, 'Kiểu giảm', h('select', { onchange: (event) => { const nextType = event.target.value; maxDiscountField.hidden = nextType !== 'percent'; upd('type', nextType); } }, [['percent', 'Phần trăm'], ['amount', 'Số tiền']].map(([value, name]) => h('option', { value, selected: value === voucher.type }, name)))),
        h('label', { class: 'field' }, 'Mức giảm', h('input', { type: 'number', min: 1, value: voucher.value ?? '', oninput: (event) => upd('value', Number(event.target.value) || 0) }))),
      h('label', { class: 'field' }, 'Tên hiển thị', h('input', { value: voucher.title || '', maxLength: 120, oninput: (event) => upd('title', event.target.value) })),
      h('label', { class: 'field' }, 'Mô tả', h('input', { value: voucher.description || '', maxLength: 200, oninput: (event) => upd('description', event.target.value) })),
      h('div', { class: 'trio' },
        h('label', { class: 'field' }, 'Đơn tối thiểu', h('input', { type: 'number', min: 0, value: voucher.min ?? 0, oninput: (event) => upd('min', Number(event.target.value) || 0) })),
        maxDiscountField,
        h('label', { class: 'field' }, 'Số ngày hiệu lực', h('input', { type: 'number', min: 1, value: voucher.validDays ?? 30, oninput: (event) => upd('validDays', Number(event.target.value) || 0) }))),
      h('div', { class: 'pair' },
        h('label', { class: 'field' }, 'Áp dụng cho nhóm hàng', h('input', { value: (voucher.categories || []).join(', '), placeholder: 'Để trống = mọi nhóm', oninput: (event) => upd('categories', event.target.value.split(',').map((item) => item.trim()).filter(Boolean)) })),
        h('label', { class: 'field' }, 'Áp dụng cho mã SKU', h('input', { value: (voucher.skus || []).join(', '), placeholder: 'Để trống = mọi sản phẩm', oninput: (event) => upd('skus', event.target.value.split(',').map((item) => item.trim()).filter(Boolean)) }))),
      h('label', { class: 'check check--wide' },
        h('input', { type: 'checkbox', checked: voucher.stackWithFlashSale !== false, onchange: (event) => upd('stackWithFlashSale', event.target.checked) }),
        h('span', {}, 'Áp dụng chung với hàng Flash Sale')),
      button('Xoá voucher', () => { const cur = current(); set({ ...cur, vouchers: cur.vouchers.filter((_, j) => j !== index) }, true); }, 'link link--danger'));
  };
  return h('div', { class: 'content-block' }, h('h3', {}, 'Ưu đãi'),
    aiImportBar('offers'),
    h('div', { class: 'rows' }, (data.vouchers || []).map(row)),
    button('Thêm voucher', () => { const cur = current(); set({ ...cur, vouchers: [...(cur.vouchers || []), { id: newId('vc'), code: '', type: 'percent', value: 10, maxDiscount: null, min: 0, title: '', description: '', validDays: 30, categories: [], skus: [], stackWithFlashSale: true }] }, true); }, 'btn btn--small'));
}

function newsEditor() {
  const current = () => mini.data.news || { illustrative: true, categories: [], articles: [] };
  const data = current();
  const set = (next, redraw = false) => { dataChange('news', next); if (redraw) renderMiniContent(); };
  const products = mini.data.products?.products || [];
  const row = (article, index) => {
    const upd = (key, value) => {
      const cur = current();
      const next = [...cur.articles];
      next[index] = { ...next[index], [key]: value };
      set({ ...cur, articles: next });
    };
    const cats = [...(data.categories || [])];
    if (article.category && !cats.includes(article.category)) cats.push(article.category);
    return h('div', { class: 'content-row' },
      h('label', { class: 'field' }, 'Tiêu đề', h('input', { value: article.title || '', maxLength: 160, oninput: (event) => upd('title', event.target.value) })),
      h('div', { class: 'pair' },
        h('label', { class: 'field' }, 'Nhóm tin', h('select', { onchange: (event) => upd('category', event.target.value) }, cats.map((name) => h('option', { value: name, selected: name === article.category }, name)))),
        h('label', { class: 'field' }, 'Ngày', h('input', { value: article.date || '', maxLength: 10, placeholder: 'dd/mm/yyyy', oninput: (event) => upd('date', event.target.value) }))),
      h('label', { class: 'field' }, 'Gắn với sản phẩm (không bắt buộc)', h('select', { onchange: (event) => upd('product', event.target.value || undefined) },
        h('option', { value: '', selected: !article.product }, '— Không gắn —'), ...products.map((item) => h('option', { value: item.id, selected: item.id === article.product }, item.name || item.id)))),
      h('label', { class: 'field' }, 'Nội dung (mỗi đoạn cách nhau một dòng trống)', h('textarea', { rows: 5, value: (article.body || []).join('\n\n'), oninput: (event) => upd('body', event.target.value.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean)) })),
      dataImageField('news', article),
      button('Xoá bài viết', () => { const cur = current(); set({ ...cur, articles: cur.articles.filter((_, j) => j !== index) }, true); }, 'link link--danger'));
  };
  return h('div', { class: 'content-block' }, h('h3', {}, 'Tin tức'),
    aiImportBar('news'),
    h('label', { class: 'field' }, 'Nhóm tin (cách nhau bằng dấu phẩy)', h('input', { value: (data.categories || []).join(', '), oninput: (event) => { const cur = current(); set({ ...cur, categories: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) }); } })),
    h('div', { class: 'rows' }, (data.articles || []).map(row)),
    button('Thêm bài viết', () => { const cur = current(); set({ ...cur, articles: [...(cur.articles || []), { id: newId('bai'), title: '', category: cur.categories?.[0] || '', date: '', body: [] }] }, true); }, 'btn btn--small'));
}

const OA_BUILTIN_DEFAULTS = {
  news: { title: 'Bài viết mới từ {brand}', text: 'Xin chào {ten_khach},\n{brand} vừa đăng bài viết mới dành cho bạn. Mời bạn xem ngay trên Mini App.', fields: [], ctaLabel: 'Đọc bài viết', target: 'news' },
  order: { title: 'Xác nhận đơn hàng mới', text: 'Xin chào {ten_khach},\nCảm ơn bạn đã đặt hàng tại {brand}. Đơn hàng của bạn đang được tiếp nhận.', fields: [{ label: 'Mã đơn', value: '#DH001' }, { label: 'Trạng thái', value: 'Chờ thanh toán' }], ctaLabel: 'Xem chi tiết đơn hàng', target: 'checkout' },
  paid: { title: 'Xác nhận đã thanh toán', text: 'Xin chào {ten_khach},\n{brand} đã nhận được thanh toán cho đơn hàng của bạn và đang chuẩn bị hàng.', fields: [{ label: 'Mã đơn', value: '#DH001' }, { label: 'Trạng thái', value: 'Đang xử lý' }], ctaLabel: 'Xem chi tiết đơn hàng', target: 'checkout' },
  shipped: { title: 'Đơn hàng đang được giao', text: 'Xin chào {ten_khach},\nĐơn hàng của bạn đã bàn giao cho đơn vị vận chuyển. Bạn chú ý điện thoại nhận hàng nhé.', fields: [{ label: 'Mã đơn', value: '#DH001' }, { label: 'Trạng thái', value: 'Đang giao' }], ctaLabel: 'Theo dõi đơn hàng', target: 'checkout' },
  thanks: { title: 'Cảm ơn bạn đã mua hàng', text: 'Xin chào {ten_khach},\nCảm ơn bạn đã tin tưởng và mua sắm tại {brand}. Hẹn gặp lại bạn ở lần mua tiếp theo.', fields: [], ctaLabel: 'Khám phá thêm', target: 'products' },
  voucher: { title: 'Tặng bạn mã ưu đãi mới', text: 'Xin chào {ten_khach},\n{brand} gửi tặng bạn một ưu đãi riêng. Bấm vào nút bên dưới để lưu và sử dụng ngay.', fields: [{ label: 'Hạn dùng', value: '30 ngày' }], ctaLabel: 'Xem mã ưu đãi', target: 'offers' },
  'flash-sale': { title: 'Flash Sale đang diễn ra', text: 'Xin chào {ten_khach},\n{brand} đang có chương trình giảm giá số lượng có hạn. Xem ngay kẻo lỡ nhé.', fields: [], ctaLabel: 'Xem Flash Sale', target: 'flash-sale' },
  points: { title: 'Bạn vừa được cộng điểm', text: 'Xin chào {ten_khach},\nĐiểm thưởng từ giao dịch gần nhất đã được cộng vào tài khoản thành viên của bạn.', fields: [{ label: 'Điểm cộng', value: '+50 điểm' }], ctaLabel: 'Xem lịch sử tích điểm', target: 'points' },
  tier: { title: 'Chúc mừng bạn lên hạng thành viên', text: 'Xin chào {ten_khach},\nChúc mừng bạn đã đạt hạng thành viên mới tại {brand} kèm nhiều quyền lợi ưu tiên.', fields: [], ctaLabel: 'Xem quyền lợi hạng', target: 'tiers' },
  booking: { title: 'Xác nhận lịch hẹn', text: 'Xin chào {ten_khach},\nLịch hẹn của bạn tại {brand} đã được xác nhận. Hẹn gặp bạn đúng giờ nhé.', fields: [{ label: 'Trạng thái', value: 'Đã xác nhận' }], ctaLabel: 'Xem lịch hẹn', target: 'booking' }
};

function zaloOaEditor() {
  const current = () => mini.data['zalo-oa'] || { name: mini.client.brand.name, welcome: '', reply: '', messages: [], hiddenMessages: [] };
  const data = current();
  const set = (next, redraw = false) => { dataChange('zalo-oa', next); if (redraw) renderMiniContent(); };
  const on = activeFeatures();
  const activeList = mini.features.filter((f) => on.has(f.id) && f.id !== 'zalo-oa');
  const builtIns = activeList.flatMap((f) => (f.oaSubs || []).map((sub) => ({ ...sub, featureId: f.id, featureName: f.name })));
  const builtInIds = new Set(builtIns.map((item) => item.id));
  const hiddenSet = new Set(Array.isArray(data.hiddenMessages) ? data.hiddenMessages : []);
  const allMsgs = Array.isArray(data.messages) ? data.messages : [];
  const customOnly = allMsgs.filter((msg) => msg && !builtInIds.has(msg.id));

  const uploadCover = (msg) => {
    const send = attempt(async (payload) => { await miniReady(); await api('mini-data-image', { slug: mini.slug, id: 'zalo-oa', itemId: msg.id, ...payload }); await miniReload(true); });
    const pick = async (file) => { if (file) await send(await compressImageFile(file, { maxWidth: 1200, aspect16x9: true })); };
    const box = h('label', { class: 'logo logo--data' },
      h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp,image/svg+xml', onchange: (event) => { pick(event.target.files[0]); event.target.value = ''; } }),
      h('span', {}, msg.cover ? h('img', { src: `/mini/${mini.slug}/${msg.cover}`, alt: '' }) : 'Chọn ảnh bìa mẫu tin (tùy chọn)'));
    return h('div', { class: 'field' }, 'Ảnh bìa (tùy chọn)', box, msg.cover && button('Bỏ ảnh', () => send({ data: null }), 'link'));
  };

  const msgForm = (msg, { isBuiltin = false } = {}) => {
    const upd = (key, value) => {
      const cur = current();
      const list = [...(cur.messages || [])];
      const idx = list.findIndex((m) => m && m.id === msg.id);
      if (idx < 0) return;
      list[idx] = { ...list[idx], [key]: value };
      set({ ...cur, messages: list });
    };
    const fieldsText = (msg.fields || []).map((f) => `${f.label || ''}: ${f.value || ''}`).join('\n');
    return h('div', { class: isBuiltin ? 'oa-builtin-form' : 'content-row' },
      h('div', { class: 'pair' },
        h('label', { class: 'field' }, 'Tên mẫu tin (hiện ở danh sách demo)', h('input', { value: msg.name || '', maxLength: 80, placeholder: 'VD: Tặng ưu đãi riêng', oninput: (event) => upd('name', event.target.value) })),
        h('label', { class: 'field' }, 'Tính năng liên kết khi bấm CTA',
          h('select', { onchange: (event) => upd('target', event.target.value) },
            h('option', { value: '', selected: !msg.target }, '— Chỉ mở Trang chủ —'),
            ...activeList.map((f) => h('option', { value: f.id, selected: msg.target === f.id }, f.name))))),
      h('div', { class: 'pair' },
        h('label', { class: 'field' }, 'Tiêu đề tin nhắn', h('input', { value: msg.title || '', maxLength: 140, placeholder: 'VD: Quà tặng dành riêng cho bạn', oninput: (event) => upd('title', event.target.value) })),
        h('label', { class: 'field' }, 'Chữ trên nút CTA', h('input', { value: msg.ctaLabel || '', maxLength: 40, placeholder: 'VD: Nhận ưu đãi ngay', oninput: (event) => upd('ctaLabel', event.target.value) }))),
      h('label', { class: 'field' }, 'Nội dung tin nhắn (gõ {ten_khach} để tự điền Minh Anh)',
        h('textarea', { rows: 3, value: msg.text || '', placeholder: 'Xin chào {ten_khach}, bạn nhận được một ưu đãi đặc biệt...', oninput: (event) => upd('text', event.target.value) })),
      h('label', { class: 'field' }, 'Bảng thông tin ngắn (tùy chọn, mỗi dòng dạng Nhãn: Giá trị)',
        h('textarea', { rows: 2, value: fieldsText, placeholder: 'Mã ưu đãi: WELCOME10\nHạn dùng: 30 ngày', oninput: (event) => {
          const parsed = event.target.value.split('\n').map((line) => {
            const at = line.indexOf(':');
            return at < 0 ? null : { label: line.slice(0, at).trim(), value: line.slice(at + 1).trim() };
          }).filter((item) => item && (item.label || item.value));
          upd('fields', parsed);
        } })),
      uploadCover(msg),
      !isBuiltin && button('Xoá mẫu tin', () => { const cur = current(); set({ ...cur, messages: (cur.messages || []).filter((m) => m && m.id !== msg.id) }, true); }, 'link link--danger'));
  };

  const toggleHide = (oaId) => {
    const cur = current();
    const list = new Set(Array.isArray(cur.hiddenMessages) ? cur.hiddenMessages : []);
    if (list.has(oaId)) list.delete(oaId);
    else list.add(oaId);
    set({ ...cur, hiddenMessages: [...list] }, true);
  };

  const customizeBuiltIn = (item) => {
    const cur = current();
    const existing = (cur.messages || []).find((m) => m && m.id === item.id);
    if (existing) return;
    const preset = OA_BUILTIN_DEFAULTS[item.id] || { title: item.name, text: 'Xin chào {ten_khach},\n{brand} gửi đến bạn thông báo mới.', fields: [], ctaLabel: 'Xem ngay', target: item.featureId };
    const nextHidden = (cur.hiddenMessages || []).filter((x) => x !== item.id);
    set({
      ...cur,
      hiddenMessages: nextHidden,
      messages: [...(cur.messages || []), { id: item.id, name: item.name, target: preset.target || item.featureId, title: preset.title, text: preset.text, fields: (preset.fields || []).map((f) => ({ ...f })), ctaLabel: preset.ctaLabel || 'Xem ngay' }]
    }, true);
  };

  const resetBuiltIn = (oaId) => {
    const cur = current();
    set({ ...cur, messages: (cur.messages || []).filter((m) => m && m.id !== oaId) }, true);
  };

  const builtInRow = (item) => {
    const override = allMsgs.find((m) => m && m.id === item.id);
    const isHidden = hiddenSet.has(item.id);
    const statusBadge = isHidden ? badge('Đang ẩn', 'wait') : (override ? badge('Đã tùy chỉnh', 'ok') : badge('Mặc định', 'new'));
    return h('div', { class: `oa-builtin-card${isHidden ? ' is-hidden' : ''}` },
      h('div', { class: 'oa-builtin-head' },
        h('div', { class: 'oa-builtin-info' },
          h('div', { class: 'oa-builtin-title' }, h('strong', {}, override?.name || item.name), badge(item.featureName), statusBadge),
          item.intro && h('p', { class: 'muted' }, item.intro)),
        h('div', { class: 'oa-builtin-actions' },
          !isHidden && !override && button('Tùy chỉnh', () => customizeBuiltIn(item), 'btn btn--small'),
          override && button('Khôi phục mặc định', () => resetBuiltIn(item.id), 'link'),
          button(isHidden ? 'Hiện lại' : 'Ẩn', () => toggleHide(item.id), 'link'))),
      !isHidden && override && msgForm(override, { isBuiltin: true }));
  };

  return h('div', { class: 'content-block' },
    h('h3', {}, 'Thông tin Zalo OA'),
    h('label', { class: 'field' }, 'Tên Zalo OA', h('input', { value: data.name || '', maxLength: 120, oninput: (event) => set({ ...current(), name: event.target.value }) })),
    h('label', { class: 'field' }, 'Lời chào mừng khi mở chat', h('textarea', { rows: 2, value: data.welcome || '', oninput: (event) => set({ ...current(), welcome: event.target.value }) })),
    h('label', { class: 'field' }, 'Câu phản hồi mẫu khi khách nhắn thử', h('textarea', { rows: 2, value: data.reply || '', oninput: (event) => set({ ...current(), reply: event.target.value }) })),
    h('h3', { style: 'margin-top:16px' }, `Mẫu tin nhắn có sẵn theo tính năng đang bật (${builtIns.length})`),
    builtIns.length
      ? h('div', { class: 'oa-builtin-list' }, ...builtIns.map(builtInRow))
      : h('p', { class: 'muted' }, 'Chưa có tính năng nào tạo mẫu tin OA mặc định (vd: Tin tức, Thanh toán, Ưu đãi, Tích điểm, Đặt lịch...).'),
    h('h3', { style: 'margin-top:16px' }, `Mẫu tin nhắn OA tự thêm (${customOnly.length})`),
    h('p', { class: 'muted' }, 'Thêm mẫu tin riêng (vd: mời chơi game, gửi ưu đãi riêng) có nút CTA nhảy thẳng vào tính năng.'),
    h('div', { class: 'rows' }, customOnly.map((msg) => msgForm(msg, { isBuiltin: false }))),
    button('+ Thêm mẫu tin OA', () => {
      const cur = current();
      const firstTarget = activeList.find((f) => f.id === 'offers')?.id || activeList[0]?.id || '';
      set({ ...cur, messages: [...(cur.messages || []), { id: newId('oa'), name: 'Mẫu tin ưu đãi mới', target: firstTarget, title: 'Ưu đãi dành riêng cho bạn', text: 'Xin chào {ten_khach},\n{brand} gửi tặng bạn ưu đãi đặc biệt ngay hôm nay.', fields: [], ctaLabel: 'Xem ngay' }] }, true);
    }, 'btn btn--small'));
}

// Mỗi tính năng có nội dung riêng mở trong popup, thay vì vẽ nối tiếp nhau trên trang dài.
const CONTENT_EDITORS = { products: productsEditor, 'flash-sale': flashSaleEditor, offers: offersEditor, news: newsEditor, 'zalo-oa': zaloOaEditor };
let contentOpenId = null;
function openMiniContent(id) {
  contentOpenId = id;
  renderMiniContent();
}
function renderMiniContent() {
  if (!mini || !contentOpenId) return;
  const dialog = $('mini-content-sheet');
  if (!activeFeatures().has(contentOpenId)) { contentOpenId = null; dialog.close(); return; }
  const active = document.activeElement;
  if (dialog.contains(active) && /^(INPUT|TEXTAREA)$/.test(active.tagName) && active.type !== 'checkbox') return; // Đang gõ thì không vẽ lại, tránh mất focus.
  const prevScroll = dialog.querySelector('.sheet__scroll')?.scrollTop || 0;
  openSheet(dialog, featureOf(contentOpenId).name, h('div', { class: 'sheet__scroll' }, (featureOf(contentOpenId).dataSchema ? genericFeatureEditor(contentOpenId) : CONTENT_EDITORS[contentOpenId]())));
  const nextScroll = dialog.querySelector('.sheet__scroll');
  if (nextScroll && prevScroll) nextScroll.scrollTop = prevScroll;
  dialog.onclose = () => { contentOpenId = null; };
}

/* ---------- HAI ĐƯỜNG RA ---------- */
function renderMiniFoot() {
  if (!mini) return;
  const { exported, library } = mini, issues = miniIssues.length ? miniIssues : mini.errors;
  $('mini-foot').replaceChildren(...[
    miniError ? h('div', { class: 'issue' }, `Chưa lưu được: ${miniError}`) : h('p', { class: 'tagline' }, (miniDraft || Object.keys(dataDraft).length) ? 'Đang lưu…' : `Đã tự lưu ${when(mini.updatedAt)}`,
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
