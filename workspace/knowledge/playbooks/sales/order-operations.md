---
use_case: sales.order_operations
goal: Improve order visibility, fulfillment handoffs and post-order communication
---
# Vận hành vòng đời đơn hàng

## Khi nên đề xuất

Khách cần giảm đơn sót/nhầm, chuẩn hóa khâu xác nhận–đóng gói–giao hàng hoặc gửi thông báo đúng trạng thái.

## Khám phá

- Nguồn đơn, trạng thái hiện có, ai xử lý từng bước và SLA?
- Trạng thái thanh toán, đơn hàng và vận chuyển có được phân biệt trong quy trình?
- Giao nhận tự lấy/giao tận nơi, đơn vị vận chuyển và luồng trả hàng/hoàn tiền?
- Sản phẩm/biến thể/danh mục/topping có đồng bộ chính xác không?
- Khách nhận thông báo ở kênh nào, và trạng thái nào tạo sự kiện gửi?

## Luồng đề xuất

1. Chuẩn hóa trạng thái và chủ sở hữu bước xử lý; dùng danh sách Chưa hoàn thành như hàng đợi việc mỗi ngày.
2. Theo dõi riêng ba trục: trạng thái đơn, thanh toán, vận chuyển; đặt điều kiện Automation trên đúng trục.
3. Kết nối/đối chiếu sản phẩm và fulfillment; xử lý ngoại lệ giao thất bại, hủy/hoàn.
4. Tạo thông báo xác nhận/đã giao hoặc hậu mãi dựa trên trạng thái đã kiểm thử.
5. Theo dõi thời gian xử lý, đơn tồn, đơn hoàn và lỗi đồng bộ.

## Nguồn

- [Quản lý đơn hàng](../../raw/documentation/ban-hang-don-hang.md)
- [Vận chuyển](../../raw/documentation/ban-hang-van-chuyen.md)
- [Sản phẩm & danh mục](../../raw/documentation/ban-hang-san-pham.md)
- [Automation: use cases](../../raw/case-studies/chien-dich-use-case.md)
