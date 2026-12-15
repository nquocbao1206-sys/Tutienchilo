// Toàn màn hình, toast, bảng hệ thống
// ===== nút toàn màn hình =====
const fsBtn=document.getElementById('fs'),toastEl=document.getElementById('toast'),de=document.documentElement;
const isFS=()=>document.fullscreenElement||document.webkitFullscreenElement;
let toastT=0;function toast(s){toastEl.textContent=s;toastEl.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>toastEl.style.opacity=0,3500)}
async function toggleFS(){
 try{
  if(isFS()){(document.exitFullscreen||document.webkitExitFullscreen).call(document)}
  else{const rq=de.requestFullscreen||de.webkitRequestFullscreen;
   if(!rq){toast('Trình duyệt này không hỗ trợ toàn màn hình. Hãy thêm trang vào Màn hình chính để chơi toàn màn hình.');return}
   await rq.call(de);try{await screen.orientation.lock('landscape')}catch(e){}}
 }catch(e){toast('Không bật được toàn màn hình tại đây. Hãy mở file trong tab riêng của trình duyệt.')}
}
fsBtn.addEventListener('click',toggleFS);
const fsSync=()=>fsBtn.classList.toggle('on',!!isFS());
document.addEventListener('fullscreenchange',fsSync);document.addEventListener('webkitfullscreenchange',fsSync);
// ===== bảng trạng thái =====
let paused=1,panelOpen=0,avDone=0,started=0;
const panelEl=document.getElementById('panel'),stab=document.getElementById('stab');
const $=id=>document.getElementById(id);
function togglePanel(){if(!started)return;
 panelOpen=!panelOpen;/* mở bảng KHÔNG dừng game */
 panelEl.classList.toggle('open',!!panelOpen);stab.classList.toggle('open',!!panelOpen);stab.innerHTML=panelOpen?'&#10005;':'&#9776;';stab.classList.toggle('on',!!panelOpen);
 if(panelOpen){
  if(!avDone){try{const a=$('av').getContext('2d');a.imageSmoothingEnabled=false;a.drawImage(img,45,2,120,120,0,0,64,64);avDone=1}catch(e){}}
  updPanel();
 }
}
function updPanel(){
 $('pr').textContent='Luyện Khí tầng '+P.lv;$('pp').textContent=P.exp.toFixed(2)+'%';
 $('pe').style.width=Math.min(100,P.exp)+'%';$('px').textContent=Math.floor(P.exp)+' / 100';
 $('ph2').style.width=P.hp+'%';$('phv').textContent=Math.ceil(P.hp)+' / 100';
 $('ps2').style.width=P.sp+'%';$('psv').textContent=Math.ceil(P.sp)+' / 100';
}
stab.addEventListener('pointerdown',e=>{e.stopPropagation();togglePanel()});
addEventListener('keydown',e=>{if((e.key==='c'||e.key==='C'||e.key==='Tab')&&!e.repeat){togglePanel();e.preventDefault()}});
