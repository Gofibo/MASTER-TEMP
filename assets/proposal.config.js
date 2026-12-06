/* Proposal-specific choices. Keep the proposal visual system in design-tokens.css. */
window.CNV_PROPOSAL = {
  client: {
    name: 'ĐỐI TÁC',
    logo: ''
  },
  sections: [
    { id: 'overview', title: 'Tổng quan', file: 'sections/overview/index.html', enabled: true },
    { id: 'miniapp', title: 'Mô phỏng Zalo Mini App', file: 'sections/miniapp/index.html', enabled: true },
    { id: 'loyalty', title: 'Loyalty', file: 'sections/loyalty/index.html', enabled: true, layout: 'wide' },
    { id: 'pos', title: 'Kết nối POS', file: 'sections/pos/index.html', enabled: true },
    { id: 'crm', title: 'CRM', file: 'sections/crm/index.html', enabled: true },
    { id: 'cdp', title: 'Nền tảng quản trị CDP', file: 'sections/cdp/index.html', enabled: true },
    { id: 'pricing', title: 'Báo giá', file: 'sections/pricing/index.html', enabled: true }
  ]
};
