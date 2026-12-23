---
use_case: automation.voucher_expiry_reminder
goal: Remind customers about unused vouchers nearing expiry
source: ../../raw/case-studies/chien-dich-use-case.md#8-nhac-voucher-sap-het-han
---
# Nhắc voucher sắp hết hạn

## Khi nên đề xuất

Khách đã phát voucher và muốn nhắc người nhận sử dụng trước khi hết hạn.

## Câu hỏi cần khám phá

- Có dữ liệu voucher theo khách, trạng thái sử dụng và ngày hết hạn không?
- Nhắc trước bao lâu? Nguồn minh họa còn 3 ngày; xác nhận theo chu kỳ mua và chính sách voucher.
- Voucher nào loại khỏi nhắc (đã hủy, không đủ điều kiện, đã thay thế)?
- Gửi tối đa một lần hay nhắc nhiều lần? Có thể phát sinh trùng do trigger định kỳ không?
- Kênh, nội dung mã và điều kiện sử dụng có rõ ràng không?

## Luồng tham khảo

1. Trigger: ứng dụng Voucher đã phát hành chạy định kỳ mỗi ngày.
2. Điều kiện: ngày hết hạn còn 3 ngày và trạng thái chưa sử dụng.
3. Hành động: gửi tin nhắc có mã voucher và hạn dùng.

Thêm cơ chế ghi nhận đã nhắc theo voucher + người nhận để không gửi lặp mỗi ngày trong cùng cửa sổ điều kiện.

## Kiểm soát và đo lường

- Xác minh cách tính “còn 3 ngày” theo múi giờ và thời điểm hết hạn.
- Kiểm tra cập nhật trạng thái sử dụng gần thời điểm gửi; tránh nhắc voucher vừa được đổi.
- Theo dõi voucher đủ điều kiện, tin gửi, lượt dùng trước hạn, doanh thu và khiếu nại về điều kiện.

## Nguồn

- [Use case 8 — Nhắc voucher sắp hết hạn](../../raw/case-studies/chien-dich-use-case.md)
- [Ưu đãi và danh mục](../../raw/documentation/loyalty-uu-dai.md)
- [Trigger định kỳ](../../raw/documentation/chien-dich-buoc-2-trigger.md)
