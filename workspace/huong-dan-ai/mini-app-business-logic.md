# Đặc tả nghiệp vụ & kỹ thuật: Mini App Builder (Phase 2)

> **Phạm vi:** Chuẩn hóa cách tạo tính năng mới trong Thư viện, luồng AI nhập dữ liệu kèm ảnh cho người không biết lập trình, và logic tính giá / áp dụng ưu đãi trong Zalo Mini App (SAB).
> **Nguyên tắc vàng:** Dễ dùng cho tư vấn viên không biết code · Tương thích ngược 100% với toàn bộ hồ sơ khách và tính năng hiện có (`mini-app-builder/features/*`, `mini-app-builder/clients/*`).

---

## 1. Quy chuẩn đơn giản hóa khởi tạo tính năng mới trong Thư viện

### 1.1. Cấu trúc đóng gói 1 tính năng mới (tối đa 4 file)

Mỗi tính năng nằm gọn trong 1 thư mục `mini-app-builder/features/<ma-tinh-nang>/`. Người phát triển (hoặc AI) chỉ cần tạo **3 file bắt buộc + 1 file tùy chọn**:

| File | Bắt buộc | Vai trò | Tên cũ (vẫn hỗ trợ) |
|---|---|---|---|
| `feature.json` | Có | Tờ khai tính năng: mã, tên, màn hình, chỗ gắn (`slots`), `dataSchema`, mô tả cột bên ngoài điện thoại | `feature.json` |
| `screen.js` | Có | Mã giao diện & hành vi của tính năng, đăng ký qua `SAB.feature(id, { ... })` | `feature.js` |
| `data.sample.json` | Có | Dữ liệu mẫu để xem trước ngay khi chưa có dữ liệu khách | `sample.json` |
| `styles.css` | Tùy chọn | Kiểu dáng riêng (máy tự bọc `.mini .sab`, không bao giờ ảnh hưởng khung ngoài) | `feature.css` |

> **Tương thích ngược cho bộ nạp (`build.cjs` & `mini-features.cjs`):**
> - Khi nạp một tính năng, engine tìm theo thứ tự ưu tiên: `screen.js` → `feature.js`; `data.sample.json` → `sample.json`; `styles.css` → `feature.css`.
> - File `check.cjs` trở thành tùy chọn nâng cao (khi cần kiểm tra chéo phức tạp như Flash Sale đối chiếu Sản phẩm); các ràng buộc dữ liệu phổ thông khai báo trực tiếp bằng `dataSchema` ngay trong `feature.json`.
> - Toàn bộ 10+ tính năng hiện hữu giữ nguyên không cần sửa đổi.

#### Ví dụ tối giản `feature.json` (tính năng "Vòng quay may mắn" — `lucky-wheel`)

```json
{
  "id": "lucky-wheel",
  "name": "Vòng quay may mắn",
  "icon": "gift",
  "version": "1.0.0",
  "status": "draft",
  "engine": { "min": "1.0.0", "maxExclusive": "2.0.0" },
  "requires": [],
  "uses": ["offers", "zalo-oa"],
  "replaces": null,
  "options": {
    "dailyLimit": { "type": "number", "default": 1, "note": "Số lượt quay mỗi ngày" }
  },
  "screens": ["lucky-wheel"],
  "slots": ["home.shortcut", "home.block"],
  "opens": [],
  "handles": [],
  "provides": [],
  "emits": [],
  "listens": [],
  "words": ["Vòng quay may mắn"],
  "dataSchema": {
    "type": "object",
    "title": "Cấu hình Vòng quay",
    "required": ["title", "prizes"],
    "properties": {
      "title": { "type": "string", "title": "Tiêu đề chương trình" },
      "prizes": {
        "type": "array",
        "title": "Danh sách giải thưởng",
        "minItems": 2,
        "items": {
          "type": "object",
          "required": ["id", "name"],
          "properties": {
            "id": { "type": "string", "title": "Mã giải" },
            "name": { "type": "string", "title": "Tên giải thưởng" },
            "image": { "type": "string", "title": "Ảnh minh họa", "format": "image" }
          }
        }
      }
    }
  },
  "panel": {
    "intro": "Mini game vòng quay trúng thưởng ngay trên Zalo Mini App của {brand}.",
    "purpose": "Tăng tỷ lệ quay lại app và thu hút khách lưu ưu đãi.",
    "steps": "Bấm Quay ngay để nhận quà mẫu."
  }
}
```

### 1.2. Tự động đồng bộ Visual Tokens & Dữ liệu dùng chung qua lõi `SAB`

Tính năng mới **không bao giờ hard-code màu sắc, font chữ, logo hay tên khách**, và **không cần sửa code Builder**. Khi ghép app (`build.cjs`), lõi tự cấp 2 lớp đồng bộ:

#### A. Đồng bộ nhận diện thương hiệu (Visual Tokens)

Trong `styles.css`, tính năng chỉ cần dùng biến CSS chuẩn. `themeCss()` trong `build.cjs` tự sinh biến theo hồ sơ `client.json` (và tự tính độ tương phản tối thiểu `4.5:1` cho chữ trên nền màu thương hiệu):

| Token chuẩn (khuyên dùng) | Token gốc hiện có | Ý nghĩa & Nguồn tự động |
|---|---|---|
| `--brand` | `--brand` | Màu thương hiệu chính của khách (`client.theme.brand`) |
| `--on-brand` | `--on-brand` | Màu chữ trên nền `--brand` (tự tính trắng/đen đạt chuẩn tương phản) |
| `--brand-text` | `--brand-text` | Màu nhấn dùng cho chữ trên nền trắng/nhạt (tự làm đậm nếu màu thương hiệu quá sáng) |
| `--soft` | `--soft` | Nền nhấn nhạt (tự pha 90% trắng với `--brand`) |
| `--bg` *(alias mới)* | `--screen` | Màu nền toàn app (`client.theme.background`) |
| `--radius` *(alias mới)* | `--r-m` | Bo góc chính (`sharp`: 4px · `soft`: 12px · `round`: 20px), kèm `--r-s` và `--r-l` |
| `--font` *(alias mới)* | `--app-font` | Font chữ toàn app (`Be Vietnam Pro`, tự nhúng kèm file font) |
| `--ink`, `--muted`, `--line` | `--ink`, `--muted`, `--line` | Chữ chính, chữ phụ, đường kẻ phân cách |

> **Thông tin thương hiệu trong JS:** luôn đọc `SAB.client.brand.name`, `SAB.client.brand.logo`, `SAB.client.brand.tagline`, hoặc gọi `SAB.ui.brandMark()` — đổi khách khác là tự đổi theo.

#### B. Đồng bộ dữ liệu & hành động dùng chung (Shared Core API)

Tính năng giao tiếp với hệ sinh thái hoàn toàn qua lõi `SAB`. Nếu tính năng liên quan đang tắt, `SAB.can(...)` trả `false` và `SAB.read(...)` trả `undefined` — không bao giờ gây lỗi sập màn hình:

| Miền dùng chung | Cách gọi trong `screen.js` | Mô tả |
|---|---|---|
| **Sản phẩm** | `SAB.read('products')`, `SAB.read('product', id)`, `SAB.read('productPrice', id)`, `SAB.read('productPhoto', id)` | Đọc danh sách món, giá đã áp dụng Flash Sale (nếu có), ảnh sản phẩm |
| **Giỏ hàng & Mua** | `SAB.can('cart.add')`, `SAB.do('cart.add', { id, quantity })`, `SAB.can('buy.now')`, `SAB.do('buy.now', { id, quantity })` | Thêm vào giỏ hoặc chuyển thẳng thanh toán nếu khách bật bán hàng |
| **Thành viên** | `SAB.shared.member`, `SAB.shared.orders`, `SAB.shared.usedVouchers`, `SAB.needMember(action, value, { invite })` | Đọc trạng thái thành viên, tự bật màn hình mời đăng ký nếu đang là khách vãng lai |
| **Zalo OA & Liên hệ** | `SAB.can('oa.invite')`, `SAB.can('contact.ask')`, `SAB.do('contact.ask', { about })`, slot `oa.message` / `oa.menu` | Gửi tin nhắn mẫu OA, mời quan tâm OA, hoặc rơi về nút gọi Hotline khi tắt OA |
| **Dữ liệu & Tùy chọn riêng** | `SAB.data(id)`, `SAB.option(id, key)`, `SAB.my(id)` | Đọc nội dung của khách cho tính năng này, tùy chọn bật/tắt và trạng thái màn hình |

### 1.3. Công cụ khởi tạo nhanh (CLI + Nút trong Thư viện)

1. **Lệnh scaffold CLI `scripts/new-feature.mjs`**:
   - Cú pháp:
     ```bash
     node scripts/new-feature.mjs <ma-tinh-nang> --name "Tên hiển thị" [--slot home.block,tab] [--requires products]
     ```
   - Tự động kiểm tra: mã đúng dạng `kebab-case`, không trùng `reservedIds` trong `core/contract.json`, không trùng tính năng đã có.
   - Sinh đủ 4 file chuẩn (`feature.json`, `screen.js`, `data.sample.json`, `styles.css`) với prefix class CSS riêng (vd `.lw-`) tránh trùng tên class, có sẵn `dataSchema` để Builder tự sinh form nhập liệu ngay lập tức.
   - Kết thúc lệnh tự chạy `node mini-app-builder/tools/sab.cjs check-feature <ma-tinh-nang>` và in đường dẫn xem thử.

2. **Nút "Tải khung mẫu tính năng" trong Thư viện tính năng (`feature-app.js`)**:
   - Đặt ngay cạnh nút **+ Nạp tính năng mới** trên màn Thư viện tính năng.
   - Bấm nút mở hộp nhỏ nhập **Mã tính năng** + **Tên tiếng Việt** → tải về gói `.zip` (hoặc chọn lưu thư mục) gồm đúng 4 file mẫu + 1 file `HUONG_DAN_AI.txt` giải thích ngắn cách nhờ AI sửa `screen.js` theo ý muốn rồi nạp ngược lại vào Thư viện.
   - Endpoint đề xuất: `GET /api/feature-starter?id=<slug>&name=<ten>` trả về bundle file (JSON hoặc ZIP).

---

## 2. Luồng AI nhập dữ liệu đi kèm cực đơn giản trong Workspace

Mục tiêu: Tư vấn viên nhận bảng giá Excel / PDF / hình ảnh sản phẩm từ khách hàng → nhờ AI chuyển sang dữ liệu chuẩn → bấm **1 nút nhập + chọn thư mục ảnh** là xong toàn bộ Mini App trong dưới 2 phút, **không sửa file JSON bằng tay**.

### 2.1. Cấu trúc chuẩn của 4 bộ dữ liệu cốt lõi

#### A. Sản phẩm (`data/products.json`)

```json
{
  "categories": ["Cà phê hạt", "Dụng cụ pha"],
  "products": [
    {
      "id": "sp-cf-arabica-250",
      "sku": "CF-ARA-250",
      "name": "Cà phê Arabica Cầu Đất 250g",
      "category": "Cà phê hạt",
      "price": 185000,
      "oldPrice": 220000,
      "stock": 50,
      "image": "assets/CF-ARA-250.jpg",
      "description": "Rang mộc chuẩn vị chua thanh, hương hoa trái cây tự nhiên.",
      "attributes": [
        { "label": "Khối lượng", "value": "250g" },
        { "label": "Mức rang", "value": "Medium" }
      ]
    }
  ]
}
```

| Trường | Kiểu | Bắt buộc | Quy ước & Tương thích ngược |
|---|---|---|---|
| `id` | `string` | Có | Mã duy nhất nội bộ (tự sinh từ `sku` hoặc tên nếu người nhập để trống) |
| `sku` | `string` | Khuyên có | Mã SKU kinh doanh (dùng để **tự ghép ảnh** và **áp dụng voucher theo SKU**). Hồ sơ cũ không có thì mặc định `""` |
| `name` | `string` | Có | Tên hiển thị (tối đa 120 ký tự) |
| `category` | `string` | Có | Tên nhóm hàng; khi nhập AI tự động bổ sung vào `categories[]` nếu chưa có |
| `price` | `number \| null` | Có | Giá bán > 0 (VNĐ). Chưa chốt giá thì để `null` → hiển thị *"Giá liên hệ"* |
| `oldPrice` | `number \| null` | Không | Giá gạch ngang (nếu có phải `>= price`) |
| `stock` | `number \| null` | Không | Tồn kho (`null` = không giới hạn, `0` = hết hàng) |
| `image` | `string` | Không | Đường dẫn `assets/...` (khi dùng AI có thể ghi tên file gốc như `CF-ARA-250.jpg`, hệ thống tự ghép và chép vào `assets/`) |
| `description` | `string` | Không | Mô tả ngắn sản phẩm |
| `attributes` | `array` | Không | Danh sách `{ label, value }` thông số kỹ thuật / quy cách |
| `size`, `badge`, `images` | tùy chọn | Không | Giữ nguyên hỗ trợ cho hồ sơ khách cũ |

#### B. Ưu đãi (`data/offers.json`)

```json
{
  "illustrative": false,
  "vouchers": [
    {
      "id": "vc-caphe15",
      "code": "CAPHE15",
      "title": "Giảm 15% nhóm Cà phê (tối đa 50.000đ)",
      "description": "Áp dụng đơn từ 200.000đ cho nhóm Cà phê hạt. Không dùng chung Flash Sale.",
      "type": "percent",
      "value": 15,
      "maxDiscount": 50000,
      "min": 200000,
      "validDays": 30,
      "categories": ["Cà phê hạt"],
      "skus": [],
      "stackWithFlashSale": false
    }
  ]
}
```

| Trường | Kiểu | Mặc định (khi hồ sơ cũ thiếu) | Ý nghĩa |
|---|---|---|---|
| `id` | `string` | *(tự sinh)* | Mã định danh duy nhất |
| `code` | `string` | *(bắt buộc)* | Mã khách nhập (tự viết HOA, bỏ khoảng trắng) |
| `title`, `description` | `string` | *(bắt buộc)* | Tiêu đề ngắn & mô tả điều kiện |
| `type` | `'percent' \| 'amount'` | *(bắt buộc)* | Giảm theo `%` hoặc giảm số tiền cố định (VNĐ) |
| `value` | `number` | *(bắt buộc)* | Số `%` (1..100) hoặc số tiền giảm (> 0) |
| `maxDiscount` | `number \| null` | `null` | Trần giảm tối đa (VNĐ) khi `type === 'percent'`. `null` = không giới hạn trần |
| `min` | `number` | `0` | Giá trị đơn tối thiểu (tính trên phần hàng hợp lệ của voucher) |
| `validDays` | `number` | `30` | Số ngày hiệu lực tính từ lúc mở demo |
| `categories` | `string[]` | `[]` | Danh sách tên nhóm hàng được áp dụng. Rỗng `[]` = mọi nhóm |
| `skus` | `string[]` | `[]` | Danh sách mã `sku` (hoặc `product.id`) được áp dụng. Rỗng `[]` = mọi sản phẩm |
| `stackWithFlashSale` | `boolean` | `true` | `true`: cho áp dụng cùng hàng đang Flash Sale; `false`: không cộng dồn với hàng Flash Sale |
| `condition`, `maxUses` | tùy chọn | `null`, `1` | Giữ nguyên hỗ trợ điều kiện `'first-order'`, `'birthday-month'` và số lần dùng tối đa |

#### C. Flash Sale (`data/flash-sale.json`) & Tin tức (`data/news.json`)

| Tính năng | Cấu trúc chuẩn | Lưu ý khi nhập từ AI |
|---|---|---|
| **Flash Sale** | `{ illustrative, minutes, items: [{ id, sku?, price, total, sold }] }` | Cho phép AI điền `sku` hoặc `id`; hệ thống tự quy chiếu sang `product.id` thật trong `data/products.json` và kiểm tra `0 < price < product.price`, `0 <= sold <= total`. |
| **Tin tức** | `{ illustrative, categories: [], articles: [{ id, title, category, image, date, views?, product?, body: [] }] }` | `body` là mảng đoạn văn (nếu AI xuất chuỗi có `\n\n` thì tự tách thành mảng). `image` tự ghép theo tên file ảnh trong thư mục ảnh giống Sản phẩm. |

### 2.2. Trải nghiệm nhập liệu bằng AI trong popup *Sửa nội dung*

Ngay thanh công cụ trên cùng của popup **Sửa nội dung** (`mini-app.js`, áp dụng cho `Sản phẩm`, `Ưu đãi`, `Flash Sale`, `Tin tức`), bổ sung đúng **2 nút thao tác**:

1. **Nút `Chép hướng dẫn + mẫu cho AI`**
   - Bấm 1 lần → sao chép sẵn vào clipboard một đoạn prompt tiếng Việt kèm:
     - Vai trò & quy tắc trích xuất dữ liệu (giá bỏ dấu chấm/chữ `đ`, giá chưa rõ ghi `null`, không bịa dữ liệu).
     - Schema JSON chuẩn + 1 dòng ví dụ mẫu của đúng tính năng đang mở.
     - Ngữ cảnh hiện có của khách (tên thương hiệu, danh sách `categories` và `sku` đang có trong `products.json` nếu đang nhập Ưu đãi / Flash Sale / Tin tức — để AI gắn đúng mã!).
   - Hiện thông báo: *"Đã chép hướng dẫn cho AI. Dán vào ChatGPT/Claude kèm file bảng giá hoặc ảnh sản phẩm của khách."*

2. **Nút `Nhập từ AI (JSON / CSV + Thư mục ảnh)`**
   - Mở hộp thoại 3 bước trực quan:

   | Bước | Người dùng làm gì | Hệ thống tự làm gì |
   |---|---|---|
   | **1. Nạp dữ liệu** | Dán trực tiếp JSON (hoặc kéo thả file `.json` / `.csv` tải từ Excel/AI) | Tự bỏ bọc ```` ```json ... ``` ```` nếu người dùng copy cả khung code từ AI; tự chuyển CSV (hỗ trợ cả dấu `,` và `;`, UTF-8 BOM từ Excel) sang định dạng chuẩn; tự chuẩn hóa `price` dạng `"185.000đ"` → `185000`, `attributes` dạng `"Khối lượng: 250g \| Rang: Vừa"` → mảng object. |
   | **2. Chọn thư mục ảnh** *(tùy chọn)* | Bấm **Chọn thư mục ảnh** (hoặc kéo thả nhiều ảnh JPG/PNG/WEBP/SVG cùng lúc) | **Tự động ghép ảnh** cho từng dòng sản phẩm/bài viết mà không cần tải lẻ từng tấm (xem quy tắc ghép ảnh bên dưới). |
   | **3. Đối chiếu & Áp dụng** | Xem bảng đối chiếu trực quan → chọn chế độ **Cập nhật & thêm mới** hoặc **Thay toàn bộ** → bấm **Áp dụng** | Kiểm tra từng dòng, tô màu rõ Lỗi / Cảnh báo / Hợp lệ; tự tải ảnh vào `clients/<slug>/assets/` và lưu nguyên khối dữ liệu sạch. |

#### Quy tắc tự động ghép ảnh thông minh (Image Auto-Matching)

Hệ thống chuẩn hóa tên file (bỏ đường dẫn thư mục con, bỏ đuôi mở rộng, đổi chữ thường, bỏ dấu tiếng Việt & ký tự thừa ngoài `a-z0-9`) và đối chiếu theo 4 mức ưu tiên:

| Ưu tiên | Tiêu chí khớp | Ví dụ cụ thể |
|---|---|---|
| 1 | Khớp chính xác tên file ghi trong cột `image` | JSON có `"image": "tra-dao.png"` → khớp file `tra-dao.png` |
| 2 | Khớp chính xác mã `sku` (không phân biệt hoa thường) | Sản phẩm có `sku: "SKU001"` → khớp `SKU001.jpg`, `sku001.webp` |
| 3 | Khớp chính xác `id` | Sản phẩm/bài viết có `id: "sp-01"` → khớp `sp-01.png` |
| 4 | Khớp slug của `name` / `title` (chỉ khi khớp duy nhất 1 ảnh) | `"Trà Đào Cam Sả"` → khớp `tra-dao-cam-sa.jpg` |

> Nếu sản phẩm đã có ảnh trước đó và lần nhập này ở chế độ **Cập nhật & thêm mới** mà không kèm ảnh mới → **giữ nguyên ảnh cũ**, không xóa nhầm.

#### Bảng kiểm tra từng dòng trước khi bấm Áp dụng

| Mức độ | Điều kiện phát hiện | Hành vi khi bấm Áp dụng |
|---|---|---|
| 🔴 **Lỗi (chặn dòng)** | Trùng `sku` hoặc trùng `id` trong cùng lần nhập; thiếu `name`/`code`/`title`; `price <= 0` (trừ `null`); `oldPrice < price`; voucher `percent > 100` hoặc `value <= 0`; Flash Sale trỏ tới `sku`/`id` không tồn tại hoặc `price >= giá bán thường` | Hiển thị rõ số dòng + lý do bằng tiếng Việt. Nút **Áp dụng** mặc định khóa, hoặc cho phép tick *"Bỏ qua N dòng lỗi, chỉ nhập các dòng hợp lệ"*. |
| 🟡 **Cảnh báo (vẫn cho nhập)** | Thiếu ảnh (chưa khớp được ảnh nào); `price: null` (sẽ hiện *"Giá liên hệ"*); voucher `categories` có tên nhóm chưa tồn tại trong `products.json`; ảnh > 5MB (bỏ qua ảnh đó và nhắc nén) | Đánh dấu màu vàng để tư vấn viên rà nhanh, vẫn cho bấm **Áp dụng**. |
| 🟢 **Hợp lệ** | Đủ trường, đúng kiểu, đã ghép ảnh thành công (hoặc giữ ảnh cũ) | Hiện thumbnail ảnh nhỏ ngay trên bảng đối chiếu để xác nhận bằng mắt. |

#### 2 chế độ Áp dụng & Hợp đồng API Backend

- **Chế độ 1 — Cập nhật & thêm mới (`merge`, mặc định):** Đối chiếu theo `sku` (nếu có) hoặc `id`/`code`. Dòng đã tồn tại thì cập nhật thông tin mới (giữ nguyên ảnh cũ nếu không gửi ảnh mới); dòng chưa có thì thêm mới; dòng cũ không có trong file nhập được giữ nguyên.
- **Chế độ 2 — Thay toàn bộ (`replace`):** Ghi đè danh sách mới (có hộp xác nhận *"Sẽ thay toàn bộ X mục hiện có bằng Y mục mới"*).
- **API phía Server (`proposal-builder/mini-apps.cjs`):**
  - `POST /api/mini-data-import-preview`: nhận `{ slug, id, format: 'json'|'csv', rawText, imageNames: string[], mode: 'merge'|'replace' }` → trả về `{ normalized, rows: [{ index, key, status, errors, warnings, matchedImage, action: 'add'|'update'|'keep' }], summary }`.
  - `POST /api/mini-data-import-apply`: nhận `{ slug, id, data, mode, images: [{ targetKey, fileName, type, dataBase64 }] }` → lưu ảnh hợp lệ (<= 5MB, chỉ PNG/JPG/WEBP/SVG) vào `clients/<slug>/assets/` theo cơ chế hash chống rác file hiện có, chạy `validate` + `check.cjs`, ghi qua `writeJson` atomic và tự gỡ nhắc việc `needsConfirm` tương ứng.

---

## 3. Chuẩn hóa logic nghiệp vụ Ưu đãi & Tính giá trong Mini App

### 3.1. Nâng cấp hợp đồng dữ liệu giữa `products`, `flash-sale`, `checkout` và `offers`

Hiện tại `checkout/feature.js` chỉ gửi `{ subtotal }` sang slot `checkout.discount`. Để `offers` kiểm tra được nhóm hàng, mã SKU và quy tắc cộng dồn Flash Sale mà vẫn giữ kiến trúc tách biệt tính năng:

1. **`flash-sale/feature.js`**:
   - Slot `product.price(product)` trả về `{ price: item.price, isFlashSale: true }` (thay vì chỉ `{ price }`). Khi hết giờ hoặc hết suất (`sold >= total`), slot trả `null`.
2. **`products/feature.js`**:
   - Bổ sung `provides.productPricing(id)` trả về `{ now, old, regular: product.price, isFlashSale: Boolean(offer) }` (vẫn giữ nguyên `productPrice(id)` trả số `now` cho tương thích ngược).
3. **`checkout/feature.js`**:
   - Khi tạo danh sách hàng tính tiền (`priced(items)`), bổ sung thêm `sku: product.sku || ''`, `category: product.category || ''`, `regularPrice: pricing.regular`, `isFlashSale: pricing.isFlashSale`.
   - Gọi slot `SAB.slot('checkout.discount', { subtotal, items })`.

### 3.2. Thuật toán kiểm tra & tính số tiền giảm (6 bước chuẩn)

Hàm `evaluateVoucher(voucher, context)` chạy thống nhất ở cả 3 nơi: **Sheet chọn mã**, **Ô nhập mã tay**, và **Khối tính tiền Thanh toán**:

```
Đầu vào: voucher, context = { subtotal, items }
Đầu ra:  { valid: boolean, discount: number, eligibleSubtotal: number, reason: string }
```

| Bước | Kiểm tra / Công thức | Nếu không đạt → Trả `reason` (tiếng Việt) |
|---|---|---|
| **1. Điều kiện chung** | Đã dùng hết `maxUses` (`>= maxUses`) · `condition === 'first-order'` mà khách đã có đơn thật · `condition === 'birthday-month'` mà khác tháng sinh | *"Mã đã hết lượt sử dụng"* · *"Chỉ áp dụng cho đơn đầu tiên"* · *"Chỉ áp dụng trong tháng sinh nhật (tháng M)"* |
| **2. Kiểm tra Flash Sale** | Nếu `voucher.stackWithFlashSale === false`: lọc bỏ mọi dòng có `item.isFlashSale === true`. Nếu không còn dòng nào → không hợp lệ. | *"Không áp dụng chung với hàng Flash Sale"* |
| **3. Lọc theo Nhóm hàng** | Nếu `voucher.categories?.length > 0`: chỉ giữ dòng có `item.category` trùng danh sách (không phân biệt hoa/thường, bỏ khoảng trắng thừa). Nếu rỗng → không hợp lệ. | *"Chỉ áp dụng cho nhóm [Tên nhóm 1, Tên nhóm 2]"* |
| **4. Lọc theo Mã SKU** | Nếu `voucher.skus?.length > 0`: chỉ giữ dòng có `item.sku` hoặc `item.id` trùng danh sách (không phân biệt hoa/thường). Nếu rỗng → không hợp lệ. | *"Chỉ áp dụng cho sản phẩm chỉ định ([SKU1, SKU2…])"* |
| **5. Kiểm tra Đơn tối thiểu** | Tính `eligibleSubtotal = Σ(item.price × item.quantity)` trên các dòng còn lại sau Bước 2–4. Nếu `eligibleSubtotal < (voucher.min || 0)` → tính `missing = voucher.min - eligibleSubtotal`. | *"Cần mua thêm [missing]đ"* (nếu có lọc nhóm/SKU: *"Cần mua thêm [missing]đ thuộc nhóm/sản phẩm áp dụng"*) |
| **6. Tính tiền giảm** | - `type === 'percent'`: `raw = Math.round(eligibleSubtotal × value / 100)`; nếu `maxDiscount > 0` thì `capped = Math.min(raw, maxDiscount)` ngược lại `capped = raw`; `discount = Math.min(eligibleSubtotal, capped)`.<br>- `type === 'amount'`: `discount = Math.min(eligibleSubtotal, value)`. | Hợp lệ (`valid: true`, `reason: ''`). |

#### Ví dụ tính thực tế (để cả Kinh doanh và Kỹ sư kiểm chứng)

Giỏ hàng gồm 2 món:
- Món A: *Cà phê Arabica 250g* (`sku: "CF-ARA-250"`, nhóm `"Cà phê hạt"`, giá thường `185.000đ` × 2 = `370.000đ`, **không** Flash Sale).
- Món B: *Phin pha Inox* (`sku: "DC-PHIN"`, nhóm `"Dụng cụ pha"`, đang **Flash Sale** `80.000đ` × 1 = `80.000đ`).
- Tạm tính toàn đơn: `subtotal = 450.000đ`.

| Mã voucher | Cấu hình | Kết quả tính toán | Hiển thị trên Mini App |
|---|---|---|---|
| `CAPHE15` | `percent: 15`, `maxDiscount: 50.000`, `min: 200.000`, `categories: ["Cà phê hạt"]`, `stackWithFlashSale: false` | Hàng hợp lệ: chỉ Món A (`370.000đ`). `15% × 370.000 = 55.500đ` → kẹp trần `maxDiscount` còn **`50.000đ`**. | ✅ Giảm **−50.000đ** (đạt mức tối đa) |
| `GIAM100K` | `amount: 100.000`, `min: 500.000`, toàn bộ đơn, `stackWithFlashSale: true` | Hàng hợp lệ: `450.000đ < 500.000đ` → thiếu `50.000đ`. | ⚠️ *"Cần mua thêm 50.000đ"* |
| `NOFLASH` | `amount: 30.000`, `min: 0`, `stackWithFlashSale: false` (giả sử giỏ **chỉ có** Món B Flash Sale) | Sau Bước 2 còn 0 món hợp lệ. | ⚠️ *"Không áp dụng chung với hàng Flash Sale"* |
| `VIPDUOC` | `percent: 20`, `categories: ["Trà thảo mộc"]` | Sau Bước 3 còn 0 món hợp lệ. | ⚠️ *"Chỉ áp dụng cho nhóm Trà thảo mộc"* |

### 3.3. Hiển thị trải nghiệm & Tương thích ngược 100%

- **Hiển thị rõ ràng cho khách hàng**:
  - Trên thẻ voucher ở màn **Ưu đãi** & **Sheet chọn mã**: nếu `type === 'percent'` và `maxDiscount > 0`, tự hiện nhãn phụ *"Tối đa 50.000đ"* (tránh khách hiểu nhầm).
  - Nếu voucher đang áp dụng trở nên không hợp lệ (ví dụ khách giảm số lượng hoặc đổi món), ô Mã giảm giá ở màn Thanh toán vẫn giữ mã và hiện ngay lý do màu cam bằng tiếng Việt (vd: *`(Cần mua thêm 120.000đ)`*), thay vì dòng chung chung *"chưa đủ điều kiện"*.
  - Bấm nhập tay mã không hợp lệ → `SAB.toast` hiện nguyên văn lý do cụ thể (`Mã GIAM100K: Cần mua thêm 50.000đ`).
- **Tương thích ngược tuyệt đối**:
  - Hồ sơ cũ thiếu `sku` → đọc là `""`; đối chiếu `skus` tự fallback sang `product.id`.
  - Voucher cũ thiếu `maxDiscount` → `null` (không giới hạn trần); thiếu `categories` hoặc `skus` → `[]` (áp dụng toàn đơn); thiếu `stackWithFlashSale` → `true` (giữ hành vi cũ).
  - Nếu một màn hình cũ gọi slot `checkout.discount` chỉ truyền `{ subtotal }` mà không truyền `items`: tự coi toàn bộ đơn là 1 dòng hợp lệ trị giá `subtotal`, không Flash Sale (chỉ kiểm tra `condition`, `min`, `maxDiscount`).
  - Quy tắc kiểm thử tự động (`check.cjs`): không bao giờ render `0đ` ở giá giảm (khi `discount === 0` thì ẩn dòng *Giảm giá* ở khối Chi tiết thanh toán), không để xuất hiện `NaN`/`undefined`, mọi nút đều gắn `data-action` hợp lệ.
