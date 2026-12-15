(() => {
  'use strict';

  const config = window.CNV_PROPOSAL || {};
  const sections = (Array.isArray(config.sections) ? config.sections : [])
    .filter((section) => section && section.enabled && section.id && section.src);
  const byId = new Map(sections.map((section) => [section.id, section]));
  const host = document.getElementById('section-host');
  const empty = document.getElementById('section-empty');
  const desktopTabs = document.getElementById('desktop-tabs');
  const mobileTabs = document.getElementById('mobile-tabs');
  const menu = document.getElementById('mobile-menu');
  const toggle = document.getElementById('menu-toggle');
  const header = document.getElementById('master-header');
  const notice = document.getElementById('notice');
  const panels = new Map();
  let activeId = null;
  let noticeTimer = null;

  document.title = config.title || 'CNVCDP — Proposal';
  document.documentElement.lang = config.language || 'vi';
  document.documentElement.dataset.simulation = String(Boolean(config.simulation));
  document.querySelector('.brand-link').href = `#${encodeURIComponent(byId.has('overview') ? 'overview' : (sections[0]?.id || ''))}`;
  document.getElementById('consultant-name').textContent = `Consultant — ${config.consultant?.name || 'Nguyễn Phi'}`;
  document.getElementById('consultant-zalo').textContent = `Zalo — ${config.consultant?.zalo || '094.3452.098'}`;

  const customerBrand = document.getElementById('customer-brand');
  customerBrand.setAttribute('aria-label', config.customer?.logoAlt || (config.customer?.name ? `Thương hiệu khách hàng: ${config.customer.name}` : 'Logo khách hàng'));
  if (config.customer?.logo) {
    const image = document.createElement('img');
    image.src = new URL(config.customer.logo, window.CNV_PROPOSAL_URL || location.href).href;
    image.alt = config.customer.logoAlt || (config.customer.name ? `Logo ${config.customer.name}` : 'Logo khách hàng');
    customerBrand.append(image);
  } else {
    const placeholder = document.createElement('span');
    placeholder.className = 'customer-brand__placeholder';
    placeholder.className = config.customer?.name ? 'customer-brand__name' : 'customer-brand__placeholder';
    placeholder.textContent = config.customer?.shortName || config.customer?.name || 'Logo khách hàng';
    customerBrand.append(placeholder);
  }
  function showNotice(message) {
    clearTimeout(noticeTimer);
    notice.textContent = message;
    notice.hidden = false;
    noticeTimer = setTimeout(() => { notice.hidden = true; }, 5500);
  }

  if (window.CNV_BUILDER_PREVIEW || window.CNV_BUILDER_OUTPUT) {
    document.querySelectorAll('[data-export-pdf]').forEach((button) => {
      button.title = 'PDF chưa hỗ trợ cho proposal được tạo từ Builder';
      button.setAttribute('aria-label', 'PDF chưa hỗ trợ cho proposal được tạo từ Builder');
      const label = button.querySelector('span');
      if (label) label.textContent = 'PDF chưa hỗ trợ';
    });
  }

  function showEmpty(title, message) {
    empty.replaceChildren();
    const strong = document.createElement('strong');
    const detail = document.createElement('span');
    strong.textContent = title;
    detail.textContent = message;
    empty.append(strong, detail);
    empty.hidden = false;
  }

  function closeMenu() {
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Mở menu');
  }

  function makeTab(section, mobile) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = mobile ? 'mobile-tab' : 'nav-tab';
    button.dataset.sectionId = section.id;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', `panel-${section.id}`);
    button.setAttribute('aria-selected', 'false');
    const label = document.createElement('span');
    label.className = mobile ? '' : 'nav-tab__label';
    label.textContent = section.label || section.id;
    button.append(label);
    button.addEventListener('click', () => selectSection(section.id));
    return button;
  }

  desktopTabs.setAttribute('role', 'tablist');
  mobileTabs.setAttribute('role', 'tablist');
  sections.forEach((section) => {
    desktopTabs.append(makeTab(section, false));
    mobileTabs.append(makeTab(section, true));
  });

  function updateTabs(id) {
    document.querySelectorAll('[data-section-id]').forEach((tab) => {
      const selected = tab.dataset.sectionId === id;
      tab.classList.toggle('is-active', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
  }

  function updateFrameHeight(frame) {
    try {
      const doc = frame.contentDocument;
      if (!doc?.body) return;
      // offsetHeight co lại được khi nội dung ngắn đi; scrollHeight thì không nhỏ hơn khung.
      const content = doc.documentElement.offsetHeight;
      if (!content) return; // Tab đang ẩn
      const height = Math.max(content, 480);
      frame.style.height = `${height}px`;
    } catch (_) {
      frame.style.height = '700px';
    }
  }

  function applySectionNumber(root, index) {
    let marker = root.querySelector('[data-section-number]');
    if (!marker) {
      const main = root.querySelector('main');
      const eyebrow = main?.querySelector('.eyebrow');
      if (eyebrow) {
        eyebrow.childNodes.forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) node.textContent = node.textContent.replace(/^\s*\d{1,2}\s*[·—.-]\s*/, '');
        });
        marker = document.createElement('span');
        marker.dataset.sectionNumber = '';
        eyebrow.prepend(marker);
      }
    }
    if (marker) {
      const label = `${String(index + 1).padStart(2, '0')} — `;
      if (marker.textContent !== label) marker.textContent = label;
    }
  }

  // Đưa tên và logo khách vào các chỗ trống section chừa sẵn (data-slot).
  function applyCustomer(root) {
    const customer = config.customer || {};
    const name = customer.shortName || customer.name;
    root.querySelectorAll('[data-slot="customer-name"]').forEach((slot) => { if (name) slot.textContent = name; });
    root.querySelectorAll('[data-simulation-only]').forEach((node) => { node.hidden = !config.simulation; });
    root.querySelectorAll('[data-slot="customer-logo"]').forEach((slot) => {
      if (!customer.logo && !name) return;
      const doc = slot.ownerDocument;
      const content = doc.createElement(customer.logo ? 'img' : 'strong');
      if (customer.logo) {
        content.src = new URL(customer.logo, window.CNV_PROPOSAL_URL || location.href).href;
        content.alt = customer.logoAlt || (name ? `Logo ${name}` : 'Logo khách hàng');
      } else content.textContent = name;
      slot.replaceChildren(content);
      slot.classList.add('is-filled');
    });
  }

  function attachFrameSizing(frame, sectionIndex) {
    frame.addEventListener('load', () => {
      try { applySectionNumber(frame.contentDocument, sectionIndex); applyCustomer(frame.contentDocument); } catch (_) { /* Cross-origin sections own their numbering. */ }
      updateFrameHeight(frame);
      try {
        const doc = frame.contentDocument;
        const numberingObserver = new MutationObserver(() => applySectionNumber(doc, sectionIndex));
        numberingObserver.observe(doc.body, { childList: true, characterData: true, subtree: true });
        const observer = new ResizeObserver(() => updateFrameHeight(frame));
        observer.observe(doc.documentElement);
        observer.observe(doc.body);
        doc.fonts?.ready.then(() => updateFrameHeight(frame));
        doc.addEventListener('load', () => updateFrameHeight(frame), true);
      } catch (_) { /* Cross-origin sections cannot expose their height. */ }
    });
  }

  async function ensurePanel(section) {
    if (panels.has(section.id)) return panels.get(section.id);
    const panel = document.createElement('section');
    panel.id = `panel-${section.id}`;
    panel.className = 'section-panel';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-label', section.label || section.id);
    panel.hidden = true;
    host.append(panel);
    panels.set(section.id, panel);
    try {
      const response = await fetch(section.src, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const frame = document.createElement('iframe');
      frame.title = section.label || section.id;
      frame.loading = 'eager';
      frame.src = section.src;
      attachFrameSizing(frame, sections.indexOf(section));
      panel.append(frame);
    } catch (_) {
      panel.dataset.missing = 'true';
    }
    return panel;
  }

  function pauseMedia(panel) {
    const frame = panel?.querySelector('iframe');
    try {
      frame?.contentDocument?.querySelectorAll('video, audio').forEach((media) => media.pause());
      frame?.contentWindow?.postMessage({ type: 'cnv:section-hidden' }, location.origin);
    } catch (_) { /* Section owns any cross-origin media. */ }
  }

  async function selectSection(id, options = {}) {
    if (!byId.has(id)) return;
    const section = byId.get(id);
    if (activeId && activeId !== id) {
      const previous = panels.get(activeId);
      pauseMedia(previous);
      if (previous) previous.hidden = true;
    }
    activeId = id;
    updateTabs(id);
    closeMenu();
    empty.hidden = true;
    const panel = await ensurePanel(section);
    if (activeId !== id) return;
    panel.hidden = false;
    if (panel.dataset.missing) {
      showEmpty('Section đang chờ nội dung', `Chưa tìm thấy HTML cho “${section.label || section.id}”. Master Layout đã sẵn sàng để tích hợp section này.`);
    }
    if (!options.skipHash) history.replaceState(null, '', `#${encodeURIComponent(id)}`);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  toggle.addEventListener('click', () => {
    const open = menu.hidden;
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden) { closeMenu(); toggle.focus(); }
  });
  document.addEventListener('click', (event) => {
    if (!menu.hidden && !header.contains(event.target)) closeMenu();
  });
  window.addEventListener('scroll', () => header.classList.toggle('is-scrolled', window.scrollY > 0), { passive: true });
  window.addEventListener('hashchange', () => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (byId.has(id) && id !== activeId) selectSection(id, { skipHash: true });
  });

  function rebaseAssets(root, baseUrl) {
    root.querySelectorAll('[src], [href], [poster]').forEach((element) => {
      ['src', 'href', 'poster'].forEach((attribute) => {
        const value = element.getAttribute(attribute);
        if (value && !value.startsWith('#') && !/^(data:|blob:|javascript:)/i.test(value)) {
          element.setAttribute(attribute, new URL(value, baseUrl).href);
        }
      });
    });
  }

  async function exportPdf() {
    if (window.CNV_BUILDER_PREVIEW || window.CNV_BUILDER_OUTPUT) return showNotice('PDF chưa hỗ trợ cho proposal được Build: bản in section hiện là nội dung tĩnh và không phản ánh lựa chọn Loyalty Flow.');
    if (!sections.length) return showNotice('Chưa có section nào được bật để xuất PDF.');
    const printRoot = document.getElementById('print-document');
    printRoot.replaceChildren();
    try {
      const heading = document.createElement('header');
      heading.className = 'print-proposal-heading';
      const logo = document.createElement('img');
      logo.src = 'master/assets/cnv-cdp-logo.png';
      logo.alt = 'CNVCDP';
      const details = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = config.title || 'CNVCDP — Proposal';
      const customer = document.createElement('span');
      customer.textContent = config.customer?.name || 'Proposal khách hàng';
      details.append(title, customer);
      heading.append(logo, details);
      if (config.simulation) {
        const badge = document.createElement('span');
        badge.className = 'demo-badge';
        badge.textContent = 'BẢN MÔ PHỎNG';
        heading.append(badge);
      }
      printRoot.append(heading);
      for (const section of sections) {
        if (!section.printSrc) throw new Error(section.label || section.id);
        const url = new URL(section.printSrc, location.href);
        const response = await fetch(url);
        if (!response.ok) throw new Error(section.label || section.id);
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        const wrapper = document.createElement('article');
        wrapper.className = 'print-section';
        wrapper.setAttribute('aria-label', section.label || section.id);
        page.querySelectorAll('link[rel="stylesheet"], style').forEach((style) => {
          const copy = style.cloneNode(true);
          if (copy.hasAttribute('href')) copy.href = new URL(copy.getAttribute('href'), url).href;
          wrapper.append(copy);
        });
        page.body.querySelectorAll('script, [data-print-hide]').forEach((node) => node.remove());
        rebaseAssets(page.body, url);
        wrapper.append(...Array.from(page.body.childNodes).map((node) => document.importNode(node, true)));
        applySectionNumber(wrapper, sections.indexOf(section));
        applyCustomer(wrapper);
        printRoot.append(wrapper);
      }
      const footer = document.createElement('div');
      footer.className = 'print-footer';
      footer.textContent = `${config.consultant?.name || 'CNVCDP'} · Zalo ${config.consultant?.zalo || ''} · Trân trọng cảm ơn quý khách!${config.simulation ? ' · Nội dung mô phỏng' : ''}`;
      printRoot.append(footer);
      await Promise.all(Array.from(printRoot.querySelectorAll('img')).map((img) => img.decode().catch(() => {})));
      window.print();
    } catch (error) {
      printRoot.replaceChildren();
      showNotice(`Chưa thể xuất PDF: section “${error.message}” chưa có HTML hoặc bản in hợp lệ.`);
    }
  }

  document.querySelectorAll('[data-export-pdf]').forEach((button) => button.addEventListener('click', exportPdf));
  window.addEventListener('afterprint', () => document.getElementById('print-document').replaceChildren());

  if (!sections.length) showEmpty('Chưa có section được bật', 'Hãy chọn section trong Builder để tạo proposal.');
  else {
    const requested = decodeURIComponent(location.hash.slice(1));
    selectSection(byId.has(requested) ? requested : (byId.has('overview') ? 'overview' : sections[0].id));
  }
})();
