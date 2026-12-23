(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  let sources, current, timer;
  const fieldMap={
    'brand-name':['brand','name'],'brand-symbol':['brand','symbol'],'primary':['brand','primary'],'accent':['brand','accent'],
    'customer-name':['customer','name'],'member-code':['customer','memberCode'],'starting-points':['customer','startingPoints'],
    'visit-points':['visitPoints'],'purchase-points':['purchasePointsPer1000'],
    'hero-eyebrow':['hero','eyebrow'],'hero-title':['hero','title'],'hero-description':['hero','description'],'hero-emoji':['hero','emoji']
  };
  function rows(value,kind){return value.split('\n').map(line=>line.trim()).filter(Boolean).map((line,index)=>{
    const cells=line.split('|').map(cell=>cell.trim());if(cells.length<2||!cells[0])throw Error(`${kind}: dòng ${index+1} cần tên và số.`);
    const number=Number(cells[1]);if(!Number.isFinite(number)||number<0||(kind==='Ưu đãi'&&(!Number.isInteger(number)||number<1)))throw Error(`${kind}: số ở dòng ${index+1} không hợp lệ.`);
    return kind==='Sản phẩm'?{name:cells[0],price:number,emoji:cells[2]||'',description:cells.slice(3).join(' | ')}:{name:cells[0],points:number,emoji:cells[2]||'',description:cells.slice(3).join(' | ')};
  });}
  function getConfig(){const config={brand:{},customer:{},hero:{}};
    for(const [id,path] of Object.entries(fieldMap)){let value=$(id).value.trim();if(['starting-points','visit-points','purchase-points'].includes(id))value=Number(value);if(path.length===1)config[path[0]]=value;else config[path[0]][path[1]]=value;}
    config.products=rows($('products').value,'Sản phẩm');config.rewards=rows($('rewards').value,'Ưu đãi');
    config.modules=[...document.querySelectorAll('[name="module"]:checked')].map(input=>input.value);
    config.customPages=$('custom-pages').value.split('\n').map(line=>line.trim()).filter(Boolean).map((line,index)=>{const cells=line.split('|').map(cell=>cell.trim());if(!cells[0]||!cells[2])throw Error(`Màn hình tùy biến: dòng ${index+1} cần tên và tiêu đề.`);return {name:cells[0],icon:cells[1]||'▦',title:cells[2],description:cells[3]||'',steps:cells[4]||'',actionLabel:cells[5]||'',actionFeedback:cells.slice(6).join(' | ')||''};});
    if(!config.brand.name)throw Error('Cần tên thương hiệu.');if(!config.modules.length&&!config.customPages.length)throw Error('Cần ít nhất một nhóm tính năng hoặc màn hình tùy biến.');
    if(config.modules.includes('products')&&!config.products.length)throw Error('Cần sản phẩm khi bật danh mục.');
    if(config.modules.includes('cart')&&!config.modules.includes('products'))throw Error('Giỏ hàng cần bật Sản phẩm.');
    if(config.modules.includes('rewards')&&!config.rewards.length)throw Error('Cần ưu đãi khi bật đổi điểm.');
    if(config.modules.includes('wallet')&&!config.modules.includes('rewards'))throw Error('Ví ưu đãi cần bật Đổi ưu đãi.');
    for(const id of ['starting-points','visit-points'])if(!Number.isInteger(Number($(id).value))||Number($(id).value)<0)throw Error('Điểm phải là số nguyên không âm.');
    if(!Number.isFinite(config.purchasePointsPer1000)||config.purchasePointsPer1000<0)throw Error('Điểm mua hàng phải không âm.');
    return config;
  }
  function setConfig(config){for(const [id,path] of Object.entries(fieldMap)){$(id).value=path.length===1?config[path[0]]??'':config[path[0]]?.[path[1]]??'';}
    $('products').value=(config.products||[]).map(p=>[p.name,p.price,p.emoji||'',p.description||''].join(' | ')).join('\n');
    $('rewards').value=(config.rewards||[]).map(r=>[r.name,r.points,r.emoji||'',r.description||''].join(' | ')).join('\n');
    document.querySelectorAll('[name="module"]').forEach(input=>{input.checked=(config.modules||[]).includes(input.value);});
    $('custom-pages').value=(config.customPages||[]).map(p=>[p.name,p.icon||'',p.title,p.description||'',p.steps||'',p.actionLabel||'',p.actionFeedback||''].join(' | ')).join('\n');render();}
  function compile(config){const json=JSON.stringify(config).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');return sources.template.replace('/*__STYLE__*/',sources.fontStyle+sources.style).replace('/*__CONFIG__*/',`window.MINI_APP_CONFIG=${json};`).replace('/*__RUNTIME__*/',sources.runtime);}
  function status(message,ok=false){$('status').textContent=message;$('status').classList.toggle('ok',ok);}
  function render(){if(!sources)return;try{current=getConfig();$('frame').srcdoc=compile(current);status('Đã cập nhật',true);}catch(error){status(error.message);}}
  function download(name,content,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);}
  $('editor').addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(render,350);});
  $('editor').addEventListener('submit',event=>event.preventDefault());
  $('download').addEventListener('click',()=>{try{const config=getConfig();download(`${config.brand.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'mini-app'}-demo.html`,compile(config),'text/html;charset=utf-8');status('Đã xuất HTML',true);}catch(error){status(error.message);}});
  $('save-json').addEventListener('click',()=>{try{download('mini-app-data.json',JSON.stringify(getConfig(),null,2),'application/json');status('Đã tải dữ liệu',true);}catch(error){status(error.message);}});
  $('load-json').addEventListener('click',()=>$('file').click());
  $('file').addEventListener('change',async event=>{const file=event.target.files[0];if(!file)return;try{setConfig(JSON.parse(await file.text()));status('Đã nhập dữ liệu',true);}catch(error){status(`JSON không hợp lệ: ${error.message}`);}event.target.value='';});
  const fontNames=[400,700].map(weight=>`../master/assets/fonts/be-vietnam-pro-${weight}-vietnamese.woff2`);
  Promise.all([...['template.html','style.css','runtime.js','sample.json'],...fontNames].map(async name=>{const response=await fetch(name);if(!response.ok)throw Error(`Không tải được ${name}`);return name.endsWith('.json')?response.json():name.endsWith('.woff2')?response.arrayBuffer():response.text();}))
    .then(([template,style,runtime,sample,...fonts])=>{const fontStyle=fonts.map((buffer,i)=>{const bytes=new Uint8Array(buffer);let binary='';for(const byte of bytes)binary+=String.fromCharCode(byte);return `@font-face{font-family:'Be Vietnam Pro';font-style:normal;font-weight:${i?700:400};src:url(data:font/woff2;base64,${btoa(binary)}) format('woff2');font-display:swap}`;}).join('');sources={template,style,runtime,fontStyle};setConfig(sample);})
    .catch(error=>status(`${error.message}. Hãy mở qua Open-Builder.cmd.`));
})();
