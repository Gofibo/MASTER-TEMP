# Zalo Mini App Solution Playbooks

Bộ playbook giúp AI Agent tư vấn cách dùng Zalo Mini App làm điểm chạm khách hàng, thu thập dữ liệu và kích hoạt dịch vụ. Chọn giải pháp theo độ phức tạp: mẫu Mini App cho nhu cầu phổ biến; CNV Studio cho trang chủ; Dynamic Action cho trang con/form; Vibe Code Studio cho trải nghiệm riêng khi được cấp quyền và đủ AI Credit.

## Danh mục use case

| Use case | Mục tiêu | Playbook |
|---|---|---|
| Chọn cách xây và ra mắt Mini App | Chọn đúng mẫu/công cụ và điều phối go-live | [choose-and-launch.md](choose-and-launch.md) |
| Thu lead, đăng ký và khảo sát | Thu dữ liệu có cấu trúc, chuyển tiếp sang Automation | [lead-and-survey-capture.md](lead-and-survey-capture.md) |
| Tạo trải nghiệm Loyalty/đổi quà | Giúp khách xem quyền lợi, điểm và đổi voucher trong Zalo | [loyalty-and-rewards.md](loyalty-and-rewards.md) |
| Theo dõi hành vi và cá nhân hóa | Nối lượt xem/tương tác với hồ sơ CDP khi nhận diện được khách | [tracking-and-personalization.md](tracking-and-personalization.md) |
| Xây dịch vụ/tác vụ riêng trong Mini App | Dùng Studio/Vibe Code cho luồng đặc thù, gắn với Data Hub/API | [custom-service-flow.md](custom-service-flow.md) |

## Hỏi trước khi đề xuất

- Khách muốn bán hàng, hiển thị nội dung/ưu đãi, thu lead, đăng ký sự kiện, khảo sát hay tra cứu dịch vụ?
- Đã có Mini App chưa? Ai sở hữu tài khoản/duyệt nội dung và ai phát hành phiên bản?
- Có cần thiết kế trang chủ, trang con, form, dữ liệu động hoặc API bên ngoài?
- Dữ liệu nào cần thu? Bảng Data Hub, cột, định danh khách và Automation tiếp theo đã có chưa?
- Tracking cần đo hành vi nào? Khách được identify bằng số điện thoại/email chưa?
- Yêu cầu xin đồng ý xử lý dữ liệu cá nhân, quyền OA, Zalo review, AI Credit và hạn mức lượt cài ra sao?

## Nguyên tắc tư vấn

- Đừng đề xuất Vibe Code Studio cho form/flow đơn giản đã phù hợp Dynamic Action hoặc mẫu có sẵn.
- Thiết kế dữ liệu và luồng trước giao diện; chạy thử trên Mini App trong Zalo và kiểm tra bản đã xuất bản.
- Phân biệt trang chủ CNV Studio với trang con Dynamic Action.
- Mini App không đồng nghĩa khách đã quan tâm OA; muốn gửi tin OA cần điểm chuyển đổi và quyền/kết nối phù hợp.
- Thu thập dữ liệu đúng mục đích, cấu hình thông báo đồng ý và đường dẫn quyền riêng tư theo chính sách doanh nghiệp.
- Xác minh trạng thái phát hành, quyền tài khoản, hạn mức và khả năng tích hợp trước khi cam kết tiến độ.

## Nguồn nền

- [Zalo Mini App](../../raw/documentation/ung-dung-zalo-mini-app.md)
- [CNV Studio](../../raw/documentation/ung-dung-mini-app-giao-dien.md)
- [Vibe Code Studio](../../raw/documentation/studio-tong-quan.md)
- [Dynamic Action](../../raw/documentation/chien-dich-dynamic-form.md)
- [Tracking Mini App](../../raw/documentation/khach-hang-tracking-zalo-mini-app.md)
- [Đồng ý dữ liệu cá nhân](../../raw/documentation/cai-dat-dong-y-dlcn.md)
