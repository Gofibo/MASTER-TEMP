// Kiểm tra dữ liệu của Hạng thành viên trước khi tạo gói.
module.exports = ({ tiers } = {}) => {
  const errors = [];
  if (!tiers?.length) return { errors: ['Cần ít nhất một hạng.'], warnings: [] };
  if (tiers[0].min !== 0) errors.push('Hạng đầu tiên phải bắt đầu từ 0 điểm.');
  tiers.forEach((tier, index) => {
    if (!tier.name) errors.push(`Hạng thứ ${index + 1} thiếu tên.`);
    if (index && !(tier.min > tiers[index - 1].min)) errors.push(`${tier.name}: mốc điểm phải cao hơn hạng trước.`);
    if (!(tier.factor >= 1)) errors.push(`${tier.name}: hệ số điểm phải từ 1 trở lên.`);
    if (!tier.benefits?.length) errors.push(`${tier.name}: chưa có quyền lợi nào để hiện.`);
  });
  return { errors, warnings: [] };
};
