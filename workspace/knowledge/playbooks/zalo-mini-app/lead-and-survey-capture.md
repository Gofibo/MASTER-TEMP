---
use_case: zalo_mini_app.lead_and_survey_capture
goal: Collect structured leads, registrations or survey responses in Zalo
---
# Thu lead, đăng ký và khảo sát

## Khi nên đề xuất

Khách cần form đăng ký tư vấn/sự kiện, khảo sát, bổ sung sở thích/ngày sinh, tiếp nhận yêu cầu hoặc trang chương trình có nút nhận quà.

## Khám phá

- Form dùng cho khách mới hay khách đã có hồ sơ? Trường định danh cần thu và mục đích từng trường?
- Cần một trang hay nhiều bước? Có nhánh theo lựa chọn/điều kiện không?
- Dữ liệu ghi vào Data Hub nào, bảng/cột nào; ai xử lý lead và trong SLA nào?
- Sau gửi cần trang cảm ơn, phản hồi tức thì, hay Automation gửi tin/giao lead cho nhân viên?
- Cần xin quyền xử lý dữ liệu cá nhân, xác thực số điện thoại hoặc đồng ý nhận tin ra sao?
- Có cần giới hạn đăng ký, phân công nhân viên hoặc lịch hẹn theo slot? Nếu có, xác minh cách đáp ứng trước khi hứa.

## Luồng giải pháp

1. Dùng Dynamic Action cho trang con/form; thiết kế các trường tối thiểu cần thiết và ngôn ngữ dễ hiểu.
2. Liên kết Data Hub, bảng cho từng trang và ghép từng input vào cột tương ứng. Trang có input nhưng chưa map cột sẽ không lưu dữ liệu của input đó.
3. Thiết lập các trang/Flow và hành vi submit; kiểm tra trang cảm ơn/liên kết đích.
4. Tạo Automation trigger Data Hub khi có dòng mới để cảm ơn, gắn thẻ hoặc thông báo nhân viên. Nếu cần phản hồi ngay trên giao diện, đánh giá Dynamic Hook.
5. Kiểm thử dữ liệu đầu-cuối bằng bản ghi TEST, xác nhận đúng cột và dọn dữ liệu thử trước khi chạy thật.

## Đo lường và kiểm soát

- Lượt mở, lượt gửi, tỷ lệ hoàn thành, trường bị bỏ trống và số lead đủ điều kiện.
- Theo dõi thời gian từ gửi form tới phản hồi, trạng thái xử lý lead và lỗi Automation.
- Chỉ thu trường cần thiết; xác minh quyền truy cập bảng và chính sách lưu/xóa dữ liệu.
- Không khẳng định Dynamic Action tự cung cấp lịch hẹn/giới hạn chỗ/CRM assignment nếu chưa cấu hình công cụ tương ứng.

## Nguồn

- [Dynamic Action](../../raw/documentation/chien-dich-dynamic-form.md)
- [Tạo Dynamic Action đầu tiên](../../raw/training/chien-dich-dynamic-action-bat-dau.md)
- [Lưu dữ liệu vào Data Hub](../../raw/documentation/chien-dich-dynamic-action-luu-du-lieu.md)
- [Nhiều trang và Flow](../../raw/documentation/chien-dich-dynamic-action-trang-va-flow.md)
- [Truy cập và Insight](../../raw/documentation/chien-dich-dynamic-action-truy-cap.md)
- [Đồng ý dữ liệu cá nhân](../../raw/documentation/cai-dat-dong-y-dlcn.md)
