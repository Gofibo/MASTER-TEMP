// Kiểm tra dữ liệu của Tích điểm trước khi tạo gói.
module.exports = ({ amountPerPoint, storePurchases } = {}) => ({
  errors: [...(amountPerPoint > 0 ? [] : ['Thiếu tỷ lệ tích điểm: bao nhiêu đồng được 1 điểm.']), ...(storePurchases?.length && storePurchases.every(({ amount }) => amount > 0) ? [] : ['Cần ít nhất một lần thanh toán mẫu tại cửa hàng.'])],
  warnings: []
});
