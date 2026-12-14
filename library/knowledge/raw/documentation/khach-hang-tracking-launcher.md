---
title: "Tracking - Launcher"
source_url: https://docs.cnvcdp.com/khach-hang/tracking-launcher
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Tracking - Launcher

# Tracking - Launcher

## Tính năng này để làm gì

Launcher là nút nổi ở góc dưới website. Khách bấm vào là mở [Panel](/khach-hang/tracking-panel): lời mời tham gia, điểm, ưu đãi và đăng nhập bằng Zalo. Bạn tự chỉnh chữ, icon, màu, vị trí và ẩn nút theo thiết bị hoặc theo trang, không phải sửa website.
Đường dẫn: Data Hub → Tracking → Website → mở website → tab Widget → thẻ Launcher → Thiết lập
Hoặc: Data Hub → Tracking → Nội dung trên web → thẻ Launcher → Thiết lập , xem [Launcher và Panel trên website](/khach-hang/tracking#launcher-va-panel-tren-website).
Màn thiết lập là một trang riêng. Thanh trên cùng có nút quay lại và đường dẫn Website › tên website › Launcher . Cạnh tiêu đề là nhãn trạng thái của Launcher trên website này:

| Nhãn | Ý nghĩa |
| --- | --- |
| Đang hiện | Đã lưu, website đang gửi sự kiện, khách thấy nút |
| Đã bật, chờ SDK | Đã lưu nhưng website chưa gửi sự kiện nào, nút hiện khi mã nhúng chạy |
| Đã bật, tạm dừng | Đã lưu nhưng website đang tạm dừng |
| Đã tắt | Chưa lưu lần nào, hoặc đang chọn Ẩn hoàn toàn |
Khi có việc chặn nút hiện trên website, màn có một dòng thông báo kèm nút xử lý, ví dụ Lấy mã nhúng khi website chưa gửi sự kiện, Về trang website khi website đang tạm dừng. Có nhiều việc thì bấm và N việc khác để xem hết.
Phải bấm Lưu ít nhất một lần
Form hiện sẵn giá trị mặc định, nhưng website chưa có nút cho tới khi bạn bấm Lưu lần đầu. Màn báo "Launcher chưa bật trên website này" cho tới khi bạn lưu.

## Bật Launcher

- Mở màn thiết lập Mở website, chọn tab Widget , bấm Thiết lập ở thẻ Launcher.

- Chỉnh nút Nhập chữ trên nút, chọn icon, kiểu dáng, màu và vị trí. Các trường được giải thích ở bảng bên dưới.

- Xem trước Khung Xem trước bên phải có nút chuyển Desktop / Mobile , cập nhật ngay khi bạn sửa. Nút chuyển này dùng chung với các thẻ có hai bản Desktop / Mobile. Hình xem trước chỉ để minh hoạ, không đúng tỉ lệ thật và không mô phỏng phần ẩn theo trang.

- Lưu Bấm Lưu ở góc trên bên phải. Thấy thông báo Đã lưu cấu hình Launcher. là xong, không có bước Publish riêng.

- Kiểm tra trên website Khoảng 1 phút sau, mở website trong một tab ẩn danh để thấy nút mới.

Lần đầu mở tab Widget, hệ thống chạy một hướng dẫn ngắn: mở Launcher, chỉnh giao diện, bật và lưu. Chạy lại bằng nút quyển sách ở cuối dải tab của trang website.

[Image: Màn thiết lập Launcher]
Màn thiết lập Launcher. Kéo xuống là các thẻ Hình dạng nút, Vị trí hiển thị, Màu sắc, Bố cục nội dung và các tuỳ chọn ẩn nút.
- Tiêu đề và trạng thái - nhãn cho biết Launcher đang hiện, chờ SDK, tạm dừng hay đã tắt trên website này.

- Lưu - áp dụng cho website, không có bước Publish riêng.

- Nội dung nút - chữ trên nút, nhập riêng cho Desktop và Mobile.

- Icon - tab Icon chọn một trong 12 icon có sẵn, tab Ảnh tải icon riêng.

- Xem trước - chuyển Desktop / Mobile, cập nhật ngay khi bạn sửa.

Bao lâu khách thấy thay đổi
Lưu là áp dụng ngay, không cần sửa mã nhúng. Nhưng khách đang mở website có thể mất tới khoảng 6 phút mới thấy bản mới, vì máy chủ giữ cấu hình 1 phút và trình duyệt của khách giữ 5 phút. Website chỉ kiểm tra cấu hình mới khi khách tải lại trang.

Rời màn là mất thay đổi chưa lưu
Bấm quay lại hoặc sang trang khác khi chưa Lưu thì các thay đổi sẽ mất, không có cảnh báo. Hãy bấm Lưu trước khi rời màn.

## Các trường cấu hình

| Thẻ | Bạn chỉnh gì | Mặc định | Giới hạn |
| --- | --- | --- | --- |
| Nội dung nút | Chữ trên nút, nhập riêng cho Desktop và Mobile | Rewards | Tối đa 30 ký tự |
| Icon | Tab Icon: chọn một trong 12 icon có sẵn (Trái tim, Vương miện, Túi quà tặng, Nhãn giá, Ngôi sao, Hộp quà, Đồng xu, Phiếu giảm giá, Huy chương, Kim cương, Cúp, Lấp lánh). Tab Ảnh: tải icon riêng | Trái tim | Đang ở tab Ảnh mà chưa tải ảnh thì không lưu được, màn báo "Tải ảnh lên trước khi lưu." Quay lại tab Icon vẫn giữ icon đã chọn |
| Hình dạng nút | Kiểu dáng: Vuông, Vát góc, Bo góc, Bo tròn | Bo tròn | |
| Vị trí hiển thị | Đặt riêng cho Desktop và Mobile: Bên trái hoặc Bên phải, Khoảng cách cạnh bên, Khoảng cách cạnh dưới (px) | Desktop: bên phải, 20px, 20px. Mobile: bên phải, 16px, 16px | 0 đến 500px |
| Màu sắc | Màu nền nút: Màu đơn hoặc Gradient (thêm, bỏ Điểm màu, chỉnh Góc, hoặc bấm Dùng gradient CNV). Màu chữ / icon | Nền gradient CNV hồng sang đỏ đậm, chữ trắng #FFFFFF | Màu chữ / icon áp cho cả icon có sẵn; icon tự tải giữ màu gốc |
| Bố cục nội dung | Desktop: Icon kèm chữ, Chỉ chữ hoặc Chỉ icon. Mobile: Chỉ chữ hoặc Chỉ icon | Desktop: Icon kèm chữ. Mobile: Chỉ chữ | Chọn Chỉ chữ mà để trống chữ sẽ ra nút rỗng |
| Hiển thị theo thiết bị | Phạm vi hiển thị: Desktop và mobile, Chỉ desktop, Ẩn hoàn toàn | Desktop và mobile | Không có lựa chọn "chỉ mobile". Ẩn Launcher thì Panel cũng ẩn theo |
| Hiển thị theo trang | Ẩn trên trang chủ và danh sách Ẩn Launcher trên các URL chứa | Không ẩn trang nào | Tối đa 50 điều kiện, mỗi điều kiện 1 đến 300 ký tự |
| Thứ tự hiển thị (z-index) | Dùng z-index tuỳ chỉnh và Thêm quy tắc !important | Tắt | Chỉ dùng khi nút bị một thành phần khác của website che mất |

## Ẩn hoặc tắt nút theo thiết bị

Launcher phân biệt điện thoại và máy tính theo bề rộng màn hình , không theo loại máy: màn rộng từ 768px trở xuống là mobile. Vì vậy cửa sổ máy tính kéo hẹp lại sẽ hiện kiểu mobile, còn máy tính bảng xoay ngang rộng hơn 768px hiện kiểu desktop. Khi khách xoay máy hoặc đổi cỡ cửa sổ, nút tự đổi theo.
Không có công tắc bật/tắt riêng. Muốn tắt Launcher , chọn Ẩn hoàn toàn ở thẻ Hiển thị theo thiết bị rồi bấm Lưu.

## Ẩn nút trên một số trang

- Ẩn trên trang chủ : chỉ ẩn khi đường dẫn đúng là `/`, kể cả khi có tham số như `/?utm_source=zalo`. Các trang như `/index.html` hay `/vi/` không được tính là trang chủ.

- Ẩn Launcher trên các URL chứa : bấm Thêm điều kiện và nhập một đoạn đường dẫn. Nút bị ẩn ở mọi trang có đường dẫn chứa đoạn đó. Hệ thống so với phần sau tên miền , gồm đường dẫn và tham số (ví dụ `/checkout?step=2`), không gồm tên miền và phần sau dấu `#`. Có phân biệt chữ hoa, chữ thường.

| Điều kiện | Ẩn ở | Vẫn hiện ở |
| --- | --- | --- |
| /checkout | /checkout, /checkout/success, /en/checkout, cả /checkout-guide | /cart, /san-pham/ao-thun |
| /cart | /cart, cả /cart-items | /checkout |
| ?ref=abc | /san-pham?ref=abc | /san-pham |
Những lỗi hay gặp khi nhập điều kiện

- Điều kiện chỉ có dấu `/` sẽ ẩn nút trên mọi trang , vì đường dẫn nào cũng chứa `/`.

- Dán cả địa chỉ như `https://shop.vn/checkout` sẽ không bao giờ khớp . Chỉ nhập phần sau tên miền: `/checkout`.

- Không có ký tự đại diện: dấu `*` được hiểu đúng là ký tự `*`.

- Nên dùng đường dẫn không dấu. Đường dẫn có dấu tiếng Việt bị trình duyệt mã hoá (dạng `%C3%A1`) nên điều kiện gõ có dấu khó khớp.

- Website dùng đường dẫn dạng `#/trang` không lọc được theo trang, vì phần sau `#` không được so.

- Không để dòng điều kiện trống và không thêm khoảng trắng thừa ở đầu, cuối.

## Khách thấy gì trên website

- Nút nằm cố định ở góc dưới, mặc định bên phải. Giao diện của website không làm vỡ được nút.

- Bấm nút mở Panel ngay phía trên nút, cùng phía với nút. Khi Panel đang mở, nút chỉ còn dấu ×.

- Khách đóng Panel bằng dấu × trên Panel, bấm lại nút hoặc nhấn phím Esc. Bấm ra ngoài Panel thì Panel không đóng.

- Nút không hiện số điểm hay số ưu đãi. Khách đã đăng nhập vẫn thấy nút như cũ, chỉ nội dung Panel thay đổi.

- Với website dạng SPA, nút tự kiểm tra lại điều kiện ẩn mỗi lần khách chuyển trang.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
| --- | --- | --- |
| Website chưa có nút | Chưa bấm Lưu lần nào, đang chọn Ẩn hoàn toàn, website đang tạm dừng, domain chưa được khai, hoặc mã nhúng chưa chạy | Xem nhãn trạng thái và dòng thông báo ở màn thiết lập Launcher, bấm nút xử lý đi kèm |
| Vừa sửa mà website chưa đổi | Máy chủ và trình duyệt còn giữ cấu hình cũ, tới khoảng 6 phút | Mở website trong tab ẩn danh sau khoảng 1 phút |
| Bấm nút không mở gì | Panel chưa bật mục nào | Ở tab Widget, bấm Thiết lập thẻ Panel, chỉnh nội dung rồi bấm Lưu |
| Nút ẩn trên mọi trang | Có điều kiện chỉ là / | Xoá điều kiện đó |
| Nút bị một thành phần của website che | Thành phần đó nằm lớp trên | Bật Dùng z-index tuỳ chỉnh, nếu vẫn bị che thì bật thêm Thêm quy tắc !important |
| Lưu báo lỗi | Khoảng cách lớn hơn 500px, có dòng điều kiện trống, hoặc quá 50 điều kiện | Sửa lại trường bị báo rồi Lưu |
| Nút không có chữ | Chọn Chỉ chữ nhưng để trống Nội dung nút | Nhập chữ, hoặc đổi sang Chỉ icon |

## Bước tiếp theo

- [Tracking - Panel](/khach-hang/tracking-panel)

- [Tracking](/khach-hang/tracking)
