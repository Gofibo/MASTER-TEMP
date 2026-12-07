(() => {
  'use strict';

  const status = document.getElementById('section-empty');
  const proposalUrl = new URL(window.CNV_PROPOSAL_CONFIG_PATH || 'proposals/demo/proposal.json', location.href);
  const preview = new URLSearchParams(location.search).has('builderPreview') &&
    window.parent !== window && new URL(document.referrer || location.href).origin === location.origin;
  if (preview) {
    window.addEventListener('message', (event) => {
      if (event.source !== window.parent || event.origin !== location.origin ||
          event.data?.type !== 'cnv:builder-preview' || window.CNV_PROPOSAL) return;
      const proposal = event.data.proposal;
      if (!proposal || typeof proposal !== 'object' || !Array.isArray(proposal.sections)) return;
      start(proposal, new URL('proposals/demo/proposal.json', location.href));
    }, { once: true });
    window.parent.postMessage({ type: 'cnv:builder-ready' }, location.origin);
  } else {
  fetch(proposalUrl, { cache: 'no-cache' })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((proposal) => start(proposal, proposalUrl))
    .catch(() => showError('Không tải được cấu hình proposal demo. Hãy mở thư mục qua HTTP hoặc máy chủ tĩnh.'));
  }

  function start(proposal, url) {
    window.CNV_PROPOSAL = proposal;
    window.CNV_PROPOSAL_URL = url.href;
    window.CNV_BUILDER_PREVIEW = preview;
    const app = document.createElement('script');
    app.src = 'master/app.js';
    app.onerror = () => showError('Không tải được Master Layout.');
    document.body.append(app);
  }

  function showError(message) {
    status.replaceChildren();
    const title = document.createElement('strong');
    title.textContent = 'Proposal chưa thể hiển thị';
    const detail = document.createElement('span');
    detail.textContent = message;
    status.append(title, detail);
    status.hidden = false;
  }
})();
