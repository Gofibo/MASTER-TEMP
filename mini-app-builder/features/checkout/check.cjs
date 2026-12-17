// Kiểm tra dữ liệu của Thanh toán trước khi tạo gói.
module.exports = ({ shipping, payments, areas } = {}) => {
  const errors = [], warnings = [];
  if (!(shipping?.fee >= 0)) errors.push('Thiếu phí giao hàng. Giao miễn phí thì ghi 0.');
  if (shipping?.freeFrom != null && !(shipping.freeFrom > 0)) errors.push('Mức miễn phí giao hàng phải lớn hơn 0, không có thì để null.');
  if (!payments?.length) errors.push('Cần ít nhất một phương thức thanh toán.');
  for (const way of payments || []) {
    if (!way.id || !way.label) errors.push('Có phương thức thanh toán thiếu mã hoặc tên.');
    if (way.bank && (!way.bank.name || !way.bank.number || !way.bank.owner)) errors.push(`${way.label}: thiếu thông tin tài khoản nhận tiền.`);
  }
  if (!areas?.length) errors.push('Cần ít nhất một khu vực giao hàng.');
  return { errors, warnings };
};
