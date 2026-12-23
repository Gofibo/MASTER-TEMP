// Kiểm tra dữ liệu của Bảo hành trước khi tạo gói.
module.exports = ({ products = [], verify = {}, requestTypes = [], activated = [], requests = [] } = {}) => {
  const errors = [], warnings = [], ids = new Set(), serials = new Set();
  for (const item of products) {
    if (ids.has(item.id)) errors.push(`Trùng mã nội bộ sản phẩm: ${item.id}.`);
    if (serials.has(item.serial)) errors.push(`Trùng số seri: ${item.serial}.`);
    ids.add(item.id); serials.add(item.serial);
  }
  if (!verify.card && !verify.invoice) errors.push('Cần bật ít nhất một cách xác thực: thẻ cào hoặc hóa đơn.');
  const done = new Set(activated.map((entry) => entry.itemId));
  for (const entry of activated) if (!ids.has(entry.itemId)) errors.push(`Sản phẩm đã kích hoạt sẵn trỏ tới mã không có: ${entry.itemId}.`);
  for (const request of requests) if (request.itemId && !ids.has(request.itemId)) errors.push(`Yêu cầu ${request.id} trỏ tới sản phẩm không có: ${request.itemId}.`);
  if (new Set(requests.map((request) => request.id)).size !== requests.length) errors.push('Trùng mã yêu cầu mẫu.');
  for (const entry of activated) {
    const item = products.find((product) => product.id === entry.itemId);
    if (item && entry.daysAgo > item.months * 30) warnings.push(`${item.name}: đã kích hoạt quá ${item.months} tháng nên hiện là hết hạn bảo hành.`);
  }
  if (products.length && products.every((item) => done.has(item.id))) errors.push('Cần ít nhất một sản phẩm chưa kích hoạt, để khách thử quét mã.');
  if (!requestTypes.length) errors.push('Cần ít nhất một loại yêu cầu.');
  if (verify.card) warnings.push('Cách xác thực bằng mã thẻ cào chưa có nguồn từ khách: cần xác nhận.');
  return { errors, warnings };
};
