// Kiểm tra dữ liệu của Tin tức trước khi tạo gói.
module.exports = ({ categories, articles } = {}, { data, on }) => {
  const errors = [], warnings = [], seen = new Set();
  if (!articles?.length) return { errors: ['Cần ít nhất một bài viết.'], warnings };
  for (const article of articles) {
    const name = article.title || article.id;
    if (!article.id || seen.has(article.id)) errors.push(`${name}: thiếu mã hoặc trùng mã.`);
    seen.add(article.id);
    if (!article.title || !article.body?.length) errors.push(`${name}: thiếu tiêu đề hoặc nội dung.`);
    if (!categories?.includes(article.category)) errors.push(`${name}: danh mục "${article.category}" không có trong danh sách.`);
    if (article.product && on.has('products') && !data.products.products.some(({ id }) => id === article.product)) errors.push(`${name}: không có sản phẩm mã ${article.product}.`);
    if (!article.image) warnings.push(`${name}: chưa có ảnh.`);
  }
  return { errors, warnings };
};
