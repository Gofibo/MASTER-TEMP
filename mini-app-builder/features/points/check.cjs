// Kiểm tra dữ liệu của Tích điểm trước khi tạo gói.
module.exports = ({ amountPerPoint, storePurchases } = {}, { on }) => ({
  errors: amountPerPoint > 0 ? [] : ['Thiếu tỷ lệ tích điểm: bao nhiêu đồng được 1 điểm.'],
  warnings: !on.has('checkout') && !storePurchases?.length ? ['Không bán qua app và chưa có lần mua mẫu tại cửa hàng, điểm sẽ là 0.'] : []
});
