---
use_case: affiliate.payout_and_reconciliation
goal: Reconcile eligible commissions and pay affiliate withdrawal requests accurately
---
# Đối soát và chi trả hoa hồng

## Khi nên đề xuất

Khách có hoa hồng phát sinh và cần lịch chốt/rút, quản lý công nợ, chuyển khoản và xử lý giao dịch thất bại.

## Khám phá

- Điều kiện hoa hồng đủ chốt: giao hàng, thanh toán, thời gian chờ đối soát?
- Tần suất CTV yêu cầu rút và kỳ doanh nghiệp tạo lệnh đối soát?
- Ngưỡng rút tối thiểu/tối đa, quy trình chi trả bằng file hay cập nhật thủ công?
- Ai duyệt tài khoản nhận; cách xác minh lần rút đầu và xử lý sai thông tin?
- Đơn hoàn/hủy được rà trước thời điểm nào; ai xử lý giao dịch thất bại kỳ sau?

## Quy trình tham khảo

1. Chốt thời gian chờ đối soát và rà đơn hủy/hoàn trước khi hoa hồng được chốt.
2. Thiết lập ngưỡng và chu kỳ yêu cầu rút; nếu tự động tạo yêu cầu rút và lệnh đối soát, đồng bộ chu kỳ để gom yêu cầu đúng kỳ.
3. Mở lệnh đối soát mới nhất, rà số liệu, xuất danh sách giao dịch, chuyển tiền và nhập kết quả bằng file của đúng lệnh hoặc cập nhật từng giao dịch.
4. Kiểm tra lỗi khớp số tiền/tên/số tài khoản/ngân hàng; sửa nguyên nhân trước kỳ sau.
5. Với lần rút đầu của CTV, cân nhắc chuyển khoản nhỏ để xác minh thông tin tài khoản.

## Kiểm soát

- Chỉ lệnh đối soát mới nhất thao tác được; lệnh cũ tra cứu.
- Giao dịch Thành công đã trừ công nợ; sửa/hoàn lại cần thao tác hủy giao dịch có log.
- Giữ số tài khoản ở dạng chữ trong Excel để không mất số 0 đầu.
- Giao dịch thất bại có thể lặp sang kỳ sau nếu nguyên nhân không được xử lý.
- Không ghi nhận chuyển khoản đã hoàn tất cho đến khi kết quả được xác minh từ hệ thống/ngân hàng.

## KPI

Số dư công nợ cuối kỳ, hoa hồng chờ đối soát, thời gian từ yêu cầu rút tới chi trả, tỷ lệ giao dịch thành công/thất bại và khoản tồn kỳ sau.

## Nguồn

- [Đối soát và chi trả](../../raw/documentation/affiliate-doi-soat.md)
- [Tổng quan công nợ](../../raw/documentation/affiliate-tong-quan.md)
- [Cài đặt đối soát](../../raw/documentation/affiliate-mang-luoi.md)
