(() => {
'use strict';

const fmt=n=>Math.round(n).toLocaleString('vi-VN')+'đ';
const num=n=>Math.round(n).toLocaleString('vi-VN');
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const CATS=['Tất cả','Chăm sóc da','Làm sạch','Chống nắng','Dưỡng ẩm'];
// Tên và ảnh sản phẩm H2B. SP chưa có ảnh dùng hình minh họa SVG.
const P=[
 {id:1,n:'Tinh chất phục hồi da',sz:'30ml',c:'Chăm sóc da',p:590000,op:690000,stock:185,col:'#c9a77c',shape:'bottle',img:'assets/sp-serum.jpg',d:'Advanced Repair Serum – hỗ trợ phục hồi da, củng cố hàng rào bảo vệ. Dùng sau bước nước cân bằng.'},
 {id:2,n:'Kem dưỡng sáng & phục hồi da',sz:'50g',c:'Chăm sóc da',p:520000,op:620000,stock:120,col:'#e6dccb',shape:'jar',img:'assets/sp-cream.jpg',d:'Youth Radiance Cream – dưỡng sáng, cấp ẩm và hỗ trợ phục hồi da. Dùng sáng và tối.'},
 {id:3,n:'Nước cân bằng',sz:'150ml',c:'Chăm sóc da',p:320000,op:380000,stock:240,col:'#e4e4e4',shape:'bottle',img:'assets/sp-toner.jpg',d:'Balancing Essence Toner – cân bằng độ ẩm, làm mềm da, giúp các bước dưỡng sau thẩm thấu tốt hơn.'},
 {id:4,n:'Sữa rửa mặt dịu nhẹ',sz:'200ml',c:'Làm sạch',p:240000,op:290000,stock:210,col:'#dfe7ee',shape:'tube',img:'assets/sp-cleanser.jpg',d:'Gentle Gel Cleanser – làm sạch nhẹ nhàng, không gây khô căng, phù hợp da nhạy cảm.'},
 {id:5,n:'Kem chống nắng bảo vệ toàn diện',sz:'50ml',c:'Chống nắng',p:360000,op:430000,stock:150,col:'#f1e3c4',shape:'tube',img:'assets/sp-sunscreen.jpg',d:'Daily Sunscreen SPF 50+ PA++++ – bảo vệ da phổ rộng trước tia UVA/UVB, kết cấu mỏng nhẹ, không vệt trắng.'},
 {id:6,n:'Sữa dưỡng ẩm sâu',sz:'100ml',c:'Dưỡng ẩm',p:380000,op:450000,stock:130,col:'#e9e1d6',shape:'pump',img:'assets/sp-emulsion.jpg',d:'Hydrating Emulsion – cấp ẩm sâu, giúp da mềm mịn suốt ngày dài, thấm nhanh không bết dính.'},
 {id:7,n:'Kem dưỡng trẻ hoá vùng mắt',sz:'15ml',c:'Chăm sóc da',p:450000,op:540000,stock:90,col:'#e8dccd',shape:'tube',img:'assets/sp-eyecream.jpg',d:'Revitalizing Eye Cream – dưỡng ẩm vùng da mắt, hỗ trợ giảm nếp nhăn và quầng thâm.'},
 {id:8,n:'Tẩy tế bào chết dịu nhẹ',sz:'120ml',c:'Làm sạch',p:280000,op:330000,stock:160,col:'#ece6dd',shape:'tube',img:'assets/sp-peeling.jpg',d:'Gentle Peeling Gel – loại bỏ tế bào chết nhẹ nhàng, da sáng mịn, dùng 2–3 lần/tuần.'},
 {id:9,n:'Nước tẩy trang',sz:'250ml',c:'Làm sạch',p:260000,op:310000,stock:200,col:'#e6eef2',shape:'pump',img:'assets/sp-micellar.jpg',d:'Micellar Cleansing Water – làm sạch lớp trang điểm và bụi bẩn, không cần rửa lại.'},
 {id:10,n:'Mặt nạ ngủ phục hồi',sz:'50g',c:'Dưỡng ẩm',p:420000,op:500000,stock:110,col:'#e3dbe6',shape:'jar',img:'assets/sp-mask.jpg',d:'Overnight Recovery Mask – phục hồi và cấp ẩm cho da trong khi ngủ, sáng dậy da căng mịn.'}
];
const pBg=p=>p.img?'#f8f8f7':p.col+'55';
const pVis=(p,sz)=>p.img?`<img class="pimg" src="${p.img}" alt="${esc(p.n)}">`:shapeSvg(p.shape,p.col,sz);
// DỮ LIỆU MINH HỌA
const SHIP=30000, FREESHIP=500000;
const VOUCHERS=[
 {id:'welcome',code:'H2BNEW10',type:'pct',val:.10,min:0,big:'10%',unit:'GIẢM',title:'Chào mừng thành viên mới',desc:'Giảm 10% cho đơn hàng đầu tiên.'},
 {id:'m300',code:'GIAM50K',type:'amt',val:50000,min:300000,big:'50K',unit:'GIẢM',title:'Giảm 50.000đ cho đơn từ 300.000đ',desc:'Áp dụng cho toàn bộ sản phẩm.'},
 {id:'birthday',code:'SINHNHAT15',type:'pct',val:.15,min:0,big:'15%',unit:'GIẢM',title:'Ưu đãi sinh nhật',desc:'Giảm 15% trong tháng sinh nhật của bạn.'}
];
// Flash Sales (MINH HỌA): sản phẩm trong chương trình được áp giá flash tự động ở mọi nơi
const FLASH_DURATION = (2 * 3600 + 15 * 60 + 30) * 1000;
const FLASH={1:{price:449000,total:200,sold:132},3:{price:239000,total:150,sold:87},5:{price:269000,total:200,sold:168},8:{price:199000,total:120,sold:41},9:{price:189000,total:100,sold:95}};
const fsOf=p=>FLASH[p.id]||null;
const cdText=flashEnd=>{let r=Math.max(0,Math.floor((flashEnd-Date.now())/1000));const f=n=>String(n).padStart(2,'0');return f(Math.floor(r/3600))+':'+f(Math.floor(r%3600/60))+':'+f(r%60)};
const PAYS={cod:{l:'Thanh toán khi nhận hàng',ic:'cash'},bank:{l:'Chuyển khoản ngân hàng',ic:'bank'}};
const MEM_TIERS=[
 {n:'Member',min:0,sh:'pump',b:['Tỷ lệ tích điểm: 1.000đ = 1 điểm, điểm dùng để đổi voucher.','Nhận voucher chào mừng thành viên mới.']},
 {n:'Silver',min:3000,sh:'bottle',b:['Tích điểm x1.2 cho mọi đơn hàng.','Voucher sinh nhật giảm 15%.']},
 {n:'Gold',min:10000,sh:'jar',b:['Tích điểm x1.5 cho mọi đơn hàng.','Miễn phí vận chuyển mọi đơn.']},
 {n:'Diamond',min:30000,sh:'spray',b:['Tích điểm x2 cho mọi đơn hàng.','Quà tặng độc quyền mỗi quý.']}
];
const AREAS=['Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh','Phường Tân Phong, Quận 7, TP. Hồ Chí Minh','Phường 10, Quận Gò Vấp, TP. Hồ Chí Minh','Phường Dịch Vọng, Quận Cầu Giấy, Hà Nội','Phường Hải Châu 1, Quận Hải Châu, Đà Nẵng'];
const icons={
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
const CONTACTS=[['An Nguyễn','#6c8ebf'],['Anh Thư','#c27ba0'],['Bảo Trân','#8e7cc3'],['Hoàng Long','#76a5af'],['Lan Phạm','#e69138'],['Minh Khoa','#6aa84f'],['Thu Hà','#cc4125']];
const SHARE_ILL=`<svg viewBox="0 0 300 130" width="300" height="130"><circle cx="230" cy="70" r="70" fill="#dedede"/><rect x="200" y="22" width="62" height="100" rx="10" fill="#111"/><rect x="206" y="30" width="50" height="86" rx="6" fill="#fafafa"/><circle cx="231" cy="62" r="11" fill="#555"/><path d="M215 100c2-16 30-16 32 0v16h-32z" fill="#8a8a8a"/>${[[40,'#555'],[85,'#777'],[130,'#444'],[170,'#666']].map(([x,c],i)=>`<circle cx="${x}" cy="${68+i%2*6}" r="10" fill="#111"/><path d="M${x-14} 130l3-34c2-12 20-12 22 0l3 34z" fill="${c}"/><rect x="${x-14}" y="${20+i%2*8}" width="30" height="20" rx="6" fill="#fff" stroke="#bbb"/><path d="M${x-8} ${30+i%2*8}h18" stroke="#999" stroke-width="2"/>`).join('')}</svg>`;
const svgIcon=(name,sz=22,sw=1.8)=>`<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(icons,name)?icons[name]:icons.home}</svg>`;
const NEWS_TABS=['Tất cả','Chăm sóc da','Tin H2B'];
// Bài viết MINH HỌA (ảnh dùng lại ảnh sản phẩm / banner)
const NEWS=[
 {id:1,t:'Đồng hành cùng H2B Global – mỹ phẩm chính hãng cho làn da khỏe',c:'Tin H2B',img:'assets/banner-home.jpg',fit:'cover',tm:'09:27, 08/12/2026',v:66,pid:1,b:['H2B Global mang đến các dòng mỹ phẩm chính hãng, tập trung vào phục hồi và duy trì làn da khỏe mỗi ngày.','Mini App giúp bạn xem sản phẩm, nhận ưu đãi thành viên và đặt hàng nhanh ngay trên Zalo.','Quan tâm OA H2B Global để nhận thông tin sản phẩm mới và voucher dành riêng cho bạn.']},
 {id:2,t:'Quy trình chăm sóc da 5 bước mỗi ngày',c:'Chăm sóc da',img:'assets/news-quy-trinh.jpg',fit:'cover',tm:'10:11, 05/12/2026',v:48,pid:1,b:['Làm sạch – cân bằng – tinh chất – dưỡng ẩm – chống nắng: năm bước cơ bản giúp làn da luôn ở trạng thái ổn định.','Bắt đầu bằng sữa rửa mặt dịu nhẹ, sau đó dùng nước cân bằng để chuẩn bị da cho các bước dưỡng.','Tinh chất phục hồi da dùng sau nước cân bằng và trước kem dưỡng. Ban ngày luôn kết thúc bằng kem chống nắng.']},
 {id:3,t:'Chống nắng đúng cách: những điều cần nhớ',c:'Chăm sóc da',img:'assets/news-chong-nang.jpg',fit:'cover',tm:'17:44, 01/12/2026',v:39,pid:5,b:['Kem chống nắng nên là bước cuối cùng của quy trình dưỡng da ban ngày, thoa đủ lượng cho mặt và cổ.','Thoa trước khi ra ngoài khoảng 15 phút và thoa lại sau mỗi 2–3 giờ nếu ở ngoài trời lâu hoặc ra nhiều mồ hôi.','Cuối ngày làm sạch kỹ bằng nước tẩy trang rồi sữa rửa mặt dịu nhẹ.']},
 {id:4,t:'Mặt nạ ngủ phục hồi – bí quyết cho làn da buổi sáng',c:'Chăm sóc da',img:'assets/news-mat-na-ngu.jpg',fit:'cover',tm:'20:05, 28/11/2026',v:25,pid:10,b:['Mặt nạ ngủ là bước dưỡng cuối cùng vào buổi tối, giúp da được nuôi dưỡng liên tục trong lúc nghỉ ngơi.','Dùng 2–3 lần mỗi tuần sau bước tinh chất, thoa một lớp mỏng và rửa lại bằng nước sạch vào sáng hôm sau.']},
 {id:5,t:'Ưu đãi thành viên tháng 12: giảm 50K cho đơn từ 300K',c:'Tin H2B',img:'assets/news-uu-dai-t12.jpg',fit:'cover',tm:'08:30, 25/11/2026',v:71,pid:2,b:['Thành viên H2B Global nhận voucher giảm 50.000đ cho đơn hàng từ 300.000đ, áp dụng toàn bộ sản phẩm.','Voucher có sẵn trong mục Ưu đãi của tôi. Chọn mã khi thanh toán để được áp dụng.']},
 {id:6,t:'Khách hàng nói gì về H2B Global',c:'Tin H2B',img:'assets/news-khach-hang.jpg',fit:'cover',tm:'14:12, 20/11/2026',v:33,pid:6,b:['Cảm ơn những chia sẻ của khách hàng đã đồng hành cùng H2B Global trong thời gian qua.','Chúng mình luôn lắng nghe để cải thiện sản phẩm và dịch vụ mỗi ngày.']}
];
const CHEV=svgIcon('chev',20,1.6);
const newsCard=n=>`<button class="nc" data-action="nid" data-value="${n.id}"><span class="ni"><img style="object-fit:${n.fit}" src="${n.img}" alt=""></span><b>${n.t}</b><small><span>${n.tm}</span><span class="vw">${svgIcon('eye',14,1.8)}${n.v}</span></small></button>`;
const SHORTCUTS=[['offers','ticket','ƯU ĐÃI'],['flash','flash','FLASH SALES'],['news','news','TIN TỨC'],['account','user','TÀI KHOẢN']];
const ORDER_ST=[['wait','Chờ thanh toán','boxclock'],['proc','Đang xử lý','handbox'],['ship','Đang giao','truck'],['done','Đánh giá','star']];
const ME={name:'Nguyễn Minh Anh',phone:'0912 345 456'};
const WELCOME_ILL=`<svg viewBox="0 0 360 190" width="100%" style="display:block;background:linear-gradient(135deg,#f4f4f4,#e6e6e6)"><rect x="70" y="18" width="220" height="4" fill="#d6d6d6"/><rect x="92" y="22" width="176" height="120" fill="#fafafa" stroke="#ddd"/><path d="M180 22v120" stroke="#e4e4e4"/><ellipse cx="180" cy="176" rx="130" ry="8" fill="#0000000d"/><circle cx="110" cy="58" r="13" fill="#222"/><path d="M98 78c4-10 20-10 24 0l4 34h-32z" fill="#888"/><path d="M98 112l-6 60M122 112l6 60" stroke="#333" stroke-width="9" stroke-linecap="round"/><circle cx="252" cy="46" r="13" fill="#222"/><path d="M238 66c4-10 24-10 28 0l2 44h-32z" fill="#111"/><path d="M242 110l-4 62M262 110l6 62" stroke="#9a9a9a" stroke-width="10" stroke-linecap="round"/><path d="M262 70l18-22" stroke="#111" stroke-width="8" stroke-linecap="round"/><g transform="rotate(-6 180 104)"><rect x="118" y="78" width="132" height="54" rx="8" fill="#111"/><path d="M134 132l-6 14 18-14z" fill="#111"/><text x="184" y="101" font-size="15" font-weight="800" text-anchor="middle" fill="#fff">CHÀO MỪNG</text><text x="184" y="122" font-size="15" font-weight="800" text-anchor="middle" fill="#d9d9d9">QUÝ KHÁCH</text></g></svg>`;
const SEED_ADDR={name:'Nguyễn Minh Anh',phone:'0912345456',area:AREAS[0],line:'12 Nguyễn Huệ',def:true};
let S;
const initial=()=>({message:'',flashEnd:Date.now()+FLASH_DURATION,profile:{...ME,birth:'1995-08-20',gender:'Nữ',email:''},role:'retail',screen:'home',stack:[],cat:0,pid:null,cart:{},toast:'',offerTab:'all',claimedOffers:[],orders:[],
 sheet:null,smode:'add',sq:1,gi:0,buyNow:null,pay:null,note:'',vcode:'',applied:null,addrs:[Object.assign({},SEED_ADDR)],addrSel:0,picking:false,editAddr:null,ordTab:'proc',tierTab:null,
 csel:[],share:null,shareSel:[],chatTo:0,
 oaFollow:false,regName:true,regPhone:true,oaMsgs:[],newsTab:0,nid:0,afterOa:false,afterReg:null});
const unit=p=>fsOf(p)?fsOf(p).price:p.p;
const oldP=p=>fsOf(p)?p.p:p.op;
const line=(p,q)=>unit(p,q)*q;
const pById=id=>P.find(x=>x.id==id);
const cartItems=()=>Object.entries(S.cart).map(([id,q])=>({p:pById(id),q})).filter(x=>x.p&&x.q>0);
const total=()=>cartItems().reduce((s,x)=>s+line(x.p,x.q),0);
const count=()=>cartItems().reduce((s,x)=>s+x.q,0);
const selItems=()=>cartItems().filter(x=>S.csel.includes(x.p.id));
const selTotal=()=>selItems().reduce((s,x)=>s+line(x.p,x.q),0);
const coItems=()=>S.buyNow?[{p:pById(S.buyNow.pid),q:S.buyNow.q}]:selItems();
const coSub=()=>coItems().reduce((s,x)=>s+line(x.p,x.q),0);
const availV=()=>VOUCHERS;
const appliedV=()=>availV().find(v=>v.id===S.applied)||null;
const discOf=(v,sub)=>!v||sub<v.min?0:v.type==='pct'?Math.round(sub*v.val):Math.min(v.val,sub);
const shipFee=sub=>sub>=FREESHIP?0:SHIP;
const pts=()=>Math.floor(S.orders.filter(o=>o.st!=='wait').reduce((s,o)=>s+o.total,0)/1000);
const tierList=()=>MEM_TIERS;
const curTier=()=>{const T=tierList(),p=pts();let i=0;T.forEach((t,k)=>{if(p>=t.min)i=k});return i};
function shapeSvg(type,c,sz=64){
 const h=Math.round(sz*1.5);
 const label=`<text x="20" y="37" font-size="7" text-anchor="middle" font-weight="800" fill="#111">H2B</text>`;
 if(type==='jar')return `<svg width="${sz}" height="${h}" viewBox="0 0 40 60"><rect x="8" y="4" width="24" height="10" rx="3" fill="#2b3a36"/><rect x="6" y="14" width="28" height="40" rx="10" fill="${c}"/><rect x="10" y="24" width="20" height="16" rx="3" fill="#ffffffd0"/>${label}</svg>`;
 if(type==='tube')return `<svg width="${sz}" height="${h}" viewBox="0 0 40 60"><path d="M14 2h12l3 8h-18z" fill="#2b3a36"/><path d="M11 10h18l4 10v30a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4V20z" fill="${c}"/><rect x="9" y="30" width="22" height="14" rx="2" fill="#ffffffd0"/>${label}</svg>`;
 if(type==='pump')return `<svg width="${sz}" height="${h}" viewBox="0 0 40 60"><rect x="16" y="1" width="8" height="6" fill="#2b3a36"/><path d="M12 7h16l3 3-3 3H12l-3-3z" fill="#9aa6a2"/><rect x="8" y="13" width="24" height="45" rx="9" fill="${c}"/><rect x="11" y="26" width="18" height="18" rx="3" fill="#ffffffd0"/>${label}</svg>`;
 if(type==='spray')return `<svg width="${sz}" height="${h}" viewBox="0 0 40 60"><rect x="15" y="0" width="4" height="8" fill="#9aa6a2"/><path d="M8 8h6l10-5 6 3-4 2h-2v2h-14z" fill="#2b3a36"/><rect x="9" y="12" width="22" height="46" rx="4" fill="${c}"/><rect x="12" y="24" width="16" height="18" rx="3" fill="#ffffffd0"/>${label}</svg>`;
 return `<svg width="${sz}" height="${h}" viewBox="0 0 40 60"><rect x="15" y="2" width="10" height="8" rx="2" fill="#2b3a36"/><rect x="12" y="9" width="16" height="6" rx="2" fill="#d9c9a0"/><rect x="6" y="14" width="28" height="44" rx="8" fill="${c}"/><rect x="10" y="26" width="20" height="18" rx="3" fill="#ffffffd0"/>${label}</svg>`;
}
const QR=(()=>{const n=25;let seed=11,s='';const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
 const fin=(x,y)=>`<rect x="${x}" y="${y}" width="7" height="7" rx="1.6" fill="#111"/><rect x="${x+1}" y="${y+1}" width="5" height="5" rx="1" fill="#fff"/><rect x="${x+2}" y="${y+2}" width="3" height="3" rx=".7" fill="#111"/>`;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const inF=(x<8&&y<8)||(x>n-9&&y<8)||(x<8&&y>n-9);const inC=x>=9&&x<=15&&y>=10&&y<=14;if(inF||inC)continue;if(rnd()<.48)s+=`<circle cx="${x+.5}" cy="${y+.5}" r=".43" fill="#111"/>`}
 return `<svg viewBox="0 0 25 25" width="176" height="176">${s}${fin(0,0)}${fin(18,0)}${fin(0,18)}</svg>`})();
const MAP_SVG=`<svg width="190" height="150" viewBox="0 0 190 150"><g opacity=".5"><rect x="62" y="20" width="18" height="70" fill="#e1e1e1"/><rect x="112" y="34" width="22" height="56" fill="#e6e6e6"/></g><path d="M22 128 47 66l48 10 48-10 26 62-48-8-26 8-26-8z" fill="#ececec" stroke="#d2d2d2"/><path d="M47 66l-25 62M95 76v60M143 66l26 62" stroke="#d2d2d2"/><path d="M40 112l30-18 26 16 28-14 28 10" stroke="#9c9c9c" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M95 104s-28-25-28-46a28 28 0 0 1 56 0c0 21-28 46-28 46z" fill="#111"/><circle cx="95" cy="58" r="11" fill="#fff"/><path d="M40 70s-9-8-9-14a9 9 0 0 1 18 0c0 6-9 14-9 14z" fill="#9c9c9c"/><path d="M152 62s-8-7-8-12a8 8 0 0 1 16 0c0 5-8 12-8 12z" fill="#9c9c9c"/></svg>`;
const go=s=>{S.stack.push(S.screen);S.screen=s;S.sheet=null;S.share=null};
const back=()=>{S.screen=S.stack.pop()||'home';S.sheet=null;S.share=null;S.picking=false};
const toast=message=>{S.toast=message};

function priceBlock(p){return `<span class="price">${fmt(unit(p))}</span><span class="old">${fmt(oldP(p))}</span>`}
function tagFor(p){const f=fsOf(p);return f?`<div><span class="tag t-fs">${svgIcon('flash',11,2.4)}Flash Sale −${Math.round((1-f.price/p.p)*100)}%</span></div>`:''}
function card(p) {
  return `<div class="pc">
    <button class="product-link" data-action="open" data-value="${p.id}">
      <span class="im" style="background:${pBg(p)}">${pVis(p,52)}</span>
      <span class="in"><span class="n">${p.n}</span><span class="sz">${p.sz}</span><span class="pr">${priceBlock(p)}</span></span>
    </button>
    ${tagFor(p)}
    <button class="plus" data-action="plus" data-value="${p.id}" aria-label="Thêm ${esc(p.n)} vào giỏ">${svgIcon('plus',18,2.4)}</button>
  </div>`;
}
const zav=(i,sz)=>{const c=CONTACTS[i],w=c[0].split(' ');return `<span class="zav" style="background:${c[1]}${sz?`;width:${sz}px;height:${sz}px`:''}">${w[0][0]}</span>`};
const zcard=()=>{const p=pById(S.pid);return `<div class="zcard"><div class="ml">▦ Mini App</div><div class="br"><img src="assets/h2b-logo.jpg" alt="">H2B Global</div><div class="pn">${p.n}</div><div class="pi" style="background:${pBg(p)}">${pVis(p,48)}</div></div>`};
const thumb=(p,box,sz)=>`<div class="th" style="background:${pBg(p)}">${pVis(p,sz)}</div>`;

function homeHeader(basket){
  if(S.role==='guest')return `<div class="hrow home"><button class="hi" data-action="login"><span class="ava g">${svgIcon('user',22)}</span><span><b>Xin chào, Guest</b><small>Chạm để đăng ký thành viên</small></span></button>${basket}</div>`;
  return `<div class="hrow home"><div class="hi"><span class="ava">${esc(S.profile.name[0])}</span><span><b>Xin chào, ${esc(S.profile.name)}</b><small>${ME.phone}</small></span></div>${basket}</div>`;
}
function accHeader(basket){
  if(S.role==='guest')return homeHeader(basket);
  return `<div class="hrow home"><div class="hi acc"><span class="ava">${esc(S.profile.name[0])}</span><span><b>${esc(S.profile.name)}</b><small>${ME.phone}</small></span></div>${basket}</div>`;
}
const oaCard=()=>S.oaFollow?'':`<div class="oacard"><p>Quan tâm Zalo OA để nhận các thông tin mới nhất</p><div class="r"><img src="assets/h2b-logo.jpg" alt=""><b>H2B Global</b><button data-action="oaAsk">Quan tâm</button></div></div>`;
function renderShortcuts(list){
  return `<div class="shortcuts">${list.map(([id,icon,label])=>`<button data-go="${id}"><span class="sic">${svgIcon(icon,22)}</span>${label}</button>`).join('')}</div>`;
}
function vcCard(v,mode){
  const claimed=S.claimedOffers.includes(v.id);
  let act='';
  if(mode==='info')act=`<span>${v.note}</span>`;
  else if(mode==='apply'){const ok=coSub()>=v.min;act=ok?`<button data-action="apply" data-value="${v.id}" class="${S.applied===v.id?'ok2':''}">${S.applied===v.id?'Đang dùng':'Áp dụng'}</button>`:`<span>Đơn từ ${fmt(v.min)}</span>`}
  else act=claimed?(v.code?`<button class="ok2" data-action="tab" data-value="list">Dùng ngay</button>`:`<span>✓ Đã lưu</span>`):`<button data-action="claim" data-value="${v.id}">Lưu</button>`;
  return `<div class="vc"><div class="st">${v.big}<small>${v.unit}</small></div><div class="bd"><b>${v.title}</b><p>${v.desc}</p><div class="ft"><span>${v.code&&(claimed||mode==='apply')?`Mã: <b style="display:inline;font-size:11px;color:#111">${v.code}</b>`:'HSD: 31/12/2026'}</span>${act}</div></div></div>`;
}
const qrSec=()=>`<div class="qr"><p>Chia sẻ mã QR này để kết bạn nhanh chóng, bảo mật</p><img class="lg" src="assets/h2b-logo.jpg" alt="H2B Global"><h3>H2B Global</h3><div class="qrbox">${QR}<img class="ql" src="assets/h2b-logo.jpg" alt=""></div><div class="qra"><button data-action="qrdl">${svgIcon('download',20,1.6)} Tải xuống</button><button data-action="qrshare">${svgIcon('share',20,1.6)} Chia sẻ</button></div></div><div class="pwr"><span class="pk">${svgIcon('check',14,2.4)}</span>POWERED BY CNV CDP</div>`;

const V={
 home(){
  return {title:'H2B Global',body:`<div class="hero-wrap"><div class="bnr"><img src="assets/banner-home.jpg" alt="H2B Global – Thế giới mỹ phẩm chính hãng"><div class="dots"><i class="on"></i><i></i><i></i></div></div></div>
  ${renderShortcuts(SHORTCUTS)}
  ${oaCard()}
  <div class="sec"><b>Sản phẩm nổi bật</b><button data-go="list">Xem tất cả ›</button></div>
  <div class="grid">${P.slice(0,4).map(card).join('')}</div>
  <div class="sec" style="padding-top:16px"><b>Tin tức mới nhất</b><button data-go="news">Xem tất cả ›</button></div>
  <div class="ngrid hm">${NEWS.slice(0,2).map(newsCard).join('')}</div>`};
 },
 list(){
  const list=P.filter(p=>S.cat==0||p.c==CATS[S.cat]);
  const n=count();
  return {title:'Sản phẩm',footer:n?`<button class="bag" data-action="cartOpen">${svgIcon('cart',22,1.8)} ${n}</button><button class="bigbtn" data-action="checkout">Thanh toán · ${fmt(selTotal())}</button>`:'',
  body:`<div class="bar">🔍 Tìm sản phẩm…</div>
  <div class="cats">${CATS.map((c,i)=>`<button class="chip ${i==S.cat?'on':''}" data-action="cat" data-value="${i}">${c}</button>`).join('')}</div>
  <div class="grid">${list.map(card).join('')}</div>`};
 },
 detail(){
  const p=pById(S.pid);
  const gv=[[`${p.col}77`,130],['#ededed',112],[`${p.col}40`,120],['#e2e2e2',100]][S.gi%4];
  return {title:'Chi tiết sản phẩm',fcls:'pd',
  footer:`<button class="chatb" data-action="openOA"><span class="zl">Zalo</span><span class="rd"></span>Chat ngay</button><button class="bo" data-action="cartSheet">Thêm vào giỏ hàng</button><button class="bf" data-action="buySheet">Mua ngay</button>`,
  body:`<div class="gal" style="background:${p.img?'#f8f8f7':gv[0]}">${p.img?`<img class="pimg" src="${p.img}" alt="${esc(p.n)}" style="transform:scale(${[1,1.45,1.2,.85][S.gi%4]})">`:shapeSvg(p.shape,p.col,gv[1])}<button class="share" data-action="share" aria-label="Chia sẻ">${svgIcon('share',24,1.7)}</button><span class="brand">H2B</span><button class="cnt" data-action="gal" aria-label="Đổi góc xem ảnh">${S.gi%4+1}/4</button></div>
  <div class="pinfo"><h1>${p.n}</h1><div>${priceBlock(p)}</div>${tagFor(p)}</div>
  <button class="sharebar" data-action="share"><span class="c">${svgIcon('share',19,1.8)}</span><b>Chia sẻ ngay cho bạn bè</b>${svgIcon('arrowR',24,1.6)}</button>
  <div class="dsec"><h3>Chi tiết sản phẩm</h3><div class="dimg"><span class="new">NEW</span><div class="nm">${p.n}</div>${p.img?`<img class="dpi" src="${p.img}" alt="">`:shapeSvg(p.shape,p.col,70)}</div>
  <p class="dtxt">${p.d}</p><p class="dtxt"><b>Dung tích:</b> ${p.sz}<br><b>Danh mục:</b> ${p.c}<br><b>Xuất xứ:</b> Hàn Quốc</p></div>`};
 },
 checkout(){
  const it=coItems(),sub=coSub(),v=appliedV(),dc=discOf(v,sub),sh=shipFee(sub),tot=Math.max(0,sub-dc+sh);
  const a=S.addrs[S.addrSel],pm=S.pay?PAYS[S.pay]:null,n=it.reduce((s,x)=>s+x.q,0);
  return {title:'Trang thanh toán',fcls:'co',
  footer:`<div class="tt"><span>Tổng thanh toán:</span><b>${fmt(tot)}</b></div><button class="bigbtn ${S.pay&&a?'':'dis'}" data-action="place">Đặt hàng</button>`,
  body:`<div class="cs"><div class="hd"><h4>Thông tin người nhận hàng</h4><button class="lnk" data-action="pickAddr">Thay đổi</button></div>
  ${a?`<div class="rcv">${svgIcon('user',20)}<b>${esc(a.name)} | ${esc(a.phone)}</b></div><div class="rcv">${svgIcon('pin',20)}<span>${esc(a.line)}, ${esc(a.area)}</span></div>`:`<button class="rcv" data-action="pickAddr">${svgIcon('pin',20)}<span>Thêm địa chỉ nhận hàng ›</span></button>`}</div>
  <div class="mail"></div><div class="sp"></div>
  <div class="cs"><h4>Sản phẩm đã chọn (${n})</h4>${it.map(({p,q})=>`<div class="oi"><span class="q">${q}x</span>${thumb(p,58,24)}<div class="m">${p.n}<small>${p.sz}</small></div><div class="r">${fmt(unit(p,q))}<s>${fmt(oldP(p))}</s></div></div>`).join('')}</div>
  <div class="cs note"><h4>Ghi chú</h4><input data-bind="note" value="${esc(S.note)}" placeholder="Lưu ý cho người bán..."></div>
  <div class="cs" style="border-top:1px solid var(--line)"><div class="hd"><h4>Chọn mã giảm giá</h4><button class="lnk" data-action="vsheet">Xem tất cả</button></div>
  <div class="tagl">Chọn 🎁Voucher lớn nhất để được 🔥giảm nhiều nhất!</div>
  ${v?`<div class="vchip"><span>✓ <b>${v.code}</b> · ${v.title}${dc?'':` <span style="color:var(--org)">(chưa đủ điều kiện)</span>`}</span><button data-action="unapply">Bỏ mã</button></div>`:`<div class="vin"><input data-bind="vcode" value="${esc(S.vcode)}" placeholder="Nhập mã ưu đãi của bạn..."><button data-action="apply">Áp dụng</button></div>`}
  </div><div class="sp"></div>
  <div class="cs sum"><h4 style="margin-bottom:8px">Thanh toán</h4><div class="row"><span>Tạm tính</span><span>${fmt(sub)}</span></div><div class="row dc"><span>Giảm giá</span><span>${dc?'−':''}${fmt(dc)}</span></div><div class="row"><span>Phí vận chuyển</span><span>${fmt(sh)}</span></div></div><div class="zig"></div><div class="sp"></div>
  <div class="cs"><h4>Phương thức thanh toán</h4><button class="pmc" data-action="psheet"><span class="wi">${svgIcon(pm?pm.ic:'wallet',24,1.6)}</span><span class="t">${pm?pm.l:'Thanh toán khi nhận hàng, Chuyển khoản ngân hàng'}</span><span class="lnk">${pm?'Thay đổi':'Lựa chọn'}</span></button></div>`};
 },
 news(){
  const list=NEWS.filter(n=>S.newsTab==0||n.c===NEWS_TABS[S.newsTab]);
  return {title:'Tin tức',hmid:`<button class="nsrch" data-action="newsSearch">${svgIcon('search',18,1.8)}<span>Tìm kiếm thông tin</span></button>`,
  body:`<div class="ntabs">${NEWS_TABS.map((t,i)=>`<button class="${i==S.newsTab?'on':''}" data-action="ntab" data-value="${i}">${t}</button>`).join('')}</div>
  <div class="nsec"><b>Tin tức mới nhất</b><button data-action="ntab" data-value="0">Tất cả</button></div>
  <div class="ngrid">${list.map(newsCard).join('')}</div>`};
 },
 newsDetail(){
  const n=NEWS.find(x=>x.id===S.nid)||NEWS[0],p=pById(n.pid);
  return {title:'Tin tức',body:`<div class="nd"><div class="nimg"><img style="object-fit:${n.fit}" src="${n.img}" alt=""></div>
  <div class="nb"><span class="ncat">${n.c}</span><h1>${n.t}</h1><div class="nmeta"><span>${n.tm}</span><span class="vw">${svgIcon('eye',14,1.8)}${n.v}</span></div>${n.b.map(x=>`<p>${x}</p>`).join('')}<span class="demo">NỘI DUNG MINH HỌA</span></div>
  <button class="nrel" data-action="open" data-value="${p.id}">${thumb(p,58,24)}<div class="m"><small>Sản phẩm trong bài</small><b>${p.n}</b><span>${fmt(p.p)}</span></div>${CHEV}</button></div>`};
 },
 offers(){
  const list=availV();
  const mine=list.filter(v=>S.claimedOffers.includes(v.id));
  const all=`${list.map(v=>vcCard(v,'list')).join('')}<div class="small" style="padding:4px 16px 14px">Mức ưu đãi là <b>DỮ LIỆU MINH HỌA</b>, chờ H2B xác nhận chương trình thật.</div>`;
  return {title:'Ưu đãi',body:`<div class="utabs"><button class="${S.offerTab==='all'?'on':''}" data-action="otab" data-value="all">Tất cả</button><button class="${S.offerTab==='mine'?'on':''}" data-action="otab" data-value="mine">Ưu đãi của tôi${mine.length?` (${mine.length})`:''}</button></div>
  <div class="ofbar"><span class="pill">${svgIcon('list',18,1.6)} Tất cả</span>${svgIcon('sort',24,1.6)}</div>
  ${S.offerTab==='all'?all:mine.length?mine.map(v=>vcCard(v,'list')).join(''):`<div class="center" style="padding-top:80px"><p class="small">Bạn chưa lưu ưu đãi nào.<br>Vào tab "Tất cả" và bấm "Lưu".</p></div>`}`};
 },
 orders(){
  const list=S.orders.filter(o=>o.st===S.ordTab);
  const cnt=k=>S.orders.filter(o=>o.st===k).length;
  const nextBtn={wait:['proc','Tôi đã chuyển khoản'],proc:['ship','Giả lập: H2B giao hàng'],ship:['done','Đã nhận hàng'],done:['rate','Đánh giá']};
  return {title:'Đơn hàng',body:`<div class="otabs">${ORDER_ST.map(([k,l])=>`<button class="${S.ordTab===k?'on':''}" data-action="ot" data-value="${k}">${l}${cnt(k)?` (${cnt(k)})`:''}</button>`).join('')}</div>
  ${list.length?list.map(o=>{const nb=nextBtn[o.st];return `<div class="ocard"><div class="oh"><span><b>#${o.id}</b> · ${o.date}</span><span class="st">${ORDER_ST.find(x=>x[0]===o.st)[1]}</span></div>
   ${o.items.map(x=>{const p=pById(x.id);return p?`<div class="oi">${thumb(p,58,24)}<div class="m">${p.n}<small>${p.sz} · x${x.q}</small></div></div>`:''}).join('')}
   ${o.st==='wait'?`<div class="bankinfo"><b>Chuyển khoản tới</b> <span class="demo">MINH HỌA</span><br>Ngân hàng: Vietcombank · STK: 0123 456 789<br>Chủ TK: CÔNG TY H2B GLOBAL · Nội dung: ${o.id}</div>`:''}
   <div class="of"><span>${PAYS[o.pay]?PAYS[o.pay].l:''}<br><b>Tổng: ${fmt(o.total)}</b></span><button class="sbtn" data-action="ost" data-value="${o.id}:${nb[0]}">${nb[1]}</button></div></div>`}).join('')
  :`<div class="center" style="padding-top:70px"><div class="ic">📦</div><h2 style="font-size:17px">Chưa có đơn hàng</h2><p class="small">Đơn hàng ở trạng thái này sẽ hiển thị tại đây.</p><button class="btn" data-action="tab" data-value="list">Xem sản phẩm</button></div>`}`};
 },
 flash(){
  const items=P.filter(p=>fsOf(p));
  const row=p=>{const f=fsOf(p),pct=Math.round(f.sold/f.total*100),hot=pct>=90;
   return `<div class="fsr"><span class="off">−${Math.round((1-f.price/p.p)*100)}%</span>${thumb(p,92,40)}<div class="m"><button class="n" data-action="open" data-value="${p.id}">${p.n}</button><div class="sz">${p.sz}</div><div class="pr"><span class="price">${fmt(f.price)}</span><span class="old">${fmt(p.p)}</span></div><div class="fsbar"><i style="width:${pct}%"></i><span>${hot?'Sắp hết hàng':'Đã bán '+f.sold+'/'+f.total}</span></div><button class="buy" data-action="flashBuy" data-value="${p.id}">Mua ngay</button></div></div>`};
  return {title:'Flash Sales',body:`<div class="fshero"><div class="t">${svgIcon('flash',22,2)} FLASH SALES</div><div class="cd">Kết thúc sau<b data-cd>${cdText(S.flashEnd)}</b></div><small>Giá flash tự áp dụng khi thêm giỏ · số lượng có hạn <span class="demo">MINH HỌA</span></small></div>
  <div class="fslist">${items.map(row).join('')}</div>`};
 },
 account(){
  const r=S.role;
  const mrow=(go,ic,lb,rt='')=>`<button class="mrow" ${r==='guest'?'data-action="login"':`data-action="go" data-value="${go}"`}><span class="mi">${svgIcon(ic,24,1.4)}</span><span class="lb">${lb}</span>${rt}${CHEV}</button>`;
  if(r==='guest')return {title:'Tài khoản',body:`<div class="hero-wrap acc"><div class="acc-card"><button class="regc" data-action="login"><span class="av">${svgIcon('user',26,1.6)}</span><span class="t"><b>Đăng ký thành viên</b><small>Tích điểm đổi thưởng, mở rộng tiện ích</small></span>${CHEV}</button></div></div>
  <div class="mlist">${mrow('profile','gear','Chỉnh sửa thông tin')}${mrow('orders','clip','Đơn hàng','<span class="rt">Xem tất cả</span>')}${mrow('points','clock','Lịch sử tích điểm')}${mrow('addrBook','book','Sổ địa chỉ')}</div>${qrSec()}`};
  const T=tierList(),ci=curTier(),pt=pts();
  const cnt=k=>S.orders.filter(o=>o.st===k).length;
  return {title:'Tài khoản',body:`<div class="hero-wrap acc"><div class="acc-card"><button class="r1" data-action="go" data-value="tier"><b>${T[ci].n}</b>${shapeSvg(T[ci].sh,'#d9d9d9',16)}<span class="pt">${num(pt)}</span>${CHEV}</button><button class="mrow" data-action="go" data-value="offers"><span class="gi">${svgIcon('gift',20,1.6)}</span><span class="lb">Ưu đãi</span>${CHEV}</button></div></div>
  <div class="mlist">${mrow('profile','gear','Chỉnh sửa thông tin')}
  <button class="mrow nb" data-action="go" data-value="orders"><span class="mi">${svgIcon('clip',24,1.4)}</span><span class="lb">Đơn hàng</span><span class="rt">Xem tất cả</span>${CHEV}</button>
  <div class="ost">${ORDER_ST.map(([k,l,i])=>`<button data-action="osgo" data-value="${k}">${svgIcon(i,36,1.2)}<span>${l}</span>${cnt(k)?`<em>${cnt(k)}</em>`:''}</button>`).join('')}</div>
  ${mrow('points','clock','Lịch sử tích điểm')}${mrow('addrBook','book','Sổ địa chỉ')}</div>
  ${qrSec()}`};
 },
 tier(){
  const T=tierList(),pt=pts(),ci=curTier(),nx=T[ci+1],tt=S.tierTab==null?ci:S.tierTab;
  const pct=nx?Math.min(100,(pt-T[ci].min)/(nx.min-T[ci].min)*100):100;
  return {title:'Hạng thành viên',body:`<div class="tban"><div class="ml">MEMBERSHIP LEVEL</div><div class="dt">${T.map((t,i)=>`<i class="${i===ci?'on':''}"></i>`).join('')}</div><div class="ht">— HẠNG THÀNH VIÊN —</div><h2>${T[ci].n.toUpperCase()}</h2><em>Beauty from Korea.</em></div>
  <div class="tprog"><div class="tp"><span>${T[ci].n}</span><span>${num(pt)} điểm</span></div><div class="pb"><i style="width:${pct}%"></i></div><small>${nx?`Còn ${num(nx.min-pt)} điểm nữa để lên hạng ${nx.n}`:'Bạn đang ở hạng cao nhất'}</small></div>
  <div class="mlist" style="margin-top:0"><button class="mrow" data-action="go" data-value="points"><span class="lb">Lịch sử tích điểm</span>${CHEV}</button><button class="mrow" data-action="go" data-value="offers"><span class="lb">Ưu đãi hiện có</span>${CHEV}</button></div>
  <div style="background:#fff;margin-top:10px;padding:10px 0 22px"><div class="ttabs">${T.map((t,i)=>`<button class="${i===tt?'on':''}" data-action="tt" data-value="${i}">${shapeSvg(t.sh,i===tt?'#bdbdbd':'#e3e3e3',16)}${t.n}</button>`).join('')}</div>
  ${T[tt].b.map(x=>`<div class="tben"><i>${svgIcon('check',15,2.2)}</i><span>${x}</span></div>`).join('')}
  <div class="small" style="padding:12px 16px 0">Mốc lên hạng: ${num(T[tt].min)} điểm <span class="demo">MINH HỌA</span></div></div>`};
 },
 points(){
  const h=S.orders.filter(o=>o.st!=='wait');
  return {title:'Lịch sử tích điểm',body:h.length?`<div class="mlist" style="margin-top:0">${h.map(o=>`<div class="mrow"><span class="lb">Đơn hàng #${o.id}<br><span class="small">${o.date}</span></span><b>+${num(Math.floor(o.total/1000))} điểm</b></div>`).join('')}</div>`:`<div class="center" style="padding-top:120px"><p class="small">Chưa có lịch sử tích điểm.</p></div>`};
 },
 addrBook(){
  if(!S.addrs.length)return {title:'Sổ địa chỉ',fcls:'pl',footer:`<button class="bigbtn" data-action="newAddr">Thêm địa chỉ mới</button>`,body:`<div class="empty">${MAP_SVG}<h2>Bạn chưa có địa chỉ</h2><p>Vui lòng thêm địa chỉ cho đơn hàng của bạn</p></div>`};
  return {title:'Sổ địa chỉ',body:`${S.picking?'<div class="small" style="padding:12px 16px 0">Chọn địa chỉ nhận hàng cho đơn này</div>':''}
  ${S.addrs.map((a,i)=>`<button class="adc ${S.picking&&i==S.addrSel?'sel':''}" data-action="${S.picking?'pick':'edit'}" data-value="${i}"><div class="m"><b>${esc(a.name)}</b><div>${esc(a.phone)}<br>${esc(a.line)}, ${esc(a.area)}</div>${a.def?`<span class="defc">${svgIcon('flag',14,1.6)} Mặc định</span>`:''}</div>${CHEV}</button>`).join('')}
  <button class="adc addn" data-action="newAddr"><span>Thêm địa chỉ mới</span>${svgIcon('plus',24,1.4)}</button>`};
 },
 profile(){
  return {title:'Chỉnh sửa thông tin',fcls:'pl',footer:`<button class="bigbtn" data-action="saveProfile">Lưu thông tin</button>`,
  body:`<div class="cs fm" style="margin-top:10px"><label>Họ và tên<i>*</i></label><input data-profile="name" value="${esc(S.profile.name)}"><label>Số điện thoại</label><input value="${ME.phone}" readonly><label>Ngày sinh</label><input type="date" data-profile="birth" value="${esc(S.profile.birth)}"><label>Giới tính</label><select data-profile="gender">${['Nữ','Nam','Khác'].map(value=>`<option ${S.profile.gender===value?'selected':''}>${value}</option>`).join('')}</select><label>Email</label><input type="email" data-profile="email" value="${esc(S.profile.email)}" placeholder="Nhập email"></div>
  <div class="small" style="padding:10px 16px">Số điện thoại lấy từ Zalo, dùng để định danh khách hàng trên CNV CDP.</div>`};
 }
};

const SH={
 oa(){
  return `<div class="sheet"><div class="grab"></div><div class="zsheet"><img class="lg" src="assets/h2b-logo.jpg" alt=""><h3>Quan tâm OA H2B Global</h3><p>Để cập nhật thông tin từ Mini App H2B Global</p>
  <div class="zrows"><div class="zrow"><span class="oav"><img src="assets/h2b-logo.jpg" alt=""><span class="vchk">${svgIcon('check',9,4)}</span></span><span class="m"><b>H2B Global</b><small>Official Account</small></span></div></div>
  <div class="zbtns"><button data-action="oaLater">Để sau</button><button class="p" data-action="oaFollow">Quan tâm</button></div></div></div>`;
 },
 reg(){
  return `<div class="sheet"><div class="grab"></div><div class="zsheet"><img class="lg" src="assets/h2b-logo.jpg" alt=""><h3>Cho phép H2B Global nhận các thông tin của bạn</h3><p>H2B Global cần truy cập các thông tin dưới đây từ tài khoản Zalo của bạn để phục vụ bạn trong quá trình sử dụng <a>Tìm hiểu thêm</a></p>
  <div class="zrows"><button class="zrow" data-action="tgName"><span class="zav" style="background:#444">${esc(S.profile.name[0])}</span><span class="m"><b>${esc(S.profile.name)}</b><small>Tên, ảnh đại diện Zalo</small></span><span class="tgl ${S.regName?'on':''}"></span></button>
  <button class="zrow" data-action="tgPhone"><span class="zi">${svgIcon('phone',26,1.5)}</span><span class="m"><b>Số điện thoại liên kết với Zalo</b></span><span class="tgl ${S.regPhone?'on':''}"></span></button></div>
  <div class="zbtns"><button data-action="regNo">Từ chối</button><button class="p" data-action="regYes">Cho phép</button></div></div></div>`;
 },
 cart(){
  const p=pById(S.pid),q=S.sq;
  return `<div class="sheet"><div class="sh-prod">${thumb(p,76,40)}<div class="m"><b>${p.n}</b><div>${priceBlock(p)}</div><div class="kho">Kho: ${p.stock}</div></div><button class="x" data-action="sclose" aria-label="Đóng">${svgIcon('x',26,1.5)}</button></div>
  <div class="sh-row"><span>Số lượng</span><span class="step"><button data-action="sq" data-value="-1">−</button><b>${q}</b><button data-action="sq" data-value="1">+</button></span></div>
  <div class="sh-act"><button class="bigbtn" data-action="sconfirm">Xác nhận</button></div></div>`;
 },
 pay(){
  return `<div class="sheet"><div class="grab"></div><div class="sh-head"><button class="x" data-action="sclose" aria-label="Đóng">${svgIcon('x',26,1.5)}</button><b>Phương thức thanh toán</b></div>
  ${Object.entries(PAYS).map(([k,m])=>`<button class="pm" data-action="pay" data-value="${k}"><span class="pmi ${k}">${svgIcon(m.ic,24,1.7)}</span><span class="tx">${m.l}</span>${S.pay===k?svgIcon('check',20,2):''}</button>`).join('')}<div style="height:90px"></div></div>`;
 },
 voucher(){
  const list=availV().filter(v=>v.code);
  return `<div class="sheet"><div class="grab"></div><div class="sh-head"><button class="x" data-action="sclose" aria-label="Đóng">${svgIcon('x',26,1.5)}</button><b>Chọn mã giảm giá</b></div><div class="vlist">${list.map(v=>vcCard(v,'apply')).join('')}</div></div>`;
 },
 addr(){
  const e=S.addressDraft||(S.editAddr!=null?S.addrs[S.editAddr]:null);
  return `<div class="sheet tall"><div class="sh-head"><button class="x" data-action="sclose" aria-label="Quay lại">${svgIcon('back',26,1.5)}</button><b>${S.editAddr!=null?'Sửa địa chỉ':'Thêm địa chỉ'}</b></div>
  <div class="fm"><label>Họ và tên<i>*</i></label><input id="a-name" value="${e?esc(e.name):''}" placeholder="Nhập họ và tên">
  <label>Số điện thoại<i>*</i></label><div class="ph"><span>+84</span><input id="a-phone" value="${e?esc(e.phone):''}" placeholder="Nhập số điện thoại"></div>
  <label>Thành phố(Tỉnh)/Quận(Huyện)/Phường(Xã)<i>*</i></label><select id="a-area"><option value="">Chọn</option>${AREAS.map(x=>`<option ${e&&e.area===x?'selected':''}>${x}</option>`).join('')}</select>
  <label>Địa chỉ cụ thể <span style="color:var(--mut);font-size:12px">(Số nhà, Tên tòa nhà, Tên đường, Tên khu vực)</span><i>*</i></label><textarea id="a-line" rows="3" placeholder="Nhập địa chỉ cụ thể">${e?esc(e.line):''}</textarea></div>
  <div class="tg"><span>Đặt làm địa chỉ mặc định</span><label class="sw"><input type="checkbox" id="a-def" ${e&&e.def?'checked':''}><span></span></label></div>
  <div class="fbtns"><button class="c" data-action="sclose">Đóng</button><button class="s" data-action="saveAddr">${S.editAddr!=null?'Lưu':'Thêm mới'}</button></div></div>`;
 },
 cartList(){
  const it=cartItems(),head=`<div class="sh-head"><b>Giỏ hàng</b><button class="x r" data-action="sclose" aria-label="Đóng">${svgIcon('x',26,1.5)}</button></div>`;
  if(!it.length)return `<div class="sheet cl">${head}<div class="center" style="padding-top:90px"><div class="ic">🛒</div><h2 style="font-size:17px">Giỏ hàng trống</h2><p class="small">Thêm sản phẩm để bắt đầu.</p><button class="btn" data-action="tab" data-value="list">Xem sản phẩm</button></div></div>`;
  const sel=selItems(),all=sel.length===it.length,n=sel.reduce((s,x)=>s+x.q,0),tot=selTotal(),sv=sel.reduce((s,x)=>s+(oldP(x.p)-unit(x.p,x.q))*x.q,0);
  const cb=on=>`<span class="cb ${on?'on':''}">${on?svgIcon('check',15,2.6):''}</span>`;
  return `<div class="sheet cl">${head}
  <div class="cl-all"><button data-action="selAll" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">${cb(all)}<span class="t">Sản phẩm đã chọn (${n})</span></button><button class="del" data-action="delSel">Xóa</button></div>
  <div class="cl-list">${it.map(({p,q})=>{const on=S.csel.includes(p.id);return `<div class="cli"><button data-action="csel" data-value="${p.id}" style="padding-top:20px">${cb(on)}</button>${thumb(p,62,26)}<div class="m">${p.n}<small>${p.sz}</small></div>
   <div class="r">${fmt(unit(p,q))}<s>${fmt(oldP(p))}</s><span class="step sm"><button data-action="cq" data-value="${p.id}:-1" ${q<=1?'style="color:#ccc;background:#eee"':''}>−</button><b>${q}</b><button data-action="cq" data-value="${p.id}:1">+</button></span><button class="del" data-action="crm" data-value="${p.id}">Xóa</button></div></div>`}).join('')}</div>
  <div class="cl-foot"><div class="tt"><span>Tổng thanh toán:</span><b>${fmt(tot)}</b></div><div class="sv">${sv?`Bạn sẽ tiết kiệm được ${fmt(sv)}`:'&nbsp;'}</div>
  <button class="bigbtn ${n?'':'dis'}" data-action="checkout">Thanh toán ngay · ${n} sản phẩm</button></div></div>`;
 }
};
// ---- Mẫu tin nhắn Zalo OA (ZNS) ----
const ORD={id:'DH612058H2B',date:'10/12/2026',pay:'bank',items:[{id:1,q:1},{id:2,q:1},{id:5,q:1}]};
const ordTotal=()=>ORD.items.reduce((s,x)=>s+pById(x.id).p*x.q,0);
const phoneDigits=()=>ME.phone.replace(/\s/g,'');
const MSG_THREAD={order:['order'],pay:['order','pay'],ship:['order','pay','ship'],thanks:['thanks'],voucher:['voucher']};
const MSG_TIME={order:'09:15 10/12/2026',pay:'14:32 10/12/2026',ship:'16:05 12/12/2026',thanks:'10:29 10/12/2026',voucher:'14:04 Hôm nay'};
const LOGO='<img class="lg" src="assets/h2b-logo.jpg" alt="H2B Global">';
const MSG={
 order:()=>`<h4>ĐẶT HÀNG THÀNH CÔNG</h4><p>H2B Global cảm ơn <b>${esc(S.profile.name)}</b> đã tin tưởng sử dụng sản phẩm. Mong bạn có những trải nghiệm thật tuyệt vời cùng chúng tôi. Chi tiết đơn hàng:</p>
  <div class="kv"><span>Mã đơn hàng</span><b>${ORD.id}</b><span>Điện thoại</span><b>${phoneDigits()}</b><span>Thời điểm đặt hàng</span><b>${ORD.date}</b><span>Trạng thái đơn hàng</span><b>Đợi thanh toán</b><span>Giá tiền</span><b>${fmt(ordTotal()).replace('đ',' đ')}</b></div>
  <button class="zb" data-action="mb" data-value="orders:wait">Xem chi tiết đơn hàng</button>`,
 pay:()=>`${LOGO}<h4>XÁC NHẬN THANH TOÁN THÀNH CÔNG</h4><p>Xin chào <b>${esc(S.profile.name)}</b> có SĐT <b>${phoneDigits()}</b>.</p>
  <p>Đơn hàng <b>${ORD.id}</b> giá trị <b>${fmt(ordTotal()).replace('đ',' đ')}</b> đặt ngày <b>${ORD.date}</b> đã được XÁC NHẬN THANH TOÁN THÀNH CÔNG.</p>
  <p>Cảm ơn bạn đã chọn H2B Global. Vui lòng bấm vào XEM CHI TIẾT ĐƠN HÀNG để biết thêm trạng thái đơn hàng của bạn.</p>
  <button class="zb" data-action="mb" data-value="orders:proc">Xem chi tiết đơn hàng</button>`,
 ship:()=>`${LOGO}<h4>GIAO HÀNG THÀNH CÔNG!</h4><p>WOW! khách hàng <b>${esc(S.profile.name)}</b> ơi,</p>
  <p>Đơn hàng <b>${ORD.id}</b> đặt ngày <b>${ORD.date}</b> đã giao thành công.</p>
  <p>Cảm ơn bạn đã chọn H2B Global. Bấm TRUY CẬP H2B SHOP để biết thêm về chương trình mới nhất.</p>
  <button class="zb" data-action="mb" data-value="home">Truy cập H2B Shop</button>`,
 thanks:()=>`${LOGO}<h4>Xin chào ${esc(S.profile.name)},</h4><p>Cảm ơn bạn đã mua sản phẩm tại H2B Global. Với mã đơn hàng <b>DH612114H2B</b>, thời gian mua hàng <b>10/12/2026</b>.</p>
  <p>Chúng mình rất vui vì trong rất nhiều lựa chọn trên thị trường hiện nay, bạn đã luôn chọn mua và sử dụng các sản phẩm của H2B Global.</p>
  <p>Bấm "Truy cập Mini App" để xem hướng dẫn sử dụng và các sản phẩm chăm sóc da phù hợp với bạn nhé.</p>
  <button class="zb" data-action="mb" data-value="home">TRUY CẬP MINI APP</button>`,
 voucher:()=>`<button class="more" data-action="mb" data-value="more" aria-label="Tùy chọn">•••</button><img class="lg big" src="assets/h2b-logo.jpg" alt="H2B Global">
  <h4>Duy trì phong độ cho da – Voucher giảm 50K sắp hết hạn!</h4><p>Làn da khỏe đẹp, rạng rỡ luôn cần sự nâng niu, chăm sóc đều đặn mỗi ngày mà không bị ngắt quãng.</p>
  <p>Gửi bạn <b>${esc(S.profile.name)}</b>,</p><p>Nhân đôi niềm vui chăm da với ưu đãi kép: giảm 50K từ voucher có sẵn trong Ví ưu đãi và rinh thêm quà tặng kèm độc quyền!</p>
  <div class="zvb"><div><b>Voucher 50K</b><small>Cho đơn hàng từ 300k</small><small>HSD: 10/12/2026 - 31/12/2026</small></div><span class="vi">${svgIcon('ticket',40,1.4)}</span></div>
  <button class="zb" data-action="mb" data-value="vmine">Xem mã ưu đãi</button><button class="zb g" data-action="mb" data-value="home">Truy cập Mini App</button>`
};
const SHARE={
 modal(){
  return `<button class="mask" data-action="shclose" aria-label="Đóng"></button><div class="modal"><div class="ill">${SHARE_ILL}</div><div class="mb"><h3>Chia sẻ đường dẫn</h3><p>Chia sẻ ngay sản phẩm này cho bạn bè trên Zalo nhé!</p>
  <div class="mbtn"><button data-action="copyLink">${svgIcon('copy',26,1.6)}Sao chép<br>đường dẫn</button><button class="z" data-action="zaloPick"><span class="zl w">Zalo</span>Chia sẻ nhanh<br>bạn bè trên Zalo</button></div></div></div><button class="skip" data-action="shclose">Bỏ qua</button>`;
 },
 pick(){
  const sel=S.shareSel,g={};CONTACTS.forEach((c,i)=>{(g[c[0][0]]=g[c[0][0]]||[]).push(i)});
  return `<div class="zov"><div class="zst"><span>9:41</span><div class="island"></div><span>5G ▮▮▮</span></div>
  <div class="zh"><button class="x" data-action="shclose" aria-label="Đóng">${svgIcon('x',24,1.6)}</button><div><b>Chia sẻ</b><small>Đã chọn: ${sel.length}</small></div></div>
  <div class="zsearch">${svgIcon('search',18,1.8)} Tìm kiếm</div>
  <div class="zlist">${Object.entries(g).map(([L,ids])=>`<div class="zlt">${L}</div>${ids.map(i=>`<button class="zc" data-action="zc" data-value="${i}"><span class="ck ${sel.includes(i)?'on':''}">${sel.includes(i)?svgIcon('check',14,2.8):''}</span>${zav(i)}<span>${CONTACTS[i][0]}</span></button>`).join('')}`).join('')}</div>
  ${sel.length?`<div class="zpanel"><div class="zchips">${sel.map(i=>`<span>${zav(i)}<button data-action="zc" data-value="${i}" aria-label="Bỏ chọn ${CONTACTS[i][0]}">✕</button></span>`).join('')}</div>${zcard()}<button class="zsend" data-action="zsend" aria-label="Gửi">${svgIcon('send',24,1.5)}</button></div>`:`<div class="small" style="padding:10px 16px 28px;text-align:center">Chọn bạn bè để chia sẻ</div>`}</div>`;
 },
 chat(){
  const c=CONTACTS[S.chatTo],n=S.shareSel.length;
  return `<div class="zov blue"><div class="zst"><span>9:41</span><div class="island"></div><span>5G ▮▮▮</span></div>
  <div class="zh" style="background:#0068ff;color:#fff"><button class="x" style="color:#fff" data-action="shclose" aria-label="Quay lại">${svgIcon('chev',24,2).replace('m9 5 7 7-7 7','M15 5 8 12l7 7')}</button><div style="flex:1"><b>${c[0]}</b><small style="color:#ffffffcc">Vừa truy cập</small></div>${svgIcon('phone',22,1.6)}${svgIcon('video',24,1.6)}${svgIcon('list',24,1.6)}</div>
  <div class="zchat"><span class="tm">${new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})} hôm nay</span>${zcard()}<span class="sent">✓ Đã gửi${n>1?` cho ${n} người`:''}</span></div>
  <div class="zin">☺<span style="flex:1">Tin nhắn</span>•••</div></div>`;
 },
 msg(){
  const th=MSG_THREAD[S.msgTpl]||['order'],ph='+84'+phoneDigits().slice(1),last=th[th.length-1];
  return `<div class="zov blue"><div class="zst"><span>9:41</span><div class="island"></div><span>5G ▮▮▮</span></div>
  <div class="zh" style="background:#0068ff;color:#fff"><button class="x" style="color:#fff" data-action="shclose" aria-label="Quay lại">${svgIcon('back',26,1.8)}</button><div style="flex:1;min-width:0"><b>H2B Global <span class="vchk">${svgIcon('check',9,4)}</span></b><small style="color:#ffffffcc">Tài khoản OA</small></div><span data-action="oaCall">${svgIcon('phone',24,1.6)}</span><span style="margin-left:8px">${svgIcon('list',26,1.6)}</span></div>
  <div class="zchat msgc" id="msgchat">${th.map(k=>`<span class="tm ${k===last?'mlast':''}">${MSG_TIME[k]}</span>${k==='voucher'?'':`<button class="ztn" data-action="mb" data-value="znsinfo"><span class="ic">${svgIcon('receipt',20,1.6)}</span><div><b>H2B Global</b> gửi thông báo tới số điện thoại <b>${ph}</b></div><span class="cv">${svgIcon('chev',18,2)}</span></button>`}<div class="ztc">${MSG[k]()}</div>`).join('')}</div>
  ${S.msgTpl==='voucher'?`<div class="zqr"><button data-action="mb" data-value="vall">ƯU ĐÃI</button><button data-action="mb" data-value="list">Đặt hàng Online</button><button data-action="mb" data-value="oa">Tư vấn</button><button data-action="mb" data-value="orders">Đơn hàng</button></div>`:''}
  <div class="zin oa">${svgIcon('smile',26,1.5)}<span style="flex:1;color:#888">Tin nhắn</span><span style="letter-spacing:2px">•••</span></div></div>`;
 },
 oa(){
  const who=S.role==='guest'?'bạn':esc(S.profile.name);
  return `<div class="zov blue"><div class="zst"><span>9:41</span><div class="island"></div><span>5G ▮▮▮</span></div>
  <div class="zh" style="background:#0068ff;color:#fff"><button class="x" style="color:#fff" data-action="shclose" aria-label="Quay lại">${svgIcon('back',26,1.8)}</button><div style="flex:1;min-width:0"><b>H2B Global <span class="vchk">${svgIcon('check',9,4)}</span></b><small style="color:#ffffffcc">Tài khoản OA</small></div><span data-action="oaCall">${svgIcon('phone',24,1.6)}</span><span style="margin-left:8px">${svgIcon('list',26,1.6)}</span></div>
  <div class="zchat oac" id="oachat"><div class="oainfo"><span class="lgw"><img src="assets/h2b-logo.jpg" alt=""><span class="vchk">${svgIcon('check',12,4)}</span></span><b>H2B Global</b><small>Tài khoản OA</small>
  <div class="cat">${svgIcon('brief',22,1.6)} Mỹ phẩm &amp; Làm đẹp</div><p>H2B Global – mỹ phẩm chính hãng, tư vấn chăm sóc da miễn phí <span class="demo">MINH HỌA</span></p><button data-action="oaInfo">Xem thông tin OA</button></div>
  <span class="tm" style="margin-top:8px">${new Date().toLocaleTimeString('vi-VN',{hour:'2-digit',minute:'2-digit'})} hôm nay</span>
  <div class="oawel">${WELCOME_ILL}<b>Chào mừng bạn đến với Official Account H2B Global trên Zalo</b><p>Xin chào ${who}! Cảm ơn bạn đã quan tâm H2B Global. Nhắn tin tại đây để được tư vấn sản phẩm, kiểm tra đơn hàng và nhận ưu đãi dành riêng cho thành viên.</p></div>
  ${S.oaMsgs.map(m=>`<div class="bub ${m.me?'me':''}">${esc(m.t)}</div>`).join('')}</div>
  <div class="zin oa">${svgIcon('smile',26,1.5)}<input id="oain" value="${S.oaMsgs.length?'':'Xin chào'}" aria-label="Tin nhắn" placeholder="Tin nhắn"><button class="snd" data-action="oaSend" aria-label="Gửi">${svgIcon('send',28,1.6)}</button></div></div>`;
 }
};
function msgBtn(b){
  if(b==='more'){toast('Ẩn tin nhắn · Báo xấu (demo)');return}
  if(b==='znsinfo'){toast('Thông báo ZNS gửi qua số điện thoại đã đăng ký (demo)');return}
  if(b==='oa'){S.share='oa';return}
  const[k,st]=b.split(':');S.share=null;S.sheet=null;S.stack=[];S.screen='home';
  if(k==='orders'){
    if(st){let o=S.orders.find(x=>x.id===ORD.id);if(!o){o={id:ORD.id,date:ORD.date,total:ordTotal(),items:ORD.items.map(x=>({...x})),pay:ORD.pay};S.orders.unshift(o)}o.st=st;S.ordTab=st}
    S.stack=['home','account'];S.screen='orders';return}
  if(k==='vmine'){if(!S.claimedOffers.includes('m300'))S.claimedOffers.push('m300');S.offerTab='mine';return go('offers')}
  if(k==='vall'){S.offerTab='all';return go('offers')}
  if(k==='list')S.screen='list';
}
const openReg=()=>{S.regName=true;S.regPhone=true;S.share=null;S.sheet='reg'};
const needLogin=()=>{if(S.role==='guest'){openReg();return true}return false};
const needOffers=()=>{if(S.role!=='guest')return false;S.share=null;S.afterReg='offers';
  if(!S.oaFollow){S.afterOa=true;S.sheet='oa'}else openReg();return true};

function item(id, icon, name, short, intro, purpose, steps, subs = []) {
  return {id, icon, name, short, intro, purpose, steps, subs};
}

function sub(id, icon, name, intro, purpose, steps) {
  return {id, icon, name, intro, purpose, steps};
}

const features = [
  item('home', 'home', 'Trang chủ H2B Global', 'Trang chủ',
    'Banner, lối tắt, sản phẩm nổi bật và tin mới của H2B Global.',
    'Giúp khách tìm sản phẩm và truy cập nhanh các nội dung chính.',
    'Chọn một lối tắt hoặc mở sản phẩm nổi bật để xem chi tiết.', [
      sub('guest', 'user', 'Khách chưa đăng ký', 'Trải nghiệm Mini App với tài khoản khách.',
        'Mô phỏng bước quan tâm OA và xin quyền tên, số điện thoại để đăng ký thành viên.',
        'Chọn Để sau hoặc Quan tâm. Mở Ưu đãi để tiếp tục đăng ký.')
    ]),
  item('list', 'grid', 'Sản phẩm', 'Sản phẩm',
    'Danh mục mỹ phẩm, ảnh thật, quy cách và giá minh họa.',
    'Giúp khách tìm sản phẩm theo nhu cầu và thêm hàng vào giỏ.',
    'Chọn danh mục, mở sản phẩm và bấm Thêm vào giỏ hàng hoặc Mua ngay.', [
      sub('product-detail', 'box', 'Chi tiết sản phẩm', 'Xem ảnh, giá và hướng dẫn sử dụng của sản phẩm mẫu.',
        'Minh họa cách khách tìm hiểu, chia sẻ hoặc hỏi tư vấn trước khi mua.',
        'Chọn đổi góc xem ảnh, Chia sẻ hoặc Chat ngay.')
    ]),
  item('flash', 'flash', 'Flash Sales', 'Flash Sales',
    'Danh sách sản phẩm giảm giá với đồng hồ đếm ngược và số lượng đã bán.',
    'Minh họa giá ưu đãi được áp dụng xuyên suốt quá trình mua hàng.',
    'Mở tên sản phẩm để xem chi tiết hoặc chọn Mua ngay và xác nhận số lượng.'),
  item('cart', 'cart', 'Giỏ hàng', 'Giỏ hàng',
    'Giỏ hàng hiển thị số lượng, sản phẩm đã chọn và tổng thanh toán.',
    'Cho khách rà soát đơn hàng trước khi thanh toán.',
    'Thêm sản phẩm từ danh mục, điều chỉnh số lượng và chọn Thanh toán ngay.', [
      sub('checkout', 'wallet', 'Thanh toán', 'Màn hình địa chỉ giao hàng, voucher và phương thức thanh toán.',
        'Mô phỏng đặt hàng COD hoặc chuyển khoản ngân hàng.',
        'Kiểm tra địa chỉ, chọn phương thức thanh toán và bấm Đặt hàng. Màn hình có sẵn một sản phẩm mẫu khi giỏ hàng trống.')
    ]),
  item('offers', 'ticket', 'Ưu đãi', 'Ưu đãi',
    'Danh sách voucher thành viên với mã và điều kiện áp dụng.',
    'Cho khách lưu ưu đãi và sử dụng mã khi thanh toán.',
    'Bấm Lưu rồi mở Ưu đãi của tôi. Khách chưa đăng ký sẽ được hướng dẫn đăng ký.', [
      sub('my-offers', 'ticket', 'Ưu đãi của tôi', 'Danh sách voucher đã lưu trong phiên mô phỏng.',
        'Giúp khách tìm lại voucher trước khi đặt hàng.',
        'Lưu voucher trong tab Tất cả rồi quay lại Ưu đãi của tôi.')
    ]),
  item('news', 'news', 'Tin tức', 'Tin tức',
    'Bài viết về chăm sóc da và các chương trình của H2B Global.',
    'Giúp khách tìm hiểu cách sử dụng mỹ phẩm và mở sản phẩm được giới thiệu.',
    'Đổi danh mục hoặc mở bài viết rồi bấm Sản phẩm trong bài.'),
  item('account', 'user', 'Tài khoản', 'Tài khoản',
    'Khu vực quản lý hạng thành viên, đơn hàng, điểm và địa chỉ.',
    'Cho khách theo dõi đơn hàng và cập nhật thông tin nhận hàng.',
    'Chọn một mục trong Tài khoản để mở màn hình tương ứng.', [
      sub('orders', 'clip', 'Đơn hàng', 'Danh sách đơn hàng theo bốn trạng thái.',
        'Mô phỏng hành trình từ chờ thanh toán đến đánh giá.',
        'Đặt một đơn mẫu, chọn trạng thái rồi bấm nút chuyển bước trên đơn.'),
      sub('tier', 'gift', 'Hạng thành viên', 'Hạng và quyền lợi dựa trên điểm tích lũy.',
        'Giúp khách theo dõi tiến độ lên hạng.',
        'Chọn các bậc Member, Silver, Gold và Diamond để xem quyền lợi.'),
      sub('points', 'coin', 'Lịch sử tích điểm', 'Điểm tích lũy và các đơn phát sinh điểm.',
        'Giúp khách theo dõi số điểm nhận từ các đơn mẫu.',
        'Đặt hàng và quay lại đây để xem điểm tích lũy.'),
      sub('addresses', 'pin', 'Sổ địa chỉ', 'Danh sách địa chỉ giao hàng của tài khoản mẫu.',
        'Cho khách thêm, sửa và chọn địa chỉ cho đơn hàng.',
        'Chọn một địa chỉ để sửa hoặc bấm Thêm địa chỉ mới.')
    ]),
  item('oa', 'chat', 'Zalo OA', 'Zalo OA',
    'Mô phỏng khung chat và mẫu thông báo từ OA H2B Global.',
    'Cho thấy khách được tư vấn và theo dõi đơn hàng qua Zalo như thế nào.',
    'Gõ nội dung để thử gửi tin nhắn hoặc chọn một mẫu thông báo bên dưới.', [
      sub('msg-order', 'receipt', 'Xác nhận đơn', 'Thông báo xác nhận đơn hàng mẫu.',
        'Giúp khách biết đơn đã được tiếp nhận.', 'Bấm Xem chi tiết đơn hàng để vào trạng thái chờ thanh toán.'),
      sub('msg-pay', 'bank', 'Xác nhận thanh toán', 'Thông báo xác nhận H2B đã nhận thanh toán.',
        'Giúp khách kiểm tra đơn đã thanh toán.', 'Bấm Xem chi tiết đơn hàng để mở đơn đang xử lý.'),
      sub('msg-ship', 'truck', 'Giao hàng thành công', 'Thông báo xác nhận giao hàng.',
        'Cập nhật kết quả giao hàng cho khách.', 'Bấm Truy cập H2B Shop để trở lại Trang chủ.'),
      sub('msg-thanks', 'chat', 'Tin cảm ơn', 'Tin nhắn cảm ơn sau khi mua hàng.',
        'Mô phỏng liên hệ với khách sau khi hoàn tất đơn.', 'Bấm Truy cập Mini App để quay lại Trang chủ.'),
      sub('msg-voucher', 'ticket', 'Tin tặng voucher', 'Thông báo voucher gửi qua Zalo OA.',
        'Giúp khách tìm và sử dụng ưu đãi đã nhận.', 'Bấm Xem mã ưu đãi để mở danh sách voucher của tôi.')
    ])
];

const bottomTabs = [
  ['home', 'home', 'Trang chủ'],
  ['list', 'grid', 'Sản phẩm'],
  ['cart', 'cart', 'Giỏ hàng'],
  ['offers', 'ticket', 'Ưu đãi'],
  ['account', 'user', 'Tài khoản']
];

function renderBottomTabs() {
  if (S.stack.length || !bottomTabs.some(([id]) => id === S.screen)) return '';
  const active = S.sheet === 'cartList' ? 'cart' : S.screen;
  const tabs = bottomTabs.map(([id, icon, label]) => {
    const control = id === 'cart' ? 'data-action="cartOpen"' : `data-go="${id}"`;
    const current = id === active ? ' aria-current="page"' : '';
    return `<button type="button" ${control}${current}>${svgIcon(icon,18)}<span>${label}</span></button>`;
  }).join('');
  return `<nav class="h2b-tabs" aria-label="Điều hướng H2B Global">${tabs}</nav>`;
}

function selectScreen(id) {
  Object.assign(S, {screen:'home', stack:[], sheet:null, share:null, toast:'',
    picking:false, resumePurchase:null, afterOa:false, afterReg:null, buyNow:null});
  switch(id) {
    case 'guest':
      Object.assign(S, {role:'guest', cart:{}, csel:[], oaFollow:false, applied:null, sheet:'oa'});
      break;
    case 'product-detail':
      S.pid=P[0].id;
      S.gi=0;
      go('detail');
      break;
    case 'cart':
      S.screen='list';
      S.sheet='cartList';
      break;
    case 'checkout':
      if(needLogin())break;
      if(!cartItems().length)S.buyNow={pid:P[0].id,q:1};
      else if(!selItems().length)S.csel=cartItems().map(({p})=>p.id);
      go('checkout');
      break;
    case 'offers':
    case 'my-offers':
      S.offerTab=id==='my-offers'?'mine':'all';
      if(!needOffers())S.screen='offers';
      break;
    case 'tier':
      S.tierTab=null;
      S.stack=['account'];
      S.screen='tier';
      break;
    case 'orders':
    case 'points':
    case 'addresses':
      S.stack=['account'];
      S.screen=id==='addresses'?'addrBook':id;
      break;
    case 'oa':
      S.share='oa';
      break;
    default:
      if(id.startsWith('msg-')&&Object.hasOwn(MSG,id.slice(4))){
        S.msgTpl=id.slice(4);
        S.share='msg';
      }else if(Object.hasOwn(V,id))S.screen=id;
  }
}

const scrollTargets = [['.body','screen'],['.cl-list','sheet'],['.vlist','sheet'],
  ['.sheet.tall .fm','sheet'],['.zlist','share'],['#oachat','share'],['#msgchat','share']];
let renderNumber=0;

// The shell inserts the HTML after render returns. Restore the current panel's scroll then.
function mount(number, state, previous) {
  if(typeof document==='undefined')return;
  queueMicrotask(()=>{
    const root=document.querySelector(`[data-h2b-view="${number}"]`);
    if(!root)return;
    for(const [selector,key] of scrollTargets){
      const target=root.querySelector(selector);
      if(target&&previous?.[key]===state[key])target.scrollTop=previous.scroll[selector]||0;
    }
    if(state.share==='oa'){
      const chat=root.querySelector('#oachat');
      chat.scrollTop=chat.scrollHeight;
    }
    if(state.share==='msg'&&previous?.share!=='msg'){
      const chat=root.querySelector('#msgchat');
      const latest=chat.querySelector('.mlast');
      if(latest)chat.scrollTop=Math.max(0,latest.offsetTop-10);
    }
    const countdown=root.querySelector('[data-cd]');
    if(countdown){
      const clock=setInterval(()=>{
        if(!root.isConnected){clearInterval(clock);return}
        countdown.textContent=cdText(state.flashEnd);
        if(countdown.textContent==='00:00:00')clearInterval(clock);
      },1000);
    }
    const toast=root.querySelector('.toast');
    if(toast)toast.addEventListener('animationend',()=>toast.remove(),{once:true});
  });
}

function render(id,state) {
  S=state;
  const previous=S.pendingAction;
  S.pendingAction=null;
  if(!previous)selectScreen(id);
  const view=V[S.screen]();
  const isHome=S.screen==='home';
  const canBack=S.stack.length>0;
  const basket=`<button class="hbtn basket" data-action="cartOpen" aria-label="Giỏ hàng (${count()} sản phẩm)">${svgIcon('cart',19)}${count()||''}</button>`;
  const heading=isHome?homeHeader(basket):S.screen==='account'&&!canBack?accHeader(basket):
    `<div class="hrow">${canBack?'<button class="hbtn" data-action="back" aria-label="Quay lại">‹</button>':'<button class="hbtn" data-go="home" aria-label="Trang chủ">'+svgIcon('home')+'</button>'}
    ${view.hmid||`<span class="t">${view.title}</span>`}${basket}</div>`;
  const header=`<div class="top">${heading}</div>`;
  const number=++renderNumber;
  mount(number,S,previous);
  return `<div class="h2b-demo" data-h2b-view="${number}">
    ${isHome?'':header}<div class="body">${isHome?header:''}${view.body}</div>
    ${view.footer?`<div class="foot ${view.fcls||''}">${view.footer}</div>`:''}${view.float||''}
    ${renderBottomTabs()}
    ${S.sheet?`<div class="lay ${S.sheet===previous?.sheet?'still':''}"><button class="mask" data-action="sclose" aria-label="Đóng"></button>${SH[S.sheet]()}</div>`:''}
    ${S.share?`<div class="lay ${S.share===previous?.share?'still':''}">${SHARE[S.share]()}</div>`:''}
    ${S.toast?`<div class="toast" role="status">${S.toast}</div>`:''}
  </div>`;
}

function act(button,state) {
  S=state;
  const action=button.dataset.action||button.dataset.use;
  if(!action)return;
  const root=button.closest?.('.h2b-demo');
  const scroll={};
  for(const [selector] of scrollTargets)scroll[selector]=root?.querySelector(selector)?.scrollTop||0;
  S.pendingAction={screen:S.screen,sheet:S.sheet,share:S.share,scroll};
  S.toast='';
  for(const input of root?.querySelectorAll('[data-bind]')||[])S[input.dataset.bind]=input.value;
  const d={act:action,[action]:button.dataset.value};
  if(d.mb){msgBtn(d.mb);return}
  if(d.ntab){S.newsTab=+d.ntab;return}
  if(d.nid){S.nid=+d.nid;go('newsDetail');return}
  if(action==='sclose'){S.resumePurchase=null;S.afterOa=false;S.afterReg=null;S.sheet=null;S.editAddr=null;return}
  if(action==='shclose'){S.share=null;return}
  if(d.zc){const i=+d.zc,k=S.shareSel.indexOf(i);k<0?S.shareSel.push(i):S.shareSel.splice(k,1);return}
  if(d.plus||d.flashBuy){
    S.pid=+(d.plus||d.flashBuy);
    const mode=d.flashBuy?'buy':'add';
    if(S.role==='guest'){S.resumePurchase=mode==='buy'?'buySheet':'cartSheet';openReg();return}
    S.smode=mode;S.sq=1;S.sheet='cart';return
  }
  if(d.csel){const id=+d.csel,k=S.csel.indexOf(id);k<0?S.csel.push(id):S.csel.splice(k,1);return}
  if(d.crm){delete S.cart[d.crm];S.csel=S.csel.filter(x=>x!=d.crm);return}
  if(action==='back'){back();return}
  if(d.tab==='offers'&&needOffers())return;
  if(d.tab){S.stack=[];S.screen=d.tab;S.picking=false;S.sheet=null;return}
  if(d.otab){S.offerTab=d.otab;return}
  if(d.claim){if(!S.claimedOffers.includes(d.claim))S.claimedOffers.push(d.claim);toast('Đã lưu ưu đãi vào "Ưu đãi của tôi"');return}
  if(d.go==='offers'&&needOffers())return;
  if(d.go){let g=d.go;if(g==='tier')S.tierTab=null;
    go(g);return}
  if(d.open){S.pid=+d.open;S.gi=0;go('detail');return}
  if(d.cat){S.cat=+d.cat;return}
  if(d.cq){const[id,dl]=d.cq.split(':');S.cart[id]=Math.min(pById(id).stock,Math.max(1,(S.cart[id]||0)+ +dl));return}
  if(d.sq){const p=pById(S.pid);S.sq=Math.min(p.stock,Math.max(1,S.sq+ +d.sq));return}
  if(d.pay){S.pay=d.pay;S.sheet=null;return}
  if(d.apply){const v=availV().find(x=>x.id===d.apply);if(!v||coSub()<v.min)return;S.applied=v.id;if(!S.claimedOffers.includes(v.id))S.claimedOffers.push(v.id);S.sheet=null;toast('Đã áp dụng mã '+v.code);return}
  if(d.pick){S.addrSel=+d.pick;back();return}
  if(d.edit){S.addressDraft=null;S.editAddr=+d.edit;S.sheet='addr';return}
  if(d.ost){const[id,nx]=d.ost.split(':');if(nx==='rate'){toast('Cảm ơn bạn đã đánh giá (demo)');return}const o=S.orders.find(x=>x.id===id);if(o){o.st=nx;S.ordTab=nx}return}
  if(d.ot){S.ordTab=d.ot;return}
  if(d.osgo){S.ordTab=d.osgo;go('orders');return}
  if(d.tt){S.tierTab=+d.tt;return}
  switch(d.act){
   case 'login':openReg();break;
   case 'tgName':S.regName=!S.regName;break;
   case 'tgPhone':S.regPhone=!S.regPhone;break;
   case 'regNo':S.resumePurchase=null;S.afterOa=false;S.afterReg=null;S.sheet=null;toast('Bạn có thể đăng ký thành viên bất cứ lúc nào');break;
   case 'regYes':if(!S.regPhone||!S.regName){toast('Cần cho phép chia sẻ tên và số điện thoại để đăng ký thành viên');break}
     S.role='retail';S.sheet=null;
     if(S.resumePurchase){S.smode=S.resumePurchase==='buySheet'?'buy':'add';S.sq=1;S.sheet='cart';S.resumePurchase=null;break}
     if(S.afterReg){S.screen=S.afterReg;S.afterReg=null;S.stack=[]}else toast('Đăng ký thành viên thành công');break;
   case 'oaAsk':S.afterOa=false;S.afterReg=null;S.sheet='oa';break;
   case 'oaLater':S.sheet=null;if(S.afterOa&&S.role==='guest'){S.afterOa=false;openReg();break}S.afterOa=false;break;
   case 'oaFollow':S.oaFollow=true;S.sheet=null;toast('Đã quan tâm OA H2B Global');if(S.afterOa&&S.role==='guest'){S.afterOa=false;openReg()}break;
   case 'oaSend':{
     const text = root?.querySelector('#oain')?.value.trim();
     if(text) S.oaMsgs.push({me:1,t:text},{t:'H2B Global đã nhận được tin nhắn của bạn. Nhân viên tư vấn sẽ phản hồi trong ít phút (demo).'});
     break}
   case 'oaInfo':toast('Trang thông tin OA H2B Global (demo)');break;
   case 'oaCall':toast('Gọi tổng đài H2B Global (demo)');break;
   case 'cartSheet':case 'buySheet':if(S.role==='guest'){S.resumePurchase=d.act;openReg();break}S.smode=d.act==='buySheet'?'buy':'add';S.sq=1;S.sheet='cart';break;
   case 'sconfirm':{
     const p=pById(S.pid);
     if(S.smode==='buy'){
       S.buyNow={pid:p.id,q:S.sq};go('checkout');break}
     S.cart[p.id]=Math.min(p.stock,(S.cart[p.id]||0)+S.sq);if(!S.csel.includes(p.id))S.csel.push(p.id);S.sheet=null;toast('Đã thêm vào giỏ hàng');break}
   case 'gal':S.gi=(S.gi+1)%4;break;
   case 'share':S.share='modal';S.shareSel=[];break;
   case 'copyLink':S.share=null;toast('Đã sao chép đường dẫn sản phẩm');break;
   case 'zaloPick':S.share='pick';S.shareSel=[];break;
   case 'zsend':if(!S.shareSel.length)break;S.chatTo=S.shareSel[0];S.share='chat';toast('Đã gửi cho '+S.shareSel.length+' bạn bè');break;
   case 'cartOpen':S.sheet='cartList';break;
   case 'selAll':{const ids=cartItems().map(x=>x.p.id);S.csel=S.csel.length===ids.length?[]:ids;break}
   case 'delSel':if(!S.csel.length){toast('Chọn sản phẩm cần xóa');break}S.csel.forEach(id=>delete S.cart[id]);S.csel=[];break;
   case 'checkout':if(needLogin())break;
     if(!selItems().length){S.sheet='cartList';toast('Vui lòng chọn sản phẩm để thanh toán');break}
     S.buyNow=null;go('checkout');break;
   case 'pickAddr':S.picking=true;go('addrBook');break;
   case 'newAddr':S.addressDraft=null;S.editAddr=null;S.sheet='addr';break;
   case 'saveAddr':{
     const name=root?.querySelector('#a-name')?.value.trim(),phone=root?.querySelector('#a-phone')?.value.trim(),area=root?.querySelector('#a-area')?.value,ln=root?.querySelector('#a-line')?.value.trim(),def=root?.querySelector('#a-def')?.checked;
     if(!name||!phone||!area||!ln){S.addressDraft={name,phone,area,line:ln,def};toast('Vui lòng nhập đủ các trường bắt buộc (*)');break}
     const a={name,phone,area,line:ln,def:def||!S.addrs.length};
     if(a.def)S.addrs.forEach(x=>x.def=false);
     let idx;
     if(S.editAddr!=null){idx=S.editAddr;S.addrs[idx]=a}else{S.addrs.push(a);idx=S.addrs.length-1}
     if(S.picking||a.def)S.addrSel=idx;
     const wasEdit=S.editAddr!=null;S.sheet=null;S.editAddr=null;toast(wasEdit?'Đã lưu địa chỉ':'Đã thêm địa chỉ mới');break}
   case 'vsheet':S.sheet='voucher';break;
   case 'psheet':S.sheet='pay';break;
   case 'apply':{
     const code=(S.vcode||'').trim().toUpperCase();
     if(!code){toast('Nhập mã ưu đãi trước khi áp dụng');break}
     const v=availV().find(x=>x.code===code);
     if(!v){toast('Mã ưu đãi không hợp lệ');break}
     if(coSub()<v.min){toast('Mã '+code+' áp dụng cho đơn từ '+fmt(v.min));break}
     S.applied=v.id;S.vcode='';if(!S.claimedOffers.includes(v.id))S.claimedOffers.push(v.id);toast('Đã áp dụng mã '+code);break}
   case 'unapply':S.applied=null;break;
   case 'place':{
     const a=S.addrs[S.addrSel];
     if(!coItems().length){toast('Vui lòng chọn sản phẩm để thanh toán');break}
     if(!a){toast('Vui lòng thêm địa chỉ nhận hàng');break}
     if(!S.pay){toast('Vui lòng chọn phương thức thanh toán');break}
     const it=coItems(),sub=coSub(),tot=Math.max(0,sub-discOf(appliedV(),sub)+shipFee(sub));
     const id='H2B'+Math.floor(100000+Math.random()*899999),st=S.pay==='bank'?'wait':'proc';
     S.orders.unshift({id,date:new Date().toLocaleDateString('vi-VN'),total:tot,items:it.map(x=>({id:x.p.id,q:x.q})),st,pay:S.pay});
     if(!S.buyNow){it.forEach(x=>delete S.cart[x.p.id]);S.csel=[]}
     S.buyNow=null;S.applied=null;S.vcode='';S.note='';S.pay=null;S.sheet=null;
     S.ordTab=st;S.stack=['account'];S.screen='orders';
     toast(st==='wait'?'Đặt hàng thành công · Vui lòng chuyển khoản':'Đặt hàng thành công');break}
   case 'saveProfile':{
     const fields = [...(root?.querySelectorAll('[data-profile]') || [])];
     const name = fields.find(field=>field.dataset.profile==='name')?.value.trim();
     if(!name){toast('Vui lòng nhập họ và tên');break}
     fields.forEach(field=>{S.profile[field.dataset.profile]=field.value.trim()});
     back();toast('Đã lưu thông tin');break}
   case 'newsSearch':toast('Tìm kiếm tin tức (demo)');break;
   case 'qrdl':toast('Đã tải mã QR về máy (demo)');break;
   case 'qrshare':toast('Mở chia sẻ mã QR qua Zalo (demo)');break;
   case 'openOA':S.sheet=null;S.share='oa';break;
  }
}

window.cnvMiniDemo={features,icon:svgIcon,initial,render,act};
})();
