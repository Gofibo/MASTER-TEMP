(function () {
  'use strict';

  const CYCLE_LABEL = {
    year1: 'Năm đầu', renewal: 'Gia hạn', year: 'Năm',
    month1: 'Tháng đầu', month2plus: 'Từ tháng 2',
    cycle_3m: 'Gói 3 tháng', cycle_6m: 'Gói 6 tháng', default: '',
  };
  const TYPE_LABEL = { core: 'Lõi', feature: 'Tính năng', token: 'Token', crm: 'CRM', promo: 'Khuyến mãi' };
  const fmt = (n) => (n == null ? 'Cần xác nhận' : n.toLocaleString('vi-VN') + 'đ');

  let modules = [];
  let modulesById = new Map();
  let state = null; // { slug, quote, phaseTotals, totals }

  async function apiGet(name, params) {
    const url = new URL('/api/' + name, location.origin);
    if (params) for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
    const response = await fetch(url, { cache: 'no-store' });
    return response.json();
  }
  async function apiPost(name, body) {
    const response = await fetch('/api/' + name, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await response.json();
    if (!response.ok) { alert(data.error || 'Lỗi không rõ'); throw new Error(data.error); }
    return data;
  }
  async function act(name, body) {
    try {
      state = await apiPost(name, { slug: state.slug, ...body });
      render();
    } catch { /* lỗi đã alert trong apiPost */ }
  }

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  /* ----- Màn hình danh sách khách ----- */
  async function renderHome() {
    $('#home').hidden = false;
    $('#work').hidden = true;
    $('#back-home').hidden = true;
    const clients = await apiGet('clients');
    const list = $('#clients');
    list.innerHTML = '';
    for (const client of clients) {
      const row = document.createElement('div');
      row.className = 'client-card';
      row.innerHTML = `<span>${client.customerName}</span><span class="hint">${new Date(client.updatedAt).toLocaleString('vi-VN')}</span>`;
      row.addEventListener('click', () => openClient(client.slug));
      list.appendChild(row);
    }
    if (!clients.length) list.innerHTML = '<p class="hint">Chưa có báo giá nào.</p>';
  }

  async function openClient(slug) {
    state = await apiGet('quote', { slug });
    $('#home').hidden = true;
    $('#work').hidden = false;
    $('#back-home').hidden = false;
    render();
  }

  /* ----- Màn hình làm báo giá ----- */
  function render() {
    const { quote, phaseTotals, totals } = state;
    $('#customer-name').value = quote.customerName;
    $('#quote-date').value = quote.quoteDate;

    renderPhases(quote, phaseTotals);
    renderOperations(quote, totals);
    renderGift(quote);
    renderSummary(quote, phaseTotals, totals);
  }

  function renderPhases(quote, phaseTotals) {
    const container = $('#phases');
    container.innerHTML = '';
    quote.phases.forEach((phase, index) => {
      const node = $('#tpl-phase').content.cloneNode(true);
      const article = node.querySelector('.phase');
      const nameInput = node.querySelector('.phase__name');
      nameInput.value = phase.name;
      nameInput.addEventListener('change', () => act('rename-phase', { phaseIndex: index, name: nameInput.value }));

      const totalInfo = phaseTotals[index];
      node.querySelector('.phase__total').textContent = fmt(totalInfo.total) + (totalInfo.confirmPending ? ' · còn mục chưa xác nhận' : '');

      const body = node.querySelector('.items__body');
      for (const item of phase.items) body.appendChild(renderItemRow(item, index));
      for (let li = 0; li < phase.customLines.length; li++) body.appendChild(renderCustomRow(phase.customLines[li], index, li));

      wirePhaseControls(node, index);
      article.dataset.index = String(index);
      container.appendChild(node);
    });
  }

  function renderItemRow(item, phaseIndex) {
    const node = $('#tpl-item-row').content.cloneNode(true);
    const module = modulesById.get(item.moduleId);
    let siblingHtml = '';
    if (module) {
      const siblings = Object.entries(module.prices).filter(([key]) => key !== item.cycleKey);
      if (siblings.length) siblingHtml = siblings.map(([key, p]) => `${CYCLE_LABEL[key] || key}: ${fmt(p.price)}`).join(' · ');
    }
    node.querySelector('.item__name').innerHTML = `${item.name}${siblingHtml ? `<div class="sibling-price">${siblingHtml}</div>` : ''}`;
    node.querySelector('.item__cycle').textContent = [item.unit, CYCLE_LABEL[item.cycleKey] || item.cycle].filter(Boolean).join(' / ');
    const priceInput = node.querySelector('.item__price');
    priceInput.value = item.price ?? '';
    priceInput.placeholder = item.price === null ? 'Cần xác nhận' : '';
    priceInput.addEventListener('change', () => act('override-price', { phaseIndex, moduleId: item.moduleId, price: Number(priceInput.value) }));

    const giftCheck = node.querySelector('.item__gift-check');
    const giftNote = node.querySelector('.item__gift-note');
    giftCheck.checked = item.gift;
    giftNote.hidden = !item.gift;
    giftNote.value = item.giftNote;
    giftCheck.addEventListener('change', () => {
      giftNote.hidden = !giftCheck.checked;
      if (!giftCheck.checked) act('set-gift-flag', { phaseIndex, moduleId: item.moduleId, gift: false, giftNote: '' });
      else giftNote.focus();
    });
    giftNote.addEventListener('blur', () => {
      if (!giftCheck.checked) return;
      if (!giftNote.value.trim()) { alert('Tặng kèm phải ghi chú điều kiện áp dụng.'); giftCheck.checked = false; giftNote.hidden = true; return; }
      act('set-gift-flag', { phaseIndex, moduleId: item.moduleId, gift: true, giftNote: giftNote.value });
    });

    node.querySelector('.item__remove').addEventListener('click', () => act('remove-module', { phaseIndex, moduleId: item.moduleId }));
    return node;
  }

  function renderCustomRow(line, phaseIndex, lineIndex) {
    const node = $('#tpl-custom-row').content.cloneNode(true);
    node.querySelector('.item__name').textContent = line.name;
    node.querySelector('.item__price').textContent = fmt(line.price);
    node.querySelector('.item__note').textContent = line.note || '';
    node.querySelector('.item__remove').addEventListener('click', () => act('remove-custom-line', { phaseIndex, lineIndex }));
    return node;
  }

  function wirePhaseControls(node, phaseIndex) {
    const typeSelect = node.querySelector('.pick-type');
    const moduleSelect = node.querySelector('.pick-module');
    const cycleSelect = node.querySelector('.pick-cycle');

    typeSelect.addEventListener('change', () => {
      moduleSelect.innerHTML = '<option value="">— Chọn module —</option>';
      cycleSelect.innerHTML = '<option value="">— Mức giá —</option>';
      const list = modules.filter((m) => m.type === typeSelect.value && m.billing !== 'monthly_roadmap');
      for (const module of list) {
        const option = document.createElement('option');
        option.value = module.id;
        option.textContent = module.name + (module.productGroup ? ` (nhóm: ${module.productGroup})` : '');
        moduleSelect.appendChild(option);
      }
    });
    moduleSelect.addEventListener('change', () => {
      cycleSelect.innerHTML = '<option value="">— Mức giá —</option>';
      const module = modulesById.get(moduleSelect.value);
      if (!module) return;
      for (const [key, price] of Object.entries(module.prices)) {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = `${CYCLE_LABEL[key] || key} — ${fmt(price.price)}`;
        cycleSelect.appendChild(option);
      }
    });
    node.querySelector('.add-module').addEventListener('click', () => {
      if (!moduleSelect.value || !cycleSelect.value) { alert('Chọn module và mức giá trước.'); return; }
      act('add-module', { phaseIndex, moduleId: moduleSelect.value, cycleKey: cycleSelect.value });
    });

    node.querySelector('.add-custom').addEventListener('click', () => {
      const name = node.querySelector('.custom-name').value;
      const price = Number(node.querySelector('.custom-price').value);
      const note = node.querySelector('.custom-note').value;
      if (!name.trim()) { alert('Hãy điền tên hạng mục.'); return; }
      if (!Number.isFinite(price)) { alert('Giá phải là một số.'); return; }
      act('add-custom-line', { phaseIndex, name, price, note });
    });
  }

  function renderOperations(quote, totals) {
    const select = $('#operations-module');
    if (select.options.length <= 1) {
      for (const module of modules.filter((m) => m.billing === 'monthly_roadmap')) {
        const option = document.createElement('option');
        option.value = module.id;
        option.textContent = module.name;
        select.appendChild(option);
      }
    }
    select.value = quote.operations?.moduleId || '';
    $('#operations-months').value = quote.operations?.months || 1;
    const line = $('#operations-total');
    if (!quote.operations) line.textContent = '';
    else if (totals.operationsTotal === null) line.innerHTML = '<span class="confirm">Cần xác nhận giá vận hành</span>';
    else line.textContent = 'Tổng Vận hành: ' + fmt(totals.operationsTotal);
  }

  function renderGift(quote) {
    $('#gift-toggle').checked = Boolean(quote.giftBundle);
    const detail = $('#gift-detail');
    if (!quote.giftBundle) { detail.innerHTML = ''; return; }
    const items = quote.giftBundle.items.map((item) => `<div class="gift-item"><span>${item.name}${item.conditional ? ' (có điều kiện)' : ''}</span><span>${fmt(item.value)}</span></div>`).join('');
    detail.innerHTML = `<p><strong>${quote.giftBundle.title}</strong> — tổng giá trị ${fmt(quote.giftBundle.total)} (không trừ vào tiền phải trả)</p>${items}`;
  }

  function renderSummary(quote, phaseTotals, totals) {
    const rows = quote.phases.map((phase, i) => `<dt>${phase.name}</dt><dd>${fmt(phaseTotals[i].total)}</dd>`).join('');
    const opsRow = quote.operations ? `<dt>Vận hành (${quote.operations.months} tháng)</dt><dd>${fmt(totals.operationsTotal)}</dd>` : '';
    $('#summary').innerHTML = `
      <h2>Tổng cộng</h2>
      <dl>${rows}${opsRow}</dl>
      <dl class="grand"><dt>Tổng báo giá</dt><dd>${fmt(totals.total)}</dd></dl>
      ${totals.confirmPending ? '<p class="confirm">Còn hạng mục "Cần xác nhận" — chưa cộng vào tổng trên.</p>' : ''}
    `;
  }

  /* ----- Sự kiện chung ----- */
  document.addEventListener('DOMContentLoaded', async () => {
    modules = await apiGet('modules');
    modulesById = new Map(modules.map((m) => [m.id, m]));

    $('#create').addEventListener('submit', async (event) => {
      event.preventDefault();
      const customerName = new FormData(event.target).get('customerName');
      state = await apiPost('create', { customerName });
      event.target.reset();
      $('#home').hidden = true;
      $('#work').hidden = false;
      $('#back-home').hidden = false;
      render();
    });
    $('#back-home').addEventListener('click', renderHome);
    $('#customer-name').addEventListener('change', (e) => act('set-customer-name', { customerName: e.target.value }));
    $('#quote-date').addEventListener('change', (e) => act('set-quote-date', { quoteDate: e.target.value }));
    $('#add-phase').addEventListener('click', () => act('add-phase', {}));

    $('#operations-module').addEventListener('change', (e) => act('set-operations', { moduleId: e.target.value || null, months: Number($('#operations-months').value) || 1 }));
    $('#operations-months').addEventListener('change', (e) => {
      const moduleId = $('#operations-module').value;
      if (!moduleId) return;
      act('set-operations', { moduleId, months: Number(e.target.value) || 1 });
    });

    $('#gift-toggle').addEventListener('change', (e) => {
      if (!e.target.checked) { act('set-gift-bundle', { moduleId: null }); return; }
      const promo = modules.find((m) => m.type === 'promo');
      if (!promo) { alert('Không tìm thấy module khuyến mãi tháng trong thư viện.'); e.target.checked = false; return; }
      const date = $('#quote-date').value || new Date().toISOString().slice(0, 10);
      act('set-gift-bundle', { moduleId: promo.id, month: Number(date.slice(5, 7)), year: Number(date.slice(0, 4)) });
    });

    renderHome();
  });
})();
