---
title: "Quan tâm OA"
source_url: https://docs.cnvcdp.com/thanh-phan/quan-tam-oa
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Quan tâm OA

# Quan tâm OA

## Trang này để làm gì

Quan tâm OA hiển thị một khung mời khách quan tâm Zalo OA của bạn: tên OA, một câu kêu gọi và nút Quan tâm . Khách đã quan tâm OA thì không thấy khung này nữa.

- Dùng được ở: CNV Studio, Dynamic Action

- Nhóm trong thư viện: Tương tác

- Đặt ở: trong một [Block](/thanh-phan/block)

- Cần có trước: Mini App đã liên kết với một Zalo OA

Đường dẫn: [mở màn hình thiết kế](/thiet-ke-trang/man-hinh#mo) → tab Layout → chọn dòng Quan tâm OA trên danh sách thành phần.

## Cấu hình

| Nhóm | Mục | Ý nghĩa | Mặc định |
| --- | --- | --- | --- |
| Kích thước hiển thị | 100%, Trong lề, Tùy chỉnh | Khung rộng hết màn hình, thụt vào theo lề trang, hoặc tự đặt Padding và Margin - giống [Block](/thanh-phan/block#kich-thuoc) | 100% |
| | Padding, Margin | Khoảng đệm bên trong và khoảng cách bên ngoài khung | - |
| Dữ liệu | Text kêu gọi | Câu mời khách quan tâm | Quan tâm Zalo OA để nhận các thông tin mới nhất |
| | Text button | Chữ trên nút | Quan tâm |
| Style | Nền | Màu hoặc Hình ảnh cho nền khung | Màu #FFFFFF |
| | Màu text button, Màu nền button | Màu chữ và màu nền của nút | #FFFFFF trên #3E97FF |
| | Màu text kêu gọi | Màu câu kêu gọi | #3F4254 |
| | Màu text tên OA | Màu tên OA | #181C32 |
| | Màu line, Màu viền | Màu đường kẻ ngăn và màu viền khung | #F1F1F2 |
Tên và ảnh đại diện của OA lấy tự động từ OA đã liên kết với Mini App, không sửa ở đây.

## Trên Mini App

- Khung chỉ hiện với khách chưa quan tâm OA . Khách bấm nút, Zalo hỏi xác nhận; khách đồng ý thì khung biến mất.

- Khách đã quan tâm OA từ trước không thấy khung.

## Lưu ý

- Muốn mời quan tâm OA khi khách bấm một nút bất kỳ (không phải khung có sẵn này) thì dùng liên kết Hành động → Quan tâm OA - xem [Hành động](/thiet-ke-trang/hanh-dong).

- Muốn bắt buộc quan tâm OA trước khi vào một Dynamic Action thì bật ở Yêu cầu quyền - xem [Cài đặt và kích hoạt](/chien-dich/dynamic-action/kich-hoat).

## Liên quan

- [Zalo OA](/ung-dung/zalo-oa)

- [Hành động](/thiet-ke-trang/hanh-dong)
