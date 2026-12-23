---
use_case: studio.dynamic_action_form
goal: Collect structured customer information and route it into operations
---
# Form Dynamic Action nhiều bước

## Khi nên đề xuất

Khách cần đăng ký tư vấn/sự kiện, khảo sát, cập nhật hồ sơ hoặc tiếp nhận yêu cầu trong Mini App.

## Luồng

1. Xác định câu hỏi/trường tối thiểu và dữ liệu cần nối vào hồ sơ.
2. Tạo Dynamic Action thuộc Mini App; thêm trang/flow/inputs phù hợp.
3. Liên kết Data Hub và bảng cho từng trang có input; map từng input sang cột.
4. Cấu hình nút Submit, trang cảm ơn và thời gian/quyền mở.
5. Gửi thử bằng dữ liệu TEST; kiểm tra đúng cột, Automation trigger Data Hub nếu có; xóa dòng thử trước khi mở thật.
6. Kích hoạt và lấy QR/link; theo dõi lượt mở/gửi và dữ liệu đến.

## Guardrails

Thiếu Data Hub/bảng/map cột thì dữ liệu không được lưu hoặc Dynamic Action không kích hoạt được. Bảo đảm có cơ sở xử lý dữ liệu cá nhân và quyền truy cập bảng.

## Nguồn

- [Dynamic Action](../../raw/documentation/chien-dich-dynamic-form.md)
- [Lưu dữ liệu vào Data Hub](../../raw/documentation/chien-dich-dynamic-action-luu-du-lieu.md)
- [Nhiều trang và Flow](../../raw/documentation/chien-dich-dynamic-action-trang-va-flow.md)
- [Truy cập và Insight](../../raw/documentation/chien-dich-dynamic-action-truy-cap.md)
