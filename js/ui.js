/* Hộp thoại và vẽ các khối lên trang */
function ask(title,fields,ok){const f=$('#mf');f.className='';f.innerHTML='<h4>'+title+'</h4>'+fields.map(x=>'<label>'+x.l+'</label>'+(x.opts?'<select name="'+x.n+'">'+x.opts.map(o=>'<option value="'+o[0]+'"'+(o[0]==x.v?' selected':'')+'>'+o[1]+'</option>').join('')+'</select>':'<input name="'+x.n+'" value="'+(x.v||'').replace(/"/g,'&quot;')+'" placeholder="'+(x.p||'')+'">')).join('')+'<div class="r"><button type="button" id="mx">Hủy</button><button class="ok">Xong</button></div>';
$('#md').classList.add('on');$('#mx').onclick=()=>$('#md').classList.remove('on');
f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(f));$('#md').classList.remove('on');ok(d)}}
function render(){
const r=document.documentElement.style;r.setProperty('--canvas',S.bg);r.setProperty('--cfg',lum(S.bg)<.5?'#fff':'#111');r.setProperty('--gap',S.gap+'px');r.setProperty('--w',S.w+'px');
$('#ttl').textContent=S.title;$('#sub').textContent=S.sub;
const B=$('#blocks');B.innerHTML='';
if(!S.blocks.length)B.innerHTML='<div class="empty">Chọn một mục ở thanh công cụ để thêm hình ảnh, văn bản hoặc video. Các khối sẽ xếp từ trên xuống dưới.</div>';
S.blocks.forEach((b,i)=>{const d=document.createElement('div');d.className='blk';let h='';
if(b.t==='img')h='<img src="'+b.src+'" alt="">';
if(b.t==='grid')h='<div class="gridimg">'+b.srcs.map(s=>'<img src="'+s+'" alt="">').join('')+'</div>';
if(b.t==='text')h='<div class="txt'+(b.h?' h':'')+'" contenteditable="'+(EDIT?'true':'false')+'" data-ph="Nhập văn bản..." spellcheck="false"></div>';
if(b.t==='file')h=b.mime.startsWith('audio')?'<audio controls src="'+b.src+'"></audio>':'<video controls playsinline src="'+b.src+'"></video>';
if(b.t==='embed')h='<iframe src="'+b.src+'" allowfullscreen loading="lazy" allow="fullscreen; autoplay; xr-spatial-tracking"></iframe>';
d.innerHTML=h+'<div class="tb">'+(b.t==='text'?'<button data-a="h" title="Tiêu đề" aria-label="Tiêu đề">'+icon('heading')+'</button>':'')+'<button data-a="u" title="Chuyển lên" aria-label="Chuyển lên">'+icon('up')+'</button><button data-a="d" title="Chuyển xuống" aria-label="Chuyển xuống">'+icon('down')+'</button><button data-a="x" title="Xóa" aria-label="Xóa">'+icon('trash')+'</button></div>';
if(b.t==='text'){const t=d.querySelector('.txt');t.textContent=b.v||'';t.oninput=()=>{b.v=t.textContent;save()}}
d.querySelector('.tb').onclick=e=>{const a=e.target.closest('button')?.dataset.a;if(!a)return;
if(a==='x')S.blocks.splice(i,1);
if(a==='u'&&i>0)[S.blocks[i-1],S.blocks[i]]=[S.blocks[i],S.blocks[i-1]];
if(a==='d'&&i<S.blocks.length-1)[S.blocks[i+1],S.blocks[i]]=[S.blocks[i],S.blocks[i+1]];
if(a==='h')b.h=!b.h;save();render()};
B.appendChild(d)});
$('#ctaBox').innerHTML=S.cta?'<a href="'+S.cta.url+'" target="_blank" rel="noopener">'+S.cta.text.replace(/</g,'&lt;')+'</a>':'';
}
