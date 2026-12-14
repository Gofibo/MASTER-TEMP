---
title: "Zalo Mini App"
source_url: https://docs.cnvcdp.com/ung-dung/zalo-mini-app
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Zalo Mini App

# Zalo Mini App

## Trang này để làm gì

Quản lý các ứng dụng Mini App chạy trong Zalo - kênh để khách xem sản phẩm, đặt hàng, tích điểm và đổi quà mà không cần cài ứng dụng riêng.
Đường dẫn: Zalo Mini App (`/application/zalo-mini-app`)

## Mini App giải quyết vấn đề gì

Xây một ứng dụng di động riêng tốn kém và khó thuyết phục khách cài đặt. Mini App chạy ngay trong Zalo - nơi khách đã có sẵn tài khoản và dùng hằng ngày, nên rào cản tiếp cận gần như bằng không.
Với CNV CDP, Mini App còn là điểm thu thập dữ liệu : mọi hành vi của khách trong app đều trở thành sự kiện, chảy vào Customer 360 và kích hoạt được chiến dịch.

## Màn hình quản lý

Trang hiển thị danh sách Mini App của bạn dưới dạng thẻ, mỗi thẻ có:

- Ảnh bìa và logo

- Tên và ngành nghề

- Mô tả ngắn

- Trạng thái (ví dụ Đang hoạt động )

- ID Mini App

- Liên kết Chi tiết

Chân menu hiển thị hạn mức, ví dụ `Lượt cài còn lại 62/100`.

[Image: Danh sách Zalo Mini App]
Màn hình Zalo Mini App. Ảnh chụp thực tế.
- Kho giao diện theo ngành - chọn mẫu theo ngành gần nhất với doanh nghiệp bạn rồi tuỳ chỉnh, nhanh hơn thiết kế từ đầu.

- Trạng thái ứng dụng - nhãn Đang hoạt động trên mỗi thẻ Mini App, kèm ID Mini App và liên kết Chi tiết.

- Hạn mức lượt cài - hiển thị ở chân menu, ví dụ 62/100.

## Kho giao diện theo ngành

Menu bên trái có mục KHO GIAO DIỆN THEO NGÀNH với các danh mục kèm số lượng mẫu:

| Ngành | Ngành |
| --- | --- |
| Bất động sản | Tài chính |
| Cơ quan nhà nước | Thương mại |
| F&B | Tiện ích đời sống |
| Giải trí | Truyền thông |
| Giáo dục | Y Tế |
| Giao thông vận tải | Khác |
Chọn mẫu theo ngành gần nhất với doanh nghiệp bạn, rồi tuỳ chỉnh - nhanh hơn nhiều so với thiết kế từ đầu.

## Mini App trong hệ sinh thái CNV CDP

Mini App vừa là nguồn dữ liệu, vừa là nơi nhận hành động từ chiến dịch. Nhóm hành động Ứng dụng trong Automation có node Zalo Mini App để đẩy dữ liệu hoặc kích hoạt tương tác trong app.
Kết hợp Mini App với OA
Khách dùng Mini App nhưng chưa quan tâm OA thì bạn vẫn không gửi tin nhắn cho họ được. Hãy đặt lời mời quan tâm OA ngay trong Mini App - đây là điểm chuyển đổi tự nhiên nhất, vì khách đang ở trong môi trường Zalo. Cách làm: gắn hành động Quan tâm OA cho một Button hoặc Block - xem [Hành động](/thiet-ke-trang/hanh-dong#chon-thang).

## Xin khách đồng ý xử lý dữ liệu cá nhân

Mini App hiện được thông báo xin khách đồng ý xử lý dữ liệu cá nhân lúc khách đăng ký thành viên và lúc đặt hàng, kèm trang Quyền riêng tư dữ liệu để khách tự rút đồng ý. Thông báo cấu hình theo cửa hàng ở Cài đặt → Cài đặt chung → Đồng ý DLCN và áp cho mọi Mini App của cửa hàng; tab Cấu hình hiển thị của từng Mini App có lối tắt tới đó. Xem [Đồng ý DLCN](/cai-dat/dong-y-dlcn).

## Bước tiếp theo

- [CNV Studio (Giao diện Mini App)](/ung-dung/mini-app-giao-dien) - thiết kế trang chủ: đổi mẫu, Live / Bản nháp, Go Live

- [Dựng trang chủ Mini App](/ung-dung/mini-app/dung-trang-chu) - Header, các khối nội dung, thanh điều hướng dưới, màu sắc

- [Hành động](/thiet-ke-trang/hanh-dong#chon-thang) - mời quan tâm OA, xin chia sẻ thông tin Zalo trong Mini App

- [Zalo OA](/ung-dung/zalo-oa)

- [Tiện ích mở rộng](/ung-dung/tien-ich)
