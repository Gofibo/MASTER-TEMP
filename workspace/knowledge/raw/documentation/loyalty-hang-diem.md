---
title: "Hạng thành viên & Điểm thưởng"
source_url: https://docs.cnvcdp.com/loyalty/hang-diem
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Hạng thành viên & Điểm thưởng

# Hạng thành viên & Điểm thưởng

## Trang này để làm gì

Thiết lập hệ thống phân tầng khách hàng và quy tắc tích điểm - hai cơ chế cốt lõi của chương trình khách hàng thân thiết.
Đường dẫn: Loyalty → Hạng thành viên / Điểm thưởng

## Điểm thưởng

### Hai quyết định cần chốt trước

- Tỉ lệ tích điểm Bao nhiêu tiền được 1 điểm? Ví dụ 10.000đ = 1 điểm.

- Giá trị quy đổi 1 điểm đổi được bao nhiêu? Ví dụ 100 điểm = giảm 50.000đ.

Hai con số này quyết định chi phí thực của chương trình . Trong ví dụ trên: khách chi 1.000.000đ được 100 điểm, đổi được 50.000đ - tức chương trình tốn 5% doanh thu. Hãy tính con số này trước khi công bố, và đối chiếu với biên lợi nhuận của bạn.
Đổi tỉ lệ sau khi khách đã tích điểm là việc rất nhạy cảm
Khách coi điểm đã tích là tài sản của họ. Giảm giá trị quy đổi sẽ bị cảm nhận như bị lấy mất tiền, và phản ứng thường mạnh hơn nhiều so với việc không có chương trình nào.
Nếu buộc phải điều chỉnh: thông báo trước với thời gian đủ dài, cho khách cơ hội dùng điểm theo tỉ lệ cũ, và giải thích lý do.

### Điểm hết hạn

Nhiều chương trình đặt thời hạn cho điểm (ví dụ 12 tháng không hoạt động thì mất điểm). Việc này giúp kiểm soát nghĩa vụ tài chính tích luỹ và tạo động lực quay lại.
Nếu áp dụng, hãy dựng chiến dịch nhắc điểm sắp hết hạn - vừa công bằng với khách, vừa là lý do chính đáng để liên hệ lại.

## Hạng thành viên

### Đặt ngưỡng dựa trên dữ liệu thật

Sai lầm phổ biến là đặt ngưỡng theo cảm tính, dẫn tới 90% khách nằm ở hạng thấp nhất (hạng cao trở thành vô nghĩa) hoặc 80% khách lên hạng cao (mất tính khan hiếm).
Cách làm đúng: tạo vài [Segment](/khach-hang/segment) theo điều kiện Tổng chi tiêu - ví dụ từ 2 triệu, từ 5 triệu, từ 10 triệu - để đếm xem mỗi mức có bao nhiêu khách, rồi đặt ngưỡng sao cho mỗi hạng có một tỉ lệ hợp lý. Tổng chi tiêu của từng khách xem ở cột Tổng tiền trong [danh sách khách hàng](/khach-hang/danh-sach).

### Quyền lợi từng hạng phải đáng để phấn đấu

Mỗi hạng cần có quyền lợi cụ thể, khác biệt rõ ràng với hạng dưới. Quyền lợi thường dùng:

| Loại quyền lợi | Ví dụ |
| --- | --- |
| Tỉ lệ tích điểm cao hơn | Hạng Vàng tích x1.5 điểm |
| Ưu đãi riêng | Voucher chỉ hạng Vàng dùng được |
| Ưu tiên dịch vụ | Hỗ trợ riêng, giao hàng ưu tiên |
| Quà tặng định kỳ | Quà sinh nhật giá trị theo hạng |

## Kết nối với Automation

| Chiến dịch | Cấu hình |
| --- | --- |
| Chúc mừng lên hạng | Trigger Khách hàng được cập nhật + Điều kiện Hạng = Vàng - nhớ chống gửi trùng, xem [use case 6](/chien-dich/use-case#_6-chuc-mung-khach-len-hang-thanh-vien) |
| Nhắc điểm sắp hết hạn | Trigger Định kỳ + Điều kiện theo ngày hết hạn điểm |
| Ưu đãi riêng theo hạng | Điều kiện Hạng thành viên là … trước node phát ưu đãi |
| Sắp lên hạng | Điều kiện chi tiêu gần chạm ngưỡng → gợi ý mua thêm để lên hạng |
Chiến dịch cuối cùng thường bị bỏ qua nhưng rất hiệu quả: khách còn thiếu một chút để lên hạng là nhóm có động lực mua cao nhất.
Điểm và hạng chỉ có tác dụng khi khách nhớ mình đang có
Đưa số điểm và hạng vào ngay tin xác nhận đơn hàng - tin khách chắc chắn mở - thay vì gửi một tin riêng. Xem [Giữ nhịp quanh năm](/chien-dich/giu-nhip-quanh-nam#nhac-the-thanh-vien).

## Bước tiếp theo

- [Mã & Chương trình khuyến mãi](/loyalty/khuyen-mai)

- [Kho quà & Đối soát](/loyalty/kho-qua)
