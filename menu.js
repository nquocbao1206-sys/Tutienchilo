// Menu chính, đặt tên, bắt đầu game
// ===== menu chính & đặt tên =====
(function(){
 const menu=$('menu'),mainv=$('mainv'),namev=$('namev'),inp=$('pname'),err=$('nerr');
 const view=v=>{mainv.hidden=v!=='main';namev.hidden=v!=='name'};
 const SOON={login:'Đăng nhập',settings:'Cài đặt',quit:'Thoát'};
 document.querySelectorAll('#mainv [data-act]').forEach(b=>b.addEventListener('click',()=>{
  const a=b.dataset.act;
  if(a==='new'){view('name');inp.value='';err.textContent='';inp.focus()}
  else toast(SOON[a]+': tính năng này sẽ có trong bản sau.');
 }));
 $('nback').addEventListener('click',()=>{inp.blur();view('main')});
 function startGame(name){
  P.name=name;$('pn').textContent=name;
  started=1;paused=0;t0=0;inp.blur();
  document.body.classList.add('playing');
  menu.classList.add('out');setTimeout(()=>{menu.style.display='none'},400);
  toast('Chào mừng đạo hữu '+name+'!');
 }
 function submit(){
  const n=inp.value.normalize('NFC').replace(/\s+/g,' ').trim();
  if(n.length<2){err.textContent='Tên cần có ít nhất 2 ký tự.';inp.focus();return}
  if(!/^[\p{L}\p{M}\p{N} ]+$/u.test(n)){err.textContent='Tên chỉ gồm chữ, số và khoảng trắng.';inp.focus();return}
  startGame(n);
 }
 $('ngo').addEventListener('click',submit);
 inp.addEventListener('input',()=>{err.textContent=''});
 // giữ phím gõ trong ô nhập, không để điều khiển game (W/A/S/D, E, C...) chặn mất
 inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();submit()}else if(e.key==='Escape'){inp.blur();view('main')}});
 inp.addEventListener('keyup',e=>e.stopPropagation());
})();
