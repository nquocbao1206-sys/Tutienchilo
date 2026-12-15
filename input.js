// Cần điều khiển, cảm ứng, nút Đánh / Chạy / Tu luyện / Phóng
document.querySelectorAll('[data-k]').forEach(b=>{
 const k=b.dataset.k;
 b.addEventListener('pointerdown',e=>{held[k]=1;b.classList.add('on');b.setPointerCapture(e.pointerId)});
 const up=()=>{held[k]=0;b.classList.remove('on')};
 b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);b.addEventListener('lostpointercapture',up);
});
const joy={x:0,y:0},joyEl=document.getElementById('joy'),knob=document.getElementById('knob');let jid=null;
function jmove(e){const r=joyEl.getBoundingClientRect(),R=r.width/2,L=R*.8;let dx=e.clientX-(r.left+R),dy=e.clientY-(r.top+R);const d=Math.hypot(dx,dy),m=Math.min(d,L);if(d>0){dx=dx/d*m;dy=dy/d*m}
 knob.style.transform='translate('+dx+'px,'+dy+'px)';const a=m/L;joy.x=a<.18?0:dx/L;joy.y=a<.18?0:dy/L}
joyEl.addEventListener('pointerdown',e=>{jid=e.pointerId;joyEl.setPointerCapture(e.pointerId);jmove(e)});
joyEl.addEventListener('pointermove',e=>{if(e.pointerId===jid)jmove(e)});
const jend=e=>{if(e.pointerId===jid){jid=null;joy.x=joy.y=0;knob.style.transform=''}};
joyEl.addEventListener('pointerup',jend);joyEl.addEventListener('pointercancel',jend);
const ptr=new Map();let pd=0;
cv.addEventListener('pointerdown',e=>{ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===2){const [a,b]=[...ptr.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
cv.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;ptr.set(e.pointerId,[e.clientX,e.clientY]);
 if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd>0)zoom=clampZ(zoom*d/pd);pd=d}});
const pend=e=>{ptr.delete(e.pointerId);pd=0};
cv.addEventListener('pointerup',pend);cv.addEventListener('pointercancel',pend);cv.addEventListener('pointerleave',pend);
cv.addEventListener('wheel',e=>{e.preventDefault();zoom=clampZ(zoom*(e.deltaY<0?1.1:.9))},{passive:false});
const runBtn=document.getElementById('run');
runBtn.addEventListener('pointerdown',()=>{runT=runT?0:1;runBtn.classList.toggle('on',!!runT)});
addEventListener('keydown',e=>{if(e.key==='Shift')runK=1});addEventListener('keyup',e=>{if(e.key==='Shift')runK=0});
const medBtn=document.getElementById('med');
function setMed(v){P.med=v?1:0;medBtn.classList.toggle('on',!!v)}
function toggleMed(){if(!started)return;if(P.med)setMed(0);else if(P.atk<=0&&P.hurt<=0&&P.ko<=0&&P.dash<=0)setMed(1)}
medBtn.addEventListener('pointerdown',toggleMed);
document.getElementById('atk').addEventListener('pointerdown',attack);
function attack(){if(!paused&&P.atk<=0&&P.hurt<=0&&P.ko<=0&&P.dash<=0){setMed(0);P.atk=.5;P.hit=0}}
const dashBtn=document.getElementById('dash');
dashBtn.addEventListener('pointerdown',dash);
function dash(){
 if(paused||P.atk>0||P.hurt>0||P.ko>0||P.dash>0||FD.to)return;
 if(P.sp<DASH_COST){floats.push({x:P.x,y:P.y-150,t:.8,s:'Hết thể lực',c:'#ffd27a'});return}
 setMed(0);P.sp-=DASH_COST;P.spd=.8;P.dash=DASH_T;
}
