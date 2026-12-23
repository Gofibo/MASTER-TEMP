/* CẦU NỐI CỦA SECTION: Builder tự gắn file này vào đầu mỗi trang section khi đưa vào proposal.
   Điền số thứ tự, tên và logo khách; báo chiều cao cho khung; mở hộp phóng to toàn màn hình. */
(() => {
  let data = {};
  try { data = JSON.parse(window.name) || {}; } catch { /* Mở riêng trang section: giữ nguyên chữ mẫu. */ }
  const inMaster = window.parent !== window && data.cnv === true;
  const send = (message) => { if (inMaster) window.parent.postMessage(message, '*'); };
  window.CNV_SECTION = data;

  /* ĐIỀN DỮ LIỆU KHÁCH */
  function fill() {
    if (data.number) fillNumber(`${String(data.number).padStart(2, '0')} — `);
    for (const slot of document.querySelectorAll('[data-slot="customer-name"]')) {
      if (data.customer && slot.textContent !== data.customer) slot.textContent = data.customer;
    }
    if (!data.logo && !data.customer) return;
    for (const slot of document.querySelectorAll('[data-slot="customer-logo"]:not(.is-filled)')) {
      const mark = document.createElement(data.logo ? 'img' : 'strong');
      if (data.logo) Object.assign(mark, { src: data.logo, alt: `Logo ${data.customer}` });
      else mark.textContent = data.customer;
      slot.replaceChildren(mark);
      slot.classList.add('is-filled');
    }
  }
  // Số thứ tự đứng trước dòng nhãn nhỏ, ví dụ "02 — MÔ PHỎNG ZALO MINI APP".
  function fillNumber(text) {
    let marker = document.querySelector('[data-section-number]');
    if (!marker) {
      const eyebrow = document.querySelector('main .eyebrow');
      if (!eyebrow) return;
      for (const node of eyebrow.childNodes) { // Bỏ số viết sẵn trong section.
        if (node.nodeType === Node.TEXT_NODE) node.textContent = node.textContent.replace(/^\s*\d{1,2}\s*[·—.-]\s*/, '');
      }
      marker = document.createElement('span');
      marker.dataset.sectionNumber = '';
      eyebrow.prepend(marker);
    }
    if (marker.textContent !== text) marker.textContent = text;
  }

  document.addEventListener('DOMContentLoaded', () => {
    fill();
    new MutationObserver(fill).observe(document.body, { childList: true, characterData: true, subtree: true });

    // Nút ở Tổng quan mở tab Mini App; proposal không có Mini App thì ẩn nút.
    const cta = document.querySelector('[data-unit="hero-cta"]');
    if (cta && inMaster) {
      cta.hidden = !data.miniApp;
      cta.addEventListener('click', (event) => { event.preventDefault(); send({ type: 'cnv:open-mini-app' }); });
    }

    const report = () => send({ type: 'cnv:height', height: document.documentElement.offsetHeight });
    const observer = new ResizeObserver(report);
    observer.observe(document.documentElement);
    observer.observe(document.body);
    document.fonts?.ready.then(report);
    report();
  });

  /* HỘP PHÓNG TO: section gọi cnvOpenSectionDialog(hộp, nút vừa bấm, việc dọn khi đóng). */
  let opening = null;
  window.cnvOpenSectionDialog = (dialog, trigger, cleanup = () => {}) => {
    if (opening || dialog.open) return;
    dialog.addEventListener('close', () => {
      opening = null;
      cleanup();
      send({ type: 'cnv:dialog-close' });
      trigger?.focus({ preventScroll: true });
    }, { once: true });
    if (!inMaster) return dialog.showModal();
    opening = dialog;
    send({ type: 'cnv:dialog-open' });
  };
  window.addEventListener('message', (event) => {
    if (event.source !== window.parent) return;
    if (event.data?.type === 'cnv:dialog-ready' && opening && !opening.open) opening.showModal();
    if (event.data?.type === 'cnv:section-hidden') {
      if (opening?.open) opening.close();
      for (const media of document.querySelectorAll('video, audio')) media.pause();
    }
  });
})();

// Send only bounded interaction metadata to the proposal shell, never form values or URLs.
(() => {
 if(window.parent===window)return;
 let last=0;
 function report(action,target='') {
  const el=document.scrollingElement; const max=el.scrollHeight-innerHeight;
  parent.postMessage({type:'cnv:tracking',action,target,depth:max>0?Math.round(scrollY/max*100):100},'*');
 }
 addEventListener('scroll',()=>{if(Date.now()-last>1000){report('scroll');last=Date.now();}},{passive:true});
 addEventListener('pointerdown',()=>report('activity'),{passive:true});
 addEventListener('click',e=>{const a=e.target.closest('a,button');if(a)report('click',(a.getAttribute('aria-label')||a.textContent||'Tương tác').trim().slice(0,100));});
})();
