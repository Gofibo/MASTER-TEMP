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
  if (voucher.condition === 'first-order' && SAB.shared.orders.length) return 'Chỉ cho đơn đầu tiên';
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

function enter(tab) {
  if (SAB.needMember('offers:open', tab)) return;
  SAB.my(ID).tab = tab;
  SAB.root('offers');
}

SAB.feature(ID, {
  initial: () => ({ tab: 'all', saved: [] }),
  provides: { vouchers: () => vouchers },
  slots: {
    tab: () => ({ icon: 'ticket', label: 'Ưu đãi', screen: 'offers', action: 'offers:open' }),
    'home.shortcut': () => ({ icon: 'ticket', label: 'Ưu đãi', action: 'offers:open', order: 20 }),
    'account.summary': () => ({ order: 30, html: `<button type="button" class="mrow" ${act('offers:open')}><span class="gi">${icon('gift', 20, 1.6)}</span><span class="lb">Ưu đãi</span>${chevron()}</button>` }),
    'register.benefit': () => ({ order: 20, text: 'Nhận ưu đãi thành viên' })
  },
  handles: {
    'voucher.open': (id) => {
      if (SAB.can('buy.now') && !SAB.option(ID, 'redeemAtStore')) SAB.do('product.browse');
      else SAB.go('voucher-code', { id });
    }
  },
  open: { offers: () => enter('all'), 'my-offers': () => enter('mine') },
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
    redeem(id) {
      SAB.shared.usedVouchers.push(id);
      SAB.emit('voucher.used', { id });
      SAB.my(ID).tab = 'mine';
      SAB.back();
      SAB.toast('Nhân viên đã xác nhận ưu đãi');
    }
  }
});
