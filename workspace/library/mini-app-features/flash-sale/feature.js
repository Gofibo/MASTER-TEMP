const { esc, money, icon, act } = SAB.ui;
const ID = 'flash-sale';
const { minutes, items, illustrative } = SAB.data(ID);
const running = () => SAB.my(ID).end > Date.now();
const offerOf = (product) => running() ? items.find((item) => item.id === product.id && item.sold < item.total) : undefined;
const cut = (item, product) => `−${Math.round((1 - item.price / product.price) * 100)}%`;

// Nút bên cạnh giá theo tính năng đang bật.
function button(product) {
  if (SAB.can('buy.now')) return `<button type="button" ${act('do:product.pick', { id: product.id, intent: 'buy.now' })}>Mua ngay</button>`;
  if (SAB.can('cart.add')) return `<button type="button" ${act('do:product.pick', { id: product.id, intent: 'cart.add' })}>Thêm vào giỏ hàng</button>`;
  return SAB.can('contact.ask') ? `<button type="button" ${act('do:contact.ask', { about: product.name })}>Liên hệ tư vấn</button>` : '';
}

// Thẻ nhỏ xếp một hàng ngang ở Trang chủ, vuốt để xem thêm.
function tile(item) {
  const product = SAB.read('product', item.id), share = Math.round(item.sold / item.total * 100);
  return `<button type="button" class="fl-tile" ${act('do:product.open', item.id)}><span class="off">${cut(item, product)}</span><span class="th">${SAB.read('productPhoto', item.id)}</span><span class="n">${esc(product.name)}</span><span class="price">${money(item.price)}</span><span class="old">${money(product.price)}</span><span class="fl-bar"><i style="width:${share}%"></i><span>${share >= 90 ? 'Sắp hết hàng' : `Đã bán ${item.sold}`}</span></span></button>`;
}
const onSale = () => items.filter((item) => offerOf(item));

SAB.feature(ID, {
  initial: () => ({ end: Date.now() + minutes * 60000 }),
  slots: {
    'home.block': () => onSale().length ? { order: 15, html: `<section class="fl-home"><div class="hd"><b>${icon('flash', 18, 2)} Flash Sale</b>${SAB.ui.countdown(SAB.my(ID).end)}<button type="button" ${act('flash-sale:open')}>Xem tất cả ${icon('chev', 12, 2)}</button></div><div class="fl-row">${onSale().map(tile).join('')}</div></section>` } : null,
    'product.section': (product) => offerOf(product) ? { name: 'flash-sale' } : null,
    'products.category': () => onSale().length ? { html: `${icon('flash', 13, 2.2)} Flash Sale`, action: 'flash-sale:open' } : null,
    'home.shortcut': () => ({ icon: 'flash', label: 'Flash Sale', action: 'flash-sale:open', order: 30 }),
    'product.price': (product) => { const item = offerOf(product); return item ? { price: item.price, oldPrice: product.price, isFlashSale: true } : null; },
    'product.badge': (product) => { const item = offerOf(product); return item ? { html: `<span class="fl-badge">${icon('flash', 11, 2.4)} Flash Sale ${cut(item, product)}</span>` } : null; },
    'oa.message': () => ({ list: [{ id: 'flash-sale', view: () => ({ title: 'Flash Sale đang diễn ra', time: 'Hôm nay', lines: [`Xin chào <b>${esc((SAB.shared.member || SAB.client.member).name)}</b>,`, `${esc(SAB.client.brand.name)} đang giảm giá một số sản phẩm, số lượng có hạn.`],
      items: items.slice(0, 3).map((item) => ({ html: SAB.read('productPhoto', item.id), title: SAB.read('product', item.id).name, note: money(item.price), action: 'do:product.open', value: item.id })), buttons: [{ label: 'Xem Flash Sale', action: 'flash-sale:open' }, { label: 'Truy cập Mini App', action: 'core:home' }] }) }] })
  },
  open: { 'msg-flash-sale': () => SAB.do('oa.show', 'flash-sale') },
  screens: {
    'flash-sale'() {
      if (!running()) return { title: 'Flash Sale', body: SAB.ui.empty({ icon: 'clock', title: 'Chương trình đã kết thúc', text: 'Giá các sản phẩm đã trở về giá thường.', button: `<button type="button" class="btn" ${act('do:product.browse')}>Xem tất cả</button>` }) };
      return { title: 'Flash Sale', body: `<section class="fl-hero"><h2>${icon('flash', 22, 2)} FLASH SALE</h2><p>Kết thúc sau ${SAB.ui.countdown(SAB.my(ID).end)}</p><small>Giá giảm tự áp dụng khi mua, số lượng có hạn ${illustrative ? SAB.ui.demoTag() : ''}</small></section>
        ${items.map((item) => { const product = SAB.read('product', item.id), share = Math.round(item.sold / item.total * 100), out = item.sold >= item.total;
          return `<article class="fl-item"><span class="off">${cut(item, product)}</span><span class="th">${SAB.read('productPhoto', item.id)}</span><div class="m"><button type="button" class="n" ${act('do:product.open', item.id)}>${esc(product.name)}</button><small>${esc(product.size)}</small><div><span class="price">${money(item.price)}</span><span class="old">${money(product.price)}</span></div><div class="fl-bar"><i style="width:${share}%"></i><span>${out ? 'Đã hết' : share >= 90 ? 'Sắp hết hàng' : `Đã bán ${item.sold}/${item.total}`}</span></div>${out ? '' : `<div class="go">${button(product)}</div>`}</div></article>`; }).join('')}` };
    }
  },
  actions: { open: () => SAB.root('flash-sale') }
});
