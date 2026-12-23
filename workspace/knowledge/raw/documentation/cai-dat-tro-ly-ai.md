---
title: "Trợ lý AI"
source_url: https://docs.cnvcdp.com/cai-dat/tro-ly-ai
crawled_at: 2026-12-08T09:33:23.939Z
source_type: public_documentation
---

# Trợ lý AI

# Trợ lý AI

## Trang này để làm gì

Trợ lý AI là khung chat trong CNV CDP: bạn hỏi bằng tiếng Việt, trợ lý tra dữ liệu, trả lời và thao tác thay bạn ngay trên trang đang mở. Trang này hướng dẫn phần dùng chung ở mọi module: mở trợ lý, khung chat, chọn model, cách trợ lý xin xác nhận, quyền, AI Credit và xem hội thoại của mọi thành viên. Trợ lý làm được gì ở từng module xem ở trang riêng của module đó.
Đường dẫn: nút Trợ lý AI trên các trang của module có trợ lý. Hội thoại của mọi thành viên: Cài đặt → Trợ lý AI → Hội thoại .

## Module nào có trợ lý

| Module | Trang có trợ lý | Nút Trợ lý AI | Hướng dẫn |
| --- | --- | --- | --- |
| Game | 8 trang tổng Gamification và Game Builder | Góc phải tiêu đề trang; ở Kho game, Kho giao diện là cạnh ô tìm kiếm; ở Game Builder là cạnh trạng thái game | [Trợ lý AI Game](/chien-dich/gamification-tro-ly-ai) |
| Segment | Segment, chi tiết segment, Nhật ký, Sự kiện tồn đọng, Ads Audience, chi tiết audience, Kết nối quảng cáo | Góc phải tiêu đề trang | [Trợ lý AI Segment](/khach-hang/segment-tro-ly-ai) |
| Data Hub | Trang chi tiết một Data Hub, kể cả khi đang xem bảng hay dashboard | Bên phải thanh tên Data Hub | [Trợ lý AI Data Hub](/data-hub/tro-ly-ai) |
Trợ lý tự đổi chế độ theo trang đang mở: mỗi trang chỉ làm được các việc của module đó, và ở trang chi tiết thì chỉ làm việc với đối tượng đang mở.

## Quyền dùng Trợ lý AI

Mỗi module có Trợ lý AI cần một quyền riêng ở Cài đặt → Vai trò , nhóm Trợ lý AI , cột Tạo : Dùng trợ lý ở Chiến dịch , Dùng trợ lý ở Segment , Dùng trợ lý ở Game , Dùng trợ lý ở Data Hub . Vai trò thiếu quyền của module nào thì các trang của module đó không có nút Trợ lý AI. Chủ cửa hàng luôn có đủ các quyền này.

[Image: Nhóm quyền Trợ lý AI trong màn sửa vai trò]
Nhóm quyền Trợ lý AI khi sửa vai trò. Ảnh chụp thực tế.
- Nhóm Trợ lý AI - bấm để mở danh sách quyền.

- Ô ở cột Tạo - tích để vai trò thấy nút Trợ lý AI ở module đó.

- Hội thoại của mọi thành viên - không liên quan tới nút Trợ lý AI: cột Danh sách cho xem danh sách hội thoại của mọi thành viên, cột Xem cho mở đọc nội dung - xem [Hội thoại của mọi thành viên](#hoi-thoai).

Quyền này chỉ cho phép mở trợ lý. Trợ lý xem và sửa dữ liệu bằng quyền của chính người đang chat, và chỉ ở cửa hàng đang mở: người chỉ có quyền xem thì nhờ trợ lý cũng không sửa được gì. Cách tạo vai trò xem ở [Phân quyền](/cai-dat/phan-quyen).

## Khung chat

[Image: Khung chat Trợ lý AI ở màn chào]
Khung chat ở màn chào, trên trang Chiến dịch game. Ảnh chụp thực tế, menu chọn model đang mở.
- Dòng dưới tên Trợ lý AI - trợ lý đang ở trang nào, với đối tượng nào.

- Lịch sử trò chuyện - mở lại cuộc trò chuyện trước.

- Tách thành khung rời / Bám cạnh phải - khung rời kéo được và đổi cỡ được.

- Đóng - hoặc bấm Esc.

- Câu gợi ý - mỗi trang một bộ, bấm để gửi luôn.

- Nút đính kèm - ảnh, âm thanh từ thư viện Media.

- Nút chọn model - xem [Chọn model](#model).

- Ô Nhập yêu cầu - Enter để gửi, Shift + Enter để xuống dòng.

- Tiếp tục cuộc trò chuyện trước? - trang đã có cuộc trò chuyện thì khi mở khung trống, thẻ này hỏi bạn mở lại cuộc gần nhất hay tạo cuộc mới. Việc không liên quan thì nên tạo mới, vì chat dài trong cuộc cũ tốn nhiều AI Credit hơn.

- Chat mới - nút hiện khi cuộc trò chuyện đã có tin nhắn.

- Lịch sử - mỗi trang có lịch sử riêng; ở trang chi tiết thì mỗi đối tượng (một game, một segment, một Data Hub…) có lịch sử riêng. Trang của từng module ghi rõ cách chia.

- Đổi tên cuộc trò chuyện - trong Lịch sử, bấm biểu tượng bút cạnh cuộc trò chuyện, gõ tên mới rồi bấm Enter; bấm Esc để huỷ.

- Trợ lý hỏi lại thì các lựa chọn hiện thành nút trên ô soạn; muốn trả lời khác thì gõ.

- Đính kèm - tối đa 5 file mỗi tin; dán thẳng ảnh PNG, JPG dưới 5 MB vào ô chat được.

- Dưới mỗi câu trả lời là giờ trả lời, tên model đã trả lời và số AI Credit đã tốn.

## Chọn model

Model là AI trả lời bạn. Nút chọn model nằm trong ô soạn, ghi tên model đang dùng.

[Image: Menu chọn model trong ô soạn của khung chat]
Chọn model trong ô soạn. Ảnh chụp thực tế.
- Menu Model trả lời - dấu tích ở model đang chọn; nhãn Mặc định là model chạy khi bạn chưa chọn.

- Nút chọn model - bấm để mở menu.

| Model | Hợp với việc gì | AI Credit |
| --- | --- | --- |
| Claude Sonnet 5.5 (mặc định) | Phần lớn công việc: phân tích số liệu, dựng dashboard, tạo và sửa game, segment | Trung bình |
| Claude Opus 5.5 | Việc khó, nhiều bước: phân tích sâu nhiều nguồn số liệu, yêu cầu dài nhiều điều kiện, hoặc khi Sonnet trả lời chưa đạt | Cao nhất |
| Claude Haiku 5.5 | Việc nhanh, đơn giản: tra một con số, tìm một dòng, đổi tên | Thấp nhất |

- Tên model dưới mỗi câu trả lời cho biết model nào đã trả lời câu đó.

- Đổi model áp dụng từ tin nhắn tiếp theo. Lúc trợ lý đang trả lời thì không đổi được.

- Mỗi cuộc trò chuyện nhớ model của nó: mở lại cuộc cũ thì ô soạn chuyển về model của cuộc đó. Bấm Chat mới thì cuộc mới dùng model đang hiện trong ô soạn.

- Model dự phòng: model đã chọn tạm thời không dùng được (quá tải, hết hạn mức) thì trợ lý trả lời câu đó bằng GPT-5.2. Dưới câu trả lời ghi GPT-5.2 kèm dấu ⓘ, rê chuột vào để xem lời giải thích. Câu sau trợ lý vẫn thử model bạn đã chọn.

## Trợ lý xin xác nhận trước khi thay đổi

| Yêu cầu | Cách trợ lý làm |
| --- | --- |
| Đã rõ giá trị (vd đổi tên) | Làm ngay rồi báo lại kết quả |
| Chưa có con số, nói chung chung (vd “cho đẹp hơn”) | Đề xuất cụ thể rồi hỏi lại bạn |
| Việc phải xem trước, như xoá hay tạo game, tạo segment | Dựng bản xem trước kèm nút đồng ý hoặc sửa lại; chỉ làm khi bạn đồng ý |
Việc nào phải xem trước khác nhau theo module và được liệt kê ở trang của từng module. Bạn đổi ý sau bản xem trước, hoặc dữ liệu vừa bị sửa ở chỗ khác, thì trợ lý dựng bản xem trước mới và hỏi lại.

## AI Credit

Mỗi câu trả lời tốn AI Credit, kể cả câu chỉ hỏi số liệu. Số đã tốn hiện dưới từng câu trả lời; tổng theo cuộc trò chuyện xem ở [Hội thoại](#hoi-thoai), từng lần trừ xem ở Cài đặt → AI credits , tab Lịch sử tiêu . Cách tính xem ở [Credit, Token & AI Credit](/bat-dau/credit-token).
Để tốn ít AI Credit:

- Hỏi rõ ngay từ đầu: đối tượng, khoảng thời gian, con số cụ thể. Trợ lý phải hỏi lại là thêm một lượt.

- Việc mới thì mở cuộc trò chuyện mới. Cuộc trò chuyện dài tốn nhiều hơn, và trợ lý dễ lẫn với việc cũ.

- Việc đơn giản thì chọn Claude Haiku 5.5; chỉ chọn Claude Opus 5.5 cho việc khó - xem [Chọn model](#model).

Hết AI Credit thì khung chat báo Không còn AI credit để sử dụng kèm nút Nạp AI credit .

## Hội thoại của mọi thành viên

Trong khung chat, mỗi người chỉ thấy cuộc trò chuyện của chính mình. Trang Hội thoại cho chủ cửa hàng và người được cấp quyền xem mọi cuộc trò chuyện với AI trong cửa hàng: ai đã hỏi gì, AI trả lời ra sao và tốn bao nhiêu AI Credit.
Đường dẫn: Cài đặt → Trợ lý AI → Hội thoại .
Quyền xem hội thoại
Vai trò cần quyền Hội thoại của mọi thành viên ở nhóm Trợ lý AI ([ảnh ở mục Quyền](#quyen)): cột Danh sách để vào trang, cột Xem để mở nội dung từng hội thoại. Chỉ có Danh sách thì thấy bảng nhưng không mở được hội thoại. Chủ cửa hàng luôn có đủ hai quyền này.

### Danh sách hội thoại

[Image: Trang Hội thoại trong Cài đặt Trợ lý AI]
Trang Hội thoại. Ảnh chụp thực tế; tên người tạo đã thay bằng tên mẫu.
- Tìm kiếm - tìm theo tên hội thoại.

- Bộ lọc - theo Người tạo, Ứng dụng, Ngày sử dụng, Phản hồi gần nhất.

- Tên hội thoại - bấm để xem chi tiết; dòng nhỏ bên dưới mở đối tượng của hội thoại.

- AI credits đã dùng - tổng AI Credit của cả hội thoại.

| Cột | Nội dung |
| --- | --- |
| Hội thoại | Tên cuộc trò chuyện. Dòng nhỏ bên dưới là đối tượng hội thoại gắn với (chiến dịch, segment, audience, Data Hub, game hoặc khách hàng), bấm để mở; hội thoại ở trang danh sách hay trang tổng thì không có dòng này |
| Người tạo | Thành viên đã trò chuyện |
| Ứng dụng | Nơi dùng AI. Ngoài các module có trợ lý (Game, Segment, Ads Audience, Data Hub), bảng còn có Automation (node [AI nâng cao](/chien-dich/hanh-dong-ai-nang-cao) và trợ lý chiến dịch), Vibe Code và các tính năng AI ở trang Khách hàng, Tracking |
| Ngày sử dụng | Lúc bắt đầu cuộc trò chuyện |
| Phản hồi gần nhất | Lúc có tin nhắn gần nhất |
| AI credits đã dùng | Tổng AI Credit của cuộc trò chuyện |
Tab lưu bộ lọc và Cài đặt cột dùng như ở các danh sách khác - xem [Giao diện chung](/bat-dau/giao-dien).

### Xem chi tiết hội thoại

Bấm tên hội thoại, hoặc bấm vào dòng, để mở khung xem ở bên phải.

[Image: Khung xem chi tiết một hội thoại]
Xem chi tiết hội thoại. Ảnh chụp thực tế; tên người hỏi đã thay bằng tên mẫu.
- Tên hội thoại, người tạo và đối tượng - bấm tên đối tượng để mở trang của nó.

- AI credits đã dùng - tổng của cả hội thoại.

- Câu hỏi của thành viên - kèm tên người hỏi và ảnh, âm thanh đính kèm.

- Câu trả lời - dưới mỗi câu là giờ, model đã trả lời và số AI Credit của câu đó.

- Chế độ chỉ xem - không gửi tin hay trò chuyện tiếp được ở đây.

- Lượt trả lời bị lỗi hiện thành ô báo lỗi, kèm nội dung lỗi, ngay dưới câu hỏi.

- Câu trợ lý hỏi lại hiện kèm các lựa chọn đã đưa ra cho người hỏi.

- Câu chạy model dự phòng có dấu ⓘ sau tên model, rê chuột vào để xem model nào đã không dùng được.

- Hội thoại dài chỉ tải các tin gần nhất; bấm Xem tin cũ hơn ở đầu khung để tải thêm.

- Ảnh đính kèm không tải được nữa thì hiện Ảnh không còn .

- Gửi link cho người khác: mở hội thoại từ trang Hội thoại thì đường dẫn trên trình duyệt trỏ đúng hội thoại đó; người nhận có quyền Xem mở link là thấy ngay.

- Mở từ trang AI credits: bấm tên hội thoại ở tab Lịch sử tiêu , hoặc ở thẻ Top 5 hội thoại tốn credit nhất của tab Tổng quan , cũng mở khung xem này (cần quyền Xem).

## Lưu ý khi dùng

- Trợ lý trả lời chưa đúng thì nói rõ chỗ sai ngay trong cuộc trò chuyện, trợ lý sẽ tra lại dữ liệu.

- Mỗi câu hỏi mới trợ lý lấy dữ liệu mới , nên số có thể khác câu trả lời trước nếu dữ liệu vừa thay đổi.

- Số liệu dùng để ra quyết định thì đối chiếu lại với báo cáo trên trang. Đề xuất của trợ lý là gợi ý; áp dụng hay không là bạn quyết định.

- Câu hỏi ngoài phạm vi của module (kiến thức chung, dịch thuật, lập trình) sẽ bị từ chối.

## Lỗi thường gặp

| Hiện tượng | Nguyên nhân | Cách xử lý |
| --- | --- | --- |
| Không thấy nút Trợ lý AI | Trang đó chưa có trợ lý (xem [bảng module](#module)), hoặc vai trò của bạn chưa có quyền dùng trợ lý ở module đó | Mở trang có trợ lý; thiếu quyền thì nhờ chủ cửa hàng tick quyền ở nhóm Trợ lý AI - xem [Quyền dùng Trợ lý AI](#quyen) |
| Trợ lý báo bạn không có quyền xem hoặc làm việc đó | Vai trò của bạn ở cửa hàng không có quyền đó | Nhờ chủ cửa hàng cấp thêm quyền của module |
| Khung chat báo “Không còn AI credit để sử dụng” | Số dư AI Credit không đủ cho yêu cầu | Bấm Nạp AI credit rồi gửi lại |
Lỗi riêng của từng module xem ở trang hướng dẫn của module đó.

## Bước tiếp theo

- [Trợ lý AI Game](/chien-dich/gamification-tro-ly-ai)

- [Trợ lý AI Segment](/khach-hang/segment-tro-ly-ai)

- [Trợ lý AI Data Hub](/data-hub/tro-ly-ai)

- [Credit, Token & AI Credit](/bat-dau/credit-token)
