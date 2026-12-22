// MÀN HÌNH CỦA LÕI: Trang chủ, Tài khoản, Chỉnh sửa thông tin, đăng ký thành viên, gọi hotline, trang trống.
function greeting(big) {
  const member = S.shared.member;
  if (!member) {
    return `<button type="button" class="hi${big ? ' acc' : ''}" ${act('core:register')}><span class="ava g">${icon('user', 22)}</span><span>${big ? '<small>Xin chào,</small><b>Guest</b>' : '<b>Xin chào, Guest</b>'}</span></button>`;
  }
  return `<div class="hi${big ? ' acc' : ''}"><span class="ava m">${esc(member.name[0])}</span><span><b>${big ? '' : 'Xin chào, '}${esc(member.name)}</b><small>${esc(member.phone)}</small></span></div>`;
}

function activeBanners() {
  if (Array.isArray(CLIENT.banners)) return CLIENT.banners.filter((b) => b && b.image).slice(0, 3);
  if (CLIENT.brand?.banner) return [{ image: CLIENT.brand.banner, alt: CLIENT.brand.bannerAlt || CLIENT.brand.name }];
  return [];
}

function renderBanners() {
  const list = activeBanners();
  if (!list.length) return '';
  const slide = (item, idx) => {
    const hasTarget = Boolean(item.target && FEATURES.has(item.target));
    const hasUrl = Boolean(!hasTarget && item.url && /^https?:\/\//i.test(item.url));
    const img = `<img src="${esc(item.image)}" alt="${esc(item.alt || CLIENT.brand.name)}">`;
    return (hasTarget || hasUrl)
      ? `<button type="button" class="bnr-slide" ${act('core:banner', idx)}>${img}</button>`
      : `<div class="bnr-slide">${img}</div>`;
  };
  const dots = list.length > 1 ? `<div class="bnr-dots" aria-label="Chọn banner">${list.map((_, i) => `<button type="button" class="${i === 0 ? 'on' : ''}" aria-label="Banner ${i + 1}"></button>`).join('')}</div>` : '';
  return `<div class="hero-wrap"><div class="bnr bnr-carousel"><div class="bnr-track">${list.map(slide).join('')}</div>${dots}</div></div>`;
}

const DEFAULT_SHORTCUT_ORDER = ['products', 'cart', 'news', 'zalo-oa'];
const SHORTCUT_FALLBACK_META = {
  'zalo-oa': { icon: 'support', label: 'Liên hệ' },
  products: { icon: 'grid', label: 'Sản phẩm' },
  cart: { icon: 'cart', label: 'Giỏ hàng' },
  news: { icon: 'news', label: 'Tin tức' },
  offers: { icon: 'ticket', label: 'Ưu đãi' },
  'flash-sale': { icon: 'flash', label: 'Flash Sale' },
  booking: { icon: 'clock', label: 'Đặt lịch' },
  checkout: { icon: 'clip', label: 'Đơn hàng' },
  points: { icon: 'coin', label: 'Tích điểm' },
  tiers: { icon: 'star', label: 'Hạng TV' },
  membership: { icon: 'member', label: 'Đăng ký' }
};

function shortcuts() {
  const all = SAB.slot('home.shortcut');
  const byOwner = (id) => {
    const slotPart = all.find((part) => part.owner === (id === 'account' ? 'core' : id));
    if (slotPart) return slotPart;
    if (id && id !== 'account' && FEATURES.has(id)) {
      const meta = SHORTCUT_FALLBACK_META[id] || {};
      const manifest = MANIFESTS[id] || {};
      return { owner: id, icon: meta.icon || manifest.icon || 'grid', label: meta.label || manifest.name || id, action: 'core:openFeature', value: id };
    }
    return null;
  };
  let list = [];
  if (Array.isArray(CLIENT.shortcuts) && CLIENT.shortcuts.length) {
    for (const entry of CLIENT.shortcuts) {
      const id = typeof entry === 'string' ? entry : entry?.id;
      const part = byOwner(id);
      if (!part) continue;
      const customLabel = typeof entry === 'object' && entry?.label ? String(entry.label).trim().slice(0, 14) : '';
      list.push(customLabel ? { ...part, label: customLabel } : part);
    }
  } else {
    const picked = new Set();
    for (const id of DEFAULT_SHORTCUT_ORDER) {
      const part = byOwner(id);
      if (part) { list.push(part); picked.add(part.owner); }
    }
    if (list.length < 4) {
      for (const part of all) {
        if (part.owner === 'core' || picked.has(part.owner)) continue;
        list.push(part); picked.add(part.owner);
        if (list.length >= 4) break;
      }
    }
  }
  list = list.slice(0, 8);
  if (!list.length) {
    const fallback = all.filter((part) => part.owner !== 'core').slice(0, 4);
    list = fallback.length ? fallback : all.slice(0, 1);
  }
  return `<div class="shortcuts" style="--count:${Math.min(4, list.length)}">${list.map((part) => `<button type="button" ${act(part.action, part.value)}><span class="sic">${icon(part.icon)}</span><span>${esc(part.label)}</span></button>`).join('')}</div>`;
}

function openFeatureById(id) {
  if (!FEATURES.has(id)) return;
  const feature = FEATURES.get(id);
  if (feature.open?.[id]) return feature.open[id]();
  const shortcut = SAB.slot('home.shortcut').find((part) => part.owner === id);
  if (shortcut) return dispatch(shortcut.action);
  if (feature.screens?.[id]) return SAB.root(id);
}

const GUEST_EXEMPT_BANNER_TARGETS = new Set(['products', 'news', 'flash-sale']);
const DEFAULT_ORDER_STATUSES = [['wait', 'Chờ thanh toán', 'boxclock'], ['process', 'Đang xử lý', 'handbox'], ['shipping', 'Đang giao', 'truck'], ['received', 'Đánh giá', 'star']];

const CORE = {
  handles: {
    // Tính năng chat (Zalo OA) nhận việc này trước; không có thì gọi hotline.
    'contact.ask': () => CLIENT.contact?.hotline ? (payload) => SAB.sheet('hotline', payload) : undefined,
    'core.openFeature': () => (id) => openFeatureById(id)
  },
  slots: {
    'home.shortcut': () => ({ icon: 'user', label: 'Tài khoản', action: 'core:account', order: 99 })
  },
  open: {
    guest() { S.shared.member = null; S.shared.oaFollowed = false; SAB.root('home'); SAB.needMember('core:account', undefined, { invite: true, goAccountOnRegister: true }); }
  },
  screens: {
    home() {
      const { brand } = CLIENT;
      const blocks = SAB.slot('home.block').map((part) => part.html).join('');
      const bannerHtml = renderBanners();
      return { title: brand.name, profile: greeting(), body: `${bannerHtml || '<div class="hero-strip"></div>'}${shortcuts()}${blocks}` };
    },
    account() {
      const guest = !S.shared.member;
      let summary;
      if (guest) {
        summary = `<button type="button" class="regc" ${act('core:register')}><span class="av">${icon('user', 24, 1.6)}</span><span class="t"><b>Đăng ký thành viên</b><small>Tích điểm đổi thưởng, mở rộng tiện ích</small></span>${ui.chevron()}</button>`;
      } else {
        const parts = SAB.slot('account.summary');
        const hasPointsSummary = parts.some((part) => part.owner === 'points');
        const hasOffersSummary = parts.some((part) => part.owner === 'offers');
        const items = [...parts];
        if (!hasPointsSummary) {
          items.push({ order: 10, html: `<button type="button" class="po-card" ${act('core:blank', { title: 'Hạng thành viên' })}><b>Thành viên</b>${icon('coin', 20, 1.6)}<strong>0</strong>${ui.chevron()}</button>` });
        }
        if (!hasOffersSummary) {
          items.push({ order: 30, html: `<button type="button" class="mrow" ${act('core:blank', { title: 'Ưu đãi' })}><span class="gi">${icon('gift', 20, 1.6)}</span><span class="lb">Ưu đãi</span>${ui.chevron()}</button>` });
        }
        summary = items.sort((a, b) => (a.order ?? 50) - (b.order ?? 50)).map((part) => part.html).join('');
      }

      const featureRows = SAB.slot('account.row');
      const hasCheckout = featureRows.some((part) => part.owner === 'checkout');
      const hasPoints = featureRows.some((part) => part.owner === 'points');
      const rows = [
        { icon: 'gear', label: 'Chỉnh sửa thông tin', action: 'core:profile', order: 0 },
        ...featureRows
      ];
      if (!hasCheckout) {
        rows.push({
          icon: 'clip', label: 'Đơn hàng', right: 'Xem tất cả', action: 'core:blank', value: { title: 'Đơn hàng' }, order: 10,
          after: `<div class="ck-status">${DEFAULT_ORDER_STATUSES.map(([, name, symbol]) => `<button type="button" ${act('core:blank', { title: 'Đơn hàng' })}>${icon(symbol, 34, 1.2)}<span>${name}</span></button>`).join('')}</div>`
        });
      }
      if (!hasPoints) {
        rows.push({ icon: 'clock', label: 'Lịch sử tích điểm', action: 'core:blank', value: { title: 'Lịch sử tích điểm' }, order: 20 });
      }
      if (!hasCheckout) {
        rows.push({ icon: 'book', label: 'Sổ địa chỉ', action: 'core:blank', value: { title: 'Sổ địa chỉ' }, order: 30 });
      }
      rows.sort((a, b) => (a.order ?? 50) - (b.order ?? 50));

      const oaBlock = guest ? SAB.slot('account.oa').map((part) => part.html).join('') : '';
      return { title: 'Tài khoản', profile: greeting(true), body: `<div class="hero-wrap acc"><div class="acc-card">${summary}</div></div>
        <div class="mlist">${rows.map((row) => ui.row(guest ? { ...row, action: 'core:register', value: undefined } : row) + (guest ? '' : row.after || '')).join('')}</div>
        ${oaBlock}
        <section class="qr"><p>Chia sẻ mã QR này để kết bạn nhanh chóng, bảo mật</p>${brandMark('lg')}<h3>${esc(CLIENT.brand.name)}</h3>${ui.qr(CLIENT.brand.name)}
        <div class="qra"><button type="button" ${act('core:qr', 'save')}>${icon('download', 20, 1.6)} Tải xuống</button><button type="button" ${act('core:qr', 'share')}>${icon('share', 20, 1.6)} Chia sẻ</button></div></section>
        <div class="pwr">POWERED BY CNV CDP</div>` };
    },
    profile() {
      const member = S.shared.member;
      const field = (label, name, type = 'text') => `<label>${label}<input type="${type}" data-bind="profile.${name}" value="${esc(member[name])}"></label>`;
      return { title: 'Chỉnh sửa thông tin', footer: `<button type="button" class="bigbtn" ${act('core:saveProfile')}>Lưu thông tin</button>`,
        body: `<div class="form">${field('Họ và tên', 'name')}<label>Số điện thoại<input value="${esc(member.phone)}" readonly></label>${field('Ngày sinh', 'birth', 'date')}
        <label>Giới tính<select data-bind="profile.gender">${['Nữ', 'Nam', 'Khác'].map((value) => `<option${member.gender === value ? ' selected' : ''}>${value}</option>`).join('')}</select></label>${field('Email', 'email', 'email')}</div>
        <p class="hint">Số điện thoại lấy từ Zalo, dùng để định danh khách hàng trên CNV CDP.</p>` };
    },
    blank({ title } = {}) {
      return { title: title || '', body: '<div class="blank-page"></div>' };
    }
  },
  sheets: {
    register() {
      const { name } = CLIENT.member, brand = esc(CLIENT.brand.name);
      return `<div class="grab"></div><div class="zsheet">${brandMark('lg')}<h3>Cho phép ${brand} nhận các thông tin của bạn</h3><p>${brand} cần truy cập các thông tin dưới đây từ tài khoản Zalo của bạn để phục vụ bạn trong quá trình sử dụng.</p>
        <div class="zrows"><div class="zrow"><span class="zi"><span class="zava">${esc(name[0])}</span></span><span class="m"><b>${esc(name)}</b><small>Tên, ảnh đại diện Zalo</small></span><span class="ztog on" aria-hidden="true"></span></div><div class="zrow"><span class="zi">${icon('phone', 24, 1.5)}</span><span class="m"><b>Số điện thoại liên kết với Zalo</b></span><span class="ztog on" aria-hidden="true"></span></div></div>
        <div class="zbtns"><button type="button" ${act('core:refuse')}>Từ chối</button><button type="button" class="p" ${act('core:accept')}>Cho phép</button></div></div>`;
    },
    hotline({ about: subject } = {}) {
      const { hotline } = CLIENT.contact;
      const unconfirmed = (CLIENT.needsConfirm || []).some((note) => note.startsWith('contact.hotline'));
      return `${ui.sheetHead('Liên hệ tư vấn')}<div class="call">${icon('phone', 40, 1.4)}<b>${esc(hotline)}</b>${unconfirmed ? ui.demoTag() : ''}<p>${subject ? `Bạn đang quan tâm: ${esc(subject)}` : `Nhân viên ${esc(CLIENT.brand.name)} sẵn sàng tư vấn cho bạn.`}</p><button type="button" class="bigbtn" ${act('core:call')}>Gọi ngay</button></div>`;
    }
  },
  actions: {
    home: () => SAB.root('home'),
    account: () => SAB.root('account'),
    openFeature: (id) => openFeatureById(id),
    back: () => SAB.back(),
    close: () => SAB.close(),
    blank(params) { SAB.go('blank', params || {}); },
    banner(index) {
      const item = activeBanners()[index];
      if (!item) return;
      if (item.target && FEATURES.has(item.target)) {
        if (!GUEST_EXEMPT_BANNER_TARGETS.has(item.target) && SAB.needMember('core:banner', index, { invite: true })) return;
        return openFeatureById(item.target);
      }
      if (item.url && /^https?:\/\//i.test(item.url)) {
        if (SAB.needMember('core:banner', index, { invite: true })) return;
        if (typeof window !== 'undefined') window.open(item.url, '_blank', 'noopener,noreferrer');
      }
    },
    register() { SAB.needMember('core:account', undefined, { invite: true, goAccountOnRegister: true }); },
    refuse() { SAB.close(); },
    accept() {
      const resume = S.resume;
      S.shared.member = { ...CLIENT.member };
      SAB.close();
      SAB.toast('Đăng ký thành viên thành công');
      SAB.emit('member.registered');
      if (resume) dispatch(resume.action, resume.value);
    },
    profile() { if (!SAB.needMember('core:profile')) SAB.go('profile'); },
    saveProfile() {
      const member = { ...S.shared.member };
      for (const name of ['name', 'birth', 'gender', 'email']) member[name] = String(S.form[`profile.${name}`] ?? '').trim();
      if (!member.name) return SAB.toast('Vui lòng nhập họ và tên');
      S.shared.member = member;
      SAB.back();
      SAB.toast('Đã lưu thông tin');
    },
    qr: (kind) => SAB.toast(kind === 'save' ? 'Đã tải mã QR về máy (mô phỏng)' : 'Mở chia sẻ mã QR qua Zalo (mô phỏng)'),
    call() { SAB.close(); SAB.toast(`Đang gọi ${CLIENT.contact.hotline} (mô phỏng)`); }
  }
};

const CORE_PANEL = {
  home: { name: 'Trang chủ', icon: 'home', panel: { intro: 'Màn hình đầu tiên khi khách mở Mini App {brand}.', purpose: 'Giúp khách truy cập nhanh các nội dung chính.', steps: 'Chọn một lối tắt, một mục trên trang hoặc tab bên dưới.' } },
  account: { name: 'Tài khoản', icon: 'user', panel: { intro: 'Khu vực thông tin cá nhân của thành viên.', purpose: 'Cho khách xem và cập nhật thông tin của mình.', steps: 'Chọn một mục trong Tài khoản để mở màn hình tương ứng.' } }
};
