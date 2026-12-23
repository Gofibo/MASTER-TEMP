from pathlib import Path
import base64
import json

root = Path(__file__).parent
page = root / 'S06Crm-cdp.html'
html = page.read_text()
assets = [
    ('fulfillment-marketing', 'Lead Forms đa nguồn', 'CDP chuyển khách cần tư vấn → Work tiếp nhận lead và giao người phụ trách.'),
    ('sales-crm', 'Deal và pipeline bán hàng', 'Work ghi nhận kết quả bán → CDP nhận dữ liệu qua luồng tích hợp đã cấu hình.'),
    ('inbox-support', 'Hộp thư đa kênh và AI Agent', 'CDP kích hoạt chăm sóc → Work tiếp nhận phản hồi và xử lý yêu cầu.'),
    ('reports', 'Báo cáo Sales Performance', 'Kết hợp nhóm khách CDP với kết quả CRM để phân tích; cần cấu hình dữ liệu.'),
]
items = []
for slug, title, flow in assets:
    image = 'data:image/png;base64,' + base64.b64encode((root / 'assets' / (slug + '.png')).read_bytes()).decode()
    items.append(dict(image=image, title=title, flow=flow, url='https://cnvwork.com/products/' + slug))

css = '''
.layout{grid-template-columns:minmax(0,3.7fr) minmax(0,6.3fr);gap:36px}
.screen{padding:18px;min-height:0}.shot-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 14px;font-size:14px;font-weight:700}.shot{display:block;width:100%;padding:0;border:1px solid #dce1ed;background:#172542;border-radius:10px;overflow:hidden;cursor:zoom-in}.shot img{display:block;width:100%;height:auto}.shot-caption{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:10px;color:#64748b;margin-top:10px}.shot-caption a{white-space:nowrap}.cdp-flow{margin-top:18px;padding:14px 16px;border:1px solid #e4defb;border-radius:10px;background:#f2effe;color:#4e458b;font-size:12px}.zoom{border:0;padding:0;width:min(1320px,96vw);max-width:96vw;background:#fff;border-radius:14px;box-shadow:0 20px 80px #0005;color:#17192D}.zoom::backdrop{background:#12172dcc;backdrop-filter:blur(5px)}.zoom-top{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:14px 18px;font-size:13px}.zoom-close{border:1px solid #e5e7eb;background:#f5f6fa;border-radius:8px;padding:6px 12px}.zoom-scroll{overflow:auto}.zoom img{display:block;width:100%;height:auto}.zoom-foot{font-size:11px;color:#475569;padding:12px 18px}.image-note{font-size:11px;color:#64748b;margin:14px 0 0}@media(max-width:800px){.layout{grid-template-columns:1fr;gap:26px}.screen{padding:12px}.shot-head{font-size:12px;align-items:flex-start}.shot-caption{align-items:flex-start}.zoom img{width:1100px;max-width:none}.zoom-foot{font-size:10px}.cdp-flow{font-size:11px}}
'''
html = html.replace('</style>', css + '\n</style>')
html = html.replace('<div class="chrome"><i class="dot"></i><i class="dot"></i><i class="dot"></i><span>CNV WORK · MINH HỌA NGHIỆP VỤ</span></div>', '<div class="chrome"><i class="dot"></i><i class="dot"></i><i class="dot"></i><span>MINH HỌA TỪ WEBSITE CNV WORK</span></div>')
html = html.replace('Ví dụ mô phỏng, chưa xác nhận phạm vi triển khai.', 'Ảnh từ website CNV Work. Luồng phối hợp CDP là đề xuất.')
html = html.replace('Dữ liệu và giao diện minh họa.', 'Hình: khung HTML/CSS minh họa công khai trên website CNV Work; dữ liệu mẫu của website.')
html = html.replace('<script>\nconst groups=', '<dialog class="zoom" id="image-zoom" aria-labelledby="zoom-title"><div class="zoom-top"><strong id="zoom-title"></strong><button class="zoom-close" type="button">Đóng ✕</button></div><div class="zoom-scroll"><img id="zoom-img" alt=""></div><div class="zoom-foot">Khung minh họa từ website CNV Work · Trên điện thoại, vuốt ngang để xem đầy đủ.</div></dialog>\n<script>\nconst groups=')
insert = '''
const shots=SHOT_DATA;
groups.forEach((g,i)=>{const s=shots[i];g.screen=`<div class="shot-head"><span>${s.title}</span><span class="badge">${g.name}</span></div><button class="shot" type="button" data-zoom="${i}" aria-label="Phóng to ${s.title}"><img src="${s.image}" alt="${s.title} — khung minh họa công khai từ website CNV Work" width="1100" height="520"></button><div class="shot-caption"><span>Bấm ảnh để phóng to · Dữ liệu mẫu của website</span><a href="${s.url}" target="_blank" rel="noopener">Xem nguồn ↗</a></div><div class="cdp-flow"><strong>Phối hợp CDP · Đề xuất</strong><br>${s.flow}</div>`});
const zoom=document.querySelector('#image-zoom');
document.querySelector('#screen').addEventListener('click',e=>{const b=e.target.closest('[data-zoom]');if(!b)return;const s=shots[+b.dataset.zoom];document.querySelector('#zoom-title').textContent=s.title;document.querySelector('#zoom-img').src=s.image;document.querySelector('#zoom-img').alt=s.title;zoom.showModal()});
document.querySelector('.zoom-close').addEventListener('click',()=>zoom.close());
zoom.addEventListener('click',e=>{if(e.target===zoom){const r=zoom.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)zoom.close()}});
'''.replace('SHOT_DATA', json.dumps(items, ensure_ascii=False))
html = html.replace("const tabs=document.querySelector('.tabs');", insert + "\nconst tabs=document.querySelector('.tabs');")
page.write_text(html)
(root / 'assets' / 'sources.json').write_text(json.dumps([dict(file=slug+'.png', source='https://cnvwork.com/products/'+slug, captured='2026-12-15', kind='Website HTML/CSS illustration captured at 1100×520') for slug, _, _ in assets], ensure_ascii=False, indent=2))
print('Updated', page, '—', page.stat().st_size, 'bytes; four embedded images')
