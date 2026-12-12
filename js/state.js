/* Trạng thái dự án và dữ liệu */
const $=s=>document.querySelector(s);
const DEFAULT={blocks:[],title:'Tên dự án của bạn',sub:'Tên bạn · Lĩnh vực · 2026',bg:'#ffffff',gap:16,w:860,cta:null};
let S=Object.assign({},DEFAULT);
let dirty=false;
const EDIT=new URLSearchParams(location.search).has('edit');
const note=m=>{const n=$('#note');n.textContent=m;n.style.display='block';clearTimeout(n.t);n.t=setTimeout(()=>n.style.display='none',3500)};
function save(){
if(!EDIT)return;
if(CLOUD){dirty=true;return}
try{localStorage.setItem('pf1',JSON.stringify(S))}catch(e){note('Ảnh quá nặng nên chưa lưu được trong trình duyệt')}
}
async function loadData(){
let d=null;
if(CLOUD){try{d=await cloudLoad()}catch(e){}}
if(!d){try{const r=await fetch('data/project.json',{cache:'no-store'});if(r.ok)d=await r.json()}catch(e){}}
if(EDIT&&!CLOUD){try{const l=localStorage.getItem('pf1');if(l)d=JSON.parse(l)}catch(e){}}
S=Object.assign({},DEFAULT,d||{});
}
