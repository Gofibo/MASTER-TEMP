---
use_case: data_hub.sync_and_source_of_truth
goal: Synchronize customer and order data from operational systems into CNV CDP
---
# Đồng bộ dữ liệu và xác định nguồn chuẩn

## Khi nên đề xuất

Khách muốn dữ liệu khách hàng/đơn hàng từ POS, ecommerce hoặc CRM chảy vào CDP để tạo hồ sơ và kích hoạt chăm sóc.

## Khám phá

- Hệ thống nguồn, chi nhánh, đối tượng dữ liệu và phạm vi lịch sử cần đồng bộ?
- Hệ thống nào là nguồn chuẩn cho từng trường? Một chiều hay hai chiều?
- Định danh khách, format số điện thoại, quy tắc gộp trùng và xử lý xóa?
- Tần suất mong muốn, lượng dữ liệu, phí đồng bộ và người quản lý quyền kết nối?

## Luồng triển khai

1. Dọn dữ liệu nguồn và thống nhất định dạng định danh.
2. Kết nối đúng tài khoản/hệ thống; nhiều chi nhánh có thể cần kết nối riêng, đặt tên dễ nhận diện.
3. Chọn loại dữ liệu, chiều và lịch đồng bộ trong Cấu hình đồng bộ.
4. Chạy thử; so tổng bản ghi, vài hồ sơ/đơn, trùng lặp và trường trọng yếu.
5. Theo dõi trạng thái, Traffic, Chi phí và lỗi; đưa kiểm tra kết nối vào lịch vận hành.

## Ranh giới

“Đã kết nối” chỉ mở quyền truy cập, chưa chắc dữ liệu đã được đồng bộ. Đồng bộ hai chiều cần quy tắc thắng khi cùng bản ghi bị sửa ở hai nơi. Token/permission hết hạn có thể làm dữ liệu ngừng về.

## Nguồn

- [Data Hub connect & sync](../../raw/documentation/data-hub-ket-noi-dong-bo.md)
- [Connector](../../raw/documentation/ung-dung-connector.md)
