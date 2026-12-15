// Trạng thái nhân vật / heo rừng, phím bàn phím
const CW=210,CH=280,SH=130,SW=SH*CW/CH;
const held={up:0,down:0,left:0,right:0};
const P={run:0,x:884,y:728,dir:'down',t:0,atk:0,hit:0,moving:false,hp:100,hurt:0,kx:0,ky:0,med:0,exp:0,lv:1,ko:0,sp:100,tired:0,spd:0,dash:0};
const boarImg=new Image();boarImg.src="assets/boar.png";
const BC=350,BH=280,BSH=88,BW=BC*BSH/BH;
const SI={idle:0,move:1,chase:2,atk:3,fear:4,dead:5};
let B={x:1480,y:1240,dir:'down',hp:60,max:60,st:'idle',t:0,tm:1.5,wx:0,wy:0,fl:0,at:0,hit:0,cd:0,ft:0,kb:0,kx:0,ky:0};
let floats=[];
const V={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
const kmap={ArrowUp:'up',w:'up',ArrowDown:'down',s:'down',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'};
addEventListener('keydown',e=>{const k=kmap[e.key];if(k){held[k]=1;e.preventDefault()}if(e.key===' '||e.key==='j'||e.key==='J'){attack();e.preventDefault()}if((e.key==='e'||e.key==='E')&&!e.repeat)toggleMed();if((e.key==='k'||e.key==='K'||e.key==='q'||e.key==='Q')&&!e.repeat)dash();});
addEventListener('keyup',e=>{const k=kmap[e.key];if(k)held[k]=0});
