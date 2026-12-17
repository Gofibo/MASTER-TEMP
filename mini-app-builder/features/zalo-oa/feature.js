const { esc, icon, act, brandMark } = SAB.ui;
const ID = 'zalo-oa';
const oa = SAB.data(ID);
const category = SAB.client.brand.industry || oa.category, intro = SAB.client.brand.intro || oa.intro, { hotline, address } = SAB.client.contact || {};
const unsure = (SAB.client.needsConfirm || []).some((note) => note.startsWith('contact.hotline'));
const messages = () => SAB.slot('oa.message').flatMap((part) => part.list);
const tick = () => `<i class="oa-tick">${icon('check', 9, 4)}</i>`;
const head = () => `<header class="oa-head"><button type="button" class="x" ${act('core:close')} aria-label="Quay lại"><span class="turn">${icon('chev', 26, 1.8)}</span></button><div><b>${esc(oa.name)} ${tick()}</b><small>Tài khoản OA</small></div><span class="menu" aria-hidden="true">${icon('list', 26, 1.6)}</span></header>`;

// Phần dưới giống Zalo: hàng nút nhanh rồi tới ô nhắn tin. Mọi màn OA dùng chung.
function bottom() {
  const quick = [{ label: 'Vào APP', action: 'core:home' }, ...SAB.slot('oa.menu'), { label: 'Tư vấn', action: 'zalo-oa:consult' }, ...(address ? [{ label: 'Bản đồ', action: 'zalo-oa:map' }] : [])];
  return `<div class="oa-quick">${quick.map(({ label, action }) => `<button type="button" ${act(action)}>${esc(label)}</button>`).join('')}</div>
    <div class="oa-type"><i aria-hidden="true">${icon('inbox', 25, 1.5)}</i><i aria-hidden="true">${icon('smile', 25, 1.5)}</i><input data-bind="oa.text" data-enter="oa-send" value="${esc(SAB.form['oa.text'])}" placeholder="Tin nhắn" aria-label="Tin nhắn"><button type="button" id="oa-send" ${act('zalo-oa:send')} aria-label="Gửi">${icon('send', 25, 1.6)}</button><span class="tools" aria-hidden="true">${icon('dots', 24, 1.3)}${icon('mic', 24, 1.5)}${icon('image', 25, 1.5)}</span></div>`;
}
const page = (body) => `<div class="oa-full">${head()}<div class="oa-chat" data-scroll="oa-chat">${body}</div>${bottom()}</div>`;
function say(text) { SAB.my(ID).log.push(text); SAB.form['oa.text'] = ''; SAB.overlay('oa-chat'); }

// Một tin: ảnh lớn, tiêu đề, lời nhắn, bảng thông tin, danh sách bài hoặc món, nút. Thiếu phần nào thì bỏ phần đó.
function card({ cover, title, lines = [], fields = [], items = [], buttons = [] }) {
  const top = `${cover ? `<span class="cover">${cover.html}</span>` : brandMark('lg')}<h3>${esc(title)}</h3>${lines.map((line) => `<p>${line}</p>`).join('')}`;
  return `<section class="oa-card${cover ? ' wide' : ''}">${cover ? `<button type="button" class="first" ${act(cover.action, cover.value)}>${top}</button>` : top}${fields.length ? `<dl>${fields.map(([label, value]) => `<dt>${esc(label)}</dt><dd>${esc(value)}</dd>`).join('')}</dl>` : ''}${items.length ? `<div class="oa-items">${items.map((item) => `<button type="button" class="it" ${act(item.action, item.value)}><span class="im">${item.html}</span><span class="tx">${esc(item.title)}${item.note ? `<b>${esc(item.note)}</b>` : ''}</span></button>`).join('')}</div>` : ''}${buttons.map((button, index) => `<button type="button" class="go${index ? ' alt' : ''}" ${act(button.action, button.value)}>${esc(button.label)}</button>`).join('')}</section>`;
}

SAB.feature(ID, {
  initial: () => ({ log: [] }),
  slots: {
    'home.block': () => SAB.shared.oaFollowed ? null : { order: 10, html: `<section class="oa-invite"><p>Quan tâm Zalo OA để nhận các thông tin mới nhất</p><div>${brandMark('lg')}<b>${esc(oa.name)}</b><button type="button" ${act('zalo-oa:ask')}>Quan tâm</button></div></section>` }
  },
  handles: {
    'contact.ask'(payload) { SAB.form['oa.text'] = payload?.about ? `Tôi cần tư vấn: ${payload.about}` : ''; SAB.overlay('oa-chat'); },
    // Mời quan tâm trước, xong thì tới bảng đăng ký.
    'oa.invite'() { if (SAB.shared.oaFollowed) SAB.sheet('register'); else SAB.sheet('oa-follow', { register: true }); },
    'oa.show': (id) => SAB.overlay('oa-message', { id })
  },
  open: { 'zalo-oa': () => SAB.do('contact.ask') },
  sheets: {
    'oa-follow': ({ register }) => `<div class="grab"></div><div class="zsheet">${brandMark('lg')}<h3>Quan tâm OA ${esc(oa.name)}</h3><p>Để cập nhật thông tin từ ${esc(SAB.client.brand.name)}</p><div class="zrows"><div class="zrow"><span class="zi">${icon('chat', 26, 1.5)}</span><span><b>${esc(oa.name)} ${tick()}</b><small>Official Account</small></span></div></div><div class="zbtns"><button type="button" ${act('zalo-oa:later', { register })}>Để sau</button><button type="button" class="p" ${act('zalo-oa:follow', { register })}>Quan tâm</button></div></div>`
  },
  overlays: {
    'oa-chat'() {
      const { log } = SAB.my(ID);
      return page(`<section class="oa-info">${brandMark('lg')}<b>${esc(oa.name)}</b>${category ? `<p>${icon('brief', 18, 1.6)} ${esc(category)}</p>` : ''}${intro ? `<p class="say">${esc(intro)}</p>` : ''}${address ? `<p>${icon('pin', 18, 1.6)} ${esc(address)}</p>` : ''}${hotline ? `<p>${icon('phone', 18, 1.6)} ${esc(hotline)} ${unsure ? SAB.ui.demoTag() : ''}</p>` : ''}</section>
        <p class="oa-text">Xin chào ${esc(SAB.shared.member?.name || 'bạn')}! ${esc(oa.welcome)}</p>${log.map((text) => `<p class="oa-text me">${esc(text)}</p><p class="oa-text">${esc(oa.reply)}</p>`).join('')}`);
    },
    'oa-message'({ id }) {
      const view = messages().find((item) => item.id === id).view();
      return page(`<span class="oa-time">${esc(view.time)}</span>${card(view)}`);
    }
  },
  actions: {
    ask: () => SAB.sheet('oa-follow', {}),
    later({ register }) { if (register) SAB.sheet('register'); else SAB.close(); },
    follow({ register }) { SAB.shared.oaFollowed = true; if (register) SAB.sheet('register'); else SAB.close(); SAB.toast(`Đã quan tâm OA ${oa.name}`); },
    send() {
      const text = String(SAB.form['oa.text'] || '').trim();
      if (!text) return SAB.toast('Nhập nội dung tin nhắn');
      say(text);
    },
    consult: () => say('Tôi cần tư vấn'),
    map: () => SAB.toast(`Mở bản đồ tới ${address} (mô phỏng)`)
  }
});
