---
use_case: data_hub.custom_data_model
goal: Structure custom business records for operations and automation
---
# Model dữ liệu nghiệp vụ tùy biến

## Khi nên đề xuất

Khách cần quản lý loại hồ sơ không có sẵn như lịch hẹn, phiếu bảo hành, khảo sát, ứng viên hoặc bảng trung gian nhận dữ liệu ngoài.

## Khám phá

- Một dòng đại diện cho một sự kiện/hồ sơ nào? Khi nào tạo, cập nhật, đóng hoặc lưu trữ?
- Cột nào nối với khách hàng (ID khách/số điện thoại) và có chuẩn hóa không?
- Cột nào cần lọc/tính toán (ngày giờ, tiền, số, trạng thái)?
- Ai tạo/sửa dữ liệu và hành động nào cần Automation sau đó?

## Thiết kế

1. Viết định nghĩa bảng một câu (“mỗi dòng là một lịch hẹn…”).
2. Thiết kế ID/key nối khách, trạng thái, timestamps và các trường nghiệp vụ.
3. Chọn kiểu cột đúng: số tiền là số, ngày hẹn là ngày giờ, trạng thái là danh sách chọn; tránh lưu giá trị cần so sánh dưới dạng văn bản.
4. Chọn cách nạp: nhập tay, file, Dynamic Action, Automation, connector hoặc API/Webhook.
5. Kiểm thử vài dòng đại diện, điều kiện lọc và luồng đọc/ghi trước khi đưa dữ liệu lớn vào.

## Rủi ro và tiêu chí hoàn tất

Kiểu cột sai hoặc thiếu khóa nối sẽ làm bảng khó lọc và thành “ốc đảo”. Xác nhận dữ liệu đến đúng cột, hồ sơ khách nối đúng và quyền truy cập phù hợp.

## Nguồn

- [Tạo & quản lý bảng](../../raw/documentation/data-hub-tao-bang.md)
- [Data Hub overview](../../raw/documentation/data-hub-tong-quan.md)
