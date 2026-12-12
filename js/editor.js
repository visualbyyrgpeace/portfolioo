/* Bảng thêm nội dung, kiểu dáng, cài đặt, nút tùy chỉnh */
function push(b){S.blocks.push(b);save();render();window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'})}
const emb={embed:['Nhúng nội dung','Dán liên kết hoặc mã iframe'],lr:['Lightroom','Dán liên kết album Lightroom'],proto:['Nguyên mẫu','Dán liên kết Figma hoặc nguyên mẫu'],'3d':['Mô hình 3D','Dán liên kết Sketchfab']};
$('#add').onclick=async e=>{const t=e.target.closest('button')?.dataset.t;if(!t)return;
if(t==='img'){const fs=await pickFiles('image/*',true);for(const f of fs)push({t:'img',src:await toImg(f)})}
else if(t==='grid'){const fs=await pickFiles('image/*',true);if(fs.length){const s=[];for(const f of fs)s.push(await toImg(f));push({t:'grid',srcs:s})}}
else if(t==='text')push({t:'text',v:''});
else if(t==='media')ask('Video hoặc âm thanh',[{n:'u',l:'Dán liên kết YouTube/Vimeo (hoặc để trống để chọn tệp)',p:'https://'}],async d=>{
if(d.u.trim()){const u=embedUrl(d.u);u?push({t:'embed',src:u}):note('Liên kết không hợp lệ')}
else{const f=(await pickFiles('video/*,audio/*'))[0];if(!f)return;if(f.size>3e6)note('Tệp lớn, sẽ không được lưu sau khi tải lại trang');push({t:'file',src:URL.createObjectURL(f),mime:f.type})}});
else ask(emb[t][0],[{n:'u',l:emb[t][1],p:'https://'}],d=>{const u=embedUrl(d.u);u?push({t:'embed',src:u}):note('Liên kết không hợp lệ')})};
$('#bStyle').onclick=()=>{
const f=$('#mf'),bk={bg:S.bg,gap:S.gap,w:S.w};f.className='wide';
f.innerHTML='<h4>Kiểu dáng dự án</h4><div class="sp"><div class="row"><b>Màu nền</b><div class="cl"><input type="color" id="sc" value="'+S.bg+'"><span>hoặc</span><div class="hx"><i>#</i><input id="sh" maxlength="6" value="'+S.bg.slice(1).toUpperCase()+'"></div></div></div><div class="row"><b>Khoảng cách nội dung</b><div class="sl"><input type="range" id="sg" min="0" max="120" value="'+S.gap+'"><input type="number" id="sn" min="0" max="120" value="'+S.gap+'"><span>px</span></div></div><div class="row"><b>Chiều rộng trang</b><div class="sl"><input type="range" id="sw" min="600" max="1200" step="20" value="'+S.w+'"><input type="number" id="swn" min="600" max="1200" value="'+S.w+'"><span>px</span></div></div></div><div class="r2"><button class="ok">Lưu</button><button type="button" id="mx">Hủy</button></div>';
const ap=()=>{const r=document.documentElement.style;r.setProperty('--canvas',S.bg);r.setProperty('--cfg',lum(S.bg)<.5?'#fff':'#111');r.setProperty('--gap',S.gap+'px');r.setProperty('--w',S.w+'px')};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,+v||0));
$('#sc').oninput=e=>{S.bg=e.target.value;$('#sh').value=S.bg.slice(1).toUpperCase();ap()};
$('#sh').oninput=e=>{if(/^[0-9a-f]{6}$/i.test(e.target.value)){S.bg='#'+e.target.value.toLowerCase();$('#sc').value=S.bg;ap()}};
$('#sg').oninput=e=>{S.gap=+e.target.value;$('#sn').value=S.gap;ap()};
$('#sn').oninput=e=>{S.gap=clamp(e.target.value,0,120);$('#sg').value=S.gap;ap()};
$('#sw').oninput=e=>{S.w=+e.target.value;$('#swn').value=S.w;ap()};
$('#swn').onchange=e=>{S.w=clamp(e.target.value,600,1200);e.target.value=S.w;$('#sw').value=S.w;ap()};
$('#mx').onclick=()=>{Object.assign(S,bk);ap();$('#md').classList.remove('on')};
f.onsubmit=e=>{e.preventDefault();save();render();$('#md').classList.remove('on')};
$('#md').classList.add('on')};
$('#bSet').onclick=()=>ask('Cài đặt dự án',[{n:'title',l:'Tên dự án',v:S.title},{n:'sub',l:'Dòng mô tả dưới tên',v:S.sub}],d=>{S.title=d.title;S.sub=d.sub;save();render()});
$('#bCta').onclick=()=>ask('Nút tùy chỉnh',[{n:'text',l:'Chữ trên nút',v:S.cta?.text||'Liên hệ tôi'},{n:'url',l:'Liên kết',v:S.cta?.url||'mailto:',p:'https://'}],d=>{S.cta=d.text.trim()?{text:d.text,url:d.url}:null;save();render()});
$('#ttl').oninput=e=>{S.title=e.target.textContent;save()};
$('#sub').oninput=e=>{S.sub=e.target.textContent;save()};
$('#bPv').onclick=()=>{const p=document.body.classList.toggle('pv');$('#bPv').innerHTML=icon(p?'edit':'eye')+'<span>'+(p?'Chỉnh sửa':'Xem trước')+'</span>';$('#bPv').title=p?'Chỉnh sửa':'Xem trước';document.querySelectorAll('[contenteditable]').forEach(x=>x.contentEditable=!p)};
$('#bTh').onclick=()=>{const r=document.documentElement;const d=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;r.dataset.theme=d?'light':'dark'};
