# Issue tracker: GitHub

Specs và tickets của repo này nằm trong GitHub Issues của `Gofibo/CNV-PROPOSAL`. Dùng `gh` để đọc và ghi. Trước lần tạo issue đầu tiên trong một phiên, chạy `gh repo view --json nameWithOwner` để xác nhận đúng repo.

## Thao tác

- Tạo issue: `gh issue create --title "..." --body-file <path>`. Dùng file UTF-8 cho nội dung nhiều dòng.
- Đọc issue và bình luận: `gh issue view <number> --json number,title,body,labels,comments`.
- Liệt kê issue: `gh issue list --state open --json number,title,labels` và lọc theo nhãn khi cần.
- Tạo sub-issue: `gh issue create --parent <parent> ...` hoặc `gh issue edit <parent> --add-sub-issue <child>`.
- Khai báo phụ thuộc: `gh issue edit <child> --add-blocked-by <blocker>`. Nếu repo không hỗ trợ dependencies, ghi `Blocked by: #<number>` ở đầu nội dung ticket.
- Gắn nhãn: `gh issue edit <number> --add-label "<label>"`. Ánh xạ nhãn nằm trong `triage-labels.md`.
- Đóng issue: ghi kết quả bằng bình luận rồi dùng `gh issue close <number>`.

Khi một skill yêu cầu “publish to the issue tracker”, tạo GitHub Issue trong repo này. Khi cần đọc ticket, đọc cả nội dung và bình luận. PR không thuộc hàng đợi triage của repo.

## Spec và tickets

`to-spec` tạo một issue chứa spec. `to-tickets` tạo từng ticket có tiêu chí nghiệm thu và quan hệ chặn; ưu tiên sub-issue của spec và GitHub dependencies. Chỉ ticket không còn blocker mở mới sẵn sàng triển khai.
