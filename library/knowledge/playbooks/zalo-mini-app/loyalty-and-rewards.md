---
use_case: zalo_mini_app.loyalty_and_rewards
goal: Let members browse benefits and redeem eligible rewards in Zalo
---
# Tạo trải nghiệm Loyalty và đổi quà trong Mini App

## Khi nên đề xuất

Khách muốn khách xem ưu đãi/điểm/hạng hoặc đổi voucher/quà trong Mini App thay vì phải cài app riêng.

## Khám phá

- Mini App đã có trang Loyalty/ưu đãi và menu điều hướng phù hợp chưa?
- Quà của shop, nhà cung cấp hay Reward Network? Nguồn nào đang kết nối và có tồn kho?
- Quy tắc điểm, số điểm đổi, giới hạn mỗi khách, hạn dùng và điều kiện voucher?
- Khách cần xác thực thông tin gì? Kênh sử dụng voucher là tại cửa hàng hay Mini App/online?
- Cách gửi voucher sau đổi, xử lý trạng thái đã dùng và hỗ trợ khi khách gặp lỗi?
- Mini App cần cập nhật phiên bản hoặc Zalo duyệt trước khi hiển thị tính năng không?

## Luồng triển khai tham khảo

1. Xác nhận chương trình Loyalty, tỷ lệ đổi điểm và danh mục/quà đã cấu hình.
2. Nếu dùng quà Reward Network, tham gia mạng lưới, lấy quà, kết nối Reward Network trong Kho quà và xác minh gói còn hiệu lực.
3. Kiểm tra Mini App được CNV cập nhật phiên bản có trải nghiệm đổi quà, điều hướng menu tới trang Ưu đãi và hoàn thành Zalo review nếu cần.
4. Chạy thử xem danh mục → đọc mô tả/điều kiện/kênh → đổi → xem mã/QR/hạn dùng → dùng hoặc đánh dấu đã dùng theo kênh.
5. Thiết lập phương thức gửi voucher phù hợp; voucher cũng có thể hiển thị trong ví khách theo tài liệu.

## Điểm cần giải thích cho khách cuối

- Điều kiện và kênh sử dụng là của doanh nghiệp góp ưu đãi, không nhất thiết là nơi khách đang đổi điểm.
- Voucher mạng lưới gắn với số điện thoại tài khoản Zalo; khách chưa xác thực số điện thoại cần hoàn tất xác thực trước khi đổi.
- Phân biệt chạm giới hạn mỗi khách với hết tồn quà; hướng dẫn khách xem mục Ưu đãi của tôi/lịch sử điểm.

## Đo lường và xử lý

Theo dõi lượt xem/đổi, điểm đã dùng, tỷ lệ sử dụng voucher, quà hết mã/ẩn, lỗi không hiện quà, phương thức gửi mã và khiếu nại theo kênh. Xác minh tình trạng đồng bộ kho/kết nối trước khi đề xuất sửa tỷ lệ điểm.

## Nguồn

- [Zalo Mini App](../../raw/documentation/ung-dung-zalo-mini-app.md)
- [Khách đổi quà trên Mini App](../../raw/documentation/loyalty-mang-luoi-khach-doi.md)
- [Kết nối Reward Network](../../raw/documentation/loyalty-mang-luoi-lay-qua.md)
- [Kho quà](../../raw/documentation/loyalty-kho-qua.md)
- [Loyalty playbook: thiết kế chương trình](../loyalty/loyalty-program-design.md)
