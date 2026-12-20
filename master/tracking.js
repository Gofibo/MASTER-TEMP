/* Public collector configuration only; never embed administrative credentials. */
(() => {
 const c=window.CNV_TRACKING;
 const link=new URLSearchParams(location.search).get('r');
 if(!c?.endpoint||!link||window.parent!==window||!/^([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})$/i.test(link))return;
 const session=crypto.randomUUID(); let seq=0,section=location.hash.slice(1)||document.querySelector('[aria-selected="true"]')?.textContent?.trim()||'Tổng quan',depth=0,last=performance.now(),idle=Date.now(),visible=!document.hidden;
 const device=matchMedia('(pointer:coarse)').matches?'Điện thoại / tablet':'Máy tính';
 function send(kind,seconds=0,target='') {
  const body=JSON.stringify({link,session,seq:seq++,proposal:c.proposal,section,kind,seconds,depth,target,device});
  fetch(c.endpoint+'/events',{method:'POST',body,headers:{'Content-Type':'text/plain'},keepalive:true}).catch(()=>{});
 }
 function flush(){const now=performance.now(),seconds=visible&&Date.now()-idle<60000?Math.min(20,Math.round((now-last)/1000)):0;last=now;if(seconds)send('pulse',seconds);}
 ['pointerdown','pointermove','keydown','touchstart'].forEach(type=>addEventListener(type,()=>{idle=Date.now();},{passive:true}));
 addEventListener('cnv:tracking-section',event=>{flush();section=event.detail.label;depth=0;send('pulse');});
 addEventListener('scroll',()=>{idle=Date.now();const max=document.documentElement.scrollHeight-innerHeight;depth=Math.max(depth,max>0?Math.round(scrollY/max*100):100);},{passive:true});
 addEventListener('hashchange',()=>{flush();section=location.hash.slice(1)||'overview';depth=0;});
 addEventListener('message',event=>{
  const frames=[...document.querySelectorAll('iframe')];if(!frames.some(f=>f.contentWindow===event.source && f.getClientRects().length>0)||event.data?.type!=='cnv:tracking')return;
  idle=Date.now();depth=Math.max(depth,Math.min(100,Number(event.data.depth)||0));
  if(event.data.action==='click')send('click',0,String(event.data.target||'').slice(0,160));
 });
 addEventListener('visibilitychange',()=>{flush();visible=!document.hidden;last=performance.now();if(visible)idle=Date.now();});
 addEventListener('pagehide',flush);setInterval(flush,15000);send('open');
 const note=document.createElement('p');note.textContent='Trang này ghi nhận lượt mở và tương tác để cải thiện đề xuất. Không xác minh danh tính người xem.';note.style.cssText='margin:0;padding:8px 16px;background:#f5f6fa;color:#586174;font:12px system-ui;text-align:center';document.body.append(note);
})();
