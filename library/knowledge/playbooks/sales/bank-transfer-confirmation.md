---
use_case: sales.bank_transfer_confirmation
goal: Match incoming bank transfers to Mini App orders and confirm payment
---
# Tự động xác nhận thanh toán chuyển khoản

## Khi nên đề xuất

Khách dùng chuyển khoản cho đơn đặt trong Zalo Mini App và đang đối soát thủ công, dễ bỏ sót hoặc xác nhận chậm.

## Khám phá

- Mini App đã bật hình thức chuyển khoản và đúng tài khoản nhận chưa?
- Tài khoản ngân hàng/hộ kinh doanh/doanh nghiệp có thuộc danh sách hỗ trợ và loại được liên kết không?
- Khối lượng xác nhận/tháng và hậu quả khi hết quota?
- Ai xử lý giao dịch không khớp, chuyển thừa, đơn đã hủy hoặc thanh toán trùng?
- Có muốn Automation sau trạng thái Đã thanh toán (cảm ơn, chuẩn bị hàng, cộng điểm)?

## Luồng triển khai

1. Bật phương thức chuyển khoản trong cấu hình Mini App.
2. Kết nối đúng tài khoản ngân hàng trong CNV CDP theo quy trình đối tác; xác nhận cùng tài khoản nhận đã khai cho Mini App.
3. Mua gói/lượt phù hợp với quy mô tháng; test đơn thật/đơn kiểm tra trước khi truyền thông.
4. Theo dõi lịch sử giao dịch: đã khớp, chưa khớp, đơn đã thanh toán trước, đơn hủy/hoàn, hết quota, lỗi thử lại.
5. Dùng trigger Đơn hàng cập nhật + điều kiện Thanh toán = Đã thanh toán cho Automation tiếp theo; chạy thử trước khi mở rộng.

## Kiểm soát

Tiền đi thẳng vào tài khoản shop; hệ thống dùng thông báo biến động để khớp mã đơn trong nội dung chuyển khoản. Hết quota không làm khách mất khả năng chuyển khoản nhưng đơn có thể cần xác nhận thủ công. Xác minh trạng thái liên kết, hạn mức, loại tài khoản và ngân hàng hiện hành trước khi cam kết.

## Nguồn

- [Tự động xác nhận chuyển khoản](../../raw/documentation/ban-hang-tu-dong-xac-nhan-chuyen-khoan.md)
- [Quản lý đơn hàng](../../raw/documentation/ban-hang-don-hang.md)
