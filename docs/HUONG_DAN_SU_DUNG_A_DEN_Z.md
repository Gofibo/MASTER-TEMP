# Hướng dẫn sử dụng GOFIBO Proposal Builder (Từ A đến Z)

> **Phiên bản áp dụng:** `1.2.0` (macOS Apple Silicon / Intel & Windows 64-bit)  
> **Đối tượng đọc:** Kinh doanh, Tư vấn giải pháp (Sales / BA / Pre-sales) — **không cần biết lập trình**.

---

## Mục lục

1. [Tổng quan: App này làm được gì?](#1-tổng-quan-app-này-làm-được-gì)
2. [Cài đặt & Khởi chạy lần đầu (macOS & Windows 64-bit)](#2-cài-đặt--khởi-chạy-lần-đầu-macos--windows-64-bit)
3. [Làm một Proposal hoàn chỉnh (Màn hình Proposal)](#3-làm-một-proposal-hoàn-chỉnh-màn-hình-proposal)
4. [Dựng Mini App mô phỏng & Nhập dữ liệu bằng AI (Màn hình Mini App Builder)](#4-dựng-mini-app-mô-phỏng--nhập-dữ-liệu-bằng-ai-màn-hình-mini-app-builder)
5. [Lập Báo giá phần mềm SaaS chuyên nghiệp (Màn hình Quote Builder)](#5-lập-báo-giá-phần-mềm-saas-chuyên-nghiệp-màn-hình-quote-builder)
6. [Quản lý Thư viện & Mở rộng loại Section mới (Màn hình Thư viện)](#6-quản-lý-thư-viện--mở-rộng-loại-section-mới-màn-hình-thư-viện)
7. [Đưa Proposal lên Web qua GitHub & Cloudflare (Màn hình Cài đặt)](#7-đưa-proposal-lên-web-qua-github--cloudflare-màn-hình-cài-đặt)
8. [Theo dõi lượt xem khách hàng, Giới hạn thời hạn link & App điện thoại (Màn hình Tracking)](#8-theo-dõi-lượt-xem-khách-hàng-giới-hạn-thời-hạn-link--app-điện-thoại-màn-hình-tracking)
9. [Quản lý dữ liệu, Sao lưu & Xử lý lỗi thường gặp (FAQ)](#9-quản-lý-dữ-liệu-sao-lưu--xử-lý-lỗi-thường-gặp-faq)

---

## 1. Tổng quan: App này làm được gì?

**GOFIBO Proposal Builder** là ứng dụng chạy ngay trên máy tính Mac hoặc Windows, giúp bạn tạo nhanh một trang **Proposal web tương tác** gửi khách hàng bằng cách lắp ghép các phần có sẵn thay vì làm lại từ đầu.

### 6 màn hình chính trên thanh điều hướng

| Màn hình | Dùng để làm gì? |
|---|---|
| **Proposal** | Tạo, lắp ghép các phần (Tổng quan, Mini App, Loyalty, POS, CDP, CRM, Báo giá, các phần tự tạo…), xem trước máy tính/điện thoại và xuất bản cho khách. |
| **Mini App Builder** | Dựng bản mô phỏng Zalo Mini App theo đúng màu, logo, sản phẩm, ưu đãi của từng khách (hỗ trợ dùng AI nhập hàng loạt sản phẩm + tự ghép ảnh theo mã SKU). |
| **Quote Builder** | Lập báo giá phần mềm SaaS linh hoạt nhiều giai đoạn (giá niêm yết, chiết khấu, tặng miễn phí, phí theo lưu lượng Token, lộ trình thanh toán), xuất vào Proposal hoặc in PDF A4. |
| **Thư viện** | Kho chứa tất cả các phần (Section), luồng Loyalty (Element), bảng giá gốc (Báo Giá) và gói tính năng Mini App (Tính Năng). Có thể tự tạo thêm loại Section mới bất cứ lúc nào. |
| **Tracking** | Xuất bản proposal lên mạng, tạo link riêng cho từng khách, **giới hạn thời gian hiển thị / khóa link**, xem khách mở bao nhiêu lần, đọc phần nào lâu nhất. |
| **Cài đặt** | Kết nối GitHub + Cloudflare trong 5 bước có hướng dẫn (có tên miền riêng hoặc dùng link miễn phí đều được), kết nối điện thoại xem tracking. |

### Luồng làm việc chuẩn từ đầu đến cuối

```text
[1. Chuẩn bị nguyên liệu (nếu cần)]
   ├── Dựng Mini App của khách (Mini App Builder) ──► Đưa vào Thư viện & Duyệt
   ├── Lập Báo giá SaaS của khách (Quote Builder) ──► Đưa vào Thư viện & Duyệt
   └── Nhập trang tự do do AI làm (Tổng quan, CRM, Case Study...) ──► Thư viện & Duyệt

[2. Lắp ghép Proposal (Màn hình Proposal)]
   └── Chọn tên khách, hồ sơ người tư vấn, logo khách ──► Lắp các phần ──► Xem trước 1440px / 390px

[3. Gửi khách & Theo dõi]
   ├── Cách A (Offline): Bấm "Xuất proposal" ──► Mở thư mục gửi file (nhấp đúp index.html là xem)
   └── Cách B (Online + Tracking): Bấm "Xuất bản & tạo link" ──► Chọn thời hạn link ──► Gửi link cho khách
       └── Theo dõi lượt xem trên máy tính hoặc App điện thoại (PWA)
```

---

## 2. Cài đặt & Khởi chạy lần đầu (macOS & Windows 64-bit)

### 2.1. Cài trên máy Mac (macOS)
1. Chọn đúng bộ cài theo chip máy Mac của bạn:
   - **Mac chip M1 / M2 / M3 / M4:** mở file `GOFIBO Proposal Builder-1.2.0-arm64.dmg`
   - **Mac chip Intel:** mở file `GOFIBO Proposal Builder-1.2.0.dmg`
2. Kéo biểu tượng **GOFIBO Proposal Builder** vào thư mục **Applications**.
3. Mở app từ **Applications** (hoặc Spotlight).
   - *Lưu ý lần mở đầu tiên:* Vì ứng dụng nội bộ chưa ký chứng chỉ Apple, nếu macOS báo *"không thể mở vì nhà phát triển chưa được xác minh"*, hãy **nhấp chuột phải vào app → chọn Open → bấm Open** (hoặc vào *System Settings → Privacy & Security → Open Anyway*). Chỉ cần làm đúng 1 lần duy nhất.

### 2.2. Cài trên máy Windows 64-bit
1. Nhấp đúp file `GOFIBO Proposal Builder Setup 1.2.0.exe`.
2. *Lưu ý lần mở đầu tiên:* Nếu Windows hiện màn hình xanh **Windows protected your PC (SmartScreen)**, bấm chữ **More info** → bấm nút **Run anyway**.
3. Chọn thư mục cài đặt → bấm **Install** → xong bấm **Finish** (app tự tạo biểu tượng ngoài Desktop và Start Menu).

### 2.3. Chọn Thư mục dữ liệu (Workspace) ở lần mở đầu tiên
Ngay lần mở đầu tiên, app sẽ hỏi **chọn thư mục lưu dữ liệu**:
- **Tạo một thư mục mới trống** (ví dụ `Documents/GOFIBO-Workspace`) nằm **ngoài** thư mục cài app rồi bấm **Dùng thư mục này**.
- App sẽ tự chép sẵn thư viện mẫu vào đó.
- **Lợi ích:** Sau này khi cập nhật lên phiên bản app mới hơn, **toàn bộ proposal, khách hàng, báo giá và thư viện bạn đã làm sẽ nằm an toàn trong Workspace, không bao giờ bị mất**.
- *Nếu lỡ chọn nhầm thư mục chưa trống:* App sẽ báo và cho bấm **Chọn thư mục khác** để chọn lại ngay.
- *Muốn mở hoặc đổi thư mục dữ liệu về sau:* Trên thanh menu trên cùng của phần mềm, vào mục **Dữ liệu** → chọn **Mở thư mục dữ liệu trong Finder/Explorer** hoặc **Đổi thư mục dữ liệu...**. Bạn cũng có thể xem đường dẫn đang dùng trong màn **Cài đặt**.

---

## 3. Làm một Proposal hoàn chỉnh (Màn hình Proposal)

### Bước 1: Tạo Proposal mới & dùng Hồ sơ người tư vấn
1. Vào màn hình **Proposal**.
2. Nhập **Tên khách hàng** (ví dụ: *RedWok*).
3. Ở khung **Thông tin người làm proposal**:
   - **Lần đầu tiên:** nhập Tên, Email, Zalo và chọn file **Logo người tư vấn** (PNG, JPG, WEBP hoặc SVG).
   - **Từ lần thứ 2 trở đi:** bạn **không cần nhập lại hay tìm lại file logo**! Chỉ cần **bấm vào ô Tên, Email hoặc Zalo**, danh sách các hồ sơ bạn đã từng dùng sẽ tự xổ xuống → **bấm chọn 1 cái** là tự điền đầy đủ Tên, Email, Zalo và gắn sẵn Logo cũ.
   - Bạn có thể lưu nhiều hồ sơ khác nhau (ví dụ khi đại diện các công ty/đối tác khác nhau) hoặc bấm dấu `×` để xóa hồ sơ không dùng nữa.
4. Bấm **Tạo proposal**. Trang **Tổng quan** mặc định sẽ được thêm sẵn.

> **Quy tắc hiển thị Logo trên Proposal gửi khách:**  
> - **Góc trên bên trái Header** & **Góc dưới bên phải Footer**: hiển thị **Logo của người làm proposal** (hoàn toàn không fix cứng logo của bất kỳ đơn vị nào).  
> - **Góc trên bên phải Header** & các ô logo khách trong nội dung: hiển thị **Logo của khách hàng**.

### Bước 2: Gắn Logo khách hàng & sửa thông tin tư vấn (nếu cần)
- Kéo thả file logo khách hàng vào ô vuông bên trái (hoặc bấm vào ô để chọn file). Muốn gỡ bấm **Bỏ logo**.
- Muốn đổi thông tin người làm proposal sau khi đã tạo: bấm **Sửa thông tin người làm proposal** (cũng có danh sách chọn lại hồ sơ cũ và nút *Bỏ chọn logo*).

### Bước 3: Thêm & sắp xếp các phần (Section) và Luồng Loyalty
1. Bấm **+ Thêm phần** → hộp thoại chọn module mở ra.
   - **Tìm kiếm nhanh:** gõ từ khóa vào ô tìm kiếm (không cần gõ dấu tiếng Việt, tìm theo tên, mã, mô tả, từ khóa).
   - **Lọc theo loại & thẻ:** bấm các nút lọc loại (POS, CDP, CRM, Mini App, Báo giá, hoặc các loại Section tự tạo) và lọc theo thẻ.
   - Bấm **Xem trước** để kiểm tra trước, bấm **Thêm** để đưa vào proposal.
2. **Đổi trang Tổng quan khác:** tại dòng Tổng quan, bấm **Đổi trang khác** (có sẵn ô tìm kiếm + lọc thẻ).
3. **Thêm luồng Loyalty:** khi bật phần Loyalty, bấm **+ Thêm luồng** → có sẵn **ô tìm kiếm**, **8 nút nhóm chương trình** (*Khách mới, Tích điểm, Sinh nhật, Minigame…*) và **lọc thẻ automation (`LOY-`, `MES-`)**.
4. **Sắp xếp & bật/tắt:**
   - Gõ trực tiếp vào ô tên ở mỗi dòng để **đổi tên tab** hiển thị trên thanh menu proposal.
   - Kéo biểu tượng nắm `⠿` hoặc bấm mũi tên `↑` `↓` để đổi thứ tự.
   - Gạt công tắc để **tắt tạm** một phần (phần tắt sẽ không xuất ra bản gửi khách, nhưng vẫn giữ nguyên để bật lại khi cần).

### Bước 4: Xem trước & Sửa tay nội dung riêng cho khách
- Nửa màn hình bên phải là khung **Xem trước** trực tiếp. Chuyển nhanh giữa **Máy tính (1440px)** và **Điện thoại (390px)** để kiểm tra giao diện.
- Nếu muốn chỉnh sửa chữ/số liệu trực tiếp trong một section chỉ riêng cho khách này: bấm **Mở file** → file HTML sẽ mở bằng trình sửa trên máy bạn → sửa và bấm Save (`Cmd+S` / `Ctrl+S`), khung xem trước tự cập nhật.
- Phần đã chỉnh tay sẽ có nhãn **Đã sửa tay** và **không bao giờ bị ghi đè** khi bạn đổi thứ tự, đổi logo hay xuất lại. Nếu thư viện có phiên bản mới hơn, app hiện nhãn *"Thư viện có bản mới"* kèm nút **Lấy bản mới** (và luôn hỏi xác nhận trước khi thay nếu bạn đã sửa tay).

### Bước 5: Xuất Proposal (Offline hoặc Online)
- Mọi thao tác đều **tự động lưu**. Nếu còn mục nào chưa đạt điều kiện (thiếu tên khách, Loyalty bật nhưng chưa có luồng, hoặc có module đang ở trạng thái *Nháp*), app báo đỏ ngay tại chỗ kèm nút **Duyệt** nhanh.
- **Xuất gửi file (Offline):** Bấm **Xuất proposal** → bấm **Mở thư mục**. Gửi trọn thư mục đó cho khách (hoặc nén `.zip`), khách chỉ cần nhấp đúp `index.html` là xem được ngay không cần mạng. Lần xuất trước luôn được giữ lại ở nút **Bản lần trước**.
- **Xuất lên Web & gửi link có Tracking (Online):** Bấm **Xuất bản & tạo link** (xem chi tiết tại [Mục 7](#7-đưa-proposal-lên-web-qua-github--cloudflare-màn-hình-cài-đặt) và [Mục 8](#8-theo-dõi-lượt-xem-khách-hàng-giới-hạn-thời-hạn-link--app-điện-thoại-màn-hình-tracking)).

### Quản lý danh sách Proposal
Tại màn hình danh sách **Proposal**, mỗi thẻ khách hàng có thêm 2 nút gọn ở góc dưới:
- **Nhân bản:** tạo nhanh 1 bản sao cho khách mới cùng ngành (giữ nguyên cấu trúc các phần và luồng, đặt tên khách mới).
- **Xóa:** có hộp thoại xác nhận; dữ liệu được chuyển an toàn vào thư mục `_da-xoa` trong Workspace (không bị xóa mất vĩnh viễn ngay).

---

## 4. Dựng Mini App mô phỏng & Nhập dữ liệu bằng AI (Màn hình Mini App Builder)

### Bước 1: Tạo hồ sơ Mini App cho khách
1. Chuyển sang tab **Mini App Builder**.
2. Nhập **Tên khách hàng**, chọn **Bắt đầu từ nội dung mẫu** (hoặc **Chép từ một khách đã có** để lấy sẵn khung tính năng/dữ liệu gần giống).
3. Bấm **Tạo Mini App**.

### Bước 2: Thiết lập thương hiệu & nhận diện
- Tải **Logo** và **Banner trang chủ** (kéo thả hoặc bấm chọn).
- Chọn **Màu thương hiệu**, **Màu nền app** và **Kiểu góc** (*Vuông / Bo vừa / Bo tròn*) — khung điện thoại bên phải đổi giao diện ngay lập tức.
- Đặt tên **Người dùng mẫu trong app** (ví dụ tên sếp hoặc người liên hệ của khách để khi demo họ thấy tên mình trong app).
- Nếu tắt tính năng **Zalo OA**, nhập thêm **Hotline** cho nút Liên hệ.

### Bước 3: Bật/tắt Tính năng & chọn phiên bản
- Bấm **+ Tính Năng** để thêm tính năng từ thư viện (Sản phẩm, Giỏ hàng, Thanh toán, Ưu đãi, Flash Sale, Tích điểm, Hạng thành viên, Đặt lịch, Tin tức, Zalo OA…).
- Các tính năng phụ thuộc nhau sẽ tự động bật/tắt kèm và hiện thông báo rõ ràng. Tắt rồi bật lại vẫn giữ nguyên dữ liệu cũ.
- Nếu một tính năng có bản cập nhật mới trong thư viện, bạn sẽ thấy nút **Có bản mới · Xem thử** để ghép thử với dữ liệu khách trước khi áp dụng, và luôn có nút **Quay lại bản trước** để khôi phục cả code lẫn dữ liệu cũ nếu không ưng.

### Bước 4: Sửa nội dung & Dùng AI nhập dữ liệu hàng loạt (Sản phẩm, Ưu đãi, Flash Sale, Tin tức)
Tại các tính năng có dữ liệu (*Sản phẩm, Ưu đãi, Flash Sale, Tin tức*), bấm nút **Sửa nội dung**:

#### Cách 1 — Sửa tay từng mục
- **Sản phẩm:** sửa Nhóm hàng, Tên, **Mã SKU** (vd `SP-001`), Giá bán, Giá gốc, Tồn kho, Mô tả, Ảnh.
- **Ưu đãi (Voucher):** sửa Mã nhập, Tên, Mô tả, Kiểu giảm (*Phần trăm* hoặc *Số tiền*), Mức giảm, **Giảm tối đa (trần giảm cho kiểu %)**, Đơn tối thiểu, Số ngày hiệu lực, **Áp dụng cho nhóm hàng** (để trống = mọi nhóm), **Áp dụng cho mã SKU**, và tick chọn **Áp dụng chung với hàng Flash Sale**.
  - *Khi khách demo thử trong Mini App:* nếu đơn chưa đủ điều kiện, app sẽ giải thích rõ bằng tiếng Việt (ví dụ: *"Cần mua thêm 120.000đ"*, *"Chỉ áp dụng cho nhóm Cà phê"*, *"Không áp dụng chung với hàng Flash Sale"*).

#### Cách 2 — Nhập hàng loạt bằng AI (JSON / CSV + Tự ghép ảnh theo SKU) *(Khuyên dùng)*
1. Ở đầu hộp thoại *Sửa nội dung*, bấm nút **Chép mẫu cho AI**.
2. Mở Claude / ChatGPT / Gemini, dán đoạn mẫu vừa chép kèm **file bảng giá / menu / danh sách sản phẩm của khách** và yêu cầu AI xuất ra đúng định dạng JSON hoặc CSV.
3. Quay lại app, bấm nút **Nhập dữ liệu (AI / JSON / CSV + Ảnh)**:
   - Chọn định dạng **JSON (từ AI)** hoặc **CSV (Excel)** và dán nội dung (hoặc chọn file `.json` / `.csv`).
   - Chọn chế độ: **Cập nhật & thêm mới (giữ cũ)** hoặc **Thay toàn bộ danh sách**.
   - *(Nếu có ảnh sản phẩm/tin tức)*: bấm **Chọn cả thư mục ảnh** (hoặc kéo thả nhiều ảnh). **Mẹo:** đặt tên file ảnh trùng **Mã SKU** (ví dụ `SP-001.jpg`, `SP-002.png`) hoặc trùng tên sản phẩm — app sẽ **tự động ghép ảnh vào đúng sản phẩm**!
4. Bấm **Kiểm tra & xem đối chiếu**: app kiểm tra từng dòng, hiện tổng số Thêm mới / Cập nhật / Khớp ảnh / Cảnh báo (Vàng) / Lỗi (Đỏ) mà **chưa ghi đè dữ liệu cũ**.
5. Khi số lỗi = 0, bấm **Áp dụng dữ liệu** → Mini App và khung xem trước cập nhật ngay lập tức!

### Bước 5: Kiểm tra "Nhắc việc" & Xuất Mini App
- Cuối cột trái có mục **Nhắc việc trước khi gửi khách** liệt kê các chỗ còn dùng chữ mẫu. Thay xong thì bấm **Bỏ nhắc**.
- Chọn 1 trong 2 đầu ra (máy sẽ tự bấm thử toàn bộ nút trong app trước khi xuất để đảm bảo không có nút chết):
  1. **Xuất bản gửi khách:** xuất thành 1 thư mục độc lập → bấm **Mở thư mục** để gửi riêng khách xem không cần proposal.
  2. **Đưa vào thư viện proposal:** lưu thành module `SEC-MINIAPP-XXX` vào Thư viện → bấm nút **Duyệt** ngay bên cạnh → quay sang màn **Proposal** bấm *+ Thêm phần* để gắn vào.

---

## 5. Lập Báo giá phần mềm SaaS chuyên nghiệp (Màn hình Quote Builder)

Quote Builder được thiết kế chuyên biệt cho bán hàng phần mềm SaaS (vừa chuẩn theo bảng giá gốc, vừa linh hoạt khi đàm phán riêng cho từng khách).

### Bước 1: Tạo báo giá & Cài đặt chung
1. Vào tab **Quote Builder** → nhập tên khách hàng → bấm **Tạo báo giá** (có thể bấm **Nhân bản** một báo giá cũ cho nhanh).
2. Tải **Logo khách hàng** (nếu định xuất PDF gửi riêng), chỉnh **Tiêu đề**, **Tiêu đề nổi bật**, **Mô tả**, **Ngày báo giá** và **Hiệu lực báo giá (số ngày)** (mặc định 15 ngày — báo giá tự tính ngày hết hạn *Hiệu lực đến DD/MM/YYYY*).

### Bước 2: Quản lý nhiều Giai đoạn (1 đến 6 giai đoạn)
- Mặc định tạo sẵn 2 giai đoạn, bạn có thể bấm **+ Thêm giai đoạn** (tối đa 6), đổi tên, nhập **Tiến độ / Thời gian** (ví dụ: *"Tháng 1–2 · 4 tuần triển khai"*), đổi thứ tự `↑` `↓`, hoặc xóa giai đoạn.
- Mỗi giai đoạn có khối **Chiết khấu cấp giai đoạn** (*Không chiết khấu* / *Giảm %* / *Giảm tiền đ* + *Lý do ưu đãi*, ví dụ *"Ưu đãi ký hợp đồng trong tháng"*).

### Bước 3: Thêm hạng mục từ Bảng giá gốc hoặc Hạng mục báo riêng
1. Bấm **+ Thêm hạng mục** tại giai đoạn muốn thêm.
2. **Tìm kiếm nhanh:** gõ từ khóa vào ô tìm kiếm (không phân biệt dấu) hoặc lọc theo **6 nhóm SaaS**:
   - **Nền tảng Lõi** · **Add-on** · **Tuỳ Biến** · **Vận Hành** · **Token** *(phí theo lưu lượng)* · **Dịch vụ**
3. **Khi có hạng mục đàm phán riêng ngoài bảng giá:** dùng khung **+ Thêm hạng mục báo riêng** ngay trong hộp chọn:
   - Nhập Tên, Chu kỳ (*Năm đầu / 1 lần / Theo tháng / Token lưu lượng*), Đơn vị, Giá năm đầu/1 lần, Giá gia hạn, Ghi chú.
   - **Bỏ tick** *"Lưu luôn vào thư viện giá chung"* → chỉ dùng riêng cho báo giá của khách này.
   - **Tick chọn** *"Lưu luôn vào thư viện giá chung"* → tự lưu vào nhóm *Tuỳ Biến* để các khách sau dùng lại.

### Bước 4: Điều chỉnh giá & Ưu đãi linh hoạt từng dòng
Trên mỗi dòng hạng mục, bạn có thể chỉnh:
- **SL (Số lượng):** số chi nhánh, số tài khoản, số tháng vận hành…
- **Chu kỳ:** *Năm đầu (có gia hạn)*, *Một lần (triển khai/tuỳ biến)*, *Theo tháng*, hoặc *Token / lưu lượng*.
- **Đơn giá năm đầu / 1 lần** và **Đơn giá gia hạn:** khi sửa thấp hơn giá niêm yết gốc, hệ thống tự giữ mốc *Niêm yết* để thể hiện rõ phần tiết kiệm cho khách.
- **5 kiểu ưu đãi cấp dòng:** `Không` · `Giảm %` · `Giảm tiền` · `Tặng miễn phí` *(tùy chọn miễn cả gia hạn)* · `Tặng thêm tháng` + ô **Lý do / điều kiện ưu đãi**.
- **Cần xác nhận giá:** tick vào nếu hạng mục cần kỹ thuật/kinh doanh khảo sát thêm — hệ thống sẽ **tách riêng ra cảnh báo, không cộng nhầm là `0đ`** vào tổng ngân sách cố định.

### Bước 5: Lộ trình thanh toán & Các mục hiển thị
- Khối **Lộ trình thanh toán**: chọn mẫu nhanh (`50% – 50%` hoặc `40% – 40% – 20%`) hoặc tự thêm/sửa từng đợt (hỗ trợ số thập phân như `33.3% / 33.3% / 33.4%`). Hệ thống tự tính số tiền VNĐ chính xác từng đồng và báo nếu tổng khác `100%`.
- Bật/tắt các mục: *Bảng tổng hợp tài chính (4 thẻ KPI: Niêm yết / Tiết kiệm / Thành tiền Năm 1 / Dự kiến gia hạn)*, *Ưu đãi tháng*, *Chế độ sau bán hàng*, *Lưu ý*.

> **Minh bạch tài chính tự động:** Mọi công thức do máy chủ tính toán. Hạng mục **Token / theo lưu lượng** (ZNS, AI Credit…) luôn được tách thành bảng riêng, không trộn lẫn vào tổng tiền đầu tư cố định.

### Bước 6: Xuất báo giá
- **Gắn vào Proposal:** Bấm **Xuất báo giá vào thư viện** → bấm nút **Duyệt** ngay ở chân trang → sang màn **Proposal** bấm *+ Thêm phần* để chọn `SEC-QUOTE-XXX`.
- **Gửi PDF riêng cho khách:** Bấm **Xuất PDF** → trang báo giá chuẩn khổ A4 tự mở hộp thoại in → chọn **Save as PDF** (hoặc *Lưu dưới dạng PDF*).

---

## 6. Quản lý Thư viện & Mở rộng loại Section mới (Màn hình Thư viện)

Màn hình **Thư viện** chia 4 ngăn: **Section** · **Element (Luồng Loyalty)** · **Báo Giá** · **Tính Năng (Mini App)**.

### 6.1. Tự tạo thêm loại Section tự do mới (không cần sửa code)
Ngoài các loại có sẵn (*Tổng quan, Mini App, Loyalty, POS, CDP, CRM, Báo giá*), bạn có thể mở rộng thêm bất kỳ phần mới nào (ví dụ: *Case Study, Hồ sơ năng lực, Lộ trình triển khai, Câu hỏi thường gặp*):
1. Ở ngăn **Section** (hoặc bên trong hộp thoại **+ Nhập module**), bấm nút **+ Loại section mới**.
2. Nhập **Tên loại section** (ví dụ: *Case Study*), tên tab mặc định (tùy chọn), và mã loại (để trống để máy tự sinh mã `SEC-CASESTUDY-...`).
3. Bấm **Tạo loại section**. Ngay lập tức loại mới sẽ hiện trong danh sách lọc, hộp thoại Nhập module và hộp thoại Thêm phần vào Proposal.
4. *(Chỉ xóa được loại tự tạo khi chưa có module hay proposal nào đang sử dụng).*

### 6.2. Nhập module mới hoặc cập nhật bản mới từ AI
1. Đưa cho AI tài liệu hướng dẫn trong thư mục `docs/` (ví dụ `docs/MODULE_AUTHORING.md` hoặc `docs/LOYALTY_FLOW_GUIDELINE.md`) kèm nội dung khách → AI trả về 1 thư mục chứa `index.html` (hoặc `flow.html`) và ảnh/CSS.
2. Vào **Thư viện** → bấm **+ Nhập module** → chọn loại → chọn thư mục AI giao.
3. App tự động kiểm tra ngầm:
   - **Nếu có lỗi:** bấm **Chép danh sách để gửi lại AI** để AI sửa đúng chỗ lỗi.
   - **Nếu đạt:** xem trước ngay trên màn hình, điền Tên, Mô tả, chọn Thẻ → bấm **Lưu vào thư viện** (máy tự cấp mã, trạng thái *Nháp*).
4. Kiểm tra ổn thì bấm **Duyệt** để dùng khi xuất proposal.
5. **Cập nhật bản mới cho module đã có:** bấm **Cập nhật bản mới** ngay trên thẻ module. Mã giữ nguyên, số phiên bản tăng lên, **các proposal cũ đang dùng phiên bản trước không bị ảnh hưởng**.

### 6.3. Nhập gói Tính năng Mini App mới
1. Vào ngăn **Tính Năng** → bấm **+ Nhập tính năng**.
2. Nếu muốn nhờ AI code một tính năng Mini App mới (ví dụ *Vòng quay may mắn*, *Đặt bàn*, *Bảo hành điện tử*): bấm nút **Chép hướng dẫn & khung mẫu cho AI** ngay trong hộp thoại — khung mẫu chỉ cần 3–4 file gọn nhẹ (`feature.json`, `screen.js`, `data.sample.json`, `styles.css`), tự ăn màu thương hiệu/góc/font của từng khách.
3. Chọn thư mục AI giao → app tự kiểm tra & bấm thử → bấm **Lưu bản Nháp** → **Duyệt**.

---

## 7. Đưa Proposal lên Web qua GitHub & Cloudflare (Màn hình Cài đặt)

> **An tâm về bảo mật:**  
> - Kho lưu trữ **GitHub để chế độ Riêng tư (Private 100%)** — người ngoài không xem được danh sách khách hay file nguồn.  
> - **Cloudflare Pages** phát hành website tốc độ cao có HTTPS miễn phí từ kho Private đó.  
> - Đường dẫn mỗi khách tự gắn **mã bảo mật ngẫu nhiên** (ví dụ `/redwok-8f3k2a/`) và có thẻ chặn Google lập chỉ mục (`noindex`).

### 7.1. Trường hợp 1 — Chưa có tên miền (Thiết lập lần đầu trong 5 bước)
Vào màn hình **Cài đặt** → bấm **Bắt đầu thiết lập**:

1. **Bước 1 — Chuẩn bị:** Xem giới thiệu vai trò của GitHub (lưu file) và Cloudflare (website + thống kê). Nếu chưa muốn lên web ngay, bấm *Thiết lập sau, dùng offline*.
2. **Bước 2 — Kết nối GitHub:**
   - Bấm **Kết nối GitHub** → app hiện một mã 8 ký tự và nút **Mở GitHub để cấp quyền** (chưa có tài khoản thì bấm *Sign up* ngay trên trang GitHub).
   - Nhập mã và đồng ý cấp quyền → quay lại app sẽ tự nhận tài khoản.
   - Chọn **Để app tạo repo riêng tư mới (đề xuất)** và đặt tên (mặc định `proposals`).
3. **Bước 3 — Kết nối Cloudflare:**
   - Bấm **Mở Cloudflare để đăng nhập** (chưa có tài khoản thì đăng ký miễn phí và xác nhận email).
   - Bấm **Mở trang cấp quyền Cloudflare** → trang đã điền sẵn đúng 4 quyền cần thiết (*Account Settings Read, Cloudflare Pages Edit, Workers Scripts Edit, D1 Edit*) → chọn tài khoản của bạn → bấm **Continue to summary → Create token → Copy**.
   - Dán mã vào ô trong app và bấm **Kiểm tra & kết nối Cloudflare** (nếu có nhiều tài khoản, chọn tài khoản muốn dùng).
4. **Bước 4 — App tự thiết lập toàn bộ:**
   - Bấm **Tạo website & tracking**. App tự làm lần lượt 6 việc: tạo repo Private → tạo website `https://proposal-xxx.pages.dev` → tạo database D1 → tạo dịch vụ Tracking → nối GitHub Actions tự động cập nhật → xuất trang kiểm tra thử và xác nhận tracking hoạt động 100%.
   - *Nếu mất mạng giữa chừng:* chỉ cần bấm **Tiếp tục thiết lập**, các bước xong rồi sẽ được giữ nguyên, không tạo trùng.
5. **Bước 5 — Hoàn tất:** Sẵn sàng gửi link cho khách ngay bằng địa chỉ `*.pages.dev` miễn phí!

### 7.2. Trường hợp 2 — Đã có (hoặc mới mua) Tên miền quản lý bằng Cloudflare
Sau khi hoàn tất thiết lập ở trên (đang chạy trên `*.pages.dev`), bất cứ lúc nào có tên miền riêng, bạn chỉ cần làm đúng **3 bước** ngay tại thẻ **Tên miền riêng (tùy chọn)** trong màn **Cài đặt**:

1. Mở **Cloudflare Dashboard** → vào **Workers & Pages** → chọn dự án website proposal của bạn → mở tab **Custom domains**.
2. Bấm **Set up a custom domain**, nhập tên miền muốn dùng (ví dụ `proposal.tenmien.vn`) và bấm kích hoạt (Cloudflare tự trỏ DNS và tự cấp HTTPS trong 1–2 phút).
3. Quay lại màn **Cài đặt** của app → nhập `https://proposal.tenmien.vn` vào ô tên miền → bấm **Lưu tên miền & đồng bộ Tracking**.
   - App sẽ **tự động cập nhật cấu hình Tracking trên Cloudflare Worker** để chấp nhận **cả link `*.pages.dev` cũ lẫn tên miền mới**, đảm bảo các link đã gửi trước đó không bị mất số liệu!

### 7.3. Đổi tài khoản hoặc bắt đầu lại từ đầu
Trong màn **Cài đặt**, bấm **Hủy kết nối & thiết lập lại** và xác nhận:
- App chỉ xóa thông tin kết nối GitHub/Cloudflare trên máy để bạn đăng nhập tài khoản khác.
- **Toàn bộ Proposal, Mini App, Báo giá, Thư viện và danh sách Link trên máy vẫn được giữ nguyên.**

---

## 8. Theo dõi lượt xem khách hàng, Giới hạn thời hạn link & App điện thoại (Màn hình Tracking)

### 8.1. Xuất bản & Tạo link gửi riêng cho khách
Bạn có thể bấm **Xuất bản & tạo link** ngay ở cuối màn hình chỉnh Proposal, hoặc bấm **+ Xuất bản & tạo link** trong tab **Tracking**:
1. Chọn **Proposal** cần gửi.
2. Nhập **Người nhận / khách hàng** (ví dụ: *"Anh Minh – GĐ Marketing RedWok"*).
3. Chọn **Giới hạn thời gian hiển thị**:
   - *Không giới hạn* · *7 ngày* · *14 ngày* · *30 ngày* · hoặc *Chọn ngày hết hạn cụ thể*.
4. Chọn **Xuất bản tự động lên GitHub** → bấm **Xuất bản & tạo link**.
5. Chờ ~30–60 giây để app đẩy file sạch lên GitHub (tự loại bỏ `proposal.json` nội bộ) và xác nhận Cloudflare đã cập nhật xong bản mới nhất.
6. Bấm **Sao chép link** gửi khách. Sau khi gửi cho khách (qua Zalo/Email), quay lại bấm nút **Đã gửi** để thống kê tỉ lệ khách mở xem.

> **Mẹo tạo nhiều link cho cùng 1 proposal:** Nếu gửi cùng 1 proposal cho 2 người (ví dụ *Sếp A* và *Trưởng phòng B*), chọn cách tạo **Tạo link cho bản đã online** để lấy 2 link riêng ngay trong 1 giây → bạn sẽ biết chính xác ai đã mở xem!

### 8.2. Cập nhật nội dung online mà KHÔNG đổi link đã gửi
Khi khách góp ý cần sửa báo giá hoặc thêm nội dung vào proposal đã gửi:
1. Sửa proposal như bình thường trong màn **Proposal**.
2. Vào màn **Tracking** → tại dòng link của khách đó, bấm **Cập nhật online**.
3. App xuất bản lại nội dung mới lên đúng đường dẫn cũ — **khách bấm lại link cũ là thấy ngay bản mới, toàn bộ lịch sử lượt xem trước đó vẫn giữ nguyên**.

### 8.3. Gia hạn, Khóa link ngay lập tức & Xóa link
Trên mỗi dòng trong bảng **Tracking**, cột Trạng thái hiển thị rõ nhãn (`Không giới hạn`, `Hạn DD/MM/YYYY`, `Đã hết hạn`, hoặc `Đang khóa`):
- Bấm **Thời hạn / Khóa** để:
  - Gia hạn thêm (*7/14/30 ngày từ hôm nay*, chọn ngày mới, hoặc bỏ giới hạn).
  - Bật **Tạm khóa đường dẫn ngay** nếu muốn ngừng cho xem lập tức (có hiệu lực ngay mà không cần xuất bản lại GitHub!).
  - *Khách hàng thấy gì khi link hết hạn hoặc bị khóa?* Toàn bộ nội dung proposal sẽ được ẩn đi, thay bằng trang thông báo lịch sự kèm logo và nút liên hệ trực tiếp **Email / Zalo** của người tư vấn để xin gia hạn.
- Bấm **Xóa** để gỡ link không dùng nữa khỏi danh sách (tự đồng bộ xóa lên Cloudflare và điện thoại).

### 8.4. Đọc số liệu thống kê chi tiết
- Lọc danh sách theo **7 / 30 / 90 ngày**, tìm theo tên khách/proposal, lọc theo trạng thái (*Đã xem, Chưa xem, Chưa đánh dấu gửi, Đang khóa / Hết hạn*).
- Bấm **Chi tiết** ở một link để xem:
  - Tổng số phiên xem, tổng thời gian xem, độ sâu cuộn cao nhất, lần xem đầu tiên & gần nhất.
  - **Nội dung được xem:** biểu đồ thời gian xem và `%` cuộn của từng tab (*Tổng quan, Mini App, Loyalty, Báo giá…*) — giúp biết khách quan tâm nhất phần nào.
  - **Tương tác:** các nút khách đã bấm.
  - **Lịch sử phiên xem:** danh sách từng lần mở (Máy tính hay Điện thoại, xem bao lâu).

### 8.5. Xem Tracking trên Điện thoại (Mobile PWA)
App điện thoại chỉ đọc thống kê (không lưu khóa quản trị, rất an toàn):
1. Trên máy tính vào **Cài đặt** → bấm **Kết nối điện thoại**.
2. Sao chép **link ghép nối** (chỉ dùng 1 lần, tự hết hạn sau 10 phút — *không gửi link này cho khách*) và gửi sang điện thoại của bạn rồi mở lên.
3. Cài ra màn hình chính như app thật:
   - **iPhone:** mở bằng Safari → bấm nút **Chia sẻ (Share)** → **Thêm vào Màn hình chính (Add to Home Screen)**.
   - **Android:** mở bằng Chrome → menu `⋮` → **Cài đặt ứng dụng (Install app)**.
4. Nếu bị mất điện thoại, vào **Cài đặt → Cài đặt nâng cao → Ngắt tất cả điện thoại** để khóa phiên đăng nhập từ xa (dữ liệu thống kê vẫn nguyên vẹn).

---

## 9. Quản lý dữ liệu, Sao lưu & Xử lý lỗi thường gặp (FAQ)

### Cấu trúc Thư mục dữ liệu (Workspace) trên máy bạn
```text
GOFIBO-Workspace/
├── huong-dan-ai/            ← Toàn bộ tài liệu tham chiếu & bộ Prompt mẫu cho AI (tự cập nhật theo app)
├── library/
│   ├── sections/            ← Các phần proposal (Tổng quan, CRM, Báo giá, loại tự tạo...)
│   ├── loyalty-flows/       ← Các luồng Loyalty
│   ├── mini-app-features/   ← Các gói tính năng Mini App
│   ├── pricing/             ← Bảng giá gốc & hạng mục Tuỳ Biến
│   └── section-types.json   ← Danh sách loại Section tự tạo
├── customers/
│   ├── proposals/           ← Proposal của từng khách (mục đã xóa nằm ở _noi-bo/_da-xoa/)
│   ├── mini-apps/           ← Hồ sơ Mini App từng khách (mục đã xóa nằm ở _da-xoa/)
│   ├── mini-app-exports/    ← Bản Mini App xuất độc lập gửi khách
│   └── quotes/              ← Báo giá SaaS từng khách (mục đã xóa nằm ở _da-xoa/)
└── backups/                 ← Bản sao lưu lúc mới khởi tạo Workspace
```

### Câu hỏi thường gặp

| Tình huống | Cách xử lý nhanh |
|---|---|
| **Lỡ tay bấm Xóa nhầm Proposal / Mini App / Báo giá?** | Không bị mất! Vào menu **Dữ liệu → Mở thư mục dữ liệu**, tìm thư mục `_da-xoa` tương ứng (`customers/proposals/_noi-bo/_da-xoa/`, `customers/mini-apps/_da-xoa/`, hoặc `customers/quotes/_da-xoa/`), chép thư mục khách ra lại và bỏ đuôi thời gian ở cuối tên là khôi phục được. |
| **Muốn sao lưu toàn bộ công việc hoặc chuyển sang máy mới?** | Đóng app → copy nguyên thư mục **Workspace** (ví dụ `GOFIBO-Workspace`) lên Google Drive / ổ cứng rời. Sang máy mới cài app → ở màn chọn thư mục dữ liệu đầu tiên, chọn đúng thư mục đó là có đủ 100% dữ liệu. |
| **Gắn tên miền riêng xong mà Tracking không nhảy số?** | Vào **Cài đặt** → mở thẻ **Tên miền riêng** → nhập lại đúng tên miền `https://...` → bấm **Lưu tên miền & đồng bộ Tracking** để app đồng bộ lại danh sách tên miền cho phép lên Cloudflare Worker. |
| **Điện thoại chưa thấy link mới tạo hoặc trạng thái hết hạn mới sửa?** | Trên máy tính vào **Cài đặt → Cài đặt nâng cao** → bấm **Đồng bộ danh sách link**. |
| **Khi xuất bản lên GitHub báo lỗi quá 5 phút chưa lên web?** | Mở tab **Actions** trong repo GitHub của bạn (có sẵn nút mở trong Cài đặt) để xem Cloudflare Pages đang chạy tới đâu. Đợi xong rồi bấm **Xuất bản lại** là được (không mất dữ liệu). |
| **Windows báo màn hình xanh SmartScreen / macOS báo không mở được app?** | **Windows:** bấm *More info → Run anyway*. **macOS:** chuột phải vào app → *Open → Open* (chỉ cần làm 1 lần đầu tiên sau khi cài). |
