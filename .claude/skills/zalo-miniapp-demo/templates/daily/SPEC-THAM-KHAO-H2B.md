# H2B Global — App Mô Phỏng Tính Năng Đại Lý (đặc tả)

| | |
|---|---|
| **Tên** | App Mô Phỏng Tính Năng Đại Lý |
| **Khách hàng** | H2B Global — mỹ phẩm chính hãng |
| **Thư mục / địa chỉ** | `PUBLIC/H2BGLOBAL-MINIAPP-DAILY/` → gofibo.click/H2BGLOBAL-MINIAPP-DAILY |
| **Trạng thái** | Hoàn thành bản mô phỏng (cập nhật 10/12/2026) |
| **Bản đi cùng** | *App Mô Phỏng Chung* (khách lẻ + CTV, không có tính năng đại lý, có màn Tin tức) — `PUBLIC/H2BGLOBAL-MINIAPP/`, spec `SPEC-APP-MO-PHONG-CHUNG.md`. Hai app là hai file độc lập, sửa riêng từng file |
| **Bản chất** | Trang trình diễn tương tác để CNV/H2B xem trực quan. Không phải cấu hình CNV CDP, không cam kết tích hợp |

## 1. Mục tiêu và phạm vi

App này mô phỏng **toàn bộ trải nghiệm có tính năng đại lý** trong một Mini App duy nhất: khách vãng lai,
khách lẻ, CTV Affiliate, người đăng ký đại lý chờ duyệt và đại lý đã duyệt. Người xem đổi "Trạng thái tài khoản"
ở cột trái để thấy giao diện và quyền thay đổi theo từng vai trò.

Điểm khác biệt so với *App Mô Phỏng Chung*: có kênh bán sỉ cho đại lý (đăng ký, duyệt, giá theo bậc số lượng,
đơn tối thiểu, chính sách đại lý, tin nhắn OA cho đơn sỉ). Ngược lại, bản này chưa có màn Tin tức (chỉ có ở bản chung).

Toàn bộ giá, bậc số lượng, đơn tối thiểu, phí ship, hạng, quyền lợi, chính sách đại lý, hoa hồng và voucher là
**DỮ LIỆU MINH HỌA** (gắn nhãn "MINH HỌA" trong app) cho tới khi H2B cung cấp số liệu thật.

## 2. Vai trò mô phỏng

| Vai trò | Giá hiển thị | Trải nghiệm chính |
|---|---|---|
| **Guest** – chưa đăng ký thành viên | Giá bán lẻ | Vào app bật popup *Quan tâm OA*; đăng ký thành viên ở tab Tài khoản (Zalo xin quyền Tên + SĐT); thêm giỏ/đặt hàng khi chưa đăng ký sẽ bật popup đăng ký |
| **Thành viên (khách lẻ)** | Giá bán lẻ | Mua hàng, voucher, hạng thành viên (Member → Silver → Gold → Diamond), sổ địa chỉ, đơn hàng; có thể đăng ký Affiliate hoặc đại lý |
| **Đã đăng ký Affiliate – chờ duyệt** | Giá bán lẻ | Màn "Tài khoản đang được phê duyệt"; nút Admin duyệt / từ chối |
| **CTV (Affiliate) đã duyệt** | Giá bán lẻ (không giảm) | Trang *Săn thưởng*: Hoa hồng của tôi, Thành viên của tôi; chia sẻ sản phẩm kèm mã giới thiệu |
| **Đã gửi đăng ký đại lý – chờ duyệt** | Giá bán lẻ | Màn chờ duyệt; voucher riêng `CHODUYET20`; nút Admin duyệt / từ chối |
| **Đại lý đã duyệt** | Giá sỉ theo bậc số lượng | Tab bar riêng, đơn tối thiểu, miễn ship, chính sách đại lý; nút Admin thu hồi quyền |

## 3. Màn hình và luồng

**Thanh tab dưới.** Chung: `Trang chủ · Sản phẩm · Giỏ hàng · Ưu đãi · Tài khoản`.
Đại lý: `Trang chủ · Sản phẩm · Giỏ hàng · Đơn hàng · Tài khoản` (Ưu đãi chuyển lên lối tắt trang chủ).

| Nhóm | Nội dung |
|---|---|
| **Trang chủ** | Header chào (avatar + "Xin chào, tên" + SĐT; guest: "Chạm để đăng ký thành viên"); banner ảnh; hàng lối tắt `ĐẠI LÝ · AFFILIATE · ƯU ĐÃI · LIÊN HỆ` (đại lý: `GIỎ HÀNG · ƯU ĐÃI · CHÍNH SÁCH`); thẻ Quan tâm OA (ẩn khi đã quan tâm và với đại lý); banner mời làm đại lý (chỉ khách lẻ); sản phẩm nổi bật |
| **Sản phẩm** | Chips danh mục (Tất cả, Chăm sóc da, Làm sạch, Chống nắng, Dưỡng ẩm); thẻ sản phẩm có nút **+**; thanh giỏ khi có hàng |
| **Chi tiết sản phẩm** | Ảnh, giá, giá gạch, thông tin hoa hồng (CTV), Chia sẻ, mô tả; footer Chat ngay · Thêm vào giỏ · Mua ngay |
| **Popup thêm giỏ** | Bước số lượng, tồn kho; đại lý thấy bậc chiết khấu hiện tại và gợi ý "mua thêm N để đạt −X%"; popup không nhấp nháy khi bấm +/− |
| **Giỏ hàng** | Chọn từng món / tất cả, xóa, +/−; đại lý có cảnh báo chưa đủ đơn tối thiểu |
| **Thanh toán** | Người nhận + địa chỉ, sản phẩm đã chọn, ghi chú, mã giảm giá, phương thức (COD / chuyển khoản), tạm tính, phí ship, Đặt hàng |
| **Đơn hàng** | 4 tab: Chờ thanh toán · Đang xử lý · Đang giao · Đánh giá; thông tin chuyển khoản; nút giả lập chuyển trạng thái |
| **Ưu đãi** | Tab Tất cả / Ưu đãi của tôi; lưu và áp dụng voucher |
| **Tài khoản** | Thẻ hạng + tiến độ, trạng thái đơn, Sổ địa chỉ, Ưu đãi, Săn thưởng, Đăng ký đại lý; trang Hạng, Điểm, Hồ sơ |
| **Affiliate (Săn thưởng)** | Giới thiệu → đăng ký → chờ duyệt → bảng điều khiển CTV (hoa hồng theo tuần, biểu đồ, rút tiền, lịch sử; 5 thành viên mẫu và chi tiết từng người); chia sẻ sản phẩm qua Zalo (chọn bạn, thẻ sản phẩm trong chat) |
| **Đại lý** | Trang *Dành cho đại lý* (quyền lợi, **điều kiện đặt hàng 8 mục**, quy trình) → form đăng ký → chờ duyệt → Admin duyệt → chế độ đại lý; trang *Chính sách đại lý* |
| **Zalo OA** | Popup Quan tâm OA; popup xin quyền Zalo; LIÊN HỆ / Chat ngay mở khung chat OA (thông tin OA, tin chào mừng, gõ và nhận trả lời tự động) |
| **Mẫu tin nhắn OA** | Xem mục 5 |

## 4. Quy tắc nghiệp vụ minh họa

| Hạng mục | Giá trị minh họa |
|---|---|
| Giá đại lý theo bậc số lượng từng SKU | 1–5: −20% · 6–11: −30% · từ 12: −40% (tính riêng từng SKU, không cộng dồn giữa các SKU) |
| Đơn tối thiểu đại lý | 5.000.000đ, tính theo **tổng giá trị giỏ hàng** sau chiết khấu; chưa đạt thì không cho thanh toán |
| Hạng đại lý (doanh số quý) | Bạc từ 50.000.000đ: +2% mọi đơn · Vàng từ 150.000.000đ: +5% mọi đơn |
| Phí ship | Khách lẻ 30.000đ, miễn phí từ 500.000đ; đại lý miễn phí |
| Thanh toán đại lý | COD cho đơn dưới 10.000.000đ; trên mức đó chuyển khoản |
| Đổi trả đại lý | 7 ngày với hàng lỗi |
| Hoa hồng CTV | 10% giá trị đơn; CTV mua vẫn giá lẻ |
| Hạng thành viên | 1.000đ = 1 điểm; Member 0 · Silver 3.000 · Gold 10.000 · Diamond 30.000 điểm |
| Voucher | `H2BNEW10` giảm 10% đơn đầu · `GIAM50K` giảm 50.000đ đơn từ 300.000đ · `SINHNHAT15` giảm 15% · Giới thiệu bạn bè 30.000đ · `CHODUYET20` giảm 20.000đ (riêng cho người chờ duyệt đại lý) |
| Thu hồi quyền đại lý | Giá và giỏ quay về giá lẻ |

## 5. Mẫu tin nhắn Zalo OA

Mở từ thẻ xanh ở cột trái. Mỗi tin có mốc giờ, dải "H2B Global gửi thông báo tới số điện thoại +84…" và thẻ nội dung.

| Mẫu | Đối tượng | Nội dung | Nút → đích |
|---|---|---|---|
| Xác nhận đơn hàng | **Đại lý** (đơn số lượng lớn: 60 sản phẩm, 4 mã, 15.480.000đ) | ĐẶT HÀNG THÀNH CÔNG + mã đơn, SĐT, thời điểm, số lượng, trạng thái, giá tiền | Xem chi tiết đơn hàng → Đơn hàng / Chờ thanh toán |
| Xác nhận thanh toán | **Đại lý** | XÁC NHẬN THANH TOÁN THÀNH CÔNG (nối sau tin đặt hàng) | Xem chi tiết đơn hàng → Đang xử lý |
| Giao hàng thành công | **Đại lý** | GIAO HÀNG THÀNH CÔNG! (nối sau 2 tin trên) | Truy cập H2B Shop → Trang chủ |
| Cảm ơn khách hàng | Khách lẻ | Cảm ơn đã mua, mời vào Mini App | TRUY CẬP MINI APP → Trang chủ |
| Tặng voucher | Khách lẻ | Logo lớn, ô voucher 50K (đơn từ 300K, có HSD), hàng trả lời nhanh | Xem mã ưu đãi → Ưu đãi của tôi; Truy cập Mini App |

Chưa làm (có mẫu tham khảo): chúc mừng sinh nhật, báo thăng hạng thành viên.

## 6. Trang trình diễn

Ba cột: **(1)** thương hiệu, "Trạng thái tài khoản (giả lập)" gồm vai trò, thẻ điều hướng con và nút Admin;
**(2)** khung điện thoại bấm được, nút ⤢ phóng to (Esc / ✕ để đóng); **(3)** thẻ GHI CHÚ cố định + nút
*Thiết lập lại demo*, và "Quy tắc đang áp dụng" đổi theo vai trò.

Thẻ điều hướng con: Khách lẻ → Ưu đãi · Giỏ hàng · Thanh toán · Tin cảm ơn · Tin voucher; CTV → Hoa hồng của tôi · Thành viên của tôi;
Đại lý → Chính sách · Tin xác nhận đơn · Tin thanh toán · Tin giao hàng. Bấm thẻ ở vai trò khác thì app tự đổi vai trò.

Khóa lưu trạng thái trình duyệt của app này là `h2b_daily`.

Màn hình ≤1180px xếp dọc và tự thu khung điện thoại vừa chiều ngang (kiểm tra ở 390px và 360px, không tràn ngang).

## 7. Sản phẩm minh họa

10 sản phẩm, ảnh thật trong `assets/sp-*.jpg`: Tinh chất phục hồi da 30ml (590k) · Kem dưỡng sáng & phục hồi da 50g (520k) ·
Nước cân bằng 150ml (320k) · Sữa rửa mặt dịu nhẹ 200ml (240k) · Kem chống nắng bảo vệ toàn diện 50ml (360k) ·
Sữa dưỡng ẩm sâu 100ml (380k) · Kem dưỡng trẻ hoá vùng mắt 15ml (450k) · Tẩy tế bào chết dịu nhẹ 120ml (280k) ·
Nước tẩy trang 250ml (260k) · Mặt nạ ngủ phục hồi 50g (420k). Banner trang chủ: `assets/banner-home.jpg`.

## 8. H2B cần cung cấp / chốt để chuyển từ minh họa sang thật

**Thương hiệu:** logo, màu, slogan, hotline, OA, địa chỉ, giờ hỗ trợ.
**Danh mục:** SKU, tên, ảnh, dung tích, mô tả, thành phần/công dụng, giá niêm yết và khuyến mãi; nội dung quảng cáo mỹ phẩm đã duyệt.
**Chương trình đại lý:** đối tượng và khu vực, hồ sơ, tiêu chí duyệt, bảng giá/bậc chiết khấu thật, đơn tối thiểu và cách tính, hạng đại lý, thưởng doanh số, chính sách giao hàng/thanh toán/đổi trả/hàng lỗi, người gọi tư vấn và thời gian phản hồi.
**Chương trình CTV:** điều kiện, tỷ lệ hoa hồng, sản phẩm đủ điều kiện, attribution, hủy/hoàn, kỳ đối soát, vị trí hiển thị hoa hồng.
**Vận hành:** phí ship, vùng giao, thanh toán, xuất hóa đơn, tồn kho.

Câu hỏi còn mở:
1. Đại lý đã duyệt dùng **cùng Mini App** (như bản mô phỏng này, đổi chế độ) hay Mini App riêng? Cách cấp quyền/đăng nhập sau khi duyệt?
2. Đại lý có một cấp hay nhiều hạng; giá khác nhau theo hạng, khu vực hay doanh số?
3. Đại lý có tham gia Affiliate cùng lúc không; nếu có thì áp giá/hoa hồng nào?
4. Giá/ưu đãi nào được công khai trước khi đăng ký đại lý?

## 9. Căn cứ và giới hạn

- Hướng dẫn CNV đăng ký đại lý: https://huongdan.cnvloyalty.com/tinh-nang/apps-kho-ung-dung/dang-ky-dai-ly
- CNV CDP — Zalo Mini App: https://docs.cnvcdp.com/ung-dung/zalo-mini-app
- Tiện ích mở rộng (có "Mua giá sỉ — Bán buôn với bảng giá theo số lượng"): https://docs.cnvcdp.com/ung-dung/tien-ich
- Tài liệu công khai **chưa xác minh** việc tự động chuyển tài khoản giữa hai Mini App, tự cấp quyền app thứ hai, hay ràng buộc bảng giá sỉ theo trạng thái duyệt đại lý trên tenant H2B. Demo này mô phỏng bằng đổi vai trò trong một app, không khẳng định đó là hành vi hệ thống.

## 10. File và cách kiểm tra

- `index.html` (một file, không cần build) + `assets/` (logo, banner, ảnh sản phẩm). Thư mục `Refference/` là ảnh tham khảo của bên thứ ba, **không commit**.
- Tạo bản tương tự cho dự án khác: skill `.claude/skills/zalo-miniapp-demo`.
- Kiểm tra: `node .claude/skills/zalo-miniapp-demo/scripts/syntax-check.js PUBLIC/H2BGLOBAL-MINIAPP-DAILY` và các script chụp màn hình / chạy luồng trong cùng skill.
