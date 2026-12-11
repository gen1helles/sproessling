'use strict';
// Zeichen-Grundformen, Hüte/Auren, sichtbare Ausrüstung, Held, Waffen
function rrect(g,x,y,w,h,r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); }
function circ(x,y,r,f,lw){ cx.beginPath(); cx.arc(x,y,r,0,TAU); if(f){cx.fillStyle=f; cx.fill();} if(lw!==0){ cx.lineWidth=lw||3; cx.strokeStyle=OUT; cx.stroke(); } }
function ell(x,y,rx,ry,f,lw,rot){ cx.beginPath(); cx.ellipse(x,y,rx,ry,rot||0,0,TAU); if(f){cx.fillStyle=f; cx.fill();} if(lw!==0){ cx.lineWidth=lw||3; cx.strokeStyle=OUT; cx.stroke(); } }
function shadow(x,y,r,a){ cx.fillStyle='rgba(30,60,30,'+(a||.24)+')'; cx.beginPath(); cx.ellipse(x,y,r,r*.42,0,0,TAU); cx.fill(); }
function eyes(x,y,sp,lx,ly,s,fl){
  for(const k of [-1,1]){ ell(x+k*sp+lx,y+ly,2.7*s,3.9*s,fl?'#fff':OUT,0); if(!fl) circ(x+k*sp+lx-1*s,y+ly-1.4*s,1.1*s,'#fff',0); }
}

function star5(x,y,r,a){ cx.beginPath(); for(let i=0;i<10;i++){ const rr=i%2?r*.45:r, q=a+i*Math.PI/5-Math.PI/2; cx.lineTo(x+Math.cos(q)*rr,y+Math.sin(q)*rr); } cx.closePath(); }
function drawHat(id,y,t){ if(!id) return; cx.save(); cx.translate(0,y); cx.lineJoin='round'; cx.strokeStyle=OUT;
  if(id==='crown'){ cx.beginPath(); cx.moveTo(-9,2); cx.lineTo(-10,-8); cx.lineTo(-5,-3); cx.lineTo(0,-11); cx.lineTo(5,-3); cx.lineTo(10,-8); cx.lineTo(9,2); cx.closePath(); cx.fillStyle='#ffc83a'; cx.fill(); cx.lineWidth=2.4; cx.stroke(); cx.fillStyle='rgba(255,255,255,.45)'; cx.fillRect(-8,-1,16,1.6);
    for(const [x,c] of [[-5,'#ff5a6a'],[0,'#5ad2ff'],[5,'#62e07a']]){ circ(x,-1+(x?0:-1),1.8,c,1.2); } }
  else if(id==='witch'){ cx.beginPath(); cx.ellipse(0,1,13,3.6,0,0,TAU); cx.fillStyle='#4a2f7a'; cx.fill(); cx.lineWidth=2.4; cx.stroke(); cx.beginPath(); cx.moveTo(-7,0); cx.quadraticCurveTo(-3,-12,4+Math.sin(t*2)*1.5,-20); cx.quadraticCurveTo(3,-10,7,0); cx.closePath(); cx.fillStyle='#5d3c96'; cx.fill(); cx.stroke(); cx.fillStyle='#ffd23f'; cx.fillRect(-6.5,-3.2,13,2.4); star5(1,-9,2.4,0); cx.fill(); }
  else if(id==='flower'){ cx.lineWidth=2.6; cx.strokeStyle='#3f8a3e'; cx.beginPath(); cx.ellipse(0,0,11,3.5,0,Math.PI,TAU); cx.stroke(); for(const [x,c] of [[-9,'#ff8ab3'],[-4.5,'#fff3c0'],[0,'#ff8ab3'],[4.5,'#c9a0ff'],[9,'#fff3c0']]){ const yy=-Math.sqrt(Math.max(0,1-x*x/121))*3.5; cx.fillStyle=c; for(let k=0;k<5;k++){ const a=k*TAU/5; cx.beginPath(); cx.arc(x+Math.cos(a)*1.7,yy+Math.sin(a)*1.7,1.5,0,TAU); cx.fill(); } circ(x,yy,1,'#ffb020',0); } }
  else if(id==='cap'){ cx.beginPath(); cx.moveTo(-12,1); cx.quadraticCurveTo(-11,-11,0,-11); cx.quadraticCurveTo(11,-11,12,1); cx.quadraticCurveTo(0,4,-12,1); cx.closePath(); cx.fillStyle='#e0453a'; cx.fill(); cx.lineWidth=2.4; cx.stroke(); for(const [x,yy,r] of [[-5,-6,2.2],[3,-8,1.8],[7,-3,1.6],[-1,-2.5,1.4]]) circ(x,yy,r,'#fff4e6',0); }
  else if(id==='acorn'){ cx.beginPath(); cx.moveTo(-12,2); cx.quadraticCurveTo(-12,-10,0,-10); cx.quadraticCurveTo(12,-10,12,2); cx.quadraticCurveTo(0,5,-12,2); cx.closePath(); cx.fillStyle='#a8743a'; cx.fill(); cx.lineWidth=2.4; cx.stroke();
    cx.strokeStyle='rgba(43,33,53,.35)'; cx.lineWidth=1.2; for(const yy of [-5.5,-1.5]){ cx.beginPath(); cx.moveTo(-10.5,yy); cx.quadraticCurveTo(0,yy+3,10.5,yy); cx.stroke(); } cx.fillStyle='rgba(255,255,255,.35)'; cx.beginPath(); cx.ellipse(-5,-6,3,1.4,-.4,0,TAU); cx.fill();
    cx.strokeStyle=OUT; cx.lineWidth=3.8; cx.beginPath(); cx.moveTo(0,-10); cx.quadraticCurveTo(1,-14,4,-15.5); cx.stroke(); cx.strokeStyle='#6a4a2a'; cx.lineWidth=1.8; cx.stroke(); ell(-5,-13,4,2,'#6ac85a',1.4,-.4); }
  else if(id==='antler'){ for(const s of [-1,1]){ const tw=(pts)=>{ cx.beginPath(); pts.forEach((p,i)=>i?cx.lineTo(s*p[0],p[1]):cx.moveTo(s*p[0],p[1])); cx.lineWidth=4.2; cx.strokeStyle=OUT; cx.stroke(); cx.lineWidth=2.2; cx.strokeStyle='#a07850'; cx.stroke(); };
      tw([[4,1],[8,-7],[10,-15]]); tw([[8,-7],[14,-10]]); tw([[9,-11],[5.5,-16]]); for(const [x,y,a] of [[10,-16,-.6],[15,-11,.4],[5.5,-17,-1.2],[12,-4,.9]]) ell(s*x,y,3.4,1.8,'#7ad86a',1.3,s*a); } }
  else if(id==='worldcrown'){ const b=Math.sin(t*2)*.5+.5; cx.save(); cx.globalAlpha*=.22+.14*b; circ(0,-5,17,'#fff0a0',0); cx.restore();
    for(let k=-2;k<=2;k++){ const a=k*.42; ell(Math.sin(a)*9.5,-5-Math.cos(a)*2-(2-Math.abs(k))*1.6,2.8,7.2,k%2?'#ffc83a':'#ffe066',1.6,a); }
    cx.beginPath(); cx.ellipse(0,1,11.5,3.4,0,0,TAU); cx.fillStyle='#e0a020'; cx.fill(); cx.lineWidth=2.2; cx.strokeStyle=OUT; cx.stroke(); for(const [x,c] of [[-6,'#ff8ab3'],[0,'#7ad86a'],[6,'#9fe0ff']]) circ(x,1,1.6,c,1);
    cx.fillStyle='#fff6c8'; star5(0,-17.5,2.8+b*.6,t*.8); cx.fill(); }
  else if(id==='halo'){ const b=Math.sin(t*2.4)*1.2; cx.globalAlpha*=.35; cx.lineWidth=6; cx.strokeStyle='#fff3a0'; cx.beginPath(); cx.ellipse(0,-7+b,10,3,0,0,TAU); cx.stroke(); cx.globalAlpha/=.35; cx.lineWidth=2.4; cx.strokeStyle='#ffd23f'; cx.stroke(); }
  cx.restore(); }
function drawAura(id,t,fr){ if(!id) return; cx.save(); const RX=29, RY=10, Y=11, F=y=>(y>=Y)===!!fr; // fr: vordere Hälfte (vor dem Helden) statt hintere
  if(id==='leaf'){ for(let k=0;k<6;k++){ const a=t*1.6+k*TAU/6, y=Y+Math.sin(a)*RY; if(F(y)) ell(Math.cos(a)*RX,y-4,4.2,2.1,k%2?'#62d26f':'#8fe07a',1.5,a+1.2); } }
  else if(id==='frost'){ cx.globalAlpha=.6; cx.lineWidth=2.4; cx.strokeStyle='#9fe8ff'; cx.beginPath(); cx.ellipse(0,Y,RX,RY,0,fr?0:Math.PI,fr?Math.PI:TAU); cx.stroke(); cx.globalAlpha=1; for(let k=0;k<7;k++){ const a=-t*.8+k*TAU/7, x=Math.cos(a)*RX, y=Y+Math.sin(a)*RY; if(!F(y)) continue; cx.fillStyle='#e6fbff'; cx.strokeStyle='#5ab8e0'; cx.lineWidth=1; cx.beginPath(); cx.moveTo(x,y-5); cx.lineTo(x+2,y); cx.lineTo(x,y+2); cx.lineTo(x-2,y); cx.closePath(); cx.fill(); cx.stroke(); } }
  else if(id==='ember'){ for(let k=0;k<10;k++){ const ph=(t*.7+k/10)%1, a=k*2.4, x=Math.cos(a)*(RX-4)+Math.sin(t*3+k)*2, y0=Y+Math.sin(a)*RY; if(!F(y0)) continue; cx.globalAlpha=Math.sin(ph*Math.PI)*.95; circ(x,y0-ph*34,2.8-ph*1.4,k%2?'#ffb020':'#ff6a3a',0); } }
  else if(id==='butterfly'){ for(let k=0;k<3;k++){ const a=t*1.1+k*TAU/3, x=Math.cos(a)*RX, y=Y+Math.sin(a)*RY, h=-14-Math.sin(t*2+k)*6; if(!F(y)) continue; const fl=Math.abs(Math.sin(t*14+k*2)), c=['#ff9cc2','#9fe0ff','#ffd23f'][k];
      for(const s of [-1,1]){ ell(x+s*3.2*fl,y+h-1.5,3.4*fl+.6,3,c,1.2); ell(x+s*2.4*fl,y+h+2.2,2.4*fl+.5,2,c,1.2); } cx.fillStyle=OUT; cx.fillRect(x-.7,y+h-3,1.4,6.5); } }
  else if(id==='worldlight'){ if(!fr){ cx.globalAlpha=.35; ell(0,Y,RX+2,RY+2,'#ffe9a0',0); cx.globalAlpha=1; } cx.globalAlpha=.75; cx.lineWidth=2.2; cx.strokeStyle='#ffd23f'; cx.beginPath(); cx.ellipse(0,Y,RX,RY,0,fr?0:Math.PI,fr?Math.PI:TAU); cx.stroke(); cx.globalAlpha=1;
    for(let k=0;k<8;k++){ const ph=(t*.5+k/8)%1, a=k*2.1+t*.3, x=Math.cos(a)*(RX-6), y0=Y+Math.sin(a)*(RY-2); if(!F(y0)) continue; cx.globalAlpha=Math.sin(ph*Math.PI)*.9; if(k%2) ell(x,y0-ph*40,3,1.5,'#ffd23f',0,t*3+k); else circ(x,y0-ph*40,2.2,'#fff6c8',0); } cx.globalAlpha=1; }
  else if(id==='star'){ if(!fr){ cx.globalAlpha=.3; ell(0,Y,RX,RY,'#ffe27a',0); cx.globalAlpha=1; } cx.fillStyle='#ffd23f'; cx.strokeStyle=OUT; cx.lineWidth=1.3; for(let k=0;k<5;k++){ const a=t*1.1+k*TAU/5, y=Y+Math.sin(a)*RY; if(!F(y)) continue; star5(Math.cos(a)*RX,y-3,4.2,a); cx.fill(); cx.stroke(); } }
  cx.restore(); }
function gearLook(){
  const L={cloak:'#35505f',dark:'#243844',scarf:((META.cos&&COS.find(c=>c.id===META.cos.scarf))||{c:'#c8463d'}).c,eyes:'#ffcf5a',mask:null,fur:false,runes:false,thorns:false,wisps:false,bow:{r:13,col:'#7a4a2c',k:null},charm:null};
  const vis=META.gearVis!==false; const c=vis&&eqItem('cloak'); if(c){ const m={ranger:['#4a7d45','#2f5a2e'],shadow:['#2b2440','#1a1528'],rune:['#2c4f96','#1d3468'],bramble:['#7a5230','#553820']}[c.k]; L.cloak=m[0]; L.dark=m[1]; L.ck=c.k; if(c.k==='shadow'&&!eqItem('mask')) L.eyes='#c9a0ff'; L.fur=c.k==='ranger'; L.runes=c.k==='rune'; L.thorns=c.k==='bramble'; L.wisps=c.k==='shadow'; if(c.k==='ranger') L.scarf='#8a5a3a'; }
  const k=vis&&eqItem('mask'); if(k){ L.mask=k.k; if(k.k==='horn') L.eyes='#ff6a4a'; if(k.k==='visor') L.eyes='#7fe8ff'; }
  const b=eqItem('bow'); if(b) L.bow={r:b.k==='long'?16:13,col:ITEMS[b.k].col,k:b.k};
  const ch=vis&&eqItem('charm'); if(ch) L.charm=ITEMS[ch.k].col;
  const cs=META.cos||{}; L.hat=cs.hat||null; L.aura=cs.aura||null; L.trail=cs.trail||null;
  return L;
}
function glowEye(x,y,col,rx,ry){ cx.globalAlpha*=.3; ell(x,y,rx*1.55,ry*1.7,col,0); cx.globalAlpha/=.3; ell(x,y,rx,ry,col,0); }
// Sichtbare Ausrüstung am Sprössling: Umhang (hinten), Maske als Kopfschmuck, Talisman als Anhänger
function sproutCape(L,sw,t){ const w=Math.sin(t*5)*1.4+sw*.6;
  const cp=()=>{ cx.beginPath(); cx.moveTo(-12,-8); cx.quadraticCurveTo(-21,2,-22+w,17); for(let k=0;k<=4;k++){ const x=-22+w+k*11, y=17+(k%2?3.5:0)+Math.sin(t*6+k)*1; cx.lineTo(x,y); } cx.quadraticCurveTo(21,2,12,-8); cx.closePath(); };
  cp(); cx.fillStyle=L.dark; cx.fill(); cx.lineWidth=2.8; cx.strokeStyle=OUT; cx.stroke();
  if(L.ck==='shadow'){ cx.strokeStyle='rgba(190,160,255,.75)'; cx.lineWidth=1.8; for(const s2 of [-1,1]){ cx.beginPath(); cx.moveTo(s2*21,14); cx.quadraticCurveTo(s2*(27+Math.sin(t*3)*2),5,s2*21,-3); cx.stroke(); } }
  if(L.ck==='bramble'){ cx.fillStyle='#e6dcc8'; cx.lineWidth=1.4; cx.strokeStyle=OUT; for(const [x,y,a] of [[-20,8,-2.7],[20,8,-.45],[-16,-1,-2.9],[16,-1,-.25]]){ cx.beginPath(); cx.moveTo(x,y); cx.lineTo(x+Math.cos(a)*6,y+Math.sin(a)*6); cx.lineTo(x+2,y+2.5); cx.closePath(); cx.fill(); cx.stroke(); } } }
function sproutPoncho(L,t){ // vorne über dem Bauch
  const pp=()=>{ cx.beginPath(); cx.moveTo(-14,4); cx.quadraticCurveTo(0,9.5,14,4); cx.quadraticCurveTo(15.5,9,12,12.5); cx.quadraticCurveTo(6,15.5,0,17); cx.quadraticCurveTo(-6,15.5,-12,12.5); cx.quadraticCurveTo(-15.5,9,-14,4); cx.closePath(); };
  pp(); cx.fillStyle=L.cloak; cx.fill(); cx.save(); pp(); cx.clip();
  cx.fillStyle='rgba(255,255,255,.12)'; cx.fillRect(-12,0,5,16);
  if(L.ck==='ranger'){ cx.fillStyle='#7fbf5e'; for(let x=-14;x<14;x+=4.5){ cx.beginPath(); cx.moveTo(x,17); cx.lineTo(x+2.2,11); cx.lineTo(x+4.5,17); cx.closePath(); cx.fill(); } }
  if(L.ck==='rune'){ cx.fillStyle='#e8c35a'; cx.fillRect(-16,13,32,1.6); cx.fillStyle='#9ff3ff'; for(const x of [-6,0,6]){ cx.beginPath(); cx.moveTo(x,8); cx.lineTo(x+1.6,10.2); cx.lineTo(x,12.4); cx.lineTo(x-1.6,10.2); cx.closePath(); cx.fill(); } }
  if(L.ck==='shadow'){ cx.fillStyle='rgba(150,110,240,.6)'; cx.fillRect(-1.2,3,2.4,16); }
  if(L.ck==='bramble'){ cx.strokeStyle='#6fa043'; cx.lineWidth=1.6; cx.beginPath(); cx.moveTo(-13,10); cx.quadraticCurveTo(-6,7,0,11); cx.quadraticCurveTo(6,15,13,9); cx.stroke(); cx.fillStyle='#8cc95a'; for(const [x,y] of [[-6,8],[6,12.5]]){ cx.beginPath(); cx.ellipse(x,y,2.2,1.2,.5,0,TAU); cx.fill(); } }
  cx.restore(); pp(); cx.lineWidth=2.6; cx.strokeStyle=OUT; cx.stroke();
  if(L.ck!=='rune') circ(0,8.2,2.2,L.ck==='ranger'?'#b89366':'#e8c35a',1.6);
}
function sproutMask(k,t){ cx.lineWidth=2.4; cx.strokeStyle=OUT;
  if(k==='fox'){ for(const s2 of [-1,1]){ cx.beginPath(); cx.moveTo(s2*5,-12.5); cx.lineTo(s2*12,-21); cx.lineTo(s2*13.5,-9.5); cx.closePath(); cx.fillStyle='#e08a3c'; cx.fill(); cx.stroke(); cx.beginPath(); cx.moveTo(s2*7.5,-12.5); cx.lineTo(s2*11.3,-17.5); cx.lineTo(s2*12,-11.5); cx.closePath(); cx.fillStyle='#fff1e0'; cx.fill(); } }
  else if(k==='horn'){ for(const s2 of [-1,1]){ cx.beginPath(); cx.moveTo(s2*3.5,-12); cx.quadraticCurveTo(s2*17,-12,s2*19,-27); cx.quadraticCurveTo(s2*8,-23,s2*13,-7); cx.closePath(); cx.fillStyle='#d8cdb6'; cx.fill(); cx.stroke(); cx.strokeStyle='rgba(120,100,80,.6)'; cx.lineWidth=1.2; cx.beginPath(); cx.moveTo(s2*10,-13); cx.lineTo(s2*12.5,-14); cx.moveTo(s2*12.5,-16.5); cx.lineTo(s2*14.5,-17.5); cx.stroke(); cx.lineWidth=2.4; cx.strokeStyle=OUT; } }
  else if(k==='visor'){ cx.beginPath(); cx.arc(0,-2,15.2,Math.PI*1.08,Math.PI*1.92); cx.lineTo(13,-8.5); cx.quadraticCurveTo(0,-12,-13,-8.5); cx.closePath(); cx.fillStyle='#a9b5c2'; cx.fill(); cx.stroke(); cx.fillStyle='rgba(255,255,255,.5)'; cx.fillRect(-8,-15,5,2);
    cx.beginPath(); cx.moveTo(4,-15.5); cx.quadraticCurveTo(10,-25,16,-22); cx.quadraticCurveTo(11,-19,7,-13.5); cx.closePath(); cx.fillStyle='#e0524a'; cx.fill(); cx.lineWidth=2; cx.stroke(); }
  else if(k==='bone'){ cx.beginPath(); cx.moveTo(-10,-10.5); for(let i=0;i<5;i++){ const x=-10+i*5; cx.lineTo(x+2.5,-19-(i===2?3:0)); cx.lineTo(x+5,-10.5-(i===4?0:1)); } cx.quadraticCurveTo(0,-8,-10,-10.5); cx.closePath(); cx.fillStyle='#ebe2cf'; cx.fill(); cx.stroke(); cx.fillStyle='#3a2a2a'; cx.beginPath(); cx.arc(0,-13.5,1.4,0,TAU); cx.fill(); } }
function sproutCharm(col,t){ const x=-19, y=-19+Math.sin(t*2.6)*2.2, r=3.8; cx.globalAlpha*=.28; circ(x,y,r*1.8,col,0); cx.globalAlpha/=.35; cx.save(); cx.translate(x,y); cx.rotate(Math.sin(t*1.7)*.25); cx.beginPath(); cx.moveTo(0,-r*1.3); cx.lineTo(r,0); cx.lineTo(0,r*1.3); cx.lineTo(-r,0); cx.closePath(); cx.fillStyle=col; cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); cx.fillStyle='rgba(255,255,255,.75)'; cx.fillRect(-1.6,-r*.75,1.8,2.4); cx.restore(); if(Math.random()<.04&&G&&state==='play') part({x:P.x+x+rand(-3,3),y:P.y+y,vx:0,vy:-18,r:rand(1,1.8),col,life:.6,drag:0}); }
function drawSprout(noBar){
  const L=P.gear||gearLook(); const flick=P.inv>0&&Math.floor(P.inv*18)%2===0;
  cx.save(); cx.translate(P.x,P.y); if(flick) cx.globalAlpha=.45; cx.lineJoin='round'; cx.lineCap='round';
  const walk=P.moving?Math.sin(P.walkT*17):0, bob=P.moving?Math.abs(walk)*-2.5:0, t=G?G.time:0;
  const sq=(P.sq||0)*.18, sx=1+sq-(P.moving?0:Math.sin(t*3)*.02), sy=1-sq+(P.moving?0:Math.sin(t*3)*.02);
  const la=P.look, f=Math.cos(la)<0?-1:1, lx=Math.cos(la)*3, ly=Math.sin(la)*2.2;
  const bowA=P.target?P.aim:P.look, back=Math.sin(bowA)<-.3;
  const sw=Math.sin(t*7+P.walkT*6)*(P.moving?2.4:.8), y0=bob-2-P.recoil*1.5;
  drawAura(L.aura,t); if(back) drawBow(bowA,L);
  ell(-6,11+walk*2.5,4.8,3.6,'#7a4a2d',2.5); ell(6,11-walk*2.5,4.8,3.6,'#7a4a2d',2.5);
  cx.save(); cx.translate(0,y0); cx.scale(sx,sy);
  if(L.ck) sproutCape(L,sw,t);
  circ(0,0,14.5,'#ffd65c',3.2); ell(0,5,9,5.5,'#ffe7a3',0);
  cx.strokeStyle=OUT; cx.lineWidth=5; cx.beginPath(); cx.moveTo(0,-13); cx.quadraticCurveTo(1,-20,3,-23); cx.stroke(); cx.strokeStyle='#3fa94b'; cx.lineWidth=2.5; cx.stroke();
  const swy=Math.sin(t*4)*.15+(P.moving?-Math.cos(P.look)*.3:0);
  ell(-4,-24,6,3.4,'#62d26f',2.5,-.5+swy); ell(9,-24,6.5,3.6,'#62d26f',2.5,.45+swy);
  eyes(0,-3,5.2,lx,ly,1,false); ell(-9+lx*.5,2,3.2,2,'rgba(255,120,120,.55)',0); ell(9+lx*.5,2,3.2,2,'rgba(255,120,120,.55)',0);
  if(L.ck) sproutPoncho(L,t); if(L.mask) sproutMask(L.mask,t);
  drawHat(L.hat,-15.5,t);
  cx.restore();
  if(L.charm) sproutCharm(L.charm,t);
  drawAura(L.aura,t,1); if(!back) drawBow(bowA,L);
  cx.restore();
  if(noBar) return;
  const w=34; cx.fillStyle=OUT; rrect(cx,P.x-w/2-2,P.y-40,w+4,8,4); cx.fill();
  cx.fillStyle=P.hp/P.maxHp>.3?'#7fe06a':'#ff6a5a'; rrect(cx,P.x-w/2,P.y-38,Math.max(0,w*P.hp/P.maxHp),4,2); cx.fill();
  if(P.shield>0){ cx.strokeStyle='rgba(127,232,255,.55)'; cx.lineWidth=2; cx.beginPath(); cx.arc(P.x,P.y-4,20,0,TAU); cx.stroke(); }
}
function drawStoneHero(noBar){
  const L=P.gear||gearLook(); const flick=P.inv>0&&Math.floor(P.inv*18)%2===0;
  cx.save(); cx.translate(P.x,P.y); if(flick) cx.globalAlpha=.45; cx.lineJoin='round'; cx.lineCap='round';
  const walk=P.moving?Math.sin(P.walkT*14):0, bob=P.moving?Math.abs(walk)*-1.8:0, t=G?G.time:0;
  const sq=(P.sq||0)*.12, sx=1+sq, sy=1-sq+(P.moving?0:Math.sin(t*2.2)*.015);
  const la=P.look, lx=Math.cos(la)*2.6, ly=Math.sin(la)*1.6;
  const bowA=P.target?P.aim:P.look, back=Math.sin(bowA)<-.3, y0=bob-1-P.recoil*1.2;
  drawAura(L.aura,t); if(back) drawBow(bowA,L);
  for(const sg of [-1,1]){ cx.fillStyle='#6d717b'; cx.strokeStyle=OUT; cx.lineWidth=2.6; rrect(cx,sg*7-5,8+(sg<0?walk:-walk)*2.2,10,7,3); cx.fill(); cx.stroke(); }
  cx.save(); cx.translate(0,y0); cx.scale(sx,sy);
  const body=()=>{ cx.beginPath(); cx.moveTo(-13,9); cx.lineTo(-16,-1); cx.lineTo(-13,-11); cx.lineTo(-5,-16); cx.lineTo(6,-16); cx.lineTo(14,-10); cx.lineTo(16,0); cx.lineTo(13,10); cx.quadraticCurveTo(0,14,-13,9); cx.closePath(); };
  body(); cx.fillStyle='#9aa0aa'; cx.fill();
  cx.save(); body(); cx.clip(); cx.fillStyle='#7d838e'; cx.beginPath(); cx.ellipse(2,12,20,8,0,0,TAU); cx.fill(); cx.fillStyle='rgba(255,255,255,.16)'; cx.beginPath(); cx.ellipse(-8,-8,5,7,-.5,0,TAU); cx.fill();
  cx.fillStyle='#5fae4f'; cx.beginPath(); cx.moveTo(-16,-6); cx.quadraticCurveTo(-10,-20,2,-18); cx.quadraticCurveTo(14,-17,17,-5); cx.quadraticCurveTo(12,-8,9,-4); cx.quadraticCurveTo(7,-9,2,-7); cx.quadraticCurveTo(-3,-10,-6,-5); cx.quadraticCurveTo(-11,-9,-16,-6); cx.closePath(); cx.fill();
  cx.fillStyle='#86d26a'; cx.beginPath(); cx.ellipse(-3,-14,6,2.4,-.2,0,TAU); cx.fill(); cx.restore();
  body(); cx.lineWidth=3.2; cx.strokeStyle=OUT; cx.stroke();
  cx.strokeStyle='rgba(40,30,40,.55)'; cx.lineWidth=1.6; cx.beginPath(); cx.moveTo(9,3); cx.lineTo(12,7); cx.lineTo(10,10); cx.moveTo(-11,2); cx.lineTo(-8,5); cx.stroke();
  cx.strokeStyle='#3f8a3e'; cx.lineWidth=1.6; cx.beginPath(); cx.moveTo(5,-16); cx.lineTo(6,-20); cx.stroke(); cx.fillStyle='#fff3c0'; for(let q=0;q<5;q++){ const a=q*TAU/5+t*.5; cx.beginPath(); cx.ellipse(6+Math.cos(a)*2.2,-21.5+Math.sin(a)*2.2,1.7,1.1,a,0,TAU); cx.fill(); } cx.fillStyle='#ffb020'; cx.beginPath(); cx.arc(6,-21.5,1.3,0,TAU); cx.fill();
  cx.fillStyle='rgba(255,190,60,.3)'; for(const ex of [-5,5]){ cx.beginPath(); cx.ellipse(ex+lx,ly,4.2,3.2,0,0,TAU); cx.fill(); }
  cx.fillStyle='#ffcf4a'; cx.strokeStyle='#2a2230'; cx.lineWidth=1.4; for(const ex of [-5,5]){ cx.beginPath(); cx.ellipse(ex+lx*1.1,ly,2.4,2,0,0,TAU); cx.fill(); cx.stroke(); }
  cx.strokeStyle='#5d626c'; cx.lineWidth=2.4; for(const ex of [-5,5]){ cx.beginPath(); cx.moveTo(ex-3.5+lx,-3.6+ly); cx.lineTo(ex+3.5+lx,-3.2+ly+(ex<0?.8:-.8)*0); cx.stroke(); }
  drawHat(L.hat,-16,t);
  cx.restore();
  drawAura(L.aura,t,1); if(!back) drawBow(bowA,L);
  cx.restore();
  if(noBar) return;
  const w=34; cx.fillStyle=OUT; rrect(cx,P.x-w/2-2,P.y-40,w+4,8,4); cx.fill();
  cx.fillStyle=P.hp/P.maxHp>.3?'#7fe06a':'#ff6a5a'; rrect(cx,P.x-w/2,P.y-38,Math.max(0,w*P.hp/P.maxHp),4,2); cx.fill();
  if(P.shield>0){ cx.strokeStyle='rgba(214,190,140,.8)'; cx.lineWidth=3; cx.setLineDash([6,4]); cx.beginPath(); cx.arc(P.x,P.y-3,21,t*.8,t*.8+TAU); cx.stroke(); cx.setLineDash([]); }
}
function drawPlayer(noBar){
  if(P.dead) return; if(curChar()==='sprout'){ drawSprout(noBar); return; } if(curChar()==='golem'){ drawStoneHero(noBar); return; } const L=P.gear||gearLook();
  const flick=P.inv>0&&Math.floor(P.inv*18)%2===0;
  cx.save(); cx.translate(P.x,P.y); if(flick) cx.globalAlpha=.45; cx.lineJoin='round'; cx.lineCap='round';
  const walk=P.moving?Math.sin(P.walkT*17):0, bob=P.moving?-Math.abs(walk)*2:Math.sin(G.time*3)*.4;
  const la=P.look, f=Math.cos(la)<0?-1:1, lx=Math.cos(la)*2.2, ly=Math.sin(la)*1.3;
  const bowA=P.target?P.aim:P.look, back=Math.sin(bowA)<-.35, sq=P.sq*.15;
  // Schalende (hinten)
  const sw=Math.sin(G.time*7+P.walkT*6)*(P.moving?2.4:.8), y0=bob-P.recoil*1.2;
  cx.beginPath(); cx.moveTo(-3*f,-7+y0); cx.quadraticCurveTo(-11*f,-4+sw+y0,-18*f,-6+sw*1.6+y0); cx.lineTo(-17*f,-1.5+sw*1.6+y0); cx.quadraticCurveTo(-10*f,1+sw+y0,-2*f,-3+y0); cx.closePath();
  cx.fillStyle=L.scarf; cx.fill(); cx.lineWidth=2.2; cx.strokeStyle=OUT; cx.stroke();
  drawAura(L.aura,G?G.time:0); if(back) drawBow(bowA,L);
  ell(-4.5,11+walk*2.2,4,3,'#2a2230',2); ell(4.5,11-walk*2.2,4,3,'#2a2230',2);
  cx.save(); cx.translate(0,y0); cx.scale(1+sq,1-sq);
  const cp=()=>{ cx.beginPath(); cx.moveTo(-7,-10); cx.bezierCurveTo(-10.5,-2,-13,6,-12.5,10); cx.quadraticCurveTo(-6.3,13,0,11); cx.quadraticCurveTo(6.3,13,12.5,10); cx.bezierCurveTo(13,6,10.5,-2,7,-10); cx.closePath(); };
  cp(); cx.fillStyle=L.cloak; cx.fill();
  cx.save(); cp(); cx.clip(); cx.fillStyle=L.dark; cx.fillRect(-16,6.5,32,8); cx.fillStyle='rgba(255,255,255,.08)'; cx.fillRect(-11,-10,4,18);
  if(L.ck==='ranger'){ cx.fillStyle='#7fbf5e'; for(let x=-12;x<12;x+=4){ cx.beginPath(); cx.moveTo(x,13); cx.lineTo(x+2,7.5); cx.lineTo(x+4,13); cx.closePath(); cx.fill(); } }
  if(L.ck==='shadow'){ cx.fillStyle='rgba(150,110,240,.55)'; cx.fillRect(-1.2,-10,2.4,22); cx.globalAlpha*=.5; cx.fillStyle='#8a6ad8'; cx.fillRect(-16,9,32,4); cx.globalAlpha/=.5; }
  if(L.ck==='rune'){ cx.fillStyle='#e8c35a'; cx.fillRect(-16,5.4,32,1.6); }
  if(L.ck==='bramble'){ cx.strokeStyle='#6fa043'; cx.lineWidth=1.6; cx.beginPath(); cx.moveTo(-12,0); cx.quadraticCurveTo(-6,-4,0,1); cx.quadraticCurveTo(6,5,12,0); cx.stroke(); cx.fillStyle='#8cc95a'; for(const [x,y] of [[-6,-2],[6,3]]){ cx.beginPath(); cx.ellipse(x,y,2,1.1,.5,0,TAU); cx.fill(); } }
  if(L.runes){ cx.fillStyle='#9ff3ff'; for(const x of [-9,-4.5,5,9.5]){ cx.beginPath(); cx.moveTo(x,6.8); cx.lineTo(x+1.5,8.8); cx.lineTo(x,10.8); cx.lineTo(x-1.5,8.8); cx.closePath(); cx.fill(); } }
  cx.restore(); cp(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
  if(L.thorns){ cx.fillStyle='#e6dcc8'; cx.lineWidth=1.4; for(const [x,y,a] of [[-12,7,-2.6],[-10,-1,-2.8],[12,7,-.5],[10,-1,-.3]]){ cx.beginPath(); cx.moveTo(x,y); cx.lineTo(x+Math.cos(a)*5,y+Math.sin(a)*5); cx.lineTo(x+2,y+2); cx.closePath(); cx.fill(); cx.stroke(); } }
  if(L.wisps){ cx.strokeStyle='rgba(190,160,255,.7)'; cx.lineWidth=1.6; const t=G.time*3; for(const s of [-1,1]){ cx.beginPath(); cx.moveTo(s*12,9); cx.quadraticCurveTo(s*(17+Math.sin(t)*2),2,s*14,-4); cx.stroke(); } }
  cx.beginPath(); cx.moveTo(0,-5); cx.quadraticCurveTo(-3,4,-3.8,11.3); cx.quadraticCurveTo(0,12.3,3.8,11.3); cx.quadraticCurveTo(3,4,0,-5); cx.fillStyle='#171722'; cx.fill();
  cx.fillStyle='#5a3a2a'; cx.fillRect(-5.8,1,11.6,3); cx.lineWidth=1.5; cx.strokeStyle=OUT; cx.strokeRect(-5.8,1,11.6,3); cx.fillStyle='#d9a441'; cx.fillRect(-1.4,1.2,2.8,2.6);
  if(L.fur){ const pts=[[-9,-7,4.5],[-12,-4,3.5],[-5.5,-8,3.5],[9,-7,4.5],[12,-4,3.5],[5.5,-8,3.5]]; cx.lineWidth=4.5; cx.strokeStyle=OUT; for(const p of pts){ cx.beginPath(); cx.arc(p[0],p[1],p[2],0,TAU); cx.stroke(); } cx.fillStyle='#b89366'; for(const p of pts){ cx.beginPath(); cx.arc(p[0],p[1],p[2],0,TAU); cx.fill(); } }
  rrect(cx,-7.5,-9,15,4.4,2.2); cx.fillStyle=L.scarf; cx.fill(); cx.lineWidth=2.2; cx.strokeStyle=OUT; cx.stroke();
  if(L.charm){ cx.beginPath(); cx.moveTo(0,-4.2); cx.lineTo(2.4,-1.6); cx.lineTo(0,1); cx.lineTo(-2.4,-1.6); cx.closePath(); cx.fillStyle=L.charm; cx.fill(); cx.lineWidth=1.4; cx.stroke(); }
  // Kapuzenspitze und Hörner
  cx.beginPath(); cx.moveTo(-5*f,-23.5); cx.quadraticCurveTo(-11.5*f,-29.5,-15*f,-26.5); cx.quadraticCurveTo(-10.5*f,-25,-8.5*f,-19.5); cx.closePath(); cx.fillStyle=L.cloak; cx.fill(); cx.lineWidth=2.5; cx.strokeStyle=OUT; cx.stroke();
  if(L.mask==='horn') for(const s of [-1,1]){ cx.beginPath(); cx.moveTo(s*5,-22); cx.quadraticCurveTo(s*10,-30,s*6,-35); cx.quadraticCurveTo(s*13,-29,s*10,-20); cx.closePath(); cx.fillStyle='#d8cdb6'; cx.fill(); cx.lineWidth=2.2; cx.strokeStyle=OUT; cx.stroke(); }
  if(L.mask==='fox') for(const s of [-1,1]){ cx.beginPath(); cx.moveTo(s*4,-23); cx.lineTo(s*10,-31); cx.lineTo(s*11,-20); cx.closePath(); cx.fillStyle='#e08a3c'; cx.fill(); cx.lineWidth=2.2; cx.strokeStyle=OUT; cx.stroke(); }
  ell(0,-15,11.6,11,L.cloak,3);
  cx.fillStyle='rgba(255,255,255,.1)'; cx.beginPath(); cx.ellipse(-4.5,-21,5,3.2,-.4,0,TAU); cx.fill();
  ell(lx*.6,-13.5,7.4,6.2,'#0f0f18',0);
  const m=L.mask;
  if(!m) { glowEye(-2.8+lx,-13.3+ly,L.eyes,1.9,1.3); glowEye(2.8+lx,-13.3+ly,L.eyes,1.9,1.3); }
  else if(m==='visor'){ rrect(cx,-7+lx*.5,-17.5,14,8,2.4); cx.fillStyle='#8e9aa8'; cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); cx.fillStyle='#14121c'; cx.fillRect(-5+lx*.5,-14.8,10,2); cx.fillStyle=L.eyes; cx.fillRect(-3.8+lx*.5,-14.4,7.6,1.2); }
  else { cx.save(); cx.translate(lx*.7,0);
    cx.beginPath(); cx.moveTo(-6,-17); cx.quadraticCurveTo(-6,-19.3,-3.3,-19.3); cx.lineTo(3.3,-19.3); cx.quadraticCurveTo(6,-19.3,6,-17); cx.lineTo(5.4,-12); cx.quadraticCurveTo(3.6,-7.8,0,-6.9); cx.quadraticCurveTo(-3.6,-7.8,-5.4,-12); cx.closePath();
    cx.fillStyle=m==='fox'?'#f4efe6':m==='horn'?'#d8cdb6':'#ebe2cf'; cx.fill(); cx.lineWidth=1.8; cx.strokeStyle=OUT; cx.stroke();
    if(m==='fox'){ cx.beginPath(); cx.moveTo(-5.4,-12); cx.quadraticCurveTo(-3,-14,0,-10); cx.quadraticCurveTo(3,-14,5.4,-12); cx.quadraticCurveTo(3.6,-7.8,0,-6.9); cx.quadraticCurveTo(-3.6,-7.8,-5.4,-12); cx.fillStyle='#e08a3c'; cx.fill(); }
    cx.fillStyle='#1a1420'; for(const s of [-1,1]){ cx.save(); cx.translate(s*2.7,-14.3); cx.rotate(s*.25); cx.fillRect(-1.8,-.95,3.6,1.9); cx.restore(); }
    glowEye(-2.7,-14.3,L.eyes,.9,.7); glowEye(2.7,-14.3,L.eyes,.9,.7);
    if(m==='bone'){ cx.strokeStyle='#b8382f'; cx.lineWidth=1.5; cx.beginPath(); cx.moveTo(-3.4,-18.8); cx.lineTo(-2.9,-9.6); cx.stroke(); }
    cx.restore(); }
  drawHat(L.hat,-24.5,G?G.time:0);
  cx.restore();
  drawAura(L.aura,G?G.time:0,1); if(!back) drawBow(bowA,L);
  cx.restore();
  if(noBar) return;
  const w=34; cx.fillStyle=OUT; rrect(cx,P.x-w/2-2,P.y-42,w+4,8,4); cx.fill();
  cx.fillStyle=P.hp/P.maxHp>.3?'#7fe06a':'#ff6a5a'; rrect(cx,P.x-w/2,P.y-40,Math.max(0,w*P.hp/P.maxHp),4,2); cx.fill();
  if(P.shield>0){ cx.strokeStyle='rgba(127,232,255,.55)'; cx.lineWidth=2; cx.beginPath(); cx.arc(P.x,P.y-4,20,0,TAU); cx.stroke(); }
}
function sickleBlade(g,s,col){ g.beginPath(); g.moveTo(-2*s,-1*s); g.bezierCurveTo(2*s,-16*s,22*s,-17*s,27*s,-3*s); g.bezierCurveTo(20*s,-10*s,8*s,-9*s,3*s,2*s); g.closePath();
  g.fillStyle=col||'#dfe8f2'; g.fill(); g.lineWidth=2.6*Math.min(1,s+.3); g.strokeStyle=OUT; g.stroke();
  g.strokeStyle='rgba(255,255,255,.95)'; g.lineWidth=1.4*s; g.beginPath(); g.moveTo(3*s,-8*s); g.bezierCurveTo(9*s,-14*s,19*s,-13*s,24*s,-5*s); g.stroke();
  g.strokeStyle='rgba(60,70,90,.35)'; g.lineWidth=1.6*s; g.beginPath(); g.moveTo(6*s,-2*s); g.bezierCurveTo(10*s,-7*s,17*s,-8*s,22*s,-5*s); g.stroke(); }
function sickleFull(g,s,col){ g.lineCap='round'; g.strokeStyle=OUT; g.lineWidth=5.5*s; g.beginPath(); g.moveTo(-16*s,6*s); g.lineTo(0,0); g.stroke(); g.strokeStyle='#7a4a2c'; g.lineWidth=3*s; g.stroke();
  g.strokeStyle='#3a2620'; g.lineWidth=3.2*s; for(const q of [.3,.6]){ g.beginPath(); g.moveTo(-16*s*q+1*s,6*s*q-1.5*s); g.lineTo(-16*s*q-1*s,6*s*q+1.5*s); g.stroke(); }
  g.fillStyle='#d9a441'; g.beginPath(); g.arc(-17*s,6.5*s,2.6*s,0,TAU); g.fill(); g.lineWidth=1.6*s; g.strokeStyle=OUT; g.stroke(); g.fillStyle='#8e9aa8'; g.fillRect(-2.5*s,-2.5*s,4*s,4*s); g.strokeRect(-2.5*s,-2.5*s,4*s,4*s); sickleBlade(g,s,col); }
function staffFull(g,s,col){ g.lineCap='round'; g.strokeStyle=OUT; g.lineWidth=5.5*s; g.beginPath(); g.moveTo(-18*s,7*s); g.quadraticCurveTo(0,1*s,12*s,-4*s); g.stroke(); g.strokeStyle='#8a5a32'; g.lineWidth=3*s; g.stroke();
  g.fillStyle='#6b4428'; for(const [x,y] of [[-8*s,3.5*s],[3*s,-1*s]]){ g.beginPath(); g.ellipse(x,y,2*s,1.4*s,0,0,TAU); g.fill(); }
  g.strokeStyle=OUT; g.lineWidth=4.5*s; g.beginPath(); g.arc(17*s,-6*s,6.5*s,1.9,5.2); g.stroke(); g.strokeStyle='#d9a441'; g.lineWidth=2.2*s; g.stroke();
  const t=(typeof G!=='undefined'&&G)?G.time:0; g.fillStyle=(col||'#b48cff')+'55'; g.beginPath(); g.arc(17*s,-6*s,(8+Math.sin(t*5))*s,0,TAU); g.fill();
  g.fillStyle=col||'#b48cff'; g.beginPath(); g.arc(17*s,-6*s,4.6*s,0,TAU); g.fill(); g.lineWidth=2*s; g.strokeStyle=OUT; g.stroke(); g.fillStyle='rgba(255,255,255,.8)'; g.beginPath(); g.arc(15.6*s,-7.4*s,1.5*s,0,TAU); g.fill(); }
function daggerFull(g,s,col){ g.lineCap='round'; g.lineJoin='round'; g.beginPath(); g.moveTo(2*s,-2.6*s); g.lineTo(20*s,-.8*s); g.lineTo(23*s,0); g.lineTo(20*s,.8*s); g.lineTo(2*s,2.6*s); g.closePath(); g.fillStyle='#e8eef5'; g.fill(); g.lineWidth=2.2*s; g.strokeStyle=OUT; g.stroke();
  g.strokeStyle=col||'#9aa6b4'; g.lineWidth=1.3*s; g.beginPath(); g.moveTo(4*s,0); g.lineTo(19*s,0); g.stroke();
  g.fillStyle='#d9a441'; g.beginPath(); g.rect(-.5*s,-5*s,3*s,10*s); g.fill(); g.lineWidth=1.8*s; g.strokeStyle=OUT; g.stroke(); g.strokeStyle=OUT; g.lineWidth=4.4*s; g.beginPath(); g.moveTo(-7*s,0); g.lineTo(-.5*s,0); g.stroke(); g.strokeStyle='#5a3a2a'; g.lineWidth=2.4*s; g.stroke(); }
function drawAltWeapon(a,w,L){ const ic=L&&L.bow&&ITEMS[L.bow.k]&&WT(L.bow.k)===w?ITEMS[L.bow.k].col:null; cx.save(); cx.rotate(a); cx.lineCap='round'; const busy=w==='sickle'&&G&&G.ar&&G.ar.some(q=>q.boom);
  if(w==='sickle'){ cx.translate(12,2); if(busy){ cx.strokeStyle=OUT; cx.lineWidth=5; cx.beginPath(); cx.moveTo(-8,3); cx.lineTo(0,0); cx.stroke(); cx.strokeStyle='#7a4a2c'; cx.lineWidth=2.6; cx.stroke(); } else { cx.rotate(-.35); sickleFull(cx,.62,ic); } cx.restore(); return; }
  if(w==='staff'){ cx.translate(8,0); staffFull(cx,.7,ic); cx.restore(); return; }
  if(w==='blades'){ for(const sd of [-1,1]){ cx.save(); cx.translate(7,sd*5); cx.rotate(sd*.18); daggerFull(cx,.62,ic); cx.restore(); } cx.restore(); return; }
  cx.restore(); }
function drawAltWeaponOld(a,w){ cx.save(); cx.rotate(a); cx.lineCap='round'; const busy=w==='sickle'&&G&&G.ar&&G.ar.some(q=>q.boom);
  if(w==='sickle'){ cx.translate(10,0); cx.strokeStyle=OUT; cx.lineWidth=5; cx.beginPath(); cx.moveTo(-4,3); cx.lineTo(10,-1); cx.stroke(); cx.strokeStyle='#7a4a2c'; cx.lineWidth=2.6; cx.stroke();
    if(!busy){ cx.beginPath(); cx.arc(10,7,9,-1.9,.5); cx.lineWidth=6; cx.strokeStyle=OUT; cx.stroke(); cx.lineWidth=3; cx.strokeStyle='#dfe6ee'; cx.stroke(); } }
  else if(w==='staff'){ cx.translate(6,0); cx.strokeStyle=OUT; cx.lineWidth=5; cx.beginPath(); cx.moveTo(-8,5); cx.lineTo(14,-3); cx.stroke(); cx.strokeStyle='#8a5a32'; cx.lineWidth=2.6; cx.stroke(); cx.fillStyle='rgba(180,140,255,.45)'; cx.beginPath(); cx.arc(16,-4,7,0,TAU); cx.fill(); circ(16,-4,4.2,'#b48cff',2); }
  else { for(const sd of [-1,1]){ cx.strokeStyle=OUT; cx.lineWidth=5.5; cx.beginPath(); cx.moveTo(5,sd*5); cx.lineTo(19,sd*7); cx.stroke(); cx.strokeStyle='#e8eef5'; cx.lineWidth=2.6; cx.stroke(); cx.fillStyle='#d9a441'; cx.fillRect(3,sd*5-2,4,4); } }
  cx.restore(); }
function drawBow(a,L){
  { const w=(state==='menu'||state==='end'?eqWpn():(G&&G.wpn))||'bow'; if(w!=='bow'){ drawAltWeapon(a,w,L); return; } }
  const B=L.bow, r=B.r, pull=P.target?Math.min(1,P.charge/P.interval):0;
  cx.save(); cx.rotate(a); cx.translate((curChar()==='sprout'?20:curChar()==='golem'?20:14)-P.recoil*3,0); cx.lineCap='round';
  cx.strokeStyle=OUT; cx.lineWidth=7; cx.beginPath(); cx.arc(-6,0,r,-1.15,1.15); cx.stroke();
  cx.strokeStyle=B.col; cx.lineWidth=3.6; cx.stroke();
  if(B.k==='storm'){ cx.globalAlpha=.5; cx.strokeStyle='#7fe8ff'; cx.lineWidth=6; cx.beginPath(); cx.arc(-6,0,r,-.9,.9); cx.stroke(); cx.globalAlpha=1; cx.strokeStyle='#d8f6ff'; cx.lineWidth=1.2; cx.stroke(); }
  if(B.k==='thorn'){ cx.fillStyle='#e6dcc8'; cx.strokeStyle=OUT; cx.lineWidth=1.3; for(const t of [-.7,.7]){ const x=-6+Math.cos(t)*r, y=Math.sin(t)*r; cx.beginPath(); cx.moveTo(x,y); cx.lineTo(x+Math.cos(t)*5,y+Math.sin(t)*5); cx.lineTo(x+Math.cos(t+.6)*2.5,y+Math.sin(t+.6)*2.5); cx.closePath(); cx.fill(); cx.stroke(); } }
  if(B.k==='twig'){ ell(-6+Math.cos(-1)*r+2,Math.sin(-1)*r-2,3.6,1.8,'#62d26f',1.6,.6); }
  const ex=-6+Math.cos(1.15)*r, ey=Math.sin(1.15)*r, px=-6-pull*7;
  cx.strokeStyle='#f2ead8'; cx.lineWidth=1.4; cx.beginPath(); cx.moveTo(ex,-ey); cx.lineTo(px,0); cx.lineTo(ex,ey); cx.stroke();
  if(pull>.25){ cx.strokeStyle=OUT; cx.lineWidth=4.5; cx.beginPath(); cx.moveTo(px,0); cx.lineTo(px+20,0); cx.stroke(); cx.strokeStyle='#fff8e6'; cx.lineWidth=2; cx.stroke();
    cx.fillStyle='#fff'; cx.strokeStyle=OUT; cx.lineWidth=2; cx.beginPath(); cx.moveTo(px+25,0); cx.lineTo(px+18,-4); cx.lineTo(px+18,4); cx.closePath(); cx.fill(); cx.stroke(); }
  ell(-6+r-1.5,0,3,3,'#2a2230',1.6);
  cx.restore();
}
function drawHeart(x,y,k){ cx.save(); cx.translate(x,y); cx.scale(k,k);
  const gl=cx.createRadialGradient(0,0,2,0,0,20); gl.addColorStop(0,'rgba(255,90,110,.45)'); gl.addColorStop(1,'rgba(255,90,110,0)'); cx.fillStyle=gl; cx.beginPath(); cx.arc(0,0,20,0,TAU); cx.fill();
  cx.beginPath(); cx.moveTo(0,8); cx.bezierCurveTo(-13,-1,-9,-12,0,-5); cx.bezierCurveTo(9,-12,13,-1,0,8); cx.closePath(); cx.fillStyle='#ff4a5e'; cx.fill(); cx.lineWidth=2.4; cx.lineJoin='round'; cx.strokeStyle=OUT; cx.stroke();
  cx.fillStyle='rgba(255,255,255,.75)'; cx.beginPath(); cx.ellipse(-4.5,-3.5,2.4,1.5,-.6,0,TAU); cx.fill(); cx.restore(); }
function drawMound(e){ const r=e.r, w=Math.sin(G.time*22)*2.5, er=e.st==='erupt';
  cx.save(); cx.translate(e.x+(er?Math.sin(G.time*60)*2:0),e.y+8);
  cx.fillStyle='#c99a5b'; cx.strokeStyle=OUT; cx.lineWidth=3.5; cx.beginPath(); cx.ellipse(0,0,r*1.05+w,r*.62,0,Math.PI,0); cx.closePath(); cx.fill(); cx.stroke();
  cx.fillStyle='#e3bd80'; cx.beginPath(); cx.ellipse(-r*.25,-r*.3,r*.4,r*.14,0,0,TAU); cx.fill();
  circ(r*.5,-r*.12,5,'#9a6a3a',2); circ(-r*.6,-r*.05,4,'#9a6a3a',2);
  if(er){ cx.strokeStyle='#ff9a3d'; cx.lineWidth=3; cx.beginPath(); cx.moveTo(-r*.5,-r*.1); cx.lineTo(-r*.1,-r*.4); cx.lineTo(r*.15,-r*.2); cx.lineTo(r*.45,-r*.45); cx.stroke(); }
  cx.restore(); }
