# Welcome Rewards — Draft 0.1.0

Type 04 — Mobile Journey; phạm vi RedWok / Wrap&Roll, dữ liệu minh họa, chưa approved. ID chính thức và schema chờ Technical Specification.

## Preview
Mở preview.html trong trình duyệt; bản standalone được bàn giao riêng. Font Be Vietnam Pro được yêu cầu qua Google Fonts trong preview, có fallback sans-serif nếu offline. Module kế thừa font Master.

## Tích hợp dự kiến (chưa phải contract chính thức)
- Nạp flow.css và flow.js một lần; mount fragment flow.html; resolve asset paths theo package. CSS được scope vào .cnv-welcome-flow. Token --cnv-* là tên ánh xạ tạm, fallback đúng mã guideline; phải map sang token thật.
- Host gán số hiển thị cho [data-flow-order] và bỏ hidden. Không lấy thứ tự từ ID.
- Host nghe event bubbling cnv:flow-fullscreen (detail.flow là element), chuyển chính element vào Shared Viewer, ẩn nút fullscreen bên trong viewer, phục hồi khi đóng. Preview có viewer mô phỏng riêng, không đưa vào production. Lightbox/zoom-pan ảnh sử dụng Shared Viewer/Lightbox thật khi tích hợp; preview chỉ mở cả flow.
- Không nạp preview.html vào section. Không đưa source-of-truth vào output khách hàng. Không deploy.

## QA
Chromium: 1440, 1024, 768, 390, 320px; kiểm tra scrollWidth trang bằng viewport, ảnh tải đủ, CTA chuyển bước 01→02, fullscreen mở/đóng bằng Escape, không pageerror. Kiểm tra dùng fallback font do môi trường không tải font từ mạng. Khung CSS 71.6:147.6; mockup raster giữ tỷ lệ gốc bằng contain, chưa dựng lại pixel màn hình 393:852. Chưa kiểm tra trên thiết bị thật, chưa tích hợp với Master thực tế, chưa kiểm chứng chính sách kinh doanh và QR trong mockup, chưa nghiệm thu PDF/zoom-pan.

## Source of Truth
Bốn guideline bản gốc và index lưu tại source-of-truth/. Không sửa file guideline gốc. Master Layout chỉ tham chiếu khi tích hợp.
