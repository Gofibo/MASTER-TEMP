/* Public collector configuration only; never embed administrative credentials. */
(() => {
  const c = window.CNV_TRACKING;
  const link = new URLSearchParams(location.search).get('r');
  if (!c?.endpoint || !link || window.parent !== window || !/^([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})$/i.test(link)) return;

  const session = crypto.randomUUID();
  let seq = 0;
  let section = window.CNV_ACTIVE_SECTION?.label || document.querySelector('[aria-selected="true"]')?.textContent?.trim() || 'Tổng quan';
  let depth = 0;
  let last = performance.now();
  let idle = Date.now();
  let visible = !document.hidden;
  let blocked = false;
  let started = false;
  let timer = null;
  const device = matchMedia('(pointer:coarse)').matches ? 'Điện thoại / tablet' : 'Máy tính';

  function stopTracking() {
    blocked = true;
    if (typeof clearInterval === 'function' && timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function send(kind, seconds = 0, target = '') {
    if (blocked || !started) return;
    const body = JSON.stringify({ link, session, seq: seq++, proposal: c.proposal, section, kind, seconds, depth, target, device });
    Promise.resolve(fetch(c.endpoint + '/events', { method: 'POST', body, headers: { 'Content-Type': 'text/plain' }, keepalive: true }))
      .then((res) => {
        if (res && res.status === 410) stopTracking();
      })
      .catch(() => {});
  }

  function flush() {
    if (blocked || !started) return;
    const now = performance.now();
    const seconds = visible && Date.now() - idle < 60000 ? Math.min(20, Math.round((now - last) / 1000)) : 0;
    last = now;
    if (seconds) send('pulse', seconds);
  }

  function safeUrl(raw) {
    if (!raw || typeof raw !== 'string') return '';
    try {
      const resolved = new URL(raw, location.href);
      return ['https:', 'http:', 'file:'].includes(resolved.protocol) ? resolved.href : '';
    } catch {
      return '';
    }
  }

  function mountBlockedGate(reason) {
    if (document.getElementById && document.getElementById('cnv-expired-gate')) return;
    const shell = document.querySelector('.site-shell');
    if (shell) shell.hidden = true;

    const consultant = window.CNV_PROPOSAL?.consultant || {};
    const overlay = document.createElement('section');
    overlay.id = 'cnv-expired-gate';
    if (overlay.setAttribute) {
      overlay.setAttribute('role', 'alertdialog');
      overlay.setAttribute('aria-modal', 'true');
    }
    overlay.style.cssText = 'min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px;background:linear-gradient(180deg,#f7f8fc 0%,#eef1f7 100%);font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#17192d;box-sizing:border-box';

    const card = document.createElement('div');
    card.style.cssText = 'width:100%;max-width:480px;background:#ffffff;border:1px solid #e3e6ef;border-radius:20px;padding:36px 28px;text-align:center;box-shadow:0 18px 48px rgba(23,25,45,0.08);box-sizing:border-box';

    const logoHref = safeUrl(consultant.logo);
    if (logoHref) {
      const img = document.createElement('img');
      img.src = logoHref;
      img.alt = consultant.name ? `Logo ${consultant.name}` : 'Logo người tư vấn';
      img.style.cssText = 'max-height:48px;max-width:180px;object-fit:contain;display:block;margin:0 auto 20px';
      card.append(img);
    }

    const badge = document.createElement('div');
    badge.textContent = reason === 'revoked' ? 'Liên kết tạm khóa' : 'Liên kết đã hết hạn';
    badge.style.cssText = 'display:inline-block;padding:5px 12px;border-radius:999px;background:#fff0f4;color:#c91e50;font-size:12px;font-weight:700;letter-spacing:0.2px;margin-bottom:14px';
    card.append(badge);

    const title = document.createElement('h1');
    title.textContent = reason === 'revoked'
      ? 'Đường dẫn đề xuất hiện đã tạm khóa'
      : 'Đường dẫn đề xuất đã hết thời hạn hiển thị';
    title.style.cssText = 'margin:0 0 12px;font-size:22px;line-height:1.35;color:#17192d;font-weight:700';
    card.append(title);

    const message = document.createElement('p');
    message.textContent = reason === 'revoked'
      ? 'Đề xuất này hiện không còn mở truy cập. Vui lòng liên hệ người tư vấn phụ trách nếu bạn cần mở lại tài liệu.'
      : 'Thời hạn xem đề xuất này đã kết thúc. Vui lòng liên hệ người tư vấn phụ trách để nhận đường dẫn mới hoặc bản cập nhật.';
    message.style.cssText = 'margin:0 0 24px;font-size:15px;line-height:1.6;color:#586174';
    card.append(message);

    const emailText = String(consultant.email || '').trim();
    const safeEmail = emailText && !/[\r\n?&#\s]/.test(emailText) ? emailText : '';
    const zaloText = String(consultant.zalo || '').trim();
    const zaloDigits = zaloText.replace(/\D/g, '');
    const nameText = String(consultant.name || '').trim();

    if (nameText || safeEmail || zaloDigits) {
      const contactBox = document.createElement('div');
      contactBox.style.cssText = 'border-top:1px solid #eceef4;padding-top:20px;margin-top:4px';

      if (nameText) {
        const who = document.createElement('p');
        who.textContent = `Người phụ trách: ${nameText}`;
        who.style.cssText = 'margin:0 0 14px;font-size:14px;font-weight:600;color:#17192d';
        contactBox.append(who);
      }

      const actions = document.createElement('div');
      actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:10px;justify-content:center';

      if (safeEmail) {
        const emailBtn = document.createElement('a');
        emailBtn.href = `mailto:${safeEmail}`;
        emailBtn.textContent = `Email: ${safeEmail}`;
        emailBtn.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;padding:10px 18px;border-radius:10px;background:#c91e50;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600';
        actions.append(emailBtn);
      }

      if (zaloDigits) {
        const zaloBtn = document.createElement('a');
        zaloBtn.href = `https://zalo.me/${zaloDigits}`;
        zaloBtn.target = '_blank';
        zaloBtn.rel = 'noopener noreferrer';
        zaloBtn.textContent = `Zalo: ${zaloText}`;
        zaloBtn.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;padding:10px 18px;border-radius:10px;background:#ffffff;color:#17192d;border:1px solid #d5d9e4;text-decoration:none;font-size:14px;font-weight:600';
        actions.append(zaloBtn);
      }

      if (actions.childNodes.length) contactBox.append(actions);
      card.append(contactBox);
    }

    overlay.append(card);
    document.body.append(overlay);
  }

  function startTracking() {
    if (blocked || started) return;
    started = true;
    last = performance.now();
    idle = Date.now();
    timer = setInterval(flush, 15000);
    send('open');
  }

  ['pointerdown', 'pointermove', 'keydown', 'touchstart'].forEach((type) => addEventListener(type, () => { idle = Date.now(); }, { passive: true }));
  addEventListener('cnv:tracking-section', (event) => {
    if (blocked) return;
    flush();
    const label = event.detail?.label || event.detail?.id;
    if (label) section = label;
    depth = 0;
    send('pulse');
  });
  addEventListener('scroll', () => {
    if (blocked) return;
    idle = Date.now();
    const max = document.documentElement.scrollHeight - innerHeight;
    depth = Math.max(depth, max > 0 ? Math.round((scrollY / max) * 100) : 100);
  }, { passive: true });
  addEventListener('message', (event) => {
    if (blocked) return;
    const frames = [...document.querySelectorAll('iframe')];
    if (!frames.some((f) => f.contentWindow === event.source && f.getClientRects().length > 0) || event.data?.type !== 'cnv:tracking') return;
    idle = Date.now();
    depth = Math.max(depth, Math.min(100, Number(event.data.depth) || 0));
    if (event.data.action === 'click') send('click', 0, String(event.data.target || '').slice(0, 160));
  });
  addEventListener('visibilitychange', () => {
    if (blocked) return;
    flush();
    visible = !document.hidden;
    last = performance.now();
    if (visible) idle = Date.now();
  });
  addEventListener('pagehide', flush);

  Promise.resolve()
    .then(() => fetch(c.endpoint + '/check?link=' + encodeURIComponent(link), { cache: 'no-store' }))
    .then((res) => (res && res.ok && typeof res.json === 'function' ? res.json() : null))
    .then((data) => {
      if (data && data.active === false) {
        stopTracking();
        mountBlockedGate(data.reason || 'expired');
        return;
      }
      startTracking();
    })
    .catch(() => {
      startTracking();
    });
})();
