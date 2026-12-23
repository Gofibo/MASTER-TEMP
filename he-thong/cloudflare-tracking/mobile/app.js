'use strict';
const app=document.getElementById('app');
let days=30,links=[],loadId=0,installedPrompt=null;
const el=(tag,props={},...children)=>{const node=document.createElement(tag);for(const [key,value]of Object.entries(props)){if(key.startsWith('on'))node.addEventListener(key.slice(2),value);else if(key==='class')node.className=value;else node.setAttribute(key,value);}node.append(...children.flat().filter(x=>x!==null&&x!==undefined));return node;};
const button=(label,action,primary=false)=>el('button',{type:'button',class:primary?'primary':'',onclick:action},label);
const time=iso=>iso?new Date(iso).toLocaleString('vi-VN'):'—';
const formatDate=iso=>{const d=new Date(iso);if(!Number.isFinite(d.getTime()))return '';return `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`;};
function accessTag(item){
 const revoked=Boolean(item.revoked);
 const exp=item.expiresAt||item.expires_at||null;
 const expired=Boolean(exp&&Number.isFinite(Date.parse(exp))&&Date.parse(exp)<=Date.now());
 if(revoked)return el('span',{class:'badge wait'},'Đang khóa');
 if(expired)return el('span',{class:'badge wait'},'Hết hạn');
 if(exp){const formatted=formatDate(exp);if(formatted)return el('span',{class:'badge private'},'Hạn '+formatted);}
 return null;
}
const duration=seconds=>{seconds=Math.round(seconds||0);return seconds<60?`${seconds} giây`:`${Math.floor(seconds/60)} phút ${seconds%60} giây`;};
async function api(endpoint,body){
 let response;
 try{response=await fetch('/mobile/api/'+endpoint,{method:body?'POST':'GET',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined,credentials:'same-origin',cache:'no-store',signal:AbortSignal.timeout(15000)});}catch{throw new Error('Không kết nối được. Kiểm tra mạng rồi thử lại.');}
 const data=await response.json();
 if(!response.ok){const error=new Error(data.error||'Không đọc được dữ liệu.');error.status=response.status;throw error;}
 return data;
}
function navigation(page){document.getElementById('home').setAttribute('aria-current',page==='home'?'page':'false');document.getElementById('account').setAttribute('aria-current',page==='account'?'page':'false');}
function errorBox(error,retry){return el('div',{class:'error',role:'alert'},el('p',{},error.message),retry&&button('Thử lại',retry));}
function showConnection(message=''){
 loadId++;navigation('account');
 const field=el('input',{type:'text',autocomplete:'off',placeholder:'Dán link ghép nối từ app desktop',required:''});
 const status=el('div',{role:'status'});
 const submit=el('button',{type:'submit',class:'primary'},'Kết nối điện thoại');
 const form=el('form',{class:'connect',onsubmit:async event=>{event.preventDefault();submit.disabled=true;status.replaceChildren();try{let url=new URL(field.value);if(url.origin!==location.origin||url.pathname!=='/mobile/')throw Error('Dùng link ghép nối thuộc cùng dịch vụ tracking này.');const token=new URLSearchParams(url.hash.slice(1)).get('pair');if(!token)throw Error('Link chưa có mã ghép nối.');await pair(token);field.value='';}catch(error){status.replaceChildren(errorBox(error));}finally{submit.disabled=false;}}},el('h1',{},'Kết nối cá nhân'),el('p',{},'Xem tracking từ tài khoản Cloudflare riêng của bạn.'),message&&el('p',{class:'message'},message),el('section',{class:'card'},el('h2',{},'Ghép nối từ desktop'),el('ol',{},el('li',{},'Mở Proposal Builder → Cài đặt → Kết nối điện thoại.'),el('li',{},'Tạo link ghép nối rồi mở link trên điện thoại này.'),el('li',{},'Link dùng một lần, có hiệu lực 10 phút.')),el('label',{},'Link ghép nối',field),el('div',{class:'actions'},submit),status),
 el('section',{class:'card'},el('h2',{},'Cài lên màn hình chính'),el('p',{class:'install'},'iPhone: mở bằng Safari → Chia sẻ → Thêm vào Màn hình chính. Android: chọn Cài đặt ứng dụng trong menu trình duyệt.'),button('Cài ứng dụng',async()=>{if(installedPrompt){await installedPrompt.prompt();installedPrompt=null;}else status.replaceChildren(el('p',{},'Dùng menu trình duyệt để thêm ứng dụng vào màn hình chính.'));})),
 el('div',{class:'actions'},button('Về tracking',load),button('Ngắt kết nối',async()=>{try{await api('logout',{});links=[];showConnection('Đã xóa kết nối trên điện thoại này.');}catch(error){status.replaceChildren(errorBox(error));}})));
 app.replaceChildren(form);
}
async function pair(token){await api('session',{token});await load();}
async function load(){
 navigation('home');const requestId=++loadId;app.replaceChildren(el('div',{class:'loading',role:'status'},'Đang tải tracking…'));
 try{const data=await api('links?days='+days);if(requestId!==loadId)return;links=data.links;renderList();}catch(error){if(requestId!==loadId)return;if(error.status===401)showConnection(error.message);else app.replaceChildren(el('h1',{},'Tracking'),errorBox(error,load));}
}
function rangeControl(){const select=el('select',{'aria-label':'Khoảng thời gian'},[7,30,90].map(value=>el('option',{value},value+' ngày qua')));select.value=String(days);select.addEventListener('change',()=>{days=Number(select.value);load();});return select;}
function renderList(){
 const search=el('input',{type:'search',placeholder:'Tìm proposal hoặc người nhận…','aria-label':'Tìm kiếm'}),filter=el('select',{'aria-label':'Trạng thái'},el('option',{value:'all'},'Tất cả trạng thái'),el('option',{value:'seen'},'Đã xem'),el('option',{value:'unseen'},'Chưa xem'));
 const list=el('div',{class:'list'}),views=links.reduce((n,x)=>n+x.views,0),seconds=links.reduce((n,x)=>n+x.seconds,0);
 const stats=el('div',{class:'stats'},[[links.filter(x=>x.sent&&Date.parse(x.sent)>Date.now()-days*86400000).length,'Link đã gửi'],[links.filter(x=>x.views>0).length,'Link được xem'],[views,'Phiên xem'],[duration(views?seconds/views:0),'Xem trung bình']].map(([value,label])=>el('div',{class:'stat'},el('p',{},label),el('strong',{},String(value)))));
 function draw(){const shown=links.filter(x=>(x.name+' '+x.recipient).toLocaleLowerCase().includes(search.value.toLocaleLowerCase())&&(filter.value==='all'||filter.value==='seen'&&x.views>0||filter.value==='unseen'&&!x.views));
 list.replaceChildren(...shown.map(item=>el('article',{class:'card'},el('div',{class:'card-top'},el('div',{},el('h3',{},item.name),el('p',{},item.recipient)),el('div',{class:'filters'},accessTag(item),el('span',{class:'badge'+(item.views?'':' wait')},item.views?'Đã xem':'Chưa xem'))),el('div',{class:'card-metrics'},el('span',{},el('strong',{},String(item.views)),' phiên'),el('span',{},duration(item.seconds))),el('small',{},'Gần nhất: '+time(item.lastSeen)),el('p',{class:'muted'},item.sent?'Đánh dấu gửi '+time(item.sent):'Chưa đánh dấu đã gửi'),el('div',{class:'actions'},button('Chi tiết',()=>detail(item),true),button('Sao chép link',async()=>{try{await navigator.clipboard.writeText(item.url);}catch{window.prompt('Sao chép link',item.url);}})))));
 if(!shown.length)list.append(el('div',{class:'empty'},links.length?'Không có link phù hợp.':'Chưa có link. Đồng bộ từ app desktop để xem tại đây.'));
 }
 search.addEventListener('input',draw);filter.addEventListener('change',draw);
 app.replaceChildren(el('div',{class:'heading'},el('div',{},el('h1',{},'Tracking proposal'),el('p',{},'Thống kê riêng của bạn')),button('Làm mới',load)),stats,el('div',{class:'tools'},search,el('div',{class:'filters'},filter,rangeControl())),el('h2',{},'Link của bạn'),list,el('p',{class:'muted section'},'Thống kê '+days+' ngày · Cập nhật '+new Date().toLocaleTimeString('vi-VN')+'. Phiên xem không phải số người duy nhất.'));draw();
}
async function detail(item){
 const requestId=++loadId;app.replaceChildren(el('p',{role:'status',class:'loading'},'Đang tải chi tiết…'));
 try{const d=await api('stats?link='+encodeURIComponent(item.id)+'&days='+days);if(requestId!==loadId)return;const s=d.summary,max=Math.max(1,...d.sections.map(x=>x.seconds));
 const content=el('section',{class:'card section'},el('h2',{},'Nội dung được xem'));
 for(const section of d.sections){const bar=el('span');bar.style.width=(Math.max(1,section.seconds/max*100))+'%';content.append(el('div',{class:'section'},el('div',{class:'row'},el('span',{},section.section),el('small',{},duration(section.seconds))),el('div',{class:'bar'},bar),el('small',{},'Cuộn cao nhất '+section.depth+'%')));}
 if(!d.sections.length)content.append(el('p',{},'Chưa có dữ liệu.'));
 app.replaceChildren(button('← Danh sách',()=>{loadId++;renderList();}),el('div',{class:'section'},el('div',{class:'card-top'},el('div',{},el('h1',{},item.name),el('p',{},item.recipient)),accessTag(item)),el('a',{href:item.url,target:'_blank',rel:'noopener noreferrer',class:'detail-link'},'Mở proposal')),el('div',{class:'stats section'},[[s.views||0,'Phiên xem'],[duration(s.seconds),'Thời gian hoạt động'],[(s.depth||0)+'%','Cuộn cao nhất']].map(([v,l])=>el('div',{class:'stat'},el('p',{},l),el('strong',{},String(v))))),el('p',{class:'muted'},'Lần đầu: '+time(s.firstSeen)),el('p',{class:'muted'},'Gần nhất: '+time(s.lastSeen)),content,
 el('section',{class:'card section'},el('h2',{},'Tương tác'),d.clicks.length?d.clicks.map(x=>el('p',{},x.target+' · '+x.count+' lần')):el('p',{},'Chưa ghi nhận lượt bấm.')),
 el('section',{class:'card section'},el('h2',{},'Lịch sử phiên xem'),d.sessions.length?d.sessions.map(x=>el('div',{class:'session'},el('strong',{},time(x.firstSeen)),el('p',{},x.device+' · '+duration(x.seconds)),el('small',{},'Cuộn cao nhất '+x.depth+'%'))):el('p',{},'Chưa có phiên xem.')),el('p',{class:'muted section'},'Tối đa 100 phiên gần nhất. Thời gian xem là ước tính; không xác minh danh tính người mở.'));
 window.scrollTo(0,0);
 }catch(error){if(requestId!==loadId)return;if(error.status===401)showConnection(error.message);else app.replaceChildren(button('← Danh sách',renderList),errorBox(error,()=>detail(item)));}
}
document.getElementById('home').onclick=load;document.getElementById('account').onclick=()=>showConnection();
addEventListener('beforeinstallprompt',event=>{event.preventDefault();installedPrompt=event;});
addEventListener('offline',()=>{if(!document.getElementById('offline'))app.prepend(el('p',{id:'offline',class:'offline',role:'status'},'Đang mất mạng. Dữ liệu trên màn hình có thể đã cũ.'));});
addEventListener('online',load);
if('serviceWorker'in navigator)navigator.serviceWorker.register('/mobile/sw.js',{scope:'/mobile/'}).catch(()=>{});
const token=new URLSearchParams(location.hash.slice(1)).get('pair');
if(token){history.replaceState(null,'','/mobile/');app.replaceChildren(el('p',{class:'loading',role:'status'},'Đang kết nối thiết bị…'));pair(token).catch(error=>showConnection(error.message));}else load();
