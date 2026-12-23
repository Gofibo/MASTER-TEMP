---
title: "Tracking"
source_url: https://docs.cnvcdp.com/khach-hang/tracking
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Tracking

# Tracking

## Tính năng này để làm gì

Gắn một đoạn mã lên website để thấy khách xem trang nào, bấm nút gì, rời ở bước nào. Khi khách đăng nhập hoặc để lại email, số điện thoại, toàn bộ hành vi trên web được gắn vào hồ sơ khách trong CNV CDP để chăm sóc tiếp.
Đường dẫn: Data Hub → Tracking → Website
Gói áp dụng
Tracking dùng được với shop gói Priority trở lên. Shop gói thấp hơn không thấy mục Tracking trong menu, không chọn được ứng dụng Tracking trong Automation, và website đã gắn mã cũng ngừng gửi dữ liệu về CDP. Sau khi nâng gói, website gửi lại được dữ liệu trong khoảng 10 phút.
Số website mỗi gói được dùng:

| Gói | Số website tối đa |
| --- | --- |
| Priority | 1 |
| Ultimate | 5 |
| Premium | 10 |
Tính mọi website chưa xoá, kể cả website môi trường test và website đang tạm dừng. Đủ số website thì Thêm website báo hết chỗ: xoá bớt website không dùng, hoặc nâng gói. Hạ gói thì các website đang có vẫn chạy bình thường, chỉ không thêm được website mới.

| Trước đây | Với Tracking |
| --- | --- |
| Khách xem web rồi rời đi, CDP không ghi nhận được gì | Thấy từng trang khách xem, nút khách bấm, nguồn khách đến |
| Muốn đo một nút phải nhờ lập trình viên gắn code | Marketer tự tạo click rule trên CDP, Publish là website áp dụng sau ít phút |
| Chỉ biết khách khi họ đã mua hàng hoặc điền form | Khách đăng nhập hoặc để lại liên hệ là các trang đã xem trước đó vào thẳng hồ sơ |
| Muốn có số điện thoại phải bắt khách điền form | Khách đăng nhập web bằng Zalo QR, shop có số điện thoại từ tài khoản Zalo |

Website gửi về ba loại dữ liệu: lượt xem trang , lượt bấm theo click rule bạn tạo, và nhận diện khách (khi khách đăng nhập hoặc để lại email, số điện thoại).

## Cài Tracking lên website

Shop chưa có website nào thì trang Tracking là màn giới thiệu, bấm Thêm website đầu tiên để bắt đầu. Đã có website thì bấm Thêm website ở đầu trang (số website tối đa theo gói, xem đầu trang).

- Thêm website Đặt Tên website , chọn môi trường live hoặc test (không đổi được sau khi tạo), khai ít nhất một Domain được phép và chọn Zalo Mini App (tuỳ chọn) nếu muốn khách đăng nhập bằng Zalo. Hệ thống chỉ nhận dữ liệu từ các domain đã khai. Bấm Lưu là sang ngay màn cài đặt của website đó.

- Đi qua màn cài đặt 5 bước Thêm website → Khai báo domain → Nhúng SDK → Màu thương hiệu (tuỳ chọn) → Gắn danh tính (tuỳ chọn). Ở bước Nhúng SDK, bấm Sao chép để lấy đoạn mã đã điền sẵn write key rồi gửi người làm web dán vào thẻ ` ` của mọi trang, hoặc thêm qua Google Tag Manager. Hướng dẫn đầy đủ ở [Code tích hợp](/khach-hang/tracking-code-tich-hop).

- Chờ sự kiện đầu tiên Thanh dưới cùng của màn cài đặt báo Đang chờ sự kiện đầu tiên từ website . Dán mã xong, mở website một lần là bước Nhúng SDK tự đánh dấu xong. Không cần chờ: bấm Làm sau để thoát, lần sau mở website sẽ thấy dải Tiếp tục cài đặt .

- Gắn nhận diện khách (identify) Bước Gắn danh tính có sẵn đoạn mã mẫu. Làm theo [Bước 4 - Nhận diện khách hàng (identify)](/khach-hang/tracking-code-tich-hop#identify): khi khách đăng nhập hoặc đăng ký trên website, gửi mã khách kèm email hoặc số điện thoại; khi khách đăng xuất thì gọi `reset`. Bước này cần lập trình viên.

- Hoàn tất Bấm Hoàn tất ở bước cuối. Đủ các bước bắt buộc thì hệ thống mở tab Widget của website để bạn bật Launcher; còn thiếu thì mở tab SDK và báo số bước chưa xong.

[Image: Danh sách Website]
Danh sách Website. Dữ liệu minh hoạ.
- Thêm website - mở hộp thêm website mới.

- Code tích hợp - mở trang [Code tích hợp](/khach-hang/tracking-code-tich-hop) của tài liệu này.

- Xem hướng dẫn (biểu tượng quyển sách) - chạy [hướng dẫn từng bước](#huong-dan-tung-buoc) cài một website từ đầu.

- Tên website - bấm để mở trang của website. Cột Trạng thái cho biết website đang hoạt động, đang cài dở (ví dụ Đang cài đặt 1/3 ) hay tạm dừng.

- Menu Tracking trong Data Hub - Tổng quan là báo cáo của mọi website, Website là danh sách này, Nội dung trên web là các widget đặt lên website, Identify chưa khớp là những người đã để lại liên hệ mà CDP chưa có hồ sơ.

[Image: Màn cài đặt 5 bước, đang ở bước Nhúng SDK]
Màn cài đặt. Website đang ở bước 3/5 Nhúng SDK, chưa nhận được sự kiện nào.
- Dải 5 bước - mỗi bước có nhãn trạng thái ( Đã tạo , Chưa nhận sự kiện , Tuỳ chọn ...). Bấm một bước để chuyển tới bước đó.

- Sao chép - chép đoạn mã nhúng đã điền sẵn write key.

- Trạng thái chờ - đổi thành Đã nhận sự kiện khi website gửi sự kiện đầu tiên.

- Làm sau và Tiếp tục - thoát và quay lại sau, hoặc sang bước kế. Bước cuối là nút Hoàn tất .

## Trang của một website

Bấm tên website trong danh sách để mở trang của nó. Đầu trang là tên, write key, domain được phép, Mini App Zalo, trạng thái và thời điểm nhận sự kiện gần nhất. Bên dưới là các tab:

| Tab | Dùng để |
| --- | --- |
| Tổng quan | Báo cáo của riêng website này: khách, phiên, lượt xem trang, click theo rule, xu hướng và nguồn. Chọn kỳ ở bộ lọc bên phải dải tab |
| SDK | Mã nhúng, đoạn gắn danh tính, kiểm tra website đã gửi dữ liệu chưa. Dùng khi cần gửi lại mã cho người làm web |
| Button tracking | Đếm lượt bấm nút trên website. Xem [Tracking - Button tracking](/khach-hang/tracking-button) |
| Widget | Launcher và Panel của website này. Xem [Launcher và Panel trên website](#launcher-va-panel-tren-website) |
| Web Push | Gửi thông báo trình duyệt tới khách đã đồng ý nhận. Chỉ hiện với tài khoản có quyền xem Web Push. Xem [Gửi thông báo trình duyệt](#web-push) |

[Image: Trang của một website, tab Tổng quan]
Trang của một website. Đang mở tab Tổng quan.
- Hành động - Chỉnh sửa (tên, domain, Mini App), Đổi key và Xoá .

- Bốn tab - Tổng quan, SDK, Button tracking, Widget. Số cạnh Button tracking là số rule.

- Bộ lọc kỳ - chỉ có ở tab Tổng quan: khoảng thời gian và bước thời gian của biểu đồ.

Website còn bước bắt buộc chưa xong thì đầu trang có dải Tiếp tục cài đặt đưa bạn về đúng bước đang dở.

## Hướng dẫn từng bước

Lần đầu cài, bạn có thể để hệ thống dẫn tay qua toàn bộ việc: bấm Tạo website đầu tiên ở màn giới thiệu, hoặc nút quyển sách ở đầu trang Website. Hướng dẫn chạy trên thao tác thật, website bạn tạo trong lúc học là website thật:

- Tạo website - điền tên, domain, Mini App rồi Lưu.

- Cài mã - sao chép mã, chờ website gửi sự kiện đầu tiên. Trong hướng dẫn, bước này bắt buộc: chưa có sự kiện thì chưa đi tiếp được.

- Màu và danh tính - chọn màu cửa hàng, rồi Hoàn tất.

- Thiết lập Launcher - giới thiệu từng nhóm thẻ, bạn tự chỉnh rồi Lưu.

- Thiết lập Panel - Lưu Launcher xong là sang thẳng Panel.

- Trang website - Lưu Panel xong là sang trang của website, đi qua bốn tab.

[Image: Hướng dẫn từng bước đang ở bước Tạo website]
Hướng dẫn từng bước. Thẻ nhắc đứng cạnh ô cần làm, thanh dưới cùng cho biết đang ở bước mấy và có nút Thoát .
- Bấm ra ngoài chỗ đang được chỉ thì thẻ nhắc rung nhẹ, thao tác không chạy.

- Thoát hoặc phím Esc hỏi lại trước khi thoát. Website đã tạo vẫn được giữ, lần sau chạy lại từ bước đầu.

- Ngoài hướng dẫn chính còn ba hướng dẫn ngắn, tự chạy một lần đầu tiên: Launcher (lần đầu Hoàn tất cài đặt), Panel (lần đầu mở trang thiết lập Panel) và Button tracking (lần đầu mở tab Button tracking). Chạy lại bằng nút quyển sách ở đúng màn đó.

- Trang Tracking › Tổng quan cũng có nút quyển sách, đi qua ba tab báo cáo.

- Shop chưa đủ gói không có hướng dẫn, vì không làm thật được.

Website dạng một trang (SPA)
Website viết bằng React, Vue, Angular... không tải lại trang khi khách chuyển trang. Lập trình viên cần gọi `cnvQ.push(["page"])` mỗi lần đổi trang, nếu không hệ thống chỉ thấy một lượt xem đầu tiên.

Write key nằm công khai trong mã website
Đó là khoá công khai, không phải mật khẩu. Dữ liệu được bảo vệ bằng danh sách domain được phép và giới hạn tần suất gửi. Nếu nghi ngờ bị lợi dụng, dùng Đổi key : key cũ ngừng ngay, nhớ cập nhật lại mã trên website.

## Đo nút bấm bằng click rule

Ở tab Button tracking của website, bạn tạo quy tắc nhận diện nút theo chữ trên nút, link đích, #id, class hay thuộc tính, rồi bấm Publish . Không cần sửa code website. Bảng Hiệu quả click rule cho biết lượt bấm, số khách đã bấm, và tự cảnh báo khi rule Im lặng , Bắn nhiều hoặc Còn click sau khi gỡ .
Xem hướng dẫn đầy đủ ở [Tracking - Button tracking](/khach-hang/tracking-button).

## Báo cáo tracking

Mục Tổng quan trong nhóm Tracking của menu Data Hub mở báo cáo của mọi website, chọn từng website ở ô đầu trang. Báo cáo của riêng một website cũng có ở tab Tổng quan trong trang của website đó. Báo cáo có ba tab:

- Tổng quan : các chỉ số chính so với kỳ trước, xu hướng, trang, nguồn và nút nổi bật. Lượt truy cập của bot đã được loại.

- Đường đi theo trang : khách đi qua những nhóm trang nào trong một phiên, rời đi ở đâu, bao nhiêu phiên tới được trang đích.

- Phễu chuyển đổi : từ 2 đến 6 bước, đếm theo phiên hoặc theo khách, tách theo thiết bị, nguồn, trang vào. Ô Nút thắt so kỳ trước báo bước có tỉ lệ đi tiếp tụt hơn 3 điểm phần trăm.

Xem hướng dẫn đầy đủ, gồm cách thiết lập nhóm trang và tạo phễu, ở [Tracking - Báo cáo](/khach-hang/tracking-bao-cao).

## Dùng UTM để phân biệt nguồn

Gắn tham số UTM vào các liên kết quảng cáo để biết khách đến từ đâu. Tracking giữ UTM của lần chạm đầu tiên, và phễu tách được theo nguồn.
Ví dụ: `https://shop.example.com/?utm_source=zalo-ads&utm_campaign=sinh-nhat-8-8`
Thống nhất quy ước UTM trước khi chạy quảng cáo
Nếu mỗi người đặt `utm_source` một kiểu - `facebook`, `Facebook`, `fb`, `FB-ads` - thì báo cáo sẽ tách thành bốn nguồn riêng cho cùng một kênh, và không so sánh được gì.
Hãy thống nhất một danh sách giá trị chuẩn (viết thường, không dấu, không khoảng trắng) và phổ biến cho cả nhóm marketing trước khi chạy chiến dịch đầu tiên.

## Launcher và Panel trên website

Launcher là nút nổi ở góc dưới website, bấm vào mở Panel :

- Khách chưa đăng nhập thấy lời mời tham gia, cách kiếm và đổi điểm, các hạng thành viên.

- Khách đã đăng nhập thấy điểm của mình, hạng hiện tại, đổi điểm lấy ưu đãi và lấy mã ngay trên website.

Bạn tự chỉnh chữ, icon, màu, vị trí, nội dung, chủ đề sáng tối và ẩn nút theo thiết bị hoặc theo trang, không phải sửa website. Hai lối vào:

- Trang của website → tab Widget → Thiết lập ở thẻ Launcher hoặc Panel. Chân thẻ cho biết widget Đang hiện , Đã bật, chờ SDK , Đã bật, tạm dừng hay Đã tắt trên website đó.

- Data Hub → Tracking → Nội dung trên web : kho widget của cả cửa hàng. Chân thẻ đếm số website đang hiện widget. Bấm Thiết lập : cửa hàng có một website thì mở thẳng trang thiết lập, có nhiều website thì hỏi chọn website.

Thẻ Lời nhắc nhắc khách bằng [Web Push](/khach-hang/tracking-web-push), nên Thiết lập ở thẻ này mở tab Web Push của website (nhiều website thì hỏi chọn website). Tài khoản chưa có quyền Web Push thì thẻ vẫn ghi Sắp có .

[Image: Tab Widget của một website]
Tab Widget. Hai widget nổi Launcher và Panel của website này.
- Launcher - bấm Thiết lập để mở trang thiết lập Launcher của website này.

- Panel - tương tự, mở trang thiết lập Panel.

- Xem hướng dẫn - chạy lại hướng dẫn bật Launcher.

[Image: Trang Nội dung trên web]
Nội dung trên web. Kho widget của cả cửa hàng.
- Thiết lập - chọn website rồi mở trang thiết lập của widget.

- Số website đang hiện - đếm trên mọi website của cửa hàng.

- Lời nhắc - nhắc khách bằng Web Push: bấm Thiết lập để mở tab Web Push của website.

Cửa hàng chưa có website nào vẫn mở được trang thiết lập để Xem thử : chỉnh và xem trước được, nhưng không lưu. Muốn lưu thì bấm Thêm website .
Xem [Tracking - Launcher](/khach-hang/tracking-launcher) và [Tracking - Panel](/khach-hang/tracking-panel).

### Mẫu tích hợp trên website

Dưới nhóm Widget nổi là nhóm Mẫu tích hợp trên website : 5 gợi ý những gì website tự làm được bằng API loyalty của CNV, như trang thành viên, trang điểm của khách, cộng điểm cho đơn và báo ở trang cảm ơn. CNV chỉ cung cấp API, giao diện do website tự làm. Đầu nhóm cho biết API loyalty đang bật hay tắt, kèm nút Mở API loyalty .
Xem [Tracking - API loyalty](/khach-hang/tracking-api-loyalty) và [Mẫu tích hợp trên website](/khach-hang/tracking-api-loyalty-mau-tich-hop).

## Đăng nhập bằng Zalo

Khách đăng nhập một lần bằng QR Zalo thay cho cả form đăng ký:

- Trong Panel, khách bấm tham gia hoặc đăng nhập. Panel hiện mã QR, mã có hiệu lực 5 phút.

- Trên máy tính, khách quét mã bằng Zalo trên điện thoại. Trên điện thoại, khách bấm Mở Zalo để xác nhận . Website báo Đã quét mã .

- Zalo mở Mini App của shop, hoặc Mini App CNV dùng chung nếu shop chưa có Mini App riêng. Khách đồng ý chia sẻ số điện thoại Zalo.

- Website đăng nhập xong. CDP tạo hoặc ghép hồ sơ khách, khách mới được ghi nguồn Tracking SDK , và các trang khách đã xem trước đó được gắn vào hồ sơ. Với Mini App CNV dùng chung, các trang đã xem chỉ được gắn khi khách bật mục Liên kết lịch sử xem .

Điều kiện: một trong hai cách.

- Mini App riêng: shop có Mini App Zalo đang hoạt động , chọn ở ô Zalo Mini App (tuỳ chọn) khi thêm hoặc sửa website. Màn Đã quét mã trên web cần Mini App của shop được build lại bản mới.

- Mini App CNV dùng chung: shop chưa có Mini App riêng thì tự khai hồ sơ doanh nghiệp, xác minh website và gửi hồ sơ ở Data Hub → Tracking → Đăng nhập Zalo . Xem [Tracking - Đăng nhập Zalo](/khach-hang/tracking-dang-nhap-zalo).

Shop chưa có Mini App Zalo
Tracking, click rule, báo cáo và Launcher vẫn dùng bình thường. Nút đăng nhập bằng Zalo trên web dùng được khi shop gửi hồ sơ ở [Tracking - Đăng nhập Zalo](/khach-hang/tracking-dang-nhap-zalo), không cần Mini App riêng.

## Gửi thông báo trình duyệt (Web Push)

Khách đang xem website có thể đồng ý nhận thông báo trình duyệt , và shop gửi thông báo tới khách đó ngay cả khi khách đã rời website, kể cả khách chưa để lại số điện thoại hay email. Mỗi website bật riêng ở tab Web Push : đặt một file nhỏ lên website, chọn cách xin quyền, [gửi thử](/khach-hang/tracking-web-push#gui-thu) tới thiết bị của bạn, rồi gửi cho khách bằng hành động Gửi Web Push trong chiến dịch. Tính 1 Token cho mỗi thông báo gửi đi (mỗi thiết bị), không tính credit.
Gói và phạm vi
Cần gói Priority trở lên. iPhone chỉ nhận khi khách đã thêm website vào Màn hình chính. Xem [Tracking - Web Push](/khach-hang/tracking-web-push) và [Hành động Gửi Web Push](/chien-dich/hanh-dong-gui-web-push).

## Xem hành vi trong hồ sơ khách

Mở hồ sơ khách trong [Danh sách khách hàng](/khach-hang/danh-sach): tab Hoạt động và Tracking ghi khách xem trang nào, đến từ nguồn nào. Khi khách được nhận diện, các trang đã xem trước đó trên cùng trình duyệt cũng được gắn vào hồ sơ.
Nhận diện khách (identify) chỉ nối vào hồ sơ đã có theo email hoặc số điện thoại, không tự tạo hồ sơ mới. Đăng nhập bằng Zalo thì khác: khách chưa có hồ sơ sẽ được tạo mới với nguồn Tracking SDK .

## Người để lại liên hệ nhưng chưa có hồ sơ

Khi identify gửi email hoặc số điện thoại mà CDP chưa có khách trùng, người đó vào danh sách [Identify chưa khớp](/khach-hang/tracking-identify-chua-khop) ( Data Hub → Tracking → Identify chưa khớp ). Ở đó nhân viên xem hành trình trên web của từng người, nhờ AI tóm tắt mức độ quan tâm, rồi tạo khách hàng để chăm sóc tiếp, hoặc bỏ qua các dòng là dữ liệu giả.

## Chạy chiến dịch khi khách đăng nhập trên website

Trong [Chiến dịch - Tự động hoá](/chien-dich/tong-quan), ứng dụng Tracking có trigger Khách đăng nhập trên website (Tracking JS) . Trigger chạy mỗi lần khách đăng nhập bằng QR Zalo trên website có gắn Tracking, dùng để cảm ơn, tặng điểm hay gửi ưu đãi chào mừng.
Trigger chạy ở mọi lần đăng nhập
Kịch bản cộng điểm nối thẳng vào trigger sẽ cộng điểm mỗi lần khách đăng nhập lại. Muốn chỉ thưởng lần đầu, dùng một bảng [Data Hub](/data-hub/tong-quan) như "Khách đã đăng nhập web": tìm khách trong bảng, nếu chưa có thì thêm dòng cho khách rồi mới cộng điểm.

## Giới hạn hiện tại

- Website chỉ gửi về lượt xem trang, lượt bấm theo click rule và nhận diện khách. Chưa đo được sự kiện tuỳ ý như "thêm vào giỏ", "đặt hàng" gửi từ code website; hãy đo bằng click rule cho nút và nhóm trang cho trang giỏ hàng, trang cảm ơn. Phễu chưa có bước "Đơn hàng", dùng trang cảm ơn làm bước cuối.

- Tracking không tự đo link ra ngoài, tải file, cuộn trang hay tìm kiếm.

- Nhận diện khách cần email hoặc số điện thoại. Thiếu cả hai thì hoạt động web không gắn được vào hồ sơ, và website không báo lỗi gì.

- Mỗi website có tối đa 100 click rule và 20 phễu đã lưu.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
| --- | --- | --- |
| Không thấy mục Tracking trong menu | Shop chưa ở gói Priority trở lên | Nâng gói ở Cài đặt → Gói & thanh toán → Các gói |
| Bấm Thêm website thì báo Đã dùng hết số website của gói | Shop đã có đủ số website của gói (Priority 1, Ultimate 5, Premium 10), tính cả website test và website đang tạm dừng | Xoá bớt website không dùng, hoặc bấm Nâng gói |
| Không thấy dữ liệu nào | Mã chưa được nhúng, hoặc domain của website chưa được khai báo | Mở tab SDK của website xem trạng thái nhận dữ liệu, thêm domain còn thiếu (Hành động → Chỉnh sửa) rồi bấm Kiểm tra lại |
| Website dạng SPA chỉ có một lượt xem mỗi phiên | Chưa gọi cnvQ.push(["page"]) khi đổi trang | Nhờ lập trình viên thêm lệnh này vào chỗ chuyển trang |
| Click rule báo Im lặng | Chữ, link hoặc thuộc tính của nút đã đổi | Sửa rule cho khớp với nút hiện tại rồi Publish lại |
| Hoạt động web không vào hồ sơ khách | Lệnh identify thiếu email hoặc số điện thoại, hoặc khách chưa có hồ sơ trong CDP | Gửi kèm email hoặc số điện thoại; khách mới thì tạo khách từ [Identify chưa khớp](/khach-hang/tracking-identify-chua-khop), hoặc dùng đăng nhập bằng Zalo |
| Không thấy nút đăng nhập bằng Zalo | Chưa chọn Mini App cho website và hồ sơ Đăng nhập Zalo chưa gửi đạt, hoặc Mini App không hoạt động | Chọn Mini App ở ô Zalo Mini App (tuỳ chọn) khi sửa website, hoặc gửi hồ sơ ở [Tracking - Đăng nhập Zalo](/khach-hang/tracking-dang-nhap-zalo) |
| Quét QR xong web không báo Đã quét mã | Mini App riêng của shop chưa build bản mới | Build và phát hành lại Mini App |
Thông báo cho người dùng về việc theo dõi
Thu thập dữ liệu hành vi cần được thông báo trong chính sách quyền riêng tư của website. Hãy đảm bảo website của bạn có thông báo phù hợp với quy định hiện hành. Email và số điện thoại được mã hoá trước khi lưu; không bao giờ gửi mật khẩu, số thẻ hay mã OTP vào dữ liệu tracking.

## Bước tiếp theo

- [Tracking - Code tích hợp](/khach-hang/tracking-code-tich-hop)

- [Tracking - Zalo Mini App](/khach-hang/tracking-zalo-mini-app)

- [Tracking - Identify chưa khớp](/khach-hang/tracking-identify-chua-khop)

- [Tracking - Web Push](/khach-hang/tracking-web-push)

- [Tracking - API loyalty](/khach-hang/tracking-api-loyalty)

- [Customer 360 - Tổng quan](/khach-hang/customer-360)

- [Danh sách khách hàng](/khach-hang/danh-sach)

- [Thư viện trigger](/chien-dich/thu-vien-trigger)
