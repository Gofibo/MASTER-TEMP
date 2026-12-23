// Kiểm tra dữ liệu của Flash Sale trước khi tạo gói.
module.exports = ({ minutes, items } = {}, { data }) => {
  const errors = [], warnings = [];
  if (!(minutes > 0)) errors.push('Thiếu thời lượng chương trình (phút).');
  if (!items?.length) errors.push('Cần ít nhất một sản phẩm giảm giá, mà sản phẩm phải có giá trước đã.');
  for (const item of items || []) {
    const product = data.products?.products?.find(({ id }) => id === item.id);
    if (!product) errors.push(`Không có sản phẩm mã ${item.id}.`);
    else if (!(item.price > 0) || !(item.price < product.price)) errors.push(`${product.name}: giá flash phải lớn hơn 0 và thấp hơn giá thường.`);
    if (!(item.total > 0) || item.sold < 0 || item.sold > item.total) errors.push(`${product?.name || item.id}: số lượng đã bán chưa hợp lý.`);
  }
  return { errors, warnings };
};
