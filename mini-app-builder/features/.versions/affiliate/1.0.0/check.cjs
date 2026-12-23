// Kiểm tra dữ liệu của Săn thưởng trước khi tạo gói.
module.exports = ({ rate, members = [], chart = {} } = {}) => {
  const errors = [], warnings = [];
  const orders = new Set(members.flatMap((member) => member.events.filter((event) => event.kind === 'order').map((event) => event.orderId)));
  for (const member of members) {
    for (const event of member.events) {
      if (['order', 'commission'].includes(event.kind) && !event.orderId) errors.push(`${member.name}: hoạt động "${event.kind}" thiếu mã đơn.`);
      if (['order', 'commission'].includes(event.kind) && !(event.amount >= 0)) errors.push(`${member.name}: hoạt động "${event.kind}" thiếu số tiền.`);
      if (event.kind === 'commission' && !['done', 'pending'].includes(event.status)) errors.push(`${member.name}: hoa hồng đơn ${event.orderId} thiếu trạng thái đối soát.`);
      if (event.kind === 'commission' && !orders.has(event.orderId)) errors.push(`${member.name}: hoa hồng trỏ tới đơn không có: ${event.orderId}.`);
      if (['view', 'cart', 'order'].includes(event.kind) && !event.productId) errors.push(`${member.name}: hoạt động "${event.kind}" thiếu mã sản phẩm.`);
    }
  }
  for (const week of ['last', 'this']) for (const key of ['done', 'pending']) if (!Array.isArray(chart[week]?.[key]) || chart[week][key].length !== 7) errors.push(`Biểu đồ ${week}.${key} cần đúng 7 giá trị.`);
  warnings.push(`Tỷ lệ hoa hồng ${Math.round((rate || 0) * 100)}% và các số liệu giới thiệu chưa có nguồn từ khách: cần xác nhận.`);
  return { errors, warnings };
};
