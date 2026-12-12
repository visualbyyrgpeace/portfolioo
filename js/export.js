/* Xuất project.json và thư mục images thành tệp ZIP */
async function exportZip(){
if(!window.JSZip){note('Chưa tải được JSZip, hãy kiểm tra mạng');return}
const z=new JSZip(),im=z.folder('images'),d=JSON.parse(JSON.stringify(S));let n=0;
const put=src=>{if(!src.startsWith('data:'))return src;const name='anh-'+Date.now().toString(36)+'-'+(++n)+'.jpg';im.file(name,src.split(',')[1],{base64:true});return'images/'+name};
d.blocks.forEach(b=>{if(b.t==='img')b.src=put(b.src);if(b.t==='grid')b.srcs=b.srcs.map(put)});
const lost=d.blocks.filter(b=>b.t==='file').length;
d.blocks=d.blocks.filter(b=>b.t!=='file');
z.file('project.json',JSON.stringify(d,null,2));
const blob=await z.generateAsync({type:'blob'});
const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='project-export.zip';a.click();
note(lost?'Video tải từ máy không xuất được, hãy dùng link YouTube/Vimeo':'Giải nén, chép project.json vào data/ và ảnh vào images/');
}
