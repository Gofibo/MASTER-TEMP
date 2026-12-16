// KHUNG CHUẨN TỔNG QUAN: hiệu ứng hiện dần.
// Không sửa. Builder luôn thay bằng bản chuẩn khi nhập.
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
