# MASTER-TEMP — xưởng sản xuất proposal CNV CDP

Mục đích: làm proposal cho khách mới bằng cách **chọn và lắp các module có sẵn**, thay vì dựng lại từ đầu.
Repo này là "nhà máy". Proposal và Mini App đã giao khách nằm ở repo `CNV-PROPOSAL/PUBLIC/`.

## Đọc gì trước

| Cậu muốn biết | Mở file |
|---|---|
| Đang tới đâu, làm gì tiếp | [ROADMAP.md](ROADMAP.md) (chỗ duy nhất theo dõi tiến độ) |
| Đã làm được gì, dữ liệu từ đâu chuyển về | [docs/AUDIT-2026-12-15.md](docs/AUDIT-2026-12-15.md) |
| Cách dùng Proposal Builder | [docs/HUONG_DAN_PROPOSAL_BUILDER.md](docs/HUONG_DAN_PROPOSAL_BUILDER.md) |
| Hệ thống vận hành ra sao | [docs/00_BUC_TRANH_TONG.md](docs/00_BUC_TRANH_TONG.md) |
| Quy định kỹ thuật | [docs/06_TECHNICAL_SPEC.md](docs/06_TECHNICAL_SPEC.md) (TS-0.2) |

## Thư mục

| Thư mục | Chứa gì |
|---|---|
| `design/` | **Thiết kế chuẩn** (Claude Design): token, khung, 7 section, 3 mẫu flow. Giao diện engine phải khớp với đây |
| `master/` | Khung proposal: header, tab, footer, token. Xem [master/README.md](master/README.md) |
| `library/sections/` | Các phần của proposal |
| `library/loyalty-flows/` | Các luồng Loyalty |
| `library/knowledge/` | Kho kiến thức CNV CDP |
| `library/use-cases/` | Danh mục mã use case |
| `library/pricing/` | File giá gốc xlsx và thư viện giá |
| `proposal-builder/` | **Proposal Builder**: thư viện, lắp ghép, xem trước, xuất |
| `mini-app-builder/` | **Mini App Builder**: tạo Mini App mô phỏng theo khách |
| `customers/` | Gói Mini App do Mini App Builder tạo ra |
| `proposals/demo/` | Proposal mẫu Tiệm Mộc |
| `output/` | Mỗi khách một thư mục: vừa bản giao, vừa bản sửa tiếp (có lưu vào git, trừ `output/_noi-bo/`) |
| `templates/` | Mẫu Kế hoạch (`plan.md`) và khung module trống |
| `docs/` | Quy chuẩn V1.3, spec, hướng dẫn |
| `archive/` | Bản cũ để tham khảo. **Không phát triển tiếp** |

## Mở công cụ (cần Node.js 18 trở lên)

| Công cụ | Mac | Windows |
|---|---|---|
| Proposal Builder | nhấp đúp `Open-Builder.command` | nhấp đúp `Open-Builder.cmd` |
| Mini App Builder | `node mini-app-builder/server.cjs`, mở http://127.0.0.1:8767/ | như Mac |

## Kiểm tra

```sh
node --test tools/
node scripts/validate-library.mjs
```
