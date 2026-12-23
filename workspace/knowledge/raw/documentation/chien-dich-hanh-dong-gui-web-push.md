---
title: "Hành động Gửi Web Push"
source_url: https://docs.cnvcdp.com/chien-dich/hanh-dong-gui-web-push
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Hành động Gửi Web Push

# Hành động Gửi Web Push

## Trang này để làm gì

Hướng dẫn cấu hình node Gửi Web Push - hành động gửi thông báo trình duyệt tới các thiết bị đã đồng ý nhận trên website của shop. Mỗi lượt chạy của kịch bản, node gửi cho một khách , giống node Gửi ZBS. Khách có thể đã có hồ sơ, hoặc ẩn danh (chưa để lại số điện thoại hay email) khi chiến dịch dùng trigger [Khách trên website](#trigger-khach-tren-website). Trang giải thích trigger đó, từng ô trong màn hình cấu hình node, cách đọc kết quả của bước, cách tính Token và các lỗi hay gặp.
Node nằm ở Chiến dịch → mở chiến dịch → bấm + sau một node → Hành động → nhóm Ứng dụng → Web Push .
Cần chuẩn bị trước

- Cửa hàng ở gói Priority trở lên, như mọi tính năng [Tracking](/khach-hang/tracking) (xem [Tracking - Web Push](/khach-hang/tracking-web-push)). Chưa đủ gói thì hành động Web Push không hiện trong hộp thoại Chọn hành động .

- Website đã bật Web Push và đạt kiểm tra file (trạng thái Đang mời khách ở tab Web Push của website). Website chưa bật hoặc chưa đạt thì bước ra kết quả Thất bại với lỗi `WEB_PUSH_INACTIVE`.

- Đã có khách đồng ý nhận thông báo trên website. Chưa ai đồng ý thì bước ra kết quả Thất bại vì không có thiết bị nào để gửi.

- Nên [Gửi thử](/khach-hang/tracking-web-push#gui-thu) tới thiết bị của bạn trước khi chạy chiến dịch thật.

## Node này làm được gì

- Gửi cho khách của từng lượt chạy , xác định bằng trường ID khách hàng , Số điện thoại hoặc ID khách truy cập của một bước (như node Gửi ZBS). Gửi tới mọi trình duyệt khách đó đã đồng ý nhận trên website.

- Gửi theo hành vi trên website, gồm khách ẩn danh: dùng trigger Khách trên website để chọn khách (đã xem trang sản phẩm, đã bấm "Thêm vào giỏ", đến từ một nguồn UTM, lâu chưa quay lại...), rồi node gửi cho từng khách theo ID khách truy cập .

- Chèn dữ liệu của bước trước vào tiêu đề, nội dung và link.

- Tự áp giới hạn gửi: hoãn khi đang trong giờ im lặng (xem [Giới hạn gửi](/khach-hang/tracking-web-push#gioi-han-gui)).

## Trigger Khách trên website

Trigger thủ công trong ứng dụng Tracking : chọn ra những khách đang nhận Web Push trên một website, rồi cho mỗi thiết bị chạy một lượt qua kịch bản. Tạo ở Chiến dịch → Tạo chiến dịch → ứng dụng Tracking → Loại trigger: Khách trên website .

[Image: Màn hình cài đặt trigger Khách trên website với điều kiện lọc theo hành vi]
Trigger Khách trên website. (1) Loại trigger trong ứng dụng Tracking. (2) Website . (3) Khách trên website : mọi khách đã đồng ý nhận thông báo, hoặc lọc theo hành vi và các điều kiện. Ảnh chụp với dữ liệu minh hoạ.
- Website: chỉ lấy khách đã đồng ý nhận Web Push trên website này, gồm cả khách ẩn danh.

- Mọi khách đã đồng ý nhận thông báo: mọi thiết bị đang nhận thông báo của website.

- Lọc theo hành vi: chỉ khách thoả điều kiện. Bấm + Thêm điều kiện (tối đa 10), bấm biểu tượng thùng rác để xoá một điều kiện. Từ hai điều kiện trở lên, chọn Khách thoả tất cả điều kiện hoặc một trong các điều kiện.

| Điều kiện | Chọn | Ý nghĩa |
| --- | --- | --- |
| Xem nhóm trang | có hoặc không, nhóm trang, số ngày | Khách đã (hoặc chưa) xem một [nhóm trang](/khach-hang/tracking-bao-cao#nhom-trang) trong khoảng đó |
| Xem trang | có hoặc không, mẫu đường dẫn (ví dụ /san-pham/*), số ngày | Khách đã (hoặc chưa) xem trang khớp mẫu |
| Bấm nút (click rule) | có hoặc không, click rule, số ngày | Khách đã (hoặc chưa) bấm nút của một [click rule](/khach-hang/tracking-button) |
| Lần cuối vào web | trong vòng hoặc đã quá, số ngày | Khách vào web lần cuối trong vòng, hoặc đã quá bao nhiêu ngày |
| Số lượt vào | ít nhất hoặc nhiều nhất, số lượt, số ngày | Số lượt khách vào web trong khoảng đó |
| Đến từ UTM | Nguồn, phương tiện hoặc chiến dịch; bằng hoặc chứa; giá trị; số ngày | Khách đến từ link có UTM khớp (xem [Dùng UTM để phân biệt nguồn](/khach-hang/tracking#dung-utm-de-phan-biet-nguon)) |

- Số ngày từ 1 đến 180, vì dữ liệu hành vi chỉ lưu tối đa 180 ngày.

- Điều kiện không chỉ xét những khách có vào web trong khoảng thời gian đã chọn: "không xem trang X trong 7 ngày" là khách đã vào web trong 7 ngày đó nhưng chưa xem trang X.

- Lưu trigger xong, node trên sơ đồ hiện Có N thiết bị phù hợp , như các trigger thủ công khác. Đó là số lượt sẽ chạy khi bấm Chạy .

Dữ liệu mỗi lượt để các node sau dùng: ID khách truy cập (mỗi thiết bị một ID), và đủ trường khách hàng (họ tên, số điện thoại...) khi trình duyệt đã gắn với hồ sơ khách ([identify](/khach-hang/tracking-code-tich-hop#identify)). Với khách ẩn danh, các trường khách hàng để trống, nên node ZBS hay SMS phía sau chỉ chạy được cho khách đã có hồ sơ.

## Cấu hình node

Màn hình cài đặt xếp các ô theo thứ tự từ trên xuống, giống node Gửi ZBS: Website , Xác định khách hàng theo , trường chứa khách, Nội dung thông báo , rồi Ảnh . Khung xanh đầu màn hình nhắc chi phí: trừ 1 Token cho mỗi thông báo gửi đi (mỗi thiết bị 1 Token); bước không gửi được thì không tốn Token. Không tính credit.

[Image: Màn hình cài đặt node Gửi Web Push: Website, xác định khách hàng theo trường và nội dung thông báo]
Cài đặt gửi Web Push. (1) Website gửi thông báo. (2) Xác định khách hàng theo ID khách hàng, số điện thoại hoặc ID khách truy cập. (3) Trường chứa khách, chọn Bước N › tên trường . (4) Nội dung thông báo , chèn dữ liệu bằng dấu +. Ảnh chụp với dữ liệu minh hoạ.

### Website

Chọn Website trong Tracking sẽ gửi thông báo. Chỉ hiện các website của cửa hàng. Link trong thông báo phải thuộc tên miền của website này.

### Khách nhận thông báo

Mỗi lượt chạy, node gửi cho đúng một khách của lượt đó. Cách chọn giống node Gửi ZBS:

- Ở Xác định khách hàng theo , chọn ID khách hàng , Số điện thoại hoặc ID khách truy cập .

- Ở ô trường bên dưới, chọn Bước N › tên trường chứa dữ liệu đó. Hệ thống chọn sẵn trường phù hợp của trigger nếu có. Sau trigger Khách trên website hay Bỏ rơi đơn hàng , node mới mặc định chọn ID khách truy cập .

| Xác định theo | Hệ thống làm gì | Không xác định được khách |
| --- | --- | --- |
| ID khách hàng | Dùng thẳng ID khách hàng CDP trong trường | Trường rỗng hoặc không phải số ⇒ bước Thất bại |
| Số điện thoại | Tìm khách hàng có số điện thoại đó trong cửa hàng | Không thấy khách ⇒ bước Thất bại |
| ID khách truy cập | Gửi tới đúng trình duyệt đó, gồm cả khách ẩn danh | Trường rỗng ⇒ bước Thất bại |
Với ID khách hàng và Số điện thoại , hệ thống gửi tới mọi trình duyệt khách hàng đó đã đồng ý nhận trên website. Thiết bị được gắn vào hồ sơ khách khi khách đăng nhập hoặc để lại email, số điện thoại sau khi đã đồng ý nhận ([identify](/khach-hang/tracking-code-tich-hop#identify)). Khách chưa đồng ý nhận trên website nào thì không có thiết bị để gửi.

### Nội dung thông báo

| Ô | Quy định |
| --- | --- |
| Tiêu đề (bắt buộc) | Tối đa 60 ký tự. Ví dụ: Ưu đãi riêng cho bạn |
| Nội dung | Tối đa 120 ký tự. Ví dụ: Giảm 20% cho đơn từ 300.000đ, chỉ hôm nay. |
| Link khi bấm (bắt buộc) | Link https thuộc một tên miền đã khai cho website (Domain được phép). Link ra ngoài tên miền đó bị từ chối. Hệ thống tự gắn utm_source=cnv_push và utm_medium=web_push để đo lượt vào (link đã có utm_source thì giữ nguyên) |
| Ảnh nhỏ | Link ảnh https hiện cạnh thông báo. Bỏ trống thì dùng biểu tượng mặc định của trình duyệt |
| Ảnh lớn | Link ảnh https, hiện ở một số trình duyệt (Chrome, Edge trên Windows và Android) |

- Tiêu đề , Nội dung và Link dùng cùng ô nhập như tham số của node Gửi ZBS: gõ chữ, hoặc bấm dấu + ở góc phải ô → chọn Thuộc tính hệ thống hay một bước → chọn trường. Trường chèn vào hiện thành một thẻ, ví dụ Khách hàng mới | Họ tên ; bấm x trên thẻ để bỏ. Xem thêm [Tham chiếu dữ liệu giữa các bước](/chien-dich/tham-chieu-du-lieu).

- Góc phải dưới mỗi ô đếm ký tự của Tiêu đề và Nội dung . Quá giới hạn, phần dài hơn bị cắt (kèm dấu "…") khi gửi; có trường chèn thì độ dài chỉ biết lúc gửi. Tiêu đề bị rỗng sau khi thay dữ liệu thì bước báo lỗi.

- Thông báo có thời hạn 24 giờ : máy khách tắt hoặc mất mạng lâu hơn thì khách không thấy thông báo.

## Kết quả của bước

Node không báo lỗi cho những tình huống bình thường, mà cho kết quả để chiến dịch rẽ nhánh sang kênh khác (Zalo, SMS...):

| Tình huống | Kết quả của bước | Ghi chú |
| --- | --- | --- |
| Có thiết bị được xếp hàng gửi | Thành công | Thiết bị được gửi theo từng lô ngay sau đó, kết quả từng thiết bị không hiện ở bước |
| Lượt chạy rơi vào giờ im lặng | Thành công | Lần gửi được hoãn, tự gửi khi hết giờ im lặng (mặc định 08:00) |
| Khách chưa đồng ý nhận thông báo trên website | Thất bại | Lý do ghi trong kết quả: Không có thiết bị nào đang nhận thông báo khớp đối tượng |
| Website chưa bật Web Push hoặc chưa đạt kiểm tra file | Thất bại | Lỗi WEB_PUSH_INACTIVE. Làm xong Bước 1 ở tab Web Push rồi chạy lại |
| Link ngoài tên miền website, Website không thuộc cửa hàng, tiêu đề rỗng, chưa chọn trường khách, trường khách rỗng, không tìm thấy khách theo số điện thoại… | Thất bại | Báo lỗi cấu hình ở bước, sửa rồi chạy lại |
Muốn gửi cho khách hàng bằng kênh khác khi không gửi được Web Push, nối nhánh của kết quả Thất bại sang node Zalo OA hoặc SMS.
Chạy lại không gửi lần hai
Một bước chạy lại (thử lại, hệ thống khôi phục sau lỗi) trả về đúng lần gửi cũ, không gửi lần hai cho khách. Muốn gửi lại thật thì chạy một lượt chiến dịch mới.

## Token

- 1 Token cho mỗi thông báo gửi đi, tức mỗi thiết bị nhận lệnh gửi. Gửi cho 200 thiết bị tốn 200 Token. Chi phí hiển thị ở dòng đầu màn hình cài đặt. Web Push không tính credit .

- Mỗi lượt là một khách, tính theo số thiết bị của khách đó (khách có 2 thiết bị tốn 2 Token). Theo ID khách truy cập thì mỗi lượt là một trình duyệt, thường 1 Token.

- Token được giữ trước theo số thiết bị ước tính của khách, rồi chốt đúng số thiết bị đã xếp hàng gửi và hoàn phần dư. Hết Token giữa chừng thì chiến dịch tạm dừng vì hết Token; nạp thêm Token rồi chạy lại.

- Bước không gửi được thì không tốn Token : không có thiết bị nào, cấu hình chưa đúng, không xác định được khách. Bước đó cho kết quả Thất bại và hiện 0 Token ở báo cáo.

- Token chốt ngay khi lần gửi được xếp hàng, nên thiết bị lỗi hoặc không nhận được sau đó vẫn tính. Lần gửi hoãn vì giờ im lặng tính theo số thiết bị ước tính lúc bước chạy.

- Lần Gửi thử không tốn Token.

- Hết Token thì chiến dịch tự dừng với lý do hết Token, như các bước khác.

Xem thêm [Credit, Token & AI Credit](/bat-dau/credit-token) và [cách tính phí của Web Push](/khach-hang/tracking-web-push#tinh-phi).

## Ví dụ

Nhắc khách bỏ giỏ hàng, gồm khách ẩn danh - chiến dịch ứng dụng Tracking , trigger Khách trên website → Lọc theo hành vi , khách thoả tất cả điều kiện :

- Bấm nút (click rule) có, click rule "Thêm vào giỏ", trong 3 ngày.

- Xem nhóm trang không, nhóm "Trang cảm ơn", trong 3 ngày.

Sau trigger là node Gửi Web Push , xác định khách theo ID khách truy cập . Tiêu đề Giỏ hàng của bạn đang chờ , link tới trang giỏ hàng của website. Nối nhánh Thất bại sang node Gửi ZBS để nhắc qua Zalo những khách đã có hồ sơ nhưng không nhận được Web Push.
Chào khách mới - trigger Khách hàng mới , node Gửi Web Push xác định khách theo ID khách hàng , tiêu đề Chào + thẻ Khách hàng mới | Họ tên .

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
| --- | --- | --- |
| Không thấy hành động Web Push khi chọn hành động | Cửa hàng chưa ở gói Priority, thiếu quyền, hoặc Web Push chưa được CNV mở cho cửa hàng | Xem [điều kiện](/khach-hang/tracking-web-push) của Web Push, liên hệ CNV |
| Không thấy trigger Khách trên website trong ứng dụng Tracking | Trigger đang mở thử cho một số cửa hàng | Liên hệ CNV |
| Ô Website trống | Cửa hàng chưa có website nào trong Tracking | Thêm website ở [Tracking](/khach-hang/tracking) |
| Bước Thất bại vì Không có thiết bị nào đang nhận thông báo khớp đối tượng | Chưa khách nào đồng ý nhận, hoặc điều kiện lọc quá hẹp, hoặc khách hàng trong kịch bản chưa đồng ý nhận | Mở lời mời trên website, nới điều kiện lọc, dùng Ước tính số thiết bị để thử |
| Link phải thuộc tên miền của Website | Link khác tên miền đã khai cho website | Dùng link thuộc Domain được phép của website |
| Bước Thất bại với lỗi WEB_PUSH_INACTIVE | Website tắt Web Push, hoặc chưa tên miền nào có file nhận thông báo | Mở tab Web Push của website, bật lại hoặc [đưa file nhận thông báo lên](/khach-hang/tracking-web-push#dat-file-service-worker) cho tới khi Đang mời khách |
| Chạy rồi mà khách chưa thấy thông báo | Lượt chạy rơi vào giờ im lặng (hoãn tới 08:00), khách đã tắt thông báo, hoặc iPhone chưa thêm website vào Màn hình chính | Xem [Giới hạn gửi](/khach-hang/tracking-web-push#gioi-han-gui) và [Giới hạn hiện tại](/khach-hang/tracking-web-push#gioi-han-hien-tai) |

## Bước tiếp theo

- [Tracking - Web Push](/khach-hang/tracking-web-push)

- [Thư viện Hành động](/chien-dich/thu-vien-hanh-dong)

- [Thư viện Trigger](/chien-dich/thu-vien-trigger)

- [Tham chiếu dữ liệu giữa các bước](/chien-dich/tham-chieu-du-lieu)

- [Tracking - Button tracking](/khach-hang/tracking-button)
