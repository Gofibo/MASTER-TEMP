---
use_case: facebook_messenger.click_to_messenger_sales
goal: Qualify ad-originated conversations and present relevant products
---
# Tư vấn khách từ quảng cáo Click-to-Messenger

## Khi nên đề xuất

Khách chạy quảng cáo đưa người xem vào Messenger và muốn hỏi nhu cầu, giới thiệu sản phẩm phù hợp, thu lead hoặc chuyển nhân viên tư vấn.

## Khám phá

- Mỗi quảng cáo đại diện cho sản phẩm/đối tượng/ưu đãi nào? Có ID quảng cáo từ Ads Manager không?
- Cần phân loại nhu cầu bằng quick reply, từ khóa hay hỏi đáp?
- Danh mục/giá/tồn kho có dữ liệu cập nhật để hiển thị không?
- Điểm cuối là mở trang đặt hàng, gọi điện, để lại số hay chuyển nhân viên?
- Có kịch bản Messenger khác đang nhận cùng quảng cáo hoặc trả lời mặc định không?

## Luồng đề xuất

1. Mỗi quảng cáo có hành trình khác nhau thì tạo kịch bản riêng, lọc bằng ID quảng cáo.
2. Chào khách và dùng quick reply để phân loại nhu cầu; mỗi lựa chọn mở một nhánh nội dung tương ứng.
3. Gửi thẻ/bộ sưu tập sản phẩm kèm link HTTPS tới trang chi tiết/đặt hàng.
4. Nếu khách chọn tư vấn/đặt hàng, dùng Hỏi và chờ trả lời số điện thoại với nút có sẵn; tiếp tục bằng node CDP/nhân viên.
5. Nếu quảng cáo được tạo bằng Ads Manager thông thường, ưu tiên ID quảng cáo; không mặc định có mã ref.

## Đo lường và tối ưu

- Theo ID quảng cáo: lượt hội thoại, tỷ lệ chọn nhu cầu, lượt mở link, lead hợp lệ và kết quả bán hàng.
- Đọc số liệu theo điểm vào; thay đổi một yếu tố tại một thời điểm khi tối ưu nội dung.
- Kiểm tra giới hạn nội dung/nút và khả năng truy cập link; tin có nút có giới hạn ký tự chặt hơn.

## Nguồn

- [Kịch bản Messenger và quảng cáo](../../raw/case-studies/facebook-kich-ban-messenger.md)
- [Gửi tin Messenger](../../raw/documentation/facebook-gui-tin-messenger.md)
- [Hỏi và chờ trả lời](../../raw/documentation/facebook-hoi-va-cho-tra-loi.md)
- [Ví dụ Click-to-Messenger](../../raw/case-studies/facebook-vi-du-kich-ban.md)
