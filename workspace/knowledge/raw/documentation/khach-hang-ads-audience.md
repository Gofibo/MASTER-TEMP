---
title: "Ads Audience & Kết nối quảng cáo"
source_url: https://docs.cnvcdp.com/khach-hang/ads-audience
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Ads Audience & Kết nối quảng cáo

# Ads Audience & Kết nối quảng cáo

## Trang này để làm gì

Đẩy tệp khách hàng từ một segment sang các nền tảng quảng cáo (Meta, Google, TikTok, Zalo), để nhắm quảng cáo đúng người thay vì chạy đại trà.
Đường dẫn: Khách hàng → Ads Audience / Kết nối quảng cáo . Mỗi segment cũng có tab Ads Audience liệt kê các audience lấy từ segment đó.

## Vì sao đáng làm

Quảng cáo nhắm vào tệp khách sẵn có thường hiệu quả hơn nhiều so với nhắm theo nhân khẩu học chung, vì bạn đã biết chắc những người này quan tâm tới sản phẩm.

| Cách dùng | Nội dung | Ví dụ |
| --- | --- | --- |
| Nhắm lại (retargeting) | Quảng cáo tới chính tệp đã đẩy lên | Khách xem sản phẩm chưa mua → chạy quảng cáo nhắc |
| Tệp tương tự (lookalike) | Nền tảng tìm người giống tệp của bạn | Từ tệp khách VIP → tìm người có hành vi tương tự |
| Loại trừ | Đẩy tệp khách đã mua lên rồi loại họ khỏi đối tượng quảng cáo thu hút khách mới | Tránh tiêu tiền quảng cáo vào người đã là khách |
Trên Meta và Google, có trường hợp người đã rời segment vẫn nằm lại trong audience - đọc kỹ mục [Khi nào người rời segment vẫn ở lại audience](#nguoi-roi-segment) trước khi dùng cho nhắm lại.

## Trước khi bắt đầu

| Cần có | Chi tiết |
| --- | --- |
| Gói | Priority, Ultimate hoặc Premium. Gói Enterprise vẫn thấy menu, nhưng mở ra là trang giới thiệu kèm nút nâng gói |
| Segment | Đang hoạt động. Nền tảng quảng cáo chỉ phục vụ audience từ 100 người trở lên |
| Quyền | Ads Audience; thêm Kết nối tài khoản quảng cáo / Ngắt kết nối tài khoản quảng cáo để quản lý kết nối - xem [Phân quyền](/cai-dat/phan-quyen) |
Hạn mức của mỗi gói có Ads Audience:

| Hạn mức | Số lượng |
| --- | --- |
| Số audience | 30 |
| Audience chế độ Tự động đang bật | 10 |
| Lượt bấm Đồng bộ ngay mỗi ngày | 30, tính chung cả cửa hàng, theo ngày giờ Việt Nam |
Đồng bộ audience không tính vào Lượt sự kiện của gói.

## Các kênh

| Kênh | Loại tệp trên nền tảng | Cách đẩy | Lưu ý |
| --- | --- | --- | --- |
| Meta | Custom Audiences | Đẩy thẳng qua kết nối | Cần tới 48 giờ để Meta tính số người khớp |
| Google | Customer Match | Đẩy thẳng qua kết nối | Khi kết nối phải nhập Customer ID của tài khoản Google Ads |
| TikTok | Custom Audience | Đẩy thẳng qua kết nối | Mỗi audience chỉ dùng một loại định danh: số điện thoại hoặc email |
| Zalo | Xuất file .csv | Tải file rồi tự tải lên Zalo Ads | Không cần kết nối, chỉ có chế độ Một lần |

## Luồng thiết lập

## 1 - Kết nối tài khoản quảng cáo

Làm một lần cho mỗi tài khoản quảng cáo. Kênh Zalo không cần bước này.

- Mở Kết nối quảng cáo, bấm Kết nối tài khoản Chọn nền tảng muốn kết nối: Meta, Google hoặc TikTok.

- Đăng nhập và cấp quyền Một cửa sổ đăng nhập của nền tảng mở ra. Đăng nhập bằng tài khoản đang quản lý quảng cáo và cấp quyền quản lý audience. Trình duyệt chặn cửa sổ này thì cho phép popup rồi thử lại.

- Chọn tài khoản quảng cáo Meta và TikTok: chọn Business rồi Tài khoản quảng cáo ; tài khoản đã kết nối trước đó ghi Đã kết nối . Google: nhập Customer ID Google Ads gồm 10 chữ số, hiện ở góc phải trên màn hình Google Ads (dạng 123-456-7890).

- Bấm Hoàn tất kết nối Tài khoản hiện trong bảng với trạng thái Hoạt động .

### Trang Kết nối quảng cáo

[Image: Trang Kết nối quảng cáo với bốn thẻ số và bảng tài khoản]
Trang Kết nối quảng cáo. Ảnh chụp thực tế, tên và mã tài khoản quảng cáo đã đổi thành dữ liệu minh hoạ.
- Kết nối tài khoản - bắt đầu kết nối một tài khoản mới.

- Bốn thẻ số - Tài khoản kết nối , Đang đồng bộ (token còn hiệu lực), Sắp hết hạn (còn 15 ngày trở xuống), Đã hết hạn .

- Còn lại - số ngày tới khi token hết hạn, hoặc Không hết hạn .

- Kết nối lại / Ngắt kết nối .

Dưới bốn thẻ số có dải ghi chú Khi nào cần kết nối lại về thời hạn token. Đã đóng thì dải này không hiện lại trên trình duyệt đó.

### Kết nối lại và ngắt kết nối

- Token Meta tự gia hạn mỗi tháng, TikTok và Google không hết hạn. Chỉ cần kết nối lại khi quyền bị thu hồi, ví dụ đổi mật khẩu hoặc gỡ quyền ứng dụng. Lúc đó trạng thái chuyển Token hết hạn và các audience dùng tài khoản này ngừng đồng bộ.

- Nút Kết nối lại chỉ bấm được khi token đã hết hạn hoặc còn 15 ngày trở xuống. Phải đăng nhập đúng tài khoản đã kết nối; sai tài khoản thì hệ thống báo tài khoản không nằm trong danh sách vừa cấp quyền. Kết nối lại xong, các audience đang lỗi vì tài khoản này trở lại Sẵn sàng .

- Ngắt kết nối gỡ tài khoản khỏi cửa hàng. Audience trên nền tảng quảng cáo không bị xoá, nhưng các audience đang dùng tài khoản này chuyển Lỗi và ngừng đồng bộ.

## 2 - Tạo Ads Audience

Có hai chỗ để tạo:

- Trang Ads Audience → Tạo Audience , rồi chọn Segment nguồn (chỉ segment đang hoạt động).

- Trang chi tiết segment → tab Ads Audience → Tạo Audience . Segment đã chọn sẵn. Segment dưới 100 thành viên thì tab có dải cảnh báo audience có thể không chạy được quảng cáo.

[Image: Hộp Tạo Ads Audience với khoá định danh và chế độ đồng bộ]
Hộp Tạo Ads Audience. Ảnh chụp thực tế.
- Kênh quảng cáo - Meta, Google, TikTok hoặc Zalo.

- Tài khoản quảng cáo - kênh chưa có tài khoản đang hoạt động thì hiện nút Kết nối ngay .

- Khoá định danh - Số điện thoại , Email . Thanh bên cạnh cho biết bao nhiêu thành viên có thông tin đó.

- Ước tính - số bản ghi sẽ được gửi mỗi lần đồng bộ. Dưới 100 thì có cảnh báo.

- Chế độ đồng bộ - Tự động hoặc Một lần , xem bảng bên dưới.

- Tên audience - mặc định CNV – tên segment , cũng là tên trên nền tảng.

Bấm Tạo và đồng bộ ngay (với Zalo là Tạo audience ). Hệ thống mở trang chi tiết audience và bắt đầu lượt đồng bộ đầu.
Khoá định danh là thông tin nền tảng dùng để tìm ra đúng người: nền tảng chỉ khớp được bằng số điện thoại hoặc email. Chọn cả hai thì gửi được nhiều người hơn, trừ TikTok chỉ cho chọn một.

| Chế độ | Cách chạy | Hợp với |
| --- | --- | --- |
| Tự động (khuyến nghị) | Khách vào, rời segment được thêm, gỡ trên nền tảng gần như ngay lập tức. Tính vào hạn mức 10 audience tự động | Tệp cần luôn khớp segment: nhắm lại, loại trừ |
| Một lần | Chụp danh sách lúc tạo và đẩy một lần, không cập nhật tiếp. Muốn đẩy lại thì bấm Đồng bộ ngay | Chiến dịch ngắn hạn, tệp lookalike |

## 3 - Dùng tệp trên nền tảng quảng cáo

Meta, Google, TikTok: tệp xuất hiện trong trình quản lý quảng cáo của nền tảng - mở nhanh bằng Mở trong Ads Manager ở menu ⋮ của audience. Chọn tệp làm đối tượng (hoặc đối tượng loại trừ) cho chiến dịch quảng cáo.
Zalo: bấm Tải file (.csv) . Tệp có một cột `phone`, gồm số điện thoại của thành viên segment đã bỏ trùng. Tải tệp lên Zalo Ads. Segment thay đổi thì tải file mới và tải lên lại.
Tệp nhỏ có thể không dùng được
Audience dưới 100 người vẫn được tạo, nhưng nền tảng có thể không cho chạy quảng cáo với nó.
Tỉ lệ khớp không bao giờ đạt 100%: nền tảng chỉ khớp được những người có số điện thoại hoặc email trùng với tài khoản của họ, và thành viên thiếu cả hai thông tin thì không gửi đi được. Tệp 10.000 người khớp được 6.000 là bình thường.

## Theo dõi audience

### Danh sách audience

[Image: Trang Ads Audience với các audience ở nhiều trạng thái]
Trang Ads Audience. Ảnh chụp thực tế, tên tài khoản quảng cáo và một số tên audience đã đổi thành dữ liệu minh hoạ.
- Tab - Tất cả , Sẵn sàng , Đang đồng bộ , Lỗi .

- Trạng thái - rê chuột vào audience Lỗi để xem lý do.

- Kết quả đồng bộ - xem bảng bên dưới.

- Chế độ - Tự động , Một lần hoặc Tạm dừng .

- Cập nhật - lần đồng bộ gần nhất. Có biểu tượng cảnh báo khi quá 7 ngày chưa đồng bộ.

- Đồng bộ ngay và menu ⋮ - các thao tác, xem bên dưới.

| Cột Kết quả đồng bộ ghi | Nghĩa là |
| --- | --- |
| Khớp x% | Nền tảng tìm ra x% số người đã gửi |
| Đang tính | Meta đang tính số người khớp, cần tới 48 giờ sau khi đồng bộ |
| Xuất x% | Với Zalo: tệp .csv có x% thành viên segment; phần còn lại thiếu số điện thoại |
Không còn tài khoản quảng cáo nào đang hoạt động thì đầu trang có dải đỏ báo toàn bộ audience đã ngừng đồng bộ, kèm nút Kết nối lại .

### Thao tác trên audience

| Thao tác | Làm gì |
| --- | --- |
| Đồng bộ ngay | Đẩy lại toàn bộ thành viên hiện tại của segment. Tính vào 30 lượt mỗi ngày. Không dùng được khi audience đang đồng bộ, và không có với Zalo |
| Tải file (.csv) | Chỉ có với Zalo - tải danh sách số điện thoại |
| Tạm dừng tự động / Bật lại tự động | Chỉ có với chế độ Tự động. Tạm dừng thì khách vào, rời segment không được cập nhật lên nền tảng. Bật lại cần còn chỗ trong hạn mức 10 audience tự động |
| Đổi tên | Đổi luôn tên trên nền tảng. Chưa đổi được trên nền tảng thì lần đồng bộ sau sẽ thử lại |
| Mở trong Ads Manager | Mở trang quản lý audience của nền tảng |
| Về segment | Mở segment nguồn |
| Xoá | Xoá audience khỏi CNV CDP. Audience trên nền tảng quảng cáo không bị xoá - muốn xoá thì xoá trong Ads Manager |
Không đổi tên hay xoá được khi audience đang đồng bộ.

### Trang chi tiết audience

[Image: Trang chi tiết audience ở tab Tổng quan]
Trang chi tiết audience. Ảnh chụp thực tế.
- Lịch sử đồng bộ - từng lượt đồng bộ.

- Ba thẻ số - Kích thước nền tảng , Match rate , Lần đồng bộ .

- Hiệu quả quảng cáo - chiến dịch, chi tiêu, chuyển đổi. Hiện đang ghi Sắp có .

- Từ segment đến nền tảng quảng cáo - phễu Thành viên segment → Đủ định danh gửi đi → Match trên nền tảng , kèm chỗ hao hụt nhiều nhất.

Cuối tab Tổng quan là khối Cấu hình : segment nguồn, kênh, khoá định danh và tài khoản quảng cáo.
Audience đang lỗi thì đầu trang có dải đỏ ghi lý do. Tab Lịch sử đồng bộ liệt kê mỗi lượt với số bản ghi Đã gửi , Thành công , Thất bại , số người Thêm · Gỡ , và trạng thái Đang chạy , Thành công , Thất bại hoặc Một phần . Rê chuột vào biểu tượng ở cột Thất bại để xem lỗi của lượt đó.

## Khi nào người rời segment vẫn ở lại audience

Ở chế độ Tự động , người rời segment được gỡ khỏi audience trên nền tảng. Có ba trường hợp không gỡ được:

| Trường hợp | Điều gì xảy ra |
| --- | --- |
| Audience đang Tạm dừng, hoặc Lỗi vì token / kết nối | Mọi lượt vào, rời segment trong thời gian đó bị bỏ qua |
| Bấm Đồng bộ ngay trên Meta hoặc Google | Lượt đồng bộ chỉ thêm người còn thiếu, không gỡ người đã rời |
| Audience Một lần trên Meta hoặc Google, bấm Đồng bộ ngay để cập nhật | Như dòng trên: chỉ thêm, không gỡ |
Vì vậy sau một đợt tạm dừng hay lỗi, bấm Đồng bộ ngay sẽ đưa người mới vào, nhưng người đã rời segment trong thời gian đó vẫn ở lại audience trên Meta và Google. TikTok thì khác: Đồng bộ ngay thay toàn bộ tệp, nên tệp khớp lại với segment.
Muốn tệp trên Meta hoặc Google khớp hẳn segment
Tạo một audience mới từ segment đó, rồi xoá audience cũ trong Ads Manager.

## Gói hết hạn và segment lưu trữ

- Gói hết hạn hoặc không còn Ads Audience: không tạo được audience mới, không bấm Đồng bộ ngay và không bật lại tự động được. Audience tự động chuyển Lỗi kèm lý do về gói. Trong thời gian này người rời segment vẫn được gỡ, chỉ người mới vào bị bỏ. Gia hạn hoặc nâng gói rồi bấm Đồng bộ ngay để thêm lại người còn thiếu. Kết nối lại tài khoản quảng cáo không xoá được lỗi này.

- Segment lưu trữ: các audience tự động của segment bị tạm dừng ngay khi lưu trữ, và không đồng bộ được nữa. Segment lưu trữ không kích hoạt lại được, nên cần tệp mới thì tạo audience từ một segment khác.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Mở Ads Audience chỉ thấy trang giới thiệu | Gói dưới Priority | Nâng gói |
| Đã đạt giới hạn 30 audience của gói | Đủ 30 audience | Xoá bớt audience không dùng |
| Đã đạt giới hạn 10 audience tự động đang bật | Đủ 10 audience Tự động đang chạy | Tạm dừng bớt, hoặc chuyển sang tạo audience Một lần |
| Đã đạt giới hạn 30 lượt đồng bộ tay trong ngày | Cả cửa hàng đã bấm Đồng bộ ngay 30 lần hôm nay | Thử lại vào ngày mai |
| Gói đã hết hạn… | Gói đã hết hạn | Gia hạn gói, rồi bấm Đồng bộ ngay |
| Audience Lỗi, trạng thái kết nối Token hết hạn | Quyền trên nền tảng bị thu hồi | [Kết nối lại](#ket-noi-lai) đúng tài khoản đó |
| Audience Meta Lỗi vì điều khoản hoặc Business | Tài khoản quảng cáo chưa đồng ý điều khoản Custom Audience của Meta, hoặc chưa thuộc Business portfolio nào | Xử lý trong Meta Business, rồi bấm Đồng bộ ngay |
| Audience Google Lỗi vì quyền | Tài khoản Google Ads thiếu quyền hoặc chưa đồng ý điều khoản Customer Match | Xử lý trong Google Ads, rồi bấm Đồng bộ ngay |
| Lỗi báo nền tảng đang giới hạn số lần gọi | Gọi sang nền tảng quá dày | Chờ ít phút rồi bấm Đồng bộ ngay |
| Kết quả đồng bộ ghi Đang tính rất lâu | Meta cần tới 48 giờ để tính số người khớp | Chờ |
| Khớp thấp | Nhiều thành viên thiếu số điện thoại, email, hoặc không có tài khoản trên nền tảng | Xem phễu ở trang chi tiết audience để biết hao hụt ở bước nào |
| Không mở được cửa sổ đăng nhập khi kết nối | Trình duyệt chặn popup | Cho phép popup rồi thử lại |
| Kết nối lại báo tài khoản không nằm trong danh sách vừa cấp quyền | Đăng nhập nhầm tài khoản | Đăng nhập lại bằng tài khoản đang quản lý tài khoản quảng cáo đó |
Lưu ý về dữ liệu cá nhân
Đẩy dữ liệu khách hàng sang nền tảng bên thứ ba là hành vi chia sẻ dữ liệu cá nhân. Hãy đảm bảo doanh nghiệp bạn có cơ sở pháp lý phù hợp (điều khoản sử dụng, sự đồng ý của khách hàng) trước khi thiết lập.
Với Meta, Google và TikTok, số điện thoại và email được băm SHA-256 trước khi gửi. Riêng file .csv của Zalo chứa số điện thoại gốc - giữ và chia sẻ tệp này cẩn thận.

## Bước tiếp theo

- [Tạo và kích hoạt segment](/khach-hang/segment-tao-kich-hoat)

- [Customer 360 - so sánh hiệu quả kênh](/khach-hang/customer-360#loc-theo-nguon-de-so-sanh-kenh)
