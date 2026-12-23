---
use_case: facebook_messenger.comment_to_messenger
goal: Respond to relevant post comments and invite the commenter to continue in Messenger
---
# Kéo bình luận vào Messenger

## Khi nên đề xuất

Khách có bài quảng cáo/bài bán hàng nhận nhiều bình luận hỏi giá hoặc đăng ký và muốn phản hồi nhanh, sau đó tiếp tục tư vấn trong inbox.

## Khám phá

- Bài viết cụ thể hay mọi bài? Có ID bài cũ hơn danh sách gần đây?
- Từ khóa nào xác định nhu cầu; có cần nhận cả bình luận trả lời bình luận khác không?
- Bình luận nào cần trả lời công khai, nhắn riêng hay ẩn để bảo vệ thông tin cá nhân?
- Kịch bản nào khác đang nhắm các bài đó/Page này?
- Ai trực xử lý sau khi khách vào Messenger?

## Luồng đề xuất

1. Dùng trigger Khách bình luận bài viết; ưu tiên phạm vi bài cụ thể và từ khóa rõ.
2. Có thể Thích → Trả lời bình luận công khai bằng vài mẫu luân phiên → Nhắn riêng người bình luận mời khách nhắn từ khóa/đi tới link.
3. Khi khách nhắn lại, để kịch bản Messenger từ khóa/mặc định tiếp quản cho hội thoại nhiều lượt, thu lead hoặc tư vấn.
4. Chỉ một kịch bản private reply cho mỗi bình luận; không đặt trì hoãn dài trước hành động này.

## Ranh giới nền tảng cần xác nhận

- Tài liệu CNV ghi một private reply cho mỗi bình luận trong 7 ngày và mô tả không dùng node Gửi tin Messenger/Hỏi và chờ trả lời trực tiếp sau trigger bình luận.
- Tài liệu Meta hiện hành ghi comment có thể mở cửa sổ nhắn tin tiêu chuẩn 24 giờ, đồng thời private reply có thể gửi một tin trong 7 ngày. Khả năng Meta không chứng minh CNV CDP đã hỗ trợ gửi nhiều tin/đối thoại trực tiếp từ trigger bình luận.
- Do đó, thiết kế an toàn theo tài liệu CNV: gửi private reply để mời khách chủ động nhắn từ khóa; chỉ dùng luồng khác nếu CNV xác nhận rõ trong tenant.
- Kịch bản bài cụ thể và kịch bản mọi bài có thể tranh chấp; hệ thống có thể chặn kích hoạt nếu phạm vi chồng nhau.

## KPI và kiểm tra

Lượt bình luận đủ điều kiện, số được thích/trả lời/nhắn riêng, tỷ lệ khách chủ động nhắn lại và lead/đơn theo bài. Test bằng tài khoản Facebook cá nhân, không bình luận bằng tư cách Page.

## Nguồn

- [Kịch bản bình luận CNV](../../raw/case-studies/facebook-kich-ban-binh-luan.md)
- [Ví dụ săn khách từ bình luận quảng cáo](../../raw/case-studies/facebook-vi-du-kich-ban.md)
- [Xử lý sự cố Facebook](../../raw/documentation/facebook-xu-ly-su-co.md)
- [Meta Messenger messaging limits](https://developers.facebook.com/docs/messenger-platform/send-messages/#limits)
