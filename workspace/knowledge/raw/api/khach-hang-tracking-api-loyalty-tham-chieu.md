---
title: "API loyalty - Tham chiếu"
source_url: https://docs.cnvcdp.com/khach-hang/tracking-api-loyalty-tham-chieu
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# API loyalty - Tham chiếu

# API loyalty - Tham chiếu

## Trang này để làm gì

Tài liệu cho người làm web: từng API `/v1/loyalty/*`, cách gửi khoá, request, response, mã lỗi, chống gửi trùng, loại điểm, hạn mức và trần cộng điểm. Bật API và tạo khoá ở [Tracking - API loyalty](/khach-hang/tracking-api-loyalty). Cách dùng theo tình huống ở [Mẫu tích hợp trên website](/khach-hang/tracking-api-loyalty-mau-tich-hop).

## Địa chỉ và khoá

Địa chỉ API: `https://tracking.cnvcdp.com`. Địa chỉ đầy đủ cũng hiện ở thẻ Hướng dẫn tích hợp của màn API loyalty.

| | Khoá bí mật | Khoá công khai |
| --- | --- | --- |
| Dạng | sk_live_ + 32 ký tự | pk_live_...: khoá SDK sẵn có của website |
| Gửi bằng | Chỉ header Authorization: Bearer sk_live_... | Header X-Project-Key: pk_live_..., hoặc query ?projectKey=pk_live_... |
| Dùng cho | Mọi API, trừ /v1/loyalty/public/* | Chỉ /v1/loyalty/public/* |
| Gọi từ | Server của website | Trình duyệt, chỉ từ các tên miền đã khai cho website |
| Quyền | Một hoặc nhiều trong read, points:write, events:write, chọn lúc tạo | Không có quyền riêng |

- Khoá bí mật gửi kèm header `Origin` (tức là gọi từ trình duyệt) bị từ chối `403 server_key_in_browser`, kể cả khi khoá đúng.

- Khoá bí mật đặt ở chỗ khác (query, header `X-Api-Key`...) bị bỏ qua: `401 missing_key`.

- Cửa hàng và website luôn lấy theo khoá. `shopId`, `projectId` gửi kèm đều bị bỏ qua.

- Body gửi lên là JSON (`Content-Type: application/json`), tối đa 64 KB. Field thừa bị bỏ qua.

- Bật, tắt API, thu hồi khoá, đổi trần có hiệu lực sau tối đa 60 giây . Khoá mới tạo dùng được gần như ngay.

Quyền theo API: `GET` và `POST /v1/loyalty/contacts/lookup` cần `read`. `POST /v1/loyalty/points-transactions` cần `points:write`. `POST /v1/loyalty/events` cần `events:write`. Mỗi quyền chỉ mở đúng API của nó: khoá cộng điểm không gửi được sự kiện và ngược lại.

## Danh sách API

| Nhóm | API | Khoá | Dùng để |
| --- | --- | --- | --- |
| A. Khách | [POST /v1/loyalty/contacts/lookup](#contacts-lookup) | Bí mật, read | Điểm, hạng của khách theo SĐT |
| A. Khách | [GET /v1/loyalty/contacts/{contactId}](#contacts-by-id) | Bí mật, read | Như trên, theo contactId |
| A. Khách | [GET /v1/loyalty/contacts/{contactId}/points-transactions](#lich-su-diem) | Bí mật, read | Lịch sử điểm, 20 dòng mỗi trang |
| B. Cộng/trừ | [POST /v1/loyalty/points-transactions](#cong-tru-diem) | Bí mật, points:write | Cộng hoặc trừ điểm |
| B. Cộng/trừ | [GET /v1/loyalty/points-transactions?refId=](#tra-theo-ref-id) | Bí mật, read | Tra giao dịch đã ghi cho một mã đơn |
| C. Chương trình | [GET /v1/loyalty/program](#chuong-trinh) | Bí mật, read | Hạng, cách tích và đổi điểm |
| C. Chương trình | [GET /v1/loyalty/public/program](#chuong-trinh) | Công khai | Như trên, gọi từ trình duyệt |
| D. Sự kiện | [POST /v1/loyalty/events](#events) | Bí mật, events:write | Gửi sự kiện Tracking từ server, không cần SDK |

## A. Điểm và hạng của khách

### POST /v1/loyalty/contacts/lookup

Tra khách theo SĐT. SĐT nằm trong body , không đặt trên URL.
http

```
POST /v1/loyalty/contacts/lookup
Authorization: Bearer $CNV_LOYALTY_SECRET
Content-Type: application/json

{ "phone": "0912345678" }
```

`phone` nhận `0` + 9 số, `84` + 9 số hoặc `+84` + 9 số. Dấu cách, `.`, `-`, `( )` được bỏ qua. Số nước ngoài, số cố định ⇒ `422 INVALID_PHONE`.
Response `200`:
json

```
{
"contactId": 341,
"points": 1240,
"tier": { "id": 12, "name": "Bạc" },
"nextTier": { "id": 13, "name": "Vàng", "remaining": 760 },
"availableRewards": 2
}
```

| Field | Ý nghĩa |
| --- | --- |
| contactId | Mã khách. Lưu lại để lần sau gọi theo contactId |
| points | Điểm tích luỹ hiện có |
| tier | Hạng hiện tại |
| nextTier | Hạng kế tiếp. remaining là lượng còn thiếu, tính theo điểm hoặc theo tiền chi tiêu tuỳ cách xét hạng (tierCriteria ở [API chương trình](#chuong-trinh)). null khi khách đã ở hạng cao nhất |
| availableRewards | Số ưu đãi khách đang dùng được |

- API không tạo khách. Khách chưa có trong CDP ⇒ `404 contact_not_found`. Kết quả "không thấy" được nhớ 60 giây, nên khách vừa được tạo có thể vẫn nhận 404 trong khoảng đó.

- Một nguồn dữ liệu tạm lỗi thì field đó là `null`, response vẫn `200`. Website nên ẩn phần thiếu thay vì báo lỗi.

### GET /v1/loyalty/contacts/{contactId}

Như trên, khi đã có `contactId`. `contactId` không thuộc cửa hàng, đã xoá hoặc không tồn tại ⇒ `404 contact_not_found`.

### GET /v1/loyalty/contacts/{contactId}/points-transactions

Lịch sử điểm của khách, mọi nguồn (đơn hàng, Automation, đổi ưu đãi, API).
http

```
GET /v1/loyalty/contacts/341/points-transactions?page=1
Authorization: Bearer $CNV_LOYALTY_SECRET
```

- `page` từ 1 tới 500, mặc định 1. Mỗi trang cố định 20 dòng , không có tham số cỡ trang.

- `hasMore: true` là còn trang sau.

json

```
{
"page": 1,
"hasMore": true,
"items": [
{ "id": "a1", "pointsChange": -43, "description": "Hoàn đơn #1058", "refId": "1058", "createdAt": "2026-11-11T02:40:00Z" }
]
}
```

| Field | Ý nghĩa |
| --- | --- |
| items[].pointsChange | Điểm tích luỹ thực đổi. Dòng chỉ đổi điểm xét hạng (pointType là xp) có pointsChange: 0 |
| items[].description | Chữ khách thấy, do bên ghi gửi |
| items[].refId | Mã đơn website gửi qua API. null với giao dịch từ nguồn khác |
| items | [] là khách chưa có giao dịch. null là tạm không đọc được |

## B. Cộng và trừ điểm

### POST /v1/loyalty/points-transactions

Cộng điểm (`pointsChange` dương) hoặc trừ điểm (`pointsChange` âm) cho một khách.
http

```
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

| Field | Bắt buộc | Ràng buộc |
| --- | --- | --- |
| phone hoặc contactId | Đúng một trong hai | phone như ở [tra khách](#contacts-lookup). contactId là số dương |
| pointsChange | Có | Số nguyên khác 0, dương là cộng, âm là trừ. Tối đa 1 tỷ |
| refId | Có | Mã đơn hoặc mã sự kiện của website. 1 đến 128 ký tự, chỉ gồm A-Z a-z 0-9 . _ : # / -, phân biệt hoa thường. Xem [refId và chống trùng](#ref-id) |
| description | Có | Tối đa 500 ký tự. Khách thấy dòng này trong lịch sử điểm |
| pointType | Không | points, xp hoặc both. Xem [Loại điểm](#point-type) |
Response `201` (vừa ghi) hoặc `200` (`duplicate: true`, đã ghi từ trước). Coi cả hai là thành công.
json

```
{
"transactionId": "6af6b28e7b2e684c4e66e51c",
"contactId": 341,
"refId": "1058",
"pointsChange": 43,
"balance": 1283,
"balanceBefore": 1240,
"tier": { "id": 12, "name": "Bạc" },
"tierBefore": { "id": 12, "name": "Bạc" },
"duplicate": false,
"createdAt": "2026-11-10T08:15:00Z",
"affectsTier": true,
"pointType": "both",
"applyFor": 1,
"pointTypeSource": "default",
"tokenCharged": 1
}
```

| Field | Ý nghĩa |
| --- | --- |
| pointsChange | Lượng website đã gửi. Với pointType là xp, đây là lượng điểm xét hạng |
| balance, balanceBefore | Điểm tích luỹ sau và trước giao dịch. Điểm tích luỹ thực đổi = balance - balanceBefore |
| tier, tierBefore | Hạng sau và trước giao dịch. Khác nhau là khách vừa lên hoặc tụt hạng |
| duplicate | true: refId này đã ghi từ trước, không ghi lại. Số liệu (khách, số điểm, loại điểm, số dư) là của lần ghi gốc, không phải số dư hiện tại hay request vừa gửi |
| affectsTier | Lần này có đụng điểm xét hạng không. Xem [Hạng có đổi không](#hang-co-doi-khong) |
| pointType | Loại điểm đã áp |
| pointTypeSource | request: website chỉ định. default: hệ thống chọn theo cách xét hạng |
| applyFor | Cách cửa hàng xét hạng lúc ghi: 1 theo điểm, 2 theo chi tiêu |
| tokenCharged | Token tính cho lần gọi này: 1 khi vừa ghi, 0 khi trùng refId. Xem [Chi phí Token](#chi-phi-token) |
`affectsTier`, `pointType`, `pointTypeSource`, `applyFor` vắng mặt khi hệ thống loyalty chưa báo. Website đừng tự đoán.
Thứ tự kiểm: dữ liệu gửi lên (`422`), trần mỗi lần (`422 CAP_EXCEEDED`), tra khách (`404`), rồi mới ghi. Lỗi nào trả về là chưa ghi gì, trừ `503 UNCONFIRMED` (xem bên dưới).

### refId và chống trùng

Mỗi lần cộng hay trừ phải có `refId`, thường là mã đơn. Hệ thống nhớ `refId` theo website và theo chiều (cộng hoặc trừ):

| Gửi lại cùng refId, cùng chiều | Kết quả |
| --- | --- |
| Cùng khách, cùng pointsChange, cùng loại điểm | 200, duplicate: true, không cộng hai lần |
| Khác khách hoặc khác pointsChange | 409 REF_ID_CONFLICT, thường kèm original là giao dịch gốc |
| Cùng khách, cùng pointsChange, nhưng nêu pointType khác loại đã áp | 409 REF_ID_CONFLICT |
| Lần trước nêu pointType, lần này bỏ trống | 200, duplicate: true, pointType trong response là loại đã áp lần đầu |
| Lần trước đang xử lý | Chờ tối đa 3 giây, quá thì 503 UNCONFIRMED |

- `description` không được so: sửa chữ rồi gửi lại vẫn là `duplicate`.

- Gặp `duplicate: true`, hãy so `contactId`, `pointsChange`, `pointType` trong response với request vừa gửi. Trong vài trường hợp hiếm (lần trước mất phản hồi rồi lần sau gửi khác nội dung), hệ thống trả lại bút toán gốc thay vì `409`. Lệch thì ghi lại để cửa hàng kiểm tra, đừng gửi lại bằng `refId` khác.

- Hai khoá của cùng website dùng chung bộ nhớ `refId`. Hai website khác nhau dùng cùng `refId` là hai giao dịch riêng.

- Gặp `409 REF_ID_CONFLICT`: đừng tự đổi `refId` để gửi lại, hãy ghi lại để cửa hàng kiểm tra.

Gặp 503 UNCONFIRMED thì thử lại, cùng refId
`503 UNCONFIRMED` nghĩa là chưa chắc đã ghi (mạng chập chờn, hệ thống loyalty chậm). Chờ theo header `Retry-After` (2 giây) rồi gửi lại đúng request đó: cùng `refId`, cùng khách, cùng số điểm, cùng `pointType`. Kết quả là `201` nếu lần trước chưa ghi, hoặc `200 duplicate: true` nếu đã ghi. Không bao giờ cộng hai lần. Nên thử lại bằng job nền, không bắt khách chờ.

### Hoàn đơn

Hoàn hoặc huỷ đơn: gửi lại với cùng `refId` và `pointsChange` âm.
json

```
{ "phone": "0912345678", "pointsChange": -43, "refId": "1058", "description": "Hoàn đơn #1058" }
```

- Chiều trừ là một dòng riêng, không đụng lần cộng trước đó. Trừ được cả khi `refId` chưa từng cộng.

- Mỗi `refId` chỉ có một lần cộng và một lần trừ . Hoàn từng phần nhiều lần thì mỗi lần dùng `refId` khác, ví dụ `1058-hoan-1`, `1058-hoan-2`. Gửi lần trừ thứ hai cùng `refId` mà khác số điểm ⇒ `409 REF_ID_CONFLICT`.

- Khách đã tiêu bớt điểm, không đủ để trừ ⇒ `409 INSUFFICIENT_POINTS`, không ghi gì.

- Cửa hàng xét hạng theo điểm: trừ lại có thể làm khách tụt hạng. Xem [Loại điểm](#point-type).

### Loại điểm (pointType)

Mỗi khách có hai loại điểm: điểm tích luỹ (để tiêu, đổi quà) và điểm xét hạng (quyết định hạng). Field `pointType` chọn lần cộng/trừ này đổi loại nào:

| pointType | Điểm tích luỹ | Điểm xét hạng và hạng |
| --- | --- | --- |
| Không gửi | Đổi | Theo cách xét hạng của cửa hàng (bảng dưới) |
| points | Đổi | Không đổi |
| xp | Không đổi | Đổi, có thể lên hoặc tụt hạng |
| both | Đổi | Đổi, có thể lên hoặc tụt hạng |

| Cửa hàng xét hạng | Không gửi pointType | Gửi xp hoặc both |
| --- | --- | --- |
| Theo điểm | Như both: cộng có thể lên hạng, trừ có thể tụt hạng | Được |
| Theo tổng chi tiêu | Như points: hạng không đổi | 422 INVALID_REQUEST, field: "pointType" |

- Chỉ nhận đúng chữ thường `points`, `xp`, `both`. `"Points"`, `" xp"`, `""` ⇒ `422 INVALID_REQUEST`, `field: "pointType"`. `null` coi như không gửi.

- Trừ với `xp` không kiểm số dư điểm tích luỹ, nên không bao giờ gặp `409 INSUFFICIENT_POINTS`. Ở hạng thấp nhất, điểm xét hạng không xuống dưới 0.

- Trừ với `points` hoặc `both` quá số dư điểm tích luỹ ⇒ `409 INSUFFICIENT_POINTS`.

- `pointType` là một phần nội dung chống trùng: gửi lại cùng `refId` thì giữ cùng `pointType`.

- Trần cộng điểm áp cho mọi lần cộng, kể cả `xp`.

Gợi ý chọn:

| Tình huống | Nên gửi |
| --- | --- |
| Cộng điểm cho đơn | Không gửi (theo cách xét hạng của cửa hàng) |
| Khách đổi quà trên website | points: đổi quà là tiêu điểm, khách không nên mất hạng |
| Hoàn đơn | Tuỳ chính sách: không gửi để trừ cả hạng; points để giữ hạng, nhưng khách giữ luôn điểm xét hạng của đơn đã hoàn |
Muốn biết cửa hàng xét hạng kiểu nào: xem `tierCriteria` ở [API chương trình](#chuong-trinh) (`POINTS` hoặc `AMOUNT_SPENT`), hoặc thẻ Cộng/trừ điểm ảnh hưởng gì ở [màn API loyalty](/khach-hang/tracking-api-loyalty#loai-diem).

### Hạng có đổi không

- `affectsTier: true`: lần này có cộng/trừ điểm xét hạng (loại đã áp là `xp` hoặc `both`). Hạng có thể đổi.

- `affectsTier: false`: chỉ đổi điểm tích luỹ. `tier` luôn bằng `tierBefore`.

- Hạng thật sự đổi khi `tier` khác `tierBefore`. Dùng điều này để báo khách "Chúc mừng bạn lên hạng Vàng".

### GET /v1/loyalty/points-transactions?refId=

Tra mọi giao dịch đã ghi cho một mã đơn trên website này, cả chiều cộng lẫn trừ. Dùng để đối soát hoặc kiểm một đơn đã được cộng chưa.
http

```
GET /v1/loyalty/points-transactions?refId=1058
Authorization: Bearer $CNV_LOYALTY_SECRET
```

json

```
{
"refId": "1058",
"items": [
{
"transactionId": "6af6b28e7b2e684c4e66e51c", "contactId": 341, "pointsChange": 43,
"description": "Mua đơn #1058",
"balanceBefore": 1240, "balanceAfter": 1283, "xpBefore": 500, "xpAfter": 543, "xpChange": 43,
"tierBefore": { "id": 12, "name": "Bạc" }, "tierAfter": { "id": 12, "name": "Bạc" },
"keyPrefix": "sk_live_7Hq2", "createdAt": "2026-11-10T08:15:00Z",
"affectsTier": true, "pointType": "both", "applyFor": 1, "pointTypeSource": "default"
}
],
"pending": []
}
```

- Tên field khác API cộng/trừ: `balanceAfter`, `tierAfter` (thay cho `balance`, `tier`).

- `xpChange` là điểm xét hạng thực đổi, có thể nhỏ hơn lượng gửi khi chạm sàn 0. Bằng 0 ở cửa hàng xét hạng theo chi tiêu.

- `keyPrefix` cho biết khoá nào đã ghi.

- `pending` là yêu cầu đã nhận nhưng chưa xác nhận (`IN_FLIGHT` hoặc `UNCONFIRMED`). Gửi lại `POST` cùng `refId` để chốt.

## C. Thông tin chương trình

`GET /v1/loyalty/program` (khoá bí mật, `read`) và `GET /v1/loyalty/public/program` (khoá công khai) trả cùng nội dung .
http

```
GET /v1/loyalty/public/program
X-Project-Key: pk_live_...
```

json

```
{
"pointsLabel": { "one": "điểm", "other": "điểm" },
"tierCriteria": "POINTS",
"thresholdKind": "ABSOLUTE",
"tiers": [
{ "id": 11, "name": "Đồng", "threshold": 0, "level": 1 },
{ "id": 12, "name": "Bạc", "threshold": 500, "level": 2 },
{ "id": 13, "name": "Vàng", "threshold": 2000, "level": 3 }
],
"earnBlocks": [{ "icon": "ORDER", "title": "Mua hàng", "description": "Cứ 10.000đ được 1 điểm" }],
"redeemBlocks": [{ "icon": "GIFT", "title": "Đổi phiếu giảm giá", "description": "500 điểm đổi 50.000đ" }]
}
```

| Field | Ý nghĩa |
| --- | --- |
| pointsLabel | Tên gọi của điểm, dùng thay chữ "điểm" viết cứng |
| tierCriteria | POINTS: xét hạng theo điểm. AMOUNT_SPENT: theo tổng chi tiêu, cộng/trừ qua API không đổi hạng |
| thresholdKind | ABSOLUTE: threshold là mốc tích luỹ để vào hạng. RELATIVE: lượng cần thêm để lên hạng kế |
| tiers | Các hạng, theo level tăng dần |
| earnBlocks, redeemBlocks | Chữ "Cách tích điểm", "Cách đổi điểm" chủ cửa hàng soạn. icon là một trong ORDER, STAR, GIFT, USERS, CAKE, SHARE, COIN, CHECK. Chưa soạn thì [] |

- API trả chữ mô tả, không trả công thức tính điểm.

- Một phần tạm lỗi thì field đó `null`, response vẫn `200`.

- Nội dung được nhớ tới 5 phút. `public/program` còn gửi `Cache-Control: max-age=60, public` cho trình duyệt.

Gọi từ trình duyệt (`public/program`):

- Chỉ chạy trên đúng các tên miền đã khai cho website, phân biệt `http`/`https`, cổng, tên miền con. Website chưa khai tên miền nào thì mọi lời gọi từ trình duyệt bị chặn.

- Tên miền lạ bị chặn `403`, trình duyệt báo lỗi CORS.

- Gửi khoá bằng header `X-Project-Key` thì trình duyệt gửi thêm một request kiểm tra (preflight) trước. Gửi bằng query `?projectKey=` thì không.

## D. Gửi sự kiện Tracking từ server

### POST /v1/loyalty/events

Server của website gửi sự kiện Tracking thẳng cho CNV, không cần nhúng SDK : ví dụ đơn đã thanh toán (`order_completed`) do server xử lý đơn biết chắc, hay gắn khách cho một phiên web (`identify`). Cần khoá bí mật quyền `events:write`.
http

```
POST /v1/loyalty/events
Authorization: Bearer $CNV_LOYALTY_SECRET
Content-Type: application/json

{
"events": [
{
"event": "order_completed",
"messageId": "order-DH1024",
"phone": "0912345678",
"properties": { "order_id": "DH1024", "revenue": 450000, "currency": "VND" },
"timestamp": "2026-11-26T03:15:00Z"
},
{
"type": "identify",
"messageId": "identify-DH1024",
"contactId": 341,
"anonymousId": "8f3c1d2e-anon-tu-cookie-sdk",
"traits": { "plan": "gold" }
}
]
}
```

| Field | Bắt buộc | Ý nghĩa |
| --- | --- | --- |
| events | Có | 1 đến 50 sự kiện. Body tối đa 64 KB |
| type | Không | track (mặc định) hoặc identify. Loại khác (page, screen, group, alias) ⇒ event_not_allowed |
| event | Với track | Tên sự kiện. Phải nằm trong danh sách sự kiện website cho phép, dùng chung với SDK (xem [Code tích hợp](/khach-hang/tracking-code-tich-hop#su-kien)). Tên chưa được cho phép ⇒ event_not_allowed. Danh sách tên được phép xem ở trang website trong Tracking, dòng Sự kiện được phép |
| messageId | Có | Mã duy nhất của sự kiện bên website, tối đa 100 ký tự. Gửi lại cùng mã trong 24 giờ ⇒ duplicate, không ghi hai lần |
| contactId, phone, email, anonymousId | Ít nhất một | Khách của sự kiện. Xem cách tra khách bên dưới |
| properties | Không | Thuộc tính của track. Không chứa SĐT, email ⇒ pii_in_properties |
| traits | Không | Thông tin khách của identify |
| timestamp | Không | Lúc sự kiện xảy ra, ISO-8601. Vắng thì lấy lúc nhận. Lệch quá 24 giờ bị kéo về mốc 24 giờ |
| context | Không | Như SDK: ip, userAgent của khách, page, campaign... IP và trình duyệt của server gọi API không được dùng |
Cách tra khách: dùng field đầu tiên có giá trị theo thứ tự `contactId` → `phone` → `email`, luôn trong cửa hàng của khoá. Field đó không tra ra khách thì không thử field sau.

- Tra ra khách ⇒ sự kiện gắn vào khách đó.

- Không tra ra nhưng có `anonymousId` ⇒ vẫn nhận, ghi cho khách ẩn danh theo `anonymousId` (nối với phiên web của SDK nếu cùng mã).

- Không tra ra và không có `anonymousId` ⇒ `404 contact_not_found` cho sự kiện đó.

- Sự kiện tra ra khách và có `anonymousId` (cả `track` lẫn `identify`) gắn phiên web đó với khách, nếu phiên chưa thuộc khách nào. Phiên đã thuộc khách khác thì giữ nguyên khách cũ, như identify của SDK.

Response `200`, kết quả từng sự kiện theo đúng thứ tự gửi:
json

```
{
"accepted": 1,
"duplicates": 0,
"rejected": 1,
"results": [
{ "index": 0, "messageId": "order-DH1024", "status": "accepted", "eventId": "01JDX...", "contactId": 341 },
{ "index": 1, "messageId": "identify-DH1024", "status": "rejected", "code": 404, "error": "contact_not_found" }
]
}
```

| status | Ý nghĩa | Nên làm |
| --- | --- | --- |
| accepted | Đã nhận. contactId vắng là ghi ẩn danh | - |
| duplicate | messageId này đã nhận trong 24 giờ. eventId là của lần đầu | Không gửi lại |
| rejected | Bị từ chối, xem code, error, field | code 422, 404: sửa dữ liệu, không thử lại nguyên. code 503: thử lại sau, cùng messageId |

| error của sự kiện | Khi nào |
| --- | --- |
| event_not_allowed | Tên sự kiện chưa được website cho phép (field: event), hoặc type không nhận (field: type) |
| pii_in_properties | properties có SĐT, email. field chỉ chỗ sai, ví dụ properties.customer.phone |
| INVALID_REQUEST | Thiếu messageId, event, hoặc không có field khách nào (field cho biết) |
| INVALID_PHONE | phone sai định dạng |
| contact_not_found | Không tra ra khách và không có anonymousId |
| upstream_unavailable, loyalty_busy | Hệ thống tạm lỗi, sự kiện chưa được nhận. Lưu sự kiện lỗi thì các sự kiện sau trong lô cũng trả upstream_unavailable mà không xử lý. Tra khách lỗi thì chỉ các sự kiện sau cần tra khách (có contactId, phone, email) bị như vậy |

- Một sự kiện bị từ chối không làm hỏng các sự kiện khác trong cùng lần gọi, trừ lỗi hệ thống `upstream_unavailable` như trên.

- Cả body sai khuôn (thiếu `events`, mảng rỗng, quá 50 sự kiện) ⇒ `422 INVALID_REQUEST`, `field`: `events`, không nhận sự kiện nào.

- Gửi sự kiện không tốn Token .

- Hạn mức riêng , đếm theo số sự kiện : mặc định 1.000 sự kiện/phút cho mỗi website, mọi khoá của website dùng chung. Không ăn vào hạn mức 3.000 lần/phút của khoá (API đọc, cộng/trừ điểm không bị ảnh hưởng), cũng không ăn vào hạn mức của SDK. Lần gọi vượt hạn mức ⇒ `429 rate_limited`, `tier`: `per_events`, cả lô không được nhận : chờ theo `Retry-After` rồi gửi lại nguyên lô. Xem [Hạn mức gọi](#han-muc-goi).

- Sự kiện bị từ chối với `code` 503 không bị trừ vào hạn mức: gửi lại không tốn thêm.

- Website đổi danh sách sự kiện cho phép có hiệu lực sau tối đa 60 giây.

- Sự kiện từ server được lưu chung với sự kiện SDK của website, cùng tên sự kiện, phân biệt bằng nguồn `server_api` trong `context.ingest_source`.

## Mã lỗi

Body lỗi có dạng chung, kèm field phụ khi có:
json

```
{ "code": "409", "error": "INSUFFICIENT_POINTS", "balance": 460 }
```

| HTTP | error | Khi nào | Nên làm |
| --- | --- | --- | --- |
| 401 | missing_key | Thiếu khoá, sai cách gửi (không phải Bearer, khoá bí mật đặt trên query...) | Sửa cách gửi khoá |
| 401 | invalid_key | Khoá sai, đã thu hồi, hoặc dùng khoá công khai cho API cần khoá bí mật | Kiểm biến môi trường, tạo khoá mới nếu đã thu hồi |
| 403 | scope_required | Khoá thiếu quyền. Field requiredScope: read, points:write hoặc events:write | Tạo khoá có đủ quyền |
| 403 | server_key_in_browser | Khoá bí mật gửi kèm header Origin (gọi từ trình duyệt) | Chuyển lời gọi về server. Khoá đã lộ trên trình duyệt thì thu hồi |
| 403 | loyalty_api_disabled | API loyalty đang tắt cho website này | Bật ở màn API loyalty |
| 403 | project_suspended | Website đang tạm dừng hoặc đã xoá | Kiểm trạng thái website ở Tracking |
| 403 | package_required | Gói CDP của cửa hàng chưa có tính năng này | Nâng gói |
| 403 | origin_not_allowed | Gọi public/program từ tên miền chưa khai | Thêm tên miền cho website |
| 404 | contact_not_found | Khách chưa có trong CDP, hoặc contactId không thuộc cửa hàng | Đọc: hiện "Bạn chưa có điểm". Cộng điểm: thử lại sau, cùng refId |
| 402 | INSUFFICIENT_TOKEN | Cửa hàng hết Token, không ghi gì. Xem [Chi phí Token](#chi-phi-token) | Không gửi lại liên tục. Báo cửa hàng nạp Token rồi gửi lại cùng refId |
| 409 | INSUFFICIENT_POINTS | Trừ quá điểm tích luỹ. Field balance là số dư (khi có) | Báo khách số điểm hiện có |
| 409 | REF_ID_CONFLICT | refId đã dùng cho nội dung khác. Field original là giao dịch gốc, có thể vắng | Không tự đổi refId. Ghi lại để kiểm |
| 413 | payload_too_large | Body quá 64 KB | Rút gọn body |
| 415 | unsupported_media_type | Body không phải JSON | Gửi Content-Type: application/json |
| 422 | INVALID_REQUEST | Thiếu hoặc sai field. Field field cho biết field nào (khi xác định được) | Sửa dữ liệu, không thử lại |
| 422 | INVALID_PHONE | SĐT thiếu hoặc sai định dạng | Sửa SĐT |
| 422 | CAP_EXCEEDED | Vượt [trần cộng điểm](#tran-cong-diem) | Không thử lại. Báo cửa hàng |
| 422 | LOYALTY_NOT_SUPPORTED | Cửa hàng còn dùng cơ chế hạng cũ, chưa cộng/trừ qua API được | Báo cửa hàng |
| 429 | rate_limited | Vượt [hạn mức gọi](#han-muc-goi). Field retryAfterSec, tier (per_events là hạn mức gửi sự kiện) | Chờ theo Retry-After rồi thử lại |
| 503 | UNCONFIRMED | Cộng/trừ chưa chắc đã ghi | Thử lại sau Retry-After (2 giây) với đúng request cũ |
| 503 | loyalty_busy | Hệ thống đang quá tải | Thử lại sau Retry-After (2 giây) |
| 503 | upstream_unavailable, service_unavailable | Hệ thống phía sau tạm lỗi, kể cả khi chưa kiểm được Token. Không ghi gì | Thử lại sau, cùng refId |
Mã `404 not_found`, `405 method_not_allowed`, `406 not_acceptable`, `500 internal_error` có thể gặp khi gọi sai đường dẫn, sai method hoặc lỗi không lường trước.

## Chi phí Token

Mỗi bút toán ghi mới thành công (cộng, trừ hay hoàn đơn) tốn 1 Token của cửa hàng, như hành động Điều chỉnh điểm thành viên trong Automation.

| Kết quả của POST /v1/loyalty/points-transactions | Chi phí | tokenCharged |
| --- | --- | --- |
| 201, vừa ghi | 1 Token | 1 |
| 200, duplicate: true (gửi trùng refId) | Không tính | 0 |
| Lỗi bất kỳ (4xx, 503) | Không tính | Không có |
| Mọi API đọc (GET, contacts/lookup, program) | Miễn phí | Không có |
| Gửi sự kiện (POST /v1/loyalty/events) | Miễn phí | Không có |

- Hết Token ⇒ `402 INSUFFICIENT_TOKEN`, không ghi gì. Đừng gửi lại liên tục: báo cửa hàng nạp Token rồi gửi lại cùng `refId`.

- Hệ thống tạm không kiểm được Token ⇒ `503 upstream_unavailable`, không ghi gì. Gửi lại cùng `refId` là an toàn.

- `503 UNCONFIRMED`: Token được giữ tạm. Hệ thống tự chốt khi bút toán đã ghi, hoặc tự hoàn khi chưa ghi. Website chỉ cần gửi lại cùng `refId` như bình thường.

- Lần gọi trước đã ghi nhưng mất phản hồi (`503 UNCONFIRMED`) thì lần gửi lại trả `200 duplicate: true` kèm `tokenCharged: 1`: đó là Token của chính bút toán ấy, vẫn chỉ tính một lần.

## Hạn mức gọi

| Áp cho | Mặc định |
| --- | --- |
| Mỗi khoá bí mật | 3.000 lần/phút |
| Khoá công khai, mỗi website | 1.200 lần/phút |
| Khoá công khai, mỗi IP | 600 lần/phút |
| Gửi sự kiện (POST /v1/loyalty/events), mỗi website | 1.000 sự kiện/phút, tách riêng |

- Khoá bí mật không bị giới hạn theo IP. Hai khoá của cùng website tính riêng.

- `POST /v1/loyalty/events` có hạn mức riêng , không trừ vào 3.000 lần/phút của khoá bí mật: gửi sự kiện nhiều đến đâu cũng không làm API đọc, cộng/trừ điểm bị chặn.

- Hạn mức gửi sự kiện đếm theo số sự kiện , không theo số lần gọi: một lần gọi gửi 50 sự kiện tính là 50.

- Website không còn đủ hạn mức cho cả lô (ví dụ còn 30 mà lô có 50 sự kiện) ⇒ cả lô bị từ chối `429`, `tier`: `per_events`: không sự kiện nào được nhận, cũng không bị trừ. Chờ theo `Retry-After` rồi gửi lại nguyên lô.

- Hạn mức nạp lại đều theo thời gian, không reset đầu mỗi phút.

- Vượt hạn mức ⇒ `429 rate_limited` kèm header `Retry-After`, `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`. Response thành công không có các header này.

- Lời gọi bị từ chối vì sai khoá, thiếu quyền hay API tắt không tính vào hạn mức.

## Trần cộng điểm

| Trần | Mặc định | Đếm theo |
| --- | --- | --- |
| Mỗi lần cộng tối đa | 10.000 điểm | Một request |
| Mỗi khách mỗi ngày | 20.000 điểm | Một khách, gộp mọi website và mọi khoá của cửa hàng |
| Mỗi khoá mỗi ngày | 500.000 điểm | Một khoá |

- Chỉ tính lần cộng , kể cả `pointType` là `xp`. Trừ điểm không tính và không trả lại trần.

- Đúng bằng trần vẫn được, vượt dù 1 điểm bị từ chối `422 CAP_EXCEEDED`, không ghi gì.

- "Ngày" tính từ 0 giờ theo giờ Việt Nam.

- Cửa hàng đổi trần ở [màn API loyalty](/khach-hang/tracking-api-loyalty#tran-cong-diem).

## Bước tiếp theo

- [Tracking - API loyalty](/khach-hang/tracking-api-loyalty)

- [Mẫu tích hợp trên website](/khach-hang/tracking-api-loyalty-mau-tich-hop)
