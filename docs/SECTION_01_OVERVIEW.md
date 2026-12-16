# Section 01 · Tổng quan

**Quyết định 2026-12-16:** Tổng quan đổi thành **trang tự do**, cùng luật nhập với CRM/CDP/POS. Bỏ khung cố định và 7 vị trí ghép bắt buộc của bản trước.

> **Làm trang Tổng quan cho khách thì chỉ dùng file [HUONG_DAN_THIET_KE_TONG_QUAN.md](../templates/modules/overview/HUONG_DAN_THIET_KE_TONG_QUAN.md).** File đó tự đủ: mục tiêu, gợi ý nội dung, màu/chữ mặc định và điều kiện nhập. Trang này chỉ ghi quyết định và cách module vận hành.

## Vì sao đổi

Khung cố định + 7 slot (bản 1.0) ép mọi khách hàng vào đúng một bố cục, không linh hoạt theo nội dung tư vấn đã duyệt cho từng khách, trong khi các section khác (CRM/CDP/POS) đã là trang tự do từ trước. Đổi Tổng quan sang cùng cách làm cho đồng bộ và dễ tùy biến hơn.

## Luật nhập hiện tại

Tổng quan dùng chung luật kỹ thuật với CRM/CDP/POS (`proposal-builder/import-library.cjs`, hàm `checkSection`): 1 file `index.html` đầy đủ, có chỗ điền số thứ tự (`data-section-number` hoặc chữ "eyebrow"), không script kiểu module/`fetch`/`XMLHttpRequest`, không đọc trang cha. Chi tiết: [MINIAPP_UPLOAD_SPEC.md](MINIAPP_UPLOAD_SPEC.md) là ví dụ cho MINIAPP; luật riêng cho Tổng quan nằm trong file hướng dẫn thiết kế ở trên.

Tổng quan vẫn khác các section khác ở hai điểm vận hành (không phải luật nhập):
- Luôn là section đầu tiên của mọi proposal, không tắt được (`proposals.cjs`: `fail('Proposal luôn cần trang Tổng quan.')`).
- Khi thêm vào proposal, trang mới **tự thay** trang Tổng quan đang dùng, không cộng thêm.

## Khung mặc định của hệ thống

`SEC-OVERVIEW-001` — khung chuẩn **bản 1.0** cũ (khung cố định + 7 slot, file `01-overview.html` + `overview-base.css/js` trong `library/sections/overview/`) — vẫn được giữ lại làm trang Tổng quan mặc định và ví dụ tham khảo. Module này được Builder bảo vệ, không nhập đè được (`checkPackage` từ chối, phải nhập thành module mới nếu muốn thay nội dung). Module Tổng quan mới nhập vào không cần và không bị bắt theo cấu trúc của khung này.

## Các file liên quan

| File | Vai trò |
| --- | --- |
| `templates/modules/overview/HUONG_DAN_THIET_KE_TONG_QUAN.md` | File duy nhất đưa cho AI khi làm trang Tổng quan mới |
| `library/sections/overview/` | Khung mặc định `SEC-OVERVIEW-001` (bản 1.0 cũ), không phải khuôn bắt buộc cho module mới |
| `proposal-builder/import-library.cjs` (`checkSection`) | Luật nhập dùng chung cho Tổng quan/CRM/CDP/POS |
| `design/s01-overview/S01Overview.dc.html` | Bản xem thiết kế của khung mặc định |

## Nhập vào Builder

1. **+ Nhập module**, chọn loại **Tổng quan**, chọn thư mục. Builder tự kiểm theo luật ở trên.
2. Nhập tên khách, mô tả, thẻ rồi lưu. Builder tự cấp mã `SEC-OVERVIEW-<số>`, trạng thái Nháp.
3. Đánh dấu trang mới ở mục Sections. Nó tự thay trang Tổng quan đang chọn và giữ nguyên vị trí tab.
