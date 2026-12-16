# Proposal Builder v2 — luồng tính năng

Chốt với người dùng ngày 2026-12-16 (quyết định 22–32 trong `ROADMAP.md`). Code ở `proposal-builder/`. Đọc trước: `CLAUDE.md`, `docs/06_TECHNICAL_SPEC.md`, `design/`.

## 1. Module

| Loại | Gồm | Cách nhập |
|---|---|---|
| **Section** | Tổng quan | Nội dung do AI soạn, khung khóa |
| | Mini App | `demo.js` + `client.css`, Builder tự ghép vào khung chuẩn |
| | CRM, CDP, POS | Trang HTML theo file hướng dẫn của loại đó |
| | Báo giá | Khung cố định. Tích hạng mục trong Builder, giá lấy từ `library/pricing/` |
| | Tiến độ | Khung cố định. Điền trạng thái trong Builder |
| | Loyalty | Khung cố định có sẵn, không nhập. Chứa các luồng |
| **Element** | Luồng Loyalty (thuộc section Loyalty) | Thư mục luồng theo file hướng dẫn |

- **Tổng quan bắt buộc**, mỗi proposal một trang. Các section khác bật tắt tùy khách.
- Không giới hạn số section, được dùng nhiều section cùng loại (ví dụ hai trang CRM). Riêng Loyalty chỉ có một khung, chứa bao nhiêu luồng cũng được.
- POS và Tiến độ là section tùy chọn, bản chuẩn nhập vào thư viện sau. Không chặn việc làm Builder.
- Không phân biệt module dùng chung hay riêng khách. Bỏ trường `scope` và `customer`.

## 2. Mã module

Dạng mã: `<SEC hoặc ELE>-<LOẠI>-<số thứ tự 3 chữ số>` (quyết định 31).

| Module | Mã đầu tiên |
|---|---|
| Tổng quan | `SEC-OVERVIEW-001` |
| Mini App | `SEC-MINIAPP-001` (bản mẫu đã gỡ); H2B Global dùng `SEC-MINIAPP-002` |
| Loyalty (khung) | `SEC-LOYALTY-001` |
| POS | `SEC-POS-001` |
| CDP | `SEC-CDP-001` |
| CRM | `SEC-CRM-001` |
| Báo giá | `SEC-QUOTE-001` |
| Tiến độ | `SEC-PROGRESS-001` |
| Luồng Loyalty | `ELE-FLOW-001` |

- Máy tự cấp số kế tiếp trong từng loại, người dùng không gõ.
- Mã đã cấp không đổi, không dùng lại, kể cả khi module đã lưu trữ.
- Đổi tên, mô tả, thẻ thì mã giữ nguyên. Cập nhật bản mới chỉ tăng phiên bản.
- Mã không chứa tên khách, ngành hay tính năng. Những thông tin đó nằm ở tên và thẻ.
- **Mã và thẻ độc lập.** Thẻ chọn từ danh mục: section dùng `library/use-cases/catalog.md`, luồng dùng `library/use-cases/automation-tags.md`. Một luồng gắn nhiều thẻ. Tiền tố `LOY-` và `MES-` chỉ dùng cho thẻ.
- Module đang có được cấp mã một lần khi chuyển sang `module.json`. Ba thư mục luồng tên `LOY-001…` đến `LOY-003…` cũng chuyển sang `ELE-FLOW`.

## 3. Nhập module mới

1. Chọn loại, chọn thư mục.
2. Builder **tự kiểm tra**. Có lỗi thì liệt kê để chép gửi lại AI, không cho đi tiếp.
3. Xem trước ở cỡ máy tính và điện thoại. Lúc này **chưa lưu vào thư viện**.
4. Khai báo: tên, mô tả, thẻ. Mã tự có.
5. Lưu vào thư viện ở trạng thái **Nháp**. Nút **Duyệt** chuyển thành **Đã duyệt**.

**Cập nhật bản mới:** bấm ở module đang có, chọn thư mục mới, đi lại bước 2–3. Giữ nguyên mã, tăng phiên bản, trạng thái về Nháp. Giữ lại bản cũ.

## 4. Thư viện

- Hai ngăn: **Section** (chia theo loại) và **Element** (chia theo 8 nhóm hiển thị của luồng).
- Mỗi thẻ: ảnh nhỏ, tên, mã, phiên bản, thẻ tag, trạng thái, proposal đang dùng.
- Nút: Xem trước, Thêm vào proposal, Cập nhật bản mới, Duyệt, Lưu trữ. Có tìm kiếm và lọc theo thẻ.

## 5. Làm proposal

1. **Khách hàng:** tên và logo (kéo thả), hiện ngay ở thanh menu.
2. **Lắp ghép:** Tổng quan có sẵn. Bật tắt section, kéo thả thứ tự, chọn luồng Loyalty. Tên tab mặc định theo loại, sửa riêng được, không phụ thuộc tên module.
3. **Dữ liệu:** Báo giá, Tiến độ nếu có bật.
4. **Xem trước toàn bộ** trong Master Layout, luôn ở bên phải, có nút đổi máy tính / điện thoại.
5. **Xuất** thư mục hoàn chỉnh và nút mở thư mục.

Master Layout luôn là mặc định. Tư vấn viên và Zalo là phần chân trang của Master Layout, Builder không hỏi.

**Kiểm tra là tính năng chạy ngầm**, không có nút. Lỗi hiện ngay tại chỗ sai. Những điều làm dừng bước Xuất: thiếu tên khách, thiếu Tổng quan, Loyalty bật mà chưa có luồng, thiếu file, module chưa duyệt (có nút Duyệt ngay tại thông báo).

## 6. Thư mục proposal: vừa là bản giao, vừa là bản sửa tiếp

Mỗi khách một thư mục `output/<mã>/`. Builder tự lưu vào đây và mở lại từ đây. Bỏ Lưu nháp, Khôi phục, Tải JSON, Nhập JSON. Thư mục này được đưa vào git (quyết định 33), gồm cả `output/_noi-bo/` chứa bản sao lần xuất trước.

```text
output/<mã>/
├── index.html        nhấp đúp là mở
├── proposal.json     khách, section, thứ tự, tên tab
├── master/           Master Layout
├── assets/           logo khách
└── sections/<tên>/   mỗi section một thư mục, sửa riêng được
```

- Thêm module vào proposal là **chép một bản riêng**. Sửa bản trong proposal không đổi thư viện; thư viện có bản mới cũng không tự đổi proposal.
- Trong Builder, mỗi section có nút **Mở file** để sửa HTML của riêng nó. Lưu file xong thì khung xem trước tự tải lại.
- **Không bao giờ ghi đè âm thầm bản đã sửa tay.** Builder nhận ra section đã sửa và hỏi trước khi thay bằng bản trong thư viện.
- Xuất lại không bị chặn vì trùng mã. Phần sửa tay được giữ. Giữ một bản sao trước lần xuất gần nhất, đặt ngoài thư mục giao khách.
- Tờ khai nội bộ của module không chép vào thư mục này.

## 7. Nhấp đúp `index.html` là mở

Hiện chưa chạy được: khung dùng `type="module"` và `fetch`, trình duyệt chặn khi mở trực tiếp từ ổ đĩa. Cần làm:

- Gộp code khung thành file script thường; nhúng dữ liệu proposal vào trang thay cho `fetch`.
- `sections.js` đang đọc thẳng nội dung iframe để điền tên, logo, số thứ tự và chỉnh chiều cao. Mở từ ổ đĩa thì bị chặn. Chuyển sang điền sẵn khi xuất và báo chiều cao bằng `postMessage`.
- Gallery Loyalty, Mini App và khung phóng to ảnh phải chạy theo cùng cách.
- Thử bằng cách mở trực tiếp từ ổ đĩa trên Chrome, Edge và Safari, không qua máy chủ.

## 8. Bỏ ở bản này

- Nút PDF trên khung, và điều kiện phải có bản in khi nhập. PDF phát triển sau.
- Ô "Nội dung mô phỏng". Ghi chú hình minh họa trong section luôn hiện.

## 9. Thứ tự làm

| # | Việc | Xong khi |
|---|---|---|
| 1 | Khung mở được bằng nhấp đúp, bỏ PDF | Proposal mẫu mở từ ổ đĩa, mọi tab chạy |
| 2 | Cấp mã, chuyển sang `module.json` | Số module trước và sau bằng nhau |
| 3 | Thư mục proposal sửa tiếp được, tự lưu | Đóng mở lại không mất gì, bản sửa tay còn nguyên |
| 4 | Giao diện làm proposal | Lắp, đổi thứ tự, đổi tên tab, xuất |
| 5 | Nhập, xem trước, khai báo, thư viện, duyệt, cập nhật | Nhập được cả gói Mini App và luồng |
| 6 | Báo giá, rồi Tiến độ | Tổng khớp thư viện giá |

Giao diện bước 4 và 5: chụp ảnh 1440px và 390px, người dùng duyệt.

## 10. Nghiệm thu

Người dùng tự làm một proposal khách thật từ nhập module đến thư mục xuất, gửi thư mục đó sang máy khác, nhấp đúp là xem được, không cần nhờ sửa code.
