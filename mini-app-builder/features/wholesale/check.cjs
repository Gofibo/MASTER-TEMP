// Kiểm tra dữ liệu của Giá sỉ trước khi tạo gói.
module.exports = ({ tiers = [], minOrder, ranks = [] } = {}) => {
  const errors = [], warnings = [];
  if (tiers.length && tiers[0].min !== 1) errors.push('Bậc chiết khấu đầu tiên phải bắt đầu từ số lượng 1.');
  for (let index = 1; index < tiers.length; index++) {
    if (tiers[index].min <= tiers[index - 1].min) errors.push(`Bậc chiết khấu phải tăng dần theo số lượng (bậc ${index + 1}).`);
    if (tiers[index].off <= tiers[index - 1].off) errors.push(`Mức giảm phải tăng dần theo số lượng (bậc ${index + 1}).`);
  }
  if (ranks.length && ranks[0].minRevenue !== 0) errors.push('Hạng đầu tiên phải có doanh số tối thiểu bằng 0.');
  for (let index = 1; index < ranks.length; index++) if (ranks[index].minRevenue <= ranks[index - 1].minRevenue) errors.push(`Hạng ${ranks[index].name} phải có doanh số cao hơn hạng trước.`);
  if (!(minOrder >= 0)) errors.push('Thiếu mức đơn tối thiểu.');
  warnings.push('Bậc chiết khấu, đơn tối thiểu và hạng đại lý chưa có nguồn từ khách: cần xác nhận.');
  return { errors, warnings };
};
