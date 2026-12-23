const { esc, number, money, icon, act } = SAB.ui;
const ID = 'checkout';
const { shipping, payments, areas, address, illustrative } = SAB.data(ID);
const STATUS = [['wait', 'Chờ thanh toán', 'boxclock'], ['process', 'Đang xử lý', 'handbox'], ['shipping', 'Đang giao', 'truck'], ['received', 'Đánh giá', 'star']];
const NEXT = { wait: ['process', 'Tôi đã chuyển khoản'], process: ['shipping', 'Giả lập: cửa hàng giao hàng'], shipping: ['received', 'Đã nhận hàng'] };
const statusName = (id) => STATUS.find(([key]) => key === id)[1];
const way = (id) => payments.find((item) => item.id === id);
const photo = (id) => SAB.read('productPhoto', id);

// Món hàng kèm giá đang áp dụng. Đặt xong thì giá này được ghi lại trong đơn, không tính lại nữa.
const priced = (items) => items.map(({ id, quantity }) => {
  const product = SAB.read('product', id);
  const pricing = SAB.read('productPricing', { id, quantity }) || { now: SAB.read('productPrice', id), regular: product.price, isFlashSale: false };
  return {
    id,
    sku: product.sku || '',
    category: product.category || '',
    quantity,
    name: product.name,
    size: product.size,
    price: pricing.now ?? 0,
    regularPrice: pricing.regular ?? 0,
    unpriced: pricing.now == null,
    isFlashSale: Boolean(pricing.isFlashSale)
  };
});

// Nơi duy nhất tính tiền: tạm tính, trừ voucher, cộng phí giao.
function totals(items) {
  const allUnpriced = items.length > 0 && items.every((item) => item.unpriced);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const offers = SAB.slot('checkout.discount', { subtotal, items }), free = SAB.slot('checkout.shipping', { subtotal }).find((part) => part.free);
  const discount = Math.min(subtotal, offers.reduce((sum, part) => sum + part.amount, 0));
  const enough = shipping.freeFrom != null && subtotal >= shipping.freeFrom;
  const ship = allUnpriced || enough || free ? 0 : shipping.fee;
  return { subtotal, discount, ship, total: subtotal - discount + ship, allUnpriced, shipNote: !ship && shipping.fee && !allUnpriced ? (enough ? `Đơn từ ${money(shipping.freeFrom)}` : free.label) : '', html: offers.map((part) => part.html).join('') };
}

function createOrder(items, pay, status, sample = false) {
  const my = SAB.my(ID), list = priced(items);
  const { subtotal, discount, ship, total, allUnpriced } = sample ? (({ subtotal: sum, ship: fee, allUnpriced: unp }) => ({ subtotal: sum, discount: 0, ship: fee, total: sum + fee, allUnpriced: unp }))(totals(list)) : totals(list);
  my.count += 1;
  return { id: `DH${100200 + my.count}`, date: new Date().toLocaleDateString('vi-VN'), items: list, subtotal, discount, ship, total, allUnpriced, pay, status, sample };
}

function start(items, source) {
  if (SAB.needMember('do:checkout.start', { items, source })) return;
  // Tính năng khác có thể chặn đặt hàng (ví dụ đơn tối thiểu của đại lý) bằng chỗ nối checkout.rule.
  const blocked = SAB.slot('checkout.rule', { items: priced(items) }).find((part) => part.block);
  if (blocked) return SAB.toast(blocked.message);
  Object.assign(SAB.my(ID), { items, source });
  SAB.go('checkout');
}
function openAddress(index) {
  const value = SAB.my(ID).addresses[index] || { name: '', phone: '', area: '', line: '', main: false };
  for (const key of ['name', 'phone', 'area', 'line', 'main']) SAB.form[`address.${key}`] = value[key];
  SAB.sheet('checkout-address', { index });
}

const itemRow = (item, quantity = true) => `<div class="ck-item"><span class="th">${photo(item.id)}</span><div class="m">${esc(item.name)}<small>${esc(item.size)}${item.size ? ' · ' : ''}x${item.quantity}</small></div>${quantity ? `<b>${item.unpriced ? 'Giá liên hệ' : money(item.price * item.quantity)}</b>` : ''}</div>`;

// Đơn mẫu cho các mẫu tin Zalo khi khách chưa đặt đơn nào.
function sampleOrder(status) {
  const my = SAB.my(ID);
  my.sample ||= createOrder(SAB.read('products').filter((item) => SAB.read('productPrice', item.id) != null).slice(0, 2).map(({ id }) => ({ id, quantity: 1 })), payments[payments.length - 1].id, status, true);
  my.sample.status = status;
  return my.sample;
}
const person = () => SAB.shared.member || SAB.client.member;
function message(id, title, status, lines, buttons) {
  return { id, view() {
    const order = sampleOrder(status);
    return { title, time: order.date, lines: lines(order), fields: [['Mã đơn hàng', order.id], ['Ngày đặt', order.date], ['Trạng thái', statusName(status)], ['Tổng tiền', money(order.total)]],
      buttons: buttons || [{ label: 'Xem chi tiết đơn hàng', action: 'checkout:see', value: status }] };
  } };
}
const brand = esc(SAB.client.brand.name);

SAB.feature(ID, {
  initial: () => ({ items: [], source: '', pay: null, addresses: [{ name: SAB.client.member.name, phone: SAB.client.member.phone, ...address, main: true }], chosen: 0, tab: 'wait', count: 0, sample: null }),
  slots: {
    'home.shortcut': () => ({ icon: 'clip', label: 'Đơn hàng', action: 'checkout:orders', order: 55 }),
    'account.row': () => {
      const orders = SAB.shared.orders, count = (id) => orders.filter((order) => order.status === id).length;
      return { icon: 'clip', label: 'Đơn hàng', right: 'Xem tất cả', action: 'checkout:orders', order: 10,
        after: `<div class="ck-status">${STATUS.map(([id, name, symbol]) => `<button type="button" ${act('checkout:orders', id)}>${icon(symbol, 34, 1.2)}<span>${name}</span>${count(id) ? `<em>${count(id)}</em>` : ''}</button>`).join('')}</div>${SAB.ui.row({ icon: 'book', label: 'Sổ địa chỉ', action: 'checkout:addresses' })}` };
    },
    'oa.message': () => ({ list: [
      message('order', 'Đặt hàng thành công', 'wait', () => [`${brand} cảm ơn <b>${esc(person().name)}</b> đã đặt hàng. Thông tin đơn của bạn:`]),
      message('paid', 'Xác nhận thanh toán thành công', 'process', (order) => [`Xin chào <b>${esc(person().name)}</b>,`, `Đơn hàng <b>${order.id}</b> đã được xác nhận thanh toán.`]),
      message('shipped', 'Đơn hàng đang được giao', 'shipping', (order) => [`<b>${esc(person().name)}</b> ơi, đơn hàng <b>${order.id}</b> đang trên đường tới bạn.`]),
      message('thanks', 'Cảm ơn bạn đã mua hàng', 'received', () => [`Cảm ơn <b>${esc(person().name)}</b> đã chọn ${brand}. Mong bạn hài lòng với sản phẩm vừa nhận.`], [{ label: 'Truy cập Mini App', action: 'core:home' }])
    ] })
  },
  handles: {
    'buy.now': ({ id, quantity }) => start([{ id, quantity }], 'now'),
    'checkout.start': ({ items, source }) => start(items, source)
  },
  open: {
    checkout() { const first = SAB.read('products').find((item) => SAB.read('productPrice', item.id) != null); if (first) start(SAB.my(ID).items.length ? SAB.my(ID).items : [{ id: first.id, quantity: 1 }], SAB.my(ID).source || 'now'); },
    orders() { SAB.root('account'); if (!SAB.needMember('checkout:orders')) SAB.go('orders'); },
    addresses() { SAB.root('account'); if (!SAB.needMember('checkout:addresses')) SAB.go('addresses'); },
    ...Object.fromEntries(['order', 'paid', 'shipped', 'thanks'].map((id) => [`msg-${id}`, () => SAB.do('oa.show', id)]))
  },
  screens: {
    checkout() {
      const my = SAB.my(ID), items = priced(my.items), sum = totals(items), to = my.addresses[my.chosen], pay = way(my.pay);
      const line = (label, value, note = '', kind = '') => `<div class="ck-line ${kind}"><span>${label}${note ? `<small>${esc(note)}</small>` : ''}</span><span>${value}</span></div>`;
      return { title: 'Thanh toán', footerClass: 'ck-foot', footer: `<div class="ck-total"><span>Tổng thanh toán</span><b>${sum.allUnpriced ? 'Giá liên hệ' : money(sum.total)}</b></div><button type="button" class="bigbtn" ${act('checkout:place')}>Đặt hàng</button>`,
        body: `<section class="ck-box"><div class="hd"><h3>Người nhận hàng</h3><button type="button" ${act('checkout:pickAddress')}>Thay đổi</button></div>${to ? `<p>${icon('user', 18)}<b>${esc(to.name)} | ${esc(to.phone)}</b></p><p>${icon('pin', 18)}${esc(to.line)}, ${esc(to.area)}</p>` : '<p>Chưa có địa chỉ nhận hàng</p>'}</section><div class="ck-mail"></div>
        <section class="ck-box"><h3>Sản phẩm đã chọn (${items.reduce((count, item) => count + item.quantity, 0)})</h3>${items.map((item) => itemRow(item)).join('')}<label class="ck-note">Ghi chú<input data-bind="checkout.note" value="${esc(SAB.form['checkout.note'])}" placeholder="Lưu ý cho người bán"></label></section>
        ${sum.html}
        <section class="ck-box"><h3>Phương thức thanh toán</h3><button type="button" class="ck-way" ${act('checkout:pickPay')}>${icon(pay ? pay.icon : 'wallet', 24, 1.6)}<span>${esc(pay ? pay.label : 'Chọn phương thức thanh toán')}</span>${SAB.ui.chevron()}</button></section>
        <section class="ck-box"><h3>Chi tiết thanh toán</h3>${line('Tạm tính', sum.allUnpriced ? 'Giá liên hệ' : money(sum.subtotal))}${sum.discount ? line('Giảm giá', `−${money(sum.discount)}`, '', 'less') : ''}${line('Phí vận chuyển', sum.ship ? money(sum.ship) : 'Miễn phí', sum.shipNote)}</section>` };
    },
    orders() {
      const { tab } = SAB.my(ID), orders = SAB.shared.orders, list = orders.filter((order) => order.status === tab);
      const card = (order) => {
        const bank = order.status === 'wait' && way(order.pay)?.bank, next = NEXT[order.status];
        return `<article class="ck-order"><div class="top-line"><span><b>#${order.id}</b> · ${order.date}</span><strong>${statusName(order.status)}</strong></div>${order.items.map((item) => itemRow(item, false)).join('')}
          ${bank ? `<div class="ck-bank"><b>Chuyển khoản tới</b> ${illustrative ? SAB.ui.demoTag() : ''}<br>${esc(bank.name)} · ${esc(bank.number)}<br>${esc(bank.owner)}<br>Nội dung: ${order.id}</div>` : ''}
          <div class="end"><span>${esc(way(order.pay)?.label)}<br><b>Tổng: ${order.allUnpriced ? 'Giá liên hệ' : money(order.total)}</b></span>${next ? `<button type="button" ${act('checkout:next', order.id)}>${next[1]}</button>` : order.rated ? '<span>Đã đánh giá</span>' : `<button type="button" ${act('checkout:rate', order.id)}>Đánh giá</button>`}</div></article>`;
      };
      return { title: 'Đơn hàng', body: `<div class="ck-tabs">${STATUS.map(([id, name]) => `<button type="button" aria-pressed="${tab === id}" ${act('checkout:tab', id)}>${name}${orders.some((order) => order.status === id) ? ` (${orders.filter((order) => order.status === id).length})` : ''}</button>`).join('')}</div>
        ${list.length ? list.map(card).join('') : SAB.ui.empty({ icon: 'box', title: 'Chưa có đơn hàng', text: 'Đơn ở trạng thái này sẽ hiện tại đây.', button: `<button type="button" class="btn" ${act('do:product.browse')}>Chọn hàng</button>` })}` };
    },
    addresses({ pick } = {}) {
      const { addresses, chosen } = SAB.my(ID);
      return { title: 'Sổ địa chỉ', body: `${pick ? '<p class="hint">Chọn địa chỉ nhận hàng cho đơn này</p>' : ''}${addresses.map((item, index) => `<button type="button" class="ck-address"${pick ? ` aria-pressed="${index === chosen}"` : ''} ${act(pick ? 'checkout:choose' : 'checkout:edit', index)}><span><b>${esc(item.name)}</b>${esc(item.phone)}<br>${esc(item.line)}, ${esc(item.area)}${item.main ? '<em>Mặc định</em>' : ''}</span>${SAB.ui.chevron()}</button>`).join('')}<button type="button" class="ck-address" ${act('checkout:edit', -1)}><span><b>Thêm địa chỉ mới</b></span>${icon('plus', 24, 1.4)}</button>` };
    }
  },
  sheets: {
    'checkout-pay': () => `${SAB.ui.sheetHead('Phương thức thanh toán')}${payments.map((item) => `<button type="button" class="ck-way" aria-pressed="${SAB.my(ID).pay === item.id}" ${act('checkout:pay', item.id)}>${icon(item.icon, 24, 1.6)}<span>${esc(item.label)}</span>${SAB.my(ID).pay === item.id ? icon('check', 20, 2) : ''}</button>`).join('')}`,
    'checkout-address'({ index }) {
      const value = (key) => SAB.form[`address.${key}`];
      const field = (label, key, hint) => `<label>${label}<input data-bind="address.${key}" value="${esc(value(key))}" placeholder="${hint}"></label>`;
      return `${SAB.ui.sheetHead(index < 0 ? 'Thêm địa chỉ' : 'Sửa địa chỉ')}<div class="ck-form">${field('Họ và tên', 'name', 'Nhập họ và tên')}${field('Số điện thoại', 'phone', 'Nhập số điện thoại')}<label>Khu vực<select data-bind="address.area"><option value="">Chọn khu vực</option>${areas.map((area) => `<option${value('area') === area ? ' selected' : ''}>${esc(area)}</option>`).join('')}</select></label>${field('Địa chỉ cụ thể', 'line', 'Số nhà, tên đường')}<label class="check"><input type="checkbox" data-bind="address.main"${value('main') ? ' checked' : ''}> Đặt làm địa chỉ mặc định</label></div><button type="button" class="bigbtn" ${act('checkout:saveAddress', index)}>Lưu địa chỉ</button>`;
    }
  },
  actions: {
    orders(tab) { if (SAB.needMember('checkout:orders', tab)) return; SAB.my(ID).tab = tab || SAB.shared.orders[0]?.status || 'wait'; SAB.go('orders'); },
    addresses() { if (!SAB.needMember('checkout:addresses')) SAB.go('addresses'); },
    pickAddress: () => SAB.go('addresses', { pick: true }),
    choose(index) { SAB.my(ID).chosen = index; SAB.back(); },
    edit: (index) => openAddress(index),
    saveAddress(index) {
      const my = SAB.my(ID), value = Object.fromEntries(['name', 'phone', 'area', 'line'].map((key) => [key, String(SAB.form[`address.${key}`] || '').trim()]));
      if (Object.values(value).some((text) => !text)) return SAB.toast('Vui lòng nhập đủ thông tin');
      if (!/^0\d{9}$/.test(value.phone.replace(/[\s.]/g, ''))) return SAB.toast('Số điện thoại chưa đúng');
      value.main = Boolean(SAB.form['address.main']) || !my.addresses.some((item, at) => item.main && at !== index);
      if (value.main) for (const item of my.addresses) item.main = false;
      const at = index < 0 ? my.addresses.length : index;
      my.addresses[at] = value;
      if (SAB.params.pick || value.main) my.chosen = at;
      SAB.close();
      SAB.toast('Đã lưu địa chỉ');
    },
    pickPay: () => SAB.sheet('checkout-pay'),
    pay(id) { SAB.my(ID).pay = id; SAB.close(); },
    place() {
      const my = SAB.my(ID);
      if (!my.addresses[my.chosen]) return SAB.toast('Vui lòng thêm địa chỉ nhận hàng');
      if (!my.pay) { SAB.sheet('checkout-pay'); return SAB.toast('Vui lòng chọn phương thức thanh toán'); }
      const order = createOrder(my.items, my.pay, way(my.pay).bank ? 'wait' : 'process');
      SAB.shared.orders.unshift(order);
      SAB.emit('order.placed', { order, source: my.source });
      Object.assign(my, { items: [], source: '', pay: null, tab: order.status });
      delete SAB.form['checkout.note'];
      SAB.root('account');
      SAB.go('orders');
      SAB.toast(order.status === 'wait' ? 'Đặt hàng thành công, vui lòng chuyển khoản' : 'Đặt hàng thành công');
    },
    tab(id) { SAB.my(ID).tab = id; },
    next(id) {
      const order = SAB.shared.orders.find((item) => item.id === id);
      order.status = NEXT[order.status][0];
      SAB.my(ID).tab = order.status;
      if (order.status === 'received') SAB.emit('order.received', { order });
    },
    rate(id) { SAB.shared.orders.find((item) => item.id === id).rated = true; SAB.toast('Cảm ơn bạn đã đánh giá'); },
    // Từ tin Zalo mở đơn mẫu.
    see(status) {
      const order = sampleOrder(status);
      if (!SAB.shared.orders.includes(order)) SAB.shared.orders.unshift(order);
      SAB.root('account');
      SAB.my(ID).tab = status;
      if (!SAB.needMember('checkout:orders', status)) SAB.go('orders');
    }
  }
});
