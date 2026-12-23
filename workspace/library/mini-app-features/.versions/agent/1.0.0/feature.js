const { esc, icon, act, chevron } = SAB.ui;
const ID = 'agent';
const { intro, terms } = SAB.data(ID);
const person = () => SAB.shared.member || SAB.client.member;
const statusText = () => ({ none: '', pending: 'Chờ duyệt', approved: 'Đã duyệt' })[SAB.my(ID).status];
const section = () => SAB.slot('agent.section').map((part) => part.html).join('');
const termList = () => `<section class="ag-card"><h3>Chính sách và điều kiện</h3>${terms.map(({ title, text }, index) => `<div class="ag-term"><b>${index + 1}. ${esc(title)}</b><p>${esc(text)}</p></div>`).join('')}</section>`;
const SCREEN = { none: 'agent', pending: 'agent-pending', approved: 'agent-policy' };
function enter() { if (SAB.needMember('agent:open')) return; SAB.go(SCREEN[SAB.my(ID).status]); }
const as = (status, screen) => () => { SAB.my(ID).status = status; SAB.root('home'); SAB.go(screen); };

SAB.feature(ID, {
  initial: () => ({ status: 'none', shop: '', address: '' }),
  provides: { agentStatus: () => SAB.my(ID).status },
  slots: {
    'home.shortcut': () => ({ icon: 'shop', label: SAB.my(ID).status === 'approved' ? 'Chính sách' : 'Đại lý', action: 'agent:open', order: 40 }),
    'account.row': () => ({ icon: 'shop', label: 'Đại lý', right: statusText(), action: 'agent:open', order: 33 }),
    'home.block': () => {
      const status = SAB.my(ID).status;
      const text = { none: ['shop', 'Trở thành đại lý', 'Chiết khấu theo số lượng, hỗ trợ nhập hàng'], pending: ['clock', 'Hồ sơ đại lý đang chờ duyệt', 'Cửa hàng sẽ gọi tư vấn cho bạn'], approved: ['check', 'Tài khoản đại lý đã được duyệt', 'Điều kiện đại lý đang được áp dụng'] }[status];
      return { order: 5, html: `<button type="button" class="ag-banner" ${act('agent:open')}><span class="ag-ic">${icon(text[0], 22)}</span><span class="ag-tx"><b>${text[1]}</b><small>${text[2]}</small></span>${chevron()}</button>` };
    }
  },
  open: {
    agent: as('none', 'agent'),
    'agent-form': as('none', 'agent-form'),
    'agent-pending': as('pending', 'agent-pending'),
    'agent-policy': as('approved', 'agent-policy')
  },
  screens: {
    agent: () => ({ title: 'Dành cho đại lý', footer: `<button type="button" class="bigbtn" ${act('agent:register')}>Đăng ký đại lý</button>`,
      body: `<section class="ag-hero"><span class="ag-big">${icon('shop', 40, 1.4)}</span><h2>${esc(intro.title)}</h2><p>${esc(intro.text)}</p></section>
        <section class="ag-card"><h3>Quyền lợi ${SAB.ui.demoTag()}</h3><ul class="ag-ben">${intro.benefits.map((text) => `<li>${icon('check', 18, 2.2)}<span>${esc(text)}</span></li>`).join('')}</ul></section>
        ${section()}${termList()}
        <section class="ag-card"><h3>Quy trình</h3><ol class="ag-steps">${intro.steps.map((text) => `<li>${esc(text)}</li>`).join('')}</ol></section>` }),
    'agent-form': () => ({ title: 'Đăng ký đại lý', footer: `<button type="button" class="bigbtn" id="agent-send" ${act('agent:submit')}>Gửi đăng ký</button>`,
      body: `<div class="ag-form"><p class="ag-hint">Họ tên và số điện thoại lấy từ Zalo của bạn.</p>
        <label>Họ và tên<input value="${esc(person().name)}" readonly></label>
        <label>Số điện thoại<input value="${esc(person().phone)}" readonly></label>
        <label>Tên đại lý / cửa hàng *<input data-bind="agent.shop" value="${esc(SAB.form['agent.shop'] ?? SAB.my(ID).shop)}" placeholder="VD: Cửa hàng An Phát"></label>
        <label>Địa chỉ *<input data-bind="agent.address" value="${esc(SAB.form['agent.address'] ?? SAB.my(ID).address)}" placeholder="Số nhà, đường, quận/huyện, tỉnh/thành"></label>
        <label>Mô tả ngắn<textarea rows="3" data-bind="agent.desc" placeholder="Kênh bán, quy mô, kinh nghiệm…">${esc(SAB.form['agent.desc'] || '')}</textarea></label>
        <p class="ag-hint">Gửi đăng ký nghĩa là bạn đồng ý để cửa hàng xử lý dữ liệu cá nhân phục vụ việc xét duyệt đại lý.</p></div>` }),
    'agent-pending': () => ({ title: 'Trạng thái đăng ký', body: `<div class="ag-wait">${SAB.ui.empty({ icon: 'hourglass', title: 'Đã nhận hồ sơ', text: 'Cửa hàng sẽ gọi tư vấn và duyệt hồ sơ. Trong lúc chờ, bạn tiếp tục mua với giá bán lẻ.' })}
      <section class="ag-card"><div class="ag-row"><span>Cửa hàng</span><b>${esc(SAB.my(ID).shop || 'Chưa điền')}</b></div><div class="ag-row"><span>Trạng thái</span><b>Chờ duyệt</b></div></section>
      <div class="ag-btns"><button type="button" class="bigbtn" ${act('agent:approve')}>Giả lập: Admin duyệt</button><button type="button" class="more" ${act('agent:reject')}>Giả lập: Admin từ chối</button></div></div>` }),
    'agent-policy': () => ({ title: 'Chính sách đại lý', body: `<section class="ag-ok">${icon('check', 20, 2.2)}<span>Tài khoản đại lý đã được duyệt.</span></section>${section()}${termList()}
      <div class="ag-btns"><button type="button" class="more" ${act('agent:revoke')}>Giả lập: Admin thu hồi quyền</button></div>` })
  },
  actions: {
    open: () => enter(),
    register() { if (SAB.needMember('agent:register')) return; SAB.go('agent-form'); },
    submit() {
      const shop = String(SAB.form['agent.shop'] || '').trim(), address = String(SAB.form['agent.address'] || '').trim();
      if (!shop || !address) return SAB.toast('Vui lòng điền tên cửa hàng và địa chỉ');
      Object.assign(SAB.my(ID), { status: 'pending', shop, address });
      SAB.root('agent-pending'); SAB.toast('Đã gửi đăng ký đại lý');
    },
    approve() { SAB.my(ID).status = 'approved'; SAB.root('agent-policy'); SAB.toast('Đã duyệt: điều kiện đại lý được áp dụng'); },
    reject() { SAB.my(ID).status = 'none'; SAB.root('agent'); SAB.toast('Hồ sơ bị từ chối: quay về giá lẻ'); },
    revoke() { SAB.my(ID).status = 'none'; SAB.root('home'); SAB.toast('Đã thu hồi: quay về giá lẻ'); }
  }
});
