'use strict';
// Gói giả định, không có dữ liệu khách thật; dùng cho kiểm thử vòng đời và giao diện nhập.
function featurePackage(version='1.0.0', overrides={}) {
  const dataSchema={type:'object',title:'Nội dung chi nhánh',required:['title','branches'],properties:{
    title:{type:'string',title:'Tiêu đề',minLength:1,maxLength:120},
    branches:{type:'array',title:'Chi nhánh',minItems:1,maxItems:20,items:{type:'object',required:['id','name','address'],properties:{id:{type:'string',title:'Mã',minLength:1},name:{type:'string',title:'Tên chi nhánh',minLength:1},address:{type:'string',title:'Địa chỉ',format:'textarea'},image:{type:'string',title:'Ảnh',format:'image'}}}}
  }};
  const sample={title:'Hệ thống cửa hàng mẫu',branches:[{id:'mau-1',name:'Chi nhánh Mẫu',address:'Địa chỉ minh họa',image:''}]};
  if(version!=='1.0.0') {dataSchema.required.push('hotline');dataSchema.properties.hotline={type:'string',title:'Hotline chi nhánh',minLength:1};sample.hotline='Thông tin mẫu';}
  const manifest={id:'chi-nhanh',name:'Chi nhánh',icon:'pin',version,status:'approved',engine:{min:'1.0.0',maxExclusive:'2.0.0'},requires:[],uses:[],replaces:null,options:{},screens:['chi-nhanh'],slots:['home.shortcut'],handles:[],listens:[],provides:[],opens:[],emits:[],words:['Chi nhánh'],dataSchema,
    panel:{intro:'Danh sách chi nhánh của {brand}.',purpose:'Giới thiệu địa chỉ cửa hàng.',steps:'Mở mục Chi nhánh trên Trang chủ.',subs:[]},...overrides};
  const js=`const {esc,act}=SAB.ui;
SAB.feature('chi-nhanh',{
 initial:()=>({}),
 slots:{'home.shortcut':()=>({icon:'pin',label:'Chi nhánh',action:'chi-nhanh:open',order:40})},
 screens:{'chi-nhanh':()=>({title:SAB.data('chi-nhanh').title,body:'<p>Phiên bản ${version}</p>'+SAB.data('chi-nhanh').branches.map(item=>'<article class="cn-card"><h3>'+esc(item.name)+'</h3><p>'+esc(item.address)+'</p></article>').join('')})},
 actions:{open:()=>SAB.root('chi-nhanh')}
});`;
  const files={'feature.json':JSON.stringify(manifest,null,2),'feature.js':js,'feature.css':'.cn-card { padding: 12px; border-bottom: 1px solid var(--line); }','sample.json':JSON.stringify(sample,null,2)};
  return {manifest,sample,files,pack:()=>Object.entries(files).map(([name,value])=>({path:name,data:Buffer.from(value).toString('base64')}))};
}
module.exports={featurePackage};
