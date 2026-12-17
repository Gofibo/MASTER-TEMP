const { esc, number, money, icon, act, chevron } = SAB.ui;
const ID = 'offers';
const { vouchers, illustrative } = SAB.data(ID);
const byId = (id) => vouchers.find((voucher) => voucher.id === id);
// Hạn tính từ ngày mở demo nên không bao giờ hết hạn giữa buổi trình bày.
const expiry = (voucher) => new Date(Date.now() + (voucher.validDays || 30) * 864e5).toLocaleDateString('vi-VN');
const big = (voucher) => voucher.type === 'percent' ? `${voucher.value}%` : voucher.value % 1000 ? number(voucher.value) : `${number(voucher.value / 1000)}K`;
const uses = (voucher) => SAB.shared.usedVouchers.filter((id) => id === voucher.id).length;
const used = (voucher) => uses(voucher) >= (voucher.maxUses || 1);

// Lý do chưa dùng được; rỗng là dùng được.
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

function card(voucher) {
  const saved = SAB.my(ID).saved.includes(voucher.id), reason = saved && blocked(voucher);
  const button = !saved ? `<button type="button" ${act('offers:save', voucher.id)}>Lưu</button>`
    : reason ? `<span class="of-off">${esc(reason)}</span>` : `<button type="button" class="alt" ${act('do:voucher.open', voucher.id)}>Dùng ngay</button>`;
  return `<article class="of-card"><div class="st">${big(voucher)}<small>GIẢM</small></div><div class="bd"><b>${esc(voucher.title)}</b><p>${esc(voucher.description)}</p><div class="ft"><span>${saved ? `Mã: <strong>${esc(voucher.code)}</strong>` : `HSD: ${expiry(voucher)}`}</span>${button}</div></div></article>`;
}

// Thẻ voucher trong bảng chọn mã lúc thanh toán.
function choice(voucher, subtotal) {
  const reason = blocked(voucher) || (subtotal < (voucher.min || 0) ? `Đơn từ ${money(voucher.min)}` : ''), on = SAB.my(ID).applied === voucher.id;
  return `<article class="of-card"><div class="st">${big(voucher)}<small>GIẢM</small></div><div class="bd"><b>${esc(voucher.title)}</b><p>${esc(voucher.description)}</p><div class="ft"><span>Mã: <strong>${esc(voucher.code)}</strong></span>${
    reason ? `<span class="of-off">${esc(reason)}</span>` : on ? '<span class="of-off">Đang dùng</span>' : `<button type="button" ${act('offers:apply', voucher.id)}>Áp dụng</button>`}</div></div></article>`;
}
const worth = (voucher, subtotal) => blocked(voucher) || subtotal < (voucher.min || 0) ? 0 : Math.min(subtotal, voucher.type === 'percent' ? Math.round(subtotal * voucher.value / 100) : voucher.value);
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
  initial: () => ({ tab: 'all', saved: [], applied: null, subtotal: 0 }),
  provides: { vouchers: () => vouchers },
  slots: {
    tab: () => ({ icon: 'ticket', label: 'Ưu đãi', screen: 'offers', action: 'offers:open' }),
    'home.shortcut': () => ({ icon: 'ticket', label: 'Ưu đãi', action: 'offers:open', order: 20 }),
    'account.summary': () => ({ order: 30, html: `<button type="button" class="mrow" ${act('offers:open')}><span class="gi">${icon('gift', 20, 1.6)}</span><span class="lb">Ưu đãi</span>${chevron()}</button>` }),
    // Ô mã giảm giá ở màn hình thanh toán và số tiền được giảm.
    'checkout.discount': ({ subtotal }) => {
      const voucher = byId(SAB.my(ID).applied), amount = voucher ? worth(voucher, subtotal) : 0;
      SAB.my(ID).subtotal = subtotal;
      return { amount, html: `<section class="of-pay"><div class="hd"><h3>Mã giảm giá</h3><button type="button" ${act('offers:choose')}>Xem tất cả</button></div>${voucher
        ? `<div class="on"><span><b>${esc(voucher.code)}</b> · ${esc(voucher.title)}${amount ? '' : ` <em>(${esc(blocked(voucher) || 'chưa đủ điều kiện')})</em>`}</span><button type="button" ${act('offers:unapply')}>Bỏ mã</button></div>`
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
    'offers-choose': () => `${SAB.ui.sheetHead('Chọn mã giảm giá')}<div class="of-list">${vouchers.map((voucher) => choice(voucher, SAB.my(ID).subtotal)).join('')}</div>`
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
      const code = (SAB.form['offers.code'] || '').trim().toUpperCase(), voucher = vouchers.find((item) => item.code.toUpperCase() === code), { subtotal } = SAB.my(ID);
      if (!code) return SAB.toast('Nhập mã ưu đãi trước khi áp dụng');
      if (!voucher) return SAB.toast('Mã ưu đãi không hợp lệ');
      if (blocked(voucher)) return SAB.toast(`Mã ${code}: ${blocked(voucher)}`);
      if (subtotal < (voucher.min || 0)) return SAB.toast(`Mã ${code} áp dụng cho đơn từ ${money(voucher.min)}`);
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
