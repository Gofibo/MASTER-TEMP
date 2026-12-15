// KHÁCH HÀNG: tạo logo khách. Chưa có logo thì dùng tên khách.
export const customerName = ({ customer }) => customer?.shortName || customer?.name || '';

export function createCustomerMark(proposal, doc = document) {
  const { logo, logoAlt } = proposal.customer || {};
  const name = customerName(proposal);
  if (!logo) {
    const text = doc.createElement('strong');
    text.textContent = name || 'Logo khách hàng';
    return text;
  }
  const image = doc.createElement('img');
  image.src = new URL(logo, window.CNV_PROPOSAL_URL).href;
  image.alt = logoAlt || (name ? `Logo ${name}` : 'Logo khách hàng');
  return image;
}
