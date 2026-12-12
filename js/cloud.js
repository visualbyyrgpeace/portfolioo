/* Kết nối Supabase: đọc công khai, đăng nhập và lưu chỉ dành cho admin */
const CLOUD=!!(typeof SUPABASE_URL!=='undefined'&&SUPABASE_URL&&SUPABASE_ANON_KEY&&window.supabase);
const sb=CLOUD?window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;
const SLUG='main',BUCKET='portfolio';
async function cloudLoad(){
const {data,error}=await sb.from('projects').select('data').eq('slug',SLUG).maybeSingle();
if(error)throw error;
return data?data.data:null;
}
async function isAdmin(){
const {data:{session}}=await sb.auth.getSession();
return !!session&&(!ADMIN_EMAIL||session.user.email===ADMIN_EMAIL);
}
function loginDialog(){return new Promise(res=>{
const f=$('#mf');f.className='';
f.innerHTML='<h4>Đăng nhập quản trị</h4><label>Email</label><input name="e" type="email" required autocomplete="username"><label>Mật khẩu</label><input name="p" type="password" required autocomplete="current-password"><p id="le" style="color:#c00;font-size:13px;min-height:18px;margin:10px 0 0"></p><div class="r"><button type="button" id="lx">Chỉ xem</button><button class="ok">Đăng nhập</button></div>';
$('#md').classList.add('on');
$('#lx').onclick=()=>{$('#md').classList.remove('on');res(false)};
f.onsubmit=async e=>{
e.preventDefault();const fd=new FormData(f);
try{
const {error}=await sb.auth.signInWithPassword({email:String(fd.get('e')||'').trim(),password:fd.get('p')});
if(error){$('#le').textContent='Supabase: '+(error.message||'Không thể đăng nhập.');return}
if(!(await isAdmin())){await sb.auth.signOut();$('#le').textContent='Tài khoản này không có quyền chỉnh sửa';return}
$('#md').classList.remove('on');res(true);
}catch(err){$('#le').textContent='Lỗi kết nối: '+(err.message||String(err));}
};
})}
async function uploadImg(src){
if(!src.startsWith('data:'))return src;
const blob=await (await fetch(src)).blob();
const path='img/'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7)+'.jpg';
const {error}=await sb.storage.from(BUCKET).upload(path,blob,{contentType:'image/jpeg'});
if(error)throw error;
return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}
async function cloudSave(){
note('Đang lưu...');
const d=JSON.parse(JSON.stringify(S));
try{
for(const b of d.blocks){
if(b.t==='img')b.src=await uploadImg(b.src);
if(b.t==='grid')b.srcs=await Promise.all(b.srcs.map(uploadImg));
}
d.blocks=d.blocks.filter(b=>b.t!=='file');
const {error}=await sb.from('projects').upsert({slug:SLUG,data:d,updated_at:new Date().toISOString()});
if(error)throw error;
S=d;render();dirty=false;
note('Đã lưu. Người xem sẽ thấy bản mới');
}catch(e){note('Lưu lỗi: '+(e.message||e))}
}
