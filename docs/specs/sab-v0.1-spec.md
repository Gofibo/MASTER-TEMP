> **Bản ý tưởng ban đầu, chỉ để tham khảo.** Nhiều điểm đã đổi. Đọc [sab-ban-giao.md](sab-ban-giao.md) trước.

# CNV Mini App — Super App Base (SAB v0) & Local Builder
> **Tài liệu đặc tả dự án & Technical Spec dành cho AI Coding Agent (Claude Code)**  
> Phiên bản: `v0.1` | Ngày tạo: `2026-12-17`

---

## 1. Mục tiêu dự án

Xây dựng hệ thống **Super App Base (SAB v0)** kết hợp trình đóng gói cục bộ để tạo nhanh các bản mô phỏng Zalo Mini App theo chuẩn **CNV Master Proposal Template — V1.2** (`section:mini-app`).

Thay vì dựng thủ công từng gói khách hàng hoặc xây một công cụ No-code kéo-thả nặng nề, hệ thống áp dụng mô hình **Headless Template / Data-Driven**:
- **Tách đôi hoàn toàn** phần **Lõi cố định (`super-app-base/`)** và phần **Biến số khách hàng (`clients/<slug>/`)**.
- **AI (Claude/Gemini)** chỉ tạo và chỉnh sửa 3 file JSON trong `clients/<slug>/` (từ ảnh chụp màn hình web/fanpage/catalogue của khách) — **không sửa trực tiếp vào mã nguồn lõi SAB**.
- **Build Script (`scripts/build.js`)** tự động gộp lõi SAB + dữ liệu khách thành gói chuẩn `window.cnvMiniDemo` (`demo.js`, `client.css`, `assets/`) nạp thẳng vào Proposal Builder hoặc kèm khung `frame/` để mở xem trước cục bộ mà không bị lỗi CORS.

---

## 2. Nguyên tắc kiến trúc & Ràng buộc bắt buộc

1. **Không sửa trực tiếp lõi SAB cho từng khách hàng:** Mọi thay đổi về thương hiệu, màu sắc, font, sản phẩm, giá, voucher, tin tức, bật/tắt tính năng phải đi qua 3 file JSON trong `clients/<slug>/`.
2. **Đóng gói chuẩn hợp đồng `window.cnvMiniDemo`:**
   - File `demo.js` đầu ra bọc trong 1 IIFE duy nhất, gán đúng đối tượng:
     ```js
     window.cnvMiniDemo = { features, icon, initial, render, act };
     ```
   - Không truy cập `document` ở ngoài hàm khi nạp script.
   - Không dùng `onclick` inline, không gọi API bên ngoài, không tải URL `https://`, không lưu/gửi dữ liệu thật.
   - Mọi `id` trong `features` và `subs` phải duy nhất; `render(id, state)` phải xử lý đủ mọi `id`.
3. **Chuẩn `client.css`:**
   - Chỉ khai báo biến màu trên `.mini .phone` (`--client-brand`, `--client-brand-soft`, `--client-brand-text`, `--client-screen-bg`, `--client-font`, `--client-font-size`, `--client-radius`) và style bên trong `.mini .app-content`.
   - Không dùng `@import`, không tải font/ảnh mạng ngoài, không thay đổi kích thước/vị trí khung iPhone 16 bên ngoài.
   - Không dùng màu Visual Guideline của CNV cho giao diện bên trong điện thoại.
4. **Quy chuẩn đóng gói sản phẩm + giá:** Gom chung tên sản phẩm, giá gốc (`op`), giá bán (`p`), quy cách (`sz`), tồn kho (`stock`) và đường dẫn ảnh (`img`) vào **một file duy nhất `catalog.json`** để tránh lệch ID dẫn đến lỗi `NaN` / `undefined`.
5. **Quy chuẩn Visual:** Toàn bộ thành phần nhấn màu trong `super-app-base/base.css` (header, nút hành động chính, viền chọn, badge, icon active, công tắc toggle) phải dùng biến `var(--client-*)` / `var(--g)`, tuyệt đối không hardcode mã màu `#111` hay `#efefef`.
6. **Không lỗi CORS khi mở cục bộ:** `build.js` phải nhúng thẳng JSON vào biến `const __CLIENT_DATA__ = ...` ở đầu file `demo.js`, không dùng `fetch()` đọc file `.json` lúc chạy.

---

## 3. Cấu trúc thư mục chuẩn

```text
cnv-miniapp-sab/
├── frame/                        # Khung Master Frame V1.2 (Preview & Export độc lập)
│   ├── index.html
│   ├── mini-app.css
│   └── mini-app.js
├── super-app-base/               # LÕI CỐ ĐỊNH — Khóa lại, không sửa cho từng khách
│   ├── demo-engine.js            # Engine chuyển đổi từ H2B-Global-Mini-App/demo.js
│   └── base.css                  # CSS chuyển đổi từ H2B-Global-Mini-App/client.css
├── clients/                      # BIẾN SỐ — Mỗi khách hàng 1 thư mục con
│   └── h2b-global/               # Khách mẫu trích xuất từ H2B-Global-Mini-App-v1.2.0
│       ├── theme.json
│       ├── catalog.json
│       ├── simulation.json
│       └── assets/               # 17 ảnh gốc (.jpg)
├── scripts/
│   ├── build.js                  # Gộp super-app-base + clients/<slug> -> dist/
│   └── validate.js               # Kiểm tra tự động các điều kiện bắt buộc trước khi giao
├── app/                          # (Phase 4) Giao diện Local Desktop App Builder (React + Tauri)
└── dist/                         # Kết quả đầu ra cuối cùng
    └── <BrandName>-Mini-App/
        ├── demo.js
        ├── client.css
        ├── assets/
        └── (index.html, mini-app.css, mini-app.js nếu build với cờ --standalone)
```

---

## 4. Hợp đồng dữ liệu (Data Contracts)

### 4.1. `clients/<slug>/theme.json`
Quản lý nhận diện thương hiệu, biến CSS và bật/tắt tính năng.

```json
{
  "brandName": "H2B Global",
  "shortName": "H2B",
  "tagline": "Beauty from Korea.",
  "logo": "assets/h2b-logo.jpg",
  "homeBanner": "assets/banner-home.jpg",
  "theme": {
    "brandColor": "#111111",
    "brandSoftColor": "#efefef",
    "brandTextColor": "#ffffff",
    "screenBgColor": "#f2f2f2",
    "fontFamily": "Inter, -apple-system, \"Segoe UI\", Arial, sans-serif",
    "baseFontSize": 14,
    "borderRadius": 12
  },
  "enabledFeatures": ["home", "list", "flash", "cart", "offers", "news", "account", "oa"]
}
```

### 4.2. `clients/<slug>/catalog.json`
Quản lý danh mục và danh sách sản phẩm (dùng chung với màn hình Danh sách sản phẩm, Chi tiết sản phẩm, Giỏ hàng, Thanh toán, Flash Sales).

```json
{
  "cats": ["Tất cả", "Chăm sóc da", "Làm sạch", "Chống nắng", "Dưỡng ẩm"],
  "products": [
    {
      "id": 1,
      "n": "Tinh chất phục hồi da",
      "sz": "30ml",
      "c": "Chăm sóc da",
      "p": 590000,
      "op": 690000,
      "stock": 185,
      "col": "#c9a77c",
      "shape": "bottle",
      "img": "assets/sp-serum.jpg",
      "d": "Mô tả ngắn gọn công dụng và cách dùng."
    }
  ]
}
```
- `cats[0]` luôn là `"Tất cả"`.
- Nếu sản phẩm chưa có ảnh, đặt `"img": ""` để `demo-engine.js` tự hiển thị hình minh họa SVG theo trường `shape` (`bottle`, `jar`, `tube`, `pump`, `spray`).

### 4.3. `clients/<slug>/simulation.json`
Quản lý các luật chơi nghiệp vụ và dữ liệu mô phỏng thay đổi thường xuyên.

```json
{
  "shipFee": 30000,
  "freeShipMin": 500000,
  "flashDurationHours": 2.25,
  "flashSales": {
    "1": { "price": 449000, "total": 200, "sold": 132 }
  },
  "vouchers": [
    {
      "id": "welcome",
      "code": "H2BNEW10",
      "type": "pct",
      "val": 0.10,
      "min": 0,
      "big": "10%",
      "unit": "GIẢM",
      "title": "Chào mừng thành viên mới",
      "desc": "Giảm 10% cho đơn hàng đầu tiên."
    }
  ],
  "memTiers": [
    { "n": "Member", "min": 0, "sh": "pump", "b": ["Tỷ lệ tích điểm: 1.000đ = 1 điểm."] }
  ],
  "newsTabs": ["Tất cả", "Chăm sóc da", "Tin H2B"],
  "news": [
    {
      "id": 1,
      "t": "Tiêu đề bài viết",
      "c": "Tin H2B",
      "img": "assets/banner-home.jpg",
      "fit": "cover",
      "tm": "09:27, 08/12/2026",
      "v": 66,
      "pid": 1,
      "b": ["Đoạn nội dung 1."]
    }
  ],
  "demoUser": { "name": "Nguyễn Minh Anh", "phone": "0912 345 456", "birth": "1995-08-20", "gender": "Nữ", "email": "" },
  "demoOrder": { "id": "DH612058H2B", "date": "10/12/2026", "pay": "bank", "items": [{ "id": 1, "q": 1 }] }
}
```
- Mọi ID sản phẩm trong `flashSales`, `news[].pid`, `demoOrder.items[].id` phải tồn tại trong `catalog.json`.

---

## 5. Technical Spec — Thứ tự triển khai (Task Checklist)

### Phase 1: Xây dựng lõi SAB v0 & Build Pipeline (Làm ngay)
- [ ] **Task 1.1 — Refactor `super-app-base/demo-engine.js`:**
  - Lấy mã nguồn gốc từ `H2B-Global-Mini-App/demo.js`.
  - Thay toàn bộ hằng số cứng (`CATS`, `P`, `SHIP`, `FREESHIP`, `VOUCHERS`, `FLASH_DURATION`, `FLASH`, `MEM_TIERS`, `NEWS_TABS`, `NEWS`, `ME`, `ORD`, tên thương hiệu, logo, banner) bằng tham chiếu tới `const CD = window.__CLIENT_DATA__ || __CLIENT_DATA__;`.
  - Thay các chuỗi cứng `'H2B Global'` / `'H2B'` trong tiêu đề, thẻ chia sẻ, tin nhắn OA/ZNS bằng biến `CD.theme.brandName` / `CD.theme.shortName`.
  - Lọc mảng `features` và `bottomTabs` dựa trên `new Set(CD.theme.enabledFeatures)`.
- [ ] **Task 1.2 — Refactor `super-app-base/base.css`:**
  - Lấy mã nguồn gốc từ `H2B-Global-Mini-App/client.css`.
  - Gắn `font-family: var(--client-font)` và `font-size: var(--client-font-size)` vào `.mini .app-content .h2b-demo`.
  - Thay màu cứng `#111` tại các thành phần nhấn thương hiệu (`.top`, `.hero-wrap::before`, `.bigbtn`, `.bf`, `.plus`, `.vc .st`, `.vc .ft button`, `.pill`, `.fbtns .s`, `.oacard .r button`, `.fsr .buy`, `.cb.on`, `.sw input:checked + span`) bằng `var(--g)` và `var(--client-brand-text, #fff)`.
  - Thay border-color cứng ở `.bo`, `.bag`, `.sbtn`, `.oacard`, `.adc.sel` bằng `var(--g)`.
  - Gắn `border-radius: var(--client-radius, 12px)` cho các khối chính (`.bigbtn`, `.btn`, `.pc`, `.bnr`, `.shortcuts`).
- [ ] **Task 1.3 — Tạo `scripts/build.js`:**
  - Nhận tham số `<slug>` (ví dụ `node scripts/build.js h2b-global`) và cờ tùy chọn `--standalone`.
  - Đọc 3 file JSON trong `clients/<slug>/`.
  - Sinh `dist/<Brand>-Mini-App/client.css` (chèn block `.mini .phone { --client-*: ... }` lên đầu `base.css`).
  - Sinh `dist/<Brand>-Mini-App/demo.js` (chèn `const __CLIENT_DATA__ = ...;` lên đầu `demo-engine.js`).
  - Copy toàn bộ `clients/<slug>/assets/` sang `dist/<Brand>-Mini-App/assets/`.
  - Nếu có cờ `--standalone`, copy thêm toàn bộ file trong `frame/` sang thư mục xuất ra.
- [ ] **Task 1.4 — Tạo `scripts/validate.js`:**
  - Tự động kiểm tra: (1) đủ 3 file JSON đúng cú pháp, (2) không trùng `id` trong `features`/`subs`, (3) mọi `img` khác rỗng đều tồn tại file trong `assets/`, (4) không chứa `https://` hoặc `onclick=` trong `demo.js`, (5) không chứa `@import` trong `client.css`, (6) ID sản phẩm trong `simulation.json` khớp `catalog.json`.

**Nghiệm thu Phase 1:**
- Build `h2b-global` ra kết quả tương đương bản gốc.
- Đổi `brandColor` sang `#0F766E` và bỏ `"flash"`, `"news"` khỏi `enabledFeatures` → chạy lại `build.js` thấy toàn bộ màu nhấn đổi theo và 2 tính năng bị ẩn sạch sẽ, không lỗi console.

### Phase 2: Dựng khung Master Frame V1.2 (`frame/`)
- [ ] **Task 2.1:** Tạo `frame/index.html`, `frame/mini-app.css`, `frame/mini-app.js` theo đặc tả V1.2:
  - Nền `linear-gradient(135deg, #101322 0%, #1B1D35 60%, #352152 100%)` + Ambient Glow.
  - Font ngoài điện thoại: `Be Vietnam Pro`.
  - Bố cục desktop (`>=1100px`): 3 cột `3fr : minmax(0, 413px) : 5fr`, gap `24px`.
  - Khung iPhone 16 bằng CSS (`aspect-ratio: 71.6 / 147.6`), Dynamic Island, status bar `50px`, vùng `#screen` `393 × 802px` ở cỡ chuẩn.
  - Cột trái hỗ trợ accordion `subs` (chỉ tính năng có `subs` mới hiện mũi tên sổ ra).
  - Cột phải hiển thị `MODULE XX / YY`, trạng thái, `intro`, `purpose`, `steps`.
  - Nút `Reset Demo` đặt giữa dưới khung điện thoại, khôi phục sạch `initial()`.
  - Nút `Fullscreen` ở góc trên bên phải ngoài khung điện thoại; giữ chung state với Preview.
  - Responsive tablet (`768–1099px`) và mobile (`<768px`).

**Nghiệm thu Phase 2:**
- Mở trực tiếp `dist/H2B-Global-Mini-App/index.html` trên Chrome (`file://`), không lỗi CORS, thao tác mượt toàn bộ luồng.

### Phase 3: Quy trình AI sinh `client-data/` & Tinh chỉnh đa ngành
- [ ] Tạo `templates/ai-extraction-prompt.md` chứa prompt chuẩn kèm JSON schema để chụp ảnh màn hình web/fanpage khách hàng và sinh 3 file JSON.
- [ ] Kiểm thử trên 2 khách hàng khác ngành (ví dụ F&B + Spa/Dịch vụ).
- [ ] Bổ sung tùy chọn `"layout": "grid" | "list"` trong `catalog.json` nếu cần biến thể danh sách ngang cho ngành F&B/Dịch vụ.

### Phase 4: Local Desktop App Builder (`app/`)
*Chỉ làm sau khi Phase 1–3 chạy ổn định.*
- [ ] Dựng giao diện web cục bộ (React + Vite + Tailwind CSS) gồm 3 cột: quản lý dự án & bật/tắt `enabledFeatures` (trái), `<iframe src="/frame/index.html">` Live Preview (giữa), bảng chỉnh nhanh Theme / Catalog / Simulation + Import JSON + Export Bundle (phải).
- [ ] Đóng gói bằng **Tauri** (`@tauri-apps/plugin-fs`) để đọc/ghi trực tiếp thư mục trên máy tính Windows/macOS.

### Phase 5: Mở rộng tính năng vào SAB (Backlog)
- [ ] Module **Ví Top-up** (xem số dư, nạp mệnh giá mẫu, trừ tiền khi thanh toán).
- [ ] Module **Affiliate / Referral** (mã giới thiệu, sao chép link, lịch sử hoa hồng giả lập).
- [ ] Module **Booking / Đặt lịch** (chọn chi nhánh, dịch vụ, khung giờ).