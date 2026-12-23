---
title: "Trigger Gamification"
source_url: https://docs.cnvcdp.com/chien-dich/trigger/gamification
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Trigger Gamification

# Trigger Gamification

## Trang này để làm gì

Hướng dẫn các loại trigger của ứng dụng Gamification (nhóm CNV Product): khởi động chiến dịch khi khách chơi game hoặc đi tới một mốc của game hành trình . Ứng dụng mở cho mọi cửa hàng. Game là gì xem [Gamification - Game hoá](/chien-dich/gamification).

## Sáu loại trigger

[Image: Danh sách sáu loại trigger của ứng dụng Gamification]
Sáu loại trigger của Gamification.
| Loại trigger | Chạy khi | Dùng với |
| --- | --- | --- |
| Khi khách hàng chơi game (V2) | Khách vào game, bắt đầu hoặc kết thúc một lượt chơi | Game trong [Kho game](/chien-dich/gamification-kho-game) hiện nay |
| Khi khách hàng chơi game (V1) | Như trên, cho game thế hệ cũ | Chiến dịch game đời đầu |
| Khi bắt đầu hành trình | Người chơi bắt đầu một hành trình | [Game hành trình](/chien-dich/game/co-che-hanh-trinh) |
| Khi bắt đầu mốc hành trình | Người chơi bắt đầu một mốc | Game hành trình |
| Khi hoàn thành mốc hành trình | Người chơi hoàn thành một mốc | Game hành trình |
| Khi hoàn thành hành trình | Người chơi đi hết hành trình | Game hành trình |
Game tạo từ Kho game hiện nay dùng trigger V2 ; danh sách game của V2 chỉ hiện game đang chạy hoặc tạm dừng. Trigger V1 giữ lại cho các chiến dịch game thế hệ cũ.

## Khi khách hàng chơi game

[Image: Form trigger Khi khách hàng chơi game V2 với ô Chọn game và Chọn sự kiện]
Trigger Khi khách hàng chơi game (V2).
- Chọn game (bắt buộc) - gõ tên để tìm; mỗi dòng có ảnh, tên và ngày tạo game.

- Chọn sự kiện (bắt buộc) - Vào game , Bắt đầu lượt chơi hoặc Kết thúc lượt chơi . Bản V1 có thêm Kết thúc game .

Bên dưới là + Thêm điều kiện để lọc thêm theo các trường dữ liệu của lượt chơi mà hệ thống cung cấp.

## Trigger game hành trình

Bốn trigger hành trình có cùng form:

- Chọn game (bắt buộc) - chỉ liệt kê game hành trình.

- Chọn mốc - chỉ có ở hai trigger mốc , không bắt buộc. Để trống nghĩa là mọi mốc . Đổi game thì mốc đã chọn bị xoá.

- + Thêm điều kiện .

Ví dụ: trigger Khi hoàn thành mốc hành trình , chọn game [Trồng cây](/chien-dich/game/trong-cay) và một mốc cụ thể → gửi tin chúc mừng kèm ưu đãi khi khách tới mốc đó.

## Ví dụ

| Tôi muốn… | Loại trigger | Cấu hình |
| --- | --- | --- |
| Gửi tin chúc mừng kèm mã ưu đãi sau mỗi lượt chơi | Khi khách hàng chơi game (V2) | Sự kiện Kết thúc lượt chơi |
| Ghi nhận người chơi mới vào Data Hub | Khi khách hàng chơi game (V2) | Sự kiện Vào game |
| Thưởng thêm khi khách đi hết hành trình | Khi hoàn thành hành trình | Chọn game hành trình |
Muốn tặng lượt chơi khi khách mua hàng thì ngược lại: trigger là [Đơn hàng](/chien-dich/trigger/du-lieu-goc), hành động là Cộng lượt chơi game - xem [Thư viện Hành động](/chien-dich/thu-vien-hanh-dong#gamification).

## Bước tiếp theo

[Thư viện Trigger](/chien-dich/thu-vien-trigger).
