'use strict';
// Quản lý gói rời và biểu mẫu dữ liệu; dùng lại khung/thành phần của Builder.
function featureErrors(title, issues) {
  const text = `${title}\n${issues.map((item,index)=>`${index+1}. ${item}`).join('\n')}`;
  return h('div',{class:'errors',role:'alert'},h('strong',{},title),h('ol',{},issues.map((item)=>h('li',{},item))),
    button('Chép lỗi để gửi lại AI',attempt(async()=>{await navigator.clipboard.writeText(text);toast('Đã chép danh sách lỗi.');}),'btn btn--small'));
}
function formatFeatureStarter(starter) {
  const parts = [];
  if (starter?.guide) parts.push(String(starter.guide).trim());
  const files = Array.isArray(starter?.files) ? starter.files : [];
  if (files.length) {
    parts.push('--- KHUNG MẪU TÍNH NĂNG CHUẨN ---');
    for (const file of files) {
      parts.push(`=== ${file.path} ===\n${file.content || ''}`);
    }
  }
  return parts.join('\n\n');
}
const copyFeatureStarter = attempt(async () => {
  const starter = await api('feature-starter');
  const text = formatFeatureStarter(starter);
  if (!text) throw new Error('Chưa lấy được khung mẫu tính năng.');
  if (typeof copyPlainText === 'function') await copyPlainText(text);
  else await navigator.clipboard.writeText(text);
  toast('Đã chép hướng dẫn + khung mẫu 4 file (feature.json, screen.js, data.sample.json, styles.css) cho AI!');
});
function openFeatureImport(feature) {
  const dialog=$('import'), body=h('div',{class:'import'}), result=h('div',{class:'form'});
  const view=deviceView('Xem thử tính năng');
  const input=h('input',{type:'file',webkitdirectory:true,multiple:true,'aria-label':'Chọn thư mục tính năng',onchange:attempt(async()=>{
    const files=[...input.files].filter((file)=>!file.webkitRelativePath.split('/').some((name)=>name.startsWith('.')));
    input.value='';result.replaceChildren(h('p',{},'Đang kiểm tra gói và ghép thử…'));
    const checked=await api('feature-check',{id:feature?.id,files:await Promise.all(files.map(async(file)=>({path:file.webkitRelativePath.split('/').slice(1).join('/') || file.name,data:file.size?await readBase64(file):''})))});
    if(checked.errors.length) {result.replaceChildren(featureErrors('Gói cần sửa trước khi nhập',checked.errors));return;}
    const manifest=checked.manifest;
    result.replaceChildren(h('p',{class:'tagline'},badge('Kiểm tra đạt','ok'),`${manifest.id} · ${manifest.version}`),h('h3',{},manifest.name),
      h('p',{},'Xem thử trên máy tính và điện thoại. Khi lưu, bản mới ở trạng thái Nháp; các khách đang dùng bản cũ giữ nguyên.'),
      button('Lưu bản Nháp',attempt(async()=>{
        const saved=await api('feature-import',{token:checked.token});dialog.close();await refresh();
        Object.assign(filter,{shelf:'feature',kind:'',tag:'',text:''});$('search').value='';renderLibrary();toast(`Đã nhập ${saved.id} · ${saved.version}. Xem và duyệt trước khi giao khách.`);
      }),'btn btn--main'));
    view.show(checked.preview);
  })});
  const starterBox=h('div',{class:'starter-box'},
    h('strong',{},'Tạo tính năng mới cùng AI (không cần biết code)'),
    h('small',{class:'muted'},'Gồm khung mẫu chuẩn 4 file (feature.json, screen.js, data.sample.json, styles.css) và hướng dẫn đồng bộ màu/font (--brand, --bg, --radius, --font).'),
    button('Chép hướng dẫn & khung mẫu cho AI',copyFeatureStarter,'btn btn--small'));
  const side=h('div',{class:'import__side'},h('p',{},'Chọn thư mục gói tính năng AI đã giao. Builder kiểm tra dữ liệu, chỗ ghép, phụ thuộc và các nút bấm.'),
    h('label',{class:'pick'},h('span',{},feature?'Chọn bản cập nhật':'Chọn thư mục tính năng'),h('small',{},'Giữ nguyên mã khi cập nhật, tăng số phiên bản.'),input),
    starterBox,
    result);
  body.append(side,view.element);
  openSheet(dialog,feature?`Cập nhật ${feature.name}`:'Nhập tính năng Mini App',body);
}
const approveFeature=attempt(async(feature)=>{
  await api('feature-approve',{id:feature.id,version:feature.version});await refresh();renderLibrary();if($('feature-versions').open) await showFeatureVersions(feature);toast(`Đã duyệt ${feature.name} · ${feature.version}.`);
});
const showFeatureVersions=attempt(async(feature)=>{
  const items=await api(`feature-versions?id=${encodeURIComponent(feature.id)}`);
  openSheet($('feature-versions'),`Các phiên bản · ${feature.name}`,h('div',{class:'sheet__scroll'},h('p',{},'Khách chọn nâng cấp trong phần thiết lập Mini App. Đổi thư viện không tự thay bản của khách.'),
    ...items.map((item)=>h('div',{class:'content-row'},h('strong',{},`${item.version} · ${item.approved?'Đã duyệt':'Nháp'}`),h('div',{class:'card__actions'},
      button('Xem trước',()=>openFeatureViewer({...feature,version:item.version}),'btn btn--small'),
      !item.approved && button('Duyệt bản này',()=>approveFeature({...feature,version:item.version}),'btn btn--small'))))));
});
function schemaDefault(rule) {
  if(rule.default!==undefined) return structuredClone(rule.default);
  if(rule.enum?.length) return rule.enum[0];
  if(rule.type==='object') return Object.fromEntries(Object.entries(rule.properties).map(([key,field])=>[key,key==='id'?newId('muc'):schemaDefault(field)]));
  if(rule.type==='array') return [];
  if(rule.nullable) return null;
  return rule.type==='boolean'?false:rule.type==='number'||rule.type==='integer'?(rule.minimum ?? 0):'';
}
// This renderer is also used for data fixes before upgrading, without saving a draft to the customer.
function schemaForm(schema,value,onchange,{image}={}) {
  let data=structuredClone(value ?? schemaDefault(schema));
  const container=h('div',{class:'content-block'});
  function set(parts,value,redraw=false) {
    if(!parts.length) data=value;
    else {let at=data;for(const key of parts.slice(0,-1)) at=at[key];at[parts.at(-1)]=value;}
    onchange(structuredClone(data)); if(redraw) draw();
  }
  function field(rule,current,parts,label) {
    if(rule.type==='object') {
      if(!current || typeof current!=='object') {current=schemaDefault(rule);set(parts,current);}
      return h('fieldset',{class:'schema-group'},h('legend',{},label || rule.title || 'Nội dung'),...Object.entries(rule.properties).map(([key,child])=>field(child,current[key], [...parts,key],child.title || key)));
    }
    if(rule.type==='array') {
      const values=Array.isArray(current)?current:[];
      return h('fieldset',{class:'schema-group'},h('legend',{},label),...values.map((item,index)=>h('div',{class:'content-row'},field(rule.items,item,[...parts,index],`${label} ${index+1}`),
        button('Xóa mục',()=>set(parts,values.filter((_,at)=>at!==index),true),'link'))),
        button(`Thêm mục · ${label}`,()=>set(parts,[...values,schemaDefault(rule.items)],true),'btn btn--small',{disabled:values.length>=(rule.maxItems ?? 500)}));
    }
    if(rule.format==='image' && image) {
      return h('div',{class:'field'},label,current && h('img',{class:'schema-image',src:`/mini/${mini.slug}/${current}`,alt:label}),
        h('label',{class:'pick'},h('span',{},'Chọn ảnh'),h('input',{type:'file',accept:'image/png,image/jpeg,image/webp,image/svg+xml','aria-label':`Chọn ${label}`,onchange:attempt(async(event)=>{
          const file=event.target.files[0];if(file) {const saved=await image(parts,{type:file.type,data:await readBase64(file)});if(saved?.path!==undefined) set(parts,saved.path,true);}
        })})),current && button('Bỏ ảnh',attempt(async()=>{const saved=await image(parts,{data:null});if(saved?.path!==undefined) set(parts,saved.path,true); }),'link'));
    }
    if(rule.enum) return h('label',{class:'field'},label,h('select',{onchange:(event)=>set(parts,rule.enum[Number(event.target.value)])},rule.enum.map((item,index)=>h('option',{value:index,selected:item===current},String(item)))));
    if(rule.type==='boolean') return h('label',{class:'check check--wide'},h('input',{type:'checkbox',checked:current,onchange:(event)=>set(parts,event.target.checked)}),label);
    const numeric=['number','integer'].includes(rule.type),type=numeric?'number':['date','time'].includes(rule.format)?rule.format:'text';
    return h('label',{class:'field'},label,h(rule.format==='textarea'?'textarea':'input',{type,value:current ?? '',min:rule.minimum,max:rule.maximum,step:rule.type==='integer'?1:'any',maxLength:rule.maxLength ?? 10000,
      oninput:(event)=>set(parts,numeric?(event.target.value===''?null:Number(event.target.value)):event.target.value)}),rule.description && h('small',{},rule.description));
  }
  function draw() {container.replaceChildren(field(schema,data,[],schema.title || 'Nội dung'));}
  draw();return container;
}
function genericFeatureEditor(id) {
  const feature=featureOf(id);
  return schemaForm(feature.dataSchema,mini.data[id],(next)=>dataChange(id,next),{image:attempt(async(fieldPath,payload)=>{
    await miniReady();await api('mini-data-image',{slug:mini.slug,id,fieldPath,...payload});await miniReload();
  })});
}
const changeFeatureVersion=attempt(async(feature)=>{
  await miniReady();
  const versions=await api(`feature-versions?id=${encodeURIComponent(feature.id)}`);
  const dialog=$('feature-version'), form=h('div',{class:'form'}), errors=h('div'), preview=deviceView('Ghép thử với khách hiện tại');
  let version=feature.latestVersion!==feature.version?feature.latestVersion:versions.find((item)=>item.version!==feature.version)?.version;
  if(!version) {toast('Chưa có phiên bản khác.');return;}
  let data=structuredClone(mini.data[feature.id]);
  const apply=button('Dùng bản này cho khách',attempt(async()=>{
    await api('mini-feature-version',{slug:mini.slug,id:feature.id,version,data,expectedVersion:feature.version});
    dialog.close();await miniReload();toast('Đã đổi phiên bản. Bản trước và dữ liệu cũ được giữ để quay lại.');
  }),'btn btn--main',{disabled:true});
  function draw() {
    apply.disabled=true;errors.replaceChildren();
    const schema=versions.find((item)=>item.version===version)?.dataSchema;
    form.replaceChildren(h('label',{class:'field'},'Chọn phiên bản',h('select',{value:version,'aria-label':'Phiên bản tính năng',onchange:(event)=>{version=event.target.value;draw();}},versions.filter((item)=>item.version!==feature.version).map((item)=>h('option',{value:item.version,selected:item.version===version},`${item.version} · ${item.approved?'Đã duyệt':'Nháp'}`)))),
      h('p',{},`Khách đang dùng ${feature.version}. Kiểm tra ghép thử trước khi áp dụng. Nội dung sửa ở đây chỉ lưu khi bấm Dùng bản này cho khách.`),
      schema && schemaForm(schema,data,(next)=>{data=next;apply.disabled=true;},{image:async(parts,payload)=>payload.data===null?{path:''}:api('mini-feature-asset',{slug:mini.slug,id:feature.id,...payload})}));
  }
  const check=button('Kiểm tra và xem thử',attempt(async()=>{
    try {
      const result=await api('mini-feature-check',{slug:mini.slug,id:feature.id,version,data,expectedVersion:feature.version});
      errors.replaceChildren(h('p',{class:'tagline'},badge('Ghép thử đạt','ok'),`Đã thử ${result.clicks} lượt bấm.`));apply.disabled=false;preview.show(result.preview);
    } catch(error) {apply.disabled=true;errors.replaceChildren(featureErrors('Chưa ghép được bản này',error.data?.issues || [error.message]));}
  }),'btn');
  const side=h('div',{class:'import__side'},form,errors,h('div',{class:'card__actions'},check,apply));
  draw();openSheet(dialog,`${feature.name} · Phiên bản cho ${mini.client.brand.name}`,h('div',{class:'import'},side,preview.element));
});
const rollbackFeature=attempt(async(feature)=>{
  await miniReady();
  if(!await ask('Quay lại bản trước?',`Khôi phục phiên bản và nội dung ${feature.name} trước lần đổi gần nhất của khách này.`,'Quay lại'))return;
  try {await api('mini-feature-rollback',{slug:mini.slug,id:feature.id});await miniReload();toast('Đã khôi phục bản trước và dữ liệu đi kèm.');}
  catch(error) {openSheet($('details'),'Chưa quay lại được',featureErrors('Các tính năng hiện tại chưa khớp',error.data?.issues || [error.message]));}
});
