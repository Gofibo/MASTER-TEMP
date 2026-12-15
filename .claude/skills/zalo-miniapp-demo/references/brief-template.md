# Brief cho một demo Zalo Mini App mới

Người dùng có thể dán nguyên mẫu này và điền. Nếu họ chỉ nói ngắn ("làm demo cho khách X, ngành Y"),
Claude đối chiếu với bảng dưới, **hỏi gộp một lần** các mục bắt buộc còn thiếu, phần còn lại dùng mặc định.

## A. Bắt buộc

| # | Mục | Ví dụ (H2B) | Ghi chú |
|---|---|---|---|
| 1 | Tên thư mục dự án | `H2BGLOBAL-MINIAPP` (bản chung: bán lẻ), `H2BGLOBAL-MINIAPP-DAILY` (bản đổi giao diện theo đại lý) | Viết hoa, gạch nối, đuôi `-MINIAPP`; cần mấy app (chung / đại lý)? |
| 2 | Tên thương hiệu / tên OA | H2B Global | Hiển thị ở header OA, tin nhắn, lời chào |
| 3 | Ngành hàng | Mỹ phẩm | Quyết định danh mục, hình minh họa, module |
| 4 | Logo | `Refference/LOGO.jpg` | Nếu chưa có: chữ tên thương hiệu đậm, báo lại |
| 5 | Màu chủ đạo + phong cách | Đen/trắng tối giản | Hex nếu có; không có thì lấy từ logo |
| 6 | Mô hình bán / các vai trò cần mô phỏng | Khách lẻ · CTV Affiliate · Đại lý giá sỉ | Xem "Bật/tắt theo ngành" trong `screens.md` |
| 7 | Thư mục ảnh tham khảo giao diện | `Refference/MINI APP MẪU/` ... | Ảnh đánh số theo thứ tự màn; bám sát từng ảnh |

## B. Nên có (thiếu thì dùng mặc định + nhãn MINH HỌA)

| Mục | Mặc định nếu thiếu |
|---|---|
| Danh sách sản phẩm: tên, quy cách (ml/g/size), giá lẻ, giá gốc, danh mục, mô tả ngắn, ảnh | 8–10 sản phẩm tiêu biểu của ngành, ảnh SVG minh họa theo `shape` |
| Ảnh banner trang chủ | Banner SVG/gradient theo màu thương hiệu |
| Danh mục (chips) | 4–5 danh mục tiêu biểu của ngành |
| Voucher | `H2BNEW10`-kiểu: chào mừng 10%, giảm 50K đơn từ 300K, freeship, sinh nhật |
| Phí ship / mốc freeship | 30.000đ, miễn phí từ 500.000đ |
| Hạng thành viên | Thành viên → Bạc → Vàng → Kim cương theo điểm |
| Đại lý: bậc chiết khấu theo số lượng, đơn tối thiểu, hạng đại lý | 1–5 −20%, 6–11 −30%, 12+ −40%; tối thiểu 5.000.000đ theo tổng giỏ |
| Affiliate: % hoa hồng, kỳ đối soát | 10% giá trị đơn |
| Người dùng mẫu (tên, SĐT) | Nguyễn Minh Anh · 0912 345 456 |
| Hotline / email / địa chỉ | Số và email dạng `@<brand>.demo` |
| Mẫu tin nhắn OA cần làm | Xác nhận đơn · Xác nhận thanh toán · Giao hàng thành công · Cảm ơn · Tặng voucher |

## C. Câu hỏi nên hỏi nếu mô hình chưa rõ

1. Đại lý mua trong **cùng** Mini App (đổi chế độ sau khi duyệt) hay Mini App riêng? (Template: cùng app, đổi tab bar + giá.)
2. CTV có được giảm giá khi mua không, hay chỉ nhận hoa hồng? (Template: chỉ hoa hồng.)
3. Đơn tối thiểu tính theo tổng giỏ hay từng sản phẩm? (Template: tổng giỏ.)
4. Những tin nhắn OA nào gửi cho đối tượng nào? (H2B: 3 tin đơn hàng cho đại lý vì đơn số lượng lớn; cảm ơn + voucher cho khách lẻ.)

## D. Ảnh người dùng gửi

- Ảnh sản phẩm: resize về 800×800 JPG (`node scripts/resize-image.js <vào> <ra> --mode contain`), đặt `assets/sp-<slug>.jpg`.
- Banner: 1200×675 (`--w 1200 --h 675 --mode cover`), `assets/banner-home.jpg`.
- Kiểm tra trùng file (md5) trước khi gán; ghép đúng tên sản phẩm theo thứ tự người dùng liệt kê.
- Ảnh tham khảo giao diện **không** copy vào `assets/` và **không** commit.
