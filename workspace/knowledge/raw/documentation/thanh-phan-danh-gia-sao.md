---
title: "Đánh giá sao"
source_url: https://docs.cnvcdp.com/thanh-phan/danh-gia-sao
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Đánh giá sao

# Đánh giá sao Chỉ Dynamic Action

## Trang này để làm gì

Ô Đánh giá sao hiện một hàng 5 ngôi sao để khách chấm điểm từ 1 đến 5, dùng cho khảo sát mức độ hài lòng.

- Dùng được ở: Dynamic Action

- Nhóm trong thư viện: Lựa chọn

- Đặt ở: trong một [Block](/thanh-phan/block)

Đường dẫn: Chiến dịch → Dynamic Action → mở một Dynamic Action → tab Layout → chọn ô trên danh sách thành phần. Thêm mới: bấm + cạnh Thành phần → nhóm Lựa chọn .

## Cấu hình

| Nhóm | Mục | Ý nghĩa | Mặc định |
| --- | --- | --- | --- |
| Dữ liệu | Ghi vào | Cột Data Hub nhận số sao - xem [Lưu dữ liệu vào Data Hub](/chien-dich/dynamic-action/luu-du-lieu#ghep-cot) | Chưa cài đặt |
| Nội dung | Tiêu đề | Câu hỏi phía trên hàng sao | Đánh giá sao |
| | Mô tả | Dòng chữ nhỏ giải thích thêm, hiện dưới tiêu đề | Trống |
| Cài đặt | Bắt buộc | Tích thì khách phải chấm sao mới gửi được | Không tích |
Số sao luôn là 5, không đổi được.

## Trên Mini App

Khách bấm vào ngôi sao thứ mấy thì chấm bấy nhiêu sao; số sao (1 - 5) được ghi vào Data Hub.

## Lưu ý

Muốn hỏi thêm lý do khi khách chấm thấp, đặt một ô [Văn bản (dài)](/thanh-phan/van-ban) vào một Block có [điều kiện hiển thị](/thiet-ke-trang/dieu-kien-hien-thi#cau-tra-loi): số sao Nhỏ hơn 3. Ô đó chỉ hiện khi khách chấm 1 hoặc 2 sao.

## Liên quan

- [Trắc nghiệm, Hộp chọn, Xổ danh sách](/thanh-phan/lua-chon)

- [Thu thập thông tin bằng ô nhập liệu](/chien-dich/dynamic-action/o-nhap-lieu)
