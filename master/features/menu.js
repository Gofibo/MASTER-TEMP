// MENU: tạo tab theo danh sách section đang bật, mở và đóng menu trên điện thoại.
export function setupMenu(sections, onPick) {
  const header = document.getElementById('master-header');
  const menu = document.getElementById('mobile-menu');
  const toggle = document.getElementById('menu-toggle');
  const tabs = [];

  for (const section of sections) {
    addTab(section, 'desktop-tabs', 'nav-tab');
    addTab(section, 'mobile-tabs', 'mobile-tab');
  }

  function addTab(section, listId, className) {
    const name = section.label || section.id;
    const tab = document.createElement('button');
    const label = document.createElement('span');
    tab.type = 'button';
    tab.className = className;
    tab.dataset.sectionId = section.id;
    tab.dataset.label = name;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', `panel-${section.id}`);
    label.className = `${className}__label`;
    label.textContent = name;
    tab.append(label);
    tab.addEventListener('click', () => onPick(section.id));
    document.getElementById(listId).append(tab);
    tabs.push(tab);
  }

  function setOpen(open) {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
  }

  toggle.addEventListener('click', () => setOpen(menu.hidden));
  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || menu.hidden) return;
    setOpen(false);
    toggle.focus();
  });

  return {
    // Đánh dấu tab đang xem và đóng menu điện thoại.
    setActive(id) {
      for (const tab of tabs) {
        const active = tab.dataset.sectionId === id;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
      }
      setOpen(false);
    },
  };
}
