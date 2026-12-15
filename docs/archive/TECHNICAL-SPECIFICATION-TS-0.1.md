# TECHNICAL SPECIFICATION — HỆ SINH THÁI PROPOSAL CNV (MASTER TEMPLATE)

**Phiên bản:** TS-0.1 (trình duyệt) · **Ngày:** 14/12/2026 · **Người lập:** Claude (dựa trên bộ Mô tả Visual V1.3 + báo cáo tiến độ 14/12/2026)
**Tài liệu nền:** MASTER_TEMPLATE_DATA_STRUCTURE V1.3, MASTER_LAYOUT_GUIDELINE, VISUAL_GUIDELINE, LOYALTY_FLOW_GUIDELINE, SECTION_01–06 · **Nguyên liệu:** kit visual-master-temp, gói RedWok, 2 spec H2B, skill zalo-miniapp-demo, 12 sheet báo giá

> Tài liệu này **không định nghĩa lại** schema V1.3 — V1.3 đã chốt. TS chỉ pin phạm vi code, contract thực thi, nguồn dữ liệu và tiêu chí nghiệm thu để mở gate lập trình theo đúng kỷ luật "không lập trình trước khi TS được phê duyệt".

---

## 1. Mục tiêu & phạm vi của lần code đầu

**Mục tiêu:** từ PoC RedWok (làm tay) và kit prototype hiện có, dựng được **chuỗi sinh proposal hoàn chỉnh**: client manifest → engine ghép module qua Master Layout → web tương tác xuất `dist/<slug>/` → PDF in được.

**Trong phạm vi (lần duyệt này):**

| Thành phần | Nội dung code | Tài sản xuất phát |
|---|---|---|
| Engine (M1) | `build.mjs`: shell Master Layout (header/tabs/footer) + ghép **N section** theo khóa tab + pin version; validate mở rộng | kit `kit/` hiện tại (đang ghép 1 section) + 8 artboard .dc.html (tham chiếu giá trị, không copy) |
| Quy chuẩn module (M2) | `MODULE_AUTHORING.md` + khung module trống + script `new-module.mjs` + validate mở rộng | Mô hình `section:mini-app` (module.json + schema.json + preview) làm chuẩn mẫu |
| Mini App Builder (M3) | tách brand/data khỏi simulator; builder chọn khuôn + module A–P; nhập SP bằng ảnh → JSON theo schema | skill zalo-miniapp-demo + 3 bản demo thật (RedWok, H2B ×2) |
| Thư viện (M4) | kit hóa S01, S03+S07, S04–S06, 14 loyalty flows, case-study entries | RedWok + 12 sheet + thư viện knowledge CNVCDP |

**Ngoài phạm vi (để sau, đúng kế hoạch):** BA/AI pipeline (GĐ4), UI quản trị thư viện, phân quyền. PDF export (GĐ5) được code ở **cuối** chuỗi M1–M4, sau khi web đã đạt chuẩn trình khách.

---

## 2. Kiến trúc engine — contract thực thi

### 2.1 Chuỗi build

```
clients/<slug>/
  client.json      ← brand + danh sách module (id + version ghim) + content theo schema.json từng module
  ├── scripts/build.mjs
  │     1. validate manifest (khóa, version tồn tại trong registry, hex màu khách)
  │     2. resolve từng module trong registry.json → thư mục module
  │     3. đọc shell.html (Master Layout): header + tabs (từ nhãn khóa trong proposal.json) + footer
  │     4. mount từng section vào slot theo data-module/data-slot/data-unit (Module Mount Contract của MASTER_LAYOUT_GUIDELINE)
  │     5. tô token --client-* bằng giá trị client.json (kiểm hex trước khi ghi)
  │     6. ghi dist/<slug>/index.html + assets
  └── registry.json   ← Builder tự sinh (nguồn sự thật cho AI/BA tra cứu; AI không đọc module lẻ)
```

### 2.2 Quy tắc cứng (không thỏa hiệp)

1. **Master Layout là shell duy nhất** — section không tự mang header/tab; proposal = shell + N section mount theo khóa.
2. **ID module bất biến** (`product:id`); gọi theo `@MAJOR.MINOR.PATCH`, ghim trong proposal.json; đổi hành vi = bump version + `replaces`/`changelog`.
3. **Phân loại nằm trong module.json, không nằm trong ID:** `product` (enum cứng `cdp|crm-work|loyalty|mini-app|platform`), `section`, `industry`, `tier`, `evidence` (docs/case), `tags` tự do. Enum định nghĩa trong **TAXONOMY.md**, validate.mjs bắt sai giá trị.
4. **AI chỉ điền trường được schema.json cho phép** trong từng module — không đụng code, không tự deploy.
5. **`promo_month` là biến cấp hệ thống**, không phải trường client: khai báo 1 chỗ (system config), mọi proposal sinh trong tháng tự mang ưu đãi hiện hành; schema section Báo giá có trường riêng nhận biến này.
6. **Mobile 390px bắt buộc duyệt** từng section (mục 12.1 MASTER_LAYOUT_GUIDELINE) trước khi kết nạp thư viện.

### 2.3 Nguồn dữ liệu từng section

| Section | Nguồn | Ghi chú |
|---|---|---|
| S01 Tổng quan | RedWok (FnB) | ngành khác thêm khi có khách thật |
| S03 Báo giá + S07 Tiến độ | 12 sheet xuất HTML (136 dòng, 41 add-on, Combo, Unlimit, Affiliate, Timeline 21 ngày) | schema bảng: STT/Tính năng/Diễn giải/Năm đầu/Gia hạn/Ghi chú + `promo_month` |
| S04 POS (3 trường hợp: sẵn có/API/webhook) | RedWok webhook + docs | tách 3 mẫu thành module độc lập |
| S05 CDP, S06 CRM Work | RedWok customer-360/omnichannel + playbooks | liệt kê trước theo Task #5 rồi kit hóa |

---

## 3. Tiêu chí nghiệm thu theo mốc

| Mốc | Bằng chứng nghiệm thu |
|---|---|
| **M1** Engine | Mở `dist/demo/index.html`: bấm tab Tổng quan → Mini App → Báo giá mượt; manifest thiếu section hoặc pin sai version → validate từ chối build; đổi `--client-*` → màu đổi toàn cục không sót chỗ cứng |
| **M2** Quy chuẩn | `new-module` dựng khung xanh ngay; kit hóa module thứ 2 theo đúng quy trình; **giao thử 1 AI khác làm module thứ 3 vẫn đạt chuẩn** |
| **M3** Builder | Kéo ảnh sản phẩm vào → ra JSON chuẩn schema; chọn khuôn + bật/tắt module A–P ra simulator chạy được; data/màu khách không còn hardcode (0 match màu RedWok trong code chung) |
| **M4** Thư viện | Mỗi module mới validate xanh + qua gate 390px; case-study entry RedWok + H2B vào thư viện theo format playbook |

---

## 4. Các mục bỏ ngỏ — chờ quyết của chủ dự án

| # | Câu hỏi | Ảnh hưởng nếu chậm |
|---|---|---|
| Q1 | **Repo đích:** kit trong `visual-master-temp` trở thành gốc chính thức không? (hoặc migrate về `CNV-PROPOSAL/MASTER-TEMP`?) | Mọi việc kit hóa phía sau cần biết gốc để commit vào đâu |
| Q2 | **Bộ giá 2026 hiện hành:** mốc "THÁNG X/2025" trong sheet — số giá nào có hiệu lực nay? | S03 lấy số liệu nào để đổ |
| Q3 | **Cửa sổ duyệt 390px:** ai duyệt, duyệt bằng gì (ảnh artboard hay bản dựng web) — TS đề xuất: duyệt ảnh chụp Edge headless (skill miniapp đã có script) | Tốc độ kết nạp module vào thư viện |
| Q4 | **Case-study entries** viết trước hay sau M1? TS đề xuất **trước** (nguyên liệu đủ, không đụng code, không vấp gate) | Chỉ ảnh hưởng lịch, không ảnh hưởng kiến trúc |

---

## 5. Điều khoản thực thi

- Duyệt bản TS này = mở gate code cho M1→M4 theo phạm vi mục 1. Sửa phạm vi = bump TS version, không sửa ngầm.
- Quy trình 1 module mới: TS module 5 dòng (nếu khác khung trống) → `new-module` → code → validate xanh → duyệt 390px → kết nạp registry.
- Mọi số liệu "Đã xác minh/Cần xác nhận" của thư viện knowledge giữ nguyên kỷ luật khi vào proposal.
- Không tự deploy Cloudflare Pages đến khi chủ dự án ra lệnh (path đã định sẵn trong README kit).
