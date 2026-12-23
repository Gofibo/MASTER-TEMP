---
title: "Bước 2 - Thiết lập Trigger"
source_url: https://docs.cnvcdp.com/chien-dich/buoc-2-trigger
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Bước 2 - Thiết lập Trigger

# Bước 2 - Thiết lập Trigger

## Trang này để làm gì

Hướng dẫn cấu hình node đầu tiên của chiến dịch: chọn loại trigger , khai báo trường bắt buộc và đặt điều kiện lọc dữ liệu đầu vào .
Trigger trả lời câu hỏi: "Điều gì xảy ra thì chiến dịch này bắt đầu chạy cho một khách hàng?"

## Panel thiết lập trigger

Sau bước 1, panel bên phải đã mở sẵn. Nếu bạn đã đóng nó, bấm vào ô Cài đặt trong node số 1 trên sơ đồ để mở lại.
Panel xếp các phần theo chiều dọc, nối bằng đường kẻ ở lề trái:

[Image: Panel thiết lập trigger]
Panel thiết lập trigger. Ví dụ trigger Khi khách hàng được thêm mới , trường bắt buộc Tên khách hàng .
- Ứng dụng - ứng dụng đã chọn ở bước 1, kèm nút Thay đổi (chỉ có khi chiến dịch còn là Bản nháp; đổi ứng dụng sẽ xoá cả sơ đồ - xem [Đổi ứng dụng](/chien-dich/trigger/phan-chung#doi-ung-dung)).

- Loại trigger (bắt buộc) - chọn cơ chế kích hoạt. Danh sách phụ thuộc vào ứng dụng đã chọn ở bước 1. Lưu rồi thì không đổi được loại trigger.

- Trường bắt buộc cần có dữ liệu - chỉ những bản ghi có dữ liệu ở trường này mới lọt vào chiến dịch. Cuộn xuống dưới danh sách là liên kết + Thêm điều kiện để lọc thêm dữ liệu đầu vào.

- Nút Lưu - lưu cấu hình trigger.

## 2.1 - Chọn loại trigger

Bấm ô Loại trigger , danh sách hiện ra (với trigger mới, danh sách tự mở sẵn). Với ứng dụng Khách hàng :

| Loại trigger | Chạy khi nào | Chi phí |
| --- | --- | --- |
| Một lần với tất cả khách hàng | Chạy một lượt với toàn bộ khách hiện có, tại thời điểm kích hoạt | 0 token |
| Định kỳ | Chạy theo lịch trình cố định, lặp lại | 0 token |
| Khi khách hàng được thêm mới | Tự động, mỗi khi có hồ sơ khách mới | 0 token |
| Khi khách hàng được cập nhật | Tự động, mỗi khi hồ sơ khách bị sửa | 0 token |
| Khi có khách hàng được thêm mới hoặc cập nhật | Cả hai trường hợp trên | 0 token |
Nhãn "0 token" nghĩa là gì
Nhãn này chỉ nói rằng bản thân trigger không tính phí . Token vẫn bị trừ khi chiến dịch chạy qua các node hành động phía sau. Xem [Credit, Token & AI Credit](/bat-dau/credit-token).

### Chọn loại nào cho tình huống nào

Trong ví dụ của chúng ta, chọn Khi khách hàng được thêm mới .

## 2.2 - Chọn trường bắt buộc

Ngay khi chọn trigger, phần Chọn trường bắt buộc cần có dữ liệu khi thêm mới hiện ra với danh sách các trường của hồ sơ khách hàng: Nguồn, ID khách hàng, Tên khách hàng, Điểm, Hạng thành viên, Giới tính, và các trường khác khi cuộn xuống.
Ý nghĩa: chỉ những bản ghi có dữ liệu ở trường được chọn mới lọt vào chiến dịch. Bản ghi để trống trường đó sẽ bị bỏ qua ngay từ cửa.

### Chọn trường nào

Nguyên tắc: chọn trường mà các bước sau bắt buộc phải có để làm việc được.

| Chiến dịch định làm gì ở bước sau | Nên chọn trường bắt buộc |
| --- | --- |
| Gửi tin nhắn Zalo OA | Zalo ID by OA - không có thì không gửi được |
| Gửi tin có xưng hô tên khách | Tên khách hàng |
| Tính toán theo hạng thành viên | Hạng thành viên |
| Cộng/trừ điểm | Điểm |
| Phân luồng theo nguồn khách | Nguồn |
Đây là bộ lọc đầu tiên, và là nơi hay mất khách nhất
Nếu bạn chọn Zalo ID by OA làm trường bắt buộc, mọi khách chưa quan tâm OA sẽ không vào chiến dịch. Điều này đúng về mặt logic (không có Zalo ID thì gửi tin cho ai?), nhưng hãy biết trước con số: nếu chỉ 10% tệp khách có Zalo ID, chiến dịch của bạn chỉ chạm được 10%.
Muốn kiểm tra, vào Khách hàng → Khách hàng và lọc theo trường đó để đếm.

Trong ví dụ, chọn Tên khách hàng - vì tin nhắn chào mừng sẽ xưng tên khách.

## 2.3 - Thêm điều kiện lọc dữ liệu đầu vào

Bấm + Thêm điều kiện . Phần Dữ liệu thêm mới cần thỏa điều kiện xuất hiện với một dòng gồm ba ô:

### Các toán tử

Danh sách toán tử thay đổi theo kiểu dữ liệu của trường:

| Kiểu trường | Toán tử có sẵn |
| --- | --- |
| Số (Điểm, giá trị đơn…) | Lớn hơn · Lớn hơn hoặc bằng · Nhỏ hơn · Nhỏ hơn hoặc bằng · Là · Khác · Rỗng · Không rỗng |
| Chữ (Tên khách hàng…) | Chứa · Là · Khác · Rỗng · Không rỗng |
| Lựa chọn (Nguồn, Giới tính…) | Là |
Bảng đầy đủ cho mọi kiểu trường xem [Toán tử theo kiểu trường](/chien-dich/trigger/phan-chung#toan-tu).

### Ghép nhiều điều kiện với "Và", "Hoặc"

Bấm + Và để thêm dòng vào cùng nhóm. Các dòng trong một nhóm ghép bằng VÀ - bản ghi phải thoả tất cả mới đi tiếp. Cần nhiều phương án thì bấm + Hoặc để thêm nhóm mới: bản ghi chỉ cần thoả một nhóm. Xem ví dụ có ảnh ở [Lọc dữ liệu đầu vào bằng điều kiện](/chien-dich/trigger/phan-chung#dieu-kien).
Ví dụ hai dòng:

```
Nguồn Là Zalo Mini App
Điểm Lớn hơn 100
```

nghĩa là: khách đến từ Zalo Mini App và có trên 100 điểm .
Khi nào lọc ở trigger, khi nào lọc ở node Điều kiện
Cả hai đều lọc được, nhưng khác nhau về thời điểm:

- Lọc ở trigger - chặn ngay từ cửa, khách không hợp lệ không vào luồng, không tốn token

- Lọc ở node Điều kiện - khách đã vào luồng rồi mới bị chặn, có tốn token cho các bước đã đi qua

Nguyên tắc: điều kiện nào biết được ngay tại thời điểm kích hoạt thì đặt ở trigger. Điều kiện phụ thuộc kết quả của các bước trước (ví dụ "sau khi chờ 1 giờ, khách đã mua chưa" ) thì bắt buộc phải đặt ở node Điều kiện.

Trong ví dụ của chúng ta, không cần điều kiện đầu vào - mọi khách hàng mới đều nên được chào mừng. Nếu đã lỡ thêm dòng, bấm ✕ để xoá.

## 2.4 - Lưu trigger

Bấm Lưu ở đáy panel. Hệ thống hiện thông báo "Tạo thành công!" và node số 1 trên sơ đồ được cập nhật:
Node trigger sau khi lưu. Nút + ở góc dưới là nơi thêm node kế tiếp. Đồng thời thanh trên cùng xuất hiện thêm hai nút: ⚙ Cài đặt (sửa tên, mô tả, thời gian chiến dịch) và ▶ Kích hoạt .
Chưa bấm Kích hoạt vội
Chiến dịch mới chỉ có trigger, chưa có hành động nào. Kích hoạt lúc này thì khách vào luồng rồi... không có gì xảy ra. Hãy hoàn thiện các node hành động trước.

## Lỗi thường gặp ở bước này

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Không thấy phần chọn trường bắt buộc | Chưa chọn Loại trigger | Chọn loại trigger trước, các phần sau mới hiện |
| Không thấy nút Lưu, chân panel ghi Để tiếp tục, bạn hãy chọn loại trigger | Chưa chọn Loại trigger | Chọn loại trigger |
| Nút Lưu mờ, không bấm được | Chiến dịch không còn ở trạng thái Bản nháp hay Tạm dừng, hoặc vai trò của bạn không có quyền sửa chiến dịch | Tạm ngưng chiến dịch trước khi sửa; nhờ quản trị cấp quyền |
| Ô Loại trigger bị khoá | Trigger đã lưu thì không đổi được loại | Xem [Những gì khoá lại sau khi lưu](/chien-dich/trigger/phan-chung#khoa-sau-khi-luu) |
| Đã lưu nhưng node vẫn ghi "Cài đặt" | Panel chưa lưu thành công | Mở lại panel, kiểm tra và bấm Lưu lần nữa |
| Danh sách trigger ít hơn mong đợi | Loại trigger phụ thuộc ứng dụng đã chọn | Ứng dụng khác nhau có bộ trigger khác nhau - xem [Thư viện Trigger](/chien-dich/thu-vien-trigger) |

## Các ứng dụng khác có trigger gì

Danh sách loại trigger phụ thuộc vào ứng dụng đã chọn ở bước 1 , và mỗi loại có form riêng: trigger cập nhật cho tích nhiều trường, trigger Định kỳ có khối đặt lịch, trigger Segment phải chọn Segment, trigger Webhook có URL riêng… Xem [Thư viện Trigger](/chien-dich/thu-vien-trigger) để tra toàn bộ và mở trang hướng dẫn của từng ứng dụng.
Nhãn "0 token" giống nhau ở mọi trigger
Mọi loại trigger đều ghi 0 token : bản thân trigger không tính phí ở bất kỳ ứng dụng nào. Chi phí nằm ở các node hành động phía sau - với chiến dịch dự kiến chạy hàng nghìn lượt, hãy ước tính token ở các node đó.

"Thêm mới hoặc cập nhật" chạy nhiều hơn bạn tưởng
Trigger gộp nghe tiện, nhưng hồ sơ khách bị cập nhật rất thường xuyên - mỗi lần đồng bộ từ POS, mỗi lần tích điểm, mỗi lần đổi hạng. Chiến dịch dùng trigger này có thể chạy lại nhiều lần trên cùng một khách.
Nếu chỉ cần chăm sóc khách mới, hãy chọn đúng Khi khách hàng được thêm mới .

## Bước tiếp theo

[Bước 3 - Thêm Điều kiện](/chien-dich/buoc-3-dieu-kien).
