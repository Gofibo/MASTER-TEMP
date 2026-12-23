// Kiểm tra dữ liệu của Đặt lịch trước khi tạo gói.
const clock = (text) => /^([01]\d|2[0-3]):[0-5]\d$/.test(text || '') ? Number(text.slice(0, 2)) * 60 + Number(text.slice(3)) : NaN;
module.exports = ({ hours, daysAhead, closedDays = [] } = {}) => {
  const errors = [];
  if (!(clock(hours?.open) < clock(hours?.close))) errors.push('Giờ mở cửa phải trước giờ đóng cửa, ghi dạng 09:00.');
  if (!(hours?.every >= 15)) errors.push('Khoảng cách giữa các giờ hẹn phải từ 15 phút.');
  if (!(daysAhead >= 1 && daysAhead <= 30)) errors.push('Số ngày cho đặt trước phải từ 1 đến 30.');
  if (new Set(closedDays).size >= 7) errors.push('Nghỉ cả tuần thì không đặt được.');
  return { errors, warnings: [] };
};
