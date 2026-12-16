# TECHNICAL SPEC — TS-0.2

**Ngày:** 2026-12-15 · **Trạng thái:** đã duyệt 2026-12-15 · Thay TS-0.1 (`docs/archive/`). Tiến độ theo dõi ở `ROADMAP.md`.

> **Cập nhật 2026-12-16:** mục 3 (mã module), mục 4 (thư mục kết quả), phần lưu dữ liệu ở mục 6A và mốc P3 ở mục 8 được thay bằng `docs/specs/proposal-builder-v2.md`. Chỗ nào khác nhau thì theo file đó.

## 1. Phạm vi

Giai đoạn P1–P3: một nhà máy, một chuẩn, một Proposal Builder làm được proposal thật. P4–P6 chưa code.

## 2. Các phần của hệ thống

| Phần | Việc | Không làm |
|---|---|---|
| **Proposal Builder** | Nhập thông tin khách, chọn module, xem trước, Build. Có tab **Thư viện** để thêm, xem, duyệt module | Không vẽ giao diện Mini App |
| **Mini App Builder** | Tạo Mini App mô phỏng theo khách | Không ghép proposal |
| **Engine** (`proposals.cjs` + `master/`) | Ghép module đã chọn thành trang web và bản in | Không chứa nội dung khách |
| **Thư viện** | Module có ID và phiên bản | Không chứa dữ liệu khách |

Quản lý module **nằm trong Proposal Builder**, không tách thành công cụ riêng: hai bên dùng chung thư viện, màn hình xem trước và bước kiểm tra.

## 3. Quy ước ID

Theo `MASTER_TEMPLATE_DATA_STRUCTURE.md` mục 3A. Dạng `product:id` của TS-0.1 bị bỏ.

| Loại | Khóa | Ví dụ |
|---|---|---|
| Section | `section:<id>` | `section:overview-fnb`, `section:pos-webhook` |
| Khối trong section | `block:<id>` *(bổ sung)* | `block:cdp-customer-360`, `block:cdp-datahub` |
| Luồng Loyalty | `flow:<tên thư mục>` | `flow:An Biên Bảo Hành` |
| Module Mini App | `miniapp:<id>` *(bổ sung)* | `miniapp:flash-sales`, `miniapp:booking` |

- ID đã cấp thì không đổi, không dùng lại. Builder tự cấp số kế tiếp cho flow.
- Mỗi module khai báo `useCases`: mã trong `library/use-cases/catalog.md`. **ID** cho biết là mảnh nào, **mã use case** cho biết mảnh đó giải quyết việc gì. BA chọn theo mã, Builder lấy ra mọi mảnh liên quan.
- Phân loại bằng trường `industry` và `useCases`, không nhét vào ID.
- Trạng thái: `draft` → `review` → `approved` → `archived`. Bản gửi khách chỉ nhận `approved`.

### Các luồng đang có

Luồng không có mã số. Nhận diện bằng tên thư mục trong `library/loyalty-flows/`; tính năng automation ghi bằng thẻ `LOY-automation.<tên>`, mẫu tin ZNS bằng thẻ `MES-<tên>`, danh mục ở `library/use-cases/automation-tags.md` (quyết định 14, 2026-12-15).

| Luồng | Nguồn |
|---|---|
| Đổi điểm, Tích điểm, Voucher chào mừng Chewy Chewy | Thư viện |
| Welcome Rewards | Thư viện, Red Wok 02 |
| Sudden Drop | Thư viện, Red Wok a02 |
| Gamification Rewards | Thư viện, Red Wok a03 |
| Membership | Red Wok 01 |
| Founding Member | Red Wok 03 |
| Point Rewards | Red Wok 04 |
| Vouchers | Red Wok 05 |
| Point Redemption | Red Wok 06 |
| Tier Upgrade | Red Wok 07 |
| Birthday | Red Wok 08 |
| Comeback | Red Wok 09 |
| Referral | Red Wok 10 |
| Badge Collection | Red Wok a01 |
| Quiz & Survey | Red Wok a04 |

## 4. Một chuẩn file

| Việc | Dùng | Bỏ |
|---|---|---|
| Khai báo module | `module.json` | `metadata.json` |
| Dữ liệu một proposal | `proposal.json`, Builder tự ghi | `client.json` |
| Danh sách thư viện | `library/registry.json`, tự sinh | `builder/catalog.json` |
| Kết quả | `output/<mã>/` | `dist/` |

`templates/plan.md` là kế hoạch người duyệt. Builder đọc plan để điền sẵn, rồi lưu thành `proposal.json`.

Chuyển đổi làm một lần bằng script, kèm kiểm tra: số module trước và sau bằng nhau, proposal mẫu Build ra giống nhau.

## 5. Hình thức

- `design/` là chuẩn. Mọi màu, phông, khoảng cách lấy từ một bộ token trong `master/`.
- Không sao chép mã trong `design/`; chỉ lấy giá trị và bố cục.
- Màu khách chỉ đi vào `--client-*`.
- Mỗi section duyệt bằng ảnh chụp 1440px và 390px đặt cạnh thiết kế.

## 6. Báo giá

> **Cập nhật 2026-12-16:** Báo giá đã gộp cùng Tiến độ thành một section `SEC-QUOTE` "Tiến độ & Báo giá". Thử nghiệm đầu "khung cố định, giá tự tính từ `library/pricing/`" đã dừng trong cùng ngày vì không nhập được hạng mục báo riêng ngoài thư viện giá (ROADMAP quyết định 35) — `SEC-QUOTE` nay là **trang tự do**, nhập qua thư viện giống CRM/CDP/POS, giá và tiến độ viết tay vào trang lúc soạn (vẫn đối chiếu `library/pricing/price-items.json` tại thời điểm soạn, không bịa). Xem `docs/specs/proposal-builder-v2.md` mục 1 và lịch sử ở `docs/specs/bao-gia-tien-do-phuong-an-khung-co-dinh-2026-12-16.md`.

- Giá lấy từ `library/pricing/`, không gõ tay.
- **Ưu đãi tháng** là gói quà mặc định, có trong mọi báo giá. Tiêu đề ghi theo tháng của **ngày báo giá**, ví dụ báo giá 15/12/2026 ghi "Chương trình ưu đãi tháng 12/2026". Không dùng lại chữ "2025" trong file gốc.
- Mở lại báo giá cũ thì giữ tháng cũ, chỉ đổi khi sửa ngày báo giá.

## 6A. Tiến độ dự án

> **Cập nhật 2026-12-16:** Tiến độ không còn là module riêng. Đã gộp vào section Báo giá (mục 6) thành một section `SEC-QUOTE` duy nhất "Tiến độ & Báo giá". Khóa `section:progress` và đường dẫn `proposals/<mã>/content/progress.json` bên dưới không còn đúng. Sau một thử nghiệm "khung cố định, điền tay trong Builder" bị dừng trong cùng ngày (ROADMAP quyết định 35), tiến độ nay viết tay vào trang `SEC-QUOTE` lúc soạn (như một trang tự do, giống CRM/CDP/POS), không có công thức hay ô nhập riêng trong Builder — xem `docs/specs/proposal-builder-v2.md` mục 1, 11 và `docs/specs/bao-gia-tien-do-phuong-an-khung-co-dinh-2026-12-16.md`. Nội dung gốc dưới đây giữ lại để biết các trường dữ liệu cần có (tên mốc, trạng thái, ngày dự kiến/xong, ghi chú), nay là nội dung trang tĩnh thay vì dữ liệu Builder quản lý.

- Khóa `section:progress`. Khung hiển thị dùng chung, **dữ liệu riêng từng khách** nằm ở `proposals/<mã>/content/progress.json`.
- Mỗi hạng mục có: tên, trạng thái (Chưa làm / Đang làm / Chờ khách / Xong), ngày dự kiến, ngày xong, ghi chú. Trang ghi ngày cập nhật gần nhất.
- Người dùng tự cập nhật trong Proposal Builder. Có mẫu 21 ngày từ bảng giá để điền sẵn, sửa được.
- Trang giao khách là trang tĩnh: sau khi cập nhật phải Build và đưa lên lại thì khách mới thấy.

## 7. Nhập sản phẩm từ ảnh (Mini App Builder)

Cậu đưa ảnh chụp menu, trang web hoặc sản phẩm. Hệ thống trả về bảng **ảnh, tên, giá, mã, danh mục** để cậu xem lại rồi bấm nhận.

| Bước | Cách làm | Cần gì |
|---|---|---|
| A. Làm trước | Cậu gửi ảnh cho Claude trong phiên làm việc. Claude tạo file dữ liệu đúng mẫu, Mini App Builder mở file đó | Không cần gì thêm |
| B. Làm sau | Nút "Nhập từ ảnh" ngay trong Mini App Builder, máy chủ trên máy cậu gọi Claude API | Khóa API, có phí theo lượt dùng. Khóa lưu trong `.env`, không đưa vào git |

Không đọc được giá hoặc mã thì để trống và đánh dấu "Cần xác nhận", không đoán. Một ảnh có nhiều sản phẩm thì cắt riêng từng ảnh nếu đủ nét.

## 8. Nghiệm thu

| Mốc | Coi là xong khi |
|---|---|
| **P1** Gom về một nơi | Proposal mẫu Build được từ repo này; mọi kiểm tra chạy xanh; không còn phát triển ở nơi cũ |
| **P2** Đúng chuẩn | 6 section đang có khớp `design/` ở 1440px và 390px, cậu duyệt từng ảnh; mọi module có ID; chỉ còn một chuẩn file |
| **P3** Proposal Builder | Cậu tự tạo một proposal cho khách thật, có logo, báo giá đúng tháng, xuất thành thư mục nhấp đúp là xem được, **không cần nhờ sửa code** |

Báo giá (Section 07) nghiệm thu ở P3, không còn nằm trong mốc engine như TS-0.1.
