# Master Layout

Khung chung của mọi proposal: Header, menu, Footer, logo CNV và logo khách. Không chứa nội dung của section nào.
Phần HTML của khung nằm ở `index.html` ngoài gốc repo. Mẫu thiết kế: `design/master-layout/`.

## Hình thức (visual)

| Muốn xem hoặc sửa | Mở file |
|---|---|
| Màu, bo góc, đổ bóng, kích thước chung | `tokens.css` |
| Phông chữ | `visual/fonts.css` |
| Header: logo CNV, logo khách, nút Xuất PDF | `visual/header.css` |
| Thanh tab và menu điện thoại | `visual/menu.css` |
| Footer | `visual/footer.css` |
| Vùng nội dung, thông báo | `visual/content.css` |
| Bản in, PDF | `visual/print.css` |
| Quy tắc nền chung | `visual/base.css` |

Trong mỗi file, phần cho máy tính nằm trên, phần cho máy tính bảng và điện thoại nằm cuối.

## Tính năng (features)

| Việc | File |
|---|---|
| Đọc dữ liệu proposal và bật các phần | `features/start.js` |
| Logo khách, bóng mờ khi cuộn | `features/header.js` |
| Tạo tab, mở và đóng menu | `features/menu.js` |
| Tên và Zalo tư vấn viên | `features/footer.js` |
| Tạo logo hoặc tên khách | `features/customer.js` |
| Hiện section, chuyển tab | `features/sections.js` |
| Điền số thứ tự, tên, logo khách vào section | `features/section-slots.js` |
| Xuất PDF | `features/pdf.js` |
| Thông báo | `features/notice.js` |

Muốn xem trang chạy thật thì mở qua Proposal Builder. Nhấp đúp vào `index.html` sẽ không hiện nội dung.
