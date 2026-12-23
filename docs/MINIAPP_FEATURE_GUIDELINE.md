# Hướng dẫn làm tính năng cho Mini App (SAB)

File duy nhất AI cần đọc để làm một gói tính năng mới cho `mini-app-builder/`. Mẫu tốt nhất để xem theo: `mini-app-builder/features/booking/`.

**Nguyên tắc:** tính năng là gói rời. Bật thì nối vào các chỗ lõi mở sẵn, tắt thì mất sạch. Làm tính năng mới **không được sửa tính năng khác**. Cần chỗ nối chưa có thì dừng, báo người dùng để bổ sung lõi.

## 0. Ba khu dữ liệu, không lẫn nhau

| Khu | Thư mục | Dùng để | Kiểm thử lõi có quét không |
|---|---|---|---|
| 1. Lõi và tính năng | `core/`, `features/` | Mã dùng chung cho mọi khách | Có |
| 2. Khách | `clients/<khách>/` | Hồ sơ khách thật hoặc case đang làm. Không phân biệt khách thử với khách thật | **Không** |
| 3. Demo | `demo/<tên>/` | Phát triển tính năng mới và chạy kiểm thử. Luôn dùng bản mới nhất của tính năng, kể cả Nháp | Có |

- `clients/` nằm trong repo để đồng bộ giữa Mac và Windows (pull trước khi push). Chỉ khi đóng gói thành app thì mới loại `clients/` và `dist/` ra (cấu hình ở `desktop-app/package.json`).
- Làm tính năng mới thì thêm tính năng vào hồ sơ trong `demo/` để thử. Không thêm vào khách.
- Phát hành tính năng không tự đổi khách: mỗi khách ghim phiên bản trong `features.lock.json`. Muốn lên bản mới thì làm từng khách (mục "Khách đang dùng bản nào?").
- Khách hỏng không làm đỏ bộ kiểm thử lõi. Khi cần kiểm tra khách thì chạy `node mini-app-builder/tools/sab.cjs build <khách>`.

## 1. Khi nào làm tính năng mới

| Khách cần | Cách làm |
|---|---|
| Khác chữ, số, ảnh | Sửa dữ liệu khách, không làm tính năng mới |
| Khác nhỏ, nhiều khách dùng | Thêm một tùy chọn (`options`) vào tính năng có sẵn |
| Khác hẳn chuỗi màn hình | Tính năng mới, ghi `"replaces": "<tính năng cũ>"` |
| Chưa có trong thư viện | Tính năng mới |

## 2. Các bước

1. Làm gói trong một thư mục **ngoài** thư viện. Giữ mã khi cập nhật, tăng phiên bản dạng `1.0.0` → `1.1.0`.
2. Trong Proposal Builder: **Thư viện → Tính Năng → Nhập tính năng**. Với mã đã có, chọn **Cập nhật bản mới** trên thẻ.
3. Builder kiểm tra tờ khai, khuôn dữ liệu, phiên bản lõi, phụ thuộc/chỗ ghép và bấm thử các nút. Có lỗi: bấm **Chép lỗi để gửi lại AI**, sửa gói rồi chọn lại thư mục. Chưa ghi vào thư viện.
4. Xem thử ở máy tính và điện thoại, rồi **Lưu bản Nháp**. Người dùng bấm **Duyệt** mới dùng bản đó để đưa Mini App vào thư viện proposal. Tác giả gói không tự duyệt thay người dùng.

CLI dùng cùng đường nhập và giữ phiên bản:

```sh
node mini-app-builder/tools/sab.cjs add-feature <thư mục>
node mini-app-builder/tools/sab.cjs update-feature <thư mục>
node mini-app-builder/tools/sab.cjs check-feature <mã>
node mini-app-builder/tools/sab.cjs preview-feature <mã>
```

Chỉ khi người dùng đã duyệt rõ ràng: `approve-feature <mã> <phiên bản>`.
Không sửa trực tiếp gói đang có, không sửa `.versions/` hoặc số phiên bản trong hồ sơ khách bằng tay.
Thư viện nằm trong workspace đã chọn (`library/mini-app-features/`); lõi và công cụ kiểm tra nằm trong bộ cài/repo.

### Khách đang dùng bản nào?

- `features.lock.json` của từng khách ghi phiên bản đang dùng; Builder tự tạo cho hồ sơ cũ và giữ ảnh chụp gói tương ứng. Cập nhật thư viện không tự đổi khách cũ. Nhân bản khách giữ bản ghim của khách nguồn.
- Trong Mini App của khách, bấm **Có bản mới · Xem thử** hoặc **Chọn phiên bản**. Sửa các trường cần bổ sung ngay trong hộp này, bấm **Kiểm tra và xem thử**. Bản đang dùng và dữ liệu khách chưa đổi.
- Chỉ **Dùng bản này cho khách** mới áp dụng. Nếu dữ liệu/quy trình không khớp, Builder trả danh sách lỗi và giữ bản hiện tại.
- **Quay lại bản trước** khôi phục phiên bản, dữ liệu và tùy chọn trước lần đổi gần nhất. Builder kiểm tra lại với các tính năng đang bật trước khi khôi phục. Thay đổi này được lưu trong `feature-history.json`, không đưa vào bản giao khách.
- Lỗi ghi file được phục hồi từ bản ghi giao dịch. Nếu tiến trình bị ngắt giữa lần đổi phiên bản, lần đọc hồ sơ tiếp theo khôi phục trạng thái trước đó.
- Ghép bản Nháp chỉ xuất được gói **xem thử**; chưa đưa vào thư viện proposal để giao khách được.

## 3. Gói gồm gì

| File | Nội dung |
|---|---|
| `feature.json` | Tờ khai |
| `feature.js` | Màn hình và xử lý nút |
| `feature.css` | Kiểu dáng riêng (không bắt buộc) |
| `check.cjs` | Tùy chọn: kiểm tra nghiệp vụ dữ liệu khách, không đưa vào gói xuất. Hàm thuần trả `{ errors: [], warnings: [] }`, không dùng `require`, hệ thống file, mạng hay `process` |
| `sample.json` | Dữ liệu mẫu trung tính, tên "mẫu", không dùng tên khách thật |

Dữ liệu thật của từng khách nằm ở `clients/<khách>/data/<mã>.json`, cùng dạng với `sample.json`.

## 4. Tờ khai `feature.json`

| Trường | Ý nghĩa |
|---|---|
| `id` | Mã, chữ thường không dấu và gạch ngang, trùng tên thư mục |
| `name`, `icon`, `version`, `status` | Tên, biểu tượng có trong `core/icons.js`, số bản, `draft` hoặc `approved` |
| `engine` | Khoảng phiên bản lõi: `{ "min": "1.0.0", "maxExclusive": "2.0.0" }`. Lõi hiện tại xem `mini-app-builder/core/contract.json` |
| `dataSchema` | Khuôn dữ liệu để Builder tự tạo biểu mẫu và kiểm tra nội dung; xem mục 4A |
| `requiresVersions` | Tùy chọn: giới hạn phiên bản của tính năng bắt buộc, ví dụ `{ "products": { "min": "1.1.0", "maxExclusive": "2.0.0" } }` |
| `requires` | Thiếu thì tự tắt theo |
| `uses` | Có thì nối thêm, không có vẫn chạy |
| `replaces` | Tính năng bị thay, hoặc `null`. Một khách chỉ bật một trong hai |
| `options` | Tùy chọn: `{ "ten": { "type": "boolean", "default": false } }` |
| `screens`, `slots`, `handles`, `listens`, `provides` | Phải khớp đúng với `feature.js` |
| `opens` | Chỗ nối tính năng này mở cho tính năng khác |
| `emits` | Sự kiện có phát |
| `words` | Chữ riêng. Tắt tính năng mà chữ còn hiện thì báo lỗi |
| `panel` | Cột mô tả ngoài điện thoại: `intro`, `purpose`, `steps`, `subs`. Dùng `{brand}` thay tên khách. `subsFor` góp mục con cho tính năng khác. `when` để ẩn mục con khi thiếu tính năng |

## 4A. Khai báo biểu mẫu dữ liệu

Gói mới/cập nhật nhập qua Builder phải có `engine` và `dataSchema`. Các gói cũ vẫn chạy và dùng biểu mẫu sẵn có; không sửa gói cũ chỉ để thêm tờ khai rồi giữ nguyên phiên bản.

Ví dụ phần khai báo cho gói mới:

```json
{
  "engine": { "min": "1.0.0", "maxExclusive": "2.0.0" },
  "dataSchema": {
    "type": "object",
    "title": "Nội dung chi nhánh",
    "required": ["title", "branches"],
    "properties": {
      "title": { "type": "string", "title": "Tiêu đề", "minLength": 1 },
      "branches": {
        "type": "array", "title": "Chi nhánh", "minItems": 1, "maxItems": 20,
        "items": {
          "type": "object", "required": ["id", "name"],
          "properties": {
            "id": { "type": "string", "title": "Mã", "minLength": 1 },
            "name": { "type": "string", "title": "Tên chi nhánh", "minLength": 1 },
            "address": { "type": "string", "title": "Địa chỉ", "format": "textarea" },
            "image": { "type": "string", "title": "Ảnh", "format": "image" }
          }
        }
      }
    }
  }
}
```

Đây là tập con khuôn dữ liệu được Builder hỗ trợ, không phải toàn bộ JSON Schema:

- Kiểu: `object` với `properties`/`required`, `array` với `items`, `string`, `number`, `integer`, `boolean`.
- Giới hạn: `minimum`, `maximum`, `minLength`, `maxLength`, `minItems`, `maxItems`; `enum` cho ô lựa chọn. `nullable: true` cho giá trị `null` khi chưa rõ số liệu.
- Hiển thị: `title`, `description`, `format` là `textarea`, `date`, `time` hoặc `image`. Ngày/giờ là dạng ô nhập; luật nghiệp vụ bổ sung kiểm tra trong `check.cjs`.
- `default` dùng khi thêm mục/nhóm mới, không tự chuyển đổi dữ liệu khách khi nâng cấp.
- Tối đa 6 cấp, 100 trường mỗi nhóm; danh sách mặc định tối đa 500 mục nếu không khai `maxItems`.
- Tên trường chữ/số/gạch dưới/gạch ngang, bắt đầu bằng chữ, không dùng tên thuộc nguyên mẫu JavaScript. Không có biểu thức, `$ref`, điều kiện hoặc mã thực thi trong khuôn.
- `sample.json` phải khớp khuôn và là dữ liệu giả định. Khai đủ những trường muốn người dùng sửa. `additionalProperties: false` dùng khi muốn từ chối trường thừa.

Biểu mẫu có sẵn thêm/xóa mục, nhóm lồng nhau, lựa chọn, bật/tắt và tải ảnh. Dữ liệu khách lưu riêng; ảnh nằm trong `assets/`. Khi nâng cấp có thể bổ sung dữ liệu/ảnh trong bản thử trước khi áp dụng. Không cần thêm mã tính năng vào danh sách viết cứng trong source Builder.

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

Khi nạp và khi `check-feature`: tờ khai khớp với mã, kiểm tra khuôn dữ liệu, phiên bản lõi, phụ thuộc vòng, giới hạn phiên bản, chỗ ghép không tồn tại và trùng màn hình/việc nhận/dữ liệu cung cấp. Sau đó bấm thử mọi nút khi tính năng bật một mình, bật cùng tất cả, có và không có từng tính năng trong `uses`. Tìm nút chết, trang trống, chữ lỗi, giá 0đ, dấu vết tính năng đã tắt, và hỏi luật nạp của Proposal Builder.

Máy **không** biết quy trình có hợp lý không và hình có đẹp không. Phần đó phải tự bấm, xem ảnh, và thêm bài kiểm thử cho luồng chính vào `tests/sab.test.cjs`.


**Phân loại lỗi ghép:** sai dữ liệu thì sửa dữ liệu khách/bản thử; sai màn hình hoặc nút thì sửa gói và tăng phiên bản; thiếu chỗ ghép/lõi không tương thích thì báo cần cập nhật hệ thống. Không vá tính năng khác hoặc sửa lõi âm thầm để gói được nhập.
