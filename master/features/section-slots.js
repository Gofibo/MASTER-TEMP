// ĐIỀN VÀO SECTION: số thứ tự, tên khách và logo khách.
// Dùng cho cả section trên màn hình lẫn bản in.
import { createCustomerMark, customerName } from './customer.js';

export function fillSection(root, proposal, number) {
  fillNumber(root, `${String(number).padStart(2, '0')} — `);
  fillCustomer(root, proposal);
}

// Số thứ tự đứng trước dòng nhãn nhỏ, ví dụ "02 — MÔ PHỎNG ZALO MINI APP".
function fillNumber(root, text) {
  let marker = root.querySelector('[data-section-number]');
  if (!marker) {
    const eyebrow = root.querySelector('main .eyebrow');
    if (!eyebrow) return;
    for (const node of eyebrow.childNodes) { // Bỏ số viết sẵn trong section.
      if (node.nodeType === Node.TEXT_NODE) node.textContent = node.textContent.replace(/^\s*\d{1,2}\s*[·—.-]\s*/, '');
    }
    marker = eyebrow.ownerDocument.createElement('span');
    marker.dataset.sectionNumber = '';
    eyebrow.prepend(marker);
  }
  if (marker.textContent !== text) marker.textContent = text;
}

function fillCustomer(root, proposal) {
  const name = customerName(proposal);
  for (const node of root.querySelectorAll('[data-simulation-only]')) node.hidden = !proposal.simulation;
  if (name) {
    for (const slot of root.querySelectorAll('[data-slot="customer-name"]')) {
      if (slot.textContent !== name) slot.textContent = name;
    }
  }
  if (!name && !proposal.customer?.logo) return;
  for (const slot of root.querySelectorAll('[data-slot="customer-logo"]:not(.is-filled)')) {
    slot.replaceChildren(createCustomerMark(proposal, slot.ownerDocument));
    slot.classList.add('is-filled');
  }
}
