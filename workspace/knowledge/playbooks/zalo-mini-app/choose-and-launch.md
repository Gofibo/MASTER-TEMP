---
use_case: zalo_mini_app.choose_and_launch
goal: Select an implementation path and launch a Zalo Mini App
---
# Chọn cách xây và ra mắt Zalo Mini App

## Khi nên đề xuất

Khách muốn mở một điểm chạm trong Zalo để giới thiệu sản phẩm/dịch vụ, đặt hàng, tích điểm, đổi quà hoặc dẫn khách sang các luồng chăm sóc.

## Khám phá

- Mục tiêu chính, ngành, nhóm người dùng và hành động cần hoàn thành trong Mini App?
- Đã có Mini App ID/tài khoản Zalo và người chịu trách nhiệm phát hành/duyệt chưa?
- Có mẫu ngành phù hợp không? Phần nào cần tùy chỉnh vượt quá mẫu?
- Cần trang chủ, form/trang con, dữ liệu Data Hub hay tích hợp nguồn bên ngoài?
- Ai chịu trách nhiệm nội dung, hình ảnh, quyền xử lý dữ liệu cá nhân, OA và vận hành sau go-live?
- Hạn mức lượt cài/quyền tính năng, AI Credit (nếu dùng Vibe Code) và lịch Zalo xét duyệt?

## Chọn hướng triển khai

| Nhu cầu | Hướng khuyến nghị | Lưu ý |
|---|---|---|
| Nhu cầu phổ biến, có mẫu theo ngành | Kho giao diện Mini App | Chọn mẫu gần nhất rồi tùy chỉnh. |
| Thiết kế trang chủ Mini App | CNV Studio | Sửa bản nháp, xem trước trên điện thoại, xuất bản lại để khách thấy thay đổi. |
| Form, khảo sát, trang chương trình/trang con | Dynamic Action | Có thể mở từ nút Mini App, QR hoặc đường dẫn; cấu hình Data Hub khi cần lưu dữ liệu. |
| Trải nghiệm riêng như tra cứu bảo hành/check-in/tích tem | Vibe Code Studio | Xác minh quyền truy cập và AI Credit; chuẩn bị Data Hub/API trước khi tạo giao diện. |

## Kế hoạch go-live

1. Chốt sitemap/hành trình và hành động chính; chỉ dựng các trang cần cho use case đầu tiên.
2. Chuẩn bị nội dung, dữ liệu, cấu hình quyền riêng tư và điểm mời quan tâm OA nếu cần OA follow-up.
3. Dựng trên công cụ phù hợp; cấu hình liên kết và các thành phần dữ liệu.
4. Xem trước trên điện thoại thật; kiểm tra dữ liệu, nút, form, quyền và trạng thái nháp/xuất bản.
5. Thực hiện quy trình phát hành/review theo tài khoản Zalo của khách; xác minh thời gian duyệt bên ngoài trước khi cam kết ngày live.
6. Sau phát hành, theo dõi hành vi, lỗi và phản hồi; mọi chỉnh sửa Studio cần xuất bản lại để khách thấy.

## Kiểm soát

- Mini App dùng được trong Zalo không có nghĩa khách đã quan tâm OA hoặc có thể nhận tin OA.
- Xác minh chính sách đồng ý xử lý dữ liệu cá nhân, quyền rút đồng ý và nơi lưu các trường thu thập.
- Không hứa thời gian phê duyệt Zalo hoặc quyền tính năng của tenant nếu chưa xác minh.

## Nguồn

- [Tổng quan Zalo Mini App](../../raw/documentation/ung-dung-zalo-mini-app.md)
- [CNV Studio](../../raw/documentation/ung-dung-mini-app-giao-dien.md)
- [Dựng trang chủ](../../raw/documentation/ung-dung-mini-app-dung-trang-chu.md)
- [Xem trước bản nháp](../../raw/documentation/ung-dung-mini-app-xem-truoc.md)
- [Vibe Code Studio](../../raw/documentation/studio-tong-quan.md)
- [Dynamic Action](../../raw/documentation/chien-dich-dynamic-form.md)
- [Đồng ý dữ liệu cá nhân](../../raw/documentation/cai-dat-dong-y-dlcn.md)
