'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const {spawn}=require('node:child_process');
const net=require('node:net');
const {featurePackage}=require('./fixtures/feature-package.cjs');
const workspace=require('../proposal-builder/workspace.cjs');
const {migrate}=require('../proposal-builder/migrate-workspace.cjs');
const features=require('../proposal-builder/mini-features.cjs');
const minis=require('../proposal-builder/mini-apps.cjs');
const {createEngine}=require('../mini-app-builder/tools/build.cjs');
const rules=require('../mini-app-builder/tools/feature-store.cjs');
const system = require('./_seed.cjs').installedSystem();

test('Vòng đời tính năng: nhập, duyệt, ghim khách, sửa nội dung, thử nâng cấp và quay lại',async(t)=>{
  const home=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'cnv-feature-test-')));
  t.after(()=>fs.rmSync(home,{recursive:true,force:true}));
  const target=path.join(home,'workspace');migrate(system,target);const root=workspace.open(system,target);
  function install(pack,id) {
    const checked=features.checked(root,{id,files:pack.pack()});
    assert.deepEqual(checked.errors,[]);
    assert.match(features.previewPending(root,checked.token,'index.html'),/doctype html/i);
    return features.save(root,{token:checked.token});
  }
  await t.test('Từ chối gói sai trước khi ghi thư viện',()=>{
    for(const [changes,pattern] of [
      [{engine:{min:'2.0.0',maxExclusive:'3.0.0'}},/lõi/],
      [{requires:['khong-co']},/không có|chưa có/],
      [{requires:['chi-nhanh']},/vòng/],
      [{requires:['products'],requiresVersions:{products:{min:'9.0.0',maxExclusive:'10.0.0'}}},/phiên bản products không tương thích/]
    ]) {
      const result=features.checked(root,{files:featurePackage('1.0.0',changes).pack()});
      assert.ok(result.errors.some((item)=>pattern.test(item)),result.errors.join('\n'));
    }
    const unknown=featurePackage();unknown.files['feature.json']=JSON.stringify({...unknown.manifest,slots:['home.khong-co']});unknown.files['feature.js']=unknown.files['feature.js'].replace('home.shortcut','home.khong-co');
    assert.ok(features.checked(root,{files:unknown.pack()}).errors.some((item)=>/chỗ ghép/.test(item)));
    assert.throws(()=>features.checked(root,{files:[{path:'../feature.js',data:'YQ=='}]}),/không hợp lệ/);
    const looping=featurePackage();looping.files['check.cjs']='module.exports=()=>{while(true){}}';
    assert.ok(features.checked(root,{files:looping.pack()}).errors.some((item)=>/timed out|giới hạn/.test(item)));
    assert.ok(!createEngine(root).listFeatures().includes('chi-nhanh'));
  });
  const first=featurePackage();install(first);
  const client=minis.create(root,{name:'Khách Kiểm Tra Tính Năng'});
  minis.save(root,{...client,features:['products','news','zalo-oa','chi-nhanh']});
  await t.test('Bản Nháp chưa giao được, duyệt đúng phiên bản mới dùng được',()=>{
    assert.throws(()=>minis.toLibrary(root,client),/Nháp/);
    features.approve(root,{id:'chi-nhanh',version:'1.0.0'});
    assert.equal(minis.describe(root,client.slug).features.find((item)=>item.id==='chi-nhanh').approved,true);
    minis.toLibrary(root,client);
  });
  await t.test('Biểu mẫu riêng có kiểm tra và ảnh, không cần sửa danh mục trong source',()=>{
    const content=structuredClone(first.sample);content.title='Cửa hàng riêng của khách';content.branches[0].name='Chi nhánh mới';
    minis.saveData(root,{...client,id:'chi-nhanh',data:content});
    assert.throws(()=>minis.saveData(root,{...client,id:'chi-nhanh',data:{title:'Sai'}}),/khuôn/);
    minis.setDataImage(root,{...client,id:'chi-nhanh',fieldPath:['branches',0,'image'],type:'image/svg+xml',data:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>').toString('base64')});
    const image=minis.describe(root,client.slug).data['chi-nhanh'].branches[0].image;
    assert.ok(image.startsWith('assets/chi-nhanh-'));
    assert.ok(minis.previewFile(root,client.slug,image));
  });
  const oldData=structuredClone(minis.describe(root,client.slug).data['chi-nhanh']);
  const before=minis.previewFile(root,client.slug,'demo.js');
  install(featurePackage('2.0.0'),'chi-nhanh');
  await t.test('Cập nhật thư viện không đổi bản và nội dung của khách đang có',()=>{
    const feature=minis.describe(root,client.slug).features.find((item)=>item.id==='chi-nhanh');
    assert.equal(feature.version,'1.0.0');assert.equal(feature.latestVersion,'2.0.0');
    assert.equal(minis.previewFile(root,client.slug,'demo.js'),before);
    assert.ok(features.checked(root,{id:'chi-nhanh',files:featurePackage('2.0.0').pack()}).errors.some((item)=>/lớn hơn|đã tồn tại/.test(item)));
  });
  await t.test('Thử ghép lỗi không đổi dữ liệu; sửa dữ liệu rồi mới áp dụng',()=>{
    assert.throws(()=>features.change(root,{...client,id:'chi-nhanh',version:'2.0.0'},{apply:false}),(error)=>error.status===422 && error.extra.issues.some((item)=>/Hotline/.test(item)));
    assert.deepEqual(minis.describe(root,client.slug).data['chi-nhanh'],oldData);
    const uploaded=minis.featureAsset(root,{...client,id:'chi-nhanh',type:'image/svg+xml',data:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>').toString('base64')});
    assert.ok(minis.previewFile(root,client.slug,uploaded.path));
    const content={...oldData,branches:oldData.branches.map((item)=>({...item,image:uploaded.path})),hotline:'Hotline riêng'};
    const trial=features.change(root,{...client,id:'chi-nhanh',version:'2.0.0',data:content},{apply:false});
    assert.ok(trial.clicks>0);assert.ok(features.previewPending(root,trial.preview.split('/')[2],'demo.js').includes('Phiên bản 2.0.0'));
    assert.equal(createEngine(root).loadClient(client.slug).featureVersions['chi-nhanh'],'1.0.0');
    features.change(root,{...client,id:'chi-nhanh',version:'2.0.0',data:content,expectedVersion:'1.0.0'});
    assert.equal(createEngine(root).loadClient(client.slug).featureVersions['chi-nhanh'],'2.0.0');
    assert.throws(()=>minis.toLibrary(root,client),/Nháp/);
    features.approve(root,{id:'chi-nhanh',version:'2.0.0'});minis.toLibrary(root,client);
  });
  await t.test('Quay lại khôi phục cả phiên bản và nội dung trước đó',()=>{
    features.change(root,{...client,id:'chi-nhanh'},{rollback:true});
    assert.deepEqual(minis.describe(root,client.slug).data['chi-nhanh'],oldData);
    assert.equal(createEngine(root).loadClient(client.slug).featureVersions['chi-nhanh'],'1.0.0');
    assert.equal(minis.previewFile(root,client.slug,'demo.js'),before);
  });
  await t.test('Khởi động lại sau lần đổi bị ngắt phục hồi dữ liệu và bản ghi phiên bản',()=>{
    const source=createEngine(root).loadClient(client.slug);
    const entries=['features.lock.json','feature-history.json','client.json','data/chi-nhanh.json'].map((name)=>({name,data:fs.readFileSync(path.join(source.folder,name)).toString('base64')}));
    fs.writeFileSync(path.join(source.folder,'feature-change.pending.json'),JSON.stringify({format:1,files:entries}));
    fs.writeFileSync(path.join(source.folder,'data/chi-nhanh.json'),'{bị ngắt');
    fs.writeFileSync(path.join(source.folder,'client.json'),'{bị ngắt');
    features.initialize(root);
    assert.deepEqual(minis.describe(root,client.slug).data['chi-nhanh'],oldData);
    assert.equal(createEngine(root).loadClient(client.slug).featureVersions['chi-nhanh'],'1.0.0');
    assert.ok(!fs.existsSync(path.join(source.folder,'feature-change.pending.json')));
  });
  await t.test('Khách nhân bản giữ bản ghim; khách mới chọn bản mới',()=>{
    const copy=minis.create(root,{name:'Khách Sao Chép',from:client.slug});
    assert.equal(createEngine(root).loadClient(copy.slug).featureVersions['chi-nhanh'],'1.0.0');
    const fresh=minis.create(root,{name:'Khách Mới'});minis.save(root,{...fresh,features:['products','news','zalo-oa','chi-nhanh']});
    assert.equal(createEngine(root).loadClient(fresh.slug).featureVersions['chi-nhanh'],'2.0.0');
    const out=minis.exportedFolder(root,(minis.exportClient(root,client),client));
    assert.ok(!fs.readdirSync(out).some((name)=>/lock|history/.test(name)));
  });
  await t.test('Giao diện dùng các đường dẫn xem bản lưu và API cùng cơ chế chặn trang lạ',async()=>{
    const probe=net.createServer();await new Promise((resolve)=>probe.listen(0,'127.0.0.1',resolve));const port=probe.address().port;await new Promise((resolve)=>probe.close(resolve));
    const child=spawn(process.execPath,[path.join(system,'proposal-builder/server.js')],{env:{...process.env,CNV_WORKSPACE_DIR:target,CNV_BUILDER_PORT:String(port),CNV_BUILDER_NO_OPEN:'1'},stdio:['ignore','pipe','pipe']});
    t.after(()=>child.kill());
    await new Promise((resolve,reject)=>{child.stdout.once('data',resolve);child.stderr.once('data',(text)=>reject(new Error(String(text))));child.once('exit',(code)=>reject(new Error(`Server thoát ${code}`)));});
    const base=`http://127.0.0.1:${port}`;
    const items=await(await fetch(base+'/api/feature-versions?id=chi-nhanh')).json();assert.equal(items.length,2);
    assert.match(await(await fetch(base+'/tinh-nang/chi-nhanh/versions/1.0.0/demo.js')).text(),/Phiên bản 1.0.0/);
    assert.equal((await fetch(base+'/api/feature-approve',{method:'POST',headers:{'Content-Type':'application/json',Origin:'http://evil.test'},body:JSON.stringify({id:'chi-nhanh',version:'2.0.0'})})).status,403);
  });
});

test('Khuôn dữ liệu và giới hạn tương thích từ chối cấu trúc sai',()=>{
  assert.ok(rules.checkSchema({type:'object',properties:JSON.parse('{"__proto__":{"type":"string"}}')}).length);
  assert.ok(rules.validate({type:'integer',title:'Số lượng',minimum:1},0).length);
  assert.ok(rules.validate({type:'string',enum:['a','b']},'c').length);
  assert.equal(rules.inRange('1.2.0',{min:'1.0.0',maxExclusive:'2.0.0'}),true);
  assert.equal(rules.inRange('2.0.0',{min:'1.0.0',maxExclusive:'2.0.0'}),false);
});


test('Chặn xung đột tên với lõi và giữa tính năng',()=>{
  const contract={version:'1.0.0',opens:[],screens:['home'],reservedIds:['core']};
  const item=(id,screens,handles=[])=>({id,manifest:{name:id,version:'1.0.0',screens,handles}});
  assert.ok(rules.graphIssues([item('x',['home'])],contract).some((text)=>/lõi/.test(text)));
  assert.ok(rules.graphIssues([item('x',[],['same']),item('y',[],['same'])],contract).some((text)=>/cùng khai báo/.test(text)));
  assert.ok(rules.graphIssues([item('core',[])],contract).some((text)=>/dành cho lõi/.test(text)));
  assert.ok(rules.graphIssues([{...item('x',[]),css:'.shared-card {}'},{...item('y',[]),css:'.shared-card {}'}],contract).some((text)=>/trùng/.test(text)));
});
