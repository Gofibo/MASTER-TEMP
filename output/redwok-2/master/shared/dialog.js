/* Mở hộp phóng to khi xem riêng trang section. Trong proposal, master/section.js đã có sẵn hàm này
   (kèm ghim khung đúng bằng màn hình) nên file này không làm gì. */
window.cnvOpenSectionDialog ||= (dialog, trigger, cleanup = () => {}) => {
  dialog.addEventListener('close', () => { cleanup(); trigger?.focus({ preventScroll: true }); }, { once: true });
  dialog.showModal();
};
