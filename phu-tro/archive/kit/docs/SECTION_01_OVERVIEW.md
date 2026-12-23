# SECTION 01 — TỔNG QUAN

**CNV Master Proposal Template V1.1 (nháp)**

> **Thay đổi:** thêm mục 1A (Module ID và thẻ gắn).

## 1. Mục tiêu

Thiết kế section Tổng quan cho Master Website để tái sử dụng trong proposal của nhiều khách hàng. Section áp dụng mô hình **Hybrid Template**: Hero Banner có bố cục cố định, còn dữ liệu Hero và nội dung bên dưới thay đổi theo từng khách hàng.

Tuân thủ [VISUAL_GUIDELINE.md](VISUAL_GUIDELINE.md). Đây là website đề xuất giải pháp dành cho khách hàng, không phải landing page quảng cáo sản phẩm.

## 1A. Module ID và thẻ gắn

Quy ước chung: [MASTER_TEMPLATE_DATA_STRUCTURE.md](MASTER_TEMPLATE_DATA_STRUCTURE.md), mục 3A.

| Mục | Giá trị |
| --- | --- |
| Module Key | `section:overview`; bất biến, không phụ thuộc tên file hay số thứ tự hiển thị |
| Manifest | `module.json` cạnh file HTML chính; chỉ module `approved` được chọn vào bản gửi khách |
| Thẻ gốc | `data-module="section:overview"`, `data-module-version`, DOM id `mod-section-overview` |
| Tiền tố CSS | `.overview__*` |
| Slot nhận nội dung | `customer-name`, `hero-title`, `hero-description`, `hero-image`, `blocks` (các khối bên dưới Hero) |
| Unit gắn `data-unit` | `hero-cta`, `block:<id>` (mỗi khối nội dung dưới Hero) |
| Phụ thuộc (`requires`) | `shared:tokens`, `shared:base` |

## 2. Cấu trúc file

- Toàn bộ section Tổng quan nằm trong một file HTML duy nhất: `01-overview.html`. Tên file và tiền tố `01` chỉ để dễ nhìn; định danh là Module Key `section:overview`.
- Không tách Hero hoặc các khối nội dung thành file HTML riêng.
- Không tạo thanh menu, header hay footer trong section. Thanh menu thuộc file mẹ của Master Website.
- Dùng chung CSS, JavaScript, Design Tokens và component của Master Website.
- Codex chọn cách tích hợp section vào file mẹ dựa trên kiến trúc hiện có.

## 3. Hero Banner — phần cố định

### 3.1. Bố cục

- Desktop: hai cột tỷ lệ **55:45**. Cột trái chứa nội dung đề xuất, cột phải chứa một ảnh Hero.
- Chiều rộng nội dung tối đa **1440px** theo Design Token dùng chung; chiều cao thích ứng với nội dung.
- Mobile: nội dung ở trên, ảnh ở dưới.
- Không để nội dung tràn ngang ở bất kỳ kích thước màn hình nào.

### 3.2. Nội dung cột trái

Thứ tự hiển thị:

1. Eyebrow: **ĐỀ XUẤT GIẢI PHÁP DÀNH CHO**.
2. Tên khách hàng.
3. Tiêu đề chính của giải pháp (H1).
4. Mô tả ngắn về giải pháp.
5. Duy nhất một CTA: **Trải Nghiệm Giải Pháp**.

Tên khách hàng, H1 và mô tả thay đổi theo proposal. CTA điều hướng đến section **Mô phỏng Zalo Mini App**. Không thêm các CTA Đặt lịch Demo, Dùng thử miễn phí, Đăng nhập hoặc CTA quảng cáo khác.

### 3.3. Ảnh cột phải

- Chỉ dùng **một ảnh Hero chính**: mockup trang chủ Zalo Mini App của khách hàng.
- Lấy đường dẫn từ thư mục assets của khách hàng; ưu tiên WebP và dung lượng mục tiêu không quá **300 KB**.
- Giữ tỷ lệ gốc; không kéo giãn hoặc cắt mất nội dung.
- Tải ảnh ngay khi mở website; không lazy load ảnh Hero.
- Không thêm dashboard, mô hình 3D hoặc minh họa phụ trong Hero.

### 3.4. Màu và gradient

| Thành phần | Mã màu |
| --- | --- |
| Background Pink | `#FFF3F7` |
| Background White | `#FFFFFF` |
| Background Violet | `#F3EFFF` |
| Heading | `#17192D` |
| Body Text | `#475569` |
| CTA | `#C91E50` |
| Primary Accent | `#E8365D` |
| Secondary Accent | `#6B5CE7` |

Hero dùng Light Gradient: `linear-gradient(135deg, #FFF3F7 0%, #FFFFFF 50%, #F3EFFF 100%)`.

Có thể dùng Brand Gradient để nhấn từ khóa quan trọng trong H1: `linear-gradient(135deg, #C91E50 0%, #E8365D 50%, #6B5CE7 100%)`.

### 3.5. Họa tiết trang trí

Có thể phối hợp **Concentric Rings**, **Soft Grid**, **Abstract Curves** và **Soft Ambient Glow** theo Visual Guideline. Dựng bằng CSS thuần, pseudo-elements hoặc inline SVG; dùng `linear-gradient`, `radial-gradient`, `repeating-linear-gradient` và `repeating-radial-gradient` khi phù hợp.

Họa tiết phải ở dưới nội dung, không giảm khả năng đọc hay cản trở thao tác. Không dùng image assets, thư viện đồ họa ngoài, Canvas, WebGL hoặc Three.js chỉ để trang trí.

## 4. Dynamic Content — phần linh hoạt

Codex thiết kế nội dung dưới Hero dựa trên **nội dung đề xuất đã được phê duyệt** cho từng khách hàng. Không cố định chủ đề, số khối, thứ tự, số card, bố cục, chiều cao hoặc cách phối hợp mảng sáng tối.

Có thể dùng box, content block, feature card, icon, sơ đồ kết nối đơn giản, timeline, bảng đơn giản, khối kết hợp chữ và ảnh, hoặc component sẵn có. Trình bày ngắn gọn, trực quan, chuyên nghiệp và dễ hiểu.

Section Tổng quan chỉ giới thiệu ở mức khái quát. Nội dung sâu về tính năng và quy trình nghiệp vụ thuộc các section tương ứng. Không tự thêm thông tin, số liệu, tính năng, chính sách hay cam kết chưa được phê duyệt. Không hardcode dữ liệu một khách hàng vào cấu trúc template mẹ.

## 5. Hiệu năng và responsive

- Ưu tiên Semantic HTML5, CSS thuần, Vanilla JavaScript và CSS Custom Properties cho Design Tokens.
- Dựng họa tiết, icon bằng CSS hoặc inline SVG. Chỉ dùng assets cho logo, mockup sản phẩm và ảnh nghiệp vụ cần thiết.
- Ưu tiên lazy load ảnh bên dưới Hero. Dùng chung font Be Vietnam Pro theo Visual Guideline.
- Hạn chế animation phức tạp và hỗ trợ `prefers-reduced-motion`.
- Không đưa ảnh concept tham chiếu vào production.
- Bảo đảm hiển thị tốt trên desktop, tablet và mobile.

## 6. Ranh giới cố định và linh hoạt

| Thành phần | Phạm vi |
| --- | --- |
| Cấu trúc, bố cục hai cột và quy chuẩn màu của Hero | Cố định |
| CTA Hero và đích điều hướng | Cố định |
| Tên khách hàng, tiêu đề, mô tả và đường dẫn ảnh Hero | Linh hoạt |
| Nội dung, thứ tự và bố cục các khối dưới Hero | Linh hoạt |
| Thanh menu | Thuộc file mẹ, ngoài phạm vi section |

## 7. Quy trình triển khai

Trước khi lập trình, Codex cần:

1. Đọc `AGENTS.md` và `VISUAL_GUIDELINE.md`.
2. Kiểm tra kiến trúc Master Website, CSS, Design Tokens và component có thể tái sử dụng.
3. Đối chiếu ảnh concept được cung cấp và xác định các thay đổi cần làm.
4. Báo cáo phương án triển khai để Project Owner phê duyệt.

Sau khi được phê duyệt, lập trình section Tổng quan. Không tự ý đổi kiến trúc tổng thể, thanh menu hoặc các section khác.

## 8. Tiêu chí nghiệm thu

- Hero đúng bố cục hai cột, chỉ có một nút **Trải Nghiệm Giải Pháp** và dùng ảnh trang chủ Zalo Mini App từ assets.
- Họa tiết được tạo bằng code; giao diện có chiều sâu và phối màu hài hòa.
- Nội dung dưới Hero thay đổi linh hoạt theo proposal.
- Toàn bộ section nằm trong `01-overview.html`, không có menu riêng.
- Không lỗi responsive hoặc đường dẫn assets; không ảnh hưởng section khác.
- Có thể preview trên trình duyệt trước khi deploy.

## 9. Báo cáo sau triển khai

Cung cấp danh sách file tạo hoặc sửa, mô tả thay đổi, ảnh preview desktop và mobile, kết quả kiểm tra responsive và hiệu năng, cùng các vấn đề còn tồn tại. **Không tự động deploy khi chưa được Project Owner phê duyệt.**
