# CNV Knowledge Base

Kho tri thức cho AI Agent tư vấn giải pháp CNV CDP. `raw/` lưu bản trích xuất có thể đối chiếu; `knowledge/` chứa phần tổng hợp theo sản phẩm; `playbooks/` mô tả cách áp dụng vào bài toán kinh doanh. Nội dung trong knowledge/playbooks là lớp diễn giải, không thay thế tài liệu nguồn.

## Nguồn hiện có

- Website tài liệu công khai: <https://docs.cnvcdp.com/>
- Lần crawl gần nhất: xem ngày trong [SOURCE_INDEX.md](SOURCE_INDEX.md) và metadata từng trang raw.
- Không có nội dung nội bộ được đưa vào kho trong lần khởi tạo này.

## Dùng cho Agent

1. Tra `knowledge/product-catalog.md` để định tuyến câu hỏi về module.
2. Tra `knowledge/capability-matrix.md` để xác định năng lực, điều kiện và bằng chứng.
3. Đọc trang module hoặc playbook tương ứng; mọi khẳng định sản phẩm cần dẫn về file raw/URL nguồn.
4. Nếu câu trả lời liên quan cấu hình đang thay đổi, kiểm tra tài liệu gốc mới nhất trước khi tư vấn.

## Cập nhật

- Chạy `python scripts/crawler.py` để crawl lại website.
- Chạy `python scripts/update_knowledge.py` để cập nhật crawl và danh sách tài liệu cần tổng hợp/xác minh.
- `scripts/crawler_runtime.mjs` là runtime Node.js được dùng cho lần thu thập đầu tiên khi môi trường không có Python.
- Sau mỗi lần crawl, đối chiếu `SOURCE_INDEX.md`, cập nhật các trang knowledge có liên quan và ghi thay đổi vào `CHANGELOG.md`.

## Quy ước xác minh

- `Đã xác minh từ docs`: thông tin được ghi rõ trong tài liệu nguồn được dẫn.
- `Cần xác nhận`: nội dung phụ thuộc gói dịch vụ, phiên bản, quyền truy cập, cấu hình tenant hoặc chưa được tài liệu công khai mô tả đủ.
- Không suy diễn cam kết tích hợp, SLA, giá, giới hạn sử dụng hoặc khả năng tùy biến khi nguồn không nói rõ.
