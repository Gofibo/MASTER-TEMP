// Kiểm tra dữ liệu của Zalo OA trước khi tạo gói.
module.exports = (data = {}) => ({ errors: [['name', 'tên OA'], ['welcome', 'lời chào'], ['reply', 'câu trả lời mẫu']].filter(([key]) => !data[key]).map(([, label]) => `Thiếu ${label}.`), warnings: [] });
