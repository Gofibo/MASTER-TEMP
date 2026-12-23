---
title: "Hành động Mua mã thẻ"
source_url: https://docs.cnvcdp.com/chien-dich/hanh-dong-mua-ma-the
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Hành động Mua mã thẻ

# Hành động Mua mã thẻ

## Trang này để làm gì

Hướng dẫn cấu hình node Mua mã thẻ - hành động mua mã thẻ cào (thẻ nhà mạng hoặc thẻ game) qua đối tác AppotaPay và trả mã thẻ ra cho bước sau dùng. Mỗi lượt chạy mua một thẻ . Mệnh giá thẻ được trừ vào credit của cửa hàng.
Khác với [Nạp tiền vào số điện thoại](/chien-dich/thu-vien-hanh-dong#nap-tien-vao-so-đien-thoai) - node đó nạp thẳng vào thuê bao của khách - node này lấy về mã thẻ , nên bạn chủ động gửi mã cho khách bằng ZBS.
Node nằm ở Chiến dịch → mở chiến dịch → bấm + sau một node → Hành động → nhóm Công cụ đặc biệt → Mua mã thẻ .
Cần chuẩn bị trước

- Credit còn đủ cho mệnh giá thẻ. Thiếu credit thì bước ra kết quả Thất bại với lý do Số dư credit không đủ .

- Vai trò của người tạo cần quyền Mua mã thẻ (tạo/sửa node). Thiếu quyền thì mọi ô trong màn hình cấu hình bị khoá.

- Kết nối AppotaPay do CNV cấu hình sẵn ở phía hệ thống - cửa hàng không phải nhập API key hay secret key.

## Node này làm được gì

- Mua 1 mã thẻ cho mỗi lượt chạy , từ danh mục 134 mã của 17 nhà phát hành.

- Chọn mã thẻ cố định (ví dụ luôn mua Viettel 10.000đ), hoặc chọn động bằng công thức - lấy mã thẻ từ kết quả của một bước trước, ví dụ một bước Javascript Mapping nhận diện nhà mạng từ số điện thoại khách.

- Trả mã thẻ ra cho bước sau : gửi ZBS báo mã cho khách, ghi vào Data Hub để đối soát, hoặc rẽ nhánh theo kết quả mua.

- Giữ credit trước khi gọi đối tác rồi mới chốt: mua không thành công thì credit được hoàn, không mất tiền oan.

## Cấu hình node

### Chọn node trong hộp thoại Chọn hành động

[Image: Hộp thoại Chọn hành động, nhóm Công cụ đặc biệt, có mục Mua mã thẻ]
Chọn hành động. (1) Nhóm Công cụ đặc biệt . (2) Mua mã thẻ . Ảnh chụp với dữ liệu minh hoạ. Node nằm trong nhóm Công cụ đặc biệt , cạnh Nạp tiền vào số điện thoại . Gõ mua thẻ vào ô tìm kiếm cũng ra.

### Mã thẻ cần mua - chọn có sẵn

[Image: Màn hình cài đặt node Mua mã thẻ với mã thẻ Viettel 10.000đ đã chọn]
Cài đặt mua thẻ. (1) Nhắc mệnh giá thẻ trừ vào credit . (2) Chọn cách đặt mã thẻ: Chọn có sẵn hoặc Dùng công thức . (3) Ô chọn mã thẻ, gõ để tìm. (4) Số điện thoại khách , không bắt buộc. (5) Lưu . Ảnh chụp với dữ liệu minh hoạ. Chọn có sẵn là cách dùng thường gặp: mỗi lượt chạy đều mua đúng một mã thẻ. Ô chọn gộp cả 134 mã và nhóm theo nhà phát hành, nên gõ tên nhà mạng ( viettel ), mã thẻ ( VTT10 ) hay mệnh giá ( 50 , 50.000 ) đều tìm được.

[Image: Ô chọn mã thẻ đang mở, gõ 20 ra các mệnh giá 20.000đ và 200.000đ của từng nhà mạng]
Tìm mã thẻ. (1) Ô chọn mã thẻ. (2) Kết quả nhóm theo nhà phát hành - gõ 20 ra cả 20.000đ và 200.000đ. Ảnh chụp với dữ liệu minh hoạ.

### Bảng mã sản phẩm

Danh mục gồm 134 mã của 17 nhà phát hành . Mã thẻ luôn có dạng tiền tố nhà phát hành + mệnh giá tính bằng nghìn đồng , ví dụ `VTT50` là Viettel 50.000đ. Dùng đúng mã trong bảng này khi viết công thức.
Thẻ nhà mạng

| Nhà phát hành | Mệnh giá và mã thẻ |
| --- | --- |
| Viettel | 10.000đ VTT10 · 20.000đ VTT20 · 50.000đ VTT50 · 100.000đ VTT100 · 200.000đ VTT200 · 500.000đ VTT500 · 1.000.000đ VTT1000 |
| Vinaphone | 10.000đ VINA10 · 20.000đ VINA20 · 50.000đ VINA50 · 100.000đ VINA100 · 200.000đ VINA200 · 500.000đ VINA500 |
| Mobifone | 10.000đ MOBI10 · 20.000đ MOBI20 · 50.000đ MOBI50 · 100.000đ MOBI100 · 200.000đ MOBI200 · 500.000đ MOBI500 |
| VNMobile | 20.000đ VNM20 · 50.000đ VNM50 · 100.000đ VNM100 · 200.000đ VNM200 · 500.000đ VNM500 |
| Beeline | 10.000đ BEE10 · 20.000đ BEE20 · 50.000đ BEE50 · 100.000đ BEE100 · 200.000đ BEE200 · 500.000đ BEE500 · 1.000.000đ BEE1000 |
Thẻ game và dịch vụ

| Nhà phát hành | Mệnh giá và mã thẻ |
| --- | --- |
| Thẻ Appota | 20.000đ AC20 · 50.000đ AC50 · 100.000đ AC100 · 200.000đ AC200 · 300.000đ AC300 · 500.000đ AC500 · 1.000.000đ AC1000 · 2.000.000đ AC2000 · 3.000.000đ AC3000 · 5.000.000đ AC5000 |
| Zing | 10.000đ ZING10 · 20.000đ ZING20 · 50.000đ ZING50 · 100.000đ ZING100 · 200.000đ ZING200 · 500.000đ ZING500 · 1.000.000đ ZING1000 |
| VCoin | 10.000đ VCOIN10 · 20.000đ VCOIN20 · 50.000đ VCOIN50 · 100.000đ VCOIN100 · 200.000đ VCOIN200 · 300.000đ VCOIN300 · 500.000đ VCOIN500 · 1.000.000đ VCOIN1000 · 2.000.000đ VCOIN2000 · 5.000.000đ VCOIN5000 |
| Gate | 10.000đ GATE10 · 20.000đ GATE20 · 50.000đ GATE50 · 100.000đ GATE100 · 200.000đ GATE200 · 500.000đ GATE500 · 1.000.000đ GATE1000 · 2.000.000đ GATE2000 · 5.000.000đ GATE5000 |
| Garena | 5.000đ GARENA5 · 10.000đ GARENA10 · 20.000đ GARENA20 · 50.000đ GARENA50 · 100.000đ GARENA100 · 200.000đ GARENA200 · 300.000đ GARENA300 · 500.000đ GARENA500 |
| Mega | 10.000đ MEGA10 · 20.000đ MEGA20 · 50.000đ MEGA50 · 100.000đ MEGA100 · 200.000đ MEGA200 · 300.000đ MEGA300 · 500.000đ MEGA500 · 1.000.000đ MEGA1000 · 2.000.000đ MEGA2000 · 3.000.000đ MEGA3000 · 5.000.000đ MEGA5000 |
| SCoin | 10.000đ SCOIN10 · 20.000đ SCOIN20 · 50.000đ SCOIN50 · 100.000đ SCOIN100 · 200.000đ SCOIN200 · 300.000đ SCOIN300 · 500.000đ SCOIN500 · 1.000.000đ SCOIN1000 · 2.000.000đ SCOIN2000 · 5.000.000đ SCOIN5000 |
| OnCash | 10.000đ ONCASH10 · 20.000đ ONCASH20 · 50.000đ ONCASH50 · 100.000đ ONCASH100 · 200.000đ ONCASH200 · 500.000đ ONCASH500 |
| Soha | 10.000đ SOHA10 · 20.000đ SOHA20 · 50.000đ SOHA50 · 100.000đ SOHA100 · 200.000đ SOHA200 · 500.000đ SOHA500 · 1.000.000đ SOHA1000 · 2.000.000đ SOHA2000 · 5.000.000đ SOHA5000 |
| Funtap | 10.000đ FUNTAP10 · 20.000đ FUNTAP20 · 50.000đ FUNTAP50 · 100.000đ FUNTAP100 · 200.000đ FUNTAP200 · 500.000đ FUNTAP500 · 1.000.000đ FUNTAP1000 · 2.000.000đ FUNTAP2000 |
| Gosu | 10.000đ GOSU10 · 20.000đ GOSU20 · 50.000đ GOSU50 · 100.000đ GOSU100 · 200.000đ GOSU200 · 500.000đ GOSU500 · 1.000.000đ GOSU1000 |
| Kul | 10.000đ KUL10 · 20.000đ KUL20 · 50.000đ KUL50 · 100.000đ KUL100 · 200.000đ KUL200 · 500.000đ KUL500 · 1.000.000đ KUL1000 · 2.000.000đ KUL2000 |
Không phải nhà mạng nào cũng có đủ mệnh giá
VNMobile không có thẻ 10.000đ, Garena có thẻ 5.000đ mà các nhà mạng không có. Khi chọn mã thẻ bằng công thức, nhớ chỉ sinh ra những mã thật sự nằm trong danh mục - xem [Lỗi thường gặp](#loi-thuong-gap).

### Mã thẻ cần mua - dùng công thức

Chọn Dùng công thức khi mã thẻ phải tính theo từng khách: mua thẻ đúng nhà mạng của khách, hay mệnh giá theo hạng thành viên.

[Image: Hộp thoại Xây dựng công thức để lấy mã thẻ từ bước trước]
Xây dựng công thức. (1) Ô nhập công thức. (2) Từ bước - chọn bước nguồn. (3) Tìm và chèn trường của bước đó. (4) Lưu công thức. Ảnh chụp với dữ liệu minh hoạ.
- Bấm vào ô Bấm để nhập công thức để mở hộp thoại, chọn bước nguồn ở cột Từ bước rồi bấm trường muốn chèn. Xem thêm [Tham chiếu dữ liệu giữa các bước](/chien-dich/tham-chieu-du-lieu).

- Công thức phải trả về đúng mã thẻ trong danh mục (ví dụ `VTT10`, `MOBI50`), không phải tên nhà mạng hay số tiền.

- Node không chọn được dữ liệu của chính nó : lúc chạy, bước này chưa có kết quả.

- Công thức trả về chuỗi rỗng thì bước Thất bại với lý do Công thức không trả về mã thẻ ; trả về mã lạ thì Mã thẻ không có trong danh mục của AppotaPay . Cả hai trường hợp đều chưa trừ credit vì hệ thống kiểm tra mã trước khi giữ credit.

### Số điện thoại khách

Không bắt buộc, cũng nhập bằng công thức. Số này chỉ dùng để đối soát giao dịch và tra cứu báo cáo - nó không được gửi sang AppotaPay và không ảnh hưởng tới mã thẻ mua được. Mã thẻ mua xong nằm trong kết quả của bước, muốn tới tay khách thì phải có một bước gửi tin phía sau.

## Dữ liệu node trả ra

| Trường | Kiểu | Nội dung |
| --- | --- | --- |
| Kết quả | Chọn | Thành công / Thất bại |
| Mã thẻ | Chữ | Mã nạp thẻ đã giải mã - thứ khách cần để nạp |
| Mã thẻ (dạng mã hoá) | Chữ | Chính mã thẻ đó ở dạng AppotaPay mã hoá, giữ lại để đối soát |
| Serial thẻ | Chữ | Số serial in trên thẻ |
| Mệnh giá | Số | Mệnh giá thẻ, cũng là số credit đã trừ |
| Hạn sử dụng | Chữ | Hạn dùng thẻ do nhà phát hành trả về |
| Nhà phát hành | Chữ | Viettel, Mobifone, Zing... |
| Mã thẻ đã mua | Chữ | Mã sản phẩm trong danh mục, ví dụ VTT10 |
| Mã giao dịch | Chữ | Mã giao dịch phía CNV, dùng khi đối soát với AppotaPay |
| Lý do thất bại | Chữ | Mô tả lỗi khi mua không thành công |
Mã thẻ bị che trong báo cáo
Mã thẻ là thông tin mật: trong báo cáo và nhật ký chạy, giá trị hiện thành `******`. Bước sau vẫn nhận giá trị thật , nên tin ZBS gửi cho khách vẫn có mã đúng - chỉ người xem báo cáo là không đọc được mã.
Che là cố ý: ai mở báo cáo chiến dịch cũng sẽ thấy mã thẻ nếu không che, mà mã thẻ dùng được như tiền mặt. Cần đối soát thì dùng Mã thẻ (dạng mã hoá) và Mã giao dịch - hai trường này vẫn hiện đầy đủ.

## Credit

- Trừ credit đúng bằng mệnh giá thẻ. Mua thẻ Viettel 50.000đ thì trừ 50.000đ credit. Node không tốn Token automation.

- Hệ thống giữ credit trước khi gọi AppotaPay, rồi mới chốt khi đối tác trả về mã thẻ. Mua lỗi (sai cấu hình, đối tác từ chối, không trả về mã) thì credit được hoàn ngay , bước ra kết quả Thất bại và báo cáo hiện 0 credit.

- Hết credit giữa chừng thì chiến dịch tạm dừng như các node tốn credit khác; nạp thêm rồi chạy lại.

- Xem thêm [Credit, Token & AI Credit](/bat-dau/credit-token).

## Kết quả của bước

| Tình huống | Kết quả của bước | Credit |
| --- | --- | --- |
| AppotaPay trả về mã thẻ | Thành công | Trừ theo mệnh giá |
| Mã thẻ chưa cấu hình, công thức trả rỗng, mã không có trong danh mục | Thất bại | Không trừ |
| Số dư credit không đủ | Thất bại | Không trừ |
| AppotaPay từ chối giao dịch | Thất bại, lý do ghi nguyên văn của đối tác kèm mã lỗi | Hoàn lại |
| AppotaPay báo đang xử lý | Thất bại, lý do ghi mã lỗi và mã giao dịch | Giữ nguyên, đối soát với AppotaPay theo Mã giao dịch |
Muốn chiến dịch không gửi tin khi mua thẻ hỏng, chèn một node Điều kiện kiểm tra Bước mua thẻ › Kết quả = Thành công trước bước gửi tin.

## Ví dụ

Tặng thẻ cào đúng nhà mạng của khách - chiến dịch thủ công trên tệp khách hàng:

- Trigger Khách hàng - chọn tệp khách được tặng.

- Javascript Mapping - nhận số điện thoại của khách, trả về mã thẻ theo đầu số: `032…039`, `086`, `096…098` → `VTT10`; `081…085`, `088`, `091`, `094` → `VINA10`; `070`, `076…079`, `089`, `090`, `093` → `MOBI10`.

- Mua mã thẻ - mã thẻ Dùng công thức , lấy Bước 2 › Kết quả chạy code .

- Gửi ZBS Template - tham số phần quà lấy Bước 3 › Mã thẻ .

Đầu số không khẳng định chắc chắn nhà mạng
Từ tháng 11/2018 Việt Nam có chuyển mạng giữ số : khách đổi nhà mạng mà giữ nguyên số, nên đầu số chỉ cho biết nhà mạng cấp số ban đầu . Con số công bố gần nhất là khoảng 3 triệu thuê bao đã chuyển mạng thành công trên tổng khoảng 119 - 120 triệu thuê bao di động , tức cỡ 2 - 3% ; số liệu này đã cũ nên tỉ lệ thật có thể cao hơn.
Hệ quả: một phần nhỏ khách sẽ nhận thẻ sai nhà mạng - thẻ không nạp được, mà credit thì đã trừ. Ngoài ra các nhà mạng nhỏ và mạng ảo (Vietnamobile, iTel, Wintel, Local...) có đầu số riêng; đoạn code mẫu ở trên không khai nên với khách dùng các mạng đó, công thức trả về rỗng và bước mua thẻ Thất bại .
Chắc chắn hơn thì hỏi khách nhà mạng (form, ZNS có nút chọn), ghi vào một bảng [Data Hub](/chien-dich/thu-vien-hanh-dong#data-hub) rồi dùng thao tác Tìm và đọc dữ liệu để lấy lại ở bước mua thẻ; hoặc tặng thẻ game/dịch vụ dùng chung, không phụ thuộc nhà mạng.
Lưu ý thêm: node Nạp tiền vào số điện thoại không gặp vấn đề này vì CDP gửi `telco = common` để AppotaPay tự nhận nhà mạng. Mua mã thẻ thì phải chỉ đích danh mã sản phẩm, nên việc đoán nhà mạng nằm ở phía chiến dịch.

[Image: Sơ đồ chiến dịch: trigger khách hàng, Javascript Mapping, Mua mã thẻ, Gửi ZBS và một nhánh ghi log]
Sơ đồ chiến dịch mẫu. (1) Mua mã thẻ nhận mã thẻ từ bước Javascript Mapping. (2) Gửi ZBS gửi mã thẻ cho khách. (3) Một nhánh Javascript Mapping chạy song song để ghi lại đủ dữ liệu của bước mua thẻ vào báo cáo. Ảnh chụp với dữ liệu minh hoạ. Thưởng theo hạng thành viên - trigger Khách hàng, node Điều kiện tách hạng Vàng / Bạc, mỗi nhánh một node Mua mã thẻ với mệnh giá khác nhau (Vàng `VTT100`, Bạc `VTT50`), rồi gộp về một node gửi tin.
Ghi lại dữ liệu mua thẻ để đối soát
Nối thêm một nhánh Javascript Mapping ngay sau node mua thẻ, nhận đủ các trường đầu ra rồi nối thành một chuỗi. Nhánh song song này chạy cả khi bước gửi tin phía sau hỏng, nên báo cáo luôn có serial, mệnh giá, mã giao dịch để đối soát. Riêng Mã thẻ vẫn hiện `******`.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
| --- | --- | --- |
| Không thấy Mua mã thẻ trong hộp thoại Chọn hành động | Đang tìm ở nhóm Ứng dụng | Node nằm ở nhóm Công cụ đặc biệt, hoặc gõ mua thẻ vào ô tìm kiếm |
| Mở node ra nhưng mọi ô bị khoá | Vai trò chưa có quyền Mua mã thẻ | Chủ cửa hàng tick quyền cho vai trò ở Cài đặt → Phân quyền |
| Ô chọn mã thẻ trống và có cảnh báo Chưa tải được danh mục thẻ | Lỗi mạng lúc mở màn hình | Tải lại trang; cần gấp thì chuyển sang Dùng công thức |
| Bước Thất bại: Mã thẻ không có trong danh mục của AppotaPay | Công thức trả về tên nhà mạng, số tiền, hoặc mã thẻ không tồn tại (ví dụ VNM10) | Sửa công thức để trả đúng mã trong danh mục; chú ý nhà mạng không có đủ mệnh giá |
| Bước Thất bại: Công thức không trả về mã thẻ | Bước nguồn trả rỗng với khách đó (ví dụ đầu số lạ không khớp nhánh nào) | Thêm nhánh mặc định trong bước nguồn, hoặc chèn node Điều kiện lọc trước khi mua |
| Bước Thất bại: Số dư credit không đủ | Credit cửa hàng thấp hơn mệnh giá thẻ | Nạp thêm credit rồi chạy lại |
| Bước Thất bại, lý do là thông báo của AppotaPay kèm mã lỗi | Đối tác từ chối giao dịch | Credit đã được hoàn. Gửi Mã giao dịch cho CNV để đối soát với AppotaPay |
| Báo cáo hiện Mã thẻ là ****** | Đúng thiết kế, mã thẻ là thông tin mật | Bước sau vẫn nhận mã thật. Đối soát bằng Mã thẻ (dạng mã hoá) và Mã giao dịch |
| Khách không nhận được mã thẻ | Node chỉ mua thẻ, không tự gửi cho khách | Thêm bước Gửi ZBS Template phía sau, chèn trường Mã thẻ vào nội dung |

## Bước tiếp theo

- [Thư viện Hành động](/chien-dich/thu-vien-hanh-dong)

- [Tham chiếu dữ liệu giữa các bước](/chien-dich/tham-chieu-du-lieu)

- [Bước 4 - Hành động](/chien-dich/buoc-4-hanh-dong)

- [Credit, Token & AI Credit](/bat-dau/credit-token)
