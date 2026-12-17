(() => {
'use strict';
const CLIENT = {"brand":{"name":"H2B Global","shortName":"H2B","tagline":"Beauty from Korea.","industry":"Mỹ phẩm & Làm đẹp","intro":"H2B Global mang đến các dòng mỹ phẩm chính hãng, tập trung vào phục hồi và duy trì làn da khỏe mỗi ngày.","logo":"assets/h2b-logo.jpg","banner":"assets/banner-home.jpg","bannerAlt":"H2B Global – Thế giới mỹ phẩm chính hãng"},"contact":{"hotline":"1900 0000","address":""},"member":{"name":"Nguyễn Minh Anh","phone":"0912 345 456","birth":"1995-08-20","gender":"Nữ","email":""},"shortcuts":["offers","flash-sale","news","account"],"options":{},"needsConfirm":["contact.hotline","offers.vouchers","checkout","flash-sale","points, tiers","news"]};
const DATA = {"offers":{"illustrative":true,"vouchers":[{"id":"welcome","code":"H2BNEW10","type":"percent","value":10,"min":0,"title":"Chào mừng thành viên mới","description":"Giảm 10% cho đơn hàng đầu tiên.","condition":"first-order","validDays":30},{"id":"m300","code":"GIAM50K","type":"amount","value":50000,"min":300000,"title":"Giảm 50.000đ cho đơn từ 300.000đ","description":"Áp dụng cho toàn bộ sản phẩm.","validDays":30},{"id":"birthday","code":"SINHNHAT15","type":"percent","value":15,"min":0,"title":"Ưu đãi sinh nhật","description":"Giảm 15% trong tháng sinh nhật của bạn.","condition":"birthday-month","validDays":30}]},"points":{"illustrative":true,"amountPerPoint":1000,"storePurchases":[{"label":"Mua tại cửa hàng","amount":1180000,"daysAgo":12},{"label":"Mua tại cửa hàng","amount":690000,"daysAgo":45}]},"tiers":{"illustrative":true,"tiers":[{"name":"Member","min":0,"factor":1,"benefits":[{"text":"Tỷ lệ tích điểm: 1.000đ = 1 điểm."},{"text":"Nhận voucher chào mừng thành viên mới.","needs":"offers"}]},{"name":"Silver","min":3000,"factor":1.2,"benefits":[{"text":"Tích điểm x1,2 cho mọi lần mua."},{"text":"Voucher sinh nhật giảm 15%.","needs":"offers"}]},{"name":"Gold","min":10000,"factor":1.5,"freeShipping":true,"benefits":[{"text":"Tích điểm x1,5 cho mọi lần mua."}]},{"name":"Diamond","min":30000,"factor":2,"freeShipping":true,"benefits":[{"text":"Tích điểm x2 cho mọi lần mua."},{"text":"Quà tặng độc quyền mỗi quý."}]}]},"news":{"illustrative":true,"categories":["Chăm sóc da","Tin H2B"],"articles":[{"id":"tin-1","title":"Đồng hành cùng H2B Global – mỹ phẩm chính hãng cho làn da khỏe","category":"Tin H2B","image":"assets/banner-home.jpg","date":"09:27, 08/12/2026","views":66,"product":"sp-01","body":["H2B Global mang đến các dòng mỹ phẩm chính hãng, tập trung vào phục hồi và duy trì làn da khỏe mỗi ngày.",{"needs":"zalo-oa","text":"Quan tâm OA H2B Global để nhận thông tin mới nhất."}]},{"id":"tin-2","title":"Quy trình chăm sóc da 5 bước mỗi ngày","category":"Chăm sóc da","image":"assets/news-quy-trinh.jpg","date":"10:11, 05/12/2026","views":48,"product":"sp-01","body":["Làm sạch – cân bằng – tinh chất – dưỡng ẩm – chống nắng: năm bước cơ bản giúp làn da luôn ở trạng thái ổn định.","Bắt đầu bằng sữa rửa mặt dịu nhẹ, sau đó dùng nước cân bằng để chuẩn bị da cho các bước dưỡng.","Tinh chất phục hồi da dùng sau nước cân bằng và trước kem dưỡng. Ban ngày luôn kết thúc bằng kem chống nắng."]},{"id":"tin-3","title":"Chống nắng đúng cách: những điều cần nhớ","category":"Chăm sóc da","image":"assets/news-chong-nang.jpg","date":"17:44, 01/12/2026","views":39,"product":"sp-05","body":["Kem chống nắng nên là bước cuối cùng của quy trình dưỡng da ban ngày, thoa đủ lượng cho mặt và cổ.","Thoa trước khi ra ngoài khoảng 15 phút và thoa lại sau mỗi 2–3 giờ nếu ở ngoài trời lâu hoặc ra nhiều mồ hôi.","Cuối ngày làm sạch kỹ bằng nước tẩy trang rồi sữa rửa mặt dịu nhẹ."]},{"id":"tin-4","title":"Mặt nạ ngủ phục hồi – bí quyết cho làn da buổi sáng","category":"Chăm sóc da","image":"assets/news-mat-na-ngu.jpg","date":"20:05, 28/11/2026","views":25,"product":"sp-10","body":["Mặt nạ ngủ là bước dưỡng cuối cùng vào buổi tối, giúp da được nuôi dưỡng liên tục trong lúc nghỉ ngơi.","Dùng 2–3 lần mỗi tuần sau bước tinh chất, thoa một lớp mỏng và rửa lại bằng nước sạch vào sáng hôm sau."]},{"id":"tin-5","title":"Ưu đãi thành viên tháng 12: giảm 50K cho đơn từ 300K","category":"Tin H2B","image":"assets/news-uu-dai-t12.jpg","date":"08:30, 25/11/2026","views":71,"product":"sp-02","body":["Thành viên H2B Global nhận voucher giảm 50.000đ cho đơn hàng từ 300.000đ, áp dụng toàn bộ sản phẩm.","Voucher có sẵn trong mục Ưu đãi của tôi."],"needs":"offers"},{"id":"tin-6","title":"Khách hàng nói gì về H2B Global","category":"Tin H2B","image":"assets/news-khach-hang.jpg","date":"14:12, 20/11/2026","views":33,"product":"sp-06","body":["Cảm ơn những chia sẻ của khách hàng đã đồng hành cùng H2B Global trong thời gian qua.","Chúng mình luôn lắng nghe để cải thiện sản phẩm và dịch vụ mỗi ngày."]}]},"zalo-oa":{"name":"H2B Global","category":"Mỹ phẩm & Làm đẹp","intro":"Thông tin về H2B Global và tư vấn chăm sóc da.","welcome":"Cảm ơn bạn đã quan tâm H2B Global. Nhắn tin tại đây để được tư vấn.","reply":"H2B Global đã nhận được tin nhắn và sẽ phản hồi trong ít phút."}};
const MANIFESTS = {"offers":{"name":"Ưu đãi","icon":"ticket","panel":{"intro":"Danh sách voucher thành viên với mã và điều kiện áp dụng.","purpose":"Cho khách lưu ưu đãi và sử dụng khi mua hàng.","steps":"Bấm Lưu rồi mở Ưu đãi của tôi để dùng. Khách chưa đăng ký sẽ được mời đăng ký.","subs":[{"id":"my-offers","name":"Ưu đãi của tôi","intro":"Các voucher đã lưu và đã dùng.","purpose":"Giúp khách tìm lại voucher khi cần.","steps":"Lưu voucher ở mục Tất cả rồi quay lại đây."}],"subsFor":{"zalo-oa":[{"id":"msg-voucher","icon":"ticket","name":"Tin tặng ưu đãi","intro":"Tin nhắn tặng voucher gửi qua Zalo OA.","purpose":"Giúp khách nhận và dùng ưu đãi đúng lúc.","steps":"Bấm Xem mã ưu đãi để mở voucher vừa nhận."}]}},"options":{"redeemAtStore":{"type":"boolean","default":false,"note":"Cho dùng mã tại cửa hàng kể cả khi có bán qua app. Không bán qua app thì luôn dùng tại cửa hàng"}}},"points":{"name":"Tích điểm","icon":"coin","panel":{"intro":"Điểm tích lũy và các lần được cộng điểm.","purpose":"Khuyến khích khách quay lại mua tiếp.","steps":"Mua hàng và xác nhận đã nhận, rồi quay lại đây để xem điểm vừa cộng."},"options":{}},"tiers":{"name":"Hạng thành viên","icon":"gift","panel":{"intro":"Hạng của khách và quyền lợi từng hạng, tính theo điểm tích lũy.","purpose":"Cho khách thấy còn bao nhiêu điểm nữa thì lên hạng và được thêm gì.","steps":"Chọn từng hạng để xem quyền lợi. Đủ điểm thì hạng tự lên."},"options":{}},"news":{"name":"Tin tức","icon":"news","panel":{"intro":"Bài viết và thông báo của {brand}.","purpose":"Chia sẻ kiến thức, giới thiệu chương trình và giữ khách quay lại.","steps":"Đổi danh mục hoặc mở một bài viết để đọc."},"options":{}},"zalo-oa":{"name":"Zalo OA","icon":"chat","panel":{"intro":"Khung chat và các mẫu tin từ Zalo OA của {brand}.","purpose":"Cho thấy khách được tư vấn và chăm sóc qua Zalo như thế nào.","steps":"Gõ nội dung để thử gửi tin. Nếu có mẫu tin, chọn ở danh sách tính năng."},"options":{}}};
const THEME = {"brand":"#111111","onBrand":"#ffffff","brandText":"#111111","soft":"#efefef","screen":"#f2f2f2","font":"Inter, -apple-system, 'Segoe UI', Arial, sans-serif","corners":[8,12,16]};
// Bộ icon dùng chung. Tính năng mới cần icon mới thì thêm vào đây.
const ICONS={
 flash:'<path d="M13 2 4 14h6l-1 8 9-12h-6z"/>',
 home:'<path d="M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 news:'<path d="M5 4h12v14a2 2 0 0 0 2 2H7a2 2 0 0 1-2-2z"/><path d="M17 9h3v9a2 2 0 0 1-2 2"/><path d="M8 8h6M8 12h6M8 16h4"/>',
 cart:'<circle cx="9" cy="20" r="1.3" fill="currentColor" stroke="none"/><circle cx="17" cy="20" r="1.3" fill="currentColor" stroke="none"/><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 8H6"/>',
 ticket:'<path d="M3 7h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z"/><path d="M12 7v10" stroke-dasharray="2 3"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3-7 8-7s8 2 8 7z"/>',
 receipt:'<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M8 8h8M8 12h8"/>',
 shop:'<path d="M4 9 5 4h14l1 5"/><path d="M3 9c.4 1.3 1.7 1.3 2.1 0 .4 1.3 1.7 1.3 2.1 0 .4 1.3 1.7 1.3 2.1 0 .4 1.3 1.7 1.3 2.1 0 .4 1.3 1.7 1.3 2.1 0 .4 1.3 1.7 1.3 2.1 0"/><path d="M5 11v9h14v-9"/><path d="M9 20v-5h3v5"/><rect x="14" y="13" width="4" height="4"/><path d="M14.7 16.3 16.3 14.7M15.3 17 17 15.3"/>',
 affiliate:'<circle cx="12" cy="12" r="5"/><circle cx="12" cy="9.6" r="1.7" fill="currentColor" stroke="none"/><path d="M8.4 15a4 4 0 0 1 7.2 0"/><circle cx="12" cy="3" r="1.5"/><circle cx="12" cy="21" r="1.5"/><circle cx="3" cy="12" r="1.5"/><circle cx="21" cy="12" r="1.5"/><path d="M12 4.5v2.3M12 17.2v2.3M4.5 12h2.3M17.2 12h2.3"/>',
 chat:'<path d="M4 5h16v10H9l-5 4z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 x:'<path d="M6 6l12 12M18 6 6 18"/>',
 back:'<path d="M20 12H5M11 5l-7 7 7 7"/>',
 share:'<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="m8.3 10.8 7.4-4.3M8.3 13.2l7.4 4.3"/>',
 arrowR:'<path d="M4 12h15M13 6l6 6-6 6"/>',
 chev:'<path d="m9 5 7 7-7 7"/>',
 gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5l2.1 2.2 3-.4.5 3 2.6 1.5-1.3 2.7 1.3 2.7-2.6 1.5-.5 3-3-.4L12 21.5l-2.1-2.2-3 .4-.5-3-2.6-1.5 1.3-2.7-1.3-2.7 2.6-1.5.5-3 3 .4z"/>',
 clip:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4M9 10h6M9 14h6"/>',
 book:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 3v18M12.5 8h3.5M12.5 12h3.5"/>',
 gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13M12 8C10 4 6 4 6 6.5S10 8 12 8zm0 0c2-4 6-4 6-1.5S14 8 12 8z"/>',
 boxclock:'<path d="M2.5 7.5 10 4l7.5 3.5v7L10 18l-7.5-3.5z"/><path d="M2.5 7.5 10 11l7.5-3.5M10 11v7M6 5.8l7.5 3.6"/><circle cx="18" cy="17.5" r="4" fill="#fff"/><path d="M18 15.3v2.3l1.5 1"/>',
 handbox:'<rect x="9" y="3" width="11" height="9" rx="1"/><path d="M13 3v3.2l1.5-1 1.5 1V3"/><path d="M2 14.5l3-1.3c1.1-.5 2.1-.5 3.2 0l3 1.3h3a1.3 1.3 0 0 1 0 2.6H10"/><path d="M14.3 17.1l5.3-2.4a1.4 1.4 0 0 1 1.3 2.4L14 21H8.5L5 19.6"/>',
 truck:'<path d="M2 5.5h12v10.5H2zM14 9h4.2l3.3 3.6V16H14"/><circle cx="6" cy="17.5" r="1.9" fill="#fff"/><circle cx="17.5" cy="17.5" r="1.9" fill="#fff"/><path d="M0 8.5h4M0 11h3"/>',
 star:'<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 download:'<path d="M12 4v11M7 10l5 5 5-5M4 20h16"/>',
 pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 wallet:'<path d="M4 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4z"/><path d="M4 7l11-3v3M15.5 13.5h4.5"/>',
 cash:'<circle cx="12" cy="8" r="5.5"/><path d="M12 4.8v6.4M13.8 6.4c-.3-.6-1-1-1.8-1-1 0-1.8.5-1.8 1.3 0 1.8 3.6 1 3.6 2.8 0 .8-.8 1.3-1.8 1.3-.8 0-1.5-.4-1.8-1"/><path d="M2 21v-4h3l3 2h6.5a1.5 1.5 0 0 0 0-3H11M14 16l5-2.2a1.4 1.4 0 0 1 1.4 2.4L15 20H8"/>',
 bank:'<path d="M3 9 12 4l9 5zM5.5 10.5v6.5M9.5 10.5v6.5M14.5 10.5v6.5M18.5 10.5v6.5M3 20h18"/>',
 flag:'<path d="M5 21V4h12l-2.5 4L17 12H5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 sort:'<path d="M8 4v16M4 16l4 4 4-4M16 20V4M12 8l4-4 4 4"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
 check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4.2-4.2"/>',
 eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 coin:'<circle cx="12" cy="12" r="9"/><path d="M14.5 9c-.4-.9-1.4-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2 0 2.6 5 1.4 5 4 0 1.2-1.1 2-2.5 2-1.1 0-2.1-.6-2.5-1.5M12 6v1.5M12 16.5V18"/>',
 phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
 copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
 hourglass:'<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/><path d="M9 19c1-1.3 2-1.7 3-1.7s2 .4 3 1.7"/>',
 money:'<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v5M18 9.5v5"/>',
 brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
 box:'<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
 bars:'<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>',
 network:'<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="5" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M7.5 12H12M12 5v14M12 5h4.5M12 19h4.5"/>',
 inbox:'<path d="M3 13h5l1.5 3h5L16 13h5"/><path d="M5 5h14l2 8v6H3v-6z"/>',
 send:'<path d="M3 11 21 3l-6 18-3.5-7.5z" fill="currentColor"/>',
 video:'<rect x="2" y="6" width="13" height="12" rx="2"/><path d="m15 10 6-3v10l-6-3"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
 smile:'<rect x="3.5" y="3.5" width="17" height="17" rx="6"/><path d="M8.5 14c1.8 2 5.2 2 7 0M9 9.5h.01M15 9.5h.01"/>'
};

// LÕI SAB: điều phối màn hình, nút bấm, sổ chung. Không chứa nội dung riêng của khách hay của tính năng nào.
// Lúc tạo gói, CLIENT, DATA, MANIFESTS, THEME và ICONS được nhúng sẵn phía trên.
const FEATURES = new Map();
let S; // Trạng thái của lượt bấm hiện tại, khung truyền vào.

const esc = (value) => String(value ?? '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const number = (value) => Math.round(value).toLocaleString('vi-VN');
const money = (value) => `${number(value)}đ`;
const icon = (name, size = 22, stroke = 1.8) => `<svg aria-hidden="true" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(ICONS, name) ? ICONS[name] : ICONS.info}</svg>`;

// Thuộc tính của nút: act('offers:claim', 'v1'), act('do:contact.ask', {...}), act('core:back').
const act = (action, value) => `data-action="${esc(action)}"${value === undefined ? '' : ` data-value="${esc(JSON.stringify(value))}"`}`;
const brandMark = (className = '') => CLIENT.brand.logo
  ? `<img class="${className}" src="${esc(CLIENT.brand.logo)}" alt="${esc(CLIENT.brand.name)}">`
  : `<span class="${className} mark" aria-hidden="true">${esc((CLIENT.brand.shortName || CLIENT.brand.name)[0])}</span>`;

const clock = (end) => { const left = Math.max(0, Math.ceil((end - Date.now()) / 1000)); return [left / 3600, left % 3600 / 60, left % 60].map((part) => String(Math.floor(part)).padStart(2, '0')).join(':'); };

const ui = {
  esc, number, money, icon, act, brandMark,
  chevron: () => icon('chev', 20, 1.6),
  demoTag: () => '<span class="demo-tag">MINH HỌA</span>',
  row: ({ icon: name, label, right = '', action, value }) => `<button type="button" class="mrow" ${act(action, value)}><span class="mi">${icon(name, 24, 1.4)}</span><span class="lb">${esc(label)}</span>${right ? `<span class="rt">${esc(right)}</span>` : ''}${ui.chevron()}</button>`,
  empty: ({ icon: name, title, text, button = '' }) => `<div class="center">${icon(name, 48, 1.2)}<h2>${esc(title)}</h2><p>${esc(text)}</p>${button}</div>`,
  // Đồng hồ đếm ngược, lõi tự cập nhật mỗi giây và vẽ lại màn hình khi hết giờ.
  countdown: (end) => `<b class="count" data-countdown="${end}">${clock(end)}</b>`,
  sheetHead: (title) => `<div class="sh-head"><button type="button" class="x" ${act('core:close')} aria-label="Đóng">${icon('x', 24, 1.6)}</button><b>${esc(title)}</b></div>`,
  // Hình mã QR minh họa, không quét được.
  qr(text) {
    let seed = [...text].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) % 233280, 11), dots = '';
    const random = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    const corner = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" rx="1.6" fill="#111"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" rx="1" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" rx=".7" fill="#111"/>`;
    for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) {
      if ((x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16) || (x > 8 && x < 16 && y > 9 && y < 15)) continue;
      if (random() < .48) dots += `<circle cx="${x + .5}" cy="${y + .5}" r=".43" fill="#111"/>`;
    }
    return `<div class="qrbox"><svg aria-hidden="true" viewBox="0 0 25 25" width="176" height="176">${dots}${corner(0, 0)}${corner(18, 0)}${corner(0, 18)}</svg>${brandMark('ql')}</div>`;
  }
};

// ---- Nối các tính năng với nhau ----
const enabled = () => [...FEATURES].map(([id, feature]) => ({ id, ...feature }));

// Ai nhận việc này? Tính năng trước, lõi sau. Không có ai thì nút không hiện.
function handlerOf(intent) {
  const owner = enabled().find((feature) => feature.handles?.[intent]);
  return owner ? owner.handles[intent] : CORE.handles[intent]?.();
}

const SAB = {
  ui, client: CLIENT, theme: THEME,
  feature(id, definition) { FEATURES.set(id, definition); },
  data: (id) => DATA[id],
  option: (id, name) => CLIENT.options?.[id]?.[name] ?? MANIFESTS[id]?.options?.[name]?.default,

  // Sổ chung (mọi tính năng đọc được) và ngăn riêng của từng tính năng.
  get shared() { return S.shared; },
  my: (id) => S.features[id],
  get form() { return S.form; },
  get params() { return S.nav.params; },

  can: (intent) => Boolean(handlerOf(intent)),
  do(intent, payload) { handlerOf(intent)?.(payload); },
  emit(event, payload) { for (const feature of enabled()) feature.listens?.[event]?.(payload); },
  // Đọc dữ liệu tính năng khác mở ra, ví dụ SAB.read('product', id). Tính năng đó tắt thì trả về undefined.
  read: (name, key) => enabled().find((feature) => feature.provides?.[name])?.provides[name](key),
  slot: (name, payload) => [...enabled(), { ...CORE, id: 'core' }]
    .flatMap((feature) => { const part = feature.slots?.[name]?.(payload); return part ? [{ owner: feature.id, ...part }] : []; })
    .sort((a, b) => (a.order ?? 50) - (b.order ?? 50)),

  // Điều hướng.
  go(screen, params = {}) {
    S.nav.stack.push({ screen: S.nav.screen, params: S.nav.params });
    Object.assign(S.nav, { screen, params, sheet: null, overlay: null });
  },
  root(screen, params = {}) { S.nav = { screen, params, stack: [], sheet: null, overlay: null }; },
  back() {
    const previous = S.nav.stack.pop() || { screen: 'home', params: {} };
    Object.assign(S.nav, previous, { sheet: null, overlay: null });
  },
  sheet(name, params = {}) { S.nav.overlay = null; S.nav.sheet = { name, params }; },
  overlay(name, params = {}) { S.nav.sheet = null; S.nav.overlay = { name, params }; },
  close() { S.nav.sheet = null; S.nav.overlay = null; S.resume = null; },
  toast(text) { S.toast = text; },

  // Khách chưa đăng ký: mở bảng đăng ký, xong thì làm tiếp việc đang dở.
  // invite: mời quan tâm OA trước rồi mới tới bảng đăng ký, nếu đang bật Zalo OA.
  needMember(action, value, { invite = false } = {}) {
    if (S.shared.member) return false;
    S.resume = action ? { action, value } : null;
    if (invite && SAB.can('oa.invite')) SAB.do('oa.invite'); else SAB.sheet('register');
    return true;
  }
};

const find = (kind, name) => [CORE, ...FEATURES.values()].find((feature) => feature[kind]?.[name])?.[kind][name];

function dispatch(action, value) {
  const split = action.indexOf(':'), owner = action.slice(0, split), name = action.slice(split + 1);
  if (owner === 'do') return SAB.do(name, value);
  const handler = (owner === 'core' ? CORE : FEATURES.get(owner))?.actions?.[name];
  if (!handler) throw new Error(`Nút không có nơi xử lý: ${action}`);
  handler(value);
}

// ---- Danh sách tính năng và cột mô tả bên ngoài điện thoại ----
const fillBrand = (text) => text.replaceAll('{brand}', CLIENT.brand.name);
function panelOf(id, manifest) {
  const has = (entry) => [].concat(entry.when || []).every((need) => FEATURES.has(need));
  const texts = ({ intro, purpose, steps }) => ({ intro: fillBrand(intro), purpose: fillBrand(purpose), steps: fillBrand(steps) });
  return {
    id, icon: manifest.icon, name: CLIENT.options?.[id]?.label || manifest.name, short: manifest.name, ...texts(manifest.panel),
    // Tính năng khác góp thêm mục con qua panel.subsFor, ví dụ mẫu tin Zalo của Thanh toán.
    subs: [...(manifest.panel.subs || []), ...enabled().flatMap((feature) => MANIFESTS[feature.id].panel.subsFor?.[id] || [])].filter(has).map((sub) => ({ id: sub.id, icon: sub.icon || manifest.icon, name: sub.name, ...texts(sub) }))
  };
}

// Mở từ danh sách bên ngoài điện thoại.
function open(id) {
  SAB.root('home');
  S.toast = ''; S.resume = null; S.form = {};
  const opener = find('open', id);
  if (opener) opener();
  else if (find('screens', id)) SAB.root(id);
}

function initial() {
  S = { message: '', toast: '', form: {}, resume: null, acted: false,
    nav: { screen: 'home', params: {}, stack: [], sheet: null, overlay: null },
    shared: { member: { ...CLIENT.member }, orders: [], pointEntries: [], bookings: [], usedVouchers: [], oaFollowed: false },
    features: {} };
  for (const feature of enabled()) S.features[feature.id] = feature.initial ? feature.initial() : {};
  return S;
}

// ---- Vẽ màn hình ----
function header(view, isRoot) {
  const extra = SAB.slot('header.action').map((part) => part.html).join('');
  if (view.profile) return `<header class="top"><div class="hrow home">${view.profile}${extra}</div></header>`;
  const left = isRoot ? `<button type="button" class="hbtn" ${act('core:home')} aria-label="Trang chủ">${icon('home')}</button>`
    : `<button type="button" class="hbtn" ${act('core:back')} aria-label="Quay lại">${icon('back', 22)}</button>`;
  return `<header class="top"><div class="hrow">${left}<span class="t">${esc(view.title)}</span>${extra}</div></header>`;
}

// Trang chủ đầu, Tài khoản cuối, giữa tối đa 3 tính năng đang bật.
function tabs() {
  const order = CLIENT.tabs || ['products', 'cart', 'booking', 'offers', 'news'];
  const rank = (part) => { const index = order.indexOf(part.owner); return index < 0 ? order.length : index; };
  const middle = SAB.slot('tab').filter((part) => !CLIENT.tabs || order.includes(part.owner)).sort((a, b) => rank(a) - rank(b)).slice(0, 3);
  return [{ icon: 'home', label: 'Trang chủ', screen: 'home', action: 'core:home' }, ...middle, { icon: 'user', label: 'Tài khoản', screen: 'account', action: 'core:account' }];
}
function tabBar() {
  const list = tabs();
  if (S.nav.stack.length || !list.some((tab) => tab.screen === S.nav.screen)) return '';
  const current = list.find((tab) => tab.sheet && tab.sheet === S.nav.sheet?.name) || list.find((tab) => tab.screen === S.nav.screen);
  return `<nav class="tabs" style="--count:${list.length}" aria-label="Điều hướng">${list.map((tab) => `<button type="button" ${act(tab.action)}${tab === current ? ' aria-current="page"' : ''}>${icon(tab.icon, 18)}<span>${esc(tab.label)}</span></button>`).join('')}</nav>`;
}

let drawn = 0;
function render(id, state) {
  S = state;
  const before = S.acted;
  S.acted = false;
  if (!before) open(id);
  const { nav } = S;
  const view = find('screens', nav.screen)(nav.params);
  const top = header(view, !nav.stack.length);
  const sheet = nav.sheet && find('sheets', nav.sheet.name)(nav.sheet.params);
  const overlay = nav.overlay && find('overlays', nav.overlay.name)(nav.overlay.params);
  const still = (kind) => (before && before[kind] === nav[kind]?.name ? ' still' : '');
  const key = `${nav.screen}:${JSON.stringify(nav.params)}`;
  const view_id = ++drawn;
  mount(view_id, before?.scroll || {});
  const pinned = !view.profile || nav.screen !== 'home'; // Đầu trang của Trang chủ cuộn theo nội dung.
  return `<div class="sab" data-view="${view_id}">${pinned ? top : ''}<div class="body" data-scroll="${esc(key)}">${pinned ? '' : top}${view.body}</div>`
    + (view.footer ? `<div class="foot ${view.footerClass || ''}">${view.footer}</div>` : '') + tabBar()
    + (sheet ? `<div class="lay${still('sheet')}"><button type="button" class="mask" ${act('core:close')} aria-label="Đóng"></button><div class="sheet" data-scroll="sheet:${esc(nav.sheet.name)}">${sheet}</div></div>` : '')
    + (overlay ? `<div class="lay${still('overlay')}">${overlay}</div>` : '')
    + (S.toast ? `<div class="toast" role="status">${esc(S.toast)}</div>` : '') + '</div>';
}

function mount(id, scroll) {
  if (typeof document === 'undefined') return;
  queueMicrotask(() => {
    for (const box of document.querySelectorAll(`[data-view="${id}"] [data-scroll]`)) box.scrollTop = scroll[box.dataset.scroll] || 0;
    document.querySelector(`[data-view="${id}"] .toast`)?.addEventListener('animationend', (event) => event.target.remove(), { once: true });
    const root = document.querySelector(`[data-view="${id}"]`), count = root?.querySelector('[data-countdown]'), state = S;
    if (!count) return;
    const timer = setInterval(() => {
      if (!root.isConnected) return clearInterval(timer);
      const end = Number(count.dataset.countdown);
      for (const node of root.querySelectorAll('[data-countdown]')) node.textContent = clock(end);
      if (end > Date.now()) return;
      clearInterval(timer);
      state.acted = { sheet: state.nav.sheet?.name, overlay: state.nav.overlay?.name, scroll: scrollOf(root) };
      window.cnvMiniDemo.redraw?.();
    }, 1000);
  });
}

const scrollOf = (root) => Object.fromEntries([...(root?.querySelectorAll('[data-scroll]') || [])].map((box) => [box.dataset.scroll, box.scrollTop]));

function handle(button, state) {
  S = state;
  const { action, value } = button.dataset;
  if (!action) return;
  const root = button.closest('.sab');
  for (const input of root?.querySelectorAll('[data-bind]') || []) S.form[input.dataset.bind] = input.type === 'checkbox' ? input.checked : input.value;
  S.acted = { sheet: S.nav.sheet?.name, overlay: S.nav.overlay?.name, scroll: scrollOf(root) };
  S.toast = '';
  dispatch(action, value === undefined ? undefined : JSON.parse(value));
}

// Màn hình đang xem thuộc mục nào trong danh sách bên ngoài.
function where(state) {
  const name = state.nav.screen, layer = state.nav.sheet?.name || state.nav.overlay?.name;
  // Tính năng chỉ có lớp phủ, không có màn hình riêng, ví dụ Giỏ hàng.
  const owner = layer && enabled().find((feature) => !feature.screens && (feature.sheets?.[layer] || feature.overlays?.[layer]));
  if (owner) return owner.id;
  if (CORE.screens[name]) return name === 'account' || name === 'profile' ? 'account' : 'home';
  return enabled().find((feature) => feature.screens?.[name])?.id;
}

// MÀN HÌNH CỦA LÕI: Trang chủ, Tài khoản, Chỉnh sửa thông tin, đăng ký thành viên, gọi hotline.
function greeting(big) {
  const member = S.shared.member;
  if (!member) return `<button type="button" class="hi" ${act('core:register')}><span class="ava g">${icon('user', 22)}</span><span><b>Xin chào, Khách</b><small>Chạm để đăng ký thành viên</small></span></button>`;
  return `<div class="hi${big ? ' acc' : ''}"><span class="ava">${esc(member.name[0])}</span><span><b>${big ? '' : 'Xin chào, '}${esc(member.name)}</b><small>${esc(member.phone)}</small></span></div>`;
}

function shortcuts() {
  const chosen = CLIENT.shortcuts;
  let list = SAB.slot('home.shortcut');
  if (chosen) list = chosen.map((id) => list.find((part) => part.owner === (id === 'account' ? 'core' : id))).filter(Boolean);
  // Tài khoản đã có ở tab dưới: lẻ một nút sang dòng mới thì bỏ bớt nó.
  else if (list.length % 4 === 1) list = list.filter((part) => part.owner !== 'core');
  list = list.slice(0, 8);
  // Chỉ còn mỗi lối tắt Tài khoản thì bỏ cả khối, vì tab dưới đã có.
  if (!list.some((part) => part.owner !== 'core')) return '';
  return `<div class="shortcuts" style="--count:${Math.min(4, list.length)}">${list.map((part) => `<button type="button" ${act(part.action)}><span class="sic">${icon(part.icon)}</span>${esc(part.label)}</button>`).join('')}</div>`;
}

function about() {
  const { brand, contact = {} } = CLIENT;
  return `<section class="about"><h2>${esc(brand.name)}</h2>${brand.intro ? `<p>${esc(brand.intro)}</p>` : ''}${contact.address ? `<p>${icon('pin', 16)} ${esc(contact.address)}</p>` : ''}${SAB.can('contact.ask') ? `<button type="button" class="btn" ${act('do:contact.ask')}>Liên hệ tư vấn</button>` : ''}</section>`;
}

const CORE = {
  handles: {
    // Tính năng chat (Zalo OA) nhận việc này trước; không có thì gọi hotline.
    'contact.ask': () => CLIENT.contact?.hotline ? (payload) => SAB.sheet('hotline', payload) : undefined
  },
  slots: {
    'home.shortcut': () => ({ icon: 'user', label: 'Tài khoản', action: 'core:account', order: 99 })
  },
  open: {
    guest() { S.shared.member = null; SAB.needMember(null, null, { invite: true }); }
  },
  screens: {
    home() {
      const { brand } = CLIENT;
      const blocks = SAB.slot('home.block').map((part) => part.html).join('');
      const banner = brand.banner ? `<img src="${esc(brand.banner)}" alt="${esc(brand.bannerAlt || brand.name)}">`
        : `<div class="bnr-text"><b>${esc(brand.name)}</b>${brand.tagline ? `<span>${esc(brand.tagline)}</span>` : ''}</div>`;
      return { title: brand.name, profile: greeting(), body: `<div class="hero-wrap"><div class="bnr">${banner}</div></div>${shortcuts()}${blocks || about()}` };
    },
    account() {
      const guest = !S.shared.member;
      const benefits = SAB.slot('register.benefit').map((part) => part.text);
      const summary = guest
        ? `<button type="button" class="regc" ${act('core:register')}><span class="av">${icon('user', 26, 1.6)}</span><span class="t"><b>Đăng ký thành viên</b><small>${esc(benefits.join(', ') || 'Lưu thông tin cho lần sau')}</small></span>${ui.chevron()}</button>`
        : SAB.slot('account.summary').map((part) => part.html).join('');
      const rows = [{ icon: 'gear', label: 'Chỉnh sửa thông tin', action: 'core:profile', order: 0 }, ...SAB.slot('account.row')].sort((a, b) => (a.order ?? 50) - (b.order ?? 50));
      return { title: 'Tài khoản', profile: greeting(true), body: `${summary ? `<div class="hero-wrap acc"><div class="acc-card">${summary}</div></div>` : ''}
        <div class="mlist">${rows.map((row) => ui.row(guest ? { ...row, action: 'core:register', value: undefined } : row) + (guest ? '' : row.after || '')).join('')}</div>
        <section class="qr"><p>Chia sẻ mã QR này để kết bạn nhanh chóng, bảo mật</p>${brandMark('lg')}<h3>${esc(CLIENT.brand.name)}</h3>${ui.qr(CLIENT.brand.name)}
        <div class="qra"><button type="button" ${act('core:qr', 'save')}>${icon('download', 20, 1.6)} Tải xuống</button><button type="button" ${act('core:qr', 'share')}>${icon('share', 20, 1.6)} Chia sẻ</button></div></section>
        <div class="pwr">POWERED BY CNV CDP</div>` };
    },
    profile() {
      const member = S.shared.member;
      const field = (label, name, type = 'text') => `<label>${label}<input type="${type}" data-bind="profile.${name}" value="${esc(member[name])}"></label>`;
      return { title: 'Chỉnh sửa thông tin', footer: `<button type="button" class="bigbtn" ${act('core:saveProfile')}>Lưu thông tin</button>`,
        body: `<div class="form">${field('Họ và tên', 'name')}<label>Số điện thoại<input value="${esc(member.phone)}" readonly></label>${field('Ngày sinh', 'birth', 'date')}
        <label>Giới tính<select data-bind="profile.gender">${['Nữ', 'Nam', 'Khác'].map((value) => `<option${member.gender === value ? ' selected' : ''}>${value}</option>`).join('')}</select></label>${field('Email', 'email', 'email')}</div>
        <p class="hint">Số điện thoại lấy từ Zalo, dùng để định danh khách hàng trên CNV CDP.</p>` };
    }
  },
  sheets: {
    register() {
      const { name } = CLIENT.member, brand = esc(CLIENT.brand.name);
      return `<div class="grab"></div><div class="zsheet">${brandMark('lg')}<h3>Cho phép ${brand} nhận các thông tin của bạn</h3><p>${brand} cần các thông tin dưới đây từ tài khoản Zalo của bạn để phục vụ bạn trong quá trình sử dụng.</p>
        <div class="zrows"><div class="zrow"><span class="zi">${icon('user', 26, 1.5)}</span><span class="m"><b>${esc(name)}</b><small>Tên, ảnh đại diện Zalo</small></span></div><div class="zrow"><span class="zi">${icon('phone', 26, 1.5)}</span><span class="m"><b>Số điện thoại liên kết với Zalo</b></span></div></div>
        <div class="zbtns"><button type="button" ${act('core:refuse')}>Từ chối</button><button type="button" class="p" ${act('core:accept')}>Cho phép</button></div></div>`;
    },
    hotline({ about: subject } = {}) {
      const { hotline } = CLIENT.contact;
      const unconfirmed = (CLIENT.needsConfirm || []).some((note) => note.startsWith('contact.hotline'));
      return `${ui.sheetHead('Liên hệ tư vấn')}<div class="call">${icon('phone', 40, 1.4)}<b>${esc(hotline)}</b>${unconfirmed ? ui.demoTag() : ''}<p>${subject ? `Bạn đang quan tâm: ${esc(subject)}` : `Nhân viên ${esc(CLIENT.brand.name)} sẵn sàng tư vấn cho bạn.`}</p><button type="button" class="bigbtn" ${act('core:call')}>Gọi ngay</button></div>`;
    }
  },
  actions: {
    home: () => SAB.root('home'),
    account: () => SAB.root('account'),
    back: () => SAB.back(),
    close: () => SAB.close(),
    register() { SAB.needMember(); },
    refuse() { SAB.close(); SAB.toast('Bạn có thể đăng ký thành viên bất cứ lúc nào'); },
    accept() {
      const resume = S.resume;
      S.shared.member = { ...CLIENT.member };
      SAB.close();
      SAB.toast('Đăng ký thành viên thành công');
      SAB.emit('member.registered');
      if (resume) dispatch(resume.action, resume.value);
    },
    profile() { if (!SAB.needMember('core:profile')) SAB.go('profile'); },
    saveProfile() {
      const member = { ...S.shared.member };
      for (const name of ['name', 'birth', 'gender', 'email']) member[name] = String(S.form[`profile.${name}`] ?? '').trim();
      if (!member.name) return SAB.toast('Vui lòng nhập họ và tên');
      S.shared.member = member;
      SAB.back();
      SAB.toast('Đã lưu thông tin');
    },
    qr: (kind) => SAB.toast(kind === 'save' ? 'Đã tải mã QR về máy (mô phỏng)' : 'Mở chia sẻ mã QR qua Zalo (mô phỏng)'),
    call() { SAB.close(); SAB.toast(`Đang gọi ${CLIENT.contact.hotline} (mô phỏng)`); }
  }
};

const CORE_PANEL = {
  home: { name: 'Trang chủ', icon: 'home', panel: { intro: 'Màn hình đầu tiên khi khách mở Mini App {brand}.', purpose: 'Giúp khách truy cập nhanh các nội dung chính.', steps: 'Chọn một lối tắt, một mục trên trang hoặc tab bên dưới.', subs: [
    { id: 'guest', name: 'Khách chưa đăng ký', icon: 'user', intro: 'Trải nghiệm Mini App khi chưa là thành viên.', purpose: 'Mô phỏng bước xin quyền tên và số điện thoại để đăng ký.', steps: 'Chọn Từ chối để xem tự do hoặc Cho phép để trở thành thành viên.' }] } },
  account: { name: 'Tài khoản', icon: 'user', panel: { intro: 'Khu vực thông tin cá nhân của thành viên.', purpose: 'Cho khách xem và cập nhật thông tin của mình.', steps: 'Chọn một mục trong Tài khoản để mở màn hình tương ứng.' } }
};

(() => {
const { esc, number, money, icon, act, chevron } = SAB.ui;
const ID = 'offers';
const { vouchers, illustrative } = SAB.data(ID);
const byId = (id) => vouchers.find((voucher) => voucher.id === id);
// Hạn tính từ ngày mở demo nên không bao giờ hết hạn giữa buổi trình bày.
const expiry = (voucher) => new Date(Date.now() + (voucher.validDays || 30) * 864e5).toLocaleDateString('vi-VN');
const big = (voucher) => voucher.type === 'percent' ? `${voucher.value}%` : voucher.value % 1000 ? number(voucher.value) : `${number(voucher.value / 1000)}K`;
const uses = (voucher) => SAB.shared.usedVouchers.filter((id) => id === voucher.id).length;
const used = (voucher) => uses(voucher) >= (voucher.maxUses || 1);

// Lý do chưa dùng được; rỗng là dùng được.
function blocked(voucher) {
  if (used(voucher)) return 'Đã dùng';
  if (voucher.condition === 'first-order' && SAB.shared.orders.some((order) => !order.sample)) return 'Chỉ cho đơn đầu tiên';
  if (voucher.condition === 'birthday-month') {
    const month = Number(SAB.shared.member?.birth?.split('-')[1]);
    if (!month) return 'Cần ngày sinh';
    if (month !== new Date().getMonth() + 1) return `Dùng trong tháng ${month}`;
  }
  return '';
}

function card(voucher) {
  const saved = SAB.my(ID).saved.includes(voucher.id), reason = saved && blocked(voucher);
  const button = !saved ? `<button type="button" ${act('offers:save', voucher.id)}>Lưu</button>`
    : reason ? `<span class="of-off">${esc(reason)}</span>` : `<button type="button" class="alt" ${act('do:voucher.open', voucher.id)}>Dùng ngay</button>`;
  return `<article class="of-card"><div class="st">${big(voucher)}<small>GIẢM</small></div><div class="bd"><b>${esc(voucher.title)}</b><p>${esc(voucher.description)}</p><div class="ft"><span>${saved ? `Mã: <strong>${esc(voucher.code)}</strong>` : `HSD: ${expiry(voucher)}`}</span>${button}</div></div></article>`;
}

// Thẻ voucher trong bảng chọn mã lúc thanh toán.
function choice(voucher, subtotal) {
  const reason = blocked(voucher) || (subtotal < (voucher.min || 0) ? `Đơn từ ${money(voucher.min)}` : ''), on = SAB.my(ID).applied === voucher.id;
  return `<article class="of-card"><div class="st">${big(voucher)}<small>GIẢM</small></div><div class="bd"><b>${esc(voucher.title)}</b><p>${esc(voucher.description)}</p><div class="ft"><span>Mã: <strong>${esc(voucher.code)}</strong></span>${
    reason ? `<span class="of-off">${esc(reason)}</span>` : on ? '<span class="of-off">Đang dùng</span>' : `<button type="button" ${act('offers:apply', voucher.id)}>Áp dụng</button>`}</div></div></article>`;
}
const worth = (voucher, subtotal) => blocked(voucher) || subtotal < (voucher.min || 0) ? 0 : Math.min(subtotal, voucher.type === 'percent' ? Math.round(subtotal * voucher.value / 100) : voucher.value);
function apply(voucher) {
  const my = SAB.my(ID);
  my.applied = voucher.id;
  if (!my.saved.includes(voucher.id)) my.saved.push(voucher.id);
  SAB.close();
  SAB.toast(`Đã áp dụng mã ${voucher.code}`);
}

function enter(tab) {
  if (SAB.needMember('offers:open', tab, { invite: true })) return;
  SAB.my(ID).tab = tab;
  SAB.root('offers');
}

SAB.feature(ID, {
  initial: () => ({ tab: 'all', saved: [], applied: null, subtotal: 0 }),
  provides: { vouchers: () => vouchers },
  slots: {
    tab: () => ({ icon: 'ticket', label: 'Ưu đãi', screen: 'offers', action: 'offers:open' }),
    'home.shortcut': () => ({ icon: 'ticket', label: 'Ưu đãi', action: 'offers:open', order: 20 }),
    'account.summary': () => ({ order: 30, html: `<button type="button" class="mrow" ${act('offers:open')}><span class="gi">${icon('gift', 20, 1.6)}</span><span class="lb">Ưu đãi</span>${chevron()}</button>` }),
    // Ô mã giảm giá ở màn hình thanh toán và số tiền được giảm.
    'checkout.discount': ({ subtotal }) => {
      const voucher = byId(SAB.my(ID).applied), amount = voucher ? worth(voucher, subtotal) : 0;
      SAB.my(ID).subtotal = subtotal;
      return { amount, html: `<section class="of-pay"><div class="hd"><h3>Mã giảm giá</h3><button type="button" ${act('offers:choose')}>Xem tất cả</button></div>${voucher
        ? `<div class="on"><span><b>${esc(voucher.code)}</b> · ${esc(voucher.title)}${amount ? '' : ` <em>(${esc(blocked(voucher) || 'chưa đủ điều kiện')})</em>`}</span><button type="button" ${act('offers:unapply')}>Bỏ mã</button></div>`
        : `<div class="in"><input data-bind="offers.code" data-enter="offers-code" value="${esc(SAB.form['offers.code'])}" placeholder="Nhập mã ưu đãi" aria-label="Mã ưu đãi"><button type="button" id="offers-code" ${act('offers:code')}>Áp dụng</button></div>`}</section>` };
    },
    'oa.message': () => ({ list: [{ id: 'voucher', view: () => ({ title: `${vouchers[0].title}`, time: 'Hôm nay',
      lines: [`Gửi bạn <b>${esc((SAB.shared.member || SAB.client.member).name)}</b>,`, `${esc(SAB.client.brand.name)} dành tặng bạn ưu đãi: ${esc(vouchers[0].description)}`],
      fields: [['Mã ưu đãi', vouchers[0].code], ['Hạn dùng', expiry(vouchers[0])]], buttons: [{ label: 'Xem mã ưu đãi', action: 'offers:receive', value: vouchers[0].id }, { label: 'Truy cập Mini App', action: 'core:home' }] }) }] }),
    'register.benefit': () => ({ order: 20, text: 'Nhận ưu đãi thành viên' })
  },
  handles: {
    'voucher.open': (id) => {
      if (SAB.can('buy.now') && !SAB.option(ID, 'redeemAtStore')) {
        SAB.my(ID).applied = id;
        SAB.do('product.browse');
        SAB.toast('Mã sẽ được áp dụng khi bạn thanh toán');
      } else SAB.go('voucher-code', { id });
    }
  },
  open: { offers: () => enter('all'), 'my-offers': () => enter('mine'), 'msg-voucher': () => SAB.do('oa.show', 'voucher') },
  listens: {
    // Đặt hàng xong thì mã đã giảm tiền được tính là đã dùng.
    'order.placed'({ order }) {
      const my = SAB.my(ID);
      if (my.applied && order.discount) { SAB.shared.usedVouchers.push(my.applied); SAB.emit('voucher.used', { id: my.applied }); }
      my.applied = null;
      delete SAB.form['offers.code'];
    }
  },
  sheets: {
    'offers-choose': () => `${SAB.ui.sheetHead('Chọn mã giảm giá')}<div class="of-list">${vouchers.map((voucher) => choice(voucher, SAB.my(ID).subtotal)).join('')}</div>`
  },
  screens: {
    offers() {
      const { tab, saved } = SAB.my(ID), mine = vouchers.filter((voucher) => saved.includes(voucher.id)), list = tab === 'mine' ? mine : vouchers;
      const button = (id, text) => `<button type="button" aria-pressed="${tab === id}" ${act('offers:tab', id)}>${text}</button>`;
      return { title: 'Ưu đãi', body: `<div class="of-tabs">${button('all', 'Tất cả')}${button('mine', `Ưu đãi của tôi${mine.length ? ` (${mine.length})` : ''}`)}</div>
        ${list.length ? list.map(card).join('') + (illustrative ? `<p class="hint">${SAB.ui.demoTag()} Mức ưu đãi chờ ${esc(SAB.client.brand.name)} xác nhận.</p>` : '')
          : SAB.ui.empty({ icon: 'ticket', title: 'Bạn chưa lưu ưu đãi nào', text: 'Chọn một ưu đãi và bấm Lưu.', button: `<button type="button" class="btn" ${act('offers:tab', 'all')}>Xem tất cả</button>` })}` };
    },
    'voucher-code'({ id }) {
      const voucher = byId(id);
      return { title: 'Mã ưu đãi', footer: `<button type="button" class="bigbtn" ${act('offers:redeem', id)}>Giả lập: nhân viên xác nhận</button>`,
        body: `<section class="of-code"><b>${esc(voucher.title)}</b><p>${voucher.min ? `Cho hóa đơn từ ${money(voucher.min)}` : esc(voucher.description)}</p>${SAB.ui.qr(voucher.code)}<strong>${esc(voucher.code)}</strong><p>Đưa mã này cho nhân viên khi thanh toán tại cửa hàng.</p><small>HSD: ${expiry(voucher)}</small>${SAB.ui.demoTag()}</section>` };
    }
  },
  actions: {
    open: (tab = 'all') => enter(tab),
    tab(tab) { SAB.my(ID).tab = tab; },
    save(id) { SAB.my(ID).saved.push(id); SAB.toast('Đã lưu vào Ưu đãi của tôi'); },
    choose() { SAB.sheet('offers-choose'); },
    apply: (id) => apply(byId(id)),
    unapply() { SAB.my(ID).applied = null; },
    code() {
      const code = (SAB.form['offers.code'] || '').trim().toUpperCase(), voucher = vouchers.find((item) => item.code.toUpperCase() === code), { subtotal } = SAB.my(ID);
      if (!code) return SAB.toast('Nhập mã ưu đãi trước khi áp dụng');
      if (!voucher) return SAB.toast('Mã ưu đãi không hợp lệ');
      if (blocked(voucher)) return SAB.toast(`Mã ${code}: ${blocked(voucher)}`);
      if (subtotal < (voucher.min || 0)) return SAB.toast(`Mã ${code} áp dụng cho đơn từ ${money(voucher.min)}`);
      apply(voucher);
    },
    receive(id) { const { saved } = SAB.my(ID); if (!saved.includes(id)) saved.push(id); enter('mine'); },
    redeem(id) {
      SAB.shared.usedVouchers.push(id);
      SAB.emit('voucher.used', { id });
      SAB.my(ID).tab = 'mine';
      SAB.back();
      SAB.toast('Nhân viên đã xác nhận ưu đãi');
    }
  }
});
})();
(() => {
const { esc, number, money, icon, act, chevron } = SAB.ui;
const ID = 'points';
const { amountPerPoint, storePurchases = [], illustrative } = SAB.data(ID);
const total = () => SAB.shared.pointEntries.reduce((sum, entry) => sum + entry.points, 0);
const factor = () => SAB.slot('points.factor').reduce((value, part) => value * part.factor, 1);
const worth = (amount, times = 1) => Math.floor(amount / amountPerPoint * times + 1e-9);

SAB.feature(ID, {
  initial() {
    // Không bán qua app thì điểm đến từ các lần mua mẫu tại cửa hàng.
    if (!SAB.can('checkout.start')) for (const { label, amount, daysAgo } of storePurchases) SAB.shared.pointEntries.push({ label, amount, date: new Date(Date.now() - daysAgo * 864e5).toLocaleDateString('vi-VN'), points: worth(amount), sample: true });
    return { factors: {} };
  },
  provides: { points: total },
  slots: {
    'account.summary': () => {
      const card = SAB.slot('points.card')[0] || { label: 'Điểm tích lũy', action: 'points:open' };
      return { order: 10, html: `<button type="button" class="po-card" ${act(card.action)}><b>${esc(card.label)}</b>${icon(card.icon || 'coin', 20, 1.6)}<strong>${number(total())}</strong>${chevron()}</button>` };
    },
    'account.row': () => ({ icon: 'clock', label: 'Lịch sử tích điểm', action: 'points:open', order: 20 }),
    'register.benefit': () => ({ order: 10, text: 'Tích điểm đổi thưởng' })
  },
  listens: {
    // Hệ số lấy theo hạng lúc đặt, điểm cộng khi đã nhận hàng, mỗi đơn một lần.
    'order.placed'({ order }) { SAB.my(ID).factors[order.id] = factor(); },
    'order.received'({ order }) {
      const { factors } = SAB.my(ID);
      if (factors[order.id] === 0) return;
      const points = worth(order.total, factors[order.id] ?? factor());
      factors[order.id] = 0;
      SAB.shared.pointEntries.unshift({ label: `Đơn hàng #${order.id}`, amount: order.total, date: new Date().toLocaleDateString('vi-VN'), points });
      SAB.toast(`Bạn được cộng ${number(points)} điểm`);
    }
  },
  open: { points() { SAB.root('account'); if (!SAB.needMember('points:open')) SAB.go('points'); } },
  screens: {
    points() {
      const entries = SAB.shared.pointEntries;
      return { title: 'Lịch sử tích điểm', body: `<section class="po-total"><small>Điểm hiện có</small><strong>${number(total())}</strong><p>${money(amountPerPoint)} được 1 điểm ${illustrative ? SAB.ui.demoTag() : ''}</p></section>${entries.length
        ? `<div class="mlist">${entries.map((entry) => `<div class="po-row"><span>${esc(entry.label)}<small>${entry.date} · ${money(entry.amount)}${entry.sample ? ' · Minh họa' : ''}</small></span><b>+${number(entry.points)}</b></div>`).join('')}</div>`
        : SAB.ui.empty({ icon: 'coin', title: 'Chưa có điểm', text: 'Điểm được cộng sau khi bạn nhận hàng.' })}` };
    }
  },
  actions: { open() { if (!SAB.needMember('points:open')) SAB.go('points'); } }
});
})();
(() => {
const { esc, number, icon, act } = SAB.ui;
const ID = 'tiers';
const { tiers, illustrative } = SAB.data(ID);
const points = () => SAB.read('points');
const level = () => tiers.findLastIndex((tier) => points() >= tier.min);

SAB.feature(ID, {
  initial: () => ({ tab: null }),
  slots: {
    'points.card': () => ({ label: tiers[level()].name, icon: 'star', action: 'tiers:open' }),
    'points.factor': () => ({ factor: tiers[level()].factor }),
    'checkout.shipping': () => SAB.shared.member && tiers[level()].freeShipping ? { free: true, label: `Quyền lợi hạng ${tiers[level()].name}` } : null
  },
  open: { tiers() { SAB.root('account'); if (!SAB.needMember('tiers:open')) { SAB.my(ID).tab = null; SAB.go('tiers'); } } },
  screens: {
    tiers() {
      const at = level(), have = points(), next = tiers[at + 1], tab = SAB.my(ID).tab ?? at, share = next ? (have - tiers[at].min) / (next.min - tiers[at].min) * 100 : 100;
      return { title: 'Hạng thành viên', body: `<section class="ti-hero"><small>HẠNG THÀNH VIÊN</small><h2>${esc(tiers[at].name)}</h2>${SAB.client.brand.tagline ? `<em>${esc(SAB.client.brand.tagline)}</em>` : ''}<div class="ti-bar"><i style="width:${share}%"></i></div><p>${number(have)} điểm · ${next ? `còn ${number(next.min - have)} điểm nữa để lên ${esc(next.name)}` : 'bạn đang ở hạng cao nhất'}</p></section>
        <section class="ti-box"><div class="ti-tabs">${tiers.map((tier, index) => `<button type="button" aria-pressed="${index === tab}" ${act('tiers:tab', index)}>${icon('star', 18, 1.6)}${esc(tier.name)}</button>`).join('')}</div>
        ${tiers[tab].benefits.map((benefit) => `<p class="ti-benefit">${icon('check', 18, 2.2)}<span>${esc(benefit.text)}</span></p>`).join('')}<p class="hint">Mốc lên hạng: ${number(tiers[tab].min)} điểm ${illustrative ? SAB.ui.demoTag() : ''}</p></section>` };
    }
  },
  actions: {
    open() { if (SAB.needMember('tiers:open')) return; SAB.my(ID).tab = null; SAB.go('tiers'); },
    tab(index) { SAB.my(ID).tab = index; }
  }
});
})();
(() => {
const { esc, number, money, icon, act } = SAB.ui;
const ID = 'news';
const { categories, articles, illustrative } = SAB.data(ID);
const picture = (article) => article.image ? `<img src="${esc(article.image)}" alt="">` : icon('news', 34, 1.2);
const meta = (article) => `<small><span>${esc(article.date)}</span>${article.views == null ? '' : `<span>${icon('eye', 14)} ${number(article.views)}</span>`}</small>`;
const card = (article) => `<button type="button" class="ne-card" ${act('news:read', article.id)}><span class="im">${picture(article)}</span><b>${esc(article.title)}</b>${meta(article)}</button>`;

SAB.feature(ID, {
  initial: () => ({ category: 0 }),
  slots: {
    tab: () => ({ icon: 'news', label: 'Tin tức', screen: 'news', action: 'news:open' }),
    'home.shortcut': () => ({ icon: 'news', label: 'Tin tức', action: 'news:open', order: 40 }),
    'home.block': () => ({ order: 40, html: `<div class="sec"><b>Tin tức mới nhất</b><button type="button" ${act('news:open')}>Xem tất cả ${icon('chev', 12, 2)}</button></div><div class="ne-grid home">${articles.slice(0, 2).map(card).join('')}</div>` })
  },
  screens: {
    news() {
      const { category } = SAB.my(ID), list = articles.filter((article) => !category || article.category === categories[category - 1]);
      return { title: 'Tin tức', body: `<div class="ne-tabs">${['Tất cả', ...categories].map((name, index) => `<button type="button" aria-pressed="${index === category}" ${act('news:category', index)}>${esc(name)}</button>`).join('')}</div>${list.length ? `<div class="ne-grid">${list.map(card).join('')}</div>` : SAB.ui.empty({ icon: 'news', title: 'Chưa có bài viết', text: 'Mục này sẽ có bài mới sớm.' })}` };
    },
    article({ id }) {
      const article = articles.find((item) => item.id === id), product = article.product && SAB.read('product', article.product), price = product && SAB.read('productPrice', product.id);
      return { title: 'Tin tức', body: `<article class="ne-read"><div class="im">${picture(article)}</div><div class="tx"><em>${esc(article.category)}</em><h1>${esc(article.title)}</h1>${meta(article)}${article.body.map((part) => `<p>${esc(part.text || part)}</p>`).join('')}${illustrative ? SAB.ui.demoTag() : ''}</div>
        ${product ? `<button type="button" class="ne-item" ${act('do:product.open', product.id)}><span class="th">${SAB.read('productPhoto', product.id)}</span><span class="m"><small>Có trong bài</small><b>${esc(product.name)}</b>${price == null ? 'Giá liên hệ' : money(price)}</span>${SAB.ui.chevron()}</button>` : ''}</article>` };
    }
  },
  actions: {
    open: () => SAB.root('news'),
    category(index) { SAB.my(ID).category = index; },
    read: (id) => SAB.go('article', { id })
  }
});
})();
(() => {
const { esc, icon, act, brandMark } = SAB.ui;
const ID = 'zalo-oa';
const oa = SAB.data(ID);
const messages = () => SAB.slot('oa.message').flatMap((part) => part.list);
const tick = () => `<i class="oa-tick">${icon('check', 9, 4)}</i>`;
const head = () => `<header class="oa-head"><button type="button" class="x" ${act('core:close')} aria-label="Quay lại">${icon('back', 24)}</button><div><b>${esc(oa.name)} ${tick()}</b><small>Tài khoản OA</small></div></header>`;

SAB.feature(ID, {
  initial: () => ({ log: [] }),
  slots: {
    'home.block': () => SAB.shared.oaFollowed ? null : { order: 10, html: `<section class="oa-invite"><p>Quan tâm Zalo OA để nhận các thông tin mới nhất</p><div>${brandMark('lg')}<b>${esc(oa.name)}</b><button type="button" ${act('zalo-oa:ask')}>Quan tâm</button></div></section>` }
  },
  handles: {
    'contact.ask'(payload) { SAB.form['oa.text'] = payload?.about ? `Tôi cần tư vấn: ${payload.about}` : ''; SAB.overlay('oa-chat'); },
    // Mời quan tâm trước, xong thì tới bảng đăng ký.
    'oa.invite'() { if (SAB.shared.oaFollowed) SAB.sheet('register'); else SAB.sheet('oa-follow', { register: true }); },
    'oa.show': (id) => SAB.overlay('oa-message', { id })
  },
  open: { 'zalo-oa': () => SAB.do('contact.ask') },
  sheets: {
    'oa-follow': ({ register }) => `<div class="grab"></div><div class="zsheet">${brandMark('lg')}<h3>Quan tâm OA ${esc(oa.name)}</h3><p>Để cập nhật thông tin từ ${esc(SAB.client.brand.name)}</p><div class="zrows"><div class="zrow"><span class="zi">${icon('chat', 26, 1.5)}</span><span><b>${esc(oa.name)} ${tick()}</b><small>Official Account</small></span></div></div><div class="zbtns"><button type="button" ${act('zalo-oa:later', { register })}>Để sau</button><button type="button" class="p" ${act('zalo-oa:follow', { register })}>Quan tâm</button></div></div>`
  },
  overlays: {
    'oa-chat'() {
      const { log } = SAB.my(ID);
      return `<div class="oa-full">${head()}<div class="oa-chat" data-scroll="oa-chat"><section class="oa-info">${brandMark('lg')}<b>${esc(oa.name)}</b>${oa.category ? `<p>${icon('brief', 18, 1.6)} ${esc(oa.category)}</p>` : ''}${oa.intro ? `<p>${esc(oa.intro)}</p>` : ''}</section>
        <p class="oa-text">Xin chào ${esc(SAB.shared.member?.name || 'bạn')}! ${esc(oa.welcome)}</p>${log.map((text) => `<p class="oa-text me">${esc(text)}</p><p class="oa-text">${esc(oa.reply)}</p>`).join('')}</div>
        <div class="oa-type"><input data-bind="oa.text" data-enter="oa-send" value="${esc(SAB.form['oa.text'])}" placeholder="Tin nhắn" aria-label="Tin nhắn"><button type="button" id="oa-send" ${act('zalo-oa:send')} aria-label="Gửi">${icon('send', 26, 1.6)}</button></div></div>`;
    },
    'oa-message'({ id }) {
      const view = messages().find((item) => item.id === id).view();
      return `<div class="oa-full">${head()}<div class="oa-chat"><span class="oa-time">${esc(view.time)}</span><section class="oa-card">${brandMark('lg')}<h3>${esc(view.title)}</h3>${view.lines.map((line) => `<p>${line}</p>`).join('')}<dl>${view.fields.map(([label, value]) => `<dt>${esc(label)}</dt><dd>${esc(value)}</dd>`).join('')}</dl>${view.buttons.map((button, index) => `<button type="button"${index ? ' class="alt"' : ''} ${act(button.action, button.value)}>${esc(button.label)}</button>`).join('')}</section></div></div>`;
    }
  },
  actions: {
    ask: () => SAB.sheet('oa-follow', {}),
    later({ register }) { if (register) SAB.sheet('register'); else SAB.close(); },
    follow({ register }) { SAB.shared.oaFollowed = true; if (register) SAB.sheet('register'); else SAB.close(); SAB.toast(`Đã quan tâm OA ${oa.name}`); },
    send() {
      const text = String(SAB.form['oa.text'] || '').trim();
      if (!text) return SAB.toast('Nhập nội dung tin nhắn');
      SAB.my(ID).log.push(text);
      SAB.form['oa.text'] = '';
    }
  }
});
})();
window.cnvMiniDemo = {
  features: [panelOf('home', CORE_PANEL.home), ...enabled().map(({ id }) => panelOf(id, MANIFESTS[id])), panelOf('account', CORE_PANEL.account)],
  icon, initial, render, act: handle, where
};

})();
