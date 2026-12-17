# Hướng dẫn làm tính năng cho Mini App (SAB)

File duy nhất AI cần đọc để làm một gói tính năng mới cho `mini-app-builder/`. Mẫu tốt nhất để xem theo: `mini-app-builder/features/booking/`.

**Nguyên tắc:** tính năng là gói rời. Bật thì nối vào các chỗ lõi mở sẵn, tắt thì mất sạch. Làm tính năng mới **không được sửa tính năng khác**. Cần chỗ nối chưa có thì dừng, báo người dùng để bổ sung lõi.

## 1. Khi nào làm tính năng mới

| Khách cần | Cách làm |
|---|---|
| Khác chữ, số, ảnh | Sửa dữ liệu khách, không làm tính năng mới |
| Khác nhỏ, nhiều khách dùng | Thêm một tùy chọn (`options`) vào tính năng có sẵn |
| Khác hẳn chuỗi màn hình | Tính năng mới, ghi `"replaces": "<tính năng cũ>"` |
| Chưa có trong thư viện | Tính năng mới |

## 2. Các bước

1. Làm gói trong một thư mục **ngoài** thư viện.
2. Nạp: `node mini-app-builder/tools/sab.cjs add-feature <thư mục>`. Có lỗi thì bị từ chối kèm lý do. Đạt thì vào thư viện ở trạng thái **Nháp**.
3. Xem thử: `node mini-app-builder/tools/sab.cjs preview-feature <mã>`, mở `dist/tinh-nang-<mã>-xem-thu/index.html`. Chụp ảnh ở 1440px và 390px.
4. Đưa người dùng duyệt. Duyệt rồi mới đổi `"status"` thành `"approved"`.

Sửa tính năng đã có: sửa trong `features/<mã>/`, tăng `version`, chạy `check-feature <mã>` và `node --test mini-app-builder/tests/sab.test.cjs`.

## 3. Gói gồm gì

| File | Nội dung |
|---|---|
| `feature.json` | Tờ khai |
| `feature.js` | Màn hình và xử lý nút |
| `feature.css` | Kiểu dáng riêng (không bắt buộc) |
| `check.cjs` | Kiểm tra dữ liệu khách, không đưa vào gói xuất |
| `sample.json` | Dữ liệu mẫu trung tính, tên "mẫu", không dùng tên khách thật |

Dữ liệu thật của từng khách nằm ở `clients/<khách>/data/<mã>.json`, cùng dạng với `sample.json`.

## 4. Tờ khai `feature.json`

| Trường | Ý nghĩa |
|---|---|
| `id` | Mã, chữ thường không dấu và gạch ngang, trùng tên thư mục |
| `name`, `icon`, `version`, `status` | Tên, biểu tượng có trong `core/icons.js`, số bản, `draft` hoặc `approved` |
| `requires` | Thiếu thì tự tắt theo |
| `uses` | Có thì nối thêm, không có vẫn chạy |
| `replaces` | Tính năng bị thay, hoặc `null`. Một khách chỉ bật một trong hai |
| `options` | Tùy chọn: `{ "ten": { "type": "boolean", "default": false } }` |
| `screens`, `slots`, `handles`, `listens`, `provides` | Phải khớp đúng với `feature.js` |
| `opens` | Chỗ nối tính năng này mở cho tính năng khác |
| `emits` | Sự kiện có phát |
| `words` | Chữ riêng. Tắt tính năng mà chữ còn hiện thì báo lỗi |
| `panel` | Cột mô tả ngoài điện thoại: `intro`, `purpose`, `steps`, `subs`. Dùng `{brand}` thay tên khách. `subsFor` góp mục con cho tính năng khác. `when` để ẩn mục con khi thiếu tính năng |

## 5. Khung `feature.js`

```js
const { esc, money, icon, act } = SAB.ui;
const ID = 'qua-tang';
const { gifts } = SAB.data(ID);

SAB.feature(ID, {
  initial: () => ({ chosen: null }),                       // ngăn riêng, đọc bằng SAB.my(ID)
  slots: {
    'home.shortcut': () => ({ icon: 'gift', label: 'Quà tặng', action: 'qua-tang:open', order: 35 })
  },
  screens: {
    'qua-tang': () => ({ title: 'Quà tặng', body: gifts.map((gift) =>
      `<button type="button" class="qt-card" ${act('qua-tang:pick', gift.id)}>${esc(gift.name)}</button>`).join('') })
  },
  sheets: { 'qua-tang-xem': ({ id }) => `${SAB.ui.sheetHead('Quà tặng')}<p>${esc(id)}</p>` },
  actions: {
    open: () => SAB.root('qua-tang'),
    pick(id) { SAB.my(ID).chosen = id; SAB.sheet('qua-tang-xem', { id }); }
  }
});
```

| Phần | Trả về |
|---|---|
| `screens` | `{ title, body, footer, footerClass }` |
| `sheets` (bảng trượt lên), `overlays` (phủ kín) | Chuỗi HTML |
| `slots` | Một phần như mục 6, hoặc `null` để không hiện |
| `handles` | Hàm `(dữ liệu) => …` nhận một việc |
| `open` | Cách mở từ danh sách bên ngoài. Không khai thì mở màn hình cùng mã |
| `actions` | Xử lý nút `'<mã>:<tên>'` |
| `listens` | Hàm chạy khi có sự kiện |

Khung tự vẽ lại sau mỗi lần bấm. Chỉ cần đổi dữ liệu, không chạm vào trang.

### Công cụ có sẵn

| Nhóm | Lệnh |
|---|---|
| Đi lại | `SAB.root(màn)` mở mới, `SAB.go(màn, {…})` đi tiếp, `SAB.back()`, `SAB.sheet`, `SAB.overlay`, `SAB.close()`, `SAB.toast(chữ)`, `SAB.params` |
| Đăng ký | `if (SAB.needMember('<mã>:<việc>', giá trị)) return;` mời đăng ký, xong tự làm tiếp việc dở |
| Ô nhập | `data-bind="<mã>.ten"`, đọc bằng `SAB.form['<mã>.ten']`. `data-enter="<id nút>"` để bấm Enter |
| Nối | `SAB.can(việc)`, `SAB.do(việc, dữ liệu)`, `SAB.emit(sự kiện, dữ liệu)`, `SAB.read(tên, mã)`, `SAB.slot(tên, dữ liệu)` |
| Dữ liệu | `SAB.data(ID)`, `SAB.option(ID, tên)`, `SAB.client`, `SAB.my(ID)`, `SAB.shared` |
| Giao diện | `SAB.ui`: `esc`, `number`, `money`, `icon`, `act`, `row`, `empty`, `sheetHead`, `brandMark`, `demoTag`, `chevron`, `countdown`, `qr` |

## 6. Nối với phần còn lại

**Chỗ nối.** Góp vào chỗ của tính năng nào thì ghi tính năng đó trong `requires` hoặc `uses`.

| Chỗ nối | Do ai mở | Trả về |
|---|---|---|
| `home.shortcut` | Lõi | `{ icon, label, action, order }` |
| `home.block`, `account.summary`, `header.action` | Lõi | `{ html, order }` |
| `tab` | Lõi | `{ icon, label, screen, action }` |
| `account.row` | Lõi | `{ icon, label, right, action, after, order }` |
| `register.benefit` | Lõi | `{ text, order }` |
| `product.price` | `products` | `{ price }` |
| `product.badge`, `product.action`, `products.footer` | `products` | `{ html }` |
| `product.section` | `products` | `{ name }` nếu món đã có khu riêng ở Trang chủ, khu nổi bật sẽ không lặp lại |
| `products.category` | `products` | `{ html, action }`: thêm một nút cạnh các danh mục |
| `checkout.discount` | `checkout` | `{ amount, html }` |
| `checkout.shipping` | `checkout` | `{ free: true, label }` |
| `points.factor`, `points.card` | `points` | `{ factor }`, `{ label, icon, action }` |
| `oa.message` | `zalo-oa` | `{ list: [{ id, view: () => ({ title, time, lines, fields, buttons, cover, items }) }] }`. `cover` `{ html, action, value }` là ảnh lớn, `items` `[{ html, title, note, action, value }]` là danh sách có ảnh nhỏ; cả hai tùy chọn |
| `oa.menu` | `zalo-oa` | `{ label, action }`: nút nhanh trên ô nhắn tin |

**Việc** (gọi bằng `SAB.do`, hoặc nút `act('do:<việc>', …)`). Hỏi `SAB.can` trước khi hiện nút.

| Việc | Ai nhận |
|---|---|
| `product.browse`, `product.open`, `product.pick` | `products` |
| `cart.add` | `cart` |
| `buy.now`, `checkout.start` | `checkout` |
| `voucher.open` | `offers` |
| `booking.start` | `booking` |
| `store.pay` (giả lập khách trả tiền tại cửa hàng) | `points` |
| `contact.ask` | `zalo-oa`, không có thì hotline |
| `oa.invite`, `oa.show` | `zalo-oa` |

**Sự kiện:** `member.registered`, `order.placed`, `order.received`, `voucher.used`, `booking.confirmed`.

**Sổ chung `SAB.shared`:** `member`, `orders`, `pointEntries`, `bookings`, `usedVouchers`, `oaFollowed`.

## 7. Luật bắt buộc

| Luật | Vì sao |
|---|---|
| Mọi chữ từ dữ liệu đi qua `esc()` | Ký tự lạ không làm hỏng trang |
| Không gọi thẳng nút hay ngăn riêng của tính năng khác | Tắt tính năng kia thì không hỏng |
| Không gọi mạng, không lưu trình duyệt, không `document`, không `on…=` | Proposal mở từ ổ đĩa |
| Tên kiểu dáng có tiền tố riêng, ví dụ `qt-` | Không đè lên tính năng khác |
| Dùng biến màu `--brand`, `--on-brand`, `--brand-text`, `--soft`, `--ink`, `--muted`, `--line`, không ghi cứng màu thương hiệu | Đổi khách là đổi màu |
| Chữ nhỏ nhất 11px, vùng bấm nên cao từ 44px | Dễ đọc, dễ bấm |
| Mọi nút phải có kết quả nhìn thấy. Không dùng được thì `disabled` hoặc ẩn | Không có nút chết |
| Có màn hình khi chưa có dữ liệu (`SAB.ui.empty`) | Không có trang trống |
| Giá chưa có để `null`, hiện "Giá liên hệ". Không bịa giá, số liệu | Quy tắc của repo |
| Số minh họa phải có `SAB.ui.demoTag()` | Khách không hiểu nhầm là chính sách thật |
| Bước giả lập ghi rõ "Giả lập: …" | Phân biệt với app thật |
| Ngày giờ tính từ lúc đang xem | Demo không bị quá hạn |
| Tiền đã chốt thì lưu vào đơn, không tính lại | Mọi màn hình khớp số |

## 8. Máy tự kiểm tra gì

Khi nạp và khi `check-feature`: tờ khai khớp với mã, rồi bấm thử mọi nút khi tính năng bật một mình, bật cùng tất cả, có và không có từng tính năng trong `uses`. Tìm nút chết, trang trống, chữ lỗi, giá 0đ, dấu vết tính năng đã tắt, và hỏi luật nạp của Proposal Builder.

Máy **không** biết quy trình có hợp lý không và hình có đẹp không. Phần đó phải tự bấm, xem ảnh, và thêm bài kiểm thử cho luồng chính vào `tests/sab.test.cjs`.
