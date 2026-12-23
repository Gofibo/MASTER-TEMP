---
title: "Tracking - Web Push"
source_url: https://docs.cnvcdp.com/khach-hang/tracking-web-push
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Tracking - Web Push

# Tracking - Web Push

## Tính năng này để làm gì

Gửi thông báo trình duyệt tới khách đã vào website của shop và đồng ý nhận: thông báo hiện ở góc màn hình máy tính hoặc trên thanh thông báo của điện thoại, kể cả khi khách đã đóng website. Không cần khách để lại số điện thoại hay email, nên Web Push chạm được cả khách ẩn danh mà Zalo hay SMS không chạm được.
Đường dẫn: Data Hub → Tracking → Website → bấm tên website → tab Web Push
Điều kiện

- Cửa hàng ở gói Priority trở lên, như mọi tính năng [Tracking](/khach-hang/tracking).

- Website đã nhúng mã Tracking (xem [Code tích hợp](/khach-hang/tracking-code-tich-hop)). Website ghim phiên bản SDK cần cập nhật lên từ `0.3.0-beta.22`; mã nhúng chuẩn đã đủ.

- Website chạy https , và shop (hoặc người làm web) đưa được một file lên đúng tên miền của website. Xem [Đưa file nhận thông báo lên website](#dat-file-service-worker).

- Nhân viên cần quyền Web Push (xem [Phân quyền](#phan-quyen) bên dưới). Chủ cửa hàng luôn dùng được.

iPhone chỉ nhận khi khách thêm website vào Màn hình chính
Safari trên iPhone và iPad chỉ cho website nhận thông báo khi khách đã bấm Chia sẻ → Thêm vào Màn hình chính và mở website từ biểu tượng đó. Khách chỉ mở website trong Safari thì không nhận được. Đây là giới hạn của Apple, shop không xử lý được từ phía CDP: Web Push phù hợp nhất với khách dùng máy tính và điện thoại Android.

## Bật Web Push cho một website

Web Push bật riêng cho từng website trong Tracking. Mở trang website, chọn tab Web Push . Tab có hai mặt:

- Website chưa bật Web Push : tab là một thẻ Web Push gồm 3 việc theo đúng thứ tự phải làm. Cột trái ghi số việc đã xong và hai giới hạn cần biết trước khi bắt đầu.

- Website đã bật : tab hiện trạng thái Web Push, lối sang Automation, Gửi thử và Cấu hình (xem [Khi Web Push đang chạy](#dang-chay)).

### Ba việc để bắt đầu

Mỗi lúc mở một việc, tab tự mở việc đầu tiên chưa xong. Bấm tên việc để mở hoặc thu gọn.

- Gắn mã SDK lên website Lời mời nhận thông báo do SDK Tracking hiện trên website, nên website phải gửi được sự kiện về CNV trước. Việc này xong ( Đã nhận sự kiện ) khi website đã nhúng mã. Chưa nhúng thì bấm Lấy mã nhúng : màn Cài đặt SDK mở ở bước nhúng mã, xong (hoặc bấm Làm sau ) thì về lại tab Web Push.

- Đưa file nhận thông báo lên website File giúp khách vẫn nhận thông báo khi đã đóng website, và phải nằm trên chính tên miền của website. Làm theo ba bước Lấy file · Đưa file lên · Kiểm tra ngay trong việc này, xem [bên dưới](#dat-file-service-worker). Xong khi ít nhất một tên miền Đạt .

- Bật Web Push Nút Bật Web Push chỉ bấm được khi hai việc trên đã xong. Bật là website bắt đầu mời khách ngay, bằng lời mời mặc định: lời mời của website , ở giữa trên , hiện sau 10 giây , khách bấm Để sau thì mời lại sau 7 ngày; giờ im lặng 21:00 – 08:00. Chỉnh lời mời và giới hạn gửi sau khi bật.

Website bắt đầu mời khách thì tab chuyển sang mặt đang chạy. Website đang tạm dừng thì bật xong vẫn chưa mời khách: việc 3 ghi rõ lý do, Web Push chạy khi website hoạt động lại.

[Image: Tab Web Push của website chưa bật: thẻ Web Push với ba việc, việc Đưa file nhận thông báo lên website đang mở]
Ba việc để bắt đầu. (1) Tab Web Push của website. (2) Hai giới hạn cần biết trước: nền tảng chưa dùng được và khách dùng iPhone, iPad. (3) Việc 1 đã xong: website đã gửi sự kiện. (4) Dòng tình trạng: tên miền nào còn thiếu file. (5) Lấy file. (6) Đưa file lên đúng địa chỉ còn thiếu. (7) Kiểm tra và kết quả từng tên miền, tên miền lỗi đứng đầu. (8) Việc 3 Bật Web Push. Ảnh chụp với dữ liệu minh hoạ.

### Khi Web Push đang chạy

| Thẻ | Dùng để |
| --- | --- |
| Web Push | Trạng thái, công tắc bật/tắt và một câu nói website đang mời khách trên tên miền nào, hoặc đang thiếu gì kèm nút làm tiếp (Lấy mã nhúng, Đưa file lên) |
| Gửi thông báo cho khách bằng Automation | Nút Mở Automation mở danh sách chiến dịch lọc sẵn hành động Gửi Web Push. Mỗi thiết bị nhận tốn 1 Token |
| Gửi thử | Nhận thử thông báo trên máy của bạn, xem [Gửi thử](#gui-thu) |
| Cấu hình | Ba dòng tóm tắt Lời mời, Giới hạn gửi, File nhận thông báo. Bấm Sửa ở một dòng thì form mở ngay dưới dòng đó (mỗi lúc một dòng), bấm Thu gọn để đóng |
Trạng thái ở cạnh tên thẻ Web Push:

| Trạng thái | Nghĩa là |
| --- | --- |
| Đang tắt | Công tắc đang tắt. Website không mời khách |
| Đã bật, website tạm dừng | Website đang tạm dừng trong Tracking. Web Push chạy lại khi website hoạt động lại |
| Đã bật, chờ SDK | Website chưa gửi sự kiện nào về CNV nên chưa hiện được lời mời. Bấm Lấy mã nhúng |
| Đã bật, chờ đưa file lên | Chưa tên miền nào của website có file nhận thông báo. Bấm Đưa file lên |
| Đang mời khách | Đủ điều kiện và website đang mời khách nhận thông báo. Website khai nhiều tên miền mà còn tên miền thiếu file thì câu dưới tên thẻ nói rõ tên miền đó |

[Image: Tab Web Push khi đang chạy: thẻ Web Push, lối sang Automation, Gửi thử và Cấu hình]
Khi Web Push đang chạy. (1) Trạng thái và công tắc. (2) Website đang mời khách trên tên miền nào, tên miền nào còn thiếu file. (3) Lối sang Automation để gửi cho khách. (4) Gửi thử . (5) Cấu hình : mỗi dòng một phần, bấm Sửa để chỉnh. Ảnh chụp với dữ liệu minh hoạ.
- Công tắc có hiệu lực ngay , không qua Lưu. Tắt thì hộp hỏi lại: website ngừng mời khách, và bước Gửi Web Push trong Automation không gửi được tới khách của website này cho tới khi bật lại.

- Lời mời và Giới hạn gửi sửa xong phải bấm Lưu ở thanh dưới cùng (hoặc Huỷ thay đổi ). Dòng nào có thay đổi chưa lưu thì gắn nhãn Chưa lưu , thu gọn lại vẫn thấy giá trị mới ở dòng tóm tắt. Thay đổi đã lưu áp dụng trên website sau vài phút.

- File nhận thông báo không qua nút Lưu: đường dẫn file được áp ngay khi Kiểm tra đạt.

## Đưa file nhận thông báo lên website

Trình duyệt chỉ cho website nhận thông báo khi có một file nhỏ (service worker) nằm trên chính tên miền của website , nên CNV không đặt thay shop được. File chỉ có một dòng , không cần sửa và không phải tải lại mỗi khi CNV cập nhật.
Khối này nằm ở việc 2 khi mới cài, và ở dòng File nhận thông báo của thẻ Cấu hình khi đã bật.

- Lấy file Bấm Tải cnv-push-sw.js , hoặc Sao chép nội dung rồi tự tạo file có tên đó. Một file dùng chung cho mọi tên miền của website. Luôn lấy file từ màn hình này, đừng chép từ nơi khác.

- Đưa file lên Bước này ghi sẵn địa chỉ đầy đủ mà file phải mở được, mỗi tên miền một ô kèm nút chép. Còn tên miền thiếu file thì tên bước nêu đúng tên miền đó (ví dụ Đưa file lên shop.vn ). Mặc định file nằm ở thư mục gốc, mở được tại `https://shop.vn/cnv-push-sw.js`. Cách làm theo từng nền tảng ở [Hướng dẫn theo nền tảng](#huong-dan-nen-tang).

- Kiểm tra Đưa file lên xong thì bấm Kiểm tra (từng kiểm rồi thì là Kiểm tra lại ). CNV tải file trên từng tên miền mà website đã khai. Kết quả hiện ngay dưới nút: tên miền lỗi đứng đầu kèm lý do, rồi tới tên miền Đạt , mỗi dòng có giờ kiểm tra.

- Nút màu xanh là việc nên làm tiếp: chưa lấy file thì Tải , đã lấy file hoặc từng kiểm thì Kiểm tra . Mọi tên miền đã đạt thì không còn nút nào nổi bật.

- Đã kiểm mà còn tên miền thiếu file thì đầu khối có dòng tình trạng, ví dụ 1/2 tên miền đã có file. Còn shop.vn — khách vào tên miền này chưa được mời nhận thông báo. Website khai nhiều tên miền thì chỉ những tên miền đạt mới mời khách.

- Muốn đặt file ở thư mục khác (ví dụ `/static/cnv-push-sw.js`), bấm Đổi đường dẫn và điền đường dẫn mới (bắt đầu bằng `/`, kết thúc bằng `.js`), đưa file lên đúng chỗ rồi bấm Kiểm tra . Đường dẫn mới chỉ được dùng khi Kiểm tra đạt ; chưa đạt thì website vẫn dùng đường dẫn cũ.

- Website chưa khai tên miền thì khối báo Website chưa có tên miền kèm nút Thêm tên miền (mở hộp sửa website).

Đặt xong, bạn tự kiểm bằng cách mở địa chỉ file bằng trình duyệt: thấy đúng một dòng `importScripts(...)` là được. File không ảnh hưởng service worker sẵn có của website (ví dụ website PWA): Web Push dùng một phạm vi riêng.
Website phải cho phép tải file và kết nối tới Google
Website có chính sách bảo mật nội dung (CSP) chặt cần cho phép: `cdn.jsdelivr.net` ở `script-src` (tải mã Web Push), và `fcmregistrations.googleapis.com`, `firebaseinstallations.googleapis.com` ở `connect-src` (đăng ký nhận thông báo với Google). Không biết website có CSP hay không thì nhờ người làm web kiểm tra.

### Hướng dẫn theo nền tảng

Bấm Hướng dẫn theo nền tảng ở bước Đưa file lên để mở. Có bốn lựa chọn, chỉ là hướng dẫn bằng chữ, chọn lựa chọn nào cũng không lưu vào cấu hình.

| Nền tảng | Làm gì |
| --- | --- |
| Prompt AI (mở sẵn, đứng đầu) | Website chạy qua nhiều lớp (Nginx, Cloudflare, Docker, CDN…) thì mỗi nơi đặt file một kiểu. Bấm Sao chép lời nhắc, dán vào ChatGPT, Claude hoặc Gemini để nhận hướng dẫn đúng với cách website đang chạy. Lời nhắc đã điền sẵn tên miền, địa chỉ đầy đủ của file và nội dung file |
| WordPress | Mở trình quản lý file của hosting (cPanel → File Manager) hoặc kết nối FTP/SFTP, vào thư mục cài WordPress (thư mục có wp-config.php, thường là public_html) rồi tải file lên. Thư viện Media của WordPress không nhận file .js nên không dùng được. Không vào được hosting thì cài plugin quản lý file (như WP File Manager), tải file vào đúng thư mục, xong có thể gỡ plugin. Có dùng plugin cache hoặc CDN (WP Rocket, LiteSpeed Cache, Cloudflare…) thì xoá cache trước khi Kiểm tra |
| Hosting | Vào cPanel hoặc DirectAdmin → File Manager (hoặc FTP/SFTP), mở thư mục gốc của tên miền (nơi có index.html hoặc index.php, thường là public_html, www hoặc htdocs) rồi tải file lên. Máy chủ tự quản (Nginx, Apache) thì chép file vào thư mục web gốc, bảo đảm file .js trả về kiểu application/javascript và không bị chuyển hướng |
| Tự code | Chép file vào thư mục file tĩnh được phục vụ ở gốc tên miền: public/ với Next.js, Nuxt, Vite (React, Vue), Create React App; Angular dùng public/ (bản 17 trở lên) hoặc khai thêm vào assets trong angular.json. Build và deploy lại như mọi lần. Website một trang (SPA) chuyển mọi đường dẫn về index.html thì phải để file tĩnh được trả trước, nếu không CNV báo website trả file không phải JavaScript |
Website trên Haravan, Sapo, Shopify, Wix… chưa dùng được Web Push: các nền tảng này chưa cho đưa file lên tên miền của shop (file tải vào giao diện nằm trên tên miền CDN của nền tảng nên trình duyệt không chấp nhận). Tab ghi giới hạn này ở cột trái thẻ Web Push.

[Image: Bước Đưa file lên với Hướng dẫn theo nền tảng và ô Đổi đường dẫn đang mở]
Đưa file lên. (1) Địa chỉ đầy đủ file phải mở được, kèm nút chép. (2) Dải chọn nền tảng, Prompt AI đứng đầu và mở sẵn. (3) Sao chép lời nhắc để dán vào công cụ AI. (4) Ô Đường dẫn file , mở bằng Đổi đường dẫn . Ảnh chụp với tên miền minh hoạ.

### Khi Kiểm tra báo chưa đạt

Mỗi tên miền hiện biểu tượng đạt hoặc chưa đạt, địa chỉ đầy đủ của file, kết quả và giờ kiểm tra. Lý do chưa đạt:

| Thông báo | Cách xử lý |
| --- | --- |
| Website phải chạy https… | Chuyển website sang https. Trình duyệt không cho nhận thông báo trên http |
| Chưa thấy file (HTTP …) | File chưa có hoặc đặt sai chỗ. Kiểm tra file mở được đúng địa chỉ ghi ở bước Đưa file lên |
| Địa chỉ file bị chuyển hướng sang trang khác | Trình duyệt không nhận file bị chuyển hướng. Tắt chuyển hướng cho địa chỉ này, hoặc đặt file ở đúng địa chỉ cuối cùng rồi Đổi đường dẫn |
| Website trả file không phải JavaScript | Tên file phải có đuôi .js; kiểm tra cấu hình hosting, và website SPA đang trả index.html cho mọi đường dẫn |
| File không có dòng importScripts của CNV | Dùng đúng file ở bước Lấy file, không sửa nội dung |
| File quá lớn | Có vẻ không phải file của CNV; lấy lại file ở bước Lấy file |
| Không tìm thấy tên miền / Không kết nối được / Phản hồi quá chậm | Kiểm tra lại tên miền đã khai cho website, và website đang truy cập được. Thử lại sau ít phút |
| Tên miền trỏ về địa chỉ nội bộ | CNV không kiểm tra được website trong mạng nội bộ; dùng tên miền công khai |
Đạt rồi vẫn phải giữ file
Gỡ file, đổi đường dẫn hoặc làm file bị chuyển hướng sau khi đã có khách đăng ký thì trình duyệt không cập nhật được service worker, khách có thể ngừng nhận thông báo. Mỗi lần đổi hosting, đổi cấu hình cache hoặc chuyển hướng của website, bấm Kiểm tra lại .

## Lời mời: xin quyền nhận thông báo

Trình duyệt luôn phải hỏi khách "Cho phép website hiển thị thông báo?" trước khi website gửi được thông báo đầu tiên. Dòng Lời mời của thẻ Cấu hình chọn cách hỏi và lúc hỏi . Website mới bật dùng lời mời mặc định; bấm Sửa ở dòng Lời mời để chỉnh, xong bấm Lưu .

### Cách xin quyền

| Cách | Khách thấy | Nên dùng khi |
| --- | --- | --- |
| Lời mời của website (khuyên dùng) | Một thẻ nhỏ trên website với chữ do shop viết. Khách bấm nút đồng ý thì trình duyệt mới hỏi. Bấm Để sau thì website được mời lại sau, không mất cơ hội | Hầu hết các trường hợp: tỉ lệ đồng ý cao hơn và không làm phiền khách chưa sẵn sàng |
| Hộp của trình duyệt | Hộp xin quyền của trình duyệt hiện thẳng, giao diện do trình duyệt vẽ, shop không đổi được chữ hay vị trí | Website đã có sẵn nút riêng như "Nhận thông báo" gọi bằng code |
Hỏi thẳng bằng hộp của trình duyệt: chặn một lần là mất
Khách bấm Chặn thì website không bao giờ được hỏi lại; khách phải tự bật trong cài đặt trình duyệt. Chrome còn có thể chuyển sang kiểu hỏi im lặng khi nhiều khách từ chối, làm tỉ lệ đồng ý giảm mạnh. Trình duyệt chỉ cho hỏi ngay sau thao tác của khách, nên với hai kiểu Sau vài giây và Sau số trang , hộp hiện ở lần khách bấm hoặc gõ phím đầu tiên sau thời điểm đã chọn.

### Chữ trên lời mời

Chỉ có khi chọn Lời mời của website . Bên phải form là ô xem thử (khung trình duyệt giả lập), gõ tới đâu lời mời đổi tới đó; lời mời thật theo màu chủ đạo của website.

| Ô | Quy định |
| --- | --- |
| Tiêu đề (bắt buộc) | Tối đa 60 ký tự. Mặc định: "Nhận ưu đãi mới nhất?" |
| Nội dung | Tối đa 120 ký tự. Mặc định: "Bật thông báo để không bỏ lỡ khuyến mãi." |
| Nút đồng ý, Nút để sau (bắt buộc) | Tối đa 20 ký tự mỗi nút. Mặc định "Đồng ý" và "Để sau" |
| Vị trí | Giữa trên, Góc dưới trái hoặc Góc dưới phải |

### Lúc hỏi

Nhóm Hiện khi chọn một trong bốn kiểu; ô cấu hình của kiểu đang chọn hiện ngay dưới kiểu đó:

| Kiểu | Hỏi khi | Cấu hình |
| --- | --- | --- |
| Sau vài giây (mặc định) | Khách vào trang được vài giây | 0 đến 300 giây, mặc định 10 (0 = ngay khi vào trang) |
| Sau số trang | Khách đã xem đủ số trang trong một lượt truy cập | 1 đến 20 trang |
| Khi bấm nút | Khách bấm một nút đã có [click rule](/khach-hang/tracking-button) | Chọn click rule trong danh sách. Website chưa có click rule nào thì tạo ở tab Button tracking |
| Tự gọi bằng code | Website tự quyết định, gọi cnvTrack.push.prompt() từ code | Không có tham số |
Khách bấm "Để sau" thì mời lại sau bao nhiêu ngày: 1 đến 90 ngày, mặc định 7. Mỗi lượt tải trang chỉ hỏi tối đa một lần.

[Image: Dòng Lời mời của thẻ Cấu hình đang mở, với ô xem thử lời mời]
Lời mời. (1) Cách xin quyền : lời mời của website hoặc hộp của trình duyệt. (2) Chữ và vị trí của lời mời. (3) Hiện khi : lúc hỏi và cấu hình của kiểu đang chọn. (4) Số ngày mời lại sau khi khách bấm Để sau . (5) Ô xem thử lời mời. Ảnh chụp với dữ liệu minh hoạ. Khách đồng ý thì thiết bị đó (trình duyệt trên máy đó) được đăng ký với website, kể cả khi khách chưa đăng nhập. Khi khách sau đó đăng nhập hoặc để lại email, số điện thoại ([identify](/khach-hang/tracking-code-tich-hop#identify)), các thiết bị của khách được gắn vào hồ sơ để chiến dịch gửi đúng theo khách hàng.

## Giới hạn gửi và cách tính phí

Để khách không bị làm phiền, CNV áp hai giới hạn cho mọi lần gửi. Bạn thấy cả hai ở dòng Giới hạn gửi của thẻ Cấu hình (bấm Sửa để chỉnh giờ im lặng, xong bấm Lưu ).

| Giới hạn | Mặc định | Chỉnh được | Khi chạm giới hạn |
| --- | --- | --- | --- |
| Giờ im lặng | Bật, từ 21:00 đến 08:00 (giờ Việt Nam) | Đổi khung giờ, hoặc bỏ tick để gửi bất kỳ giờ nào | Lần gửi rơi vào khung này được hoãn tới hết giờ im lặng rồi mới gửi |
| Thời hạn thông báo | 24 giờ | Chưa chỉnh được trên giao diện | Máy khách tắt hoặc mất mạng quá thời hạn thì Google bỏ thông báo, khách không thấy |
Phí không phụ thuộc hai giới hạn này: xem [Phí tính thế nào](#tinh-phi).

- Khung giờ im lặng qua nửa đêm khai bằng giờ bắt đầu lớn hơn giờ kết thúc (21:00 – 08:00). Giờ bắt đầu và giờ kết thúc phải khác nhau.

- CNV không giới hạn số thông báo mỗi ngày của một thiết bị: nhiều chiến dịch cùng gửi thì khách nhận từng ấy thông báo. Hãy tự cân nhắc tần suất khi thiết kế chiến dịch để khách không bị làm phiền.

- Giới hạn lưu xong áp dụng cho các lần gửi sau đó.

- Ở hành động [Gửi Web Push](/chien-dich/hanh-dong-gui-web-push), nút Ước tính số thiết bị cho biết trước số thiết bị sẽ nhận và cảnh báo khi lượt chạy rơi vào giờ im lặng.

[Image: Dòng Giới hạn gửi của thẻ Cấu hình đang mở, với giờ im lặng và thời hạn thông báo]
Giới hạn gửi. (1) Giờ im lặng : ô tick và khung giờ, bỏ tick là không hoãn. (2) Thời hạn thông báo : cố định 24 giờ. Ảnh chụp với dữ liệu minh hoạ.

### Phí tính thế nào

- Web Push tính Token, không tính credit. Mỗi thông báo gửi đi (mỗi thiết bị) trừ 1 Token : gửi cho 200 thiết bị tốn 200 Token. Bước không gửi được (không có thiết bị nào, cấu hình chưa đúng) không tốn Token.

- Token chốt ngay khi lần gửi được xếp hàng, nên thiết bị lỗi, không còn hợp lệ (khách đã xoá quyền hay dữ liệu trình duyệt) hoặc máy tắt quá thời hạn thông báo sau đó vẫn tính.

- Mọi lần Gửi thử không tốn Token.

- Hết Token thì chiến dịch tự dừng, nên kiểm tra số Token còn lại trước khi chạy cho tệp lớn. Xem thêm [Credit, Token & AI Credit](/bat-dau/credit-token) và [Hành động Gửi Web Push](/chien-dich/hanh-dong-gui-web-push#token).

## Gửi thử tới thiết bị của bạn

Trước khi gửi cho khách, nhận thử một thông báo ngay trên điện thoại hoặc máy của chính bạn. Thẻ Gửi thử dùng được khi website ở trạng thái Đang mời khách . Nhân viên cần quyền cập nhật Web Push để thêm thiết bị và gửi (xem [Phân quyền](#phan-quyen)).

- Thêm thiết bị Bấm Thêm thiết bị : thẻ hiện ngay link thử và mã QR. Quét mã bằng điện thoại, hoặc bấm Mở link / Sao chép link để mở trên trình duyệt khác. Website mở ra, lời mời hiện ngay (không theo lịch hỏi bình thường): bạn bấm Cho phép . Link có hiệu lực 15 phút , thẻ đếm ngược thời gian còn lại; hết hạn thì bấm Thêm thiết bị lần nữa. Website có nhiều tên miền đã có file thì chọn tên miền của link thử trước khi bấm. Website đang xin quyền bằng hộp của trình duyệt thì chạm vào trang một lần để hộp hiện ra.

- Thấy thiết bị trong danh sách Danh sách Thiết bị thử tự làm mới vài giây một lần, thiết bị hiện ra ngay khi đăng ký xong (tối đa 10 thiết bị, mới nhất ở trên). Bấm biểu tượng thùng rác ở một dòng để bỏ thiết bị khỏi danh sách thử ; thiết bị đó vẫn nhận Web Push bình thường như một khách, muốn thử lại thì mở lại link thử trên thiết bị đó.

- Gửi Dòng Nội dung thử ghi tiêu đề sẽ gửi, mặc định dùng nội dung mẫu. Muốn đổi thì bấm Sửa và điền Tiêu đề (tối đa 60 ký tự), Nội dung (tối đa 120) và Link khi bấm vào thông báo (bắt buộc, thuộc một tên miền của website). Bấm Gửi thử : thông báo hiện sau vài giây trên các thiết bị thử của bạn. Chưa có thiết bị thử thì nút bị khoá.

[Image: Thẻ Gửi thử với thiết bị thử, mã QR của link thử và form soạn nội dung thử]
Gửi thử. (1) Danh sách thiết bị thử của bạn; thùng rác để bỏ thiết bị. (2) Link thử và mã QR sau khi bấm Thêm thiết bị , kèm thời gian còn hiệu lực. (3) Nội dung thử, mở bằng Sửa . (4) Nút Gửi thử . Ảnh chụp với dữ liệu minh hoạ. Gửi thử khác gì gửi thật

- Không tốn Token , và bỏ qua giờ im lặng. Thông báo thử có thời hạn 1 giờ.

- Chỉ tới thiết bị thử của chính người gửi . Mỗi người có danh sách riêng, đồng nghiệp không nhận thông báo thử của bạn và không thấy thiết bị của bạn.

- Dùng cấu hình đã lưu . Sửa lời mời hay giới hạn mà chưa Lưu thì lần thử vẫn theo bản cũ.

Máy Mac không hiện thông báo thử
Hệ thống báo đã gửi mà Mac không hiện gì thường do macOS có hai lớp quyền : quyền của website trong trình duyệt và quyền thông báo của chính ứng dụng trình duyệt (Chrome, Edge, Firefox, Safari). Mở Cài đặt hệ thống → Thông báo , chọn trình duyệt đang dùng và bật Cho phép thông báo . Tắt chế độ Focus (Không làm phiền), đóng Trung tâm thông báo nếu đang mở, và để trình duyệt đang chạy khi gửi.

## Gửi thông báo cho khách

Gửi Web Push cho khách là một hành động trong chiến dịch [Automation](/chien-dich/tong-quan), mỗi lượt chạy gửi cho một khách. Bấm Mở Automation ở tab Web Push để xem các chiến dịch đang dùng hành động Gửi Web Push . Muốn gửi theo hành vi trên website (gồm cả khách ẩn danh), dùng trigger Khách trên website của ứng dụng Tracking để chọn khách, rồi node gửi cho từng khách theo ID khách truy cập. Hướng dẫn đầy đủ ở [Hành động Gửi Web Push](/chien-dich/hanh-dong-gui-web-push).

## Khi khách muốn tắt thông báo

Khách rút lại đồng ý được bằng ba cách:

- Nút trên thông báo: thông báo của CNV có nút Tắt thông báo . Khách bấm là thiết bị đó ngừng nhận ngay và hiện một thông báo ngắn xác nhận. Một số trình duyệt (như một số bản Safari) không hiện nút trên thông báo.

- Nút trên website: website tự đặt một nút gọi `cnvTrack.push.unsubscribe()`.

- Cài đặt của trình duyệt: khách tắt quyền thông báo của website. Lần gửi sau, thiết bị đó rơi khỏi danh sách.

## Phân quyền

Cấp ở Cài đặt → Vai trò (xem [Phân quyền](/cai-dat/phan-quyen)), nhóm Tracking , dòng Web Push :

| Quyền | Cho phép |
| --- | --- |
| Xem cấu hình Web Push | Thấy tab Web Push của website và xem cấu hình |
| Bật và cấu hình Web Push | Bật, tắt, kiểm tra và đổi đường dẫn file, sửa lời mời và giới hạn gửi, thêm thiết bị thử và gửi thử |
Chủ cửa hàng luôn có đủ hai quyền. Người chỉ có quyền xem thấy cấu hình nhưng nút Bật Web Push , nút Kiểm tra và công tắc bị khoá, không có thanh Lưu . Quyền tạo và sửa chiến dịch có hành động Gửi Web Push theo vai trò Automation như các hành động khác.

## Giới hạn hiện tại

- Cần đưa được file lên tên miền của website. Website trên Haravan, Sapo, Shopify, LadiPage, Wix… chưa dùng được.

- iPhone chỉ nhận khi khách đã thêm website vào Màn hình chính (xem phần đầu trang).

- Thông báo luôn mở website ở tab mới khi khách bấm.

- Link trong thông báo phải thuộc tên miền của website. Hệ thống tự gắn `utm_source=cnv_push` và `utm_medium=web_push` để nhận ra lượt khách vào từ thông báo (link đã có `utm_source` thì giữ nguyên).

- Chưa có màn báo cáo riêng cho Web Push (số thiết bị đang nhận, tỉ lệ đồng ý, số lượt bấm). Kết quả từng lượt chạy xem ở báo cáo của chiến dịch Automation.

- Gửi tới nhóm khách theo segment của CDP và gửi cho khách ẩn danh theo hành vi tự động (ví dụ bấm "Thêm vào giỏ" mà không tới trang cảm ơn) chưa có. Gửi theo hành vi ẩn danh hiện làm được ở chiến dịch chạy một lần hoặc định kỳ.

- Nội dung thông báo gồm tiêu đề (tối đa 60 ký tự), nội dung (tối đa 120), ảnh nhỏ, ảnh lớn và một link; chưa có nút hành động tuỳ chỉnh.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
| --- | --- | --- |
| Không thấy tab Web Push ở trang website | Cửa hàng chưa ở gói Priority, hoặc tài khoản thiếu quyền Web Push | Nâng gói ở Cài đặt → Gói & thanh toán, hoặc nhờ quản trị cấp quyền |
| Nút Bật Web Push bị khoá | Chưa xong việc 1 (website chưa gửi sự kiện) hoặc việc 2 (chưa tên miền nào có file), hoặc chỉ có quyền xem | Làm hai việc trên tới khi có dấu tích xanh, hoặc nhờ quản trị cấp quyền |
| Trạng thái mãi là Đã bật, chờ đưa file lên | Chưa tên miền nào đạt kiểm tra file | Mở dòng File nhận thông báo, làm theo lý do từng tên miền rồi bấm Kiểm tra lại |
| Trạng thái là Đã bật, chờ SDK | Website chưa gửi sự kiện nào về CNV | Bấm Lấy mã nhúng, nhúng mã vào website rồi mở website một lần |
| Kiểm tra báo đạt nhưng website không hiện lời mời | Thay đổi chưa áp dụng (vài phút); trang đang mở là tên miền chưa đạt; khách đã bấm Chặn từ trước; website chưa nhúng SDK từ 0.3.0-beta.22 trở lên; CSP chặn | Đợi vài phút, mở thử trên cửa sổ ẩn danh. Kiểm tra lại [CSP](#dat-file-service-worker) |
| Sửa lời mời mà website vẫn hiện bản cũ | Chưa bấm Lưu (dòng Lời mời còn nhãn Chưa lưu) | Bấm Lưu ở thanh dưới cùng rồi đợi vài phút |
| Khách đã đồng ý nhưng không thấy thông báo | Khách tắt thông báo của trình duyệt hoặc của hệ điều hành, hoặc iPhone chưa thêm website vào Màn hình chính, hoặc máy đang tắt quá thời hạn 24 giờ | Dùng Gửi thử để kiểm tra trên thiết bị của bạn; với khách thật, xem lại phần [Giới hạn hiện tại](#gioi-han-hien-tai) |
| Máy Mac không hiện thông báo dù hệ thống báo đã gửi | macOS cần quyền ở hai lớp: quyền của website trong trình duyệt và quyền thông báo của chính ứng dụng trình duyệt; hoặc đang bật Focus (Không làm phiền), Trung tâm thông báo đang mở, hoặc trình duyệt đang đóng | Mở Cài đặt hệ thống → Thông báo, chọn trình duyệt (Chrome, Edge, Firefox, Safari) rồi bật Cho phép thông báo. Tắt Focus, mở trình duyệt rồi Gửi thử lại |
| Thẻ Gửi thử chỉ ghi "Gửi thử được khi website đang mời khách" | Web Push chưa ở trạng thái Đang mời khách | Xem trạng thái ở thẻ Web Push và làm theo nút đi kèm |
| Mở link thử mà không hiện lời mời | Link hết 15 phút; mở bằng tên miền khác tên miền chọn; trình duyệt đã chặn thông báo cho website; website chưa có SDK từ 0.3.0-beta.22 | Bấm Thêm thiết bị để có link mới, kiểm tra cài đặt thông báo của trình duyệt cho website |
| Chiến dịch có bước Gửi Web Push báo thất bại | Khách chưa đồng ý nhận thông báo trên website | Bình thường, đó là kết quả để chiến dịch rẽ sang kênh khác. Xem [Hành động Gửi Web Push](/chien-dich/hanh-dong-gui-web-push#ket-qua-cua-buoc) |
| Thông báo gửi chậm tới sáng | Lần gửi rơi vào giờ im lặng (mặc định 21:00 – 08:00) | Đổi hoặc bỏ tick giờ im lặng ở dòng Giới hạn gửi, hoặc chấp nhận gửi sau giờ im lặng |
Thông báo cho khách về việc nhận thông báo
Khách đồng ý nhận qua hộp xin quyền của trình duyệt, nhưng chính sách quyền riêng tư của website vẫn nên ghi rõ website gửi thông báo trình duyệt và cách khách tắt. Lời mời nên nói rõ khách sẽ nhận loại thông báo gì (ưu đãi, đơn hàng…).

## Bước tiếp theo

- [Hành động Gửi Web Push](/chien-dich/hanh-dong-gui-web-push)

- [Tracking](/khach-hang/tracking)

- [Tracking - Code tích hợp](/khach-hang/tracking-code-tich-hop)

- [Tracking - Button tracking](/khach-hang/tracking-button)

- [Credit, Token & AI Credit](/bat-dau/credit-token)

- [Phân quyền](/cai-dat/phan-quyen)
