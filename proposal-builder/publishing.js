'use strict';
const trackingCache = new Map();
let trackingRange = 30;
const publishingField = (label, name, value = '', type = 'text') => h('label', {class:'field'}, label, h('input',{name,value:value || '',type}));
const trackingDate = value => value ? new Date(value).toLocaleString('vi-VN') : '—';
const duration = seconds => { seconds=Math.round(seconds||0);return seconds<60?`${seconds} giây`:`${Math.floor(seconds/60)} phút ${seconds%60} giây`; };
const trackingStatus = text => h('span',{class:'tracking-status'},text);
const trackingTitle = (title, text, action) => h('div',{class:'tracking-heading'},h('div',{},h('h1',{},title),h('p',{},text)),action);
function toLocalDateInput(date) {
 const d = date instanceof Date ? date : new Date(date);
 if (Number.isNaN(d.getTime())) return '';
 return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function dateStringToEndOfDayIso(ymd) {
 if (!ymd) return null;
 const parts = String(ymd).split('-').map(Number);
 if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
 const d = new Date(parts[0], parts[1] - 1, parts[2], 23, 59, 59, 0);
 return Number.isNaN(d.getTime()) ? null : d.toISOString();
}
function presetToExpiresAt(preset, customDate) {
 if (!preset) return null;
 if (preset === 'custom') return dateStringToEndOfDayIso(customDate);
 const days = Number(preset);
 if (!Number.isFinite(days) || days <= 0) return null;
 const target = new Date();
 target.setDate(target.getDate() + days);
 target.setHours(23, 59, 59, 0);
 return target.toISOString();
}
function formatShortDate(iso) {
 const d = new Date(iso);
 if (Number.isNaN(d.getTime())) return '';
 return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
}
function remainingDaysLabel(iso) {
 const diffMs = Date.parse(iso) - Date.now();
 const days = Math.max(0, Math.ceil(diffMs / 86400000));
 return days === 0
  ? 'Hết hạn trong hôm nay (' + trackingDate(iso) + ')'
  : 'Còn khoảng ' + days + ' ngày (hết hạn lúc ' + trackingDate(iso) + ')';
}
const isLinkExpired = item => Boolean(item?.expiresAt && Date.parse(item.expiresAt) <= Date.now());
const isLinkInactive = item => Boolean(item?.revoked || isLinkExpired(item));
function renderAccessBadge(item) {
 if (item.revoked) return h('span', { class: 'badge badge--danger tracking-expiry', title: 'Đường dẫn đang bị tạm khóa' }, 'Đang khóa');
 if (isLinkExpired(item)) return h('span', { class: 'badge badge--danger tracking-expiry', title: 'Đã hết hạn lúc ' + trackingDate(item.expiresAt) }, 'Đã hết hạn');
 if (item.expiresAt) return h('span', { class: 'badge badge--wait tracking-expiry', title: remainingDaysLabel(item.expiresAt) }, 'Hạn ' + formatShortDate(item.expiresAt));
 return h('small', { class: 'tracking-expiry-muted' }, 'Không giới hạn');
}
async function readLinkStats(item) {
 const value = await api('publishing-stats?id='+encodeURIComponent(item.id)+'&days='+trackingRange);
 trackingCache.set(item.id,value);return value;
}
const renderPublishingAdvanced = attempt(async () => {
 const {settings} = await api('publishing');
 const status=h('p',{role:'status',class:'muted'});
 const form=h('form',{class:'publishing-form',onsubmit:attempt(async event=>{
  event.preventDefault();const result=await api('publishing-settings',Object.fromEntries(new FormData(form)));trackingCache.clear();toast(result?.originSyncWarning?'Đã lưu cài đặt. Lưu ý: '+result.originSyncWarning:'Đã lưu cài đặt.');await renderPublishing();
 })},
 h('section',{class:'tracking-panel'},h('div',{class:'tracking-heading'},h('div',{},h('h2',{},'01 · Xuất bản proposal'),h('p',{},'Chọn nơi lưu file proposal và địa chỉ website khách sẽ mở. App dùng cấu hình này khi bấm Xuất bản & tạo link.')),trackingStatus(settings.website?'Đã cấu hình':'Chưa cấu hình')),
 h('div',{class:'publishing-fields'},publishingField('Repository GitHub (owner/repo)','repo',settings.repo),publishingField('Địa chỉ website','website',settings.website,'url'),publishingField('Nhánh xuất bản (trống = nhánh mặc định)','branch',settings.branch),publishingField('Thư mục hosting','publishFolder',settings.publishFolder||'public')),
 publishingField(settings.hasGithubToken?'Token GitHub (đã lưu; để trống để giữ)':'Token GitHub riêng cho repo','githubToken','','password'),
 h('p',{class:'tracking-help'},'Token fine-grained cần quyền Contents: Read and write cho đúng repo. Nếu để trống, app thử dùng phiên gh trên máy.'),
 h('div',{class:'end'},button('Kiểm tra GitHub đã lưu',attempt(async()=>{const result=await api('github-connection');status.textContent='Đã kết nối '+result.repo+' · nhánh '+result.branch;}))),
 h('p',{class:'tracking-help'},'Khi có domain riêng, gắn domain vào hosting rồi cập nhật địa chỉ website.')),
 h('section',{class:'tracking-panel'},h('div',{class:'tracking-heading'},h('div',{},h('h2',{},'02 · Tracking cá nhân'),h('p',{},'Kết nối nơi ghi nhận lượt xem và tương tác. Khối này dùng để app đọc thống kê từ Cloudflare của bạn.')),trackingStatus(settings.worker&&settings.hasToken?'Đã cấu hình':'Chưa cấu hình')),
 publishingField('Địa chỉ dịch vụ tracking','worker',settings.worker,'url'),publishingField(settings.hasToken?'Khóa đọc thống kê (để trống để giữ khóa đã lưu)':'Khóa đọc thống kê','adminToken','','password'),
 h('p',{class:'tracking-help'},'Khóa truy cập chỉ lưu trên máy, không xuất vào proposal.'),
 h('div',{class:'end'},button('Hướng dẫn thiết lập',()=>openSheet($('viewer'),'Thiết lập tracking',h('div',{class:'tracking-details'},h('h2',{},'Cloudflare riêng cho từng người'),h('p',{},'Triển khai Worker và D1 theo hướng dẫn cloudflare-tracking/README.md đi kèm mã nguồn. Sau đó nhập địa chỉ Worker và khóa đọc thống kê vào đây.'),h('p',{},'Sau khi lưu, xuất lại proposal và đưa bản xuất lên hosting. Tạo link riêng trong màn Tracking để gửi khách.')))),button('Kiểm tra kết nối đã lưu',attempt(async()=>{status.textContent='Đang kiểm tra…';try{const result=await api('publishing-health');status.textContent=result.ok?'Kết nối Worker và quyền đọc dữ liệu thành công.':'Không kết nối được.';}catch(error){status.textContent=error.message;}})))),
 h('section',{class:'tracking-panel'},h('h2',{},'03 · Tracking trên điện thoại'),h('p',{},'Kết nối điện thoại để xem cùng danh sách link và thống kê với desktop. Không cần nhập khóa quản trị trên điện thoại.'),h('p',{class:'tracking-help'},'App tự đồng bộ sau khi xuất bản. Dùng Đồng bộ danh sách link khi điện thoại chưa thấy link mới; Ngắt tất cả điện thoại sẽ yêu cầu ghép nối lại và giữ nguyên dữ liệu.'),h('div',{class:'end'},button('Đồng bộ danh sách link',attempt(async()=>{await api('mobile-sync',{});toast('Đã đồng bộ danh sách lên Cloudflare.');})),button('Ngắt tất cả điện thoại',attempt(async()=>{if(await ask('Ngắt kết nối điện thoại','Mọi điện thoại cần ghép nối lại. Dữ liệu tracking vẫn giữ nguyên.','Ngắt kết nối')){await api('mobile-revoke',{});toast('Đã ngắt tất cả điện thoại.');}})),button('Kết nối điện thoại',attempt(async()=>{const result=await api('mobile-pair',{});openSheet($('viewer'),'Kết nối điện thoại',h('div',{class:'tracking-details'},h('p',{},'Mở link này trên điện thoại. Link dùng một lần, hết hạn lúc '+new Date(result.expires).toLocaleTimeString('vi-VN')+'.'),h('a',{href:result.url,target:'_blank',rel:'noopener noreferrer'},'Mở ứng dụng tracking'),button('Sao chép link ghép nối',attempt(async()=>{await navigator.clipboard.writeText(result.url);toast('Đã sao chép link ghép nối.');})),h('p',{},'iPhone: Safari → Chia sẻ → Thêm vào Màn hình chính. Android: chọn Cài đặt ứng dụng trong trình duyệt.')));})))),
 h('div',{class:'end'},h('button',{class:'btn btn--main',type:'submit'},'Lưu thay đổi')),status);
 $('publishing').replaceChildren(button('← Về cài đặt đơn giản',()=>renderPublishing()),trackingTitle('Xuất bản & Tracking','Thiết lập riêng theo workspace. Nội dung và dữ liệu thống kê thuộc về bạn.'),form,setupResetPanel({phase:'idle'}));
});
async function createTrackingLink(initialId='') {
 const data=await api('publishing');
 const {settings}=data;
 const select=h('select',{name:'proposalId',required:true},h('option',{value:''},'Chọn proposal'),state.proposals.map(p=>h('option',{value:p.id},p.name)));
 if(typeof initialId==='string')select.value=initialId;
 const mode=h('select',{name:'mode'},h('option',{value:'publish'},'Xuất bản tự động lên GitHub'),h('option',{value:'existing'},'Tạo link cho bản đã online'));
 const address=publishingField('Địa chỉ proposal đã xuất bản','url','','url');address.hidden=true;address.querySelector('input').disabled=true;
 const todayYmd=toLocalDateInput(new Date());
 const defaultCustomYmd=toLocalDateInput(new Date(Date.now()+14*86400000));
 const expiryPreset=h('select',{name:'expiryPreset'},
  h('option',{value:''},'Không giới hạn'),
  h('option',{value:'7'},'7 ngày'),
  h('option',{value:'14'},'14 ngày'),
  h('option',{value:'30'},'30 ngày'),
  h('option',{value:'custom'},'Chọn ngày hết hạn cụ thể'));
 const expiryDateInput=h('input',{name:'expiryDate',type:'date',value:defaultCustomYmd,min:todayYmd,disabled:true});
 const expiryDateField=h('label',{class:'field',hidden:true},'Ngày hết hạn (hết ngày 23:59)',expiryDateInput);
 const syncExpiryUI=()=>{
  const isCustom=expiryPreset.value==='custom';
  expiryDateField.hidden=!isCustom;
  expiryDateInput.disabled=!isCustom;
  expiryDateInput.required=isCustom;
 };
 expiryPreset.addEventListener('change',syncExpiryUI);
 const submit=h('button',{class:'btn btn--main',type:'submit'},'Xuất bản & tạo link');
 const form=h('form',{class:'tracking-details',onsubmit:attempt(async event=>{
  event.preventDefault();submit.disabled=true;
  try{
   const expiresAt=presetToExpiresAt(expiryPreset.value,expiryDateInput.value);
   if(expiryPreset.value==='custom'&&!expiresAt)throw new Error('Vui lòng chọn ngày hết hạn hợp lệ.');
   const payload={proposalId:form.elements.proposalId.value,recipient:form.elements.recipient.value,expiresAt};
   if(mode.value==='existing'){
    await api('publishing-link',{...payload,url:form.elements.url.value});
    let syncWarning='';
    try{await api('mobile-sync',{});}catch(error){syncWarning=error?.message||'Không đồng bộ được lên Cloudflare.';}
    $('viewer').close();await renderTracking();
    toast(syncWarning?'Đã tạo link riêng, nhưng chưa đồng bộ lên Cloudflare'+(expiresAt?' (giới hạn thời gian cần đồng bộ để áp dụng): ':': ')+syncWarning:'Đã tạo link riêng.');
   }else{
    const job=await api('publication-start',payload);
    await showPublicationJob(job.id);
   }
  }finally{submit.disabled=false;}
 })},
  h('label',{class:'field'},'Proposal',select),
  publishingField('Người nhận / khách hàng','recipient'),
  h('label',{class:'field'},'Giới hạn thời gian hiển thị',expiryPreset),
  expiryDateField,
  h('label',{class:'field'},'Cách tạo link',mode),
  address,
  h('p',{class:'muted'},'Đường dẫn tự gắn mã bảo mật ngẫu nhiên để tránh đoán link khách khác.'),
  h('p',{class:'muted'},'App xuất bản, cập nhật GitHub và chờ hosting sẵn sàng trước khi tạo link. Các lần cập nhật giữ lịch sử tracking.'),
  submit);
 const updateAddress=()=>{
  if(settings.website&&select.value){
   const slug=data.publishSlugs?.[select.value]||select.value;
   form.elements.url.value=settings.website.replace(/\/+$/,'')+'/'+encodeURIComponent(slug)+'/';
  }
 };
 select.addEventListener('change',updateAddress);updateAddress();
 mode.addEventListener('change',()=>{address.hidden=mode.value!=='existing';form.elements.url.disabled=mode.value!=='existing';form.elements.url.required=mode.value==='existing';submit.textContent=mode.value==='existing'?'Tạo link riêng':'Xuất bản & tạo link';});
 form.elements.recipient.required=true;
 openSheet($('viewer'),'Xuất bản & tạo link',form);
}
function editLinkAccess(item, proposalName) {
 const box=$('details');
 const todayYmd=toLocalDateInput(new Date());
 const defaultCustomYmd=toLocalDateInput(new Date(Date.now()+14*86400000));
 const initialDateYmd=item.expiresAt?toLocalDateInput(new Date(item.expiresAt)):'';
 const preset=h('select',{name:'expiryPreset'},
  h('option',{value:''},'Không giới hạn'),
  h('option',{value:'7'},'7 ngày từ hôm nay'),
  h('option',{value:'14'},'14 ngày từ hôm nay'),
  h('option',{value:'30'},'30 ngày từ hôm nay'),
  h('option',{value:'custom'},'Chọn ngày cụ thể'));
 preset.value=item.expiresAt?'custom':'';
 const dateInput=h('input',{name:'expiryDate',type:'date',value:initialDateYmd||defaultCustomYmd});
 if(!item.expiresAt||!isLinkExpired(item))dateInput.min=todayYmd;
 const dateField=h('label',{class:'field'},'Ngày hết hạn cụ thể (23:59)',dateInput);
 const syncDateField=()=>{
  const isCustom=preset.value==='custom';
  dateField.hidden=!isCustom;
  dateInput.disabled=!isCustom;
  dateInput.required=isCustom;
  if(isCustom&&!dateInput.value)dateInput.value=defaultCustomYmd;
 };
 preset.addEventListener('change',()=>{
  if(preset.value==='custom'&&(!initialDateYmd||isLinkExpired(item)))dateInput.min=todayYmd;
  syncDateField();
 });
 syncDateField();
 const revokedInput=h('input',{type:'checkbox',checked:Boolean(item.revoked)});
 const submit=h('button',{type:'submit',class:'btn btn--main'},'Lưu');
 const form=h('form',{class:'form',onsubmit:attempt(async event=>{
  event.preventDefault();submit.disabled=true;
  try{
   let expiresAt;
   if(preset.value==='custom'&&initialDateYmd&&dateInput.value===initialDateYmd)expiresAt=item.expiresAt;
   else expiresAt=presetToExpiresAt(preset.value,dateInput.value);
   if(preset.value==='custom'&&!expiresAt)throw new Error('Vui lòng chọn ngày hết hạn hợp lệ.');
   const result=await api('publishing-link-update',{id:item.id,expiresAt,revoked:revokedInput.checked});
   box.close();
   toast(result?.syncWarning?'Đã lưu thay đổi (lưu ý đồng bộ: '+result.syncWarning+')':'Đã cập nhật thời hạn & trạng thái link.');
   await renderTracking();
  }finally{submit.disabled=false;}
 })},
  h('p',{class:'muted'},proposalName+' · '+item.recipient),
  h('div',{class:'tracking-access-current'},h('span',{class:'muted'},'Trạng thái hiện tại:'),renderAccessBadge(item)),
  h('label',{class:'field'},'Thời hạn hiển thị',preset),
  dateField,
  h('div',{class:'tracking-access-box'},
   h('label',{class:'check check--wide'},revokedInput,h('strong',{},'Tạm khóa đường dẫn ngay')),
   h('small',{class:'muted'},'Khi bật, khách mở link này sẽ thấy thông báo đường dẫn tạm khóa. Bạn có thể mở lại bất cứ lúc nào.')),
  h('div',{class:'end'},button('Thôi',()=>box.close()),submit));
 box.replaceChildren(h('h2',{},'Thời hạn / Khóa đường dẫn'),form);
 box.showModal();
}
async function showPublicationJob(id) {
 sessionStorage.setItem('proposal-publication-job',id);
 const message=h('p',{role:'status'},'Đang chuẩn bị…'),content=h('div',{class:'tracking-details'},message,h('p',{class:'muted'},'Có thể đóng hộp này; giữ app chạy để hoàn tất. Không gửi lại thao tác khi đang xuất bản.'));
 openSheet($('viewer'),'Xuất bản proposal',content);
 for(;;){
  let job;
  try{job=await api('publication-job?id='+encodeURIComponent(id));}catch(error){message.textContent=error.message;content.append(button('Kiểm tra lại',attempt(()=>showPublicationJob(id))));return;}
  message.textContent=job.message;
  if(job.phase==='ready'||job.phase==='error'){
   sessionStorage.removeItem('proposal-publication-job');
   if(job.phase==='ready'){
    if(job.warning)content.append(h('p',{},'Link đã sẵn sàng, nhưng đồng bộ mobile cần thử lại: '+job.warning));
    content.append(h('a',{href:job.link.url,target:'_blank',rel:'noopener noreferrer'},job.link.url),button('Sao chép link',attempt(async()=>{await navigator.clipboard.writeText(job.link.url);toast('Đã sao chép link.');})),button('Về Tracking',()=>{$('viewer').close();location.hash='tracking';renderTracking();}));
   }else content.append(h('p',{class:'muted'},job.commit?'Commit đã có trên GitHub: '+job.commit:'Chưa tạo link mới. Có thể sửa cấu hình rồi thử lại.'));
   return;
  }
  await new Promise(resolve=>setTimeout(resolve,2000));
 }
}
const renderTracking = attempt(async () => {
 const data=await api('publishing');
 const metrics=h('div',{class:'tracking-summary'}), rows=h('tbody'), syncStatus=h('span',{class:'muted',role:'status'},'Chưa đồng bộ');
 const search=h('input',{type:'search',placeholder:'Tìm proposal hoặc người nhận…','aria-label':'Tìm proposal hoặc người nhận'});
 const filter=h('select',{'aria-label':'Trạng thái'},[['all','Tất cả trạng thái'],['viewed','Đã xem'],['unseen','Chưa xem'],['unsent','Chưa đánh dấu gửi'],['inactive','Đang khóa / Hết hạn']].map(([value,label])=>h('option',{value},label)));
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
   const stats=trackingCache.get(item.id), viewed=stats?.summary.views>0, inactive=isLinkInactive(item);
   return (name(item)+' '+item.recipient).toLocaleLowerCase().includes(search.value.toLocaleLowerCase())&&(filter.value==='all'||(filter.value==='unsent'&&!item.sentAt)||(filter.value==='viewed'&&viewed)||(filter.value==='unseen'&&stats&&!viewed)||(filter.value==='inactive'&&inactive));
  });
  rows.replaceChildren(...matches.map(item=>{
   const stats=trackingCache.get(item.id),summary=stats?.summary;
   return h('tr',{},
    h('td',{},h('strong',{},name(item)),h('small',{},item.recipient)),
    h('td',{},h('div',{class:'tracking-status-stack'},trackingStatus(!stats?'Chưa đồng bộ':summary.views?'Đã xem':'Chưa xem'),renderAccessBadge(item)),h('small',{},item.sentAt?'Đã gửi '+when(item.sentAt):'Chưa đánh dấu gửi')),
    h('td',{},summary?String(summary.views||0):'—'),
    h('td',{},trackingDate(summary?.lastSeen),h('small',{},summary?duration(summary.seconds):'Chưa có dữ liệu')),
    h('td',{},h('div',{class:'tracking-actions'},
     button('Chi tiết',attempt(async()=>renderTrackingDetails(item,await readLinkStats(item)))),
     button('Cập nhật online',attempt(async()=>{if(!await ask('Cập nhật bản online','Nội dung mới sẽ được xuất và thay thế bản online của proposal này. Link và lịch sử tracking giữ nguyên.','Cập nhật'))return;const job=await api('publication-start',{proposalId:item.proposalId,linkId:item.id});await showPublicationJob(job.id);})),
     button('Sao chép',attempt(async()=>{await navigator.clipboard.writeText(item.url);toast('Đã sao chép link.');})),
     !item.sentAt&&button('Đã gửi',attempt(async()=>{await api('publishing-sent',{id:item.id});try{await api('mobile-sync',{});}catch{toast('Đã đánh dấu gửi trên máy; cần đồng bộ lại mobile.');}await renderTracking();})),
     button('Thời hạn / Khóa',()=>editLinkAccess(item,name(item))),
     button('Xóa',attempt(async()=>{
      if(!await ask('Xóa đường dẫn tracking?','Link này sẽ bị xóa khỏi danh sách và đồng bộ lên điện thoại. Khách mở lại link cũ sẽ không còn được theo dõi.','Xóa link'))return;
      const result=await api('publishing-link-delete',{id:item.id});
      trackingCache.delete(item.id);
      await renderTracking();
      toast(result?.syncWarning?'Đã xóa link (lưu ý đồng bộ: '+result.syncWarning+')':'Đã xóa đường dẫn tracking.');
     }),'btn tracking-btn-danger'))));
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
 $('tracking').replaceChildren(trackingTitle('Tracking proposal','Những link đã chia sẻ và cách khách tương tác với proposal.',h('div',{class:'tracking-actions'},sessionStorage.getItem('proposal-publication-job')&&button('Xem tiến trình xuất bản',attempt(()=>showPublicationJob(sessionStorage.getItem('proposal-publication-job')))),button('+ Xuất bản & tạo link',attempt(()=>createTrackingLink()),'btn btn--main'))),metrics,
 h('section',{class:'tracking-panel'},h('div',{class:'tracking-heading'},h('h2',{},'Link của bạn'),h('div',{class:'tracking-actions'},syncStatus,sync)),h('div',{class:'tracking-tools'},search,filter,range),h('div',{class:'tracking-table'},h('table',{},h('thead',{},h('tr',{},['Proposal / Người nhận','Trạng thái','Phiên xem','Xem gần nhất','Thao tác'].map(label=>h('th',{scope:'col'},label)))),rows)),h('p',{class:'tracking-help'},'“Đã gửi” do bạn đánh dấu. Thống kê theo link, không xác minh danh tính người mở.')));
 draw();
 if(data.settings.worker&&data.settings.hasToken&&data.links.length)sync.click();
 else if(data.links.length)syncStatus.textContent='Kết nối Cloudflare trong Cài đặt để nhận thống kê.';
});
function renderTrackingDetails(item,data) {
 const s=data.summary, max=Math.max(1,...data.sections.map(x=>x.seconds));
 const panel=h('section',{class:'tracking-details'},h('div',{class:'tracking-status-stack'},h('h2',{},item.recipient),renderAccessBadge(item)),h('a',{href:item.url,target:'_blank',rel:'noopener noreferrer'},item.url),
 h('div',{class:'tracking-summary'},...[[s.views||0,'Phiên xem'],[duration(s.seconds),'Tổng thời gian'],[(s.depth||0)+'%','Cuộn cao nhất']].map(([value,label])=>h('div',{class:'tracking-stat'},h('strong',{},String(value)),h('p',{},label)))),
 h('p',{},'Lần đầu: '+trackingDate(s.firstSeen)+' · Gần nhất: '+trackingDate(s.lastSeen)),
 h('h2',{},'Nội dung được xem'),data.sections.length?data.sections.map(x=>h('div',{class:'tracking-bar'},h('span',{},x.section),h('div',{class:'tracking-bar-track'},h('span',{style:'width:'+Math.max(1,x.seconds/max*100)+'%'})),h('span',{},duration(x.seconds)),h('small',{},'Cuộn '+x.depth+'%'))):h('p',{},'Chưa có dữ liệu nội dung.'),
 h('h2',{},'Tương tác'),data.clicks.length?data.clicks.map(x=>h('p',{},x.target+' · '+x.count+' lần')):h('p',{},'Chưa ghi nhận lượt bấm.'),
 h('h2',{},'Lịch sử phiên xem'),h('p',{class:'muted'},'Tối đa 100 phiên gần nhất trong khoảng thời gian đã chọn.'),data.sessions.length?data.sessions.map(x=>h('div',{class:'tracking-session'},h('strong',{},trackingDate(x.firstSeen)),h('p',{},x.device+' · '+duration(x.seconds)+' · cuộn '+x.depth+'%'))):h('p',{},'Chưa ghi nhận lượt xem.'),
 h('p',{class:'tracking-help'},'Thời gian xem là ước tính; trình chặn tracking có thể làm thiếu dữ liệu. Một lần tải lại trang tạo một phiên mới.'));
 openSheet($('viewer'),'Chi tiết tracking',panel);
}
