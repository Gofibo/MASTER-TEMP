---
use_case: automation.welcome_new_customer
goal: Encourage a first order from a new customer
source: ../../raw/case-studies/chien-dich-use-case.md#1-chao-mung-khach-hang-moi
---
# Chào mừng khách hàng mới

## Khi nên đề xuất

Khách muốn chào mừng khách vừa tạo hồ sơ và khuyến khích đơn hàng đầu tiên. Không đề xuất phát ưu đãi đại trà nếu chưa thống nhất ngân sách, điều kiện áp dụng và khả năng nhận tin.

## Câu hỏi cần khám phá

- Sự kiện tạo khách mới phát sinh từ đâu? Có thể trùng hồ sơ hoặc cập nhật lặp không?
- Dữ liệu số đơn hàng có sẵn và cập nhật đủ nhanh để kiểm tra sau khi chờ không?
- Ai đủ điều kiện nhận voucher, giá trị/hạn dùng, ngân sách và điều kiện áp dụng là gì?
- Kênh gửi nào được kết nối? Tệp khách có trường định danh nhận tin tương ứng không?
- KPI là đơn đầu tiên, doanh thu, sử dụng voucher hay tỷ lệ nhận tin?

## Luồng tham khảo

| Bước | Cấu hình tham khảo |
|---|---|
| Trigger | Khách hàng được thêm mới; trường bắt buộc theo dữ liệu dùng để cá nhân hóa/gửi tin. Nguồn minh họa yêu cầu tên khách. |
| Trì hoãn | 1 giờ trong ví dụ nguồn để khách có thời gian tự mua. Chốt lại khoảng chờ với khách hàng. |
| Điều kiện | Số đơn hàng = 0 tại thời điểm kiểm tra. |
| Ưu đãi | Phát voucher cá nhân đủ điều kiện. Ví dụ nguồn dùng voucher 10%; đây không phải khuyến nghị mức giảm mặc định. |
| Hành động | Gửi tin chăm sóc qua Follow OA, truyền tên và mã voucher đã phát ở bước trước. |

## Kiểm soát và đo lường

- Kiểm tra khách đã mua trong thời gian chờ được loại khỏi nhánh ưu đãi.
- Kiểm thử mã voucher cá nhân, hạn dùng, điều kiện áp dụng, biến tên/mã và khả năng nhận tin.
- Theo dõi số khách vào luồng, qua điều kiện, được phát voucher, nhận tin và phát sinh đơn đầu tiên; phân biệt sụt giảm dự kiến ở điều kiện với lỗi hành động.
- Ước lượng chi phí ưu đãi và Token theo quy mô trước khi bật.

## Nguồn

- [Use case 1 — Chào mừng khách mới](../../raw/case-studies/chien-dich-use-case.md)
- [Cấu hình Trigger](../../raw/documentation/chien-dich-buoc-2-trigger.md)
- [Cấu hình Hành động](../../raw/documentation/chien-dich-buoc-4-hanh-dong.md)
