/* Master Layout — logic tab + xuất PDF. Mỗi section là 1 tab; tab active hiện, còn lại ẩn. */
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab[data-tab-target]'));
  if (!tabs.length) return;
  var sections = tabs.map(function (t) { return document.getElementById(t.getAttribute('data-tab-target')); })
    .filter(function (s) { return !!s; });

  function show(id, push) {
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-tab-target') === id;
      t.classList.toggle('is-active', on);
      if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });
    sections.forEach(function (s) { s.hidden = s.id !== id; });
    if (push) {
      if (history.replaceState) history.replaceState(null, '', '#' + id);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  tabs.forEach(function (t) { t.addEventListener('click', function () { show(t.getAttribute('data-tab-target'), true); }); });

  /* Mở đúng tab theo #hash (deep-link cho khách) */
  var fromHash = location.hash ? document.getElementById(location.hash.slice(1)) : null;
  var first = fromHash && sections.indexOf(fromHash) !== -1 ? fromHash.id : sections[0].id;
  show(first, false);

  /* Xuất PDF: in đúng tab đang mở (file:// không in được tab khác) */
  var pdfBtn = document.querySelector('[data-print]');
  if (pdfBtn) pdfBtn.addEventListener('click', function () { window.print(); });
})();
