# BÁO CÁO TIẾN ĐỘ — HỆ SINH THÁI PROPOSAL CNV (MASTER TEMPLATE)

**Ngày lập:** 14/12/2026 · **Soi theo:** kế hoạch gốc đề xuất đầu thread — GĐ0 (nền móng dữ liệu) + 5 giai đoạn triển khai GĐ1–GĐ5
**Nguồn:** toàn bộ tài sản đã khảo sát trực tiếp trong phiên (knowledge base, gói RedWok, 2 app H2B, skill zalo-miniapp-demo, bộ Mô tả Visual V1.3, visual-master-temp gồm 8 artboard + kit, bộ báo giá xuất từ Google Sheets)

**Ký hiệu:** ✅ hoàn thành · 🔶 có một phần, thiếu mảnh cụ thể (ghi rõ) · ❌ chưa bắt đầu
**% hoàn thành là ước lượng theo phạm vi hạng mục của kế hoạch gốc, không phải số tuyệt đối.**

---

## Tóm tắt điều hành

| Giai đoạn | Phạm vi kế hoạch gốc | Tiến độ | Nút thắt còn lại |
|---|---|---:|---|
| GĐ0 · Nền móng dữ liệu | schema, manifest, brand kit, kiểm kê | **~90%** | case-study entry + xác nhận ngày hiệu lực bộ giá |
| GĐ1 · Layout + render engine | master layout, engine manifest→HTML→PDF, pilot end-to-end | **~70%** | ghép Master Layout vào build; xuất PDF |
| GĐ2 · Thư viện nội dung | sections, POS 3 mẫu, CDP/CRM, loyalty, UI quản trị, connector sheet | **~35%** | kit hóa 6 section + flows; UI quản trị (đúng kế hoạch để sau) |
| GĐ3 · Simulator Mini App | khung + theming + module luồng theo ngành | **~65%** | tách brand/data khỏi code; builder chọn module + nhập SP bằng ảnh |
| GĐ4 · Business Analyst (AI) | index theo tag, pipeline đề xuất, human-in-the-loop | **~15%** | nền tảng đã sẵn, pipeline chưa dựng (đúng kế hoạch để sau cùng) |
| GĐ5 · Hoàn thiện | PDF in, versioning, phân quyền, deploy | **~20%** | PDF đã quy định chưa code; deploy path đã định chưa chạy |

**Nhận định chính:** không có mảnh nào làm sai hướng. Schema (V1.3), kit prototype, skill miniapp và các proposal thực tế khớp nhau về mô hình dữ liệu. Nút thắt duy nhất của toàn hệ thống là **engine lắp ghép nhiều section (ghép Master Layout vào build)** và **bộ quy chuẩn cho AI tạo module mới** — sau hai mảnh này, thư viện chỉ còn là việc gom dần theo chuẩn.

---

## GĐ0 — Nền móng dữ liệu (~90%)

| Hạng mục kế hoạch gốc | Trạng thái | Bằng chứng |
|---|---|---|
| Kiểm kê dữ liệu CNV (năng lực, case study, báo giá, CDP/CRM) | ✅ (case study 🔶) | Thư viện knowledge CNVCDP: 279 file md crawl từ docs.cnvcdp.com (08/12/2026), 3 tầng `raw/` → `knowledge/` → `playbooks/`, có SOURCE_INDEX ánh xạ từng trang, product-catalog + capability-matrix, 10 module overview, 72 playbooks theo format thống nhất (frontmatter `use_case`, mục Khi nên đề xuất/Khám phá/Thiết kế/Đo lường), kỷ luật xác minh "Đã xác minh/Cần xác nhận". Báo giá: 12 sheet xuất HTML (Total 136 dòng, 41 add-on có giá, Combo, Unlimit, Affiliate 4 gói, Timeline 21 ngày). Case study RedWok + H2B có thật ở dạng gói file nhưng **chưa được lập entry trong thư viện** |
| Định nghĩa Module Schema + danh mục module | ✅ (vượt kế hoạch) | Bộ "Mô tả Visual" V1.3 — MASTER_TEMPLATE_DATA_STRUCTURE mục 3A: 4 loại module (`shell:`/`shared:`/`section:`/`flow:`), `module.json` đầy đủ trường, ID bất biến, version `MAJOR.MINOR.PATCH` ghim trong proposal, `data-module`/`data-unit`/`data-slot`, Builder chặn lỗi. Danh mục module miniapp A–P trong skill screens.md |
| Định nghĩa Proposal Manifest | ✅ | `proposal.json` (spec mục 3A.5–3A.6: khóa + phiên bản ghim + nhãn tab + content) + `clients/demo/client.json` chạy thật trong kit |
| Thiết kế brand kit schema | ✅ | VISUAL_GUIDELINE (đủ token màu/chữ/gradient/họa tiết CNV) + `kit/core/tokens.css` với cơ chế `--client-*` đổi theo khách, build.mjs kiểm hex màu khách |
| Chọn ngành pilot | ✅ | FnB (RedWok) — và vượt kế hoạch: có thêm bán lẻ/đại lý (H2B 2 bản) |

**Còn thiếu để khép kín GĐ0:** (1) viết case-study entry RedWok + H2B theo format playbook vào thư viện knowledge; (2) tài liệu nội bộ (chính sách, triển khai) — đã ghi sẵn trong PROCESSING_QUEUE. *Ghi chú thiết kế từ aaron: hàng "CHƯƠNG TRÌNH ƯU ĐÃI THÁNG X/2025" trong sheet không phải dữ liệu lỗi mà là hàng chiến thuật bán hàng cố định có trong mọi báo giá, đổi theo tháng để đẩy khách chốt sớm trong tháng — schema section Báo giá cần trường riêng cho ưu đãi theo tháng.*

---

## GĐ1 — Proposal layout + render engine (~70%)

| Hạng mục | Trạng thái | Bằng chứng |
|---|---|---|
| Master layout: design token + bộ component | ✅ thiết kế / 🔶 implement | Thiết kế: VISUAL_GUIDELINE + 8 artboard Claude Design (Master Layout Main.dc.html + S01–S07 riêng, chạy được, bấm tab đổi section). Implement: `kit/core/tokens.css` + `base.css` có thật; **Master Layout chưa được cắm vào build script** |
| Render engine manifest → HTML → PDF | 🔶 | `kit/scripts/build.mjs` đọc client.json → tra registry → ghép module theo khóa + phiên bản → `dist/<slug>/`. Đang ghép **một** section; thiếu: ghép nhiều section qua Master Layout (header/tabs/footer), và **PDF export chưa code** (đã quy định đầy đủ trong guideline: bảng chuyển đổi web→PDF, A4 dọc lề 15mm) |
| Bằng chứng kiến trúc: proposal hoàn chỉnh end-to-end bằng tay | ✅ (vượt kế hoạch) | Proposal RedWok: web tương tác 6 section (Tổng quan, Mini App, Loyalty, POS-CDP, Omnichannel, Customer 360), tab điều hướng, lightbox, responsive — chất lượng trình bày đạt chuẩn gửi khách. Kèm kit demo build xanh |

---

## GĐ2 — Thư viện nội dung (~35%)

| Hạng mục | Trạng thái | Bằng chứng |
|---|---|---|
| Section Tổng quan theo ngành | 🔶 | Artboard S01 + section tổng quan RedWok (ngành FnB, chất lượng tốt). Chưa kit hóa theo module.json; chưa có các ngành khác (FMCG, Spa, giáo dục…) |
| Đấu nối POS (3 trường hợp) | 🔶 | Artboard S04 + RedWok có mẫu webhook thực tế (kiến trúc: POS → webhook → CDP với 9 module). 3 mẫu chuẩn (sẵn có / API / webhook) chưa tách thành module độc lập |
| Module CDP | 🔶 | Artboard S05 + RedWok customer-360 (gallery portal 16 ảnh, KPI, flow). Chưa kit hóa |
| CRM CNV Work | 🔶 | Artboard S06 + RedWok omnichannel (inbox đa kênh, metrics). Chưa kit hóa |
| Thư viện Loyalty gắn case study | 🔶 | 14 chương trình loyalty tách file (membership → referral → gamification), LOYALTY_FLOW_GUIDELINE định nghĩa 4 loại flow (Static/Motion/Code-based/Mobile Journey) + 2 artboard flow mẫu. **Entry case study chưa viết** |
| Section Báo giá + Tiến độ | 🔶 | Artboard S07 có; nguồn dữ liệu có (12 sheet); **chưa nối sheet → section** — schema bảng đã rõ (STT/Tính năng/Diễn giải/Năm đầu/Gia hạn/Ghi chú), Timeline 9 hạng mục |
| UI quản trị thư viện | ❌ | Đúng kế hoạch để sau; quy trình thay thế tạm thời: chỉnh client.json + chạy validate |
| Connector Google Sheet | 🔶 | Đã có dữ liệu xuất HTML thay thế; connector tự động chưa code. web_fetch đến Google bị chặn egress — dùng file xuất là phương án hiện hành |

**Đã đạt chuẩn thư viện đầu tiên:** `section:mini-app` trong kit — đầy đủ module.json + schema.json (giới hạn trường agent được điền) + preview spec. Đây là "một cái có trước" đúng như định hướng.

---

## GĐ3 — Simulator Zalo Mini App (~65%)

| Hạng mục | Trạng thái | Bằng chứng |
|---|---|---|
| Khung điện thoại + layout chung | ✅ | 3 bản demo chạy thật; spec iPhone 16 chuẩn (393×852, scale 1,2×) trong SECTION_02; khung 3 cột 22:36:42 |
| Theming theo brand khách | 🔶 | Chiều proposal: `--client-*` đã có. Chiều miniapp: **chưa tách** — ~65 chỗ hardcode màu RedWok, data khách hardcode trong app.js, logo sprite toạ độ cứng |
| Module luồng tính năng theo ngành | ✅ catalog / 🔶 module hóa | Catalog đầy đủ: screens.md A–P (khung, OA, giỏ, đơn, affiliate, đại lý, tin nhắn OA, tin tức…); 2 khuôn chuẩn (Chung/Retail, Daily/Đại lý) + RedWok/Rewards. **Chưa tách thành module rời bật/tắt được** — hiện trạng 2 bản H2B trùng 87% chứng minh ranh giới core/module đã xác định đúng |
| Trục phân loại | ✅ | Rewards App / General App / Retails App (Đại lý) — 3 template type có bản mẫu thật |

**Tài sản đột phá ngoài kế hoạch:** skill `zalo-miniapp-demo` — nhà máy GĐ3 hoàn chỉnh: `new-project.js` dựng dự án 1 lệnh, syntax-check + chụp màn hình Edge headless + flow-test tự động, brief-template, playbook quy trình 8 bước, "Bài học đã trả giá" (anti-flicker, KEEP_SCROLL, fitPhone, khóa sessionStorage riêng…).

---

## GĐ4 — Business Analyst / AI (~15%)

| Hạng mục | Trạng thái | Bằng chứng |
|---|---|---|
| Index thư viện theo tag | 🔶 | Trường `tags` đã có trong module.json; playbook knowledge có frontmatter `use_case`; chưa vận hành index tổng cho BA tra |
| Nền tảng cho AI điền manifest | ✅ | schema.json trong kit giới hạn chính xác trường AI được điền — điều kiện tiên quyết của "BA chỉ chọn, không đụng code" |
| Pipeline đề xuất (hồ sơ khách → sections/flows/modules) | ❌ | Chưa dựng — đúng kế hoạch để sau cùng |
| UI human-in-the-loop | ❌ | Chưa dựng; thiết kế Builder 5 màn hình trong tài liệu đã bao gồm khung này |

---

## GĐ5 — Hoàn thiện (~20%)

| Hạng mục | Trạng thái | Bằng chứng |
|---|---|---|
| Xuất PDF chất lượng in | 🔶 | Quy định đầy đủ trong MASTER_LAYOUT_GUIDELINE mục 9 (bảng chuyển đổi web→PDF, A4 dọc lề 15mm, chống cắt khối); chưa code |
| Versioning / lịch sử | 🔶 | Thiết kế xong (module version MAJOR.MINOR.PATCH + ghim trong proposal + `replaces`/`changelog`); chưa vận hành qua Builder |
| Phân quyền | ❌ | Chưa |
| Deploy | 🔶 | Path đã định: Cloudflare Pages, `build-all.mjs`, `dist/<slug>/`, noindex + robots chặn tìm kiếm (README kit); chưa deploy |

---

## Tài sản ngoài kế hoạch gốc (đột phá)

1. **Bộ Mô tả Visual V1.3** — Module Schema hoàn chỉnh với gate kỷ luật ("không lập trình trước khi Tech Spec duyệt", "mobile 390px bắt buộc duyệt", "không tự deploy") — chất lượng quản trị dự án hiếm gặp ở giai đoạn ý tưởng.
2. **Kit prototype** — engine build + validate chạy được, không dependency, Node 18+.
3. **Skill zalo-miniapp-demo** — dây chuyền sản xuất miniapp có kiểm định tự động.
4. **2 file SPEC H2B** — văn phong spec chuẩn nghiệp vụ (bảng vai trò, quy tắc MINH HỌA, mẫu tin OA có đích, câu hỏi mở cho khách, nguồn docs, mục "cần cung cấp để chuyển từ minh họa sang thật").
5. **Bộ báo giá số hóa** — 12 sheet cấu trúc đồng nhất, sẵn sàng trở thành nguồn dữ liệu section Báo giá.

---

## Khoảng trống còn lại & thứ tự ưu tiên đề xuất

| Mốc | Việc | Bằng chứng hoàn thành |
|---|---|---|
| **M0** | Technical Specification ngắn (1–2 trang) trình duyệt | Chủ dự án duyệt |
| **M1** | Engine hoàn chỉnh: cắm Master Layout vào build, ghép nhiều section | Mở `dist/demo/index.html`, bấm tab Tổng quan → Mini App → Báo giá mượt |
| **M2** | Bộ quy chuẩn tạo module cho AI (MODULE_AUTHORING + khung trống + validate mở rộng) + kit hóa module thứ 2 theo đúng quy trình | validate xanh; giao thử cho AI khác vẫn ra module đạt chuẩn |
| **M3** | Mini App Builder: chọn khuôn/module, khai báo khách, **nhập sản phẩm bằng chụp màn hình → AI xuất JSON theo schema** | Kéo ảnh vào, ra bảng dữ liệu sản phẩm chuẩn schema |
| **M4** | Thư viện làm dần: kit hóa S01/S03+S07 (nối sheet)/S04–S06, flows, case-study entries | Mỗi module mới validate xanh |

**Phụ thuộc chờ xử lý:** xác nhận ngày hiệu lực bộ giá; quyết định cấu trúc repo đích (kit làm gốc chính thức ở đâu); case-study entries.

---
*Báo cáo lập từ khảo sát thực tế toàn bộ tài sản nêu trên trong phiên ngày 14/12/2026. Mọi khẳng định "có" đều đã mở file/đọc nội dung kiểm chứng; khẳng định "chưa" đều đã tìm kiếm trong phạm vi folder được cấp quyền truy cập.*
