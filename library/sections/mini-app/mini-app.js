(() => {
  const demo = window.cnvMiniDemo;
  const {features} = demo;
  const el = id => document.getElementById(id);
  let state = demo.initial();
  let current = 0;
  const navButtons = [];
  const appButtons = [];
  for (const [index, feature] of features.entries()) {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = demo.icon(feature.icon);
    button.append(feature.name);
    button.addEventListener('click', () => select(index));
    el('feature-list').append(button);
    navButtons.push(button);
    const option = new Option(feature.name, String(index));
    el('feature-select').add(option);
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
    el('position').textContent = (current+1)+' / '+features.length;
    el('previous').disabled = current === 0;
    el('next').disabled = current === features.length-1;
    el('module-number').textContent = 'MODULE '+String(current+1).padStart(2,'0')+' / '+String(features.length).padStart(2,'0');
    el('module-title').textContent = feature.name;
    el('module-intro').textContent = feature.intro;
    el('module-steps').textContent = feature.steps;
    el('feature-select').value = String(current);
    navButtons.forEach((button,i) => button.setAttribute('aria-pressed',String(i === current)));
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
  el('feature-select').addEventListener('change', event => select(Number(event.target.value)));
  el('previous').addEventListener('click', () => select(current-1));
  el('next').addEventListener('click', () => select(current+1));
  el('reset').addEventListener('click', () => {
    state = demo.initial();
    select(0);
    el('screen').querySelector('[role="status"]').textContent = 'Đã khôi phục dữ liệu mẫu.';
  });
  const dialog = el('fullscreen');
  el('expand').addEventListener('click', () => {
    el('full-slot').append(el('demo'));
    window.cnvOpenSectionDialog(dialog,el('expand'),() => el('preview-slot').append(el('demo')));
  });
  el('exit').addEventListener('click', () => dialog.close());
  draw();
})();
