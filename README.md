# MASTER-TEMP — xưởng sản xuất proposal CNV CDP

Mục đích: làm proposal cho khách mới bằng cách **chọn và lắp các module có sẵn**, thay vì dựng lại từ đầu.
Repo này là "nhà máy". Proposal và Mini App đã giao khách nằm ở repo `CNV-PROPOSAL/PUBLIC/`.

## Đọc gì trước

| Cậu muốn biết | Mở file |
|---|---|
| Đang tới đâu, làm gì tiếp | [ROADMAP.md](ROADMAP.md) (chỗ duy nhất theo dõi tiến độ) |
| Đã làm được gì, dữ liệu từ đâu chuyển về | [docs/AUDIT-2026-12-15.md](he-thong/docs/AUDIT-2026-12-15.md) |
| Cách dùng Proposal Builder | [docs/HUONG_DAN_PROPOSAL_BUILDER.md](he-thong/docs/HUONG_DAN_PROPOSAL_BUILDER.md) |
| Hệ thống vận hành ra sao | [docs/00_BUC_TRANH_TONG.md](he-thong/docs/00_BUC_TRANH_TONG.md) |
| Quy định kỹ thuật | [docs/06_TECHNICAL_SPEC.md](he-thong/docs/06_TECHNICAL_SPEC.md) (TS-0.2) |

## Thư mục

Gốc repo chỉ có 3 thư mục, cộng `CLAUDE.md`, `README.md`, `ROADMAP.md`, `Open-Builder.*`.

| Thư mục | Chứa gì | Vào bộ cài? |
|---|---|---|
| `he-thong/` | Code Proposal Builder và Mini App Builder (`proposal-builder/`, `mini-app-builder/`), `master/`, `scripts/`, `templates/`, `tools/` (kiểm thử), `docs/`, `cloudflare-tracking/`, `desktop-app/`. Mẫu: `library/sections` (1 section mỗi loại), `library/loyalty-flows` (4 luồng), `library/use-cases`, `mini-app-builder/demo` (2 app mẫu) | Có, chỉ đọc |
| `workspace/` | Workspace thật của người dùng. `library/` (section, luồng Loyalty, tính năng Mini App, sổ cấp mã), `knowledge/` và `huong-dan-ai/` là **bản chép sẵn cho khách**. `customers/` (proposal, Mini App, bản xuất) là dữ liệu riêng | Chỉ `library/`, `knowledge/`, `huong-dan-ai/`. **`customers/` không bao giờ** |
| `phu-tro/` | `design/` (thiết kế chuẩn, giao diện phải khớp), `archive/` (bản cũ, không phát triển tiếp) | Không |

Báo giá (Quote Builder, 63 hạng mục giá) đã tách sang nhánh `quote-builder`, không có trên `main`.

## Mở công cụ (cần Node.js 18 trở lên)

| Công cụ | Mac | Windows |
|---|---|---|
| Proposal Builder | nhấp đúp `Open-Builder.command` | nhấp đúp `Open-Builder.cmd` |

## Kiểm tra

```sh
cd he-thong
node --test tools/
node scripts/validate-library.mjs
```

## Chuẩn bị app desktop: thư mục làm việc riêng

Đã tách đường dẫn hệ thống, thư viện mở rộng và dữ liệu khách. Chưa tạo bộ cài desktop.
Chạy trong repo thì `he-thong/` tự dùng `workspace/` đứng cạnh. Nếu không có `workspace/`, các lệnh vẫn dùng dữ liệu trong `he-thong/` như trước.

| Vị trí | Nội dung |
|---|---|
| Trong repo/bộ cài | Mã Builder, lõi/khung Mini App, master, mẫu chuẩn, tài liệu, danh mục thẻ; bộ cài mang thêm bản chép sẵn của `workspace/library`, `knowledge`, `huong-dan-ai` |
| `<workspace>/knowledge`, `<workspace>/huong-dan-ai` | Kho kiến thức và file hướng dẫn AI (hướng dẫn AI được ghi đè mỗi lần mở app) |
| `<workspace>/library/sections`, `loyalty-flows`, `old-versions` | Module và các phiên bản trước |
| `<workspace>/library/mini-app-features` | Gói tính năng Mini App, bao gồm mã và dữ liệu mẫu |
| `<workspace>/library/module-codes.json` | Sổ cấp mã |
| `<workspace>/customers/proposals` | Proposal, bản xuất, phần sửa tay và `_noi-bo` |
| `<workspace>/customers/mini-apps`, `mini-app-exports` | Hồ sơ Mini App và bản xuất |
| `<workspace>/backups/before-migration` | Bản sao dữ liệu gốc trước chuyển đổi |

### Chuyển dữ liệu một lần

Đóng các cửa sổ Builder trước khi chuyển. Chọn **đường dẫn mới chưa tồn tại**, nằm ngoài repo.
Ví dụ trên Mac, chạy từ thư mục repo:

```sh
node he-thong/scripts/migrate-workspace.cjs --to "$HOME/Documents/CNV-Workspace" --dry-run
node he-thong/scripts/migrate-workspace.cjs --to "$HOME/Documents/CNV-Workspace"
node he-thong/scripts/use-workspace.cjs "$HOME/Documents/CNV-Workspace"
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
node he-thong/scripts/use-workspace.cjs --legacy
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
[MINIAPP_FEATURE_GUIDELINE.md](workspace/huong-dan-ai/MINIAPP_FEATURE_GUIDELINE.md).

Mỗi khách giữ phiên bản tính năng riêng. Trong phần thiết lập Mini App, dùng **Có bản mới · Xem thử**
để ghép với dữ liệu khách trước khi áp dụng. **Quay lại bản trước** phục hồi bản và dữ liệu trước lần đổi.
Không sửa trực tiếp gói đang có hoặc `.versions/`. Biểu mẫu mới chỉ cần khai báo trong gói, không thêm
mã tính năng vào source Builder. Các gói cũ vẫn dùng được.

Kiểm tra: `cd he-thong && node --test tools/ mini-app-builder/tests/sab.test.cjs`.
