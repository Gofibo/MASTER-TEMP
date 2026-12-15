(() => {
  const demo = window.cnvMiniDemo;
  const {features} = demo;
  const el = id => document.getElementById(id);
  let state = demo.initial();
  let current = 0;
  const navButtons = [];
  const appButtons = [];
  const pickerButtons = [];
  const makeFeature = (feature, index) => {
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
    const button = makeFeature(feature,index);
    button.addEventListener('click', () => select(index));
    el('feature-list').append(button);
    navButtons.push(button);
    const option = makeFeature(feature,index);
    option.addEventListener('click', () => { select(index); togglePicker(false); el('picker-toggle').focus({preventScroll:true}); });
    el('picker-list').append(option);
    pickerButtons.push(option);
    const appButton = document.createElement('button');
    appButton.type = 'button';
    appButton.innerHTML = demo.icon(feature.icon);
    appButton.append(feature.short);
    appButton.setAttribute('aria-label', feature.name);
    appButton.addEventListener('click', () => select(index));
    appButtons.push(appButton);
    el('app-nav').append(appButton);
  }
  function draw() {
    const feature = features[current];
    el('screen').innerHTML = demo.render(feature.id,state);
    const feedback = document.createElement('p');
    feedback.className = 'app-feedback';
    feedback.setAttribute('role','status');
    feedback.textContent = state.message;
    el('screen').append(feedback);
    el('position').textContent = 'Tính năng '+(current+1)+' / '+features.length;
    el('picker-number').textContent = current+1;
    el('picker-name').textContent = feature.name;
    el('module-number').textContent = 'MODULE '+String(current+1).padStart(2,'0')+' / '+String(features.length).padStart(2,'0');
    el('module-title').textContent = feature.name;
    el('module-intro').textContent = feature.intro;
    el('module-steps').textContent = feature.steps;
    el('module-purpose').textContent = feature.purpose;
    el('module-status').textContent = feature.status || 'Đang được mô phỏng';
    [navButtons,pickerButtons].forEach(group => group.forEach((button,i) => {
      button.classList.toggle('is-active',i === current);
      button.setAttribute('aria-pressed',String(i === current));
    }));
    appButtons.forEach((button,i) => { if (i === current) button.setAttribute('aria-current','page'); else button.removeAttribute('aria-current'); });
  }
  function select(index) {
    if (!features[index]) return;
    current = index;
    state.message = '';
    draw();
    el('screen').scrollTop = 0;
  }
  el('screen').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.go) {
      select(features.findIndex(feature => feature.id === button.dataset.go));
      appButtons[current].focus({preventScroll:true});
    } else {
      const action = button.dataset.action;
      demo.act(button,state);
      draw();
      const target = action ? el('screen').querySelector('[data-action]:not(:disabled)') : null;
      (target || appButtons[current]).focus({preventScroll:true});
    }
  });
  el('picker-toggle').addEventListener('click', () => togglePicker(el('picker-list').hidden));
  document.addEventListener('click', event => { if (!el('picker').contains(event.target)) togglePicker(false); });
  el('picker').addEventListener('keydown', event => { if (event.key === 'Escape') { togglePicker(false); el('picker-toggle').focus(); } });
  el('previous').addEventListener('click', () => select((current+features.length-1) % features.length));
  el('next').addEventListener('click', () => select((current+1) % features.length));
  el('reset').addEventListener('click', () => {
    state = demo.initial();
    select(0);
    el('screen').querySelector('[role="status"]').textContent = 'Đã khôi phục dữ liệu mẫu.';
  });
  const dialog = el('fullscreen');
  // Khung điện thoại phóng lớn hết chỗ trống, giữ đúng tỷ lệ 280 x 577.
  const fitPhone = () => el('full-slot').style.setProperty('--phone-scale',
    Math.max(.5,Math.min((window.innerHeight-150)/577,window.innerWidth*.75/280)).toFixed(3));
  el('expand').addEventListener('click', () => {
    el('full-slot').append(el('demo'));
    window.addEventListener('resize',fitPhone);
    window.cnvOpenSectionDialog(dialog,el('expand'),() => {
      window.removeEventListener('resize',fitPhone);
      el('preview-slot').append(el('demo'));
    });
    fitPhone();
  });
  el('exit').addEventListener('click', () => dialog.close());
  draw();
})();
