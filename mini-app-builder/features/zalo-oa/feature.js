const { esc, icon, act, brandMark } = SAB.ui;
const ID = 'zalo-oa';
const oa = SAB.data(ID);
const category = SAB.client.brand.industry || oa.category, intro = oa.intro || SAB.client.brand.intro;
const messages = () => SAB.slot('oa.message').flatMap((part) => part.list);
const tick = () => `<i class="oa-tick">${icon('check', 9, 4)}</i>`;
const head = () => `<header class="oa-head"><button type="button" class="x" ${act('core:close')} aria-label="Quay lại">${icon('back', 24)}</button><div><b>${esc(oa.name)} ${tick()}</b><small>Tài khoản OA</small></div></header>`;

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
      return `<div class="oa-full">${head()}<div class="oa-chat" data-scroll="oa-chat"><section class="oa-info">${brandMark('lg')}<b>${esc(oa.name)}</b>${category ? `<p>${icon('brief', 18, 1.6)} ${esc(category)}</p>` : ''}${intro ? `<p>${esc(intro)}</p>` : ''}</section>
        <p class="oa-text">Xin chào ${esc(SAB.shared.member?.name || 'bạn')}! ${esc(oa.welcome)}</p>${log.map((text) => `<p class="oa-text me">${esc(text)}</p><p class="oa-text">${esc(oa.reply)}</p>`).join('')}</div>
        <div class="oa-type"><input data-bind="oa.text" data-enter="oa-send" value="${esc(SAB.form['oa.text'])}" placeholder="Tin nhắn" aria-label="Tin nhắn"><button type="button" id="oa-send" ${act('zalo-oa:send')} aria-label="Gửi">${icon('send', 26, 1.6)}</button></div></div>`;
    },
    'oa-message'({ id }) {
      const view = messages().find((item) => item.id === id).view();
      return `<div class="oa-full">${head()}<div class="oa-chat"><span class="oa-time">${esc(view.time)}</span><section class="oa-card">${brandMark('lg')}<h3>${esc(view.title)}</h3>${view.lines.map((line) => `<p>${line}</p>`).join('')}<dl>${view.fields.map(([label, value]) => `<dt>${esc(label)}</dt><dd>${esc(value)}</dd>`).join('')}</dl>${view.buttons.map((button, index) => `<button type="button"${index ? ' class="alt"' : ''} ${act(button.action, button.value)}>${esc(button.label)}</button>`).join('')}</section></div></div>`;
    }
  },
  actions: {
    ask: () => SAB.sheet('oa-follow', {}),
    later({ register }) { if (register) SAB.sheet('register'); else SAB.close(); },
    follow({ register }) { SAB.shared.oaFollowed = true; if (register) SAB.sheet('register'); else SAB.close(); SAB.toast(`Đã quan tâm OA ${oa.name}`); },
    send() {
      const text = String(SAB.form['oa.text'] || '').trim();
      if (!text) return SAB.toast('Nhập nội dung tin nhắn');
      SAB.my(ID).log.push(text);
      SAB.form['oa.text'] = '';
    }
  }
});
