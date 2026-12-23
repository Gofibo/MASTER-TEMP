# Đặc tả nghiệp vụ & kỹ thuật: SaaS Quote Builder (Phase 2)

> **Phạm vi:** Nâng cấp Quote Builder (`proposal-builder/quote-builder.cjs`, `proposal-builder/pricing.cjs`, `proposal-builder/quote-app.js`, `library/sections/quote/*`) từ bản 2 giai đoạn cố định sang công cụ báo giá phần mềm SaaS đa giai đoạn linh hoạt, minh bạch tài chính và in PDF chuẩn A4.
> **Nguyên tắc vàng:** **Máy chủ là nguồn tính toán duy nhất** (không tin bất kỳ con số tổng nào từ trình duyệt) · **Tự động tương thích ngược 100%** với mọi file `quote.json` cũ.

---

## 1. Bài toán SaaS thực tế (vượt xa bản 2 giai đoạn cố định cũ)

Thư viện giá hiện có **104+ hạng mục** (`library/pricing/price-items.json`, chia 6 thư mục: `core`, `addon`, `custom`, `ops`, `token`, `service`) nhưng bản Quote Builder v1 đang bị bó cứng:

| Nhu cầu thực tế khi bán SaaS | Hạn chế của bản v1 hiện tại | Giải pháp ở bản SaaS v2 |
|---|---|---|
| Số giai đoạn linh hoạt (chốt nhanh 1 giai đoạn, chuẩn 2 giai đoạn, chuỗi/tập đoàn 3–6 giai đoạn) | Cố định đúng 2 giai đoạn `p1` và `p2` (`stages.slice(0, 2)`), không có timeline | **1..6 giai đoạn** tùy ý, thêm/xóa/đổi thứ tự, kèm nhãn `timeline` (*"Tháng 1–2 · 4 tuần"*) |
| Nhân theo số lượng, số chi nhánh, số tháng vận hành, số buổi đào tạo | Không có cột `qty`, buộc phải cộng nhẩm bằng tay vào ô giá | Hỗ trợ `qty` (`1..1000`) cho mọi dòng, nhân tự động trên máy chủ |
| So sánh **Giá niêm yết** vs **Giá ưu đãi** (giảm `%`, giảm tiền mặt, tặng miễn phí, chiết khấu tổng giai đoạn) | Chỉ có `free` và `bonus`; nếu sửa giá `y` thì mất mốc niêm yết gốc, không thấy khách tiết kiệm bao nhiêu | Tách rõ `listY`/`y`, `listR`/`r`; hỗ trợ đủ **5 ưu đãi cấp dòng** + **Chiết khấu cấp giai đoạn** |
| Phân biệt 4 loại chu kỳ thu tiền SaaS (`year1`, `one-time`, `monthly`, `metered`) | Cộng dồn lẫn cả mục `token` (theo lưu lượng) và mục `confirm: true` (giá `?`) vào tổng tiền cố định | Tách minh bạch **4 nhóm số liệu tài chính** + bảng riêng cho **Phí lưu lượng (Token)** và **Cần xác nhận** |
| Hạng mục thương lượng riêng cho 1 khách | Phải tạo thẳng vào `price-items.json` làm phình/rác bảng giá gốc | Cho phép chọn **Dùng riêng cho báo giá này (`custom`)** HOẶC **Lưu vào thư viện giá (Tuỳ Biến)** |
| Điều khoản thương mại chuẩn gửi sếp duyệt | Chưa có hiệu lực báo giá và lộ trình thanh toán theo đợt | Thêm `validDays` (mặc định 15 ngày) + `paymentTerms` theo đợt `%` (tự tính ra VNĐ) |

---

## 2. Mô hình dữ liệu & Công thức tính giá chuẩn phía Server

### 2.1. Cấu trúc dữ liệu `quote.json` (Schema v2)

```json
{
  "schemaVersion": 2,
  "client": "Công ty TNHH Cà Phê Phương Nam",
  "date": "2026-12-20",
  "validDays": 15,
  "heading": {
    "title": "Báo giá giải pháp",
    "titleHl": "Zalo Mini App & CDP Loyalty",
    "desc": "Đề xuất lộ trình triển khai cho hệ thống 5 chi nhánh."
  },
  "paymentTerms": [
    { "id": "t1", "label": "Đợt 1 · Ký hợp đồng", "pct": 50, "note": "Khởi tạo hạ tầng & thiết kế Mini App" },
    { "id": "t2", "label": "Đợt 2 · Nghiệm thu & Go-live", "pct": 50, "note": "Bàn giao tài khoản và đào tạo vận hành" }
  ],
  "show": {
    "summary": true,
    "gifts": true,
    "after": "service.aftersale:cloud",
    "notes": "service.notes:standard",
    "paymentTerms": true,
    "metered": true
  },
  "stages": [
    {
      "id": "p1",
      "label": "GIAI ĐOẠN 01",
      "name": "Triển khai nền tảng lõi",
      "timeline": "Tháng 1–2 · 4 tuần",
      "discount": { "type": "percent", "value": 5, "note": "Ưu đãi ký hợp đồng trong tháng 12" },
      "items": [
        {
          "lineId": "l-01",
          "priceId": "sales.miniapp_store:basic_year1",
          "custom": null,
          "on": true,
          "qty": 1,
          "cycle": "year1",
          "listY": 10800000,
          "y": 10800000,
          "listR": 10800000,
          "r": 5400000,
          "confirm": false,
          "promo": "none",
          "discountValue": 0,
          "freeR": false,
          "months": 0,
          "promoNote": ""
        },
        {
          "lineId": "l-02",
          "priceId": "data.customer_360:cdp_pro",
          "custom": null,
          "on": true,
          "qty": 1,
          "cycle": "year1",
          "listY": 15000000,
          "y": 15000000,
          "listR": 15000000,
          "r": 15000000,
          "confirm": false,
          "promo": "bonus",
          "discountValue": 0,
          "freeR": false,
          "months": 3,
          "promoNote": "Tặng thêm 3 tháng sử dụng"
        },
        {
          "lineId": "l-03",
          "priceId": null,
          "custom": {
            "name": "Tích hợp POS nội bộ chi nhánh",
            "group": "Tuỳ biến",
            "folder": "custom",
            "cycle": "one-time",
            "unit": "chi nhánh",
            "note": "Đồng bộ đơn hàng & điểm thưởng theo thời gian thực"
          },
          "on": true,
          "qty": 5,
          "cycle": "one-time",
          "listY": 2000000,
          "y": 2000000,
          "listR": 0,
          "r": 0,
          "confirm": false,
          "promo": "discount_percent",
          "discountValue": 20,
          "freeR": false,
          "months": 0,
          "promoNote": "Ưu đãi triển khai từ 5 chi nhánh"
        },
        {
          "lineId": "l-04",
          "priceId": "data.customer_360:token_pack",
          "custom": null,
          "on": true,
          "qty": 1,
          "cycle": "metered",
          "listY": 0,
          "y": 0,
          "listR": 0,
          "r": 0,
          "confirm": false,
          "promo": "none",
          "discountValue": 0,
          "freeR": false,
          "months": 0,
          "promoNote": "Tính theo lượng token thực tế vượt định mức gói"
        }
      ]
    }
  ]
}
```

### 2.2. Bảng chi tiết từng tham số & quy tắc kiểm duyệt phía Server (`sanitize`)

#### Cấp báo giá & Điều khoản thương mại

| Trường | Kiểu & Giới hạn | Mặc định | Ghi chú |
|---|---|---|---|
| `schemaVersion` | `2` | `2` | Nhận diện định dạng mới |
| `validDays` | số nguyên `1..365` | `15` | Máy chủ tự tính `validUntil` = `date + validDays` (định dạng `DD/MM/YYYY`) |
| `paymentTerms[]` | tối đa `6` đợt | `[]` | Mỗi đợt gồm `{ id, label (<=80), pct (0..100), note (<=200) }`. Nếu mảng có phần tử mà tổng `pct !== 100`, máy chủ trả kèm cảnh báo `warnings` trên Builder (không chặn lưu nháp) |
| `show` | object cờ & mã nội dung | `summary: true, gifts: true, paymentTerms: true, metered: true` | `after` và `notes` xác thực phải tồn tại trong `price-items.json -> content[]` |
| `stages[]` | `1..6` giai đoạn | 2 giai đoạn mặc định khi tạo mới | Mỗi giai đoạn tối đa `80` dòng hạng mục |

#### Cấp giai đoạn (`stage`)

| Trường | Kiểu & Giới hạn | Ghi chú |
|---|---|---|
| `id` | `^[a-z0-9-]+$` (tối đa 24 ký tự) | Duy nhất trong báo giá (`p1`, `p2`, `p3`…) |
| `label` | chuỗi <= 60 ký tự | Nhãn ngắn trên đầu thẻ, vd `"GIAI ĐOẠN 01"` |
| `name` | chuỗi <= 80 ký tự | Tên giai đoạn, vd `"Triển khai lõi"` |
| `timeline` | chuỗi <= 80 ký tự | Tiến độ dự kiến, vd `"Tháng 1–2 · 4 tuần"` |
| `discount` | `{ type, value, note }` | `type`: `'none' \| 'percent' \| 'amount'`. Nếu `percent` kẹp `0..100`; nếu `amount` kẹp `0..10_000_000_000`; `note` <= 200 ký tự |

#### Cấp dòng hạng mục (`item`)

| Trường | Kiểu & Giới hạn | Quy tắc máy chủ |
|---|---|---|
| `priceId` / `custom` | Chọn 1 trong 2 | Nếu có `priceId`: bắt buộc tồn tại trong `price-items.json`, tên/nhóm/đơn vị/folder luôn tra từ thư viện. Nếu `priceId === null`: bắt buộc có `custom.name` hợp lệ, `custom.folder` thuộc 6 folder chuẩn (mặc định `'custom'`). |
| `on` | `boolean` | Dòng `on: false` giữ trong bản nháp để bật lại nhanh, không đưa vào tổng tiền và không xuất ra Proposal. |
| `qty` | số nguyên `1..1000` | Mặc định `1`. |
| `cycle` | `'year1' \| 'one-time' \| 'monthly' \| 'metered'` | Chuẩn hóa tự động từ `price-items.json` khi thêm mới: `year` / `year1` / `renewal` → `'year1'`; `one-time` → `'one-time'`; `month` / `month1` / `month2+` / `3-thang` / `6-thang` → `'monthly'`; `metered` hoặc folder `'token'` → `'metered'`. |
| `listY`, `y` | số nguyên `0..10_000_000_000` | `listY` là đơn giá niêm yết năm đầu/1 lần; `y` là đơn giá áp dụng. Nếu `listY < y`, máy chủ tự chuẩn hóa mốc niêm yết = `Math.max(listY, y)` để tiết kiệm không bao giờ âm. |
| `listR`, `r` | số nguyên `0..10_000_000_000` | Đơn giá gia hạn hằng năm. Khi `cycle === 'one-time'` hoặc `'metered'`, máy chủ tự ép `listR = 0, r = 0`. |
| `confirm` | `boolean` | Cờ *"Cần xác nhận"*. Khi thêm item từ thư viện có `confirm: true` hoặc `price === null`, mặc định bật `confirm: true`. **Mọi dòng `confirm: true` bị loại khỏi tổng tiền cố định.** |
| `promo` | `'none' \| 'discount_percent' \| 'discount_amount' \| 'free' \| 'bonus'` | 5 chế độ ưu đãi cấp dòng. |
| `discountValue` | số nguyên >= 0 | Dùng cho `discount_percent` (kẹp `0..100`) và `discount_amount` (kẹp `0..10_000_000_000`). |
| `freeR` | `boolean` | Chỉ có tác dụng khi `promo === 'free'`: `true` thì miễn phí cả gia hạn năm sau (`lineNetR = 0`). |
| `months` | số nguyên `0..36` | Chỉ có tác dụng khi `promo === 'bonus'`: số tháng tặng thêm. |
| `promoNote` | chuỗi <= 200 ký tự | Điều kiện/mô tả ngắn của ưu đãi dòng. |

### 2.3. Phân luồng & Công thức tính giá chuẩn phía Server (`pricing.cjs`)

Mọi dòng đang bật (`item.on === true`) trong mỗi giai đoạn được máy chủ phân vào **đúng 1 trong 3 luồng tách biệt** (không bao giờ cộng trùng):

| Luồng | Điều kiện | Cách cộng vào tổng |
|---|---|---|
| **Luồng A — Ngân sách cố định** | `cycle !== 'metered'` **VÀ** `confirm === false` | Cộng vào 4 nhóm số liệu tài chính (Niêm yết, Ưu đãi, Net Năm 1, Net Gia hạn) |
| **Luồng B — Phí theo lưu lượng** | `cycle === 'metered'` (hoặc folder `'token'`) | **KHÔNG cộng** vào tổng cố định → Đẩy sang danh sách `meteredLines[]` hiển thị bảng riêng |
| **Luồng C — Cần xác nhận** | `confirm === true` (và không phải `metered`) | **KHÔNG cộng** vào tổng cố định → Hiển thị badge *"Cần xác nhận"* + danh sách `confirmLines[]` |

#### Công thức từng dòng (Luồng A)

```text
lineListY  = max(listY, y) × qty                       // Giá niêm yết Năm 1 / 1 lần
lineBaseY  = y × qty                                   // Thành tiền trước promo dòng
lineListR  = (cycle === 'one-time' ? 0 : max(listR, r)) × qty
lineBaseR  = (cycle === 'one-time' ? 0 : r) × qty

Tùy theo item.promo:
- 'none':
    linePromoY = 0
    lineNetY   = lineBaseY
    lineNetR   = lineBaseR
- 'discount_percent':
    linePromoY = round(lineBaseY × discountValue / 100)
    lineNetY   = lineBaseY - linePromoY
    lineNetR   = lineBaseR
- 'discount_amount':
    linePromoY = min(lineBaseY, discountValue)
    lineNetY   = lineBaseY - linePromoY
    lineNetR   = lineBaseR
- 'free':
    linePromoY = lineBaseY
    lineNetY   = 0
    lineNetR   = freeR ? 0 : lineBaseR
- 'bonus':
    linePromoY = 0
    lineNetY   = lineBaseY
    lineNetR   = lineBaseR
    lineGiftY  = (cycle === 'monthly') ? (y × months) : round(lineBaseY × months / 12)
    // Ghi chú: lineGiftY là giá trị quà tặng thêm thời gian, KHÔNG trừ vào lineNetY.

Tiết kiệm cấp dòng (so với niêm yết):
    lineSavingY = max(0, lineListY - lineNetY)         // Gồm cả chênh lệch đơn giá (listY - y)×qty + linePromoY
```

#### Công thức cấp giai đoạn (`stage`) — 4 nhóm số liệu tài chính minh bạch

```text
1. Tổng giá niêm yết (listTotal)         = Σ lineListY                      (Luồng A)
   Tạm tính sau ưu đãi dòng (afterLine)  = Σ lineNetY                       (Luồng A)
   Tiết kiệm cấp dòng (lineSavings)      = Σ lineSavingY                    (Luồng A)

   Chiết khấu cấp giai đoạn (stageDiscount):
   - discount.type === 'none'    → 0
   - discount.type === 'percent' → round(afterLine × discount.value / 100)
   - discount.type === 'amount'  → min(afterLine, discount.value)

2. Tổng ưu đãi / tiết kiệm (totalDiscount) = lineSavings + stageDiscount
   (Riêng giftValue = Σ lineGiftY hiển thị thành dòng quà tặng thời gian riêng, không trừ trùng)

3. Thành tiền triển khai / Năm 1 (netYear1) = max(0, afterLine - stageDiscount)

4. Dự kiến phí gia hạn / năm sau (netRenewal) = Σ lineNetR                  (Luồng A)
   (kèm listRenewal = Σ lineListR để hiển thị mức ưu đãi gia hạn nếu có)
```

#### Công thức Tổng hợp toàn dự án (`summary`) & Lộ trình thanh toán

```text
summary.listTotal     = Σ stage.listTotal
summary.totalDiscount = Σ stage.totalDiscount
summary.savingPct     = summary.listTotal > 0 ? round((summary.totalDiscount / summary.listTotal) * 1000) / 10 : 0
summary.netYear1      = Σ stage.netYear1
summary.netRenewal    = Σ stage.netRenewal
summary.giftValue     = Σ stage.giftValue
summary.meteredLines  = gộp stage.meteredLines từ mọi giai đoạn
summary.confirmLines  = gộp stage.confirmLines từ mọi giai đoạn
```

- **Tính tiền từng đợt thanh toán (`paymentSchedule[]`)**:
  - Đợt `i` (trừ đợt cuối): `amount_i = round(summary.netYear1 × pct_i / 100)`.
  - Nếu tổng `pct === 100`: đợt cuối cùng có `pct > 0` nhận phần dư `summary.netYear1 - Σ(amount các đợt trước)` để tổng các đợt khớp chính xác từng đồng với `netYear1`.

#### Ví dụ tính số cụ thể từ JSON mẫu ở mục 2.1

| Dòng | Luồng | Niêm yết (`lineListY`) | Ưu đãi dòng | Thành tiền Năm 1 (`lineNetY`) | Gia hạn/năm (`lineNetR`) |
|---|---|---:|---:|---:|---:|
| Mini App Basic (×1) | A | `10.800.000đ` | `0đ` | `10.800.000đ` | `5.400.000đ` |
| CDP Pro (×1, `+3 tháng`) | A | `15.000.000đ` | Quà thời gian `3.750.000đ` *(tách riêng)* | `15.000.000đ` | `15.000.000đ` |
| Tích hợp POS (×5, giảm 20%) | A (`one-time`) | `10.000.000đ` | `−2.000.000đ` | `8.000.000đ` | `0đ` |
| Token CDP | B (`metered`) | *Tách sang bảng Lưu lượng* | — | — | — |
| **Tạm tính sau ưu đãi dòng** | | `35.800.000đ` | `−2.000.000đ` | `33.800.000đ` | `20.400.000đ` |
| **Chiết khấu giai đoạn (5%)** | | | `−1.690.000đ` | `−1.690.000đ` | |
| **CHỐT GIAI ĐOẠN 01** | | **`35.800.000đ`** | **`−3.690.000đ` (−10,3%)** | **`32.110.000đ`** | **`20.400.000đ/năm`** |

> Lộ trình thanh toán tự tính: **Đợt 1 (50%) = `16.055.000đ`** · **Đợt 2 (50%) = `16.055.000đ`** (tổng khớp `32.110.000đ`).

### 2.4. Tự động tương thích ngược (`quote.json` v1 → v2)

Khi `quote-builder.cjs` hoặc `pricing.cjs` đọc một file `quote.json` cũ (chưa có `schemaVersion`), hàm `normalizeQuote(root, raw)` tự nâng cấp trong bộ nhớ (và ghi định dạng v2 ở lần lưu tiếp theo) mà **không mất bất kỳ dữ liệu nào**:

| Trường cũ (v1) | Chuyển đổi tự động sang v2 |
|---|---|
| Không có `schemaVersion` | Gán `schemaVersion: 2` |
| Không có `validDays`, `paymentTerms` | `validDays: 15`, `paymentTerms: []` |
| `show` thiếu `summary` / `paymentTerms` / `metered` | `summary: true`, `paymentTerms: false`, `metered: true` |
| `stages` có 2 phần tử `p1`, `p2` | Giữ nguyên `id`, `label`, `name`; thêm `timeline: ""`, `discount: { type: 'none', value: 0, note: '' }` |
| `item` chỉ có `priceId, on, y, r, promo, freeR, months` | Thêm `custom: null`, `qty: 1`, `listY: item.y`, `listR: item.r`, `discountValue: 0`, `promoNote: ""`, `cycle` suy từ `price-items.json` (mặc định `'year1'`), `confirm: Boolean(cat?.confirm && item.y === 0)` |
| Output `computed` cho template cũ | Giữ các alias `total = netYear1`, `renewal = netRenewal`, `special = totalDiscount` để mọi test và module cũ chạy bình thường |

---

## 3. Giao diện mới (Builder + Đầu ra Proposal HTML + Bản in PDF)

### 3.1. Quote Builder (`proposal-builder/quote-app.js`)

1. **Quản lý nhiều giai đoạn linh hoạt**:
   - Nút **`+ Thêm giai đoạn`** (ẩn khi đạt tối đa 6 giai đoạn).
   - Mỗi khối giai đoạn có thanh đầu gọn: sửa `label`, sửa `name`, ô nhập `timeline` (*"Tháng 1–2 · 4 tuần"*), nút **↑ / ↓** đổi thứ tự, nút **Xóa giai đoạn** (chỉ bật khi còn > 1 giai đoạn).
   - Khối **Chiết khấu giai đoạn** đặt ở cuối mỗi giai đoạn: chọn `Không` / `Giảm %` / `Giảm tiền` + ô nhập giá trị + ô ghi chú điều kiện.

2. **Trình chọn hạng mục (Item Picker) thông minh**:
   - **Ô tìm kiếm tức thì** đặt cố định (sticky) đầu hộp thoại: tìm theo tên hạng mục, tên nhóm phụ, ghi chú — **không phân biệt dấu tiếng Việt** (gõ `"mini app"` hay `"tich hop"` ra ngay kết quả trong < 50ms).
   - **Thanh lọc 6 nhóm SaaS** dạng tab/chip ngay dưới ô tìm kiếm:
     `Tất cả (104)` · `Nền tảng Lõi` · `Add-on` · `Tuỳ Biến` · `Vận Hành` · `Token` · `Dịch vụ`.
   - Mỗi thẻ hạng mục hiện rõ: Tên, nhóm phụ, badge chu kỳ (`Năm đầu / Gia hạn`, `1 lần`, `Theo tháng`, `Theo lưu lượng`), giá niêm yết hoặc badge `Cần xác nhận`, nút `+ Thêm` (cho phép thêm nhiều lần nếu cần chia chi nhánh khác nhau, kèm badge số lần đã có trong giai đoạn).
   - **Nút `+ Hạng mục báo riêng`** ngay trên thanh tìm kiếm, mở biểu mẫu gọn gồm: Tên, Nhóm (6 folder), Chu kỳ (`year1` / `one-time` / `monthly` / `metered`), Đơn vị, Đơn giá năm đầu, Đơn giá gia hạn, Ghi chú, và **2 nút lưu rõ ràng**:
     - **`Thêm riêng cho báo giá này`** → ghi vào `item.custom`, không sửa `price-items.json`.
     - **`Lưu vào Thư viện (Tuỳ Biến) & Thêm`** → gọi `POST /api/quote-custom-item` lưu dùng lại cho các khách sau.

3. **Dòng hạng mục & Điều khoản thương mại**:
   - Mỗi dòng hiển thị gọn 1 dòng tóm tắt (Tên + badge `×SL` + thành tiền thực tính) và mở rộng chỉnh: `qty`, `listY`/`y`, `listR`/`r`, `cycle`, cờ `Cần xác nhận`, chọn 5 kiểu `promo` (`Không`, `Giảm %`, `Giảm tiền`, `Tặng miễn phí`, `Tặng thêm tháng`) + `promoNote`.
   - Khối **Điều khoản & Hiển thị** ở cuối form:
     - Ô **Hiệu lực báo giá (ngày)** (tự hiển thị *"Hiệu lực đến 04/01/2027"*).
     - **Lộ trình thanh toán**: danh sách đợt (nhãn, `%`, ghi chú) + 2 nút mẫu nhanh `50% – 50%` và `40% – 40% – 20%`, hiện cảnh báo vàng nếu tổng `% !== 100%`.
     - Bật/tắt: `Hiện bảng tổng hợp toàn dự án` (`show.summary`), `Ưu đãi tháng` (`show.gifts`), `Chế độ sau bán hàng`, `Lưu ý`.

### 3.2. Trang xem trước & Xuất Proposal HTML (`library/sections/quote/`)

1. **Header & Dải thông tin hiệu lực**:
   - Giữ khung Hero tối thương hiệu CNV + Logo & Tên khách hàng, bổ sung dải meta gọn: *Ngày lập · Hiệu lực đến DD/MM/YYYY · Số giai đoạn*.
2. **Thẻ tóm tắt tài chính nổi bật (khi `show.summary !== false`)**:
   - Hiển thị **4 ô KPI rõ ràng** dễ quét trong 3 giây cho chủ doanh nghiệp:
     1. **Tổng giá niêm yết** (chữ phụ, gạch nhẹ nếu có ưu đãi).
     2. **Tổng ưu đãi & tiết kiệm** (màu nhấn xanh lá + badge `Tiết kiệm XX%`).
     3. **Thành tiền triển khai / Năm 1** (cỡ chữ lớn nhất, nổi bật nhất).
     4. **Dự kiến gia hạn / năm sau** (kèm ghi chú *"/ năm"* hoặc *"Không phát sinh"* nếu bằng 0).
   - Bên dưới giữ thanh tỷ trọng trực quan theo giai đoạn / nhóm hạng mục + dòng *Quà tặng thêm thời gian* (nếu `giftValue > 0`).
3. **Bảng chi tiết từng giai đoạn**:
   - Tiêu đề giai đoạn kèm `timeline` và tổng `netYear1` của giai đoạn.
   - Bảng cột rõ ràng: **STT · Hạng mục & Mô tả · SL/ĐVT · Giá niêm yết · Thành tiền Năm 1 · Gia hạn/năm**.
   - Dòng có ưu đãi hiện giá niêm yết gạch ngang phía trên, thành tiền thực tế in đậm phía dưới, kèm badge ưu đãi (`−20%`, `−5.000.000đ`, `Tặng miễn phí`, `+3 tháng`) và dòng `promoNote` nhỏ bên dưới tên.
   - Chân bảng giai đoạn hiện đủ: Tổng niêm yết · Ưu đãi dòng · Chiết khấu giai đoạn (kèm ghi chú) · **Thành tiền giai đoạn** · Dự kiến gia hạn.
4. **Các khối tách bạch ở cuối báo giá**:
   - **Bảng Chi phí theo lưu lượng (Token / Metered)** *(chỉ hiện khi có dòng Luồng B và `show.metered !== false`)*: nêu rõ đơn giá tham chiếu/cách tính và dòng nhấn mạnh *"Không cộng vào tổng ngân sách cố định ở trên"*.
   - **Khối Hạng mục cần xác nhận** *(chỉ hiện khi có dòng Luồng C)*: liệt kê các hạng mục chưa chốt giá để khách và kinh doanh rà lại trước khi ký.
   - **Khối Lộ trình thanh toán** *(khi có `paymentTerms` và `show.paymentTerms !== false`)*: bảng từng đợt gồm Tỷ lệ `%`, Số tiền VNĐ đã tính sẵn, và Mốc nghiệm thu.
   - **Khối Quà tặng tháng · Chế độ sau bán hàng · Lưu ý**: giữ cấu trúc `<details>` gọn gàng trên màn hình web.

### 3.3. Bố cục in A4 / Xuất PDF (`@media print`)

Khi người dùng bấm **Xuất PDF** (mở `/bao-gia/<id>/?print=1`), stylesheet in áp dụng 5 quy tắc chuẩn:

| Quy tắc in A4 / PDF | Triển khai CSS / JS |
|---|---|
| Khổ giấy & lề chuẩn | `@page { size: A4 portrait; margin: 14mm 12mm; }` + `print-color-adjust: exact; -webkit-print-color-adjust: exact;` để giữ màu thẻ tổng hợp và badge ưu đãi |
| Chuyển 1 cột dọc sạch sẽ | `.quote-layout` chuyển từ 2 cột sang 1 cột dọc; đặt **Thẻ tóm tắt tài chính** lên ngay sau Hero để trang 1 có đủ bức tranh ngân sách |
| Không cắt đôi dòng & giữ tiêu đề bảng | `tr, .quote-it, .quote-ft, .quote-summary { break-inside: avoid; }`, `thead { display: table-header-group; }`, `h2, h4 { break-after: avoid; }` |
| Tự mở toàn bộ mục thu gọn | Trong `quote.js` trước khi gọi `window.print()` (và trên sự kiện `beforeprint`), tự đặt `details.open = true` cho Quà tặng, Chế độ sau bán hàng và Lưu ý để bản PDF đầy đủ 100% nội dung |
| Ẩn điều khiển tương tác web | Ẩn nút `Xem chi tiết` dạng modal; thay bằng hiển thị ghi chú rút gọn (`.quote-it__print-note`) ngay dưới tên hạng mục |
