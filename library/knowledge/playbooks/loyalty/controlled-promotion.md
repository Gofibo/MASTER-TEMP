---
use_case: loyalty.controlled_promotion
goal: Issue targeted vouchers while controlling promotion cost
---
# Phát ưu đãi có kiểm soát ngân sách

## Khi nên đề xuất

Khách cần ưu đãi cho nhóm cụ thể hoặc một chiến dịch trong thời hạn, đồng thời cần giới hạn chi phí và đối soát mức sử dụng.

## Khám phá

- Mục tiêu, nhóm khách, kênh đổi và điều kiện đủ chuẩn là gì?
- Loại ưu đãi: phần trăm, số tiền cố định, quà hay miễn phí vận chuyển?
- Đơn tối thiểu/sản phẩm/hạng áp dụng, ngày hiệu lực và hạn voucher?
- Ngân sách tối đa theo tổng lượt, số lượt mỗi khách và chu kỳ ngày/tuần/tháng?
- Dùng mã riêng cho từng người hay mã dùng chung? Hệ thống nào chịu trách nhiệm phát/đánh dấu mã?

## Luồng giải pháp

1. Tạo **ưu đãi** mô tả quyền lợi, điều kiện, thương hiệu/danh mục và ngày hiệu lực.
2. Tạo **mã khuyến mãi** để kích hoạt ưu đãi; tổ chức thành **chương trình khuyến mãi** nếu cần quản lý nhiều ưu đãi theo thời hạn.
3. Đặt hạn mức trước khi phát: tổng số mã, số lượt mỗi khách và/hoặc giới hạn theo thời gian.
4. Nhắm đúng khách bằng Segment/điều kiện; nếu Automation phát mã riêng, dùng node ưu đãi và tham chiếu kết quả mã trong tin.
5. Theo dõi mã đã phát/đã dùng, doanh thu có mã và chi phí ưu đãi; điều chỉnh chương trình sau khi đọc số liệu.

## KPI và vận hành

- Tỷ lệ sử dụng = số mã đã dùng / số mã đã phát.
- Doanh thu đơn dùng mã và chi phí ưu đãi; đọc cùng điều kiện áp dụng để tránh nhầm doanh thu gộp với tác động gia tăng.
- Theo dõi tồn/hạn mức và thời gian hiệu lực; chiến dịch tự động không nên chạy khi chưa đặt giới hạn.
- Mã chưa dùng có thể xuất danh sách để phân tích hoặc nhắc, theo [Promotion Operations](promotion-operations.md).

## Ranh giới xác minh

Không tự chọn mức giảm, thời hạn hoặc ngân sách. Xác nhận giá trị ưu đãi có lợi nhuận, sản phẩm/kênh áp dụng và cách cửa hàng nhận mã trước khi đề xuất kích hoạt.

## Nguồn

- [Ưu đãi và danh mục](../../raw/documentation/loyalty-uu-dai.md)
- [Mã và chương trình khuyến mãi](../../raw/documentation/loyalty-khuyen-mai.md)
- [Automation: 10 use case](../../raw/case-studies/chien-dich-use-case.md)
