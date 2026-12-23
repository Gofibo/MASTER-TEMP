# Lưu trữ: phương án "khung cố định" cho Tiến độ & Báo giá (dừng 2026-12-16)

Đây là bản lưu, không phải code đang chạy. Không import, không require từ `proposal-builder/` hay `master/` vào các file trong thư mục này.

Đọc trước: `docs/specs/bao-gia-tien-do-phuong-an-khung-co-dinh-2026-12-16.md` — ghi đầy đủ bối cảnh, lỗ hổng phát hiện ra (không có chỗ nhập hạng mục báo giá riêng ngoài thư viện giá) và hướng sửa nếu người dùng chốt quay lại phương án này.

## Trong thư mục này

| File/thư mục | Trước đây nằm ở |
|---|---|
| `pricing.cjs` | `proposal-builder/pricing.cjs` |
| `library-sections-quote/` | `library/sections/quote/` (`index.html`, `quote.css`, `quote.js`, `module.json` — mã `SEC-QUOTE-001`) |
| `removed-code-snippets.md` | Các đoạn đã gỡ khỏi `proposals.cjs`, `server.js`, `builder.js`, `builder.css`, `master/master.js`, `tools/builder.test.cjs` khi chuyển sang trang tự do |

Luồng đang chạy hiện nay (trang tự do, nhập qua thư viện giống CRM/CDP/POS): `docs/specs/proposal-builder-v2.md` mục 1, 2, 11; `templates/modules/quote/HUONG_DAN_THIET_KE_BAO_GIA.md`.
