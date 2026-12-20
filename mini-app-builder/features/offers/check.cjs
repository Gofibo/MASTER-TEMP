// Kiểm tra dữ liệu của Ưu đãi trước khi tạo gói.
module.exports = ({ vouchers } = {}) => {
  const errors = [], warnings = [], seen = new Set(), seenCodes = new Set();
  if (!Array.isArray(vouchers) || !vouchers.length) return { errors: ['Cần có ít nhất một voucher.'], warnings };
  for (const voucher of vouchers) {
    const name = voucher.title || voucher.id || '(chưa có tên)';
    if (!voucher.id || seen.has(voucher.id)) errors.push(`${name}: thiếu mã hoặc trùng mã.`);
    seen.add(voucher.id);
    if (!voucher.title || !voucher.description || !voucher.code) errors.push(`${name}: thiếu tên, mô tả hoặc mã nhập.`);
    else {
      const codeKey = String(voucher.code).trim().toUpperCase();
      if (seenCodes.has(codeKey)) warnings.push(`${name}: trùng mã nhập "${voucher.code}".`);
      seenCodes.add(codeKey);
    }
    if (!['percent', 'amount'].includes(voucher.type) || !(voucher.value > 0)) errors.push(`${name}: mức giảm chưa đúng.`);
    if (voucher.type === 'percent' && voucher.value > 100) errors.push(`${name}: giảm quá 100%.`);
    if (voucher.maxDiscount !== undefined && voucher.maxDiscount !== null && !(Number.isFinite(voucher.maxDiscount) && voucher.maxDiscount > 0)) {
      errors.push(`${name}: mức giảm tối đa phải lớn hơn 0 hoặc để trống.`);
    }
    if (voucher.min !== undefined && voucher.min !== null && !(Number.isFinite(voucher.min) && voucher.min >= 0)) {
      errors.push(`${name}: giá trị đơn tối thiểu không hợp lệ.`);
    }
    if (voucher.validDays !== undefined && voucher.validDays !== null && !(Number.isFinite(voucher.validDays) && voucher.validDays > 0)) {
      errors.push(`${name}: số ngày hiệu lực phải lớn hơn 0.`);
    }
    if (voucher.categories !== undefined && (!Array.isArray(voucher.categories) || voucher.categories.some((c) => typeof c !== 'string'))) {
      errors.push(`${name}: danh sách nhóm hàng phải là mảng chữ.`);
    }
    if (voucher.skus !== undefined && (!Array.isArray(voucher.skus) || voucher.skus.some((s) => typeof s !== 'string'))) {
      errors.push(`${name}: danh sách mã SKU phải là mảng chữ.`);
    }
    if (voucher.stackWithFlashSale !== undefined && typeof voucher.stackWithFlashSale !== 'boolean') {
      errors.push(`${name}: stackWithFlashSale phải là true hoặc false.`);
    }
    if (voucher.maxUses !== undefined && voucher.maxUses !== null && (!Number.isInteger(voucher.maxUses) || voucher.maxUses < 1)) {
      errors.push(`${name}: số lần dùng tối đa phải là số nguyên từ 1 trở lên.`);
    }
    if (voucher.condition && !['first-order', 'birthday-month'].includes(voucher.condition)) errors.push(`${name}: điều kiện "${voucher.condition}" chưa được hỗ trợ.`);
  }
  return { errors, warnings };
};
