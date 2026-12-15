# DANH MỤC MÃ USE CASE — BẢN NHÁP 02

> Bản nháp để duyệt. Chưa đưa vào repo.
> Nguồn: 51 mã trong `library/knowledge/playbooks` (trước là `CNV-KNOWLEDGE-BASE/playbooks`) + 10 proposal cũ + danh sách module Mini App trong CLAUDE.md.

## 1. Quy tắc

- **Mã cấp 1** = một đề xuất có thể thành **một chương proposal** hoặc **một module Mini App**. Đây là mã mà mọi thư viện dán nhãn.
- **Mã cấp 2** = playbook chi tiết trong kho knowledge, chỉ dùng cho bước BA (câu hỏi khảo sát, cách thiết kế, điều cần nói rõ). Mỗi mã cấp 2 thuộc **một** mã cấp 1 chính.
- Mã viết `nhóm.tên`, chữ thường, tiếng Anh không dấu. **Đã đặt thì không đổi**; chỉ tên hiển thị (vi/en) được sửa.
- Tham số cụ thể của khách (ví dụ hệ thống POS là KiotViet hay Misa) ghi trong Kế hoạch, **không** tạo mã riêng.
- **Biến thể** (mới, bản 02): một tiện ích nhỏ cùng bản chất với mã đã có thì là biến thể của mã đó, viết `mã:biến-thể`, ví dụ `service.booking:table` (Đặt bàn F&B), `service.treatment_package:pt` (gói PT Fitness), `loyalty.membership:tier_reset`, `sales.multi_store:order_routing`. Biến thể có giá và module riêng nhưng dùng chung chương, luồng và case study với mã gốc. Chỉ lập mã cấp 1 mới khi tiện ích cần một chương hoặc một module riêng.

## 2. Nhóm mã

| Nhóm | Ý nghĩa |
|---|---|
| `frame` | Chương khung của proposal, không phải giải pháp (mở đầu, bối cảnh, ngân sách…) |
| `sales` | Bán hàng, thanh toán trên Mini App |
| `data` | Thu thập và hợp nhất dữ liệu khách hàng |
| `integration` | Đấu nối hệ thống khác |
| `loyalty` | Thành viên, điểm, ưu đãi, game |
| `care` | Chăm sóc, tự động hóa, hội thoại |
| `growth` | Mở rộng mạng lưới khách / người bán |
| `service` | Tiện ích dịch vụ trên Mini App |
| `platform` | Vận hành, gói hỗ trợ, ứng dụng nội bộ |

## 3. Mã cấp 1

Cột "Thư viện" cho biết mã này **có thể** có những gì: MA = module Mini App, LF = luồng/hành trình, SP = mẫu section tài liệu, GI = hạng mục giá, CS = case study. "Đã có" = thứ đang tồn tại ở đâu đó trong repo.

### frame — chương khung

| Mã | Tên vi | Tên en | Thư viện | Thấy trong proposal cũ |
|---|---|---|---|---|
| `frame.hero` | Mở đầu | Introduction | SP | 10/10 (Hero + các trụ cột) |
| `frame.context` | Bối cảnh & cơ hội | Context & opportunity | SP | 5/10 |
| `frame.journey` | Hành trình khách hàng | Customer journey | SP, LF | 5/10 |
| `frame.roadmap` | Lộ trình triển khai theo giai đoạn | Phased roadmap | SP | JIVI |
| `frame.case_studies` | Case study & Mini App tham khảo | Case studies & references | CS | BISCAFUN, SHOPLIFE (QR app tham khảo) |
| `frame.roi` | Giá trị quy đổi / ROI | Value & ROI | SP (có máy tính) | GAS AN PHÁT, VIPGAS |
| `frame.pricing` | Ngân sách | Investment | GI | 9/10 |
| `frame.about_cnv` | Về CNV (khách hàng, đối tác) | About CNV | SP | SHOPLIFE |

### Giải pháp

| Mã | Tên vi | Tên en | Thư viện | Mã cấp 2 (playbook) | Ghi chú |
|---|---|---|---|---|---|
| `sales.miniapp_store` | Bán hàng trên Zalo Mini App | Zalo Mini App store | MA, LF, SP, GI | `zalo_mini_app.choose_and_launch`, `studio.mini_app_homepage`, `sales.order_operations`, `sales.bank_transfer_confirmation` | Có trong H2B |
| `sales.wholesale_pricing` | Mua giá sỉ | Wholesale pricing | MA, GI | — **thiếu playbook** | Tiện ích SHOPLIFE |
| `sales.buy_x_get_y` | Mua X tặng Y | Buy X get Y | MA, GI | — **thiếu playbook** | Tiện ích SHOPLIFE |
| `sales.flash_sales` | Flash Sales | Flash sales | MA, GI | — **thiếu playbook** | Có trong H2B Chung |
| `sales.topup_wallet` | Ví trả trước Top-up | Prepaid top-up wallet | MA, LF, GI | — **thiếu playbook** | SHOPLIFE |
| `data.qr_capture` | Thu thập dữ liệu qua QR (bao bì, thank-you card, QR unique) | QR data capture | LF, SP, CS | `zalo_mini_app.lead_and_survey_capture`, `integrations.web_tracking` | BISCAFUN, SHOPLIFE, KHÀN |
| `data.ecommerce_capture` | Thu thập khách từ sàn TMĐT | Marketplace customer capture | SP, CS | — **thiếu playbook** | BISCAFUN |
| `data.offline_capture` | Thu thập tại sự kiện / cửa hàng | Offline capture | SP, CS | — **thiếu playbook** | BISCAFUN |
| `data.social_capture` | Thu thập từ Facebook / social | Social capture | SP | `facebook_messenger.lead_capture`, `facebook_messenger.comment_to_messenger`, `facebook_messenger.click_to_messenger_sales` | VIPGAS |
| `data.customer_360` | Hồ sơ 360° & phân nhóm | Customer 360 & segments | SP | `customer_360.segment_activation`, `customer_360.journey_diagnosis`, `customer_360.ads_audience`, `data_hub.custom_data_model`, `data_hub.ai_analysis` | KHÀN |
| `integration.pos_erp_sync` | Đồng bộ POS / ERP / CRM | POS / ERP sync | SP, GI | `integrations.external_connectors`, `data_hub.sync_and_source_of_truth`, `automation.customer_data_sync` | Tham số: KiotViet, Misa… |
| `loyalty.membership` | Thành viên, điểm & hạng | Membership, points & tiers | MA, LF, SP | `loyalty.program_design`, `loyalty.points_and_tiers`, `zalo_mini_app.loyalty_and_rewards`, `automation.tier_upgrade_congratulations` | LOY-002-earn-points (demo) |
| `loyalty.vouchers` | Voucher & khuyến mãi | Vouchers & promotions | MA, LF, SP | `loyalty.controlled_promotion`, `loyalty.promotion_operations`, `loyalty.reward_catalogue`, `automation.voucher_expiry_reminder` | LOY-001-point-redemption (demo), METRANG |
| `loyalty.partner_rewards` | Mạng lưới ưu đãi đối tác | Partner reward network | SP | `loyalty.partner_reward_network` | |
| `loyalty.gamification` | Game nhận quà | Gamification | MA, LF, GI | `gamification.game_campaign_design`, `gamification.prize_budget`, `automation.purchase_game_play` | METRANG |
| `care.automation` | Chăm sóc cá nhân hóa tự động | Personalised automation | LF, SP | `automation.welcome_new_customer`, `automation.birthday_reward`, `automation.winback_lapsed_customer`, `automation.post_purchase_review`, `automation.multi_step_onboarding`, `automation.unpaid_order_reminder`, `zalo_oa.message_journeys` | 6/10 proposal |
| `care.omnichannel_chat` | Chat đa kênh & AI | Omnichannel chat & AI | SP, GI | `facebook_messenger.ai_sales_assistant`, `facebook_messenger.welcome_and_routing`, `facebook_messenger.comment_moderation` | SHOPLIFE, TỔNG KHO SÁCH |
| `care.zalo_oa_growth` | Phát triển kênh Zalo OA | Zalo OA growth | SP, GI | `zalo_oa.channel_readiness` | |
| `growth.affiliate` | Affiliate | Affiliate | MA, LF, SP, GI | `affiliate.program_launch`, `affiliate.commission_design`, `affiliate.recruit_and_manage_members`, `affiliate.payout_and_reconciliation`, `affiliate.performance_and_quality` | 4/10 proposal |
| `growth.referral` | Giới thiệu bạn bè (Referral) | Referral | MA, LF, SP | `affiliate.referral_attribution` | TRẦN VŨ |
| `growth.agent_network` | Mạng lưới đại lý | Agent / reseller network | MA, SP | — **thiếu playbook** | H2B Đại lý |
| `service.booking` | Đặt lịch | Booking | MA, LF | `zalo_mini_app.custom_service_flow` | Module dự kiến |
| `service.warranty` | Bảo hành điện tử | E-warranty | MA, LF | — **thiếu playbook** | Module dự kiến |
| `service.store_locator` | Tìm cửa hàng | Store locator | MA | — **thiếu playbook** | Module dự kiến |
| `service.contact` | Liên hệ | Contact | MA | — **thiếu playbook** | Module dự kiến |
| `service.fnb_menu` | Menu F&B / gọi món | F&B menu | MA | — **thiếu playbook** | Module dự kiến |
| `service.treatment_package` | Thẻ liệu trình | Treatment package | MA, LF | — **thiếu playbook** | Module dự kiến (spa) |
| `platform.operations` | Gói vận hành | Managed operations | GI | `platform.implementation_readiness`, `studio.vibe_code_service`, `studio.dynamic_action_form` | SHOPLIFE (Gói Nâng Cao) |
| `platform.staff_app` | Ứng dụng nhân viên (Loyalty Hub) | Staff app | GI | — **thiếu playbook** | SHOPLIFE (quà tặng) |

### Mã bổ sung (bản 02, đã duyệt S và W)

| Mã | Tên vi | Tên en | Thư viện | Mã cấp 2 (playbook) | Ghi chú |
|---|---|---|---|---|---|
| `sales.multi_store` | Đa chi nhánh | Multi-store | MA, GI | — **thiếu playbook** | GAS AN PHÁT 19M |
| `data.survey_quiz` | Khảo sát / quiz | Survey & quiz | MA, LF, GI | `zalo_mini_app.lead_and_survey_capture` (dùng chung) | |
| `care.feedback` | Phiếu góp ý | Feedback form | MA, GI | — **thiếu playbook** | Add-on 5M |
| `service.vehicle_care` | Quản lý thông tin xe | Vehicle records | MA, GI | — **thiếu playbook** | Ngành Auto, cập nhật Odoo |
| `platform.unlimit_bundle` | Gói All-in-one CNV Unlimit | CNV Unlimit bundle | GI | — | 3 cấp: 170 / 230 / 300M |
| `platform.extra_slots` | Slot OA / Mini App bổ sung | Extra OA / Mini App slots | GI | — | |
| `platform.training` | Đào tạo, coaching, tư vấn | Training & consulting | GI | — | |
| `platform.support` | Hỗ trợ kỹ thuật & chỉnh sửa | Technical support | GI | — | 25M, quyền chỉnh sửa giao diện |
| `platform.infrastructure` | Hạ tầng hệ thống | System infrastructure | GI | — | **Chờ xác minh** (BISCAFUN 20M, chưa có trong bảng giá) |

## 4. Các khoảng trống phát hiện được

1. **16 mã cấp 1 chưa có playbook** (13 ở bản 01 + `sales.multi_store`, `care.feedback`, `service.vehicle_care`; không tính các mã giá thuần `platform.*`) (đánh dấu "thiếu playbook"), phần lớn là module Mini App dự kiến và các tiện ích bán hàng.
2. **6 playbook mới chưa gắn mã** (đợt rà soát gần nhất): `automation/delivery-status-and-cancellation`, `customer-360/segment-health-and-backlog`, `data-hub/safe-file-import-and-reconciliation`, `gamification/game-performance-and-player-follow-up`, `zalo-oa/grow-oa-audience`, `welcome-and-first-purchase`.
3. **Chưa có bất kỳ hạng mục giá (GI) hay case study (CS) nào** trong thư viện. SHOPLIFE có sẵn bảng giá đầy đủ, có thể dùng làm nguồn đầu tiên.
