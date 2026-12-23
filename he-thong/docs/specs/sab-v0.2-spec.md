# SAB (Super App Base) — spec v0.2

> **Trạng thái: ĐÃ DUYỆT** 2026-12-17, kèm một thay đổi: Giỏ hàng và Thanh toán là hai tính năng độc lập.
> Thay `sab-v0.1-spec.md` và `sab-v0.1-cay-thu-muc.md`. Điều kiện nạp vào Proposal Builder vẫn theo `docs/MINIAPP_UPLOAD_SPEC.md`.

- **Phần A (mục 1–8):** cách SAB hoạt động. Người dùng duyệt phần này.
- **Phần B (mục 9–14):** quy ước kỹ thuật cho phiên code.

---

# PHẦN A — CÁCH HOẠT ĐỘNG

## 1. SAB làm gì

Tạo Mini App mô phỏng cho từng khách để khách bấm thử, rồi xuất ra một thư mục hoàn chỉnh nạp vào Proposal Builder.

Các app được phép giống nhau về bố cục. Mỗi khách khác nhau ở thương hiệu, nội dung và tính năng được bật.

| Phần | Gồm gì | Khi có khách mới |
|---|---|---|
| **Lõi** | Trang chủ, Tài khoản, đăng ký thành viên, tab dưới, chuyển màn hình, sổ chung | Không sửa |
| **Khung trình diễn** | Nền, điện thoại, danh sách tính năng, cột mô tả | Dùng mẫu mặc định, thay được khi cần |
| **Thư viện tính năng** | Mỗi tính năng một gói rời | Chọn bật hoặc tắt |
| **Hồ sơ khách** | Thương hiệu, sản phẩm, giá, voucher, tùy chọn | AI tạo từ tài liệu khách |

## 2. Ba quy tắc giữ cho mọi thứ không rối

1. **Tính năng không gọi thẳng nhau.** Nút bấm chỉ báo "khách muốn làm việc này", lõi tìm tính năng đang bật để xử lý. Không có tính năng nào nhận thì nút không hiện.
2. **Mọi tính năng đọc chung một hồ sơ khách và ghi chung một sổ.** Đặt hàng xong thì đơn nằm trong sổ; Tài khoản, Tích điểm, Zalo OA đều đọc từ đó. Bấm Reset thì sổ về như ban đầu.
3. **Tắt là không có mặt trong gói xuất ra.** Không phải ẩn đi, nên không thể sót nút, chữ hay giá.

## 3. Tính năng của bản đầu

| Tính năng | Cần có trước | Tự nối thêm khi có |
|---|---|---|
| **Sản phẩm** | – | Giỏ hàng, Thanh toán, Flash Sale, Zalo OA |
| **Thanh toán** (gồm Đơn hàng, Sổ địa chỉ) | Sản phẩm | Ưu đãi, Hạng thành viên, Zalo OA |
| **Giỏ hàng** | Sản phẩm | Thanh toán hoặc Liên hệ tư vấn |
| **Flash Sale** | Sản phẩm | Thanh toán hoặc Liên hệ tư vấn |
| **Ưu đãi** | – | Thanh toán |
| **Tích điểm** | – | Thanh toán, Đặt lịch |
| **Hạng thành viên** | Tích điểm | Thanh toán (miễn phí ship, nhân điểm) |
| **Tin tức** | – | Sản phẩm |
| **Zalo OA** (mặc định bật) | – | Mọi tính năng có tin báo khách |
| **Đặt lịch** (gói rời) | – | Zalo OA, Tích điểm |
| **Bảo hành** (gói rời, thêm 2026-12-23, đang Nháp) | – | Zalo OA |

Tắt một tính năng thì tính năng cần nó tự tắt theo. SAB báo rõ, ví dụ: "Tắt Sản phẩm nên đã tắt thêm Thanh toán, Giỏ hàng, Flash Sale".

**"Bán qua app" nghĩa là bật Thanh toán.** Nút mua tự đổi theo từng khách:

| Đang bật | Nút trên trang sản phẩm |
|---|---|
| Thanh toán và Giỏ hàng | Thêm vào giỏ hàng · Mua ngay |
| Chỉ Thanh toán | Mua ngay (một sản phẩm, chọn số lượng) |
| Chỉ Giỏ hàng | Thêm vào giỏ hàng · Liên hệ tư vấn |
| Không có cả hai | Liên hệ tư vấn |

**Giỏ hàng và Thanh toán độc lập.** Có Thanh toán thì nút cuối giỏ là "Thanh toán ngay". Không có thì là "Gửi yêu cầu tư vấn": gửi danh sách món trong giỏ qua Zalo OA, hoặc gọi hotline nếu không bật OA.

"Liên hệ tư vấn" và "Chat ngay" mở Zalo OA. Không bật OA thì gọi hotline của khách. Không có cả hai thì "Chat ngay" ẩn, còn nếu đang cần "Liên hệ tư vấn" thì SAB không cho xuất.

## 4. Trước và sau khi bấm

| Tính năng | Chỗ mở | Trước khi bấm | Chuỗi màn hình | Sau khi xong |
|---|---|---|---|---|
| Sản phẩm | Trang chủ, tab dưới, Tin tức | Danh sách theo danh mục | Danh sách → Chi tiết → Chia sẻ | Không đổi dữ liệu |
| Giỏ hàng | Góc trên, tab dưới, trang sản phẩm | Giỏ trống | Chọn số lượng → Giỏ → Chọn món → Thanh toán hoặc Gửi yêu cầu tư vấn | Giỏ có món, hiện số trên biểu tượng |
| Thanh toán | Giỏ hàng, Mua ngay | Có món đã chọn | Địa chỉ → Cách trả tiền → Đặt hàng | Đơn mới trong Tài khoản, món rời khỏi giỏ |
| Đơn hàng | Tài khoản, tin Zalo | Chưa có đơn | Chờ thanh toán → Đang xử lý → Đang giao → Đã nhận | Đã nhận thì được cộng điểm |
| Flash Sale | Trang chủ, nhãn trên sản phẩm | Đang đếm ngược, giá giảm | Danh sách → Mua hoặc Liên hệ | Đơn tính giá flash. Hết giờ về giá thường |
| Ưu đãi, có bán qua app | Trang chủ, tab dưới, Tài khoản, lúc thanh toán | Voucher chưa lưu | Danh sách → Lưu → Áp dụng | Tiền được giảm, voucher thành "Đã dùng" |
| Ưu đãi, không bán qua app | Trang chủ, tab dưới, Tài khoản | Voucher chưa lưu | Danh sách → Lưu → Dùng ngay → Hiện mã đưa nhân viên | Bấm "Nhân viên xác nhận" (giả lập) thì thành "Đã dùng" |
| Tích điểm | Tài khoản | 0 điểm, hoặc lần mua mẫu tại cửa hàng | Lịch sử điểm | Điểm tăng sau khi nhận hàng |
| Hạng thành viên | Tài khoản | Hạng theo số điểm | Hạng hiện tại → Quyền lợi từng hạng | Đủ điểm thì tự lên hạng |
| Tin tức | Trang chủ | Danh sách bài | Danh sách → Bài viết → Sản phẩm trong bài | Không đổi dữ liệu |
| Zalo OA | Trang chủ, nút chat | Chưa quan tâm OA | Quan tâm → Chat, xem mẫu tin | Trang chủ bỏ lời mời quan tâm |
| Bảo hành | Lối tắt Trang chủ | Có một sản phẩm mẫu đã kích hoạt, hai yêu cầu mẫu (gắn "Minh họa") | Kích hoạt: Quét QR → Form → Thông tin sản phẩm → Xác thực (hóa đơn hoặc thẻ cào) → Thành công. Yêu cầu: Danh sách → Tạo yêu cầu → Chi tiết | Sản phẩm vào danh sách đã kích hoạt kèm hạn bảo hành; có OA thì có tin xác nhận kích hoạt |
| Đặt lịch | Trang chủ, tab dưới | Form trống | Form ngày, giờ, ghi chú → Gửi → Tin Zalo OA xác nhận lịch hẹn (không có OA: xác nhận trong app) | Khách đến dùng dịch vụ và trả tiền tại cửa hàng thì điểm tự cộng, hiện trong app |

**Đăng ký thành viên** thuộc lõi: khách xem tự do, chỉ được mời khi mua, lấy ưu đãi, đặt lịch hoặc mở mục riêng trong Tài khoản. Đăng ký xong thì quay lại đúng việc đang làm dở. Có OA thì mời quan tâm OA trước khi vào Ưu đãi, như H2B.

## 5. Trang chủ, Tài khoản và tab dưới

**Trang chủ** luôn có banner và tên khách. Từng khối chỉ hiện khi tính năng tương ứng bật:
- Lối tắt: 4 nút một hàng, tối đa 8. Ít hơn 4 thì chia đều; không có thì bỏ cả khối.
- Lời mời quan tâm OA, Sản phẩm nổi bật, Tin tức mới nhất.
- Tắt gần hết thì hiện giới thiệu ngắn và thông tin liên hệ, không để trang trống.

**Tài khoản** luôn có thông tin cá nhân và mã QR. Các mục khác:

| Mục | Chỉ hiện khi bật |
|---|---|
| Hạng, điểm, Lịch sử tích điểm | Hạng thành viên, Tích điểm |
| Ưu đãi | Ưu đãi |
| Đơn hàng, Sổ địa chỉ | Thanh toán |

**Tab dưới:** tối đa 5 nút. Trang chủ ở đầu, Tài khoản ở cuối. Ở giữa là 3 tính năng đang bật; mặc định lấy theo thứ tự Sản phẩm, Giỏ hàng, Đặt lịch, Ưu đãi, Tin tức. Người dùng chọn và sắp xếp 3 nút này trong Mini App Builder (mục Thanh chân trang, lưu ở `client.json` trường `tabs`). Đủ 5 nút thì nút giữa nổi bật, tròn và to hơn; ít hơn 5 nút thì không có nút nổi bật.

## 6. Hồ sơ khách

AI tạo từ brief, ảnh chụp, web hoặc fanpage. Gồm:

| Nhóm | Nội dung |
|---|---|
| Thương hiệu | Tên, logo, câu giới thiệu, ngành hàng, banner, màu, kiểu chữ |
| Liên hệ | Hotline, tên OA, địa chỉ, chi nhánh |
| Tính năng | Danh sách bật, thứ tự tab, tùy chọn từng tính năng |
| Dữ liệu từng tính năng | Mỗi tính năng một file riêng: sản phẩm, voucher, bài viết, hạng… |

Quy tắc:
- **Không bịa giá.** Không đọc rõ thì để trống và đưa vào danh sách "Cần xác nhận". Sản phẩm chưa có giá hiện "Giá liên hệ", không mua được, chỉ Liên hệ tư vấn.
- Voucher, giá flash, hạng, điểm, đơn mẫu không có nguồn từ khách thì gắn nhãn **"Minh họa"**.
- Người dùng mẫu là nhân vật giả định, không dùng tên hay số điện thoại người thật.
- Trước khi xuất, SAB đưa bảng sản phẩm, giá và những mục cần xác nhận để người dùng xem lại.

## 7. Thêm tính năng mới

1. AI đọc một file hướng dẫn duy nhất và làm gói tính năng: tờ khai, màn hình, dữ liệu mẫu.
2. SAB kiểm tra gói (mục 13). Có lỗi thì từ chối và nói rõ lỗi.
3. Đạt thì vào thư viện ở trạng thái **Nháp**. Người dùng xem thử rồi duyệt.
4. Chỉ tính năng đã duyệt mới được đưa vào gói xuất. Nháp vẫn xem thử được.

| Khách cần | Cách làm |
|---|---|
| Khác chữ, số, ảnh, vài chi tiết | Sửa hồ sơ khách |
| Khác nhỏ nhưng nhiều khách sẽ dùng | Thêm một tùy chọn vào tính năng |
| Khác hẳn chuỗi màn hình | Làm tính năng mới, khai báo "thay cho" tính năng cũ. Mỗi khách chỉ bật một trong hai |

**Giới hạn:** tính năng chỉ gắn được vào các chỗ lõi đã mở sẵn (mục 11). Cần chỗ mới thì phải bổ sung lõi một lần và chạy lại kiểm tra mọi tính năng.

Người dùng bật tắt trên màn **Mini App Builder** trong Proposal Builder (quyết định 40). Cách dùng: `docs/HUONG_DAN_PROPOSAL_BUILDER.md`.

## 8. Sửa lỗi nghiệp vụ của H2B

Áp dụng trong SAB. Bản gốc `SEC-MINIAPP-002` giữ nguyên.

| Hiện tại | Trong SAB |
|---|---|
| Hạng Gold ghi miễn phí ship nhưng vẫn thu tiền | Quyền lợi ship và nhân điểm được tính thật theo hạng lúc đặt |
| Voucher "đơn đầu tiên" dùng nhiều lần | Chỉ dùng cho đơn đầu tiên |
| Đơn COD cộng điểm ngay khi đặt | Mọi đơn chỉ cộng điểm khi đã nhận hàng |
| Tin Zalo báo giá thường | Lấy đúng số tiền trong đơn |

Lỗi cùng loại tớ tìm thêm khi viết spec, xử lý cùng cách:

| Hiện tại | Trong SAB |
|---|---|
| Voucher sinh nhật dùng được quanh năm | Chỉ dùng được trong tháng sinh |
| Voucher dùng xong vẫn dùng lại được | Mặc định một lần, hồ sơ khách đổi được |
| Hết giờ Flash Sale vẫn giữ giá flash | Về giá thường. Đơn đã đặt giữ giá cũ |
| Hạn voucher viết cứng 31/12/2026 | Tính từ ngày mở demo, không bao giờ hết hạn giữa buổi trình bày |

---

# PHẦN B — QUY ƯỚC KỸ THUẬT

## 9. Thư mục

```text
mini-app-builder/
├── core/                 # Lõi: điều phối, sổ chung, Trang chủ, Tài khoản, đăng ký, icon, base.css
├── frame/                # Khung mặc định, chép từ frame của Proposal Builder rồi sửa
├── features/<id>/        # Thư viện tính năng
│   ├── feature.json      # Tờ khai
│   ├── feature.js
│   ├── feature.css       # Có thể không có
│   ├── sample.json       # Dữ liệu mẫu, cũng là mẫu để AI điền
│   └── assets/           # Có thể không có
├── clients/<slug>/
│   ├── client.json       # Thương hiệu, liên hệ, tính năng bật, tùy chọn, needsConfirm
│   ├── data/<id>.json    # Dữ liệu của từng tính năng
│   ├── assets/
│   └── frame/            # Chỉ có khi khách dùng khung riêng
├── tools/                # build, check, add-feature
├── tests/
└── dist/<slug>/          # Gói xuất, tự sinh, không sửa tay; có đưa lên GitHub
```

- Không thêm thư viện ngoài nếu Node và trình duyệt đã làm được.
- `feature.json` chỉ dùng trong SAB, không phải `module.json` của Proposal Builder.
- Hướng dẫn làm tính năng: `docs/MINIAPP_FEATURE_GUIDELINE.md` (viết 2026-12-17).
- Dữ liệu theo từng tính năng thay cho 3 file cố định của v0.1, để thêm tính năng không phải sửa file dùng chung.

## 10. Tờ khai `feature.json`

```json
{
  "id": "offers",
  "name": "Ưu đãi",
  "icon": "ticket",
  "version": "1.0.0",
  "status": "draft",
  "requires": [],
  "uses": ["products", "checkout", "zalo-oa"],
  "replaces": null,
  "data": { "required": ["vouchers"] },
  "options": { "redeemAtStore": { "type": "boolean", "default": false } },
  "screens": ["offers", "voucher-code"],
  "slots": ["home.shortcut", "tab", "account.row", "checkout.discount"],
  "handles": ["voucher.open"],
  "emits": ["voucher.used"],
  "listens": ["order.placed"],
  "opens": [],
  "provides": ["vouchers"],
  "words": ["Ưu đãi", "voucher"],
  "panel": { "intro": "", "purpose": "", "steps": "", "subs": [] }
}
```

- `requires`: thiếu thì không bật được. `uses`: có thì nối thêm, không có vẫn chạy.
- `opens`: chỗ gắn tính năng này mở cho tính năng khác. `provides`: dữ liệu cho tính năng khác đọc qua `SAB.read`.
- `words`: chữ riêng của tính năng. Tính năng tắt mà chữ này còn trên màn hình thì báo lỗi.
- Kiểm tra dữ liệu khách của từng tính năng viết trong `check.cjs`, không đưa vào gói.
- `panel`: nội dung cho danh sách và cột mô tả ngoài điện thoại. Mục con khai báo điều kiện hiện nếu phụ thuộc tính năng khác.
- ID v1: `products`, `checkout`, `cart`, `flash-sale`, `offers`, `points`, `tiers`, `news`, `zalo-oa`; sau đó `booking`, `warranty`.

`feature.js` là script thường, đăng ký một lần:

```js
SAB.feature('offers', { initial, screens, slots, handlers, listeners });
```

Không `import`/`export`, không gọi mạng, không lưu trình duyệt, không `onclick` trong HTML, không chạm `document` ngoài vùng màn hình của mình.

## 11. Cách các phần nối nhau

**Chỗ gắn (slots)** lõi và tính năng mở sẵn:

| Chỗ gắn | Do ai mở | Ví dụ dùng |
|---|---|---|
| `home.shortcut`, `home.block`, `tab`, `header.action` | Lõi | Lối tắt, khối tin, giỏ hàng góc trên |
| `account.summary`, `account.row` | Lõi | Điểm, hạng, Đơn hàng, Lịch hẹn |
| `product.badge`, `product.action`, `product.price` | `products` | Nhãn và giá flash, nút mua |
| `checkout.discount`, `checkout.shipping`, `checkout.payment` | `checkout` | Voucher, miễn ship theo hạng, sau này Ví |
| `oa.message` | `zalo-oa` | Mẫu tin của Thanh toán, Ưu đãi, Flash Sale, Tích điểm, Hạng thành viên, Đặt lịch, Tin tức |

Tính năng đóng góp cho chỗ gắn do tính năng khác mở phải khai báo tính năng đó trong `requires` hoặc `uses`. Ví dụ mẫu tin xác nhận đơn thuộc `checkout`, không thuộc `zalo-oa`.

**Việc cần làm (intents)**, lõi chọn một nơi xử lý:

| Việc | Nơi xử lý theo thứ tự |
|---|---|
| `cart.add` | `cart` |
| `buy.now`, `cart.submit` | `checkout`; riêng `cart.submit` không có `checkout` thì chuyển sang `contact.ask` kèm danh sách món |
| `contact.ask` | `zalo-oa` → hotline trong lõi |
| `product.open` | `products` |
| `voucher.open` | `offers` |
| `booking.start` | `booking` |
| `store.pay` | `points` |

- `product.action` hỏi lõi nơi xử lý, không tự kiểm tra tính năng nào đang bật. `contact.ask` thay nút mua khi `buy.now` không có nơi xử lý hoặc sản phẩm thiếu giá.
- Hai tính năng cùng nhận một việc mà không khai báo `replaces` thì báo lỗi lúc tạo gói.

**Sổ chung (`state.shared`)**: `member`, `orders`, `pointEntries`, `bookings`, `usedVouchers`, `oaFollowed`. Dữ liệu riêng nằm trong `state.features[id]`; tính năng khác không được ghi vào.

**Sự kiện**: `member.registered`, `order.placed`, `order.received`, `voucher.used`, `booking.confirmed`.

**Tính tiền**: một hàm duy nhất trong lõi, thứ tự: giá sản phẩm (kể cả flash) → tạm tính → voucher → phí ship → tổng. Đơn lưu lại giá từng món và tổng tiền lúc đặt. Mọi màn hình và tin OA đọc từ đơn, không tính lại.

**Điểm**: cộng theo tổng tiền đơn chia 1.000, nhân hệ số của hạng lúc đặt, ghi khi `order.received`. Mỗi đơn chỉ cộng một lần. Trả tiền tại cửa hàng (`store.pay`) cũng tự cộng theo cùng cách tính. Tỷ lệ là dữ liệu của `points`.

**Mã sản phẩm** là chuỗi, so sánh dạng chuỗi ở mọi nơi.

## 12. Tạo gói

1. Đọc hồ sơ khách, tính danh sách bật cuối cùng theo `requires`, báo những gì tự tắt.
2. Kiểm tra dữ liệu. Thiếu dữ liệu bắt buộc thì dừng.
3. Chỉ ghép lõi, khung và các tính năng đang bật. Nhúng sẵn dữ liệu vào JS, chỉ chép ảnh được dùng.
4. Ghi `dist/<slug>/`, hoặc `dist/<slug>-xem-thu/` khi còn tính năng ở trạng thái Nháp: `index.html`, `mini-app.css`, `mini-app.js`, `demo.js`, `client.css`, `fonts/`, `assets/`.
5. Chạy kiểm tra mục 13.

Yêu cầu của gói:
- Giữ `window.cnvMiniDemo = {features, icon, initial, render, act}` để dùng lại khung hiện có.
- Khung tự đủ: font và CSS nằm trong gói, không trỏ ra `master/` hay `../_shared/`.
- Có `data-section-number`, `data-slot="customer-logo"`, `data-slot="customer-name"`.
- Toàn màn hình: dùng `window.cnvOpenSectionDialog` khi có, không thì `dialog.showModal()`.

**Màu và chữ:**
- Biến màu riêng cho nền nhấn, chữ trên nền nhấn, nền nhạt, chữ nhấn trên nền trắng. Không thay `#111` hàng loạt; phân loại từng chỗ là màu nhấn hay màu chữ.
- Chữ trên nền nhấn tự chọn đen hoặc trắng. Màu thương hiệu quá sáng thì chữ nhấn trên nền trắng tự dùng bản đậm hơn, tương phản tối thiểu 4,5:1.
- Cỡ chữ và bo góc gom về vài mức. Cỡ chữ theo mục 16.4 của `SECTION_02_ZALO_MINI_APP.md`.

## 13. Kiểm tra trước khi xuất

| Nhóm | Kiểm tra | Không đạt |
|---|---|---|
| Dữ liệu | Thiếu trường bắt buộc, trùng mã, mã không tồn tại, thiếu ảnh, giá flash cao hơn giá thường | Dừng |
| Còn thiếu | Mục trong `needsConfirm` | Cảnh báo, liệt kê |
| Nội dung | Sót tên khách khác, `NaN`, `undefined`, "0đ" do thiếu giá | Dừng |
| Nút bấm | Nút trỏ tới màn hình không có, việc không có nơi xử lý, bấm mà không có phản hồi | Dừng |
| Màn hình | Màn hình trống, lỗi khi vẽ, tràn ngang | Dừng |
| Tắt sạch | Còn mã, chữ, tin OA, nút của tính năng đã tắt | Dừng |
| Đọc được | Tương phản màu | Dừng |
| Nạp được | Gọi `checkPackage` của Proposal Builder, không lỗi | Dừng |

"Sót tên khách khác" dò theo tên trong mọi `clients/*/client.json`.

**Kiểm tra gói tính năng** khi nạp vào thư viện: tờ khai đúng mẫu, chạy được với `sample.json`, không dùng thứ chưa khai báo, và thử các tổ hợp: bật một mình (kèm `requires`), bật cùng tất cả, có và không có từng mục trong `uses`.

**Thử toàn bộ SAB:** tắt hết; bật hết; từng tính năng bật một mình; từng tính năng tắt một mình. Mỗi tổ hợp bấm qua mọi nút và chạy Reset.

## 14. Thứ tự làm

| Giai đoạn | Việc | Xong khi |
|---|---|---|
| **1. Lõi và hai tính năng** | Lõi, khung, sổ chung; tách Sản phẩm và Ưu đãi từ H2B | Bật tắt hai tính năng này sạch, người dùng xem thử bản chạy được |
| **2. Đủ H2B** | Thanh toán, Giỏ hàng, Flash Sale, Tích điểm, Hạng, Tin tức, Zalo OA; các bước kiểm tra | H2B dựng lại giống bản gốc ở 1440px và 390px, trừ các chỗ sửa ở mục 8. Mọi tổ hợp mục 13 đạt. Nạp được vào Proposal Builder |
| **3. Tính năng rời** | Viết file hướng dẫn, làm Đặt lịch như gói rời rồi nạp vào | Nạp được mà **không sửa tính năng nào khác** |
| **4. Khách thử** | Một khách chỉ giới thiệu hàng, một khách spa có Đặt lịch | Tạo từ brief, không sửa lõi, không sót dấu vết H2B |

Giai đoạn 1 đã duyệt 2026-12-17. Giai đoạn 2 đã duyệt 2026-12-17. Giai đoạn 3 đã duyệt 2026-12-17. Giai đoạn 4 đã duyệt 2026-12-17. Luồng Đặt lịch sửa theo quyết định 39. Cách chạy: `mini-app-builder/README.md`.

Hết mỗi giai đoạn: đưa ảnh và bản xem thử cho người dùng duyệt rồi mới làm tiếp.

Chưa làm: phần mềm cài trên máy, màn hình sửa nội dung và thư viện tính năng, Ví, Affiliate, trò chơi, bản tiếng Anh.
