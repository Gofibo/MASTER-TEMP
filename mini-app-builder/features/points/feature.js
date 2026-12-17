const { esc, number, money, icon, act, chevron } = SAB.ui;
const ID = 'points';
const { amountPerPoint, storePurchases = [], illustrative } = SAB.data(ID);
const total = () => SAB.shared.pointEntries.reduce((sum, entry) => sum + entry.points, 0);
const factor = () => SAB.slot('points.factor').reduce((value, part) => value * part.factor, 1);
const worth = (amount, times = 1) => Math.floor(amount / amountPerPoint * times + 1e-9);

SAB.feature(ID, {
  initial() {
    // Không bán qua app thì điểm đến từ các lần mua mẫu tại cửa hàng.
    if (!SAB.can('checkout.start')) for (const { label, amount, daysAgo } of storePurchases) SAB.shared.pointEntries.push({ label, amount, date: new Date(Date.now() - daysAgo * 864e5).toLocaleDateString('vi-VN'), points: worth(amount), sample: true });
    return { factors: {} };
  },
  provides: { points: total },
  slots: {
    'account.summary': () => {
      const card = SAB.slot('points.card')[0] || { label: 'Điểm tích lũy', action: 'points:open' };
      return { order: 10, html: `<button type="button" class="po-card" ${act(card.action)}><b>${esc(card.label)}</b>${icon(card.icon || 'coin', 20, 1.6)}<strong>${number(total())}</strong>${chevron()}</button>` };
    },
    'account.row': () => ({ icon: 'clock', label: 'Lịch sử tích điểm', action: 'points:open', order: 20 }),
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
  open: { points() { SAB.root('account'); if (!SAB.needMember('points:open')) SAB.go('points'); } },
  screens: {
    points() {
      const entries = SAB.shared.pointEntries;
      return { title: 'Lịch sử tích điểm', body: `<section class="po-total"><small>Điểm hiện có</small><strong>${number(total())}</strong><p>${money(amountPerPoint)} được 1 điểm ${illustrative ? SAB.ui.demoTag() : ''}</p></section>${entries.length
        ? `<div class="mlist">${entries.map((entry) => `<div class="po-row"><span>${esc(entry.label)}<small>${entry.date} · ${money(entry.amount)}${entry.sample ? ' · Minh họa' : ''}</small></span><b>+${number(entry.points)}</b></div>`).join('')}</div>`
        : SAB.ui.empty({ icon: 'coin', title: 'Chưa có điểm', text: 'Điểm được cộng sau khi bạn nhận hàng.' })}` };
    }
  },
  actions: { open() { if (!SAB.needMember('points:open')) SAB.go('points'); } }
});
