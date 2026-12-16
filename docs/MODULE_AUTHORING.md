# Quy tắc module trong thư viện

Cách thường dùng: đưa AI file hướng dẫn trong `templates/modules/<loại>/`, nhận về một thư mục, nhập bằng Proposal Builder. File này ghi phần kỹ thuật phía sau. Đề bài gốc: [specs/proposal-builder-v2.md](specs/proposal-builder-v2.md).

## Mã và chỗ nằm

| Loại | Mã | Thư mục |
|---|---|---|
| Section | `SEC-<OVERVIEW, MINIAPP, LOYALTY, POS, CDP, CRM, QUOTE, PROGRESS>-001` | `library/sections/<mã>/` |
| Luồng Loyalty | `ELE-FLOW-001` | `library/loyalty-flows/<mã>/` |
| Bản cũ sau khi cập nhật | giữ nguyên mã | `library/old-versions/<mã>@<phiên bản>/` |

- Sáu section đầu tiên giữ tên thư mục cũ (`overview`, `mini-app`…) vì `design/` đang trỏ tới. Nhận diện bằng mã trong `module.json`, không bằng tên thư mục.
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
| Mini App | `proposal-builder/mini-app-rules.cjs`, ghép vào khung `library/sections/mini-app/` |
| CRM, CDP, POS | `checkSection` trong `proposal-builder/import-library.cjs` |

Proposal mở bằng nhấp đúp từ ổ đĩa, nên section không dùng `fetch`, `type="module"`, không đọc trang cha và không tải gì từ mạng.

## Tạo và kiểm tra bằng dòng lệnh

```sh
node scripts/new-module.mjs CRM --name "CRM bán lẻ"
node scripts/validate-library.mjs
node --test tools/
```
