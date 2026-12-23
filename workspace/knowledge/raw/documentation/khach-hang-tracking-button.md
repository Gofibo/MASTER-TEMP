---
title: "Tracking - Button tracking"
source_url: https://docs.cnvcdp.com/khach-hang/tracking-button
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Tracking - Button tracking

# Tracking - Button tracking

## Tính năng này để làm gì

Button tracking đo lượt bấm của những nút quan trọng trên website như "Mua ngay", "Nhận báo giá", "Chat Zalo", mà không phải sửa code. Mỗi quy tắc nhận diện một nút gọi là click rule . Kết quả xem trong [báo cáo](/khach-hang/tracking-bao-cao) và dùng được làm một bước của phễu chuyển đổi.
Đường dẫn: Data Hub → Tracking → Website → mở website → tab Button tracking
Lần đầu mở tab này, hệ thống chạy một hướng dẫn ngắn đi trọn một rule thật: Thêm rule → nhập chữ trên nút → Lưu rule → Kích hoạt hoặc Publish. Chạy lại bằng nút quyển sách ở cuối dải tab.

## Màn Button tracking

Màn có ba thẻ:

- Button tracking : nhãn trạng thái Chưa kích hoạt , Đang hoạt động hoặc Tạm dừng , một câu cho biết website đang đếm gì, và nút Kích hoạt hoặc Tạm dừng . Hai nút này có tác dụng ngay. Khi bản nháp có thay đổi chưa lên website, thẻ có thêm khung vàng Có N thay đổi chưa lên website kể tên từng thay đổi (Thêm, Sửa, Bật, Tắt, Xoá rule; đổi giới hạn) kèm nút Publish .

- Giới hạn đếm click : Bỏ click trùng trong (ms) (để trống là mặc định của SDK) và Tối đa event mỗi pageview (để trống là không giới hạn), áp cho mọi rule. Bấm Lưu giới hạn ; giá trị mới lên website ở lần Publish tiếp theo.

- Danh sách rule : các cột Tên rule, Click 30 ngày, Điều kiện khớp (viết thành lời), Tên sự kiện, Bật/Tắt và Thao tác (sửa, xoá). Rule mới chưa lên website có nhãn Chưa publish . Còn rule đang tắt thì có nút Bật tất cả .

[Image: Tab Button tracking]
Tab Button tracking. Website đang đếm 3 rule, bản nháp có 1 rule mới chưa publish. Dữ liệu minh hoạ.
- Trạng thái - nhãn trạng thái và nút Tạm dừng (hoặc Kích hoạt khi website chưa đếm hay đang tạm dừng).

- Thay đổi chưa lên website - kể tên từng thay đổi trong bản nháp. Bấm Publish để đưa lên website.

- Giới hạn đếm click - hai giới hạn chung cho mọi rule và nút Lưu giới hạn .

- Thêm rule - mở màn tạo rule.

### Kích hoạt, Tạm dừng và Publish

| Nút | Khi nào có | Tác dụng |
| --- | --- | --- |
| Kích hoạt | Website chưa đếm lần nào, hoặc đang tạm dừng | Bật đếm và đưa toàn bộ bản nháp lên website. Cần ít nhất một rule đang bật |
| Tạm dừng | Website đang đếm | Website ngừng đếm sau khoảng 1 phút, hệ thống hỏi lại trước. Rule và bản nháp giữ nguyên; lượt bấm trong lúc tạm dừng không được tính |
| Publish | Đang đếm và bản nháp có thay đổi | Đưa bản nháp lên website, hệ thống hỏi lại trước |
Thêm, sửa, bật, tắt rule chỉ ghi vào bản nháp
Mọi thay đổi ở danh sách rule và Giới hạn đếm click đều nằm trong bản nháp cho tới khi bạn bấm Publish (hoặc Kích hoạt nếu website chưa đếm). Nếu một rule trong bản nháp có lỗi, cả lần Publish sẽ không thành công.

## Tạo một click rule

Bấm Thêm rule . Màn Thêm rule mở thay chỗ trang website, đầu màn là đường dẫn quay lại và nút Huỷ . Form có 3 bước, đi bằng nút Tiếp tục và Quay lại ở chân, hoặc bấm thẳng vào tên bước.

[Image: Màn Thêm rule, bước 1]
Bước 1 - Nút được bấm.
- Đường dẫn - Website › tên website › Button tracking › Thêm rule. Bấm để quay lại.

- Ba bước - Nút được bấm, Event ghi nhận, Đặt tên & lưu.

- Điều kiện - form mở sẵn điều kiện Chữ trên nút . Chọn cách so khớp, ví dụ Chứa , rồi nhập chữ trên nút. Bấm × để bỏ điều kiện.

- Thêm điều kiện - Link đích, Mã #id của nút, Class CSS, Data-attribute, CSS selector. Mỗi cách chỉ thêm được một lần; nút phải thoả tất cả điều kiện.

- Phạm vi - Loại phần tử và Trang áp dụng , mặc định là nút hoặc liên kết, trên mọi trang.

[Image: Màn Thêm rule, bước 2]
Bước 2 - Event ghi nhận. Không bắt buộc.
- Tên event - mọi rule đều ghi event "Clicked"; tên đặt ở đây lưu vào thuộc tính `event_name` để lọc trong báo cáo và Segment.

- Gợi ý - bấm để điền nhanh, ví dụ `add_to_cart`, `contact_click`.

- Giai đoạn trong báo cáo Hành trình khách hàng - tuỳ chọn. Chọn một giai đoạn thì khách bấm nút này được tính là đã tới chặng đó trong phễu Hành trình. Để trống là không thuộc giai đoạn nào.

- Thêm thuộc tính - thông tin cố định gắn kèm mỗi event theo cặp Tên/Giá trị, ví dụ `vi_tri` = "trang chủ".

[Image: Màn Thêm rule, bước 3]
Bước 3 - Đặt tên & lưu.
- Tên rule - bắt buộc, tối đa 120 ký tự, tự gợi ý từ điều kiện ở bước 1 (ví dụ "Nút Đặt lịch"), sửa được.

- Tóm tắt - rule viết thành câu, gồm cả giai đoạn nếu đã chọn. Đọc lại trước khi lưu.

- Nâng cao - đang gập. Độ ưu tiên, chống nhiễu và tự thu thập thông tin từ trang, xem [bên dưới](#phan-nang-cao).

- Lưu rule - lưu vào bản nháp và quay về danh sách. Sau đó bấm Publish (hoặc Kích hoạt ) để website bắt đầu đếm.

Rule mới luôn ở trạng thái bật. Muốn tắt, dùng công tắc ở cột Bật/Tắt của danh sách rule. Sửa một rule thì màn có thêm nút Lưu ở đầu màn, lưu được từ bước nào cũng được.

### Các cách nhận diện nút

Rule phải có ít nhất một trong sáu cách đầu của bảng (chọn ở điều kiện và Thêm điều kiện của bước 1). Loại phần tử và Trang áp dụng nằm ở khối Phạm vi ngay bên dưới, chỉ thu hẹp thêm.

| Cách | Dùng khi | Lưu ý |
| --- | --- | --- |
| Chữ trên nút | Nút có chữ rõ ràng | Chọn Chứa (mặc định), Chính xác, Bắt đầu bằng hoặc Regex. Ô Không phân biệt hoa thường đã được tích sẵn. Nút chỉ có icon thì hệ thống dùng chữ trong aria-label hoặc title nếu có |
| Link đích | Nút là một đường link | So với địa chỉ đầy đủ có cả https:// và tên miền, nên dùng Chứa. Theo domain so đúng tên miền, www.shop.vn khác shop.vn |
| Mã #id của nút | Nút có thuộc tính id | Nhập không kèm dấu #. Khớp chính xác, phân biệt chữ hoa, chữ thường |
| Class CSS | Nút có class riêng | Gõ từng class rồi nhấn Enter, không kèm dấu .. Nút phải có tất cả các class đã nhập, tối đa 10 class |
| Data-attribute | Lập trình viên đã gắn thuộc tính data-… cho nút | Ghi đủ tên, ví dụ data-track. Bỏ trống ô Giá trị nghĩa là chỉ cần nút có thuộc tính đó |
| CSS selector | Lập trình viên muốn chỉ định chính xác | Tối đa 500 ký tự |
| Loại phần tử (Phạm vi) | Thu hẹp theo loại: Nút hoặc liên kết (mặc định), Chỉ nút (button), Chỉ liên kết (link), Mọi phần tử (any), Thẻ HTML khác | Nút làm bằng thẻ div, span cần chọn Mọi phần tử (any) |
| Trang áp dụng (Phạm vi) | Chỉ đo trên một số trang | Mặc định Mọi trang. Chọn Glob, Bắt đầu bằng hoặc Regex rồi nhập mẫu. So với đường dẫn và tham số, không gồm tên miền. Ví dụ Glob /product/* |
Nút không bắt được bằng chữ
Với Loại phần tử mặc định Nút hoặc liên kết , rule chỉ khớp các nút thật (`button`), đường link, nút gửi form và phần tử khai báo là nút. Nút làm bằng `div` hay `span` cần chọn Mọi phần tử (any) . Nút gửi form dạng ` ` thì chữ trên nút được đọc từ thuộc tính `value`.

### Phần Nâng cao

Ở bước 3, bấm Nâng cao để mở. Phần này có hai nhóm Độ ưu tiên & chống nhiễu và Tự thu thập thông tin từ trang , mọi ô đều không bắt buộc. Bỏ qua thì rule vẫn chạy, mỗi lượt bấm vẫn có trang, thiết bị, nguồn truy cập, tên rule và loại thẻ HTML của nút.

#### Độ ưu tiên

Mặc định 100. Khi một lượt bấm khớp nhiều rule, chỉ rule có số nhỏ nhất được ghi nhận, xem mục Cách một lượt bấm được ghi nhận bên dưới. Ví dụ đặt 10 cho rule "Mua ngay ở trang sản phẩm" để rule này được xét trước rule chung "Mọi nút Mua" đang để 100.

#### Tự thu thập thông tin từ trang

Tích ô nào thì mỗi lượt bấm mang thêm dữ liệu đó, đọc từ chính nút được bấm. Tất cả mặc định tắt . Chỉ tích những gì bạn cần xem để không ghi thừa dữ liệu.

| Ô | Thu gì | Lưu vào property | Xem ở Chi tiết click rule |
| --- | --- | --- | --- |
| Chữ trên nút | Chữ hiển thị trên nút. Nút chỉ có icon thì lấy aria-label hoặc title. Tối đa 200 ký tự | text | Khối Chữ trên nút |
| Link (href) | Địa chỉ đầy đủ mà nút dẫn tới. Nút không phải link thì lấy địa chỉ gửi của form chứa nút, hoặc thuộc tính data-href | href | Khối Dẫn tới đâu |
| #id phần tử | Mã id của nút | element_id | Khối Chữ trên nút, chọn ID phần tử |
| Danh sách class | Các class CSS của nút | element_classes | Không hiện, chỉ lưu kèm sự kiện |
| Đường dẫn selector | Đường dẫn CSS ngắn tới nút, tối đa 5 cấp, ví dụ div.product-card > button.btn-buy | selector_path | Khối Chữ trên nút, chọn Vị trí phần tử |
| Vị trí click | Toạ độ chỗ bấm, tính bằng pixel từ góc trên bên trái khung trình duyệt | x, y | Không hiện, chỉ lưu kèm sự kiện |
"Vị trí phần tử" không phải "Vị trí click"
Lựa chọn Vị trí phần tử trong Chi tiết click rule đọc từ ô Đường dẫn selector , cho biết nút nằm ở đâu trong cấu trúc trang. Ô Vị trí click chỉ ghi toạ độ chuột và không hiện trong báo cáo. Ô nào chưa tích thì lựa chọn tương ứng hiện "(không có)". Tích thêm sau khi đã Publish thì chỉ những lượt bấm mới có dữ liệu.

#### data-* được thu (allowlist)

Ô này và ô Lấy giá trị từ selector lân cận bên phải nó nằm ở cuối nhóm Tự thu thập thông tin từ trang . Hai ô dùng để lấy thêm dữ liệu quanh nút, ví dụ khách bấm "Mua ngay" cho sản phẩm nào, giá bao nhiêu, và dùng riêng hoặc cùng lúc được. Báo cáo Tracking chưa hiển thị dữ liệu lấy theo hai cách này, dữ liệu được lưu kèm từng lượt bấm.

- Gõ đủ tên thuộc tính, ví dụ `data-sku`, rồi nhấn Enter. Thêm được tối đa 20 thuộc tính, tên phải bắt đầu bằng `data-`.

- Chỉ đọc trên chính nút khớp rule. Thuộc tính nằm ở khung bao ngoài nút thì không lấy được.

- Property mang đúng tên thuộc tính, ví dụ `data-sku`. Nút không có thuộc tính đó thì bỏ qua, không báo lỗi.

#### Lấy giá trị từ selector lân cận

Gồm ba ô trên cùng một dòng, bên phải ô data-* được thu :

- Selector : CSS selector của phần tử chứa giá trị, ví dụ `.product-name`. Tối đa 500 ký tự.

- Attribute (tùy chọn) : để trống thì lấy chữ hiển thị của phần tử đó. Điền tên thuộc tính, ví dụ `data-price`, thì lấy giá trị của thuộc tính.

- Lưu vào property : tên property chứa giá trị, ví dụ `ten_san_pham`. Tối đa 64 ký tự.

Hệ thống tìm phần tử bên trong nút trước. Không thấy thì tìm trong thẻ bao ngay ngoài nút , chỉ lên đúng một cấp, không tìm cả trang. Có nhiều phần tử khớp thì lấy phần tử đầu tiên. Chữ khách đang gõ trong ô nhập liệu không lấy được. Giá trị dài quá 200 ký tự bị cắt bớt.
Phải điền đủ Selector và Lưu vào property
Thiếu một trong hai ô thì cách này bị bỏ qua khi lưu rule, không có thông báo lỗi. Kiểm tra ở ô Tóm tắt của bước 3: cách này chỉ xuất hiện trong tóm tắt khi đã điền đủ. Mỗi rule chỉ lấy được một giá trị theo cách này.

Ví dụ: ghi lại sản phẩm khách bấm "Mua ngay"
html

```

### Áo thun basic

199.000đ
Mua ngay

```

Rule khớp nút bằng Chữ trên nút Chứa "Mua ngay". Ở phần Nâng cao điền:

| Muốn lấy | Điền | Mỗi lượt bấm có thêm |
| --- | --- | --- |
| Mã SKU | data-* được thu: data-sku | data-sku = AT-001 |
| Tên sản phẩm | Selector .product-name, Attribute để trống, Lưu vào property ten_san_pham | ten_san_pham = Áo thun basic |
| Hoặc giá, thay cho tên | Selector .price, Attribute data-price, Lưu vào property gia | gia = 199000 |

- `data-product-id` nằm trên khung `product-card` chứ không nằm trên nút, nên không lấy được bằng cả hai cách. Muốn có mã này, nhờ lập trình viên gắn thêm `data-product-id` lên thẻ `button`.

- Nếu nút được bọc thêm một lớp, ví dụ ` Mua ngay
`, thì thẻ bao ngay ngoài nút là `actions`. Khi đó `.product-name` và `.price` nằm ngoài phạm vi tìm, lượt bấm không có property này.

Dữ liệu bị che hoặc làm mất cả lượt bấm

- Email và chuỗi trông giống số điện thoại trong chữ trên nút, giá trị data-* và giá trị lấy từ selector lân cận được tự che thành `[email]`, `[phone]`. Chuỗi số dài từ 9 ký tự trở lên, tính cả dấu chấm, dấu cách xen giữa, cũng bị che. Ví dụ giá hiển thị `1.990.000đ` thành `[phone]đ`, mã vạch `8935049501234` thành `[phone]`. Muốn lấy giá, đọc thuộc tính chứa số thô như `data-price="1990000"`.

- Tên property, kể cả tên data-*, có chứa `email`, `phone` hoặc kết thúc bằng `_address` thì cả lượt bấm bị hệ thống bỏ, ví dụ `data-phone`, `data-customer-email`.

- Không đặt tên property trùng tên property hệ thống: `text`, `href`, `element_id`, `element_classes`, `selector_path`, `x`, `y`, `rule_id`, `rule_name`, `event_name`, `tag`. Trùng tên thì một trong hai giá trị bị ghi đè.

#### Chống nhiễu

Ba ô này nằm trong nhóm Độ ưu tiên & chống nhiễu , chỉ áp dụng cho rule đang sửa. Để trống thì rule dùng giá trị ở thẻ Giới hạn đếm click của tab Button tracking.

| Ô | Ý nghĩa | Để trống | Giới hạn |
| --- | --- | --- | --- |
| Bỏ click trùng trong (ms) | Khách bấm lại cùng một nút trong khoảng thời gian này thì chỉ tính lần đầu. Hai nút khác nhau cùng khớp rule vẫn được tính riêng | Theo Giới hạn đếm click, mặc định của SDK là 500 ms | Từ 0 đến 600000 (10 phút). Đặt 0 thì tính mọi lượt bấm |
| Tối đa event mỗi pageview | Số lượt bấm tối đa rule này ghi nhận trong một lần xem trang. Đủ số thì các lượt bấm sau trên trang đó bị bỏ | Theo Giới hạn đếm click, mặc định không giới hạn | Từ 1 đến 10000 |
| Tỷ lệ lấy mẫu (0–1] | Phần lượt bấm được ghi nhận, chọn ngẫu nhiên. Ví dụ 0.5 là khoảng một nửa | 1, ghi nhận tất cả | Lớn hơn 0, tối đa 1 |
Một lần xem trang kết thúc khi địa chỉ trang đổi, kể cả khi website dạng SPA chuyển trang mà không tải lại. Lúc đó cả bộ đếm Tối đa event mỗi pageview và Bỏ click trùng đều tính lại từ đầu.
Tỷ lệ lấy mẫu làm số liệu thấp hơn thực tế
Báo cáo hiển thị đúng số lượt đã ghi nhận, không nhân bù. Đặt 0.1 thì Click, Khách, Phiên của rule chỉ còn khoảng 10% thực tế, và phễu có bước dùng rule này cũng bị hụt theo. Chỉ dùng cho nút bị bấm rất nhiều mà bạn chỉ cần xem xu hướng.

## Bao lâu website áp dụng rule

Sau khi Publish, khách mới vào website thường thấy rule mới trong khoảng 1 phút. Khách đang mở website có thể mất tới vài phút và phải tải lại trang, vì trình duyệt giữ cấu hình cũ tới 5 phút. Website dạng SPA cũng chỉ nhận rule mới khi khách tải lại trang.

## Cách một lượt bấm được ghi nhận

- Mỗi lượt bấm chỉ được ghi cho một rule : rule đầu tiên khớp, xét theo Độ ưu tiên từ nhỏ đến lớn. Nếu rule đó đang bị chống nhiễu chặn (ví dụ bấm trùng trong 500 ms) thì lượt bấm bị bỏ, không chuyển sang rule khác.

- Hệ thống tính bấm chuột trái, nhấn Enter hoặc Space trên nút, và chạm trên điện thoại. Chuột phải, chuột giữa không được tính.

- Nút xuất hiện sau khi trang đã tải (ví dụ trong website dạng SPA) vẫn được ghi nhận.

## Xem hiệu quả click rule

Đường dẫn: Data Hub → Tracking → Tổng quan → tab Tổng quan → bảng Hiệu quả click rule
Bảng có các cột Rule, Nhãn event, Click, So kỳ trước, Xu hướng, Khách, Phiên, Click gần nhất và Trạng thái ( Đang chạy , Đã tắt hoặc Không còn publish ). "Khách" ở đây là số trình duyệt, không phải số người.
Bảng tự gắn cảnh báo khi rule có vấn đề:

| Cảnh báo | Khi nào xuất hiện | Bạn cần làm gì |
| --- | --- | --- |
| Im lặng | Rule đang bật và đã publish nhưng không có lượt bấm nào trong khoảng đang xem. Rule vừa publish xong cũng hiện cảnh báo này cho tới khi có lượt bấm đầu tiên | Kiểm tra chữ, link của nút trên website có bị đổi không, sửa rule cho khớp |
| Bắn nhiều | Trung bình 3 ngày gần nhất gấp từ 3 lần kỳ trước trở lên và đạt ít nhất 100 lượt. Chỉ xét khi báo cáo hiển thị theo ngày, nên không có khi xem "Hôm nay" | Điều kiện khớp có thể đang rộng hơn dự định, thu hẹp lại |
| Còn click sau khi gỡ | Rule không còn trong bản publish nhưng vẫn có lượt bấm trong khoảng đang xem (kể cả lượt bấm trước lúc gỡ) | Trình duyệt khách còn giữ cấu hình cũ hoặc website còn chạy bản mã nhúng cũ. Chờ thêm, hoặc cập nhật mã nhúng |
Bấm một dòng để mở Chi tiết click rule :

- Điều kiện khớp : mô tả bằng lời, có nút Xem cấu hình kỹ thuật .

- Số liệu rule : Click, Khách bấm, Phiên có bấm, Click / phiên, Khách đã định danh, Trang có bấm.

- Xu hướng click : kỳ này so với kỳ trước.

- Rule này được bấm ở đâu, bởi ai : bấm ở trang nào, chữ trên nút, dẫn tới đâu, thiết bị và nguồn; mỗi khối 5 giá trị đầu. Khối Chữ trên nút có ô chọn để đổi sang Thẻ HTML , Vị trí phần tử hoặc ID phần tử .

- Khách đã bấm : tối đa 20 khách đã được nhận diện bấm nhiều nhất, kèm nút Mở Customer 360 để xem hồ sơ trước khi gọi tư vấn.

[Image: Chi tiết click rule mở từ bảng Hiệu quả click rule]
Chi tiết click rule. Mở bằng cách bấm một dòng trong bảng Hiệu quả click rule (phía sau).
- Điều kiện khớp - rule mô tả bằng lời. Bấm Xem cấu hình kỹ thuật để xem điều kiện gốc.

- Số liệu rule - sáu chỉ số. Con số nhỏ bên cạnh là thay đổi so với kỳ trước.

- Xu hướng click - lượt bấm theo ngày, kỳ này so với kỳ trước.

- Rule này được bấm ở đâu, bởi ai - trang, chữ trên nút, đích đến, thiết bị và nguồn. Kéo xuống tiếp là danh sách Khách đã bấm .

## Dùng click rule trong phễu

Ở tab Phễu chuyển đổi , chọn loại bước Bấm nút rồi chọn một click rule. Xem [Tracking - Báo cáo](/khach-hang/tracking-bao-cao#tab-pheu-chuyen-doi).

## Giới hạn và lưu ý

- Tối đa 100 rule mỗi website, tính cả rule đang tắt.

- Không bắt được lượt bấm bên trong khung nhúng từ trang khác (iframe), ví dụ video YouTube, khung chat, cổng thanh toán nhúng.

- Không gửi email hay số điện thoại trong Thông tin gắn kèm event hay dữ liệu thu thập: sự kiện chứa thông tin cá nhân sẽ bị hệ thống bỏ qua. Không đặt tên thuộc tính kiểu `email`, `phone`, `address`, và không bật thu thập Link với các nút `mailto:`.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
| --- | --- | --- |
| Rule báo Im lặng | Chữ hoặc link của nút đã đổi, hoặc nút làm bằng div/span | Sửa điều kiện; chọn Loại phần tử Mọi phần tử (any); Publish lại |
| Đã lưu rule nhưng không có lượt bấm | Chưa kích hoạt, hoặc thay đổi còn nằm trong bản nháp | Lần đầu bấm Kích hoạt ở thẻ trạng thái. Đã kích hoạt rồi thì bấm Publish ở khung vàng "Có … thay đổi chưa lên website" |
| Publish báo lỗi | Có một rule trong bản nháp sai (regex lỗi, quá dài, thiếu điều kiện) | Sửa rule đó rồi Publish lại |
| Rule theo link không bao giờ khớp | Chọn "Chính xác" hoặc "Bắt đầu bằng" với đường dẫn như /checkout | Đổi sang Chứa, hoặc nhập địa chỉ đầy đủ có https:// |
| Hai rule cùng khớp một nút nhưng chỉ một rule có số | Mỗi lượt bấm chỉ ghi cho một rule | Đặt Độ ưu tiên nhỏ hơn cho rule cần ghi nhận |
| Chi tiết rule hiện "(không có)" ở chữ, link | Chưa tích ô thu thập trong phần Nâng cao | Tích các ô cần thiết, Lưu và Publish |
| Vị trí phần tử hiện "(không có)" dù đã tích Vị trí click | Vị trí phần tử đọc từ ô Đường dẫn selector | Tích Đường dẫn selector, Lưu và Publish |
| Lượt bấm thiếu property lấy từ selector lân cận | Chưa điền ô Lưu vào property, hoặc phần tử nằm ngoài thẻ bao ngay ngoài nút | Điền đủ Selector và Lưu vào property; nhờ lập trình viên gắn data-… lên chính nút |
| Giá trị thu được là [phone] | Chuỗi số dài từ 9 ký tự trở lên, ví dụ giá 1.990.000đ, bị coi là số điện thoại | Đọc thuộc tính chứa số thô, ví dụ data-price |
| Số click thấp hơn thực tế | Tỷ lệ lấy mẫu nhỏ hơn 1, hoặc Tối đa event mỗi pageview quá thấp | Để trống hai ô này hoặc tăng giá trị |
| Sửa rule mà website chưa đổi | Trình duyệt khách còn giữ cấu hình cũ | Chờ vài phút và tải lại trang |

## Bước tiếp theo

- [Tracking - Báo cáo](/khach-hang/tracking-bao-cao)

- [Tracking](/khach-hang/tracking)
