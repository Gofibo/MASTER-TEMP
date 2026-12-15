// HEADER: gắn logo khách và thêm bóng mờ khi cuộn trang.
import { createCustomerMark } from './customer.js';

export function setupHeader(proposal) {
  const header = document.getElementById('master-header');
  document.getElementById('customer-brand').append(createCustomerMark(proposal));
  window.addEventListener('scroll', () => {
    header.classList.toggle('is-scrolled', window.scrollY > 0);
  }, { passive: true });
}
