// Vẽ nhân vật, kinh nghiệm, nhận sát thương
const ATKT=.5;
function sprite(x,y,flip,bob,sx,sy){
 const A=P.atk>0,row=P.dir==='down'?0:P.dir==='up'?1:2;
 let src,f,w,cw;
 if(P.ko>0){const e=KO_T-P.ko;f=e<.5?0:e<.9?1:e<2.4?2:e<2.8?1:0;src=koImg;cw=KCW}
 else if(P.med){f=Math.floor(P.t*2.5)%4;src=medImg;cw=CW}
 else if(P.hurt>0){f=P.hurt>.22?0:1;src=hurtImg;cw=HCW}
 else if(P.dash>0){const e=DASH_T-P.dash;f=e<.08?0:e<.2?1:e<.32?2:3;src=dashImg;cw=DCW}
 else if(A){f=Math.min(3,Math.floor((1-P.atk/ATKT)*4));src=atkImg;cw=ACW}
 else if(P.moving&&P.run){f=Math.floor(P.t*12)%4;src=runImg;cw=RCW}
 else{f=Math.floor(P.t*(P.moving?8:3.5))%4;src=P.moving?walk:img;cw=CW}
 w=cw*SH/CH;
 ctx.save();ctx.translate(x,y);
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,-2,28,7,0,0,7);ctx.fill();
 if(flip)ctx.scale(-1,1);
 ctx.translate(0,bob);ctx.scale(sx,sy);
 ctx.drawImage(src,f*cw,row*CH,cw,CH,-w/2,-SH,w,SH);
 ctx.restore();
}
function addExp(n){P.exp+=n;while(P.exp>=100){P.exp-=100;P.lv++;floats.push({x:P.x,y:P.y-150,t:1.4,s:'Đột phá! Tầng '+P.lv,c:'#9ff0d8'})}}
function hurtPlayer(dmg,sx,sy){
 if(P.hurt>0||P.ko>0)return;
 const n=Math.hypot(P.x-sx,P.y-sy)||1;P.kx=(P.x-sx)/n;P.ky=(P.y-sy)/n;
 P.hurt=.55;P.atk=0;P.dash=0;setMed(0);P.hp=Math.max(0,P.hp-dmg);
 floats.push({x:P.x,y:P.y-140,t:.8,s:'-'+dmg,c:'#ff7a7a'});
 if(P.hp<=0){P.ko=KO_T;P.hurt=0;P.atk=0;P.dash=0;floats.push({x:P.x,y:P.y-150,t:1.5,s:'Gục ngã!',c:'#ff7a7a'})}
}
