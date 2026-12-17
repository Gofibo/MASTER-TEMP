(() => {
  const demo = window.cnvMiniDemo;
  const {features} = demo;
  const el = id => document.getElementById(id);
  const screen = el('screen');
  let state = demo.initial();
  let current = 0;
  let currentSub = null;
  const sidebarRows = []; // {main, subButtons:[{id,button}]}
  const pickerButtons = [];
  // Danh sách tính năng (sidebar): tính năng có `subs` được bọc sổ ra khi bấm mũi tên; không có subs thì không có mũi tên.
  const makeSidebarRow = (feature, index) => {
    const row = document.createElement('div');
    row.className = 'feature-row';
    const main = document.createElement('button');
    main.type = 'button';
    main.className = 'feature-main';
    main.dataset.unit = 'feature:'+feature.id;
    const number = document.createElement('span');
    number.className = 'feature-number';
    number.textContent = index+1;
    const name = document.createElement('span');
    name.className = 'feature-name';
    name.textContent = feature.name;
    main.append(number,name);
    const wrap = document.createElement('div');
    wrap.className = 'feature';
    wrap.append(main);
    const subButtons = [];
    if (feature.subs && feature.subs.length) {
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'feature-toggle';
      toggle.setAttribute('aria-expanded','false');
      toggle.setAttribute('aria-label','Xem các mục con của '+feature.name);
      toggle.innerHTML = '<svg class="chevron" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
      wrap.append(toggle);
      const subList = document.createElement('div');
      subList.className = 'feature-subs';
      subList.hidden = true;
      for (const sub of feature.subs) {
        const subButton = document.createElement('button');
        subButton.type = 'button';
        subButton.className = 'feature-sub';
        subButton.dataset.unit = 'feature:'+feature.id+':'+sub.id;
        subButton.textContent = sub.name;
        subButton.addEventListener('click', () => select(index,sub.id));
        subList.append(subButton);
        subButtons.push({id:sub.id,button:subButton});
      }
      row.append(wrap,subList);
      const openSubs = open => { subList.hidden = !open; toggle.setAttribute('aria-expanded',String(open)); };
      toggle.addEventListener('click', () => openSubs(subList.hidden));
      main.addEventListener('click', () => { select(index); openSubs(true); });
      sidebarRows.push({main,subButtons,openSubs});
    } else {
      row.append(wrap);
      main.addEventListener('click', () => select(index));
      sidebarRows.push({main,subButtons:[],openSubs(){}});
    }
    el('feature-list').append(row);
  };
  const makeFlatFeature = (feature, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'feature';
    button.dataset.unit = 'feature:'+feature.id;
    const number = document.createElement('span');
    number.className = 'feature-number';
    number.textContent = index+1;
    const name = document.createElement('span');
    name.className = 'feature-name';
    name.textContent = feature.name;
    button.append(number,name);
    button.insertAdjacentHTML('beforeend','<svg class="chevron" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>');
    return button;
  };
  function togglePicker(open) {
    el('picker-list').hidden = !open;
    el('picker-toggle').setAttribute('aria-expanded',String(open));
  }
  for (const [index, feature] of features.entries()) {
    makeSidebarRow(feature,index);
    const option = makeFlatFeature(feature,index);
    option.addEventListener('click', () => { select(index); togglePicker(false); el('picker-toggle').focus({preventScroll:true}); });
    el('picker-list').append(option);
    pickerButtons.push(option);
  }
  function draw() {
    const feature = features[current];
    const sub = currentSub && feature.subs ? feature.subs.find(item => item.id === currentSub) : null;
    const content = sub || feature;
    screen.innerHTML = demo.render(sub ? sub.id : feature.id,state);
    // Thanh giờ nằm ngoài app nên lấy màu đầu trang của app đưa ra.
    const app = screen.querySelector('.sab'), glass = screen.closest('.glass');
    if (app && glass) for (const name of ['--brand','--on-brand']) glass.style.setProperty(name,getComputedStyle(app).getPropertyValue(name));
    const feedback = document.createElement('p');
    feedback.className = 'app-feedback';
    feedback.setAttribute('role','status');
    feedback.textContent = state.message;
    screen.append(feedback);
    el('position').textContent = 'Tính năng '+(current+1)+' / '+features.length;
    el('picker-number').textContent = current+1;
    el('picker-name').textContent = feature.name;
    el('module-number').textContent = 'MODULE '+String(current+1).padStart(2,'0')+' / '+String(features.length).padStart(2,'0');
    el('module-title').textContent = sub ? feature.name+' · '+sub.name : feature.name;
    el('module-intro').textContent = content.intro;
    el('module-steps').textContent = content.steps;
    el('module-purpose').textContent = content.purpose;
    el('module-status').textContent = content.status || 'Đang được mô phỏng';
    sidebarRows.forEach((row,i) => {
      const active = i === current && !currentSub;
      row.main.closest('.feature').classList.toggle('is-active',active);
      row.main.setAttribute('aria-pressed',String(active));
      row.subButtons.forEach(item => item.button.classList.toggle('is-active', i === current && currentSub === item.id));
    });
    pickerButtons.forEach((button,i) => {
      button.classList.toggle('is-active',i === current);
      button.setAttribute('aria-pressed',String(i === current));
    });
  }
  demo.redraw = draw; // Lõi gọi khi đồng hồ Flash Sale hết giờ.
  function select(index,subId) {
    if (!features[index]) return;
    current = index;
    currentSub = subId || null;
    state.message = '';
    draw();
    screen.scrollTop = 0;
  }
  screen.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const { go, action, use, value } = button.dataset;
    if (go) {
      select(features.findIndex(feature => feature.id === go));
    } else {
      demo.act(button,state);
      // Bấm trong điện thoại sang tính năng khác thì danh sách bên ngoài đổi theo.
      const now = demo.where ? features.findIndex(feature => feature.id === demo.where(state)) : -1;
      if (now >= 0 && now !== current) { current = now; currentSub = null; }
      draw();
    }
    const target = [...screen.querySelectorAll('button:not(:disabled)')].find(candidate =>
      candidate.dataset.go === go && candidate.dataset.action === action &&
      candidate.dataset.use === use && candidate.dataset.value === value);
    (target || screen).focus({preventScroll:true});
  });
  screen.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || !event.target.dataset.enter) return;
    event.preventDefault();
    el(event.target.dataset.enter).click();
  });
  el('picker-toggle').addEventListener('click', () => togglePicker(el('picker-list').hidden));
  document.addEventListener('click', event => { if (!el('picker').contains(event.target)) togglePicker(false); });
  el('picker').addEventListener('keydown', event => { if (event.key === 'Escape') { togglePicker(false); el('picker-toggle').focus(); } });
  el('previous').addEventListener('click', () => select((current+features.length-1) % features.length));
  el('next').addEventListener('click', () => select((current+1) % features.length));
  el('reset').addEventListener('click', () => {
    state = demo.initial();
    select(0);
    screen.querySelector(':scope > .app-feedback').textContent = 'Đã khôi phục dữ liệu mẫu.';
  });
  const dialog = el('fullscreen');
  const fullSlot = el('full-slot');
  const frameStyle = getComputedStyle(fullSlot);
  const phoneWidth = Number(frameStyle.getPropertyValue('--phone-width'));
  const phoneHeight = Number(frameStyle.getPropertyValue('--phone-height'));
  const fitPhone = () => fullSlot.style.setProperty('--fullscreen-phone-scale',
    Math.max(.25,Math.min((window.innerHeight-150)/phoneHeight,window.innerWidth*.75/phoneWidth)).toFixed(3));
  el('expand').addEventListener('click', () => {
    fullSlot.append(el('demo'));
    window.addEventListener('resize',fitPhone);
    const cleanup = () => {
      window.removeEventListener('resize',fitPhone);
      el('preview-slot').append(el('demo'));
    };
    // Trong proposal, hàm này phủ hộp kín màn hình. Mở riêng thì dùng hộp có sẵn của trình duyệt.
    if (window.cnvOpenSectionDialog) window.cnvOpenSectionDialog(dialog,el('expand'),cleanup);
    else {
      dialog.addEventListener('close',() => { cleanup(); el('expand').focus({preventScroll:true}); },{once:true});
      dialog.showModal();
    }
    fitPhone();
  });
  el('exit').addEventListener('click', () => dialog.close());
  draw();

  // Chuột không vuốt được như ngón tay: cho kéo ngang các hàng dài hơn màn hình.
  let drag = null;
  screen.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button) return;
    let row = event.target;
    while (row !== screen && !(row.scrollWidth > row.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(row).overflowX))) row = row.parentElement;
    drag = row === screen ? null : {row, x:event.clientX, left:row.scrollLeft, moved:false};
  });
  addEventListener('pointermove', event => {
    if (!drag) return;
    const by = event.clientX-drag.x;
    if (!drag.moved && Math.abs(by) < 6) return;
    drag.moved = true;
    drag.row.style.scrollSnapType = 'none';
    drag.row.scrollLeft = drag.left-by;
  });
  addEventListener('pointerup', () => {
    if (!drag) return;
    const {row,moved} = drag;
    drag = null;
    row.style.scrollSnapType = '';
    // Vừa kéo xong thì không tính là bấm vào món.
    if (!moved) return;
    const stop = event => { event.stopPropagation(); event.preventDefault(); };
    addEventListener('click',stop,{capture:true,once:true});
    setTimeout(() => removeEventListener('click',stop,{capture:true}),50);
  });
  screen.addEventListener('dragstart', event => event.preventDefault());
})();
