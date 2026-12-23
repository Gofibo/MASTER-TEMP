---
use_case: automation.tier_upgrade_congratulations
goal: Recognize a membership tier upgrade
source: ../../raw/case-studies/chien-dich-use-case.md#6-chuc-mung-khach-len-hang-thanh-vien
---
# Chúc mừng khách lên hạng thành viên

## Khi nên đề xuất

Khách muốn thông báo quyền lợi khi khách đạt hạng thành viên mới. Chỉ thiết kế sau khi đã hiểu cách hệ thống cập nhật hạng và điều kiện quyền lợi.

## Câu hỏi cần khám phá

- Trường hạng được cập nhật khi nào, có cập nhật lặp do đồng bộ không?
- Chỉ thông báo một lần mỗi hạng hay mỗi lần khách quay lại hạng đó?
- Quyền lợi/quà của từng hạng, thời hạn, hạn mức và điều kiện nhận là gì?
- Kênh gửi có đủ định danh và quyền không? Nội dung có cần phân nhánh theo hạng?
- KPI là tỷ lệ nhận quyền lợi, mua lại hay duy trì hạng?

## Luồng tham khảo

1. Trigger: hồ sơ khách được cập nhật.
2. Điều kiện: hạng hiện tại bằng hạng mục tiêu, ví dụ Vàng.
3. Hành động: phát quà dành cho hạng đó và gửi thông tin quyền lợi mới.
4. Chống gửi trùng: ghi nhận khách + hạng đã thông báo vào Data Hub và kiểm tra log trước khi gửi lần tiếp theo.

Nguồn cảnh báo rằng trigger “được cập nhật” chạy khi hồ sơ đổi bất kỳ trường nào; chỉ kiểm tra hạng không ngăn được gửi lặp hằng ngày. Thiết kế khóa chống trùng là bắt buộc khi sự kiện cập nhật không chuyên biệt.

## Kiểm soát và đo lường

- Test cập nhật trường không liên quan, cập nhật lặp cùng hạng và nâng hạng qua nhiều bậc.
- Xác nhận phát quà chỉ xảy ra sau khi khách chưa nhận quà cho cùng hạng.
- Theo dõi số khách đủ điều kiện, số thông báo duy nhất mỗi hạng, tỷ lệ sử dụng quyền lợi và lỗi ghi log.

## Nguồn

- [Use case 6 — Chúc mừng lên hạng](../../raw/case-studies/chien-dich-use-case.md)
- [Data Hub](../../raw/documentation/data-hub-tong-quan.md)
- [Hạng thành viên và điểm thưởng](../../raw/documentation/loyalty-hang-diem.md)
