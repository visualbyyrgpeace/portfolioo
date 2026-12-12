/* Hàm tiện ích: chọn tệp, nén ảnh, đổi link nhúng, tính độ sáng */
function pickFiles(accept,multi){return new Promise(res=>{const i=document.createElement('input');i.type='file';i.accept=accept;i.multiple=!!multi;i.onchange=()=>res([...i.files]);i.click()})}
function toImg(f){return new Promise(res=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,1600/im.width);const c=document.createElement('canvas');c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.82))};im.src=r.result};r.readAsDataURL(f)})}
function toData(f){return new Promise(res=>{const r=new FileReader();r.onload=()=>res(r.result);r.readAsDataURL(f)})}
function embedUrl(v){v=v.trim();const m=v.match(/src=["']([^"']+)["']/);if(m)v=m[1];
let y=v.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/);if(y)return'https://www.youtube.com/embed/'+y[1];
let o=v.match(/vimeo\.com\/(\d+)/);if(o)return'https://player.vimeo.com/video/'+o[1];
let f=v.match(/figma\.com\/(file|proto|design)\//);if(f)return'https://www.figma.com/embed?embed_host=share&url='+encodeURIComponent(v);
let s=v.match(/sketchfab\.com\/3d-models\/[\w-]*?([0-9a-f]{32})/);if(s)return'https://sketchfab.com/models/'+s[1]+'/embed';
return/^https?:\/\//.test(v)?v:''}
function lum(h){const n=parseInt(h.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255}
