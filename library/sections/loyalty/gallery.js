// LOYALTY: thẻ tóm tắt cho từng luồng, bấm vào mới tải và mở toàn bộ luồng trong khung xem.
(() => {
  const grid = document.querySelector('.gallery');
  const viewer = document.querySelector('#viewer');
  const stage = viewer.querySelector('.viewer-stage');
  const position = document.querySelector('#viewer-position');
  const nav = document.querySelector('.programs');
  const status = document.querySelector('#status');
  const records = [];
  let program = '';
  let current = null;

  const PREVIEWS = 5;
  // Màn hình điện thoại: khung chuẩn cf-phone, ba tên còn lại là của các luồng cũ.
  const PHONES = '.cf-phone, .lr-phone, .lr2-phone, .loy003-phone, .ly-phone, .phone-shot, .wr-device';
  const typeLabels = {
    'Static Image':'Sơ đồ minh họa', 'Motion':'Video mô phỏng',
    'Code-based':'Sơ đồ tương tác', 'Mobile Journey':'Hành trình trên điện thoại'
  };
  const icons = {
    all:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    points:'<circle cx="12" cy="12" r="9"/><path d="m12 6 1.5 3.5 3.8.4-2.9 2.6.8 3.8-3.2-1.9-3.2 1.9.8-3.8-2.9-2.6 3.8-.4z"/>',
    'nhom-diem':'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13m0-13C7 8 5 6 6 4s5-2 6 4c1-6 5-6 6-4s-1 4-6 4z"/>',
    // Icon theo mã nhóm hiển thị trong library/use-cases/automation-tags.md.
    'nhom-khach-moi':'<circle cx="10" cy="8" r="4"/><path d="M3 20c0-4 3-6 7-6s7 2 7 6M19 7v6M16 10h6"/>',
    'nhom-hang':'<path d="m3 8 4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
    'nhom-sinh-nhat':'<path d="M4 21v-8h16v8zM4 17c2.7 2 5.3 2 8 0s5.3-2 8 0M12 13V8M12 5V3"/>',
    'nhom-game':'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M12 3v7M12 14v7M3 12h7M14 12h7"/>',
    'nhom-uu-dai':'<path d="M3 7h18v3.5a1.5 1.5 0 0 0 0 3V17H3v-3.5a1.5 1.5 0 0 0 0-3zM14 7v10"/>',
    'nhom-don-hang':'<path d="M5 8h14l1 13H4zM9 11V7a3 3 0 0 1 6 0v4"/>',
    'nhom-cham-soc':'<path d="M12 20S4 15 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15 12 20 12 20z"/>',
    expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'
  };
  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }
  function button(label, icon, cls) {
    const node = el('button', 'pill '+cls);
    node.type = 'button';
    node.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+(icons[icon] || icons.all)+'</svg>';
    node.append(label);
    return node;
  }
  function localURL(path, base) {
    const url = new URL(path,base);
    if (url.origin !== location.origin || !['http:','https:'].includes(url.protocol)) throw Error('Đường dẫn package không hợp lệ.');
    return url;
  }
  async function read(url) {
    const response = await fetch(url);
    if (!response.ok) throw Error('Không đọc được dữ liệu.');
    return response;
  }
  const json = async (url) => (await read(url)).json();
  const visible = () => records.filter(record => !record.card.hidden && record.flowURL);

  function update() {
    let count = 0;
    for (const record of records) {
      const show = !program || record.selection.programs.includes(program);
      record.card.hidden = !show;
      if (!show) continue;
      count++;
      if (!record.started) fill(record);
    }
    for (const item of nav.children) item.setAttribute('aria-pressed',String(item.dataset.id === program));
    // Điện thoại: hàng nút vuốt ngang, đưa nút đang chọn vào giữa.
    const active = nav.querySelector('[aria-pressed=true]');
    if (active) nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
    status.hidden = count > 0;
    if (!count) status.textContent = 'Chương trình này chưa có luồng minh họa.';
  }

  /* THẺ TÓM TẮT: tên, mô tả lấy từ tờ khai; số bước, nhãn và ảnh nhỏ lấy thẳng từ luồng. */
  async function fill(record) {
    record.started = true;
    const {selection, card} = record;
    try {
      const metaURL = localURL(selection.metadata,record.base);
      metaURL.searchParams.set('v',selection.version);
      const meta = await json(metaURL);
      if (meta.version !== selection.version || !meta.html || !meta.name) throw Error('Sai thông tin phiên bản.');
      const flowURL = localURL(meta.html, metaURL);
      flowURL.searchParams.set('v',meta.version);
      const doc = new DOMParser().parseFromString(await (await read(flowURL)).text(),'text/html');
      const phones = [...doc.querySelectorAll(PHONES)];
      const steps = doc.querySelectorAll('.cf-step').length;
      record.name = meta.name;
      record.flowURL = flowURL;

      const title = el('div','flow-title');
      title.append(el('h2','',meta.name), el('p','',[typeLabels[meta.type] || meta.type, steps && steps+' bước'].filter(Boolean).join(' · ')));
      record.head.append(title);

      const labels = el('div','flow-labels');
      const origin = doc.querySelector('.cf-origin');
      const caseStudy = origin?.classList.contains('is-case');
      labels.append(el('span',caseStudy ? 'is-case' : 'is-new', origin?.textContent.trim() || 'Minh họa'));
      if (phones.length) labels.append(el('span','',phones.length+' màn hình'));
      card.append(labels);
      if (phones.length) card.append(preview(doc, phones, flowURL));
      if (meta.description) card.append(el('p','flow-summary',meta.description));

      const control = button('Xem toàn bộ luồng','expand','pill-brand');
      control.setAttribute('aria-label','Xem toàn bộ luồng · '+meta.name);
      control.addEventListener('click', () => open(record));
      record.control = control;
      card.append(control);
      // Bấm vào đâu trên thẻ cũng mở được luồng.
      card.addEventListener('click', event => { if (!event.target.closest('button')) control.click(); });
    } catch { showError(record); }
  }

  // Dải ảnh nhỏ: chép các màn hình đầu tiên của luồng vào vùng riêng để CSS của luồng không lan ra thẻ.
  function preview(doc, phones, flowURL) {
    const host = el('div','flow-preview');
    host.setAttribute('aria-hidden','true');
    host.inert = true;
    const shadow = host.attachShadow({mode:'open'});
    for (const link of doc.querySelectorAll('link[rel="stylesheet"]')) {
      const path = link.getAttribute('href');
      if (/master\/tokens\.css/.test(path)) continue;
      const sheet = el('link');
      sheet.rel = 'stylesheet';
      sheet.href = new URL(path,flowURL).href;
      shadow.append(sheet);
    }
    // Đổi đường dẫn ảnh trước khi chép, vì thẻ nằm ở thư mục khác với luồng.
    for (const image of doc.querySelectorAll('img[src]')) {
      image.setAttribute('src', new URL(image.getAttribute('src'),flowURL).href);
      image.setAttribute('loading','eager');
    }
    const root = phones[0].closest('article, main').cloneNode(false);
    root.classList.add('preview-row');
    for (const source of phones.slice(0,PREVIEWS)) {
      const phone = document.importNode(source,true);
      phone.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
      phone.classList.add('preview-phone');
      root.append(phone);
    }
    const more = el('span','preview-more');
    root.append(more);
    const style = el('style');
    style.textContent = `
      .preview-row.preview-row { --cf-scale:.1906; display:flex; flex-direction:row; flex-wrap:nowrap; align-items:center; gap:10px; width:auto; max-width:none; margin:0; padding:0; border:0; border-radius:0; box-shadow:none; background:none; pointer-events:none; }
      .preview-row .preview-phone.preview-phone { flex:none; margin:0; }
      .preview-row .preview-phone.preview-phone:not(.cf-phone) { width:205px; max-width:none; zoom:.4; }
      .preview-row .preview-phone * { animation:none !important; }
      .preview-row .preview-more { flex:none; box-sizing:border-box; display:grid; place-items:center; width:82px; height:170px; border:1.5px dashed #C9CEDB; border-radius:16px; background:#fff; color:#6B5CE7; font:700 15px 'Be Vietnam Pro',Arial,sans-serif; }
      [hidden] { display:none !important; }`;
    shadow.append(style,root);
    // Chỉ hiện số màn vừa bề ngang, phần còn lại gom vào ô +n.
    const items = [...root.querySelectorAll(':scope > .preview-phone')];
    const fit = () => {
      const slots = Math.max(1,Math.floor((host.clientWidth - 32 + 10) / 92));
      let shown = Math.min(items.length, slots);
      if (shown < phones.length) shown = Math.min(items.length, Math.max(1, slots - 1));
      items.forEach((item,index) => { item.hidden = index >= shown; });
      more.hidden = shown >= phones.length;
      more.textContent = '+'+(phones.length - shown);
    };
    new ResizeObserver(fit).observe(host);
    return host;
  }

  /* KHUNG XEM TOÀN MÀN HÌNH: luồng tự co giãn theo bề rộng màn hình. */
  function show(record) {
    current = record;
    const list = visible();
    position.textContent = 'Luồng '+(list.indexOf(record)+1)+' / '+list.length;
    viewer.querySelectorAll('[data-step]').forEach(node => { node.hidden = list.length < 2; });
    viewer.setAttribute('aria-label',record.name);
    const frame = el('iframe');
    frame.title = record.name;
    frame.src = record.flowURL.href;
    frame.addEventListener('load', () => {
      const doc = frame.contentDocument;
      if (!doc?.querySelector('article,main')) return;
      doc.documentElement.style.overflow = 'hidden';
      const resize = () => { frame.style.height = Math.ceil(doc.body.getBoundingClientRect().height)+'px'; };
      new ResizeObserver(resize).observe(doc.body);
      resize();
      doc.addEventListener('keydown', onKey);
      enableZoom(doc);
    },{once:true});
    closeZoom();
    stage.replaceChildren(frame);
    stage.scrollTop = 0;
  }
  function move(step) {
    const list = visible();
    if (list.length > 1) show(list[(list.indexOf(current)+step+list.length) % list.length]);
  }
  /* PHÓNG TO ẢNH MÀN HÌNH: chỉ áp dụng cho ảnh thật, màn hình vẽ bằng code thì không. */
  const ZOOMABLE = '.cf-screen > img, img.zoomable-image';
  const zoom = document.querySelector('#zoom');
  const zoomImage = document.querySelector('#zoom-image');
  let shots = [];
  let shot = 0;
  function enableZoom(doc) {
    shots = [...doc.querySelectorAll(ZOOMABLE)];
    if (!shots.length) return;
    const style = doc.createElement('style');
    style.textContent = `
      [data-zoomable] { cursor:zoom-in; }
      [data-zoomable]:focus-visible { outline:3px solid #6B5CE7; outline-offset:-3px; }
      .cf-phone:has([data-zoomable])::after { content:''; position:absolute; right:14px; bottom:14px; width:32px; height:32px; border-radius:50%; pointer-events:none; background:#C91E50 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='6'/%3E%3Cpath d='m20 20-4.5-4.5M11 8.5v5M8.5 11h5'/%3E%3C/svg%3E") center/20px no-repeat; }`;
    doc.head.append(style);
    shots.forEach((image,index) => {
      image.dataset.zoomable = '';
      image.tabIndex = 0;
      image.setAttribute('role','button');
      image.setAttribute('aria-label','Phóng to: '+image.alt);
      image.addEventListener('click', () => showShot(index));
      image.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showShot(index); }
      });
    });
  }
  function showShot(index) {
    shot = (index+shots.length) % shots.length;
    const image = shots[shot];
    const name = image.closest('.cf-step')?.querySelector('.cf-name')?.textContent.trim() || image.alt;
    zoomImage.src = image.currentSrc || image.src;
    zoomImage.alt = image.alt;
    document.querySelector('#zoom-title').textContent = (shot+1)+' / '+shots.length+' · '+name;
    zoom.querySelectorAll('[data-zoom]').forEach(node => { node.hidden = shots.length < 2; });
    if (!zoom.hidden) return;
    zoom.hidden = false;
    stage.inert = true;
    document.querySelector('#close-zoom').focus({preventScroll:true});
  }
  function closeZoom() {
    if (zoom.hidden) return;
    zoom.hidden = true;
    stage.inert = false;
    zoomImage.removeAttribute('src');
    shots[shot]?.focus({preventScroll:true});
  }

  function onKey(event) {
    if (!zoom.hidden) {
      if (event.key === 'ArrowLeft') showShot(shot-1);
      else if (event.key === 'ArrowRight') showShot(shot+1);
      else if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); closeZoom(); }
      return;
    }
    if (event.key === 'ArrowLeft') move(-1);
    else if (event.key === 'ArrowRight') move(1);
    else if (event.key === 'Escape') { event.preventDefault(); viewer.close(); }
  }
  function open(record) {
    if (viewer.open) return;
    window.cnvOpenSectionDialog(viewer, record.control, () => { current = null; closeZoom(); stage.replaceChildren(); });
    show(record);
  }

  function showError(record) {
    record.card.append(el('p','flow-error','Không tải được luồng '+record.selection.id+' · '+record.selection.version+'.'));
  }
  function addCard(selection,index,base) {
    const card = el('article','flow-card');
    const head = el('header','flow-head');
    head.append(el('span','flow-number',index+1));
    card.append(head);
    grid.append(card);
    records.push({card, head, selection, base});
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
      programs: window.parent.CNV_PROPOSAL.loyaltyPrograms || []
    } : await json(base);
    if (window.frameElement) {
      const sections = window.parent.CNV_PROPOSAL?.sections?.filter(section => section.enabled) || [];
      const index = sections.findIndex(section => section.id === 'loyalty');
      if (index >= 0) document.querySelector('#sequence').textContent = String(index+1).padStart(2,'0')+' — LOYALTY';
    }
    for (const entry of [{id:'',name:'Tất cả',icon:'all'}, ...data.programs]) {
      const item = button(entry.name,entry.icon || entry.id,'pill-light');
      item.dataset.id = entry.id;
      item.addEventListener('click', () => { program = entry.id; update(); });
      nav.append(item);
    }
    selectedFlows(data).forEach((flow,index) => addCard(flow,index,base));
    update();
  }
  document.querySelector('#close-viewer').addEventListener('click', () => viewer.close());
  viewer.querySelectorAll('[data-step]').forEach(node => node.addEventListener('click', () => move(Number(node.dataset.step))));
  viewer.addEventListener('keydown', onKey);
  // Phím Esc khi đang phóng to chỉ đóng ảnh, không đóng cả luồng.
  viewer.addEventListener('cancel', event => { if (!zoom.hidden) { event.preventDefault(); closeZoom(); } });
  document.querySelector('#close-zoom').addEventListener('click', closeZoom);
  zoom.querySelectorAll('[data-zoom]').forEach(node => node.addEventListener('click', () => showShot(shot+Number(node.dataset.zoom))));
  const zoomStage = zoom.querySelector('.zoom-stage');
  zoomStage.addEventListener('click', event => { if (event.target !== zoomImage) closeZoom(); });
  // Vuốt ngang trên điện thoại để chuyển màn hình; hai ngón là phóng của trình duyệt nên bỏ qua.
  let swipeX = null;
  zoomStage.addEventListener('touchstart', event => { swipeX = event.touches.length === 1 ? event.touches[0].clientX : null; },{passive:true});
  zoomStage.addEventListener('touchend', event => {
    if (swipeX === null || (window.visualViewport?.scale || 1) > 1) return;
    const distance = event.changedTouches[0].clientX - swipeX;
    if (Math.abs(distance) > 50) showShot(shot+(distance < 0 ? 1 : -1));
  });
  start().catch(() => { status.hidden = false; status.textContent = 'Không tải được danh sách chương trình. Vui lòng mở lại bản mô phỏng qua máy chủ HTTP.'; });
})();
