(() => {
  'use strict';
  const config = window.MINI_APP_CONFIG;
  const $ = id => document.getElementById(id);
  const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const money = value => new Intl.NumberFormat('vi-VN').format(value) + 'đ';
  const baseFeatures = [
    {id:'home',icon:'⌂',name:'Trang chủ',short:'Home',intro:'Điểm chạm đầu tiên tập hợp thông điệp thương hiệu, thẻ thành viên và lối vào những tiện ích chính.',steps:'Chọn một tiện ích trên trang chủ hoặc dùng thanh điều hướng dưới điện thoại.'},
    {id:'products',icon:'◈',name:'Sản phẩm',short:'Sản phẩm',intro:'Danh mục giúp khách hàng khám phá sản phẩm và bắt đầu một đơn hàng ngay trong Mini App.',steps:'Chọn Thêm vào giỏ trên một sản phẩm, sau đó mở Giỏ hàng để điều chỉnh số lượng.'},
    {id:'cart',icon:'▣',name:'Giỏ hàng',short:'Giỏ',intro:'Giỏ hàng mô phỏng quá trình kiểm tra đơn trước khi đặt hàng. Dữ liệu chỉ nằm trong phiên xem.',steps:'Tăng hoặc giảm số lượng rồi chọn Đặt đơn mô phỏng. Điểm thành viên sẽ được cộng theo cấu hình.'},
    {id:'member',icon:'◇',name:'Hội viên',short:'Hội viên',intro:'Thẻ hội viên hiển thị số điểm và tạo một tương tác ghé thăm đơn giản.',steps:'Nhấn Ghi nhận lượt ghé để cộng điểm thử nghiệm, sau đó xem số dư cập nhật ở mục Ưu đãi.'},
    {id:'rewards',icon:'✦',name:'Ưu đãi',short:'Ưu đãi',intro:'Khách hàng dùng điểm đổi ưu đãi và theo dõi phiếu trong ví cá nhân.',steps:'Chọn Đổi bằng điểm, mở Ví ưu đãi và nhấn Sử dụng phiếu để xem trạng thái thay đổi.'},
    {id:'wallet',icon:'▤',name:'Ví ưu đãi',short:'Ví',intro:'Ví tập hợp các phiếu đã đổi và trạng thái còn hiệu lực hoặc đã sử dụng.',steps:'Thử đổi một ưu đãi ở màn hình trước, sau đó sử dụng phiếu trong ví.'}
  ];
  const enabled = config.modules || baseFeatures.map(feature=>feature.id);
  const features = baseFeatures.filter(feature=>enabled.includes(feature.id)).concat((config.customPages||[]).map((page,i)=>({id:`custom-${i}`,icon:page.icon||'▦',name:page.name,short:page.name,intro:page.description||page.title,steps:page.steps||'Nhấn nút trong Mini App để xem phản hồi mô phỏng.'})));
  let current = 0;
  let state = initial();
  let previousFocus = null;
  function initial(){return {points:config.customer.startingPoints,visits:0,cart:{},vouchers:[],orders:0,customActions:{},message:''};}
  function card(){return `<div class="member-card"><small>${escape(config.brand.name).toUpperCase()} / THÀNH VIÊN</small><strong>${state.points} <span>điểm</span></strong><p>${escape(config.customer.memberCode || 'MEMBER-001')}</p></div>`;}
  function go(id,icon,label){return `<button type="button" class="app-row" data-go="${id}"><span class="emoji">${icon}</span>${escape(label)}</button>`;}
  function render(){
    const hero=config.hero || {};
    const id=features[current].id;
    if(id==='home')return `<div class="hero"><small>${escape(hero.eyebrow || 'ĐẶC QUYỀN THÀNH VIÊN')}</small><h3>${escape(hero.title || `Xin chào, ${config.customer.name || 'bạn'}!`)}</h3><p>${escape(hero.description || 'Khám phá trải nghiệm dành riêng cho bạn.')}</p><span class="hero-emoji">${escape(hero.emoji || '✨')}</span></div>${enabled.includes('member')?`<h4>Thẻ của tôi</h4>${card()}`:''}<h4>Khám phá nhanh</h4>${features.filter(f=>f.id!=='home').slice(0,4).map(f=>go(f.id,f.icon,f.name)).join('')}`;
    if(id==='products')return `<h3>Sản phẩm của ${escape(config.brand.name)}</h3><p>Chọn món bạn yêu thích và thêm vào giỏ.</p>${config.products.map((p,i)=>`<article class="product-card"><span class="item-emoji">${escape(p.emoji || '◈')}</span><div><b>${escape(p.name)}</b><p>${escape(p.description || '')}</p><span class="price">${money(p.price)}</span></div>${enabled.includes('cart')?`<button type="button" class="app-action" data-add="${i}">+ Thêm vào giỏ</button>`:''}</article>`).join('')}`;
    if(id==='cart'){const lines=Object.entries(state.cart).filter(([,q])=>q>0);const total=lines.reduce((sum,[i,q])=>sum+config.products[i].price*q,0);return `<h3>Giỏ hàng</h3>${lines.length?lines.map(([i,q])=>`<article class="cart-card"><div><b>${escape(config.products[i].name)}</b><small>${money(config.products[i].price)} / sản phẩm</small></div><div class="qty"><button type="button" data-qty="${i}" data-delta="-1" aria-label="Giảm số lượng ${escape(config.products[i].name)}">−</button><span>${q}</span><button type="button" data-qty="${i}" data-delta="1" aria-label="Tăng số lượng ${escape(config.products[i].name)}">+</button></div></article>`).join('')+`<div class="total"><b>Tổng cộng</b><b>${money(total)}</b></div><button type="button" class="app-action wide" data-order>Đặt đơn mô phỏng</button>`:'<div class="empty">Giỏ hàng đang trống.<br>Hãy chọn sản phẩm bạn thích.</div>'+(enabled.includes('products')?go('products','◈','Khám phá sản phẩm'):'')}`;}
    if(id==='member')return `<h3>Hội viên ${escape(config.brand.name)}</h3>${card()}<p>Đã ghi nhận ${state.visits} lượt ghé trong phiên trải nghiệm.</p><button type="button" class="app-action wide" data-visit>Ghi nhận lượt ghé · +${config.visitPoints} điểm</button>${enabled.includes('rewards')?go('rewards','✦','Khám phá ưu đãi'):''}`;
    if(id==='rewards')return `<h3>Đổi quà từ điểm</h3><p>Điểm hiện có: <b>${state.points}</b></p>${config.rewards.map((r,i)=>`<article class="reward-card"><span class="item-emoji">${escape(r.emoji || '🎁')}</span><div><b>${escape(r.name)}</b><p>${escape(r.description || '')}</p><span class="price">${r.points} điểm</span></div><button type="button" class="app-action" data-redeem="${i}" ${state.points<r.points?'disabled':''}>${state.points<r.points?'Chưa đủ điểm':'Đổi bằng điểm'}</button></article>`).join('')}${enabled.includes('wallet')?go('wallet','▤','Xem ví ưu đãi'):''}`;
    if(id==='wallet')return `<h3>Ví ưu đãi của tôi</h3>${state.vouchers.length?state.vouchers.map((voucher,i)=>`<article class="voucher-card"><small>PHIẾU ${String(i+1).padStart(2,'0')}</small><b>${escape(config.rewards[voucher.reward].name)}</b><p>${voucher.used?'Đã sử dụng':'Có thể sử dụng'}</p>${voucher.used?'':`<button type="button" class="app-action secondary-action" data-use="${i}">Sử dụng phiếu</button>`}</article>`).join(''):'<div class="empty">Bạn chưa có phiếu ưu đãi.<br>Dùng điểm để đổi món quà đầu tiên.</div>'}${enabled.includes('rewards')?go('rewards','✦','Chọn ưu đãi'):''}`;
    const page=config.customPages[Number(id.slice(7))];return `<h3>${escape(page.title)}</h3><p>${escape(page.description||'')}</p><div class="ticket"><b>${escape(page.name)}</b><p>${escape(page.steps||'')}</p></div>${page.actionLabel?`<button type="button" class="app-action wide" data-custom="${escape(id)}">${escape(page.actionLabel)}</button>`:''}${state.customActions[id]?`<p>Đã thực hiện ${state.customActions[id]} lần trong phiên.</p>`:''}`;
  }
  const featureButtons=[];const appButtons=[];
  features.forEach((feature,i)=>{
    const button=document.createElement('button');button.type='button';button.innerHTML=`<span class="feature-icon">${feature.icon}</span><span>${feature.name}</span>`;button.addEventListener('click',()=>select(i));$('feature-list').append(button);featureButtons.push(button);
    $('feature-select').add(new Option(feature.name,String(i)));
    const appButton=document.createElement('button');appButton.type='button';appButton.innerHTML=`<span>${feature.icon}</span>${feature.short}`;appButton.setAttribute('aria-label',feature.name);appButton.addEventListener('click',()=>select(i));$('app-nav').append(appButton);appButtons.push(appButton);
  });
  function draw(){
    const feature=features[current];$('screen').innerHTML=render()+(state.message?`<div class="feedback" role="status">${escape(state.message)}</div>`:'');
    $('module-number').textContent=`MODULE ${String(current+1).padStart(2,'0')} / ${String(features.length).padStart(2,'0')}`;
    $('module-title').textContent=feature.name;$('module-intro').textContent=feature.intro;$('module-steps').textContent=feature.steps;
    $('feature-select').value=String(current);$('position').textContent=`${current+1} / ${features.length}`;$('previous').disabled=current===0;$('next').disabled=current===features.length-1;
    featureButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===current)));
    appButtons.forEach((button,i)=>{if(i===current)button.setAttribute('aria-current','page');else button.removeAttribute('aria-current');});
  }
  function select(index){if(index<0||index>=features.length)return;current=index;state.message='';draw();$('screen').scrollTop=0;}
  $('screen').addEventListener('click',event=>{
    const button=event.target.closest('button');if(!button)return;
    if(button.dataset.go){select(features.findIndex(item=>item.id===button.dataset.go));return;}
    if(button.hasAttribute('data-add')){const i=Number(button.dataset.add);state.cart[i]=(state.cart[i]||0)+1;state.message=`Đã thêm ${config.products[i].name} vào giỏ.`;}
    else if(button.hasAttribute('data-qty')){const i=Number(button.dataset.qty);state.cart[i]=Math.max(0,(state.cart[i]||0)+Number(button.dataset.delta));state.message='Đã cập nhật giỏ hàng.';}
    else if(button.hasAttribute('data-order')){const total=Object.entries(state.cart).reduce((sum,[i,q])=>sum+config.products[i].price*q,0);if(total>0){const earned=Math.floor(total/1000*config.purchasePointsPer1000);state.points+=earned;state.orders++;state.cart={};state.message=`Đã tạo đơn mẫu #${state.orders}. Bạn nhận ${earned} điểm.`;}}
    else if(button.hasAttribute('data-visit')){state.visits++;state.points+=config.visitPoints;state.message=`Đã cộng ${config.visitPoints} điểm cho lượt ghé mẫu.`;}
    else if(button.hasAttribute('data-redeem')){const i=Number(button.dataset.redeem),reward=config.rewards[i];if(reward&&state.points>=reward.points){state.points-=reward.points;state.vouchers.push({reward:i,used:false});state.message='Đã thêm ưu đãi vào ví.';}}
    else if(button.hasAttribute('data-use')){const voucher=state.vouchers[Number(button.dataset.use)];if(voucher&&!voucher.used){voucher.used=true;state.message='Đã sử dụng phiếu mẫu.';}}
    else if(button.hasAttribute('data-custom')){const id=button.dataset.custom,page=config.customPages[Number(id.slice(7))];state.customActions[id]=(state.customActions[id]||0)+1;state.message=page.actionFeedback||'Đã ghi nhận thao tác mẫu.';}
    draw();
  });
  $('feature-select').addEventListener('change',e=>select(Number(e.target.value)));
  $('previous').addEventListener('click',()=>select(current-1));$('next').addEventListener('click',()=>select(current+1));
  $('reset').addEventListener('click',()=>{state=initial();current=0;state.message='Đã khôi phục dữ liệu mẫu.';draw();});
  const dialog=$('fullscreen');$('expand').addEventListener('click',()=>{previousFocus=document.activeElement;$('full-slot').append($('demo'));dialog.showModal();$('exit').focus();});
  $('exit').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>{$('preview-slot').append($('demo'));previousFocus?.focus();});
  document.documentElement.style.setProperty('--brand',config.brand.primary);document.documentElement.style.setProperty('--accent',config.brand.accent);
  $('brand-name').textContent=config.brand.name;$('brand-symbol').textContent=config.brand.symbol||'✦';document.title=`Mô phỏng Zalo Mini App · ${config.brand.name}`;
  draw();
})();
