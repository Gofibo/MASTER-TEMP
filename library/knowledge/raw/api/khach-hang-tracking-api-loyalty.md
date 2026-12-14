---
title: "Tracking - API loyalty"
source_url: https://docs.cnvcdp.com/khach-hang/tracking-api-loyalty
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Tracking - API loyalty

# Tracking - API loyalty

## Tính năng này để làm gì

Website của bạn tự hiện điểm, hạng, lịch sử điểm của khách, tự cộng điểm cho đơn đặt trên website và gửi sự kiện Tracking từ server (không cần nhúng SDK), bằng API loyalty của CNV. CNV chỉ cung cấp API. Giao diện (trang thành viên, khối điểm, dòng "+43 điểm" ở trang cảm ơn...) do website tự làm theo kiểu của mình.
Trang này dành cho người quản lý cửa hàng: bật API, tạo khoá cho server của website, đặt trần cộng điểm. Người làm web xem thêm:

- [Mẫu tích hợp trên website](/khach-hang/tracking-api-loyalty-mau-tich-hop): 5 cách dùng hay gặp, có code mẫu và prompt cho AI.

- [API loyalty - Tham chiếu](/khach-hang/tracking-api-loyalty-tham-chieu): từng API, request, response, mã lỗi.

Đường dẫn: Data Hub → Tracking → Website → mở website → tab Widget → nhóm Mẫu tích hợp trên website → Mở API loyalty
Hoặc: Data Hub → Tracking → Nội dung trên web → nhóm Mẫu tích hợp trên website → Mở API loyalty . Cửa hàng có nhiều website thì hệ thống hỏi chọn website.
Cần có trước

- Website đã được thêm vào Tracking, xem [Tracking](/khach-hang/tracking).

- Cửa hàng đang dùng [Loyalty](/loyalty/tong-quan) với cơ chế [hạng thành viên](/loyalty/hang-diem) mới. Cửa hàng còn dùng cơ chế hạng cũ thì API cộng/trừ điểm báo lỗi `LOYALTY_NOT_SUPPORTED`.

- Tài khoản có quyền API loyalty , xem [Phân quyền](#phan-quyen).

## Nhóm "Mẫu tích hợp trên website"

Tab Widget của một website có hai nhóm thẻ. Nhóm Widget nổi là Launcher và Panel do CNV làm sẵn. Nhóm Mẫu tích hợp trên website là gợi ý những gì website tự làm được bằng API loyalty.

[Image: Nhóm Mẫu tích hợp trên website ở tab Widget]
Nhóm Mẫu tích hợp trên website. Ảnh chụp với dữ liệu minh hoạ.
- Trạng thái API loyalty - API đang bật hay tắt trên website này và số khoá đang dùng. Nút Mở API loyalty mở màn cấu hình. Dải màu vàng là API chưa bật hoặc chưa có khoá.

- Thẻ mẫu - 5 mẫu, mỗi thẻ có nhãn Mẫu : không phải widget CNV hiện sẵn trên website.

- Hướng dẫn - mở màn chi tiết của mẫu: kết quả trên website, khi nào dùng, luồng, API, code mẫu, prompt cho AI. Xem [Mẫu tích hợp trên website](/khach-hang/tracking-api-loyalty-mau-tich-hop).

- API dùng - mẫu cần API nào. Mẫu Điểm ở trang sản phẩm không cần API.

Ở trang Nội dung trên web , dải trạng thái đếm trên cả cửa hàng, ví dụ Đang bật trên 2 website . Tài khoản chưa có quyền xem API loyalty vẫn thấy các thẻ mẫu, nhưng không bấm được và chân nhóm ghi API sắp mở .

## Màn API loyalty

[Image: Màn API loyalty của một website]
Màn API loyalty. Cột trái là cấu hình, cột phải là hướng dẫn cho người làm web. Ảnh chụp với dữ liệu minh hoạ.
- Bật API loyalty - công tắc cho website này, xem [Bật hoặc tắt API](#bat-tat-api).

- Khoá bí mật - danh sách khoá, quyền của từng khoá, ngày tạo, lần dùng cuối. Tạo và thu hồi khoá ở đây.

- Trần cộng điểm - giới hạn số điểm cộng qua API.

- Cảnh báo cộng trùng - các kịch bản Automation cũng đang cộng điểm.

- Chi phí Token - cộng/trừ điểm qua API tính Token như hành động Điều chỉnh điểm thành viên, xem [Chi phí Token](#chi-phi-token).

- Cộng/trừ điểm ảnh hưởng gì - mỗi lần cộng/trừ đổi điểm tích luỹ, điểm xét hạng hay cả hai.

- Hướng dẫn tích hợp - API và code mẫu theo 4 mẫu có dùng API. Gửi phần này cho người làm web.

- Khoá công khai - khoá SDK website đang dùng, chỉ cần khi gọi API chương trình từ trình duyệt.

Bật, tắt API, thu hồi khoá và đổi trần có hiệu lực sau tối đa 1 phút . Khoá mới tạo dùng được gần như ngay.

### Bật hoặc tắt API

Bật công tắc Bật API loyalty là API mở cho website này. Website chưa có khoá bí mật thì vẫn chưa gọi được API nào, hãy [tạo khoá](#tao-khoa-bi-mat).
Tắt API có hộp xác nhận. Sau tối đa 1 phút, mọi lời gọi `/v1/loyalty` của website này bị từ chối với lỗi `403 loyalty_api_disabled`: khối điểm, hạng trên website trống và server của website không cộng được điểm. Khoá vẫn được giữ, bật lại là dùng tiếp.

### Tạo khoá bí mật

Khoá bí mật (`sk_live_...`) để server của website gọi API. Không đặt khoá này vào mã chạy trên trình duyệt: gọi từ trình duyệt bị từ chối với lỗi `403 server_key_in_browser`.

- Chọn quyền Ở dòng Quyền của khoá mới , đánh dấu một hoặc nhiều quyền: Đọc , Cộng/trừ điểm , Gửi sự kiện . Xem bảng quyền bên dưới.

- Tạo khoá Bấm Tạo khoá bí mật . Khoá hiện ra một lần duy nhất .

- Lưu khoá Bấm Sao chép , đưa khoá cho người làm web để lưu vào biến môi trường ở server (ví dụ `CNV_LOYALTY_SECRET`), rồi bấm Xong, tôi đã lưu .

[Image: Khoá bí mật vừa tạo, chỉ hiện một lần]
Khoá bí mật vừa tạo. Khoá trong ảnh là khoá giả.
- Khoá đầy đủ - chỉ hiện lúc này. Bấm Xong hoặc rời màn là khoá biến mất, CNV cũng không xem lại được.

- Cảnh báo - mất khoá thì thu hồi và tạo khoá mới.

- Xong, tôi đã lưu - ẩn khoá. Danh sách chỉ còn phần đầu của khoá, ví dụ `sk_live_4mZp...`.

| Quyền | Gọi được | Dùng cho |
| --- | --- | --- |
| Đọc | Tra điểm, hạng, lịch sử điểm, thông tin chương trình, tra giao dịch theo mã đơn | Trang thành viên, trang điểm của khách, khối điểm ở trang tài khoản |
| Cộng/trừ điểm | Cộng hoặc trừ điểm cho khách | Server xử lý đơn hàng: cộng điểm khi đơn thanh toán, trừ lại khi hoàn đơn |
| Gửi sự kiện | Gửi sự kiện Tracking (track, identify) từ server, xem [API gửi sự kiện](/khach-hang/tracking-api-loyalty-tham-chieu#events) | Website không nhúng SDK, hoặc sự kiện chỉ server biết chắc (đơn đã thanh toán, đơn huỷ). Vẫn chỉ nhận các tên sự kiện website cho phép, xem dòng Sự kiện được phép ở trang website. Hạn mức riêng 1.000 sự kiện/phút mỗi website |
Khoá có quyền Cộng/trừ điểm
Khoá này cộng được điểm cho mọi khách của cửa hàng. Chỉ đặt ở server xử lý đơn hàng. Mỗi lần cộng bị giới hạn bởi [trần cộng điểm](#tran-cong-diem) và có nhật ký.

Mỗi website có tối đa 2 khoá đang dùng . Đủ 2 khoá thì nút tạo bị khoá, hãy thu hồi khoá cũ trước. Hai khoá giúp đổi khoá không gián đoạn: tạo khoá mới, cập nhật server, rồi thu hồi khoá cũ.

### Thu hồi khoá

Bấm Thu hồi ở dòng khoá, xác nhận trong hộp thoại. Sau tối đa 1 phút, server còn dùng khoá đó bị từ chối với lỗi `401 invalid_key`. Không hoàn tác được. Khoá đã thu hồi vẫn hiện trong danh sách với nhãn Đã thu hồi .
Thu hồi ngay khi nghi khoá bị lộ, ví dụ khoá lọt vào mã trên trình duyệt hay vào kho mã.

### Trần cộng điểm

Trần chặn trường hợp khoá bị lộ rồi bị dùng để cộng điểm hàng loạt. Vượt trần thì lời gọi bị từ chối với lỗi `422 CAP_EXCEEDED`.

| Trần | Mặc định |
| --- | --- |
| Mỗi lần cộng tối đa | 10.000 điểm |
| Mỗi khách mỗi ngày | 20.000 điểm |
| Mỗi khoá mỗi ngày | 500.000 điểm |
Nhập số mới rồi bấm Lưu trần . Ô ghi Mặc định là đang dùng mức của hệ thống.

- Trần mỗi khách mỗi ngày gộp mọi website và mọi khoá của cửa hàng. "Ngày" tính từ 0 giờ theo giờ Việt Nam.

- Trừ điểm không tính vào trần. Cộng điểm xét hạng (`pointType` là `xp`) vẫn tính.

- Đúng bằng trần vẫn được, vượt dù 1 điểm là bị từ chối.

### Chi phí Token

Cộng/trừ điểm qua API tính [Token](/bat-dau/credit-token) của cửa hàng, như hành động Điều chỉnh điểm thành viên trong Automation:

| Lời gọi | Chi phí |
| --- | --- |
| Cộng hoặc trừ điểm thành công | 1 Token mỗi lần |
| Gửi trùng refId (đã ghi từ trước), lỗi, bị từ chối | Không tính |
| Đọc điểm, hạng, lịch sử, chương trình | Miễn phí |
Chỉ tính bút toán ghi mới thành công, gồm cả trừ điểm và hoàn đơn. Hết Token thì lời gọi cộng/trừ bị từ chối với lỗi `402 INSUFFICIENT_TOKEN`, không ghi gì: khách không được cộng điểm cho tới khi cửa hàng nạp thêm Token. Bấm Xem số dư Token ở thẻ này để xem và nạp.

### Cảnh báo cộng trùng với Automation

Màn liệt kê các kịch bản [Automation](/chien-dich/tong-quan) của cửa hàng có hành động cộng hoặc điều chỉnh điểm, kể cả kịch bản sắp chạy và đang tạm dừng. Hiện tối đa 3 kịch bản, bấm và N kịch bản khác để xem hết, bấm tên để mở kịch bản.
Nếu server của website gọi API cộng điểm cho đơn, đừng để kịch bản Automation cộng điểm cho cùng đơn đó, kẻo khách được cộng hai lần. Hãy tắt hoặc sửa kịch bản trùng.

### Cộng/trừ điểm ảnh hưởng gì

Mỗi lần cộng hoặc trừ qua API đổi điểm tích luỹ , điểm xét hạng hoặc cả hai. Người làm web chọn bằng field `pointType`.

[Image: Bảng ảnh hưởng của pointType]
Cộng/trừ điểm ảnh hưởng gì. Dòng trên cùng nói cửa hàng đang xét hạng theo điểm hay theo tổng chi tiêu.
- Cửa hàng xét hạng theo điểm : không gửi `pointType` thì đổi cả hai. Cộng điểm cho đơn có thể làm khách lên hạng , hoàn đơn (trừ lại) có thể làm khách tụt hạng .

- Cửa hàng xét hạng theo tổng chi tiêu : API chỉ đổi điểm tích luỹ, hạng không đổi.

- Đổi quà là tiêu điểm, không nên làm khách mất hạng: website trừ điểm với `pointType` là `points`.

Dòng nói cách xét hạng của cửa hàng chỉ hiện khi tài khoản có quyền xem hạng thành viên. Chi tiết cho người làm web ở [Loại điểm (pointType)](/khach-hang/tracking-api-loyalty-tham-chieu#point-type).

### Khoá công khai

Là khoá SDK (`pk_live_...`) website đang dùng để gửi sự kiện Tracking. Với API loyalty, khoá này chỉ dùng cho API chương trình gọi thẳng từ trình duyệt, và chỉ chạy trên các tên miền đã khai cho website. Mọi API khác phải gọi từ server bằng khoá bí mật.

## Phân quyền

Cấp ở Cài đặt → Vai trò (xem [Phân quyền](/cai-dat/phan-quyen)), nhóm Tracking :

| Dòng | Quyền | Cho phép |
| --- | --- | --- |
| API loyalty | Xem cấu hình API loyalty và danh sách khoá | Mở màn API loyalty, bấm các thẻ mẫu, xem khoá |
| API loyalty | Bật API loyalty và đặt trần cộng điểm | Bật, tắt API, sửa trần cộng điểm |
| Tạo và thu hồi khoá bí mật | Tạo và thu hồi khoá bí mật | Tạo khoá mới, thu hồi khoá |
Chủ cửa hàng luôn có đủ ba quyền. Người chỉ có quyền xem thấy cấu hình nhưng không sửa được, màn ghi "Bạn chỉ có quyền xem cấu hình này". Quyền tạo khoá tách riêng vì khoá có quyền Cộng/trừ điểm cộng được điểm cho mọi khách.

## Giới hạn hiện tại

- Cửa hàng dùng cơ chế hạng cũ chưa cộng/trừ điểm qua API được (lỗi `LOYALTY_NOT_SUPPORTED`). Màn API loyalty chưa báo trước điều này.

- Mỗi lần cộng/trừ điểm thành công tốn 1 Token. Hết Token thì không cộng/trừ được, xem [Chi phí Token](#chi-phi-token).

- CNV chưa có API đổi ưu đãi. Website tự làm phần đổi quà, phát mã, rồi trừ điểm qua API.

- Mỗi website tối đa 2 khoá bí mật đang dùng.

- Bật, tắt, thu hồi khoá có hiệu lực sau tối đa 1 phút.

- Hạn mức gọi API theo mặc định của hệ thống (xem [Hạn mức gọi](/khach-hang/tracking-api-loyalty-tham-chieu#han-muc-goi)), cửa hàng chưa tự chỉnh được.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
| --- | --- | --- |
| Không thấy nút Mở API loyalty, thẻ mẫu không bấm được | Tài khoản chưa có quyền xem API loyalty | Nhờ chủ cửa hàng cấp quyền ở Cài đặt → Vai trò |
| Website báo lỗi 403 loyalty_api_disabled | API đang tắt | Bật lại công tắc, chờ tối đa 1 phút |
| Website báo lỗi 401 invalid_key | Khoá đã thu hồi hoặc chép sai | Tạo khoá mới, cập nhật biến môi trường ở server |
| Nút Tạo khoá bí mật bị khoá | Đã đủ 2 khoá đang dùng | Thu hồi khoá không còn dùng |
| Quên lưu khoá vừa tạo | Khoá chỉ hiện một lần | Thu hồi khoá đó, tạo khoá mới |
| Khách được cộng điểm hai lần cho một đơn | Kịch bản Automation cũng cộng điểm cho đơn | Xem [Cảnh báo cộng trùng](#canh-bao-cong-trung), tắt hoặc sửa kịch bản |
| Website báo 402 INSUFFICIENT_TOKEN | Cửa hàng hết Token | Nạp Token, rồi để website gửi lại các đơn chưa cộng (cùng refId) |
| Website báo 422 CAP_EXCEEDED | Vượt trần cộng điểm | Kiểm tra số điểm website gửi, nâng trần nếu đúng là đơn lớn |
| Khách bị tụt hạng sau khi hoàn đơn hoặc đổi quà | Website trừ điểm không gửi pointType, cửa hàng xét hạng theo điểm | Đổi quà: gửi pointType là points. Hoàn đơn: chọn theo chính sách của cửa hàng, xem [Loại điểm](/khach-hang/tracking-api-loyalty-tham-chieu#point-type) |

## Bước tiếp theo

- [Mẫu tích hợp trên website](/khach-hang/tracking-api-loyalty-mau-tich-hop)

- [API loyalty - Tham chiếu](/khach-hang/tracking-api-loyalty-tham-chieu)

- [Tracking](/khach-hang/tracking)
