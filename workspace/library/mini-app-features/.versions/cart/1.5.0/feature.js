const { esc, money, icon, act } = SAB.ui;
const ID = 'cart';
const items = () => Object.entries(SAB.my(ID).items).map(([id, quantity]) => {
  const product = SAB.read('product', id);
  const pricing = SAB.read('productPricing', { id, quantity }) || { now: SAB.read('productPrice', id), old: product?.oldPrice };
  return { id, quantity, product, price: pricing.now, oldPrice: pricing.old };
});
const chosen = () => items().filter(({ id }) => SAB.my(ID).chosen.includes(id));
const count = (list) => list.reduce((sum, item) => sum + item.quantity, 0);
const total = (list) => list.reduce((sum, item) => sum + (item.price ?? 0) * item.quantity, 0);
const saved = (list) => list.reduce((sum, item) => sum + (item.oldPrice > (item.price ?? 0) && item.price != null ? (item.oldPrice - item.price) * item.quantity : 0), 0);
const maxStock = (product) => (Number(product?.stock) > 0 ? Number(product.stock) : 99);
const priceLabel = (value) => value == null ? 'Giá liên hệ' : money(value);
// Có Thanh toán thì đặt hàng, không có thì gửi danh sách món để được tư vấn.
const submitName = () => SAB.can('checkout.start') ? 'Thanh toán ngay' : 'Gửi yêu cầu tư vấn';
const tick = (on) => `<span class="ca-tick${on ? ' on' : ''}">${on ? icon('check', 15, 2.6) : ''}</span>`;

SAB.feature(ID, {
  initial: () => ({ items: {}, chosen: [] }),
  slots: {
    'home.shortcut': () => ({ icon: 'cart', label: 'Giỏ hàng', action: 'cart:open', order: 12 }),
    'header.action': () => { const size = count(items()); return { html: `<button type="button" class="hbtn ca-bag" ${act('cart:open')} aria-label="Giỏ hàng (${size} món)">${icon('cart', 21)}${size ? `<em>${size}</em>` : ''}</button>` }; },
    tab: () => ({ icon: 'cart', label: 'Giỏ hàng', sheet: 'cart', action: 'cart:open' }),
    'products.footer': () => { const list = chosen(); if (!list.length) return null; const allUnpriced = list.every((item) => item.price == null); return { html: `<button type="button" class="ca-mini" ${act('cart:open')} aria-label="Mở giỏ hàng">${icon('cart', 22)} ${count(items())}</button><button type="button" class="bigbtn" ${act('cart:submit')}>${submitName()} · ${allUnpriced ? 'Giá liên hệ' : money(total(list))}</button>` }; }
  },
  handles: {
    'cart.add'({ id, quantity, openCart }) {
      const my = SAB.my(ID), max = maxStock(SAB.read('product', id));
      my.items[id] = Math.min(max, (my.items[id] || 0) + quantity);
      if (!my.chosen.includes(id)) my.chosen.push(id);
      if (openCart) SAB.sheet('cart');
      else SAB.toast('Đã thêm vào giỏ hàng');
    }
  },
  listens: {
    // Đặt hàng từ giỏ xong thì các món đã đặt rời khỏi giỏ. Mua ngay thì giỏ giữ nguyên.
    'order.placed'({ order, source }) {
      if (source !== ID) return;
      const my = SAB.my(ID);
      for (const { id } of order.items) delete my.items[id];
      my.chosen = my.chosen.filter((id) => my.items[id]);
    }
  },
  open: { cart() { if (SAB.needMember('cart:open')) return; SAB.do('product.browse'); SAB.sheet('cart'); } },
  sheets: {
    cart() {
      const list = items(), picked = chosen(), head = SAB.ui.sheetHead('Giỏ hàng');
      if (!list.length) return `${head}${SAB.ui.empty({ icon: 'cart', title: 'Giỏ hàng trống', text: 'Thêm sản phẩm để bắt đầu.', button: `<button type="button" class="btn" ${act('cart:browse')}>Chọn hàng</button>` })}`;
      const pickedCount = count(picked), pickedTotal = total(picked), pickedSaved = saved(picked);
      const allUnpriced = picked.length > 0 && picked.every((item) => item.price == null);
      return `${head}<div class="ca-all"><button type="button" aria-pressed="${picked.length === list.length}" ${act('cart:all')}>${tick(picked.length === list.length)}Sản phẩm đã chọn (${pickedCount})</button>${picked.length ? `<button type="button" class="ca-del" ${act('cart:clear')}>Xóa</button>` : ''}</div>
        ${list.map(({ id, quantity, product, price, oldPrice }) => { const on = picked.some((item) => item.id === id); return `<div class="ca-item"><button type="button" class="ca-pick" aria-pressed="${on}" ${act('cart:toggle', id)} aria-label="Chọn ${esc(product.name)}">${tick(on)}</button><span class="th">${SAB.read('productPhoto', id)}</span><div class="m"><b>${esc(product.name)}</b><small>${esc(product.size)}</small><strong>${priceLabel(price)}${price != null && oldPrice > price ? ` <span class="old">${money(oldPrice)}</span>` : ''}</strong><div class="line"><span class="step"><button type="button" ${act('cart:change', { id, by: -1 })}${quantity <= 1 ? ' disabled' : ''} aria-label="Bớt">−</button><b>${quantity}</b><button type="button" ${act('cart:change', { id, by: 1 })}${quantity >= maxStock(product) ? ' disabled' : ''} aria-label="Thêm">+</button></span><button type="button" class="ca-del" ${act('cart:remove', id)}>Xóa</button></div></div></div>`; }).join('')}
        ${SAB.slot('cart.notice', { items: picked }).map((part) => part.html).join('')}
        <div class="ca-sum">${picked.length ? `<span>Tổng thanh toán:</span><div><b>${allUnpriced ? 'Giá liên hệ' : money(pickedTotal)}</b>${pickedSaved > 0 ? `<small class="ca-save">Bạn sẽ tiết kiệm được ${money(pickedSaved)}</small>` : ''}</div>` : '<span>Chưa chọn món nào</span>'}</div><button type="button" class="bigbtn" ${act('cart:submit')}>${submitName()}${pickedCount ? ` · ${pickedCount} sản phẩm` : ''}</button>`;
    }
  },
  actions: {
    open() { if (SAB.needMember('cart:open')) return; SAB.sheet('cart'); },
    browse: () => SAB.do('product.browse'),
    toggle(id) { const my = SAB.my(ID); my.chosen = my.chosen.includes(id) ? my.chosen.filter((item) => item !== id) : [...my.chosen, id]; },
    all() { const my = SAB.my(ID), ids = Object.keys(my.items); my.chosen = my.chosen.length === ids.length ? [] : ids; },
    change({ id, by }) { const my = SAB.my(ID); my.items[id] = Math.min(maxStock(SAB.read('product', id)), Math.max(1, my.items[id] + by)); },
    remove(id) { const my = SAB.my(ID); delete my.items[id]; my.chosen = my.chosen.filter((item) => item !== id); },
    clear() { const my = SAB.my(ID); for (const id of my.chosen) delete my.items[id]; my.chosen = []; },
    submit() {
      const list = chosen().map(({ id, quantity }) => ({ id, quantity }));
      if (!list.length) return SAB.toast('Vui lòng chọn món trước');
      if (SAB.can('checkout.start')) return SAB.do('checkout.start', { items: list, source: ID });
      SAB.do('contact.ask', { about: chosen().map(({ product, quantity }) => `${product.name} x${quantity}`).join(', ') });
    }
  }
});
