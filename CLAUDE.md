# MASTER-TEMP — bối cảnh cho Claude

Người dùng KHÔNG phải lập trình viên. Nói tiếng Việt, xưng "tớ/cậu". Thích quyết định dạng **bảng kèm đề xuất**, giải thích ngắn, không thuật ngữ.

## Bắt đầu mỗi phiên
1. Đọc `ROADMAP.md`, làm việc đầu tiên chưa xong của giai đoạn đang mở. Xong thì đánh dấu kèm ngày.
2. Cần bối cảnh: `he-thong/docs/00_BUC_TRANH_TONG.md`, `he-thong/docs/AUDIT-2026-12-15.md`. Trước khi code: `he-thong/docs/06_TECHNICAL_SPEC.md`.

## Nguồn chuẩn, khi mâu thuẫn thì theo thứ tự này
1. Quyết định mới nhất của người dùng, ghi trong `ROADMAP.md`.
2. `he-thong/docs/06_TECHNICAL_SPEC.md`.
3. Quy chuẩn V1.3: `he-thong/docs/*_GUIDELINE.md`, `he-thong/docs/SECTION_*.md`, `workspace/huong-dan-ai/` (bản chép sẵn cho khách), `he-thong/docs/MASTER_TEMPLATE_DATA_STRUCTURE.md`.
4. `phu-tro/design/` quyết định hình thức. Code hiện tại không phải là chuẩn hình thức.

`phu-tro/archive/` và `he-thong/docs/archive/` chỉ để tham khảo, không phát triển tiếp.

## Quy tắc
- Không tạo hệ thống, schema hay thư mục song song. Mọi thứ về proposal nằm trong repo này.
- Thay đổi mô hình kinh doanh hoặc quy chuẩn: đưa bảng lựa chọn, chờ đồng ý. Yêu cầu nhỏ, rõ: làm luôn.
- Sửa giao diện: chụp ảnh thật ở 1440px và 390px, đặt cạnh `design/` để so trước khi báo xong.
- Không bịa số liệu, case study, giá. Giá hiện nằm ở nhánh `quote-builder` (đã gỡ khỏi `main` 2026-12-23); không tự đặt giá. Chưa chắc thì ghi "Cần xác nhận".
- Chỉ commit/push khi người dùng bảo. `git add` theo đường dẫn cụ thể.
- Không commit bí mật, khóa API, ảnh có dữ liệu cá nhân của bên thứ ba.
- Làm demo Mini App: gọi skill `zalo-miniapp-demo`. Các demo đã giao nằm ở repo `CNV-PROPOSAL`.

## Cấu trúc thư mục (từ 2026-12-23)
- `he-thong/`: code các builder, `master`, `scripts`, `templates`, `tools` (kiểm thử), `docs`, mẫu (1 section mỗi loại, 4 luồng Loyalty, 2 app demo). Vào bộ cài, chỉ đọc.
- `workspace/`: workspace thật của người dùng. `library/`, `knowledge/`, `huong-dan-ai/` là bản chép sẵn cho khách; `customers/` là dữ liệu riêng, **không bao giờ vào bộ cài**.
- `phu-tro/`: `design/`, `archive/`. Không vào bộ cài.
- Chạy kiểm thử từ `he-thong/`: `node --test tools/`. Chạy trong repo, hệ thống tự dùng `workspace/` đứng cạnh.
- Báo giá nằm ở nhánh `quote-builder`, không có trên `main`.
