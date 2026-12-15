// KHỞI ĐỘNG: đọc dữ liệu proposal rồi bật từng phần của khung.
import { setupHeader } from './header.js';
import { setupMenu } from './menu.js';
import { setupFooter } from './footer.js';
import { setupSections } from './sections.js';
import { setupPdf } from './pdf.js';
import { showEmpty } from './notice.js';

const DEMO = 'proposals/demo/proposal.json';

// Proposal Builder mở trang này trong khung xem trước và tự gửi dữ liệu bản nháp sang.
const isPreview = new URLSearchParams(location.search).has('builderPreview')
  && window.parent !== window
  && new URL(document.referrer || location.href).origin === location.origin;

if (isPreview) waitForBuilder();
else loadFile(new URL(window.CNV_PROPOSAL_CONFIG_PATH || DEMO, location.href));

async function loadFile(url) {
  let proposal;
  try {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    proposal = await response.json();
  } catch {
    showEmpty('Proposal chưa thể hiển thị', 'Không tải được dữ liệu proposal.');
    return;
  }
  start(proposal, url);
}

function waitForBuilder() {
  window.addEventListener('message', function receive(event) {
    const { type, proposal } = event.data || {};
    if (event.source !== window.parent || event.origin !== location.origin) return;
    if (type !== 'cnv:builder-preview' || !Array.isArray(proposal?.sections)) return;
    window.removeEventListener('message', receive);
    start(proposal, new URL(DEMO, location.href));
  });
  window.parent.postMessage({ type: 'cnv:builder-ready' }, location.origin);
}

function start(proposal, url) {
  // Các section đọc những biến này, không đổi tên.
  window.CNV_PROPOSAL = proposal;
  window.CNV_PROPOSAL_URL = url.href;
  window.CNV_BUILDER_PREVIEW = isPreview;

  document.title = proposal.title || 'CNVCDP — Proposal';
  document.documentElement.lang = proposal.language || 'vi';

  const sections = proposal.sections.filter((section) => section?.enabled && section.id && section.src);

  setupHeader(proposal);
  setupFooter(proposal);
  setupPdf(proposal, sections);
  const menu = setupMenu(sections, (id) => viewer.open(id));
  const viewer = setupSections(proposal, sections, menu.setActive);
  viewer.openFirst();
}
