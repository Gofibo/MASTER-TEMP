---
use_case: automation.unpaid_order_reminder
goal: Recover orders that remain unpaid
source: ../../raw/case-studies/chien-dich-use-case.md#2-nhac-don-hang-chua-thanh-toan
---
# Nhắc đơn hàng chưa thanh toán

## Khi nên đề xuất

Khách muốn nhắc khách hoàn tất thanh toán sau khi tạo đơn. Chỉ phù hợp khi trạng thái thanh toán được cập nhật đáng tin cậy và có kênh giao dịch được phép gửi.

## Câu hỏi cần khám phá

- Trạng thái nào được xem là chưa thanh toán? Có trạng thái hủy/hoàn/đối soát cần loại trừ không?
- Sau bao lâu thì nhắc? Có giờ yên tĩnh hoặc giới hạn số lần nhắc không?
- Đơn có URL thanh toán hoặc hướng dẫn chuyển khoản đáng tin cậy không?
- Khách có mã định danh OA, hay cần kênh/template có thể gửi giao dịch?
- KPI là thanh toán hoàn tất, tỷ lệ hủy hay thời gian thanh toán?

## Luồng tham khảo

1. Trigger: đơn hàng được tạo.
2. Trì hoãn: 3 giờ theo ví dụ nguồn.
3. Điều kiện: trạng thái thanh toán vẫn là “Chờ thanh toán”; loại trừ đơn đã hủy hoặc không còn hiệu lực nếu dữ liệu trạng thái hỗ trợ.
4. Hành động: gửi ZBS Template dạng tin giao dịch. Nguồn chọn loại này vì ví dụ cần gửi được cả khách chưa quan tâm OA.
5. Tùy chính sách, có thể khảo sát nhánh nhắc lần hai sau 24 giờ; cần xác nhận giới hạn và nội dung trước khi cấu hình.

## Kiểm soát và đo lường

- Xác minh trạng thái đơn cập nhật trước khi node điều kiện chạy; tránh nhắc người đã thanh toán.
- Kiểm tra mẫu tin được duyệt, biến đơn hàng, liên kết thanh toán và quyền gửi.
- Đo số đơn đủ điều kiện, tin gửi thành công, đơn thanh toán sau nhắc, đơn hủy và thời gian tới thanh toán.
- Tránh gửi lại khi trigger hoặc đồng bộ trạng thái tạo lượt lặp; xác định khóa theo mã đơn và lần nhắc.

## Nguồn

- [Use case 2 — Nhắc đơn chưa thanh toán](../../raw/case-studies/chien-dich-use-case.md)
- [Hành động gửi tin và tham số](../../raw/documentation/chien-dich-buoc-4-hanh-dong.md)
- [Kích hoạt và đọc báo cáo](../../raw/documentation/chien-dich-buoc-5-kich-hoat.md)
