(() => {
  const config = window.CNV_PROPOSAL || { client: {}, sections: [] };
  const sections = (config.sections || []).filter(section => section.enabled);
  const nav = document.querySelector('#proposal-nav');
  const frame = document.querySelector('#section-frame');
  const sidebar = document.querySelector('#sidebar');
  const menuToggle = document.querySelector('#menu-toggle');
  const clientName = document.querySelector('#client-name');
  const total = String(sections.length).padStart(2, '0');
  let activeSection = null;

  clientName.textContent = config.client?.name || 'ĐỐI TÁC';
  const clientLogo = document.querySelector('#client-logo');
  if (config.client?.logo) {
    clientLogo.src = config.client.logo;
    clientLogo.alt = `Logo ${config.client.name || 'đối tác'}`;
    clientLogo.hidden = false;
  } else {
    clientLogo.hidden = true;
  }
  document.querySelector('#section-total').textContent = `${total} PHẦN`;

  nav.innerHTML = sections.map((section, index) => `
    <a class="nav-item" href="#${section.id}" data-section="${section.id}">
      <span class="nav-number">${String(index + 1).padStart(2, '0')}</span>
      <span class="nav-title">${section.title}</span>
      <span class="nav-arrow" aria-hidden="true">↗</span>
    </a>`).join('');

  function fitFrame() {
    try {
      const doc = frame.contentDocument;
      const page = doc.querySelector('.page');
      if (!page) return;
      page.dataset.layout = activeSection?.layout || 'standard';
      page.style.maxWidth = activeSection?.layout === 'wide' ? 'none' : '';
      const setHeight = () => {
        const documentHeight = Math.max(doc.documentElement.scrollHeight, doc.body.scrollHeight);
        const height = Math.ceil(Math.max(documentHeight, page.scrollHeight, page.getBoundingClientRect().height) + 12);
        const nextHeight = `${Math.max(height, 740)}px`;
        if (frame.style.height !== nextHeight) frame.style.height = nextHeight;
      };
      setHeight();
      doc.fonts?.ready.then(() => requestAnimationFrame(setHeight));
    } catch { /* The section stays usable at its default frame height. */ }
  }

  function openSection(id, updateHash = false) {
    const selected = sections.find(section => section.id === id) || sections[0];
    if (!selected) return;
    activeSection = selected;
    frame.src = selected.file;
    frame.title = `${selected.title} — CNVCDP`;
    document.querySelectorAll('.nav-item').forEach(link => {
      const isActive = link.dataset.section === selected.id;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    const index = sections.indexOf(selected) + 1;
    const count = `${String(index).padStart(2, '0')} / ${total}`;
    document.querySelector('#mobile-section').textContent = selected.title;
    document.querySelector('#mobile-count').textContent = count;
    document.querySelector('#page-count').innerHTML = `${String(index).padStart(2, '0')} <i>/</i> ${total}`;
    document.title = `CNVCDP × ${config.client?.name || 'Đối tác'} | ${selected.title}`;
    if (updateHash) history.replaceState(null, '', `#${selected.id}`);
    sidebar.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  frame.addEventListener('load', fitFrame);
  nav.addEventListener('click', event => {
    const link = event.target.closest('[data-section]');
    if (!link) return;
    event.preventDefault();
    openSection(link.dataset.section, true);
  });
  window.addEventListener('hashchange', () => openSection(location.hash.slice(1)));
  menuToggle.addEventListener('click', () => {
    const isOpen = sidebar.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  openSection(location.hash.slice(1));
})();
