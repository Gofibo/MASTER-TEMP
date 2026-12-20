'use strict';
let setupView=null,setupGeneration=0,setupForceLogin=false,setupDomainNotice=null;
const setupSteps=['Chuẩn bị','GitHub','Cloudflare','Tạo website','Hoàn tất'];
const setupTasks=[['repo','Tạo nơi lưu proposal','Repo riêng tư (Private 100%) trong tài khoản GitHub của bạn.'],['hosting','Tạo website Cloudflare','Địa chỉ pages.dev miễn phí, gắn tên miền riêng sau bất cứ lúc nào.'],['database','Chuẩn bị nơi lưu thống kê','App tự tạo database và các bảng dữ liệu.'],['tracking','Thiết lập dịch vụ tracking','App tự tạo dịch vụ và khóa đọc thống kê.'],['pipeline','Kết nối cập nhật từ GitHub','GitHub Actions tự đưa các lần xuất bản lên hosting.'],['verify','Kiểm tra toàn bộ kết nối','Xuất bản trang thử, gửi lượt xem và đọc lại kết quả.']];
const setupExternal=(text,url)=>h('a',{class:'btn',href:url,target:'_blank',rel:'noopener noreferrer'},text);
const setupNote=text=>h('p',{class:'setup-note'},text);
const hasSetupState=s=>Boolean(s&&(s.configured||s.github?.connected||s.cloudflare?.connected||s.completed?.length>0));
function isCustomWebsite(website){
 if(!website)return false;
 try{const host=new URL(website).hostname.toLowerCase();return Boolean(host)&&!host.endsWith('.pages.dev')&&host!=='pages.dev';}catch{return false;}
}
function normalizeDomainUrl(raw){
 const value=String(raw||'').trim();
 if(!value)return '';
 const withScheme=/^https?:\/\//i.test(value)?value:'https://'+value;
 try{const u=new URL(withScheme);if((u.protocol!=='http:'&&u.protocol!=='https:')||!u.hostname.includes('.'))return '';return u.origin+(u.pathname&&u.pathname!=='/'?u.pathname.replace(/\/+$/,''):'');}catch{return '';}
}
function setupHeading(title,text){return h('div',{class:'setup-intro'},h('h1',{},title),h('p',{},text));}
function setupProgress(s){return h('nav',{class:'setup-steps','aria-label':'Tiến trình thiết lập'},setupSteps.map((name,i)=>button('',attempt(async()=>{await api('setup-step',{step:i});setupView=true;await renderPublishing();}),'setup-step',{disabled:i>s.step||s.phase==='running','aria-current':i===s.step?'step':'false'})).map((node,i)=>{node.append(h('span',{class:'setup-number'},i<s.step?'✓':String(i+1)),h('span',{},setupSteps[i]));return node;}));}
function setupFooter(s,label,action,disabled=false){return h('div',{class:'setup-footer'},button(s.step?'← Quay lại':'Thiết lập sau, dùng offline',attempt(async()=>{if(s.step)await api('setup-step',{step:s.step-1});else{await api('setup-defer',{});setupView=false;}await renderPublishing();}),'link'),button(label,attempt(action),'btn btn--main',{disabled}));}
async function resetSetup(){
 if(!await ask('Hủy kết nối & thiết lập lại?', 'App sẽ quên tài khoản GitHub, mã Cloudflare, cấu hình xuất bản, khóa tracking và tiến trình thiết lập trên máy. Proposal và danh sách link đã tạo vẫn giữ nguyên. Repo, hosting, dữ liệu tracking và điện thoại trên dịch vụ cũ không bị xóa hay thu hồi quyền. Sau đó bạn đăng nhập lại tài khoản muốn dùng.', 'Hủy kết nối & thiết lập lại'))return;
 await api('setup-reset',{confirm:true});
 setupGeneration++;setupForceLogin=false;setupView=true;setupDomainNotice=null;trackingCache.clear();
 toast('Đã hủy kết nối. Dữ liệu proposal vẫn giữ nguyên.');await renderPublishing();
}
function setupResetPanel(s){return h('section',{class:'tracking-panel setup-reset'},h('div',{},h('h2',{},'Đổi tài khoản hoặc bắt đầu lại'),h('p',{},'Quên kết nối trên máy và quay lại bước đầu. Giữ nguyên proposal và danh sách link đã tạo.'),setupNote('Website và điện thoại trên dịch vụ cũ vẫn hoạt động. Muốn thu hồi quyền, thực hiện trong tài khoản GitHub / Cloudflare cũ.')),button('Hủy kết nối & thiết lập lại',attempt(resetSetup),'btn setup-reset-button',{disabled:s.phase==='running'}));}
async function setupGo(step){await api('setup-step',{step});await renderPublishing();}
async function pairPhone(){const result=await api('mobile-pair',{});openSheet($('viewer'),'Kết nối điện thoại',h('div',{class:'tracking-details'},h('p',{},'Mở link này trên điện thoại. Dùng một lần, hết hạn lúc '+new Date(result.expires).toLocaleTimeString('vi-VN')+'.'),setupExternal('Mở ứng dụng tracking',result.url),button('Sao chép link ghép nối',attempt(async()=>{await navigator.clipboard.writeText(result.url);toast('Đã sao chép link.');})),h('p',{},'iPhone: Safari → Chia sẻ → Thêm vào Màn hình chính. Android: menu trình duyệt → Cài đặt ứng dụng.')));}
const renderPublishing=attempt(async()=>{
 const generation=++setupGeneration;
 const [s,data,workspace]=await Promise.all([api('setup-state'),api('publishing'),api('workspace').catch(()=>null)]);
 if(generation!==setupGeneration)return;
 const root=$('publishing');root.classList.add('setup-page');
 const active=s.phase==='running'||(s.phase==='error'&&s.completed.length);
 const wizard=setupView===null?(!s.configured&&!s.deferred)||active:setupView;
 if(!wizard){renderSetupSummary(root,s,data,workspace);return;}
 const content=h('div',{class:'setup-content'});
 root.replaceChildren(setupProgress(s),content);
 if(s.step===0){content.append(setupHeading('Đưa proposal lên mạng, từng bước một','Thiết lập một lần để gửi link cho khách và xem họ đã mở, xem những phần nào. Bạn không cần biết lập trình hay mua tên miền.'),
 h('section',{class:'tracking-panel'},h('h2',{},'Bạn cần hai tài khoản cá nhân'),h('p',{},'Chưa có tài khoản? Bạn sẽ được hướng dẫn đăng ký trong từng bước.'),h('div',{class:'setup-services'},h('article',{},h('h3',{},'GitHub · Kho Riêng tư (Private 100%)'),h('p',{},'Giữ các bản proposal đã xuất trong kho Riêng tư (Private 100%) thuộc tài khoản của bạn. Người ngoài không xem được danh sách hay file nội bộ.'),setupNote('Bạn đăng nhập và xác nhận quyền trên trang GitHub.')),h('article',{},h('h3',{},'Cloudflare · Link khách sạch & bảo mật'),h('p',{},'Đưa proposal lên website và lưu tracking. Cloudflare Pages tự xuất bản đường dẫn gọn đẹp kèm mã bảo mật ngẫu nhiên — có sẵn địa chỉ miễn phí, chưa cần domain riêng.'),setupNote('Có bước hướng dẫn tạo tài khoản và cấp quyền riêng.'))),h('p',{class:'setup-hint'},'An tâm bảo mật: Kho GitHub luôn để Riêng tư (Private 100%), còn Cloudflare Pages chỉ xuất bản link khách hàng kèm mã bảo mật ngẫu nhiên để tránh đoán link khách khác.'),setupNote('Tài nguyên thuộc tài khoản của bạn. Hạn mức/chi phí theo gói bạn chọn; app không tự mua hoặc nâng cấp gói.')),
 setupFooter(s,'Bắt đầu thiết lập',()=>setupGo(1)));}
 if(s.step===1)await renderSetupGithub(content,s,generation);
 if(s.step===2)renderSetupCloudflare(content,s);
 if(s.step===3){renderSetupProvision(content,s,data);if(s.phase==='running')setTimeout(()=>{if(generation===setupGeneration&&!root.hidden)renderPublishing();},1800);}
 if(s.step===4)renderSetupComplete(content,s,data);
 if(hasSetupState(s))content.append(setupResetPanel(s));
});
async function renderSetupGithub(content,s,generation){
 content.append(setupHeading('2. Kết nối nơi lưu proposal','Đăng nhập GitHub để app lưu bản xuất trong kho Riêng tư (Private 100%) thuộc tài khoản của bạn. Mật khẩu chỉ nhập trên website GitHub.'));
 const panel=h('section',{class:'tracking-panel'});content.append(panel);
 if(s.github.connected&&!setupForceLogin){
  panel.append(h('div',{class:'setup-connected'},h('strong',{},s.github.login),h('span',{class:'tracking-status'},'Đã kết nối GitHub')),h('h2',{},'Bạn muốn lưu proposal ở đâu?'));
  const mode=h('select',{'aria-label':'Nơi lưu proposal'},h('option',{value:'create'},'Để app tạo repo riêng tư mới (Private 100% · đề xuất)'),h('option',{value:'existing'},'Dùng repo đã có'));mode.value=s.choice.repoMode;
  const name=publishingField('Tên nơi lưu mới','repoName',s.choice.repoName||'proposals');
  const existing=h('select',{'aria-label':'Repo có sẵn'},h('option',{value:''},'Chọn repo bạn quản trị'));
  const existingField=h('label',{class:'field'},'Repo có sẵn',existing),fields=h('div',{class:'setup-fields'},h('label',{class:'field'},'Cách lưu',mode),name,existingField);
  const freeze=s.completed.length>0;mode.disabled=freeze;name.querySelector('input').disabled=freeze;existing.disabled=freeze;
  panel.append(fields,setupNote('Repo của bạn luôn được đặt ở chế độ Riêng tư (Private 100%) — không ai xem được thư mục gốc. Cloudflare Pages chỉ xuất bản link sạch kèm mã bảo mật ngẫu nhiên cho từng khách hàng.'),button('Kết nối lại GitHub / bổ sung quyền',attempt(async()=>{await api('setup-github-start',{});setupForceLogin=true;await renderPublishing();})));
  const loadExisting=async()=>{name.hidden=mode.value!=='create';existingField.hidden=mode.value!=='existing';if(mode.value==='existing'&&existing.options.length===1){try{const rows=await api('setup-repositories');if(!rows.length)panel.append(setupNote('Chưa có repo đủ quyền quản trị. Chọn Để app tạo repo riêng tư mới để tiếp tục.'));existing.append(...rows.map(x=>h('option',{value:x.name},x.name+(x.private?' · riêng tư':''))));existing.value=s.choice.repo||'';}catch(error){toast(error.message);}}};
  mode.addEventListener('change',loadExisting);await loadExisting();
  if(freeze)panel.append(setupNote('Đã có tài nguyên từ lượt thiết lập này. Dùng Tiếp tục để hoàn tất; app không tạo lại.'));
  content.append(setupFooter(s,'Tiếp tục: thiết lập Cloudflare',async()=>{if(!freeze)await api('setup-choice',{repoMode:mode.value,repoName:name.querySelector('input').value,repo:existing.value});await setupGo(2);}));return;
 }
 const inline=h('p',{role:'status',class:'setup-status'}),controls=h('div',{class:'setup-fields'});
 panel.append(h('h2',{},'Đăng nhập bằng trình duyệt'),h('p',{},'Bạn cấp quyền repo và workflow trên GitHub. App mặc định tạo kho Riêng tư (Private 100%) và chỉ chỉnh đúng repo bạn chọn ở bước tiếp theo.'),setupNote('Cloudflare Pages sẽ phát hành link gọn đẹp có gắn mã bảo mật ngẫu nhiên — giữ nguyên tính riêng tư của kho GitHub.'),setupNote('Trang cấp quyền hiển thị GitHub CLI — thành phần đăng nhập chính thức của GitHub đi kèm app.'),setupNote('Muốn dùng tài khoản mới? Kiểm tra tài khoản trên trang GitHub trước khi cấp quyền; đăng xuất tài khoản cũ trong trình duyệt nếu cần.'),controls,inline);
 const connect=button('Kết nối GitHub',async()=>{connect.disabled=true;controls.querySelector('.setup-device')?.remove();inline.textContent='Đang tạo mã đăng nhập…';try{await api('setup-github-start',{});poll();}catch(error){inline.textContent=error.message;connect.disabled=false;}},'btn btn--main');
 controls.append(connect);
 const detected=await api('setup-github-detect');if(generation!==setupGeneration)return;
 if(detected.available)controls.prepend(button('Dùng tài khoản '+detected.login+' đã đăng nhập trên máy',attempt(async()=>{await api('setup-github-use',{});await renderPublishing();})));
 async function poll(){if(generation!==setupGeneration||$('publishing').hidden)return;try{const state=await api('setup-github-status');inline.textContent=state.message||'Đang chờ GitHub…';if(state.code&&!controls.querySelector('.setup-code')){const code=h('strong',{class:'setup-code'},state.code);controls.append(h('div',{class:'setup-device'},h('p',{},'Nhập mã này trên GitHub:'),code,button('Sao chép mã',attempt(()=>navigator.clipboard.writeText(state.code))),setupExternal('Mở GitHub để cấp quyền',state.url),button('Hủy chờ đăng nhập',attempt(async()=>{await api('setup-github-cancel',{});setupForceLogin=false;await renderPublishing();})),setupNote('Nếu chưa có tài khoản, chọn Sign up trên GitHub rồi hoàn tất cấp quyền. App tự nhận kết quả khi bạn quay lại.')));}
  if(state.phase==='ready'){setupForceLogin=false;await renderPublishing();return;}if(state.phase==='error'){connect.disabled=false;return;}setTimeout(poll,1800);
 }catch(error){inline.textContent=error.message;connect.disabled=false;}}
 const loginState=await api('setup-github-status');if(loginState.phase==='ready'&&(!s.github.connected||setupForceLogin)){setupForceLogin=false;await renderPublishing();return;}if(['starting','waiting'].includes(loginState.phase)){connect.disabled=true;poll();}
 content.append(setupFooter(s,'Tiếp tục: thiết lập Cloudflare',()=>setupGo(2),true));
}
function renderSetupCloudflare(content,s){
 content.append(setupHeading('3. Thiết lập Cloudflare','Tạo website và nơi lưu tracking trong tài khoản của bạn. Bạn cấp quyền một lần, app tự cấu hình sau đó.'));
 const status=h('div',{class:'setup-status',role:'status'}),token=publishingField(s.cloudflare.connected?'Mã cấp quyền mới (để trống để dùng mã đã lưu)':'Mã cấp quyền Cloudflare','cloudflareToken','','password');token.querySelector('input').autocomplete='off';
 const check=button(s.cloudflare.connected?'Kiểm tra mã đã lưu / mã mới':'Kiểm tra & kết nối Cloudflare',async()=>{check.disabled=true;status.textContent='Đang xác minh tài khoản và quyền truy cập…';try{await api('setup-cloudflare',{token:token.querySelector('input').value});token.querySelector('input').value='';await renderPublishing();}catch(error){status.classList.add('setup-error');status.textContent=error.message;check.disabled=false;}});
 const panel=h('section',{class:'tracking-panel setup-substeps'},
 h('div',{class:'setup-substep'},h('span',{class:'setup-number'},'1'),h('div',{},h('h3',{},'Đăng nhập hoặc tạo tài khoản Cloudflare'),h('p',{},'Chưa có tài khoản? Chọn Sign up, đăng ký và xác nhận email trên Cloudflare. Sau đó quay lại app.'),setupExternal('Mở Cloudflare để đăng nhập','https://dash.cloudflare.com/'))),
 h('div',{class:'setup-substep'},h('span',{class:'setup-number'},'2'),h('div',{},h('h3',{},'Tạo mã cấp quyền cho app'),h('p',{},'Trang mở ra đã điền quyền cần thiết. Chọn tài khoản bạn muốn dùng, xem lại rồi bấm Continue to summary → Create token → Copy.'),setupExternal('Mở trang cấp quyền Cloudflare',s.cloudflare.tokenURL),setupNote('Quyền cần: Account Settings Read, Cloudflare Pages Edit, Workers Scripts Edit và D1 Edit. Không cần quyền thanh toán hoặc DNS.'),h('details',{},h('summary',{},'Trang chưa điền đủ quyền thì làm sao?'),h('p',{},'Trong trang tạo token, thêm bốn quyền ở trên vào mục Account. Giới hạn vào tài khoản bạn dùng. Không chọn Global API Key. Nếu tài khoản công ty không cho tạo token, cần chủ tài khoản cấp quyền phù hợp.')))),
 h('div',{class:'setup-substep'},h('span',{class:'setup-number'},'3'),h('div',{},h('h3',{},'Dán mã và kiểm tra tài khoản'),h('p',{},'Không cần tự nhập Worker, database ID hay khóa tracking. App sẽ tạo chúng sau khi kết nối.'),token,check,status)));
 if(s.cloudflare.connected){
  const select=h('select',{'aria-label':'Tài khoản Cloudflare'},h('option',{value:''},'Chọn tài khoản'),s.cloudflare.accounts.map(x=>h('option',{value:x.id},x.name)));select.value=s.cloudflare.accountId;
  select.addEventListener('change',async()=>{status.classList.remove('setup-error');status.textContent='Đang kiểm tra tài khoản…';try{await api('setup-account',{accountId:select.value});await renderPublishing();}catch(error){status.classList.add('setup-error');status.textContent=error.message;}});
  panel.append(h('div',{class:'setup-connected setup-fields'},h('label',{class:'field'},'Tài khoản dùng để tạo website và tracking',select),h('p',{},s.cloudflare.verified?'Đã kết nối. App sẽ kiểm tra quyền tạo tài nguyên khi bắt đầu thiết lập.':'Chọn tài khoản và kiểm tra quyền để tiếp tục.')));
 }
 panel.append(setupNote('Mã được giữ riêng trên máy. Khi xác nhận tạo website, app lưu mã vào GitHub Secrets của repo đã chọn để GitHub tự cập nhật hosting. Mã không nằm trong proposal gửi khách.'));
 content.append(panel,setupFooter(s,'Tiếp tục: tạo website & tracking',()=>setupGo(3),!s.cloudflare.verified));
}
function renderSetupProvision(content,s,data){
 content.append(setupHeading('4. App thiết lập giúp bạn','Không cần chạy lệnh hoặc sao chép cấu hình. Các bước đã hoàn tất được giữ lại nếu kết nối bị gián đoạn.'));
 const panel=h('section',{class:'tracking-panel'},h('div',{class:'setup-review'},h('p',{},'GitHub: '+s.github.login+' · '+(s.resources.repo||s.choice.repo||s.choice.repoName)),h('p',{},'Cloudflare: '+s.cloudflare.accountName),setupNote('Địa chỉ pages.dev được chọn tự động. Domain riêng có thể thêm sau.')),
 h('div',{class:'setup-tasklist'},setupTasks.map(([id,title,description])=>h('div',{class:'setup-task '+(s.completed.includes(id)?'done':s.failedStep===id?'current':'')},h('span',{class:'setup-number'},s.completed.includes(id)?'✓':s.failedStep===id?'…':String(setupTasks.findIndex(x=>x[0]===id)+1)),h('div',{},h('strong',{},title),h('p',{},description))))),
 h('p',{class:'setup-status '+(s.phase==='error'?'setup-error':''),role:'status'},s.message||'App sẽ tạo repo/hosting/tracking và kiểm tra hoạt động trước khi báo hoàn tất.'));
 if(s.resources.repo)panel.append(setupExternal('Xem repo / trạng thái Actions','https://github.com/'+s.resources.repo+'/actions'));
 panel.append(setupNote('App không tự mua hoặc nâng cấp gói dịch vụ. Nếu tài khoản vượt hạn mức, xử lý theo thông báo Cloudflare rồi bấm Tiếp tục.'));
 const run=button(s.completed.length?'Tiếp tục thiết lập':'Tạo website & tracking',attempt(async()=>{if(data.settings.repo&&data.settings.website){if(!await ask('Thiết lập kết nối mới cho workspace','Cấu hình đang dùng sẽ chỉ được thay sau khi kiểm tra thành công. Dữ liệu tracking cũ vẫn ở dịch vụ cũ và không tự chuyển sang dịch vụ mới.','Tiếp tục'))return;}run.disabled=true;await api('setup-start',{replaceExisting:true});await renderPublishing();}),'btn btn--main',{disabled:s.phase==='running'});
 content.append(panel,h('div',{class:'setup-footer'},button('← Quay lại',()=>setupGo(2),'link',{disabled:s.phase==='running'}),run));
}
function renderSetupComplete(content,s,data){
 content.append(setupHeading('Sẵn sàng gửi proposal cho khách','Đã xuất bản trang kiểm tra và xác nhận tracking nhận, đọc dữ liệu thành công.'),h('section',{class:'tracking-panel'},h('h2',{},'Kết nối của bạn'),h('div',{class:'setup-review'},h('p',{},'GitHub: '+data.settings.repo),h('p',{},'Tracking: đã kiểm tra hoạt động'),setupExternal(data.settings.website,data.settings.website)),setupNote('Trang kiểm tra không gửi proposal cho khách. Các sự kiện thử đã được dọn khỏi thống kê.'),h('div',{class:'setup-services'},h('article',{},h('h3',{},'Gửi proposal đầu tiên'),h('p',{},'Chọn proposal, nhập người nhận rồi bấm Xuất bản & tạo link.'),button('Xuất bản & tạo link',attempt(async()=>{location.hash='tracking';await createTrackingLink();}),'btn btn--main')),h('article',{},h('h3',{},'Xem tracking trên điện thoại'),h('p',{},'Mở link ghép nối trên điện thoại rồi thêm PWA vào màn hình chính.'),button('Kết nối điện thoại',attempt(pairPhone))))),h('div',{class:'setup-footer'},button('Về cài đặt',()=>{setupView=false;renderPublishing();},'btn btn--main')));
}
function renderCustomDomainCard(cfg){
 const custom=isCustomWebsite(cfg.website);
 const status=h('p',{role:'status',class:'setup-status'+(setupDomainNotice?' setup-success':'')},setupDomainNotice||'');
 setupDomainNotice=null;
 const input=h('input',{name:'website',type:'url',placeholder:'https://proposal.tenmien.vn',value:custom?cfg.website:'',autocomplete:'off',required:true,'aria-label':'Địa chỉ tên miền riêng'});
 input.addEventListener('blur',()=>{const normalized=normalizeDomainUrl(input.value);if(normalized)input.value=normalized;});
 const submit=h('button',{type:'submit',class:'btn btn--main'},'Lưu tên miền & đồng bộ Tracking');
 const form=h('form',{class:'setup-domain-form',noValidate:true,onsubmit:async event=>{
  event.preventDefault();
  const normalized=normalizeDomainUrl(input.value);
  if(!normalized){status.className='setup-status setup-error';status.textContent='Vui lòng nhập địa chỉ tên miền hợp lệ (ví dụ: https://proposal.tenmien.vn).';input.focus();return;}
  input.value=normalized;
  submit.disabled=true;
  status.className='setup-status';
  status.textContent='Đang lưu tên miền và đồng bộ hệ thống Tracking…';
  try{
   const result=await api('setup-custom-domain',{website:normalized});
   const msg=result.message||(result.syncedWorker?'Đã lưu tên miền riêng và đồng bộ Tracking thành công.':'Đã lưu tên miền riêng.');
   setupDomainNotice=msg;
   toast(msg);
   await renderPublishing();
  }catch(error){
   status.className='setup-status setup-error';
   status.textContent=error.message||'Không thể lưu tên miền lúc này.';
   submit.disabled=false;
  }
 }},h('label',{class:'field'},'Địa chỉ tên miền riêng của bạn',input),submit);
 const guide=h('details',{class:'setup-domain-guide'},
  h('summary',{},'Gắn tên miền riêng quản lý bằng Cloudflare'),
  h('ol',{class:'setup-domain-steps'},
   h('li',{},'Mở Cloudflare Dashboard → ',h('strong',{},'Workers & Pages'),' → chọn dự án website của bạn → tab ',h('strong',{},'Custom domains'),'.'),
   h('li',{},'Bấm ',h('strong',{},'Set up a custom domain'),', nhập tên miền muốn dùng (ví dụ ',h('code',{class:'setup-code-inline'},'proposal.tenmien.vn'),') và bấm kích hoạt (Cloudflare tự cấp HTTPS).'),
   h('li',{},'Nhập địa chỉ vừa gắn vào ô bên dưới rồi bấm ',h('strong',{},'Lưu tên miền & đồng bộ Tracking'),' — app sẽ tự cập nhật lại hệ thống Tracking để không bị mất lượt xem!')),
  setupExternal('Mở Cloudflare Dashboard','https://dash.cloudflare.com/'));
 return h('section',{class:'tracking-panel setup-domain-card'},
  h('div',{class:'setup-domain-head'},
   h('div',{},h('h2',{},'Tên miền riêng (tùy chọn)'),h('p',{},custom?'Link proposal của bạn đang phát hành qua tên miền riêng.':'Bạn đang dùng địa chỉ miễn phí của Cloudflare. Có thể gắn tên miền công ty bất cứ lúc nào.')),
   h('span',{class:'badge'+(custom?' badge--ok':'')},custom?'Tên miền riêng':'Địa chỉ miễn phí (*.pages.dev)')),
  guide,form,status);
}
function renderSetupSummary(root,s,data,workspace){
 const cfg=data.settings,status=h('p',{role:'status',class:'setup-status'});
 const item=(title,text,action)=>h('div',{class:'setup-summary-row'},h('div',{},h('h3',{},title),h('p',{},text)),action);
 const workspaceRow=workspace?.directory?item('Thư mục dữ liệu trên máy',h('code',{class:'setup-path'},workspace.directory),h('span',{class:'badge'+(workspace.mode==='workspace'?' badge--ok':'')},workspace.mode==='workspace'?'Workspace riêng':'Thư mục dự án')):null;
 const nodes=[
  setupHeading('Xuất bản & Tracking',s.configured?'Kết nối đã được lưu. Bạn chỉ cần quay lại đây khi đổi cấu hình, gắn tên miền riêng hoặc thêm điện thoại.':'Bạn vẫn có thể làm proposal offline. Thiết lập khi muốn gửi link và theo dõi lượt xem.'),
  h('section',{class:'tracking-panel'},
   item('GitHub',cfg.repo||'Chưa kết nối',h('span',{class:'tracking-status'},cfg.repo?'Đã cấu hình':'Chưa thiết lập')),
   item('Website của bạn',cfg.website||'Chưa có địa chỉ website',cfg.website?setupExternal('Mở website',cfg.website):null),
   item('Tracking',cfg.worker?'Đã lưu kết nối cá nhân. Dùng Kiểm tra hoạt động để xác minh.':'Chưa kết nối dịch vụ thống kê.',cfg.worker?button('Kiểm tra hoạt động',attempt(async()=>{status.textContent='Đang kiểm tra GitHub và tracking…';await api('github-connection');await api('publishing-health');status.textContent='GitHub và tracking hoạt động. Có thể xuất bản và đọc thống kê.';})):null),
   item('Điện thoại','Xem cùng danh sách link và thống kê với desktop.',button('Kết nối điện thoại',attempt(pairPhone),'btn',{disabled:!s.configured})),
   workspaceRow,
   status,
   h('details',{class:'setup-advanced'},h('summary',{},'Cài đặt nâng cao'),setupNote('Chỉ sửa thông tin kỹ thuật khi chủ động đổi kết nối. Khóa được giữ riêng trên máy.'),button('Mở cài đặt kỹ thuật',renderPublishingAdvanced))),
 ];
 if(s.configured)nodes.push(renderCustomDomainCard(cfg));
 if(hasSetupState(s))nodes.push(setupResetPanel(s));
 nodes.push(h('div',{class:'setup-footer'},h('span',{}),button(s.finished?'Xem lại kết quả thiết lập':s.completed.length?'Tiếp tục thiết lập có hướng dẫn':'Thiết lập từng bước',attempt(async()=>{setupView=true;if(s.finished)await api('setup-step',{step:4});else if(!s.completed.length)await api('setup-step',{step:0});await renderPublishing();}),'btn btn--main')));
 root.replaceChildren(...nodes);
}
