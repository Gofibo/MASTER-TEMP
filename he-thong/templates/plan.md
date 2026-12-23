# MẪU KẾ HOẠCH PROPOSAL — BẢN NHÁP 03

> Đầu ra của bước BA, đầu vào của mọi bước sau. Lưu tại `PUBLIC/<DỰ-ÁN>/_input/plan-<phiên-bản>.md`.
> Đã thử với: SHOPLIFE (bán lẻ, chia theo use case), JIVI (clinic, chia theo giai đoạn), GAS AN PHÁT (bản bổ sung chỉ có ngân sách + ROI).
> Mã use case lấy từ `use-case-catalog.md`. Ghi chú `(mới)` = thêm sau lần thử thứ hai.

---

## 1. Thông tin chung

| Trường | Bắt buộc | Ví dụ |
|---|---|---|
| Mã dự án (= tên thư mục trong PUBLIC) | Có | `JIVI-CLINIC` |
| Tên khách chuẩn (vi / en) | Có | JIVI Clinic Premium |
| Ngành | Có | Dịch vụ, thẩm mỹ / clinic |
| Ngôn ngữ xuất bản | Có | vi, en |
| Logo | Có | `_input/logo.png` |
| Màu chính / màu phụ | Có | `#xxxxxx` / `#xxxxxx` |
| Tư vấn viên (tên, Zalo) | Có | lấy từ cấu hình chung, chỉ ghi khi khác mặc định |
| Tiêu đề proposal (vi / en) | Có | Lộ trình xây dựng hệ sinh thái khách hàng |
| **Phiên bản & ngày** (mới) | Có | V6 · 2026-10-09 |
| **Loại tài liệu** (mới) | Có | Proposal chính / Bản bổ sung (ví dụ chỉ Ngân sách + ROI) |
| **Đường dẫn xuất** (mới) | Có | gốc thư mục dự án, hoặc thư mục con theo phiên bản nếu giữ nhiều bản |

## 2. Phân tích khách
Không hiển thị thành chương. Đây là kết quả của bước BA.

| Mục | Nội dung |
|---|---|
| Kênh bán / điểm chạm hiện có | |
| Hệ thống đang dùng (POS / CRM / ERP) | |
| Vấn đề chính | |
| Mục tiêu | |
| Thông điệp chính của proposal | |

## 3. Use case đề xuất

| Mã | Lý do chọn | Trạng thái năng lực (có sẵn / cần cấu hình / cần phát triển / cần xác minh) | Giai đoạn (nếu có) | Case study / tham khảo |
|---|---|---|---|---|

## 4. Lộ trình (mới, tùy chọn)
Chỉ điền khi proposal chia theo giai đoạn (ví dụ JIVI).

| Giai đoạn | Tên vi / en | Mã use case đưa vào | Thời gian dự kiến | Điều kiện chuyển giai đoạn |
|---|---|---|---|---|

## 5. Mục lục proposal

| # | Tab vi | Tab en | Loại section (Tương tác / Luồng / Tài liệu / Ngân sách) | Các mã use case (một hoặc nhiều) | Mẫu / thành phần dùng | Ý chính | Nguồn hình ảnh (thật / AI minh họa / mockup) |
|---|---|---|---|---|---|---|---|

Quy tắc:
- Chương khung (`frame.hero`, `frame.context`, `frame.journey`, `frame.roadmap`, `frame.case_studies`, `frame.roi`, `frame.pricing`, `frame.about_cnv`) đều là tùy chọn. Khung mặc định chỉ là gợi ý.
- Một chương được gắn nhiều mã, ví dụ một chương "Giai đoạn 1" gắn 5 mã.
- Thành phần **hành trình (nhiều màn hình điện thoại)** dùng được ở mọi chương.
- Chương được **lấy màn hình từ bản Mini App** đã dựng: ghi tên màn hình trong cột "Mẫu / thành phần".
- Hình ảnh **AI minh họa** hoặc **mockup** bắt buộc kèm dòng ghi chú hiển thị cho khách.

## 6. Mini App

| Trường | Giá trị |
|---|---|
| Layout ngành | |
| Module (mã use case) | |
| Màn hình chính | |
| Màn hình dùng lại trong các chương | |

## 7. Loyalty

| Chương trình | Luồng (mã thư viện hoặc "làm mới") | Dạng minh họa (điện thoại / infographic / ảnh / video) | Case study | Nằm ở chương |
|---|---|---|---|---|

## 8. Ngân sách

Thông tin chung: **ngày báo giá**, **hiệu lực**, đơn vị tiền.

Mỗi dòng giá:

| Trường | Giá trị có thể |
|---|---|
| Mã use case | từ danh mục, có thể kèm biến thể `mã:biến-thể` (mới, bản 03) |
| **Cấp gói** (mới, bản 03) | ví dụ Mini App Basic / Pro / Enterprise; CDP Starter … Premium; Gamification Basic … Premium. Giá tự lấy từ thư viện giá theo cấp |
| Tên hạng mục, phạm vi | chữ |
| Nhóm | Lõi / Tiện ích chọn thêm / Vận hành / **Giai đoạn N** (mới) |
| Kiểu dòng | Bắt buộc / Tùy chọn (tick, tự cộng tổng) / Quà tặng (không cộng tổng) / **Giảm giá (số âm)** (mới) / **Dự phòng có điều kiện** (mới, ví dụ "Webhook 20M nếu API không được") |
| Kiểu giá | Theo năm (năm đầu + gia hạn) / Theo tháng (tháng đầu + duy trì) / Theo giao dịch / Một lần |
| **Số lượng & bậc giá** (mới) | ví dụ 2.000.000đ/chi nhánh cho 5 chi nhánh đầu, 1.800.000đ từ chi nhánh 6 |
| Ghi chú | |

Cách trình bày ưu đãi (mới, bản 03): theo bảng giá chính thức. Hạng mục được tặng thì **cộng giá vào tổng rồi trừ bằng một dòng Giảm giá** (ví dụ Loyalty Hub +10M, Ưu đãi −10M). Gói quà khuyến mãi có hạn (ví dụ 22,39M) hiện riêng, không cộng tổng, ghi rõ hạn.

Tổng cần hiển thị: tổng năm đầu, tổng gia hạn, **tổng lũy kế theo giai đoạn** (mới), tổng phần tùy chọn đã tick, **giá trị quà tặng công bố** (mới).
Ghi chú loại trừ (ví dụ phí ZBS, phí nâng cấp OA) và điều khoản (hỗ trợ, bảo hành, điều kiện ưu đãi).

## 9. Máy tính ROI (mới, tùy chọn)
Điền khi có chương `frame.roi`.

| Trường | Ví dụ (GAS AN PHÁT) |
|---|---|
| Tham số nhập + giá trị mặc định | Số đại lý, khách / đại lý, bình / khách / năm, giá bán / bình, lợi nhuận / bình |
| Kịch bản chính (thanh trượt) | Tăng sản lượng 0–30%, mặc định 15% |
| Kết quả hiển thị | Bình bán thêm, doanh thu tăng, lợi nhuận tăng |
| Các góc nhìn | A: từng đại lý (trừ phí tin nhắn); B: tổng công ty (trừ phí nền tảng) |
| Chi phí đưa vào công thức | Lấy từ mục 8 (ví dụ phí năm đầu) + chi phí riêng (5.000.000đ tin nhắn / đại lý / năm) |
| Giả định bắt buộc hiển thị | "15% là kịch bản mô phỏng, không phải cam kết…" |

## 10. Kiểm tra

| Câu hỏi cần khách xác nhận | Chương |
|---|---|

Trạng thái duyệt: Nháp / Đã duyệt nội bộ / Đã gửi khách — người duyệt, ngày.
