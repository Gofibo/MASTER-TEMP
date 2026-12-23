const { esc, number, money, icon, act, chevron } = SAB.ui;
const ID = 'offers';
const { vouchers, illustrative } = SAB.data(ID);
const byId = (id) => vouchers.find((voucher) => voucher.id === id);
// Hạn tính từ ngày mở demo nên không bao giờ hết hạn giữa buổi trình bày.
const expiry = (voucher) => new Date(Date.now() + (voucher.validDays || 30) * 864e5).toLocaleDateString('vi-VN');
const big = (voucher) => voucher.type === 'percent' ? `${voucher.value}%` : voucher.value % 1000 ? number(voucher.value) : `${number(voucher.value / 1000)}K`;
const uses = (voucher) => SAB.shared.usedVouchers.filter((id) => id === voucher.id).length;
const used = (voucher) => uses(voucher) >= (voucher.maxUses || 1);

const stripDia = (value) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
const normCat = (value) => stripDia(value).trim().replace(/\s+/g, ' ').toLowerCase();
const normSku = (value) => stripDia(value).toLowerCase().replace(/[^a-z0-9]/g, '');
const capNote = (voucher) => voucher.type === 'percent' && voucher.maxDiscount > 0 ? `<small class="of-cap">Tối đa ${money(voucher.maxDiscount)}</small>` : '';

// Lý do chưa dùng được (khi xem danh sách ưu đãi, chưa ở bước thanh toán); rỗng là dùng được.
function blocked(voucher) {
  if (used(voucher)) return 'Đã dùng';
  if (voucher.condition === 'first-order' && SAB.shared.orders.some((order) => !order.sample)) return 'Chỉ cho đơn đầu tiên';
  if (voucher.condition === 'birthday-month') {
    const month = Number(SAB.shared.member?.birth?.split('-')[1]);
    if (!month) return 'Cần ngày sinh';
    if (month !== new Date().getMonth() + 1) return `Dùng trong tháng ${month}`;
  }
  return '';
}

// Thuật toán 6 bước chuẩn: chạy thống nhất ở Sheet chọn mã, Ô nhập mã tay và Khối tính tiền Thanh toán.
function evaluateVoucher(voucher, context = {}) {
  if (!voucher) return { valid: false, discount: 0, eligibleSubtotal: 0, reason: 'Mã ưu đãi không hợp lệ' };
  const subtotal = Number(context.subtotal || 0);
  const hasItems = Array.isArray(context.items);
  const rawItems = hasItems
    ? context.items
    : subtotal > 0
      ? [{ id: '', sku: '', category: '', price: subtotal, quantity: 1, isFlashSale: false }]
      : [];

  // Bước 1: Điều kiện chung
  if (used(voucher)) return { valid: false, discount: 0, eligibleSubtotal: 0, reason: 'Mã đã hết lượt sử dụng' };
  if (voucher.condition === 'first-order' && SAB.shared.orders.some((order) => !order.sample)) {
    return { valid: false, discount: 0, eligibleSubtotal: 0, reason: 'Chỉ áp dụng cho đơn đầu tiên' };
  }
  if (voucher.condition === 'birthday-month') {
    const month = Number(SAB.shared.member?.birth?.split('-')[1]);
    if (!month) return { valid: false, discount: 0, eligibleSubtotal: 0, reason: 'Cần ngày sinh' };
    if (month !== new Date().getMonth() + 1) {
      return { valid: false, discount: 0, eligibleSubtotal: 0, reason: `Chỉ áp dụng trong tháng sinh nhật (tháng ${month})` };
    }
  }

  let eligible = rawItems;
  let excludedFlashSale = false;
  const cats = Array.isArray(voucher.categories) ? voucher.categories.filter(Boolean) : [];
  const skus = Array.isArray(voucher.skus) ? voucher.skus.filter(Boolean) : [];
  const filtered = cats.length > 0 || skus.length > 0;

  // Bước 2: Kiểm tra Flash Sale (mặc định stackWithFlashSale = true để tương thích ngược)
  if (voucher.stackWithFlashSale === false && hasItems) {
    eligible = eligible.filter((item) => !item.isFlashSale);
    excludedFlashSale = eligible.length < rawItems.length;
    if (!eligible.length) {
      return { valid: false, discount: 0, eligibleSubtotal: 0, reason: 'Không áp dụng chung với hàng Flash Sale' };
    }
  }

  // Bước 3: Lọc theo Nhóm hàng (chuẩn hóa dấu tiếng Việt & khoảng trắng khớp với bộ nhập AI)
  if (cats.length && hasItems) {
    const allowedCats = new Set(cats.map(normCat));
    eligible = eligible.filter((item) => allowedCats.has(normCat(item.category)));
    if (!eligible.length) {
      return { valid: false, discount: 0, eligibleSubtotal: 0, reason: `Chỉ áp dụng cho nhóm: ${cats.join(', ')}` };
    }
  }

  // Bước 4: Lọc theo Mã SKU (chuẩn hóa gạch ngang/dấu, fallback sang product.id cho tương thích ngược)
  if (skus.length && hasItems) {
    const allowedSkus = new Set(skus.map(normSku));
    eligible = eligible.filter((item) => (item.sku && allowedSkus.has(normSku(item.sku))) || (item.id && allowedSkus.has(normSku(item.id))));
    if (!eligible.length) {
      return { valid: false, discount: 0, eligibleSubtotal: 0, reason: `Chỉ áp dụng cho sản phẩm chỉ định (${skus.slice(0, 3).join(', ')}${skus.length > 3 ? '…' : ''})` };
    }
  }

  // Bước 5: Kiểm tra Đơn tối thiểu trên phần hàng hợp lệ
  const eligibleSubtotal = eligible.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0);
  const min = Number(voucher.min || 0);
  if (eligibleSubtotal < min) {
    const missing = Math.max(1, Math.round(min - eligibleSubtotal));
    const scopeNote = filtered ? ' thuộc nhóm/sản phẩm áp dụng' : '';
    const flashNote = excludedFlashSale ? ' (không tính hàng Flash Sale)' : '';
    return {
      valid: false,
      discount: 0,
      eligibleSubtotal,
      reason: `Cần mua thêm ${money(missing)}${scopeNote}${flashNote}`
    };
  }

  // Bước 6: Tính tiền giảm
  let discount = 0;
  if (voucher.type === 'percent') {
    const raw = Math.round(eligibleSubtotal * voucher.value / 100);
    const capped = voucher.maxDiscount > 0 ? Math.min(raw, voucher.maxDiscount) : raw;
    discount = Math.min(eligibleSubtotal, capped);
  } else {
    discount = Math.min(eligibleSubtotal, voucher.value);
  }

  return { valid: true, discount, eligibleSubtotal, reason: '' };
}

function card(voucher) {
  const saved = SAB.my(ID).saved.includes(voucher.id), reason = saved && blocked(voucher);
  const button = !saved ? `<button type="button" ${act('offers:save', voucher.id)}>Lưu</button>`
    : reason ? `<span class="of-off">${esc(reason)}</span>` : `<button type="button" class="alt" ${act('do:voucher.open', voucher.id)}>Dùng ngay</button>`;
  return `<article class="of-card"><div class="st">${big(voucher)}<small>GIẢM</small></div><div class="bd"><b>${esc(voucher.title)}</b><p>${esc(voucher.description)}</p>${capNote(voucher)}<div class="ft"><span>${saved ? `Mã: <strong>${esc(voucher.code)}</strong>` : `HSD: ${expiry(voucher)}`}</span>${button}</div></div></article>`;
}

// Thẻ voucher trong bảng chọn mã lúc thanh toán.
function choice(voucher, context) {
  const result = evaluateVoucher(voucher, context), on = SAB.my(ID).applied === voucher.id;
  return `<article class="of-card"><div class="st">${big(voucher)}<small>GIẢM</small></div><div class="bd"><b>${esc(voucher.title)}</b><p>${esc(voucher.description)}</p>${capNote(voucher)}<div class="ft"><span>Mã: <strong>${esc(voucher.code)}</strong></span>${
    !result.valid ? `<span class="of-off">${esc(result.reason)}</span>` : on ? '<span class="of-off">Đang dùng</span>' : `<button type="button" ${act('offers:apply', voucher.id)}>Áp dụng</button>`}</div></div></article>`;
}
function apply(voucher) {
  const my = SAB.my(ID);
  my.applied = voucher.id;
  if (!my.saved.includes(voucher.id)) my.saved.push(voucher.id);
  SAB.close();
  SAB.toast(`Đã áp dụng mã ${voucher.code}`);
}

function enter(tab) {
  if (SAB.needMember('offers:open', tab, { invite: true })) return;
  SAB.my(ID).tab = tab;
  SAB.root('offers');
}

SAB.feature(ID, {
  initial: () => ({ tab: 'all', saved: [], applied: null, subtotal: 0, items: null }),
  provides: {
    vouchers: () => vouchers,
    evaluateVoucher: (args) => evaluateVoucher(args?.voucher, args?.context)
  },
  slots: {
    tab: () => ({ icon: 'ticket', label: 'Ưu đãi', screen: 'offers', action: 'offers:open' }),
    'home.shortcut': () => ({ icon: 'ticket', label: 'Ưu đãi', action: 'offers:open', order: 20 }),
    'account.summary': () => ({ order: 30, html: `<button type="button" class="mrow" ${act('offers:open')}><span class="gi">${icon('gift', 20, 1.6)}</span><span class="lb">Ưu đãi</span>${chevron()}</button>` }),
    // Ô mã giảm giá ở màn hình thanh toán và số tiền được giảm.
    'checkout.discount': ({ subtotal, items } = {}) => {
      const my = SAB.my(ID);
      my.subtotal = subtotal || 0;
      my.items = Array.isArray(items) ? items : null;
      const voucher = byId(my.applied);
      const result = voucher ? evaluateVoucher(voucher, { subtotal: my.subtotal, items: my.items }) : { valid: false, discount: 0, reason: '' };
      const amount = result.valid ? result.discount : 0;
      return { amount, html: `<section class="of-pay"><div class="hd"><h3>Mã giảm giá</h3><button type="button" ${act('offers:choose')}>Xem tất cả</button></div>${voucher
        ? `<div class="on"><span><b>${esc(voucher.code)}</b> · ${esc(voucher.title)}${result.valid && amount ? '' : ` <em>(${esc(result.reason || 'chưa đủ điều kiện')})</em>`}</span><button type="button" ${act('offers:unapply')}>Bỏ mã</button></div>`
        : `<div class="in"><input data-bind="offers.code" data-enter="offers-code" value="${esc(SAB.form['offers.code'])}" placeholder="Nhập mã ưu đãi" aria-label="Mã ưu đãi"><button type="button" id="offers-code" ${act('offers:code')}>Áp dụng</button></div>`}</section>` };
    },
    'oa.menu': () => ({ label: 'Ưu đãi', action: 'offers:open' }),
    'oa.message': () => ({ list: [{ id: 'voucher', view: () => ({ title: `${vouchers[0].title}`, time: 'Hôm nay',
      lines: [`Gửi bạn <b>${esc((SAB.shared.member || SAB.client.member).name)}</b>,`, `${esc(SAB.client.brand.name)} dành tặng bạn ưu đãi: ${esc(vouchers[0].description)}`],
      fields: [['Mã ưu đãi', vouchers[0].code], ['Hạn dùng', expiry(vouchers[0])]], buttons: [{ label: 'Xem mã ưu đãi', action: 'offers:receive', value: vouchers[0].id }, { label: 'Truy cập Mini App', action: 'core:home' }] }) }] }),
    'register.benefit': () => ({ order: 20, text: 'Nhận ưu đãi thành viên' })
  },
  handles: {
    'voucher.open': (id) => {
      if (SAB.can('buy.now') && !SAB.option(ID, 'redeemAtStore')) {
        SAB.my(ID).applied = id;
        SAB.do('product.browse');
        SAB.toast('Mã sẽ được áp dụng khi bạn thanh toán');
      } else SAB.go('voucher-code', { id });
    }
  },
  open: { offers: () => enter('all'), 'my-offers': () => enter('mine'), 'msg-voucher': () => SAB.do('oa.show', 'voucher') },
  listens: {
    // Đặt hàng xong thì mã đã giảm tiền được tính là đã dùng.
    'order.placed'({ order }) {
      const my = SAB.my(ID);
      if (my.applied && order.discount) { SAB.shared.usedVouchers.push(my.applied); SAB.emit('voucher.used', { id: my.applied }); }
      my.applied = null;
      delete SAB.form['offers.code'];
    }
  },
  sheets: {
    'offers-choose': () => {
      const my = SAB.my(ID);
      const context = { subtotal: my.subtotal, items: my.items };
      return `${SAB.ui.sheetHead('Chọn mã giảm giá')}<div class="of-list">${vouchers.map((voucher) => choice(voucher, context)).join('')}</div>`;
    }
  },
  screens: {
    offers() {
      const { tab, saved } = SAB.my(ID), mine = vouchers.filter((voucher) => saved.includes(voucher.id)), list = tab === 'mine' ? mine : vouchers;
      const button = (id, text) => `<button type="button" aria-pressed="${tab === id}" ${act('offers:tab', id)}>${text}</button>`;
      return { title: 'Ưu đãi', body: `<div class="of-tabs">${button('all', 'Tất cả')}${button('mine', `Ưu đãi của tôi${mine.length ? ` (${mine.length})` : ''}`)}</div>
        ${list.length ? list.map(card).join('') + (illustrative ? `<p class="hint">${SAB.ui.demoTag()} Mức ưu đãi chờ ${esc(SAB.client.brand.name)} xác nhận.</p>` : '')
          : SAB.ui.empty({ icon: 'ticket', title: 'Bạn chưa lưu ưu đãi nào', text: 'Chọn một ưu đãi và bấm Lưu.', button: `<button type="button" class="btn" ${act('offers:tab', 'all')}>Xem tất cả</button>` })}` };
    },
    'voucher-code'({ id }) {
      const voucher = byId(id);
      return { title: 'Mã ưu đãi', footer: `<button type="button" class="bigbtn" ${act('offers:redeem', id)}>Giả lập: nhân viên xác nhận</button>`,
        body: `<section class="of-code"><b>${esc(voucher.title)}</b><p>${voucher.min ? `Cho hóa đơn từ ${money(voucher.min)}` : esc(voucher.description)}</p>${SAB.ui.qr(voucher.code)}<strong>${esc(voucher.code)}</strong><p>Đưa mã này cho nhân viên khi thanh toán tại cửa hàng.</p><small>HSD: ${expiry(voucher)}</small>${SAB.ui.demoTag()}</section>` };
    }
  },
  actions: {
    open: (tab = 'all') => enter(tab),
    tab(tab) { SAB.my(ID).tab = tab; },
    save(id) { SAB.my(ID).saved.push(id); SAB.toast('Đã lưu vào Ưu đãi của tôi'); },
    choose() { SAB.sheet('offers-choose'); },
    apply: (id) => apply(byId(id)),
    unapply() { SAB.my(ID).applied = null; },
    code() {
      const my = SAB.my(ID);
      const code = (SAB.form['offers.code'] || '').trim().toUpperCase(), voucher = vouchers.find((item) => item.code.toUpperCase() === code);
      if (!code) return SAB.toast('Nhập mã ưu đãi trước khi áp dụng');
      if (!voucher) return SAB.toast('Mã ưu đãi không hợp lệ');
      const result = evaluateVoucher(voucher, { subtotal: my.subtotal, items: my.items });
      if (!result.valid) return SAB.toast(`Mã ${code}: ${result.reason}`);
      apply(voucher);
    },
    receive(id) { const { saved } = SAB.my(ID); if (!saved.includes(id)) saved.push(id); enter('mine'); },
    redeem(id) {
      SAB.shared.usedVouchers.push(id);
      SAB.emit('voucher.used', { id });
      SAB.my(ID).tab = 'mine';
      SAB.back();
      SAB.toast('Nhân viên đã xác nhận ưu đãi');
    }
  }
});
