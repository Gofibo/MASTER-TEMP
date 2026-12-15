# KẾ HOẠCH PROPOSAL — SHOPLIFE (điền ngược để thử mẫu)

> Bản thử. Nội dung lấy từ `PUBLIC/SHOPLIFE/index.html` hiện có.
> Chỗ đánh dấu **[THỬ MẪU]** là nơi mẫu Kế hoạch thiếu hoặc phải sửa.

## 1. Thông tin chung

| Trường | Giá trị |
|---|---|
| Mã dự án (tên thư mục) | `SHOPLIFE` |
| Tên khách hiển thị | Sống Khỏe Trẻ 24h **[THỬ MẪU: proposal cũ viết lẫn "Song Khỏe" / "Sống Khỏe". Cần một trường tên chuẩn duy nhất]** |
| Ngành | Bán lẻ, thực phẩm chức năng / sức khỏe |
| Ngôn ngữ | vi (en: chưa có) |
| Logo | `_input/logo.png` (bản cũ: `assets/01-song-khoe-tre-24h.png`) |
| Màu thương hiệu | **[THỬ MẪU: proposal cũ không ghi mã màu. Mẫu cần trường bắt buộc "màu chính / màu phụ"]** |
| Tư vấn viên | Nguyễn Phi, 094.3452.098 |
| Tiêu đề proposal | Đề xuất giải pháp tăng trưởng khách hàng |

## 2. Phân tích khách

| Mục | Nội dung |
|---|---|
| Kênh bán đang có | Sàn TMĐT, cửa hàng (KiotViet), Zalo OA, Facebook, Livechat |
| Hệ thống đang dùng | KiotViet (POS) |
| Vấn đề chính | Khách mua qua sàn chưa thành dữ liệu của thương hiệu. Chưa có kênh bán và chăm sóc riêng trên Zalo. Hội thoại phân tán nhiều kênh. |
| Mục tiêu | Bán hàng trên Zalo, thu dữ liệu từ mọi đơn hàng, chăm sóc theo nhóm khách, mở rộng bán qua Affiliate |
| Thông điệp chính | Hệ sinh thái bán hàng, thu thập dữ liệu đa kênh và CSKH qua Zalo |

**[THỬ MẪU]** Proposal cũ không có phần phân tích viết ra, mà ý phân tích nằm rải trong từng chương. Mẫu vẫn nên giữ mục 2: đây là đầu ra của bước BA, dù không hiển thị thành chương.

## 3. Use case đề xuất

| Mã | Lý do chọn | Trạng thái năng lực | Case study / tham khảo |
|---|---|---|---|
| `sales.miniapp_store` | Kênh bán riêng trên Zalo | Có sẵn | Mini App BB Herb, TY Health, Mẹ Ơi (QR) |
| `data.qr_capture` | Biến khách mua trên sàn thành thành viên | Có sẵn, cần thiết kế QR và chính sách đồng ý | Luồng QR trên Thank-you Card |
| `integration.pos_erp_sync` (KiotViet) | Lấy khách, đơn và sản phẩm từ POS về CDP | Cần xác minh API và phạm vi đồng bộ | — |
| `data.customer_360` | Hồ sơ hợp nhất để phân nhóm | Có sẵn | — |
| `care.automation` | Chăm sóc theo nhóm: thành viên mới, sinh nhật, lên hạng, 60 ngày chưa quay lại | Có sẵn, cần duyệt kịch bản | — |
| `loyalty.membership` | Hạng Vàng theo mốc chi tiêu (nằm trong chương CSKH) | Có sẵn, ngưỡng cần khách xác nhận | — |
| `growth.affiliate` | Mở rộng mạng lưới người bán | Có sẵn (tiện ích tính phí) | — |
| `sales.topup_wallet` | Nạp trước để giữ chân khách | Có sẵn (tiện ích tính phí) | — |
| `care.omnichannel_chat` | Gom Zalo OA, Facebook, Livechat, AI hỗ trợ | Có sẵn, cần tài khoản AI | — |
| `platform.operations` | Gói vận hành Nâng Cao | Có sẵn | — |

## 4. Mục lục proposal

| # | Tab vi | Tab en | Loại section | Mã use case | Mẫu / thành phần dùng | Ý chính |
|---|---|---|---|---|---|---|
| 0 | (Hero, không có tab) | — | Tài liệu | `frame.hero` | Hero + 4 trụ cột | Đề xuất giải pháp tăng trưởng khách hàng; 4 trụ: Mini App bán hàng, Thu dữ liệu, Chăm sóc theo nhóm, Affiliate & Chatbot |
| 1 | Bán hàng | Sales | **Tương tác** (Mini App) | `sales.miniapp_store` | Mô phỏng Mini App + khối "Mini App tham khảo" (3 QR) | 10 màn hình hành trình mua sắm |
| 2 | Dữ liệu | Data | Tài liệu | `data.qr_capture` | Hành trình 4 bước (ảnh) + khối mục tiêu dữ liệu | Sàn TMĐT → hộp hàng có QR → đồng ý → gắn nguồn |
| 3 | KiotViet | KiotViet | Tài liệu | `integration.pos_erp_sync` | Mẫu "POS có API, đồng bộ hai chiều" + screenshot CDP | Khách, đơn, sản phẩm ⇄ CDP qua API |
| 4 | CSKH | Customer care | Tài liệu | `care.automation`, `loyalty.membership` | 4 thẻ chiến dịch (ảnh tin OA + điều kiện / thời điểm / mục tiêu) | 4 phân nhóm, 4 tin nhắn |
| 5 | Affiliate | Affiliate | Tài liệu | `growth.affiliate` | Screenshot quản trị + **hành trình thành viên 3 bước** + quy trình rút tiền | Quản trị mạng lưới, trải nghiệm thành viên, đối soát |
| 6 | Ví Top Up | Top-up wallet | Tài liệu | `sales.topup_wallet` | Ví dụ ưu đãi + **hành trình 4 bước** | Nạp 5.000.000đ + 100.000đ |
| 7 | Chatbot | Chat & AI | Tài liệu | `care.omnichannel_chat` | Screenshot hộp thư + luồng AI + 3 khối giá trị | Một hộp thư, AI hỗ trợ, theo dõi xử lý |
| 8 | Báo giá | Investment | **Ngân sách** | `frame.pricing` | Xem mục 7 | 3 phần: lõi, tiện ích chọn thêm, vận hành |
| 9 | (cuối trang) | — | Tài liệu | `frame.about_cnv` | "3000 khách hàng", hệ sinh thái thương hiệu, huy hiệu đối tác Zalo | Uy tín CNV trước lời cảm ơn |

**[THỬ MẪU]** phát hiện từ mục lục:
- Không có chương Bối cảnh, Hành trình hay Case study riêng. Khung chương mặc định (quyết định L) chỉ là gợi ý, Kế hoạch được bỏ bớt.
- Chương 2, 5, 6 dùng **hành trình nhiều màn hình điện thoại**, đúng dạng "Mobile Journey" của thư viện Loyalty, nhưng nằm ngoài Loyalty. → Thành phần hành trình phải dùng được ở **mọi** chương, không khóa trong section Loyalty.
- SHOPLIFE **không có section Loyalty riêng**. Hạng Vàng nằm trong chương CSKH. → Một mã use case có thể xuất hiện bên trong chương của mã khác.
- Hero và khối "Về CNV" chưa có chỗ trong Master hiện tại (Master cấm Hero trong file mẹ, nên Hero phải là một section).

## 5. Mini App

| Trường | Giá trị |
|---|---|
| Layout ngành | Bán lẻ |
| Module | `sales.miniapp_store`, `loyalty.membership`, `loyalty.vouchers`, `sales.topup_wallet`, `growth.affiliate` |
| Màn hình chính | Trang chủ, Danh mục, Chi tiết sản phẩm, Tài khoản, Giỏ hàng, Áp mã ưu đãi, Lịch sử đơn, Danh sách ưu đãi, Sổ địa chỉ, Phương thức thanh toán; Top-up 4 màn; Affiliate 3 màn |
| Thương hiệu | Logo + màu ở mục 1 |

**[THỬ MẪU]** Màn hình Top-up và Affiliate ở chương 5–6 chính là màn hình trong Mini App. Mẫu cần cho phép một chương **lấy ảnh hoặc màn hình từ chính bản Mini App** để không phải làm hai lần.

## 6. Loyalty

Không có section Loyalty riêng. Các luồng liên quan nằm ở chương 4 (CSKH) và chương 6 (Top-up).

| Chương trình | Luồng | Dạng minh họa | Case study |
|---|---|---|---|
| Hạng thành viên | Chúc mừng lên hạng Vàng (mốc 5.000.000đ, minh họa) | Thẻ chiến dịch (ảnh tin OA) | — |

## 7. Ngân sách

**Phần 1. Hạng mục lõi** (bắt buộc)

| Mã | Hạng mục | Phạm vi | Năm đầu | Gia hạn/năm |
|---|---|---|---|---|
| `sales.miniapp_store` + `loyalty.membership` | Zalo Mini App + Loyalty/Ecom | Giao diện, tích điểm, ưu đãi, danh mục, mua hàng | 10.800.000đ | 5.400.000đ |
| `data.customer_360` + `care.automation` | CDP Marketing Automation | Data Hub, hồ sơ, phân nhóm, chiến dịch, tự động hóa | 24.000.000đ | 24.000.000đ |
| `integration.pos_erp_sync` | Đấu nối KiotViet | Đồng bộ khách, đơn, sản phẩm qua API | 8.400.000đ | 8.400.000đ |
| | **Tổng** | | **43.200.000đ** | **37.800.000đ** |

**Phần 2. Tiện ích chọn thêm** (khách tick chọn, tổng tự tính)

| Mã | Hạng mục | Năm đầu | Gia hạn/năm | Phí phát sinh |
|---|---|---|---|---|
| `growth.affiliate` | Affiliate nâng cao | 15.000.000đ | 15.000.000đ | |
| `sales.topup_wallet` | Ví trả trước Top-up | 10.000.000đ | 10.000.000đ | 300đ/giao dịch |
| `sales.wholesale_pricing` | Mua giá sỉ | 8.000.000đ | 8.000.000đ | |
| `sales.buy_x_get_y` | Mua X tặng Y | 7.000.000đ | 7.000.000đ | |
| `care.omnichannel_chat` | Chat đa kênh, 5 Page | 3.360.000đ | 3.360.000đ | Cần tài khoản AI |
| `platform.staff_app` | Ứng dụng nhân viên Loyalty Hub | **Quà tặng** (10 tài khoản) | | Từ tài khoản 11: 500.000đ/tài khoản/năm |

**Phần 3. Gói vận hành** (theo tháng, tính riêng)

| Mã | Hạng mục | Tháng đầu | Từ tháng 2 | Điều kiện |
|---|---|---|---|---|
| `platform.operations` | Gói Nâng Cao | 15.000.000đ | 10.500.000đ/tháng | Tối thiểu 3 tháng |

**Ghi chú loại trừ:** chưa gồm phí gửi tin ZBS (khoảng 500đ/tin) và phí nâng cấp Zalo OA gói Tăng trưởng (2.500.000đ).

**[THỬ MẪU]** Ngân sách phức tạp hơn một bảng giá đơn:
- có 3 loại dòng giá: theo năm (năm đầu / gia hạn), theo tháng, và phí phát sinh theo giao dịch;
- có dòng bắt buộc, dòng tùy chọn (tick), dòng quà tặng (không cộng tổng);
- có ghi chú loại trừ.

Thư viện giá phải lưu đủ các thuộc tính này. Section Ngân sách phải có máy tính tổng cho phần tùy chọn.

## 8. Kiểm tra

| Câu hỏi cần khách xác nhận | Chương |
|---|---|
| Điều kiện phân nhóm, quyền lợi, nội dung tin nhắn liên quan sản phẩm | 4 |
| Cấp bậc mạng lưới, quy tắc hoa hồng, điều kiện và thời gian rút | 5 |
| Tỷ lệ ưu đãi nạp, gói nạp, điều kiện sử dụng, chính sách hoàn tiền | 6 |
| Phạm vi API KiotViet, trường dữ liệu, cách ghép hồ sơ | 3 |
| Nội dung AI trả lời về sản phẩm sức khỏe (không thay tư vấn chuyên môn) | 7 |

Trạng thái duyệt: (bản thử, không áp dụng)

---

## KẾT QUẢ THỬ MẪU

**Mẫu đạt:** 8 phần chứa được toàn bộ nội dung SHOPLIFE. Mọi chương đều gắn được mã use case, và mọi dòng giá cũng gắn được mã.

**Cần sửa mẫu (6 điểm):**
1. Mục 1: thêm trường bắt buộc **tên khách chuẩn** và **màu chính / phụ**.
2. Mục 4: một chương có thể gắn **nhiều mã**. Một mã có thể nằm trong chương của mã khác (ví dụ Loyalty nằm trong CSKH).
3. Mục 4: thêm Hero (`frame.hero`) và khối "Về CNV" (`frame.about_cnv`) làm chương khung.
4. **Thành phần hành trình (nhiều màn hình điện thoại)** phải dùng được ở mọi chương, không chỉ trong Loyalty.
5. Mục 5: chương tài liệu được **lấy màn hình từ bản Mini App** đã dựng.
6. Mục 7: thư viện giá có 3 kiểu giá (năm / tháng / theo giao dịch), 3 kiểu dòng (bắt buộc / tùy chọn / quà tặng) và ghi chú loại trừ.
