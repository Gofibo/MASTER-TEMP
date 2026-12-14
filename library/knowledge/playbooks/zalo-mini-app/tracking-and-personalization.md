---
use_case: zalo_mini_app.tracking_and_personalization
goal: Connect Mini App behavior to customer profiles and relevant journeys
---
# Theo dõi hành vi và cá nhân hóa

## Khi nên đề xuất

Khách muốn hiểu trang/nút nào được dùng và nối hành vi trong Mini App với Customer 360/Automation khi có thể nhận diện khách.

## Khám phá

- Khách cần đo lượt xem, nút nào, chuyển đổi nào, hành vi nào kích hoạt chăm sóc?
- Ai triển khai code Mini App, quản lý Data Hub/Tracking và có quyền phát hành?
- Có khóa định danh khách ổn định (số điện thoại/email) sau đăng nhập/chia sẻ thông tin không?
- Có website Tracking riêng cho Mini App, write key đúng môi trường và domain cho phép chưa?
- Dữ liệu nào được phép nhận, thời gian lưu và cơ chế xin đồng ý/rút đồng ý?

## Luồng giải pháp

1. Tạo website Tracking riêng cho Mini App; khai báo `https://h5.zdn.vn` trong domain được phép theo tài liệu.
2. Cài SDK Tracking trong code Mini App; kiểm tra chính sách domain phát hành và môi trường test/live.
3. Dùng page view tự động khi điều hướng; thiết lập click rule theo đường dẫn trong Mini App.
4. Gọi identify khi hệ thống biết khách là ai; gọi reset khi khách đăng xuất. Nếu không identify, dữ liệu vẫn là hành vi ẩn danh.
5. Kiểm tra dữ liệu đã nhận trong CDP, sau đó mới thiết kế Segment/Automation dựa trên event.

## Kiểm soát kỹ thuật

- Tài liệu crawl ghi SDK `@cnv-vn/track` bản `0.3.0-beta.25` trở lên; cần mở tài liệu hiện hành xác nhận phiên bản trước khi phát hành.
- Không gọi page view thủ công song song với autotrack khi điều hướng nếu không sẽ đếm trùng.
- Kiểm tra `origin_not_allowed`, quyền event, lỗi 401/429 và identify không khớp trên Zalo thật; localhost không mô phỏng đầy đủ hành vi Zalo.
- Web Push không khả dụng trong Zalo Mini App theo tài liệu Tracking; chọn kênh khác nếu cần nhắc chủ động.

## KPI

Lượt mở/phiên, page views, click theo rule, tỷ lệ khách được identify, tỉ lệ đi từ màn hình tới hành động mục tiêu và số khách đủ điều kiện đi vào hành trình tiếp theo. Chỉ báo cáo các chỉ số thực sự được cấu hình đo.

## Nguồn

- [Tracking Mini App](../../raw/documentation/khach-hang-tracking-zalo-mini-app.md)
- [Tracking tổng quan](../../raw/documentation/khach-hang-tracking.md)
- [Tracking code tích hợp](../../raw/documentation/khach-hang-tracking-code-tich-hop.md)
- [Zalo Mini App](../../raw/documentation/ung-dung-zalo-mini-app.md)
- [Đồng ý dữ liệu cá nhân](../../raw/documentation/cai-dat-dong-y-dlcn.md)
