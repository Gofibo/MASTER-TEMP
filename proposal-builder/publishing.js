'use strict';
const trackingCache = new Map();
let trackingRange = 30;
const publishingField = (label, name, value = '', type = 'text') => h('label', {class:'field'}, label, h('input',{name,value:value || '',type}));
const trackingDate = value => value ? new Date(value).toLocaleString('vi-VN') : '—';
const duration = seconds => `${Math.floor((seconds || 0)/60)} phút ${Math.round((seconds || 0)%60)} giây`;
const trackingStatus = text => h('span',{class:'tracking-status'},text);
const trackingTitle = (title, text, action) => h('div',{class:'tracking-heading'},h('div',{},h('h1',{},title),h('p',{},text)),action);
async function readLinkStats(item) {
 const value = await api('publishing-stats?id='+encodeURIComponent(item.id)+'&days='+trackingRange);
 trackingCache.set(item.id,value);return value;
}
const renderPublishing = attempt(async () => {
 const {settings} = await api('publishing');
 const status=h('p',{role:'status',class:'muted'});
 const form=h('form',{class:'publishing-form',onsubmit:attempt(async event=>{
  event.preventDefault();await api('publishing-settings',Object.fromEntries(new FormData(form)));trackingCache.clear();toast('Đã lưu cài đặt.');await renderPublishing();
 })},
 h('section',{class:'tracking-panel'},h('div',{class:'tracking-heading'},h('div',{},h('h2',{},'01 · Xuất bản proposal'),h('p',{},'GitHub lưu bản xuất; GitHub Pages hoặc Cloudflare Pages phục vụ link.')),trackingStatus(settings.website?'Đã cấu hình':'Chưa cấu hình')),
 h('div',{class:'publishing-fields'},publishingField('Repository GitHub (owner/repo)','repo',settings.repo),publishingField('Địa chỉ website','website',settings.website,'url')),
 h('p',{class:'tracking-help'},'Khi có domain riêng, gắn domain vào hosting rồi cập nhật địa chỉ website.')),
 h('section',{class:'tracking-panel'},h('div',{class:'tracking-heading'},h('div',{},h('h2',{},'02 · Tracking cá nhân'),h('p',{},'Dữ liệu lượt xem lưu trong tài khoản Cloudflare của bạn.')),trackingStatus(settings.worker&&settings.hasToken?'Đã cấu hình':'Chưa cấu hình')),
 publishingField('Địa chỉ dịch vụ tracking','worker',settings.worker,'url'),publishingField(settings.hasToken?'Khóa đọc thống kê (để trống để giữ khóa đã lưu)':'Khóa đọc thống kê','adminToken','','password'),
 h('p',{class:'tracking-help'},'Khóa truy cập chỉ lưu trên máy, không xuất vào proposal.'),
 h('div',{class:'end'},button('Hướng dẫn thiết lập',()=>openSheet($('viewer'),'Thiết lập tracking',h('div',{class:'tracking-details'},h('h2',{},'Cloudflare riêng cho từng người'),h('p',{},'Triển khai Worker và D1 theo hướng dẫn cloudflare-tracking/README.md đi kèm mã nguồn. Sau đó nhập địa chỉ Worker và khóa đọc thống kê vào đây.'),h('p',{},'Sau khi lưu, xuất lại proposal và đưa bản xuất lên hosting. Tạo link riêng trong màn Tracking để gửi khách.')))),button('Kiểm tra kết nối đã lưu',attempt(async()=>{status.textContent='Đang kiểm tra…';try{const result=await api('publishing-health');status.textContent=result.ok?'Kết nối Worker và quyền đọc dữ liệu thành công.':'Không kết nối được.';}catch(error){status.textContent=error.message;}})))),
 h('div',{class:'end'},h('button',{class:'btn btn--main',type:'submit'},'Lưu thay đổi')),status);
 $('publishing').replaceChildren(trackingTitle('Xuất bản & Tracking','Thiết lập riêng theo workspace. Nội dung và dữ liệu thống kê thuộc về bạn.'),h('div',{class:'publishing-layout'},h('aside',{class:'publishing-sidebar'},h('strong',{},'Xuất bản & Tracking'),h('p',{},'Cài đặt theo workspace')),form));
});
async function createTrackingLink() {
 const {settings}=await api('publishing');
 const select=h('select',{name:'proposalId',required:true},h('option',{value:''},'Chọn proposal'),state.proposals.map(p=>h('option',{value:p.id},p.name)));
 const form=h('form',{class:'tracking-details',onsubmit:attempt(async event=>{event.preventDefault();await api('publishing-link',Object.fromEntries(new FormData(form)));$('viewer').close();await renderTracking();toast('Đã tạo link riêng. Sao chép link để gửi khách.');})},h('label',{class:'field'},'Proposal',select),publishingField('Người nhận / khách hàng','recipient'),publishingField('Địa chỉ proposal đã xuất bản','url','','url'),h('p',{class:'muted'},'Mỗi người nhận có một link riêng. Một proposal có thể tạo nhiều link.'),h('button',{class:'btn btn--main'},'Tạo link riêng'));
 select.addEventListener('change',()=>{ if(settings.website && select.value)form.elements.url.value=settings.website+'/'+encodeURIComponent(select.value)+'/'; });
 form.elements.recipient.required=true;form.elements.url.required=true;
 openSheet($('viewer'),'Tạo link cho người nhận',form);
}
const renderTracking = attempt(async () => {
 const data=await api('publishing');
 const metrics=h('div',{class:'tracking-summary'}), rows=h('tbody'), syncStatus=h('span',{class:'muted',role:'status'},'Chưa đồng bộ');
 const search=h('input',{type:'search',placeholder:'Tìm proposal hoặc người nhận…','aria-label':'Tìm proposal hoặc người nhận'});
 const filter=h('select',{'aria-label':'Trạng thái'},[['all','Tất cả trạng thái'],['viewed','Đã xem'],['unseen','Chưa xem'],['unsent','Chưa đánh dấu gửi']].map(([value,label])=>h('option',{value},label)));
 const range=h('select',{'aria-label':'Khoảng thời gian'},[7,30,90].map(days=>h('option',{value:days,selected:days===trackingRange},days+' ngày qua')));
 const name=item=>state.proposals.find(p=>p.id===item.proposalId)?.name||item.proposalId;
 function draw(){
  const since=Date.now()-trackingRange*86400000;
  const sent=data.links.filter(x=>x.sentAt&&Date.parse(x.sentAt)>=since);
  const loaded=data.links.map(x=>trackingCache.get(x.id)).filter(Boolean);
  const views=loaded.reduce((n,x)=>n+(x.summary.views||0),0),seconds=loaded.reduce((n,x)=>n+(x.summary.seconds||0),0);
  const complete=loaded.length===data.links.length;
  metrics.replaceChildren(...[['Link đã đánh dấu gửi',sent.length,'Trong '+trackingRange+' ngày qua'],['Link có lượt xem',complete?loaded.filter(x=>x.summary.views>0).length:'—','Trong khoảng thời gian đã chọn'],['Tổng phiên xem',complete?views:'—','Bao gồm các lần mở lại'],['Thời gian xem trung bình',complete?duration(views?seconds/views:0):'—','Ước tính khi tab hoạt động']].map(([label,value,help])=>h('div',{class:'tracking-stat'},h('p',{},label),h('strong',{},String(value)),h('small',{},help))));
  const matches=data.links.filter(item=>{
   const stats=trackingCache.get(item.id), viewed=stats?.summary.views>0;
   return (name(item)+' '+item.recipient).toLocaleLowerCase().includes(search.value.toLocaleLowerCase())&&(filter.value==='all'||filter.value==='unsent'&&!item.sentAt||filter.value==='viewed'&&viewed||filter.value==='unseen'&&stats&&!viewed);
  });
  rows.replaceChildren(...matches.map(item=>{
   const stats=trackingCache.get(item.id),summary=stats?.summary;
   return h('tr',{},h('td',{},h('strong',{},name(item)),h('small',{},item.recipient)),h('td',{},trackingStatus(!stats?'Chưa đồng bộ':summary.views?'Đã xem':'Chưa xem'),h('small',{},item.sentAt?'Đã gửi '+when(item.sentAt):'Chưa đánh dấu gửi')),h('td',{},summary?String(summary.views||0):'—'),h('td',{},trackingDate(summary?.lastSeen),h('small',{},summary?duration(summary.seconds):'Chưa có dữ liệu')),h('td',{},h('div',{class:'tracking-actions'},button('Chi tiết',attempt(async()=>renderTrackingDetails(item,await readLinkStats(item)))) ,button('Sao chép',attempt(async()=>{await navigator.clipboard.writeText(item.url);toast('Đã sao chép link.');})),!item.sentAt&&button('Đã gửi',attempt(async()=>{await api('publishing-sent',{id:item.id});await renderTracking();})))));
  }));
  if(!matches.length)rows.append(h('tr',{},h('td',{colSpan:5,class:'tracking-empty'},data.links.length?'Không có link phù hợp bộ lọc.':'Chưa có link nào. Tạo link riêng sau khi xuất bản proposal.')));
 }
 const sync=button('Đồng bộ',async()=>{
  sync.disabled=true;syncStatus.textContent='Đang tải thống kê…';let failed=0;
  // Bound concurrency to avoid overloading the personal Worker.
  for(let offset=0;offset<data.links.length;offset+=4){await Promise.all(data.links.slice(offset,offset+4).map(async item=>{try{await readLinkStats(item);}catch{trackingCache.delete(item.id);failed++;}}));}
  draw();syncStatus.textContent=failed?`${failed} link chưa đồng bộ được. Kiểm tra Cài đặt rồi thử lại.`:'Đồng bộ lúc '+new Date().toLocaleTimeString('vi-VN');sync.disabled=false;
 });
 search.addEventListener('input',draw);filter.addEventListener('change',draw);range.addEventListener('change',()=>{trackingRange=Number(range.value);trackingCache.clear();draw();sync.click();});
 $('tracking').replaceChildren(trackingTitle('Tracking proposal','Những link đã chia sẻ và cách khách tương tác với proposal.',button('+ Tạo link riêng',attempt(createTrackingLink),'btn btn--main')),metrics,
 h('section',{class:'tracking-panel'},h('div',{class:'tracking-heading'},h('h2',{},'Link của bạn'),h('div',{class:'tracking-actions'},syncStatus,sync)),h('div',{class:'tracking-tools'},search,filter,range),h('div',{class:'tracking-table'},h('table',{},h('thead',{},h('tr',{},['Proposal / Người nhận','Trạng thái','Phiên xem','Xem gần nhất','Thao tác'].map(label=>h('th',{scope:'col'},label)))),rows)),h('p',{class:'tracking-help'},'“Đã gửi” do bạn đánh dấu. Thống kê theo link, không xác minh danh tính người mở.')));
 draw();
 if(data.settings.worker&&data.settings.hasToken&&data.links.length)sync.click();
 else if(data.links.length)syncStatus.textContent='Kết nối Cloudflare trong Cài đặt để nhận thống kê.';
});
function renderTrackingDetails(item,data) {
 const s=data.summary, max=Math.max(1,...data.sections.map(x=>x.seconds));
 const panel=h('section',{class:'tracking-details'},h('h2',{},item.recipient),h('a',{href:item.url,target:'_blank',rel:'noopener noreferrer'},item.url),
 h('div',{class:'tracking-summary'},...[[s.views||0,'Phiên xem'],[duration(s.seconds),'Tổng thời gian'],[(s.depth||0)+'%','Cuộn cao nhất']].map(([value,label])=>h('div',{class:'tracking-stat'},h('strong',{},String(value)),h('p',{},label)))),
 h('p',{},'Lần đầu: '+trackingDate(s.firstSeen)+' · Gần nhất: '+trackingDate(s.lastSeen)),
 h('h2',{},'Nội dung được xem'),data.sections.length?data.sections.map(x=>h('div',{class:'tracking-bar'},h('span',{},x.section),h('div',{class:'tracking-bar-track'},h('span',{style:'width:'+Math.max(1,x.seconds/max*100)+'%'})),h('span',{},duration(x.seconds)),h('small',{},'Cuộn '+x.depth+'%'))):h('p',{},'Chưa có dữ liệu nội dung.'),
 h('h2',{},'Tương tác'),data.clicks.length?data.clicks.map(x=>h('p',{},x.target+' · '+x.count+' lần')):h('p',{},'Chưa ghi nhận lượt bấm.'),
 h('h2',{},'Lịch sử phiên xem'),h('p',{class:'muted'},'Tối đa 100 phiên gần nhất trong khoảng thời gian đã chọn.'),data.sessions.length?data.sessions.map(x=>h('div',{class:'tracking-session'},h('strong',{},trackingDate(x.firstSeen)),h('p',{},x.device+' · '+duration(x.seconds)+' · cuộn '+x.depth+'%'))):h('p',{},'Chưa ghi nhận lượt xem.'),
 h('p',{class:'tracking-help'},'Thời gian xem là ước tính; trình chặn tracking có thể làm thiếu dữ liệu. Một lần tải lại trang tạo một phiên mới.'));
 openSheet($('viewer'),'Chi tiết tracking',panel);
}
