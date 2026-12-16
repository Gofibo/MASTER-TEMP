# Master Layout

Khung chung của mọi proposal: Header, menu, Footer, logo CNV và logo khách. Không chứa nội dung của section nào.
Phần HTML của khung nằm ở `index.html` ngoài gốc repo. Mẫu thiết kế: `design/master-layout/`.

## Hình thức (visual)

| Muốn xem hoặc sửa | Mở file |
|---|---|
| Màu, bo góc, đổ bóng, kích thước chung | `tokens.css` |
| Phông chữ | `visual/fonts.css` |
| Header: logo CNV, logo khách | `visual/header.css` |
| Thanh tab và menu điện thoại | `visual/menu.css` |
| Footer. Tên và Zalo tư vấn viên viết trong `index.html` | `visual/footer.css` |
| Vùng nội dung, section đang phóng to | `visual/content.css` |
| Quy tắc nền chung | `visual/base.css` |

Trong mỗi file, phần cho máy tính nằm trên, phần cho máy tính bảng và điện thoại nằm cuối.

## Tính năng

| File | Việc |
|---|---|
| `master.js` | Chạy ở trang chính: logo khách, tab, chuyển section, ghim khung khi phóng to |
| `section.js` | Builder gắn vào từng section khi thêm vào proposal: điền số thứ tự, tên, logo; báo chiều cao; mở hộp phóng to |

Proposal chạy khi nhấp đúp `index.html` từ ổ đĩa. Trình duyệt khi đó không cho tải dữ liệu bằng `fetch`, không chạy `type="module"` và không cho khung đọc nội dung section. Vì vậy dữ liệu nhúng sẵn trong trang (`window.CNV_PROPOSAL`), truyền sang section qua tên khung, và hai bên báo tin bằng `postMessage`. Giữ nguyên cách này khi sửa.
