---
use_case: loyalty.reward_catalogue
goal: Offer third-party gifts and operate reward redemption
---
# Mở rộng kho quà và vận hành đổi thưởng

## Khi nên đề xuất

Khách muốn mở rộng danh mục phần thưởng hoặc giao việc cung cấp voucher số cho nhà cung cấp như Got It, UrBox hay Reward Network theo tài liệu.

## Khám phá

- Khách muốn quà vật lý, voucher số hay ưu đãi đối tác? Ai chịu trách nhiệm fulfillment?
- Nhà cung cấp nào có hợp đồng/tài khoản hoạt động? API key, campaign code hoặc thông tin kết nối đã sẵn sàng chưa?
- Tỷ lệ điểm quy đổi, tồn quà, thời hạn, phí và cách đối soát được thống nhất thế nào?
- Khách đổi ở Mini App hay kênh khác? Cách nhận voucher: trong ví, email hay Automation/ZNS?
- Ai xử lý lỗi đổi quà, hoàn/huỷ, mã hết hạn và khiếu nại?

## Luồng triển khai

1. Xác nhận nhà cung cấp và quyền kết nối; cấu hình thông tin theo đúng tài liệu/đơn vị cung cấp.
2. Thiết lập tỷ lệ đổi điểm ↔ giá trị. Đây có thể là cấu hình chung áp cho nhiều nhà cung cấp; xác minh tác động chéo trước khi sửa.
3. Chọn quà/danh mục/brand, kiểm tra kho và hiển thị.
4. Cấu hình cách gửi voucher sau khi đổi; bật ít nhất một phương thức phù hợp và chạy thử end-to-end.
5. Lập quy trình kiểm tra lịch sử đổi, tồn kho, tỷ lệ sử dụng và đối soát nhà cung cấp.

## KPI và kiểm soát

- Lượt đổi, điểm sử dụng, tỷ lệ sử dụng quà/voucher, giá trị và chi phí.
- Theo dõi quà sắp hết/hết kho, mã chưa dùng, quà ế và các giao dịch cần đối soát.
- Xác nhận gói dịch vụ, trạng thái kết nối và giới hạn từng nhà cung cấp; với Reward Network, gói hết hạn có thể làm kết nối tự ngắt.

## Nguồn

- [Kho quà và đối soát](../../raw/documentation/loyalty-kho-qua.md)
- [Mạng lưới: lấy ưu đãi về kho](../../raw/documentation/loyalty-mang-luoi-lay-qua.md)
- [Khách đổi quà trên Mini App](../../raw/documentation/loyalty-mang-luoi-khach-doi.md)
