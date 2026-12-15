// KHUNG CHUẨN TỔNG QUAN: nút Trải Nghiệm Giải Pháp và hiệu ứng hiện dần.
// Không sửa. Builder luôn thay bằng bản chuẩn khi nhập.
// Nút mở tab Mini App, tự ẩn khi proposal không có tab này.
const proposal = window.frameElement && window.parent.CNV_PROPOSAL;
if (proposal) {
  const cta = document.querySelector('[data-unit="hero-cta"]');
  cta.hidden = !proposal.sections.some(section => section.enabled && section.id === 'mini-app');
  if (!cta.hidden) {
    const target = new URL(window.parent.location.href);
    target.hash = 'mini-app';
    cta.href = target.href;
    cta.target = '_parent';
  }
}

// Ba phần dưới Hero: chờ người xem cuộn tới mới hiện dần.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('is-waiting');
      observer.unobserve(entry.target);
    }
  }, {threshold: .15});
  for (const item of document.querySelectorAll('.overview__band .overview__rise')) {
    item.classList.add('is-waiting');
    observer.observe(item);
  }
}
