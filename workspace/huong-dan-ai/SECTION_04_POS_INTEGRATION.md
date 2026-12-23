# SECTION 04 — POS INTEGRATION

**CNV Master Proposal Template — V1.1 (nháp)**

> **Thay đổi:** thêm mục 1A (Module ID và thẻ gắn).

## 1. Mục tiêu

Trình bày giải pháp kết nối **CNVCDP** với hệ thống POS hiện tại của khách hàng: mô hình kết nối, phạm vi đồng bộ dữ liệu, cơ chế vận hành và giá trị tích hợp. Phong cách **Visual Documentation** ưu tiên infographic, sơ đồ và minh họa dễ hiểu.

Section dùng mô hình Hybrid Template có độ linh hoạt cao. **Section Header là thành phần duy nhất cố định về vị trí và cấu trúc**; mọi nội dung bên dưới được thiết kế theo nội dung tư vấn đã phê duyệt cho từng khách hàng. Không cố định số lượng, thứ tự, hình dạng infographic, số box, bố cục từng khối hay phương pháp minh họa. Toàn bộ giao diện tuân thủ [VISUAL_GUIDELINE.md](VISUAL_GUIDELINE.md).

## 1A. Module ID và thẻ gắn

Quy ước chung: [MASTER_TEMPLATE_DATA_STRUCTURE.md](MASTER_TEMPLATE_DATA_STRUCTURE.md), mục 3A.

| Mục | Giá trị |
| --- | --- |
| Module Key | `section:pos`; bất biến, không phụ thuộc tên file hay số thứ tự hiển thị |
| Manifest | `module.json` cạnh file HTML chính; chỉ module `approved` được chọn vào bản gửi khách |
| Thẻ gốc | `data-module="section:pos"`, `data-module-version`, DOM id `mod-section-pos` |
| Tiền tố CSS | `.pos__*` |
| Slot nhận nội dung | `header`, `blocks` (bố cục dynamic), `media` (infographic, screenshot, mockup) |
| Unit gắn `data-unit` | `block:<id>` (mỗi box/infographic), `zoom:<id>` (ảnh mở phóng to) |
| Phụ thuộc (`requires`) | `shared:tokens`, `shared:base`, `shared:lightbox` (khi có xem phóng to) |

## 2. Visual Design

### 2.1. Phong cách và nền

Dùng **Light UI + Technology Infographic**: hiện đại, chuyên nghiệp, dễ đọc, thể hiện được kết nối công nghệ và luồng dữ liệu, đồng nhất Master Website. Không áp một bố cục infographic cho mọi proposal.

Ưu tiên White `#FFFFFF`, Light Grey `#F5F6FA`, Soft Pink `#FFF3F7`, Soft Violet `#F3EFFF`; có thể dùng Light Gradient:

`linear-gradient(135deg, #FFF3F7 0%, #FFFFFF 50%, #F3EFFF 100%)`

Có thể dùng nền tối cục bộ để nhấn nội dung hoặc infographic. Không bắt buộc cả section chỉ có một loại nền.

### 2.2. Họa tiết

Chọn khi phù hợp: Technology Grid, Dot Matrix, Data Waves, Abstract Curves, Connection Lines, Ambient Glow nhẹ và Gradient Surface. Không bắt buộc dùng đủ. Họa tiết không giảm khả năng đọc; dựng bằng CSS, pseudo-elements hoặc inline SVG, không dùng raster chỉ để trang trí.

### 2.3. Màu và chữ

| Token | Giá trị | Token | Giá trị |
| --- | --- | --- | --- |
| Primary | `#E8365D` | Primary Dark | `#C91E50` |
| Secondary | `#6B5CE7` | Accent Pink | `#FF7AA8` |
| Accent Violet | `#A78BFA` | White | `#FFFFFF` |
| Light Grey | `#F5F6FA` | Soft Pink | `#FFF3F7` |
| Soft Violet | `#F3EFFF` | Heading | `#17192D` |
| Body Text | `#475569` | Muted Text | `#64748B` |
| Border | `#E5E7EB` | Dark Background | `#101322` |

Brand Gradient: `linear-gradient(135deg, #C91E50, #E8365D, #6B5CE7)`. Dùng Design Tokens chung, không tạo bảng màu riêng. Logo và nhận diện của POS được giữ màu thương hiệu gốc.

Font **Be Vietnam Pro** theo hệ Typography chung:

| Thành phần | Desktop | Mobile | Weight |
| --- | ---: | ---: | ---: |
| Eyebrow | 12px | 12px | 600 |
| Section Heading | 40px | 28px | 700 |
| Section Description | 16px | 16px | 400 |
| Content Heading | 24px | 20px | 700 |
| Body Text | 16px | 16px | 400 |
| Caption | 13px | 12px | 400 |

Nhãn và chú thích trong infographic phải đủ lớn để đọc; không giảm chữ quá mức chỉ để ép bố cục.

### 2.4. Layout

Nền section rộng **100%**; container căn giữa, co theo viewport, tối đa **1440px** từ Design Token chung. Padding ngang nằm trong container với `box-sizing: border-box`; nền và họa tiết có thể phủ hết chiều rộng section. Không cố định số cột, tỷ lệ cột hoặc chiều cao toàn section.

| Khoảng cách | Desktop | Tablet | Mobile |
| --- | ---: | ---: | ---: |
| Padding trên/dưới section | 96px | 64px | 48px |
| Padding ngang container | 48px | 24px | 16px |
| Giữa các khối nội dung | 32px | 24px | 24px |

## 3. Section Header — Fixed Layout

Nằm trên cùng, căn giữa, theo thứ tự **eyebrow → heading → description**. Eyebrow trong cấu hình mẫu là `04 — POS INTEGRATION`; số thứ tự lấy từ cấu hình proposal, không hardcode vào section. Eyebrow màu Primary Dark, chữ hoa, letter spacing nhẹ; heading `#17192D`; description `#475569`. Typography và khoảng cách theo Visual Guideline.

Heading và description thay đổi theo POS, hiện trạng công nghệ và giải pháp của từng khách hàng. Không hardcode nội dung cho một hệ POS.

## 4. Content Area — Dynamic Layout

Nội dung dưới Header theo mạch đọc từ trên xuống như tài liệu tư vấn. Từng khối được tự do bố cục một cột, nhiều cột, grid hoặc toàn chiều rộng. Codex có thể dùng heading, đoạn mô tả, infographic, sơ đồ kiến trúc, luồng dữ liệu, kết nối một/hai chiều, bảng, biểu đồ, information card, timeline, process flow, cây phân nhánh, ảnh minh họa, screenshot, mockup hoặc phối hợp chữ và ảnh. Đây là các lựa chọn, không phải danh sách bắt buộc.

Không yêu cầu mỗi nội dung nằm trong box, cũng không bắt buộc toàn section dùng Card Layout. Phương án trình bày phải phục vụ nội dung tư vấn đã phê duyệt.

## 5. Infographic Design

Infographic là hình thức ưu tiên. Phải dựa trên nghiệp vụ thực tế, thể hiện đúng quan hệ hệ thống và hướng truyền/đồng bộ dữ liệu. Dùng icon, logo, connector, nhãn khi cần; hạn chế văn bản dài bên trong sơ đồ. Không thêm node vô nghĩa để trang trí; không cố định vị trí hoặc cấu trúc node. Có thể nhấn CNVCDP hoặc thành phần trọng tâm bằng Brand Gradient, nhưng không bắt buộc CNVCDP ở giữa mọi sơ đồ.

Thành phần dựng bằng code dùng màu, Be Vietnam Pro, icon, radius và spacing của Visual Guideline; connector rõ ràng. Có hai cách triển khai, có thể kết hợp trong cùng section:

- **Code-based:** HTML5, CSS, inline SVG, Vanilla JavaScript nếu cần. Ưu tiên cho sơ đồ dễ thay đổi nội dung và tái bố trí responsive.
- **Asset-based:** infographic thiết kế ngoài lưu trong assets, được giữ phong cách gốc. Không cắt hoặc làm biến dạng ảnh; HTML bao quanh vẫn theo Visual Guideline.

## 6. Responsive

- **Desktop:** bố cục ngang/dọc linh hoạt, tận dụng container tối đa 1440px cho sơ đồ phức tạp.
- **Tablet:** giảm số cột theo chiều rộng thực tế.
- **Mobile:** ưu tiên đọc từ trên xuống, tái bố trí infographic dựng bằng code; không buộc giữ bố cục desktop, không thu nhỏ sơ đồ đến mức không đọc được, không biến dạng ảnh hoặc gây cuộn ngang toàn website. Sơ đồ không thể tái bố trí được phép cuộn **trong container riêng**.

Infographic lớn có thể có nút Fullscreen nhưng không bắt buộc. Nếu cần, ưu tiên component Fullscreen dùng chung của Master Website.

## 7. Độ chính xác của nội dung tư vấn

Chỉ mô tả theo hiện trạng và nhu cầu đã xác minh. Không tự giả định POS có API, hỗ trợ đồng bộ hai chiều hoặc thời gian thực, truy xuất được mọi dữ liệu, hỗ trợ điểm/voucher/Loyalty, hay có chi phí và thời gian tích hợp cụ thể.

Phân biệt rõ **khả năng đã xác minh**, **giải pháp đề xuất** và **điều kiện cần xác minh thêm**. Không tự tạo số liệu, thông số kỹ thuật hoặc cam kết chưa được phê duyệt.

## 8. HTML và assets

Toàn section nằm trong **`04-pos-integration.html`** (tên file chỉ để dễ nhìn; định danh là `section:pos`) cùng `module.json`; không bắt buộc tách infographic thành các HTML riêng như Loyalty Flow Library. Có thể dùng component Master Website. Assets có thể gồm logo POS/đối tác, infographic, screenshot, mockup và ảnh nghiệp vụ.

Không dùng ảnh concept section làm giao diện production; không khai báo lại CSS, font, Design Tokens dùng chung; không tạo header/footer riêng hoặc ảnh hưởng section khác.

## 9. Fixed và Dynamic

| Thành phần | Phạm vi |
| --- | --- |
| Vị trí và cấu trúc Section Header | Fixed |
| Visual Guideline, max-width 1440px, responsive và typography | Fixed |
| Heading và description của Header | Dynamic |
| Cách phối nền và họa tiết | Dynamic |
| Bố cục, số lượng, thứ tự nội dung/box/infographic | Dynamic |
| Loại infographic, nghiệp vụ, ảnh và assets | Dynamic |
| Chiều cao section | Dynamic |

## 10. Tiêu chí nghiệm thu và triển khai

- Header đúng cấu trúc; toàn section đúng Visual Guideline và giới hạn 1440px.
- Mạch đọc hợp lý, infographic trực quan, bố cục phù hợp nội dung tư vấn thực tế và không áp khuôn nghiệp vụ cho mọi khách hàng.
- Không trình bày khả năng tích hợp chưa xác minh như sự thật đã được xác nhận.
- Responsive desktop/tablet/mobile; ảnh không biến dạng; không cuộn ngang trang hoặc xung đột CSS/JavaScript với section khác.

Trước khi thiết kế, Codex đọc Visual Guideline và nội dung tư vấn đã phê duyệt. **Không lập trình khi Specification chưa được phê duyệt. Không tự động deploy website.**
