/* BÁO GIÁ: vẽ 2 giai đoạn + khối ưu đãi từ dữ liệu đã tính sẵn ở máy chủ (window.CNV_SECTION.quote).
   Không tự tính tiền ở đây — mọi số đã được proposals.cjs/pricing.cjs tính và tra theo thư viện giá. */
(() => {
  // Quote Builder nướng sẵn dữ liệu vào trang lúc Xuất báo giá (window.CNV_SECTION_QUOTE).
  // window.CNV_SECTION?.quote chỉ còn để tương thích bản cũ, không dùng nữa.
  const quote = window.CNV_SECTION_QUOTE || window.CNV_SECTION?.quote;
  const $ = (id) => document.getElementById(id);
  const el = (tag, props = {}, ...children) => {
    const node = document.createElement(tag);
    Object.assign(node, props);
    node.append(...children.filter((child) => child !== null && child !== undefined && child !== false));
    return node;
  };
  const chip = (line) => {
    if (line.promo === 'free') return el('span', { className: 'tag' }, line.freeR ? 'Miễn phí (kể cả gia hạn)' : 'Tặng miễn phí');
    if (line.promo === 'bonus' && line.months) return el('span', { className: 'tag v' }, `+${line.months} tháng`);
    return null;
  };
  function openDetail(line) {
    const box = $('q-detail');
    box.querySelector('h3').textContent = line.name;
    box.querySelector('p').textContent = line.note;
    if (box.open) box.close();
    box.showModal();
  }
  $('q-detail-close')?.addEventListener('click', () => $('q-detail').close());
  $('q-detail')?.addEventListener('click', (event) => { if (event.target === event.currentTarget) event.currentTarget.close(); });
  function renderChart(stage) {
    if (stage.chart.length < 2) return null;
    return el('div', { className: 'quote-chart' },
      el('div', { className: 'quote-chart__bar' }, ...stage.chart.map((part) => el('span', { className: `quote-chart__part quote-chart__part--${part.id}`, style: `width:${part.pct}%`, title: `${part.name}: ${part.pct}%` }))),
      el('ul', { className: 'quote-chart__legend' }, ...stage.chart.map((part) => el('li', {}, el('i', { className: `quote-chart__dot quote-chart__part--${part.id}` }), el('span', {}, part.name), el('b', {}, `${part.pct}%`)))));
  }
  function renderStage(stage, index) {
    if (!stage.groups.length) return null;
    const groups = stage.groups.map((group) => el('div', { className: 'quote-grp' },
      el('h4', {}, group.name),
      el('ul', { className: 'quote-rows' }, ...group.lines.map((line, i) => el('li', { className: 'quote-it' },
        el('span', { className: `quote-it__no quote-chart__part--${group.id}` }, i + 1),
        el('div', { className: 'quote-it__body' },
          el('span', { className: 'quote-it__nm' }, line.name, chip(line)),
          line.note && el('button', { type: 'button', className: 'quote-it__lk', onclick: () => openDetail(line) }, 'Xem chi tiết')),
        el('div', { className: 'quote-it__pr' }, el('b', {}, line.promo === 'free' ? 'Miễn phí' : line.yTxt)))))));
    const chart = renderChart(stage);
    const fs = (label, value) => el('span', { className: 'quote-ft__fs' }, label, ' ', el('b', {}, value));
    return el('section', { className: 'quote-stage' },
      el('div', { className: 'quote-phh' },
        el('div', {}, el('p', { className: 'eyebrow' }, stage.label), el('h2', {}, stage.name)),
        el('span', { className: 'quote-phh__total' }, stage.totalTxt)),
      el('div', { className: 'quote-phb' }, ...groups, chart),
      el('div', { className: 'quote-ft' },
        fs('Tổng giá niêm yết', stage.listTotalTxt),
        stage.special > 0 && fs('Ưu đãi giảm giá riêng', stage.specialTxt),
        stage.giftValue > 0 && fs('Tặng thêm thời gian sử dụng (không tính vào tổng)', stage.giftValueTxt),
        el('div', { className: 'quote-ftt' },
          el('span', { className: 'quote-ft__fs' }, `Tổng chi phí ${stage.label} · Gia hạn hằng năm: `, el('b', {}, stage.renewalTxt)),
          el('span', { className: 'quote-ftv' }, stage.totalTxt))));
  }
  function renderFooter(quote) {
    const blocks = [];
    if (quote.show?.gifts && quote.gift) {
      const items = quote.gift.items || [];
      blocks.push(el('details', {}, el('summary', {}, el('span', {}, quote.gift.title), el('span', {}, `Tổng trị giá ${new Intl.NumberFormat('vi-VN').format(quote.gift.total)}đ`.replace(/,/g, '.'))),
        el('ul', { className: 'gift-list' }, ...items.map((item) => el('li', {}, el('span', {}, item.name + (item.conditional ? ' *' : '')), el('span', {}, item.value ? `${new Intl.NumberFormat('vi-VN').format(item.value)}đ`.replace(/,/g, '.') : '—'))))));
    }
    if (quote.after) blocks.push(el('details', {}, el('summary', {}, el('span', {}, 'Chế độ sau bán hàng'), el('span', {}, quote.after.name)),
      el('table', { className: 'aftersale-table' },
        el('thead', {}, el('tr', {}, ...quote.after.columns.map((col) => el('th', {}, col)))),
        el('tbody', {}, ...quote.after.rows.map((row) => el('tr', {}, el('td', {}, row.name), el('td', { className: 'aftersale-note' }, row.note || ''), el('td', { className: 'aftersale-value' }, row.value)))))));
    if (quote.notes) blocks.push(el('details', {}, el('summary', {}, el('span', {}, 'Lưu ý')),
      el('ol', { className: 'notes-list' }, ...quote.notes.items.map((text) => el('li', {}, text)))));
    return blocks;
  }
  function renderSummary(summary) {
    if (summary.lines.length < 2) return null;
    return el('div', { className: 'quote-summary' },
      el('p', { className: 'quote-summary__cap' }, 'Tổng ngân sách đầu tư giải pháp'),
      el('b', { className: 'quote-summary__big' }, summary.totalTxt),
      el('p', { className: 'quote-summary__meta' }, 'Gia hạn: ', el('b', {}, `${summary.renewalTxt} / năm`)),
      el('p', { className: 'quote-summary__meta' }, 'Tổng giá niêm yết: ', el('b', {}, summary.listTotalTxt)),
      el('div', { className: 'quote-summary__bar' }, ...summary.lines.filter((line) => line.price > 0).map((line) => el('span', { className: `quote-summary__seg quote-summary__seg--${line.color}`, style: `flex:${line.price}` }))),
      el('ul', { className: 'quote-summary__legend' }, ...summary.lines.map((line) => el('li', {},
        el('i', { className: `quote-summary__dot quote-summary__seg--${line.color}` }), el('span', {}, line.name), el('b', {}, line.priceTxt)))),
      summary.special > 0 && el('div', { className: 'quote-summary__box' }, el('span', {}, 'Tiết kiệm năm đầu'), el('b', {}, summary.specialTxt)),
      summary.giftValue > 0 && el('div', { className: 'quote-summary__box' }, el('span', {}, 'Tặng thêm thời gian, trị giá'), el('b', {}, summary.giftValueTxt)));
  }
  document.addEventListener('DOMContentLoaded', () => {
    if (!quote) { $('q-stages').replaceChildren(el('p', { className: 'quote-empty' }, 'Chưa có dữ liệu báo giá.')); return; }
    $('q-title').textContent = quote.customer?.title || '';
    $('q-title-hl').textContent = quote.customer?.titleHl || '';
    $('q-desc').textContent = quote.customer?.desc || '';
    const summary = renderSummary(quote.summary);
    const stages = quote.stages.map(renderStage).filter(Boolean);
    $('q-stages').replaceChildren(...(stages.length ? stages : [el('p', { className: 'quote-empty' }, 'Chưa có hạng mục nào trong báo giá.')]));
    $('q-aside').replaceChildren(...(summary ? [summary] : []));
    $('q-aside').hidden = !summary;
    $('q-footer').replaceChildren(...renderFooter(quote));
    // Nút "Xuất PDF" ở Quote Builder mở trang này với ?print=1: tự bật hộp in để lưu ra PDF gửi khách.
    if (new URLSearchParams(location.search).get('print') === '1') setTimeout(() => window.print(), 300);
  });
})();
