---
use_case: integrations.external_connectors
goal: Connect operational systems and verify reliable data flow
---
# Tích hợp POS/ecommerce/CRM

## Khi nên đề xuất

Khách có dữ liệu bán hàng/khách hàng nằm ở phần mềm khác và cần dùng trong CDP mà không nhập thủ công.

## Khám phá

- Hệ thống và phiên bản, tài khoản quản trị, chi nhánh, dữ liệu cần kéo/đẩy?
- Cần lịch sử hay chỉ dữ liệu mới; tần suất và khối lượng?
- Quy tắc định danh/gộp khách, nguồn chuẩn cho từng trường và quy trình sửa lỗi?
- Connector sẵn có hay cần API/custom integration? Ngân sách/chi phí đồng bộ?

## Luồng

1. Kiểm kê hệ thống, dọn dữ liệu nguồn và chuẩn hóa khóa khách.
2. Kết nối bằng tài khoản đủ quyền và đặt tên theo hệ thống/chi nhánh.
3. Cấu hình loại dữ liệu, chiều và tần suất; ưu tiên một chiều từ hệ thống vận hành nếu đó là nguồn chuẩn.
4. Chạy initial sync; đối chiếu số bản ghi/trường/trùng lặp.
5. Theo dõi trạng thái, token/quyền, Traffic và Chi phí; lập lịch kiểm tra định kỳ.

## Nguồn

- [Connector](../../raw/documentation/ung-dung-connector.md)
- [Kết nối và đồng bộ](../../raw/documentation/data-hub-ket-noi-dong-bo.md)
- [Tham chiếu API](../../raw/api/khach-hang-tracking-api-loyalty-tham-chieu.md)
