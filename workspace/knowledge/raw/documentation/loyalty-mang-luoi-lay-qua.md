---
title: "Chợ ưu đãi & Quà đã lấy"
source_url: https://docs.cnvcdp.com/loyalty/mang-luoi-lay-qua
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Chợ ưu đãi & Quà đã lấy

# Chợ ưu đãi & Quà đã lấy

## Trang này để làm gì

Hướng dẫn lấy ưu đãi của doanh nghiệp khác về kho quà để khách của bạn đổi bằng điểm loyalty, theo dõi quà đã lấy, và cấu hình kết nối Reward Network trong Kho quà & Ưu đãi (tỷ lệ đổi điểm, cách gửi voucher cho khách).
Đường dẫn:

- Loyalty → MẠNG LƯỚI ƯU ĐÃI → Chợ ưu đãi / Quà đã lấy

- Loyalty → KHO QUÀ & ƯU ĐÃI → Kết nối nhà cung cấp / Kho quà / Cấu hình

## Quà mạng lưới đi về đâu

Về mặt kỹ thuật, Reward Network là một nhà cung cấp quà giống GotIt hay UrBox. Quà bạn lấy ở Chợ ưu đãi chảy về Kho quà qua kết nối này và đi qua cùng luồng đổi quà với quà của các nhà cung cấp khác.

## Chợ ưu đãi

Nơi tập trung ưu đãi các doanh nghiệp khác đã góp và được CNV duyệt.

[Image: Màn hình Chợ ưu đãi]
Chợ ưu đãi. Ảnh chụp với dữ liệu mẫu; dấu ✓ xanh ở cột Hành động là ưu đãi đã lấy về kho.
- Quà tôi đã góp - chuyển nhanh sang danh sách [Đóng góp ưu đãi](/loyalty/mang-luoi-dong-gop).

- Bộ lọc - Thương hiệu, Ngành, Danh mục (gom 2 cấp theo ngành), Cấp độ; ô tìm theo tên ưu đãi.

- Điểm mạng lưới (−) - số điểm bạn bị trừ mỗi lượt khách đổi. 0 nghĩa là không bị trừ Điểm mạng lưới - đó là con số thật.

- Số điểm đổi - số điểm loyalty khách của bạn phải bỏ ra để đổi.

- Hành động - biểu tượng Lấy về kho quà . Dòng đã lấy hiện dấu ✓ xanh.

Các cột khác: Thương hiệu (doanh nghiệp góp), Loại (Giảm % / Số tiền cố định), Giá trị , Cấp độ (ví dụ L1 - Lấy tự do ).

- Lọc theo ngành bổ trợ với bạn Ví dụ quán cà phê tìm ưu đãi hiệu sách, spa tìm ưu đãi thời trang - cùng nhóm khách, không cạnh tranh.

- Đọc đủ ba con số trên mỗi dòng Điểm mạng lưới bạn trả, số điểm khách bạn phải bỏ ra, và giá trị ưu đãi khách nhận.

- Bấm biểu tượng Lấy về kho quà Hệ thống báo "Đã lấy về kho quà" , dòng đó chuyển sang dấu ✓ xanh. Nếu đã [kết nối Reward Network](#ket-noi-reward-network) trong Kho quà, quà vào kho và tự hiện cho khách trên Mini App. Chưa kết nối thì quà mới nằm ở Quà đã lấy; lúc kết nối, hệ thống tự đồng bộ mọi quà đã lấy về kho.

Tính bài toán trước khi lấy
Mỗi lượt khách bạn đổi quà mạng lưới, bạn bị trừ Điểm mạng lưới; mỗi lượt khách doanh nghiệp khác đổi quà bạn góp, bạn được cộng. Hiện số dư âm vẫn lấy quà được, nhưng CNV theo dõi mức chênh góp / lấy của từng doanh nghiệp. Cách bền vững là vừa lấy vừa góp.

Bạn sẽ không thấy trong Chợ: ưu đãi của chính mình, và ưu đãi Cấp 2 trở lên khi chưa được CNV cấp quyền.

## Quà đã lấy

Danh sách ưu đãi mạng lưới bạn đã lấy về, và là nơi trả lời "vì sao khách không thấy quà X" mà không cần hỏi CNV.

| Thành phần | Nội dung |
| --- | --- |
| Tab | Tất cả · Khách không đổi được (quà đang bị ẩn với khách) |
| Bộ lọc | Trạng thái (Đổi được / Không đổi được), Lý do không hiện |
| Bảng | ID, Tên quà, Thương hiệu, Giá trị, Kho mã (tồn kho chung của bên góp), Hạn dùng, Trạng thái (Đổi được / Không đổi được), Lý do quà đang bị ẩn. Cột Ngành, Danh mục bật thêm ở nút cấu hình cột. |
| Hành động | Bỏ khỏi kho - khi không muốn phát quà này nữa |
| Nút Chợ ưu đãi | Quay lại chợ để lấy thêm |

| Lý do quà bị ẩn | Cách xử lý |
| --- | --- |
| Bên góp hết mã / hết hạn | Chờ bên góp nạp thêm hoặc gia hạn; hoặc bỏ khỏi kho |
| Bên góp tạm dừng / ưu đãi bị cắt | Không cần làm gì - quà tự tắt, khách đang giữ voucher vẫn dùng theo hạn |
| Thiếu giá | Kiểm tra Tỷ lệ đổi điểm ở [Cấu hình chung](#cau-hinh-chung); vẫn thiếu thì liên hệ CNV |
| Hết quyền (ưu đãi Cấp 2+) | Liên hệ CNV |
| Gói dịch vụ hết hạn | Gia hạn gói, rồi kết nối lại Reward Network |
Số quà đang ẩn cũng được nhắc ở Tổng quan → Cần chú ý → Quà đã lấy khách không đổi được .
Chưa kết nối Kho quà thì khách chưa thấy quà
Trạng thái ở Quà đã lấy tính theo ưu đãi bên mạng lưới. Nếu doanh nghiệp chưa [kết nối Reward Network](#ket-noi-reward-network) trong Kho quà, quà vẫn ghi Đổi được nhưng chưa về kho nên khách chưa thấy. Kết nối một lần là các quà đã lấy tự về kho.

## Kết nối Reward Network

Mở KHO QUÀ & ƯU ĐÃI → Kết nối nhà cung cấp . Kết nối Reward Network nằm cạnh GotIt, UrBox.
Thêm kết nối (nếu chưa có): bấm + Thêm kết nối → thẻ Reward Network → Cài đặt , rồi đi qua ba bước:

- Thông tin kết nối Tên kết nối đã điền sẵn, sửa nếu muốn. Reward Network là kết nối nội bộ của CNV nên không cần khoá kết nối.

- Tỷ lệ đổi điểm Khai Số điểm quy đổi ↔ Giá trị tương ứng . Đây là cấu hình chung của cả shop, áp cho quà của mọi nhà cung cấp đã kết nối - xem [Cấu hình chung](#cau-hinh-chung).

- Gửi voucher, rồi bấm Kết nối Chọn Gửi email cho khách hàng (bật sẵn) và / hoặc Phát sự kiện sang Automation , rồi bấm Kết nối . Hệ thống mở màn chi tiết kết nối và tự đồng bộ các quà bạn đã lấy về kho, kèm số điểm khách cần đổi.

- Chỉ quản trị viên sửa được tỷ lệ đổi điểm. Chưa khai thì hệ thống báo rõ, không tự dùng giá trị mặc định.

- Thay đổi ảnh hưởng nhiều nhà cung cấp sẽ được cảnh báo trước khi lưu. Màn chi tiết có dòng Liên kết bởi - người sửa cấu hình gần nhất.

Bấm tên kết nối để mở chi tiết, gồm ba tab Thông tin · Cấu hình quà · Kho quà :

[Image: Chi tiết kết nối Reward Network - tab Kho quà]
Chi tiết kết nối Reward Network, tab Kho quà. Ảnh chụp với dữ liệu mẫu.
- Ba tab - Thông tin, Cấu hình quà, Kho quà (giống các nhà cung cấp khác).

- Tạm dừng - ngừng kết nối tạm thời, mở khoá chỉnh sửa cấu hình.

- Thẻ thống kê - Tổng quà tặng, Tổng lượt đổi, Chi phí, Tỷ lệ đổi.

- Trạng thái và Tỷ lệ đổi - Đang hoạt động / Sắp hết mã / Hết mã, và tỉ lệ lượt đổi trên tồn kho của từng quà.

Bảng quà còn có Loại quà (E-voucher), Thương hiệu (bên góp), Giá trị, Số điểm đổi, Đã đổi, Tồn kho. Nút Đồng bộ quà kéo quà mới về ngay, có hiện tiến trình.

### Kho quà

Ở Kho quà , quà mạng lưới đứng chung với quà của các nhà cung cấp khác. Lọc Đối tác = Reward Network để xem riêng.
Bấm vào một quà để mở chi tiết - hiển thị đúng như khách thấy, có nhãn nguồn quà mạng lưới. Tại đây đặt Giới hạn mỗi khách (số lượt đổi tối đa của một khách): khách chạm trần sẽ thấy "đã đạt mức tối đa", phân biệt với "hết quà".

## Cấu hình chung

Mở KHO QUÀ & ƯU ĐÃI → Cấu hình . Thiết lập ở đây áp cho mọi quà lấy từ các nhà cung cấp đã kết nối, gồm cả Reward Network.

[Image: Màn hình Cấu hình chung của Kho quà & Ưu đãi]
Cấu hình chung. Banner đỏ báo chưa bật cách gửi voucher cho khách.
- Lưu thiết lập - bấm sau khi sửa để áp dụng.

- Thiếu cấu hình gửi Voucher - hiện khi chưa bật cách gửi nào: khách đổi xong không nhận thông báo, chỉ xem được voucher trong ứng dụng.

- Tỷ lệ đổi điểm - Số điểm quy đổi ↔ Giá trị tương ứng (VNĐ) . Ví dụ 1 điểm = 1 VNĐ thì ưu đãi có Giá bán cho khách 10.000đ sẽ hiện 10.000 điểm trên Mini App.

- Gửi voucher đến khách hàng - Gửi email cho khách hàng (gửi ngay, không phụ thuộc chiến dịch) và / hoặc Phát sự kiện sang Automation (cần một chiến dịch Automation đang chạy để gửi Zalo ZNS, gắn tag…).

- Cấu hình riêng cho từng đối tác - bấm Xem / sửa cấu hình riêng ở dòng Reward Network để tuỳ chỉnh danh mục, thương hiệu, thời hạn riêng cho nguồn quà này. Cấu hình riêng được ưu tiên hơn cấu hình chung.

Bật ít nhất một cách gửi voucher
Nếu chỉ bật Phát sự kiện sang Automation mà không có chiến dịch nào đang chạy nhận sự kiện đó, khách vẫn không nhận được gì. Bật thêm email nếu chưa chắc chắn về chiến dịch.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Không lấy được quà về kho | Gói dịch vụ hết hạn, kết nối đã ngắt | Gia hạn gói rồi kết nối lại; cấu hình cũ được giữ |
| Không thấy một ưu đãi mà doanh nghiệp khác nói đã góp | Ưu đãi Cấp 2+, hoặc chưa được duyệt, hoặc đã hết mã | Hỏi bên góp trạng thái; với Cấp 2+ liên hệ CNV để được cấp quyền |
| Quà đã lấy nhưng khách không thấy | Quà đang bị ẩn | Xem cột lý do ở tab Khách không đổi được của Quà đã lấy |
| Số điểm đổi trên Mini App khác mong đợi | Tỷ lệ đổi điểm chưa đúng | Kiểm tra Tỷ lệ đổi điểm ở Cấu hình chung |
| Khách báo đổi xong không nhận được mã | Chưa bật cách gửi voucher | Bật email hoặc Automation ở Cấu hình chung; khách vẫn xem được voucher trong Mini App |

## Bước tiếp theo

- [Khách đổi quà trên Mini App](/loyalty/mang-luoi-khach-doi)

- [Kho quà & Đối soát](/loyalty/kho-qua)

- [Tổng quan Mạng lưới ưu đãi](/loyalty/mang-luoi)
