# Facebook Messenger Solution Playbooks

Bộ playbook hướng dẫn AI Agent tư vấn kết nối Fanpage, trả lời Messenger, thu lead, xử lý bình luận và dùng AI có kiểm soát. Mỗi đề xuất cần xác nhận quyền Page, trạng thái kết nối/webhook, cửa sổ nhắn tin của Meta và điều kiện gói/quyền CNV CDP.

## Use cases

| Use case | Mục tiêu | Playbook |
|---|---|---|
| Chào khách và định tuyến từ khoá/QR | Trả lời kịp thời, chia luồng theo nhu cầu/nguồn | [welcome-and-routing.md](welcome-and-routing.md) |
| Thu số điện thoại và nối hồ sơ | Biến hội thoại thành lead có thể chăm sóc đa kênh | [lead-capture-from-messenger.md](lead-capture-from-messenger.md) |
| Tư vấn khách từ quảng cáo Click-to-Messenger | Phân loại nhu cầu và gợi ý đúng sản phẩm | [click-to-messenger-sales.md](click-to-messenger-sales.md) |
| Kéo bình luận vào Messenger | Phản hồi bình luận và mời khách tiếp tục trong inbox | [comment-to-messenger.md](comment-to-messenger.md) |
| Trợ lý AI tư vấn bán hàng | Trả lời câu hỏi mở theo kiến thức cửa hàng, có handoff | [ai-sales-assistant.md](ai-sales-assistant.md) |
| Điều phối bình luận tiêu cực/spam | Ẩn hoặc phản hồi bình luận phù hợp, chuyển hỗ trợ riêng | [comment-moderation.md](comment-moderation.md) |

## Điều kiện nền phải kiểm tra

- Fanpage được kết nối đúng cửa hàng, Page đang Hoạt động, webhook Đã đăng ký và token đủ quyền gửi/đọc theo use case.
- Người kết nối có vai trò quản trị Page; người dùng trong CNV CDP có quyền quản lý kênh; tài liệu CNV ghi yêu cầu gói Starter trở lên.
- Mỗi Page chỉ nên có một kịch bản trả lời mặc định; kiểm tra tranh chấp điểm vào/từ khóa/mã ref trước khi kích hoạt.
- Xác minh cửa sổ nhắn tin, giới hạn private reply và quyền Meta tại thời điểm triển khai. CNV CDP có thể áp dụng giới hạn chặt hơn khả năng nền tảng Meta.
- Thu thập số/email cần mục đích rõ ràng; chỉ nối hồ sơ theo phương thức đã xác minh và được khách đồng ý.
- AI chỉ được trả lời bằng dữ liệu sản phẩm/chính sách đã được cửa hàng xác nhận; phải có cách chuyển cho nhân viên hoặc phản hồi cố định khi AI lỗi.

## Quy tắc tư vấn cho Agent

1. Làm rõ kênh khách đi vào: từ khóa, tin mặc định, nút Bắt đầu, m.me/QR, quảng cáo hay bình luận.
2. Xác định hành động mong muốn: trả lời, gửi sản phẩm, lấy thông tin, nối hồ sơ, chuyển nhân viên hay moderation.
3. Kiểm tra điểm vào có bị kịch bản khác chiếm và đường nhắn tin còn trong thời hạn.
4. Đề xuất một luồng nhỏ có thể đo được; kiểm thử bằng tài khoản cá nhân, không phải tư cách Page.
5. Khi khác biệt giữa chính sách Meta và khả năng CNV CDP, ghi rõ cần xác nhận trong tenant/hỗ trợ CNV trước khi cam kết.

## Quy tắc nền tảng quan trọng

- Tài liệu CNV mô tả cửa sổ tiêu chuẩn 24 giờ sau tương tác Messenger; tin sau trì hoãn vượt cửa sổ có thể thất bại.
- Tài liệu CNV mô tả private reply cho bình luận là một tin trong 7 ngày; không trì hoãn quá lâu và không gửi lặp cho cùng bình luận.
- Có khác biệt cần xác nhận: [tài liệu CNV về kịch bản bình luận](../../raw/case-studies/facebook-kich-ban-binh-luan.md) nói không dùng node Gửi tin Messenger/Hỏi và chờ trả lời trực tiếp sau trigger bình luận; [tài liệu Meta hiện hành](https://developers.facebook.com/docs/messenger-platform/send-messages/#limits) ghi bình luận có thể mở cửa sổ 24 giờ và private reply gửi trong 7 ngày. Vì vậy Agent phải theo giới hạn triển khai của CNV CDP cho tới khi CNV xác nhận khả năng đã thay đổi.

## Nguồn nền

- [Tổng quan Facebook](../../raw/documentation/facebook-tong-quan.md)
- [Kết nối Fanpage](../../raw/documentation/facebook-ket-noi-fanpage.md)
- [Kịch bản Messenger](../../raw/case-studies/facebook-kich-ban-messenger.md)
- [Gửi tin Messenger](../../raw/documentation/facebook-gui-tin-messenger.md)
- [Hỏi và chờ trả lời](../../raw/documentation/facebook-hoi-va-cho-tra-loi.md)
- [Kịch bản bình luận](../../raw/case-studies/facebook-kich-ban-binh-luan.md)
- [Ví dụ kịch bản](../../raw/case-studies/facebook-vi-du-kich-ban.md)
- [Tư vấn tự do bằng AI](../../raw/documentation/facebook-tu-van-bang-ai.md)
- [Xử lý sự cố](../../raw/documentation/facebook-xu-ly-su-co.md)
