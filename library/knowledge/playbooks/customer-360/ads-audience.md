---
use_case: customer_360.ads_audience
goal: Sync eligible customer segments to advertising audiences
---
# Kích hoạt tệp khách thành Ads Audience

## Khi nên đề xuất

Khách muốn dùng dữ liệu khách hàng/segment cho nền tảng quảng cáo hoặc cập nhật tệp theo thay đổi thành viên.

## Khám phá

- Mục tiêu audience: tái tiếp thị, loại trừ người đã mua, hay phân tích tệp tương tự?
- Segment nào, định danh nào (email/số điện thoại) và độ bao phủ dự kiến?
- Nền tảng quảng cáo, tài khoản/business, người quản lý quyền và chính sách sử dụng dữ liệu?
- Đồng bộ một lần hay tự động; cần xử lý người rời segment/paused/errors ra sao?

## Kiểm soát dữ liệu và quy trình

1. Kiểm tra cơ sở pháp lý/đồng ý phù hợp trước khi chia sẻ dữ liệu cá nhân với bên quảng cáo.
2. Chuẩn hóa email/số điện thoại và đánh giá tỷ lệ nhận diện; dữ liệu thiếu hoặc không có tài khoản quảng cáo sẽ làm giảm tỷ lệ khớp.
3. Tạo audience từ segment, chọn nền tảng/tài khoản và chế độ đồng bộ.
4. Theo dõi trạng thái kết nối, lỗi quyền/điều khoản và phễu số thành viên được gửi/khớp.
5. Xác minh hành vi khi đồng bộ thủ công/tự động, nhất là quy tắc thêm/gỡ thành viên; không giả định audience luôn tự khớp segment sau khi lỗi.

## Ranh giới

Nền tảng, gói, số audience và giới hạn đồng bộ thay đổi theo cấu hình. Tài liệu nêu dữ liệu Meta/Google/TikTok được băm trước khi gửi; một số file xuất Zalo chứa số điện thoại gốc. Không dùng việc băm làm lý do bỏ qua nghĩa vụ thông báo/đồng ý.

## Nguồn

- [Ads Audience & kết nối quảng cáo](../../raw/documentation/khach-hang-ads-audience.md)
- [Đồng ý dữ liệu cá nhân](../../raw/documentation/cai-dat-dong-y-dlcn.md)
