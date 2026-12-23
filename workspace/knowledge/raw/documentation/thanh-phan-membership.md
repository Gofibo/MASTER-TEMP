---
title: "Membership"
source_url: https://docs.cnvcdp.com/thanh-phan/membership
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Membership

# Membership

## Trang này để làm gì

Membership hiển thị khung hạng thành viên của khách : số điện thoại của khách và dãy các hạng, đánh dấu hạng khách đang ở. Bảng cấu hình của thành phần này có tiêu đề Bảng xếp hạng thành viên .

- Dùng được ở: CNV Studio, Dynamic Action

- Nhóm trong thư viện: Nâng cao

- Đặt ở: trong một [Block](/thanh-phan/block)

- Cần có trước: hạng thành viên đã cài ở [Loyalty](/loyalty/hang-diem)

Đường dẫn: [mở màn hình thiết kế](/thiet-ke-trang/man-hinh#mo) → tab Layout → chọn dòng Membership trên danh sách thành phần.

## Cấu hình

| Nhóm | Mục | Ý nghĩa | Mặc định |
| --- | --- | --- | --- |
| Style | Nền | Màu: tô một màu nền cho khung. Hình ảnh: dùng ảnh làm nền, kèm ba ô Background-position, Background-size, Background-repeat như [nền của Block](/thanh-phan/block#style) | Màu #3461FF |
Nội dung trong khung (số điện thoại, tên các hạng) lấy tự động từ tài khoản của khách và từ cài đặt hạng thành viên, không sửa ở đây.

## Trên Mini App

- Thành phần chỉ hiện với khách đã đăng nhập (đã chia sẻ số điện thoại). Khách chưa đăng nhập không thấy khung này.

- Trên khung điện thoại của màn hình thiết kế, thành phần hiện dữ liệu mẫu.

## Lưu ý

Muốn khách chưa đăng nhập thấy một lời mời thay cho khung trống, đặt bên cạnh một Block có [điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi#khach-hang) Trạng thái - Là - Chưa đăng nhập .

## Liên quan

- [Card Hạng thành viên](/thanh-phan/card-hang-thanh-vien) · [Thông tin user](/thanh-phan/thong-tin-user)

- [Hạng thành viên & Điểm thưởng](/loyalty/hang-diem)
