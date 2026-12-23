// LÕI SAB: điều phối màn hình, nút bấm, sổ chung. Không chứa nội dung riêng của khách hay của tính năng nào.
// Lúc tạo gói, CLIENT, DATA, MANIFESTS, THEME và ICONS được nhúng sẵn phía trên.
const FEATURES = new Map();
let S; // Trạng thái của lượt bấm hiện tại, khung truyền vào.

const esc = (value) => String(value ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const number = (value) => Math.round(value).toLocaleString('vi-VN');
const money = (value) => `${number(value)}đ`;
const icon = (name, size = 22, stroke = 1.8) => `<svg aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(ICONS, name) ? ICONS[name] : ICONS.info}</svg>`;

// Thuộc tính của nút: act('offers:claim', 'v1'), act('do:contact.ask', {...}), act('core:back').
const act = (action, value) => `data-action="${esc(action)}"${value === undefined ? '' : ` data-value="${esc(JSON.stringify(value))}"`}`;
const brandMark = (className = '') => CLIENT.brand.logo
  ? `<img class="${className}" src="${esc(CLIENT.brand.logo)}" alt="${esc(CLIENT.brand.name)}">`
  : `<span class="${className} mark" aria-hidden="true">${esc((CLIENT.brand.shortName || CLIENT.brand.name)[0])}</span>`;

const clock = (end) => { const left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); return [left / 3600, left % 3600 / 60, left % 60].map((part) => String(Math.floor(part)).padStart(2, '0')).join(':'); };

const ui = {
  esc, number, money, icon, act, brandMark,
  chevron: () => icon('chev', 20, 1.6),
  demoTag: () => '<span class="demo-tag">MINH HỌA</span>',
  row: ({ icon: name, label, right = '', action, value }) => `<button type="button" class="mrow" ${act(action, value)}><span class="mi">${icon(name, 24, 1.4)}</span><span class="lb">${esc(label)}</span>${right ? `<span class="rt">${esc(right)}</span>` : ''}${ui.chevron()}</button>`,
  empty: ({ icon: name, title, text, button = '' }) => `<div class="center">${icon(name, 48, 1.2)}<h2>${esc(title)}</h2><p>${esc(text)}</p>${button}</div>`,
  // Đồng hồ đếm ngược, lõi tự cập nhật mỗi giây và vẽ lại màn hình khi hết giờ.
  countdown: (end) => `<b class="count" data-countdown="${end}">${clock(end)}</b>`,
  sheetHead: (title) => `<div class="sh-head"><button type="button" class="x" ${act('core:close')} aria-label="Đóng">${icon('x', 24, 1.6)}</button><b>${esc(title)}</b></div>`,
  // Hình mã QR minh họa, không quét được.
  qr(text) {
    let seed = [...text].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 233280, 11), dots = '';
    const random = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const corner = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" rx="1.6" fill="#111"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" rx="1" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx=".7" fill="#111"/>`;
    for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) {
      if ((x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16) || (x > 8 && x < 16 && y > 9 && y < 15)) continue;
      if (random() < .48) dots += `<circle cx="${x + .5}" cy="${y + .5}" r=".43" fill="#111"/>`;
    }
    return `<div class="qrbox"><svg aria-hidden="true" viewBox="0 0 25 25" width="176" height="176">${dots}${corner(0, 0)}${corner(18, 0)}${corner(0, 18)}</svg>${brandMark('ql')}</div>`;
  }
};

// ---- Nối các tính năng với nhau ----
const enabled = () => [...FEATURES].map(([id, feature]) => ({ id, ...feature }));

// Ai nhận việc này? Tính năng trước, lõi sau. Không có ai thì nút không hiện.
function handlerOf(intent) {
  const owner = enabled().find((feature) => feature.handles?.[intent]);
  return owner ? owner.handles[intent] : CORE.handles[intent]?.();
}

const SAB = {
  ui, client: CLIENT, theme: THEME,
  feature(id, definition) { FEATURES.set(id, definition); },
  data: (id) => DATA[id],
  option: (id, name) => CLIENT.options?.[id]?.[name] ?? MANIFESTS[id]?.options?.[name]?.default,

  // Sổ chung (mọi tính năng đọc được) và ngăn riêng của từng tính năng.
  get shared() { return S.shared; },
  my: (id) => S.features[id],
  get form() { return S.form; },
  get params() { return S.nav.params; },

  can: (intent) => Boolean(handlerOf(intent)),
  do(intent, payload) { handlerOf(intent)?.(payload); },
  emit(event, payload) { for (const feature of enabled()) feature.listens?.[event]?.(payload); },
  // Đọc dữ liệu tính năng khác mở ra, ví dụ SAB.read('product', id). Tính năng đó tắt thì trả về undefined.
  read: (name, key) => enabled().find((feature) => feature.provides?.[name])?.provides[name](key),
  slot: (name, payload) => [...enabled(), { ...CORE, id: 'core' }]
    .flatMap((feature) => { const part = feature.slots?.[name]?.(payload); return part ? [{ owner: feature.id, ...part }] : []; })
    .sort((a, b) => (a.order ?? 50) - (b.order ?? 50)),

  // Điều hướng.
  go(screen, params = {}) {
    S.nav.stack.push({ screen: S.nav.screen, params: S.nav.params });
    Object.assign(S.nav, { screen, params, sheet: null, overlay: null });
  },
  root(screen, params = {}) { S.nav = { screen, params, stack: [], sheet: null, overlay: null }; },
  back() {
    const previous = S.nav.stack.pop() || { screen: 'home', params: {} };
    Object.assign(S.nav, previous, { sheet: null, overlay: null });
  },
  sheet(name, params = {}) { S.nav.overlay = null; S.nav.sheet = { name, params }; },
  overlay(name, params = {}) { S.nav.sheet = null; S.nav.overlay = { name, params }; },
  close() { S.nav.sheet = null; S.nav.overlay = null; S.resume = null; },
  toast(text) { S.toast = text; },

  // Khách chưa đăng ký: mở bảng đăng ký, xong thì làm tiếp việc đang dở.
  // invite: mời quan tâm OA trước rồi mới tới bảng đăng ký, nếu đang bật Zalo OA.
  needMember(action, value, { invite = true, goAccountOnRegister = false } = {}) {
    if (S.shared.member) return false;
    S.resume = action ? { action, value } : null;
    if (invite && SAB.can('oa.invite')) SAB.do('oa.invite', { goAccountOnRegister });
    else {
      if (goAccountOnRegister) SAB.root('account');
      SAB.sheet('register');
    }
    return true;
  }
};

const find = (kind, name) => [CORE, ...FEATURES.values()].find((feature) => feature[kind]?.[name])?.[kind][name];

function dispatch(action, value) {
  const split = action.indexOf(':'), owner = action.slice(0, split), name = action.slice(split + 1);
  if (owner === 'do') return SAB.do(name, value);
  const handler = (owner === 'core' ? CORE : FEATURES.get(owner))?.actions?.[name];
  if (!handler) throw new Error(`Nút không có nơi xử lý: ${action}`);
  handler(value);
}

// ---- Danh sách tính năng và cột mô tả bên ngoài điện thoại ----
const fillBrand = (text) => text.replaceAll('{brand}', CLIENT.brand.name);
function panelOf(id, manifest) {
  const has = (entry) => [].concat(entry.when || []).every((need) => FEATURES.has(need));
  const texts = ({ intro, purpose, steps }) => ({ intro: fillBrand(intro), purpose: fillBrand(purpose), steps: fillBrand(steps) });
  const rawBase = [...(manifest.panel.subs || []), ...enabled().flatMap((feature) => MANIFESTS[feature.id].panel.subsFor?.[id] || [])].filter(has);
  if (id === 'zalo-oa') {
    const oaData = DATA['zalo-oa'] || {};
    const hidden = new Set(Array.isArray(oaData.hiddenMessages) ? oaData.hiddenMessages : []);
    const customList = Array.isArray(oaData.messages) ? oaData.messages.filter((msg) => msg && msg.id) : [];
    const overrideById = new Map(customList.map((msg) => [msg.id, msg]));
    const baseOaIds = new Set();
    const baseSubs = [];
    for (const sub of rawBase) {
      const oaId = String(sub.id || '').replace(/^msg-/, '');
      baseOaIds.add(oaId);
      if (hidden.has(oaId)) continue;
      const custom = overrideById.get(oaId);
      baseSubs.push({
        id: sub.id,
        icon: sub.icon || manifest.icon,
        name: custom?.name || sub.name,
        ...texts(sub)
      });
    }
    const customSubs = customList.filter((msg) => !baseOaIds.has(msg.id)).map((msg) => ({
      id: `oa-msg:${msg.id}`, icon: 'chat', name: msg.name || msg.title || 'Mẫu tin OA',
      intro: fillBrand(`Mẫu tin nhắn Zalo OA của {brand}: ${msg.title || msg.name || ''}.`),
      purpose: 'Minh họa tin nhắn chăm sóc khách hàng qua Zalo OA có nút bấm nhảy thẳng vào tính năng trên Mini App.',
      steps: 'Xem nội dung tin nhắn và bấm nút hành động để nhảy vào tính năng liên kết.'
    }));
    return {
      id, icon: manifest.icon, name: CLIENT.options?.[id]?.label || manifest.name, short: manifest.name, ...texts(manifest.panel),
      subs: [...baseSubs, ...customSubs]
    };
  }
  const baseSubs = rawBase.map((sub) => ({ id: sub.id, icon: sub.icon || manifest.icon, name: sub.name, ...texts(sub) }));
  return {
    id, icon: manifest.icon, name: CLIENT.options?.[id]?.label || manifest.name, short: manifest.name, ...texts(manifest.panel),
    subs: baseSubs
  };
}

// Mở từ danh sách bên ngoài điện thoại.
function open(id) {
  SAB.root('home');
  S.toast = ''; S.resume = null; S.form = {};
  if (typeof id === 'string' && id.startsWith('oa-msg:')) return SAB.do('oa.show', id.slice(7));
  const opener = find('open', id);
  if (opener) opener();
  else if (find('screens', id)) SAB.root(id);
}

function initial() {
  S = { message: '', toast: '', form: {}, resume: null, acted: false,
    nav: { screen: 'home', params: {}, stack: [], sheet: null, overlay: null },
    shared: { member: null, orders: [], pointEntries: [], bookings: [], usedVouchers: [], oaFollowed: false },
    features: {} };
  for (const feature of enabled()) S.features[feature.id] = feature.initial ? feature.initial() : {};
  return S;
}

// ---- Vẽ màn hình ----
function header(view, isRoot) {
  const extra = SAB.slot('header.action').map((part) => part.html).join('');
  if (view.profile) return `<header class="top"><div class="hrow home">${view.profile}${extra}</div></header>`;
  const left = isRoot ? `<button type="button" class="hbtn" ${act('core:home')} aria-label="Trang chủ">${icon('home')}</button>`
    : `<button type="button" class="hbtn" ${act('core:back')} aria-label="Quay lại">${icon('back', 22)}</button>`;
  return `<header class="top"><div class="hrow">${left}<span class="t">${esc(view.title)}</span>${extra}</div></header>`;
}

// Trang chủ đầu, Tài khoản cuối, giữa tối đa 3 tính năng đang bật.
const HOME_TAB = { icon: 'home', label: 'Trang chủ', screen: 'home', action: 'core:home' };
const ACCOUNT_TAB = { icon: 'user', label: 'Tài khoản', screen: 'account', action: 'core:account' };
// Tính năng không khai báo ô tab thì dùng lối tắt của nó (giống lối tắt trang chủ).
function asTab(id) {
  if (!FEATURES.has(id)) return null;
  const part = SAB.slot('home.shortcut').find((p) => p.owner === id);
  if (part) return { icon: part.icon, label: part.label, screen: id, action: part.action, value: part.value };
  return { icon: MANIFESTS[id]?.icon || 'grid', label: MANIFESTS[id]?.name || id, screen: id, action: 'core:openFeature', value: id };
}
function tabs() {
  // Dạng mới: CLIENT.tabs là cả 5 nút theo thứ tự, kể cả 'home' và 'account' (đổi được, bỏ trống được).
  if (Array.isArray(CLIENT.tabs) && (CLIENT.tabs.length >= 5 || CLIENT.tabs.some((id) => id === 'home' || id === 'account'))) {
    const parts = SAB.slot('tab');
    const list = [];
    for (const id of CLIENT.tabs) {
      const tab = id === 'home' ? HOME_TAB : id === 'account' ? ACCOUNT_TAB : parts.find((part) => part.owner === id) || asTab(id);
      if (tab && !list.includes(tab)) list.push(tab);
    }
    return list.slice(0, 5);
  }
  const order = CLIENT.tabs || ['products', 'cart', 'booking', 'offers', 'news'];
  const rank = (part) => { const index = order.indexOf(part.owner); return index < 0 ? order.length : index; };
  const middle = SAB.slot('tab').filter((part) => !CLIENT.tabs || order.includes(part.owner)).sort((a, b) => rank(a) - rank(b)).slice(0, 3);
  return [HOME_TAB, ...middle, ACCOUNT_TAB];
}
function tabBar() {
  const list = tabs();
  if (!list.length || S.nav.stack.length || (S.nav.screen !== 'home' && !list.some((tab) => tab.screen === S.nav.screen))) return '';
  const current = list.find((tab) => tab.sheet && tab.sheet === S.nav.sheet?.name) || list.find((tab) => tab.screen === S.nav.screen);
  // Đủ 5 nút thì nút giữa nổi lên, to hơn các nút còn lại.
  const button = (tab, index) => {
    const main = list.length === 5 && index === 2;
    return `<button type="button"${main ? ' class="main"' : ''} ${act(tab.action, tab.value)}${tab === current ? ' aria-current="page"' : ''}>${main ? `<i class="mic">${icon(tab.icon, 26, 1.7)}</i>` : icon(tab.icon, 18)}<span>${esc(tab.label)}</span></button>`;
  };
  return `<nav class="tabs" style="--count:${list.length}" aria-label="Điều hướng">${list.map(button).join('')}</nav>`;
}

let drawn = 0;
function render(id, state) {
  S = state;
  const before = S.acted;
  S.acted = false;
  if (!before) open(id);
  const { nav } = S;
  const view = find('screens', nav.screen)(nav.params);
  const top = header(view, !nav.stack.length);
  const sheet = nav.sheet && find('sheets', nav.sheet.name)(nav.sheet.params);
  const overlay = nav.overlay && find('overlays', nav.overlay.name)(nav.overlay.params);
  const still = (kind) => (before && before[kind] === nav[kind]?.name ? ' still' : '');
  const key = `${nav.screen}:${JSON.stringify(nav.params)}`;
  const view_id = ++drawn;
  mount(view_id, before?.scroll || {});
  const pinned = !view.profile || nav.screen !== 'home'; // Đầu trang của Trang chủ cuộn theo nội dung.
  return `<div class="sab" data-view="${view_id}">${pinned ? top : ''}<div class="body" data-scroll="${esc(key)}">${pinned ? '' : top}${view.body}</div>`
    + (view.footer ? `<div class="foot ${view.footerClass || ''}">${view.footer}</div>` : '') + tabBar()
    + (sheet ? `<div class="lay${still('sheet')}"><button type="button" class="mask" ${act('core:close')} aria-label="Đóng"></button><div class="sheet" data-scroll="sheet:${esc(nav.sheet.name)}">${sheet}</div></div>` : '')
    + (overlay ? `<div class="lay${still('overlay')}">${overlay}</div>` : '')
    + (S.toast ? `<div class="toast" role="status">${esc(S.toast)}</div>` : '') + '</div>';
}

function mount(id, scroll) {
  if (typeof document === 'undefined') return;
  queueMicrotask(() => {
    for (const box of document.querySelectorAll(`[data-view="${id}"] [data-scroll]`)) box.scrollTop = scroll[box.dataset.scroll] || 0;
    document.querySelector(`[data-view="${id}"] .toast`)?.addEventListener('animationend', (event) => event.target.remove(), { once: true });
    const root = document.querySelector(`[data-view="${id}"]`), state = S;
    if (!root) return;
    // Tự lướt banner mỗi 3 giây + hỗ trợ vuốt ngang & bấm chấm.
    const carousel = root.querySelector('.bnr-carousel');
    if (carousel) {
      const track = carousel.querySelector('.bnr-track');
      const dots = [...carousel.querySelectorAll('.bnr-dots button')];
      const total = dots.length;
      let idx = 0, paused = false, startX = null;
      const show = (next) => {
        idx = ((next % total) + total) % total;
        if (track) track.style.transform = `translateX(-${idx * 100}%)`;
        dots.forEach((dot, i) => dot.classList.toggle('on', i === idx));
      };
      dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
      carousel.addEventListener('pointerdown', (e) => { startX = e.clientX; paused = true; });
      carousel.addEventListener('pointerup', (e) => {
        if (startX !== null) {
          const dx = e.clientX - startX;
          if (Math.abs(dx) > 36) show(dx < 0 ? idx + 1 : idx - 1);
        }
        startX = null; paused = false;
      });
      carousel.addEventListener('pointercancel', () => { startX = null; paused = false; });
      const reduceMotion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (total > 1 && !reduceMotion) {
        const bnrTimer = setInterval(() => {
          if (!root.isConnected) return clearInterval(bnrTimer);
          if (!paused) show(idx + 1);
        }, 3000);
      }
    }
    const count = root.querySelector('[data-countdown]');
    if (!count) return;
    const timer = setInterval(() => {
      if (!root.isConnected) return clearInterval(timer);
      const end = Number(count.dataset.countdown);
      for (const node of root.querySelectorAll('[data-countdown]')) node.textContent = clock(end);
      if (end > Date.now()) return;
      clearInterval(timer);
      state.acted = { sheet: state.nav.sheet?.name, overlay: state.nav.overlay?.name, scroll: scrollOf(root) };
      window.cnvMiniDemo.redraw?.();
    }, 1000);
  });
}

const scrollOf = (root) => Object.fromEntries([...(root?.querySelectorAll('[data-scroll]') || [])].map((box) => [box.dataset.scroll, box.scrollTop]));

function handle(button, state) {
  S = state;
  const { action, value } = button.dataset;
  if (!action) return;
  const root = button.closest('.sab');
  for (const input of root?.querySelectorAll('[data-bind]') || []) S.form[input.dataset.bind] = input.type === 'checkbox' ? input.checked : input.value;
  S.acted = { sheet: S.nav.sheet?.name, overlay: S.nav.overlay?.name, scroll: scrollOf(root) };
  S.toast = '';
  dispatch(action, value === undefined ? undefined : JSON.parse(value));
}

// Màn hình đang xem thuộc mục nào trong danh sách bên ngoài.
function where(state) {
  const name = state.nav.screen, layer = state.nav.sheet?.name || state.nav.overlay?.name;
  // Tính năng chỉ có lớp phủ, không có màn hình riêng, ví dụ Giỏ hàng.
  const owner = layer && enabled().find((feature) => !feature.screens && (feature.sheets?.[layer] || feature.overlays?.[layer]));
  if (owner) return owner.id;
  if (CORE.screens[name]) return name === 'account' || name === 'profile' ? 'account' : 'home';
  return enabled().find((feature) => feature.screens?.[name])?.id;
}
