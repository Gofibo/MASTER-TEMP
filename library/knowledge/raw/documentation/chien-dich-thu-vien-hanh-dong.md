---
title: "Thư viện Hành động"
source_url: https://docs.cnvcdp.com/chien-dich/thu-vien-hanh-dong
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Thư viện Hành động

# Thư viện Hành động

## Trang này để làm gì

Bảng tra cứu toàn bộ hành động có thể thêm vào chiến dịch, kèm hướng dẫn khi nào dùng cái nào.
Hành động được thêm ở [Bước 4](/chien-dich/buoc-4-hanh-dong).

## Nhóm Ứng dụng - gửi tin và đẩy dữ liệu ra ngoài

### Zalo OA

| Action Event | Gửi được cho ai | Nội dung | Chi phí |
| --- | --- | --- | --- |
| Gửi ZBS Template | Cả khách chưa quan tâm OA | Theo mẫu Zalo đã duyệt, chỉ thay tham số | Theo bảng giá Zalo |
| Gửi tin nhắn Follow OA | Chỉ khách đã quan tâm OA | Mẫu tự thiết kế trong hệ thống CNV | Thấp hơn |
Cần chuẩn bị trước: OA đã kết nối tại [Zalo OA → Quản lý kết nối](/ung-dung/zalo-oa), và mẫu tin đã tạo.
Trường bắt buộc trên hồ sơ khách: `Zalo ID by OA`. Khách không có trường này sẽ không nhận được tin.

### Zalo Mini App

Đẩy dữ liệu hoặc kích hoạt tương tác trong Mini App của bạn. Dùng cho gửi thông báo trong ứng dụng, cập nhật dữ liệu hiển thị cho khách.

### Topup

Thao tác với số dư nạp tiền của khách: điều chỉnh số dư, ghi nhận giao dịch.
Dùng cho: cộng thưởng sau khi khách nạp, hoàn tiền vào ví, tặng số dư theo chương trình.

### Facebook

Chỉ hiện với cửa hàng gói Starter trở lên, và chỉ dùng trong chiến dịch ứng dụng Facebook.

| Hành động | Làm gì | Dùng sau trigger |
| --- | --- | --- |
| Gửi tin Messenger | Bot gửi tin nhiều khối: văn bản, ảnh, video, tệp, thẻ, bộ sưu tập; nút bấm và quick reply tạo port rẽ nhánh | Khách tương tác trên Messenger |
| Hỏi và chờ trả lời | Gửi câu hỏi, chờ khách trả lời đúng kiểu (văn bản, số, email, số điện thoại), nối tài khoản Facebook vào hồ sơ CDP | Khách tương tác trên Messenger |
| Trả lời bình luận | Fanpage trả lời công khai dưới bình luận, chọn ngẫu nhiên một trong nhiều mẫu | Khách bình luận bài viết |
| Thích bình luận | Fanpage thích bình luận | Khách bình luận bài viết |
| Nhắn riêng người bình luận | Gửi một tin Messenger cho người vừa bình luận | Khách bình luận bài viết |
| Ẩn bình luận | Ẩn bình luận khỏi người ngoài, người viết vẫn thấy | Khách bình luận bài viết |
Cần chuẩn bị trước: Fanpage đã kết nối tại [Facebook → Quản lý kết nối](/facebook/ket-noi-fanpage). Hướng dẫn chi tiết: [Gửi tin Messenger](/facebook/gui-tin-messenger), [Hỏi và chờ trả lời](/facebook/hoi-va-cho-tra-loi), [Kịch bản bình luận](/facebook/kich-ban-binh-luan).
Tìm khách trong CDP: node Facebook không tự biết khách là ai trong CDP; node CDP phía sau trỏ ô số điện thoại vào Câu trả lời của node Hỏi và chờ trả lời. Xem [Khách Facebook và số liệu](/facebook/khach-va-so-lieu#node-cdp-trong-kich-ban-facebook).

### Web Push

Gửi thông báo trình duyệt tới thiết bị khách đã đồng ý nhận trên website có gắn [Tracking](/khach-hang/tracking). Chỉ hiện với cửa hàng gói Priority trở lên.
Mỗi lượt chạy gửi cho một khách, xác định bằng trường ID khách hàng , Số điện thoại hoặc ID khách truy cập của một bước (như node Gửi ZBS).

| Muốn gửi cho | Dùng |
| --- | --- |
| Khách trên website theo hành vi, gồm khách ẩn danh (nhắc giỏ hàng, mời quay lại web, ưu đãi theo nguồn UTM) | Trigger Khách trên website (ứng dụng Tracking) + node Gửi Web Push theo ID khách truy cập |
| Khách hàng của một trigger khác (khách mới, đơn hàng, Data Hub...) | Node Gửi Web Push theo ID khách hàng hoặc Số điện thoại |
Chi phí: 1 Token cho mỗi thông báo gửi đi (mỗi thiết bị 1 Token); bước không gửi được thì không tốn Token. Không tính credit; lần gửi thử không tốn Token.
Kết quả của bước: gửi được hoặc hoãn vì giờ im lặng là Thành công ; khách không có thiết bị nào đang nhận thông báo là Thất bại , để kịch bản rẽ sang kênh khác. Xem [Hành động Gửi Web Push](/chien-dich/hanh-dong-gui-web-push).
Cần chuẩn bị trước: website đã bật Web Push và đang mời khách (đã gắn SDK, đưa file nhận thông báo lên website), xem [Tracking - Web Push](/khach-hang/tracking-web-push).
Không có node hành động cho Sapo / KiotViet / Haravan / IPOS
Nhóm Ứng dụng trong bảng "Chọn hành động" liệt kê các kênh có node hành động, trong đó có Facebook (gói Starter trở lên).
Đồng bộ dữ liệu với các phần mềm bán hàng không làm bằng node hành động, mà cấu hình một lần ở [Data Hub → Kết nối & Đồng bộ](/data-hub/ket-noi-dong-bo). Sau khi kết nối, dữ liệu chảy hai chiều tự động - chiến dịch không cần làm gì thêm.
Nếu cần đẩy dữ liệu sang một hệ thống chưa có sẵn connector , dùng node [HTTP](#http).

## Nhóm Công cụ đặc biệt - điều khiển luồng

Nhóm này có 15 node . Đây là nhóm đông nhất và cũng là nhóm quyết định luồng chạy của chiến dịch, chứ không gửi gì cho khách.

### Trì hoãn

Dừng luồng một khoảng thời gian rồi mới đi tiếp.
Dùng cho: cho khách thời gian tự hành động trước khi nhắc, giãn cách các tin nhắn trong chuỗi chăm sóc, chờ đến khung giờ phù hợp.
Vị trí đặt Trì hoãn thay đổi hoàn toàn ý nghĩa luồng
Xem giải thích chi tiết tại [Bước 4 - Hành động Trì hoãn](/chien-dich/buoc-4-hanh-dong#_4-2-hanh-dong-tri-hoan). Đặt trước hay sau node Điều kiện cho ra hai kết quả khác nhau.

### Cài đặt giá trị biến

Tạo một biến trung gian mang giá trị bạn định nghĩa, để các bước sau dùng lại.
Dùng cho: tính sẵn một giá trị dùng ở nhiều chỗ, gán giá trị mặc định khi dữ liệu gốc trống, chuẩn hoá dữ liệu trước khi so sánh, giữ API key hay token dùng cho node HTTP.
Biến chứa khoá bí mật thì tick Thông tin mật : giá trị không hiện trên giao diện, không trả qua API và hiện `******` trong báo cáo, các bước sau vẫn dùng được. Xem [hướng dẫn riêng](/chien-dich/hanh-dong-cai-dat-gia-tri-bien).

### Javascript Mapping

Biến đổi dữ liệu bằng một đoạn mã.
Dùng cho: ghép chuỗi, định dạng ngày giờ, tính toán không có sẵn trong giao diện, chuyển đổi cấu trúc dữ liệu trước khi gửi ra ngoài.
Cần người biết lập trình cơ bản. Nếu không, hãy thử diễn đạt lại nghiệp vụ bằng nhiều node Điều kiện đơn giản.

### HTTP

Gọi API tới hệ thống bên ngoài và nhận dữ liệu trả về.
Dùng cho: đẩy dữ liệu sang CRM/ERP khác, kiểm tra tồn kho thời gian thực, xác thực thông tin với bên thứ ba, kích hoạt quy trình ở hệ thống khác.
Node này sinh ra dữ liệu mới (kết quả trả về), nên các bước sau có thể tham chiếu tới - xem [Tham chiếu dữ liệu](/chien-dich/tham-chieu-du-lieu).

### Cập nhật giá trị biến

Gán giá trị mới cho một biến đã tạo trước đó.
Dùng cho: tăng/giảm bộ đếm bên trong Vòng lặp, đổi giá trị biến sau khi một nhánh điều kiện chạy xong.
Khác với Cài đặt giá trị biến (tạo biến mới), node này sửa biến đã có. Gán cho biến đánh dấu Thông tin mật thì giá trị gán cũng bị ẩn - xem [Cập nhật giá trị biến](/chien-dich/hanh-dong-cai-dat-gia-tri-bien#cap-nhat-gia-tri-bien).

### Vòng lặp

Lặp lại một hành động hoặc một chuỗi hành động cho tới khi thoả điều kiện dừng.
Dùng cho: xử lý từng dòng trong danh sách trả về từ Data Hub hoặc HTTP, gọi API nhiều trang, thao tác lặp trên tệp dữ liệu.
Luôn đặt điều kiện dừng rõ ràng
Vòng lặp không có điều kiện thoát sẽ chạy đến khi hết hạn mức. Thường dùng kèm Cập nhật giá trị biến để tăng bộ đếm mỗi vòng.

### Đếm

Đếm số lượng dữ liệu đi qua node.
Dùng cho: biết bao nhiêu khách đi qua một nhánh, thống kê nhánh nào hiệu quả, kiểm tra luồng khi chạy thử.

### Mapping dữ liệu

Cấu hình ánh xạ dữ liệu sang cấu trúc mà đối tác cần, sẵn sàng gửi qua API.
Dùng cho: chuẩn hoá dữ liệu trước khi đẩy sang hệ thống ngoài mà không cần viết code như Javascript Mapping.

### Mã hoá dữ liệu

Mã hoá dữ liệu theo phương thức MD5 .
Dùng cho: tạo chữ ký gọi API của đối tác, ẩn thông tin nhạy cảm trước khi gửi ra ngoài.

### Tạm dừng chiến dịch

Tạm dừng chính chiến dịch đang chạy, có thể hẹn giờ kích hoạt lại .
Dùng cho: dừng khi đã đạt hạn mức phát quà, tạm ngưng ngoài giờ làm việc rồi tự chạy lại.

### Kết thúc chiến dịch

Kết thúc chiến dịch.
Không kích hoạt lại được
Khác với Tạm dừng chiến dịch , node này kết thúc vĩnh viễn. Nếu chỉ muốn ngưng tạm thời, hãy dùng Tạm dừng.

### Gửi thông báo mobile app

Gửi thông báo đẩy tới khách đã cài Loyalty App . (Trong màn hình cấu hình node, tiêu đề hiển thị là Gửi thông báo Loyalty App .)
Dùng cho: báo tích điểm thành công, nhắc ưu đãi sắp hết hạn, thông báo chương trình mới.
Điều kiện: khách phải đã cài Loyalty App - khách chưa cài sẽ không nhận được.

### Nạp tiền vào số điện thoại

Nạp tiền điện thoại tự động cho khách hàng.
Dùng cho: thưởng thẻ cào theo doanh số, quà tặng sinh nhật dạng nạp tiền.

### Mua mã thẻ

Mua mã thẻ cào (thẻ nhà mạng hoặc thẻ game) và trả mã thẻ ra cho bước sau dùng. Mỗi lượt chạy mua một thẻ; mã thẻ chọn cố định trong danh mục 134 mã, hoặc lấy động từ bước trước bằng công thức.
Dùng cho: tặng thẻ cào đúng nhà mạng của khách, thưởng thẻ game theo hạng thành viên, phát quà minigame.
Khác với Nạp tiền vào số điện thoại - node đó nạp thẳng vào thuê bao, node này lấy về mã thẻ nên phải có bước gửi tin phía sau mới tới tay khách. Mệnh giá thẻ trừ vào credit , không tốn Token. Mã thẻ là thông tin mật: báo cáo hiện `******` còn bước sau vẫn nhận giá trị thật.
Hướng dẫn chi tiết từng ô cấu hình, dữ liệu trả ra và lỗi thường gặp: [Hành động Mua mã thẻ](/chien-dich/hanh-dong-mua-ma-the).

### AI nâng cao

Gửi prompt kèm dữ liệu và hình ảnh của các bước trước cho AI, nhận về văn bản , JSON hoặc hình ảnh cho bước sau dùng.
Dùng cho: đọc dữ liệu từ ảnh hoá đơn, chứng từ khách gửi; viết tin nhắn cá nhân hoá theo từng khách; phân loại, tóm tắt phản hồi; sinh ảnh minh hoạ theo dữ liệu.
Node này sinh ra dữ liệu mới : field `text`, các field trong JSON schema, hoặc `image_url`. Mỗi lần chạy trừ AI Credit theo lượng dùng thật và không trừ Token automation. Vai trò của người tạo cần có quyền AI nâng cao .
Hướng dẫn chi tiết từng ô cấu hình, chi phí và lỗi thường gặp: [Hành động AI nâng cao](/chien-dich/hanh-dong-ai-nang-cao).

### AI

Sắp ra mắt
Node AI thế hệ trước vẫn hiện trong danh sách với nhãn Sắp ra mắt và chưa chọn được. Dùng AI nâng cao ở trên.

## Nhóm CNV Product

### Data Hub

Ghi, cập nhật hoặc đọc dữ liệu trong bảng Data Hub của bạn. Node này có 5 thao tác:

| Thao tác | Làm gì |
| --- | --- |
| Thêm bản ghi | Thêm một dòng mới vào bảng |
| Cập nhật bản ghi | Sửa dòng đã tồn tại |
| Xoá bản ghi | Xoá dòng không còn cần |
| Tìm và đọc dữ liệu | Đọc một dòng theo điều kiện lọc |
| Tìm nhiều bản ghi | Đọc nhiều dòng theo điều kiện lọc |
Hai thao tác Tìm sinh ra dữ liệu mới , nên các node sau tham chiếu được - xem [Tham chiếu dữ liệu](/chien-dich/tham-chieu-du-lieu).
Dùng cho: lưu lại lịch sử chiến dịch đã chạy cho từng khách, tích luỹ số liệu để báo cáo, tạo bảng trung gian phục vụ nghiệp vụ riêng.
Dùng Data Hub để tránh gửi trùng
Một cách hay: sau khi gửi tin cho khách, ghi một dòng vào bảng Data Hub. Ở các chiến dịch sau, thêm node Điều kiện kiểm tra bảng này để không gửi lại cho người đã nhận.

### Gamification

Thao tác với hệ thống game hoá: cộng lượt chơi, ghi nhận kết quả, trao thưởng.
Dùng cho: tặng lượt chơi khi khách mua hàng, thưởng thêm lượt khi khách chia sẻ, tự động trao quà khi trúng thưởng.

## Nhóm Core data - thao tác trên dữ liệu gốc

### Khách hàng

Cập nhật hồ sơ khách hàng: sửa trường thông tin, đổi hạng, gắn nhãn.
Dùng cho: ghi nhận trạng thái sau khi chăm sóc, cập nhật nguồn khách, nâng hạng thủ công theo điều kiện riêng.

### Ưu đãi

Phát voucher/ưu đãi cho khách hàng.
Dùng cho: tặng voucher chào mừng, ưu đãi sinh nhật, quà tri ân theo hạng, mã giảm giá khuyến khích mua lại.
Node này sinh ra mã voucher - hãy đặt nó trước node gửi tin, rồi trỏ biến mã voucher trong tin nhắn tới node này. Xem [ví dụ chi tiết](/chien-dich/tham-chieu-du-lieu#vi-du-thuc-te-gui-voucher-rieng-cho-tung-khach).

### Đơn hàng

Tạo hoặc cập nhật đơn hàng.
Dùng cho: tạo đơn tự động từ dữ liệu bên ngoài, cập nhật trạng thái đơn theo quy trình riêng.

### Sản phẩm

Thao tác với dữ liệu sản phẩm.
Dùng cho: cập nhật thông tin sản phẩm từ nguồn bên ngoài, điều chỉnh dữ liệu hàng loạt.

## Bảng chọn nhanh theo mục đích

| Tôi muốn… | Dùng hành động |
| --- | --- |
| Gửi tin chăm sóc qua Zalo | Zalo OA → Gửi tin nhắn Follow OA |
| Gửi tin xác nhận đơn, mã OTP | Zalo OA → Gửi ZBS Template |
| Bot trả lời khách trong Messenger của Fanpage | Facebook → Gửi tin Messenger |
| Hỏi số điện thoại khách Facebook và lưu vào hồ sơ | Facebook → Hỏi và chờ trả lời |
| Trả lời, thích, ẩn bình luận hoặc nhắn riêng người bình luận | Facebook → bốn hành động bình luận |
| Gửi thông báo trình duyệt cho khách trên website, kể cả khách ẩn danh | [Web Push](/chien-dich/hanh-dong-gui-web-push) |
| Chờ một khoảng rồi làm tiếp | Trì hoãn |
| Tặng voucher | Ưu đãi |
| Cộng điểm, đổi hạng | Khách hàng (cập nhật) |
| Tặng lượt chơi game | Gamification |
| Lưu lại lịch sử để dùng sau | Data Hub |
| Đẩy dữ liệu sang phần mềm khác | HTTP |
| Tính toán, định dạng dữ liệu | Javascript Mapping hoặc Cài đặt giá trị biến |
| Xử lý từng dòng trong một danh sách | Vòng lặp + Cập nhật giá trị biến |
| Đếm số khách đi qua một nhánh | Đếm |
| Dừng chiến dịch khi đã đủ số quà | Tạm dừng chiến dịch (hoặc Kết thúc chiến dịch) |
| Gửi thông báo đẩy trong Loyalty App | Gửi thông báo mobile app |
| Tạo chữ ký MD5 để gọi API đối tác | Mã hoá dữ liệu |
| Đọc dữ liệu từ ảnh, viết nội dung hay phân loại bằng AI | [AI nâng cao](/chien-dich/hanh-dong-ai-nang-cao) |
| Đồng bộ khách sang Sapo/KiotViet/Haravan | Không dùng node - cấu hình ở [Kết nối & Đồng bộ](/data-hub/ket-noi-dong-bo) |

## Nguyên tắc sắp xếp thứ tự node

## Bước tiếp theo

[10 ví dụ use case thực tế](/chien-dich/use-case).
