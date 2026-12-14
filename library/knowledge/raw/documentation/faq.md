---
title: "Câu hỏi thường gặp"
source_url: https://docs.cnvcdp.com/faq
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Câu hỏi thường gặp

# Câu hỏi thường gặp

## Chiến dịch Automation

Tôi tạo chiến dịch "khi khách hàng được thêm mới" nhưng 50.000 khách cũ không nhận được gì?
Đúng như thiết kế. Trigger dạng sự kiện chỉ áp dụng cho bản ghi phát sinh sau khi chiến dịch được kích hoạt . Muốn phủ tệp cũ, tạo thêm một chiến dịch dùng trigger Một lần với tất cả khách hàng . Xem [Khái niệm cốt lõi](/chien-dich/khai-niem#_2-trigger-dieu-gi-khoi-dong-luong).
Chiến dịch hiển thị "Đang chạy" nhưng khách không nhận được tin?
Trạng thái Đang chạy chỉ nói rằng chiến dịch đã kích hoạt và chưa hết hạn - không phản ánh các bước bên trong có thành công hay không. Mở Thống kê để xem số lượt thành công/thất bại từng bước. Xem [Xử lý sự cố](/chien-dich/xu-ly-su-co).
Vì sao chỉ một phần khách nhận được tin nhắn?
Nguyên nhân phổ biến nhất: những khách còn lại không có trường `Zalo ID by OA`. Chỉ khách đã quan tâm OA của bạn mới nhận được tin Follow OA. Xem [Zalo OA](/ung-dung/zalo-oa#tang-ti-le-khach-co-zalo-id-by-oa).
Điều kiện của tôi đúng nhưng không ai qua được?
Kiểm tra logic Và/Hoặc. Lỗi thường gặp là dùng Và cho các giá trị loại trừ nhau, ví dụ tỉnh là Hà Nội Và tỉnh là HCM - không ai ở cả hai tỉnh. Trường hợp này phải dùng Hoặc . Xem [Bước 3](/chien-dich/buoc-3-dieu-kien#_3-3-hieu-logic-va-hoac).
Mọi khách nhận cùng một mã voucher, làm sao để mỗi người một mã?
Thêm node Ưu đãi trước node gửi tin, rồi ở tab Cài đặt tham số trỏ biến mã voucher tới node ưu đãi đó thay vì gõ chuỗi cố định. Xem [Tham chiếu dữ liệu](/chien-dich/tham-chieu-du-lieu#vi-du-thuc-te-gui-voucher-rieng-cho-tung-khach).
Chiến dịch gọi API bằng API key, làm sao để người khác không thấy khoá?
Đặt khoá vào một biến của node Cài đặt giá trị biến và tick Thông tin mật , rồi ở node HTTP chọn biến đó thay vì gõ thẳng khoá. Giá trị biến mật không hiện trên màn hình cấu hình, sơ đồ, API hay báo cáo (chỉ hiện `******`), kể cả với người tạo. Đổi khoá thì nhập giá trị mới. Xem [Thông tin mật](/chien-dich/hanh-dong-cai-dat-gia-tri-bien#thong-tin-mat).
Đặt Trì hoãn trước hay sau node Điều kiện?
Tuỳ ý định. Trì hoãn trước điều kiện khi bạn muốn cho khách thời gian tự hành động rồi mới kiểm tra (ví dụ chờ 1 giờ xem khách có tự mua không). Điều kiện trước trì hoãn khi muốn đếm thời gian từ một mốc cụ thể (ví dụ đơn đã giao rồi mới chờ 2 ngày). Xem [Bước 4](/chien-dich/buoc-4-hanh-dong#_4-2-hanh-dong-tri-hoan).
Có sửa được chiến dịch đang chạy không?
Được, nhưng nên hạn chế - đặc biệt với chiến dịch có node Trì hoãn dài, vì khách đang nằm chờ trong luồng có thể chạy theo cấu hình không nhất quán. An toàn hơn: tạm dừng cái cũ, nhân bản, sửa bản sao, kích hoạt bản mới.
Chọn nhầm Ứng dụng lúc khởi tạo, đổi được không?
Không đổi được sau khi đã tạo. Cách nhanh nhất là xoá chiến dịch nháp và tạo lại. Xem [Bước 1](/chien-dich/buoc-1-khoi-tao#_1-2-chon-dung-ung-dung).

## Tin nhắn Zalo

Nên dùng ZBS Template hay tin nhắn Follow OA?
Theo bản chất nội dung: ZBS Template cho tin giao dịch mà khách mong đợi nhận (xác nhận đơn, thông báo giao hàng, OTP) - gửi được cả khách chưa quan tâm OA. Follow OA cho tin chăm sóc, khuyến mãi - chỉ gửi được cho khách đã quan tâm OA, chi phí thấp hơn. Xem [so sánh chi tiết](/chien-dich/buoc-4-hanh-dong#su-khac-biet-can-biet).
Ô "OA gửi" trong chiến dịch không có lựa chọn nào?
Chưa kết nối Zalo OA. Vào [Zalo OA → Quản lý kết nối](/ung-dung/zalo-oa#ket-noi-oa) cấp quyền trước.
Tin nhắn gửi đi nhưng thiếu tên khách?
Chưa gán biến ở tab Cài đặt tham số của node gửi tin. Mở lại node, sang tab thứ 2 và gán đủ biến.

## Hạn mức và chi phí

Credit, Token, AI Credit khác nhau thế nào?
Credit là tiền cho dịch vụ có phí thật với bên thứ ba. Token là lượt thực thi các bước trong chiến dịch. AI Credit là lượt cho tính năng AI. Xem [chi tiết](/bat-dau/credit-token).
Trigger ghi "0 token" nghĩa là miễn phí?
Không hẳn. Nhãn đó chỉ nói bản thân việc chọn loại trigger không tính phí. Token vẫn bị trừ khi chiến dịch chạy qua các node phía sau.
Chỉ số hiển thị số âm là sao?
Đã dùng vượt hạn mức, và tính năng tương ứng đã ngừng hoạt động . Cần nạp bù tại [Cài đặt → Thanh toán](/cai-dat/thanh-toan).
Nạp Credit xong, các tin đã lỗi có tự gửi lại không?
Không. Chiến dịch chỉ hoạt động bình thường với các lượt phát sinh sau khi nạp. Muốn bù cho tệp đã bỏ lỡ, dùng chiến dịch Một lần với tất cả khách hàng nhắm nhóm đó.
Làm sao giảm lượng token tiêu thụ?
Đặt điều kiện lọc ở trigger thay vì ở node Điều kiện giữa luồng - khách bị chặn ngay từ cửa thì không tốn token. Ngoài ra gộp bớt node không cần thiết. Xem [Cài đặt → Thanh toán](/cai-dat/thanh-toan#doc-lich-su-tieu).

## Dữ liệu

Nhập file Excel nhưng số điện thoại mất số 0 đầu?
Excel tự chuyển cột thành kiểu số. Định dạng cột thành Text trước khi nhập liệu, rồi kiểm tra lại trước khi tải lên. Xem [Nhập / xuất dữ liệu](/data-hub/nhap-xuat#chuan-bi-file-truoc-khi-tai-len).
Nhập file xong báo Thất bại mà không nói lý do?
Danh sách Tệp đã nhập chỉ hiện nhãn Thất bại , không kèm mô tả lỗi. Bấm Tải tệp nguồn để lấy lại đúng file hệ thống đã nhận rồi soát theo [danh sách bảy bước](/data-hub/nhap-xuat#nhap-that-bai). Nguyên nhân hay gặp nhất là khai sai ô Vị trí dòng chứa header khi file có dòng tiêu đề trang trí phía trên.
Chọn file mà cửa sổ chọn file làm mờ hết, không bấm được?
Hộp thoại nhập chỉ nhận `.xlsx`, `.xls` và `.csv`. File `.xlsm`, `.ods`, `.numbers` bị làm mờ. Mở bằng Excel rồi Save As sang .xlsx - đổi tên đuôi file không có tác dụng. Xem [Định dạng file được chấp nhận](/data-hub/nhap-xuat#dinh-dang-file).
Nhập nhầm dữ liệu rồi, hoàn tác được không?
Không có nút hoàn tác. Phải lọc và xoá thủ công hoặc nhờ hỗ trợ can thiệp. Luôn chạy thử với khoảng 20 dòng trước khi nhập toàn bộ.
Đồng bộ với Sapo/KiotViet bỗng ngừng chạy?
Kết nối có thể mất hiệu lực khi token hết hạn hoặc quyền bị thu hồi. Kiểm tra tại [Data Hub → Kết nối & đồng bộ → Tổng quan](/data-hub/ket-noi-dong-bo).
Khi nào dùng Data Hub thay vì các loại dữ liệu có sẵn?
Khi dữ liệu bạn cần không thuộc Khách hàng, Đơn hàng, Sản phẩm hay Lead - ví dụ lịch hẹn, phiếu bảo hành, kết quả khảo sát. Xem [Data Hub](/data-hub/tong-quan#khi-nao-can-data-hub).

## Khách hàng & Segment

Segment khác gì danh sách xuất ra Excel?
Segment lưu điều kiện , không lưu danh sách - nên thành viên tự cập nhật khi dữ liệu thay đổi. Danh sách Excel lỗi thời ngay khi vừa xuất. Segment còn dùng được làm trigger chiến dịch. Xem [Segment](/khach-hang/segment).
Sao không sửa được điều kiện của segment đang chạy?
Điều kiện chỉ sửa được khi segment còn là Bản nháp ; kích hoạt rồi thì điều kiện bị khoá. Muốn đổi, ví dụ từ 90 ngày sang 60 ngày: nhân bản segment, sửa điều kiện bản sao, kích hoạt, rồi chọn lại segment mới trong các chiến dịch đang dùng segment cũ. Xem [Muốn đổi điều kiện của segment đang chạy](/khach-hang/segment-tao-kich-hoat#doi-dieu-kien).
Lưu trữ segment có giải phóng chỗ trong hạn mức số segment không?
Không. Mọi segment đều tính vào hạn mức, kể cả segment đã lưu trữ, và chỉ xoá được segment còn là Bản nháp. Vì vậy đừng kích hoạt segment chỉ để thử. Xem [Hạn mức Segment](/khach-hang/segment#han-muc-segment).
Lượt sự kiện bị tính thế nào?
Mỗi lần một khách vào hoặc rời một segment tính 1 lượt. Lượt quét đầu khi kích hoạt, lần rà hằng ngày, cập nhật thông tin của khách đã trong segment và đồng bộ Ads Audience thì không tốn lượt. Xem [Lượt sự kiện được tính thế nào](/khach-hang/su-kien-ton-dong#han-muc).
Hết lượt sự kiện thì các segment ra sao?
Segment ngừng cập nhật, sự kiện mới nằm ở Sự kiện tồn đọng . Có lượt trở lại (nâng gói hoặc sang tháng) thì phải bấm Xử lý ngay - hệ thống không tự chạy lại. Sự kiện tồn đọng của một tháng bị xoá hẳn vào ngày 15 tháng sau. Xem [Sự kiện tồn đọng & lượt sự kiện](/khach-hang/su-kien-ton-dong).
Khách thoả điều kiện mà chưa có trong segment?
Thường do một trong các lý do: danh sách chưa kịp cập nhật (chờ vài phút), điều kiện theo khoảng thời gian chỉ được rà mỗi ngày một lần, đã hết lượt sự kiện, hoặc gói đã hết hạn. Xem [Vì sao một khách có, hoặc không có trong segment](/khach-hang/segment-thanh-vien#vi-sao).
Vì sao người đã rời segment vẫn còn trong audience trên Meta hoặc Google?
Khi audience đang tạm dừng hoặc lỗi, các lượt vào, rời trong thời gian đó bị bỏ qua; bấm Đồng bộ ngay sau đó trên Meta và Google chỉ thêm người, không gỡ ai. Xem [Khi nào người rời segment vẫn ở lại audience](/khach-hang/ads-audience#nguoi-roi-segment).
Customer Journey ghi Cân nhắc 21,8%, nghĩa là gần 80% khách bỏ đi ở bước này?
Không. Phần trăm dưới tên mỗi chặng là khách còn lại tính trên chặng Nhận biết , không phải tỉ lệ đi tiếp so với chặng trước: 21,8% là 58 trên 266 khách vào hành trình đã tới Cân nhắc. Số khách bỏ đi ở bước này nằm ở dải xám ngay bên dưới, và phần trăm ở đó mới tính trên chặng ngay trước - ví dụ 4 rời · 6,5% là 4 trên 62 khách ở Quan tâm. Xem [cách đọc](/khach-hang/customer-360#cach-doc-con-so).

## Vận hành

Nên cho cả nhóm dùng chung một tài khoản không?
Không nên. Bạn sẽ không truy được ai làm gì (quan trọng khi có sự cố), không giới hạn được phạm vi truy cập dữ liệu khách hàng, và mỗi lần có người nghỉ việc phải đổi mật khẩu cho cả nhóm. Xem [Phân quyền](/cai-dat/phan-quyen).
Làm sao tránh chiến dịch bị kích hoạt nhầm?
Hạn chế quyền kích hoạt cho một số ít người, còn lại chỉ được dựng bản nháp. Quy trình hai bước người dựng - người duyệt chậm hơn một chút nhưng loại bỏ rủi ro gửi nhầm hàng nghìn tin.
Chiến dịch cũ vẫn đang gửi nội dung khuyến mãi đã hết hạn?
Chiến dịch bị bỏ quên. Rà lại tab Đang chạy trong [Quản lý chiến dịch](/chien-dich/quan-ly), tạm dừng những cái không còn dùng. Với chiến dịch theo mùa vụ, hãy đặt Thời gian kết thúc ngay khi tạo thay vì chọn Không bao giờ kết thúc .

## Tự động xác nhận chuyển khoản

Khách chuyển khoản nhưng đơn không tự xác nhận?
Vào Bán hàng → Lịch sử chuyển khoản tìm giao dịch đó - cột trạng thái nói rõ lý do: nội dung chuyển khoản bị sửa mất mã đơn ( Chưa khớp được đơn ), gói đã hết lượt trong tháng ( Hết quota - chưa xác nhận )... kèm việc bạn cần làm. Xem [bảng trạng thái đầy đủ](/ban-hang/tu-dong-xac-nhan-chuyen-khoan#trang-lich-su-chuyen-khoan).
Kết nối tài khoản ngân hàng có an toàn không?
Liên kết chỉ cấp quyền đọc thông báo biến động số dư để khớp đơn - không ai có quyền chuyển tiền, rút tiền hay xem số dư của bạn, và tiền của khách vào thẳng tài khoản của bạn chứ không qua trung gian. Hủy liên kết được bất cứ lúc nào. Xem [Tự động xác nhận chuyển khoản](/ban-hang/tu-dong-xac-nhan-chuyen-khoan).

## Facebook

Kết nối Fanpage xong có thấy khách đã nhắn từ trước không?
Có, với khách đã nhắn tin Page: ngay sau lần kết nối đầu CNV CDP tự kéo hội thoại Messenger cũ thành lead, và tab Lead có nút Nhập hội thoại cũ để kéo lại bất cứ lúc nào. Người chỉ like Page thì không, vì Meta không cung cấp danh sách này cho ứng dụng. Lưu ý kéo được lead không có nghĩa nhắn được: Meta chỉ cho gửi tin trong 24 giờ kể từ tin gần nhất của khách. Xem [Nhập hội thoại cũ](/facebook/khach-va-so-lieu#nhap-hoi-thoai-cu).
Không thấy mục Facebook trong CNV CDP?
Mở kho Ứng dụng , nhóm Kênh bán hàng , mục Facebook có với mọi gói; ghim lên menu chính để mở nhanh. Gói Free chỉ xem được trang Giới thiệu, bấm Nâng cấp gói ở đó để mở popup nâng gói (từ Starter trở lên dùng đủ tính năng). Xem [Facebook trong CNV CDP](/facebook/tong-quan#dieu-kien-su-dung).
Khách nhắn Fanpage nhưng bot không trả lời?
Đi theo [quy trình kiểm tra chung](/facebook/xu-ly-su-co#quy-trinh-kiem-tra-chung): Page còn Hoạt động và webhook Đã đăng ký chưa, kịch bản có đang chạy không, tin có khớp từ khoá hay có kịch bản trả lời mặc định không, khách có đang ở giữa node hỏi đáp hoặc đã bị tắt bot không.
Bấm Kích hoạt báo chiến dịch khác đang tranh chấp?
Hai kịch bản trên cùng Fanpage cùng nhận một loại sự kiện (cùng trả lời mặc định, trùng từ khoá, trùng mã ref, cùng quảng cáo, cùng bài viết). Tạm dừng kịch bản kia hoặc đổi cấu hình. Xem [Chặn tranh chấp](/facebook/kich-ban-messenger#chan-tranh-chap-giua-cac-kich-ban).
Vì sao tin gửi sau node Trì hoãn một ngày lại thất bại?
Chính sách Meta: Fanpage chỉ gửi được tin trong 24 giờ kể từ tin nhắn gần nhất của khách. Rút ngắn Trì hoãn, hoặc chuyển sang ZNS Zalo nếu khách đã có hồ sơ với số điện thoại. Xem [Cửa sổ 24 giờ](/facebook/gui-tin-messenger#cua-so-24-gio-cua-meta).
Khách Facebook có thành khách hàng trong CDP không?
Có, khi khách để lại số điện thoại qua node Hỏi và chờ trả lời có bật nối hồ sơ: tài khoản Facebook được gắn vào hồ sơ có cùng số, hoặc tạo hồ sơ mới nếu bật tuỳ chọn đó. Xem [Nối tài khoản Facebook vào hồ sơ khách](/facebook/hoi-va-cho-tra-loi#noi-tai-khoan-facebook-vao-ho-so-khach).
Bình luận thử mà trigger bình luận không chạy?
Thường do bình luận bằng tư cách Page: bình luận của Page bị bỏ qua để bot không tự kích hoạt vòng lặp. Thử bằng tài khoản Facebook cá nhân, và kiểm tra token có đủ quyền bình luận ở tab Tổng quan của trang chi tiết Fanpage.

## Đồng ý DLCN

Không thấy mục Đồng ý DLCN trong Cài đặt?
Tính năng đang được mở dần cho từng cửa hàng; liên hệ CNV để được mở. Đã được mở mà vẫn không thấy thì tài khoản của bạn thiếu quyền Xem của dòng Thông báo DLCN. Xem [Phân quyền](/cai-dat/dong-y-dlcn#phan-quyen).
Khách đã đồng ý rồi, sao đặt hàng vẫn bị hỏi lại?
Khách chỉ đặt hàng thẳng khi có đồng ý hợp lệ . Ba lý do hay gặp: cửa hàng đã xuất bản phiên bản mới (từ bản 2, khách đồng ý bản cũ phải đồng ý lại); phiên bản hiện hành có mục bắt buộc mà khách chưa tick; hoặc đồng ý đã bị nhân viên đặt lại hay khách tự rút. Thẻ Đồng ý DLCN ở trang khách cho biết khách đang ở bản nào. Xem [Trạng thái của từng khách](/cai-dat/dong-y-dlcn-nhat-ky#trang-thai-cua-tung-khach).
Tắt thông báo thì chuyện gì xảy ra?
Khách không còn thấy thông báo, đặt hàng không bị chặn vì chưa đồng ý, và mục Quyền riêng tư dữ liệu trong Mini App ẩn đi. Nhật ký và trạng thái đồng ý của khách giữ nguyên. Xem [Trạng thái và cài đặt hành vi](/cai-dat/dong-y-dlcn#trang-thai-va-cai-dat-hanh-vi).
Pháp chế cần bằng chứng khách đã đồng ý, lấy ở đâu?
Tab Nhật ký đồng ý → chọn khoảng ngày (tối đa 31 ngày) → Xuất Excel . File có thời điểm, IP đầy đủ, phiên bản, mã SHA-256 và các mục khách đã tick; nguyên văn nội dung của từng phiên bản xem ở Lịch sử phiên bản. Xem [Xuất Excel](/cai-dat/dong-y-dlcn-nhat-ky#xuat-excel).
Khách gọi điện xin rút đồng ý?
Mở trang khách, bấm Đặt lại về Chưa có ở thẻ Đồng ý DLCN và nhập lý do. Khách cũng tự rút được trong Mini App ở Hồ sơ › Quyền riêng tư dữ liệu. Cả hai cách đều không xoá dữ liệu khác của khách. Xem [Đặt lại về Chưa có](/cai-dat/dong-y-dlcn-nhat-ky#dat-lai-ve-chua-co).
Sửa một lỗi chính tả trong thông báo có làm khách phải đồng ý lại không?
Có. Mọi nội dung khác bản đang hiệu lực đều tạo phiên bản mới, và từ bản 2 khách đã đồng ý bản cũ sẽ được hỏi lại khi đặt hàng. Gom các chỉnh sửa rồi xuất bản một lần. Đổi cài đặt hành vi thì không tạo phiên bản. Xem [Xuất bản và phiên bản](/cai-dat/dong-y-dlcn#xuat-ban-va-phien-ban).

## Vẫn chưa có câu trả lời?

- Tra theo công việc: [Tôi muốn làm gì?](/toi-muon-lam-gi)

- Chẩn đoán sự cố: [Xử lý sự cố Automation](/chien-dich/xu-ly-su-co), [Xử lý sự cố kênh Facebook](/facebook/xu-ly-su-co)

- Tra thuật ngữ: [Thuật ngữ](/thuat-ngu)

- Tìm kiếm toàn bộ tài liệu: nhấn Ctrl + K
