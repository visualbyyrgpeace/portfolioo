/* Điểm khởi chạy: chế độ xem (mặc định) hoặc chế độ chỉnh sửa (?edit) */
(async()=>{
await loadData();
if(!EDIT){document.body.classList.add('pv','pub');document.querySelectorAll('[contenteditable]').forEach(x=>x.contentEditable=false)}
$('#bExp').onclick=exportZip;
render();
})();
