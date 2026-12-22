// Kiểm tra dữ liệu của Sản phẩm trước khi tạo gói.
module.exports = ({ categories, products } = {}) => {
  const errors = [], warnings = [];
  if (!Array.isArray(categories) || !Array.isArray(products) || !products.length) return { errors: ['Cần có danh mục và ít nhất một sản phẩm.'], warnings };
  const seen = new Set();
  const seenSku = new Set();
  for (const product of products) {
    const name = product.name || product.id || '(chưa có tên)';
    if (typeof product.id !== 'string' || !product.id) errors.push(`${name}: mã phải là chữ, ví dụ "sp-01".`);
    if (seen.has(product.id)) errors.push(`${name}: trùng mã ${product.id}.`);
    seen.add(product.id);
    if (product.sku !== undefined && product.sku !== null && product.sku !== '') {
      if (typeof product.sku !== 'string') errors.push(`${name}: mã SKU phải là chữ.`);
      else {
        const skuKey = product.sku.trim().toLowerCase();
        if (skuKey) {
          if (seenSku.has(skuKey)) errors.push(`${name}: trùng mã SKU "${product.sku}".`);
          seenSku.add(skuKey);
        }
      }
    }
    if (!product.name) errors.push(`${product.id}: thiếu tên.`);
    if (!categories.includes(product.category)) errors.push(`${name}: danh mục "${product.category}" không có trong danh sách.`);
    if (product.price == null) warnings.push(`${name}: chưa có giá, sẽ hiện "Giá liên hệ".`);
    else if (!(product.price > 0)) errors.push(`${name}: giá phải lớn hơn 0. Chưa rõ giá thì để null.`);
    if (product.oldPrice != null && product.oldPrice < product.price) errors.push(`${name}: giá gốc thấp hơn giá bán.`);
    if (!product.image) warnings.push(`${name}: chưa có ảnh.`);
  }
  return { errors, warnings };
};
