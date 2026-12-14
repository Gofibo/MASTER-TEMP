# Playbook: Nhập file an toàn và đối soát dữ liệu

## Khi nên đề xuất

Khi cần đưa dữ liệu Excel/CSV vào Data Hub để làm nguồn phân tích, vận hành hoặc tích hợp. Phù hợp cho dữ liệu mới đã được chuẩn hoá; không dùng nhập nối tiếp như một cách cập nhật bản ghi cũ.

## Khám phá

- Mỗi dòng đại diện cho thực thể nào? Bảng mới hay bảng đang dùng là đích phù hợp?
- Ai sở hữu dữ liệu chuẩn, khóa định danh là gì, và file có chứa dữ liệu nhạy cảm không?
- File có tiêu đề duy nhất, định dạng ngày nhất quán, số điện thoại giữ số 0 đầu và không có dòng tổng/ô gộp không?
- Có khả năng trùng với dữ liệu đã nhập trước không? Ai sẽ kiểm tra số dòng sau nhập?

## Luồng đề xuất

1. Chuẩn hoá file thành `.xlsx`, `.xls` hoặc `.csv`; làm sạch tiêu đề, dòng trống, công thức và các cột định danh.
2. Chọn rõ tạo bảng mới hay chèn vào bảng. Khi chèn, xác nhận bảng đích, dòng header và ánh xạ từng cột.
3. Nếu file có dữ liệu trang trí phía trên header, chỉ định đúng số dòng header hoặc làm sạch file trước.
4. Trước khi nhập đủ dữ liệu, chạy thử khoảng 20 dòng vào đúng bảng đích; kiểm tra bằng mắt tên, số điện thoại, ngày tháng và ánh xạ cột. Sau khi thử đạt, nhập đầy đủ rồi đối chiếu số bản ghi với số dòng nguồn và theo dõi trạng thái ở Tệp đã nhập. Chỉ dùng bảng khi trạng thái là Thành công.
5. Nếu cần cập nhật bản ghi hiện có, thiết kế khoá đối chiếu và dùng luồng đồng bộ hoặc cập nhật phù hợp; không nhập lại file vì thao tác chèn tạo thêm dòng.

## Kiểm soát và xử lý sai lệch

- Chức năng nhập không có chế độ bỏ qua, ghi đè hoặc gộp dòng trùng. Khử trùng lặp ở file trước khi nhập.
- Dừng nếu danh sách cột hiển thị tên vô nghĩa hoặc ánh xạ không rõ; sửa lại header rồi tải lại.
- Tự động ánh xạ theo thứ tự chỉ đúng khi thứ tự cột file trùng khít với bảng; vẫn rà từng cột trước khi nhập.
- Không nhập file vào bảng sản xuất nếu chưa xác nhận phạm vi, quyền truy cập, nguồn chuẩn và người chịu trách nhiệm đối soát.
- Ghi nhận tên file, thời điểm, bảng đích, số dòng dự kiến/thực tế và người thực hiện để truy vết.

## Nguồn

- [Nhập / xuất dữ liệu](../../raw/documentation/data-hub-nhap-xuat.md)
- [Tạo bảng](../../raw/documentation/data-hub-tao-bang.md)
- [Kết nối & đồng bộ](../../raw/documentation/data-hub-ket-noi-dong-bo.md)
- [Data Hub tổng quan](../../raw/documentation/data-hub-tong-quan.md)
