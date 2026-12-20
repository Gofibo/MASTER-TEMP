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
| `mini-app-builder/` | **SAB** (Super App Base): tạo Mini App mô phỏng theo khách. Đang làm, xong 4 giai đoạn đầu (10 tính năng, nạp thêm được; 3 hồ sơ khách), xem [README](mini-app-builder/README.md) và [spec](docs/specs/sab-v0.2-spec.md) |
| `proposals/demo/` | Proposal mẫu Tiệm Mộc |
| `output/` | Mỗi khách một thư mục: vừa bản giao, vừa bản sửa tiếp (có lưu vào git) |
| `templates/` | Mẫu Kế hoạch (`plan.md`) và khung module trống |
| `docs/` | Quy chuẩn V1.3, spec, hướng dẫn |
| `archive/` | Bản cũ để tham khảo. **Không phát triển tiếp** |

## Mở công cụ (cần Node.js 18 trở lên)

| Công cụ | Mac | Windows |
|---|---|---|
| Proposal Builder | nhấp đúp `Open-Builder.command` | nhấp đúp `Open-Builder.cmd` |

## Kiểm tra

```sh
node --test tools/
node scripts/validate-library.mjs
```

## Chuẩn bị app desktop: thư mục làm việc riêng

Đã tách đường dẫn hệ thống, thư viện mở rộng và dữ liệu khách. Chưa tạo bộ cài desktop.
Nếu chưa chọn thư mục làm việc, các lệnh và nút mở công cụ vẫn dùng dữ liệu trong repo như trước.

| Vị trí | Nội dung |
|---|---|
| Trong repo/bộ cài | Mã Builder, lõi/khung Mini App, master, mẫu chuẩn, tài liệu, danh mục thẻ, kho kiến thức |
| `<workspace>/library/sections`, `loyalty-flows`, `old-versions` | Module và các phiên bản trước |
| `<workspace>/library/mini-app-features` | Gói tính năng Mini App, bao gồm mã và dữ liệu mẫu |
| `<workspace>/library/pricing`, `module-codes.json` | Thư viện giá có thể sửa và sổ cấp mã |
| `<workspace>/customers/proposals` | Proposal, bản xuất, phần sửa tay và `_noi-bo` |
| `<workspace>/customers/mini-apps`, `mini-app-exports` | Hồ sơ Mini App và bản xuất |
| `<workspace>/customers/quotes`, `quote-builder` | Báo giá của hai công cụ hiện có, giữ riêng định dạng để không mất dữ liệu |
| `<workspace>/backups/before-migration` | Bản sao dữ liệu gốc trước chuyển đổi |

### Chuyển dữ liệu một lần

Đóng các cửa sổ Builder trước khi chuyển. Chọn **đường dẫn mới chưa tồn tại**, nằm ngoài repo.
Ví dụ trên Mac, chạy từ thư mục repo:

```sh
node scripts/migrate-workspace.cjs --to "$HOME/Documents/CNV-Workspace" --dry-run
node scripts/migrate-workspace.cjs --to "$HOME/Documents/CNV-Workspace"
node scripts/use-workspace.cjs "$HOME/Documents/CNV-Workspace"
```

Trên Windows dùng đường dẫn tuyệt đối, ví dụ `"D:\CNV-Workspace"`.
Sau đó mở lại `Open-Builder.command` / `Open-Builder.cmd` như cũ.
Phải đóng server cũ trước khi mở lại; đổi thư mục không đổi dữ liệu của server đang chạy.

Công cụ sao chép, giữ nguyên nguồn, tạo bản sao lưu và so SHA-256 từng file của cả hai bản.
Có file hỏng hoặc nguồn thay đổi trong lúc chuyển thì dừng và dọn bản dở dang.
Thư mục có sẵn và liên kết tượng trưng bị từ chối. `workspace.json` ghi định dạng,
`migration.json` ghi danh sách, kích thước và mã đối chiếu. Đây là bản sao lưu tại thời điểm
chuyển đổi, chưa phải sao lưu tự động các chỉnh sửa về sau.

Lựa chọn được lưu trong `.cnv-workspace.json` riêng từng máy, không đưa vào git.
Các lệnh tạo module, kiểm tra thư viện và SAB cũng đọc lựa chọn này.
Có thể ghi đè tạm bằng biến môi trường `CNV_WORKSPACE_DIR` (đường dẫn tuyệt đối).
API `GET /api/workspace` của Proposal Builder cho biết server đang dùng thư mục nào.

### Quay về hoặc khôi phục

```sh
node scripts/use-workspace.cjs --legacy
```

Đóng và mở lại Builder để dùng bản gốc trong repo. Những sửa đổi mới trong workspace
không tự chép ngược về repo. Muốn phục hồi bản workspace tại thời điểm chuyển đổi,
chạy `migrate-workspace.cjs --from "<workspace>/backups/before-migration" --to "<thư-mục-mới>"`
rồi chọn thư mục mới bằng `use-workspace.cjs`. Không ghi đè workspace đang dùng.
Sao lưu toàn bộ workspace riêng nếu muốn giữ các thay đổi mới hơn.

Đợt này chưa thêm màn chọn thư mục, quản lý phiên bản/tương thích tính năng hay kết nối AI.
Các phần đó thuộc bước tiếp theo, không ảnh hưởng cách đọc/ghi dữ liệu đã tách.

## Mở rộng tính năng Mini App

Trong **Thư viện → Tính Năng**, nhập hoặc cập nhật thư mục gói, xem trước rồi lưu Nháp và duyệt.
Gói khai báo khoảng phiên bản lõi và khuôn dữ liệu để Builder tự tạo biểu mẫu; hướng dẫn đầy đủ ở
[MINIAPP_FEATURE_GUIDELINE.md](docs/MINIAPP_FEATURE_GUIDELINE.md).

Mỗi khách giữ phiên bản tính năng riêng. Trong phần thiết lập Mini App, dùng **Có bản mới · Xem thử**
để ghép với dữ liệu khách trước khi áp dụng. **Quay lại bản trước** phục hồi bản và dữ liệu trước lần đổi.
Không sửa trực tiếp gói đang có hoặc `.versions/`. Biểu mẫu mới chỉ cần khai báo trong gói, không thêm
mã tính năng vào source Builder. Các gói cũ vẫn dùng được.

Kiểm tra: `node --test tools/ mini-app-builder/tests/sab.test.cjs quote-builder/tests/`.
Ảnh giao diện mới 1440px/390px: `output/duyet-mini-features-2026-12-19/`.
