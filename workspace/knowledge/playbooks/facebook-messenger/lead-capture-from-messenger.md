---
use_case: facebook_messenger.lead_capture
goal: Collect a usable phone number and link a Facebook contact to a CDP profile
---
# Thu số điện thoại và nối hồ sơ khách

## Khi nên đề xuất

Khách cần gọi tư vấn, gửi báo giá/ưu đãi hoặc muốn nối hội thoại Messenger với hồ sơ CDP để chăm sóc đa kênh.

## Khám phá

- Cần thu số điện thoại, email hay nhu cầu trước? Vì sao cần từng trường?
- Khách đến từ QR tại quầy, quảng cáo, từ khóa hay hội thoại tự nhiên?
- Có ưu đãi nào đã được duyệt; điều kiện, hạn mức và ngân sách là gì?
- Nếu số nhập chưa có hồ sơ thì tạo hồ sơ mới hay chỉ lưu lead?
- Có thể dùng Zalo/ZNS sau này không, và khách đã đồng ý nhận liên hệ ở kênh đó chưa?

## Luồng đề xuất

1. Trigger theo từ khóa, mã ref/QR hoặc CTA đã chọn.
2. Gửi tin giải thích lý do xin số và cách doanh nghiệp sẽ dùng thông tin.
3. Node Hỏi và chờ trả lời chọn kiểu Số điện thoại, bật nút số điện thoại có sẵn của Facebook, thiết lập số lần hỏi lại/thời gian chờ.
4. Mặc định chỉ nối hồ sơ khi khách bấm nút số đã xác minh. Số khách tự gõ có thể sai hoặc thuộc người khác; chỉ bật nối theo số gõ tay khi doanh nghiệp chấp nhận rủi ro.
5. Nếu đủ điều kiện, gắn thẻ/tặng ưu đãi hoặc chuyển cho nhân viên. Dùng nhánh hết giờ để phản hồi phù hợp.

## Kiểm soát dữ liệu

- Xác định có tạo hồ sơ mới khi chưa tìm thấy số hay không; nếu không, nhánh CDP có thể không tìm thấy khách.
- Hạn chế trường thu thập, thông báo mục đích và quản lý quyền truy cập số điện thoại.
- Test cả số đã có hồ sơ, khách mới, bấm số xác thực, tự gõ và hết thời gian chờ.
- Khi gửi ZNS/điểm/ưu đãi ở bước sau, kiểm tra quyền, trạng thái khách và kết quả node; không giả định mọi số đều liên kết Zalo.

## KPI

Tỷ lệ khách trả lời hợp lệ, tỷ lệ nối hồ sơ, tỷ lệ hồ sơ tạo mới, tỷ lệ chuyển tiếp cho nhân viên và kết quả kinh doanh theo nguồn QR/từ khóa.

## Nguồn

- [Hỏi và chờ trả lời](../../raw/documentation/facebook-hoi-va-cho-tra-loi.md)
- [Use case QR tại quầy](../../raw/case-studies/facebook-vi-du-kich-ban.md)
- [Khách Facebook và số liệu](../../raw/documentation/facebook-khach-va-so-lieu.md)
- [Đồng ý dữ liệu cá nhân](../../raw/documentation/cai-dat-dong-y-dlcn.md)
