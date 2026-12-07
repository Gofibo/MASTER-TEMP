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
    const index = await json(new URL('catalog.json', location.href));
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
    optionList($('#flow-type'), flows.map(({meta}) => meta.type));
    optionList($('#flow-program'), flows.flatMap(({meta}) => meta.programs || []));
    optionList($('#flow-status'), flows.map(({meta}) => meta.status));
    optionList($('#flow-scope'), flows.map(({meta}) => meta.scope));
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
    renderSections(); renderPrograms(); renderFlows();
  }
  function elt(tag, text, cls) { const node = document.createElement(tag); if (text != null) node.textContent = text; if (cls) node.className = cls; return node; }
  function move(list, from, delta) { const to = from + delta; if (to < 0 || to >= list.length) return; [list[from], list[to]] = [list[to], list[from]]; render(); }
  function moveButton(label, action, disabled) { const button = elt('button', label); button.type = 'button'; button.disabled = disabled; button.addEventListener('click', action); return button; }
  function renderSections() {
    const host = $('#sections'); host.replaceChildren();
    draft.sections.forEach((section, i) => {
      const record = sections.find(({meta}) => meta.id === section.id);
      const row = elt('div', null, 'row');
      const check = elt('label', null, 'check'); const input = document.createElement('input'); input.type = 'checkbox'; input.checked = Boolean(section.enabled); input.addEventListener('change', () => { section.enabled = input.checked; }); check.append(input, ' Bật');
      const name = elt('strong', record?.meta.name || section.id || '(thiếu ID)');
      const detail = elt('small', `${section.id || '?'} · v${section.version || '?'} · ${record?.meta.status || 'metadata thiếu'}`);
      const label = elt('label', 'Nhãn tab'); const field = document.createElement('input'); field.value = section.label || ''; field.addEventListener('input', () => { section.label = field.value; }); label.append(field);
      row.append(check, name, detail, label, moveButton('↑', () => move(draft.sections, i, -1), i === 0), moveButton('↓', () => move(draft.sections, i, 1), i === draft.sections.length - 1)); host.append(row);
    });
    for (const record of sections.filter(({meta}) => !draft.sections.some((item) => item.id === meta.id))) {
      const row = elt('div', null, 'row'); row.append(elt('strong', record.meta.name), elt('small', `${record.meta.id} · v${record.meta.version} · có trong thư viện`), moveButton('Thêm section', () => { const item = blank().sections.find((entry) => entry.id === record.meta.id); draft.sections.push(item); render(); }, false)); host.append(row);
    }
  }
  function renderPrograms() {
    const host = $('#programs'); host.replaceChildren();
    draft.loyaltyPrograms.forEach((program, i) => {
      const row = elt('div', null, 'row');
      const id = elt('label', 'Mã chương trình'); const idInput = document.createElement('input'); idInput.value = program.id || ''; idInput.addEventListener('input', () => { program.id = idInput.value; renderFlows(); }); id.append(idInput);
      const name = elt('label', 'Tên chương trình'); const nameInput = document.createElement('input'); nameInput.value = program.name || ''; nameInput.addEventListener('input', () => { program.name = nameInput.value; renderFlows(); }); name.append(nameInput);
      row.append(id, name, elt('small', `${(program.flows || []).length} flow`), moveButton('↑', () => move(draft.loyaltyPrograms, i, -1), i === 0), moveButton('↓', () => move(draft.loyaltyPrograms, i, 1), i === draft.loyaltyPrograms.length - 1), moveButton('Xóa', () => { draft.loyaltyPrograms.splice(i, 1); render(); }, false));
      host.append(row);
      (program.flows || []).forEach((flow, j) => { const item = elt('div', null, 'row'); item.append(elt('span', `${flow.id || '?'} · v${flow.version || '?'}`), moveButton('↑', () => { move(program.flows, j, -1); }, j === 0), moveButton('↓', () => { move(program.flows, j, 1); }, j === program.flows.length - 1), moveButton('Bỏ', () => { program.flows.splice(j, 1); render(); }, false)); host.append(item); });
    });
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
    for (const {meta, url, path} of filtered) {
      const card = elt('article', null, 'flow-card'); card.append(elt('h3', `${meta.name} · ${meta.id}`), elt('small', `${meta.type || '?'} · v${meta.version} · ${meta.status || '?'} · ${meta.scope || '?'}${meta.simulation ? ' · MÔ PHỎNG' : ''}`), elt('p', meta.description || ''));
      if (meta.preview) { const image = document.createElement('img'); image.src = local(meta.preview, url).href; image.alt = meta.previewAlt || meta.name; card.append(image); }
      else { const link = elt('a', 'Mở bản xem flow ↗'); link.href = local(meta.html, url).href; link.target = '_blank'; link.rel = 'noopener'; card.append(link); }
      if (meta.status !== 'approved') card.append(elt('p', 'Flow nháp: chỉ sử dụng để mô phỏng, chưa được duyệt cho khách hàng.', 'warn'));
      const assign = elt('div', null, 'assign');
      draft.loyaltyPrograms.forEach((program) => {
        program.flows ||= [];
        const label = elt('label', null, 'check'); const input = document.createElement('input'); input.type = 'checkbox'; input.checked = program.flows.some((item) => item.id === meta.id && item.version === meta.version);
        input.addEventListener('change', () => { if (input.checked) program.flows.push({ id: meta.id, version: meta.version, metadata: `../../${path}` }); else program.flows = program.flows.filter((item) => !(item.id === meta.id && item.version === meta.version)); renderPrograms(); });
        label.append(input, ` ${program.name || program.id || 'Chương trình'}`); assign.append(label);
      });
      card.append(assign); host.append(card);
    }
    if (!filtered.length) host.append(elt('p', 'Không có flow phù hợp.'));
  }
  async function validate() {
    const issues = [];
    const error = (message) => issues.push({ kind: 'error', message });
    const warn = (message) => issues.push({ kind: 'warn', message });
    const duplicate = (items, title) => { const seen = new Set(); for (const id of items) { if (!id) error(`${title}: thiếu ID.`); else if (seen.has(id)) error(`${title}: ID trùng ${id}.`); seen.add(id); } };
    catalogErrors.forEach(error);
    duplicate(sections.map(({meta}) => meta.id), 'Catalog section');
    duplicate(flows.map(({meta}) => `${meta.id}@${meta.version}`), 'Catalog flow');
    for (const field of ['id', 'title', 'customer.name', 'consultant.name', 'consultant.zalo']) if (!String(getField(field)).trim()) error(`Thiếu ${field}.`);
    if (!draft.sections.some((section) => section.enabled)) error('Cần bật ít nhất một section.');
    duplicate(draft.sections.map((s) => s.id), 'Section'); duplicate(draft.loyaltyPrograms.map((p) => p.id), 'Chương trình');
    const checkPath = async (path, base, label) => { try { if (!await exists(local(path, base))) error(`${label}: không tìm thấy ${path}.`); } catch (e) { error(`${label}: ${e.message}`); } };
    const paths = (value) => Array.isArray(value) ? value : value && typeof value === 'object' ? Object.values(value).flatMap(paths) : typeof value === 'string' ? [value] : [];
    for (const {meta, url} of [...sections, ...flows]) {
      for (const path of [...paths(meta.assets), ...paths(meta.dependencies)]) await checkPath(path, url, `Package ${meta.id}`);
    }
    if (draft.customer.logo) await checkPath(draft.customer.logo, demoUrl, 'Logo');
    for (const section of draft.sections) {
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
  $('#add-program').addEventListener('click', () => { draft.loyaltyPrograms.push({ id: '', name: '', flows: [] }); renderPrograms(); renderFlows(); });
  ['flow-search', 'flow-type', 'flow-program', 'flow-status', 'flow-scope'].forEach((id) => $(`#${id}`).addEventListener(id === 'flow-search' ? 'input' : 'change', renderFlows));
  $('#validate').addEventListener('click', async () => { const good = await validate(); notice(good ? 'Đã kiểm tra: không có lỗi chặn.' : 'Cấu hình còn lỗi.', !good); });
  $('#export').addEventListener('click', exportJson); $('#preview').addEventListener('click', preview);
  readCatalog().then(() => { setDraft(blank()); notice('Đã đọc metadata thư viện. Chọn Nạp demo hoặc bắt đầu bản nháp mới.'); }).catch((e) => notice(`Không đọc được catalog: ${e.message}. Hãy mở qua HTTP.`, true));
})();
