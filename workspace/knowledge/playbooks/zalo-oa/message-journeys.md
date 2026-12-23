---
use_case: zalo_oa.message_journeys
goal: Send contextual transactional or care messages through the correct OA path
---
# Thiết kế hành trình tin Zalo OA

## Khi nên đề xuất

Khách cần thông báo đơn, nhắc lịch, xác nhận giao dịch, cảm ơn/hậu mãi hoặc gửi chương trình chăm sóc qua OA.

## Quyết định kênh và nội dung

- Tin giao dịch (xác nhận đơn, giao hàng, OTP, lịch hẹn) → ZBS Template đúng loại, đã được duyệt.
- Tin chăm sóc/khuyến mãi/tri ân → Follow OA cho người đã quan tâm OA.
- Nếu khách chưa quan tâm OA và tin là giao dịch, cân nhắc ZBS; không biến tin quảng cáo thành template giao dịch.

## Luồng

1. Chọn sự kiện nghiệp vụ và dữ liệu khách cần truyền.
2. Tạo/duyệt template nếu cần; thiết kế tham số cho tên, mã đơn, trạng thái, thời gian.
3. Cấu hình Automation với trigger/trạng thái đúng và gán tất cả tham số.
4. Test OA, biến, người nhận chưa/đã quan tâm và trường hợp mất kết nối.
5. Theo dõi tỷ lệ gửi/thất bại, chi phí và cập nhật thông tin khi chính sách/template thay đổi.

## KPI

Tin đủ điều kiện, tin gửi thành công, lỗi theo nguyên nhân, khách thực hiện hành động mong muốn và chi phí theo loại tin.

## Nguồn

- [Zalo OA](../../raw/documentation/ung-dung-zalo-oa.md)
- [ZBS templates](../../raw/documentation/ung-dung-zbs-tao-tin.md)
- [Gửi tin trong Automation](../../raw/documentation/chien-dich-buoc-4-hanh-dong.md)
