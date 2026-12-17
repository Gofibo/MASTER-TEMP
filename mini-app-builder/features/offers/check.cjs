// Kiểm tra dữ liệu của Ưu đãi trước khi tạo gói.
module.exports = ({ vouchers } = {}) => {
  const errors = [], warnings = [], seen = new Set();
  if (!Array.isArray(vouchers) || !vouchers.length) return { errors: ['Cần có ít nhất một voucher.'], warnings };
  for (const voucher of vouchers) {
    const name = voucher.title || voucher.id;
    if (!voucher.id || seen.has(voucher.id)) errors.push(`${name}: thiếu mã hoặc trùng mã.`);
    seen.add(voucher.id);
    if (!voucher.title || !voucher.description || !voucher.code) errors.push(`${name}: thiếu tên, mô tả hoặc mã nhập.`);
    if (!['percent', 'amount'].includes(voucher.type) || !(voucher.value > 0)) errors.push(`${name}: mức giảm chưa đúng.`);
    if (voucher.type === 'percent' && voucher.value > 100) errors.push(`${name}: giảm quá 100%.`);
    if (voucher.condition && !['first-order', 'birthday-month'].includes(voucher.condition)) errors.push(`${name}: điều kiện "${voucher.condition}" chưa được hỗ trợ.`);
  }
  return { errors, warnings };
};
