/* Section 02 — logic mô phỏng. Preview và Fullscreen dùng chung một trạng thái (cùng một DOM). */
(function () {
  var root = document.querySelector('[data-module="section:mini-app"]');
  if (!root) return;
  var data = JSON.parse(root.querySelector('[data-mini-app-data]').textContent);
  var N = data.length;
  var START = parseInt(root.querySelector('[data-pts]').textContent.replace(/\D/g, ''), 10) || 0;
  var state = { sel: 1, pts: START };
  var $ = function (q) { return root.querySelector(q); };
  var $$ = function (q) { return Array.prototype.slice.call(root.querySelectorAll(q)); };
  var fmt = function (n) { return n.toLocaleString('vi-VN'); };

  function render() {
    var d = data[state.sel - 1];
    $$('[data-cur-num]').forEach(function (e) { e.textContent = state.sel; });
    $$('[data-cur-pad]').forEach(function (e) { e.textContent = ('0' + state.sel).slice(-2); });
    $('[data-cur-name]').textContent = d.name;
    $('[data-d-name]').textContent = d.name;
    $('[data-d-desc]').textContent = d.desc;
    $('[data-d-purpose]').textContent = d.purpose;
    $('[data-d-usage]').textContent = d.usage;
    $('[data-d-status]').textContent = d.status;
    $('.mini-app__status').classList.toggle('is-proposed', d.simulated === false);
    $$('[data-pick]').forEach(function (b) { b.setAttribute('aria-selected', String(+b.dataset.pick === state.sel)); });
    $$('[data-screen]').forEach(function (s) { s.hidden = +s.dataset.screen !== state.sel; });
    $('[data-pts]').textContent = fmt(state.pts);
  }
  function pick(n) { state.sel = n; closeDd(); render(); }
  function closeDd() { $('[data-dd-list]').hidden = true; $('[data-dd-toggle]').setAttribute('aria-expanded', 'false'); }

  $$('[data-pick]').forEach(function (b) { b.addEventListener('click', function () { pick(+b.dataset.pick); }); });
  $$('[data-step]').forEach(function (b) {
    b.addEventListener('click', function () { pick(((state.sel - 1 + +b.dataset.step + N) % N) + 1); });
  });
  $('[data-dd-toggle]').addEventListener('click', function () {
    var l = $('[data-dd-list]'); l.hidden = !l.hidden; this.setAttribute('aria-expanded', String(!l.hidden));
  });
  $('[data-earn]').addEventListener('click', function () { state.pts += +this.dataset.earnValue; render(); });
  $('[data-reset]').addEventListener('click', function () { state.sel = 1; state.pts = START; closeDd(); render(); });

  /* Fullscreen */
  function fit() {
    var k = Math.min((window.innerHeight - 96) / 577, (window.innerWidth - 48) / 280, 1.6);
    root.style.setProperty('--sf', k.toFixed(3));
  }
  function setFull(on) {
    root.classList.toggle('is-full', on);
    $('[data-fs-close]').hidden = !on;
    document.documentElement.style.overflow = on ? 'hidden' : '';
    if (on) { fit(); $('[data-fs-close]').focus(); } else { $('[data-fs-open]').focus(); }
  }
  $('[data-fs-open]').addEventListener('click', function () { setFull(true); });
  $('[data-fs-close]').addEventListener('click', function () { setFull(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('is-full')) setFull(false); });
  window.addEventListener('resize', function () { if (root.classList.contains('is-full')) fit(); });

  render();
})();
