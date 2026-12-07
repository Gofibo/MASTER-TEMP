(() => {
  const shell = document.querySelector('.gallery-shell');
  const grid = shell.querySelector('.gallery');
  const tools = shell.querySelector('.viewer-tools');
  const nav = document.querySelector('.programs');
  const status = document.querySelector('#status');
  const records = [];
  let program = '';
  let expanded = null;

  const typeLabels = {
    'Static Image':'Sơ đồ minh họa', 'Motion':'Video mô phỏng',
    'Code-based':'Sơ đồ tương tác', 'Mobile Journey':'Hành trình trên điện thoại'
  };
  const icons = {
    all:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    points:'<circle cx="12" cy="12" r="9"/><path d="m12 6 1.5 3.5 3.8.4-2.9 2.6.8 3.8-3.2-1.9-3.2 1.9.8-3.8-2.9-2.6 3.8-.4z"/>',
    gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13m0-13C7 8 5 6 6 4s5-2 6 4c1-6 5-6 6-4s-1 4-6 4z"/>',
    expand:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>'
  };
  function button(label, icon, cls) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'pill '+cls;
    el.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+(icons[icon] || icons.all)+'</svg>';
    el.append(label);
    return el;
  }
  function localURL(path, base) {
    const url = new URL(path,base);
    if (url.origin !== location.origin || !['http:','https:'].includes(url.protocol)) throw Error('Đường dẫn package không hợp lệ.');
    return url;
  }
  async function json(url) {
    const response = await fetch(url);
    if (!response.ok) throw Error('Không đọc được dữ liệu.');
    return response.json();
  }
  function pause(record) {
    record.frame?.contentDocument?.querySelectorAll('audio,video').forEach(media => media.pause());
  }
  function update() {
    let visible = 0;
    for (const record of records) {
      const show = expanded ? expanded === record : !program || record.selection.programs.includes(program);
      record.card.hidden = !show;
      if (show) {
        visible++;
        if (!record.started) mount(record);
      } else pause(record);
    }
    for (const item of nav.children) item.setAttribute('aria-pressed',String(item.dataset.id === program));
    status.hidden = visible > 0;
    if (!visible) status.textContent = 'Chương trình này chưa có luồng minh họa.';
  }
  function open(record) {
    if (expanded) return;
    expanded = record;
    const trigger = record.control;
    shell.removeAttribute('open');
    shell.setAttribute('role','dialog');
    shell.setAttribute('aria-label',record.frame.title);
    shell.classList.add('immersive');
    tools.hidden = false;
    record.frame.contentDocument?.documentElement.setAttribute('data-flow-expanded','');
    window.cnvOpenSectionDialog(shell, trigger, () => {
      record.frame.contentDocument?.documentElement.removeAttribute('data-flow-expanded');
      expanded = null;
      shell.classList.remove('immersive');
      shell.setAttribute('role','region');
      shell.setAttribute('aria-label','Các luồng Loyalty');
      shell.setAttribute('open','');
      tools.hidden = true;
      update();
    });
    update();
    shell.scrollTop = 0;
    tools.querySelector('button').focus({preventScroll:true});
  }
  async function mount(record) {
    record.started = true;
    const {selection, card, label} = record;
    try {
      const metaURL = localURL(selection.metadata,record.base);
      metaURL.searchParams.set('v',selection.version);
      const meta = await json(metaURL);
      if (meta.id !== selection.id || meta.version !== selection.version || !meta.html || !meta.name) throw Error('Sai thông tin phiên bản.');
      label.textContent = typeLabels[meta.type] || meta.type;
      const frame = document.createElement('iframe');
      frame.title = meta.name;
      const flowURL = localURL(meta.html, metaURL);
      flowURL.searchParams.set('v',meta.version);
      frame.src = flowURL.href;
      const control = button('Xem toàn màn hình','expand','pill-brand');
      control.setAttribute('aria-label','Xem toàn màn hình · '+meta.name);
      control.disabled = true;
      control.addEventListener('click', () => open(record));
      record.frame = frame;
      record.control = control;
      frame.addEventListener('load', () => {
        const doc = frame.contentDocument;
        if (!doc?.body || !doc.querySelector('article,main')) {
          showError(record); return;
        }
        const resize = () => {
          if (card.hidden) return;
          const height = Math.ceil(doc.body.getBoundingClientRect().height);
          if (height && frame.style.height !== height+'px') frame.style.height = height+'px';
        };
        let pendingResize = 0;
        const observer = new ResizeObserver(() => {
          cancelAnimationFrame(pendingResize);
          pendingResize = requestAnimationFrame(resize);
        });
        observer.observe(doc.body);
        doc.addEventListener('load',resize,true);
        doc.fonts?.ready.then(resize);
        resize();
        doc.addEventListener('keydown', event => {
          if (event.key === 'Escape' && expanded === record) {
            event.preventDefault();
            shell.close();
          }
        });
        control.disabled = false;
      },{once:true});
      card.append(frame,control);
    } catch { showError(record); }
  }
  function showError(record) {
    const error = document.createElement('p');
    error.className = 'flow-error';
    error.textContent = 'Không tải được luồng '+record.selection.id+' · '+record.selection.version+'.';
    record.frame?.remove();
    record.control?.remove();
    record.card.append(error);
  }
  function addCard(selection,index,base) {
    const card = document.createElement('article');
    card.className = 'flow-card';
    const header = document.createElement('p');
    header.className = 'flow-label';
    const number = document.createElement('span');
    number.className = 'flow-number';
    number.textContent = String(index+1).padStart(2,'0');
    const label = document.createElement('span');
    header.append(number,label);
    card.append(header);
    grid.append(card);
    records.push({card, selection, base, label});
  }
  function selectedFlows(data) {
    if (Array.isArray(data.flows)) return data.flows;
    const flows = new Map();
    for (const entry of data.programs) {
      for (const flow of entry.flows || []) {
        const key = JSON.stringify([flow.id, flow.version]);
        if (!flows.has(key)) flows.set(key,{...flow,programs:[]});
        const memberships = flows.get(key).programs;
        if (!memberships.includes(entry.id)) memberships.push(entry.id);
      }
    }
    return [...flows.values()];
  }
  async function start() {
    const builderPreview = window.frameElement && window.parent.CNV_BUILDER_PREVIEW === true;
    const builtProposal = window.frameElement && window.parent.CNV_BUILDER_OUTPUT === true;
    const selection = new URLSearchParams(location.search).get('selection') || 'selection.json';
    const base = builderPreview || builtProposal ? localURL(window.parent.CNV_PROPOSAL_URL, document.baseURI) : localURL(selection,document.baseURI);
    const data = builderPreview || builtProposal ? {
      heading: builderPreview ? 'Chương trình hội viên · bản nháp' : 'Chương trình hội viên',
      description: window.parent.CNV_PROPOSAL?.simulation
        ? 'Các luồng hội viên được chọn cho proposal mô phỏng.'
        : 'Các luồng hội viên được chọn cho proposal này.',
      introTitle: 'Hành trình đã chọn',
      introText: builderPreview ? 'Xem từng luồng theo chương trình trong bản nháp hiện tại.' : 'Xem từng luồng theo chương trình trong proposal.',
      steps: ['Chọn chương trình', 'Xem luồng hội viên', 'Đối chiếu điều kiện'],
      programs: window.parent.CNV_PROPOSAL.loyaltyPrograms || []
    } : await json(base);
    document.querySelector('#headline').textContent = data.heading || 'Chương trình hội viên Tiệm Mộc';
    document.querySelector('#lead').textContent = data.description || 'Theo dõi hành trình của hội viên qua các chương trình được chọn cho đề xuất mô phỏng.';
    document.querySelector('#strategy-title').textContent = data.introTitle || 'Cách đọc chương trình';
    document.querySelector('#strategy-copy').textContent = data.introText || 'Mỗi luồng trình bày thao tác của hội viên và điều kiện áp dụng trong tình huống mẫu.';
    if (window.frameElement) {
      const sections = window.parent.CNV_PROPOSAL?.sections?.filter(section => section.enabled) || [];
      const index = sections.findIndex(section => section.id === 'loyalty');
      if (index >= 0) document.querySelector('#sequence').textContent = String(index+1).padStart(2,'0')+' — LOYALTY';
    }
    for (const name of data.steps || ['Chọn chương trình','Xem luồng hội viên','Đối chiếu điều kiện']) {
      const step = document.createElement('li');
      step.textContent = name;
      document.querySelector('#steps').append(step);
    }
    for (const entry of [{id:'',name:'Tất cả',icon:'all'}, ...data.programs]) {
      const item = button(entry.name,entry.icon,'pill-light');
      item.dataset.id = entry.id;
      item.addEventListener('click', () => { program = entry.id; update(); });
      nav.append(item);
    }
    selectedFlows(data).forEach((flow,index) => addCard(flow,index,base));
    update();
  }
  document.querySelector('#close-viewer').addEventListener('click', () => shell.close());
  window.addEventListener('message', event => {
    if (event.origin !== location.origin) return;
    if (event.source === window.parent && event.data?.type === 'cnv:section-hidden') records.forEach(pause);
    if (event.data?.type === 'cnv:flow-expand') {
      const record = records.find(item => item.frame?.contentWindow === event.source && !item.card.hidden);
      if (record) open(record);
    }
  });
  start().catch(() => { status.hidden = false; status.textContent = 'Không tải được danh sách chương trình. Vui lòng mở lại bản mô phỏng qua máy chủ HTTP.'; });
})();
