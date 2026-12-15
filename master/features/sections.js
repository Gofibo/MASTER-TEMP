// NỘI DUNG: mỗi lần hiện một section. Section chỉ tải khi mở lần đầu và giữ nguyên trạng thái khi đổi tab.
import { fillSection } from './section-slots.js';
import { showEmpty, hideEmpty } from './notice.js';

const MIN_HEIGHT = 480;

export function setupSections(proposal, sections, onChange) {
  const host = document.getElementById('section-host');
  const panels = new Map();
  const find = (id) => sections.find((section) => section.id === id);
  const idInAddress = () => decodeURIComponent(location.hash.slice(1));
  let activeId = null;

  async function open(id) {
    const section = find(id);
    if (!section) return;
    if (activeId && activeId !== id) hidePanel(panels.get(activeId));
    activeId = id;
    onChange(id);
    hideEmpty();

    if (!panels.has(id)) panels.set(id, createPanel(section));
    const panel = panels.get(id);
    const loaded = await panel.ready;
    if (activeId !== id) return; // Người xem đã chuyển sang tab khác trong lúc tải.

    panel.element.hidden = false;
    if (!loaded) showEmpty('Section đang chờ nội dung', `Chưa tìm thấy nội dung cho “${section.label || id}”.`);
    history.replaceState(null, '', `#${encodeURIComponent(id)}`);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function createPanel(section) {
    const element = document.createElement('section');
    element.id = `panel-${section.id}`;
    element.className = 'section-panel';
    element.hidden = true;
    element.setAttribute('role', 'tabpanel');
    element.setAttribute('aria-label', section.label || section.id);
    host.append(element);
    return { element, ready: loadFrame(element, section) };
  }

  async function loadFrame(element, section) {
    try {
      const response = await fetch(section.src, { cache: 'no-cache' });
      if (!response.ok) return false;
    } catch {
      return false;
    }
    const frame = document.createElement('iframe');
    frame.title = section.label || section.id;
    frame.src = section.src;
    frame.addEventListener('load', () => {
      const page = frame.contentDocument;
      const fill = () => fillSection(page, proposal, sections.indexOf(section) + 1);
      fill();
      new MutationObserver(fill).observe(page.body, { childList: true, characterData: true, subtree: true });
      fitHeight(frame);
    });
    element.append(frame);
    return true;
  }

  window.addEventListener('hashchange', () => {
    if (idInAddress() !== activeId) open(idInAddress());
  });

  return {
    open,
    // Ưu tiên section ghi trên địa chỉ trang, rồi Tổng quan, rồi section đầu tiên.
    openFirst() {
      if (!sections.length) {
        showEmpty('Chưa có section được bật', 'Hãy chọn section trong Builder để tạo proposal.');
        return;
      }
      const first = find(idInAddress()) || find('overview') || sections[0];
      document.querySelector('.brand-link').href = `#${encodeURIComponent((find('overview') || sections[0]).id)}`;
      open(first.id);
    },
  };
}

// Khung cao đúng bằng nội dung để không có thanh cuộn thứ hai.
function fitHeight(frame) {
  const page = frame.contentDocument;
  const update = () => {
    const height = page.documentElement.offsetHeight;
    if (height) frame.style.height = `${Math.max(height, MIN_HEIGHT)}px`; // Bằng 0 là tab đang ẩn.
  };
  const observer = new ResizeObserver(update);
  observer.observe(page.documentElement);
  observer.observe(page.body);
  page.fonts?.ready.then(update);
  update();
}

// Ẩn section thì dừng video, âm thanh và báo cho section biết.
function hidePanel({ element }) {
  element.hidden = true;
  const frame = element.querySelector('iframe');
  frame?.contentDocument?.querySelectorAll('video, audio').forEach((media) => media.pause());
  frame?.contentWindow.postMessage({ type: 'cnv:section-hidden' }, location.origin);
}
