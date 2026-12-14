# Changelog

## 2026-12-08

- Khởi tạo cấu trúc CNV-KNOWLEDGE-BASE.
- Thu thập tài liệu công khai từ docs.cnvcdp.com sang `raw/`, kèm URL và thời gian crawl.
- Tạo Source Index và Knowledge Processing Queue.
- Tạo bản tổng quan sản phẩm, capability matrix, kiến thức module và playbook tham khảo đầu tiên.
- Nội dung nội bộ chưa được nhập; knowledge/playbooks cần được cập nhật khi nguồn đổi hoặc có tài liệu nội bộ được cung cấp.
- Bổ sung 10 playbook Automation riêng, bám theo các use case công khai và thêm hướng dẫn khám phá nhu cầu, thiết kế, kiểm soát và đo lường cho AI Agent.
- Bổ sung 6 playbook Loyalty: thiết kế chương trình, điểm/hạng, ưu đãi có hạn mức, kho quà, mạng lưới đối tác và đối soát/nhắc mã.
- Bổ sung 5 playbook Zalo Mini App: chọn công cụ/ra mắt, thu lead và khảo sát, Loyalty/đổi quà, tracking/cá nhân hóa và tác vụ riêng.
- Bổ sung 6 playbook Facebook Messenger: định tuyến hội thoại, thu lead/nối hồ sơ, quảng cáo Click-to-Messenger, comment-to-Messenger, AI tư vấn và moderation bình luận. Ghi nhận khác biệt giữa giới hạn CNV CDP và tài liệu Meta về cửa sổ sau bình luận để Agent xác minh trước khi tư vấn.
- Bổ sung 6 playbook Affiliate Marketing: thiết kế chương trình, quản lý CTV, attribution link/QR, chính sách hoa hồng, đối soát/chi trả và phân tích hiệu quả/chất lượng.
- Bổ sung playbook cho các module còn lại: Data Hub, Customer 360/Segment, Sales, Zalo OA, Gamification, Integrations/Tracking, CNV Studio/Vibe Code Studio và vận hành nền tảng. Mỗi hướng dẫn liên kết tài liệu nguồn công khai và nêu điều kiện cần xác minh theo tenant.
# 2026-12-08

- Rà soát độ phủ Solution Playbooks và bổ sung use case giao hàng/đơn huỷ, segment tồn sự kiện, nhập file Data Hub, phát triển tệp OA và đo hiệu quả game.
- Thêm `playbooks/PLAYBOOK_AUDIT.md` ghi phạm vi rà soát và các giới hạn cần xác minh theo tenant.
- Đối chiếu lại 5 playbook mới với raw: làm rõ điều kiện gói/quyền và vòng đời replay sự kiện, thêm chạy thử file 20 dòng và phân biệt KPI gợi ý với báo cáo sẵn có.
