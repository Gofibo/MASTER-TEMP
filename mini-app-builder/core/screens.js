// MÀN HÌNH CỦA LÕI: Trang chủ, Tài khoản, Chỉnh sửa thông tin, đăng ký thành viên, gọi hotline.
function greeting(big) {
  const member = S.shared.member;
  if (!member) return `<button type="button" class="hi" ${act('core:register')}><span class="ava g">${icon('user', 22)}</span><span><b>Xin chào, Khách</b><small>Chạm để đăng ký thành viên</small></span></button>`;
  return `<div class="hi${big ? ' acc' : ''}"><span class="ava">${esc(member.name[0])}</span><span><b>${big ? '' : 'Xin chào, '}${esc(member.name)}</b><small>${esc(member.phone)}</small></span></div>`;
}

function shortcuts() {
  const chosen = CLIENT.shortcuts;
  let list = SAB.slot('home.shortcut');
  if (chosen) list = chosen.map((id) => list.find((part) => part.owner === (id === 'account' ? 'core' : id))).filter(Boolean);
  // Tài khoản đã có ở tab dưới: lẻ một nút sang dòng mới thì bỏ bớt nó.
  else if (list.length % 4 === 1) list = list.filter((part) => part.owner !== 'core');
  list = list.slice(0, 8);
  // Chỉ còn mỗi lối tắt Tài khoản thì bỏ cả khối, vì tab dưới đã có.
  if (!list.some((part) => part.owner !== 'core')) return '';
  return `<div class="shortcuts" style="--count:${Math.min(4, list.length)}">${list.map((part) => `<button type="button" ${act(part.action)}><span class="sic">${icon(part.icon)}</span>${esc(part.label)}</button>`).join('')}</div>`;
}

function about() {
  const { brand, contact = {} } = CLIENT;
  return `<section class="about"><h2>${esc(brand.name)}</h2>${brand.industry ? `<small>${esc(brand.industry)}</small>` : ''}${brand.intro ? `<p>${esc(brand.intro)}</p>` : ''}${contact.address ? `<p class="line">${icon('pin', 18)}<span>${esc(contact.address)}</span></p>` : ''}${contact.hotline ? `<button type="button" class="line" ${act('core:hotline')}>${icon('phone', 18)}<span>${esc(contact.hotline)}</span></button>` : ''}${SAB.can('contact.ask') ? `<button type="button" class="btn" ${act('do:contact.ask')}>Liên hệ tư vấn</button>` : ''}</section>`;
}

const CORE = {
  handles: {
    // Tính năng chat (Zalo OA) nhận việc này trước; không có thì gọi hotline.
    'contact.ask': () => CLIENT.contact?.hotline ? (payload) => SAB.sheet('hotline', payload) : undefined
  },
  slots: {
    'home.shortcut': () => ({ icon: 'user', label: 'Tài khoản', action: 'core:account', order: 99 })
  },
  open: {
    guest() { S.shared.member = null; SAB.needMember(null, null, { invite: true }); }
  },
  screens: {
    home() {
      const { brand } = CLIENT;
      const blocks = SAB.slot('home.block').map((part) => part.html).join('');
      const banner = brand.banner ? `<img src="${esc(brand.banner)}" alt="${esc(brand.bannerAlt || brand.name)}">`
        : `<div class="bnr-text"><b>${esc(brand.name)}</b>${brand.tagline ? `<span>${esc(brand.tagline)}</span>` : ''}</div>`;
      const told = brand.industry || brand.intro || CLIENT.contact?.address || CLIENT.contact?.hotline;
      return { title: brand.name, profile: greeting(), body: `<div class="hero-wrap"><div class="bnr">${banner}</div></div>${shortcuts()}${blocks}${told || !blocks ? about() : ''}` };
    },
    account() {
      const guest = !S.shared.member;
      const benefits = SAB.slot('register.benefit').map((part) => part.text);
      const summary = guest
        ? `<button type="button" class="regc" ${act('core:register')}><span class="av">${icon('user', 26, 1.6)}</span><span class="t"><b>Đăng ký thành viên</b><small>${esc(benefits.join(', ') || 'Lưu thông tin cho lần sau')}</small></span>${ui.chevron()}</button>`
        : SAB.slot('account.summary').map((part) => part.html).join('');
      const rows = [{ icon: 'gear', label: 'Chỉnh sửa thông tin', action: 'core:profile', order: 0 }, ...SAB.slot('account.row')].sort((a, b) => (a.order ?? 50) - (b.order ?? 50));
      return { title: 'Tài khoản', profile: greeting(true), body: `${summary ? `<div class="hero-wrap acc"><div class="acc-card">${summary}</div></div>` : ''}
        <div class="mlist">${rows.map((row) => ui.row(guest ? { ...row, action: 'core:register', value: undefined } : row) + (guest ? '' : row.after || '')).join('')}</div>
        <section class="qr"><p>Chia sẻ mã QR này để kết bạn nhanh chóng, bảo mật</p>${brandMark('lg')}<h3>${esc(CLIENT.brand.name)}</h3>${ui.qr(CLIENT.brand.name)}
        <div class="qra"><button type="button" ${act('core:qr', 'save')}>${icon('download', 20, 1.6)} Tải xuống</button><button type="button" ${act('core:qr', 'share')}>${icon('share', 20, 1.6)} Chia sẻ</button></div></section>
        <div class="pwr">POWERED BY CNV CDP</div>` };
    },
    profile() {
      const member = S.shared.member;
      const field = (label, name, type = 'text') => `<label>${label}<input type="${type}" data-bind="profile.${name}" value="${esc(member[name])}"></label>`;
      return { title: 'Chỉnh sửa thông tin', footer: `<button type="button" class="bigbtn" ${act('core:saveProfile')}>Lưu thông tin</button>`,
        body: `<div class="form">${field('Họ và tên', 'name')}<label>Số điện thoại<input value="${esc(member.phone)}" readonly></label>${field('Ngày sinh', 'birth', 'date')}
        <label>Giới tính<select data-bind="profile.gender">${['Nữ', 'Nam', 'Khác'].map((value) => `<option${member.gender === value ? ' selected' : ''}>${value}</option>`).join('')}</select></label>${field('Email', 'email', 'email')}</div>
        <p class="hint">Số điện thoại lấy từ Zalo, dùng để định danh khách hàng trên CNV CDP.</p>` };
    }
  },
  sheets: {
    register() {
      const { name } = CLIENT.member, brand = esc(CLIENT.brand.name);
      return `<div class="grab"></div><div class="zsheet">${brandMark('lg')}<h3>Cho phép ${brand} nhận các thông tin của bạn</h3><p>${brand} cần các thông tin dưới đây từ tài khoản Zalo của bạn để phục vụ bạn trong quá trình sử dụng.</p>
        <div class="zrows"><div class="zrow"><span class="zi">${icon('user', 26, 1.5)}</span><span class="m"><b>${esc(name)}</b><small>Tên, ảnh đại diện Zalo</small></span></div><div class="zrow"><span class="zi">${icon('phone', 26, 1.5)}</span><span class="m"><b>Số điện thoại liên kết với Zalo</b></span></div></div>
        <div class="zbtns"><button type="button" ${act('core:refuse')}>Từ chối</button><button type="button" class="p" ${act('core:accept')}>Cho phép</button></div></div>`;
    },
    hotline({ about: subject } = {}) {
      const { hotline } = CLIENT.contact;
      const unconfirmed = (CLIENT.needsConfirm || []).some((note) => note.startsWith('contact.hotline'));
      return `${ui.sheetHead('Liên hệ tư vấn')}<div class="call">${icon('phone', 40, 1.4)}<b>${esc(hotline)}</b>${unconfirmed ? ui.demoTag() : ''}<p>${subject ? `Bạn đang quan tâm: ${esc(subject)}` : `Nhân viên ${esc(CLIENT.brand.name)} sẵn sàng tư vấn cho bạn.`}</p><button type="button" class="bigbtn" ${act('core:call')}>Gọi ngay</button></div>`;
    }
  },
  actions: {
    home: () => SAB.root('home'),
    account: () => SAB.root('account'),
    back: () => SAB.back(),
    close: () => SAB.close(),
    register() { SAB.needMember(); },
    refuse() { SAB.close(); SAB.toast('Bạn có thể đăng ký thành viên bất cứ lúc nào'); },
    accept() {
      const resume = S.resume;
      S.shared.member = { ...CLIENT.member };
      SAB.close();
      SAB.toast('Đăng ký thành viên thành công');
      SAB.emit('member.registered');
      if (resume) dispatch(resume.action, resume.value);
    },
    profile() { if (!SAB.needMember('core:profile')) SAB.go('profile'); },
    saveProfile() {
      const member = { ...S.shared.member };
      for (const name of ['name', 'birth', 'gender', 'email']) member[name] = String(S.form[`profile.${name}`] ?? '').trim();
      if (!member.name) return SAB.toast('Vui lòng nhập họ và tên');
      S.shared.member = member;
      SAB.back();
      SAB.toast('Đã lưu thông tin');
    },
    qr: (kind) => SAB.toast(kind === 'save' ? 'Đã tải mã QR về máy (mô phỏng)' : 'Mở chia sẻ mã QR qua Zalo (mô phỏng)'),
    hotline: () => SAB.sheet('hotline'),
    call() { SAB.close(); SAB.toast(`Đang gọi ${CLIENT.contact.hotline} (mô phỏng)`); }
  }
};

const CORE_PANEL = {
  home: { name: 'Trang chủ', icon: 'home', panel: { intro: 'Màn hình đầu tiên khi khách mở Mini App {brand}.', purpose: 'Giúp khách truy cập nhanh các nội dung chính.', steps: 'Chọn một lối tắt, một mục trên trang hoặc tab bên dưới.', subs: [
    { id: 'guest', name: 'Khách chưa đăng ký', icon: 'user', intro: 'Trải nghiệm Mini App khi chưa là thành viên.', purpose: 'Mô phỏng bước xin quyền tên và số điện thoại để đăng ký.', steps: 'Chọn Từ chối để xem tự do hoặc Cho phép để trở thành thành viên.' }] } },
  account: { name: 'Tài khoản', icon: 'user', panel: { intro: 'Khu vực thông tin cá nhân của thành viên.', purpose: 'Cho khách xem và cập nhật thông tin của mình.', steps: 'Chọn một mục trong Tài khoản để mở màn hình tương ứng.' } }
};
