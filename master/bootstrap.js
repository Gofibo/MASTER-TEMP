(() => {
  'use strict';

  const status = document.getElementById('section-empty');
  const proposalUrl = new URL('proposals/demo/proposal.json', location.href);
  fetch(proposalUrl, { cache: 'no-cache' })
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((proposal) => {
      window.CNV_PROPOSAL = proposal;
      window.CNV_PROPOSAL_URL = proposalUrl.href;
      const app = document.createElement('script');
      app.src = 'master/app.js';
      app.onerror = () => showError('Không tải được Master Layout.');
      document.body.append(app);
    })
    .catch(() => showError('Không tải được cấu hình proposal demo. Hãy mở thư mục qua HTTP hoặc máy chủ tĩnh.'));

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
