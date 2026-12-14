---
use_case: facebook_messenger.comment_moderation
goal: Triage negative, spam or sensitive comments and protect customer information
---
# Điều phối bình luận tiêu cực/spam

## Khi nên đề xuất

Fanpage có nhiều bình luận cần phân loại nhanh: spam, nội dung tiêu cực cần hỗ trợ hoặc bình luận vô tình để lộ số điện thoại/thông tin riêng.

## Khám phá

- Loại nội dung nào được xem là spam/tiêu cực/nhạy cảm? Ai duyệt bộ từ khóa?
- Trường hợp nào được ẩn tự động, trường hợp nào chỉ trả lời công khai hoặc chuyển người thật?
- Ai nhận nhánh hỗ trợ và có SLA xử lý khiếu nại?
- Page đã cấp quyền bình luận đầy đủ và có kịch bản chồng phạm vi không?

## Luồng đề xuất

1. Trigger bình luận với phạm vi và từ khóa rõ; rà soát thường xuyên danh sách từ khóa.
2. Với bình luận chứa thông tin riêng hoặc spam có độ tin cậy cao, Ẩn bình luận trước.
3. Dùng một private reply phù hợp để mời khách tiếp tục trao đổi; nếu cần hội thoại nhiều lượt, yêu cầu khách chủ động nhắn lại theo hướng dẫn đã kiểm chứng với CNV.
4. Với phản hồi tiêu cực không chắc chắn, không tự động ẩn chỉ dựa vào cảm xúc từ khóa; chuyển người thật hoặc dùng phản hồi an toàn đã duyệt.

## Kiểm soát và đo lường

- Test từ khóa và phạm vi bằng tài khoản cá nhân; quản trị viên Page bình luận thử có thể bị bỏ qua.
- Theo dõi bình luận nhận, được ẩn/trả lời/nhắn riêng, thời gian xử lý và khiếu nại bị bỏ sót.
- Xác minh quyền Meta cho từng hành động. Một private reply mỗi bình luận/giới hạn 7 ngày theo tài liệu; tránh nhiều node nhắn riêng trong cùng đường xử lý.
- Không ẩn mọi bình luận tiêu cực theo từ khóa rộng; giữ cơ chế rà soát của nhân viên cho trường hợp ngoại lệ.

## Nguồn

- [Kịch bản bình luận](../../raw/case-studies/facebook-kich-ban-binh-luan.md)
- [Kết nối Fanpage và quyền](../../raw/documentation/facebook-ket-noi-fanpage.md)
- [Xử lý sự cố Facebook](../../raw/documentation/facebook-xu-ly-su-co.md)
