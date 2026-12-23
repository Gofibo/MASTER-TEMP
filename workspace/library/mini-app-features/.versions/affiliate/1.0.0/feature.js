const { esc, number, icon, act, chevron } = SAB.ui;
// Số 0 hiện là "Chưa có", tránh chữ "0đ" dễ hiểu nhầm là giá miễn phí.
const money = (value) => value ? SAB.ui.money(value) : 'Chưa có';
const ID = 'affiliate';
const { rate, referralCode, intro, members, chart } = SAB.data(ID);

// ---- Số liệu: tính từ hoạt động mẫu, không viết cứng ----
const events = () => members.flatMap((member) => member.events);
const sum = (list) => list.reduce((total, event) => total + event.amount, 0);
function stats() {
  const all = events(), commissions = all.filter((event) => event.kind === 'commission'), orders = all.filter((event) => event.kind === 'order');
  const pendingIds = commissions.filter((event) => event.status === 'pending').map((event) => event.orderId);
  const withdrawn = SAB.my(ID).withdrawn, done = sum(commissions.filter((event) => event.status === 'done')), pending = sum(commissions.filter((event) => event.status === 'pending'));
  const buyers = members.filter((member) => member.events.some((event) => event.kind === 'order')).length;
  return { total: done + pending, pending, withdrawn, available: Math.max(0, done - withdrawn), revenue: sum(orders), pendingRevenue: sum(orders.filter((event) => pendingIds.includes(event.orderId))),
    orders: orders.length, referred: members.length, buyers, conversion: Math.round(buyers / members.length * 100) };
}
const totalsOf = (member) => {
  const list = member.events.filter((event) => event.kind === 'commission');
  return { commission: sum(list), pending: sum(list.filter((event) => event.status === 'pending')), revenue: sum(member.events.filter((event) => event.kind === 'order')) };
};
const two = (value) => String(value).padStart(2, '0');
function when({ daysAgo, time }) { const date = new Date(); date.setDate(date.getDate() - daysAgo); return `${time}, ${two(date.getDate())}/${two(date.getMonth() + 1)}/${date.getFullYear()}`; }
const productOf = (id) => SAB.read('product', id);
const priceOf = (id) => SAB.read('productPrice', id) ?? productOf(id)?.price ?? null;
const nameOf = (id) => productOf(id)?.name || 'sản phẩm';
const soldOf = (id) => { const price = priceOf(id); return price ? events().filter((event) => event.kind === 'order' && event.productId === id).reduce((total, event) => total + Math.round(event.amount / price), 0) : 0; };
const statusText = () => ({ none: '', pending: 'Chờ duyệt', approved: 'Cộng tác viên' })[SAB.my(ID).status];

// ---- Biểu đồ tuần: giá trị tính bằng nghìn đồng ----
function chartSvg(week) {
  const { done, pending } = chart[week], W = 330, H = 150, left = 36, bottom = 22, top = 8;
  const max = Math.max(400, Math.ceil(Math.max(...done, ...pending) / 400) * 400);
  const x = (index) => left + index * (W - left - 10) / 6, y = (value) => top + (H - top - bottom) * (1 - value / max);
  const grid = [0, 1, 2, 3, 4].map((step) => { const value = max * step / 4; return `<line x1="${left}" x2="${W - 4}" y1="${y(value)}" y2="${y(value)}" stroke="var(--line)"/><text x="${left - 6}" y="${y(value) + 4}" font-size="9" text-anchor="end" fill="var(--muted)">${value >= 1000 ? `${number(value / 1000)}tr` : `${value}k`}</text>`; }).join('');
  const line = (values, color) => `<polyline points="${values.map((value, index) => `${x(index)},${y(value)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="2"/>${values.map((value, index) => `<circle cx="${x(index)}" cy="${y(value)}" r="3" fill="#fff" stroke="${color}" stroke-width="2"/>`).join('')}`;
  const days = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((label, index) => `<text x="${x(index)}" y="${H - 6}" font-size="10" text-anchor="middle" fill="var(--muted)">${label}</text>`).join('');
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Hoa hồng theo ngày trong tuần">${grid}${line(pending, '#b0b0b0')}${line(done, 'var(--brand)')}${days}</svg>`;
}

// ---- Các khối giao diện ----
const tabs = (list, current, action) => `<div class="af-tabs">${list.map(([key, label]) => `<button type="button" aria-pressed="${current === key}" ${act(action, key)}>${esc(label)}</button>`).join('')}</div>`;
const stat = (label, value) => `<div class="af-stat"><small>${esc(label)}</small><b>${value}</b></div>`;
function commissionTab() {
  const my = SAB.my(ID), s = stats();
  return `<section class="af-card af-money"><small>Hoa hồng có thể rút ${SAB.ui.demoTag()}</small><b>${money(s.available)}</b>
    <div class="af-rows"><span>Tổng hoa hồng</span><b>${money(s.total)}</b><span>Chờ đối soát</span><b>${money(s.pending)}</b><span>Đã rút</span><b>${money(s.withdrawn)}</b></div>
    <div class="af-btns"><button type="button" class="bigbtn" ${act('affiliate:withdrawOpen')}>Rút hoa hồng</button><button type="button" class="more" ${act('affiliate:history')}>Lịch sử hoa hồng</button></div></section>
    <section class="af-card"><h3>Hoa hồng theo ngày</h3>${tabs([['this', 'Tuần này'], ['last', 'Tuần trước']], my.week, 'affiliate:week')}${chartSvg(my.week)}
    <p class="af-legend"><i></i>Đã đối soát <i class="p"></i>Chờ đối soát · đơn vị nghìn đồng</p></section>
    <section class="af-grid">${stat('Doanh thu giới thiệu', money(s.revenue))}${stat('Doanh thu chờ đối soát', money(s.pendingRevenue))}${stat('Đơn qua link', number(s.orders))}${stat('Người giới thiệu', number(s.referred))}${stat('Đã mua hàng', number(s.buyers))}${stat('Tỷ lệ mua hàng', `${s.conversion}%`)}</section>`;
}
function membersTab() {
  return `<div class="af-list">${members.map((member, index) => { const t = totalsOf(member);
    return `<button type="button" class="af-row" ${act('affiliate:member', index)}><span class="af-av">${esc(member.name[0])}</span><span class="af-tx"><b>${esc(member.name)}</b><small>${esc(member.phone || '')} · tham gia ${member.joinedDaysAgo} ngày trước</small></span><span class="af-amt"><b>${money(t.commission)}</b><small>${t.pending ? `${money(t.pending)} chờ đối soát` : 'đã đối soát'}</small></span>${chevron()}</button>`; }).join('')}</div>`;
}
function shareList() {
  const list = SAB.read('products') || [];
  if (!list.length) return SAB.ui.empty({ icon: 'box', title: 'Chưa có sản phẩm', text: 'Cửa hàng chưa có sản phẩm để chia sẻ.' });
  return `<p class="af-hint">Người mua vẫn trả giá bán lẻ. Hoa hồng ${Math.round(rate * 100)}% ${SAB.ui.demoTag()}</p><div class="af-list">${list.map((product) => { const price = priceOf(product.id);
    return `<div class="af-row"><span class="af-th">${SAB.read('productPhoto', product.id)}</span><span class="af-tx"><b>${esc(product.name)}</b><small>${price == null ? 'Giá liên hệ' : `Hoa hồng ${money(price * rate)} · đã bán qua link: ${soldOf(product.id)}`}</small></span><button type="button" class="af-share" ${act('affiliate:share', product.id)} aria-label="Chia sẻ ${esc(product.name)}">${icon('share', 18, 1.8)}Chia sẻ</button></div>`; }).join('')}</div>`;
}

// ---- Vào đúng màn theo trạng thái ----
const SCREEN = { none: 'affiliate', pending: 'affiliate-pending', approved: 'affiliate-dash' };
function enter() { if (SAB.needMember('affiliate:open')) return; SAB.go(SCREEN[SAB.my(ID).status]); }
const as = (status, screen) => () => { SAB.my(ID).status = status; SAB.root('home'); SAB.go(screen); };

SAB.feature(ID, {
  initial: () => ({ status: 'none', tab: 'comm', week: 'this', mtab: 'all', withdrawn: 0, friends: [] }),
  slots: {
    'home.shortcut': () => ({ icon: 'affiliate', label: 'Affiliate', action: 'affiliate:open', order: 45 }),
    'account.row': () => ({ icon: 'affiliate', label: 'Săn thưởng', right: statusText(), action: 'affiliate:open', order: 35 }),
    'product.badge': (product) => {
      if (SAB.my(ID).status !== 'approved') return null;
      const price = priceOf(product.id);
      return price == null ? null : { html: `<span class="af-tag">Hoa hồng ${money(price * rate)}</span>` };
    },
    // Khung "Thông tin hoa hồng" ở trang chi tiết sản phẩm, chỉ hiện với cộng tác viên đã duyệt.
    'product.info': (product) => {
      if (SAB.my(ID).status !== 'approved') return null;
      const price = priceOf(product.id);
      if (price == null) return null;
      const sold = soldOf(product.id);
      return { html: `<section class="af-info"><b>Thông tin hoa hồng ${SAB.ui.demoTag()}</b>
        <div class="af-rows"><span>Giá sản phẩm</span><b>${money(price)}</b><span>Hoa hồng (${Math.round(rate * 100)}%)</span><b>${money(price * rate)}</b><span>Số lượng bán qua link</span><b>${sold}</b><span>Tiền tích lũy</span><b>${money(sold * price * rate)}</b></div>
        <small>Khách mua vẫn trả giá bán lẻ. Chia sẻ sản phẩm để được ghi nhận Affiliate.</small></section>` };
    },
    'checkout.discount': () => SAB.my(ID).status === 'approved' ? { amount: 0, html: `<div class="af-note">Đơn này được ghi nhận Affiliate cho cộng tác viên.</div>` } : null
  },
  open: {
    affiliate: as('none', 'affiliate'),
    'affiliate-pending': as('pending', 'affiliate-pending'),
    'affiliate-dash': as('approved', 'affiliate-dash'),
    'affiliate-share': as('approved', 'affiliate-share')
  },
  screens: {
    affiliate: () => ({ title: 'Săn thưởng', footer: `<button type="button" class="bigbtn" ${act('affiliate:join')}>Đăng ký tham gia</button>`,
      body: `<section class="af-hero"><span class="af-ic">${icon('affiliate', 44, 1.4)}</span><h2>${esc(intro.title)}</h2><p>${esc(intro.text)}</p></section>
        <section class="af-card"><h3>Quyền lợi ${SAB.ui.demoTag()}</h3><ul class="af-ben">${intro.benefits.map((text) => `<li>${icon('check', 18, 2.2)}<span>${esc(text)}</span></li>`).join('')}</ul></section>
        <section class="af-card"><h3>Quy trình</h3><p class="af-steps">1. Gửi đăng ký → 2. Chờ duyệt → 3. Chia sẻ sản phẩm kèm mã giới thiệu → 4. Nhận hoa hồng khi có đơn thành công.</p></section>` }),
    'affiliate-pending': () => ({ title: 'Săn thưởng', body: `<div class="af-wait">${SAB.ui.empty({ icon: 'hourglass', title: 'Tài khoản đang được phê duyệt', text: 'Yêu cầu tham gia Săn thưởng đã được gửi. Trong lúc chờ, bạn vẫn mua hàng với giá bán lẻ.' })}
      <div class="af-btns"><button type="button" class="bigbtn" ${act('affiliate:approve')}>Giả lập: Admin duyệt</button><button type="button" class="more" ${act('affiliate:reject')}>Giả lập: Admin từ chối</button></div></div>` }),
    'affiliate-dash'() {
      const my = SAB.my(ID);
      return { title: 'Săn thưởng', body: `${tabs([['comm', 'Hoa hồng'], ['mem', 'Người giới thiệu'], ['prod', 'Chia sẻ']], my.tab, 'affiliate:tab')}<div class="af-body">${my.tab === 'comm' ? commissionTab() : my.tab === 'mem' ? membersTab() : shareList()}</div>` };
    },
    'affiliate-share': () => ({ title: 'Chia sẻ sản phẩm', body: `<div class="af-body">${shareList()}</div>` }),
    'affiliate-member'({ index }) {
      const member = members[index] || members[0], my = SAB.my(ID), t = totalsOf(member);
      const filters = { all: () => true, comm: (e) => e.kind === 'commission', prod: (e) => e.kind === 'view' || e.kind === 'cart', order: (e) => e.kind === 'order' };
      const list = member.events.filter(filters[my.mtab] || filters.all);
      const title = (event) => event.kind === 'view' ? `Đã xem ${esc(nameOf(event.productId))}` : event.kind === 'cart' ? `Đã thêm vào giỏ ${esc(nameOf(event.productId))}`
        : event.kind === 'order' ? `Đã đặt đơn #${esc(event.orderId)} · ${money(event.amount)}` : `Hoa hồng đơn #${esc(event.orderId)}: +${money(event.amount)} (${event.status === 'pending' ? 'chờ đối soát' : 'đã đối soát'})`;
      const ICON = { view: 'eye', cart: 'cart', order: 'receipt', commission: 'coin' };
      return { title: member.name, body: `${tabs([['all', 'Tất cả'], ['comm', 'Hoa hồng'], ['prod', 'Sản phẩm'], ['order', 'Đã đặt']], my.mtab, 'affiliate:mtab')}
        <div class="af-body"><section class="af-grid">${stat('Tổng hoa hồng', money(t.commission))}${stat('Doanh thu', money(t.revenue))}</section>
        ${list.length ? `<div class="af-list">${list.map((event) => `<div class="af-row"><span class="af-av">${icon(ICON[event.kind], 18, 1.7)}</span><span class="af-tx"><b>${title(event)}</b><small>${when(event)}</small></span></div>`).join('')}</div>` : SAB.ui.empty({ icon: 'clock', title: 'Chưa có hoạt động', text: 'Người này chưa có hoạt động nào ở mục này.' })}</div>` };
    },
    'affiliate-history'() {
      const rows = members.flatMap((member) => member.events.filter((event) => event.kind === 'commission').map((event) => ({ ...event, who: member.name })));
      const my = SAB.my(ID);
      return { title: 'Lịch sử hoa hồng', body: `<div class="af-body"><div class="af-list">${my.withdrawn ? `<div class="af-row"><span class="af-av">${icon('money', 18, 1.7)}</span><span class="af-tx"><b>Yêu cầu rút hoa hồng: −${money(my.withdrawn)}</b><small>Giả lập: đang xử lý, chuyển khoản trong 3–5 ngày làm việc</small></span></div>` : ''}
        ${rows.map((event) => `<div class="af-row"><span class="af-av">${icon('coin', 18, 1.7)}</span><span class="af-tx"><b>+${money(event.amount)} · đơn #${esc(event.orderId)} của ${esc(event.who)}</b><small>${when(event)} · ${event.status === 'pending' ? 'Chờ đối soát' : 'Đã đối soát'}</small></span></div>`).join('')}</div></div>` };
    }
  },
  sheets: {
    'affiliate-withdraw'() {
      const { available } = stats();
      return `${SAB.ui.sheetHead('Rút hoa hồng')}<div class="af-sheet">${available > 0
        ? `<p>Số tiền có thể rút</p><b class="af-big">${money(available)}</b><p class="af-hint">Giả lập: tiền chuyển khoản trong 3–5 ngày làm việc.</p><button type="button" class="bigbtn" ${act('affiliate:withdraw')}>Gửi yêu cầu rút</button>`
        : `<p>Chưa có hoa hồng đã đối soát để rút.</p><button type="button" class="bigbtn" ${act('core:close')}>Đã hiểu</button>`}</div>`;
    },
    'affiliate-friends'({ id }) {
      const my = SAB.my(ID), friends = ['An', 'Bình', 'Chi', 'Dũng', 'Lan'];
      return `${SAB.ui.sheetHead('Chia sẻ qua Zalo')}<div class="af-sheet"><p><b>${esc(nameOf(id))}</b></p><p class="af-hint">Link kèm mã giới thiệu <b>${esc(referralCode)}</b></p>
        <div class="af-list">${friends.map((name) => `<button type="button" class="af-row" aria-pressed="${my.friends.includes(name)}" ${act('affiliate:friend', name)}><span class="af-av">${esc(name[0])}</span><span class="af-tx"><b>${esc(name)}</b></span><span class="af-pick">${my.friends.includes(name) ? icon('check', 18, 2.4) : ''}</span></button>`).join('')}</div>
        <button type="button" class="bigbtn" ${act('affiliate:send')}>Gửi cho ${my.friends.length || ''} người bạn đã chọn</button></div>`;
    }
  },
  actions: {
    open: () => enter(),
    join() { SAB.my(ID).status = 'pending'; SAB.root('affiliate-pending'); SAB.toast('Đã gửi yêu cầu tham gia Săn thưởng'); },
    approve() { Object.assign(SAB.my(ID), { status: 'approved', tab: 'comm' }); SAB.root('affiliate-dash'); SAB.toast('Đã duyệt: bạn là cộng tác viên'); },
    reject() { SAB.my(ID).status = 'none'; SAB.root('affiliate'); SAB.toast('Yêu cầu bị từ chối'); },
    tab(key) { SAB.my(ID).tab = key; },
    week(key) { SAB.my(ID).week = key; },
    mtab(key) { SAB.my(ID).mtab = key; },
    member(index) { SAB.my(ID).mtab = 'all'; SAB.go('affiliate-member', { index }); },
    history() { SAB.go('affiliate-history'); },
    withdrawOpen() { SAB.sheet('affiliate-withdraw'); },
    withdraw() { const my = SAB.my(ID); my.withdrawn += stats().available; SAB.close(); SAB.toast('Đã gửi yêu cầu rút hoa hồng'); },
    share(id) { SAB.my(ID).friends = []; SAB.sheet('affiliate-friends', { id }); },
    friend(name) { const my = SAB.my(ID); my.friends = my.friends.includes(name) ? my.friends.filter((item) => item !== name) : [...my.friends, name]; },
    send() {
      const my = SAB.my(ID);
      if (!my.friends.length) return SAB.toast('Hãy chọn ít nhất một người bạn');
      const count = my.friends.length; my.friends = []; SAB.close(); SAB.toast(`Giả lập: đã gửi link kèm mã ${referralCode} cho ${count} người`);
    }
  }
});
