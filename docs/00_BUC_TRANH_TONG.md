# BỨC TRANH TỔNG — HỆ THỐNG MASTER-TEMP

> **Cập nhật 2026-12-15:** Proposal Builder nằm trong repo này. Cấu trúc thư mục thật xem `README.md`, tiến độ xem `ROADMAP.md`, quy định kỹ thuật xem `06_TECHNICAL_SPEC.md`. Chỗ nào bên dưới khác với ba file đó thì theo ba file đó.

---

## 1. Hệ thống này để làm gì

Biến việc làm proposal CNV thành **lắp ráp từ thư viện**: mỗi khách mới chỉ cần nhập thông tin, chọn use case, đổi logo và màu thương hiệu. Phần lớn nội dung (màn hình Mini App, luồng loyalty, mẫu chương, bảng giá, case study) lấy từ thư viện, không làm lại từ đầu.

Đầu ra: **một trang proposal song ngữ (vi + en)**, gửi khách bằng **link có mật khẩu** qua Cloudflare.

## 2. Dây chuyền

```
 Brief của khách ─┐
 Kho kiến thức CNV ─┼─▶ (1) PHÂN TÍCH BA ──▶ plan-<phiên-bản>.md  ◀── điểm chốt duy nhất
 Dự án đã làm ──────┘          (Claude + cậu)          │
                                                       ├─▶ (2) MINI APP     — layout ngành + module
                                                       ├─▶ (3) LOYALTY      — luồng + case study
                                                       ├─▶ (4) TÀI LIỆU     — mẫu chương theo mã
                                                       └─▶ (5) NGÂN SÁCH    — giá theo cấp gói + ROI
                                                                  │
                                                     BUILDER ghép theo Master Layout
                                                                  │
                                         CNV-PROPOSAL/PUBLIC/<DỰ-ÁN>/  (vi ở gốc, en ở /en/)
                                                                  │
                                                  Cloudflare Pages + mật khẩu ──▶ khách
```

| Bước | Ai làm | Đầu vào | Đầu ra | Thư viện dùng |
|---|---|---|---|---|
| 1. Phân tích BA | Claude đề xuất, cậu duyệt | Brief, ảnh, logo trong `_input/` | `_input/plan-<phiên-bản>.md` | Kho kiến thức, danh mục mã, dự án đã làm, thư viện giá |
| 2. Mini App | Mini App Builder (làm riêng) | Mục 6 của plan | Một thư mục hoàn chỉnh có `index.html`, theo **Hợp đồng Mini App** (`docs/MINIAPP_UPLOAD_SPEC.md`) | Layout ngành, module tính năng |
| 3. Loyalty | Builder | Mục 7 của plan | Chương Luồng (gallery) + hành trình | Luồng loyalty, case study |
| 4. Tài liệu | Builder | Mục 5 của plan | Các chương Tài liệu | Mẫu chương, khối (box, đường nối, chữ, hình) |
| 5. Ngân sách | Builder | Mục 8, 9 của plan | Chương Ngân sách (+ máy tính ROI) | Thư viện giá |
| Ghép & xuất | Builder | Tất cả ở trên | HTML vào thư mục dự án | Master Layout, token màu |
| Giao khách | Cậu | Link | Khách mở link, nhập mật khẩu | — |

**Plan là điểm chốt duy nhất.** Mọi bước sau chỉ đọc plan. Muốn đổi proposal thì sửa plan rồi chạy lại, không sửa tay file HTML đầu ra.

## 3. Chìa khóa chung: mã use case

Mỗi giải pháp có một mã cố định dạng `nhóm.tên`, ví dụ `loyalty.membership`. Mọi thư viện dán nhãn bằng mã này. Chọn một mã trong plan là kéo theo được module Mini App, luồng, mẫu chương, dòng giá và case study của mã đó.

- **9 nhóm:** frame, sales, data, integration, loyalty, care, growth, service, platform.
- **Cấp 1** = một chương hoặc một module. **Cấp 2** = playbook trong kho kiến thức, chỉ dùng ở bước BA.
- **Biến thể** `mã:biến-thể` cho tiện ích nhỏ cùng bản chất, ví dụ `service.booking:table` (Đặt bàn F&B).
- Đã đặt mã thì không đổi. Tham số của khách (POS là KiotViet hay Misa, tích hợp API hay Webhook) ghi trong plan, không thành mã.

Nguồn: `library/use-cases/catalog.md`.

## 4. Các thư viện

| Thư viện | Chứa gì | Dán nhãn | Nguồn hiện có | Tình trạng |
|---|---|---|---|---|
| **Danh mục mã** | Mã, tên vi/en, nhóm, playbook liên quan | — | Bản nháp 02 | Đã duyệt |
| **Kho kiến thức** | Năng lực CNV, catalogue sản phẩm, 57 playbook | Mã cấp 2 | `library/knowledge/` (chuyển từ `CNV-KNOWLEDGE-BASE` ngày 2026-12-14) | Đã vào repo |
| **Dự án đã làm** | Tóm tắt từng dự án cũ: ngành, vấn đề, mã đã đề xuất, giá, kết quả | Mã cấp 1 | 10 proposal cũ | Chưa có, lập khi dựng lại dự án cũ |
| **Layout ngành Mini App** | Trang chủ, thanh điều hướng, bộ màn hình theo ngành | Ngành | H2B Chung (bán lẻ), H2B Đại lý | Mới có bán lẻ |
| **Module Mini App** | Từng tính năng: Flash Sales, Top-up, Booking… | Mã cấp 1 / biến thể | H2B (Flash Sales, Affiliate, đại lý) | Kế hoạch module trong CLAUDE.md |
| **Luồng loyalty** | Luồng nhiều màn hình điện thoại, infographic | Mã cấp 1 | 5 luồng trong `library/loyalty-flows/` | Có, cần gắn mã |
| **Mẫu chương tài liệu** | Bố cục chương (box, đường nối, chữ, hình) | Mã cấp 1 | `library/sections/` (overview, pos, cdp, crm) | Cần gộp POS/CDP/CRM thành một mẫu |
| **Khối** | Thành phần nhỏ: thẻ, sơ đồ, bảng, hành trình điện thoại | — | `library/sections/_shared` | Chưa có danh sách chuẩn |
| **Case study** | Câu chuyện khách cũ, số liệu, ảnh | Mã cấp 1 | Rải rác trong proposal cũ | Chưa có |
| **Thư viện giá** | Giá theo cấp gói, add-on, phí phát sinh, khuyến mãi có hạn | Mã + cấp gói + biến thể | File xlsx chính thức của CNV | Bản nháp 02, dựng lại từ xlsx |

## 5. Hai repo, một chiều dữ liệu

```
E:\PROPOSAL\MASTER-TEMP\                 ← "nhà máy" (repo riêng)
├─ docs/                    luật: bức tranh tổng, visual, layout, hợp đồng, kỹ thuật
├─ master/                  Master Layout: tokens.css, visual/, features/, logo CNV
├─ library/
│  ├─ use-cases/            danh mục mã
│  ├─ knowledge/            kho kiến thức (đã chuyển từ CNV-KNOWLEDGE-BASE, 2026-12-14)
│  ├─ projects/             tóm tắt dự án đã làm
│  ├─ case-studies/
│  ├─ sections/             mẫu chương tài liệu + khối
│  ├─ loyalty-flows/
│  ├─ miniapp/              layout ngành + module (chuyển skill zalo-miniapp-demo vào đây)
│  └─ pricing/              file xlsx chính thức + thư viện giá sinh ra từ nó
├─ builder/                 đọc plan, ghép, xuất; có cài đặt đường dẫn tới CNV-PROPOSAL/PUBLIC
├─ templates/plan.md        mẫu Kế hoạch
└─ demo/                    một dự án mẫu để kiểm tra Builder (Tiệm Mộc)

E:\PROPOSAL\CNV-PROPOSAL\PUBLIC\<DỰ-ÁN>\  ← "kho hàng" (đã có, deploy lên Cloudflare)
├─ _input/                  cậu bỏ vào: brief, logo, ảnh, plan-<phiên-bản>.md  (bị chặn, khách không mở được)
├─ index.html               proposal chính tiếng Việt          ← Builder ghi
├─ en/index.html            bản tiếng Anh                       ← Builder ghi
├─ sections/mini-app/       bản Mini App mô phỏng               ← Builder chép từ thư viện
├─ assets/                  ảnh đã tối ưu                       ← Builder ghi
└─ roi/ …                   tài liệu bổ sung (nếu có)          ← Builder ghi
```

- Dữ liệu chỉ chảy **một chiều**: thư viện ở MASTER-TEMP → đầu ra ở thư mục dự án. Không chép thư viện vào dự án, không chép dự án ngược vào MASTER-TEMP.
- Bản mới **ghi đè** bản cũ. Lịch sử nằm trong git.
- `MASTER-TEMP` không còn nằm trong `PUBLIC/`, nên Builder, thư viện và tài liệu nội bộ không bị đưa lên mạng.

## 6. Bốn loại chương

| Loại | Dùng cho | Nguồn | Ghi chú |
|---|---|---|---|
| **Tương tác** | Mini App mô phỏng | Gói trong `library/sections/` | Builder giữ nguyên và ghép vào proposal; khung điện thoại nằm sẵn trong gói; phải theo Hợp đồng Mini App |
| **Luồng** | Gallery luồng loyalty | Thư viện luồng | Mỗi luồng một thẻ, bấm mở hành trình |
| **Tài liệu** | Bối cảnh, CDP, CRM, đấu nối, case study… | Mẫu chương + khối | Thành phần hành trình nhiều điện thoại dùng được ở mọi chương |
| **Ngân sách** | Bảng giá + máy tính ROI | Thư viện giá | Tick tùy chọn tự cộng tổng; quà cộng rồi trừ |

Khung mặc định: Mở đầu → Bối cảnh → Hành trình → các chương theo mã → Case study → Ngân sách. Chương nào cũng tùy chọn.

## 7. Bốn hợp đồng (chuẩn chung)

Hợp đồng là điều kiện để một phần làm riêng vẫn lắp được vào proposal.

| Hợp đồng | Quy định | File (sẽ viết ở P1) |
|---|---|---|
| **Kế hoạch** | 10 mục của plan, trường nào bắt buộc | `templates/plan.md` |
| **Chương** | Một chương gồm những file gì, nhận dữ liệu gì, hiển thị trong tab, in PDF, đổi ngôn ngữ ra sao | `docs/SECTION_CONTRACT.md` |
| **Mini App** | Thư mục hoàn chỉnh có một trang `index.html`; tự quyết khung, màu, tính năng; có chỗ ghi số thứ tự; đủ file; không gọi mạng ngoài | `docs/MINIAPP_UPLOAD_SPEC.md` |
| **Thư viện** | Mỗi mục thư viện có thẻ: mã, tên vi/en, ngành, ngày cập nhật, nguồn | `docs/LIBRARY_RULES.md` |

## 8. Quy tắc chung

1. **Đổi khách = đổi plan, logo, màu.** Màu thương hiệu chỉ đi vào token, không sửa tay CSS.
2. **Song ngữ:** mọi chữ hiển thị có bản vi và en. Thiếu bản en thì Builder báo lỗi, không tự dịch im lặng.
3. **Không lặp dữ liệu:** mỗi thứ nằm đúng một chỗ.
4. **Hình AI hoặc mockup** luôn có dòng ghi chú cho khách.
5. **Giá chỉ lấy từ thư viện giá.** Giá đặc biệt cho một khách ghi trong plan kèm lý do.
6. **Đổi quy tắc kinh doanh** (cách tính giá, cấu trúc chương, mã mới): Claude đưa bảng lựa chọn, cậu duyệt rồi mới làm.
7. **Commit/push chỉ khi cậu bảo.** Không commit ảnh bên thứ ba có dữ liệu cá nhân và mọi bí mật.

## 9. Bộ tài liệu trong `docs/` sau khi sắp lại

| # | File | Nội dung | So với hiện tại |
|---|---|---|---|
| 00 | `00_BUC_TRANH_TONG.md` | File này | Mới |
| 01 | `01_VISUAL_GUIDELINE.md` | Màu, chữ, khoảng cách, breakpoint, token | Sửa các lỗi đã rà soát |
| 02 | `02_MASTER_LAYOUT.md` | Header, tab, footer, PDF, điều hướng bằng địa chỉ (#) | Sửa: footer chung, CTA/Hero từ cấu hình |
| 03 | `03_SECTION_CONTRACT.md` | Hợp đồng chương + 4 loại chương | Mới, thay 6 file SECTION_01–06 |
| 04 | `MINIAPP_UPLOAD_SPEC.md` | Hợp đồng Mini App | Đã có, 2026-12-17 |
| 05 | `05_LIBRARY_RULES.md` | Quy tắc thư viện, mã, biến thể | Mới |
| 06 | `06_TECHNICAL_SPEC.md` | Builder chạy thế nào, cấu trúc file | Mới (docs cũ ghi "chưa code" nhưng code đã có) |
| 07 | `07_PRICING_RULES.md` | Cấp gói, cách trình bày ưu đãi, cập nhật từ xlsx | Mới |
| — | `ROADMAP.md` | Việc theo giai đoạn, trạng thái | Thay `PROJECT_STATUS.md` |

Các file `SECTION_01`–`06` và `LOYALTY_FLOW_GUIDELINE` không bỏ đi: phần mô tả riêng của từng chương chuyển thành ghi chú trong thư mục mẫu chương tương ứng ở `library/sections/`.
