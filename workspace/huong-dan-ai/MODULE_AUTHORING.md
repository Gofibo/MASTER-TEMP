# Quy tắc module trong thư viện

Cách thường dùng: đưa AI file guideline của loại module trong `docs/` (xem mục Visual và bảng dưới), nhận về một thư mục, nhập bằng Proposal Builder. File này ghi phần kỹ thuật phía sau. Đề bài gốc: [specs/proposal-builder-v2.md](specs/proposal-builder-v2.md).

## Mã và chỗ nằm

| Loại | Mã | Thư mục |
|---|---|---|
| Section | `SEC-<OVERVIEW, MINIAPP, LOYALTY, POS, CDP, CRM, QUOTE>-001` | `library/sections/<mã>/` |
| Luồng Loyalty | `ELE-FLOW-001` | `library/loyalty-flows/<mã>/` |
| Module giá | `PRICE-<LOẠI>-001` | Một dòng trong `library/pricing/price-modules.json` |
| Tính năng Mini App (SAB) | Tên thư mục, không có mã | `mini-app-builder/features/<tên>/` |
| Bản cũ sau khi cập nhật | giữ nguyên mã | `library/old-versions/<mã>@<phiên bản>/` |

- Các section có sẵn giữ tên thư mục cũ (`overview`, `loyalty`…). Builder nhận diện module bằng mã trong `module.json`.
- `library/module-codes.json` nhớ số cuối đã cấp. Không sửa lùi: mã của module đã xóa không được dùng lại.
- Không có section Tiến độ riêng: Tiến độ đã gộp vào Báo giá `SEC-QUOTE` (quyết định 34 trong `ROADMAP.md`).

## Ba loại không nhập bằng tay vào Proposal Builder

| Loại | Làm ở đâu | Tài liệu |
|---|---|---|
| Báo giá `SEC-QUOTE` | **Quote Builder** (`quote-builder/`): dựng theo khung 2 giai đoạn hoặc tải lên HTML tự soạn, bấm **Xuất báo giá** để lưu vào thư viện, ngăn Báo Giá. Mỗi lần xuất là một version mới, giữ mọi version cũ. Proposal Builder chỉ chọn báo giá có sẵn, không sửa giá | Quyết định 45, `docs/SECTION_07_QUOTE.md`, `docs/specs/quote-builder-spec.md` |
| Module giá `PRICE-*` | Sinh tự động từ `library/pricing/price-items.json` bằng `node scripts/build-price-modules.mjs`. Không sửa tay `price-modules.json`. Mỗi dòng giá khai `folder` theo 1 trong 6 thư mục (xem `_meta.folders`) | Quyết định 43, 45 |
| Tính năng Mini App | Gói rời trong `mini-app-builder/features/<tên>/` (`feature.json`, `feature.js`, `feature.css`, `sample.json`), hiện ở tab Tính Năng của thư viện. Không sửa tính năng khác | Quyết định 38, `docs/MINIAPP_FEATURE_GUIDELINE.md` |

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
| Mini App có `index.html`, CRM, CDP, POS, Báo giá HTML tự soạn | `checkSection` trong `proposal-builder/import-library.cjs`. Điều kiện Mini App: `docs/MINIAPP_UPLOAD_SPEC.md` |
| Tính năng Mini App | `checkFeature` trong `mini-app-builder/tools/check.cjs` |

Proposal mở bằng nhấp đúp từ ổ đĩa, nên section không dùng `fetch`, `type="module"`, không đọc trang cha và không tải gì từ mạng.

## Visual

Mọi module đều phải theo `docs/VISUAL_GUIDELINE.md` (màu, chữ, khoảng cách, phong cách "CNV Interactive Storytelling") — tài liệu nền cho mọi loại, không riêng mục nào. `master/tokens.css` chỉ là bản mã hóa các mã màu của guideline này, không thay thế được việc đọc quy tắc dùng. Ngoài ra, đối chiếu hình thức cụ thể với file `.dc.html` tương ứng trong `design/` (và `design/master-layout/`), cùng `guideline` khai trong `module.json` nếu loại đó có.

## Tạo và kiểm tra bằng dòng lệnh

```sh
node scripts/new-module.mjs CRM --name "CRM bán lẻ"
node scripts/validate-library.mjs
node --test tools/
```
