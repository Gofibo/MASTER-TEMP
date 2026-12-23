---
title: "Hành động"
source_url: https://docs.cnvcdp.com/thiet-ke-trang/hanh-dong
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Hành động

# Hành động

## Trang này để làm gì

Hướng dẫn tạo hành động - chuỗi việc chạy khi khách bấm một thành phần trên Mini App: mời quan tâm OA, xin chia sẻ thông tin Zalo, rồi đưa khách tới nơi khác tuỳ khách đồng ý hay từ chối. Một [liên kết](/thiet-ke-trang/lien-ket) thường chỉ mở một nơi; hành động thì hỏi khách trước rồi mới đi tiếp .
Đường dẫn: [mở màn hình thiết kế](/thiet-ke-trang/man-hinh#mo) → tab Hành động
Hành động chỉ chạy khi khách mở trong Zalo Mini App.
Mini App phải được deploy sau ngày 06/11/2026
Phần cấu hình trên CNV CDP đã mở cho mọi cửa hàng. Trên Zalo, tính năng chỉ chạy với Mini App được deploy sau ngày 06/11/2026 ; Mini App deploy trước ngày này cần deploy lại.

Ba thứ tên gần giống nhau

- Hành động ở trang này: việc chạy khi khách bấm một thành phần, tạo ở tab Hành động của màn hình thiết kế.

- Action Chỉ Dynamic Action : hàng nút cuối trang như Gửi đăng ký - xem [Nút cuối trang](/thanh-phan/nut-cuoi-trang).

- Hành động trong Automation: node của chiến dịch - xem [Bước 4 - Hành động](/chien-dich/buoc-4-hanh-dong).

## Màn hình tab Hành động

[Image: Tab Hành động]
Tab Hành động. Ảnh chụp thực tế ở CNV Studio.
- Tạo mới - tạo hành động mới.

- Hành động - Quan tâm OA và Chia sẻ thông tin Zalo có sẵn, chỉ xem; còn lại là hành động bạn tạo.

- Thành phần sử dụng - những chỗ đang gắn hành động này.

- Khi khách bấm - điểm bắt đầu của luồng.

- Liên kết đến - bấm để chọn nơi đưa khách tới.

- Đã lưu - có thay đổi chưa lưu thì chỗ này là nút Lưu hành động .

Có hai loại hành động:

| Loại | Là gì |
| --- | --- |
| Có sẵn (có biểu tượng ổ khoá) | Quan tâm OA và Chia sẻ thông tin Zalo: chỉ hỏi khách một việc, không đưa khách đi tiếp. Chỉ xem, không sửa được |
| Bạn tạo | Nhiều bước nối nhau: hỏi khách, rồi rẽ nhánh Thành công / Thất bại, cuối nhánh là Liên kết đến |
Một hành động tạo một lần, gắn được vào nhiều chỗ: ở Dynamic Action là mọi trang của Dynamic Action đó, ở CNV Studio là cả trang chủ.

## Gắn hành động vào thành phần

- Chọn thành phần Ở tab Layout , chọn Block, Tiêu đề, Nội dung hoặc Button.

- Mở ô liên kết Bấm ô Liên kết (Block) hoặc Liên kết đến , chọn Hành động .

- Chọn hành động Chọn Quan tâm OA , Chia sẻ thông tin Zalo (chỉ hỏi khách, không đưa khách đi tiếp) hoặc hành động đã tạo. Chưa có thì bấm Thêm hành động mới : màn hình thiết kế sang tab Hành động với hành động mới mở sẵn, lưu xong tự gắn vào thành phần này - xem [Tạo hành động mới](#tu-tao).

- Chỉ Dynamic Action [Nút cuối trang](/thanh-phan/nut-cuoi-trang) có Loại action Submit form hoặc Liên kết cũng gắn được: bấm Thêm liên kết rồi chọn Hành động như trên. Gắn vào nút Submit form thì hành động chạy sau khi gửi dữ liệu thành công.

Ở tab Hành động, bấm Gắn vào… ở ô Khi khách bấm cũng gắn được. Thành phần đang có liên kết khác thì hệ thống hỏi Thay liên kết hiện có? ; bấm Thay liên kết để thay bằng hành động này.

[Image: Nhóm Hành động trong ô Liên kết đến của một Nội dung]
Nhóm Hành động trong ô liên kết. Ảnh chụp thực tế.
- Hành động - loại liên kết.

- Quan tâm OA / Chia sẻ thông tin Zalo - hành động có sẵn.

- Quan tâm OA và xem hạng thành viên - hành động đã tạo.

- Thêm hành động mới - tạo hành động mới cho thành phần này.

## Tạo hành động mới

- Tạo mới Bấm Tạo mới . Đến từ Thêm hành động mới thì hành động đã mở sẵn, bỏ qua bước này.

- Chọn cách bắt đầu Chọn một mẫu ở Bắt đầu nhanh , hoặc chọn bước đầu tiên để tự dựng.

- Thêm bước Bấm dấu + trên luồng hoặc Thêm bước ở nhánh trống. Liên kết đến chỉ đặt được ở cuối một nhánh. Mỗi loại bước hỏi khách (Quan tâm OA, Chia sẻ thông tin Zalo) chỉ có một lần trên một đường đi, nên nhánh Thất bại không hỏi lại cùng loại được.

- Chọn nơi đưa khách tới Bấm bước Liên kết đến , chọn liên kết rồi bấm Áp dụng .

- Đặt tên và lưu Bấm Đổi tên cạnh tên hành động để đặt tên dễ nhận, rồi bấm Lưu hành động . Chọn mẫu thì tên đổi theo tên mẫu, nên đặt tên sau cùng.

[Image: Khung Liên kết đến]
Chọn nơi đưa khách tới. Ảnh chụp thực tế.
- Bước Liên kết đến - bước đang chọn.

- Nơi đưa khách tới - loại liên kết và nơi đến.

- Áp dụng - gắn nơi đã chọn vào bước.

### Ba mẫu ở Bắt đầu nhanh

| Mẫu | Luồng tạo sẵn |
| --- | --- |
| Quan tâm OA rồi mở trang khác (ở CNV Studio: …rồi mở liên kết) | Quan tâm OA → Thành công: Liên kết đến. Nhánh Thất bại để trống |
| Xin SĐT rồi mở trang khác (ở CNV Studio: …rồi mở liên kết) | Chia sẻ thông tin Zalo → Thành công: Liên kết đến. Nhánh Thất bại để trống |
| Xin SĐT, từ chối thì đưa đi nơi khác | Chia sẻ thông tin Zalo → Thành công: Liên kết đến; Thất bại: một Liên kết đến khác |
Chọn mẫu xong chỉ còn việc chọn nơi đến cho từng bước Liên kết đến .

### Bước Liên kết đến dùng được loại liên kết nào

| Loại liên kết | CNV Studio | Dynamic Action |
| --- | --- | --- |
| Màn hình Mini App | ✓ | ✓ |
| Open webview | ✓ | ✓ |
| Open SMS | ✓ | ✓ |
| Trang Solution | ✓ | ✓ |
| Dynamic Action | ✓ | - |
| Trang | - | ✓ |
| Dynamic Hook | - | ✓ |
| Chia sẻ | - | ✓ |
Ý nghĩa từng loại liên kết xem [Liên kết](/thiet-ke-trang/lien-ket#loai). Tên hành động dài tối đa 255 ký tự.

### Khi nào khách đi nhánh nào

| Bước | Thành công | Thất bại |
| --- | --- | --- |
| Quan tâm OA | Khách quan tâm OA, hoặc đã quan tâm từ trước | Khách đóng cửa sổ, hoặc quan tâm không thành công |
| Chia sẻ thông tin Zalo | Khách đồng ý, hoặc đã có số điện thoại từ trước | Khách đóng cửa sổ, bấm Không đồng ý ở thông báo [xin đồng ý xử lý dữ liệu cá nhân](/cai-dat/dong-y-dlcn#luc-dang-ky-thanh-vien) khi cửa hàng chọn Dừng đăng ký, hoặc chưa lấy được số điện thoại |
Nhánh để trống thì khách ở lại trang đang xem.

## Sửa, xoá hành động

- Sửa: chọn hành động ở tab Hành động, hoặc ở tab Layout bấm Sửa hành động cạnh ô liên kết của thành phần; sửa xong bấm Lưu hành động .

- Xoá: chọn hành động, bấm biểu tượng thùng rác rồi Xoá . Hành động đang gắn ở đâu thì phải gỡ khỏi các chỗ đó trước.

## Đưa cho khách dùng

| | Dynamic Action | CNV Studio |
| --- | --- | --- |
| Khách dùng được khi | [Kích hoạt](/chien-dich/dynamic-action/kich-hoat#kich-hoat) Dynamic Action. Hành động còn lỗi thì không kích hoạt được | [Go Live](/ung-dung/mini-app-giao-dien#go-live) bản nháp. Hành động còn lỗi thì không Go Live được |
| Sửa khi khách đang dùng | Bấm Ngừng kích hoạt, sửa xong bấm Kích hoạt lại | Sửa trên Bản nháp rồi Go Live lại |

## Khách thấy gì trên Mini App

- Quan tâm OA : Zalo hiện cửa sổ mời quan tâm OA. Khách đã quan tâm thì không thấy gì.

- Chia sẻ thông tin Zalo : Zalo hiện cửa sổ xin số điện thoại và thông tin; khách đồng ý thì được đăng ký thành viên. Khách đã có số điện thoại thì không thấy gì.

- Liên kết đến : mở nơi đã chọn.

Cửa hàng bật [xin đồng ý xử lý dữ liệu cá nhân](/cai-dat/dong-y-dlcn#luc-dang-ky-thanh-vien) lúc đăng ký thì thông báo đó hiện trước cửa sổ của Zalo.

## Ví dụ thực tế

| Mục tiêu | Cách làm |
| --- | --- |
| Mời quan tâm OA, chỉ khách chưa quan tâm mới thấy nút | Gắn Quan tâm OA cho Button trong Block có [điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi) Trạng thái Là Chưa quan tâm OA |
| Xin số điện thoại rồi mở màn hình thành viên | Chia sẻ thông tin Zalo → Thành công: Liên kết đến Màn hình Mini App |
| Xin số điện thoại, khách từ chối vẫn cho xem tiếp | Mẫu Xin SĐT, từ chối thì đưa đi nơi khác |
| Chỉ Dynamic Action Gửi form xong mời quan tâm OA rồi sang trang cảm ơn | Gắn vào nút Submit form: Quan tâm OA → cả hai nhánh Liên kết đến Trang cảm ơn |

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Không có dòng Hành động trong ô liên kết | Thành phần nằm trong popup, hoặc là ô liên kết của chính Header, Navigation bar, Banner Slider | Gắn cho Block, Tiêu đề, Nội dung hoặc Button ngoài popup (Button trong Header vẫn gắn được) |
| Khách bấm mà không có gì xảy ra | Khách đã quan tâm OA hoặc đã có số điện thoại nên bước được bỏ qua: hành động có sẵn thì dừng luôn, hành động bạn tạo thì nhánh Thành công đang trống | Hành động bạn tạo: thêm Liên kết đến vào nhánh Thành công. Hành động có sẵn: đặt nút trong Block có [điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi) để chỉ khách chưa quan tâm OA / chưa đăng nhập mới thấy nút |
| Khách bấm mà không có gì xảy ra | Mini App của cửa hàng được deploy trước ngày 06/11/2026 | Báo đội kỹ thuật deploy lại Mini App, rồi mở lại trên Zalo để kiểm tra |
| Bước báo đỏ Bước Liên kết đến chưa chọn liên kết | Chưa chọn nơi đưa khách tới | Bấm vào bước, chọn liên kết, bấm Áp dụng |
| Go Live hoặc kích hoạt báo Hành động "…": … | Hành động có bước chưa hợp lệ | Mở hành động, sửa theo câu báo |
| Go Live hoặc kích hoạt báo … đang liên kết tới hành động đã bị xoá | Thành phần vẫn trỏ tới hành động không còn | Chọn lại liên kết cho thành phần đó |
| Khách thấy Vượt quá tối đa yêu cầu… hoặc Bạn đã đạt giới hạn yêu cầu… | Zalo giới hạn số lần hỏi khách | Khách tải lại hoặc mở lại Mini App |
| Khách chia sẻ số điện thoại xong bị chuyển sang trang đăng ký đại lý | Cửa hàng dùng trang đăng ký đại lý; số điện thoại chưa là khách hàng của cửa hàng, hoặc chưa được duyệt làm đại lý khi cửa hàng bắt duyệt | Khách làm theo trang đăng ký đại lý |
| Chỉ Dynamic Action Khách bấm mà không có gì xảy ra | Trang bật [Sử dụng webview khi mở trên PC](/chien-dich/dynamic-action/trang-va-flow#webview-pc), khách mở trên trình duyệt máy tính | Hành động chỉ chạy trong Zalo Mini App: khách mở bằng Zalo trên điện thoại |
| Chỉ Dynamic Action Bước báo đỏ Bước Liên kết đến trỏ tới trang không còn trong Dynamic Action | Trang đích đã bị xoá | Chọn trang khác |
| Chỉ Dynamic Action Tab Hành động hiện Bạn chỉ có quyền xem… | Vai trò của tài khoản chưa có quyền Sửa ở dòng Trang Dynamic Action trong [Phân quyền](/cai-dat/phan-quyen) | Nhờ quản trị cấp quyền |
| Chỉ CNV Studio Khách bấm mà không có gì xảy ra | Bản nháp chứa hành động chưa Go Live | Go Live |

## Bước tiếp theo

- [Điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi) - để nút mời chỉ hiện với đúng khách

- [Liên kết](/thiet-ke-trang/lien-ket) - các loại liên kết dùng ở bước Liên kết đến

- [Zalo OA](/ung-dung/zalo-oa) - vì sao cần khách quan tâm OA

- [Đồng ý DLCN](/cai-dat/dong-y-dlcn) - thông báo xin đồng ý khi khách đăng ký thành viên

- [CNV Studio](/ung-dung/mini-app-giao-dien) - Live / Bản nháp và Go Live
