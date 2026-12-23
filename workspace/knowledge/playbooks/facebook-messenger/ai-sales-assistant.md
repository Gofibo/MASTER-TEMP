---
use_case: facebook_messenger.ai_sales_assistant
goal: Answer open-ended product questions with grounded information and human escalation
---
# Trợ lý AI tư vấn bán hàng

## Khi nên đề xuất

Khách thường hỏi nhiều kiểu về sản phẩm, giá, giao hàng/chính sách và muốn trả lời tự động khi không thể dự đoán mọi từ khóa.

## Khám phá

- Danh sách sản phẩm/giá/chính sách nào đã được người có thẩm quyền xác nhận và cập nhật?
- Câu hỏi nào AI được phép trả lời; câu nào bắt buộc chuyển nhân viên?
- Có AI Credit đủ cho lượng tin dự kiến? Ai giám sát câu trả lời và cập nhật kiến thức?
- AI cần nhớ hội thoại nhiều lượt không? Nếu có, cách lưu/ngữ cảnh đã được thiết kế chưa?
- Từ khóa/CTA nào giúp khách yêu cầu nhân viên hoặc để lại số?

## Luồng đề xuất

1. Kết nối Fanpage và tạo một kịch bản AI nhận tin mặc định; tạo kịch bản từ khóa riêng cho đăng ký/gặp nhân viên để từ khóa cụ thể được ưu tiên.
2. Cung cấp prompt gồm vai trò, dữ liệu chính thức về sản phẩm/giá/chính sách, giới hạn trả lời và cách xử lý câu hỏi chưa biết.
3. Chèn nội dung tin mới nhất vào node AI, gửi field văn bản AI trả về bằng node Gửi tin Messenger.
4. Tạo nhánh khi AI lỗi (ví dụ hết AI Credit) bằng câu trả lời cố định, đồng thời hướng dẫn khách gặp nhân viên.
5. Dùng node Hỏi và chờ trả lời cho việc thu số/email; AI tự do không thay thế việc kiểm tra định dạng và nối hồ sơ.

## Guardrails

- Không để AI tự bịa giá, tình trạng tồn kho, ưu đãi, pháp lý hoặc chính sách. Chỉ đưa thông tin được chủ shop xác nhận.
- Theo tài liệu, mỗi tin khách là một lượt AI riêng và model không nhớ tin trước; đừng hứa hội thoại có ngữ cảnh nếu chưa lưu/truyền dữ liệu đó.
- Chọn cách handoff; nhân viên có thể tắt bot trong hội thoại. Xác nhận quy trình ai nhận và trong thời gian nào.
- Tin vẫn chịu cửa sổ Messenger; câu trả lời tự động tức thời phù hợp hơn trì hoãn dài.
- Theo dõi AI Credit theo số lượt; test câu hỏi đúng, thiếu dữ kiện, lạc đề, yêu cầu người thật và prompt injection trước khi mở rộng.

## KPI

Tỷ lệ trả lời, tỷ lệ chuyển nhân viên, câu hỏi chưa giải quyết, tỷ lệ lead/đơn và chi phí AI Credit trên hội thoại. Dùng đánh giá mẫu hội thoại để phát hiện sai lệch, không chỉ dựa số lượng tin gửi.

## Nguồn

- [Tư vấn tự do bằng AI](../../raw/documentation/facebook-tu-van-bang-ai.md)
- [Hành động AI nâng cao](../../raw/documentation/chien-dich-hanh-dong-ai-nang-cao.md)
- [Kịch bản mẫu Facebook](../../raw/case-studies/facebook-vi-du-kich-ban.md)
