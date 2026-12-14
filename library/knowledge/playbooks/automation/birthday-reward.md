---
use_case: automation.birthday_reward
goal: Send a birthday greeting and reward
source: ../../raw/case-studies/chien-dich-use-case.md#4-tang-qua-sinh-nhat
---
# Tặng quà sinh nhật

## Khi nên đề xuất

Khách muốn chạy chăm sóc sinh nhật tự động theo ngày, có quà/ưu đãi và dữ liệu ngày sinh đủ tin cậy.

## Câu hỏi cần khám phá

- Tỷ lệ hồ sơ có ngày sinh hợp lệ? Thiếu năm sinh hoặc sai định dạng xử lý thế nào?
- Chạy theo ngày sinh nhật thật hay theo tháng sinh? Khung giờ, múi giờ và giới hạn năm nhuận?
- Quà/voucher, hạn dùng, điều kiện đủ tiêu chuẩn và ngân sách là gì?
- Khách có kênh nhận tin hợp lệ? Có cần giới hạn một lần mỗi năm?
- KPI là lượt đổi quà, doanh thu kỳ sinh nhật hay mức độ tương tác?

## Luồng tham khảo

1. Trigger: chiến dịch Khách hàng chạy định kỳ hằng ngày lúc 8:00 theo ví dụ nguồn.
2. Điều kiện: ngày sinh là hôm nay.
3. Hành động: phát voucher sinh nhật rồi gửi tin chúc mừng kèm mã.

Nguồn khuyến nghị trigger định kỳ vì ngày sinh đến không đồng nghĩa với một thay đổi dữ liệu tại thời điểm đó. Kiểm tra múi giờ của tenant trước khi chốt giờ chạy.

## Kiểm soát và đo lường

- Kiểm thử các ngày cuối tháng, ngày 29/2, hồ sơ thiếu ngày sinh và khách đủ điều kiện nhưng thiếu định danh kênh.
- Có cơ chế chống gửi trùng theo khách + năm; xác nhận voucher chỉ phát một lần mỗi kỳ.
- Theo dõi hồ sơ đủ điều kiện, voucher phát, tin gửi và lượt sử dụng trong thời hạn.

## Nguồn

- [Use case 4 — Tặng quà sinh nhật](../../raw/case-studies/chien-dich-use-case.md)
- [Trigger định kỳ](../../raw/documentation/chien-dich-buoc-2-trigger.md)
- [Hành động phát ưu đãi và gửi tin](../../raw/documentation/chien-dich-buoc-4-hanh-dong.md)
