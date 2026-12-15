// Canvas, kích thước màn hình, nạp ảnh
const SHEET="assets/player_idle.png";
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const MS=1.3;let W=Math.round(1360*MS),H=Math.round(765*MS);let DPR=1,VW=1,VH=1,zoom=1,t0=0;const cam={x:884,y:728};
function resize(){DPR=Math.min(2,devicePixelRatio||1);VW=innerWidth;VH=innerHeight;cv.width=Math.round(VW*DPR);cv.height=Math.round(VH*DPR)}
addEventListener('resize',resize);resize();
const clampZ=z=>Math.max(.6,Math.min(2.5,z));
const img=new Image();img.src=SHEET;const walk=new Image();walk.src="assets/player_walk.png";const atkImg=new Image();atkImg.src="assets/player_attack.png";const koImg=new Image();koImg.src="assets/player_ko.png";const KCW=400,KO_T=3.2;const medImg=new Image();medImg.src="assets/player_meditate.png";const Q=[];const runImg=new Image();runImg.src="assets/player_run.png";const RCW=240;let runT=0,runK=0;const dashImg=new Image();dashImg.src="assets/player_dash.png";const DCW=272,DASH_T=.42,DASH_D=240,DASH_COST=25,RUN_COST=14;const hurtImg=new Image();hurtImg.src="assets/player_hurt.png";const ACW=320,HCW=320;let loaded=0;
const mapImg=new Image();mapImg.src="assets/map.webp";
