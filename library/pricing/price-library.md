# THƯ VIỆN GIÁ — BẢN NHÁP 02 (theo báo giá chính thức)

> **Nguồn chuẩn:** `[New BG CNV CDP 2026] Chi tiết hạng mục triển khai + Tính năng add on.xlsx` (12 sheet).
> Đã đối chiếu với 10 proposal cũ có báo giá. Đơn vị VND / năm, trừ khi ghi khác.
> Cột "Mã": mã use case trong danh mục. *(đề xuất)* = mã hoặc biến thể chưa có trong danh mục.

## 0. Cấu trúc báo giá CNV (rút ra từ file)

| Lớp | Có trong file | Ý nghĩa cho thư viện |
|---|---|---|
| **Sản phẩm có nhiều cấp gói** | Mini App (3 cấp), CDP (6 cấp), Affiliate (4), Gamification (4), Vận hành (4), CNV Unlimit (3) | Mỗi dòng giá phải ghi **cấp gói** |
| **Combo** | Combo Tiêu chuẩn / Chuyên nghiệp | Giá combo là một **khoảng**, phụ thuộc cấp CDP |
| **Add-on** | 41 tiện ích + 5 tiện ích ngoài gói Unlimit | Phần lớn 5–10M / năm, gắn theo ngành |
| **Phí theo lượng dùng** | Token CDP, AI Credit, lượt chơi game, giao dịch Top-up, đơn hàng, request Google Map | Kiểu giá "theo giao dịch / theo gói mua thêm" |
| **Phí một lần** | Giao diện Ecommerce, Customize, cài đặt game, thiết kế game, đổi giao diện sau khi submit | Kiểu giá "một lần" |
| **Khuyến mãi có thời hạn** | "Chương trình ưu đãi tháng X/2025": gói quà 22.390.000 | Phải ghi **ngày hiệu lực** |
| **Chính sách** | Chế độ sau bán hàng (Start / Cloud / Enterprise), quyền chỉnh sửa giao diện theo giá trị hợp đồng, Timeline 21 ngày | Đưa vào phần điều khoản của section Ngân sách |

## 1. Gói lõi theo cấp

### Zalo Mini App + Loyalty & Ecom — `sales.miniapp_store` + `loyalty.membership`

| Cấp | Năm đầu | Gia hạn niêm yết | Proposal cũ |
|---|---|---|---|
| Basic | 10.800.000 | 10.800.000 (ưu đãi 50% → 5.400.000) | 9 proposal ghi 10,8M / 5,4M ✔ |
| Pro (được cấp theme builder) | 30.000.000 | ? | — |
| Enterprise | 50.000.000 | ? | BISCAFUN ghi 50M / 25M (25M = ưu đãi 50%) ✔ |

### CNV CDP Marketing Automation — `data.customer_360` + `care.automation`

| Cấp | Giá / năm | Token / năm | Dung lượng |
|---|---|---|---|
| Starter | 9.600.000 | 600.000 | 10GB |
| Pro | 15.000.000 | 1.200.000 | 20GB |
| **Enterprise** | **24.000.000** | 3.000.000 | 30GB |
| Priority | 50.000.000 | 5.000.000 | 50GB (+375.000 AI Credit) |
| Ultimate | 80.000.000 | 8.000.000 | 50GB (+375.000 AI Credit) |
| Premium | 120.000.000 | 12.000.000 | 60GB (+375.000 AI Credit) |

→ "CDP 24M" trong các proposal cũ là **cấp Enterprise**. BISCAFUN 80M là **Ultimate** ✔.
Phí phát sinh: Token mua thêm 12đ/token (gói 50.000 → 1.200.000 token); AI Credit 200.000đ / 25.000 credit (dùng trong 12 tháng).

### Kết nối API — `integration.pos_erp_sync`

| Biến thể | Năm đầu | Gia hạn | Ghi chú |
|---|---|---|---|
| Gói kết nối chuẩn (POS/CRM, Open API, thanh toán, Ahamove, ZNS/UID) | 8.400.000 | 8.400.000 | Sapo: miễn phí nếu không dùng API thanh toán + vận chuyển ✔ |
| POS/CRM SaaS Việt Nam | 30.000.000 | 8.400.000 | |
| POS/CRM Việt Nam customize riêng | 45.000.000 | 8.400.000 | |
| POS/CRM/ERP nước ngoài | 80.000.000 | 20.000.000 | |
| Gói hỗ trợ khi khách tự viết API theo Open API | 25.000.000 | 25.000.000 | |
| Customize theo yêu cầu riêng (Webhook…) | từ 20.000.000 | 0 | Một lần; báo giá cụ thể sau. JIVI "Webhook 20M" ✔ |

### Combo (sheet "Combo Cơ Bản")

| Combo | Gồm | Giá 12 tháng |
|---|---|---|
| Tiêu chuẩn | Mini App + CDP | 20.400.000 → 34.800.000 (CDP Starter → Enterprise) |
| Chuyên nghiệp | Mini App + CDP + API | 28.800.000 → 43.200.000 |

→ **43,2M** trong các proposal = Combo Chuyên nghiệp với CDP Enterprise ✔.

### Báo giá tổng chuẩn (sheet "Total") và cách trình bày ưu đãi

| Dòng | Năm đầu |
|---|---|
| Mini App Basic 10,8M + CDP Enterprise 24M + API 8,4M + **Loyalty Hub 10M** | 53.200.000 |
| Ưu đãi giảm riêng (chi phí duy trì hạ tầng năm đầu + App nhân viên) | −10.000.000 |
| **Tổng sau giảm** | **43.200.000** |

→ Bảng chính thức dùng cách **cộng Loyalty Hub rồi trừ ưu đãi 10M** (giống METRANG, VIPGAS, KHÀN, GAS). SHOPLIFE và TỔNG KHO SÁCH ghi Loyalty Hub là quà không cộng tổng, khác bảng chính thức.

## 2. Gói All-in-one CNV Unlimit — *(đề xuất)* `platform.unlimit_bundle`

| Gói | Năm đầu | Gia hạn từ năm 2 | Điểm chính |
|---|---|---|---|
| Business | 170.000.000 | 80.000.000 | Mini App Starter, CDP Pro, 4 game, Affiliate 5 nhóm, 10 chi nhánh, 10 tài khoản Hub |
| Pro (đề xuất) | 230.000.000 | 110.000.000 | Mini App Pro, CDP Enterprise, 10 game, Affiliate 10 nhóm, 25 chi nhánh, Coaching 4 buổi |
| Enterprise | 300.000.000 | 130.000.000 | Mini App Enterprise, CDP Priority, 50 chi nhánh, Setup & vận hành 1 tháng, đội riêng |

Không gồm: Slot Mini App thứ 2, Coaching 1:1, kho quà rewards hub, Tracking, Segment realtime, vị trí người dùng.

## 3. Add-on

| Mã | Hạng mục | Năm đầu | Gia hạn | Phí phát sinh / ghi chú | Proposal cũ |
|---|---|---|---|---|---|
| `sales.flash_sales` | Flash Sale | 5.000.000 | 5.000.000 | | |
| `sales.wholesale_pricing` | Mua giá sỉ | 8.000.000 | 8.000.000 | | ✔ SHOPLIFE |
| `sales.buy_x_get_y` | Mua X tặng Y | 7.000.000 | 7.000.000 | | ✔ SHOPLIFE |
| `sales.topup_wallet` | Thẻ trả trước Top-up | 10.000.000 | 10.000.000 | 300đ/giao dịch | ✔ |
| `sales.multi_store` | Multi store, đa chi nhánh | 10.000.000 | 10.000.000 | 5 chi nhánh đầu; từ chi nhánh 6: 1.800.000/chi nhánh | ✔ GAS 19M = 10M + 5 × 1,8M |
| `sales.multi_store` (biến thể) | Phân đơn theo chi nhánh | 1.800.000 | 1.800.000 | + 200đ/đơn | |
| `sales.miniapp_store` (biến thể) | Giao diện chuẩn Ecommerce chuyên nghiệp | 10.000.000 | 0 | Một lần | |
| `sales.miniapp_store` (biến thể F&B) | Order tự đến lấy (Pick Up) | 5.000.000 | 5.000.000 | | |
| `service.fnb_menu` | Tạo Topping (F&B) | 5.000.000 | 5.000.000 | | |
| `service.booking` | Đặt lịch (Spa, thẩm mỹ) | 5.000.000 | 5.000.000 | | ✔ JIVI |
| `service.booking` (biến thể F&B) | Đặt bàn | 5.000.000 | 5.000.000 | | |
| `service.treatment_package` | Quản lý liệu trình (Spa) | 5.000.000 | 5.000.000 | | ✔ JIVI |
| `service.treatment_package` (biến thể Fitness) | Quản lý gói PT | 10.000.000 | 10.000.000 | | |
| *(đề xuất)* `service.vehicle_care` | Quản lý thông tin xe + cập nhật Odoo (Auto) | 10.000.000 | 10.000.000 | | |
| `service.warranty` | Thẻ bảo hành điện tử (Retail) | 5.000.000 | 5.000.000 | | |
| `service.store_locator` | Xin quyền vị trí người dùng | 20.000.000 | 0 | 200đ/request Google Map | |
| `service.store_locator` (biến thể) | So sánh vị trí người dùng với một vị trí khác | 60.000.000 | 20.000.000 | Ngoài gói Unlimit | |
| `data.survey_quiz` | Phiếu khảo sát | 5.000.000 | 5.000.000 | | |
| *(đề xuất)* `care.feedback` | Phiếu góp ý | 5.000.000 | 5.000.000 | | |
| `care.automation` (biến thể) | Đánh giá đơn hàng | 5.000.000 | 5.000.000 | | |
| `loyalty.membership` (biến thể) | Reset hạng thành viên | 8.000.000 | 8.000.000 | | |
| `loyalty.gamification` | Gamification | theo cấp, xem mục 4 | | | |
| `data.qr_capture` | Tiếp thị tự động qua QR code theo sản phẩm | 50.000.000 | 50.000.000 | Tốn token mỗi lượt quét | ✔ BISCAFUN |
| `growth.agent_network` | Đăng ký đại lý | 10.000.000 | 10.000.000 | | |
| `growth.referral` | Referral Marketing | 9.000.000 | 9.000.000 | | ✔ |
| `growth.affiliate` | Starter / Pro / Enterprise / Unlimited | 10.800.000 / 15.000.000 / 30.000.000 / 80.000.000 | như năm đầu | Số nhóm hoa hồng 1 / 5 / 10 / không giới hạn | ✔ TRẦN VŨ |
| `platform.staff_app` | App nhân viên Loyalty Hub | 10.000.000 | 0 (trong gói lõi) hoặc 10.000.000 (mua lẻ) | 10 tài khoản miễn phí; từ tài khoản 11: 500.000/năm | ✔ |
| *(đề xuất)* `platform.extra_slots` | Slot Zalo OA thứ 2 vào CDP | 600.000 | 600.000 | Trọn đời 5.000.000/OA | |
| *(đề xuất)* `platform.extra_slots` | Slot Mini App thứ 2 trở đi | 5.000.000 | 2.500.000 | Ngoài gói Unlimit | |
| `loyalty.partner_rewards` | Kho quà Rewards Hub Network (UrBox, Got It…) | 200.000.000 | **80.000.000** | Ngoài gói Unlimit | ⚠ BISCAFUN ghi gia hạn 200M |
| `integrations.web_tracking` → `data.customer_360` (biến thể) | Tracking & Analytics Mini App | 50.000.000 | 20.000.000 | Ngoài gói Unlimit | |
| `data.customer_360` (biến thể) | Segment Realtime | 50.000.000 | 25.000.000 | Ngoài gói Unlimit | |

## 4. Gamification — `loyalty.gamification`

| Cấp | Số game | Giá / năm | Lượt chơi / năm | Gói 3 tháng | Gói 6 tháng |
|---|---|---|---|---|---|
| Basic | 1 | 6.000.000 | 15.000 | 2.000.000 | 3.500.000 |
| Pro | 4 | 15.000.000 | 40.000 | 4.500.000 | 8.000.000 |
| Advance | 10 | 22.000.000 | 80.000 | 6.500.000 | 12.000.000 |
| Premium | | 35.000.000 → 120.000.000 | 80.000 | | |

→ Giải thích chênh lệch cũ: METRANG 15M = **Pro**, BISCAFUN 22M = **Advance** ✔.
Phí thêm: cài đặt 3.000.000 (một lần); thiết kế nội dung game 6.000.000 – 15.000.000 / game; mua thêm lượt chơi 300đ → 100đ / lượt (10.000 → 200.000 lượt).

## 5. Vận hành — `platform.operations`

| Gói | Tháng đầu | Từ tháng 2 |
|---|---|---|
| Cơ Bản | 10.000.000 | 7.000.000 / tháng |
| **Nâng Cao** | **15.000.000** | **10.500.000 / tháng** ✔ SHOPLIFE, BISCAFUN |
| Chuyên Nghiệp | 20.000.000 | 14.000.000 / tháng |
| Phát Triển | Liên hệ | |

Điều kiện: triển khai tối thiểu 3 tháng.

## 6. Đào tạo, tư vấn, hỗ trợ — `platform.training`, *(đề xuất)* `platform.support`

| Hạng mục | Giá | Kiểu |
|---|---|---|
| CNV Training | 7.500.000 | theo gói |
| CNV Training cơ bản | 5.000.000 | thường là quà |
| Khóa Zalo Marketing Mastery chuyên sâu | 1.990.000 | một lần, thường là quà |
| CNV Care (hỗ trợ 5 sao) | 12.000.000 | theo năm |
| CNV Coaching 1:1 — 4 buổi / 12 buổi | 50.000.000 / 120.000.000 | theo gói |
| Tư vấn đào tạo theo giờ | 500.000 (online 1:1) / 1.500.000 (trực tiếp) / 3.000.000 (cùng chuyên gia) / 5.000.000 | theo giờ |
| Đổi giao diện sau khi app đã submit | 2.000.000 / lần | một lần |

## 7. Khuyến mãi hiện hành (có thời hạn)

"Chương trình ưu đãi tháng X/2025", tổng giá trị **22.390.000** ✔ khớp HI-WAGYU, KHÀN, GAS:
- App nhân viên Loyalty Hub: 10.000.000
- Giảm 50% gia hạn Mini App từ năm 2: 5.400.000
- Mua 2 năm tặng thêm 1 năm (không quy ra tiền)
- Khóa Zalo Mastery chuyên sâu: 1.990.000
- CNV Training cơ bản: 5.000.000

## 8. Chính sách & ghi chú chuẩn

- Chưa gồm: phí nâng cấp ZCA; phí gửi tin theo biểu phí nền tảng (proposal cũ ghi trung bình 500đ/tin); phí nâng cấp Zalo OA gói Tăng trưởng 2.500.000 (proposal cũ có ghi, file không có).
- Đào tạo trong giờ hành chính; khách chuẩn bị thiết bị.
- Timeline chuẩn: **21 ngày** (đăng ký template 3, dựng Mini App 5, hướng dẫn vận hành 12, bàn giao 1).
- Chế độ sau bán hàng theo gói Start (10,8M) / Cloud / Enterprise.
- Quyền chỉnh sửa giao diện theo giá trị hợp đồng: từ 50M (Business) được đổi 1 lần; từ 100M (Pro / Enterprise) được đổi 2 lần.

## 9. Sai lệch giữa proposal cũ và bảng chính thức

| # | Proposal | Sai lệch | Mức độ |
|---|---|---|---|
| 1 | BISCAFUN | Kho quà Got It / UrBox: gia hạn ghi **200M**, bảng chính thức **80M** → tổng gia hạn bị đẩy lên 120M | **Cao** |
| 2 | BISCAFUN | "Hạ tầng hệ thống 20M" và "Nạp card điện thoại 20M" **không có trong bảng giá** | Cần hỏi |
| 3 | SHOPLIFE, TỔNG KHO SÁCH | "Chat đa kênh 5 Page 3.360.000" **không có trong bảng giá** | Cần hỏi |
| 4 | SHOPLIFE, TỔNG KHO SÁCH | Loyalty Hub ghi là quà không cộng tổng; bảng chính thức cộng rồi trừ 10M | Thấp (tổng vẫn 43,2M) |
| 5 | JIVI | Số tư vấn viên 093 thay vì 094 | Lỗi nhập |
