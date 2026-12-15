# Section 01 · Tổng quan

Tổng quan là một **module riêng** (`overview`), làm theo cùng cách với luồng Loyalty: một file hướng dẫn cho AI, một khung khóa cứng, và Builder kiểm tra khi nhập (duyệt 2026-12-15).

> **Làm trang Tổng quan cho khách thì chỉ dùng file [HUONG_DAN_THIET_KE_TONG_QUAN.md](../templates/modules/overview/HUONG_DAN_THIET_KE_TONG_QUAN.md).** File đó tự đủ: quy chuẩn visual, quy chuẩn code, khung, trang mẫu và điều kiện nhập. Trang này chỉ ghi quyết định và cách module vận hành.

## Cấu trúc đã duyệt

Trang gồm **4 phần dàn dọc**, đúng thứ tự và đúng tên ở mọi proposal.

| Phần | Nhãn nhỏ | Vị trí ghép (`data-slot`) |
| --- | --- | --- |
| **Hero** | ĐỀ XUẤT GIẢI PHÁP DÀNH CHO | `customer-name` (Builder tự điền), `hero-title`, `hero-description`, `hero-image` |
| **Hiện trạng** | BỐI CẢNH | `current-state` |
| **Mục tiêu** | ĐÍCH ĐẾN | `goals` |
| **Giải pháp đề xuất** | HƯỚNG ĐI | `proposed-solution` |

Nút **Trải Nghiệm Giải Pháp** mở tab Mô phỏng Zalo Mini App, tự ẩn khi proposal không có tab này. Thanh điều hướng, logo và chân trang thuộc [Master Layout](MASTER_LAYOUT_GUIDELINE.md).

## Phần hình thức bắt buộc giữ

Project Owner đã duyệt các chi tiết sau. Khi sửa khung, **không được bỏ**.

| Chi tiết | Ở đâu |
| --- | --- |
| Nền lưới caro 56px, quầng sáng hồng và tím | Hero, Giải pháp đề xuất |
| Cụm từ khóa trong H1 chuyển màu hồng sang tím (thẻ `<em>`) | Hero |
| Hai hình tam giác và nét lượn sóng, nhấp nhô nhẹ | Hero |
| Nút số tròn 1, 2, 3 màu đỏ chuyển tím | Trên tiêu đề ba phần |
| Đường nét đứt chạy liên tục | Nối xuống từng nút số và nối giữa các thẻ |
| Nội dung hiện dần từ dưới lên khi cuộn tới | Toàn trang |

Hero chia 55:45 trên máy tính; điện thoại đặt nội dung trên ảnh. Khoảng cách trên dưới mỗi phần 96/64/48px, tiêu đề phần 40/32/28px (máy tính/máy tính bảng/điện thoại). Chuyển động tắt khi thiết bị bật chế độ giảm chuyển động và khi in.

## Các file của module

| File | Vai trò |
| --- | --- |
| `templates/modules/overview/HUONG_DAN_THIET_KE_TONG_QUAN.md` | File duy nhất đưa cho AI |
| `templates/modules/overview/overview-base.css`, `overview-base.js` | Khung chuẩn. Builder luôn thay bằng bản này khi nhập |
| `library/sections/overview/` | Trang mẫu, là bản đối chiếu khung |
| `proposal-builder/overview-rules.cjs` | Kiểm tra điều kiện nhập, trả về đủ lỗi một lần |
| `design/s01-overview/S01Overview.dc.html` | Bản xem thiết kế, dùng chung khung với trang mẫu |

**Sửa khung thì sửa đủ:** hai file khung trong `templates/`, bản chép trong `library/sections/overview/`, đoạn nhúng trong file hướng dẫn. `node --test tools/` báo lỗi nếu các bản lệch nhau.

## Nhập vào Builder

1. **+ Import Library**, chọn thư mục. Builder tự nhận ra loại **Tổng quan**.
2. Nhập tên khách. Trang được lưu ở `library/sections/<tên không dấu>/`, trạng thái bản nháp.
3. Đánh dấu trang mới ở mục Sections. Nó tự thay trang Tổng quan đang chọn và giữ nguyên vị trí tab.

Module dùng khóa `section:overview`, tiền tố CSS `.overview__*`, các unit `hero-cta` và `block:<id>`. [Quy ước module](MASTER_TEMPLATE_DATA_STRUCTURE.md)
