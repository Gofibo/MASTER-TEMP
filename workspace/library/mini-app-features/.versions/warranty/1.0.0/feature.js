const { esc, icon, act, chevron, demoTag } = SAB.ui;
const ID = 'warranty';
const { products, verify, requestTypes, activated = [], requests = [] } = SAB.data(ID);
const ACTIVATION = 'Kích hoạt bảo hành';
const STATUS = { processing: ['Đang xử lý', 'wr-s-wait'], replied: ['Đã phản hồi', 'wr-s-ok'], closed: ['Đã đóng', 'wr-s-end'] };
const METHOD = { card: 'Mã bảo mật trên thẻ cào', invoice: 'Hóa đơn mua hàng' };

// ---- Ngày giờ, luôn tính từ lúc đang xem ----
const two = (value) => String(value).padStart(2, '0');
const dateOf = (at) => { const day = new Date(at); return `${two(day.getDate())}/${two(day.getMonth() + 1)}/${day.getFullYear()}`; };
const timeOf = (at) => { const day = new Date(at); return `${two(day.getHours())}:${two(day.getMinutes())}`; };
const expiry = (at, months) => { const day = new Date(at); day.setMonth(day.getMonth() + months); return day.getTime(); };
const span = (months) => months % 12 === 0 ? `${months / 12} năm` : `${months} tháng`;

// ---- Dữ liệu ----
const my = () => SAB.my(ID);
const item = (id) => products.find((product) => product.id === id);
const mine = (id) => my().activated.find((entry) => entry.itemId === id);
const endOf = (entry) => expiry(entry.at, item(entry.itemId).months);
const stateOf = (entry) => endOf(entry) > Date.now() ? ['Còn bảo hành', 'wr-s-ok'] : ['Hết hạn bảo hành', 'wr-s-end'];
const label = (entry) => `${item(entry.itemId).name} (${item(entry.itemId).serial})`;
const fresh = () => ({ itemId: null, method: null, invoice: 0 });
const methods = () => ['card', 'invoice'].filter((key) => verify[key]);
// Chưa chọn thì mặc định hóa đơn, không có hóa đơn thì thẻ cào.
const methodOf = (flow) => methods().includes(flow.method) ? flow.method : (methods().includes('invoice') ? 'invoice' : methods()[0]);
function code() {
  const state = my(), day = new Date();
  state.seq += 1;
  return `YC${String(day.getFullYear()).slice(2)}${two(day.getMonth() + 1)}${two(day.getDate())}${String(state.seq).padStart(3, '0')}`;
}

// ---- Mảnh giao diện ----
const pill = (text, tone) => `<span class="wr-pill ${tone}">${esc(text)}</span>`;
const rows = (list) => `<dl class="wr-rows">${list.map(([name, value]) => `<div><dt>${esc(name)}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
const picture = (product) => product.image ? `<img src="${esc(product.image)}" alt="${esc(product.name)}">` : icon('box', 40, 1.2);
const gone = () => ({ title: 'Bảo hành', body: SAB.ui.empty({ icon: 'shield', title: 'Không tìm thấy', text: 'Mục này không còn nữa.' }) });
const tile = (action, value, iconName, title, text, primary) => `<button type="button" class="wr-tile${primary ? ' wr-primary' : ''}" ${act(action, value)}><span class="wr-ic">${icon(iconName, 26, 1.5)}</span><span class="wr-tx"><b>${esc(title)}</b><small>${esc(text)}</small></span>${chevron()}</button>`;
const thumbs = (count, remove, iconName) => Array.from({ length: count }, (_, index) => `<span class="wr-thumb">${icon(iconName, 24, 1.4)}<small>Ảnh ${index + 1}</small><button type="button" class="wr-x" ${act(remove, index)} aria-label="Xóa ảnh ${index + 1}">${icon('x', 14, 2)}</button></span>`).join('');
const addTile = (action, count) => count >= 5 ? '' : `<button type="button" class="wr-add" ${act(action)} aria-label="Thêm ảnh">${icon('plus', 24, 1.6)}<small>Thêm ảnh</small></button>`;
const cta = (action, text, value) => `<button type="button" class="bigbtn" ${act(action, value)}>${esc(text)}</button>`;

// Vào khu Bảo hành. Khách chưa đăng ký thì mời đăng ký trước, xong làm tiếp.
function enter(screen = 'warranty') {
  if (SAB.needMember('warranty:enter', screen)) return;
  SAB.go('warranty');
  if (screen !== 'warranty') SAB.go(screen);
}
function fromTrang(screen) { SAB.root('account'); enter(screen); }

// Tin Zalo OA dùng sản phẩm vừa kích hoạt, chưa có thì dùng sản phẩm đầu tiên làm mẫu.
function latest() {
  const entry = my().activated[0];
  if (entry) return { product: item(entry.itemId), end: endOf(entry) };
  return { product: products[0], end: expiry(Date.now(), products[0].months) };
}

SAB.feature(ID, {
  initial() {
    const now = Date.now();
    return {
      activated: activated.map(({ itemId, daysAgo }) => ({ itemId, at: now - daysAgo * 864e5, via: 'invoice', sample: true })),
      requests: requests.map((request) => ({ id: request.id, type: request.type, itemId: request.itemId || null, status: request.status, at: now - request.daysAgo * 864e5, description: request.description || '', reply: request.reply || '', photos: 0, sample: true })),
      flow: fresh(), draft: { itemId: null, photos: 0 }, tab: 'all', seq: 0
    };
  },
  slots: {
    'home.shortcut': () => ({ icon: 'shield', label: 'Bảo hành', action: 'warranty:open', order: 55 }),
    'account.row': () => ({ icon: 'shield', label: 'Bảo hành', action: 'warranty:enter', order: 25 }),
    'oa.message': () => ({ list: [{ id: 'warranty', view() {
      const { product, end } = latest(), member = SAB.shared.member || SAB.client.member;
      return { title: 'Kích hoạt bảo hành thành công', time: 'Vừa xong',
        lines: [`Xin chào <b>${esc(member.name)}</b>,`, `${esc(SAB.client.brand.name)} xác nhận sản phẩm của bạn đã được kích hoạt bảo hành.`],
        fields: [['Sản phẩm', product.name], ['Số seri', product.serial], ['Hạn bảo hành', dateOf(end)]],
        buttons: [{ label: 'Xem chi tiết bảo hành', action: 'warranty:fromOa' }, { label: 'Truy cập Mini App', action: 'core:home' }] };
    } }] })
  },
  open: {
    warranty: () => fromTrang('warranty'),
    'warranty-products': () => fromTrang('warranty-products'),
    'warranty-scan': () => fromTrang('warranty-scan'),
    'warranty-requests': () => fromTrang('warranty-requests'),
    'msg-warranty': () => SAB.do('oa.show', 'warranty')
  },
  screens: {
    // Ba mục chính: sản phẩm đã kích hoạt, kích hoạt bảo hành, yêu cầu bảo hành.
    warranty() {
      const state = my(), total = state.activated.length;
      return { title: 'Bảo hành', body: `<p class="hint">Kích hoạt bảo hành, xem hạn bảo hành và gửi yêu cầu hỗ trợ cho sản phẩm của ${esc(SAB.client.brand.name)}.</p><div class="wr-hub">
        ${tile('warranty:go', 'warranty-products', 'box', 'Sản phẩm đã kích hoạt', total ? `${total} sản phẩm đang được bảo hành` : 'Chưa có sản phẩm nào')}
        ${tile('warranty:start', undefined, 'shieldcheck', 'Kích hoạt bảo hành', 'Quét mã QR trên sản phẩm để kích hoạt', true)}
        ${tile('warranty:go', 'warranty-requests', 'support', 'Yêu cầu bảo hành', state.requests.length ? `${state.requests.length} yêu cầu của bạn` : 'Gửi yêu cầu hỗ trợ kỹ thuật')}</div>` };
    },
    'warranty-products'() {
      const list = my().activated;
      return { title: 'Sản phẩm đã kích hoạt', footer: cta('warranty:start', 'Kích hoạt bảo hành'),
        body: list.length ? `<div class="wr-list">${list.map((entry) => {
          const product = item(entry.itemId), [text, tone] = stateOf(entry);
          return `<button type="button" class="wr-card" ${act('warranty:detail', entry.itemId)}><span class="wr-pic">${picture(product)}</span><span class="wr-tx"><b>${esc(product.name)}</b><small>Số seri: ${esc(product.serial)}</small><small>Hạn bảo hành: ${dateOf(endOf(entry))}${entry.sample ? ' · Minh họa' : ''}</small>${pill(text, tone)}</span>${chevron()}</button>`;
        }).join('')}</div>`
          : SAB.ui.empty({ icon: 'shield', title: 'Chưa có sản phẩm nào', text: 'Kích hoạt bảo hành để theo dõi hạn bảo hành tại đây.' }) };
    },
    'warranty-detail'({ id }) {
      const product = item(id), entry = mine(id);
      if (!product || !entry) return gone();
      const [text, tone] = stateOf(entry);
      return { title: 'Chi tiết bảo hành', footer: cta('warranty:newRequest', 'Gửi yêu cầu bảo hành', id),
        body: `<div class="wr-info"><div class="wr-hero">${picture(product)}</div><h2>${esc(product.name)}</h2><span class="wr-tags">${pill(text, tone)}${entry.sample ? demoTag() : ''}</span>
        ${rows([['Mã sản phẩm', esc(product.code)], ['Số seri', esc(product.serial)], ['Ngày kích hoạt', dateOf(entry.at)], ['Thời gian bảo hành', span(product.months)], ['Hạn bảo hành', dateOf(endOf(entry))], ['Xác thực bằng', esc(METHOD[entry.via] || METHOD.invoice)]])}</div>` };
    },

    // ---- Luồng kích hoạt: quét mã, form, thông tin, xác thực, kết quả ----
    'warranty-scan'() {
      return { title: 'Quét mã QR', footer: cta('warranty:scan', 'Giả lập: quét mã QR trên sản phẩm'),
        body: `<div class="wr-cam"><button type="button" class="wr-frame" ${act('warranty:scan')} aria-label="Quét mã QR trên sản phẩm"><i></i><i></i><i></i><i></i>${SAB.ui.qr(SAB.client.brand.name)}</button><p>Quét mã QR trên sản phẩm để kích hoạt bảo hành</p></div>` };
    },
    'warranty-form'() {
      const product = item(my().flow.itemId);
      if (!product) return gone();
      const member = SAB.shared.member || SAB.client.member;
      const lock = (name, value) => `<label>${name}<span class="wr-lock"><input value="${esc(value)}" readonly>${icon('lock', 18, 1.6)}</span></label>`;
      return { title: 'Kích hoạt bảo hành', footer: cta('warranty:toInfo', 'Tiếp tục'),
        body: `<div class="form"><h3>Thông tin sản phẩm &amp; khách hàng</h3>${lock('Họ và tên', member.name)}${lock('Số điện thoại', member.phone)}${lock('Mã sản phẩm', product.code)}${lock('Số seri', product.serial)}
        <label>Mã giới thiệu <small>(nếu có)</small><input data-bind="warranty.ref" value="${esc(SAB.form['warranty.ref'])}" placeholder="Nhập mã giới thiệu" autocomplete="off"></label></div>
        <p class="hint">Hệ thống sẽ kiểm tra mã sản phẩm và số seri này đã có thông tin kích hoạt bảo hành hay chưa.</p>` };
    },
    'warranty-info'() {
      const product = item(my().flow.itemId);
      if (!product) return gone();
      return { title: 'Thông tin sản phẩm', footer: cta('warranty:go', 'Tiếp tục', 'warranty-verify'),
        body: `<div class="wr-info"><div class="wr-hero">${picture(product)}</div><p class="wr-genuine">${icon('check', 16, 2.6)} SẢN PHẨM CHÍNH HÃNG</p>
        <p>Xin chào, Quý khách đang sở hữu sản phẩm chính hãng được phân phối bởi <b>${esc(SAB.client.brand.name)}</b>.</p>
        ${rows([['Tên sản phẩm', esc(product.name)], ['Mã sản phẩm', esc(product.code)], ['Trạng thái bảo hành', '<span class="wr-bad">Chưa kích hoạt</span>'], ['Thời gian bảo hành', span(product.months)]])}</div>` };
    },
    'warranty-verify'() {
      const flow = my().flow, method = methodOf(flow);
      if (!item(flow.itemId)) return gone();
      const choices = methods().map((key) => `<button type="button" class="wr-method" aria-pressed="${key === method}" ${act('warranty:method', key)}><span class="wr-ic">${icon(key === 'card' ? 'ticket' : 'receipt', 24, 1.5)}</span><b>${esc(METHOD[key])}</b><i class="wr-radio"></i></button>`).join('');
      const detail = method === 'invoice'
        ? `<section class="wr-box"><h3>Tải ảnh hóa đơn mua hàng <b class="wr-req">*</b></h3><div class="wr-photos">${thumbs(flow.invoice, 'warranty:dropInvoice', 'receipt')}${addTile('warranty:addInvoice', flow.invoice)}</div><p class="wr-sim">Giả lập: bấm Thêm ảnh để gắn một ảnh hóa đơn mẫu, tối đa 5 ảnh.</p></section>`
        : `<section class="wr-box"><label><h3>Mã bảo mật trên thẻ cào <b class="wr-req">*</b></h3><input data-bind="warranty.card" value="${esc(SAB.form['warranty.card'])}" placeholder="Nhập mã bảo mật" autocomplete="off"></label><p class="wr-sim">Giả lập: nhập bất kỳ mã nào từ 6 ký tự trở lên.</p></section>`;
      return { title: 'Xác thực sản phẩm', footer: cta('warranty:submit', 'Gửi yêu cầu'),
        body: `<p class="hint">Vui lòng chọn 1 phương thức xác thực để hoàn tất kích hoạt bảo hành.</p><div class="wr-methods">${choices}</div>${detail}` };
    },
    'warranty-done'({ id }) {
      const product = item(id), entry = mine(id);
      if (!product || !entry) return gone();
      return { title: 'Kết quả bảo hành', footer: cta('warranty:detail', 'Xem chi tiết bảo hành', id),
        body: `<div class="wr-done"><span class="wr-big">${icon('check', 44, 2.4)}</span><h2>Kích hoạt bảo hành thành công!</h2>
        ${rows([['Sản phẩm', esc(product.name)], ['Số seri', esc(product.serial)], ['Thời hạn bảo hành', `Đến ngày ${dateOf(endOf(entry))}`]])}
        ${SAB.can('oa.show') ? `<button type="button" class="wr-link" ${act('warranty:oaMsg')}>Xem tin xác nhận từ Zalo OA</button>` : ''}</div>` };
    },

    // ---- Yêu cầu bảo hành ----
    'warranty-requests'() {
      const state = my(), all = [...state.requests].sort((a, b) => b.at - a.at), list = state.tab === 'all' ? all : all.filter((request) => request.status === state.tab);
      const tabs = [['all', 'Tất cả'], ['processing', 'Đang xử lý'], ['replied', 'Đã phản hồi'], ['closed', 'Đã đóng']];
      return { title: 'Yêu cầu của tôi', footer: cta('warranty:newRequest', 'Tạo yêu cầu mới'),
        body: `<div class="wr-tabs">${tabs.map(([key, name]) => `<button type="button" aria-pressed="${key === state.tab}" ${act('warranty:tab', key)}>${name}</button>`).join('')}</div>${list.length
          ? `<div class="wr-list">${list.map((request) => {
            const [text, tone] = STATUS[request.status];
            return `<button type="button" class="wr-card" ${act('warranty:request', request.id)}><span class="wr-ic">${icon(request.type === ACTIVATION ? 'shieldcheck' : 'support', 24, 1.5)}</span><span class="wr-tx"><span class="wr-head"><b>${esc(request.type)}</b>${pill(text, tone)}</span><small>${esc(request.id)}</small><small>Cập nhật: ${dateOf(request.at)} – ${timeOf(request.at)}${request.sample ? ' · Minh họa' : ''}</small></span>${chevron()}</button>`;
          }).join('')}</div>`
          : SAB.ui.empty({ icon: 'support', title: 'Chưa có yêu cầu nào', text: 'Yêu cầu bảo hành của bạn sẽ hiện ở đây.' })}` };
    },
    'warranty-request'({ id }) {
      const request = my().requests.find((entry) => entry.id === id);
      if (!request) return gone();
      const product = item(request.itemId), [text, tone] = STATUS[request.status];
      return { title: 'Chi tiết yêu cầu',
        body: `<div class="wr-info"><span class="wr-ic big">${icon(request.type === ACTIVATION ? 'shieldcheck' : 'support', 28, 1.5)}</span><h2>${esc(request.type)}</h2>${pill(text, tone)}
        ${rows([['Mã yêu cầu', esc(request.id)], ['Sản phẩm', product ? `${esc(product.name)}<br><small>${esc(product.code)}</small>` : 'Không có'], ['Cập nhật', `${dateOf(request.at)} – ${timeOf(request.at)}`], ['Ảnh đính kèm', `${request.photos || 0} ảnh`]])}</div>
        ${request.description ? `<section class="wr-note"><h3>Mô tả vấn đề</h3><p>${esc(request.description)}</p></section>` : ''}
        ${request.reply ? `<section class="wr-note"><h3>Phản hồi từ ${esc(SAB.client.brand.name)}</h3><p>${esc(request.reply)}</p></section>` : ''}
        ${request.status === 'processing' ? `<p class="hint">${esc(SAB.client.brand.name)} đang xử lý và sẽ phản hồi bạn sớm.</p>` : ''}` };
    },
    'warranty-request-new'() {
      const state = my(), list = state.activated;
      if (!list.length) return { title: 'Yêu cầu hỗ trợ', body: SAB.ui.empty({ icon: 'shield', title: 'Chưa có sản phẩm để yêu cầu', text: 'Hãy kích hoạt bảo hành cho sản phẩm trước khi gửi yêu cầu.', button: `<button type="button" class="wr-go" ${act('warranty:start')}>Kích hoạt bảo hành</button>` }) };
      const type = requestTypes.includes(SAB.form['warranty.type']) ? SAB.form['warranty.type'] : requestTypes[0];
      const chosen = list.find((entry) => label(entry) === SAB.form['warranty.item']) || list.find((entry) => entry.itemId === state.draft.itemId) || list[0];
      return { title: 'Yêu cầu hỗ trợ', footer: cta('warranty:sendRequest', 'Gửi yêu cầu'),
        body: `<div class="form"><label>Loại yêu cầu<select data-bind="warranty.type">${requestTypes.map((name) => `<option${name === type ? ' selected' : ''}>${esc(name)}</option>`).join('')}</select></label>
        <label>Sản phẩm liên quan<select data-bind="warranty.item">${list.map((entry) => `<option${entry === chosen ? ' selected' : ''}>${esc(label(entry))}</option>`).join('')}</select></label>
        <label>Mô tả vấn đề<textarea class="wr-area" data-bind="warranty.desc" rows="4" placeholder="Bạn vui lòng mô tả chi tiết vấn đề">${esc(SAB.form['warranty.desc'])}</textarea></label>
        <div class="wr-attach"><b>Đính kèm hình ảnh</b> <small>(tối đa 5 ảnh)</small><div class="wr-photos">${thumbs(state.draft.photos, 'warranty:dropPhoto', 'image')}${addTile('warranty:addPhoto', state.draft.photos)}</div><p class="wr-sim">Giả lập: bấm Thêm ảnh để gắn một ảnh mẫu.</p></div></div>` };
    }
  },
  actions: {
    open: () => fromTrang('warranty'),
    enter: (screen) => enter(screen),
    go: (screen) => SAB.go(screen),
    detail: (id) => SAB.go('warranty-detail', { id }),
    request: (id) => SAB.go('warranty-request', { id }),
    tab(key) { my().tab = key; },
    start() { my().flow = fresh(); SAB.go('warranty-scan'); },
    // Giả lập quét: lấy sản phẩm kế tiếp chưa kích hoạt.
    scan() {
      if (SAB.needMember('warranty:scan')) return;
      const next = products.find((product) => !mine(product.id));
      if (!next) return SAB.toast('Các sản phẩm mẫu đều đã kích hoạt. Bấm Reset để thử lại.');
      my().flow = { ...fresh(), itemId: next.id };
      delete SAB.form['warranty.card'];
      SAB.go('warranty-form');
    },
    toInfo() { delete SAB.form['warranty.ref']; SAB.go('warranty-info'); },
    method(key) { my().flow.method = key; },
    addInvoice() { const flow = my().flow; flow.invoice = Math.min(5, flow.invoice + 1); },
    dropInvoice() { const flow = my().flow; flow.invoice = Math.max(0, flow.invoice - 1); },
    submit() {
      const state = my(), flow = state.flow, product = item(flow.itemId), method = methodOf(flow);
      if (!product) return SAB.toast('Hãy quét mã QR trên sản phẩm trước');
      if (method === 'invoice' && !flow.invoice) return SAB.toast('Vui lòng tải ảnh hóa đơn mua hàng');
      if (method === 'card' && String(SAB.form['warranty.card'] || '').trim().length < 6) return SAB.toast('Vui lòng nhập mã bảo mật trên thẻ cào (từ 6 ký tự)');
      const now = Date.now();
      state.activated.unshift({ itemId: product.id, at: now, via: method });
      state.requests.unshift({ id: code(), type: ACTIVATION, itemId: product.id, status: 'replied', at: now, description: '', reply: `Đã xác thực bằng ${METHOD[method].toLowerCase()}. Bảo hành đã được kích hoạt.`, photos: method === 'invoice' ? flow.invoice : 0 });
      state.flow = fresh();
      delete SAB.form['warranty.card'];
      SAB.root('account'); SAB.go('warranty'); SAB.go('warranty-done', { id: product.id });
    },
    oaMsg: () => SAB.do('oa.show', 'warranty'),
    fromOa() {
      const entry = my().activated[0];
      SAB.root('account'); SAB.go('warranty');
      if (entry) SAB.go('warranty-detail', { id: entry.itemId });
    },
    newRequest(id) { my().draft = { itemId: id || null, photos: 0 }; for (const key of ['type', 'item', 'desc']) delete SAB.form[`warranty.${key}`]; SAB.go('warranty-request-new'); },
    addPhoto() { const draft = my().draft; draft.photos = Math.min(5, draft.photos + 1); },
    dropPhoto() { const draft = my().draft; draft.photos = Math.max(0, draft.photos - 1); },
    sendRequest() {
      const state = my(), list = state.activated;
      const chosen = list.find((entry) => label(entry) === SAB.form['warranty.item']) || list.find((entry) => entry.itemId === state.draft.itemId) || list[0];
      const description = String(SAB.form['warranty.desc'] || '').trim();
      if (!chosen) return SAB.toast('Hãy kích hoạt bảo hành cho một sản phẩm trước');
      if (!description) return SAB.toast('Vui lòng mô tả vấn đề bạn gặp phải');
      state.requests.unshift({ id: code(), type: requestTypes.includes(SAB.form['warranty.type']) ? SAB.form['warranty.type'] : requestTypes[0], itemId: chosen.itemId, status: 'processing', at: Date.now(), description, reply: '', photos: state.draft.photos });
      state.draft = { itemId: null, photos: 0 };
      state.tab = 'all';
      for (const key of ['type', 'item', 'desc']) delete SAB.form[`warranty.${key}`];
      SAB.root('account'); SAB.go('warranty'); SAB.go('warranty-requests');
      SAB.toast('Đã gửi yêu cầu. Chúng tôi sẽ phản hồi sớm.');
    }
  }
});
