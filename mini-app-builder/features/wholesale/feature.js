const { esc, number, money, icon, act } = SAB.ui;
const ID = 'wholesale';
const { tiers, minOrder, freeShipping, ranks } = SAB.data(ID);
const isAgent = () => SAB.read('agentStatus') === 'approved';
const pct = (value) => `${Math.round(value * 1000) / 10}%`;
const tierOf = (quantity) => tiers.findLast((tier) => quantity >= tier.min) || tiers[0];
const nextTier = (quantity) => tiers.find((tier) => tier.min > quantity);
const unitPrice = (price, quantity) => Math.round(price * (1 - tierOf(quantity).off));
const range = (index) => { const next = tiers[index + 1]; return next ? `${tiers[index].min}–${next.min - 1}` : `Từ ${tiers[index].min}`; };
// Doanh số = tổng các đơn đã đặt (trừ đơn còn chờ thanh toán).
const revenue = () => SAB.shared.orders.filter((order) => order.status !== 'wait').reduce((sum, order) => sum + (order.total || 0), 0);
const rankAt = () => ranks.findLastIndex((rank) => revenue() >= rank.minRevenue);
const rank = () => ranks[Math.max(0, rankAt())];
const sumOf = (items) => items.reduce((sum, item) => sum + (item.price ?? 0) * item.quantity, 0);
const missing = (items) => Math.max(0, minOrder - sumOf(items));

const tierTable = () => `<table class="ws-table"><tr><th>Số lượng / sản phẩm</th><th>Chiết khấu</th></tr>${tiers.map((tier, index) => `<tr><td>${range(index)}</td><td>−${pct(tier.off)} giá bán lẻ</td></tr>`).join('')}</table>`;

SAB.feature(ID, {
  slots: {
    // Giá theo bậc số lượng. Chưa biết số lượng (danh sách, chi tiết) thì tính bậc đầu.
    'product.price': (product) => (!isAgent() || product.price == null) ? null : { price: unitPrice(product.price, product.quantity || 1), oldPrice: product.price, isFlashSale: false },
    'product.badge': (product) => (!isAgent() || product.price == null) ? null : { html: `<span class="ws-tag">Giá đại lý từ ${money(unitPrice(product.price, tiers[tiers.length - 1].min))}</span>` },
    'product.quantity': ({ product, quantity }) => {
      if (!isAgent() || product.price == null) return null;
      const next = nextTier(quantity);
      return { html: `<div class="ws-tip"><b>Bậc −${pct(tierOf(quantity).off)}</b>${next ? ` · mua thêm ${next.min - quantity} để đạt −${pct(next.off)}` : ' · bậc cao nhất'}<br>Thành tiền ${money(unitPrice(product.price, quantity) * quantity)}</div>` };
    },
    'product.info': (product) => (!isAgent() || product.price == null) ? null : { html: `<section class="ws-box"><b>Bảng giá đại lý ${SAB.ui.demoTag()}</b><table class="ws-table"><tr><th>Số lượng</th><th>Chiết khấu</th><th>Đơn giá</th></tr>${tiers.map((tier, index) => `<tr><td>${range(index)}</td><td>−${pct(tier.off)}</td><td>${money(unitPrice(product.price, tier.min))}</td></tr>`).join('')}</table><small>Đơn tối thiểu ${money(minOrder)} (tính theo tổng giá trị đơn) khi thanh toán.</small></section>` },
    'cart.notice': ({ items }) => (!isAgent() || !items.length || !missing(items)) ? null : { html: `<div class="ws-warn">Đơn đại lý tối thiểu ${money(minOrder)}. Còn thiếu ${money(missing(items))}: hãy thêm sản phẩm để gom đơn.</div>` },
    'checkout.rule': ({ items }) => (!isAgent() || !missing(items)) ? null : { block: true, message: `Đơn đại lý tối thiểu ${money(minOrder)}. Hãy thêm sản phẩm để gom đơn.` },
    'checkout.shipping': () => (isAgent() && freeShipping) ? { free: true, label: 'Quyền lợi đại lý' } : null,
    'checkout.discount': ({ subtotal }) => {
      const current = rank();
      return (!isAgent() || !current.extraOff) ? null : { amount: Math.round(subtotal * current.extraOff), html: `<div class="ws-note">Chiết khấu hạng ${esc(current.name)} (−${pct(current.extraOff)})</div>` };
    },
    'agent.section': () => ({ html: `<section class="ws-box ws-card"><b>Điều kiện đặt hàng đại lý ${SAB.ui.demoTag()}</b>
      <div class="ws-term"><b>1. Giá trị đơn tối thiểu</b><p>${money(minOrder)} cho mỗi đơn, tính theo tổng giá trị đơn. Được gom nhiều sản phẩm khác nhau để đủ mức tối thiểu.</p></div>
      <div class="ws-term"><b>2. Chiết khấu theo số lượng từng sản phẩm</b>${tierTable()}<p>Tính riêng từng sản phẩm, không cộng dồn giữa các sản phẩm khác nhau.</p></div>
      ${freeShipping ? '<div class="ws-term"><b>3. Giao hàng</b><p>Miễn phí vận chuyển mọi đơn đại lý.</p></div>' : ''}
      <div class="ws-term"><b>${freeShipping ? 4 : 3}. Hạng đại lý</b>${ranks.map((item) => `<p>${esc(item.name)}${item.minRevenue ? ` (doanh số từ ${money(item.minRevenue)})` : ''}: ${item.extraOff ? `thêm ${pct(item.extraOff)} mọi đơn` : 'chiết khấu theo bậc số lượng'}.</p>`).join('')}</div></section>` }),
    'account.row': () => isAgent() ? { icon: 'star', label: 'Hạng đại lý', right: rank().name, action: 'wholesale:rank', order: 34 } : null
  },
  open: { 'wholesale-rank': () => SAB.go('wholesale-rank') },
  screens: {
    'wholesale-rank'() {
      const at = Math.max(0, rankAt()), current = ranks[at], next = ranks[at + 1], have = revenue();
      const share = next ? Math.min(100, (have - current.minRevenue) / (next.minRevenue - current.minRevenue) * 100) : 100;
      return { title: 'Hạng đại lý', body: `<section class="ws-card ws-hero"><span class="ws-ic">${icon('star', 34, 1.4)}</span><h2>${esc(current.name)}</h2>
        <p>Doanh số: <b>${have ? money(have) : 'Chưa có'}</b> ${SAB.ui.demoTag()}</p>
        <div class="ws-bar"><i style="width:${share}%"></i></div>
        <small>${next ? `Cần thêm ${money(next.minRevenue - have)} để đạt hạng ${esc(next.name)}` : 'Bạn đang ở hạng cao nhất'}</small></section>
        ${ranks.map((item, index) => `<section class="ws-card${index === at ? ' ws-on' : ''}"><b>${esc(item.name)}${index === at ? ' · hạng hiện tại' : ''}</b><small>${item.minRevenue ? `Từ ${money(item.minRevenue)}` : 'Hạng khởi đầu'}</small><ul>${(item.benefits || []).map((text) => `<li>${esc(text)}</li>`).join('')}</ul></section>`).join('')}` };
    }
  },
  actions: { rank: () => SAB.go('wholesale-rank') }
});
