---
use_case: affiliate.recruit_and_manage_members
goal: Recruit qualified affiliates and keep the referral network healthy
---
# Tuyển và quản lý cộng tác viên

## Khi nên đề xuất

Khách cần mở mạng lưới giới thiệu, kiểm soát ai được lập tuyến, giảm đăng ký rác hoặc xử lý thành viên không hoạt động/vi phạm.

## Khám phá

- Ai được tự khởi tạo mạng lưới; có cần điều kiện theo đơn hàng, chi tiêu, hạng hoặc điểm?
- Duyệt tự động hay thủ công? Ai xử lý đơn chờ mỗi ngày?
- Hạng có giới hạn số người tuyến dưới? Cần quản lý theo vai trò đại lý/CTV/nhà phân phối?
- Tuyến trên được nhìn dữ liệu nào của tuyến dưới? Có dữ liệu cá nhân/đối tác cạnh tranh cần giới hạn?
- Khi thành viên vi phạm, tạm ngưng cá nhân hay cả nhánh; có cho chuyển tuyến/rời mạng không?

## Luồng triển khai

1. Chọn điều kiện khởi tạo/đăng ký theo chất lượng CTV cần có.
2. Chọn chế độ duyệt riêng theo từng mạng lưới; nếu thủ công, chỉ định SLA xử lý đơn chờ.
3. Đặt tên tầng theo vai trò kinh doanh; thiết lập hạng và giới hạn tuyến dưới.
4. Cấu hình quyền theo dõi mạng lưới ở mức cần thiết.
5. Thiết lập quy trình kiểm tra số điện thoại trùng, người giới thiệu còn hoạt động và tỷ lệ đơn thành công theo CTV.
6. Xác nhận các thao tác quản trị thành viên và tác động của tạm ngưng lên tuyến dưới trước khi sử dụng.

## KPI và tín hiệu chất lượng

Đơn đăng ký mới/chờ duyệt/từ chối, thời gian duyệt, kích hoạt, phân bố F1/F2…, doanh thu cá nhân so với tuyến dưới, tỷ lệ đơn thành công trên tổng đơn và số thành viên tạm ngưng.

## Ranh giới

Số tầng, nhóm hoa hồng, quyền thay đổi mạng lưới, quyền nâng cao và điều kiện tham gia nâng cao phụ thuộc gói. Xác minh gói trong tenant; không cam kết điều kiện chỉ dựa trên ví dụ tài liệu.

## Nguồn

- [Quản lý thành viên](../../raw/documentation/affiliate-thanh-vien.md)
- [Cài đặt mạng lưới](../../raw/documentation/affiliate-mang-luoi.md)
- [Tổng quan Affiliate](../../raw/documentation/affiliate-tong-quan.md)
