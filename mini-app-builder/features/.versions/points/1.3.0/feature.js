const { esc, number, money, icon, act, chevron } = SAB.ui;
const ID = 'points';
const { amountPerPoint, storePurchases = [], illustrative } = SAB.data(ID);
const total = () => SAB.shared.pointEntries.reduce((sum, entry) => sum + entry.points, 0);
const factor = () => SAB.slot('points.factor').reduce((value, part) => value * part.factor, 1);
const worth = (amount, times = 1) => Math.floor(amount / amountPerPoint * times + 1e-9);

// Khách trả tiền tại cửa hàng thì hệ thống tự cộng điểm, app chỉ hiển thị.
function payAtStore() {
  if (SAB.needMember('do:store.pay')) return;
  const { amount } = storePurchases[0], points = worth(amount, factor());
  SAB.shared.pointEntries.unshift({ label: 'Thanh toán tại cửa hàng', amount, date: new Date().toLocaleDateString('vi-VN'), points, sample: true });
  SAB.root('account');
  SAB.go('points');
  SAB.toast(`Bạn được cộng ${number(points)} điểm`);
}

SAB.feature(ID, {
  initial() {
    // Không bán qua app thì điểm đến từ các lần mua mẫu tại cửa hàng.
    if (!SAB.can('checkout.start')) for (const { label, amount, daysAgo } of storePurchases) SAB.shared.pointEntries.push({ label, amount, date: new Date(Date.now() - daysAgo * 864e5).toLocaleDateString('vi-VN'), points: worth(amount), sample: true });
    return { factors: {} };
  },
  provides: { points: total },
  handles: { 'store.pay': payAtStore },
  slots: {
    'home.shortcut': () => ({ icon: 'coin', label: 'Tích điểm', action: 'points:open', order: 60 }),
    'account.summary': () => {
      const card = SAB.slot('points.card')[0] || { label: 'Điểm tích lũy', action: 'points:open' };
      return { order: 10, html: `<button type="button" class="po-card" ${act(card.action)}><b>${esc(card.label)}</b>${icon(card.icon || 'coin', 20, 1.6)}<strong>${number(total())}</strong>${chevron()}</button>` };
    },
    'account.row': () => ({ icon: 'clock', label: 'Lịch sử tích điểm', action: 'points:open', order: 20 }),
    'oa.message': () => ({ list: [{ id: 'points', view() {
      // Chưa có lần cộng điểm nào thì dùng một lần mua mẫu.
      const last = SAB.shared.pointEntries[0], entry = last || { label: 'Mua tại cửa hàng', points: worth(storePurchases[0].amount) };
      return { title: 'Bạn vừa được cộng điểm', time: 'Vừa xong', lines: [`Xin chào <b>${esc((SAB.shared.member || SAB.client.member).name)}</b>,`, `${esc(SAB.client.brand.name)} vừa cộng <b>${number(entry.points)} điểm</b> cho bạn.`],
        fields: [['Lý do', entry.label], ['Điểm được cộng', `+${number(entry.points)}`], ['Điểm hiện có', number(last ? total() : entry.points)]], buttons: [{ label: 'Xem lịch sử tích điểm', action: 'points:fromOa' }, { label: 'Truy cập Mini App', action: 'core:home' }] };
    } }] }),
    'register.benefit': () => ({ order: 10, text: 'Tích điểm đổi thưởng' })
  },
  listens: {
    // Hệ số lấy theo hạng lúc đặt, điểm cộng khi đã nhận hàng, mỗi đơn một lần.
    'order.placed'({ order }) { SAB.my(ID).factors[order.id] = factor(); },
    'order.received'({ order }) {
      const { factors } = SAB.my(ID);
      if (factors[order.id] === 0) return;
      const points = worth(order.total, factors[order.id] ?? factor());
      factors[order.id] = 0;
      SAB.shared.pointEntries.unshift({ label: `Đơn hàng #${order.id}`, amount: order.total, date: new Date().toLocaleDateString('vi-VN'), points });
      SAB.toast(`Bạn được cộng ${number(points)} điểm`);
    }
  },
  open: { 'msg-points': () => SAB.do('oa.show', 'points'), 'store-pay': payAtStore, points() { SAB.root('account'); if (!SAB.needMember('points:open')) SAB.go('points'); } },
  screens: {
    points() {
      const entries = SAB.shared.pointEntries;
      return { title: 'Lịch sử tích điểm', body: `<section class="po-total"><small>Điểm hiện có</small><strong>${number(total())}</strong><p>${money(amountPerPoint)} được 1 điểm ${illustrative ? SAB.ui.demoTag() : ''}</p></section>${entries.length
        ? `<div class="mlist">${entries.map((entry) => `<div class="po-row"><span>${esc(entry.label)}<small>${entry.date} · ${money(entry.amount)}${entry.sample ? ' · Minh họa' : ''}</small></span><b>+${number(entry.points)}</b></div>`).join('')}</div>`
        : SAB.ui.empty({ icon: 'coin', title: 'Chưa có điểm', text: 'Điểm tự cộng sau khi bạn mua hàng hoặc thanh toán tại cửa hàng.' })}` };
    }
  },
  actions: { fromOa() { SAB.root('account'); if (!SAB.needMember('points:open')) SAB.go('points'); }, open() { if (!SAB.needMember('points:open')) SAB.go('points'); } }
});
