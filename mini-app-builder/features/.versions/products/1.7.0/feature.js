const { esc, money, icon, act, chevron } = SAB.ui;
const ID = 'products';
const { products, categories } = SAB.data(ID);
const label = SAB.option(ID, 'label');
const byId = (id) => products.find((product) => product.id === String(id));

// Giá đang áp dụng. Flash Sale đổi giá qua chỗ gắn product.price.
// quantity (tùy chọn): số lượng đang mua, để tính năng như giá sỉ theo bậc tính đúng giá.
function priceOf(product, quantity) {
  const offer = SAB.slot('product.price', quantity ? { ...product, quantity } : product)[0];
  if (offer) return { now: offer.price, old: offer.oldPrice ?? product.price, regular: product.price, isFlashSale: Boolean(offer.isFlashSale ?? true) };
  return { now: product.price, old: product.oldPrice, regular: product.price, isFlashSale: false };
}
function priceTag(product, quantity) {
  const { now, old } = priceOf(product, quantity);
  if (now == null) return '<span class="price">Giá liên hệ</span>';
  return `<span class="price">${money(now)}</span>${old > now ? `<span class="old">${money(old)}</span>` : ''}`;
}
const photoSrc = (product) => (Array.isArray(product?.images) && product.images[0]) || product?.image || '';
const photo = (product) => photoSrc(product) ? `<img class="pr-img" src="${esc(photoSrc(product))}" alt="${esc(product.name)}">` : `<span class="pr-none">${icon('box', 44, 1)}</span>`;
const badge = (product) => SAB.slot('product.badge', product).map((part) => part.html).join('');
// Món đã có khu riêng ở Trang chủ (ví dụ Flash Sale) thì không lặp lại ở khu nổi bật.
const featured = () => products.filter((product) => !SAB.slot('product.section', product).length).slice(0, SAB.option(ID, 'featured'));
const maxStock = (product) => (Number(product?.stock) > 0 ? Number(product.stock) : 99);
// Món chưa có giá thì không mua và không cho vào giỏ, chỉ còn nút liên hệ tư vấn.
const sellable = (product, intent) => priceOf(product).now != null && SAB.can(intent);

const card = (product) => `<div class="pr-card"><button type="button" class="pr-link" ${act('do:product.open', product.id)}><span class="pr-im">${photo(product)}</span><span class="pr-in"><span class="n">${esc(product.name)}</span><span class="sz">${esc(product.size)}</span><span class="pr">${priceTag(product)}</span></span></button>${badge(product) ? `<div class="pr-badge">${badge(product)}</div>` : ''}${
  sellable(product, 'cart.add') ? `<button type="button" class="pr-plus" ${act('products:pick', { id: product.id, intent: 'cart.add', openCart: true })} aria-label="Thêm ${esc(product.name)} vào giỏ">${icon('plus', 18, 2.4)}</button>` : ''}</div>`;

// Nút cuối trang: có Giỏ hàng/Thanh toán hiện đủ 3 nút (Chat ngay, Thêm vào giỏ hàng, Mua ngay).
function buttons(product) {
  const add = sellable(product, 'cart.add'), buy = sellable(product, 'buy.now'), ask = SAB.can('contact.ask');
  const extra = SAB.slot('product.action', product).map((part) => part.html);
  const main = [...extra];
  if (add) main.push(`<button type="button" class="bo" ${act('products:pick', { id: product.id, intent: 'cart.add' })}>Thêm vào giỏ hàng</button>`);
  if (add || buy) main.push(`<button type="button" class="bf" ${act('products:pick', { id: product.id, intent: add ? 'cart.add' : 'buy.now', openCart: true })}>Mua ngay</button>`);
  else if (ask) main.push(`<button type="button" class="bf" ${act('do:contact.ask', { about: product.name })}>Liên hệ tư vấn</button>`);
  const chat = (add || buy) && ask ? `<button type="button" class="pr-chat" ${act('do:contact.ask', { about: product.name })}>${icon('chat', 24, 1.6)}Chat ngay</button>` : '';
  return chat + main.join('');
}

function pick(value) {
  if (SAB.needMember('products:pick', value)) return;
  SAB.my(ID).quantity = 1;
  SAB.sheet('product-quantity', value);
}

const FRIENDS = [['An', '#4a6fa5'], ['Bình', '#9a5279'], ['Chi', '#6f5ba7'], ['Dũng', '#3f7480'], ['Lan', '#a85a16']];
const avatar = ([name, color]) => `<span class="pr-av" style="background:${color}">${name[0]}</span>`;
const shareCard = (product) => `<div class="pr-share"><small>${icon('grid', 12)} Mini App</small><div class="br">${SAB.ui.brandMark('')}${esc(SAB.client.brand.name)}</div><p>${esc(product.name)}</p><div class="pi">${photo(product)}</div></div>`;

SAB.feature(ID, {
  initial: () => ({ category: 0, view: 0, quantity: 1, query: '', friends: [] }),
  provides: {
    product: byId,
    products: () => products,
    productPrice: (id) => byId(id) && priceOf(byId(id)).now,
    // Khóa là mã món, hoặc { id, quantity } khi cần giá theo số lượng.
    productPricing: (key) => { const { id, quantity } = typeof key === 'object' ? key : { id: key }; return byId(id) && priceOf(byId(id), quantity); },
    productPhoto: (id) => byId(id) ? photo(byId(id)) : ''
  },
  slots: {
    tab: () => ({ icon: 'grid', label, screen: 'products', action: 'do:product.browse' }),
    'home.shortcut': () => ({ icon: 'grid', label, action: 'do:product.browse', order: 10 }),
    'home.block': () => featured().length && ({ order: 20, html: `<div class="sec"><b>${esc(label)} nổi bật</b><button type="button" ${act('do:product.browse')}>Xem tất cả ${icon('chev', 12, 2)}</button></div><div class="pr-grid">${featured().map(card).join('')}</div>` })
  },
  handles: {
    'product.browse': () => SAB.root('products'),
    'product.pick': (value) => pick(value), // { id, intent }: chọn số lượng rồi làm việc intent.
    'product.open': (id) => { SAB.my(ID).view = 0; SAB.go('product-detail', { id }); }
  },
  open: {
    'product-detail': () => { SAB.root('products'); SAB.my(ID).view = 0; SAB.go('product-detail', { id: products[0].id }); }
  },
  screens: {
    products() {
      const my = SAB.my(ID), word = my.query.toLocaleLowerCase('vi');
      const list = products.filter((product) => (!my.category || product.category === categories[my.category - 1]) && (product.name.toLocaleLowerCase('vi').includes(word) || String(product.sku || '').toLocaleLowerCase('vi').includes(word)));
      const extra = SAB.slot('products.category').map((part) => `<button type="button" class="chip" ${act(part.action)}>${part.html}</button>`).join('');
      return { title: label, footer: SAB.slot('products.footer').map((part) => part.html).join(''), body: `<div class="pr-search">${icon('search', 18)}<input data-bind="products.q" data-enter="products-find" value="${esc(my.query)}" placeholder="Tìm theo tên hoặc mã SKU" aria-label="Tìm theo tên hoặc mã SKU"><button type="button" id="products-find" ${act('products:search')}>Tìm</button></div>
        <div class="chips">${['Tất cả', ...categories].map((name, index) => `<button type="button" class="chip" aria-pressed="${index === my.category}" ${act('products:category', index)}>${esc(name)}</button>${index ? '' : extra}`).join('')}</div>
        ${list.length ? `<div class="pr-grid">${list.map(card).join('')}</div>` : SAB.ui.empty({ icon: 'search', title: 'Chưa tìm thấy', text: 'Thử từ khóa hoặc danh mục khác.', button: `<button type="button" class="btn" ${act('products:clear')}>Xem tất cả</button>` })}` };
    },
    'product-detail'({ id }) {
      const product = byId(id);
      const images = Array.isArray(product.images) && product.images.length ? product.images : (product.image ? [product.image] : []);
      const count = images.length;
      const view = count > 1 ? SAB.my(ID).view % count : 0;
      const picture = count ? `<img class="pr-img" src="${esc(images[view])}" alt="${esc(product.name)}">` : photo(product);
      const facts = [...(product.attributes || []), { label: 'Danh mục', value: product.category }].filter((fact) => fact.value);
      return { title: `Chi tiết ${label.toLocaleLowerCase('vi')}`, footerClass: 'pr-foot', footer: buttons(product),
        body: `<div class="pr-gal">${picture}<button type="button" class="pr-sh" ${act('products:share', id)} aria-label="Chia sẻ">${icon('share', 24, 1.7)}</button>${count > 1 ? `<button type="button" class="pr-cnt" ${act('products:view')} aria-label="Xem ảnh tiếp theo">${view + 1}/${count}</button>` : ''}</div>
        <div class="pr-info">${product.sku ? `<div class="pr-sku">SKU: ${esc(product.sku)}</div>` : ''}<h1>${esc(product.name)}</h1><div>${priceTag(product)}</div>${badge(product)}</div>
        ${SAB.slot('product.info', product).map((part) => part.html).join('')}
        <button type="button" class="pr-bar" ${act('products:share', id)}><span class="c">${icon('share', 19)}</span><b>Chia sẻ ngay cho bạn bè</b>${icon('arrowR', 24, 1.6)}</button>
        <section class="pr-text"><h3>Thông tin chi tiết</h3>${product.description ? `<p>${esc(product.description)}</p>` : ''}${facts.length ? `<p>${facts.map((fact) => `<b>${esc(fact.label)}:</b> ${esc(fact.value)}`).join('<br>')}</p>` : ''}</section>` };
    }
  },
  sheets: {
    'product-quantity'({ id, intent, openCart }) {
      const product = byId(id), { quantity } = SAB.my(ID), max = maxStock(product);
      const step = (by, sign, off) => `<button type="button" ${act('products:quantity', { by, max })}${off ? ' disabled' : ''} aria-label="${by < 0 ? 'Bớt' : 'Thêm'}">${sign}</button>`;
      return `<div class="pr-pick"><span class="th">${photo(product)}</span><div class="m"><b>${esc(product.name)}</b><div>${priceTag(product, quantity)}</div>${Number(product.stock) > 0 ? `<small>Kho: ${product.stock}</small>` : ''}</div><button type="button" class="x" ${act('core:close')} aria-label="Đóng">${icon('x', 24, 1.6)}</button></div>
        ${SAB.slot('product.quantity', { product, quantity }).map((part) => part.html).join('')}
        <div class="pr-qty"><span>Số lượng</span><span class="step">${step(-1, '−', quantity <= 1)}<b>${quantity}</b>${step(1, '+', quantity >= max)}</span></div><button type="button" class="bigbtn" ${act('products:confirm', { id, intent, openCart })}>Xác nhận</button>`;
    }
  },
  overlays: {
    'product-share'({ id }) {
      return `<button type="button" class="mask" ${act('core:close')} aria-label="Đóng"></button><div class="pr-modal"><h3>Chia sẻ đường dẫn</h3><p>Chia sẻ ngay ${esc(byId(id).name)} cho bạn bè trên Zalo nhé!</p><div class="two"><button type="button" ${act('products:copy')}>${icon('copy', 26, 1.6)}Sao chép đường dẫn</button><button type="button" class="z" ${act('products:friends', id)}>${icon('chat', 26, 1.6)}Gửi bạn bè trên Zalo</button></div><button type="button" class="skip" ${act('core:close')}>Bỏ qua</button></div>`;
    },
    'product-friends'({ id }) {
      const chosen = SAB.my(ID).friends;
      return `<div class="pr-zalo"><div class="zh"><button type="button" class="x" ${act('core:close')} aria-label="Đóng">${icon('x', 24, 1.6)}</button><div><b>Chia sẻ</b><small>Đã chọn: ${chosen.length}</small></div></div><div class="zl">${FRIENDS.map((friend, index) => `<button type="button" class="zc" aria-pressed="${chosen.includes(index)}" ${act('products:friend', index)}><span class="ck">${chosen.includes(index) ? icon('check', 14, 2.8) : ''}</span>${avatar(friend)}${friend[0]}</button>`).join('')}</div>
        <div class="zp">${shareCard(byId(id))}<button type="button" class="zsend" ${act('products:send', id)}${chosen.length ? '' : ' disabled'}>${icon('send', 20)} Gửi</button></div></div>`;
    },
    'product-sent'({ id }) {
      const { friends } = SAB.my(ID);
      return `<div class="pr-zalo blue"><div class="zh"><button type="button" class="x" ${act('core:close')} aria-label="Quay lại">${icon('back', 24)}</button>${avatar(FRIENDS[friends[0]])}<b>${FRIENDS[friends[0]][0]}</b></div><div class="zchat">${shareCard(byId(id))}<small>Đã gửi${friends.length > 1 ? ` cho ${friends.length} người` : ''}</small></div></div>`;
    }
  },
  actions: {
    category(index) { SAB.my(ID).category = index; },
    search() { SAB.my(ID).query = (SAB.form['products.q'] || '').trim(); if (!SAB.my(ID).query) SAB.toast('Nhập tên cần tìm'); },
    clear() { Object.assign(SAB.my(ID), { query: '', category: 0 }); },
    view() { SAB.my(ID).view += 1; },
    pick: (value) => pick(value),
    quantity({ by, max }) { const my = SAB.my(ID); my.quantity = Math.min(max, Math.max(1, my.quantity + by)); },
    confirm({ id, intent, openCart }) { SAB.close(); SAB.do(intent, { id, quantity: SAB.my(ID).quantity, openCart: Boolean(openCart) }); },
    share(id) { SAB.my(ID).friends = []; SAB.overlay('product-share', { id }); },
    copy() { SAB.close(); SAB.toast('Đã sao chép đường dẫn'); },
    friends(id) { SAB.overlay('product-friends', { id }); },
    friend(index) { const { friends } = SAB.my(ID), at = friends.indexOf(index); if (at < 0) friends.push(index); else friends.splice(at, 1); },
    send(id) { SAB.overlay('product-sent', { id }); SAB.toast('Đã gửi cho bạn bè (mô phỏng)'); }
  }
});
