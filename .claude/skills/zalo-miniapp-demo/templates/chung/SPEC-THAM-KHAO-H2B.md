# H2B Global · Spec App Mô Phỏng Chung (bản bán lẻ, v1)

Trang demo tương tác Zalo Mini App cho khách cuối của H2B Global. **Đây là bản "Chung" (general): không có đại lý, Affiliate hay giá sỉ.**
Các tính năng mở rộng (Affiliate, game, referral, liên hệ, ví top-up, bảo hành, cửa hàng, booking, menu F&B, liệu trình spa...) sẽ là các
**module** ráp thêm vào bản này theo từng khách. Bản đại lý nằm ở `PUBLIC/H2BGLOBAL-MINIAPP-DAILY/` (không thay đổi).

Mở bằng file `index.html` (một file, không cần máy chủ). Dữ liệu giá, voucher, tin tức là **MINH HỌA**.

## 1. Bố cục trang

| Cột | Nội dung |
|---|---|
| Trái | Tên thương hiệu, mô tả; **Trạng thái tài khoản (giả lập)** với 2 vai trò, mỗi vai trò có các thẻ điều hướng nhanh |
| Giữa | Khung điện thoại bấm được thật; nút ⤢ phóng to |
| Phải | Thẻ GHI CHÚ (+ nút Thiết lập lại demo); **Quy tắc đang áp dụng** đổi theo vai trò |
| Góc dưới phải | Dấu "POWERED BY CNV CDP" (desktop); trên điện thoại nằm ở chân trang |

## 2. Vai trò

| Vai trò | Mua được? | Ghi chú |
|---|---|---|
| **Guest** – chưa đăng ký thành viên | Không | Popup Quan tâm OA khi vào app; xem sản phẩm, tin tức, Flash Sales. Thêm giỏ / Mua ngay / Thanh toán → popup xin quyền Tên + SĐT |
| **Thành viên** | Có (giá lẻ) | Dùng voucher, Flash Sales, đơn hàng, điểm, hạng thành viên |

Chuyển Guest → Thành viên: Cho phép tên + SĐT ở popup Zalo (cần bật cả hai công tắc). **Không có form đăng ký đại lý.**
Đổi sang Guest từ bảng trái sẽ xóa giỏ hàng và bật lại popup OA.

## 3. Trang chủ

- Header: avatar + "Xin chào, <tên>" + SĐT (Guest: "Chạm để đăng ký thành viên"). Không có thẻ trạng thái.
- Banner, **4 icon: ƯU ĐÃI · FLASH SALES · TIN TỨC · TÀI KHOẢN**.
- Thẻ Quan tâm OA (ẩn khi đã quan tâm), Sản phẩm nổi bật, **Tin tức mới nhất** (Xem tất cả).
- Tab dưới: Trang chủ · Sản phẩm · Giỏ hàng · Ưu đãi · Tài khoản.

## 4. Flash Sales (module đầu tiên)

- Icon FLASH SALES → màn **Flash Sales**: khối đầu có đồng hồ **đếm ngược** (chạy thật theo giây), dưới là danh sách các sản phẩm đang áp giá flash.
- Mỗi dòng: ảnh, tên, quy cách, **giá flash** (đỏ) + giá niêm yết gạch ngang, huy hiệu **−x%**, thanh **"Đã bán x/y"** (≥ 90% thì ghi "Sắp hết hàng"), nút **Mua ngay**.
- Bấm dòng → chi tiết sản phẩm; bấm Mua ngay → popup số lượng → thêm giỏ.
- Giá flash **tự áp dụng ở mọi nơi**: thẻ sản phẩm (kèm thẻ "Flash Sale −x%"), chi tiết, popup thêm giỏ, giỏ hàng, thanh toán. Không có đơn tối thiểu.
- Dữ liệu mẫu (`FLASH` trong code): 5 sản phẩm, giảm 24–29%. Giờ kết thúc luôn là "2 giờ 15 phút kể từ lúc mở trang".

## 5. Mua hàng

| Bước | Quy tắc |
|---|---|
| Giá | Giá lẻ (hoặc giá flash). Không đơn tối thiểu |
| Phí ship | 30.000đ, miễn phí từ 500.000đ |
| Voucher | `H2BNEW10` (−10% đơn đầu), `GIAM50K` (−50.000đ đơn từ 300.000đ), `SINHNHAT15` (−15%). Áp ở trang thanh toán (nhập mã hoặc chọn) |
| Thanh toán | COD hoặc chuyển khoản. Chuyển khoản → đơn "Chờ thanh toán" kèm thông tin ngân hàng |
| Đơn hàng | 4 trạng thái; nút giả lập chuyển bước (đã chuyển khoản → giao hàng → đã nhận → đánh giá) |
| Điểm / hạng | 1.000đ = 1 điểm; Member → Silver → Gold → Diamond |

## 6. Ưu đãi

- Tab dưới và icon ƯU ĐÃI: danh sách voucher (Lưu / Dùng ngay), tab "Ưu đãi của tôi".
- **Guest bấm Ưu đãi** → popup Quan tâm OA → popup xin quyền Tên + SĐT → trở thành thành viên và **vào thẳng mục Ưu đãi**. "Để sau" ở popup OA vẫn đi tiếp tới bước xin quyền; "Từ chối" ở bước xin quyền thì dừng và vẫn là Guest.

## 7. Tin tức, Tài khoản, OA

- **Tin tức:** 6 bài minh họa, ảnh banner 16:9 (`assets/news-*.jpg`), tab danh mục, chi tiết bài kèm "Sản phẩm trong bài".
- **Tài khoản:** hạng + điểm, Ưu đãi, Chỉnh sửa thông tin, Đơn hàng (4 trạng thái), Lịch sử tích điểm, Sổ địa chỉ, mã QR kết bạn OA.
- **Chat OA:** nút "Chat ngay" ở chi tiết sản phẩm. **5 mẫu tin nhắn OA** (thẻ xanh bên trái): xác nhận đơn, xác nhận thanh toán, giao hàng thành công, cảm ơn, tặng voucher — lời văn cho khách lẻ; bấm "Xem chi tiết đơn hàng" mở đúng đơn.
- **Chia sẻ sản phẩm** qua Zalo (chọn bạn bè → thẻ sản phẩm trong chat).

## 8. Đã gỡ khỏi bản Chung (so với bản v0 dành cho đại lý)

Form đăng ký đại lý, trang chờ duyệt, chính sách đại lý, giá bậc theo số lượng, đơn tối thiểu 5 triệu, Affiliate / CTV / hoa hồng, luồng mời đại lý qua link, nút Admin duyệt, lối tắt LIÊN HỆ. Các tính năng Affiliate, liên hệ... sẽ quay lại dưới dạng module.

## 9. Câu hỏi mở cho H2B

- Danh sách sản phẩm và mức giá flash thật; thời gian chạy flash sale; có giới hạn số lượng mỗi đơn không.
- Chính sách voucher, điểm và hạng thành viên thật.
- Nội dung tin tức thật.
