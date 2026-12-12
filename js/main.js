/* Điểm khởi chạy: chế độ xem (mặc định) hoặc chế độ chỉnh sửa (?edit, cần đăng nhập admin) */
(async()=>{
if(EDIT&&CLOUD&&!(await isAdmin())){
if(!(await loginDialog())){location.href=location.pathname;return}
}
await loadData();
if(!EDIT){document.body.classList.add('pv','pub');document.querySelectorAll('[contenteditable]').forEach(x=>x.contentEditable=false)}
$('#bExp').onclick=exportZip;
if(CLOUD&&EDIT){
$('#bPub').onclick=cloudSave;
$('#bOut').onclick=async()=>{await sb.auth.signOut();location.href=location.pathname};
}else{$('#bPub').style.display='none';$('#bOut').style.display='none'}
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});
render();
})();
