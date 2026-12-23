---
use_case: facebook_messenger.welcome_and_routing
goal: Respond to new conversations and route customers by intent or source
---
# Chào khách và định tuyến từ khóa/QR

## Khi nên đề xuất

Khách muốn trả lời ngoài giờ, giới thiệu lựa chọn ban đầu hoặc tách nhu cầu như hỏi giá, đặt hàng, bảo hành, tư vấn.

## Khám phá

- Những câu hỏi phổ biến và từ khóa khách thường dùng (có dấu/không dấu) là gì?
- Khách đi vào từ Bắt đầu, menu, QR tại cửa hàng, link m.me, quảng cáo hay nhắn tự nhiên?
- Nội dung nào có thể tự động trả lời, nội dung nào phải chuyển nhân viên?
- Giờ hoạt động, hotline, bảng giá/link đặt hàng nào đã được duyệt và cập nhật ở đâu?
- Có bao nhiêu kịch bản đang chạy trên Page; ai chịu trách nhiệm quản lý điểm vào/từ khóa?

## Luồng đề xuất

1. Kết nối Page và cấu hình lời chào/nút Bắt đầu/menu phù hợp.
2. Tạo một kịch bản trả lời mặc định cho tin không khớp từ khóa.
3. Tạo kịch bản từ khóa cho nhu cầu có nội dung/CTA riêng; chọn kiểu khớp Chứa từ khóa khi khách thường viết cả câu.
4. Tạo mã ref riêng cho QR/link m.me theo chiến dịch hoặc vị trí; dùng điều kiện theo nguồn/mã ref để đo và rẽ nhánh.
5. Khi cần tư vấn tiếp, dùng nút/quick reply để vào nhánh hỏi đáp hoặc mời nhân viên xử lý.

Không tạo hai kịch bản mặc định trên cùng Page. Kiểm tra cảnh báo tranh chấp; từ khóa được xét trước câu trả lời mặc định.

## Đo lường và kiểm soát

- Lượt vào theo từ khóa/mã ref/QR, tỷ lệ phản hồi, lượt bấm link/quick reply và số lead chuyển tiếp.
- Kiểm tra chính tả từ khóa, biến cá nhân hóa và URL trước khi kích hoạt.
- Tin sau trì hoãn phải nằm trong cửa sổ nhắn tin hiện hành; khi cần nhắc sau lâu hơn, đề xuất kênh khác chỉ khi có sự đồng ý và dữ liệu phù hợp.

## Nguồn

- [Kịch bản Messenger](../../raw/case-studies/facebook-kich-ban-messenger.md)
- [Cấu hình Messenger](../../raw/documentation/facebook-cau-hinh-messenger.md)
- [Ví dụ trả lời mặc định và bảng giá](../../raw/case-studies/facebook-vi-du-kich-ban.md)
- [Xử lý sự cố Facebook](../../raw/documentation/facebook-xu-ly-su-co.md)
