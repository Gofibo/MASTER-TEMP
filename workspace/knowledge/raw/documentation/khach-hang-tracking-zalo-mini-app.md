---
title: "Tracking - Zalo Mini App"
source_url: https://docs.cnvcdp.com/khach-hang/tracking-zalo-mini-app
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Tracking - Zalo Mini App

# Tracking - Zalo Mini App

## Trang này để làm gì

Hướng dẫn cho lập trình viên Zalo Mini App của shop: gắn SDK Tracking vào code Mini App để CDP ghi nhận lượt xem trang, lượt bấm nút và nối khách trong Mini App vào hồ sơ khách, giống như trên website.
Zalo không tải file `index.html` lên khi phát hành Mini App, nên không dán đoạn mã ` ` như website được. Thay vào đó, cài SDK bằng npm rồi gọi trong code của Mini App.
Đường dẫn: Data Hub → Tracking → Website .

## Bước 1 - Tạo website riêng cho Mini App

Trong trang Tracking, bấm Thêm website và khai báo:

- Tên website : ví dụ "Zalo Mini App".

- Môi trường : live cho Mini App đang chạy thật, test để chạy thử.

- Domain được phép : `https://h5.zdn.vn`. Mọi Mini App trên Zalo đều chạy trên domain này; thiếu thì CDP từ chối dữ liệu gửi từ Mini App (lỗi `origin_not_allowed`).

- Ô Zalo Mini App (tuỳ chọn) dùng cho đăng nhập bằng Zalo trên website, không cần chọn ở đây.

Sau khi lưu, write key (`pk_live_…` hoặc `pk_test_…`) hiện ở đầu trang của website này.
Vì sao không dùng chung website đang có

- `h5.zdn.vn` là domain chung của mọi Mini App trên Zalo. Website nào khai domain này thì Mini App khác biết write key cũng gửi được dữ liệu vào. Tách riêng thì website chính của bạn không phải mở domain này.

- Launcher, Panel và click rule được cấu hình theo từng website. Dùng chung write key thì SDK tải cả Launcher, Panel của website vào Mini App, và click rule của website được áp lên Mini App.

## Bước 2 - Cài SDK vào Mini App

Cài gói `@cnv-vn/track`, bản 0.3.0-beta.25 trở lên :
bash

```
npm install @cnv-vn/track
```

Gọi `init` một lần lúc Mini App khởi động, ví dụ ở file khởi chạy app, trước khi render. Thay `pk_live_xxxxxxxx` bằng write key của website tạo ở Bước 1.
ts

```
import cnvTrack from '@cnv-vn/track';

cnvTrack.init('pk_live_xxxxxxxx');
```

Không cần tuỳ chọn nào khác: SDK tự nhận ra đang chạy trong Zalo Mini App.
Khi phát hành Mini App
Nếu trang quản lý Mini App của Zalo yêu cầu khai báo các domain mà Mini App gọi tới, thêm `tracking.cnvcdp.com` (domain SDK gửi dữ liệu về).

## Bước 3 - Lượt xem trang và lượt bấm

- Lượt xem trang được gửi tự động: một lượt lúc mở Mini App và một lượt mỗi lần khách chuyển trang. Không gọi thêm `cnvTrack.page()` khi đổi trang, nếu không mỗi trang bị đếm hai lần.

- Lượt bấm nút : tạo click rule ở tab Button tracking của website tạo ở Bước 1, giống website thường. Điều kiện URL của rule ghi theo đường dẫn trong Mini App, ví dụ `/san-pham`. Xem [Tracking - Button tracking](/khach-hang/tracking-button).

- Tên sự kiện được phép theo dòng Sự kiện được phép của website, như website thường.

Muốn tự gửi lượt xem trang Truyền `autotrack: false` lúc `init` để tắt phần tự gửi, rồi gọi `cnvTrack.page()` sau mỗi lần đổi trang:
ts

```
cnvTrack.init('pk_live_xxxxxxxx', { autotrack: false });
```

## Bước 4 - Nhận diện khách hàng (identify)

Gọi `identify` ngay khi biết khách là ai, ví dụ sau khi khách đăng nhập vào hệ thống của bạn hoặc chia sẻ số điện thoại. Không gọi thì mọi hoạt động trong Mini App chỉ được ghi nhận là khách ẩn danh.
ts

```
// `user` = khách đang dùng Mini App, lấy từ hệ thống của bạn.
cnvTrack.identify(user.id, {
phone: user.phone, // phone HOẶC email: khoá nối vào hồ sơ khách hàng
email: user.email,
name: user.fullName // tuỳ chọn
});

// Khi khách đăng xuất khỏi tài khoản trong Mini App.
cnvTrack.reset();
```

Ý nghĩa từng tham số và các lỗi dễ gặp giống hệt website, xem [Tracking - Code tích hợp, Bước 4](/khach-hang/tracking-code-tich-hop#identify).

## SDK tự xử lý gì trong Mini App

| | Trong Zalo Mini App |
| --- | --- |
| Mã Mini App | Gắn vào mọi sự kiện, CDP biết sự kiện đến từ Mini App nào |
| Đường dẫn trang | Đường dẫn trong app, ví dụ /, /san-pham |
| URL trang | Dạng link mở Mini App: https://zalo.me/s/ /san-pham |
| Khách ẩn danh | Giữ nguyên qua các lần mở app trên cùng máy |
| Phiên | Mỗi lần mở Mini App là một phiên mới; trong một lần mở, phiên kết thúc sau 30 phút không hoạt động |
| Lưu trữ | Zalo không cho Mini App ghi cookie; SDK lưu ở bộ nhớ của Mini App, mỗi Mini App một vùng riêng |
| Web Push | Không có. Zalo Mini App không hỗ trợ thông báo trình duyệt, SDK tự bỏ qua |

## Kiểm tra hoạt động

- Mở Mini App trên Zalo Phát hành một bản Development, mở trên Zalo rồi chuyển qua vài trang.

- Xem dữ liệu trên CDP Mở trang của website tạo ở Bước 1, tab SDK : thẻ Mã nhúng SDK chuyển từ Chưa nhận sự kiện sang Đã nhận dữ liệu . Bấm Kiểm tra lại nếu vừa mở xong.

Chạy thử trên máy tính
Khi chạy Mini App trên máy tính (trình duyệt mở địa chỉ `localhost`), trang không nằm trong Zalo nên SDK coi như website thường: không có mã Mini App, không tự gửi lượt xem khi chuyển trang. Muốn dữ liệu từ máy tính được nhận, thêm đúng địa chỉ `http://localhost: ` vào Domain được phép của một website môi trường test . Kiểm tra cuối cùng nên làm trên Zalo.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân & cách xử lý |
| --- | --- |
| Lỗi origin_not_allowed | Website chưa có https://h5.zdn.vn trong Domain được phép. Thêm vào như [Bước 1](#them-website). |
| Chỉ có lượt xem lúc mở app, chuyển trang không có | SDK cũ hơn bản 0.3.0-beta.25: chạy npm install @cnv-vn/track@latest rồi phát hành lại. Hoặc đang chạy ngoài Zalo (xem phần Chạy thử trên máy tính). |
| Mỗi trang bị đếm hai lượt xem | Code vẫn tự gọi cnvTrack.page() khi đổi trang. Bỏ lệnh đó, hoặc init với autotrack: false. |
| Click rule không bắt được nút | Điều kiện URL của rule ghi theo dạng /zapps/… hoặc link zalo.me/s/…. Sửa lại theo đường dẫn trong app, ví dụ /san-pham. |
| Bản Development gửi được, bản phát hành thì không | Xem lại danh sách domain Mini App được gọi tới trên trang quản lý Mini App của Zalo (tip ở [Bước 2](#cai-sdk)). |
| Lỗi 401, 429, event_not_allowed; identify không vào hồ sơ khách | Giống website, xem [Code tích hợp - Lỗi thường gặp](/khach-hang/tracking-code-tich-hop#loi-thuong-gap). |

## Bước tiếp theo

- [Tracking - Tổng quan](/khach-hang/tracking)

- [Tracking - Code tích hợp](/khach-hang/tracking-code-tich-hop)

- [Tracking - Button tracking](/khach-hang/tracking-button)

- [Tracking - Báo cáo](/khach-hang/tracking-bao-cao)
