(() => {
'use strict';
const CLIENT = {"brand":{"name":"H2B Global","shortName":"H2B","tagline":"Beauty from Korea.","industry":"Mỹ phẩm & Làm đẹp","intro":"H2B Global mang đến các dòng mỹ phẩm chính hãng, tập trung vào phục hồi và duy trì làn da khỏe mỗi ngày.","logo":"assets/h2b-logo.jpg","banner":"assets/banner-home.jpg","bannerAlt":"H2B Global – Thế giới mỹ phẩm chính hãng"},"contact":{"hotline":"1900 0000","address":""},"member":{"name":"Nguyễn Minh Anh","phone":"0912 345 456","birth":"1995-08-20","gender":"Nữ","email":""},"shortcuts":["offers","flash-sale","news","account"],"options":{},"needsConfirm":["contact.hotline","offers.vouchers","checkout","flash-sale","points, tiers","news"]};
const DATA = {"products":{"categories":["Chăm sóc da","Làm sạch","Chống nắng","Dưỡng ẩm"],"products":[{"id":"sp-01","name":"Tinh chất phục hồi da","size":"30ml","category":"Chăm sóc da","price":590000,"oldPrice":690000,"stock":185,"image":"assets/sp-serum.jpg","badge":"NEW","description":"Advanced Repair Serum – hỗ trợ phục hồi da, củng cố hàng rào bảo vệ. Dùng sau bước nước cân bằng.","attributes":[{"label":"Dung tích","value":"30ml"},{"label":"Xuất xứ","value":"Hàn Quốc"}]},{"id":"sp-02","name":"Kem dưỡng sáng & phục hồi da","size":"50g","category":"Chăm sóc da","price":520000,"oldPrice":620000,"stock":120,"image":"assets/sp-cream.jpg","badge":"NEW","description":"Youth Radiance Cream – dưỡng sáng, cấp ẩm và hỗ trợ phục hồi da. Dùng sáng và tối.","attributes":[{"label":"Dung tích","value":"50g"},{"label":"Xuất xứ","value":"Hàn Quốc"}]},{"id":"sp-03","name":"Nước cân bằng","size":"150ml","category":"Chăm sóc da","price":320000,"oldPrice":380000,"stock":240,"image":"assets/sp-toner.jpg","badge":"NEW","description":"Balancing Essence Toner – cân bằng độ ẩm, làm mềm da, giúp các bước dưỡng sau thẩm thấu tốt hơn.","attributes":[{"label":"Dung tích","value":"150ml"},{"label":"Xuất xứ","value":"Hàn Quốc"}]},{"id":"sp-04","name":"Sữa rửa mặt dịu nhẹ","size":"200ml","category":"Làm sạch","price":240000,"oldPrice":290000,"stock":210,"image":"assets/sp-cleanser.jpg","badge":"NEW","description":"Gentle Gel Cleanser – làm sạch nhẹ nhàng, không gây khô căng, phù hợp da nhạy cảm.","attributes":[{"label":"Dung tích","value":"200ml"},{"label":"Xuất xứ","value":"Hàn Quốc"}]},{"id":"sp-05","name":"Kem chống nắng bảo vệ toàn diện","size":"50ml","category":"Chống nắng","price":360000,"oldPrice":430000,"stock":150,"image":"assets/sp-sunscreen.jpg","badge":"NEW","description":"Daily Sunscreen SPF 50+ PA++++ – bảo vệ da phổ rộng trước tia UVA/UVB, kết cấu mỏng nhẹ, không vệt trắng.","attributes":[{"label":"Dung tích","value":"50ml"},{"label":"Xuất xứ","value":"Hàn Quốc"}]},{"id":"sp-06","name":"Sữa dưỡng ẩm sâu","size":"100ml","category":"Dưỡng ẩm","price":380000,"oldPrice":450000,"stock":130,"image":"assets/sp-emulsion.jpg","badge":"NEW","description":"Hydrating Emulsion – cấp ẩm sâu, giúp da mềm mịn suốt ngày dài, thấm nhanh không bết dính.","attributes":[{"label":"Dung tích","value":"100ml"},{"label":"Xuất xứ","value":"Hàn Quốc"}]},{"id":"sp-07","name":"Kem dưỡng trẻ hoá vùng mắt","size":"15ml","category":"Chăm sóc da","price":450000,"oldPrice":540000,"stock":90,"image":"assets/sp-eyecream.jpg","badge":"NEW","description":"Revitalizing Eye Cream – dưỡng ẩm vùng da mắt, hỗ trợ giảm nếp nhăn và quầng thâm.","attributes":[{"label":"Dung tích","value":"15ml"},{"label":"Xuất xứ","value":"Hàn Quốc"}]},{"id":"sp-08","name":"Tẩy tế bào chết dịu nhẹ","size":"120ml","category":"Làm sạch","price":280000,"oldPrice":330000,"stock":160,"image":"assets/sp-peeling.jpg","badge":"NEW","description":"Gentle Peeling Gel – loại bỏ tế bào chết nhẹ nhàng, da sáng mịn, dùng 2–3 lần/tuần.","attributes":[{"label":"Dung tích","value":"120ml"},{"label":"Xuất xứ","value":"Hàn Quốc"}]},{"id":"sp-09","name":"Nước tẩy trang","size":"250ml","category":"Làm sạch","price":260000,"oldPrice":310000,"stock":200,"image":"assets/sp-micellar.jpg","badge":"NEW","description":"Micellar Cleansing Water – làm sạch lớp trang điểm và bụi bẩn, không cần rửa lại.","attributes":[{"label":"Dung tích","value":"250ml"},{"label":"Xuất xứ","value":"Hàn Quốc"}]},{"id":"sp-10","name":"Mặt nạ ngủ phục hồi","size":"50g","category":"Dưỡng ẩm","price":420000,"oldPrice":500000,"stock":110,"image":"assets/sp-mask.jpg","badge":"NEW","description":"Overnight Recovery Mask – phục hồi và cấp ẩm cho da trong khi ngủ, sáng dậy da căng mịn.","attributes":[{"label":"Dung tích","value":"50g"},{"label":"Xuất xứ","value":"Hàn Quốc"}]}]},"cart":{},"checkout":{"illustrative":true,"shipping":{"fee":30000,"freeFrom":500000},"payments":[{"id":"cod","label":"Thanh toán khi nhận hàng","icon":"cash"},{"id":"bank","label":"Chuyển khoản ngân hàng","icon":"bank","bank":{"name":"Vietcombank","number":"0123 456 789","owner":"CÔNG TY H2B GLOBAL"}}],"areas":["Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh","Phường Tân Phong, Quận 7, TP. Hồ Chí Minh","Phường 10, Quận Gò Vấp, TP. Hồ Chí Minh","Phường Dịch Vọng, Quận Cầu Giấy, Hà Nội","Phường Hải Châu 1, Quận Hải Châu, Đà Nẵng"],"address":{"area":"Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh","line":"12 Nguyễn Huệ"}},"flash-sale":{"illustrative":true,"minutes":135.5,"items":[{"id":"sp-01","price":449000,"total":200,"sold":132},{"id":"sp-03","price":239000,"total":150,"sold":87},{"id":"sp-05","price":269000,"total":200,"sold":168},{"id":"sp-08","price":199000,"total":120,"sold":41},{"id":"sp-09","price":189000,"total":100,"sold":95}]},"offers":{"illustrative":true,"vouchers":[{"id":"welcome","code":"H2BNEW10","type":"percent","value":10,"min":0,"title":"Chào mừng thành viên mới","description":"Giảm 10% cho đơn hàng đầu tiên.","condition":"first-order","validDays":30},{"id":"m300","code":"GIAM50K","type":"amount","value":50000,"min":300000,"title":"Giảm 50.000đ cho đơn từ 300.000đ","description":"Áp dụng cho toàn bộ sản phẩm.","validDays":30},{"id":"birthday","code":"SINHNHAT15","type":"percent","value":15,"min":0,"title":"Ưu đãi sinh nhật","description":"Giảm 15% trong tháng sinh nhật của bạn.","condition":"birthday-month","validDays":30}]},"points":{"illustrative":true,"amountPerPoint":1000,"storePurchases":[{"label":"Mua tại cửa hàng","amount":1180000,"daysAgo":12},{"label":"Mua tại cửa hàng","amount":690000,"daysAgo":45}]},"tiers":{"illustrative":true,"tiers":[{"name":"Member","min":0,"factor":1,"benefits":[{"text":"Tỷ lệ tích điểm: 1.000đ = 1 điểm."},{"text":"Nhận voucher chào mừng thành viên mới.","needs":"offers"}]},{"name":"Silver","min":3000,"factor":1.2,"benefits":[{"text":"Tích điểm x1,2 cho mọi lần mua."},{"text":"Voucher sinh nhật giảm 15%.","needs":"offers"}]},{"name":"Gold","min":10000,"factor":1.5,"freeShipping":true,"benefits":[{"text":"Tích điểm x1,5 cho mọi lần mua."},{"text":"Miễn phí vận chuyển mọi đơn.","needs":"checkout"}]},{"name":"Diamond","min":30000,"factor":2,"freeShipping":true,"benefits":[{"text":"Tích điểm x2 cho mọi lần mua."},{"text":"Miễn phí vận chuyển mọi đơn.","needs":"checkout"},{"text":"Quà tặng độc quyền mỗi quý."}]}]},"news":{"illustrative":true,"categories":["Chăm sóc da","Tin H2B"],"articles":[{"id":"tin-1","title":"Đồng hành cùng H2B Global – mỹ phẩm chính hãng cho làn da khỏe","category":"Tin H2B","image":"assets/banner-home.jpg","date":"09:27, 08/12/2026","views":66,"product":"sp-01","body":["H2B Global mang đến các dòng mỹ phẩm chính hãng, tập trung vào phục hồi và duy trì làn da khỏe mỗi ngày.",{"needs":"checkout","text":"Mini App giúp bạn xem sản phẩm và đặt hàng nhanh ngay trên Zalo."},{"needs":"zalo-oa","text":"Quan tâm OA H2B Global để nhận thông tin mới nhất."}]},{"id":"tin-2","title":"Quy trình chăm sóc da 5 bước mỗi ngày","category":"Chăm sóc da","image":"assets/news-quy-trinh.jpg","date":"10:11, 05/12/2026","views":48,"product":"sp-01","body":["Làm sạch – cân bằng – tinh chất – dưỡng ẩm – chống nắng: năm bước cơ bản giúp làn da luôn ở trạng thái ổn định.","Bắt đầu bằng sữa rửa mặt dịu nhẹ, sau đó dùng nước cân bằng để chuẩn bị da cho các bước dưỡng.","Tinh chất phục hồi da dùng sau nước cân bằng và trước kem dưỡng. Ban ngày luôn kết thúc bằng kem chống nắng."]},{"id":"tin-3","title":"Chống nắng đúng cách: những điều cần nhớ","category":"Chăm sóc da","image":"assets/news-chong-nang.jpg","date":"17:44, 01/12/2026","views":39,"product":"sp-05","body":["Kem chống nắng nên là bước cuối cùng của quy trình dưỡng da ban ngày, thoa đủ lượng cho mặt và cổ.","Thoa trước khi ra ngoài khoảng 15 phút và thoa lại sau mỗi 2–3 giờ nếu ở ngoài trời lâu hoặc ra nhiều mồ hôi.","Cuối ngày làm sạch kỹ bằng nước tẩy trang rồi sữa rửa mặt dịu nhẹ."]},{"id":"tin-4","title":"Mặt nạ ngủ phục hồi – bí quyết cho làn da buổi sáng","category":"Chăm sóc da","image":"assets/news-mat-na-ngu.jpg","date":"20:05, 28/11/2026","views":25,"product":"sp-10","body":["Mặt nạ ngủ là bước dưỡng cuối cùng vào buổi tối, giúp da được nuôi dưỡng liên tục trong lúc nghỉ ngơi.","Dùng 2–3 lần mỗi tuần sau bước tinh chất, thoa một lớp mỏng và rửa lại bằng nước sạch vào sáng hôm sau."]},{"id":"tin-5","title":"Ưu đãi thành viên tháng 12: giảm 50K cho đơn từ 300K","category":"Tin H2B","image":"assets/news-uu-dai-t12.jpg","date":"08:30, 25/11/2026","views":71,"product":"sp-02","body":["Thành viên H2B Global nhận voucher giảm 50.000đ cho đơn hàng từ 300.000đ, áp dụng toàn bộ sản phẩm.","Voucher có sẵn trong mục Ưu đãi của tôi.",{"needs":"checkout","text":"Chọn mã khi thanh toán để được áp dụng."}],"needs":"offers"},{"id":"tin-6","title":"Khách hàng nói gì về H2B Global","category":"Tin H2B","image":"assets/news-khach-hang.jpg","date":"14:12, 20/11/2026","views":33,"product":"sp-06","body":["Cảm ơn những chia sẻ của khách hàng đã đồng hành cùng H2B Global trong thời gian qua.","Chúng mình luôn lắng nghe để cải thiện sản phẩm và dịch vụ mỗi ngày."]}]},"zalo-oa":{"name":"H2B Global","category":"Mỹ phẩm & Làm đẹp","intro":"Thông tin về H2B Global và tư vấn chăm sóc da.","welcome":"Cảm ơn bạn đã quan tâm H2B Global. Nhắn tin tại đây để được tư vấn.","reply":"H2B Global đã nhận được tin nhắn và sẽ phản hồi trong ít phút."},"booking":{"daysAhead":7,"closedDays":[],"hours":{"open":"09:00","close":"20:00","every":60}}};
const MANIFESTS = {"products":{"name":"Sản phẩm","icon":"grid","panel":{"intro":"Danh mục, ảnh, quy cách và giá của {brand}.","purpose":"Giúp khách tìm món theo nhu cầu và xem thông tin trước khi quyết định.","steps":"Chọn danh mục hoặc gõ tên để tìm, rồi mở một món để xem chi tiết.","subs":[{"id":"product-detail","icon":"box","name":"Chi tiết","intro":"Ảnh, giá và mô tả của một món mẫu.","purpose":"Minh họa cách khách tìm hiểu, chia sẻ hoặc hỏi tư vấn.","steps":"Đổi góc xem ảnh, bấm Chia sẻ hoặc các nút ở cuối màn hình."}]},"options":{"label":{"type":"text","default":"Sản phẩm","label":"Tên","note":"Tên gọi, ví dụ Dịch vụ, Thực đơn"},"featured":{"type":"number","default":4,"note":"Số sản phẩm ở Trang chủ"}}},"cart":{"name":"Giỏ hàng","icon":"cart","panel":{"intro":"Các món khách đã chọn, số lượng và tổng tiền.","purpose":"Cho khách gom nhiều món và rà soát lại trước khi chốt.","steps":"Thêm món từ danh sách, đổi số lượng, đánh dấu món cần lấy rồi bấm nút ở cuối giỏ."},"options":{}},"checkout":{"name":"Thanh toán","icon":"wallet","panel":{"intro":"Màn hình địa chỉ nhận hàng, phương thức thanh toán và tổng tiền.","purpose":"Mô phỏng đặt hàng ngay trong Mini App, trả tiền khi nhận hoặc chuyển khoản.","steps":"Kiểm tra địa chỉ, chọn phương thức thanh toán rồi bấm Đặt hàng. Mở từ đây thì có sẵn một món mẫu.","subs":[{"id":"orders","icon":"clip","name":"Đơn hàng","intro":"Danh sách đơn theo bốn trạng thái.","purpose":"Mô phỏng hành trình từ chờ thanh toán đến nhận hàng.","steps":"Đặt một đơn, chọn trạng thái rồi bấm nút chuyển bước trên đơn."},{"id":"addresses","icon":"pin","name":"Sổ địa chỉ","intro":"Các địa chỉ nhận hàng của khách.","purpose":"Cho khách thêm, sửa và chọn địa chỉ.","steps":"Chọn một địa chỉ để sửa hoặc bấm Thêm địa chỉ mới."}],"subsFor":{"zalo-oa":[{"id":"msg-order","icon":"receipt","name":"Tin xác nhận đơn","intro":"Tin gửi ngay khi khách đặt hàng.","purpose":"Giúp khách biết đơn đã được tiếp nhận.","steps":"Bấm Xem chi tiết đơn hàng để mở đơn đang chờ thanh toán."},{"id":"msg-paid","icon":"bank","name":"Tin xác nhận thanh toán","intro":"Tin báo cửa hàng đã nhận tiền.","purpose":"Giúp khách yên tâm đơn đã được thanh toán.","steps":"Bấm Xem chi tiết đơn hàng để mở đơn đang xử lý."},{"id":"msg-shipped","icon":"truck","name":"Tin giao hàng","intro":"Tin báo đơn đang trên đường giao.","purpose":"Cập nhật tình trạng giao hàng cho khách.","steps":"Bấm Xem chi tiết đơn hàng rồi xác nhận đã nhận hàng."},{"id":"msg-thanks","icon":"star","name":"Tin cảm ơn","intro":"Tin cảm ơn sau khi khách nhận hàng.","purpose":"Giữ liên hệ với khách sau khi mua.","steps":"Bấm Truy cập Mini App để quay lại Trang chủ."}]}},"options":{}},"flash-sale":{"name":"Flash Sale","icon":"flash","panel":{"intro":"Sản phẩm giảm giá có đồng hồ đếm ngược và số lượng đã bán.","purpose":"Tạo lý do để khách quyết định nhanh. Giá giảm tự áp dụng ở mọi màn hình, hết giờ tự về giá thường.","steps":"Mở một món để xem chi tiết hoặc bấm nút bên cạnh giá.","subsFor":{"zalo-oa":[{"id":"msg-flash-sale","icon":"flash","name":"Tin báo Flash Sale","intro":"Tin Zalo OA báo chương trình giảm giá đang chạy.","purpose":"Kéo khách vào app đúng lúc có giá tốt.","steps":"Bấm Xem Flash Sale để mở chương trình."}]}},"options":{}},"offers":{"name":"Ưu đãi","icon":"ticket","panel":{"intro":"Danh sách voucher thành viên với mã và điều kiện áp dụng.","purpose":"Cho khách lưu ưu đãi và sử dụng khi mua hàng.","steps":"Bấm Lưu rồi mở Ưu đãi của tôi để dùng. Khách chưa đăng ký sẽ được mời đăng ký.","subs":[{"id":"my-offers","name":"Ưu đãi của tôi","intro":"Các voucher đã lưu và đã dùng.","purpose":"Giúp khách tìm lại voucher khi cần.","steps":"Lưu voucher ở mục Tất cả rồi quay lại đây."}],"subsFor":{"zalo-oa":[{"id":"msg-voucher","icon":"ticket","name":"Tin tặng ưu đãi","intro":"Tin nhắn tặng voucher gửi qua Zalo OA.","purpose":"Giúp khách nhận và dùng ưu đãi đúng lúc.","steps":"Bấm Xem mã ưu đãi để mở voucher vừa nhận."}]}},"options":{"redeemAtStore":{"type":"boolean","default":false,"note":"Cho dùng mã tại cửa hàng kể cả khi có bán qua app. Không bán qua app thì luôn dùng tại cửa hàng"}}},"points":{"name":"Tích điểm","icon":"coin","panel":{"intro":"Điểm tích lũy và các lần được cộng điểm.","purpose":"Khuyến khích khách quay lại mua tiếp.","steps":"Mua hàng và xác nhận đã nhận, rồi quay lại đây để xem điểm vừa cộng.","subs":[{"id":"store-pay","icon":"shop","name":"Thanh toán tại cửa hàng","intro":"Khách dùng dịch vụ hoặc mua hàng tại cửa hàng rồi trả tiền.","purpose":"Cho thấy điểm tự cộng vào app, khách không phải làm gì.","steps":"Mỗi lần mở mục này là một lần giả lập khách trả tiền. Xem dòng mới trong Lịch sử tích điểm."}],"subsFor":{"zalo-oa":[{"id":"msg-points","icon":"coin","name":"Tin cộng điểm","intro":"Tin Zalo OA gửi mỗi khi khách được cộng điểm.","purpose":"Cho khách biết ngay điểm vừa nhận và tổng điểm đang có.","steps":"Bấm Xem lịch sử tích điểm để mở danh sách các lần cộng điểm."}]}},"options":{}},"tiers":{"name":"Hạng thành viên","icon":"gift","panel":{"intro":"Hạng của khách và quyền lợi từng hạng, tính theo điểm tích lũy.","purpose":"Cho khách thấy còn bao nhiêu điểm nữa thì lên hạng và được thêm gì.","steps":"Chọn từng hạng để xem quyền lợi. Đủ điểm thì hạng tự lên.","subsFor":{"zalo-oa":[{"id":"msg-tier","icon":"star","name":"Tin lên hạng","intro":"Tin Zalo OA chúc mừng khi khách lên hạng.","purpose":"Cho khách thấy quyền lợi mới và có lý do quay lại.","steps":"Bấm Xem quyền lợi để mở Hạng thành viên. Khách còn ở hạng đầu thì hiện tin mẫu."}]}},"options":{}},"news":{"name":"Tin tức","icon":"news","panel":{"intro":"Bài viết và thông báo của {brand}.","purpose":"Chia sẻ kiến thức, giới thiệu chương trình và giữ khách quay lại.","steps":"Đổi danh mục hoặc mở một bài viết để đọc.","subsFor":{"zalo-oa":[{"id":"msg-news","icon":"news","name":"Tin bài viết mới","intro":"Tin Zalo OA báo có bài viết mới.","purpose":"Đưa khách quay lại Mini App để đọc.","steps":"Bấm vào một bài để đọc trong Mini App."}]}},"options":{}},"zalo-oa":{"name":"Zalo OA","icon":"chat","panel":{"intro":"Khung chat và các mẫu tin từ Zalo OA của {brand}.","purpose":"Cho thấy khách được tư vấn và chăm sóc qua Zalo như thế nào.","steps":"Gõ nội dung để thử gửi tin, hoặc bấm các nút nhanh phía trên ô nhắn. Nếu có mẫu tin, chọn ở danh sách tính năng."},"options":{}},"booking":{"name":"Đặt lịch","icon":"clock","panel":{"intro":"Khách chọn ngày giờ đến {brand} và nhận xác nhận ngay sau khi gửi.","purpose":"Giúp khách tự giữ chỗ, cửa hàng biết trước để sắp xếp.","steps":"Chọn ngày, giờ, thêm ghi chú nếu cần rồi bấm Gửi đặt lịch. Xác nhận lịch hẹn hiện ra ngay sau đó.","subs":[],"subsFor":{"zalo-oa":[{"id":"msg-booking","icon":"clock","name":"Tin xác nhận lịch hẹn","intro":"Tin Zalo OA gửi khi khách đặt lịch thành công.","purpose":"Giúp khách nhớ ngày giờ đã hẹn.","steps":"Tin lấy đúng ngày giờ và ghi chú khách vừa gửi. Chưa đặt lịch thì hiện tin mẫu."}]}},"options":{}}};
const THEME = {"brand":"#111111","onBrand":"#ffffff","brandText":"#111111","soft":"#efefef","screen":"#f2f2f2","font":"Inter, -apple-system, 'Segoe UI', Arial, sans-serif","corners":[8,12,16]};
// Bộ icon dùng chung. Tính năng mới cần icon mới thì thêm vào đây.
const ICONS={
 flash:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
 home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 news:'<path d="M5 4h12v14a2 2 0 0 0 2 2H7a2 2 0 0 1-2-2z"/><path d="M17 9h3v9a2 2 0 0 1-2 2"/><path d="M8 8h6M8 12h6M8 16h4"/>',
 cart:'<circle cx="9" cy="20" r="1.3" fill="currentColor" stroke="none"/><circle cx="17" cy="20" r="1.3" fill="currentColor" stroke="none"/><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6"/>',
 ticket:'<path d="M3 7h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z"/><path d="M12 7v10" stroke-dasharray="2 3"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3-7 8-7s8 2 8 7z"/>',
 receipt:'<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M8 8h8M8 12h8"/>',
 shop:'<path d="M4 9 5 4h14l1 5"/><path d="M3 9c.4 1.3 1.7 1.3 2.1 0 .4 1.3 1.7 1.3 2.1 0 .4 1.3 1.7 1.3 2.1 0 .4 1.3 1.7 1.3 2.1 0 .4 1.3 1.7 1.3 2.1 0 .4 1.3 1.7 1.3 2.1 0"/><path d="M5 11v9h14v-9"/><path d="M9 20v-5h3v5"/><rect x="14" y="13" width="4" height="4"/><path d="M14.7 16.3 16.3 14.7M15.3 17 17 15.3"/>',
 affiliate:'<circle cx="12" cy="12" r="5"/><circle cx="12" cy="9.6" r="1.7" fill="currentColor" stroke="none"/><path d="M8.4 15a4 4 0 0 1 7.2 0"/><circle cx="12" cy="3" r="1.5"/><circle cx="12" cy="21" r="1.5"/><circle cx="3" cy="12" r="1.5"/><circle cx="21" cy="12" r="1.5"/><path d="M12 4.5v2.3M12 17.2v2.3M4.5 12h2.3M17.2 12h2.3"/>',
 chat:'<path d="M4 5h16v10H9l-5 4z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 back:'<path d="M20 12H5M11 5l-7 7 7 7"/>',
 share:'<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.8 7.4-4.3M8.3 13.2l7.4 4.3"/>',
 arrowR:'<path d="M4 12h15M13 6l6 6-6 6"/>',
 chev:'<path d="m9 5 7 7-7 7"/>',
 gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5l2.1 2.2 3-.4.5 3 2.6 1.5-1.3 2.7 1.3 2.7-2.6 1.5-.5 3-3-.4L12 21.5l-2.1-2.2-3 .4-.5-3-2.6-1.5 1.3-2.7-1.3-2.7 2.6-1.5.5-3 3 .4z"/>',
 clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4M9 10h6M9 14h6"/>',
 book:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 3v18M12.5 8h3.5M12.5 12h3.5"/>',
 gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8C10 4 6 4 6 6.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>',
 boxclock:'<path d="M2.5 7.5 10 4l7.5 3.5v7L10 18l-7.5-3.5z"/><path d="M2.5 7.5 10 11l7.5-3.5M10 11v7M6 5.8l7.5 3.6"/><circle cx="18" cy="17.5" r="4" fill="#fff"/><path d="M18 15.3v2.3l1.5 1"/>',
 handbox:'<rect x="9" y="3" width="11" height="9" rx="1"/><path d="M13 3v3.2l1.5-1 1.5 1V3"/><path d="M2 14.5l3-1.3c1.1-.5 2.1-.5 3.2 0l3 1.3h3a1.3 1.3 0 0 1 0 2.6H10"/><path d="M14.3 17.1l5.3-2.4a1.4 1.4 0 0 1 1.3 2.4L14 21H8.5L5 19.6"/>',
 truck:'<path d="M2 5.5h12v10.5H2zM14 9h4.2l3.3 3.6V16H14"/><circle cx="6" cy="17.5" r="1.9" fill="#fff"/><circle cx="17.5" cy="17.5" r="1.9" fill="#fff"/><path d="M0 8.5h4M0 11h3"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 download:'<path d="M12 4v11M7 10l5 5 5-5M4 20h16"/>',
 pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 wallet:'<path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4z"/><path d="M4 7l11-3v3M15.5 13.5h4.5"/>',
 cash:'<circle cx="12" cy="8" r="5.5"/><path d="M12 4.8v6.4M13.8 6.4c-.3-.6-1-1-1.8-1-1 0-1.8.5-1.8 1.3 0 1.8 3.6 1 3.6 2.8 0 .8-.8 1.3-1.8 1.3-.8 0-1.5-.4-1.8-1"/><path d="M2 21v-4h3l3 2h6.5a1.5 1.5 0 0 0 0-3H11M14 16l5-2.2a1.4 1.4 0 0 1 1.4 2.4L15 20H8"/>',
 bank:'<path d="M3 9 12 4l9 5zM5.5 10.5v6.5M9.5 10.5v6.5M14.5 10.5v6.5M18.5 10.5v6.5M3 20h18"/>',
 flag:'<path d="M5 21V4h12l-2.5 4L17 12H5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 sort:'<path d="M8 4v16M4 16l4 4 4-4M16 20V4M12 8l4-4 4 4"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4.2-4.2"/>',
 eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 coin:'<circle cx="12" cy="12" r="9"/><path d="M14.5 9c-.4-.9-1.4-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2 0 2.6 5 1.4 5 4 0 1.2-1.1 2-2.5 2-1.1 0-2.1-.6-2.5-1.5M12 6v1.5M12 16.5V18"/>',
 phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 hourglass:'<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/><path d="M9 19c1-1.3 2-1.7 3-1.7s2 .4 3 1.7"/>',
 money:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v5M18 9.5v5"/>',
 brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
 box:'<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
 bars:'<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>',
 network:'<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M7.5 12H12M12 5v14M12 5h4.5M12 19h4.5"/>',
 inbox:'<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5 5h14l2 8v6H3v-6z"/>',
 send:'<path d="M3 11 21 3l-6 18-3.5-7.5z" fill="currentColor"/>',
 video:'<rect x="2" y="6" width="13" height="12" rx="2"/><path d="m15 10 6-3v10l-6-3"/>',
 dots:'<circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8.5" cy="9" r="1.6"/><path d="m3.5 17 5-4 3.5 2.5 4-4 4.5 4"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
 smile:'<rect x="3.5" y="3.5" width="17" height="17" rx="6"/><path d="M8.5 14c1.8 2 5.2 2 7 0M9 9.5h.01M15 9.5h.01"/>'
};

// LÕI SAB: điều phối màn hình, nút bấm, sổ chung. Không chứa nội dung riêng của khách hay của tính năng nào.
// Lúc tạo gói, CLIENT, DATA, MANIFESTS, THEME và ICONS được nhúng sẵn phía trên.
const FEATURES = new Map();
let S; // Trạng thái của lượt bấm hiện tại, khung truyền vào.

const esc = (value) => String(value ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const number = (value) => Math.round(value).toLocaleString('vi-VN');
const money = (value) => `${number(value)}đ`;
const icon = (name, size = 22, stroke = 1.8) => `<svg aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(ICONS, name) ? ICONS[name] : ICONS.info}</svg>`;

// Thuộc tính của nút: act('offers:claim', 'v1'), act('do:contact.ask', {...}), act('core:back').
const act = (action, value) => `data-action="${esc(action)}"${value === undefined ? '' : ` data-value="${esc(JSON.stringify(value))}"`}`;
const brandMark = (className = '') => CLIENT.brand.logo
  ? `<img class="${className}" src="${esc(CLIENT.brand.logo)}" alt="${esc(CLIENT.brand.name)}">`
  : `<span class="${className} mark" aria-hidden="true">${esc((CLIENT.brand.shortName || CLIENT.brand.name)[0])}</span>`;

const clock = (end) => { const left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); return [left / 3600, left % 3600 / 60, left % 60].map((part) => String(Math.floor(part)).padStart(2, '0')).join(':'); };

const ui = {
  esc, number, money, icon, act, brandMark,
  chevron: () => icon('chev', 20, 1.6),
  demoTag: () => '<span class="demo-tag">MINH HỌA</span>',
  row: ({ icon: name, label, right = '', action, value }) => `<button type="button" class="mrow" ${act(action, value)}><span class="mi">${icon(name, 24, 1.4)}</span><span class="lb">${esc(label)}</span>${right ? `<span class="rt">${esc(right)}</span>` : ''}${ui.chevron()}</button>`,
  empty: ({ icon: name, title, text, button = '' }) => `<div class="center">${icon(name, 48, 1.2)}<h2>${esc(title)}</h2><p>${esc(text)}</p>${button}</div>`,
  // Đồng hồ đếm ngược, lõi tự cập nhật mỗi giây và vẽ lại màn hình khi hết giờ.
  countdown: (end) => `<b class="count" data-countdown="${end}">${clock(end)}</b>`,
  sheetHead: (title) => `<div class="sh-head"><button type="button" class="x" ${act('core:close')} aria-label="Đóng">${icon('x', 24, 1.6)}</button><b>${esc(title)}</b></div>`,
  // Hình mã QR minh họa, không quét được.
  qr(text) {
    let seed = [...text].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 233280, 11), dots = '';
    const random = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const corner = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" rx="1.6" fill="#111"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" rx="1" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx=".7" fill="#111"/>`;
    for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) {
      if ((x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16) || (x > 8 && x < 16 && y > 9 && y < 15)) continue;
      if (random() < .48) dots += `<circle cx="${x + .5}" cy="${y + .5}" r=".43" fill="#111"/>`;
    }
    return `<div class="qrbox"><svg aria-hidden="true" viewBox="0 0 25 25" width="176" height="176">${dots}${corner(0, 0)}${corner(18, 0)}${corner(0, 18)}</svg>${brandMark('ql')}</div>`;
  }
};

// ---- Nối các tính năng với nhau ----
const enabled = () => [...FEATURES].map(([id, feature]) => ({ id, ...feature }));

// Ai nhận việc này? Tính năng trước, lõi sau. Không có ai thì nút không hiện.
function handlerOf(intent) {
  const owner = enabled().find((feature) => feature.handles?.[intent]);
  return owner ? owner.handles[intent] : CORE.handles[intent]?.();
}

const SAB = {
  ui, client: CLIENT, theme: THEME,
  feature(id, definition) { FEATURES.set(id, definition); },
  data: (id) => DATA[id],
  option: (id, name) => CLIENT.options?.[id]?.[name] ?? MANIFESTS[id]?.options?.[name]?.default,

  // Sổ chung (mọi tính năng đọc được) và ngăn riêng của từng tính năng.
  get shared() { return S.shared; },
  my: (id) => S.features[id],
  get form() { return S.form; },
  get params() { return S.nav.params; },

  can: (intent) => Boolean(handlerOf(intent)),
  do(intent, payload) { handlerOf(intent)?.(payload); },
  emit(event, payload) { for (const feature of enabled()) feature.listens?.[event]?.(payload); },
  // Đọc dữ liệu tính năng khác mở ra, ví dụ SAB.read('product', id). Tính năng đó tắt thì trả về undefined.
  read: (name, key) => enabled().find((feature) => feature.provides?.[name])?.provides[name](key),
  slot: (name, payload) => [...enabled(), { ...CORE, id: 'core' }]
    .flatMap((feature) => { const part = feature.slots?.[name]?.(payload); return part ? [{ owner: feature.id, ...part }] : []; })
    .sort((a, b) => (a.order ?? 50) - (b.order ?? 50)),

  // Điều hướng.
  go(screen, params = {}) {
    S.nav.stack.push({ screen: S.nav.screen, params: S.nav.params });
    Object.assign(S.nav, { screen, params, sheet: null, overlay: null });
  },
  root(screen, params = {}) { S.nav = { screen, params, stack: [], sheet: null, overlay: null }; },
  back() {
    const previous = S.nav.stack.pop() || { screen: 'home', params: {} };
    Object.assign(S.nav, previous, { sheet: null, overlay: null });
  },
  sheet(name, params = {}) { S.nav.overlay = null; S.nav.sheet = { name, params }; },
  overlay(name, params = {}) { S.nav.sheet = null; S.nav.overlay = { name, params }; },
  close() { S.nav.sheet = null; S.nav.overlay = null; S.resume = null; },
  toast(text) { S.toast = text; },

  // Khách chưa đăng ký: mở bảng đăng ký, xong thì làm tiếp việc đang dở.
  // invite: mời quan tâm OA trước rồi mới tới bảng đăng ký, nếu đang bật Zalo OA.
  needMember(action, value, { invite = false } = {}) {
    if (S.shared.member) return false;
    S.resume = action ? { action, value } : null;
    if (invite && SAB.can('oa.invite')) SAB.do('oa.invite'); else SAB.sheet('register');
    return true;
  }
};

const find = (kind, name) => [CORE, ...FEATURES.values()].find((feature) => feature[kind]?.[name])?.[kind][name];

function dispatch(action, value) {
  const split = action.indexOf(':'), owner = action.slice(0, split), name = action.slice(split + 1);
  if (owner === 'do') return SAB.do(name, value);
  const handler = (owner === 'core' ? CORE : FEATURES.get(owner))?.actions?.[name];
  if (!handler) throw new Error(`Nút không có nơi xử lý: ${action}`);
  handler(value);
}

// ---- Danh sách tính năng và cột mô tả bên ngoài điện thoại ----
const fillBrand = (text) => text.replaceAll('{brand}', CLIENT.brand.name);
function panelOf(id, manifest) {
  const has = (entry) => [].concat(entry.when || []).every((need) => FEATURES.has(need));
  const texts = ({ intro, purpose, steps }) => ({ intro: fillBrand(intro), purpose: fillBrand(purpose), steps: fillBrand(steps) });
  return {
    id, icon: manifest.icon, name: CLIENT.options?.[id]?.label || manifest.name, short: manifest.name, ...texts(manifest.panel),
    // Tính năng khác góp thêm mục con qua panel.subsFor, ví dụ mẫu tin Zalo của Thanh toán.
    subs: [...(manifest.panel.subs || []), ...enabled().flatMap((feature) => MANIFESTS[feature.id].panel.subsFor?.[id] || [])].filter(has).map((sub) => ({ id: sub.id, icon: sub.icon || manifest.icon, name: sub.name, ...texts(sub) }))
  };
}

// Mở từ danh sách bên ngoài điện thoại.
function open(id) {
  SAB.root('home');
  S.toast = ''; S.resume = null; S.form = {};
  const opener = find('open', id);
  if (opener) opener();
  else if (find('screens', id)) SAB.root(id);
}

function initial() {
  S = { message: '', toast: '', form: {}, resume: null, acted: false,
    nav: { screen: 'home', params: {}, stack: [], sheet: null, overlay: null },
    shared: { member: { ...CLIENT.member }, orders: [], pointEntries: [], bookings: [], usedVouchers: [], oaFollowed: false },
    features: {} };
  for (const feature of enabled()) S.features[feature.id] = feature.initial ? feature.initial() : {};
  return S;
}

// ---- Vẽ màn hình ----
function header(view, isRoot) {
  const extra = SAB.slot('header.action').map((part) => part.html).join('');
  if (view.profile) return `<header class="top"><div class="hrow home">${view.profile}${extra}</div></header>`;
  const left = isRoot ? `<button type="button" class="hbtn" ${act('core:home')} aria-label="Trang chủ">${icon('home')}</button>`
    : `<button type="button" class="hbtn" ${act('core:back')} aria-label="Quay lại">${icon('back', 22)}</button>`;
  return `<header class="top"><div class="hrow">${left}<span class="t">${esc(view.title)}</span>${extra}</div></header>`;
}

// Trang chủ đầu, Tài khoản cuối, giữa tối đa 3 tính năng đang bật.
function tabs() {
  const order = CLIENT.tabs || ['products', 'cart', 'booking', 'offers', 'news'];
  const rank = (part) => { const index = order.indexOf(part.owner); return index < 0 ? order.length : index; };
  const middle = SAB.slot('tab').filter((part) => !CLIENT.tabs || order.includes(part.owner)).sort((a, b) => rank(a) - rank(b)).slice(0, 3);
  return [{ icon: 'home', label: 'Trang chủ', screen: 'home', action: 'core:home' }, ...middle, { icon: 'user', label: 'Tài khoản', screen: 'account', action: 'core:account' }];
}
function tabBar() {
  const list = tabs();
  if (S.nav.stack.length || !list.some((tab) => tab.screen === S.nav.screen)) return '';
  const current = list.find((tab) => tab.sheet && tab.sheet === S.nav.sheet?.name) || list.find((tab) => tab.screen === S.nav.screen);
  return `<nav class="tabs" style="--count:${list.length}" aria-label="Điều hướng">${list.map((tab) => `<button type="button" ${act(tab.action)}${tab === current ? ' aria-current="page"' : ''}>${icon(tab.icon, 18)}<span>${esc(tab.label)}</span></button>`).join('')}</nav>`;
}

let drawn = 0;
function render(id, state) {
  S = state;
  const before = S.acted;
  S.acted = false;
  if (!before) open(id);
  const { nav } = S;
  const view = find('screens', nav.screen)(nav.params);
  const top = header(view, !nav.stack.length);
  const sheet = nav.sheet && find('sheets', nav.sheet.name)(nav.sheet.params);
  const overlay = nav.overlay && find('overlays', nav.overlay.name)(nav.overlay.params);
  const still = (kind) => (before && before[kind] === nav[kind]?.name ? ' still' : '');
  const key = `${nav.screen}:${JSON.stringify(nav.params)}`;
  const view_id = ++drawn;
  mount(view_id, before?.scroll || {});
  const pinned = !view.profile || nav.screen !== 'home'; // Đầu trang của Trang chủ cuộn theo nội dung.
  return `<div class="sab" data-view="${view_id}">${pinned ? top : ''}<div class="body" data-scroll="${esc(key)}">${pinned ? '' : top}${view.body}</div>`
    + (view.footer ? `<div class="foot ${view.footerClass || ''}">${view.footer}</div>` : '') + tabBar()
    + (sheet ? `<div class="lay${still('sheet')}"><button type="button" class="mask" ${act('core:close')} aria-label="Đóng"></button><div class="sheet" data-scroll="sheet:${esc(nav.sheet.name)}">${sheet}</div></div>` : '')
    + (overlay ? `<div class="lay${still('overlay')}">${overlay}</div>` : '')
    + (S.toast ? `<div class="toast" role="status">${esc(S.toast)}</div>` : '') + '</div>';
}

function mount(id, scroll) {
  if (typeof document === 'undefined') return;
  queueMicrotask(() => {
    for (const box of document.querySelectorAll(`[data-view="${id}"] [data-scroll]`)) box.scrollTop = scroll[box.dataset.scroll] || 0;
    document.querySelector(`[data-view="${id}"] .toast`)?.addEventListener('animationend', (event) => event.target.remove(), { once: true });
    const root = document.querySelector(`[data-view="${id}"]`), count = root?.querySelector('[data-countdown]'), state = S;
    if (!count) return;
    const timer = setInterval(() => {
      if (!root.isConnected) return clearInterval(timer);
      const end = Number(count.dataset.countdown);
      for (const node of root.querySelectorAll('[data-countdown]')) node.textContent = clock(end);
      if (end > Date.now()) return;
      clearInterval(timer);
      state.acted = { sheet: state.nav.sheet?.name, overlay: state.nav.overlay?.name, scroll: scrollOf(root) };
      window.cnvMiniDemo.redraw?.();
    }, 1000);
  });
}

const scrollOf = (root) => Object.fromEntries([...(root?.querySelectorAll('[data-scroll]') || [])].map((box) => [box.dataset.scroll, box.scrollTop]));

function handle(button, state) {
  S = state;
  const { action, value } = button.dataset;
  if (!action) return;
  const root = button.closest('.sab');
  for (const input of root?.querySelectorAll('[data-bind]') || []) S.form[input.dataset.bind] = input.type === 'checkbox' ? input.checked : input.value;
  S.acted = { sheet: S.nav.sheet?.name, overlay: S.nav.overlay?.name, scroll: scrollOf(root) };
  S.toast = '';
  dispatch(action, value === undefined ? undefined : JSON.parse(value));
}

// Màn hình đang xem thuộc mục nào trong danh sách bên ngoài.
function where(state) {
  const name = state.nav.screen, layer = state.nav.sheet?.name || state.nav.overlay?.name;
  // Tính năng chỉ có lớp phủ, không có màn hình riêng, ví dụ Giỏ hàng.
  const owner = layer && enabled().find((feature) => !feature.screens && (feature.sheets?.[layer] || feature.overlays?.[layer]));
  if (owner) return owner.id;
  if (CORE.screens[name]) return name === 'account' || name === 'profile' ? 'account' : 'home';
  return enabled().find((feature) => feature.screens?.[name])?.id;
}

// MÀN HÌNH CỦA LÕI: Trang chủ, Tài khoản, Chỉnh sửa thông tin, đăng ký thành viên, gọi hotline.
function greeting(big) {
  const member = S.shared.member;
  if (!member) return `<button type="button" class="hi" ${act('core:register')}><span class="ava g">${icon('user', 22)}</span><span><b>Xin chào, Khách</b><small>Chạm để đăng ký thành viên</small></span></button>`;
  return `<div class="hi${big ? ' acc' : ''}"><span class="ava">${esc(member.name[0])}</span><span><b>${big ? '' : 'Xin chào, '}${esc(member.name)}</b><small>${esc(member.phone)}</small></span></div>`;
}

function shortcuts() {
  const chosen = CLIENT.shortcuts;
  let list = SAB.slot('home.shortcut');
  if (chosen) list = chosen.map((id) => list.find((part) => part.owner === (id === 'account' ? 'core' : id))).filter(Boolean);
  // Tài khoản đã có ở tab dưới: lẻ một nút sang dòng mới thì bỏ bớt nó.
  else if (list.length % 4 === 1) list = list.filter((part) => part.owner !== 'core');
  list = list.slice(0, 8);
  // Chỉ còn mỗi lối tắt Tài khoản thì bỏ cả khối, vì tab dưới đã có.
  if (!list.some((part) => part.owner !== 'core')) return '';
  return `<div class="shortcuts" style="--count:${Math.min(4, list.length)}">${list.map((part) => `<button type="button" ${act(part.action)}><span class="sic">${icon(part.icon)}</span>${esc(part.label)}</button>`).join('')}</div>`;
}

const CORE = {
  handles: {
    // Tính năng chat (Zalo OA) nhận việc này trước; không có thì gọi hotline.
    'contact.ask': () => CLIENT.contact?.hotline ? (payload) => SAB.sheet('hotline', payload) : undefined
  },
  slots: {
    'home.shortcut': () => ({ icon: 'user', label: 'Tài khoản', action: 'core:account', order: 99 })
  },
  open: {
    guest() { S.shared.member = null; SAB.needMember(null, null, { invite: true }); }
  },
  screens: {
    home() {
      const { brand } = CLIENT;
      const blocks = SAB.slot('home.block').map((part) => part.html).join('');
      const banner = brand.banner ? `<img src="${esc(brand.banner)}" alt="${esc(brand.bannerAlt || brand.name)}">`
        : `<div class="bnr-text"><b>${esc(brand.name)}</b>${brand.tagline ? `<span>${esc(brand.tagline)}</span>` : ''}</div>`;
      return { title: brand.name, profile: greeting(), body: `<div class="hero-wrap"><div class="bnr">${banner}</div></div>${shortcuts()}${blocks}` };
    },
    account() {
      const guest = !S.shared.member;
      const benefits = SAB.slot('register.benefit').map((part) => part.text);
      const summary = guest
        ? `<button type="button" class="regc" ${act('core:register')}><span class="av">${icon('user', 26, 1.6)}</span><span class="t"><b>Đăng ký thành viên</b><small>${esc(benefits.join(', ') || 'Lưu thông tin cho lần sau')}</small></span>${ui.chevron()}</button>`
        : SAB.slot('account.summary').map((part) => part.html).join('');
      const rows = [{ icon: 'gear', label: 'Chỉnh sửa thông tin', action: 'core:profile', order: 0 }, ...SAB.slot('account.row')].sort((a, b) => (a.order ?? 50) - (b.order ?? 50));
      return { title: 'Tài khoản', profile: greeting(true), body: `${summary ? `<div class="hero-wrap acc"><div class="acc-card">${summary}</div></div>` : ''}
        <div class="mlist">${rows.map((row) => ui.row(guest ? { ...row, action: 'core:register', value: undefined } : row) + (guest ? '' : row.after || '')).join('')}</div>
        <section class="qr"><p>Chia sẻ mã QR này để kết bạn nhanh chóng, bảo mật</p>${brandMark('lg')}<h3>${esc(CLIENT.brand.name)}</h3>${ui.qr(CLIENT.brand.name)}
        <div class="qra"><button type="button" ${act('core:qr', 'save')}>${icon('download', 20, 1.6)} Tải xuống</button><button type="button" ${act('core:qr', 'share')}>${icon('share', 20, 1.6)} Chia sẻ</button></div></section>
        <div class="pwr">POWERED BY CNV CDP</div>` };
    },
    profile() {
      const member = S.shared.member;
      const field = (label, name, type = 'text') => `<label>${label}<input type="${type}" data-bind="profile.${name}" value="${esc(member[name])}"></label>`;
      return { title: 'Chỉnh sửa thông tin', footer: `<button type="button" class="bigbtn" ${act('core:saveProfile')}>Lưu thông tin</button>`,
        body: `<div class="form">${field('Họ và tên', 'name')}<label>Số điện thoại<input value="${esc(member.phone)}" readonly></label>${field('Ngày sinh', 'birth', 'date')}
        <label>Giới tính<select data-bind="profile.gender">${['Nữ', 'Nam', 'Khác'].map((value) => `<option${member.gender === value ? ' selected' : ''}>${value}</option>`).join('')}</select></label>${field('Email', 'email', 'email')}</div>
        <p class="hint">Số điện thoại lấy từ Zalo, dùng để định danh khách hàng trên CNV CDP.</p>` };
    }
  },
  sheets: {
    register() {
      const { name } = CLIENT.member, brand = esc(CLIENT.brand.name);
      return `<div class="grab"></div><div class="zsheet">${brandMark('lg')}<h3>Cho phép ${brand} nhận các thông tin của bạn</h3><p>${brand} cần các thông tin dưới đây từ tài khoản Zalo của bạn để phục vụ bạn trong quá trình sử dụng.</p>
        <div class="zrows"><div class="zrow"><span class="zi">${icon('user', 26, 1.5)}</span><span class="m"><b>${esc(name)}</b><small>Tên, ảnh đại diện Zalo</small></span></div><div class="zrow"><span class="zi">${icon('phone', 26, 1.5)}</span><span class="m"><b>Số điện thoại liên kết với Zalo</b></span></div></div>
        <div class="zbtns"><button type="button" ${act('core:refuse')}>Từ chối</button><button type="button" class="p" ${act('core:accept')}>Cho phép</button></div></div>`;
    },
    hotline({ about: subject } = {}) {
      const { hotline } = CLIENT.contact;
      const unconfirmed = (CLIENT.needsConfirm || []).some((note) => note.startsWith('contact.hotline'));
      return `${ui.sheetHead('Liên hệ tư vấn')}<div class="call">${icon('phone', 40, 1.4)}<b>${esc(hotline)}</b>${unconfirmed ? ui.demoTag() : ''}<p>${subject ? `Bạn đang quan tâm: ${esc(subject)}` : `Nhân viên ${esc(CLIENT.brand.name)} sẵn sàng tư vấn cho bạn.`}</p><button type="button" class="bigbtn" ${act('core:call')}>Gọi ngay</button></div>`;
    }
  },
  actions: {
    home: () => SAB.root('home'),
    account: () => SAB.root('account'),
    back: () => SAB.back(),
    close: () => SAB.close(),
    register() { SAB.needMember(); },
    refuse() { SAB.close(); SAB.toast('Bạn có thể đăng ký thành viên bất cứ lúc nào'); },
    accept() {
      const resume = S.resume;
      S.shared.member = { ...CLIENT.member };
      SAB.close();
      SAB.toast('Đăng ký thành viên thành công');
      SAB.emit('member.registered');
      if (resume) dispatch(resume.action, resume.value);
    },
    profile() { if (!SAB.needMember('core:profile')) SAB.go('profile'); },
    saveProfile() {
      const member = { ...S.shared.member };
      for (const name of ['name', 'birth', 'gender', 'email']) member[name] = String(S.form[`profile.${name}`] ?? '').trim();
      if (!member.name) return SAB.toast('Vui lòng nhập họ và tên');
      S.shared.member = member;
      SAB.back();
      SAB.toast('Đã lưu thông tin');
    },
    qr: (kind) => SAB.toast(kind === 'save' ? 'Đã tải mã QR về máy (mô phỏng)' : 'Mở chia sẻ mã QR qua Zalo (mô phỏng)'),
    call() { SAB.close(); SAB.toast(`Đang gọi ${CLIENT.contact.hotline} (mô phỏng)`); }
  }
};

const CORE_PANEL = {
  home: { name: 'Trang chủ', icon: 'home', panel: { intro: 'Màn hình đầu tiên khi khách mở Mini App {brand}.', purpose: 'Giúp khách truy cập nhanh các nội dung chính.', steps: 'Chọn một lối tắt, một mục trên trang hoặc tab bên dưới.', subs: [
    { id: 'guest', name: 'Khách chưa đăng ký', icon: 'user', intro: 'Trải nghiệm Mini App khi chưa là thành viên.', purpose: 'Mô phỏng bước xin quyền tên và số điện thoại để đăng ký.', steps: 'Chọn Từ chối để xem tự do hoặc Cho phép để trở thành thành viên.' }] } },
  account: { name: 'Tài khoản', icon: 'user', panel: { intro: 'Khu vực thông tin cá nhân của thành viên.', purpose: 'Cho khách xem và cập nhật thông tin của mình.', steps: 'Chọn một mục trong Tài khoản để mở màn hình tương ứng.' } }
};

(() => {
const { esc, money, icon, act, chevron } = SAB.ui;
const ID = 'products';
const { products, categories } = SAB.data(ID);
const label = SAB.option(ID, 'label');
const byId = (id) => products.find((product) => product.id === String(id));

// Giá đang áp dụng. Flash Sale đổi giá qua chỗ gắn product.price.
function priceOf(product) {
  const offer = SAB.slot('product.price', product)[0];
  return offer ? { now: offer.price, old: product.price } : { now: product.price, old: product.oldPrice };
}
function priceTag(product) {
  const { now, old } = priceOf(product);
  if (now == null) return '<span class="price">Giá liên hệ</span>';
  return `<span class="price">${money(now)}</span>${old > now ? `<span class="old">${money(old)}</span>` : ''}`;
}
const photo = (product) => product.image ? `<img class="pr-img" src="${esc(product.image)}" alt="${esc(product.name)}">` : `<span class="pr-none">${icon('box', 44, 1)}</span>`;
const badge = (product) => SAB.slot('product.badge', product).map((part) => part.html).join('');
// Món đã có khu riêng ở Trang chủ (ví dụ Flash Sale) thì không lặp lại ở khu nổi bật.
const featured = () => products.filter((product) => !SAB.slot('product.section', product).length).slice(0, SAB.option(ID, 'featured'));
const sellable = (product, intent) => priceOf(product).now != null && product.stock !== 0 && SAB.can(intent);

const card = (product) => `<div class="pr-card"><button type="button" class="pr-link" ${act('do:product.open', product.id)}><span class="pr-im">${photo(product)}</span><span class="pr-in"><span class="n">${esc(product.name)}</span><span class="sz">${esc(product.size)}</span><span class="pr">${priceTag(product)}</span></span></button>${badge(product) ? `<div class="pr-badge">${badge(product)}</div>` : ''}${
  sellable(product, 'cart.add') ? `<button type="button" class="pr-plus" ${act('products:pick', { id: product.id, intent: 'cart.add' })} aria-label="Thêm ${esc(product.name)} vào giỏ">${icon('plus', 18, 2.4)}</button>` : ''}</div>`;

// Nút cuối trang: tùy tính năng nào đang bật, xem mục 3 của spec.
function buttons(product) {
  const add = sellable(product, 'cart.add'), buy = sellable(product, 'buy.now'), ask = SAB.can('contact.ask');
  const extra = SAB.slot('product.action', product).map((part) => part.html);
  const main = [...extra];
  if (add) main.push(`<button type="button" class="bo" ${act('products:pick', { id: product.id, intent: 'cart.add' })}>Thêm vào giỏ hàng</button>`);
  if (buy) main.push(`<button type="button" class="bf" ${act('products:pick', { id: product.id, intent: 'buy.now' })}>Mua ngay</button>`);
  else if (ask) main.push(`<button type="button" class="bf" ${act('do:contact.ask', { about: product.name })}>Liên hệ tư vấn</button>`);
  const chat = buy && ask ? `<button type="button" class="pr-chat" ${act('do:contact.ask', { about: product.name })}>${icon('chat', 24, 1.6)}Chat ngay</button>` : '';
  return chat + main.join('');
}

function pick(value) {
  if (SAB.needMember('products:pick', value)) return;
  SAB.my(ID).quantity = 1;
  SAB.sheet('product-quantity', value);
}

const FRIENDS = [['An', '#4a6fa5'], ['Bình', '#9a5279'], ['Chi', '#6f5ba7'], ['Dũng', '#3f7480'], ['Lan', '#a85a16']];
const avatar = ([name, color]) => `<span class="pr-av" style="background:${color}">${name[0]}</span>`;
const shareCard = (product) => `<div class="pr-share"><small>${icon('grid', 12)} Mini App</small><div class="br">${SAB.ui.brandMark('')}${esc(SAB.client.brand.name)}</div><p>${esc(product.name)}</p><div class="pi">${photo(product)}</div></div>`;

SAB.feature(ID, {
  initial: () => ({ category: 0, view: 0, quantity: 1, query: '', friends: [] }),
  provides: {
    product: byId,
    products: () => products,
    productPrice: (id) => byId(id) && priceOf(byId(id)).now,
    productPhoto: (id) => byId(id) ? photo(byId(id)) : ''
  },
  slots: {
    tab: () => ({ icon: 'grid', label, screen: 'products', action: 'do:product.browse' }),
    'home.shortcut': () => ({ icon: 'grid', label, action: 'do:product.browse', order: 10 }),
    'home.block': () => featured().length && ({ order: 20, html: `<div class="sec"><b>${esc(label)} nổi bật</b><button type="button" ${act('do:product.browse')}>Xem tất cả ${icon('chev', 12, 2)}</button></div><div class="pr-grid">${featured().map(card).join('')}</div>` })
  },
  handles: {
    'product.browse': () => SAB.root('products'),
    'product.pick': (value) => pick(value), // { id, intent }: chọn số lượng rồi làm việc intent.
    'product.open': (id) => { SAB.my(ID).view = 0; SAB.go('product-detail', { id }); }
  },
  open: {
    'product-detail': () => { SAB.root('products'); SAB.my(ID).view = 0; SAB.go('product-detail', { id: products[0].id }); }
  },
  screens: {
    products() {
      const my = SAB.my(ID), word = my.query.toLocaleLowerCase('vi');
      const list = products.filter((product) => (!my.category || product.category === categories[my.category - 1]) && product.name.toLocaleLowerCase('vi').includes(word));
      const extra = SAB.slot('products.category').map((part) => `<button type="button" class="chip" ${act(part.action)}>${part.html}</button>`).join('');
      return { title: label, footer: SAB.slot('products.footer').map((part) => part.html).join(''), body: `<div class="pr-search">${icon('search', 18)}<input data-bind="products.q" data-enter="products-find" value="${esc(my.query)}" placeholder="Tìm theo tên" aria-label="Tìm theo tên"><button type="button" id="products-find" ${act('products:search')}>Tìm</button></div>
        <div class="chips">${['Tất cả', ...categories].map((name, index) => `<button type="button" class="chip" aria-pressed="${index === my.category}" ${act('products:category', index)}>${esc(name)}</button>${index ? '' : extra}`).join('')}</div>
        ${list.length ? `<div class="pr-grid">${list.map(card).join('')}</div>` : SAB.ui.empty({ icon: 'search', title: 'Chưa tìm thấy', text: 'Thử từ khóa hoặc danh mục khác.', button: `<button type="button" class="btn" ${act('products:clear')}>Xem tất cả</button>` })}` };
    },
    'product-detail'({ id }) {
      const product = byId(id), images = product.images?.length > 1 ? product.images : null, count = images ? images.length : product.image ? 4 : 1;
      const view = SAB.my(ID).view % count;
      const picture = images ? `<img class="pr-img" src="${esc(images[view])}" alt="${esc(product.name)}">` : `<div class="pr-zoom" style="--zoom:${[1, 1.45, 1.2, .85][view]}">${photo(product)}</div>`;
      const facts = [...(product.attributes || []), { label: 'Danh mục', value: product.category }].filter((fact) => fact.value);
      return { title: `Chi tiết ${label.toLocaleLowerCase('vi')}`, footerClass: 'pr-foot', footer: buttons(product),
        body: `<div class="pr-gal">${picture}<button type="button" class="pr-sh" ${act('products:share', id)} aria-label="Chia sẻ">${icon('share', 24, 1.7)}</button>${count > 1 ? `<button type="button" class="pr-cnt" ${act('products:view')} aria-label="Đổi góc xem ảnh">${view + 1}/${count}</button>` : ''}</div>
        <div class="pr-info"><h1>${esc(product.name)}</h1><div>${priceTag(product)}</div>${badge(product)}</div>
        <button type="button" class="pr-bar" ${act('products:share', id)}><span class="c">${icon('share', 19)}</span><b>Chia sẻ ngay cho bạn bè</b>${icon('arrowR', 24, 1.6)}</button>
        <section class="pr-text"><h3>Thông tin chi tiết</h3><div class="pr-hero">${product.badge ? `<span class="new">${esc(product.badge)}</span>` : ''}<div class="nm">${esc(product.name)}</div>${photo(product)}</div><p>${esc(product.description)}</p><p>${facts.map((fact) => `<b>${esc(fact.label)}:</b> ${esc(fact.value)}`).join('<br>')}</p></section>` };
    }
  },
  sheets: {
    'product-quantity'({ id, intent }) {
      const product = byId(id), { quantity } = SAB.my(ID), max = product.stock ?? 99;
      const step = (by, sign, off) => `<button type="button" ${act('products:quantity', { by, max })}${off ? ' disabled' : ''} aria-label="${by < 0 ? 'Bớt' : 'Thêm'}">${sign}</button>`;
      return `<div class="pr-pick"><span class="th">${photo(product)}</span><div class="m"><b>${esc(product.name)}</b><div>${priceTag(product)}</div>${product.stock == null ? '' : `<small>Kho: ${product.stock}</small>`}</div><button type="button" class="x" ${act('core:close')} aria-label="Đóng">${icon('x', 24, 1.6)}</button></div>
        <div class="pr-qty"><span>Số lượng</span><span class="step">${step(-1, '−', quantity <= 1)}<b>${quantity}</b>${step(1, '+', quantity >= max)}</span></div><button type="button" class="bigbtn" ${act('products:confirm', { id, intent })}>Xác nhận</button>`;
    }
  },
  overlays: {
    'product-share'({ id }) {
      return `<button type="button" class="mask" ${act('core:close')} aria-label="Đóng"></button><div class="pr-modal"><h3>Chia sẻ đường dẫn</h3><p>Chia sẻ ngay ${esc(byId(id).name)} cho bạn bè trên Zalo nhé!</p><div class="two"><button type="button" ${act('products:copy')}>${icon('copy', 26, 1.6)}Sao chép đường dẫn</button><button type="button" class="z" ${act('products:friends', id)}>${icon('chat', 26, 1.6)}Gửi bạn bè trên Zalo</button></div><button type="button" class="skip" ${act('core:close')}>Bỏ qua</button></div>`;
    },
    'product-friends'({ id }) {
      const chosen = SAB.my(ID).friends;
      return `<div class="pr-zalo"><div class="zh"><button type="button" class="x" ${act('core:close')} aria-label="Đóng">${icon('x', 24, 1.6)}</button><div><b>Chia sẻ</b><small>Đã chọn: ${chosen.length}</small></div></div><div class="zl">${FRIENDS.map((friend, index) => `<button type="button" class="zc" aria-pressed="${chosen.includes(index)}" ${act('products:friend', index)}><span class="ck">${chosen.includes(index) ? icon('check', 14, 2.8) : ''}</span>${avatar(friend)}${friend[0]}</button>`).join('')}</div>
        <div class="zp">${shareCard(byId(id))}<button type="button" class="zsend" ${act('products:send', id)}${chosen.length ? '' : ' disabled'}>${icon('send', 20)} Gửi</button></div></div>`;
    },
    'product-sent'({ id }) {
      const { friends } = SAB.my(ID);
      return `<div class="pr-zalo blue"><div class="zh"><button type="button" class="x" ${act('core:close')} aria-label="Quay lại">${icon('back', 24)}</button>${avatar(FRIENDS[friends[0]])}<b>${FRIENDS[friends[0]][0]}</b></div><div class="zchat">${shareCard(byId(id))}<small>Đã gửi${friends.length > 1 ? ` cho ${friends.length} người` : ''}</small></div></div>`;
    }
  },
  actions: {
    category(index) { SAB.my(ID).category = index; },
    search() { SAB.my(ID).query = (SAB.form['products.q'] || '').trim(); if (!SAB.my(ID).query) SAB.toast('Nhập tên cần tìm'); },
    clear() { Object.assign(SAB.my(ID), { query: '', category: 0 }); },
    view() { SAB.my(ID).view += 1; },
    pick: (value) => pick(value),
    quantity({ by, max }) { const my = SAB.my(ID); my.quantity = Math.min(max, Math.max(1, my.quantity + by)); },
    confirm({ id, intent }) { SAB.close(); SAB.do(intent, { id, quantity: SAB.my(ID).quantity }); },
    share(id) { SAB.my(ID).friends = []; SAB.overlay('product-share', { id }); },
    copy() { SAB.close(); SAB.toast('Đã sao chép đường dẫn'); },
    friends(id) { SAB.overlay('product-friends', { id }); },
    friend(index) { const { friends } = SAB.my(ID), at = friends.indexOf(index); if (at < 0) friends.push(index); else friends.splice(at, 1); },
    send(id) { SAB.overlay('product-sent', { id }); SAB.toast('Đã gửi cho bạn bè (mô phỏng)'); }
  }
});
})();
(() => {
const { esc, money, icon, act } = SAB.ui;
const ID = 'cart';
const items = () => Object.entries(SAB.my(ID).items).map(([id, quantity]) => ({ id, quantity, product: SAB.read('product', id), price: SAB.read('productPrice', id) }));
const chosen = () => items().filter(({ id }) => SAB.my(ID).chosen.includes(id));
const count = (list) => list.reduce((sum, item) => sum + item.quantity, 0);
const total = (list) => list.reduce((sum, item) => sum + item.price * item.quantity, 0);
// Có Thanh toán thì đặt hàng, không có thì gửi danh sách món để được tư vấn.
const submitName = () => SAB.can('checkout.start') ? 'Thanh toán ngay' : 'Gửi yêu cầu tư vấn';
const tick = (on) => `<span class="ca-tick${on ? ' on' : ''}">${on ? icon('check', 15, 2.6) : ''}</span>`;

SAB.feature(ID, {
  initial: () => ({ items: {}, chosen: [] }),
  slots: {
    'header.action': () => { const size = count(items()); return { html: `<button type="button" class="hbtn ca-bag" ${act('cart:open')} aria-label="Giỏ hàng (${size} món)">${icon('cart', 21)}${size ? `<em>${size}</em>` : ''}</button>` }; },
    tab: () => ({ icon: 'cart', label: 'Giỏ hàng', sheet: 'cart', action: 'cart:open' }),
    'products.footer': () => { const list = chosen(); return list.length ? { html: `<button type="button" class="ca-mini" ${act('cart:open')} aria-label="Mở giỏ hàng">${icon('cart', 22)} ${count(items())}</button><button type="button" class="bigbtn" ${act('cart:submit')}>${submitName()} · ${money(total(list))}</button>` } : null; }
  },
  handles: {
    'cart.add'({ id, quantity }) {
      const my = SAB.my(ID), max = SAB.read('product', id).stock ?? 99;
      my.items[id] = Math.min(max, (my.items[id] || 0) + quantity);
      if (!my.chosen.includes(id)) my.chosen.push(id);
      SAB.toast('Đã thêm vào giỏ hàng');
    }
  },
  listens: {
    // Đặt hàng từ giỏ xong thì các món đã đặt rời khỏi giỏ. Mua ngay thì giỏ giữ nguyên.
    'order.placed'({ order, source }) {
      if (source !== ID) return;
      const my = SAB.my(ID);
      for (const { id } of order.items) delete my.items[id];
      my.chosen = my.chosen.filter((id) => my.items[id]);
    }
  },
  open: { cart() { SAB.do('product.browse'); SAB.sheet('cart'); } },
  sheets: {
    cart() {
      const list = items(), picked = chosen(), head = SAB.ui.sheetHead('Giỏ hàng');
      if (!list.length) return `${head}${SAB.ui.empty({ icon: 'cart', title: 'Giỏ hàng trống', text: 'Thêm sản phẩm để bắt đầu.', button: `<button type="button" class="btn" ${act('cart:browse')}>Chọn hàng</button>` })}`;
      return `${head}<div class="ca-all"><button type="button" aria-pressed="${picked.length === list.length}" ${act('cart:all')}>${tick(picked.length === list.length)}Đã chọn (${count(picked)})</button>${picked.length ? `<button type="button" class="ca-del" ${act('cart:clear')}>Xóa món đã chọn</button>` : ''}</div>
        ${list.map(({ id, quantity, product, price }) => { const on = picked.some((item) => item.id === id); return `<div class="ca-item"><button type="button" class="ca-pick" aria-pressed="${on}" ${act('cart:toggle', id)} aria-label="Chọn ${esc(product.name)}">${tick(on)}</button><span class="th">${SAB.read('productPhoto', id)}</span><div class="m"><b>${esc(product.name)}</b><small>${esc(product.size)}</small><strong>${money(price)}</strong><div class="line"><span class="step"><button type="button" ${act('cart:change', { id, by: -1 })}${quantity <= 1 ? ' disabled' : ''} aria-label="Bớt">−</button><b>${quantity}</b><button type="button" ${act('cart:change', { id, by: 1 })}${quantity >= (product.stock ?? 99) ? ' disabled' : ''} aria-label="Thêm">+</button></span><button type="button" class="ca-del" ${act('cart:remove', id)}>Xóa</button></div></div></div>`; }).join('')}
        <div class="ca-sum">${picked.length ? `<span>Tạm tính</span><b>${money(total(picked))}</b>` : '<span>Chưa chọn món nào</span>'}</div><button type="button" class="bigbtn" ${act('cart:submit')}>${submitName()}</button>`;
    }
  },
  actions: {
    open: () => SAB.sheet('cart'),
    browse: () => SAB.do('product.browse'),
    toggle(id) { const my = SAB.my(ID); my.chosen = my.chosen.includes(id) ? my.chosen.filter((item) => item !== id) : [...my.chosen, id]; },
    all() { const my = SAB.my(ID), ids = Object.keys(my.items); my.chosen = my.chosen.length === ids.length ? [] : ids; },
    change({ id, by }) { const my = SAB.my(ID); my.items[id] = Math.min(SAB.read('product', id).stock ?? 99, Math.max(1, my.items[id] + by)); },
    remove(id) { const my = SAB.my(ID); delete my.items[id]; my.chosen = my.chosen.filter((item) => item !== id); },
    clear() { const my = SAB.my(ID); for (const id of my.chosen) delete my.items[id]; my.chosen = []; },
    submit() {
      const list = chosen().map(({ id, quantity }) => ({ id, quantity }));
      if (!list.length) return SAB.toast('Vui lòng chọn món trước');
      if (SAB.can('checkout.start')) return SAB.do('checkout.start', { items: list, source: ID });
      SAB.do('contact.ask', { about: chosen().map(({ product, quantity }) => `${product.name} x${quantity}`).join(', ') });
    }
  }
});
})();
(() => {
const { esc, number, money, icon, act } = SAB.ui;
const ID = 'checkout';
const { shipping, payments, areas, address, illustrative } = SAB.data(ID);
const STATUS = [['wait', 'Chờ thanh toán', 'boxclock'], ['process', 'Đang xử lý', 'handbox'], ['shipping', 'Đang giao', 'truck'], ['received', 'Đã nhận', 'star']];
const NEXT = { wait: ['process', 'Tôi đã chuyển khoản'], process: ['shipping', 'Giả lập: cửa hàng giao hàng'], shipping: ['received', 'Đã nhận hàng'] };
const statusName = (id) => STATUS.find(([key]) => key === id)[1];
const way = (id) => payments.find((item) => item.id === id);
const photo = (id) => SAB.read('productPhoto', id);

// Món hàng kèm giá đang áp dụng. Đặt xong thì giá này được ghi lại trong đơn, không tính lại nữa.
const priced = (items) => items.map(({ id, quantity }) => { const product = SAB.read('product', id); return { id, quantity, name: product.name, size: product.size, price: SAB.read('productPrice', id) }; });

// Nơi duy nhất tính tiền: tạm tính, trừ voucher, cộng phí giao.
function totals(items) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const offers = SAB.slot('checkout.discount', { subtotal }), free = SAB.slot('checkout.shipping', { subtotal }).find((part) => part.free);
  const discount = Math.min(subtotal, offers.reduce((sum, part) => sum + part.amount, 0));
  const enough = shipping.freeFrom != null && subtotal >= shipping.freeFrom;
  const ship = enough || free ? 0 : shipping.fee;
  return { subtotal, discount, ship, total: subtotal - discount + ship, shipNote: !ship && shipping.fee ? (enough ? `Đơn từ ${money(shipping.freeFrom)}` : free.label) : '', html: offers.map((part) => part.html).join('') };
}

function createOrder(items, pay, status, sample = false) {
  const my = SAB.my(ID), list = priced(items);
  const { subtotal, discount, ship, total } = sample ? (({ subtotal: sum, ship: fee }) => ({ subtotal: sum, discount: 0, ship: fee, total: sum + fee }))(totals(list)) : totals(list);
  my.count += 1;
  return { id: `DH${100200 + my.count}`, date: new Date().toLocaleDateString('vi-VN'), items: list, subtotal, discount, ship, total, pay, status, sample };
}

function start(items, source) {
  if (SAB.needMember('do:checkout.start', { items, source })) return;
  Object.assign(SAB.my(ID), { items, source });
  SAB.go('checkout');
}
function openAddress(index) {
  const value = SAB.my(ID).addresses[index] || { name: '', phone: '', area: '', line: '', main: false };
  for (const key of ['name', 'phone', 'area', 'line', 'main']) SAB.form[`address.${key}`] = value[key];
  SAB.sheet('checkout-address', { index });
}

const itemRow = (item, quantity = true) => `<div class="ck-item"><span class="th">${photo(item.id)}</span><div class="m">${esc(item.name)}<small>${esc(item.size)}${item.size ? ' · ' : ''}x${item.quantity}</small></div>${quantity ? `<b>${money(item.price * item.quantity)}</b>` : ''}</div>`;

// Đơn mẫu cho các mẫu tin Zalo khi khách chưa đặt đơn nào.
function sampleOrder(status) {
  const my = SAB.my(ID);
  my.sample ||= createOrder(SAB.read('products').filter((item) => SAB.read('productPrice', item.id) != null).slice(0, 2).map(({ id }) => ({ id, quantity: 1 })), payments[payments.length - 1].id, status, true);
  my.sample.status = status;
  return my.sample;
}
const person = () => SAB.shared.member || SAB.client.member;
function message(id, title, status, lines, buttons) {
  return { id, view() {
    const order = sampleOrder(status);
    return { title, time: order.date, lines: lines(order), fields: [['Mã đơn hàng', order.id], ['Ngày đặt', order.date], ['Trạng thái', statusName(status)], ['Tổng tiền', money(order.total)]],
      buttons: buttons || [{ label: 'Xem chi tiết đơn hàng', action: 'checkout:see', value: status }] };
  } };
}
const brand = esc(SAB.client.brand.name);

SAB.feature(ID, {
  initial: () => ({ items: [], source: '', pay: null, addresses: [{ name: SAB.client.member.name, phone: SAB.client.member.phone, ...address, main: true }], chosen: 0, tab: 'wait', count: 0, sample: null }),
  slots: {
    'account.row': () => {
      const orders = SAB.shared.orders, count = (id) => orders.filter((order) => order.status === id).length;
      return { icon: 'clip', label: 'Đơn hàng', right: 'Xem tất cả', action: 'checkout:orders', order: 10,
        after: `<div class="ck-status">${STATUS.map(([id, name, symbol]) => `<button type="button" ${act('checkout:orders', id)}>${icon(symbol, 34, 1.2)}<span>${name}</span>${count(id) ? `<em>${count(id)}</em>` : ''}</button>`).join('')}</div>${SAB.ui.row({ icon: 'book', label: 'Sổ địa chỉ', action: 'checkout:addresses' })}` };
    },
    'oa.message': () => ({ list: [
      message('order', 'Đặt hàng thành công', 'wait', () => [`${brand} cảm ơn <b>${esc(person().name)}</b> đã đặt hàng. Thông tin đơn của bạn:`]),
      message('paid', 'Xác nhận thanh toán thành công', 'process', (order) => [`Xin chào <b>${esc(person().name)}</b>,`, `Đơn hàng <b>${order.id}</b> đã được xác nhận thanh toán.`]),
      message('shipped', 'Đơn hàng đang được giao', 'shipping', (order) => [`<b>${esc(person().name)}</b> ơi, đơn hàng <b>${order.id}</b> đang trên đường tới bạn.`]),
      message('thanks', 'Cảm ơn bạn đã mua hàng', 'received', () => [`Cảm ơn <b>${esc(person().name)}</b> đã chọn ${brand}. Mong bạn hài lòng với sản phẩm vừa nhận.`], [{ label: 'Truy cập Mini App', action: 'core:home' }])
    ] })
  },
  handles: {
    'buy.now': ({ id, quantity }) => start([{ id, quantity }], 'now'),
    'checkout.start': ({ items, source }) => start(items, source)
  },
  open: {
    checkout() { const first = SAB.read('products').find((item) => SAB.read('productPrice', item.id) != null); if (first) start(SAB.my(ID).items.length ? SAB.my(ID).items : [{ id: first.id, quantity: 1 }], SAB.my(ID).source || 'now'); },
    orders() { SAB.root('account'); if (!SAB.needMember('checkout:orders')) SAB.go('orders'); },
    addresses() { SAB.root('account'); if (!SAB.needMember('checkout:addresses')) SAB.go('addresses'); },
    ...Object.fromEntries(['order', 'paid', 'shipped', 'thanks'].map((id) => [`msg-${id}`, () => SAB.do('oa.show', id)]))
  },
  screens: {
    checkout() {
      const my = SAB.my(ID), items = priced(my.items), sum = totals(items), to = my.addresses[my.chosen], pay = way(my.pay);
      const line = (label, value, note = '', kind = '') => `<div class="ck-line ${kind}"><span>${label}${note ? `<small>${esc(note)}</small>` : ''}</span><span>${value}</span></div>`;
      return { title: 'Thanh toán', footerClass: 'ck-foot', footer: `<div class="ck-total"><span>Tổng thanh toán</span><b>${money(sum.total)}</b></div><button type="button" class="bigbtn" ${act('checkout:place')}>Đặt hàng</button>`,
        body: `<section class="ck-box"><div class="hd"><h3>Người nhận hàng</h3><button type="button" ${act('checkout:pickAddress')}>Thay đổi</button></div>${to ? `<p>${icon('user', 18)}<b>${esc(to.name)} | ${esc(to.phone)}</b></p><p>${icon('pin', 18)}${esc(to.line)}, ${esc(to.area)}</p>` : '<p>Chưa có địa chỉ nhận hàng</p>'}</section><div class="ck-mail"></div>
        <section class="ck-box"><h3>Sản phẩm đã chọn (${items.reduce((count, item) => count + item.quantity, 0)})</h3>${items.map((item) => itemRow(item)).join('')}<label class="ck-note">Ghi chú<input data-bind="checkout.note" value="${esc(SAB.form['checkout.note'])}" placeholder="Lưu ý cho người bán"></label></section>
        ${sum.html}
        <section class="ck-box"><h3>Phương thức thanh toán</h3><button type="button" class="ck-way" ${act('checkout:pickPay')}>${icon(pay ? pay.icon : 'wallet', 24, 1.6)}<span>${esc(pay ? pay.label : 'Chọn phương thức thanh toán')}</span>${SAB.ui.chevron()}</button></section>
        <section class="ck-box"><h3>Chi tiết thanh toán</h3>${line('Tạm tính', money(sum.subtotal))}${sum.discount ? line('Giảm giá', `−${money(sum.discount)}`, '', 'less') : ''}${line('Phí vận chuyển', sum.ship ? money(sum.ship) : 'Miễn phí', sum.shipNote)}</section>` };
    },
    orders() {
      const { tab } = SAB.my(ID), orders = SAB.shared.orders, list = orders.filter((order) => order.status === tab);
      const card = (order) => {
        const bank = order.status === 'wait' && way(order.pay)?.bank, next = NEXT[order.status];
        return `<article class="ck-order"><div class="top-line"><span><b>#${order.id}</b> · ${order.date}</span><strong>${statusName(order.status)}</strong></div>${order.items.map((item) => itemRow(item, false)).join('')}
          ${bank ? `<div class="ck-bank"><b>Chuyển khoản tới</b> ${illustrative ? SAB.ui.demoTag() : ''}<br>${esc(bank.name)} · ${esc(bank.number)}<br>${esc(bank.owner)}<br>Nội dung: ${order.id}</div>` : ''}
          <div class="end"><span>${esc(way(order.pay)?.label)}<br><b>Tổng: ${money(order.total)}</b></span>${next ? `<button type="button" ${act('checkout:next', order.id)}>${next[1]}</button>` : order.rated ? '<span>Đã đánh giá</span>' : `<button type="button" ${act('checkout:rate', order.id)}>Đánh giá</button>`}</div></article>`;
      };
      return { title: 'Đơn hàng', body: `<div class="ck-tabs">${STATUS.map(([id, name]) => `<button type="button" aria-pressed="${tab === id}" ${act('checkout:tab', id)}>${name}${orders.some((order) => order.status === id) ? ` (${orders.filter((order) => order.status === id).length})` : ''}</button>`).join('')}</div>
        ${list.length ? list.map(card).join('') : SAB.ui.empty({ icon: 'box', title: 'Chưa có đơn hàng', text: 'Đơn ở trạng thái này sẽ hiện tại đây.', button: `<button type="button" class="btn" ${act('do:product.browse')}>Chọn hàng</button>` })}` };
    },
    addresses({ pick } = {}) {
      const { addresses, chosen } = SAB.my(ID);
      return { title: 'Sổ địa chỉ', body: `${pick ? '<p class="hint">Chọn địa chỉ nhận hàng cho đơn này</p>' : ''}${addresses.map((item, index) => `<button type="button" class="ck-address"${pick ? ` aria-pressed="${index === chosen}"` : ''} ${act(pick ? 'checkout:choose' : 'checkout:edit', index)}><span><b>${esc(item.name)}</b>${esc(item.phone)}<br>${esc(item.line)}, ${esc(item.area)}${item.main ? '<em>Mặc định</em>' : ''}</span>${SAB.ui.chevron()}</button>`).join('')}<button type="button" class="ck-address" ${act('checkout:edit', -1)}><span><b>Thêm địa chỉ mới</b></span>${icon('plus', 24, 1.4)}</button>` };
    }
  },
  sheets: {
    'checkout-pay': () => `${SAB.ui.sheetHead('Phương thức thanh toán')}${payments.map((item) => `<button type="button" class="ck-way" aria-pressed="${SAB.my(ID).pay === item.id}" ${act('checkout:pay', item.id)}>${icon(item.icon, 24, 1.6)}<span>${esc(item.label)}</span>${SAB.my(ID).pay === item.id ? icon('check', 20, 2) : ''}</button>`).join('')}`,
    'checkout-address'({ index }) {
      const value = (key) => SAB.form[`address.${key}`];
      const field = (label, key, hint) => `<label>${label}<input data-bind="address.${key}" value="${esc(value(key))}" placeholder="${hint}"></label>`;
      return `${SAB.ui.sheetHead(index < 0 ? 'Thêm địa chỉ' : 'Sửa địa chỉ')}<div class="ck-form">${field('Họ và tên', 'name', 'Nhập họ và tên')}${field('Số điện thoại', 'phone', 'Nhập số điện thoại')}<label>Khu vực<select data-bind="address.area"><option value="">Chọn khu vực</option>${areas.map((area) => `<option${value('area') === area ? ' selected' : ''}>${esc(area)}</option>`).join('')}</select></label>${field('Địa chỉ cụ thể', 'line', 'Số nhà, tên đường')}<label class="check"><input type="checkbox" data-bind="address.main"${value('main') ? ' checked' : ''}> Đặt làm địa chỉ mặc định</label></div><button type="button" class="bigbtn" ${act('checkout:saveAddress', index)}>Lưu địa chỉ</button>`;
    }
  },
  actions: {
    orders(tab) { if (SAB.needMember('checkout:orders', tab)) return; SAB.my(ID).tab = tab || SAB.shared.orders[0]?.status || 'wait'; SAB.go('orders'); },
    addresses() { if (!SAB.needMember('checkout:addresses')) SAB.go('addresses'); },
    pickAddress: () => SAB.go('addresses', { pick: true }),
    choose(index) { SAB.my(ID).chosen = index; SAB.back(); },
    edit: (index) => openAddress(index),
    saveAddress(index) {
      const my = SAB.my(ID), value = Object.fromEntries(['name', 'phone', 'area', 'line'].map((key) => [key, String(SAB.form[`address.${key}`] || '').trim()]));
      if (Object.values(value).some((text) => !text)) return SAB.toast('Vui lòng nhập đủ thông tin');
      if (!/^0\d{9}$/.test(value.phone.replace(/[\s.]/g, ''))) return SAB.toast('Số điện thoại chưa đúng');
      value.main = Boolean(SAB.form['address.main']) || !my.addresses.some((item, at) => item.main && at !== index);
      if (value.main) for (const item of my.addresses) item.main = false;
      const at = index < 0 ? my.addresses.length : index;
      my.addresses[at] = value;
      if (SAB.params.pick || value.main) my.chosen = at;
      SAB.close();
      SAB.toast('Đã lưu địa chỉ');
    },
    pickPay: () => SAB.sheet('checkout-pay'),
    pay(id) { SAB.my(ID).pay = id; SAB.close(); },
    place() {
      const my = SAB.my(ID);
      if (!my.addresses[my.chosen]) return SAB.toast('Vui lòng thêm địa chỉ nhận hàng');
      if (!my.pay) { SAB.sheet('checkout-pay'); return SAB.toast('Vui lòng chọn phương thức thanh toán'); }
      const order = createOrder(my.items, my.pay, way(my.pay).bank ? 'wait' : 'process');
      SAB.shared.orders.unshift(order);
      SAB.emit('order.placed', { order, source: my.source });
      Object.assign(my, { items: [], source: '', pay: null, tab: order.status });
      delete SAB.form['checkout.note'];
      SAB.root('account');
      SAB.go('orders');
      SAB.toast(order.status === 'wait' ? 'Đặt hàng thành công, vui lòng chuyển khoản' : 'Đặt hàng thành công');
    },
    tab(id) { SAB.my(ID).tab = id; },
    next(id) {
      const order = SAB.shared.orders.find((item) => item.id === id);
      order.status = NEXT[order.status][0];
      SAB.my(ID).tab = order.status;
      if (order.status === 'received') SAB.emit('order.received', { order });
    },
    rate(id) { SAB.shared.orders.find((item) => item.id === id).rated = true; SAB.toast('Cảm ơn bạn đã đánh giá'); },
    // Từ tin Zalo mở đơn mẫu.
    see(status) {
      const order = sampleOrder(status);
      if (!SAB.shared.orders.includes(order)) SAB.shared.orders.unshift(order);
      SAB.root('account');
      SAB.my(ID).tab = status;
      if (!SAB.needMember('checkout:orders', status)) SAB.go('orders');
    }
  }
});
})();
(() => {
const { esc, money, icon, act } = SAB.ui;
const ID = 'flash-sale';
const { minutes, items, illustrative } = SAB.data(ID);
const running = () => SAB.my(ID).end > Date.now();
const offerOf = (product) => running() ? items.find((item) => item.id === product.id && item.sold < item.total) : undefined;
const cut = (item, product) => `−${Math.round((1 - item.price / product.price) * 100)}%`;

// Nút bên cạnh giá theo tính năng đang bật.
function button(product) {
  if (SAB.can('buy.now')) return `<button type="button" ${act('do:product.pick', { id: product.id, intent: 'buy.now' })}>Mua ngay</button>`;
  if (SAB.can('cart.add')) return `<button type="button" ${act('do:product.pick', { id: product.id, intent: 'cart.add' })}>Thêm vào giỏ hàng</button>`;
  return SAB.can('contact.ask') ? `<button type="button" ${act('do:contact.ask', { about: product.name })}>Liên hệ tư vấn</button>` : '';
}

// Thẻ nhỏ xếp một hàng ngang ở Trang chủ, vuốt để xem thêm.
function tile(item) {
  const product = SAB.read('product', item.id), share = Math.round(item.sold / item.total * 100);
  return `<button type="button" class="fl-tile" ${act('do:product.open', item.id)}><span class="off">${cut(item, product)}</span><span class="th">${SAB.read('productPhoto', item.id)}</span><span class="n">${esc(product.name)}</span><span class="price">${money(item.price)}</span><span class="old">${money(product.price)}</span><span class="fl-bar"><i style="width:${share}%"></i><span>${share >= 90 ? 'Sắp hết hàng' : `Đã bán ${item.sold}`}</span></span></button>`;
}
const onSale = () => items.filter((item) => offerOf(item));

SAB.feature(ID, {
  initial: () => ({ end: Date.now() + minutes * 60000 }),
  slots: {
    'home.block': () => onSale().length ? { order: 15, html: `<section class="fl-home"><div class="hd"><b>${icon('flash', 18, 2)} Flash Sale</b>${SAB.ui.countdown(SAB.my(ID).end)}<button type="button" ${act('flash-sale:open')}>Xem tất cả ${icon('chev', 12, 2)}</button></div><div class="fl-row">${onSale().map(tile).join('')}</div></section>` } : null,
    'product.section': (product) => offerOf(product) ? { name: 'flash-sale' } : null,
    'products.category': () => onSale().length ? { html: `${icon('flash', 13, 2.2)} Flash Sale`, action: 'flash-sale:open' } : null,
    'home.shortcut': () => ({ icon: 'flash', label: 'Flash Sale', action: 'flash-sale:open', order: 30 }),
    'product.price': (product) => { const item = offerOf(product); return item ? { price: item.price } : null; },
    'product.badge': (product) => { const item = offerOf(product); return item ? { html: `<span class="fl-badge">${icon('flash', 11, 2.4)} Flash Sale ${cut(item, product)}</span>` } : null; },
    'oa.message': () => ({ list: [{ id: 'flash-sale', view: () => ({ title: 'Flash Sale đang diễn ra', time: 'Hôm nay', lines: [`Xin chào <b>${esc((SAB.shared.member || SAB.client.member).name)}</b>,`, `${esc(SAB.client.brand.name)} đang giảm giá một số sản phẩm, số lượng có hạn.`],
      items: items.slice(0, 3).map((item) => ({ html: SAB.read('productPhoto', item.id), title: SAB.read('product', item.id).name, note: money(item.price), action: 'do:product.open', value: item.id })), buttons: [{ label: 'Xem Flash Sale', action: 'flash-sale:open' }, { label: 'Truy cập Mini App', action: 'core:home' }] }) }] })
  },
  open: { 'msg-flash-sale': () => SAB.do('oa.show', 'flash-sale') },
  screens: {
    'flash-sale'() {
      if (!running()) return { title: 'Flash Sale', body: SAB.ui.empty({ icon: 'clock', title: 'Chương trình đã kết thúc', text: 'Giá các sản phẩm đã trở về giá thường.', button: `<button type="button" class="btn" ${act('do:product.browse')}>Xem tất cả</button>` }) };
      return { title: 'Flash Sale', body: `<section class="fl-hero"><h2>${icon('flash', 22, 2)} FLASH SALE</h2><p>Kết thúc sau ${SAB.ui.countdown(SAB.my(ID).end)}</p><small>Giá giảm tự áp dụng khi mua, số lượng có hạn ${illustrative ? SAB.ui.demoTag() : ''}</small></section>
        ${items.map((item) => { const product = SAB.read('product', item.id), share = Math.round(item.sold / item.total * 100), out = item.sold >= item.total;
          return `<article class="fl-item"><span class="off">${cut(item, product)}</span><span class="th">${SAB.read('productPhoto', item.id)}</span><div class="m"><button type="button" class="n" ${act('do:product.open', item.id)}>${esc(product.name)}</button><small>${esc(product.size)}</small><div><span class="price">${money(item.price)}</span><span class="old">${money(product.price)}</span></div><div class="fl-bar"><i style="width:${share}%"></i><span>${out ? 'Đã hết' : share >= 90 ? 'Sắp hết hàng' : `Đã bán ${item.sold}/${item.total}`}</span></div>${out ? '' : `<div class="go">${button(product)}</div>`}</div></article>`; }).join('')}` };
    }
  },
  actions: { open: () => SAB.root('flash-sale') }
});
})();
(() => {
const { esc, number, money, icon, act, chevron } = SAB.ui;
const ID = 'offers';
const { vouchers, illustrative } = SAB.data(ID);
const byId = (id) => vouchers.find((voucher) => voucher.id === id);
// Hạn tính từ ngày mở demo nên không bao giờ hết hạn giữa buổi trình bày.
const expiry = (voucher) => new Date(Date.now() + (voucher.validDays || 30) * 864e5).toLocaleDateString('vi-VN');
const big = (voucher) => voucher.type === 'percent' ? `${voucher.value}%` : voucher.value % 1000 ? number(voucher.value) : `${number(voucher.value / 1000)}K`;
const uses = (voucher) => SAB.shared.usedVouchers.filter((id) => id === voucher.id).length;
const used = (voucher) => uses(voucher) >= (voucher.maxUses || 1);

// Lý do chưa dùng được; rỗng là dùng được.
function blocked(voucher) {
  if (used(voucher)) return 'Đã dùng';
  if (voucher.condition === 'first-order' && SAB.shared.orders.some((order) => !order.sample)) return 'Chỉ cho đơn đầu tiên';
  if (voucher.condition === 'birthday-month') {
    const month = Number(SAB.shared.member?.birth?.split('-')[1]);
    if (!month) return 'Cần ngày sinh';
    if (month !== new Date().getMonth() + 1) return `Dùng trong tháng ${month}`;
  }
  return '';
}

function card(voucher) {
  const saved = SAB.my(ID).saved.includes(voucher.id), reason = saved && blocked(voucher);
  const button = !saved ? `<button type="button" ${act('offers:save', voucher.id)}>Lưu</button>`
    : reason ? `<span class="of-off">${esc(reason)}</span>` : `<button type="button" class="alt" ${act('do:voucher.open', voucher.id)}>Dùng ngay</button>`;
  return `<article class="of-card"><div class="st">${big(voucher)}<small>GIẢM</small></div><div class="bd"><b>${esc(voucher.title)}</b><p>${esc(voucher.description)}</p><div class="ft"><span>${saved ? `Mã: <strong>${esc(voucher.code)}</strong>` : `HSD: ${expiry(voucher)}`}</span>${button}</div></div></article>`;
}

// Thẻ voucher trong bảng chọn mã lúc thanh toán.
function choice(voucher, subtotal) {
  const reason = blocked(voucher) || (subtotal < (voucher.min || 0) ? `Đơn từ ${money(voucher.min)}` : ''), on = SAB.my(ID).applied === voucher.id;
  return `<article class="of-card"><div class="st">${big(voucher)}<small>GIẢM</small></div><div class="bd"><b>${esc(voucher.title)}</b><p>${esc(voucher.description)}</p><div class="ft"><span>Mã: <strong>${esc(voucher.code)}</strong></span>${
    reason ? `<span class="of-off">${esc(reason)}</span>` : on ? '<span class="of-off">Đang dùng</span>' : `<button type="button" ${act('offers:apply', voucher.id)}>Áp dụng</button>`}</div></div></article>`;
}
const worth = (voucher, subtotal) => blocked(voucher) || subtotal < (voucher.min || 0) ? 0 : Math.min(subtotal, voucher.type === 'percent' ? Math.round(subtotal * voucher.value / 100) : voucher.value);
function apply(voucher) {
  const my = SAB.my(ID);
  my.applied = voucher.id;
  if (!my.saved.includes(voucher.id)) my.saved.push(voucher.id);
  SAB.close();
  SAB.toast(`Đã áp dụng mã ${voucher.code}`);
}

function enter(tab) {
  if (SAB.needMember('offers:open', tab, { invite: true })) return;
  SAB.my(ID).tab = tab;
  SAB.root('offers');
}

SAB.feature(ID, {
  initial: () => ({ tab: 'all', saved: [], applied: null, subtotal: 0 }),
  provides: { vouchers: () => vouchers },
  slots: {
    tab: () => ({ icon: 'ticket', label: 'Ưu đãi', screen: 'offers', action: 'offers:open' }),
    'home.shortcut': () => ({ icon: 'ticket', label: 'Ưu đãi', action: 'offers:open', order: 20 }),
    'account.summary': () => ({ order: 30, html: `<button type="button" class="mrow" ${act('offers:open')}><span class="gi">${icon('gift', 20, 1.6)}</span><span class="lb">Ưu đãi</span>${chevron()}</button>` }),
    // Ô mã giảm giá ở màn hình thanh toán và số tiền được giảm.
    'checkout.discount': ({ subtotal }) => {
      const voucher = byId(SAB.my(ID).applied), amount = voucher ? worth(voucher, subtotal) : 0;
      SAB.my(ID).subtotal = subtotal;
      return { amount, html: `<section class="of-pay"><div class="hd"><h3>Mã giảm giá</h3><button type="button" ${act('offers:choose')}>Xem tất cả</button></div>${voucher
        ? `<div class="on"><span><b>${esc(voucher.code)}</b> · ${esc(voucher.title)}${amount ? '' : ` <em>(${esc(blocked(voucher) || 'chưa đủ điều kiện')})</em>`}</span><button type="button" ${act('offers:unapply')}>Bỏ mã</button></div>`
        : `<div class="in"><input data-bind="offers.code" data-enter="offers-code" value="${esc(SAB.form['offers.code'])}" placeholder="Nhập mã ưu đãi" aria-label="Mã ưu đãi"><button type="button" id="offers-code" ${act('offers:code')}>Áp dụng</button></div>`}</section>` };
    },
    'oa.menu': () => ({ label: 'Ưu đãi', action: 'offers:open' }),
    'oa.message': () => ({ list: [{ id: 'voucher', view: () => ({ title: `${vouchers[0].title}`, time: 'Hôm nay',
      lines: [`Gửi bạn <b>${esc((SAB.shared.member || SAB.client.member).name)}</b>,`, `${esc(SAB.client.brand.name)} dành tặng bạn ưu đãi: ${esc(vouchers[0].description)}`],
      fields: [['Mã ưu đãi', vouchers[0].code], ['Hạn dùng', expiry(vouchers[0])]], buttons: [{ label: 'Xem mã ưu đãi', action: 'offers:receive', value: vouchers[0].id }, { label: 'Truy cập Mini App', action: 'core:home' }] }) }] }),
    'register.benefit': () => ({ order: 20, text: 'Nhận ưu đãi thành viên' })
  },
  handles: {
    'voucher.open': (id) => {
      if (SAB.can('buy.now') && !SAB.option(ID, 'redeemAtStore')) {
        SAB.my(ID).applied = id;
        SAB.do('product.browse');
        SAB.toast('Mã sẽ được áp dụng khi bạn thanh toán');
      } else SAB.go('voucher-code', { id });
    }
  },
  open: { offers: () => enter('all'), 'my-offers': () => enter('mine'), 'msg-voucher': () => SAB.do('oa.show', 'voucher') },
  listens: {
    // Đặt hàng xong thì mã đã giảm tiền được tính là đã dùng.
    'order.placed'({ order }) {
      const my = SAB.my(ID);
      if (my.applied && order.discount) { SAB.shared.usedVouchers.push(my.applied); SAB.emit('voucher.used', { id: my.applied }); }
      my.applied = null;
      delete SAB.form['offers.code'];
    }
  },
  sheets: {
    'offers-choose': () => `${SAB.ui.sheetHead('Chọn mã giảm giá')}<div class="of-list">${vouchers.map((voucher) => choice(voucher, SAB.my(ID).subtotal)).join('')}</div>`
  },
  screens: {
    offers() {
      const { tab, saved } = SAB.my(ID), mine = vouchers.filter((voucher) => saved.includes(voucher.id)), list = tab === 'mine' ? mine : vouchers;
      const button = (id, text) => `<button type="button" aria-pressed="${tab === id}" ${act('offers:tab', id)}>${text}</button>`;
      return { title: 'Ưu đãi', body: `<div class="of-tabs">${button('all', 'Tất cả')}${button('mine', `Ưu đãi của tôi${mine.length ? ` (${mine.length})` : ''}`)}</div>
        ${list.length ? list.map(card).join('') + (illustrative ? `<p class="hint">${SAB.ui.demoTag()} Mức ưu đãi chờ ${esc(SAB.client.brand.name)} xác nhận.</p>` : '')
          : SAB.ui.empty({ icon: 'ticket', title: 'Bạn chưa lưu ưu đãi nào', text: 'Chọn một ưu đãi và bấm Lưu.', button: `<button type="button" class="btn" ${act('offers:tab', 'all')}>Xem tất cả</button>` })}` };
    },
    'voucher-code'({ id }) {
      const voucher = byId(id);
      return { title: 'Mã ưu đãi', footer: `<button type="button" class="bigbtn" ${act('offers:redeem', id)}>Giả lập: nhân viên xác nhận</button>`,
        body: `<section class="of-code"><b>${esc(voucher.title)}</b><p>${voucher.min ? `Cho hóa đơn từ ${money(voucher.min)}` : esc(voucher.description)}</p>${SAB.ui.qr(voucher.code)}<strong>${esc(voucher.code)}</strong><p>Đưa mã này cho nhân viên khi thanh toán tại cửa hàng.</p><small>HSD: ${expiry(voucher)}</small>${SAB.ui.demoTag()}</section>` };
    }
  },
  actions: {
    open: (tab = 'all') => enter(tab),
    tab(tab) { SAB.my(ID).tab = tab; },
    save(id) { SAB.my(ID).saved.push(id); SAB.toast('Đã lưu vào Ưu đãi của tôi'); },
    choose() { SAB.sheet('offers-choose'); },
    apply: (id) => apply(byId(id)),
    unapply() { SAB.my(ID).applied = null; },
    code() {
      const code = (SAB.form['offers.code'] || '').trim().toUpperCase(), voucher = vouchers.find((item) => item.code.toUpperCase() === code), { subtotal } = SAB.my(ID);
      if (!code) return SAB.toast('Nhập mã ưu đãi trước khi áp dụng');
      if (!voucher) return SAB.toast('Mã ưu đãi không hợp lệ');
      if (blocked(voucher)) return SAB.toast(`Mã ${code}: ${blocked(voucher)}`);
      if (subtotal < (voucher.min || 0)) return SAB.toast(`Mã ${code} áp dụng cho đơn từ ${money(voucher.min)}`);
      apply(voucher);
    },
    receive(id) { const { saved } = SAB.my(ID); if (!saved.includes(id)) saved.push(id); enter('mine'); },
    redeem(id) {
      SAB.shared.usedVouchers.push(id);
      SAB.emit('voucher.used', { id });
      SAB.my(ID).tab = 'mine';
      SAB.back();
      SAB.toast('Nhân viên đã xác nhận ưu đãi');
    }
  }
});
})();
(() => {
const { esc, number, money, icon, act, chevron } = SAB.ui;
const ID = 'points';
const { amountPerPoint, storePurchases = [], illustrative } = SAB.data(ID);
const total = () => SAB.shared.pointEntries.reduce((sum, entry) => sum + entry.points, 0);
const factor = () => SAB.slot('points.factor').reduce((value, part) => value * part.factor, 1);
const worth = (amount, times = 1) => Math.floor(amount / amountPerPoint * times + 1e-9);

// Khách trả tiền tại cửa hàng thì hệ thống tự cộng điểm, app chỉ hiển thị.
function payAtStore() {
  if (SAB.needMember('do:store.pay')) return;
  const { amount } = storePurchases[0], points = worth(amount, factor());
  SAB.shared.pointEntries.unshift({ label: 'Thanh toán tại cửa hàng', amount, date: new Date().toLocaleDateString('vi-VN'), points, sample: true });
  SAB.root('account');
  SAB.go('points');
  SAB.toast(`Bạn được cộng ${number(points)} điểm`);
}

SAB.feature(ID, {
  initial() {
    // Không bán qua app thì điểm đến từ các lần mua mẫu tại cửa hàng.
    if (!SAB.can('checkout.start')) for (const { label, amount, daysAgo } of storePurchases) SAB.shared.pointEntries.push({ label, amount, date: new Date(Date.now() - daysAgo * 864e5).toLocaleDateString('vi-VN'), points: worth(amount), sample: true });
    return { factors: {} };
  },
  provides: { points: total },
  handles: { 'store.pay': payAtStore },
  slots: {
    'account.summary': () => {
      const card = SAB.slot('points.card')[0] || { label: 'Điểm tích lũy', action: 'points:open' };
      return { order: 10, html: `<button type="button" class="po-card" ${act(card.action)}><b>${esc(card.label)}</b>${icon(card.icon || 'coin', 20, 1.6)}<strong>${number(total())}</strong>${chevron()}</button>` };
    },
    'account.row': () => ({ icon: 'clock', label: 'Lịch sử tích điểm', action: 'points:open', order: 20 }),
    'oa.message': () => ({ list: [{ id: 'points', view() {
      // Chưa có lần cộng điểm nào thì dùng một lần mua mẫu.
      const last = SAB.shared.pointEntries[0], entry = last || { label: 'Mua tại cửa hàng', points: worth(storePurchases[0].amount) };
      return { title: 'Bạn vừa được cộng điểm', time: 'Vừa xong', lines: [`Xin chào <b>${esc((SAB.shared.member || SAB.client.member).name)}</b>,`, `${esc(SAB.client.brand.name)} vừa cộng <b>${number(entry.points)} điểm</b> cho bạn.`],
        fields: [['Lý do', entry.label], ['Điểm được cộng', `+${number(entry.points)}`], ['Điểm hiện có', number(last ? total() : entry.points)]], buttons: [{ label: 'Xem lịch sử tích điểm', action: 'points:fromOa' }, { label: 'Truy cập Mini App', action: 'core:home' }] };
    } }] }),
    'register.benefit': () => ({ order: 10, text: 'Tích điểm đổi thưởng' })
  },
  listens: {
    // Hệ số lấy theo hạng lúc đặt, điểm cộng khi đã nhận hàng, mỗi đơn một lần.
    'order.placed'({ order }) { SAB.my(ID).factors[order.id] = factor(); },
    'order.received'({ order }) {
      const { factors } = SAB.my(ID);
      if (factors[order.id] === 0) return;
      const points = worth(order.total, factors[order.id] ?? factor());
      factors[order.id] = 0;
      SAB.shared.pointEntries.unshift({ label: `Đơn hàng #${order.id}`, amount: order.total, date: new Date().toLocaleDateString('vi-VN'), points });
      SAB.toast(`Bạn được cộng ${number(points)} điểm`);
    }
  },
  open: { 'msg-points': () => SAB.do('oa.show', 'points'), 'store-pay': payAtStore, points() { SAB.root('account'); if (!SAB.needMember('points:open')) SAB.go('points'); } },
  screens: {
    points() {
      const entries = SAB.shared.pointEntries;
      return { title: 'Lịch sử tích điểm', body: `<section class="po-total"><small>Điểm hiện có</small><strong>${number(total())}</strong><p>${money(amountPerPoint)} được 1 điểm ${illustrative ? SAB.ui.demoTag() : ''}</p></section>${entries.length
        ? `<div class="mlist">${entries.map((entry) => `<div class="po-row"><span>${esc(entry.label)}<small>${entry.date} · ${money(entry.amount)}${entry.sample ? ' · Minh họa' : ''}</small></span><b>+${number(entry.points)}</b></div>`).join('')}</div>`
        : SAB.ui.empty({ icon: 'coin', title: 'Chưa có điểm', text: 'Điểm tự cộng sau khi bạn mua hàng hoặc thanh toán tại cửa hàng.' })}` };
    }
  },
  actions: { fromOa() { SAB.root('account'); if (!SAB.needMember('points:open')) SAB.go('points'); }, open() { if (!SAB.needMember('points:open')) SAB.go('points'); } }
});
})();
(() => {
const { esc, number, icon, act } = SAB.ui;
const ID = 'tiers';
const { tiers, illustrative } = SAB.data(ID);
const points = () => SAB.read('points');
const level = () => tiers.findLastIndex((tier) => points() >= tier.min);

SAB.feature(ID, {
  initial: () => ({ tab: null }),
  slots: {
    'points.card': () => ({ label: tiers[level()].name, icon: 'star', action: 'tiers:open' }),
    'points.factor': () => ({ factor: tiers[level()].factor }),
    'checkout.shipping': () => SAB.shared.member && tiers[level()].freeShipping ? { free: true, label: `Quyền lợi hạng ${tiers[level()].name}` } : null,
    'oa.message': () => ({ list: [{ id: 'tier', view() {
      // Khách còn ở hạng đầu thì tin mẫu báo lên hạng kế tiếp.
      const tier = tiers[level()] === tiers[0] ? tiers[1] || tiers[0] : tiers[level()];
      return { title: `Chúc mừng bạn lên hạng ${tier.name}`, time: 'Hôm nay', lines: [`Xin chào <b>${esc((SAB.shared.member || SAB.client.member).name)}</b>,`, `Bạn đã đủ điểm lên hạng <b>${esc(tier.name)}</b> tại ${esc(SAB.client.brand.name)}.`],
        fields: [['Mốc lên hạng', `${number(tier.min)} điểm`], ...tier.benefits.slice(0, 2).map(({ text }) => ['Quyền lợi', text])], buttons: [{ label: 'Xem quyền lợi', action: 'tiers:fromOa' }, { label: 'Truy cập Mini App', action: 'core:home' }] };
    } }] })
  },
  open: { 'msg-tier': () => SAB.do('oa.show', 'tier'), tiers() { SAB.root('account'); if (!SAB.needMember('tiers:open')) { SAB.my(ID).tab = null; SAB.go('tiers'); } } },
  screens: {
    tiers() {
      const at = level(), have = points(), next = tiers[at + 1], tab = SAB.my(ID).tab ?? at, share = next ? (have - tiers[at].min) / (next.min - tiers[at].min) * 100 : 100;
      return { title: 'Hạng thành viên', body: `<section class="ti-hero"><small>HẠNG THÀNH VIÊN</small><h2>${esc(tiers[at].name)}</h2>${SAB.client.brand.tagline ? `<em>${esc(SAB.client.brand.tagline)}</em>` : ''}<div class="ti-bar"><i style="width:${share}%"></i></div><p>${number(have)} điểm · ${next ? `còn ${number(next.min - have)} điểm nữa để lên ${esc(next.name)}` : 'bạn đang ở hạng cao nhất'}</p></section>
        <section class="ti-box"><div class="ti-tabs">${tiers.map((tier, index) => `<button type="button" aria-pressed="${index === tab}" ${act('tiers:tab', index)}>${icon('star', 18, 1.6)}${esc(tier.name)}</button>`).join('')}</div>
        ${tiers[tab].benefits.map((benefit) => `<p class="ti-benefit">${icon('check', 18, 2.2)}<span>${esc(benefit.text)}</span></p>`).join('')}<p class="hint">Mốc lên hạng: ${number(tiers[tab].min)} điểm ${illustrative ? SAB.ui.demoTag() : ''}</p></section>` };
    }
  },
  actions: {
    fromOa() { SAB.root('account'); if (SAB.needMember('tiers:open')) return; SAB.my(ID).tab = null; SAB.go('tiers'); },
    open() { if (SAB.needMember('tiers:open')) return; SAB.my(ID).tab = null; SAB.go('tiers'); },
    tab(index) { SAB.my(ID).tab = index; }
  }
});
})();
(() => {
const { esc, number, money, icon, act } = SAB.ui;
const ID = 'news';
const { categories, articles, illustrative } = SAB.data(ID);
const picture = (article) => article.image ? `<img src="${esc(article.image)}" alt="">` : icon('news', 34, 1.2);
const meta = (article) => `<small><span>${esc(article.date)}</span>${article.views == null ? '' : `<span>${icon('eye', 14)} ${number(article.views)}</span>`}</small>`;
const card = (article) => `<button type="button" class="ne-card" ${act('news:read', article.id)}><span class="im">${picture(article)}</span><b>${esc(article.title)}</b>${meta(article)}</button>`;

SAB.feature(ID, {
  initial: () => ({ category: 0 }),
  slots: {
    tab: () => ({ icon: 'news', label: 'Tin tức', screen: 'news', action: 'news:open' }),
    'home.shortcut': () => ({ icon: 'news', label: 'Tin tức', action: 'news:open', order: 40 }),
    'home.block': () => ({ order: 40, html: `<div class="sec"><b>Tin tức mới nhất</b><button type="button" ${act('news:open')}>Xem tất cả ${icon('chev', 12, 2)}</button></div><div class="ne-grid home">${articles.slice(0, 2).map(card).join('')}</div>` }),
    // Một bài lớn ở trên, tối đa bốn bài tiếp theo bên dưới.
    'oa.message': () => ({ list: [{ id: 'news', view() {
      const [first, ...more] = articles, opening = String(first.body[0]?.text || first.body[0] || '');
      return { title: first.title, time: 'Hôm nay', lines: [esc(opening.length > 140 ? `${opening.slice(0, 140).replace(/\s+\S*$/, '')}…` : opening)], cover: { html: picture(first), action: 'news:fromOa', value: first.id },
        items: more.slice(0, 4).map((article) => ({ html: picture(article), title: article.title, action: 'news:fromOa', value: article.id })) };
    } }] })
  },
  open: { 'msg-news': () => SAB.do('oa.show', 'news') },
  screens: {
    news() {
      const { category } = SAB.my(ID), list = articles.filter((article) => !category || article.category === categories[category - 1]);
      return { title: 'Tin tức', body: `<div class="ne-tabs">${['Tất cả', ...categories].map((name, index) => `<button type="button" aria-pressed="${index === category}" ${act('news:category', index)}>${esc(name)}</button>`).join('')}</div>${list.length ? `<div class="ne-grid">${list.map(card).join('')}</div>` : SAB.ui.empty({ icon: 'news', title: 'Chưa có bài viết', text: 'Mục này sẽ có bài mới sớm.' })}` };
    },
    article({ id }) {
      const article = articles.find((item) => item.id === id), product = article.product && SAB.read('product', article.product), price = product && SAB.read('productPrice', product.id);
      return { title: 'Tin tức', body: `<article class="ne-read"><div class="im">${picture(article)}</div><div class="tx"><em>${esc(article.category)}</em><h1>${esc(article.title)}</h1>${meta(article)}${article.body.map((part) => `<p>${esc(part.text || part)}</p>`).join('')}${illustrative ? SAB.ui.demoTag() : ''}</div>
        ${product ? `<button type="button" class="ne-item" ${act('do:product.open', product.id)}><span class="th">${SAB.read('productPhoto', product.id)}</span><span class="m"><small>Có trong bài</small><b>${esc(product.name)}</b>${price == null ? 'Giá liên hệ' : money(price)}</span>${SAB.ui.chevron()}</button>` : ''}</article>` };
    }
  },
  actions: {
    open: () => SAB.root('news'),
    category(index) { SAB.my(ID).category = index; },
    fromOa(id) { SAB.root('news'); SAB.go('article', { id }); },
    read: (id) => SAB.go('article', { id })
  }
});
})();
(() => {
const { esc, icon, act, brandMark } = SAB.ui;
const ID = 'zalo-oa';
const oa = SAB.data(ID);
const category = SAB.client.brand.industry || oa.category, intro = SAB.client.brand.intro || oa.intro, { hotline, address } = SAB.client.contact || {};
const unsure = (SAB.client.needsConfirm || []).some((note) => note.startsWith('contact.hotline'));
const messages = () => SAB.slot('oa.message').flatMap((part) => part.list);
const tick = () => `<i class="oa-tick">${icon('check', 9, 4)}</i>`;
const head = () => `<header class="oa-head"><button type="button" class="x" ${act('core:close')} aria-label="Quay lại"><span class="turn">${icon('chev', 26, 1.8)}</span></button><div><b>${esc(oa.name)} ${tick()}</b><small>Tài khoản OA</small></div><span class="menu" aria-hidden="true">${icon('list', 26, 1.6)}</span></header>`;

// Phần dưới giống Zalo: hàng nút nhanh rồi tới ô nhắn tin. Mọi màn OA dùng chung.
function bottom() {
  const quick = [{ label: 'Vào APP', action: 'core:home' }, ...SAB.slot('oa.menu'), { label: 'Tư vấn', action: 'zalo-oa:consult' }, ...(address ? [{ label: 'Bản đồ', action: 'zalo-oa:map' }] : [])];
  return `<div class="oa-quick">${quick.map(({ label, action }) => `<button type="button" ${act(action)}>${esc(label)}</button>`).join('')}</div>
    <div class="oa-type"><i aria-hidden="true">${icon('inbox', 25, 1.5)}</i><i aria-hidden="true">${icon('smile', 25, 1.5)}</i><input data-bind="oa.text" data-enter="oa-send" value="${esc(SAB.form['oa.text'])}" placeholder="Tin nhắn" aria-label="Tin nhắn"><button type="button" id="oa-send" ${act('zalo-oa:send')} aria-label="Gửi">${icon('send', 25, 1.6)}</button><span class="tools" aria-hidden="true">${icon('dots', 24, 1.3)}${icon('mic', 24, 1.5)}${icon('image', 25, 1.5)}</span></div>`;
}
const page = (body) => `<div class="oa-full">${head()}<div class="oa-chat" data-scroll="oa-chat">${body}</div>${bottom()}</div>`;
function say(text) { SAB.my(ID).log.push(text); SAB.form['oa.text'] = ''; SAB.overlay('oa-chat'); }

// Một tin: ảnh lớn, tiêu đề, lời nhắn, bảng thông tin, danh sách bài hoặc món, nút. Thiếu phần nào thì bỏ phần đó.
function card({ cover, title, lines = [], fields = [], items = [], buttons = [] }) {
  const top = `${cover ? `<span class="cover">${cover.html}</span>` : brandMark('lg')}<h3>${esc(title)}</h3>${lines.map((line) => `<p>${line}</p>`).join('')}`;
  return `<section class="oa-card${cover ? ' wide' : ''}">${cover ? `<button type="button" class="first" ${act(cover.action, cover.value)}>${top}</button>` : top}${fields.length ? `<dl>${fields.map(([label, value]) => `<dt>${esc(label)}</dt><dd>${esc(value)}</dd>`).join('')}</dl>` : ''}${items.length ? `<div class="oa-items">${items.map((item) => `<button type="button" class="it" ${act(item.action, item.value)}><span class="im">${item.html}</span><span class="tx">${esc(item.title)}${item.note ? `<b>${esc(item.note)}</b>` : ''}</span></button>`).join('')}</div>` : ''}${buttons.map((button, index) => `<button type="button" class="go${index ? ' alt' : ''}" ${act(button.action, button.value)}>${esc(button.label)}</button>`).join('')}</section>`;
}

SAB.feature(ID, {
  initial: () => ({ log: [] }),
  slots: {
    'home.block': () => SAB.shared.oaFollowed ? null : { order: 10, html: `<section class="oa-invite"><p>Quan tâm Zalo OA để nhận các thông tin mới nhất</p><div>${brandMark('lg')}<b>${esc(oa.name)}</b><button type="button" ${act('zalo-oa:ask')}>Quan tâm</button></div></section>` }
  },
  handles: {
    'contact.ask'(payload) { SAB.form['oa.text'] = payload?.about ? `Tôi cần tư vấn: ${payload.about}` : ''; SAB.overlay('oa-chat'); },
    // Mời quan tâm trước, xong thì tới bảng đăng ký.
    'oa.invite'() { if (SAB.shared.oaFollowed) SAB.sheet('register'); else SAB.sheet('oa-follow', { register: true }); },
    'oa.show': (id) => SAB.overlay('oa-message', { id })
  },
  open: { 'zalo-oa': () => SAB.do('contact.ask') },
  sheets: {
    'oa-follow': ({ register }) => `<div class="grab"></div><div class="zsheet">${brandMark('lg')}<h3>Quan tâm OA ${esc(oa.name)}</h3><p>Để cập nhật thông tin từ ${esc(SAB.client.brand.name)}</p><div class="zrows"><div class="zrow"><span class="zi">${icon('chat', 26, 1.5)}</span><span><b>${esc(oa.name)} ${tick()}</b><small>Official Account</small></span></div></div><div class="zbtns"><button type="button" ${act('zalo-oa:later', { register })}>Để sau</button><button type="button" class="p" ${act('zalo-oa:follow', { register })}>Quan tâm</button></div></div>`
  },
  overlays: {
    'oa-chat'() {
      const { log } = SAB.my(ID);
      return page(`<section class="oa-info">${brandMark('lg')}<b>${esc(oa.name)}</b>${category ? `<p>${icon('brief', 18, 1.6)} ${esc(category)}</p>` : ''}${intro ? `<p class="say">${esc(intro)}</p>` : ''}${address ? `<p>${icon('pin', 18, 1.6)} ${esc(address)}</p>` : ''}${hotline ? `<p>${icon('phone', 18, 1.6)} ${esc(hotline)} ${unsure ? SAB.ui.demoTag() : ''}</p>` : ''}</section>
        <p class="oa-text">Xin chào ${esc(SAB.shared.member?.name || 'bạn')}! ${esc(oa.welcome)}</p>${log.map((text) => `<p class="oa-text me">${esc(text)}</p><p class="oa-text">${esc(oa.reply)}</p>`).join('')}`);
    },
    'oa-message'({ id }) {
      const view = messages().find((item) => item.id === id).view();
      return page(`<span class="oa-time">${esc(view.time)}</span>${card(view)}`);
    }
  },
  actions: {
    ask: () => SAB.sheet('oa-follow', {}),
    later({ register }) { if (register) SAB.sheet('register'); else SAB.close(); },
    follow({ register }) { SAB.shared.oaFollowed = true; if (register) SAB.sheet('register'); else SAB.close(); SAB.toast(`Đã quan tâm OA ${oa.name}`); },
    send() {
      const text = String(SAB.form['oa.text'] || '').trim();
      if (!text) return SAB.toast('Nhập nội dung tin nhắn');
      say(text);
    },
    consult: () => say('Tôi cần tư vấn'),
    map: () => SAB.toast(`Mở bản đồ tới ${address} (mô phỏng)`)
  }
});
})();
(() => {
const { esc, act } = SAB.ui;
const ID = 'booking';
const { hours, daysAhead, closedDays = [] } = SAB.data(ID);

// ---- Ngày và giờ, luôn tính từ lúc đang xem ----
const two = (value) => String(value).padStart(2, '0');
const minutesOf = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
const keyOf = (date) => `${date.getFullYear()}-${two(date.getMonth() + 1)}-${two(date.getDate())}`;
const dayName = (key) => { const [year, month, day] = key.split('-').map(Number); return ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'][new Date(year, month - 1, day).getDay()]; };
const dayText = (key) => key.split('-').reverse().join('/');
function times(day) {
  const now = new Date(), passed = keyOf(now) === day ? now.getHours() * 60 + now.getMinutes() : -1, list = [];
  for (let at = minutesOf(hours.open); at < minutesOf(hours.close); at += hours.every) if (at > passed) list.push(`${two(Math.floor(at / 60))}:${two(at % 60)}`);
  return list;
}
function days() {
  const now = new Date(), list = [];
  for (let index = 0; list.length < daysAhead; index++) {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + index);
    if (!closedDays.includes(date.getDay()) && times(keyOf(date)).length) list.push(keyOf(date));
  }
  return list;
}
// Khách chưa đặt lịch nào thì tin Zalo dùng một lịch mẫu.
const latest = () => { if (SAB.shared.bookings[0]) return SAB.shared.bookings[0]; const [day] = days(); return { id: 'LH1000', day, time: times(day)[0], note: '' }; };

// Nội dung xác nhận, dùng cho cả tin Zalo OA và bảng xác nhận trong app.
function confirmation() {
  const item = latest(), { address } = SAB.client.contact || {};
  return { title: 'Xác nhận lịch hẹn',
    lines: [`Xin chào <b>${esc((SAB.shared.member || SAB.client.member).name)}</b>,`, `${esc(SAB.client.brand.name)} xác nhận lịch hẹn của bạn vào <b>${item.time}, ${dayName(item.day)} ngày ${dayText(item.day)}</b>. Hẹn gặp bạn!`],
    fields: [['Mã lịch hẹn', item.id], ['Ngày', dayText(item.day)], ['Giờ', item.time], ...(address ? [['Địa chỉ', address]] : []), ...(item.note ? [['Ghi chú', item.note]] : [])],
    pay: SAB.can('store.pay') ? [{ label: 'Giả lập: khách đến và thanh toán', action: 'do:store.pay' }] : [] };
}

// about: món khách đang xem, điền sẵn vào ghi chú.
function start(about) {
  if (SAB.needMember('booking:open', about)) return;
  if (about) SAB.form['booking.note'] = about;
  SAB.root('booking');
}

SAB.feature(ID, {
  initial: () => ({ day: null, time: null }),
  slots: {
    'home.shortcut': () => ({ icon: 'clock', label: 'Đặt lịch', action: 'booking:open', order: 15 }),
    tab: () => ({ icon: 'clock', label: 'Đặt lịch', screen: 'booking', action: 'booking:open' }),
    // App không bán hàng thì trang chi tiết có thêm nút Đặt lịch.
    'product.action': (product) => SAB.can('buy.now') ? null : { html: `<button type="button" class="bo" ${act('booking:open', product.name)}>Đặt lịch</button>` },
    'oa.menu': () => ({ label: 'Đặt lịch', action: 'booking:open' }),
    'oa.message': () => ({ list: [{ id: 'booking', view() {
      const { pay, ...view } = confirmation();
      return { ...view, time: 'Vừa xong', buttons: [{ label: 'Truy cập Mini App', action: 'core:home' }, ...pay] };
    } }] })
  },
  handles: { 'booking.start': (payload) => start(payload?.about) },
  open: { booking: () => start(), 'msg-booking': () => SAB.do('oa.show', 'booking') },
  screens: {
    booking() {
      const my = SAB.my(ID), list = days(), day = list.includes(my.day) ? my.day : list[0];
      return { title: 'Đặt lịch', footer: `<button type="button" class="bigbtn" id="booking-send" ${act('booking:submit', day)}>Gửi đặt lịch</button>`,
        body: `<section class="bk-box"><h3>Chọn ngày</h3><div class="bk-days">${list.map((item) => `<button type="button" aria-pressed="${item === day}" ${act('booking:day', item)}><small>${dayName(item)}</small><b>${dayText(item).slice(0, 5)}</b></button>`).join('')}</div></section>
        <section class="bk-box"><h3>Chọn giờ</h3><div class="bk-times">${times(day).map((time) => `<button type="button" aria-pressed="${my.time === time}" ${act('booking:time', time)}>${time}</button>`).join('')}</div></section>
        <section class="bk-box"><label><h3>Ghi chú</h3><input data-bind="booking.note" data-enter="booking-send" value="${esc(SAB.form['booking.note'])}" placeholder="Điều cửa hàng cần biết trước"></label></section>` };
    }
  },
  sheets: {
    'booking-done'() {
      const { title, lines, fields, pay } = confirmation();
      return `${SAB.ui.sheetHead(title)}<div class="bk-done">${lines.map((line) => `<p>${line}</p>`).join('')}<dl>${fields.map(([label, value]) => `<dt>${esc(label)}</dt><dd>${esc(value)}</dd>`).join('')}</dl><button type="button" class="bigbtn" ${act('core:home')}>Về Trang chủ</button>${pay.map(({ label, action }) => `<button type="button" class="more" ${act(action)}>${esc(label)}</button>`).join('')}</div>`;
    }
  },
  actions: {
    open: (about) => start(about),
    day(day) { Object.assign(SAB.my(ID), { day, time: null }); },
    time(time) { SAB.my(ID).time = time; },
    submit(day) {
      const my = SAB.my(ID), list = SAB.shared.bookings;
      if (!my.time || !times(day).includes(my.time)) { my.time = null; return SAB.toast('Vui lòng chọn giờ đến'); }
      const booking = { id: `LH${1001 + list.length}`, day, time: my.time, note: String(SAB.form['booking.note'] || '').trim() };
      list.unshift(booking);
      SAB.emit('booking.confirmed', { booking });
      Object.assign(my, { day: null, time: null });
      delete SAB.form['booking.note'];
      // Có Zalo OA thì thấy tin OA gửi tới, không có thì xác nhận ngay trong app.
      if (SAB.can('oa.show')) { SAB.root('home'); SAB.do('oa.show', 'booking'); } else { SAB.root('booking'); SAB.sheet('booking-done'); }
    }
  }
});
})();
window.cnvMiniDemo = {
  features: [panelOf('home', CORE_PANEL.home), ...enabled().map(({ id }) => panelOf(id, MANIFESTS[id])), panelOf('account', CORE_PANEL.account)],
  icon, initial, render, act: handle, where
};

})();
