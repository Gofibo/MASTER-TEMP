/* KHUNG PROPOSAL: logo khách, thanh tab, chuyển section, phóng to toàn màn hình.
   Chạy được khi nhấp đúp index.html: dữ liệu nằm sẵn trong trang (window.CNV_PROPOSAL),
   trao đổi với từng section bằng postMessage vì trình duyệt không cho đọc thẳng nội dung của nhau. */
(() => {
  const $ = (id) => document.getElementById(id);
  const proposal = window.CNV_PROPOSAL;
  const sections = proposal?.sections || [];
  const name = proposal?.customer?.name || '';
  const consultant = proposal?.consultant || {};
  const logo = proposal?.customer?.logo ? new URL(proposal.customer.logo, location.href).href : '';
  const panels = new Map();
  const tabs = [];
  let activeId = null;

  function showEmpty(title, message) {
    $('section-empty').querySelector('strong').textContent = title;
    $('section-empty').querySelector('span').textContent = message;
    $('section-empty').hidden = false;
  }

  /* HEADER: logo khách, chưa có logo thì hiện tên. Thêm bóng mờ khi cuộn trang. */
  function setupHeader() {
    const mark = document.createElement(logo ? 'img' : 'strong');
    if (logo) Object.assign(mark, { src: logo, alt: `Logo ${name}` });
    else mark.textContent = name || 'Logo khách hàng';
    $('customer-brand').append(mark);
    window.addEventListener('scroll', () => $('master-header').classList.toggle('is-scrolled', window.scrollY > 0), { passive: true });
  }

  function setupFooter() {
    const nameEl = $('consultant-name');
    const nameWrap = $('consultant-name-wrap');
    if (consultant.name) {
      if (nameEl) nameEl.textContent = consultant.name;
      if (nameWrap) nameWrap.hidden = false;
    } else {
      if (nameEl) nameEl.textContent = '';
      if (nameWrap) nameWrap.hidden = true;
    }

    const email = $('consultant-email');
    if (email) {
      const safeEmail = String(consultant.email || '').trim();
      if (safeEmail && !/[\r\n?&#\s]/.test(safeEmail)) {
        email.querySelector('span').textContent = safeEmail;
        email.href = `mailto:${safeEmail}`;
        email.hidden = false;
      } else {
        email.querySelector('span').textContent = '';
        email.removeAttribute('href');
        email.hidden = true;
      }
    }

    const link = $('consultant-zalo');
    if (link) {
      const zaloDigits = String(consultant.zalo || '').replace(/\D/g, '');
      if (consultant.zalo && zaloDigits) {
        link.querySelector('span').textContent = consultant.zalo;
        link.href = `https://zalo.me/${zaloDigits}`;
        link.hidden = false;
      } else {
        link.querySelector('span').textContent = '';
        link.removeAttribute('href');
        link.hidden = true;
      }
    }

    const brand = $('brand-logo') || document.querySelector('.brand-logo');
    const footerLogo = $('consultant-footer-logo');
    if (consultant.logo) {
      const logoUrl = new URL(consultant.logo, location.href).href;
      const alt = consultant.name ? `Logo ${consultant.name}` : 'Logo người tư vấn';
      if (brand) {
        brand.src = logoUrl;
        brand.alt = alt;
      }
      if (footerLogo) {
        footerLogo.src = logoUrl;
        footerLogo.alt = alt;
        footerLogo.hidden = false;
      }
    } else {
      const fallbackUrl = new URL('master/assets/gofibo-logo.png', location.href).href;
      const alt = consultant.name || 'GOFIBO';
      if (brand) {
        brand.src = fallbackUrl;
        brand.alt = alt;
      }
      if (footerLogo) {
        footerLogo.src = fallbackUrl;
        footerLogo.alt = alt;
        footerLogo.hidden = false;
      }
    }
  }

  /* MENU: tab trên máy tính và danh sách dọc trên điện thoại. */
  function setMenu(open) {
    $('mobile-menu').hidden = !open;
    $('menu-toggle').setAttribute('aria-expanded', String(open));
    $('menu-toggle').setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  }
  function setupMenu() {
    for (const [list, className] of [['desktop-tabs', 'nav-tab'], ['mobile-tabs', 'mobile-tab']]) {
      for (const section of sections) {
        const tab = document.createElement('button');
        const label = document.createElement('span');
        Object.assign(tab, { type: 'button', className });
        Object.assign(tab.dataset, { sectionId: section.id, label: section.label });
        tab.setAttribute('role', 'tab');
        tab.setAttribute('aria-controls', `panel-${section.id}`);
        label.className = `${className}__label`;
        label.textContent = section.label;
        tab.append(label);
        tab.addEventListener('click', () => open(section.id));
        $(list).append(tab);
        tabs.push(tab);
      }
    }
    $('menu-toggle').addEventListener('click', () => setMenu($('mobile-menu').hidden));
    document.addEventListener('click', (event) => { if (!$('master-header').contains(event.target)) setMenu(false); });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || $('mobile-menu').hidden) return;
      setMenu(false);
      $('menu-toggle').focus();
    });
  }

  /* NỘI DUNG: section chỉ tải khi mở lần đầu và giữ nguyên trạng thái khi đổi tab. */
  function open(id) {
    const section = sections.find((item) => item.id === id);
    if (!section) return;
    const previous = panels.get(activeId);
    if (previous && activeId !== id) {
      previous.element.hidden = true;
      previous.frame.contentWindow?.postMessage({ type: 'cnv:section-hidden' }, '*');
    }
    window.CNV_ACTIVE_SECTION = { id, label: section.label || id };
    window.dispatchEvent(new CustomEvent('cnv:tracking-section', { detail: { id, label: section.label || id } }));
    activeId = id;
    if (!panels.has(id)) panels.set(id, createPanel(section));
    const panel = panels.get(id);
    panel.element.hidden = false;
    if (panel.missing) showMissing(section);
    else $('section-empty').hidden = true;
    for (const tab of tabs) {
      tab.classList.toggle('is-active', tab.dataset.sectionId === id);
      tab.setAttribute('aria-selected', String(tab.dataset.sectionId === id));
    }
    setMenu(false);
    try { history.replaceState(null, '', `#${encodeURIComponent(id)}`); } catch { /* Có trình duyệt không cho đổi địa chỉ khi mở từ ổ đĩa. */ }
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (window.parent !== window) window.parent.postMessage({ type: 'cnv:tab', id }, '*'); // Builder nhớ tab đang xem.
  }
  function showMissing(section) {
    showEmpty('Phần này chưa hiển thị được', `Không tìm thấy nội dung của “${section.label}”.`);
  }

  function createPanel(section) {
    const element = document.createElement('section');
    element.id = `panel-${section.id}`;
    element.className = 'section-panel';
    element.setAttribute('role', 'tabpanel');
    element.setAttribute('aria-label', section.label);
    const frame = document.createElement('iframe');
    const panel = { element, frame, section, ready: false, missing: false };
    frame.title = section.label;
    // Tên khung mang dữ liệu sang section: có ngay từ đầu, không phải chờ và chạy được từ ổ đĩa.
    frame.name = JSON.stringify({
      cnv: true, customer: name, logo, number: sections.indexOf(section) + 1,
      miniApp: sections.some((item) => item.kind === 'MINIAPP'),
      ...(section.flows && {
        programs: section.programs,
        flows: section.flows.map((flow) => ({ ...flow, url: new URL(flow.url, location.href).href })),
      }),
      ...(section.quote && { quote: section.quote }),
    });
    frame.src = section.src;
    frame.addEventListener('load', () => setTimeout(() => {
      if (panel.ready) return;
      panel.missing = true;
      element.replaceChildren();
      if (activeId === section.id) showMissing(section);
    }, 3000));
    element.append(frame);
    $('section-host').append(element);
    return panel;
  }

  /* TIN TỪ SECTION: chiều cao nội dung, mở tab Mini App, phóng to toàn màn hình. */
  window.addEventListener('message', ({ source, data }) => {
    const panel = [...panels.values()].find((item) => item.frame.contentWindow === source);
    if (!panel || typeof data?.type !== 'string') return;
    panel.ready = true;
    if (data.type === 'cnv:height' && data.height > 0) panel.frame.style.height = `${Math.max(Math.ceil(data.height), 480)}px`;
    if (data.type === 'cnv:open-mini-app') open(sections.find((item) => item.kind === 'MINIAPP')?.id);
    if (data.type === 'cnv:dialog-open') openImmersive(panel);
    if (data.type === 'cnv:dialog-close') panel.closeImmersive?.();
  });

  // Ghim khung của section đúng bằng màn hình trong lúc hộp phóng to đang mở.
  function openImmersive(panel) {
    if (!panel.closeImmersive) {
      const { frame } = panel;
      const root = document.documentElement;
      const scroll = window.scrollY;
      const placeholder = document.createElement('div');
      placeholder.style.height = `${frame.getBoundingClientRect().height}px`;
      frame.before(placeholder);
      frame.classList.add('is-immersive');
      const inert = [];
      for (let node = frame; node.parentElement && node !== document.body; node = node.parentElement) {
        for (const other of node.parentElement.children) if (other !== node && !other.inert) { other.inert = true; inert.push(other); }
      }
      const overflow = root.style.overflow;
      root.style.overflow = 'hidden';
      panel.closeImmersive = () => {
        delete panel.closeImmersive;
        frame.classList.remove('is-immersive');
        placeholder.remove();
        for (const node of inert) node.inert = false;
        root.style.overflow = overflow;
        window.scrollTo({ top: scroll, behavior: 'instant' });
      };
    }
    panel.frame.contentWindow.postMessage({ type: 'cnv:dialog-ready' }, '*');
  }

  if (!proposal) return showEmpty('Proposal chưa thể hiển thị', 'Hãy mở proposal trong Proposal Builder.');
  document.title = proposal.title || document.title;
  setupHeader();
  setupFooter();
  setupMenu();
  const fromAddress = () => decodeURIComponent(location.hash.slice(1));
  const overview = sections.find((item) => item.kind === 'OVERVIEW') || sections[0];
  if (!overview) return showEmpty('Chưa có phần nào được bật', 'Hãy bật ít nhất một phần trong Proposal Builder.');
  document.querySelector('.brand-link').href = `#${encodeURIComponent(overview.id)}`;
  window.addEventListener('hashchange', () => { if (fromAddress() !== activeId) open(fromAddress()); });
  open(sections.some((item) => item.id === fromAddress()) ? fromAddress() : overview.id);
})();
