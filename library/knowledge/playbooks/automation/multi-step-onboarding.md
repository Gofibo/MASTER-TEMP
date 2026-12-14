---
use_case: automation.multi_step_onboarding
goal: Guide new customers through a multi-touch first week journey
source: ../../raw/case-studies/chien-dich-use-case.md#10-chuoi-onboarding-nhieu-buoc
---
# Chuỗi onboarding nhiều bước

## Khi nên đề xuất

Khách cần nhiều điểm chạm trong tuần đầu thay vì gửi toàn bộ nội dung trong một lần. Dùng khi có nội dung hữu ích theo giai đoạn và có thể dừng/đổi nhánh theo hành vi khách.

## Câu hỏi cần khám phá

- Mốc bắt đầu onboarding là tạo hồ sơ, đăng ký, cài Mini App hay hành động khác?
- Khách đã mua thì dừng toàn bộ hay chuyển sang hành trình sau mua?
- Nội dung từng ngày, kênh, giới hạn tần suất và giờ gửi được phê duyệt chưa?
- Voucher có hạn dùng không? Ngày nhắc có khớp hạn thực tế không?
- Đội ngũ sẽ quản lý người đang chờ trong luồng nếu phải sửa chiến dịch thế nào?

## Luồng tham khảo từ tài liệu

1. Trigger: khách hàng được thêm mới.
2. Phát voucher 10% hạn 7 ngày; gửi tin chào mừng có mã voucher.
3. Chờ 3 ngày; nếu số đơn hàng = 0, gửi nội dung giới thiệu sản phẩm bán chạy.
4. Chờ thêm 4 ngày; nếu số đơn hàng = 0, gửi nhắc voucher sắp hết hạn.

Các con số và nội dung là ví dụ nguồn. Chốt lại thời gian, ưu đãi và nội dung theo chiến lược khách hàng; xác minh cách đếm thời gian trong luồng thực tế.

## Kiểm soát và đo lường

- Đọc toàn bộ luồng thành câu và kiểm tra điều kiện mua hàng ở đúng thời điểm.
- Kiểm tra giới hạn tần suất khi khách đồng thời nằm trong các chiến dịch khác.
- Tránh sửa trực tiếp chiến dịch có khách đang chờ lâu; theo tài liệu, cân nhắc tạm dừng chiến dịch cũ và tạo bản mới.
- Đo tỷ lệ qua từng điểm chạm, chuyển đổi theo thời gian, hủy đăng ký/khiếu nại và tỷ lệ sử dụng voucher.

## Nguồn

- [Use case 10 — Chuỗi onboarding](../../raw/case-studies/chien-dich-use-case.md)
- [Hành động và lưu ý trì hoãn dài](../../raw/documentation/chien-dich-buoc-4-hanh-dong.md)
- [Kích hoạt, báo cáo và sửa chiến dịch](../../raw/documentation/chien-dich-buoc-5-kich-hoat.md)
