---
title: "Tracking - Mẫu tích hợp trên website"
source_url: https://docs.cnvcdp.com/khach-hang/tracking-api-loyalty-mau-tich-hop
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Tracking - Mẫu tích hợp trên website

# Tracking - Mẫu tích hợp trên website

## Trang này để làm gì

Năm cách hay gặp để website dùng [API loyalty](/khach-hang/tracking-api-loyalty) của CNV. CNV chỉ cung cấp API : không có khối nào CNV hiện sẵn trên website. Website tự làm giao diện, server của website gọi API để lấy điểm, hạng hoặc cộng điểm.
Mỗi mẫu gồm: khi nào dùng, luồng, API dùng, code mẫu và prompt cho AI để người làm web dán vào ChatGPT, Claude hay Cursor nhờ viết phần tích hợp.
Đường dẫn: Data Hub → Tracking → Website → mở website → tab Widget → nhóm Mẫu tích hợp trên website → Hướng dẫn ở thẻ mẫu

[Image: Màn chi tiết của mẫu Điểm sau khi mua]
Màn chi tiết của một mẫu. Bấm Hướng dẫn ở thẻ mẫu để mở. Ảnh chụp với dữ liệu minh hoạ.
- Kết quả trên website - hình minh hoạ. Viền xanh nét đứt là phần lấy từ API, viền xám là phần website tự tính.

- Luồng - các bước từ lúc khách thao tác tới lúc website hiện kết quả.

- Nút cuối màn - website chưa có khoá bí mật thì ghi Tạo khoá bí mật , đã có thì ghi Mở API loyalty . Cả hai mở màn API loyalty.

Kéo xuống là phần API dùng , Ví dụ request / response , khối Code mẫu | Prompt cho AI có nút Sao chép , và Lưu ý .

| Mẫu | API dùng | Khoá cần |
| --- | --- | --- |
| [Trang chương trình](#trang-chuong-trinh) | API chương trình | Bí mật quyền Đọc, hoặc khoá công khai |
| [Trang loyalty của khách](#trang-loyalty-cua-khach) | API đọc điểm, cộng/trừ khi đổi quà | Bí mật quyền Đọc, thêm Cộng/trừ điểm nếu có đổi quà |
| [Điểm ở trang sản phẩm](#diem-o-trang-san-pham) | Không cần API | Không cần |
| [Điểm ở trang tài khoản](#diem-o-trang-tai-khoan) | API đọc điểm | Bí mật quyền Đọc |
| [Điểm sau khi mua](#diem-sau-khi-mua) | API cộng điểm, tuỳ chọn gửi sự kiện đơn hàng | Bí mật quyền Cộng/trừ điểm, thêm Gửi sự kiện nếu gửi sự kiện |
Trước khi bắt đầu
Bật API và tạo khoá ở [màn API loyalty](/khach-hang/tracking-api-loyalty#tao-khoa-bi-mat). Request, response và mã lỗi đầy đủ ở [API loyalty - Tham chiếu](/khach-hang/tracking-api-loyalty-tham-chieu). Code mẫu viết bằng Node, ngôn ngữ khác gọi cùng các API này.

## Trang chương trình

API dùng: API chương trình
Kết quả trên website: trang "Thành viên" có các hạng (Đồng, Bạc, Vàng) và dòng "Mua hàng: cứ 10.000đ được 1 điểm".
Khi nào dùng. Website muốn có trang riêng giới thiệu chương trình thành viên: cách tích điểm, cách đổi điểm và các hạng.
Luồng

- Khách mở trang "Thành viên" trên website.

- Server website gọi `GET /v1/loyalty/program` bằng khoá quyền Đọc (hoặc trình duyệt gọi `/v1/loyalty/public/program` bằng khoá công khai).

- Website tự vẽ các hạng (`tiers`), "Cách tích điểm" (`earnBlocks`) và "Cách đổi điểm" (`redeemBlocks`) theo giao diện của mình.

| API | Khoá | Dùng để |
| --- | --- | --- |
| GET /v1/loyalty/program | Bí mật, quyền Đọc | Hạng, cách tích và đổi điểm, tên gọi của điểm |
| GET /v1/loyalty/public/program | Công khai (tuỳ chọn) | Như trên, gọi thẳng từ trình duyệt |
Code mẫu
js

```
// Địa chỉ API loyalty CNV
const CNV_API = 'https://tracking.cnvcdp.com';
// Server của website
const res = await fetch(CNV_API + '/v1/loyalty/program', {
headers: { Authorization: 'Bearer ' + process.env.CNV_LOYALTY_SECRET }
});
const { pointsLabel, tiers, earnBlocks, redeemBlocks } = await res.json();
```

Lưu ý

- Khoá bí mật chỉ đặt ở server của website; gọi từ trình duyệt (có header `Origin`) bị từ chối `403 server_key_in_browser`.

- Gọi từ trình duyệt thì dùng khoá công khai ở `/v1/loyalty/public/program`, chỉ từ các tên miền được phép của website.

- "Cách tích/đổi điểm" là chữ chủ cửa hàng soạn trong chương trình loyalty, không phải công thức tính.

Prompt cho AI Dán vào ChatGPT, Claude, Cursor… rồi điền các chỗ `[ ]`. Prompt không chứa khoá: khoá để trong biến môi trường của server.
text

```
Bạn là lập trình viên của website [TÊN WEBSITE], viết bằng [NGÔN NGỮ / FRAMEWORK].
Hãy viết giúp tôi phần tích hợp sau: trang "Thành viên" giới thiệu chương trình loyalty của cửa hàng — các hạng, cách tích điểm, cách đổi điểm — lấy dữ liệu từ API loyalty của CNV.

# API loyalty của CNV
- Base URL: https://tracking.cnvcdp.com
- Khoá bí mật: header Authorization: Bearer , đọc từ biến môi trường CNV_LOYALTY_SECRET, chỉ dùng ở server.
- Khoá công khai (chỉ cho GET /v1/loyalty/public/program, gọi được từ trình duyệt): header X-Project-Key: , đọc từ cấu hình CNV_LOYALTY_PUBLIC_KEY.
- Body và response là JSON (Content-Type: application/json).
- Endpoint dùng:
- GET /v1/loyalty/program — Hạng, cách tích và đổi điểm, tên gọi của điểm (khoá bí mật, quyền Đọc)
- GET /v1/loyalty/public/program — Như trên, gọi thẳng từ trình duyệt (tuỳ chọn) (khoá công khai)

# Ví dụ request / response

## Lấy chương trình
```http
GET /v1/loyalty/program
Authorization: Bearer $CNV_LOYALTY_SECRET
```
Response 200:
```json
{
"pointsLabel": {
"one": "điểm",
"other": "điểm"
},
"tierCriteria": "POINTS",
"thresholdKind": "ABSOLUTE",
"tiers": [
{
"id": 11,
"name": "Đồng",
"threshold": 0,
"level": 1
},
{
"id": 12,
"name": "Bạc",
"threshold": 500,
"level": 2
},
{
"id": 13,
"name": "Vàng",
"threshold": 2000,
"level": 3
}
],
"earnBlocks": [
{
"icon": "ORDER",
"title": "Mua hàng",
"description": "Cứ 10.000đ được 1 điểm"
}
],
"redeemBlocks": [
{
"icon": "GIFT",
"title": "Đổi phiếu giảm giá",
"description": "500 điểm đổi 50.000đ"
}
]
}
```

# Quy tắc bắt buộc
- Khoá bí mật chỉ ở server, đọc từ biến môi trường CNV_LOYALTY_SECRET; không đưa xuống trình duyệt, không commit vào repo. Gọi từ trình duyệt (có header Origin) sẽ bị 403 server_key_in_browser.
- Khoá công khai chỉ dùng cho GET /v1/loyalty/public/program và chỉ chạy trên các tên miền đã khai báo cho website; mọi API khác gọi từ server bằng khoá bí mật.
- Thông tin chương trình ít đổi: cache vài phút ở server; /v1/loyalty/public/program đã có Cache-Control 60 giây.
- Tên gọi của điểm lấy từ pointsLabel (one / other) của chương trình, không viết cứng chữ "điểm".
- Xử lý lỗi — body lỗi dạng {"code": " ", "error": " "}:
- 401 missing_key / 403 scope_required: thiếu khoá hoặc khoá thiếu quyền — kiểm biến môi trường, không thử lại.
- 429 rate_limited / 503 loyalty_busy: chờ theo header Retry-After rồi thử lại.

# Việc cần làm
1. Hàm phía server gọi GET /v1/loyalty/program và cache vài phút (hoặc trình duyệt gọi /v1/loyalty/public/program bằng khoá công khai).
2. Trang "Thành viên": các hạng (name, threshold), "Cách tích điểm" (earnBlocks), "Cách đổi điểm" (redeemBlocks), theo giao diện hiện có của website.
3. API lỗi thì trang vẫn mở được (ẩn phần chương trình hoặc hiện câu chung).
4. Kèm hướng dẫn test tay cho từng trường hợp: thành công, lỗi, thử lại.

# Thông tin của tôi (điền trước khi gửi)
- Ngôn ngữ / framework của website (vd Next.js, Laravel, WordPress…): [ ]
- Trang này nằm ở đâu trên website, giao diện tham khảo (nếu có): [ ]

Còn thiếu thông tin nào thì hỏi tôi trước khi viết code. Không đặt khoá thật vào code — chỉ đọc từ biến môi trường CNV_LOYALTY_SECRET.
```

## Trang loyalty của khách

API dùng: API đọc điểm, cộng/trừ khi đổi quà
Kết quả trên website: trang "Điểm thưởng của tôi" có số điểm, dòng "Hạng Bạc · còn 760 điểm lên Vàng", thanh tiến độ và lịch sử điểm.
Khi nào dùng. Khách đã đăng nhập website muốn xem điểm, hạng, tiến độ lên hạng và lịch sử điểm của mình.
Luồng

- Khách đăng nhập website, mở "Điểm thưởng của tôi".

- Server website gọi `POST /v1/loyalty/contacts/lookup` với SĐT khách → điểm, hạng, tiến độ lên hạng và `contactId`.

- Gọi `GET /v1/loyalty/contacts/{contactId}/points-transactions` để hiện lịch sử điểm (20 dòng mỗi trang).

- Nếu website tự làm đổi quà: trừ điểm bằng `POST /v1/loyalty/points-transactions` với số âm và `pointType` là `points`.

| API | Khoá | Dùng để |
| --- | --- | --- |
| POST /v1/loyalty/contacts/lookup | Bí mật, quyền Đọc | Điểm, hạng, tiến độ theo SĐT khách (SĐT trong body), trả kèm contactId |
| GET /v1/loyalty/contacts/{contactId} | Bí mật, quyền Đọc | Như trên, khi đã có contactId |
| GET /v1/loyalty/contacts/{contactId}/points-transactions | Bí mật, quyền Đọc | Lịch sử điểm, 20 dòng mỗi trang |
| POST /v1/loyalty/points-transactions | Bí mật, quyền Cộng/trừ điểm | Trừ điểm khi website tự làm đổi quà |
Code mẫu
js

```
// Địa chỉ API loyalty CNV
const CNV_API = 'https://tracking.cnvcdp.com';
// Server của website (Node). Khoá bí mật để trong biến môi trường, KHÔNG đưa xuống trình duyệt
const auth = { Authorization: 'Bearer ' + process.env.CNV_LOYALTY_SECRET, 'Content-Type': 'application/json' };
const me = await (await fetch(CNV_API + '/v1/loyalty/contacts/lookup', {
method: 'POST', headers: auth, body: JSON.stringify({ phone: customer.phone })
})).json(); // { contactId, points, tier, nextTier, availableRewards }
const history = await (await fetch(CNV_API + '/v1/loyalty/contacts/' + me.contactId
+ '/points-transactions?page=1', { headers: auth })).json();
```

Lưu ý

- Khoá bí mật chỉ đặt ở server của website; gọi từ trình duyệt (có header `Origin`) bị từ chối `403 server_key_in_browser`.

- Đổi quà là tiêu điểm, không nên làm khách mất hạng: trừ với `pointType` là `points` để chỉ trừ điểm tích luỹ. Không gửi thì cửa hàng xét hạng theo điểm sẽ trừ cả điểm xét hạng, khách có thể tụt hạng. Không đủ điểm ⇒ `409 INSUFFICIENT_POINTS` kèm số dư.

- Mỗi lần cộng/trừ điểm thành công tốn 1 Token của cửa hàng, như hành động Điều chỉnh điểm thành viên; gửi trùng `refId`, lỗi, bị từ chối không tính. Hết Token thì API từ chối, không ghi gì. Xem [Chi phí Token](/khach-hang/tracking-api-loyalty#chi-phi-token).

- CNV chưa có API đổi ưu đãi: phần đổi quà, phát mã là của website.

Prompt cho AI Dán vào ChatGPT, Claude, Cursor… rồi điền các chỗ `[ ]`. Prompt không chứa khoá: khoá để trong biến môi trường của server.
text

```
Bạn là lập trình viên của website [TÊN WEBSITE], viết bằng [NGÔN NGỮ / FRAMEWORK].
Hãy viết giúp tôi phần tích hợp sau: trang "Điểm thưởng của tôi" cho khách đã đăng nhập — điểm, hạng, tiến độ lên hạng, lịch sử điểm; nếu website có đổi quà thì trừ điểm khi khách đổi.

# API loyalty của CNV
- Base URL: https://tracking.cnvcdp.com
- Khoá bí mật: header Authorization: Bearer , đọc từ biến môi trường CNV_LOYALTY_SECRET, chỉ dùng ở server.
- Body và response là JSON (Content-Type: application/json).
- Endpoint dùng:
- POST /v1/loyalty/contacts/lookup — Điểm, hạng, tiến độ theo SĐT khách (SĐT trong body), trả kèm contactId (khoá bí mật, quyền Đọc)
- GET /v1/loyalty/contacts/{contactId} — Như trên, khi đã có contactId (khoá bí mật, quyền Đọc)
- GET /v1/loyalty/contacts/{contactId}/points-transactions — Lịch sử điểm, 20 dòng mỗi trang (khoá bí mật, quyền Đọc)
- POST /v1/loyalty/points-transactions — Trừ điểm khi website tự làm đổi quà (khoá bí mật, quyền Cộng/trừ điểm)

# Ví dụ request / response

## Tra điểm theo SĐT khách
```http
POST /v1/loyalty/contacts/lookup
Authorization: Bearer $CNV_LOYALTY_SECRET
Content-Type: application/json

{
"phone": "0912345678"
}
```
Response 200:
```json
{
"contactId": 341,
"points": 1240,
"tier": {
"id": 12,
"name": "Bạc"
},
"nextTier": {
"id": 13,
"name": "Vàng",
"remaining": 760
},
"availableRewards": 2
}
```

## Trừ điểm khi website tự làm đổi quà
```http
POST /v1/loyalty/points-transactions
Authorization: Bearer $CNV_LOYALTY_SECRET
Content-Type: application/json

{
"contactId": 341,
"pointsChange": -500,
"refId": "doi-qua-0077",
"description": "Đổi phiếu giảm 50.000đ",
"pointType": "points"
}
```
Response 201:
```json
{
"transactionId": "6af6b28f7b2e684c4e66e526",
"contactId": 341,
"refId": "doi-qua-0077",
"pointsChange": -500,
"balance": 740,
"balanceBefore": 1240,
"tier": {
"id": 12,
"name": "Bạc"
},
"tierBefore": {
"id": 12,
"name": "Bạc"
},
"duplicate": false,
"createdAt": "2026-11-12T03:20:00Z",
"affectsTier": false,
"pointType": "points",
"applyFor": 1,
"pointTypeSource": "request",
"tokenCharged": 1
}
```

# Quy tắc bắt buộc
- Khoá bí mật chỉ ở server, đọc từ biến môi trường CNV_LOYALTY_SECRET; không đưa xuống trình duyệt, không commit vào repo. Gọi từ trình duyệt (có header Origin) sẽ bị 403 server_key_in_browser.
- Lấy SĐT (hoặc contactId) của khách từ phiên đăng nhập ở server — không nhận từ trình duyệt, để khách không xem được điểm của người khác.
- SĐT chỉ đi trong body, không đặt trên URL; không ghi SĐT của khách vào log.
- Xác định khách bằng đúng một trong hai: phone hoặc contactId.
- refId = mã đơn (tối đa 128 ký tự, chỉ gồm A-Z a-z 0-9 . _ : # / -). Gọi lại cùng refId và CÙNG pointType là an toàn: đã ghi rồi thì trả 200 duplicate: true, không cộng hai lần; khác pointType ⇒ 409 REF_ID_CONFLICT.
- description bắt buộc (tối đa 500 ký tự) — khách thấy dòng này trong lịch sử điểm.
- Đổi quà: gửi pointType "points" để chỉ trừ điểm tích luỹ — đổi quà là tiêu điểm, khách không nên mất hạng; refId = mã phiếu đổi quà.
- pointType (tuỳ chọn, chỉ nhận đúng chữ thường): "points" = chỉ điểm tích luỹ; "xp" = chỉ điểm xét hạng (trừ không kiểm số dư điểm tích luỹ, ở hạng thấp nhất điểm xét hạng không xuống dưới 0); "both" = cả hai. Không gửi: cửa hàng xét hạng theo điểm ⇒ "both" (cộng có thể lên hạng, trừ có thể tụt hạng); xét hạng theo chi tiêu ⇒ "points".
- Cửa hàng xét hạng theo tổng chi tiêu: API chỉ đổi điểm tích luỹ, hạng không đổi — chỉ gửi "points" hoặc không gửi; "xp" / "both" ⇒ 422 INVALID_REQUEST field pointType.
- Đọc response: pointType = loại đã áp, pointTypeSource = request | default, affectsTier = lần đó có đụng điểm xét hạng không; hạng thật sự đổi khi tier khác tierBefore. pointsChange là lượng đã gửi; điểm tích luỹ thực đổi = balance − balanceBefore.
- Mỗi lần cộng/trừ điểm ghi mới thành công tốn 1 Token của cửa hàng (gửi trùng refId, lỗi, bị từ chối không tính; API đọc miễn phí). Response có tokenCharged: 1 = lần này đã tính, 0 = trùng refId, không tính. Hết Token ⇒ 402, không ghi gì.
- Tên gọi của điểm lấy từ pointsLabel (one / other) của chương trình, không viết cứng chữ "điểm".
- Xử lý lỗi — body lỗi dạng {"code": " ", "error": " "}:
- 401 missing_key / 403 scope_required: thiếu khoá hoặc khoá thiếu quyền — kiểm biến môi trường, không thử lại.
- 404 contact_not_found: khách chưa có trong chương trình — hiện "Bạn chưa có điểm", không coi là lỗi hệ thống.
- 409 INSUFFICIENT_POINTS (kèm balance): không đủ điểm — báo khách số điểm hiện có.
- 409 REF_ID_CONFLICT: refId đã dùng cho nội dung khác — không tự đổi refId, ghi lại để cửa hàng kiểm.
- 422 INVALID_REQUEST (kèm field) / INVALID_PHONE: dữ liệu gửi sai — không thử lại, ghi lại để sửa.
- 402 INSUFFICIENT_TOKEN: cửa hàng hết Token — không ghi gì; đừng gửi lại liên tục, báo cửa hàng nạp Token rồi gửi lại cùng refId.
- 503 upstream_unavailable / service_unavailable: hệ thống tạm lỗi (kể cả khi chưa kiểm được Token) — không ghi gì, thử lại sau với CÙNG refId và cùng pointType.
- 429 rate_limited / 503 loyalty_busy: chờ theo header Retry-After rồi thử lại.
- 503 UNCONFIRMED: chưa chắc đã ghi — thử lại với CÙNG refId và cùng pointType (an toàn), nên chạy bằng job nền.

# Việc cần làm
1. Route server (vd GET /api/loyalty/me): lấy SĐT khách từ phiên → POST /v1/loyalty/contacts/lookup → trả điểm, hạng, nextTier cho trình duyệt (không trả khoá, không trả SĐT).
2. Route lịch sử điểm theo trang: GET /v1/loyalty/contacts/{contactId}/points-transactions?page=N (20 dòng mỗi trang).
3. Nếu website có đổi quà: route server trừ điểm bằng POST /v1/loyalty/points-transactions (pointsChange âm, pointType "points", refId = mã phiếu đổi).
4. Trang "Điểm thưởng của tôi": số điểm, hạng, thanh tiến độ lên hạng, danh sách lịch sử.
5. Kèm hướng dẫn test tay cho từng trường hợp: thành công, lỗi, thử lại.

# Thông tin của tôi (điền trước khi gửi)
- Ngôn ngữ / framework của website (vd Next.js, Laravel, WordPress…): [ ]
- Khách đăng nhập thế nào, SĐT của khách lấy ở đâu: [ ]
- Trang này nằm ở đâu trên website, giao diện tham khảo (nếu có): [ ]

Còn thiếu thông tin nào thì hỏi tôi trước khi viết code. Không đặt khoá thật vào code — chỉ đọc từ biến môi trường CNV_LOYALTY_SECRET.
```

## Điểm ở trang sản phẩm

API dùng: Không cần API
Kết quả trên website: dòng "Mua được 48 điểm" ngay dưới giá sản phẩm.
Khi nào dùng. Muốn khách thấy ngay mua sản phẩm này được bao nhiêu điểm, ngay trên trang sản phẩm.
Luồng

- Khách xem một sản phẩm.

- Website tự tính "mua được X điểm" theo công thức cộng điểm của mình (ví dụ giá ÷ 10.000), không gọi API.

- Tuỳ chọn: lấy chữ "Cách tích điểm" từ API chương trình để hiện kèm.

| API | Khoá | Dùng để |
| --- | --- | --- |
| GET /v1/loyalty/public/program | Công khai (tuỳ chọn) | Lấy chữ "Cách tích điểm" (earnBlocks) từ trình duyệt |
Code mẫu
js

```
// Trang sản phẩm (trình duyệt hoặc server) — website tự tính theo công thức cộng điểm của mình
const points = Math.floor(product.price / 10000); // cùng công thức với lúc cộng điểm cho đơn
label.textContent = 'Mua được ' + points + ' điểm';
```

Lưu ý

- Không cần API và không cần khoá bí mật.

- API chương trình chỉ trả chữ mô tả, không trả công thức: công thức do website giữ, nhớ khớp với số điểm thật sẽ cộng cho đơn.

Prompt cho AI Dán vào ChatGPT, Claude, Cursor… rồi điền các chỗ `[ ]`. Prompt không chứa khoá: khoá để trong biến môi trường của server.
text

```
Bạn là lập trình viên của website [TÊN WEBSITE], viết bằng [NGÔN NGỮ / FRAMEWORK].
Hãy viết giúp tôi phần tích hợp sau: dòng "Mua được X điểm" trên trang sản phẩm, tính theo công thức cộng điểm của cửa hàng (không cần gọi API).

# API loyalty của CNV
- Base URL: https://tracking.cnvcdp.com
- Khoá công khai (chỉ cho GET /v1/loyalty/public/program, gọi được từ trình duyệt): header X-Project-Key: , đọc từ cấu hình CNV_LOYALTY_PUBLIC_KEY.
- Body và response là JSON (Content-Type: application/json).
- Endpoint dùng:
- GET /v1/loyalty/public/program — Tuỳ chọn: lấy chữ "Cách tích điểm" từ trình duyệt (khoá công khai)

# Ví dụ request / response

## Tuỳ chọn: lấy chữ "Cách tích điểm" từ trình duyệt
```http
GET /v1/loyalty/public/program
X-Project-Key: $CNV_LOYALTY_PUBLIC_KEY
```
Response 200:
```json
{
"pointsLabel": {
"one": "điểm",
"other": "điểm"
},
"tierCriteria": "POINTS",
"thresholdKind": "ABSOLUTE",
"tiers": [
{
"id": 11,
"name": "Đồng",
"threshold": 0,
"level": 1
},
{
"id": 12,
"name": "Bạc",
"threshold": 500,
"level": 2
},
{
"id": 13,
"name": "Vàng",
"threshold": 2000,
"level": 3
}
],
"earnBlocks": [
{
"icon": "ORDER",
"title": "Mua hàng",
"description": "Cứ 10.000đ được 1 điểm"
}
],
"redeemBlocks": [
{
"icon": "GIFT",
"title": "Đổi phiếu giảm giá",
"description": "500 điểm đổi 50.000đ"
}
]
}
```

# Quy tắc bắt buộc
- Công thức tính điểm do website giữ và phải khớp với số điểm thật sẽ cộng cho đơn; API chương trình chỉ trả chữ mô tả, không trả công thức.
- Khoá công khai chỉ dùng cho GET /v1/loyalty/public/program và chỉ chạy trên các tên miền đã khai báo cho website; mọi API khác gọi từ server bằng khoá bí mật.
- Thông tin chương trình ít đổi: cache vài phút ở server; /v1/loyalty/public/program đã có Cache-Control 60 giây.
- Xử lý lỗi — body lỗi dạng {"code": " ", "error": " "}:
- 429 rate_limited / 503 loyalty_busy: chờ theo header Retry-After rồi thử lại.

# Việc cần làm
1. Hàm tính điểm theo công thức cộng điểm của cửa hàng (cùng công thức dùng khi cộng điểm thật cho đơn).
2. Hiện "Mua được X điểm" cạnh giá; cập nhật khi khách đổi biến thể hoặc số lượng.
3. Tuỳ chọn: hiện chữ "Cách tích điểm" (earnBlocks) lấy từ GET /v1/loyalty/public/program bằng khoá công khai.
4. Kèm hướng dẫn test tay cho từng trường hợp: thành công, lỗi, thử lại.

# Thông tin của tôi (điền trước khi gửi)
- Ngôn ngữ / framework của website (vd Next.js, Laravel, WordPress…): [ ]
- Công thức cộng điểm của cửa hàng (vd 10.000đ = 1 điểm, làm tròn xuống): [ ]
- Trang này nằm ở đâu trên website, giao diện tham khảo (nếu có): [ ]

Còn thiếu thông tin nào thì hỏi tôi trước khi viết code. Không đặt khoá thật vào code — chỉ đọc từ biến môi trường CNV_LOYALTY_SECRET.
```

## Điểm ở trang tài khoản

API dùng: API đọc điểm
Kết quả trên website: khối "Bạn đang có 1.240 điểm · Hạng Bạc" ở đầu trang tài khoản.
Khi nào dùng. Hiện số điểm và hạng ở đầu trang tài khoản, chỗ khách nhìn đầu tiên sau khi đăng nhập.
Luồng

- Khách mở trang tài khoản trên website.

- Server website gọi `POST /v1/loyalty/contacts/lookup` với SĐT khách; lưu `contactId` để lần sau gọi `GET /v1/loyalty/contacts/{contactId}`.

- Hiện "Bạn đang có X điểm · Hạng Y"; nhận `404 contact_not_found` thì hiện "Bạn chưa có điểm".

| API | Khoá | Dùng để |
| --- | --- | --- |
| POST /v1/loyalty/contacts/lookup | Bí mật, quyền Đọc | Điểm, hạng theo SĐT khách, trả kèm contactId |
| GET /v1/loyalty/contacts/{contactId} | Bí mật, quyền Đọc | Như trên, khi đã có contactId |
Code mẫu
js

```
// Địa chỉ API loyalty CNV
const CNV_API = 'https://tracking.cnvcdp.com';
// Server của website (Node). Khoá bí mật để trong biến môi trường, KHÔNG đưa xuống trình duyệt
const auth = { Authorization: 'Bearer ' + process.env.CNV_LOYALTY_SECRET, 'Content-Type': 'application/json' };
const res = await fetch(CNV_API + '/v1/loyalty/contacts/lookup', {
method: 'POST', headers: auth, body: JSON.stringify({ phone: customer.phone })
});
// 404 contact_not_found ⇒ hiện "Bạn chưa có điểm"
const { points, tier, availableRewards } = await res.json();
```

Lưu ý

- Khoá bí mật chỉ đặt ở server của website; gọi từ trình duyệt (có header `Origin`) bị từ chối `403 server_key_in_browser`.

- Khách phải có sẵn trong CDP: `404 contact_not_found` là bình thường với khách mới.

- SĐT chỉ đi từ server website sang CNV, nằm trong body, không đặt trên URL.

Prompt cho AI Dán vào ChatGPT, Claude, Cursor… rồi điền các chỗ `[ ]`. Prompt không chứa khoá: khoá để trong biến môi trường của server.
text

```
Bạn là lập trình viên của website [TÊN WEBSITE], viết bằng [NGÔN NGỮ / FRAMEWORK].
Hãy viết giúp tôi phần tích hợp sau: khối "Bạn đang có X điểm · Hạng Y" ở đầu trang tài khoản của khách đã đăng nhập.

# API loyalty của CNV
- Base URL: https://tracking.cnvcdp.com
- Khoá bí mật: header Authorization: Bearer , đọc từ biến môi trường CNV_LOYALTY_SECRET, chỉ dùng ở server.
- Body và response là JSON (Content-Type: application/json).
- Endpoint dùng:
- POST /v1/loyalty/contacts/lookup — Điểm, hạng, tiến độ theo SĐT khách (SĐT trong body), trả kèm contactId (khoá bí mật, quyền Đọc)
- GET /v1/loyalty/contacts/{contactId} — Như trên, khi đã có contactId (khoá bí mật, quyền Đọc)

# Ví dụ request / response

## Tra điểm theo SĐT khách
```http
POST /v1/loyalty/contacts/lookup
Authorization: Bearer $CNV_LOYALTY_SECRET
Content-Type: application/json

{
"phone": "0912345678"
}
```
Response 200:
```json
{
"contactId": 341,
"points": 1240,
"tier": {
"id": 12,
"name": "Bạc"
},
"nextTier": {
"id": 13,
"name": "Vàng",
"remaining": 760
},
"availableRewards": 2
}
```

## Khách chưa có trong CDP
```http
POST /v1/loyalty/contacts/lookup
Authorization: Bearer $CNV_LOYALTY_SECRET
Content-Type: application/json

{
"phone": "0988000111"
}
```
Response 404:
```json
{
"code": "404",
"error": "contact_not_found"
}
```

# Quy tắc bắt buộc
- Khoá bí mật chỉ ở server, đọc từ biến môi trường CNV_LOYALTY_SECRET; không đưa xuống trình duyệt, không commit vào repo. Gọi từ trình duyệt (có header Origin) sẽ bị 403 server_key_in_browser.
- Lấy SĐT (hoặc contactId) của khách từ phiên đăng nhập ở server — không nhận từ trình duyệt, để khách không xem được điểm của người khác.
- SĐT chỉ đi trong body, không đặt trên URL; không ghi SĐT của khách vào log.
- Tên gọi của điểm lấy từ pointsLabel (one / other) của chương trình, không viết cứng chữ "điểm".
- Xử lý lỗi — body lỗi dạng {"code": " ", "error": " "}:
- 401 missing_key / 403 scope_required: thiếu khoá hoặc khoá thiếu quyền — kiểm biến môi trường, không thử lại.
- 404 contact_not_found: khách chưa có trong chương trình — hiện "Bạn chưa có điểm", không coi là lỗi hệ thống.
- 422 INVALID_REQUEST (kèm field) / INVALID_PHONE: dữ liệu gửi sai — không thử lại, ghi lại để sửa.
- 429 rate_limited / 503 loyalty_busy: chờ theo header Retry-After rồi thử lại.

# Việc cần làm
1. Route server nhỏ: lấy SĐT khách từ phiên → POST /v1/loyalty/contacts/lookup; lưu contactId để lần sau gọi GET /v1/loyalty/contacts/{contactId}.
2. Khối đầu trang tài khoản: "Bạn đang có X điểm · Hạng Y"; gặp 404 thì hiện "Bạn chưa có điểm".
3. Kèm hướng dẫn test tay cho từng trường hợp: thành công, lỗi, thử lại.

# Thông tin của tôi (điền trước khi gửi)
- Ngôn ngữ / framework của website (vd Next.js, Laravel, WordPress…): [ ]
- Khách đăng nhập thế nào, SĐT của khách lấy ở đâu: [ ]

Còn thiếu thông tin nào thì hỏi tôi trước khi viết code. Không đặt khoá thật vào code — chỉ đọc từ biến môi trường CNV_LOYALTY_SECRET.
```

## Điểm sau khi mua

API dùng: API cộng điểm
Kết quả trên website: trang cảm ơn có dòng "Bạn vừa được cộng 43 điểm · Tổng 1.283 điểm".
Khi nào dùng. Cộng điểm cho đơn đặt trên website và báo ngay cho khách ở trang cảm ơn.
Luồng

- Khách thanh toán xong một đơn.

- Server website tự tính điểm rồi gọi `POST /v1/loyalty/points-transactions` với `refId` = mã đơn.

- Nhận số điểm vừa cộng và số dư mới → hiện "+X điểm" ở trang cảm ơn.

- Huỷ hoặc hoàn đơn: gọi lại với cùng `refId` và số điểm âm.

- Tuỳ chọn: gửi sự kiện `order_completed` cho Tracking bằng `POST /v1/loyalty/events`, không cần SDK trên trang cảm ơn.

| API | Khoá | Dùng để |
| --- | --- | --- |
| POST /v1/loyalty/points-transactions | Bí mật, quyền Cộng/trừ điểm | Cộng điểm cho đơn: SĐT hoặc contactId, refId = mã đơn; gửi lại không cộng đôi |
| POST /v1/loyalty/points-transactions | Bí mật, quyền Cộng/trừ điểm | Huỷ hoặc hoàn đơn: pointsChange âm, cùng refId |
| GET /v1/loyalty/points-transactions?refId={refId} | Bí mật, quyền Đọc | Tra các giao dịch đã ghi cho một mã đơn |
| POST /v1/loyalty/events | Bí mật, quyền Gửi sự kiện | Gửi sự kiện Tracking từ server (vd order_completed): SĐT, email, contactId hoặc anonymousId; tối đa 50 sự kiện/lần |
Code mẫu
js

```
// Địa chỉ API loyalty CNV
const CNV_API = 'https://tracking.cnvcdp.com';
// Server của website (Node). Khoá bí mật để trong biến môi trường, KHÔNG đưa xuống trình duyệt
const auth = { Authorization: 'Bearer ' + process.env.CNV_LOYALTY_SECRET, 'Content-Type': 'application/json' };
// Đơn đã thanh toán: website tự tính điểm theo công thức của mình rồi cộng
const points = Math.floor(order.total / 10000);
const res = await fetch(CNV_API + '/v1/loyalty/points-transactions', {
method: 'POST', headers: auth,
body: JSON.stringify({ phone: customer.phone, pointsChange: points, refId: order.code, description: 'Mua đơn #' + order.code })
});
// 201 = vừa cộng · 200 duplicate = đơn này đã cộng rồi · 404 contact_not_found ⇒ thử lại sau, CÙNG refId
const { pointsChange, balance, duplicate } = await res.json();
```

Lưu ý

- Cần khoá bí mật có quyền Cộng/trừ điểm, chỉ đặt ở server xử lý đơn hàng: khoá này cộng được điểm cho mọi khách của cửa hàng.

- Mỗi lần cộng/trừ điểm thành công tốn 1 Token của cửa hàng, như hành động Điều chỉnh điểm thành viên; gửi trùng `refId`, lỗi, bị từ chối không tính. Hết Token thì API từ chối, không ghi gì. Xem [Chi phí Token](/khach-hang/tracking-api-loyalty#chi-phi-token).

- `refId` = mã đơn: gửi lại bao nhiêu lần cũng chỉ cộng một lần (`200`, `duplicate: true`). Gặp `503 UNCONFIRMED` hoặc `404 contact_not_found` thì thử lại sau với CÙNG `refId` và cùng `pointType`.

- Cửa hàng xét hạng theo điểm: không gửi `pointType` thì cộng điểm cũng cộng điểm xét hạng (khách có thể lên hạng), hoàn đơn trừ lại có thể làm tụt hạng. Muốn giữ hạng khi hoàn đơn thì gửi `pointType` là `points`. Xét hạng theo chi tiêu: API chỉ đổi điểm tích luỹ.

- Nếu kịch bản Automation cũng cộng điểm cho đơn, khách được cộng hai lần: tắt hoặc sửa kịch bản trùng, xem [Cảnh báo cộng trùng](/khach-hang/tracking-api-loyalty#canh-bao-cong-trung).

- Mỗi lần cộng bị giới hạn bởi [trần cộng điểm](/khach-hang/tracking-api-loyalty#tran-cong-diem) của website; vượt trần ⇒ `422 CAP_EXCEEDED`.

- Gửi sự kiện cần khoá có quyền Gửi sự kiện, không tốn Token, có hạn mức riêng 1.000 sự kiện/phút mỗi website. Tên sự kiện phải nằm trong Sự kiện được phép của website, nếu không sự kiện bị từ chối `event_not_allowed`. Chi tiết ở [API gửi sự kiện](/khach-hang/tracking-api-loyalty-tham-chieu#events).

Prompt cho AI Dán vào ChatGPT, Claude, Cursor… rồi điền các chỗ `[ ]`. Prompt không chứa khoá: khoá để trong biến môi trường của server.
text

```
Bạn là lập trình viên của website [TÊN WEBSITE], viết bằng [NGÔN NGỮ / FRAMEWORK].
Hãy viết giúp tôi phần tích hợp sau: cộng điểm loyalty cho đơn đã thanh toán trên website và báo "+X điểm" ở trang cảm ơn; huỷ hoặc hoàn đơn thì trừ lại.

# API loyalty của CNV
- Base URL: https://tracking.cnvcdp.com
- Khoá bí mật: header Authorization: Bearer , đọc từ biến môi trường CNV_LOYALTY_SECRET, chỉ dùng ở server.
- Body và response là JSON (Content-Type: application/json).
- Endpoint dùng:
- POST /v1/loyalty/points-transactions — Cộng điểm cho đơn: SĐT hoặc contactId, refId = mã đơn; gửi lại không cộng đôi (khoá bí mật, quyền Cộng/trừ điểm)
- POST /v1/loyalty/points-transactions — Huỷ hoặc hoàn đơn: pointsChange âm, cùng refId (khoá bí mật, quyền Cộng/trừ điểm)
- GET /v1/loyalty/points-transactions?refId={refId} — Tra các giao dịch đã ghi cho một mã đơn (khoá bí mật, quyền Đọc)
- POST /v1/loyalty/events — Gửi sự kiện Tracking từ server (vd order_completed): SĐT, email, contactId hoặc anonymousId; tối đa 50 sự kiện/lần (khoá bí mật, quyền Gửi sự kiện)

# Ví dụ request / response

## Cộng điểm cho đơn
```http
POST /v1/loyalty/points-transactions
Authorization: Bearer $CNV_LOYALTY_SECRET
Content-Type: application/json

{
"phone": "0912345678",
"pointsChange": 43,
"refId": "1058",
"description": "Mua đơn #1058"
}
```
Response 201:
```json
{
"transactionId": "6af6b28e7b2e684c4e66e51c",
"contactId": 341,
"refId": "1058",
"pointsChange": 43,
"balance": 1283,
"balanceBefore": 1240,
"tier": {
"id": 12,
"name": "Bạc"
},
"tierBefore": {
"id": 12,
"name": "Bạc"
},
"duplicate": false,
"createdAt": "2026-11-10T08:15:00Z",
"affectsTier": true,
"pointType": "both",
"applyFor": 1,
"pointTypeSource": "default",
"tokenCharged": 1
}
```

## Hoàn đơn: cùng refId, số âm
```http
POST /v1/loyalty/points-transactions
Authorization: Bearer $CNV_LOYALTY_SECRET
Content-Type: application/json

{
"phone": "0912345678",
"pointsChange": -43,
"refId": "1058",
"description": "Hoàn đơn #1058"
}
```
Response 201:
```json
{
"transactionId": "6af6b2917b2e684c4e66e52b",
"contactId": 341,
"refId": "1058",
"pointsChange": -43,
"balance": 1240,
"balanceBefore": 1283,
"tier": {
"id": 12,
"name": "Bạc"
},
"tierBefore": {
"id": 12,
"name": "Bạc"
},
"duplicate": false,
"createdAt": "2026-11-11T02:40:00Z",
"affectsTier": true,
"pointType": "both",
"applyFor": 1,
"pointTypeSource": "default",
"tokenCharged": 1
}
```

# Quy tắc bắt buộc
- Khoá bí mật chỉ ở server, đọc từ biến môi trường CNV_LOYALTY_SECRET; không đưa xuống trình duyệt, không commit vào repo. Gọi từ trình duyệt (có header Origin) sẽ bị 403 server_key_in_browser.
- Xác định khách bằng đúng một trong hai: phone hoặc contactId.
- refId = mã đơn (tối đa 128 ký tự, chỉ gồm A-Z a-z 0-9 . _ : # / -). Gọi lại cùng refId và CÙNG pointType là an toàn: đã ghi rồi thì trả 200 duplicate: true, không cộng hai lần; khác pointType ⇒ 409 REF_ID_CONFLICT.
- Huỷ hoặc hoàn đơn: gọi lại với CÙNG refId và pointsChange âm.
- description bắt buộc (tối đa 500 ký tự) — khách thấy dòng này trong lịch sử điểm.
- SĐT chỉ đi trong body, không đặt trên URL; không ghi SĐT của khách vào log.
- pointType (tuỳ chọn, chỉ nhận đúng chữ thường): "points" = chỉ điểm tích luỹ; "xp" = chỉ điểm xét hạng (trừ không kiểm số dư điểm tích luỹ, ở hạng thấp nhất điểm xét hạng không xuống dưới 0); "both" = cả hai. Không gửi: cửa hàng xét hạng theo điểm ⇒ "both" (cộng có thể lên hạng, trừ có thể tụt hạng); xét hạng theo chi tiêu ⇒ "points".
- Cửa hàng xét hạng theo tổng chi tiêu: API chỉ đổi điểm tích luỹ, hạng không đổi — chỉ gửi "points" hoặc không gửi; "xp" / "both" ⇒ 422 INVALID_REQUEST field pointType.
- Đọc response: pointType = loại đã áp, pointTypeSource = request | default, affectsTier = lần đó có đụng điểm xét hạng không; hạng thật sự đổi khi tier khác tierBefore. pointsChange là lượng đã gửi; điểm tích luỹ thực đổi = balance − balanceBefore.
- Hoàn đơn với pointType "points" thì khách giữ hạng nhưng vẫn giữ điểm xét hạng của đơn đã hoàn — hỏi tôi muốn cách nào trước khi viết.
- Mỗi lần cộng/trừ điểm ghi mới thành công tốn 1 Token của cửa hàng (gửi trùng refId, lỗi, bị từ chối không tính; API đọc miễn phí). Response có tokenCharged: 1 = lần này đã tính, 0 = trùng refId, không tính. Hết Token ⇒ 402, không ghi gì.
- Xử lý lỗi — body lỗi dạng {"code": " ", "error": " "}:
- 401 missing_key / 403 scope_required: thiếu khoá hoặc khoá thiếu quyền — kiểm biến môi trường, không thử lại.
- 404 contact_not_found: khách chưa có trên CNV (có thể đang đồng bộ) — thử lại sau với CÙNG refId và cùng pointType.
- 409 REF_ID_CONFLICT: refId đã dùng cho nội dung khác — không tự đổi refId, ghi lại để cửa hàng kiểm.
- 422 INVALID_REQUEST (kèm field) / INVALID_PHONE: dữ liệu gửi sai — không thử lại, ghi lại để sửa.
- 422 CAP_EXCEEDED: vượt trần cộng điểm của website — không thử lại, báo cửa hàng.
- 402 INSUFFICIENT_TOKEN: cửa hàng hết Token — không ghi gì; đừng gửi lại liên tục, báo cửa hàng nạp Token rồi gửi lại cùng refId.
- 503 upstream_unavailable / service_unavailable: hệ thống tạm lỗi (kể cả khi chưa kiểm được Token) — không ghi gì, thử lại sau với CÙNG refId và cùng pointType.
- 429 rate_limited / 503 loyalty_busy: chờ theo header Retry-After rồi thử lại.
- 503 UNCONFIRMED: chưa chắc đã ghi — thử lại với CÙNG refId và cùng pointType (an toàn), nên chạy bằng job nền.

# Việc cần làm
1. Ở chỗ đơn chuyển sang "đã thanh toán" (webhook cổng thanh toán hoặc lúc xác nhận đơn): tính điểm theo công thức của cửa hàng rồi gọi POST /v1/loyalty/points-transactions với refId = mã đơn; lưu pointsChange và balance vào đơn.
2. Trang cảm ơn đọc kết quả đã lưu để hiện "+X điểm · Tổng Y điểm"; chưa có kết quả thì hiện câu chung, không chặn trang.
3. Khi huỷ hoặc hoàn đơn: gọi lại với cùng refId, pointsChange âm.
4. Job nền thử lại các đơn gặp 503 UNCONFIRMED, 404 contact_not_found hoặc 429 — luôn với CÙNG refId và cùng pointType.
5. Kèm hướng dẫn test tay cho từng trường hợp: thành công, lỗi, thử lại.

# Thông tin của tôi (điền trước khi gửi)
- Ngôn ngữ / framework của website (vd Next.js, Laravel, WordPress…): [ ]
- Đơn hàng lưu ở đâu; chỗ nào biết đơn đã thanh toán, bị huỷ hoặc hoàn: [ ]
- Lấy SĐT hoặc contactId của khách đặt đơn từ đâu: [ ]
- Công thức cộng điểm của cửa hàng (vd 10.000đ = 1 điểm, làm tròn xuống): [ ]

Còn thiếu thông tin nào thì hỏi tôi trước khi viết code. Không đặt khoá thật vào code — chỉ đọc từ biến môi trường CNV_LOYALTY_SECRET.
```

## Bước tiếp theo

- [Tracking - API loyalty](/khach-hang/tracking-api-loyalty)

- [API loyalty - Tham chiếu](/khach-hang/tracking-api-loyalty-tham-chieu)
