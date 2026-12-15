// XUẤT PDF: ghép bản in của mọi section đang bật rồi mở hộp thoại in của trình duyệt.
import { fillSection } from './section-slots.js';
import { showNotice } from './notice.js';

export function setupPdf(proposal, sections) {
  const buttons = document.querySelectorAll('[data-export-pdf]');
  const root = document.getElementById('print-document');

  // Proposal tạo từ Builder chưa xuất PDF được: bản in chưa theo đúng luồng Loyalty đã chọn (ROADMAP 3.5).
  if (window.CNV_BUILDER_PREVIEW || window.CNV_BUILDER_OUTPUT) {
    const message = 'PDF chưa hỗ trợ cho proposal được tạo từ Builder';
    for (const button of buttons) {
      button.title = message;
      button.setAttribute('aria-label', message);
      const label = button.querySelector('span');
      if (label) label.textContent = 'PDF chưa hỗ trợ';
      button.addEventListener('click', () => showNotice(`${message}.`));
    }
    return;
  }

  async function exportPdf() {
    if (!sections.length) {
      showNotice('Chưa có section nào được bật để xuất PDF.');
      return;
    }
    root.replaceChildren(createHeading(proposal));
    for (const [index, section] of sections.entries()) {
      try {
        const article = await createSection(section);
        fillSection(article, proposal, index + 1);
        root.append(article);
      } catch {
        root.replaceChildren();
        showNotice(`Chưa thể xuất PDF: section “${section.label || section.id}” chưa có bản in hợp lệ.`);
        return;
      }
    }
    root.append(createFooter(proposal));
    await Promise.all(Array.from(root.querySelectorAll('img'), (image) => image.decode().catch(() => {})));
    window.print();
  }

  for (const button of buttons) button.addEventListener('click', exportPdf);
  window.addEventListener('afterprint', () => root.replaceChildren());
}

function element(tag, className, text = '') {
  const node = document.createElement(tag);
  node.className = className;
  node.textContent = text;
  return node;
}

function createHeading(proposal) {
  const heading = element('header', 'print-heading');
  const logo = document.querySelector('.brand-logo').cloneNode();
  const details = element('div', '');
  details.append(
    element('strong', '', proposal.title || 'CNVCDP — Proposal'),
    element('span', '', proposal.customer?.name || 'Proposal khách hàng'),
  );
  logo.className = '';
  heading.append(logo, details);
  if (proposal.simulation) heading.append(element('span', 'demo-badge', 'BẢN MÔ PHỎNG'));
  return heading;
}

async function createSection(section) {
  if (!section.printSrc) throw new Error('Thiếu bản in');
  const url = new URL(section.printSrc, location.href);
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const page = new DOMParser().parseFromString(await response.text(), 'text/html');
  const article = element('article', 'print-section');
  article.setAttribute('aria-label', section.label || section.id);

  const styles = page.querySelectorAll('link[rel="stylesheet"], style');
  page.body.querySelectorAll('script, [data-print-hide]').forEach((node) => node.remove());
  article.append(...styles, ...page.body.childNodes);
  fixLinks(article, url);
  return article;
}

// Đường dẫn trong section tính theo thư mục của section, cần đổi lại khi đưa vào trang chính.
function fixLinks(root, base) {
  for (const name of ['src', 'href', 'poster']) {
    for (const node of root.querySelectorAll(`[${name}]`)) {
      const value = node.getAttribute(name);
      if (value && !/^(#|data:|blob:|javascript:)/i.test(value)) node.setAttribute(name, new URL(value, base).href);
    }
  }
}

function createFooter({ consultant, simulation }) {
  const parts = [consultant?.name || 'CNVCDP', `Zalo ${consultant?.zalo || ''}`, 'Trân trọng cảm ơn quý khách!'];
  if (simulation) parts.push('Nội dung mô phỏng');
  return element('div', 'print-footer', parts.join(' · '));
}
