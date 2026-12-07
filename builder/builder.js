(() => {
  'use strict';
  const root = new URL('../', location.href);
  const demoUrl = new URL('proposals/demo/proposal.json', root);
  const storeKey = 'cnv-master-builder-draft-v1';
  const $ = (selector) => document.querySelector(selector);
  let draft = null;
  let sections = [];
  let flows = [];
  let catalogErrors = [];
  let previewDraft = null;

  const notice = (message, bad = false) => { $('#notice').textContent = message; $('#notice').className = bad ? 'error' : ''; };
  const clone = (value) => JSON.parse(JSON.stringify(value));
  function local(path, base = root) {
    const url = new URL(path, base);
    if (url.origin !== root.origin || !url.href.startsWith(root.href) || !['http:', 'https:'].includes(url.protocol)) throw Error(`Đường dẫn ngoài thư mục Master: ${path}`);
    return url;
  }
  async function json(url) {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw Error(`${url.pathname}: HTTP ${response.status}`);
    return response.json();
  }
  async function exists(url) { try { const response = await fetch(url, { method: 'HEAD' }); return response.ok; } catch { return false; } }
  const unique = (array) => [...new Set(array.filter(Boolean))].sort();
  function optionList(select, values) {
    for (const value of unique(values)) { const option = document.createElement('option'); option.value = value; option.textContent = value; select.append(option); }
  }
  async function readCatalog() {
    catalogErrors = [];
    let index;
    try {
      index = await json(new URL('__builder/catalog', root));
      $('#library-source').textContent = 'Đọc trực tiếp từ metadata trong thư viện trên máy này.';
    } catch {
      index = await json(new URL('catalog.json', location.href));
      $('#library-source').textContent = index.source === 'filesystem'
        ? 'Đọc trực tiếp từ metadata trong thư viện trên máy này.'
        : 'Danh mục từ catalog.json. Mở bằng Open-Builder.cmd để tự quét package mới.';
    }
    async function load(paths, type) {
      return (await Promise.all(paths.map(async (path) => {
        try {
          const url = local(path);
          const meta = await json(url);
          if (!meta.id || !meta.version || !(meta.html || meta.src)) throw Error('Thiếu ID, version hoặc HTML');
          return { meta, url, path };
        } catch (error) { catalogErrors.push(`${type}: ${path}: ${error.message}`); return null; }
      }))).filter(Boolean);
    }
    sections = await load(index.sections || [], 'Section');
    flows = await load(index.flows || [], 'Flow');
    for (const id of ['flow-type', 'flow-program', 'flow-status', 'flow-scope']) $('#'+id).replaceChildren($('#'+id).firstElementChild);
    optionList($('#flow-type'), flows.map(({meta}) => meta.type));
    optionList($('#flow-program'), flows.flatMap(({meta}) => meta.programs || []));
    optionList($('#flow-status'), flows.map(({meta}) => meta.status));
    optionList($('#flow-scope'), flows.map(({meta}) => meta.scope));
    $('#section-count').textContent = $('#tab-section-count').textContent = sections.length;
    $('#flow-count').textContent = $('#tab-flow-count').textContent = flows.length;
    if (draft) render();
  }
  function blank() {
    return { id: '', title: '', language: 'vi', simulation: true,
      customer: { name: '', shortName: '', logo: '', logoAlt: '' },
      consultant: { name: '', zalo: '' }, loyaltyPrograms: [],
      sections: sections.map(({meta, url}) => ({ id: meta.id, label: meta.name, enabled: false, version: meta.version,
        src: local(meta.html || meta.src, url).href.replace(root.href, ''),
        printSrc: local(meta.printSrc || meta.html || meta.src, url).href.replace(root.href, '') })) };
  }
  function normalize(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error('JSON không phải cấu hình proposal.');
    const next = clone(value);
    next.customer = next.customer && typeof next.customer === 'object' ? next.customer : {};
    next.consultant = next.consultant && typeof next.consultant === 'object' ? next.consultant : {};
    next.sections = Array.isArray(next.sections) ? next.sections : [];
    next.loyaltyPrograms = Array.isArray(next.loyaltyPrograms) ? next.loyaltyPrograms : [];
    return next;
  }
  function setDraft(value) { draft = normalize(value); render(); $('#preview-wrap').hidden = true; }
  function getField(path) { return path.split('.').reduce((value, key) => value?.[key], draft) ?? ''; }
  function setField(path, value) { const keys = path.split('.'); let item = draft; for (const key of keys.slice(0, -1)) item = item[key] ||= {}; item[keys.at(-1)] = value; }
  function render() {
    document.querySelectorAll('[data-field]').forEach((input) => { input.value = getField(input.dataset.field); });
    $('#simulation').checked = Boolean(draft.simulation);
    renderSections(); renderPrograms(); renderLibrarySections(); renderFlows();
    $('#selected-section-count').textContent = draft.sections.filter((section) => section.enabled).length;
    $('#selected-flow-count').textContent = draft.loyaltyPrograms.reduce((count, program) => count + (program.flows || []).length, 0);
  }
  function elt(tag, text, cls) { const node = document.createElement(tag); if (text != null) node.textContent = text; if (cls) node.className = cls; return node; }
  function move(list, from, delta) { const to = from + delta; if (to < 0 || to >= list.length) return; [list[from], list[to]] = [list[to], list[from]]; render(); }
  function moveButton(label, action, disabled) { const button = elt('button', label); button.type = 'button'; button.disabled = disabled; button.addEventListener('click', action); return button; }
  function openPackage(record, kind) {
    const {meta, url} = record;
    $('#dialog-kind').textContent = kind === 'section' ? 'XEM TRƯỚC SECTION' : 'XEM TRƯỚC LOYALTY FLOW';
    $('#dialog-title').textContent = `${meta.name} · v${meta.version}`;
    $('#dialog-description').textContent = meta.description || `${meta.id} · ${meta.status || 'chưa có trạng thái'}`;
    $('#dialog-frame').src = local(meta.html || meta.src, url).href;
    $('#library-dialog').showModal();
  }
  function cardShell(record, kind, number) {
    const {meta, url} = record;
    const card = elt('article', null, 'catalog-card');
    const visual = elt('div', null, 'card-visual');
    if (meta.preview && /\.(?:avif|gif|jpe?g|png|svg|webp)(?:[?#]|$)/i.test(meta.preview)) {
      const image = document.createElement('img'); image.src = local(meta.preview, url).href; image.alt = meta.previewAlt || meta.name;
      visual.classList.add('has-image'); visual.append(image);
    } else {
      visual.append(elt('strong', kind === 'section' ? String(number).padStart(2, '0') : 'LOY'), elt('span', kind === 'section' ? 'SECTION' : meta.type || 'FLOW'));
    }
    const body = elt('div', null, 'card-body');
    const top = elt('div', null, 'card-topline');
    const status = elt('span', meta.status || 'unknown', `status-pill ${meta.status === 'approved' ? 'approved' : ''}`);
    top.append(elt('span', `${meta.id} · v${meta.version}`, 'card-id'), status);
    body.append(top, elt('h3', meta.name || meta.id), elt('p', meta.description || (kind === 'section' ? 'Section có sẵn trong thư viện Master Template.' : 'Loyalty Flow có sẵn trong thư viện.')));
    const tags = elt('div', null, 'card-meta');
    if (meta.type) tags.append(elt('span', meta.type));
    if (meta.scope) tags.append(elt('span', meta.scope));
    if (meta.simulation) tags.append(elt('span', 'Mô phỏng'));
    body.append(tags);
    const actions = elt('div', null, 'card-actions');
    const preview = moveButton('Xem trước ↗', () => openPackage(record, kind), false); preview.className = 'ghost';
    actions.append(preview); card.append(visual, body, actions);
    return {card, actions};
  }
  function selectSection(record) {
    let section = draft.sections.find((item) => item.id === record.meta.id);
    if (!section) { section = blank().sections.find((item) => item.id === record.meta.id); draft.sections.push(section); }
    const wasEnabled = Boolean(section.enabled);
    section.enabled = !wasEnabled;
    if (!wasEnabled) {
      draft.sections = draft.sections.filter((item) => item !== section);
      draft.sections.push(section);
    }
    render();
  }
  function ensureLoyaltySection() {
    const record = sections.find(({meta}) => meta.id === 'loyalty');
    if (!record) return;
    let section = draft.sections.find((item) => item.id === 'loyalty');
    if (!section) { section = blank().sections.find((item) => item.id === 'loyalty'); draft.sections.push(section); }
    if (!section.enabled) {
      section.enabled = true;
      draft.sections = draft.sections.filter((item) => item !== section);
      draft.sections.push(section);
    }
  }
  function renderLibrarySections() {
    const host = $('#library-sections'); host.replaceChildren();
    const search = $('#section-search').value.trim().toLocaleLowerCase();
    const filtered = sections.filter(({meta}) => [meta.id, meta.name, meta.description].join(' ').toLocaleLowerCase().includes(search));
    filtered.forEach((record, index) => {
      const {card, actions} = cardShell(record, 'section', sections.indexOf(record) + 1);
      const selected = draft.sections.some((item) => item.id === record.meta.id && item.enabled);
      card.classList.toggle('is-selected', selected);
      const choose = moveButton(selected ? '✓ Đã chọn · Bỏ' : '+ Chọn section', () => selectSection(record), false);
      if (selected) choose.className = 'chosen';
      actions.append(choose); host.append(card);
    });
    if (!filtered.length) host.append(elt('p', 'Không tìm thấy section phù hợp.', 'empty-state'));
  }
  function moveSelectedSection(index, delta) {
    const enabled = draft.sections.filter((section) => section.enabled);
    const inactive = draft.sections.filter((section) => !section.enabled);
    const to = index + delta;
    if (to < 0 || to >= enabled.length) return;
    [enabled[index], enabled[to]] = [enabled[to], enabled[index]];
    draft.sections = [...enabled, ...inactive];
    render();
  }
  function renderSections() {
    const host = $('#sections'); host.replaceChildren();
    const enabled = draft.sections.filter((section) => section.enabled);
    enabled.forEach((section, i) => {
      const record = sections.find(({meta}) => meta.id === section.id);
      const row = elt('div', null, 'selected-item');
      const top = elt('div', null, 'selected-item-top');
      const actions = elt('div', null, 'selected-actions');
      actions.append(moveButton('↑', () => moveSelectedSection(i, -1), i === 0), moveButton('↓', () => moveSelectedSection(i, 1), i === enabled.length - 1), moveButton('×', () => { section.enabled = false; render(); }, false));
      top.append(elt('span', String(i + 1).padStart(2, '0'), 'selected-number'), elt('strong', record?.meta.name || section.id || '(thiếu ID)'), actions);
      const label = elt('label', 'Nhãn tab'); const field = document.createElement('input'); field.value = section.label || ''; field.addEventListener('input', () => { section.label = field.value; }); label.append(field);
      row.append(top, label); host.append(row);
    });
    if (!enabled.length) host.append(elt('p', 'Chưa chọn section. Chọn từ danh mục bên trái.', 'selection-empty'));
  }
  function renderPrograms() {
    const host = $('#programs'); host.replaceChildren();
    draft.loyaltyPrograms.forEach((program, i) => {
      const row = elt('div', null, 'program-item');
      const top = elt('div', null, 'program-top'); const controls = elt('div', null, 'selected-actions');
      controls.append(moveButton('↑', () => move(draft.loyaltyPrograms, i, -1), i === 0), moveButton('↓', () => move(draft.loyaltyPrograms, i, 1), i === draft.loyaltyPrograms.length - 1), moveButton('×', () => { draft.loyaltyPrograms.splice(i, 1); render(); }, false));
      top.append(elt('strong', `Chương trình ${i + 1}`), controls); row.append(top);
      const id = elt('label', 'Mã chương trình'); const idInput = document.createElement('input'); idInput.value = program.id || ''; idInput.addEventListener('input', () => { program.id = idInput.value; renderFlows(); }); id.append(idInput);
      const name = elt('label', 'Tên chương trình'); const nameInput = document.createElement('input'); nameInput.value = program.name || ''; nameInput.addEventListener('input', () => { program.name = nameInput.value; renderFlows(); }); name.append(nameInput);
      row.append(id, name);
      const list = elt('ul', null, 'program-flows');
      (program.flows || []).forEach((flow, j) => {
        const item = elt('li'); item.append(elt('span', `${flow.id || '?'} · v${flow.version || '?'}`), moveButton('↑', () => move(program.flows, j, -1), j === 0), moveButton('↓', () => move(program.flows, j, 1), j === program.flows.length - 1), moveButton('×', () => { program.flows.splice(j, 1); render(); }, false)); list.append(item);
      });
      if (list.children.length) row.append(list);
      host.append(row);
    });
    if (!draft.loyaltyPrograms.length) host.append(elt('p', 'Chưa có chương trình Loyalty.', 'selection-empty'));
  }
  function renderFlows() {
    const host = $('#flows'); host.replaceChildren();
    const search = $('#flow-search').value.trim().toLocaleLowerCase();
    const filtered = flows.filter(({meta}) => {
      const hay = [meta.id, meta.name, meta.description, ...(meta.tags || [])].join(' ').toLocaleLowerCase();
      return hay.includes(search) && (!$('#flow-type').value || meta.type === $('#flow-type').value) &&
        (!$('#flow-program').value || (meta.programs || []).includes($('#flow-program').value)) &&
        (!$('#flow-status').value || meta.status === $('#flow-status').value) && (!$('#flow-scope').value || meta.scope === $('#flow-scope').value);
    });
    for (const record of filtered) {
      const {meta, path} = record;
      const {card, actions} = cardShell(record, 'flow');
      const assign = elt('div', null, 'assign');
      if (!meta.id || meta.id === 'PENDING') {
        actions.append(elt('span', 'Chờ cấp mã Flow ID để chọn', 'unavailable-note'));
      } else if (!draft.loyaltyPrograms.length) {
        const add = moveButton('+ Chọn flow', () => {
          const index = draft.loyaltyPrograms.length + 1;
          draft.loyaltyPrograms.push({id: `program-${index}`, name: meta.programs?.[0] || 'Chương trình mới', flows: [{id: meta.id, version: meta.version, metadata: `../../${path}`}]});
          ensureLoyaltySection();
          render();
        }, false);
        actions.append(add);
      } else {
        draft.loyaltyPrograms.forEach((program) => {
          program.flows ||= [];
          const label = elt('label'); const input = document.createElement('input'); input.type = 'checkbox';
          input.checked = program.flows.some((item) => item.id === meta.id && item.version === meta.version);
          input.addEventListener('change', () => {
            if (input.checked) { program.flows.push({id: meta.id, version: meta.version, metadata: `../../${path}`}); ensureLoyaltySection(); }
            else program.flows = program.flows.filter((item) => !(item.id === meta.id && item.version === meta.version));
            render();
          });
          label.append(input, ` ${program.name || program.id || 'Chương trình'}`); assign.append(label);
        });
        actions.append(assign);
      }
      host.append(card);
    }
    if (!filtered.length) host.append(elt('p', 'Không tìm thấy Loyalty Flow phù hợp.', 'empty-state'));
  }
  async function validate() {
    const issues = [];
    const error = (message) => issues.push({ kind: 'error', message });
    const warn = (message) => issues.push({ kind: 'warn', message });
    const duplicate = (items, title) => { const seen = new Set(); for (const id of items) { if (!id) error(`${title}: thiếu ID.`); else if (seen.has(id)) error(`${title}: ID trùng ${id}.`); seen.add(id); } };
    catalogErrors.forEach(warn);
    duplicate(sections.map(({meta}) => meta.id), 'Catalog section');
    duplicate(flows.map(({meta}) => `${meta.id}@${meta.version}`), 'Catalog flow');
    for (const field of ['id', 'title', 'customer.name', 'consultant.name', 'consultant.zalo']) if (!String(getField(field)).trim()) error(`Thiếu ${field}.`);
    if (!draft.sections.some((section) => section.enabled)) error('Cần bật ít nhất một section.');
    duplicate(draft.sections.map((s) => s.id), 'Section'); duplicate(draft.loyaltyPrograms.map((p) => p.id), 'Chương trình');
    const checkPath = async (path, base, label) => { try { if (!await exists(local(path, base))) error(`${label}: không tìm thấy ${path}.`); } catch (e) { error(`${label}: ${e.message}`); } };
    const paths = (value) => Array.isArray(value) ? value : value && typeof value === 'object' ? Object.values(value).flatMap(paths) : typeof value === 'string' ? [value] : [];
    const selectedPackages = [
      ...sections.filter(({meta}) => draft.sections.some((item) => item.enabled && item.id === meta.id)),
      ...flows.filter(({meta}) => draft.loyaltyPrograms.some((program) => (program.flows || []).some((item) => item.id === meta.id && item.version === meta.version))),
    ];
    for (const {meta, url} of selectedPackages) {
      for (const path of [...paths(meta.assets), ...paths(meta.dependencies)]) await checkPath(path, url, `Package ${meta.id}`);
    }
    if (draft.customer.logo) await checkPath(draft.customer.logo, demoUrl, 'Logo');
    for (const section of draft.sections) {
      if (!section.enabled) continue;
      const record = sections.find(({meta}) => meta.id === section.id);
      if (!record) { error(`Section ${section.id || '?'}: không có metadata trong catalog.`); continue; }
      if (section.version !== record.meta.version) error(`Section ${section.id}: phiên bản ${section.version} không có trong thư viện.`);
      if (!section.label?.trim()) error(`Section ${section.id}: thiếu nhãn tab.`);
      if (section.enabled) { await checkPath(section.src, root, `Section ${section.id}`); await checkPath(section.printSrc, root, `Bản in ${section.id}`); }
      if (section.enabled && record.meta.status !== 'approved') {
        const message = `Section ${section.id} ở trạng thái ${record.meta.status}; chưa được duyệt để gửi khách hàng.`;
        if (draft.simulation) warn(message); else error(message);
      }
    }
    if (draft.loyaltyPrograms.some((program) => (program.flows || []).length) && !draft.sections.some((section) => section.id === 'loyalty' && section.enabled)) error('Đã chọn Loyalty Flow nhưng chưa bật section Loyalty.');
    for (const program of draft.loyaltyPrograms) {
      if (!program.name?.trim()) error(`Chương trình ${program.id || '?'}: thiếu tên.`);
      duplicate((program.flows || []).map((f) => f.id), `Flow trong ${program.id || '?'}`);
      for (const flow of program.flows || []) {
        const record = flows.find(({meta}) => meta.id === flow.id && meta.version === flow.version);
        if (!record) { error(`Flow ${flow.id || '?'} v${flow.version || '?'}: không có metadata/phiên bản.`); continue; }
        try { const declared = local(flow.metadata, demoUrl); if (declared.href !== record.url.href) error(`Flow ${flow.id}: đường dẫn metadata không khớp catalog.`); await checkPath(flow.metadata, demoUrl, `Flow ${flow.id}`); } catch (e) { error(`Flow ${flow.id}: ${e.message}`); }
        await checkPath(record.meta.html, record.url, `HTML flow ${flow.id}`);
        if (record.meta.status !== 'approved') {
          const message = `Flow ${flow.id} v${flow.version} là ${record.meta.status}; chưa được duyệt để gửi khách hàng.`;
          if (draft.simulation) warn(message); else error(message);
        }
      }
    }
    const host = $('#issues'); host.replaceChildren();
    if (!issues.length) host.append(elt('li', 'Không phát hiện lỗi hoặc cảnh báo.'));
    for (const issue of issues) host.append(elt('li', `${issue.kind === 'error' ? 'Lỗi' : 'Cảnh báo'}: ${issue.message}`, issue.kind));
    return !issues.some((issue) => issue.kind === 'error');
  }
  async function exportJson() {
    if (!await validate()) return notice('Cần sửa lỗi trước khi tải JSON.', true);
    const blob = new Blob([JSON.stringify(draft, null, 2) + '\n'], { type: 'application/json' });
    const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = `${String(draft.id).replace(/[^a-z0-9_-]/gi, '-') || 'proposal'}.json`; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
    notice('Đã tải proposal.json. File này chưa được ghi lên máy chủ.');
  }
  async function preview() {
    if (!await validate()) return notice('Cần sửa lỗi trước khi xem thử.', true);
    previewDraft = clone(draft);
    const frame = $('#preview-frame'); $('#preview-wrap').hidden = false;
    frame.src = `../index.html?builderPreview=${Date.now()}`;
    frame.scrollIntoView({ behavior: 'smooth', block: 'start' });
    notice('Đang mở bản nháp trong Master Layout. PDF bị chặn vì bản in section chưa phản ánh bản nháp.');
  }
  window.addEventListener('message', (event) => { if (event.origin === location.origin && event.source === $('#preview-frame').contentWindow && event.data?.type === 'cnv:builder-ready' && previewDraft) event.source.postMessage({ type: 'cnv:builder-preview', proposal: previewDraft }, location.origin); });
  document.querySelectorAll('[data-field]').forEach((input) => input.addEventListener('input', () => setField(input.dataset.field, input.value)));
  $('#simulation').addEventListener('change', (event) => { draft.simulation = event.target.checked; });
  $('#new').addEventListener('click', () => { setDraft(blank()); notice('Bản nháp trống đã sẵn sàng.'); });
  $('#load-demo').addEventListener('click', async () => { try { setDraft(await json(demoUrl)); notice('Đã nạp cấu hình demo mô phỏng.'); } catch (e) { notice(e.message, true); } });
  $('#import').addEventListener('change', async (event) => { try { setDraft(JSON.parse(await event.target.files[0].text())); notice('Đã nhập JSON vào bản nháp.'); } catch (e) { notice(`Không nhập được JSON: ${e.message}`, true); } event.target.value = ''; });
  $('#save').addEventListener('click', () => { try { localStorage.setItem(storeKey, JSON.stringify(draft)); notice('Đã lưu bản nháp trên trình duyệt này.'); } catch (e) { notice(`Không lưu được: ${e.message}`, true); } });
  $('#restore').addEventListener('click', () => { try { const raw = localStorage.getItem(storeKey); if (!raw) return notice('Chưa có bản lưu trên trình duyệt.', true); setDraft(JSON.parse(raw)); notice('Đã khôi phục bản lưu.'); } catch (e) { notice(`Không khôi phục được: ${e.message}`, true); } });
  $('#add-program').addEventListener('click', () => { draft.loyaltyPrograms.push({ id: '', name: '', flows: [] }); render(); $('#programs').lastElementChild?.scrollIntoView({behavior:'smooth', block:'nearest'}); });
  $('#section-search').addEventListener('input', renderLibrarySections);
  ['flow-search', 'flow-type', 'flow-program', 'flow-status', 'flow-scope'].forEach((id) => $(`#${id}`).addEventListener(id === 'flow-search' ? 'input' : 'change', renderFlows));
  document.querySelectorAll('[data-library-tab]').forEach((button) => button.addEventListener('click', () => {
    const selected = button.dataset.libraryTab;
    document.querySelectorAll('[data-library-tab]').forEach((tab) => tab.setAttribute('aria-selected', String(tab === button)));
    $('#section-library').hidden = selected !== 'sections';
    $('#flow-library').hidden = selected !== 'flows';
  }));
  $('#refresh-library').addEventListener('click', async () => {
    try { await readCatalog(); notice(`Đã quét thư viện: ${sections.length} section, ${flows.length} Loyalty Flow.`); }
    catch (error) { notice(`Không quét được thư viện: ${error.message}`, true); }
  });
  $('#dialog-close').addEventListener('click', () => $('#library-dialog').close());
  $('#library-dialog').addEventListener('close', () => $('#dialog-frame').removeAttribute('src'));
  $('#validate').addEventListener('click', async () => { const good = await validate(); notice(good ? 'Đã kiểm tra: không có lỗi chặn.' : 'Cấu hình còn lỗi.', !good); });
  $('#export').addEventListener('click', exportJson); $('#preview').addEventListener('click', preview); $('#selection-preview').addEventListener('click', preview);
  readCatalog().then(() => { setDraft(blank()); notice(`Đã nạp ${sections.length} section và ${flows.length} Loyalty Flow từ thư viện.`); }).catch((e) => notice(`Không đọc được thư viện: ${e.message}. Hãy mở qua Open-Builder.cmd.`, true));
})();
