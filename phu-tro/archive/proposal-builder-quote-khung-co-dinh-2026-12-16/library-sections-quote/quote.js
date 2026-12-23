/* TIẾN ĐỘ & BÁO GIÁ: khung cố định, không có HTML khách tự soạn.
   Dữ liệu do Proposal Builder truyền qua window.name, section.js (cầu nối) đọc sẵn vào window.CNV_SECTION.
   Hai tab bật/tắt độc lập: chỉ tab có dữ liệu (data.progress / data.quote) mới hiện; thiếu cả hai thì báo trống.
   Không fetch, không type=module, để mở được khi nhấp đúp từ ổ đĩa (docs/specs/proposal-builder-v2.md mục 7). */
(() => {
  const STATUS_LABEL = { todo: 'Chưa làm', doing: 'Đang làm', waiting: 'Chờ khách', done: 'Xong' };
  const money = (value) => (value === null || value === undefined ? 'Cần xác nhận' : `${Math.round(value).toLocaleString('vi-VN')} đ`);
  const dateVi = (value) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || ''); return m ? `${m[3]}/${m[2]}/${m[1]}` : '—'; };
  const esc = (text) => String(text ?? '').replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const scrollWrap = (label, html) => `<div class="quote__table-scroll" role="region" aria-label="${esc(label)}" tabindex="0">${html}</div>`;

  function renderProgress(root, progress) {
    const rows = (progress.items || []).map((item) => `
      <tr>
        <th scope="row" class="quote__cell--name">${esc(item.name)}</th>
        <td><span class="quote__status quote__status--${item.status}">${STATUS_LABEL[item.status] || STATUS_LABEL.todo}</span></td>
        <td class="quote__cell--right">${dateVi(item.planned)}</td>
        <td class="quote__cell--right">${dateVi(item.done)}</td>
        <td>${esc(item.note) || '—'}</td>
      </tr>`).join('');
    const updated = progress.updatedAt ? new Date(progress.updatedAt).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '—';
    root.innerHTML = `<p class="quote__meta">Cập nhật gần nhất: ${updated}</p>` + (rows
      ? scrollWrap('Tiến độ dự án', `<table class="quote__table"><caption class="quote__caption">Tiến độ dự án</caption>
          <thead><tr><th scope="col">Hạng mục</th><th scope="col">Trạng thái</th><th scope="col">Ngày dự kiến</th><th scope="col">Ngày xong</th><th scope="col">Ghi chú</th></tr></thead>
          <tbody>${rows}</tbody></table>`)
      : '<p class="quote__empty">Chưa có mốc tiến độ nào.</p>');
  }

  function renderQuote(root, quote) {
    const lines = (quote.items || []).map((line) => `
      <tr>
        <th scope="row" class="quote__cell--name">${esc(line.name)}</th>
        <td>${esc(line.scope) || '—'}</td>
        <td class="quote__cell--right">${Number(line.qty).toLocaleString('vi-VN')}</td>
        <td class="quote__cell--right">${line.confirm ? 'Cần xác nhận' : money(line.unitPrice)}</td>
        <td class="quote__cell--right quote__cell--strong">${line.confirm ? 'Cần xác nhận' : money(line.total)}</td>
      </tr>`).join('');
    const adjustments = (quote.adjustments || []).map((item) => `
      <tr>
        <th scope="row">${esc(item.label)}</th><td></td><td></td><td></td>
        <td class="quote__cell--right quote__cell--strong">${item.amount < 0 ? '−' : ''}${money(Math.abs(item.amount))}</td>
      </tr>`).join('');
    const gift = quote.gift;
    root.innerHTML = `<p class="quote__info">Ngày báo giá: ${dateVi(quote.date)}</p>` + (lines
      ? scrollWrap('Bảng báo giá', `<table class="quote__table"><caption class="quote__caption">Bảng báo giá</caption>
          <thead><tr><th scope="col">Hạng mục</th><th scope="col">Phạm vi</th><th scope="col">Số lượng</th><th scope="col">Đơn giá</th><th scope="col">Thành tiền</th></tr></thead>
          <tbody>${lines}${adjustments}</tbody>
          <tfoot><tr><th scope="row" class="quote__total-label">Tổng cộng</th><td></td><td></td><td></td>
            <td class="quote__total-value">${quote.hasUnconfirmed ? 'Cần xác nhận' : money(quote.grandTotal)}</td></tr></tfoot></table>`)
      : '<p class="quote__empty">Chưa có hạng mục báo giá nào.</p>')
      + (gift ? `<div class="quote__gift"><strong class="quote__gift-title">${esc(gift.title)}</strong>
          <ul class="quote__gift-list">${gift.items.map((item) => `<li>${esc(item.name)}${item.conditional ? '' : ` — ${money(item.value)}`}${item.note ? ` <em>(${esc(item.note)})</em>` : ''}</li>`).join('')}</ul></div>` : '')
      + (quote.terms ? `<div class="quote__terms">${esc(quote.terms)}</div>` : '');
  }

  function boot() {
    const data = window.CNV_SECTION || {};
    const panels = { progress: document.getElementById('quote-panel-progress'), quote: document.getElementById('quote-panel-quote') };
    const nav = document.getElementById('quote-tabs');
    const empty = document.getElementById('quote-empty');
    const order = ['progress', 'quote']; // Tiến độ trước, Báo giá sau (quyết định 2026-12-16).
    const tabs = order.filter((key) => data[key]);

    if (!tabs.length) { empty.hidden = false; nav.hidden = true; panels.progress.hidden = true; panels.quote.hidden = true; return; }
    if (data.progress) renderProgress(panels.progress, data.progress);
    if (data.quote) renderQuote(panels.quote, data.quote);

    function show(id) {
      for (const button of nav.querySelectorAll('[data-tab]')) button.setAttribute('aria-selected', String(button.dataset.tab === id));
      for (const [key, panel] of Object.entries(panels)) panel.hidden = key !== id;
    }
    if (tabs.length === 1) { nav.hidden = true; show(tabs[0]); return; }
    for (const button of nav.querySelectorAll('[data-tab]')) {
      button.hidden = !tabs.includes(button.dataset.tab);
      button.addEventListener('click', () => show(button.dataset.tab));
    }
    show(tabs[0]);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
