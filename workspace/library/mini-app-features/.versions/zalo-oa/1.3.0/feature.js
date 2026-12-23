const { esc, icon, act, brandMark } = SAB.ui;
const ID = 'zalo-oa';
const oa = SAB.data(ID);

function renderCustomMessage(item) {
  const memberName = (SAB.shared.member || SAB.client.member).name;
  const fill = (raw) => esc(raw || '')
    .replaceAll('{ten_khach}', `<b>${esc(memberName)}</b>`)
    .replaceAll('{brand}', esc(SAB.client.brand.name));
  const lines = String(item.text || '').split('\n').map((line) => line.trim()).filter(Boolean).map(fill);
  const fields = (item.fields || []).filter((f) => f && (f.label || f.value)).map((f) => [String(f.label || ''), String(f.value || '')]);
  const buttons = [];
  if (item.target) buttons.push({ label: item.ctaLabel || 'Xem ngay', action: 'zalo-oa:cta', value: item.target });
  buttons.push({ label: 'Truy cập Mini App', action: 'core:home' });
  const cover = item.cover ? { html: `<img src="${esc(item.cover)}" alt="${esc(item.title || item.name || '')}">`, action: item.target ? 'zalo-oa:cta' : 'core:home', value: item.target || undefined } : null;
  return { title: item.title || item.name || 'Thông báo từ OA', time: item.time || 'Vừa xong', cover, lines, fields, buttons };
}

const messages = () => {
  const base = SAB.slot('oa.message').flatMap((part) => part.list);
  const custom = (oa.messages || []).map((item) => ({ id: item.id, view: () => renderCustomMessage(item) }));
  const map = new Map(base.map((entry) => [entry.id, entry]));
  for (const entry of custom) map.set(entry.id, entry);
  return [...map.values()];
};

const tick = () => `<i class="oa-tick">${icon('check', 9, 4)}</i>`;
const head = () => `<header class="oa-head"><button type="button" class="x" ${act('core:close')} aria-label="Quay lại"><span class="turn">${icon('chev', 26, 1.8)}</span></button><div><b>${esc(oa.name)} ${tick()}</b><small>Tài khoản OA</small></div><span class="menu" aria-hidden="true">${icon('list', 26, 1.6)}</span></header>`;

// Phần dưới giống Zalo: hàng nút nhanh rồi tới ô nhắn tin. Mọi màn OA dùng chung.
function bottom() {
  const quick = [{ label: 'Vào APP', action: 'core:home' }, ...SAB.slot('oa.menu'), { label: 'Tư vấn', action: 'zalo-oa:consult' }, { label: 'Bản đồ', action: 'zalo-oa:map' }];
  return `<div class="oa-quick">${quick.map(({ label, action }) => `<button type="button" ${act(action)}>${esc(label)}</button>`).join('')}</div>
    <div class="oa-type"><i aria-hidden="true">${icon('inbox', 25, 1.5)}</i><i aria-hidden="true">${icon('smile', 25, 1.5)}</i><input data-bind="oa.text" data-enter="oa-send" value="${esc(SAB.form['oa.text'])}" placeholder="Tin nhắn" aria-label="Tin nhắn"><button type="button" id="oa-send" ${act('zalo-oa:send')} aria-label="Gửi">${icon('send', 25, 1.6)}</button><span class="tools" aria-hidden="true">${icon('dots', 22, 1.8)}${icon('mic', 22, 1.6)}${icon('image', 22, 1.6)}</span></div>`;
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
    'home.shortcut': () => ({ icon: 'support', label: 'Liên hệ', action: 'zalo-oa:openChat', order: 45 }),
    'home.block': () => SAB.shared.oaFollowed ? null : { order: 10, html: `<section class="oa-invite"><p>Quan tâm Zalo OA để nhận các thông tin mới nhất</p><div>${brandMark('lg')}<b>${esc(oa.name)}</b><button type="button" ${act('zalo-oa:ask')}>Quan tâm</button></div></section>` },
    'account.oa': () => SAB.shared.oaFollowed ? null : { order: 10, html: `<section class="oa-invite acc"><p>Quan tâm OA để nhận các chương trình đặc quyền ưu đãi</p><div>${brandMark('lg')}<b>${esc(oa.name)}</b><button type="button" ${act('zalo-oa:ask')}>Quan tâm</button></div></section>` }
  },
  handles: {
    'contact.ask'(payload) {
      if (SAB.needMember('zalo-oa:openChat', payload)) return;
      SAB.form['oa.text'] = payload?.about ? `Tôi cần tư vấn: ${payload.about}` : '';
      SAB.overlay('oa-chat');
    },
    // Mời quan tâm trước, xong thì tới bảng đăng ký.
    'oa.invite'({ goAccountOnRegister = false } = {}) {
      if (SAB.shared.oaFollowed) {
        if (goAccountOnRegister) SAB.root('account');
        SAB.sheet('register');
      } else {
        SAB.sheet('oa-follow', { register: true, goAccountOnRegister });
      }
    },
    'oa.show'(id) {
      if (SAB.needMember('zalo-oa:showMsg', id)) return;
      SAB.overlay('oa-message', { id });
    }
  },
  open: {
    'zalo-oa'() {
      if (SAB.needMember('zalo-oa:openChat')) return;
      SAB.form['oa.text'] = '';
      SAB.overlay('oa-chat');
    }
  },
  sheets: {
    'oa-follow': ({ register, goAccountOnRegister }) => `<div class="grab"></div><div class="zsheet">${brandMark('lg')}<h3>Quan tâm OA ${esc(oa.name)}</h3><p>Để cập nhật thông tin từ Mini App ${esc(SAB.client.brand.name)}</p><div class="zrows"><div class="zrow"><span class="zi">${icon('chat', 26, 1.5)}</span><span class="m"><b>${esc(oa.name)} ${tick()}</b><small>Official Account</small></span></div></div><div class="zbtns"><button type="button" ${act('zalo-oa:later', { register, goAccountOnRegister })}>Để sau</button><button type="button" class="p" ${act('zalo-oa:follow', { register, goAccountOnRegister })}>Quan tâm</button></div></div>`
  },
  overlays: {
    'oa-chat'() {
      const { log } = SAB.my(ID);
      return page(`<p class="oa-text">Xin chào ${esc(SAB.shared.member?.name || 'bạn')}! ${esc(oa.welcome)}</p>${log.map((text) => `<p class="oa-text me">${esc(text)}</p><p class="oa-text">${esc(oa.reply)}</p>`).join('')}`);
    },
    'oa-message'({ id }) {
      const found = messages().find((item) => item.id === id) || messages()[0];
      if (!found) return page('<p class="oa-text">Chưa có mẫu tin nhắn nào.</p>');
      const view = found.view();
      return page(`<span class="oa-time">${esc(view.time)}</span>${card(view)}`);
    }
  },
  actions: {
    openChat(payload) {
      if (SAB.needMember('zalo-oa:openChat', payload)) return;
      SAB.form['oa.text'] = payload?.about ? `Tôi cần tư vấn: ${payload.about}` : '';
      SAB.overlay('oa-chat');
    },
    showMsg(id) {
      if (SAB.needMember('zalo-oa:showMsg', id)) return;
      SAB.overlay('oa-message', { id });
    },
    cta(target) {
      SAB.close();
      if (target) SAB.do('core.openFeature', target);
    },
    ask: () => SAB.sheet('oa-follow', {}),
    later({ register, goAccountOnRegister } = {}) {
      if (register) {
        if (goAccountOnRegister) SAB.root('account');
        SAB.sheet('register');
      } else {
        SAB.close();
      }
    },
    follow({ register, goAccountOnRegister } = {}) {
      SAB.shared.oaFollowed = true;
      if (register) {
        if (goAccountOnRegister) SAB.root('account');
        SAB.sheet('register');
      } else {
        SAB.close();
      }
      SAB.toast(`Đã quan tâm OA ${oa.name}`);
    },
    send() {
      const text = String(SAB.form['oa.text'] || '').trim();
      if (!text) return SAB.toast('Nhập nội dung tin nhắn');
      say(text);
    },
    consult: () => say('Tôi cần tư vấn'),
    map: () => SAB.toast('Mở bản đồ cửa hàng (mô phỏng)')
  }
});
