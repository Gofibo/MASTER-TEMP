# Quy tắc module trong thư viện

Cách thường dùng: đưa AI file guideline của loại module trong `docs/` (xem mục Visual và bảng dưới), nhận về một thư mục, nhập bằng Proposal Builder. File này ghi phần kỹ thuật phía sau. Đề bài gốc: [specs/proposal-builder-v2.md](specs/proposal-builder-v2.md).

## Mã và chỗ nằm

| Loại | Mã | Thư mục |
|---|---|---|
| Section | `SEC-<OVERVIEW, MINIAPP, LOYALTY, POS, CDP, CRM, QUOTE, PROGRESS>-001` | `library/sections/<mã>/` |
| Luồng Loyalty | `ELE-FLOW-001` | `library/loyalty-flows/<mã>/` |
| Bản cũ sau khi cập nhật | giữ nguyên mã | `library/old-versions/<mã>@<phiên bản>/` |

- Các section có sẵn giữ tên thư mục cũ (`overview`, `loyalty`…). Builder nhận diện module bằng mã trong `module.json`.
- `library/module-codes.json` nhớ số cuối đã cấp. Không sửa lùi: mã của module đã xóa không được dùng lại.

## `module.json`

| Trường | Ý nghĩa |
|---|---|
| `id`, `name`, `version`, `description` | Mã, tên, phiên bản dạng `1.0.0`, mô tả |
| `status` | `draft` (Nháp) hoặc `approved` (Đã duyệt) |
| `archived` | `true` khi đã lưu trữ. Trạng thái duyệt vẫn giữ để proposal cũ xuất lại được |
| `tags` | Luồng: thẻ trong `library/use-cases/automation-tags.md`. Section: mã trong `library/use-cases/catalog.md` |
| `html` | Trang chính |
| `type` | Chỉ luồng: `Mobile Journey`, `Static Image`, `Motion`, `Code-based` |
| `keywords` | Từ khóa tìm kiếm tự do, có từ trước |
| `frame` | `true` với khung chuẩn của hệ thống |
| `guideline` | Tài liệu quy chuẩn của loại này |

## Luật nhập

| Loại | File kiểm tra |
|---|---|
| Luồng | `proposal-builder/flow-rules.cjs` |
| Tổng quan | `proposal-builder/overview-rules.cjs` |
| Mini App không có `index.html` (kiểu cũ) | `proposal-builder/mini-app-rules.cjs`, ghép vào khung `proposal-builder/templates/modules/mini-app/frame/` |
| Mini App có `index.html`, CRM, CDP, POS | `checkSection` trong `proposal-builder/import-library.cjs` |

Proposal mở bằng nhấp đúp từ ổ đĩa, nên section không dùng `fetch`, `type="module"`, không đọc trang cha và không tải gì từ mạng.

## Visual

Mọi module đều phải theo `docs/VISUAL_GUIDELINE.md` (màu, chữ, khoảng cách, phong cách "CNV Interactive Storytelling") — tài liệu nền cho mọi loại, không riêng mục nào. `master/tokens.css` chỉ là bản mã hóa các mã màu của guideline này, không thay thế được việc đọc quy tắc dùng. Ngoài ra, đối chiếu hình thức cụ thể với file `.dc.html` tương ứng trong `design/` (và `design/master-layout/`), cùng `guideline` khai trong `module.json` nếu loại đó có.

## Tạo và kiểm tra bằng dòng lệnh

```sh
node scripts/new-module.mjs CRM --name "CRM bán lẻ"
node scripts/validate-library.mjs
node --test tools/
```
