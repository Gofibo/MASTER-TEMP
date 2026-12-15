
(() => {
  'use strict';
  const root = new URL('../', location.href);
  const demoUrl = new URL('proposals/demo/proposal.json', root);
  const storeKey = 'cnv-master-builder-draft-v1';
  const $ = (selector) => document.querySelector(selector);
  const clone = (value) => JSON.parse(JSON.stringify(value));
  let sections = [];
  let flows = [];
  let automationTags = [];
  let catalogErrors = [];
  let draft = null;
  let activeProgram = 0;
  let previewDraft = null;
  let activePackage = '';

  function notice(message, bad = false) {
    const node = $('#notice');
    node.textContent = message;
    node.classList.toggle('error', bad);
  }

  function local(value, base = root) {
    const url = new URL(value, base);
    if (url.origin !== root.origin || !url.href.startsWith(root.href) || !['http:', 'https:'].includes(url.protocol)) throw Error(`Đường dẫn ngoài Master Template: ${value}`);
    return url;
  }

  async function json(url) {
    const response = await fetch(url, {cache: 'no-cache'});
    if (!response.ok) throw Error(`${url.pathname}: HTTP ${response.status}`);
    return response.json();
  }

  async function exists(url) {
    try {
      return (await fetch(url, {method: 'HEAD'})).ok;
    } catch {
      return false;
    }
  }

  const flowId = (path) =>
    decodeURIComponent(path).split('/').at(-2).normalize('NFC');

  async function readCatalog() {
    catalogErrors = [];
    let index;

    try {
      index = await json(new URL('__builder/catalog', root));
    } catch {
      index = await json(new URL('catalog.json', location.href));
    }

    async function load(paths, kind) {
      return (await Promise.all(paths.map(async (path) => {
        try {
          const url = local(path);
          const meta = await json(url);

          // Luồng Loyalty nhận diện bằng tên thư mục.
          if (kind === 'Flow') meta.id = flowId(path);

          if (!meta.id || !meta.version || !(meta.html || meta.src)) {
            throw Error('Thiếu ID, version hoặc HTML');
          }

          return {meta, url, path};

        } catch (error) {
          catalogErrors.push(`${kind}: ${path}: ${error.message}`);
          return null;
        }
      }))).filter(Boolean);
    }

    automationTags = index.tags || [];
    sections = await load(index.sections || [], 'Section');
    flows = await load(index.flows || [], 'Flow');

    const sectionOrder = [
      'overview',
      'mini-app',
      'loyalty',
      'pos',
      'crm',
      'cdp'
    ];

    sections.sort((a, b) => {
      const first = sectionOrder.indexOf(a.meta.id);
      const second = sectionOrder.indexOf(b.meta.id);

      return (first < 0 ? 999 : first) -
        (second < 0 ? 999 : second) ||
        a.meta.name.localeCompare(b.meta.name);
    });

    $('#section-count').textContent = sections.length;
    $('#flow-count').textContent = flows.length;

    $('#library-source').textContent = index.source === 'filesystem'
      ? `Thư viện trên máy · ${sections.length} section, ${flows.length} flow`
      : `Catalog tĩnh · ${sections.length} section, ${flows.length} flow`;

    if (draft) {
      for (const item of blank().sections) {
        if (!draft.sections.some(s => s.id === item.id)) {
          draft.sections.push(item);
        }
      }
      render();
    }
  }

  function blank() {
    return {
      id: '',
      title: '',
      language: 'vi',
      simulation: true,

      customer: {
        name: '',
        shortName: '',
        logo: '',
        logoAlt: ''
      },

      consultant: {
        name: '',
        zalo: ''
      },

      loyaltyPrograms: [],

      sections: sections.map(({meta, url}) => ({
        id: meta.id,
        label: meta.name,
        enabled: false,
        version: meta.version,
        src: local(meta.html || meta.src, url).href.replace(root.href, ''),
        printSrc: local(meta.printSrc || meta.html || meta.src, url).href.replace(root.href, '')
      }))
    };
  }

  function normalize(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) {
      throw Error('JSON không phải proposal.');
    }

    const next = clone(value);

    next.customer = next.customer &&
      typeof next.customer === 'object'
      ? next.customer : {};

    next.consultant = next.consultant &&
      typeof next.consultant === 'object'
      ? next.consultant : {};

    next.sections = Array.isArray(next.sections)
      ? next.sections : [];

    next.loyaltyPrograms = Array.isArray(next.loyaltyPrograms)
      ? next.loyaltyPrograms : [];

    // Bản nháp cũ ghi mã LOY-001: đổi sang tên thư mục.
    for (const flow of next.loyaltyPrograms.flatMap((p) => p.flows || [])) {
      if (flow.metadata) flow.id = flowId(flow.metadata);
    }

    return next;
  }

  function setDraft(value) {
    draft = normalize(value);

    for (const item of blank().sections) {
      if (!draft.sections.some(s => s.id === item.id)) {
        draft.sections.push(item);
      }
    }

    activeProgram = 0;
    previewDraft = null;

    $('#preview-frame').hidden = true;
    $('#preview-frame').removeAttribute('src');
    $('#preview-empty').hidden = false;
    $('#preview-title').textContent = 'Preview';
    $('#preview-subtitle').textContent = 'Master Layout thực tế';
    $('#preview-state').textContent = 'Bản nháp';
    $('#built-link').hidden = true;

    render();
  }

  function getField(path) {
    return path.split('.').reduce(
      (item, key) => item?.[key], draft
    ) ?? '';
  }

  function setField(path, value) {
    const keys = path.split('.');
    let item = draft;

    for (const key of keys.slice(0, -1)) {
      item = item[key] ||= {};
    }

    item[keys.at(-1)] = value;
  }

  function el(tag, text, cls) {
    const node = document.createElement(tag);

    if (text != null) node.textContent = text;
    if (cls) node.className = cls;

    return node;
  }

  function button(text, action, cls = '') {
    const node = el('button', text, cls);

    node.type = 'button';
    node.addEventListener('click', action);

    return node;
  }

  function render() {
    document.querySelectorAll('[data-field]').forEach((input) => {
      input.value = getField(input.dataset.field);
    });

    $('#simulation').checked = Boolean(draft.simulation);

    renderSections();
    renderPrograms();
    renderFlows();

    const selectedSections = draft.sections.filter(
      (item) => item.enabled
    ).length;

    const selectedFlows = draft.loyaltyPrograms.reduce(
      (n, p) => n + (p.flows || []).length, 0
    );

    $('#selection-summary').textContent =
      `${selectedSections} section · ${selectedFlows} Loyalty Flow đã chọn`;
  }

  function showFrame(url, title, subtitle, state) {
    previewDraft = null;

    $('#preview-title').textContent = title;
    $('#preview-subtitle').textContent = subtitle;
    $('#preview-state').textContent = state;
    $('#preview-empty').hidden = true;

    const frame = $('#preview-frame');

    frame.hidden = false;
    frame.src = url;

    if (matchMedia('(max-width: 720px)').matches) {
      $('#preview-stage').scrollIntoView({
        behavior: 'smooth'
      });
    }
  }

  function previewPackage(record, kind) {
    const {meta, url} = record;

    activePackage = `${kind}:${meta.id}`;

    showFrame(
      local(meta.html || meta.src, url).href,
      meta.name || meta.id,
      `${kind === 'section' ? 'Section' : 'Loyalty Flow'} · ${meta.id} · v${meta.version}`,
      meta.status || 'Thư viện'
    );

    renderSections();
    renderFlows();

    notice(`Đang xem riêng ${meta.name || meta.id}.`);
  }

  function moveEnabled(index, delta) {
    const enabled = draft.sections.filter(
      (item) => item.enabled
    );

    const disabled = draft.sections.filter(
      (item) => !item.enabled
    );

    const to = index + delta;

    if (to < 0 || to >= enabled.length) return;

    [enabled[index], enabled[to]] = [
      enabled[to],
      enabled[index]
    ];

    draft.sections = [...enabled, ...disabled];

    render();
  }

  function renderSections() {
    const host = $('#sections');

    host.replaceChildren();

    const selected = draft.sections.filter(
      (item) => item.enabled
    );

    const ordered = [
      ...selected,
      ...sections
        .map(({meta}) => draft.sections.find(
          (item) => item.id === meta.id
        ))
        .filter((item) => item && !item.enabled)
    ];

    for (const section of ordered) {
      const record = sections.find(
        ({meta}) => meta.id === section.id
      );

      const row = el('div', null, 'section-row');

      row.classList.toggle(
        'active',
        activePackage === `section:${section.id}`
      );

      const check = document.createElement('input');

      check.type = 'checkbox';
      check.checked = Boolean(section.enabled);

      check.setAttribute(
        'aria-label',
        `Chọn section ${record?.meta.name || section.id}`
      );

      check.addEventListener('change', () => {
        section.enabled = check.checked;

        if (
          !check.checked &&
          section.id === 'loyalty' &&
          draft.loyaltyPrograms.some((p) => p.flows?.length)
        ) {
          section.enabled = true;

          notice(
            'Bỏ Loyalty Flow trước khi bỏ section Loyalty.',
            true
          );
        }

        render();
      });

      const name = button(
        section.label || record?.meta.name || section.id,
        () => record && previewPackage(record, 'section'),
        'section-name'
      );

      const actions = el('span', null, 'row-actions');

      if (section.enabled) {
        const index = selected.indexOf(section);

        const up = button(
          '↑',
          () => moveEnabled(index, -1)
        );

        up.disabled = index === 0;

        const down = button(
          '↓',
          () => moveEnabled(index, 1)
        );

        down.disabled = index === selected.length - 1;

        actions.append(up, down);
      }

      row.append(check, name, actions);
      host.append(row);
    }
  }

  function ensureLoyalty() {
    let section = draft.sections.find(
      (item) => item.id === 'loyalty'
    );

    if (!section) {
      section = blank().sections.find(
        (item) => item.id === 'loyalty'
      );

      if (section) draft.sections.push(section);
    }

    if (section) section.enabled = true;
  }

  function renderPrograms() {
    const host = $('#programs');

    host.replaceChildren();

    draft.loyaltyPrograms.forEach((program, index) => {
      const card = el('div', null, 'program-card');

      card.classList.toggle(
        'active',
        index === activeProgram
      );

      const head = el('div', null, 'program-head');

      head.append(
        button(
          program.name || `Chương trình ${index + 1}`,
          () => {
            activeProgram = index;
            renderPrograms();
            renderFlows();
          },
          'program-select'
        )
      );

      head.append(
        el(
          'span',
          `${(program.flows || []).length} flow`,
          'program-count'
        )
      );

      head.append(
        button('×', () => {
          draft.loyaltyPrograms.splice(index, 1);

          activeProgram = Math.max(
            0,
            Math.min(
              activeProgram,
              draft.loyaltyPrograms.length - 1
            )
          );

          render();
        }, 'program-remove')
      );

      card.append(head);

      if (index === activeProgram) {
        const id = document.createElement('input');

        id.value = program.id || '';
        id.placeholder = 'Mã chương trình';

        id.setAttribute(
          'aria-label',
          'Mã chương trình'
        );

        id.addEventListener('input', () => {
          program.id = id.value;
        });

        const name = document.createElement('input');

        name.value = program.name || '';
        name.placeholder = 'Tên chương trình';

        name.setAttribute(
          'aria-label',
          'Tên chương trình'
        );

        name.addEventListener('input', () => {
          program.name = name.value;
        });

        card.append(id, name);
      }

      host.append(card);
    });

    if (!host.children.length) {
      host.append(
        el(
          'p',
          'Chọn flow để tạo chương trình đầu tiên.',
          'empty-list'
        )
      );
    }
  }

  function renderFlows() {
    const host = $('#flows');

    host.replaceChildren();

    const search = $('#flow-search')
      .value.trim().toLocaleLowerCase();

    const filtered = flows.filter(({meta}) => [
      meta.id,
      meta.name,
      meta.description,
      ...(meta.tags || []),
      ...(meta.automations || []),
      ...(meta.automations || []).map(tagName)
    ].join(' ').toLocaleLowerCase().includes(search));

    for (const record of filtered) {
      const {meta, path} = record;

      const row = el('div', null, 'flow-row');

      row.classList.toggle(
        'active',
        activePackage === `flow:${meta.id}`
      );

      const check = document.createElement('input');

      check.type = 'checkbox';

      const program = draft.loyaltyPrograms[activeProgram];

      check.checked = Boolean(
        program?.flows?.some(
          (item) =>
            item.id === meta.id &&
            item.version === meta.version
        )
      );

      check.setAttribute(
        'aria-label',
        `Chọn flow ${meta.name || meta.id}`
      );

      check.addEventListener('change', () => {
        let target = draft.loyaltyPrograms[activeProgram];

        if (!target) {
          target = {
            id: 'program-1',
            name: meta.programs?.[0] || 'Chương trình mới',
            flows: []
          };

          draft.loyaltyPrograms.push(target);
          activeProgram = draft.loyaltyPrograms.length - 1;
        }

        target.flows ||= [];

        if (check.checked) {
          target.flows.push({
            id: meta.id,
            version: meta.version,
            metadata: `../../${path}`
          });

          ensureLoyalty();

        } else {
          target.flows = target.flows.filter(
            (item) => !(
              item.id === meta.id &&
              item.version === meta.version
            )
          );
        }

        render();
      });

      const name = button(
        meta.name || meta.id,
        () => previewPackage(record, 'flow'),
        'flow-name'
      );

      name.title =
        `${meta.id} · v${meta.version} · ${meta.status || 'draft'}`;

      const tags = meta.automations || [];

      const tagButton = button(
        tags.length ? `Thẻ (${tags.length})` : '+ Thẻ',
        () => openTags(record),
        'tag-button'
      );

      tagButton.setAttribute('aria-label', `Gắn thẻ cho ${meta.name}`);

      row.append(check, name, tagButton);
      host.append(row);

      if (tags.length) {
        host.append(el('p', tags.map(tagName).join(' · '), 'flow-tags'));
      }
    }

    if (!filtered.length) {
      host.append(
        el(
          'p',
          'Không tìm thấy Loyalty Flow.',
          'empty-list'
        )
      );
    }
  }

  async function validate() {
    const issues = [];

    const error = (message) =>
      issues.push({kind: 'error', message});

    const warn = (message) =>
      issues.push({kind: 'warn', message});

    const seen = (values, title) => {
      const all = new Set();

      for (const value of values) {
        if (!value) {
          error(`${title}: thiếu ID.`);
        } else if (all.has(value)) {
          error(`${title}: ID trùng ${value}.`);
        }

        all.add(value);
      }
    };

    catalogErrors.forEach(warn);

    if (
      !/^[a-z0-9](?:[a-z0-9_-]{0,62}[a-z0-9])?$/.test(
        String(draft.id || '')
      )
    ) {
      error('Mã proposal dài tối đa 64 ký tự; chỉ dùng chữ thường, số, gạch ngang hoặc gạch dưới và phải bắt đầu/kết thúc bằng chữ hoặc số.');
    }

    if (!String(draft.customer.name || '').trim()) {
      error('Thiếu tên khách hàng.');
    }

    if (!String(draft.title || '').trim()) {
      error('Thiếu tiêu đề proposal.');
    }

    const enabled = draft.sections.filter(
      (item) => item.enabled
    );

    if (!enabled.length) {
      error('Cần chọn ít nhất một section.');
    }

    seen(enabled.map((item) => item.id), 'Section');

    seen(
      draft.loyaltyPrograms.map((item) => item.id),
      'Chương trình'
    );

    const checkPath = async (path, base, label) => {
      try {
        if (!await exists(local(path, base))) {
          error(`${label}: không tìm thấy ${path}.`);
        }
      } catch (e) {
        error(`${label}: ${e.message}`);
      }
    };

    const paths = (value) =>
      Array.isArray(value)
        ? value.flatMap(paths)
        : value && typeof value === 'object'
          ? Object.values(value).flatMap(paths)
          : typeof value === 'string'
            ? [value]
            : [];

    for (const section of enabled) {
      const record = sections.find(
        ({meta}) => meta.id === section.id
      );

      if (!record) {
        error(`Section ${section.id}: không có trong thư viện.`);
        continue;
      }

      if (section.version !== record.meta.version) {
        error(`Section ${section.id}: phiên bản không khớp.`);
      }

      if (!section.label?.trim()) {
        error(`Section ${section.id}: thiếu nhãn tab.`);
      }

      await checkPath(
        section.src,
        root,
        `Section ${section.id}`
      );

      await checkPath(
        section.printSrc,
        root,
        `Bản in ${section.id}`
      );

      for (const path of [
        ...paths(record.meta.assets),
        ...paths(record.meta.dependencies)
      ]) {
        if (/[/\\.]|\.(?:css|js|html|png|webp|svg|jpg)$/i.test(path)) {
          await checkPath(
            path,
            record.url,
            `Package ${section.id}`
          );
        }
      }

      if (record.meta.status !== 'approved') {
        const message =
          `Section ${section.id} còn ở trạng thái ${record.meta.status}.`;

        draft.simulation ? warn(message) : error(message);
      }
    }

    if (
      draft.loyaltyPrograms.some((p) => p.flows?.length) &&
      !enabled.some((s) => s.id === 'loyalty')
    ) {
      error('Chọn section Loyalty để dùng Loyalty Flow.');
    }

    for (const program of draft.loyaltyPrograms) {
      if (!program.name?.trim()) {
        error(`Chương trình ${program.id || '?'}: thiếu tên.`);
      }

      seen(
        (program.flows || []).map((f) => f.id),
        `Flow của ${program.id || '?'}`
      );

      for (const flow of program.flows || []) {
        const record = flows.find(
          ({meta}) =>
            meta.id === flow.id &&
            meta.version === flow.version
        );

        if (!record) {
          error(`Luồng ${flow.id || '?'}: không có trong thư viện hoặc sai phiên bản.`);
          continue;
        }

        if (local(flow.metadata, demoUrl).href !== record.url.href) {
          error(`Flow ${flow.id}: metadata không khớp thư viện.`);
        }

        await checkPath(
          record.meta.html,
          record.url,
          `Flow ${flow.id}`
        );

        if (!record.meta.automations?.length) {
          warn(`Luồng ${flow.id} chưa gắn thẻ automation.`);
        }

        if (record.meta.status !== 'approved') {
          const message =
            `Flow ${flow.id} còn ở trạng thái ${record.meta.status}.`;

          draft.simulation ? warn(message) : error(message);
        }
      }
    }

    if (draft.customer.logo) {
      await checkPath(
        draft.customer.logo,
        demoUrl,
        'Logo khách hàng'
      );
    }

    const host = $('#issues');

    host.replaceChildren();

    if (!issues.length) {
      host.append(el('li', 'Cấu hình hợp lệ.'));
    }

    for (const issue of issues) {
      host.append(
        el(
          'li',
          `${issue.kind === 'error' ? 'Lỗi' : 'Lưu ý'}: ${issue.message}`,
          issue.kind
        )
      );
    }

    return !issues.some(
      (issue) => issue.kind === 'error'
    );
  }

  async function previewProposal() {
    if (!await validate()) {
      return notice(
        'Hãy sửa lỗi cấu hình trước khi xem toàn bộ proposal.',
        true
      );
    }

    previewDraft = clone(draft);
    activePackage = '';

    $('#preview-title').textContent = draft.title || 'Proposal';
    $('#preview-subtitle').textContent = 'Preview toàn bộ trong Master Layout';
    $('#preview-state').textContent = 'Bản nháp';
    $('#preview-empty').hidden = true;

    const frame = $('#preview-frame');

    frame.hidden = false;
    frame.src = `../index.html?builderPreview=${Date.now()}`;

    notice('Đang xem toàn bộ proposal. PDF trong bản nháp hiện chưa hỗ trợ.');

    if (matchMedia('(max-width: 720px)').matches) {
      $('#preview-stage').scrollIntoView({
        behavior: 'smooth'
      });
    }
  }

  async function exportJson() {
    if (!await validate()) {
      return notice(
        'Hãy sửa lỗi cấu hình trước khi tải JSON.',
        true
      );
    }

    const url = URL.createObjectURL(
      new Blob(
        [JSON.stringify(draft, null, 2) + '\n'],
        {type: 'application/json'}
      )
    );

    const link = document.createElement('a');

    link.href = url;
    link.download = `${draft.id}.json`;
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    notice('Đã tải proposal.json.');
  }

  async function build() {
    if (!await validate()) {
      return notice(
        'Hãy sửa lỗi cấu hình trước khi Build.',
        true
      );
    }

    const control = $('#build');

    control.disabled = true;
    control.textContent = 'Đang Build…';

    try {
      const response = await fetch(
        new URL('__builder/build', root),
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(draft)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw Error(result.error || `HTTP ${response.status}`);
      }

      const link = $('#built-link');

      link.href = result.url;
      link.hidden = false;

      notice(`Đã tạo ${result.path}. Bấm “Mở dự án vừa build” để kiểm tra.`);

    } catch (error) {
      notice(
        `Build thất bại: ${error.message}. Hãy mở Builder bằng Open-Builder.cmd.`,
        true
      );

    } finally {
      control.disabled = false;
      control.textContent = 'Build dự án';
    }
  }

  window.addEventListener('message', (event) => {
    if (
      event.origin === location.origin &&
      event.source === $('#preview-frame').contentWindow &&
      event.data?.type === 'cnv:builder-ready' &&
      previewDraft
    ) {
      event.source.postMessage(
        {
          type: 'cnv:builder-preview',
          proposal: previewDraft
        },
        location.origin
      );
    }
  });

  document.querySelectorAll('[data-field]').forEach((input) => {
    input.addEventListener('input', () => {
      setField(input.dataset.field, input.value);
    });
  });

  $('#simulation').addEventListener('change', (event) => {
    draft.simulation = event.target.checked;
  });

  $('#new').addEventListener('click', () => {
    setDraft(blank());
    notice('Bản nháp mới đã sẵn sàng.');
  });

  $('#load-demo').addEventListener('click', async () => {
    try {
      setDraft(await json(demoUrl));
      notice('Đã nạp proposal mẫu.');

    } catch (error) {
      notice(error.message, true);
    }
  });

  $('#import').addEventListener('change', async (event) => {
    try {
      setDraft(
        JSON.parse(await event.target.files[0].text())
      );

      notice('Đã nhập proposal.json.');

    } catch (error) {
      notice(`Không nhập được JSON: ${error.message}`, true);
    }

    event.target.value = '';
  });

  $('#save').addEventListener('click', () => {
    try {
      localStorage.setItem(
        storeKey,
        JSON.stringify(draft)
      );

      notice('Đã lưu bản nháp trên trình duyệt này.');

    } catch (error) {
      notice(`Không lưu được: ${error.message}`, true);
    }
  });

  $('#restore').addEventListener('click', () => {
    try {
      const data = localStorage.getItem(storeKey);

      if (!data) {
        throw Error('Chưa có bản nháp đã lưu.');
      }

      setDraft(JSON.parse(data));

      notice('Đã khôi phục bản nháp.');

    } catch (error) {
      notice(`Không khôi phục được: ${error.message}`, true);
    }
  });

  $('#add-program').addEventListener('click', () => {
    const index = draft.loyaltyPrograms.length + 1;

    draft.loyaltyPrograms.push({
      id: `program-${index}`,
      name: `Chương trình ${index}`,
      flows: []
    });

    activeProgram = index - 1;

    render();
  });

  $('#flow-search').addEventListener(
    'input',
    renderFlows
  );

  $('#refresh-library').addEventListener('click', async () => {
    try {
      await readCatalog();

      notice(`Đã quét ${sections.length} section và ${flows.length} Loyalty Flow.`);

    } catch (error) {
      notice(`Không quét được thư viện: ${error.message}`, true);
    }
  });

  /* ======================================================
     IMPORT LIBRARY
  ====================================================== */

  const importDialog = $('#library-dialog');
  const importForm = $('#library-form');
  const importStatus = $('#library-import-status');

  const importField = name =>
    importForm.elements.namedItem(name);

  let importing = false;
  let folderFiles = [];

  function importMessage(message, bad = false) {
    importStatus.textContent = message;
    importStatus.classList.toggle('error', bad);
    if (bad) importStatus.scrollIntoView({block: 'start'});
  }

  function syncImportFields() {
    const flow = importField('kind').value === 'flow';

    $('#import-flow-fields').hidden = !flow;
    $('#import-print').hidden = flow;

    const customer =
      importField('scope').value === 'customer-specific';

    $('#import-customer').hidden = !customer;

    importField('customer').required = customer;
  }

  $('#open-library-import').addEventListener('click', () => {
    importForm.reset();

    folderFiles = [];

    importField('html').replaceChildren();
    importField('printSrc').replaceChildren();

    $('#library-file-summary').textContent = '';

    importMessage('');
    syncImportFields();

    importDialog.showModal();
  });

  function closeImport() {
    if (!importing) importDialog.close();
  }

  $('#close-library-import').addEventListener(
    'click',
    closeImport
  );

  $('#cancel-library-import').addEventListener(
    'click',
    closeImport
  );

  importDialog.addEventListener('cancel', event => {
    if (importing) event.preventDefault();
  });

  importField('kind').addEventListener(
    'change',
    syncImportFields
  );

  importField('scope').addEventListener(
    'change',
    syncImportFields
  );

  $('#library-folder').addEventListener('change', event => {
    const all = Array.from(event.target.files);

    folderFiles = all
      .map(file => ({
        file,
        path: file.webkitRelativePath
          .split('/')
          .slice(1)
          .join('/')
      }))
      .filter(item =>
        item.path &&
        !item.path.split('/').some(
          p => p.startsWith('.') || p === 'node_modules'
        ) &&
        item.path.toLowerCase() !== 'metadata.json'
      );

    const htmls = folderFiles
      .map(item => item.path)
      .filter(p => /\.html$/i.test(p));

    for (const key of ['html', 'printSrc']) {
      const select = importField(key);

      select.replaceChildren();

      for (const path of htmls) {
        const option = document.createElement('option');

        option.value = path;
        option.textContent = path;

        select.append(option);
      }

      select.value =
        htmls.find(p => p === 'index.html') ||
        htmls.find(p => p === 'flow.html') ||
        htmls[0] ||
        '';
    }

    if (!importField('name').value && all.length) {
      importField('name').value =
        all[0].webkitRelativePath.split('/')[0];
    }

    const bytes = folderFiles.reduce(
      (n, item) => n + item.file.size,
      0
    );

    $('#library-file-summary').textContent =
      `${folderFiles.length} file · ${(bytes / 1024 / 1024).toFixed(2)} MB`;

    importMessage(
      htmls.length
        ? ''
        : 'Không tìm thấy HTML trong thư mục.',
      !htmls.length
    );
  });

  const encodeFile = file => new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      resolve(
        String(reader.result).split(',')[1] || ''
      );
    };

    reader.onerror = () => {
      reject(Error('Không đọc được ' + file.name));
    };

    reader.readAsDataURL(file);
  });

  importForm.addEventListener('submit', async event => {
    event.preventDefault();

    if (importing) return;

    if (!folderFiles.length || !importField('html').value) {
      return importMessage(
        'Chọn thư mục có HTML.',
        true
      );
    }

    if (
      folderFiles.length > 2000 ||
      folderFiles.reduce(
        (n, item) => n + item.file.size, 0
      ) > 40 * 1024 * 1024
    ) {
      return importMessage(
        'Giới hạn: 2000 file, 40 MB.',
        true
      );
    }

    const payload = Object.fromEntries(
      new FormData(importForm)
    );

    payload.files = [];

    importing = true;

    const submit = $('#submit-library-import');

    submit.disabled = true;
    submit.textContent = 'Đang import…';

    importMessage('Đang đọc package…');

    let saved = false;

    try {
      for (const item of folderFiles) {
        payload.files.push({
          path: item.path,
          data: await encodeFile(item.file)
        });
      }

      const response = await fetch(
        new URL('__builder/import-library', root),
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw Error(
          result.error || `HTTP ${response.status}`
        );
      }

      saved = true;

      await readCatalog();

      $('#flow-search').value = '';

      if (draft) render();

      importDialog.close();

      const added = payload.kind === 'flow' && flows.find(({meta}) => meta.id === result.id);

      if (added) openTags(added);

      notice(
        `Đã thêm ${result.name} vào ${result.path}. ${result.warnings?.join(' ') || ''}`
      );

    } catch (error) {
      importMessage(
        (
          saved
            ? 'Đã lưu module, nhưng chưa refresh được Library: '
            : 'Import thất bại: '
        ) + error.message,
        true
      );

    } finally {
      importing = false;

      submit.disabled = false;
      submit.textContent = 'Thêm vào thư viện';
    }
  });

  /* ======================================================
     THẺ AUTOMATION CỦA LUỒNG
  ====================================================== */

  const tagDialog = $('#tag-dialog');
  const tagStatus = $('#tag-status');
  let taggedFlow = null;

  function tagName(tag) {
    return automationTags.find((item) => item.tag === tag)?.name || tag;
  }

  function openTags(record) {
    taggedFlow = record;

    const list = $('#tag-list');
    let group = '';

    list.replaceChildren();

    for (const item of automationTags) {
      if (item.group !== group) {
        group = item.group;
        list.append(el('h3', group));
      }

      const label = el('label', null, 'tag-option');
      const check = document.createElement('input');
      const text = el('span');

      check.type = 'checkbox';
      check.value = item.tag;
      check.checked = (record.meta.automations || []).includes(item.tag);

      text.append(el('strong', item.name), el('code', item.tag));
      label.append(check, text);
      list.append(label);
    }

    $('#tag-flow').textContent = record.meta.name;
    $('#tag-search').value = '';
    tagStatus.textContent = automationTags.length
      ? '' : 'Không đọc được danh mục thẻ. Hãy mở Builder bằng Open-Builder.';

    tagDialog.showModal();
  }

  $('#tag-search').addEventListener('input', (event) => {
    const words = event.target.value.trim().toLocaleLowerCase();

    document.querySelectorAll('.tag-option').forEach((option) => {
      option.hidden = !option.textContent.toLocaleLowerCase().includes(words);
    });

    document.querySelectorAll('#tag-list h3').forEach((title) => {
      title.hidden = Boolean(words);
    });
  });

  document.querySelectorAll('[data-close-tags]').forEach((node) => {
    node.addEventListener('click', () => tagDialog.close());
  });

  $('#tag-form').addEventListener('submit', async (event) => {
    event.preventDefault();

    const tags = Array.from(
      document.querySelectorAll('.tag-option input:checked'),
      (input) => input.value
    );

    try {
      const response = await fetch(new URL('__builder/flow-tags', root), {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({flow: taggedFlow.meta.id, tags})
      });

      const result = await response.json();

      if (!response.ok) throw Error(result.error || `HTTP ${response.status}`);

      taggedFlow.meta.automations = result.automations;
      renderFlows();
      tagDialog.close();
      notice(`Đã lưu ${tags.length} thẻ cho ${taggedFlow.meta.name}.`);

    } catch (error) {
      tagStatus.textContent = `Chưa lưu được: ${error.message}`;
    }
  });

  /* ======================================================
     INITIALIZATION
  ====================================================== */

  $('#validate').addEventListener('click', async () => {
    notice(
      await validate()
        ? 'Cấu hình hợp lệ.'
        : 'Cấu hình còn lỗi.',
      $('#issues .error') !== null
    );
  });

  $('#export').addEventListener(
    'click',
    exportJson
  );

  $('#preview').addEventListener(
    'click',
    previewProposal
  );

  $('#build').addEventListener(
    'click',
    build
  );

  readCatalog()
    .then(() => {
      setDraft(blank());

      notice('Đã đọc thư viện. Chọn section và flow để bắt đầu.');
    })
    .catch((error) => {
      notice(
        `Không đọc được thư viện: ${error.message}`,
        true
      );
    });

})();
