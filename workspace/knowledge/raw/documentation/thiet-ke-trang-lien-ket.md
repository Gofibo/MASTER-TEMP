---
title: "Liên kết"
source_url: https://docs.cnvcdp.com/thiet-ke-trang/lien-ket
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Liên kết

# Liên kết

## Trang này để làm gì

Liên kết quyết định khách bấm vào một thành phần thì mở đi đâu: một màn hình của Mini App, một trang web, một Dynamic Action, hay chạy một hành động. Trang này là nơi tra cứu chung: liên kết gắn được ở đâu, cách chọn, từng loại liên kết làm gì và loại nào chỉ có ở một nơi.
Đường dẫn: [mở màn hình thiết kế](/thiet-ke-trang/man-hinh#mo) → tab Layout → chọn một thành phần → ô Liên kết hoặc Liên kết đến ở panel bên phải

## Liên kết gắn được ở đâu

| Nơi gắn | Tên ô | Có ở |
| --- | --- | --- |
| Block | Liên kết | Cả hai |
| Tiêu đề, Nội dung, Button | Liên kết đến | Cả hai |
| Từng ảnh của Banner Slider | Liên kết đến | Cả hai |
| Bước Liên kết đến của một hành động | - | Cả hai - xem [Hành động](/thiet-ke-trang/hanh-dong#tu-tao) |
| Navigation item (từng mục của thanh điều hướng dưới) | Liên kết đến | Chỉ CNV Studio - xem [Navigation bar](/thanh-phan/navigation-bar) |
| Thành phần trong Popup | Liên kết / Liên kết đến | Chỉ CNV Studio - xem [Popup](/thanh-phan/popup#dong-popup) |
| Icon home của Header | Liên kết | Chỉ Dynamic Action - xem [Header](/thanh-phan/header#dynamic-action) |
| Nút cuối trang | Thêm liên kết | Chỉ Dynamic Action - xem [Nút cuối trang](/thanh-phan/nut-cuoi-trang#lien-ket) |
| Tự động chuyển tiếp sang trang mới, tab Flow | Liên kết đến, Điều hướng đến | Chỉ Dynamic Action - xem [Trang và Flow](/chien-dich/dynamic-action/trang-va-flow) |
Hình ảnh , Icon và Đếm ngược không có ô liên kết. Muốn khách bấm vào ảnh thì đặt ảnh trong một Block rồi gắn liên kết cho Block.

## Chọn liên kết

- Mở ô liên kết Chọn thành phần, bấm ô Liên kết (Block) hoặc Liên kết đến . Danh sách loại liên kết hiện ra.

- Chọn loại liên kết Rê chuột vào loại cần dùng rồi bấm Tiếp .

- Chọn nơi đến Chọn trang, màn hình hoặc nhập thông tin theo loại vừa chọn, rồi bấm Chọn .

[Image: Danh sách loại liên kết của một Button]
Chọn liên kết cho một Button ở Dynamic Action. Ảnh chụp thực tế.
- Thành phần đang chọn - Button Về trang chủ .

- Liên kết đến - bấm để mở danh sách.

- Danh sách loại liên kết - rê chuột vào một loại để thấy nút Tiếp .

Chọn xong, ô liên kết ghi loại liên kết › nơi đến , ví dụ Màn hình Mini App › Ưu đãi . Biểu tượng thùng rác cạnh ô gỡ liên kết. Liên kết được lưu ngay.

## Các loại liên kết

| Loại liên kết | Khách bấm thì |
| --- | --- |
| Màn hình Mini App | Mở một màn có sẵn của Mini App: Trang chủ, Danh sách sản phẩm, Chi tiết sản phẩm, Giỏ hàng, Ưu đãi, Ưu đãi của tôi, Tin tức, Tích điểm, Hạng thành viên, Cá nhân, Quản lí đơn hàng, Đặt lịch, Tin nhắn với Zalo OA, Gọi điện thoại… |
| Dynamic Action | Mở một [Dynamic Action](/chien-dich/dynamic-form) của cửa hàng, ví dụ biểu mẫu đăng ký |
| Open webview | Mở một trang web ngay trong Mini App, Hiển thị toàn màn hình hoặc Hiển thị từ dưới đáy màn hình. Đường dẫn chèn được [biến khách hàng](/thiet-ke-trang/bien-khach-hang) |
| Open SMS | Mở màn soạn SMS trên máy khách, điền sẵn số điện thoại và nội dung bạn nhập |
| Hành động | Mời quan tâm OA, xin chia sẻ thông tin Zalo, hoặc chạy một hành động nhiều bước bạn tự tạo - xem [Hành động](/thiet-ke-trang/hanh-dong) |
| Chia sẻ | Mở khung chia sẻ cho bạn bè, dẫn tới một trang hoặc một màn hình Mini App. Chỉ hoạt động ở Dynamic Action |
| Trang Solution | Mở một trang Solution dựng bằng [Vibe Code Studio](/studio/tong-quan) |
| Trang | Sang một trang khác của cùng Dynamic Action. Chỉ hoạt động ở Dynamic Action |
| Dynamic Hook Chỉ Dynamic Action | Chạy ngay một chiến dịch Automation loại Dynamic Hook - xem [mục dưới](#dynamic-hook) |
| Hành động popup Chỉ CNV Studio | Đóng popup, thoát hoặc thu nhỏ Mini App. Chỉ có ở thành phần trong popup - xem [Popup](/thanh-phan/popup#dong-popup) |

### Loại nào có ở đâu

| Loại liên kết | Block, Tiêu đề, Nội dung | Button | Nút cuối trang DA | Tự động chuyển tiếp DA | Flow DA |
| --- | --- | --- | --- | --- | --- |
| Trang | ✓ | ✓ | ✓ | - | ✓ |
| Màn hình Mini App | ✓ | ✓ | ✓ | ✓ | ✓ |
| Dynamic Action | ✓ | - | - | - | - |
| Open webview | ✓ | ✓ | - | ✓ | ✓ |
| Open SMS | ✓ | ✓ | ✓ | ✓ | - |
| Hành động | ✓ | ✓ | ✓ | - | - |
| Chia sẻ | ✓ | ✓ | ✓ | ✓ | ✓ |
| Trang Solution | ✓ | ✓ | ✓ | ✓ | ✓ |
| Dynamic Hook | - | Chỉ ở Dynamic Action | ✓ | ✓ | ✓ |
Ở CNV Studio, không dùng loại Trang và Chia sẻ
Hai loại Trang và Chia sẻ vẫn hiện trong danh sách khi bạn thiết kế trang chủ ở CNV Studio, nhưng trang chủ Mini App chưa xử lý hai loại này: khách bấm sẽ không có gì xảy ra. Ở CNV Studio hãy dùng Màn hình Mini App , Dynamic Action , Open webview , Open SMS , Trang Solution hoặc Hành động .

Thành phần trong Popup dùng bộ riêng: Hành động popup, Màn hình Mini App, Dynamic Action, Open webview, Open SMS, Trang Solution. Trong popup không có loại Hành động .

### Dynamic Hook Chỉ Dynamic Action

Dynamic Hook nối trang Dynamic Action với [Automation](/chien-dich/tong-quan): khách bấm thì hệ thống chạy ngay chiến dịch Automation bạn đã chọn (chiến dịch có trigger Dynamic Hook ), rồi dùng kết quả chiến dịch trả về để quyết định khách thấy gì tiếp theo - một popup, giỏ hàng, hoặc một liên kết khác.
Dùng khi việc cần làm sau cú bấm phụ thuộc vào xử lý ở Automation, ví dụ: khách bấm Nhận quà → chiến dịch kiểm tra điều kiện, tặng ưu đãi → khách thấy popup báo kết quả.

- Chiến dịch phải được tạo và kích hoạt trước ở Chiến dịch → Tự động hóa - xem [Thư viện Trigger](/chien-dich/thu-vien-trigger).

- Gắn Dynamic Hook cho nút Submit form thì chiến dịch chạy sau khi dữ liệu đã gửi thành công - xem [Nút cuối trang](/thanh-phan/nut-cuoi-trang#lien-ket).

## Block lồng nhau thì liên kết nào chạy

Khi một Block có liên kết:

- Khách bấm bất kỳ chỗ nào trong Block, kể cả ảnh hay chữ bên trong, đều mở liên kết của Block.

- Thành phần con có liên kết riêng (Button, Tiêu đề, Nội dung, Block con) thì mở liên kết của chính nó.

- Block không gắn liên kết thì mở liên kết của Block bao ngoài, nếu có.

- Button chưa gắn liên kết thì bấm không có gì xảy ra, kể cả khi Block bao ngoài có liên kết.

## Ví dụ thực tế

| Mục tiêu | Thành phần | Liên kết |
| --- | --- | --- |
| Bấm banner mở danh sách ưu đãi | Block chứa Hình ảnh | Màn hình Mini App › Ưu đãi |
| Nút Đăng ký tư vấn trên trang chủ mở biểu mẫu | Block hoặc Nội dung | Dynamic Action › biểu mẫu đăng ký |
| Nút Xem chính sách mở trang web của cửa hàng | Button | Open webview › địa chỉ trang web |
| Nút Đăng nhập ngay xin số điện thoại của khách | Button | Hành động › Chia sẻ thông tin Zalo |
| Trang Cảm ơn có nút quay về | Button ở Dynamic Action | Màn hình Mini App › Trang chủ |

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Bấm Button không có gì xảy ra | Button chưa gắn liên kết | Chọn Button, chọn Liên kết đến |
| Bấm vào ảnh không mở gì | Hình ảnh không có ô liên kết | Đặt ảnh trong một Block rồi gắn Liên kết cho Block |
| Không thấy loại Dynamic Action ở ô liên kết của Button | Button không có loại này | Gắn cho Block, Tiêu đề hoặc Nội dung. Cần một nút mở Dynamic Action thì dùng một Block có nền màu chứa Nội dung, rồi gắn liên kết cho Block |
| Không thấy Hành động trong ô liên kết | Thành phần nằm trong popup, hoặc là ô liên kết của Header, Navigation bar, Banner Slider | Gắn cho Block, Tiêu đề, Nội dung hoặc Button ngoài popup |
| Chỉ CNV Studio Không thấy Dynamic Hook | Dynamic Hook chỉ có ở Dynamic Action | Dựng một Dynamic Action có nút gắn Dynamic Hook, rồi gắn liên kết Dynamic Action từ trang chủ |
| Bấm chọn loại liên kết nhưng ô vẫn ghi Lựa chọn | Chưa bấm Chọn ở bước cuối | Chọn nơi đến rồi bấm Chọn |

## Bước tiếp theo

- [Hành động](/thiet-ke-trang/hanh-dong) - tạo hành động nhiều bước rồi gắn bằng liên kết Hành động

- [Điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi) - cho khối chứa nút chỉ hiện với đúng khách

- [Nút cuối trang](/thanh-phan/nut-cuoi-trang) - liên kết sau khi gửi biểu mẫu ở Dynamic Action
