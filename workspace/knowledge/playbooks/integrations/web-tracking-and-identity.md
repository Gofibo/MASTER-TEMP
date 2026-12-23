---
use_case: integrations.web_tracking
goal: Capture web behavior and connect it to customer profiles
---
# Tracking website và nối định danh

## Khi nên đề xuất

Khách muốn xem nguồn/đường đi trước mua, đo hành vi web, tạo segment theo sự kiện hoặc kích hoạt Automation dựa trên lượt xem/click.

## Khám phá

- Website/domain, môi trường test/live, ai triển khai SDK và quyền quản trị?
- Hành vi nào cần đo, có click rule/event plan và UTM convention chưa?
- Khi nào nhận diện khách (đăng nhập/để lại số/email); định danh dùng làm khóa nối?
- Mục đích xử lý/đồng ý, quyền truy cập và retention của sự kiện?

## Luồng

1. Tạo cấu hình website riêng cho domain/môi trường.
2. Cài SDK/đoạn mã và khai báo event/domain đúng.
3. Gọi identify khi biết khách là ai; giữ ẩn danh nếu chưa đủ căn cứ nối.
4. Test lượt xem/click và identify trên môi trường thật; kiểm tra dữ liệu vào Tracking/Customer 360.
5. Dùng sự kiện đã xác minh cho Segment/Automation; theo dõi lượt sự kiện và hạn mức.

## Guardrails

Không dùng số/email sai chuẩn hoặc gộp hồ sơ theo suy đoán. Xác minh thông báo đồng ý xử lý dữ liệu cá nhân và hạn mức sự kiện trước khi mở rộng tracking.

## Nguồn

- [Tracking overview](../../raw/documentation/khach-hang-tracking.md)
- [Tracking integration code](../../raw/documentation/khach-hang-tracking-code-tich-hop.md)
- [Identify chưa khớp](../../raw/documentation/khach-hang-tracking-identify-chua-khop.md)
- [Privacy consent](../../raw/documentation/cai-dat-dong-y-dlcn.md)
