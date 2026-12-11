'use strict';
// drawEnemy, Gegner-Zeichnungen DR für K1–K6 + Skins (Kapitel-Gegner in kapitel/*.js)
function drawEnemy(e){
  const fl=e.flash>0, col=fl?'#fff':e.col;
  let sp=1;
  if(e.spawnT>0){ if(e.waveE&&e.spawnT>.55) return; if(e.spawnT>.55){ // Spawn-Wirbel
      const p=(G.time*3)%1; cx.strokeStyle='rgba(120,60,180,.5)'; cx.lineWidth=3; cx.beginPath(); cx.ellipse(e.x,e.y+4,e.r*(.5+p*.6),e.r*.25*(.5+p*.6),0,0,TAU); cx.stroke(); return; }
    const p=1-e.spawnT/.55; sp=p<.7?p/.7*1.15:lerp(1.15,1,(p-.7)/.3); }
  if(e.under){ drawMound(e); return; }
  if(e.champ){ const cc={armor:'#9fb4d8',fast:'#ff5a5a',burst:'#ffa040'}[e.champ], pr=e.r*1.45+Math.sin(G.time*6)*2; cx.fillStyle=cc+'44'; cx.beginPath(); cx.ellipse(e.x,e.y+e.r*.5,pr,pr*.45,0,0,TAU); cx.fill(); cx.strokeStyle=cc; cx.lineWidth=2.5; cx.stroke();
    cx.save(); cx.translate(e.x,e.y-e.z-e.r*1.75); cx.fillStyle=cc; cx.strokeStyle=OUT; cx.lineWidth=2; cx.beginPath(); cx.moveTo(0,-6); cx.lineTo(5,0); cx.lineTo(0,6); cx.lineTo(-5,0); cx.closePath(); cx.fill(); cx.stroke(); cx.restore(); }
  cx.save(); if(e.alpha!=null) cx.globalAlpha=Math.max(0,Math.min(1,e.alpha)); cx.translate(e.x,e.y-e.z); cx.scale(sp,sp);
  if(e.st==='dig'||e.st==='hide'||e.st==='pop'){ const k=e.sink||0; cx.translate(0,k*e.r*.9); cx.scale(1+k*.2,1-k*.75); }
  if(e.st==='beams'&&!fl){ cx.fillStyle='rgba(255,210,90,'+(.22+Math.sin(G.time*20)*.08)+')'; cx.beginPath(); cx.arc(0,-12,e.r*1.5,0,TAU); cx.fill(); }
  if(e.st==='aim'&&e.type!=='shooter') cx.translate(Math.sin(G.time*70)*1.4,0);
  if(e.frozen>0) cx.translate(Math.sin(G.time*50)*.6,0);
  DR[e.type](e,col,fl);
  cx.restore();
  if(e.frozen>0){ cx.fillStyle='rgba(170,235,255,.5)'; cx.strokeStyle='#fff'; cx.lineWidth=2.5; rrect(cx,e.x-e.r*1.25,e.y-e.r*1.5,e.r*2.5,e.r*2.3,8); cx.fill(); cx.stroke();
    cx.strokeStyle='rgba(255,255,255,.8)'; cx.beginPath(); cx.moveTo(e.x-e.r*.8,e.y-e.r*1.1); cx.lineTo(e.x-e.r*.3,e.y-e.r*1.3); cx.stroke(); }
  if(e.gate>0){ const a=Math.min(1,e.gate*2), wy=e.y-e.z-e.r*.45, wr=e.r*1.45+Math.sin(G.time*6)*2; cx.save(); cx.fillStyle='rgba(255,220,110,'+(.16*a)+')'; cx.strokeStyle='rgba(255,226,122,'+(.85*a)+')'; cx.lineWidth=3; cx.setLineDash([10,6]); cx.lineDashOffset=-G.time*30; cx.beginPath(); cx.arc(e.x,wy,wr,0,TAU); cx.fill(); cx.stroke(); cx.restore(); }
  if(e.ward>0&&e.spawnT<=0){ const a=Math.min(1,e.ward*2), wy=e.y-e.z-e.r*.35, wr=e.r*1.5+Math.sin(G.time*5)*1.5; cx.fillStyle='rgba(255,225,120,'+(.14*a)+')'; cx.strokeStyle='rgba(255,210,90,'+(.8*a)+')'; cx.lineWidth=2.5; cx.beginPath(); cx.arc(e.x,wy,wr,0,TAU); cx.fill(); cx.stroke();
    cx.fillStyle='rgba(255,245,200,'+(.9*a)+')'; for(let k=0;k<3;k++){ const q=G.time*2+k*TAU/3; cx.beginPath(); cx.arc(e.x+Math.cos(q)*wr,wy+Math.sin(q)*wr,2.2,0,TAU); cx.fill(); } }
  if(e.st==='stun'&&!e.boss||(e.boss&&e.st==='stun')){ for(let k=0;k<3;k++){ const a=G.time*6+k*TAU/3; star(e.x+Math.cos(a)*e.r*.8,e.y-e.r*1.3+Math.sin(a)*4,4); } }
  if(e.hitT>0&&!e.boss&&e.spawnT<=0){ const w=e.r*2.2, y=e.y-e.z-e.r*1.75-(e.type==='shooter'||e.type==='jumper'?6:0);
    cx.fillStyle=OUT; rrect(cx,e.x-w/2-2,y-2,w+4,8,4); cx.fill(); cx.fillStyle='#ff5a5a'; rrect(cx,e.x-w/2,y,Math.max(0,w*e.hp/e.maxHp),4,2); cx.fill(); }
}
function star(x,y,r){ cx.fillStyle='#ffe066'; cx.strokeStyle=OUT; cx.lineWidth=1.5; cx.beginPath(); for(let i=0;i<10;i++){ const a=i*Math.PI/5-Math.PI/2, rr=i%2?r*.45:r; cx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);} cx.closePath(); cx.fill(); cx.stroke(); }
function drawWolf(e,col,fl,big){ if(big) cx.scale(1.3,1.3); const r=e.r, F=c=>fl?'#fff':c, cr=e.st==='crouch', s=1+e.sq*.1, mv=Math.hypot(e.vx,e.vy)>20, run=mv?Math.sin(G.time*(big?11:15)+e.id):0, half=big&&e.hp<e.maxHp*.5;
  cx.scale((e.face||1)*s,2-s); if(cr) cx.translate(-r*.15,r*.12);
  cx.lineCap='round'; cx.strokeStyle=OUT; cx.lineWidth=r*.34+3; cx.beginPath(); cx.moveTo(-r*.85,-r*.15); cx.quadraticCurveTo(-r*1.35,-r*.35,-r*1.45,-r*(.75+run*.12)); cx.stroke(); cx.strokeStyle=F(col); cx.lineWidth=r*.34; cx.stroke();
  if(!fl){ cx.strokeStyle=big?'#dfe4ff':'#8a86b0'; cx.lineWidth=r*.16; cx.beginPath(); cx.moveTo(-r*1.38,-r*(.6+run*.1)); cx.lineTo(-r*1.45,-r*(.75+run*.12)); cx.stroke(); }
  for(const [x,ph] of [[-r*.6,1],[-r*.3,-1],[r*.35,-1],[r*.62,1]]){ const dy=run*ph*r*.12; rrect(cx,x-r*.11,r*.15,r*.22,r*.55+dy,r*.08); cx.fillStyle=F(big?'#3c3f66':'#363250'); cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke(); }
  ell(0,-r*.08,r*1.0,r*.58,F(col),3);
  if(!fl){ ell(r*.3,-r*.28,r*.5,r*.42,big?'#c8d0ff':'#6f6a96',0); ell(-r*.3,-r*.4,r*.35,r*.12,'rgba(255,255,255,.18)',0); }
  cx.save(); cx.translate(r*.78,-r*.48+(cr?r*.12:0));
  for(const ex of [-.18,.14]){ cx.beginPath(); cx.moveTo(r*(ex-.12),-r*.22); cx.lineTo(r*(ex+.02),-r*.62); cx.lineTo(r*(ex+.14),-r*.2); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke(); }
  ell(0,0,r*.42,r*.36,F(col),3); ell(r*.36,r*.1,r*.26,r*.16,F(big?'#7a7fb0':'#5f5a86'),2.6); circ(r*.6,r*.05,r*.075,OUT,0);
  if(big&&!fl){ cx.strokeStyle='#eef0ff'; cx.lineWidth=2.2; cx.beginPath(); cx.arc(-r*.02,-r*.14,r*.12,-.4,2.2); cx.stroke(); }
  const hot=cr||e.st==='leap'||e.st==='pounce'||half, ec=fl?'#fff':hot?'#ff5a5a':'#ffe066'; ell(r*.12,-r*.08,r*.1,r*.07,ec,0); if(!fl){ cx.fillStyle=hot?'rgba(255,90,90,.35)':'rgba(255,230,100,.3)'; cx.beginPath(); cx.arc(r*.12,-r*.08,r*.2,0,TAU); cx.fill(); }
  if(cr||e.st==='howl'){ cx.fillStyle=F('#2a1a2a'); cx.beginPath(); cx.moveTo(r*.3,r*.2); cx.lineTo(r*.6,r*.24); cx.lineTo(r*.32,r*.34); cx.closePath(); cx.fill(); }
  cx.restore(); }
const DR={
  rival(e,col,fl){ rivDraw(e,col,fl); },
  blob(e,col,fl){
    const h=e.hop, st=h<.55?Math.sin(h/.55*Math.PI):0, land=h>=.55?Math.sin((h-.55)/.45*Math.PI):0;
    const sx=1-st*.1+land*.16+e.sq*.22, sy=1/sx; cx.translate(0,-st*7); cx.scale(sx,sy);
    const r=e.r; if(e.skin==='bog'){ drawSwampSkin(e,col,fl,'blob'); return; } if(e.skin){ drawBlobSkin(e,col,fl,r); return; }
    cx.beginPath(); cx.moveTo(-r*1.05,r*.6); cx.bezierCurveTo(-r*1.2,-r*1.05,r*1.2,-r*1.05,r*1.05,r*.6); cx.quadraticCurveTo(0,r*.85,-r*1.05,r*.6); cx.closePath();
    cx.fillStyle=col; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ ell(-r*.42,-r*.38,r*.24,r*.14,'rgba(255,255,255,.65)',0,-.5); ell(0,r*.45,r*.7,r*.16,'rgba(80,30,140,.25)',0); }
    const lx=clamp((P.x-e.x)/60,-1,1)*2.2; eyes(0,-r*.05,r*.33,lx,0,.95,fl);
  },
  whirl(e,col,fl){
    const r=e.r, t=G.time*9+e.id, spin=e.st==='spin';
    for(let k=3;k>=0;k--){ const y=-r*1.05+k*r*.48, w=r*(1.2-k*.24)*(spin?1.12:1), o=Math.sin(t+k*1.3)*3; ell(o,y,w,r*.3,fl?'#fff':k%2?col:'#c49a5e',2.5); }
    if(!fl){ cx.strokeStyle='rgba(255,255,255,.55)'; cx.lineWidth=1.8; cx.beginPath(); cx.arc(Math.sin(t)*3,-r*.6,r*.6,.2+t%TAU,1.6+t%TAU); cx.stroke(); }
    eyes(Math.sin(t+1.3)*3,-r*.6,r*.3,0,0,.8,fl);
  },
  scarab(e,col,fl){ drawBeetle(e,col,fl,true); },
  gbeetle(e,col,fl){ const r=e.r; if(e.st==='dig'){ const k=e.sink||0; cx.translate(0,k*r); cx.scale(1,1-k*.8); }
    if(!fl){ cx.fillStyle='rgba(255,230,110,'+(.25+Math.sin(G.time*10)*.1)+')'; cx.beginPath(); cx.arc(0,0,r*1.9,0,TAU); cx.fill(); }
    cx.scale(e.face||1,1); const st=Math.sin(G.time*40)*2;
    for(const x of [-.55,0,.55]) ell(r*x+st*.4,r*.72,r*.15,r*.11,fl?'#fff':OUT,0);
    ell(0,0,r*1.15,r*.88,fl?'#fff':col,3); if(!fl){ ell(-r*.4,-r*.38,r*.35,r*.14,'rgba(255,255,255,.55)',0,-.2); }
    cx.beginPath(); cx.moveTo(-r*.2,-r*1.45); cx.lineTo(r*.25,-r*.65); cx.lineTo(-r*.2,-r*.25); cx.lineTo(-r*.6,-r*.75); cx.closePath(); cx.fillStyle=fl?'#fff':'#62f0ff'; cx.fill(); cx.lineWidth=2.5; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='#fff'; cx.beginPath(); cx.moveTo(-r*.25,-r*1.2); cx.lineTo(-r*.05,-r*.75); cx.lineTo(-r*.35,-r*.7); cx.closePath(); cx.fill(); }
    circ(r*.62,-r*.05,r*.24,'#fff',2); if(!fl) circ(r*.68,-r*.02,r*.11,OUT,0); },
  snail(e,col,fl){ const r=e.r; cx.scale(e.face||1,1); const w=Math.sin(G.time*5+e.id)*1.5;
    ell(0,r*.45,r*1.15+w,r*.42,fl?'#fff':'#7a3a2a',3); cx.beginPath(); cx.arc(-r*.15,-r*.05,r*.78,0,TAU); cx.fillStyle=fl?'#fff':'#3a2a2a'; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='#ff8a3d'; cx.lineWidth=2.5; cx.beginPath(); cx.arc(-r*.15,-r*.05,r*.45,.5,5.2); cx.stroke(); cx.beginPath(); cx.arc(-r*.15,-r*.05,r*.2,0,4); cx.stroke(); }
    cx.beginPath(); cx.moveTo(r*.6,r*.2); cx.quadraticCurveTo(r*.9,-r*.6,r*.75,-r*.9); cx.lineWidth=5; cx.strokeStyle=OUT; cx.stroke(); cx.lineWidth=2.5; cx.strokeStyle=fl?'#fff':col; cx.stroke(); circ(r*.75,-r*.95,r*.17,'#ffe066',2); },
  bat(e,col,fl){ const r=e.r, fl2=Math.sin(G.time*22+e.id)*.5; cx.scale(e.face||1,1);
    for(const sd of [-1,1]){ cx.save(); cx.scale(sd,1); cx.rotate(fl2*.6); cx.beginPath(); cx.moveTo(r*.3,0); cx.quadraticCurveTo(r*1.4,-r*1.1,r*2,-r*.2); cx.lineTo(r*1.5,r*.1); cx.lineTo(r*1.25,-r*.15); cx.lineTo(r*.95,r*.25); cx.closePath(); cx.fillStyle=fl?'#fff':'#4a2a3a'; cx.fill(); cx.lineWidth=2.5; cx.strokeStyle=OUT; cx.stroke(); cx.restore(); }
    ell(0,0,r*.75,r*.7,fl?'#fff':col,2.5); for(const sd of [-1,1]){ cx.beginPath(); cx.moveTo(sd*r*.25,-r*.5); cx.lineTo(sd*r*.45,-r*1.05); cx.lineTo(sd*r*.6,-r*.4); cx.closePath(); cx.fillStyle=fl?'#fff':col; cx.fill(); cx.lineWidth=2; cx.stroke(); }
    ell(-r*.25,-r*.1,r*.14,r*.12,fl?'#fff':'#ff6a2b',0); ell(r*.25,-r*.1,r*.14,r*.12,fl?'#fff':'#ff6a2b',0); },
  guard(e,col,fl){ const r=e.r; ell(-r*.45,r*.75,r*.3,r*.16,fl?'#fff':'#2a2030',2.5); ell(r*.45,r*.75,r*.3,r*.16,fl?'#fff':'#2a2030',2.5);
    rrect(cx,-r*.8,-r*.95,r*1.6,r*1.7,r*.35); cx.fillStyle=fl?'#fff':col; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    ell(-r*.25,-r*.45,r*.13,r*.09,fl?'#fff':'#ffb13b',0); ell(r*.25,-r*.45,r*.13,r*.09,fl?'#fff':'#ffb13b',0);
    const fa=e.fa||0, low=e.st==='wind'||e.open>0; cx.save(); cx.scale(e.face||1,1); if(low){ cx.translate(0,r*.5); cx.globalAlpha*=.6; } const lx=Math.abs(Math.cos(fa))*r*.95, ly=Math.sin(fa)*r*.5; cx.translate(lx,ly); cx.rotate(Math.sin(fa)*.4);
    cx.beginPath(); cx.moveTo(-r*.3,-r*1.05); cx.lineTo(r*.35,-r*.85); cx.lineTo(r*.35,r*.75); cx.lineTo(-r*.3,r*.95); cx.closePath(); cx.fillStyle=fl?'#fff':'#2a2232'; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='#ff8a3d'; cx.lineWidth=2.5; cx.beginPath(); cx.moveTo(-r*.15,-r*.75); cx.lineTo(r*.2,-r*.6); cx.lineTo(r*.2,r*.5); cx.lineTo(-r*.15,r*.65); cx.closePath(); cx.stroke(); } cx.restore(); },
  brute(e,col,fl){ drawGolem(e,col,fl,1); },
  spark(e,col,fl){ const r=e.r, t=G.time*8+e.id; cx.translate(0,-10+Math.sin(t*.6)*3);
    if(!fl){ cx.fillStyle='rgba(255,230,100,'+(.22+.1*Math.sin(t))+')'; cx.beginPath(); cx.arc(0,0,r*1.7,0,TAU); cx.fill();
      cx.strokeStyle='#fff6a0'; cx.lineWidth=2; for(let k=0;k<3;k++){ const a=t*.4+k*TAU/3; cx.beginPath(); cx.moveTo(Math.cos(a)*r*1.1,Math.sin(a)*r*1.1); cx.lineTo(Math.cos(a+.25)*r*1.5,Math.sin(a+.25)*r*1.5); cx.lineTo(Math.cos(a+.1)*r*1.8,Math.sin(a+.1)*r*1.8); cx.stroke(); } }
    const s=1+e.sq*.2; cx.scale(s,2-s); ell(0,0,r,r,fl?'#fff':col,3); ell(-r*.3,-r*.3,r*.35,r*.3,'#fffbe0',0);
    cx.scale(e.face||1,1); ell(r*.25,-r*.05,r*.14,r*.2,OUT,0); ell(r*.6,-r*.05,r*.12,r*.18,OUT,0); },
  pylon(e,col,fl){ const r=e.r, act=e.bs===2, s=1+e.sq*.1;
    cx.fillStyle='rgba(0,0,0,.22)'; cx.beginPath(); cx.ellipse(0,r*.7,r*1.1,r*.4,0,0,TAU); cx.fill(); cx.scale(s,2-s);
    cx.lineWidth=3; cx.strokeStyle=OUT; cx.fillStyle=fl?'#fff':'#4a4e68'; rrect(cx,-r,r*.1,r*2,r*.7,5); cx.fill(); cx.stroke();
    cx.beginPath(); cx.moveTo(-r*.62,r*.2); cx.lineTo(-r*.42,-r*1.6); cx.lineTo(r*.42,-r*1.6); cx.lineTo(r*.62,r*.2); cx.closePath(); cx.fillStyle=fl?'#fff':col; cx.fill(); cx.stroke();
    if(!fl){ cx.strokeStyle='rgba(217,164,65,.8)'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.2,-r*1.2); cx.lineTo(r*.1,-r*.8); cx.lineTo(-r*.1,-r*.5); cx.lineTo(r*.2,-r*.1); cx.stroke(); }
    const cy=-r*2.15+Math.sin(G.time*3+e.id)*2; if(!fl&&(e.bs||act)){ cx.fillStyle='rgba(255,230,100,'+(act?.45:.2+.15*Math.sin(G.time*30))+')'; cx.beginPath(); cx.arc(0,cy,r*.95,0,TAU); cx.fill(); }
    cx.beginPath(); cx.moveTo(0,cy-r*.6); cx.lineTo(r*.38,cy); cx.lineTo(0,cy+r*.55); cx.lineTo(-r*.38,cy); cx.closePath(); cx.fillStyle=fl?'#fff':act?'#fff6a0':'#ffd23f'; cx.fill(); cx.lineWidth=2.5; cx.stroke(); },
  boss5(e,col,fl){ const r=e.r, t=G.time, bob=Math.sin(t*2.2)*4; const ec=e.p2?'#ff8a5a':'#ffe66a';
    cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(0,r*.9,r*.9,r*.28,0,0,TAU); cx.fill();
    cx.translate(0,-16+bob); cx.scale((e.face||1)*(1+e.sq*.1),1-e.sq*.1);
    if(!fl){ cx.fillStyle='rgba(255,230,110,'+(.1+.06*Math.sin(t*9))+')'; cx.beginPath(); cx.arc(0,-r*.2,r*1.55,0,TAU); cx.fill(); }
    cx.beginPath(); cx.moveTo(-r*.5,-r*.7); cx.quadraticCurveTo(-r*1.05,r*.1,-r*.95,r*.8); for(let k=0;k<6;k++){ const x0=-r*.95+k*r*1.9/6; cx.lineTo(x0+r*.16,r*(.62+.08*Math.sin(t*5+k))); cx.lineTo(x0+r*1.9/6,r*.82); } cx.quadraticCurveTo(r*1.05,r*.1,r*.5,-r*.7); cx.closePath();
    cx.fillStyle=fl?'#fff':col; cx.fill(); cx.lineWidth=4; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='#22213e'; cx.beginPath(); cx.moveTo(-r*.18,-r*.5); cx.lineTo(r*.18,-r*.5); cx.lineTo(r*.28,r*.75); cx.lineTo(-r*.28,r*.75); cx.closePath(); cx.fill();
      cx.strokeStyle='#d9a441'; cx.lineWidth=3; cx.beginPath(); cx.moveTo(-r*.62,-r*.45); cx.quadraticCurveTo(0,-r*.15,r*.62,-r*.45); cx.stroke();
      cx.strokeStyle=ec; cx.lineWidth=2.5; cx.beginPath(); cx.moveTo(-r*.05,-r*.3); cx.lineTo(r*.12,r*.05); cx.lineTo(-r*.08,r*.15); cx.lineTo(r*.1,r*.55); cx.stroke(); }
    for(const sd of [-1,1]){ const a=t*2.6+(sd>0?0:Math.PI), ox=sd*r*.95+Math.cos(a)*6, oy=-r*.05+Math.sin(a)*6; ell(ox,oy,r*.2,r*.2,fl?'#fff':'#fff6a0',2.5); if(!fl){ cx.fillStyle='rgba(255,230,110,.3)'; cx.beginPath(); cx.arc(ox,oy,r*.34,0,TAU); cx.fill(); } }
    ell(0,-r*.85,r*.46,r*.42,fl?'#fff':col,4); ell(r*.06,-r*.8,r*.32,r*.27,'#0f0f1c',0);
    glowEye(-r*.06,-r*.84,ec,r*.08,r*.06); glowEye(r*.2,-r*.84,ec,r*.08,r*.06);
    cx.fillStyle=fl?'#fff':'#ffd23f'; cx.strokeStyle=OUT; cx.lineWidth=2.5; cx.beginPath(); cx.moveTo(-r*.42,-r*1.12); for(let k=0;k<5;k++){ const x=-r*.42+k*r*.21; cx.lineTo(x+r*.05,-r*(1.45+(k===2?.22:k%2?.05:.14))); cx.lineTo(x+r*.21,-r*1.12); } cx.closePath(); cx.fill(); cx.stroke();
    if(!fl&&(e.st==='cast'||e.st==='spiral')){ cx.fillStyle='rgba(255,230,90,'+(.2+Math.sin(t*20)*.08)+')'; cx.beginPath(); cx.arc(0,-r*.2,r*1.7,0,TAU); cx.fill(); } },
  boss6(e,col,fl){ const r=e.r, t=G.time, ec=e.p2?'#ffb03a':'#b8ff7a', s=1+e.sq*.12;
    cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(0,r*.55,r*1.1,r*.3,0,0,TAU); cx.fill();
    cx.scale((e.face||1)*s,2-s);
    cx.beginPath(); cx.moveTo(-r*1.05,r*.5); cx.quadraticCurveTo(-r*1.15,-r*.6,-r*.2,-r*.95); cx.quadraticCurveTo(r*.9,-r*1.05,r*1.08,r*.1); cx.quadraticCurveTo(r*1.1,r*.5,r*.9,r*.55); cx.closePath();
    cx.fillStyle=fl?'#fff':col; cx.fill(); cx.lineWidth=4; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='#2e4a2a'; for(const [x,y,rr] of [[-.6,-.3,.22],[.5,-.55,.18],[-.1,-.7,.15],[.75,.05,.16]]){ cx.beginPath(); cx.arc(x*r,y*r,rr*r,0,TAU); cx.fill(); }
      cx.strokeStyle='#5a7a3a'; cx.lineWidth=2.5; for(let i=0;i<7;i++){ const x=-r*.8+i*r*.27, y0=r*.35; cx.beginPath(); cx.moveTo(x,y0-r*.1); cx.quadraticCurveTo(x+3,y0+8+Math.sin(t*3+i)*3,x+1,y0+16+Math.sin(t*2+i)*4); cx.stroke(); }
      for(const [x,h] of [[-.35,.55],[-.15,.7],[.2,.6]]){ cx.strokeStyle=OUT; cx.lineWidth=4; cx.beginPath(); cx.moveTo(x*r,-r*.85); cx.lineTo(x*r+2,-r*(.85+h)); cx.stroke(); cx.strokeStyle='#7a9a4a'; cx.lineWidth=2; cx.stroke(); cx.fillStyle='#7a4a2c'; cx.beginPath(); cx.ellipse(x*r+2,-r*(.85+h),3,6,0,0,TAU); cx.fill(); } }
    cx.beginPath(); cx.moveTo(r*.05,-r*.55); cx.quadraticCurveTo(r*.75,-r*.6,r*.78,-r*.05); cx.quadraticCurveTo(r*.7,r*.3,r*.35,r*.3); cx.quadraticCurveTo(r*.05,r*.25,r*.05,-r*.55); cx.closePath(); cx.fillStyle=fl?'#fff':'#e8dcc0'; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='rgba(90,70,50,.5)'; cx.lineWidth=1.5; cx.beginPath(); cx.moveTo(r*.42,-r*.5); cx.lineTo(r*.38,-r*.32); cx.stroke(); }
    glowEye(r*.28,-r*.18,ec,r*.1,r*.08); glowEye(r*.6,-r*.2,ec,r*.09,r*.075);
    cx.fillStyle=OUT; cx.beginPath(); cx.ellipse(r*.45,r*.12,r*.16,r*.05,0,0,TAU); cx.fill();
    if(!fl&&(e.st==='cast'||e.st==='spray')){ cx.fillStyle='rgba(150,255,120,'+(.15+Math.sin(t*18)*.08)+')'; cx.beginPath(); cx.arc(0,-r*.2,r*1.6,0,TAU); cx.fill(); } },
  boss4(e,col,fl){ const r=e.r, t=G.time; let sx=1+e.sq*.12, sy=1-e.sq*.12; if(e.st==='roar') sx+=Math.sin(t*30)*.04; cx.scale(sx*(e.face||1),sy);
    for(const sd of [-1,1]){ ell(sd*r*1.05,-r*.05+Math.sin(t*3+sd)*3,r*.42,r*.48,fl?'#fff':'#4a3434',3.5); if(!fl){ cx.strokeStyle='#ff8a3d'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(sd*r*1.15,-r*.3); cx.lineTo(sd*r*.95,r*.05); cx.stroke(); } }
    cx.beginPath(); cx.moveTo(-r*.95,r*.85); cx.lineTo(-r*.75,-r*.7); cx.lineTo(r*.75,-r*.7); cx.lineTo(r*.95,r*.85); cx.closePath(); cx.fillStyle=fl?'#fff':col; cx.fill(); cx.lineWidth=4; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle=e.p2?'#ffe066':'#ff6a2b'; cx.lineWidth=3; cx.beginPath(); cx.moveTo(-r*.4,r*.7); cx.lineTo(-r*.2,r*.2); cx.lineTo(-r*.45,-r*.2); cx.moveTo(r*.3,r*.75); cx.lineTo(r*.15,r*.3); cx.lineTo(r*.4,0); cx.moveTo(0,-r*.1); cx.lineTo(r*.05,r*.35); cx.stroke();
      cx.fillStyle='rgba(255,120,40,.35)'; cx.beginPath(); cx.arc(0,r*.1,r*.35+Math.sin(t*6)*3,0,TAU); cx.fill(); }
    ell(0,-r*.95,r*.55,r*.45,fl?'#fff':'#2a1e1e',4);
    for(const [c2,s2] of [['#ff6a2b',1],['#ffb13b',.7],['#ffe066',.4]]){ const f2=1+Math.sin(t*12+s2*4)*.12; cx.beginPath(); cx.moveTo(-r*.5*s2,-r*1.25); cx.quadraticCurveTo(-r*.4*s2,-r*(1.25+.5*s2*f2),0,-r*(1.3+.9*s2*f2)); cx.quadraticCurveTo(r*.4*s2,-r*(1.25+.5*s2*f2),r*.5*s2,-r*1.25); cx.closePath(); cx.fillStyle=fl?'#fff':c2; cx.fill(); if(s2===1){ cx.lineWidth=2.5; cx.strokeStyle=OUT; cx.stroke(); } }
    const ec=e.p2?'#ffffff':'#ffe066'; ell(-r*.22,-r*.95,r*.13,r*.08,fl?'#fff':ec,0); ell(r*.22,-r*.95,r*.13,r*.08,fl?'#fff':ec,0);
    if(!fl&&e.st==='cast'){ cx.fillStyle='rgba(255,140,60,'+(.25+Math.sin(t*20)*.1)+')'; cx.beginPath(); cx.arc(0,-r*.2,r*1.55,0,TAU); cx.fill(); } },
  wraith(e,col,fl){ const r=e.r, t=G.time*4+e.id, bob=Math.sin(t)*3; cx.translate(0,-6+bob); cx.scale(e.face,1);
    cx.beginPath(); cx.moveTo(-r,r*.2); cx.quadraticCurveTo(-r*1.05,-r*1.3,0,-r*1.35); cx.quadraticCurveTo(r*1.05,-r*1.3,r,r*.2);
    for(let k=0;k<=4;k++){ const x=r-k*r*.5, y=r*.85+Math.sin(t*1.6+k)*r*.18+(k%2?-r*.2:0); cx.lineTo(x,y); } cx.closePath();
    cx.fillStyle=fl?'#fff':col; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ ell(0,-r*.35,r*.62,r*.5,'#24324d',0); ell(-r*.45,-r*.9,r*.2,r*.1,'rgba(255,255,255,.6)',0,-.5); }
    const ec=e.st==='appear'?'#fff':'#7ff0ff'; ell(-r*.22,-r*.38,r*.13,r*.17,fl?'#fff':ec,0); ell(r*.24,-r*.38,r*.13,r*.17,fl?'#fff':ec,0); },
  golem(e,col,fl){ drawGolem(e,col,fl,1); },
  colossus(e,col,fl){ drawGolem(e,col,fl,1); },
  shard(e,col,fl){ const r=e.r, t=G.time*8+e.id; cx.rotate(Math.sin(t)*.15); cx.beginPath(); cx.moveTo(0,-r*1.5); cx.lineTo(r*.95,-r*.1); cx.lineTo(0,r*.9); cx.lineTo(-r*.95,-r*.1); cx.closePath();
    cx.fillStyle=fl?'#fff':col; cx.fill(); cx.lineWidth=2.8; cx.strokeStyle=OUT; cx.stroke(); if(!fl){ cx.fillStyle='rgba(255,255,255,.7)'; cx.beginPath(); cx.moveTo(-r*.2,-r*1.1); cx.lineTo(-r*.6,-r*.15); cx.lineTo(-r*.25,-r*.2); cx.closePath(); cx.fill(); }
    eyes(0,-r*.15,r*.3,0,0,.6,fl); },
  boss3(e,col,fl){ const r=e.r, t=G.time*3, fy=Math.sin(t)*4; let sx=1,sy=1; if(e.st==='roar') sx=1+Math.sin(G.time*30)*.04; sx+=e.sq*.12; sy-=e.sq*.12;
    cx.translate(0,-10+fy); cx.scale(sx*(e.face||1),sy);
    for(let k=0;k<3;k++){ const a=t*.9+k*TAU/3, x=Math.cos(a)*r*1.45, y=Math.sin(a)*r*.5-r*.2; cx.save(); cx.translate(x,y); cx.rotate(a); cx.beginPath(); cx.moveTo(0,-9); cx.lineTo(5,0); cx.lineTo(0,9); cx.lineTo(-5,0); cx.closePath(); cx.fillStyle=fl?'#fff':'#bfe8ff'; cx.fill(); cx.lineWidth=2.2; cx.strokeStyle=OUT; cx.stroke(); cx.restore(); }
    cx.beginPath(); cx.moveTo(-r*.95,r*.95); cx.lineTo(-r*.6,-r*.55); cx.lineTo(r*.6,-r*.55); cx.lineTo(r*.95,r*.95); cx.quadraticCurveTo(0,r*.75,-r*.95,r*.95); cx.closePath(); cx.fillStyle=fl?'#fff':col; cx.fill(); cx.lineWidth=4; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='#dff4ff'; cx.beginPath(); cx.moveTo(-r*.3,-r*.5); cx.lineTo(r*.3,-r*.5); cx.lineTo(0,r*.6); cx.closePath(); cx.fill(); cx.strokeStyle='rgba(43,33,53,.4)'; cx.lineWidth=2; cx.stroke(); }
    for(const s of [-1,1]){ cx.save(); cx.translate(s*r*.85,-r*.25); ell(0,0,r*.32,r*.26,fl?'#fff':'#9fd2f0',3.5); cx.restore(); }
    ell(0,-r*.85,r*.52,r*.45,fl?'#fff':'#2f3b66',4);
    if(!fl){ cx.fillStyle='#e8f6ff'; cx.strokeStyle=OUT; cx.lineWidth=2.5; for(const x of [-.32,-.1,.12,.32]){ cx.beginPath(); cx.moveTo(r*x-5,-r*.62); cx.lineTo(r*x,-r*.62+16+Math.abs(x)*-10); cx.lineTo(r*x+5,-r*.62); cx.closePath(); cx.fill(); cx.stroke(); } }
    cx.fillStyle=fl?'#fff':'#7fd6ff'; cx.strokeStyle=OUT; cx.lineWidth=3; for(const [x,h] of [[-.38,.55],[-.13,.8],[.13,.8],[.38,.55]]){ cx.beginPath(); cx.moveTo(r*x-7,-r*1.15); cx.lineTo(r*x,-r*(1.15+h)); cx.lineTo(r*x+7,-r*1.15); cx.closePath(); cx.fill(); cx.stroke(); }
    const ec=e.p2?'#ff5a6a':'#9ff4ff'; ell(-r*.2,-r*.9,r*.12,r*.07,fl?'#fff':ec,0); ell(r*.2,-r*.9,r*.12,r*.07,fl?'#fff':ec,0);
    if(!fl&&(e.st==='cast'||e.st==='nova')){ cx.fillStyle='rgba(160,230,255,'+(.25+Math.sin(G.time*20)*.1)+')'; cx.beginPath(); cx.arc(0,-r*.2,r*1.5,0,TAU); cx.fill(); } },
  boss2(e,col,fl){
    const r=e.r; let sx=1,sy=1;
    if(e.st==='crouch'){ const p=1-e.t/.45; sx=1+p*.2; sy=1-p*.2; } else if(e.air){ sx=.9; sy=1.12; } sx+=e.sq*.12; sy-=e.sq*.12;
    cx.scale(sx*(e.face||1),sy);
    ell(-r*.55,r*.7,r*.36,r*.17,fl?'#fff':'#8a5a32',3); ell(r*.55,r*.7,r*.36,r*.17,fl?'#fff':'#8a5a32',3);
    for(const s of [-1,1]){ rrect(cx,s*r*1.05-r*.22,-r*.45,r*.44,r*.75,r*.18); cx.fillStyle=fl?'#fff':'#c48a4a'; cx.fill(); cx.lineWidth=3.5; cx.strokeStyle=OUT; cx.stroke(); }
    cx.beginPath(); cx.moveTo(-r*.8,r*.65); cx.lineTo(-r*.62,-r*.55); cx.lineTo(r*.62,-r*.55); cx.lineTo(r*.8,r*.65); cx.closePath(); cx.fillStyle=col; cx.fill(); cx.lineWidth=4; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='#9a6a3a'; cx.lineWidth=2.5; cx.beginPath(); cx.moveTo(-r*.3,r*.5); cx.lineTo(-r*.15,r*.1); cx.lineTo(-r*.35,-r*.2); cx.moveTo(r*.4,r*.45); cx.lineTo(r*.25,0); cx.stroke();
      cx.fillStyle='#3fb6c9'; cx.fillRect(-r*.5,-r*.1,r,r*.16); cx.fillStyle='#ffd23f'; cx.fillRect(-r*.5,r*.06,r,r*.08); }
    rrect(cx,-r*.6,-r*1.35,r*1.2,r*.85,r*.2); cx.fillStyle=fl?'#fff':'#e0b06a'; cx.fill(); cx.lineWidth=4; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='#3fb6c9'; for(const x of [-.45,-.15,.15]){ cx.fillRect(r*x,-r*1.33,r*.15,r*.22); } cx.fillStyle='#ffd23f'; cx.beginPath(); cx.moveTo(-r*.12,-r*1.35); cx.lineTo(0,-r*1.62); cx.lineTo(r*.12,-r*1.35); cx.closePath(); cx.fill(); cx.lineWidth=2.5; cx.stroke(); }
    const ec=e.p2?'#ff4a3d':'#7fe8ff'; ell(-r*.24,-r*.92,r*.14,r*.09,fl?'#fff':ec,2.5); ell(r*.24,-r*.92,r*.14,r*.09,fl?'#fff':ec,2.5);
    cx.fillStyle=fl?'#fff':'#3a2230'; cx.fillRect(-r*.25,-r*.7,r*.5,r*.08);
  },
  shooter(e,col,fl){
    if(e.skin==='glow'){ drawSwampSkin(e,col,fl,'shooter'); return; } if(e.skin&&e.skin!=='cactus'){ drawShooterSkin(e,col,fl); return; }
    if(e.skin==='cactus'){ const r=e.r, aim=e.st==='aim', sq=e.sq*.25; cx.scale(1+sq,1-sq);
      const f=fl?'#fff':col; cx.fillStyle=f; cx.strokeStyle=OUT; cx.lineWidth=3;
      rrect(cx,-r*1.15,-r*.75,r*.5,r*.9,r*.25); cx.fill(); cx.stroke(); rrect(cx,r*.65,-r*.95,r*.5,r*.9,r*.25); cx.fill(); cx.stroke();
      rrect(cx,-r*.6,-r*1.2,r*1.2,r*2,r*.6); cx.fill(); cx.stroke();
      if(!fl){ cx.strokeStyle='rgba(255,255,255,.7)'; cx.lineWidth=1.4; for(const [x,y] of [[-.4,-.7],[.35,-.4],[-.3,.3],[.4,.5]]){ cx.beginPath(); cx.moveTo(r*x,r*y); cx.lineTo(r*x+3,r*y-3); cx.stroke(); } }
      eyes(0,-r*.2,r*.25,(P.x<e.x?-1:1)*1.5,0,.85,fl);
      circ(0,-r*1.25,r*.32,fl?'#fff':aim&&Math.sin(G.time*30)>0?'#fff':'#ff7aa8',2.5); return; }
    const r=e.r, aim=e.st==='aim', pul=aim?Math.sin(G.time*45)*.06:0; const sq=e.sq*.25;
    cx.scale(1+sq,1-sq);
    rrect(cx,-r*.55,-r*.2,r*1.1,r*1.05,7); cx.fillStyle=fl?'#fff':'#fff0d6'; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    eyes(0,r*.35,r*.24,(P.x<e.x?-1:1)*1.5,0,.85,fl);
    cx.save(); cx.scale(1+pul,1+pul);
    cx.beginPath(); cx.moveTo(-r*1.2,0); cx.bezierCurveTo(-r*1.25,-r*1.45,r*1.25,-r*1.45,r*1.2,0); cx.quadraticCurveTo(0,r*.3,-r*1.2,0); cx.closePath();
    cx.fillStyle=fl?'#fff':aim&&Math.sin(G.time*30)>0?'#ff9b9b':col; cx.fill(); cx.stroke();
    if(!fl) for(const [a,b,c] of [[-.5,-.6,.2],[.35,-.75,.23],[.72,-.28,.14],[-.85,-.22,.12]]) circ(r*a,r*b,r*c,'#fff',0);
    cx.restore();
  },
  charger(e,col,fl){ if(e.skin==='croc'){ drawSwampSkin(e,col,fl,'charger'); return; } if(e.skin){ drawChargerSkin(e,col,fl); return; } drawBeetle(e,col,fl,false); },
  elite(e,col,fl){ drawBeetle(e,col,fl,true); },
  jumper(e,col,fl){
    if(e.skin){ drawJumperSkin(e,col,fl); return; }
    const r=e.r; let sx=1,sy=1;
    if(e.st==='crouch'){ const p=1-e.t/.38; sx=1+p*.25; sy=1-p*.25; } else if(e.air){ sx=.88; sy=1.15; } sx+=e.sq*.2; sy-=e.sq*.2;
    cx.scale(sx*e.face,sy);
    ell(-r*.85,r*.6,r*.42,r*.22,fl?'#fff':'#e57f1f',2.5); ell(r*.85,r*.6,r*.42,r*.22,fl?'#fff':'#e57f1f',2.5);
    ell(0,0,r*1.12,r*.88,col,3); if(!fl) ell(0,r*.3,r*.66,r*.38,'#ffe1b5',0);
    circ(-r*.48,-r*.72,r*.4,col,3); circ(r*.48,-r*.72,r*.4,col,3);
    if(!fl){ circ(-r*.48,-r*.74,r*.22,'#fff',0); circ(r*.48,-r*.74,r*.22,'#fff',0); circ(-r*.42,-r*.72,r*.13,OUT,0); circ(r*.54,-r*.72,r*.13,OUT,0); }
    cx.strokeStyle=OUT; cx.lineWidth=2.2; cx.beginPath(); cx.arc(0,-r*.05,r*.35,.3,Math.PI-.3); cx.stroke();
  },
  mortar(e,col,fl){
    if(e.skin){ drawMortarSkin(e,col,fl); return; }
    const r=e.r, ch=e.st==='charge'?1-e.t/.5:0, s=1+ch*.2+Math.sin(G.time*40)*ch*.04-e.sq*.15;
    ell(-r*.7,r*.75,r*.35,r*.15,fl?'#fff':'#6b4a3a',2); ell(r*.7,r*.75,r*.35,r*.15,fl?'#fff':'#6b4a3a',2);
    cx.save(); cx.scale(1/s*1.0+(s-1)*.3+ (s>1?.15:0),s);
    ell(-r*.35,-r*1.15,r*.5,r*.2,fl?'#fff':'#5fd068',2.5,-.7); ell(r*.35,-r*1.15,r*.5,r*.2,fl?'#fff':'#5fd068',2.5,.7);
    cx.beginPath(); cx.moveTo(0,-r*1.15); cx.bezierCurveTo(r*1.4,-r*.6,r*1.3,r*.85,0,r*.85); cx.bezierCurveTo(-r*1.3,r*.85,-r*1.4,-r*.6,0,-r*1.15); cx.closePath();
    cx.fillStyle=col; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='rgba(255,255,255,.35)'; cx.lineWidth=2.5; cx.beginPath(); cx.moveTo(-r*.4,-r*.5); cx.quadraticCurveTo(-r*.6,r*.1,-r*.35,r*.55); cx.stroke(); }
    eyes(0,-r*.1,r*.32,0,0,.85,fl);
    circ(0,r*.38,r*.17+ch*2,fl?'#fff':'#6b1d3d',2);
    cx.restore();
  },
  boss(e,col,fl){
    const r=e.r; let sx=1,sy=1;
    if(e.st==='crouch'){ const p=1-e.t/.45; sx=1+p*.2; sy=1-p*.2; } else if(e.air){ sx=.9; sy=1.12; }
    if(e.st==='roar'){ sx=1+Math.sin(G.time*30)*.04; } sx+=e.sq*.12; sy-=e.sq*.12;
    cx.scale(sx*(e.face||1),sy);
    // Wurzelfüße
    ell(-r*.6,r*.68,r*.38,r*.18,fl?'#fff':'#6e4a2e',3); ell(r*.6,r*.68,r*.38,r*.18,fl?'#fff':'#6e4a2e',3);
    // Ärmchen
    cx.lineCap='round'; for(const s of [-1,1]){ cx.strokeStyle=OUT; cx.lineWidth=9; cx.beginPath(); cx.moveTo(s*r*.85,0); cx.lineTo(s*r*1.25,-r*.3+Math.sin(G.time*5+s)*4); cx.stroke(); cx.strokeStyle=fl?'#fff':'#8a5d38'; cx.lineWidth=4.5; cx.stroke(); }
    rrect(cx,-r*.95,-r*.85,r*1.9,r*1.6,r*.35); cx.fillStyle=col; cx.fill(); cx.lineWidth=4; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='#7d5432'; cx.lineWidth=2.5; for(const x of [-.55,-.1,.45]){ cx.beginPath(); cx.moveTo(r*x,r*.1); cx.lineTo(r*(x+.05),r*.6); cx.stroke(); } }
    // Moos
    const moss=[[-r*.6,-r*.85,r*.42],[0,-r*1.0,r*.5],[r*.6,-r*.85,r*.42],[-r*.25,-r*.7,r*.4],[r*.3,-r*.7,r*.4]];
    cx.lineWidth=7; cx.strokeStyle=OUT; for(const m of moss){ cx.beginPath(); cx.arc(m[0],m[1],m[2],0,TAU); cx.stroke(); }
    cx.fillStyle=fl?'#fff':'#6fcf5a'; for(const m of moss){ cx.beginPath(); cx.arc(m[0],m[1],m[2],0,TAU); cx.fill(); }
    if(!fl){ circ(-r*.45,-r*1.05,r*.16,'#ff6262',2); circ(-r*.45,-r*.98,r*.06,'#fff',0); ell(r*.2,-r*1.15,r*.2,r*.12,'rgba(255,255,255,.3)',0); }
    // Gesicht
    const eyeC=e.p2?'#ff4a3d':'#ffe066';
    for(const s of [-1,1]){ ell(s*r*.38,-r*.2,r*.17,r*.13,fl?'#fff':eyeC,2.5); cx.strokeStyle=OUT; cx.lineWidth=4; cx.beginPath(); cx.moveTo(s*r*.6,-r*.48); cx.lineTo(s*r*.18,-r*.36); cx.stroke(); }
    rrect(cx,-r*.42,r*.08,r*.84,r*.34,8); cx.fillStyle=fl?'#fff':'#3a2230'; cx.fill(); cx.lineWidth=3; cx.stroke();
    if(!fl){ cx.fillStyle='#fff'; for(const x of [-.28,0,.28]){ cx.beginPath(); cx.moveTo(r*x-5,r*.08); cx.lineTo(r*x+5,r*.08); cx.lineTo(r*x,r*.2); cx.fill(); } }
  }
};
function drawGolem(e,col,fl){ const r=e.r, mg=e.type==='brute', big=e.type==='colossus'||mg, w=e.st==='wind'||e.st==='stompW', sh=w?Math.sin(G.time*50)*1.5:0; let sx=1+e.sq*.15, sy=1-e.sq*.15; if(w){ sx*=1.08; sy*=.92; }
  cx.translate(sh,0); cx.scale(sx*(e.face||1),sy); const st=e.vx||e.vy?Math.sin(G.time*8+e.id)*3:0;
  ell(-r*.5,r*.78+st*.3,r*.32,r*.17,fl?'#fff':mg?'#2a2020':'#55698a',3); ell(r*.5,r*.78-st*.3,r*.32,r*.17,fl?'#fff':mg?'#2a2020':'#55698a',3);
  for(const s of [-1,1]){ ell(s*r*1.0,r*.05+s*st*.5,r*.32,r*.38,fl?'#fff':mg?'#4a3434':'#6f8fb5',3); }
  rrect(cx,-r*.85,-r*.9,r*1.7,r*1.65,r*.38); cx.fillStyle=fl?'#fff':col; cx.fill(); cx.lineWidth=big?4:3; cx.strokeStyle=OUT; cx.stroke();
  if(!fl){ cx.strokeStyle='rgba(43,60,90,.35)'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.5,-r*.2); cx.lineTo(-r*.2,r*.15); cx.lineTo(-r*.35,r*.5); cx.moveTo(r*.4,r*.1); cx.lineTo(r*.2,r*.45); cx.stroke();
    ell(-r*.4,-r*.6,r*.25,r*.1,'rgba(255,255,255,.45)',0,-.3); }
  if(mg&&!fl){ cx.strokeStyle='#ff6a2b'; cx.lineWidth=2.5; cx.beginPath(); cx.moveTo(-r*.5,r*.6); cx.lineTo(-r*.25,r*.1); cx.lineTo(-r*.45,-r*.2); cx.moveTo(r*.45,r*.55); cx.lineTo(r*.25,r*.05); cx.stroke(); }
  cx.fillStyle=fl?'#fff':mg?'#ffb13b':'#bfe8ff'; cx.strokeStyle=OUT; cx.lineWidth=2.5; for(const [x,h] of (big?[[-.55,.55],[-.2,.8],[.2,.65],[.55,.5]]:[[-.4,.5],[.05,.7],[.45,.45]])){ cx.beginPath(); cx.moveTo(r*x-r*.14,-r*.85); cx.lineTo(r*x,-r*(.85+h)); cx.lineTo(r*x+r*.14,-r*.85); cx.closePath(); cx.fill(); cx.stroke(); }
  const ec=w?'#ffffff':mg?'#ffe066':'#7ff0ff'; ell(-r*.3,-r*.3,r*.14,r*.1,fl?'#fff':'#1f2a40',0); ell(r*.3,-r*.3,r*.14,r*.1,fl?'#fff':'#1f2a40',0); ell(-r*.3,-r*.3,r*.08,r*.06,fl?'#fff':ec,0); ell(r*.3,-r*.3,r*.08,r*.06,fl?'#fff':ec,0);
  if(w&&!fl){ cx.fillStyle='rgba(160,230,255,.3)'; cx.beginPath(); cx.arc(0,0,r*1.5,0,TAU); cx.fill(); }
}
function drawBlobSkin(e,col,fl,r){ const F=c=>fl?'#fff':c, k=e.skin;
  if(k==='cloud'){ const t=G.time*3+e.id; if(!fl){ cx.strokeStyle='#ffe94a'; cx.lineWidth=2.5; cx.beginPath(); cx.moveTo(-r*.2,r*.55); cx.lineTo(r*.05,r*.95); cx.lineTo(-r*.1,r*.95); cx.lineTo(r*.15,r*1.35); cx.stroke(); }
    cx.beginPath(); for(const [x,y,rr] of [[-r*.62,r*.12,r*.52],[0,-r*.22,r*.7],[r*.62,r*.12,r*.52],[0,r*.3,r*.55]]){ cx.moveTo(x+rr,y); cx.arc(x,y,rr,0,TAU); } cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    cx.beginPath(); for(const [x,y,rr] of [[-r*.62,r*.12,r*.52],[0,-r*.22,r*.7],[r*.62,r*.12,r*.52],[0,r*.3,r*.55]]){ cx.moveTo(x+rr-3,y); cx.arc(x,y,rr-3,0,TAU); } cx.fillStyle=F(col); cx.fill();
    if(!fl){ ell(-r*.25,-r*.55,r*.28,r*.12,'rgba(255,255,255,.55)',0,-.3); }
    eyes(0,-r*.05,r*.3,clamp((P.x-e.x)/60,-1,1)*2,0,.9,fl); return; }
  cx.beginPath(); cx.moveTo(-r*1.05,r*.6); cx.bezierCurveTo(-r*1.2,-r*1.05,r*1.2,-r*1.05,r*1.05,r*.6); cx.quadraticCurveTo(0,r*.85,-r*1.05,r*.6); cx.closePath();
  cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
  if(!fl){ cx.save(); cx.clip();
    if(k==='sand'){ cx.strokeStyle='rgba(120,70,30,.35)'; cx.lineWidth=2; for(const y of [.05,.35]){ cx.beginPath(); cx.moveTo(-r*1.1,r*y); cx.quadraticCurveTo(0,r*(y-.25),r*1.1,r*y); cx.stroke(); } }
    if(k==='magma'){ cx.strokeStyle='#ff8a2b'; cx.lineWidth=2.2; cx.shadowColor='#ff6a1a'; cx.shadowBlur=6; cx.beginPath(); cx.moveTo(-r*.8,r*.3); cx.lineTo(-r*.35,r*.05); cx.lineTo(-r*.45,-r*.35); cx.moveTo(r*.7,r*.35); cx.lineTo(r*.35,0); cx.lineTo(r*.55,-r*.4); cx.stroke(); cx.shadowBlur=0; }
    if(k==='snow'){ cx.fillStyle='rgba(255,255,255,.5)'; cx.beginPath(); cx.ellipse(0,-r*.55,r*.9,r*.3,0,0,TAU); cx.fill(); }
    cx.restore(); ell(-r*.42,-r*.38,r*.24,r*.14,'rgba(255,255,255,.55)',0,-.5); }
  if(k==='sand'){ for(const [x,y,s,a] of [[-r*.35,-r*.72,1,-.3],[r*.3,-r*.78,.8,.4]]){ cx.save(); cx.translate(x,y); cx.rotate(a); cx.beginPath(); cx.moveTo(-r*.3*s,r*.12); cx.lineTo(-r*.2*s,-r*.25*s); cx.lineTo(r*.15*s,-r*.3*s); cx.lineTo(r*.32*s,r*.1); cx.closePath(); cx.fillStyle=F('#9a8a76'); cx.fill(); cx.lineWidth=2.2; cx.strokeStyle=OUT; cx.stroke(); cx.restore(); } }
  if(k==='leaf'){ for(const [x,y,a,sc,c] of [[r*.05,-r*.78,-.55,1,'#4f9a3a'],[-r*.1,-r*.8,-2.4,.7,'#6fb84f']]){ cx.save(); cx.translate(x,y); cx.rotate(a); cx.scale(sc,sc); cx.beginPath(); cx.moveTo(0,0); cx.quadraticCurveTo(r*.5,-r*.32,r*.98,-r*.04); cx.quadraticCurveTo(r*.5,r*.3,0,0); cx.closePath(); cx.fillStyle=F(c); cx.fill(); cx.lineWidth=2.2; cx.strokeStyle=OUT; cx.stroke(); if(!fl){ cx.strokeStyle='rgba(20,60,20,.5)'; cx.lineWidth=1.3; cx.beginPath(); cx.moveTo(r*.08,0); cx.lineTo(r*.82,-r*.04); cx.stroke(); } cx.restore(); } }
  if(k==='gem'){ for(const [x,h,a,c] of [[-r*.5,r*.45,-.45,'#8ff4ff'],[-r*.12,r*.72,-.12,'#e2b2ff'],[r*.32,r*.55,.3,'#8ff4ff']]){ cx.save(); cx.translate(x,-r*.6); cx.rotate(a); cx.beginPath(); cx.moveTo(-r*.17,r*.05); cx.lineTo(-r*.15,-h+r*.12); cx.lineTo(0,-h); cx.lineTo(r*.15,-h+r*.12); cx.lineTo(r*.17,r*.05); cx.closePath(); cx.fillStyle=F(c); cx.fill(); cx.lineWidth=2.2; cx.strokeStyle=OUT; cx.stroke(); if(!fl){ cx.fillStyle='rgba(255,255,255,.55)'; cx.fillRect(-r*.08,-h+r*.15,r*.06,h*.5); } cx.restore(); } }
  if(k==='snow'){ for(const [x,h,a] of [[-r*.45,r*.5,-.35],[0,r*.7,0],[r*.45,r*.5,.35]]){ cx.save(); cx.translate(x,-r*.62); cx.rotate(a); cx.beginPath(); cx.moveTo(-r*.16,0); cx.lineTo(0,-h); cx.lineTo(r*.16,0); cx.closePath(); cx.fillStyle=F('#bff3ff'); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); cx.restore(); } }
  if(k==='magma'&&!fl){ const t=G.time*6+e.id; for(let q=0;q<2;q++){ const y=-r*.85-((t*.5+q*.5)%1)*r*.8; cx.fillStyle='rgba(255,'+(150+q*60)+',60,'+(1-((t*.5+q*.5)%1))+')'; cx.beginPath(); cx.arc(Math.sin(t+q*2)*r*.3,y,2.2,0,TAU); cx.fill(); } }
  const lx=clamp((P.x-e.x)/60,-1,1)*2.2; eyes(0,-r*.05,r*.33,lx,0,.95,fl);
  if(k==='magma'&&!fl){ cx.strokeStyle=OUT; cx.lineWidth=2.4; for(const s of [-1,1]){ cx.beginPath(); cx.moveTo(s*r*.55,-r*.5); cx.lineTo(s*r*.15,-r*.35); cx.stroke(); } }
}
function drawChargerSkin(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, k=e.skin; cx.scale(e.face,1);
  const st=e.st==='dash'?Math.sin(G.time*40)*2:0, aimT=e.st==='aim'&&Math.sin(G.time*30)>0, body=F(aimT?'#ff6b6b':col);
  for(const x of [-.6,-.15,.35]){ ell(r*x+st*.5,r*.78,r*.18,r*.13,fl?'#fff':OUT,0); }
  if(k==='lizard'){ cx.beginPath(); cx.moveTo(-r*.9,r*.1); cx.quadraticCurveTo(-r*1.6,r*.1,-r*1.9,-r*.35); cx.quadraticCurveTo(-r*1.5,r*.35,-r*.8,r*.45); cx.closePath(); cx.fillStyle=body; cx.fill(); cx.lineWidth=2.5; cx.strokeStyle=OUT; cx.stroke();
    ell(0,r*.1,r*1.05,r*.68,body,3); if(!fl){ cx.fillStyle='rgba(120,60,20,.35)'; for(const x of [-.5,-.1,.3]) { cx.beginPath(); cx.ellipse(r*x,-r*.15,r*.16,r*.1,0,0,TAU); cx.fill(); } }
    ell(r*.95,-r*.2,r*.55,r*.42,body,3); for(const [a,l] of [[-1.9,.55],[-1.4,.7],[-.9,.55]]){ cx.beginPath(); cx.moveTo(r*.65+Math.cos(a)*r*.25,-r*.35+Math.sin(a)*r*.25); cx.lineTo(r*.65+Math.cos(a)*r*(.25+l),-r*.35+Math.sin(a)*r*(.25+l)); cx.lineTo(r*.65+Math.cos(a+.3)*r*.25,-r*.35+Math.sin(a+.3)*r*.25); cx.closePath(); cx.fillStyle=F('#e8d2a0'); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); }
    circ(r*1.08,-r*.3,r*.17,'#fff',2); if(!fl) circ(r*1.13,-r*.28,r*.08,OUT,0); return; }
  if(k==='ram'){ const W=[[-r*.7,0,r*.45],[-r*.2,-r*.35,r*.5],[r*.35,-r*.25,r*.45],[-r*.1,r*.25,r*.55],[r*.4,r*.2,r*.45]]; cx.beginPath(); for(const [x,y,rr] of W){ cx.moveTo(x+rr,y); cx.arc(x,y,rr,0,TAU); } cx.lineWidth=6; cx.strokeStyle=OUT; cx.stroke(); cx.fillStyle=F('#eef2f8'); cx.fill(); if(!fl){ cx.fillStyle='rgba(150,160,190,.35)'; for(const [x,y,rr] of W){ cx.beginPath(); cx.arc(x+rr*.2,y+rr*.25,rr*.55,0,TAU); cx.fill(); } }
    ell(r*.95,-r*.05,r*.45,r*.4,body,3); cx.strokeStyle=OUT; cx.lineWidth=5; cx.beginPath(); cx.arc(r*.75,-r*.35,r*.32,Math.PI*.9,Math.PI*2.4); cx.stroke(); cx.strokeStyle=F('#c9b48a'); cx.lineWidth=3; cx.stroke();
    circ(r*1.1,-r*.12,r*.13,'#fff',1.8); if(!fl) circ(r*1.14,-r*.1,r*.07,OUT,0); return; }
  if(k==='boar'){ ell(0,0,r*1.15,r*.85,body,3); if(!fl){ cx.strokeStyle='#ff8a2b'; cx.lineWidth=2; cx.shadowColor='#ff6a1a'; cx.shadowBlur=5; cx.beginPath(); cx.moveTo(-r*.7,r*.2); cx.lineTo(-r*.3,0); cx.lineTo(-r*.4,-r*.4); cx.moveTo(r*.1,r*.4); cx.lineTo(r*.3,r*.05); cx.stroke(); cx.shadowBlur=0; }
    for(let q=0;q<5;q++){ const x=-r*.8+q*r*.35; cx.beginPath(); cx.moveTo(x-r*.15,-r*.7); cx.lineTo(x,-r*1.2-(q%2)*r*.15); cx.lineTo(x+r*.15,-r*.7); cx.closePath(); cx.fillStyle=F(q%2?'#ffb03a':'#ff6a2b'); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); }
    ell(r*1.05,r*.05,r*.32,r*.26,F('#5a3a3a'),2.5); for(const s of [-1,1]){ cx.beginPath(); cx.moveTo(r*1.05,r*.2+s*r*.05); cx.quadraticCurveTo(r*1.45,r*.1,r*1.35,-r*.25); cx.lineWidth=4.5; cx.strokeStyle=OUT; cx.stroke(); cx.lineWidth=2.4; cx.strokeStyle=F('#f4ead8'); cx.stroke(); }
    circ(r*.6,-r*.2,r*.15,'#ffcf4a',2); if(!fl) circ(r*.64,-r*.18,r*.07,OUT,0); return; }
  if(k==='storm'){ ell(0,0,r*1.15,r*.9,body,3); if(!fl){ cx.strokeStyle='rgba(20,20,60,.4)'; cx.lineWidth=2; for(const x of [-.5,0]){ cx.beginPath(); cx.moveTo(r*x,-r*.85); cx.quadraticCurveTo(r*(x-.15),0,r*x,r*.85); cx.stroke(); } ell(-r*.35,-r*.45,r*.35,r*.13,'rgba(255,255,255,.35)',0,-.2); }
    cx.beginPath(); cx.moveTo(r*.85,-r*.3); cx.lineTo(r*1.25,-r*.95); cx.lineTo(r*1.15,-r*.6); cx.lineTo(r*1.65,-r*1.0); cx.lineTo(r*1.15,r*.15); cx.closePath(); cx.fillStyle=F('#ffe94a'); if(!fl){ cx.shadowColor='#ffe94a'; cx.shadowBlur=8; } cx.fill(); cx.shadowBlur=0; cx.lineWidth=2.5; cx.strokeStyle=OUT; cx.stroke();
    circ(r*.55,-r*.08,r*.25,'#fff',2.2); if(!fl) circ(r*.62,-r*.05,r*.12,'#3a3a8a',0); return; }
}
function drawShooterSkin(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, k=e.skin, aim=e.st==='aim', blink=aim&&Math.sin(G.time*30)>0, sq=e.sq*.25; cx.scale(1+sq,1-sq);
  if(k==='icicle'){ cx.beginPath(); cx.moveTo(0,-r*1.35); cx.lineTo(r*.85,-r*.55); cx.lineTo(r*.75,r*.75); cx.lineTo(0,r*1.0); cx.lineTo(-r*.75,r*.75); cx.lineTo(-r*.85,-r*.55); cx.closePath(); cx.fillStyle=F(blink?'#ffffff':col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='rgba(255,255,255,.45)'; cx.beginPath(); cx.moveTo(-r*.55,-r*.5); cx.lineTo(0,-r*1.15); cx.lineTo(-r*.1,-r*.3); cx.closePath(); cx.fill(); }
    for(const s of [-1,1]){ cx.beginPath(); cx.moveTo(s*r*.75,-r*.2); cx.lineTo(s*r*1.35,-r*.55); cx.lineTo(s*r*.8,r*.2); cx.closePath(); cx.fillStyle=F('#dff3ff'); cx.fill(); cx.lineWidth=2.2; cx.stroke(); }
    eyes(0,r*.1,r*.24,(P.x<e.x?-1:1)*1.5,0,.85,fl); return; }
  if(k==='imp'){ const t=G.time*10+e.id; cx.beginPath(); cx.moveTo(0,-r*1.45+Math.sin(t)*2); cx.quadraticCurveTo(r*.6,-r*.9,r*.95,-r*.1); cx.quadraticCurveTo(r*1.05,r*.85,0,r*.9); cx.quadraticCurveTo(-r*1.05,r*.85,-r*.95,-r*.1); cx.quadraticCurveTo(-r*.6,-r*.9,0,-r*1.45+Math.sin(t)*2); cx.closePath();
    cx.fillStyle=F(blink?'#fff3a0':col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='rgba(255,230,120,.6)'; cx.beginPath(); cx.ellipse(0,r*.25,r*.5,r*.45,0,0,TAU); cx.fill(); }
    for(const s of [-1,1]){ cx.beginPath(); cx.moveTo(s*r*.35,-r*.6); cx.quadraticCurveTo(s*r*.8,-r*1.0,s*r*.7,-r*1.35); cx.quadraticCurveTo(s*r*.5,-r*.95,s*r*.15,-r*.75); cx.closePath(); cx.fillStyle=F('#3a2020'); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); }
    eyes(0,-r*.05,r*.24,(P.x<e.x?-1:1)*1.5,0,.85,fl); if(!fl){ cx.strokeStyle=OUT; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.25,r*.4); cx.quadraticCurveTo(0,r*.55,r*.25,r*.4); cx.stroke(); } return; }
  if(k==='eye'){ const t=G.time*4+e.id; cx.translate(0,Math.sin(t)*2-r*.2);
    if(!fl){ cx.strokeStyle='rgba(255,233,74,.8)'; cx.lineWidth=2; cx.beginPath(); cx.ellipse(0,0,r*1.35,r*.45,Math.sin(t*.5)*.4,0,TAU); cx.stroke(); }
    circ(0,0,r*.95,F(blink?'#ffffff':col),3); circ(0,0,r*.6,F('#f4f6ff'),2.2);
    if(!fl){ const lx=clamp((P.x-e.x)/80,-1,1)*r*.22, ly=clamp((P.y-e.y)/80,-1,1)*r*.22; circ(lx,ly,r*.32,'#ffd23f',0); circ(lx,ly,r*.16,OUT,0); circ(lx-r*.08,ly-r*.1,r*.07,'#fff',0); }
    for(const a of [-2.4,-1.57,-.7]){ cx.beginPath(); cx.moveTo(Math.cos(a)*r*.9,Math.sin(a)*r*.9); cx.lineTo(Math.cos(a)*r*1.3,Math.sin(a)*r*1.3); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke(); } return; }
}

function drawJumperSkin(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, k=e.skin; let sx=1,sy=1;
  if(e.st==='crouch'){ const p=1-e.t/.38; sx=1+p*.25; sy=1-p*.25; } else if(e.air){ sx=.88; sy=1.15; } sx+=e.sq*.2; sy-=e.sq*.2; cx.scale(sx*e.face,sy);
  if(k==='scorp'){ for(const s of [-1,1]) for(const q of [0,1]){ cx.strokeStyle=OUT; cx.lineWidth=2.5; cx.beginPath(); cx.moveTo(-r*.2+q*r*.4,r*.3); cx.lineTo(-r*.3+q*r*.4+s*0,r*.85); cx.stroke(); }
    cx.strokeStyle=OUT; cx.lineWidth=7; cx.beginPath(); cx.moveTo(-r*.8,0); cx.quadraticCurveTo(-r*1.5,-r*.4,-r*1.0,-r*1.25); cx.quadraticCurveTo(-r*.6,-r*1.5,-r*.2,-r*1.15); cx.stroke(); cx.strokeStyle=F(col); cx.lineWidth=4; cx.stroke();
    cx.beginPath(); cx.moveTo(-r*.2,-r*1.15); cx.lineTo(r*.15,-r*.9); cx.lineTo(-r*.25,-r*.85); cx.closePath(); cx.fillStyle=F('#3a2016'); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke();
    ell(0,0,r*1.0,r*.65,F(col),3); if(!fl){ cx.strokeStyle='rgba(80,40,10,.4)'; cx.lineWidth=1.6; for(const x of [-.4,0,.4]){ cx.beginPath(); cx.moveTo(r*x,-r*.6); cx.lineTo(r*x,r*.6); cx.stroke(); } }
    for(const s of [-1,1]){ ell(r*1.1,s*r*.5,r*.32,r*.22,F(col),2.5); cx.strokeStyle=OUT; cx.lineWidth=2; cx.beginPath(); cx.moveTo(r*1.2,s*r*.5); cx.lineTo(r*1.42,s*r*.42); cx.stroke(); }
    circ(r*.55,-r*.22,r*.14,'#fff',1.8); circ(r*.55,r*.18,r*.14,'#fff',1.8); if(!fl){ circ(r*.6,-r*.22,r*.07,OUT,0); circ(r*.6,r*.18,r*.07,OUT,0); } return; }
  if(k==='hare'){ for(const s of [-1,1]){ cx.save(); cx.translate(s*r*.35,-r*.7); cx.rotate(s*.25); ell(0,-r*.55,r*.24,r*.62,F(col),2.5); if(!fl) ell(0,-r*.5,r*.1,r*.42,'#ffc8d8',0); cx.restore(); }
    ell(-r*.85,r*.6,r*.4,r*.2,F(col),2.5); ell(r*.85,r*.6,r*.4,r*.2,F(col),2.5); ell(0,0,r*1.05,r*.9,F(col),3); if(!fl) ell(0,r*.32,r*.6,r*.38,'#ffffff',0);
    circ(-r*.35,-r*.2,r*.14,OUT,0); circ(r*.35,-r*.2,r*.14,OUT,0); if(!fl){ circ(-r*.31,-r*.25,r*.05,'#fff',0); circ(r*.39,-r*.25,r*.05,'#fff',0); } ell(0,r*.08,r*.1,r*.07,F('#ff8aa8'),0);
    cx.fillStyle=F('#bfe9ff'); cx.beginPath(); cx.moveTo(-r*.5,-r*.85); cx.lineTo(-r*.2,-r*1.1); cx.lineTo(0,-r*.82); cx.lineTo(r*.2,-r*1.1); cx.lineTo(r*.5,-r*.85); cx.closePath(); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); return; }
  // Kröten-Varianten (Glut / Donner)
  ell(-r*.85,r*.6,r*.42,r*.22,F(k==='ember'?'#2a1a1a':'#3a3a6a'),2.5); ell(r*.85,r*.6,r*.42,r*.22,F(k==='ember'?'#2a1a1a':'#3a3a6a'),2.5);
  ell(0,0,r*1.12,r*.88,F(col),3);
  if(!fl&&k==='ember'){ const t=.6+.4*Math.sin(G.time*5+e.id); cx.fillStyle='rgba(255,'+(120+t*80|0)+',40,'+t+')'; for(const [x,y,s] of [[-.5,-.1,.2],[.3,-.3,.15],[.1,.35,.18],[-.15,-.45,.1]]){ cx.beginPath(); cx.arc(r*x,r*y,r*s,0,TAU); cx.fill(); } }
  if(!fl&&k==='thunder'){ cx.strokeStyle='#ffe94a'; cx.lineWidth=2.2; cx.beginPath(); cx.moveTo(-r*.3,-r*.2); cx.lineTo(r*.05,r*.05); cx.lineTo(-r*.1,r*.15); cx.lineTo(r*.3,r*.45); cx.stroke(); }
  circ(-r*.48,-r*.72,r*.4,F(col),3); circ(r*.48,-r*.72,r*.4,F(col),3);
  if(!fl){ circ(-r*.48,-r*.74,r*.22,k==='ember'?'#ffcf4a':'#fff',0); circ(r*.48,-r*.74,r*.22,k==='ember'?'#ffcf4a':'#fff',0); circ(-r*.42,-r*.72,r*.11,OUT,0); circ(r*.54,-r*.72,r*.11,OUT,0); }
  if(k==='thunder'){ for(const s of [-1,1]){ cx.strokeStyle=OUT; cx.lineWidth=2.5; cx.beginPath(); cx.moveTo(s*r*.5,-r*1.1); cx.lineTo(s*r*.65,-r*1.55); cx.stroke(); circ(s*r*.65,-r*1.6,r*.13,F('#ffe94a'),2); } }
  if(k==='ember'){ for(const s of [-1,1]){ cx.beginPath(); cx.moveTo(s*r*.25,-r*1.05); cx.lineTo(s*r*.48,-r*1.45); cx.lineTo(s*r*.65,-r*1.05); cx.closePath(); cx.fillStyle=F('#3a2626'); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); } }
  cx.strokeStyle=OUT; cx.lineWidth=2.2; cx.beginPath(); cx.arc(0,-r*.05,r*.35,.3,Math.PI-.3); cx.stroke();
}
function drawMortarSkin(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, k=e.skin, ch=e.st==='charge'?1-e.t/.5:0, s=1+ch*.2+Math.sin(G.time*40)*ch*.04-e.sq*.15;
  cx.save(); cx.scale(1/s+(s-1)*.3+(s>1?.15:0),s);
  if(k==='urn'){ cx.beginPath(); cx.moveTo(-r*.55,-r*.9); cx.quadraticCurveTo(-r*1.35,-r*.3,-r*.8,r*.75); cx.lineTo(r*.8,r*.75); cx.quadraticCurveTo(r*1.35,-r*.3,r*.55,-r*.9); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='#7a3a1a'; cx.lineWidth=2; for(const y of [-.35,.2]){ cx.beginPath(); cx.moveTo(-r*.95,r*y); cx.lineTo(r*.95,r*y); cx.stroke(); } cx.fillStyle='#2f8f8a'; for(const x of [-.5,0,.5]){ cx.beginPath(); cx.moveTo(r*x,-r*.3); cx.lineTo(r*x+r*.12,-r*.08); cx.lineTo(r*x,r*.12); cx.lineTo(r*x-r*.12,-r*.08); cx.closePath(); cx.fill(); } }
    ell(0,-r*.95,r*.6,r*.18,F('#8a4a2a'),2.5); ell(0,-r*1.15+(-ch*r*.3),r*.45,r*.15,F('#c48a55'),2.5); eyes(0,r*.38,r*.24,0,0,.85,fl); cx.restore(); return; }
  if(k==='snowman'){ circ(0,r*.3,r*.85,F(col),3); circ(0,-r*.65,r*.6,F(col),3); if(!fl){ for(const y of [.1,.45]) circ(0,r*y,r*.09,OUT,0); }
    cx.fillStyle=F('#ff8a3d'); cx.beginPath(); cx.moveTo(r*.05,-r*.62); cx.lineTo(r*.55,-r*.55); cx.lineTo(r*.05,-r*.48); cx.closePath(); cx.fill(); cx.lineWidth=1.6; cx.strokeStyle=OUT; cx.stroke();
    circ(-r*.2,-r*.78,r*.08,OUT,0); circ(r*.2,-r*.78,r*.08,OUT,0); rrect(cx,-r*.42,-r*1.45,r*.84,r*.45,3); cx.fillStyle=F('#3a3a4a'); cx.fill(); cx.lineWidth=2.5; cx.stroke(); cx.fillRect(-r*.6,-r*1.05,r*1.2,r*.12); cx.strokeRect(-r*.6,-r*1.05,r*1.2,r*.12);
    cx.strokeStyle=F('#c8463d'); cx.lineWidth=4; cx.beginPath(); cx.moveTo(-r*.5,-r*.18); cx.quadraticCurveTo(0,-r*.05,r*.5,-r*.18); cx.stroke(); cx.restore(); return; }
  if(k==='vent'){ cx.beginPath(); cx.moveTo(-r*1.1,r*.8); cx.lineTo(-r*.35,-r*.8); cx.lineTo(r*.35,-r*.8); cx.lineTo(r*1.1,r*.8); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    ell(0,-r*.8,r*.38,r*.13,F('#ff7a2b'),2.5); if(!fl){ const t=.5+.5*Math.sin(G.time*8+e.id); cx.fillStyle='rgba(255,200,60,'+(.4+ch*.6)*t+')'; cx.beginPath(); cx.arc(0,-r*.85,r*(.35+ch*.4),0,TAU); cx.fill();
      cx.strokeStyle='#ff8a2b'; cx.lineWidth=2.4; cx.beginPath(); cx.moveTo(-r*.25,-r*.7); cx.lineTo(-r*.45,0); cx.lineTo(-r*.3,r*.5); cx.stroke(); }
    eyes(0,r*.25,r*.24,0,0,.85,fl); cx.restore(); return; }
  if(k==='coil'){ cx.fillStyle=F(col); rrect(cx,-r*.8,r*.2,r*1.6,r*.65,5); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke(); rrect(cx,-r*.3,-r*.95,r*.6,r*1.2,4); cx.fill(); cx.stroke();
    cx.strokeStyle=F('#d9a441'); cx.lineWidth=2.4; for(let q=0;q<4;q++){ cx.beginPath(); cx.moveTo(-r*.32,-r*.75+q*r*.25); cx.lineTo(r*.32,-r*.6+q*r*.25); cx.stroke(); }
    const t=G.time*6+e.id; if(!fl){ cx.fillStyle='rgba(255,233,74,'+(.35+ch*.5)+')'; cx.beginPath(); cx.arc(0,-r*1.2,r*(.45+ch*.35),0,TAU); cx.fill(); } circ(0,-r*1.2,r*.3,F('#ffe94a'),2.5);
    if(!fl){ cx.strokeStyle='#fff6a8'; cx.lineWidth=1.6; for(let q=0;q<2;q++){ const a=t+q*3; cx.beginPath(); cx.moveTo(0,-r*1.2); cx.lineTo(Math.cos(a)*r*.6,-r*1.2+Math.sin(a)*r*.6); cx.stroke(); } }
    eyes(0,r*.5,r*.2,0,0,.85,fl); cx.restore(); return; }
  cx.restore();
}
function drawSwampSkin(e,col,fl,type){ const r=e.r, F=c=>fl?'#fff':c;
  if(type==='blob'){ cx.beginPath(); cx.moveTo(-r*1.1,r*.6); cx.bezierCurveTo(-r*1.25,-r*.9,r*1.25,-r*.9,r*1.1,r*.6); cx.quadraticCurveTo(0,r*.9,-r*1.1,r*.6); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.save(); cx.clip(); cx.fillStyle='#4f8a45'; cx.beginPath(); cx.ellipse(0,-r*.75,r*1.0,r*.38,0,0,TAU); cx.fill(); cx.restore(); const t=G.time*2+e.id; for(let q=0;q<2;q++){ const p=(t*.4+q*.5)%1; cx.strokeStyle='rgba(200,255,220,'+(1-p)+')'; cx.lineWidth=1.5; cx.beginPath(); cx.arc(-r*.4+q*r*.8,-r*.7-p*r*.6,2+p*2,0,TAU); cx.stroke(); } }
    for(const [x,a] of [[-r*.5,-.4],[r*.45,.3]]){ cx.strokeStyle=OUT; cx.lineWidth=2; cx.beginPath(); cx.moveTo(x,-r*.6); cx.lineTo(x+Math.sin(a)*r*.4,-r*1.05); cx.stroke(); ell(x+Math.sin(a)*r*.45,-r*1.1,r*.14,r*.08,F('#6fbf5e'),1.5,a); }
    eyes(0,-r*.05,r*.33,clamp((P.x-e.x)/60,-1,1)*2,0,.95,fl); return; }
  if(type==='shooter'){ const aim=e.st==='aim', blink=aim&&Math.sin(G.time*30)>0, sq=e.sq*.25; cx.scale(1+sq,1-sq);
    rrect(cx,-r*.4,-r*.1,r*.8,r*.95,6); cx.fillStyle=F('#e8f0e0'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke(); eyes(0,r*.35,r*.22,(P.x<e.x?-1:1)*1.5,0,.85,fl);
    if(!fl){ cx.fillStyle='rgba(120,255,220,.25)'; cx.beginPath(); cx.arc(0,-r*.35,r*1.5,0,TAU); cx.fill(); }
    cx.beginPath(); cx.moveTo(-r*1.25,0); cx.bezierCurveTo(-r*1.1,-r*1.2,r*1.1,-r*1.2,r*1.25,0); cx.quadraticCurveTo(0,r*.25,-r*1.25,0); cx.closePath(); cx.fillStyle=F(blink?'#ffffff':col); cx.fill(); cx.stroke();
    if(!fl){ cx.fillStyle='#b8ffe8'; for(const [a,b,c] of [[-.55,-.45,.13],[.15,-.7,.16],[.65,-.3,.11]]){ cx.beginPath(); cx.arc(r*a,r*b,r*c,0,TAU); cx.fill(); } } return; }
  if(type==='charger'){ cx.scale(e.face,1); const aimT=e.st==='aim'&&Math.sin(G.time*30)>0;
    for(const x of [-.6,.5]){ for(const s of [-1,1]) ell(r*x,s*r*.1+r*.7,r*.22,r*.13,fl?'#fff':OUT,0); }
    ell(0,0,r*1.15,r*.82,F(aimT?'#ff6b6b':'#5a6a3a'),3); if(!fl){ cx.strokeStyle='rgba(20,40,20,.5)'; cx.lineWidth=2; for(const [x,y] of [[-.45,-.2],[.15,-.25],[-.15,.25]]){ cx.beginPath(); for(let q=0;q<6;q++){ const a=q*Math.PI/3; cx.lineTo(r*x+Math.cos(a)*r*.25,r*y+Math.sin(a)*r*.2); } cx.closePath(); cx.stroke(); } ell(-r*.35,-r*.5,r*.35,r*.1,'rgba(255,255,255,.3)',0,-.2); }
    cx.beginPath(); cx.moveTo(r*.75,-r*.45); cx.lineTo(r*1.75,-r*.3); cx.lineTo(r*1.75,r*.05); cx.lineTo(r*.85,r*.35); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=2.8; cx.strokeStyle=OUT; cx.stroke();
    cx.fillStyle=F('#f4ead8'); for(let q=0;q<3;q++){ cx.beginPath(); cx.moveTo(r*(1.1+q*.2),-r*.12); cx.lineTo(r*(1.2+q*.2),r*.05); cx.lineTo(r*(1.3+q*.2),-r*.12); cx.closePath(); cx.fill(); }
    circ(r*1.05,-r*.42,r*.16,'#ffe066',2); if(!fl) circ(r*1.08,-r*.42,r*.07,OUT,0); return; }
}

function drawBeetle(e,col,fl,elite){
  const r=e.r; cx.scale(e.face,1);
  const st=e.st==='dash'?Math.sin(G.time*40)*2:0;
  for(const x of [-.6,0,.6]){ ell(r*x+st*.5,r*.72,r*.16,r*.12,fl?'#fff':OUT,0); }
  if(elite&&!fl){ cx.fillStyle='#ffe3a3'; cx.strokeStyle=OUT; cx.lineWidth=2.5; for(const x of [-.6,-.1,.4]){ cx.beginPath(); cx.moveTo(r*x-6,-r*.7); cx.lineTo(r*x,-r*1.15); cx.lineTo(r*x+6,-r*.7); cx.closePath(); cx.fill(); cx.stroke(); } }
  const aimTint=e.st==='aim'&&Math.sin(G.time*30)>0;
  ell(0,0,r*1.15,r*.9,fl?'#fff':aimTint?'#ff6b6b':col,3);
  if(!fl){ cx.strokeStyle='rgba(20,20,60,.35)'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.95,-r*.05); cx.quadraticCurveTo(-r*.1,-r*.2,r*.55,-r*.6); cx.stroke(); ell(-r*.35,-r*.42,r*.38,r*.15,'rgba(255,255,255,.35)',0,-.2); }
  cx.fillStyle=fl?'#fff':'#ffe3a3'; cx.strokeStyle=OUT; cx.lineWidth=2.5; cx.beginPath(); cx.moveTo(r*.85,-r*.25); cx.lineTo(r*1.6,-r*.85); cx.lineTo(r*1.12,r*.18); cx.closePath(); cx.fill(); cx.stroke();
  circ(r*.55,-r*.08,r*.27,'#fff',2.2); if(!fl) circ(r*.62,-r*.05,r*.13,OUT,0);
  cx.strokeStyle=OUT; cx.lineWidth=3; cx.beginPath(); cx.moveTo(r*.3,-r*.42); cx.lineTo(r*.8,-r*.32); cx.stroke();
}
