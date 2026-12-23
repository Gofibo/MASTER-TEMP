---
use_case: loyalty.promotion_operations
goal: Reconcile promotion usage and follow up on unused codes
---
# Đối soát và nhắc mã khuyến mãi chưa dùng

## Khi nên đề xuất

Khách cần đối soát chi phí với kế toán, hiểu mã đã phát cho ai/đã dùng chưa, hoặc muốn nhắc nhóm còn mã sắp hết hạn.

## Khám phá

- Mã/chương trình nào cần đối soát? Giai đoạn nào? Xuất toàn bộ lượt phát hay chỉ mã đã sử dụng?
- Cần đối chiếu theo mã, khách, đơn hàng, trạng thái, thời gian sử dụng hay hoàn?
- Ai được phép tải và lưu file có số điện thoại/tên khách?
- Với nhóm chưa dùng, khi nào nhắc, kênh nào, có cần loại mã hết hạn/đã hoàn không?
- Nguồn dữ liệu đủ để đưa danh sách vào Segment/Data Hub hay cần xử lý file?

## Quy trình

1. Mở chi tiết mã khuyến mãi và xuất Excel/CSV.
2. Chọn “Tất cả lượt phát mã” để xem chưa dùng/đã dùng/đã hoàn; chọn “Chỉ mã đã sử dụng” khi đối soát chi phí mã đã dùng.
3. Đối chiếu mã, khách, số điện thoại, thời gian phát/sử dụng, đơn hàng và hạn dùng.
4. Với mã chưa dùng/sắp hết hạn, tạo tập khách đủ điều kiện và lên chiến dịch nhắc riêng; kiểm tra trạng thái voucher tại thời điểm gửi.
5. Lưu file theo quyền truy cập phù hợp; xóa khi không còn nhu cầu nghiệp vụ.

## KPI và an toàn dữ liệu

- Tỷ lệ sử dụng, mã hoàn, chi phí đã dùng, giá trị đơn hàng và số mã chưa dùng trước hạn.
- File xuất có dữ liệu cá nhân. Chỉ chia sẻ với người cần xử lý và lưu ở nơi kiểm soát truy cập.
- Tách mã đã phát nhưng không gắn khách khỏi nhóm nhắc tự động cho tới khi đối chiếu được người nhận.

## Nguồn

- [Xuất danh sách khách hàng dùng mã](../../raw/documentation/loyalty-xuat-khach-dung-ma.md)
- [Mã và chương trình khuyến mãi](../../raw/documentation/loyalty-khuyen-mai.md)
- [Automation: nhắc voucher sắp hết hạn](../automation/voucher-expiry-reminder.md)
