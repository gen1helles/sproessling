'use strict';
// Kapitel 15: Zeichnungen (Gegner, Boss, Gelände)
Object.assign(DR,{
  crab(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, mv=Math.hypot(e.vx,e.vy)>15, s=1+e.sq*.15, am=e.st==='aim', k=e.sink||0;
    if(e.st==='under') return;
    cx.fillStyle='rgba(0,0,0,.22)'; cx.beginPath(); cx.ellipse(0,r*.7,r*1.2,r*.3,0,0,TAU); cx.fill(); cx.translate(0,k*r*.7); cx.scale(s*(1+k*.3),(2-s)*(1-k*.6));
    cx.strokeStyle=OUT; cx.lineWidth=2.4; for(const sd of [-1,1]) for(let q=0;q<3;q++){ const a=mv?Math.sin(t*22+q*2+sd)*.35:0, x0=sd*r*.55, y0=r*(.05+q*.22); cx.beginPath(); cx.moveTo(x0,y0); cx.lineTo(x0+sd*r*.55,y0+r*.15+a*r*.3); cx.lineTo(x0+sd*r*.8,y0+r*.5); cx.stroke(); }
    for(const sd of [-1,1]){ const op=am?.55:.2+.1*Math.sin(t*5+sd); cx.save(); cx.translate(sd*r*.85,-r*.25); cx.rotate(sd*(-.5-(am?.4:0))); ell(0,0,r*.42,r*.3,F(col),2.4); cx.beginPath(); cx.moveTo(r*.15,-r*.1); cx.lineTo(r*.55,-r*.05-op*r*.4); cx.lineTo(r*.32,r*.05); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); cx.restore(); }
    cx.beginPath(); cx.ellipse(0,0,r*.95,r*.68,0,0,TAU); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='rgba(255,255,255,.22)'; cx.beginPath(); cx.ellipse(-r*.3,-r*.28,r*.35,r*.16,-.2,0,TAU); cx.fill(); cx.fillStyle='rgba(60,20,10,.35)'; for(const [x,y] of [[-.35,.15],[.2,.25],[.5,-.05],[-.05,-.1]]){ cx.beginPath(); cx.arc(r*x,r*y,r*.07,0,TAU); cx.fill(); } }
    for(const sd of [-1,1]){ cx.strokeStyle=OUT; cx.lineWidth=2.2; cx.beginPath(); cx.moveTo(sd*r*.22,-r*.5); cx.lineTo(sd*r*.3,-r*.95); cx.stroke(); ell(sd*r*.3,-r*1.02,r*.16,r*.16,F('#fff'),2); if(!fl) ell(sd*r*.3+(e.face||1)*r*.04,-r*1.02,r*.07,r*.08,am?'#ff3a3a':'#1a1414',0); } },
  pirate(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, s=1+e.sq*.12, am=e.st==='aim'||e.st==='blunder', b=Math.sin(t*2.4)*3;
    cx.fillStyle='rgba(0,40,40,.2)'; cx.beginPath(); cx.ellipse(0,r*.95,r*.8,r*.22,0,0,TAU); cx.fill(); cx.translate(0,-r*.3+b); cx.scale((e.face||1)*s,2-s);
    if(!fl){ const g=cx.createRadialGradient(0,-r*.3,r*.2,0,-r*.3,r*1.9); g.addColorStop(0,'rgba(140,255,220,.28)'); g.addColorStop(1,'rgba(140,255,220,0)'); cx.fillStyle=g; cx.beginPath(); cx.arc(0,-r*.3,r*1.9,0,TAU); cx.fill(); }
    cx.beginPath(); cx.moveTo(-r*.8,-r*.4); cx.quadraticCurveTo(-r*.9,r*.5,-r*.4,r*1.1); cx.quadraticCurveTo(-r*.1,r*.8+Math.sin(t*5)*r*.1,r*.1,r*1.2); cx.quadraticCurveTo(r*.35,r*.8,r*.75,r*1.0+Math.sin(t*4)*r*.1); cx.quadraticCurveTo(r*.95,r*.2,r*.8,-r*.4); cx.closePath();
    cx.fillStyle=F('#2f5a64'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke(); if(!fl){ cx.strokeStyle='rgba(160,255,230,.45)'; cx.lineWidth=1.6; cx.beginPath(); cx.moveTo(-r*.5,0); cx.lineTo(-r*.3,r*.8); cx.moveTo(r*.3,-r*.1); cx.lineTo(r*.45,r*.7); cx.stroke(); cx.fillStyle='#c8a04a'; cx.fillRect(-r*.8,r*.05,r*1.6,r*.14); }
    ell(0,-r*.75,r*.55,r*.48,F('#bfe8dc'),3); if(!fl){ cx.fillStyle='#0e2226'; cx.beginPath(); cx.ellipse(-r*.2,-r*.78,r*.12,r*.14,0,0,TAU); cx.fill(); cx.fillStyle=am?'#ff4a3a':'#9affe0'; cx.beginPath(); cx.arc(-r*.2,-r*.78,r*.06,0,TAU); cx.fill(); cx.fillStyle='#0e2226'; cx.fillRect(r*.05,-r*.92,r*.36,r*.08); cx.beginPath(); cx.ellipse(r*.22,-r*.76,r*.13,r*.12,0,0,TAU); cx.fill(); }
    cx.beginPath(); cx.moveTo(-r*.85,-r*1.05); cx.quadraticCurveTo(0,-r*1.6,r*.85,-r*1.05); cx.quadraticCurveTo(r*.4,-r*1.25,0,-r*1.18); cx.quadraticCurveTo(-r*.4,-r*1.25,-r*.85,-r*1.05); cx.closePath(); cx.fillStyle=F('#1e2a30'); cx.fill(); cx.lineWidth=2.6; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='#e8e4d8'; cx.beginPath(); cx.arc(0,-r*1.3,r*.1,0,TAU); cx.fill(); }
    cx.save(); cx.translate(r*.55,-r*.15); cx.rotate(am?((e.da!=null?(e.face<0?Math.PI-e.da:e.da):0)):.5); cx.fillStyle=F('#5a3a24'); cx.strokeStyle=OUT; cx.lineWidth=2.2; rrect(cx,-r*.2,-r*.12,r*.6,r*.24,r*.06); cx.fill(); cx.stroke(); cx.fillStyle=F('#3a3a40'); rrect(cx,r*.35,-r*.08,r*.95,r*.16,r*.05); cx.fill(); cx.stroke(); if(am&&!fl&&e.st==='aim'&&e.t<.25){ cx.fillStyle='rgba(255,230,140,.8)'; cx.beginPath(); cx.arc(r*1.32,0,Math.max(.5,r*.14+Math.sin(G.time*40)*2),0,TAU); cx.fill(); } cx.restore(); },
  cannon(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, am=e.st==='aim', wet=e.st==='wet', rc=Math.max(0,e.rc||0);
    cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(0,r*.75,r*1.25,r*.35,0,0,TAU); cx.fill();
    rrect(cx,-r*1.1,-r*.25,r*2.2,r*.95,r*.18); cx.fillStyle=F('#5a4030'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='rgba(20,10,5,.45)'; cx.lineWidth=1.4; for(const y of [.05,.35]){ cx.beginPath(); cx.moveTo(-r*1.05,r*y); cx.lineTo(r*1.05,r*y); cx.stroke(); } cx.fillStyle='#d8d4c8'; for(const [x,y] of [[-.8,.5],[-.6,.55],[.7,.45],[.85,.55],[.2,.6]]){ cx.beginPath(); cx.arc(r*x,r*y,r*.08,0,TAU); cx.fill(); } }
    for(const x of [-.7,.7]){ ell(r*x,r*.7,r*.28,r*.28,F('#3a2a20'),2.4); }
    cx.save(); cx.translate(0,-r*.35); const da=e.da||0, ca=Math.cos(da), fx=ca<0?-1:1; cx.scale(fx,1); cx.rotate(Math.max(-1.1,Math.min(.6,fx<0?Math.atan2(Math.sin(da),-ca):da))*.6); cx.translate(-rc*r*.25,0);
    rrect(cx,-r*.55,-r*.32,r*1.75,r*.64,r*.3); cx.fillStyle=F('#2a2a30'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke(); ell(r*1.2,0,r*.16,r*.34,F('#1a1a1e'),2.4);
    if(!fl){ cx.fillStyle='rgba(255,255,255,.18)'; cx.fillRect(-r*.4,-r*.24,r*1.4,r*.1); cx.fillStyle='#7a7a80'; cx.fillRect(r*.3,-r*.34,r*.14,r*.68); if(am){ cx.fillStyle='rgba(255,'+(140+Math.sin(G.time*30)*60|0)+',60,.9)'; cx.beginPath(); cx.arc(-r*.55,-r*.3,r*.14,0,TAU); cx.fill(); } }
    cx.restore(); if(wet&&!fl){ cx.fillStyle='rgba(120,200,220,.5)'; cx.beginPath(); cx.ellipse(0,r*.7,r*1.3,r*.3,0,0,TAU); cx.fill(); } },
  eel(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, st=e.st, sub=st==='swim'||st==='dive', fa=e.face||1;
    if(sub){ cx.strokeStyle='rgba(230,250,248,.7)'; cx.lineWidth=2; cx.beginPath(); cx.ellipse(0,r*.3,r*1.3+Math.sin(t*6)*2,r*.4,0,0,TAU); cx.stroke(); cx.save(); cx.scale(fa,1); cx.beginPath(); cx.moveTo(-r*.3,r*.2); cx.quadraticCurveTo(r*.1,-r*.9,r*.5,r*.2); cx.closePath(); cx.fillStyle=F('#3a5a3a'); cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke(); cx.restore(); return; }
    const sr=st==='strand', up=sr?.4:1, am=st==='aim';
    cx.save(); cx.scale(fa,1); if(sr) cx.rotate(Math.sin(t*14)*.25);
    cx.beginPath(); for(let k=0;k<=8;k++){ const q=k/8, x=-r*1.6+q*r*2.4, y=r*.4-Math.sin(q*Math.PI)*r*1.3*up+Math.sin(t*8-q*5)*r*.18; k?cx.lineTo(x,y-r*.28*(1-q*.4)):cx.moveTo(x,y); }
    for(let k=8;k>=0;k--){ const q=k/8, x=-r*1.6+q*r*2.4, y=r*.4-Math.sin(q*Math.PI)*r*1.3*up+Math.sin(t*8-q*5)*r*.18; cx.lineTo(x,y+r*.28*(1-q*.4)); } cx.closePath(); cx.fillStyle=F('#4a6a3e'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='#d8c860'; for(let k=1;k<7;k++){ const q=k/8, x=-r*1.6+q*r*2.4, y=r*.4-Math.sin(q*Math.PI)*r*1.3*up+Math.sin(t*8-q*5)*r*.18; cx.beginPath(); cx.arc(x,y,r*.08,0,TAU); cx.fill(); } }
    cx.translate(r*.8,r*.4-Math.sin(Math.PI*.9)*r*1.3*up); cx.rotate(am?-.3:0); ell(0,0,r*.5,r*.38,F('#4a6a3e'),3); cx.beginPath(); cx.moveTo(r*.1,r*.05); cx.lineTo(r*.55,am?r*.3:r*.12); cx.lineTo(r*.1,r*.2); cx.closePath(); cx.fillStyle=F('#2a1a1a'); cx.fill(); cx.lineWidth=2; cx.stroke();
    ell(r*.1,-r*.15,r*.12,r*.12,F('#f0e8a0'),1.8); if(!fl) ell(r*.13,-r*.15,r*.05,r*.08,am?'#ff3a3a':'#111',0); cx.restore();
    if(st==='surf'||st==='spit'||am){ cx.strokeStyle='rgba(230,250,248,.75)'; cx.lineWidth=2; cx.beginPath(); cx.ellipse(0,r*.45,r*1.6,r*.4,0,0,TAU); cx.stroke(); } },
  bosun(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time, half=e.hp<e.maxHp*.5, s=1+e.sq*.1, st=e.st, b=Math.sin(t*2)*3, ch=st==='aimA'||st==='volley'||st==='spin';
    cx.fillStyle='rgba(0,40,40,.25)'; cx.beginPath(); cx.ellipse(0,r*.85,r*1.1,r*.3,0,0,TAU); cx.fill(); cx.save(); cx.translate(0,-r*.25+b); cx.scale(s*(e.face||1),2-s);
    if(!fl){ const g=cx.createRadialGradient(0,-r*.4,r*.2,0,-r*.4,r*2.3); g.addColorStop(0,half?'rgba(255,200,120,.28)':'rgba(140,255,220,.3)'); g.addColorStop(1,'rgba(140,255,220,0)'); cx.fillStyle=g; cx.beginPath(); cx.arc(0,-r*.4,r*2.3,0,TAU); cx.fill(); }
    cx.beginPath(); cx.moveTo(-r*.95,-r*.55); cx.quadraticCurveTo(-r*1.15,r*.5,-r*.7,r*1.05); for(let k=0;k<4;k++){ const x=-r*.7+k*r*.35, w=Math.sin(t*4+k)*r*.08; cx.quadraticCurveTo(x+r*.17+w,r*1.3,x+r*.35,r*1.05); } cx.quadraticCurveTo(r*1.15,r*.5,r*.95,-r*.55); cx.closePath(); cx.fillStyle=F('#24424a'); cx.fill(); cx.lineWidth=3.2; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='#c8a04a'; for(const y of [-.25,.1,.45]){ cx.beginPath(); cx.arc(-r*.25,r*y,r*.06,0,TAU); cx.arc(r*.25,r*y,r*.06,0,TAU); cx.fill(); } cx.fillStyle='#5a2a2a'; cx.fillRect(-r*.95,r*.35,r*1.9,r*.13); cx.strokeStyle='rgba(160,255,230,.4)'; cx.lineWidth=1.8; cx.beginPath(); cx.moveTo(-r*.6,-r*.2); cx.lineTo(-r*.5,r*.9); cx.moveTo(r*.55,-r*.1); cx.lineTo(r*.6,r*.85); cx.stroke(); }
    ell(0,-r*.9,r*.55,r*.5,F('#bfe8dc'),3); cx.beginPath(); cx.moveTo(-r*.5,-r*.75); cx.quadraticCurveTo(-r*.45,-r*.05,0,r*.05+Math.sin(t*3)*3); cx.quadraticCurveTo(r*.45,-r*.05,r*.5,-r*.75); cx.quadraticCurveTo(0,-r*.55,-r*.5,-r*.75); cx.closePath(); cx.fillStyle=F('#d8dcd8'); cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke();
    const ec=fl?'#fff':half?'#ffb050':'#9affe0'; for(const sd of [-1,1]){ ell(sd*r*.2,-r*.98,r*.1,r*.08,F('#0e2226'),0); if(!fl) ell(sd*r*.2,-r*.98,r*.05,r*.05,ec,0); }
    cx.beginPath(); cx.moveTo(-r*1.05,-r*1.2); cx.quadraticCurveTo(0,-r*2.05,r*1.05,-r*1.2); cx.quadraticCurveTo(0,-r*1.45,-r*1.05,-r*1.2); cx.closePath(); cx.fillStyle=F('#1e2a30'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke(); if(!fl){ cx.strokeStyle='#c8a04a'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.9,-r*1.24); cx.quadraticCurveTo(0,-r*1.5,r*.9,-r*1.24); cx.stroke(); }
    if(!e.an&&st!=='spin'){ cx.save(); cx.translate(r*.95,-r*.1); cx.rotate(ch?-.9:.15+Math.sin(t*2)*.1); drawAnchor(cx,r*.75,F); cx.restore(); }
    cx.restore(); }
});
function drawAnchor(g,s,F){ F=F||(c=>c); g.strokeStyle=OUT; g.lineWidth=s*.34; g.lineCap='round'; g.beginPath(); g.moveTo(0,-s); g.lineTo(0,s*.8); g.moveTo(-s*.7,s*.35); g.quadraticCurveTo(0,s*1.25,s*.7,s*.35); g.moveTo(-s*.45,-s*.55); g.lineTo(s*.45,-s*.55); g.stroke();
  g.strokeStyle=F('#8a9298'); g.lineWidth=s*.2; g.stroke(); g.fillStyle=F('#8a9298'); g.beginPath(); g.arc(0,-s*1.05,s*.2,0,TAU); g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke(); g.lineCap='butt'; }
Object.assign(DR,{
  boss15(e,col,fl){ const r=e.r, t=G.time, F=c=>fl?'#fff':c, s=1+e.sq*.06, st=e.st, ch=st==='ink'||st==='wave'||st==='finale', ph=e.ph||0;
    if(!fl) for(let k=0;k<4;k++){ const sd=k<2?-1:1, i=k%2, x0=sd*r*(.7+i*.3), y0=r*.3, a=sd*(1.2+i*.5)+Math.sin(t*1.6+k)*.3; drawTentacle(x0,y0,x0+Math.sin(a)*r*(1.5+i*.5),y0+Math.cos(a)*r*.5+r*.4,r*.26,t,k*2); }
    if(ph){ cx.save(); cx.translate(0,-r*.3); cx.rotate(t*(.6+ph*.4)); cx.strokeStyle=e.rage?'rgba(255,90,120,.55)':'rgba(127,224,208,.5)'; cx.lineWidth=2.6; for(let k=0;k<ph*2;k++){ cx.beginPath(); cx.arc(0,0,r*(1.9+.12*(k%2)),k*TAU/(ph*2),k*TAU/(ph*2)+.6); cx.stroke(); } cx.restore(); }
    if(e.tfx>0){ const q=1-e.tfx/1.4; cx.save(); cx.globalAlpha=1-q; cx.strokeStyle='#e8fffa'; cx.lineWidth=5*(1-q)+1; cx.beginPath(); cx.ellipse(0,r*.4,r*(1+q*3),r*(.4+q*1.2),0,0,TAU); cx.stroke(); cx.restore(); }
    cx.save(); cx.translate(0,Math.sin(t*1.2)*4); cx.scale(s,2-s);
    cx.beginPath(); cx.moveTo(-r*1.25,r*.5); cx.bezierCurveTo(-r*1.45,-r*.6,-r*.9,-r*1.9,0,-r*1.95); cx.bezierCurveTo(r*.9,-r*1.9,r*1.45,-r*.6,r*1.25,r*.5); cx.closePath(); cx.fillStyle=F('#6a3a5a'); cx.fill(); cx.lineWidth=3.6; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='rgba(255,255,255,.12)'; cx.beginPath(); cx.ellipse(-r*.45,-r*1.25,r*.35,r*.2,-.5,0,TAU); cx.fill(); cx.fillStyle='rgba(40,10,30,.35)'; for(const [x,y,rr] of [[-.6,-.6,.12],[.5,-.9,.1],[.1,-1.4,.09],[.75,-.3,.08],[-.25,-1.05,.07]]){ cx.beginPath(); cx.arc(r*x,r*y,r*rr,0,TAU); cx.fill(); } }
    const ec=fl?'#fff':e.rage?'#ff5a4a':ph>=2?'#ffb050':'#f0e070'; for(const sd of [-1,1]){ ell(sd*r*.5,-r*.25,r*.32,r*.26,F('#f4ecd0'),3); if(!fl){ cx.fillStyle='#1a0e14'; cx.fillRect(sd*r*.5-r*.2,-r*.3,r*.4,r*.1); cx.fillStyle=ec; cx.beginPath(); cx.ellipse(sd*r*.5,-r*.25,r*.25,r*.06,0,0,TAU); cx.fill(); cx.fillStyle='rgba(255,240,120,.25)'; cx.beginPath(); cx.arc(sd*r*.5,-r*.25,r*.45,0,TAU); cx.fill(); }
      cx.strokeStyle=OUT; cx.lineWidth=3; cx.beginPath(); cx.moveTo(sd*r*.85,-r*.55); cx.quadraticCurveTo(sd*r*.5,-r*.72,sd*r*.18,-r*.5); cx.stroke(); }
    cx.beginPath(); cx.moveTo(-r*.2,r*.12); cx.lineTo(0,r*(ch?.6:.42)); cx.lineTo(r*.2,r*.12); cx.closePath(); cx.fillStyle=F('#2a1a1a'); cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke();
    cx.restore();
    cx.fillStyle='rgba(46,95,106,.92)'; cx.beginPath(); cx.ellipse(0,r*.62,r*1.7,r*.42,0,0,Math.PI); cx.fill(); cx.strokeStyle='rgba(240,252,250,.9)'; cx.lineWidth=3; cx.beginPath(); for(let k=0;k<=16;k++){ const q=k/16, x=-r*1.7+q*r*3.4, y=r*.62+Math.sin(t*4+k)*3; k?cx.lineTo(x,y):cx.moveTo(x,y); } cx.stroke(); }
});
/* Gelände Schiffsfriedhof */
function terrK15(g,rnd,ph){
  if(ph==='floor'){
    for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]===2) continue; const x=c*T, y=r*T, lo=LOW&&LOW[c+r*COLS];
      if(lo){ g.fillStyle=(r+c)%2?'#8f826a':'#958870'; g.fillRect(x,y,T,T); g.fillStyle='rgba(60,90,90,.22)'; for(let k=0;k<2;k++){ g.beginPath(); g.ellipse(x+6+rnd()*28,y+8+rnd()*26,4+rnd()*7,2+rnd()*2.5,0,0,TAU); g.fill(); }
        g.strokeStyle='rgba(200,225,215,.28)'; g.lineWidth=1.2; g.beginPath(); for(let k=0;k<2;k++){ const sy=y+8+rnd()*26, sx=x+rnd()*8; g.moveTo(sx,sy); g.quadraticCurveTo(sx+10,sy-3,sx+20+rnd()*10,sy); } g.stroke(); }
      else { g.strokeStyle='rgba(120,100,70,.22)'; g.lineWidth=1.3; g.beginPath(); for(let k=0;k<2;k++){ const sy=y+6+rnd()*28, sx=x+rnd()*6; g.moveTo(sx,sy); g.bezierCurveTo(sx+8,sy-4,sx+16,sy+4,sx+26+rnd()*8,sy); } g.stroke(); } }
    if(LOW){ g.strokeStyle='rgba(70,60,45,.45)'; g.lineWidth=2; g.beginPath(); for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(!LOW[c+r*COLS]) continue; const x=c*T, y=r*T, L=(cc,rr)=>cc<0||rr<0||cc>=COLS||rr>=ROWS||LOW[cc+rr*COLS]||gAt(cc,rr)===2;
      if(!L(c,r-1)){ g.moveTo(x,y+1); g.lineTo(x+T,y+1); } if(!L(c,r+1)){ g.moveTo(x,y+T-1); g.lineTo(x+T,y+T-1); } if(!L(c-1,r)){ g.moveTo(x+1,y); g.lineTo(x+1,y+T); } if(!L(c+1,r)){ g.moveTo(x+T-1,y); g.lineTo(x+T-1,y+T); } } g.stroke(); } }
  if(ph==='vents'){ for(const v of VENTS){ g.fillStyle='#6a5a44'; g.beginPath(); g.ellipse(v.x,v.y+2,17,11,0,0,TAU); g.fill(); g.strokeStyle=OUT; g.lineWidth=2.4; g.stroke(); g.fillStyle='#2a2a26'; g.beginPath(); g.ellipse(v.x,v.y+2,9,5.5,0,0,TAU); g.fill();
      g.fillStyle='#e8e0d0'; for(let k=0;k<5;k++){ const a=k*1.25+.3; g.beginPath(); g.arc(v.x+Math.cos(a)*14,v.y+2+Math.sin(a)*8,1.8,0,TAU); g.fill(); } } } }
function dekoK15(g,x,y,k,rnd){
  if(k<.22){ g.save(); g.translate(x,y); g.rotate(rnd()*TAU); g.fillStyle=rnd()<.5?'#f0d8c8':'#e8b8a0'; g.strokeStyle=OUT; g.lineWidth=1.2; g.beginPath(); g.moveTo(0,-5); g.quadraticCurveTo(6,-4,5,3); g.lineTo(-5,3); g.quadraticCurveTo(-6,-4,0,-5); g.fill(); g.stroke(); g.strokeStyle='rgba(120,80,60,.6)'; g.beginPath(); for(const q of [-3,0,3]){ g.moveTo(0,-4); g.lineTo(q,3); } g.stroke(); g.restore(); }
  else if(k<.32){ g.save(); g.translate(x,y); g.rotate(rnd()*TAU); g.fillStyle='#d8784a'; g.strokeStyle=OUT; g.lineWidth=1.3; g.beginPath(); for(let q=0;q<10;q++){ const a=q*Math.PI/5, rr=q%2?2.4:6.5; g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } g.closePath(); g.fill(); g.stroke(); g.restore(); }
  else if(k<.55){ g.strokeStyle='#3e5a3a'; g.lineWidth=2.2; g.lineCap='round'; g.beginPath(); for(let q=0;q<3;q++){ g.moveTo(x+q*3-3,y+3); g.quadraticCurveTo(x+q*3-6,y-5,x+q*3-2,y-10-rnd()*4); } g.stroke(); }
  else if(k<.62){ g.strokeStyle='#8a7050'; g.lineWidth=2.2; g.beginPath(); g.arc(x,y,5,0,TAU); g.arc(x,y,2.5,0,TAU); g.stroke(); }
  else if(k<.68){ g.fillStyle='#6a5038'; g.strokeStyle=OUT; g.lineWidth=1.6; g.save(); g.translate(x,y); g.rotate(rnd()*3); g.fillRect(-10,-2.5,20,5); g.strokeRect(-10,-2.5,20,5); g.restore(); }
  else { g.fillStyle='rgba(90,80,60,.28)'; g.beginPath(); g.ellipse(x,y,5,2.2,0,0,TAU); g.fill(); } }
function waterK15(g,x,y,c,r,rnd){ const gr=g.createLinearGradient(0,y,0,y+T); gr.addColorStop(0,'#2e5f6a'); gr.addColorStop(1,'#234c56'); g.fillStyle=gr; g.fillRect(x,y,T,T);
  if(gAt(c,r-1)!==2){ g.fillStyle='rgba(10,30,35,.45)'; g.fillRect(x,y,T,7); g.fillStyle='rgba(235,250,245,.75)'; g.fillRect(x,y+7,T,2); }
  g.strokeStyle='rgba(200,240,235,.35)'; g.lineWidth=1.6; g.lineCap='round'; for(let k=0;k<2;k++){ const sy=y+12+rnd()*22, sx=x+rnd()*14; g.beginPath(); g.moveTo(sx,sy); g.quadraticCurveTo(sx+6,sy-3,sx+12,sy); g.quadraticCurveTo(sx+18,sy+3,sx+24,sy); g.stroke(); }
  if(rnd()<.15){ g.strokeStyle='#3e5a3a'; g.lineWidth=2; g.beginPath(); const sx=x+8+rnd()*24; g.moveTo(sx,y+T-4); g.quadraticCurveTo(sx-4,y+T-14,sx+2,y+T-22); g.stroke(); } }
function wallK15(g,x,y,c,r,rnd){ const face=gAt(c,r+1)!==1, top=y-FACE;
  g.fillStyle='#4e3a2c'; g.fillRect(x,top,T,T); g.strokeStyle='rgba(20,12,8,.55)'; g.lineWidth=1.3; g.beginPath(); for(let q=1;q<4;q++){ g.moveTo(x,top+q*T/4); g.lineTo(x+T,top+q*T/4); } for(let q=0;q<4;q++){ const ox=x+((q*13+c*7)%T); g.moveTo(ox,top+q*T/4); g.lineTo(ox,top+(q+1)*T/4); } g.stroke();
  g.fillStyle='rgba(255,230,190,.08)'; for(let q=0;q<4;q++) g.fillRect(x,top+q*T/4+1,T,2);
  g.fillStyle='#2a2420'; for(let q=0;q<3;q++){ g.beginPath(); g.arc(x+6+q*14,top+T/4-3,1.3,0,TAU); g.fill(); }
  if(gAt(c,r-1)!==1){ g.fillStyle='#6a5240'; g.fillRect(x,top,T,5); g.strokeStyle=OUT; g.lineWidth=1.4; g.strokeRect(x+.5,top+.5,T-1,5); }
  if(face&&rnd()<.25){ const px=x+T/2, py=top+T*.55; g.fillStyle='#8a7a5a'; g.beginPath(); g.arc(px,py,7,0,TAU); g.fill(); g.strokeStyle=OUT; g.lineWidth=2; g.stroke(); g.fillStyle='#102026'; g.beginPath(); g.arc(px,py,4.5,0,TAU); g.fill(); g.fillStyle='rgba(150,240,220,.35)'; g.beginPath(); g.arc(px-1,py-1,2,0,TAU); g.fill(); }
  g.fillStyle='#d8d4c4'; g.strokeStyle='rgba(40,30,20,.6)'; g.lineWidth=1; for(let k=0;k<4;k++){ if(rnd()<.4) continue; const bx=x+4+rnd()*32, by=top+T-6-rnd()*14; g.beginPath(); g.moveTo(bx-3,by+2); g.lineTo(bx,by-3); g.lineTo(bx+3,by+2); g.closePath(); g.fill(); g.stroke(); }
  for(let k=0;k<3;k++){ if(rnd()<.5) continue; g.fillStyle='#3e5a3a'; g.beginPath(); g.ellipse(x+4+rnd()*32,top+T-3,5+rnd()*4,3,0,0,TAU); g.fill(); } }
function rockK15(g,x,y,rnd){ g.fillStyle='rgba(10,20,20,.28)'; g.beginPath(); g.ellipse(x+3,y+12,T*.45,T*.18,0,0,TAU); g.fill(); const q=rnd();
  if(q<.4){ // Fass
    g.fillStyle='#6a4a30'; g.strokeStyle=OUT; g.lineWidth=3; rrect(g,x-13,y-20,26,30,6); g.fill(); g.stroke(); g.fillStyle='#7c5a3c'; g.beginPath(); g.ellipse(x,y-20,13,5,0,0,TAU); g.fill(); g.stroke(); g.strokeStyle='#3a3a3e'; g.lineWidth=2.6; for(const yy of [-13,2]){ g.beginPath(); g.moveTo(x-13,y+yy); g.lineTo(x+13,y+yy); g.stroke(); }
    g.fillStyle='#d8d4c4'; for(let k=0;k<4;k++){ g.beginPath(); g.arc(x-9+rnd()*18,y+4+rnd()*5,1.8,0,TAU); g.fill(); } g.fillStyle='#3e5a3a'; g.beginPath(); g.ellipse(x+6,y+9,7,3,0,0,TAU); g.fill(); }
  else if(q<.7){ // Mastbruch
    g.save(); g.translate(x,y); g.rotate(-.25); g.fillStyle='#5a4230'; g.strokeStyle=OUT; g.lineWidth=3; rrect(g,-8,-28,16,40,4); g.fill(); g.stroke(); g.beginPath(); g.moveTo(-8,-28); g.lineTo(-3,-34); g.lineTo(2,-27); g.lineTo(6,-33); g.lineTo(8,-28); g.fillStyle='#7a5a40'; g.fill(); g.stroke();
    g.strokeStyle='#c8b080'; g.lineWidth=2; g.beginPath(); g.moveTo(-8,-14); g.quadraticCurveTo(-18,-6,-14,8); g.stroke(); g.restore(); g.fillStyle='#d8d4c4'; for(let k=0;k<5;k++){ g.beginPath(); g.arc(x-8+rnd()*16,y+2+rnd()*8,1.7,0,TAU); g.fill(); } }
  else { // Fels mit Seepocken
    g.fillStyle=C.rock2; g.strokeStyle=OUT; g.lineWidth=3; g.beginPath(); g.moveTo(x-T*.42,y+10); g.lineTo(x-T*.36,y-10); g.lineTo(x-T*.1,y-T*.42); g.lineTo(x+T*.22,y-T*.36); g.lineTo(x+T*.42,y-4); g.lineTo(x+T*.36,y+10); g.closePath(); g.fill(); g.stroke();
    g.fillStyle=C.rock; g.beginPath(); g.moveTo(x-T*.3,y-8); g.lineTo(x-T*.08,y-T*.36); g.lineTo(x+T*.2,y-T*.3); g.lineTo(x+T*.3,y-6); g.lineTo(x,y-2); g.closePath(); g.fill();
    g.fillStyle='#e8e4d8'; g.strokeStyle='rgba(40,40,30,.6)'; g.lineWidth=1; for(let k=0;k<8;k++){ const bx=x-T*.3+rnd()*T*.6, by=y-4+rnd()*12; g.beginPath(); g.arc(bx,by,2.2,0,TAU); g.fill(); g.stroke(); } g.fillStyle='#3e5a3a'; g.beginPath(); g.ellipse(x-6,y+8,10,3.5,0,0,TAU); g.fill(); } }
function bushK15(g,x,y,r){ g.lineCap='round'; for(const [w,col] of [[4.4,OUT],[2.2,'#8a9a5a']]){ g.strokeStyle=col; g.lineWidth=w; for(let k=0;k<5;k++){ const a=-Math.PI/2+(k-2)*.38; g.beginPath(); g.moveTo(x,y+r*.4); g.quadraticCurveTo(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.6,x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.3); g.stroke(); } } }
/* Flut, Treibholz, Tentakel, Strudel (Bodenebene) */
function drawK15G(){ const d=G.td, t=G.time;
  if(d&&LOW&&d.lvl>.01){ const L=d.lvl, rise=d.ph==='rise';
    for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(!LOW[c+r*COLS]) continue; const x=c*T, y=r*T; cx.fillStyle='rgba(40,105,115,'+(.68*L)+')'; cx.fillRect(x,y,T,T);
      if(L>.4){ cx.strokeStyle='rgba(210,245,240,'+(.3*L)+')'; cx.lineWidth=1.6; cx.beginPath(); const ph=(t*.8+c*.37+r*.21)%1, sy=y+8+ph*24; cx.moveTo(x+4,sy); cx.quadraticCurveTo(x+T/2,sy-4*Math.sin(t*3+c),x+T-4,sy); cx.stroke(); } }
    cx.strokeStyle='rgba(240,252,250,'+(.85*L)+')'; cx.lineWidth=rise?3.4:2.4; cx.lineCap='round'; cx.beginPath();
    for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(!LOW[c+r*COLS]) continue; const x=c*T, y=r*T, Lw=(cc,rr)=>cc<0||rr<0||cc>=COLS||rr>=ROWS||LOW[cc+rr*COLS]||gAt(cc,rr)===2, w=Math.sin(t*4+c+r)*2.5;
      if(!Lw(c,r-1)){ cx.moveTo(x,y+2+w); cx.quadraticCurveTo(x+T/2,y+5-w,x+T,y+2+w); } if(!Lw(c,r+1)){ cx.moveTo(x,y+T-2-w); cx.quadraticCurveTo(x+T/2,y+T-5+w,x+T,y+T-2-w); } if(!Lw(c-1,r)){ cx.moveTo(x+2+w,y); cx.quadraticCurveTo(x+5-w,y+T/2,x+2+w,y+T); } if(!Lw(c+1,r)){ cx.moveTo(x+T-2-w,y); cx.quadraticCurveTo(x+T-5+w,y+T/2,x+T-2-w,y+T); } }
    cx.stroke(); if(d.lvl>.5&&!lite&&Math.random()<.5){ const i=(Math.random()*LOW.length)|0; if(LOW[i]) part({x:(i%COLS)*T+rand(4,T-4),y:((i/COLS)|0)*T+rand(4,T-4),vx:d.cur*30,vy:0,r:rand(1.5,2.5),col:'rgba(235,250,248,.8)',life:.6,drag:1}); } }
  for(const l of G.lg||[]){ cx.save(); cx.globalAlpha=Math.max(0,Math.min(1,l.a)); cx.translate(l.x,l.y+Math.sin(G.time*3+l.x*.02)*2); cx.rotate(Math.sin(l.rot)*.08);
    cx.fillStyle='rgba(20,50,55,.35)'; cx.beginPath(); cx.ellipse(0,8,38,8,0,0,TAU); cx.fill(); rrect(cx,-36,-9,72,18,8); cx.fillStyle='#6a4a30'; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke(); cx.strokeStyle='rgba(30,18,10,.5)'; cx.lineWidth=1.4; cx.beginPath(); cx.moveTo(-28,-3); cx.lineTo(20,-3); cx.moveTo(-20,3); cx.lineTo(28,3); cx.stroke();
    ell(-36,0,5,9,'#8a6a48',2.4); ell(36,0,5,9,'#8a6a48',2.4); cx.fillStyle='#3e5a3a'; cx.beginPath(); cx.ellipse(10,-8,8,3,0,0,TAU); cx.fill(); cx.strokeStyle='rgba(240,252,250,.8)'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-Math.sign(l.vx)*42,-6); cx.quadraticCurveTo(-Math.sign(l.vx)*48,0,-Math.sign(l.vx)*42,8); cx.stroke(); cx.restore(); }
  for(const w of G.wp||[]){ const k=Math.min(1,w.t/w.warn), fade=Math.min(1,(w.life-w.t)*2); cx.save(); cx.translate(w.x,w.y); cx.globalAlpha=Math.max(0,fade); cx.scale(1,.55);
    cx.fillStyle='rgba(20,60,70,'+(.45*k)+')'; cx.beginPath(); cx.arc(0,0,70*k,0,TAU); cx.fill(); if(w.t<w.warn){ cx.strokeStyle='rgba(255,60,60,'+(.5+.4*Math.sin(t*20))+')'; cx.lineWidth=3; cx.beginPath(); cx.arc(0,0,74,0,TAU); cx.stroke(); }
    for(let q=0;q<4;q++){ cx.strokeStyle=q%2?'rgba(240,252,250,.85)':'rgba(120,210,210,.8)'; cx.lineWidth=3; cx.beginPath(); cx.arc(0,0,(18+q*14)*k,-t*(5-q)+q,-t*(5-q)+q+3.4); cx.stroke(); } cx.restore(); }
  for(const q of G.tc||[]){ if(q.t<0) continue; const warn=q.t<q.warn, a=warn?q.t/q.warn:1, ret=Math.max(0,q.t-q.warn-q.stay)/.3;
    if(warn){ cx.fillStyle='rgba(255,50,60,'+(.12+.12*a)+')'; cx.strokeStyle='rgba(230,40,60,'+(.5+.4*Math.sin(t*22))+')'; cx.lineWidth=2.4; if(q.o==='v'){ cx.fillRect(q.x-q.w/2,T*2.4,q.w,q.y1-T*2.4); cx.strokeRect(q.x-q.w/2,T*2.4,q.w,q.y1-T*2.4); } else { cx.fillRect(0,q.y-q.w/2,RW,q.w); cx.strokeRect(0,q.y-q.w/2,RW,q.w); } continue; }
    const k=1-Math.min(1,ret); if(q.o==='v') drawTentacle(q.x,T*2.2,q.x,T*2.2+(q.y1-T*2.2)*k,q.w*.42,t,q.x); else { const sd=q.d>0?-1:1; drawTentacle(sd<0?-30:RW+30,q.y,sd<0?-30+(RW+40)*k:RW+30-(RW+40)*k,q.y,q.w*.42,t,q.y); } } }
function drawTentacle(x0,y0,x1,y1,w,t,s){ const L=Math.hypot(x1-x0,y1-y0); if(L<4) return; const ux=(x1-x0)/L, uy=(y1-y0)/L, nx=-uy, ny=ux, N=14, pts=[];
  for(let i=0;i<=N;i++){ const q=i/N, wv=Math.sin(t*5+q*6+s)*6*q; pts.push([x0+ux*L*q+nx*wv,y0+uy*L*q+ny*wv,w*(1-q*.65)]); }
  cx.beginPath(); for(const p of pts) cx.lineTo(p[0]+nx*p[2],p[1]+ny*p[2]); for(let i=pts.length-1;i>=0;i--){ const p=pts[i]; cx.lineTo(p[0]-nx*p[2],p[1]-ny*p[2]); } cx.closePath(); cx.fillStyle='#6a3a5a'; cx.fill(); cx.lineWidth=3.2; cx.strokeStyle=OUT; cx.stroke();
  cx.beginPath(); for(const p of pts) cx.lineTo(p[0]-nx*p[2]*.15,p[1]-ny*p[2]*.15); for(let i=pts.length-1;i>=0;i--){ const p=pts[i]; cx.lineTo(p[0]-nx*p[2]*.95,p[1]-ny*p[2]*.95); } cx.closePath(); cx.fillStyle='#c88aa0'; cx.fill();
  cx.fillStyle='#f0c8d0'; cx.strokeStyle='rgba(60,20,40,.6)'; cx.lineWidth=1.2; for(let i=1;i<N;i+=1){ const p=pts[i]; cx.beginPath(); cx.arc(p[0]-nx*p[2]*.55,p[1]-ny*p[2]*.55,Math.max(1.5,p[2]*.28),0,TAU); cx.fill(); cx.stroke(); }
  const e=pts[N]; cx.fillStyle='rgba(240,252,250,.8)'; cx.beginPath(); cx.ellipse(e[0],e[1],w*1.2,w*.5,0,0,TAU); cx.fill(); }
/* Anker des Bootsmanns, Kraken-Körper liegt in DR.boss15 */
function drawK15A(){ for(const e of G.en){ if(e.dead||e.type!=='bosun') continue; if(e.st==='aimA'){ const w=30, l=e.ln||400; cx.save(); cx.translate(e.x,e.y-10); cx.rotate(e.da); cx.fillStyle='rgba(255,50,50,.14)'; cx.fillRect(0,-w/2,l,w); cx.strokeStyle='rgba(230,40,60,'+(.5+.4*Math.sin(G.time*22))+')'; cx.lineWidth=2.2; cx.strokeRect(0,-w/2,l,w); cx.restore(); }
    const pts=[]; if(e.an) pts.push([e.an.x,e.an.y]); if(e.st==='spin') pts.push([e.x+Math.cos(e.sa)*140,e.y+Math.sin(e.sa)*140]);
    for(const [ax,ay] of pts){ cx.strokeStyle=OUT; cx.lineWidth=5; cx.setLineDash([7,5]); cx.beginPath(); cx.moveTo(e.x,e.y-14); cx.lineTo(ax,ay); cx.stroke(); cx.strokeStyle='#8a9298'; cx.lineWidth=3; cx.stroke(); cx.setLineDash([]); cx.save(); cx.translate(ax,ay); cx.rotate(Math.atan2(ay-e.y,ax-e.x)-Math.PI/2+Math.PI); drawAnchor(cx,16); cx.restore(); } }
  for(const e of G.en){ if(e.dead||e.spawnT>0) continue; if((e.type==='crab'||e.type==='eel')&&e.st==='aim'){ const w=e.r*1.6, l=e.ln||160; cx.save(); cx.translate(e.x,e.y); cx.rotate(e.da); cx.fillStyle='rgba(255,50,50,.15)'; cx.fillRect(0,-w/2,l,w); cx.strokeStyle='rgba(230,40,60,'+(.5+.4*Math.sin(G.time*22))+')'; cx.lineWidth=2; cx.strokeRect(0,-w/2,l,w); cx.restore(); }
    if(e.type==='pirate'&&e.st==='aim'){ const lock=e.t<.25, l=rayLen(e.x,e.y-14,e.da,700); cx.strokeStyle=lock?'rgba(255,80,80,.95)':'rgba(255,60,60,'+(.35+.25*Math.sin(G.time*20))+')'; cx.lineWidth=lock?2.4:1.3; cx.beginPath(); cx.moveTo(e.x,e.y-14); cx.lineTo(e.x+Math.cos(e.da)*l,e.y-14+Math.sin(e.da)*l); cx.stroke(); } } }
/* Nebel, Vignette, Pegel */
function drawK15O(){ if(!C.wreck) return; const cm=G.cam||{x:0,y:0}, t=G.time;
  if(!lite){ for(let i=0;i<7;i++){ const x=cm.x+((i*173.3+t*(10+i*3))%(VW+300))-150, y=cm.y+((i*131.7)%VH); const gr=cx.createRadialGradient(x,y,10,x,y,130); gr.addColorStop(0,'rgba(210,230,228,.13)'); gr.addColorStop(1,'rgba(210,230,228,0)'); cx.fillStyle=gr; cx.fillRect(x-130,y-130,260,260); } }
  const g3=cx.createRadialGradient(cm.x+VW/2,cm.y+VH*.55,VH*.34,cm.x+VW/2,cm.y+VH*.55,VH*.8); g3.addColorStop(0,'rgba(0,0,0,0)'); g3.addColorStop(1,'rgba(4,16,20,.42)'); cx.fillStyle=g3; cx.fillRect(cm.x-B,cm.y-B-FACE,VW+2*B,VH+2*B+FACE);
  const d=G.td; if(d&&G.phase==='fight'){ const x=cm.x+VW-16, y=cm.y+VH*.34, h=84, L=d.lvl, warn=d.ph==='low'&&d.t<1.4;
    cx.fillStyle='rgba(10,20,24,.55)'; rrect(cx,x-8,y-4,16,h+8,6); cx.fill(); cx.fillStyle='#6a4a30'; cx.fillRect(x-3,y,6,h); cx.strokeStyle=OUT; cx.lineWidth=1.6; cx.strokeRect(x-3,y,6,h); for(let k=1;k<4;k++){ cx.fillStyle='#e8e0d0'; cx.fillRect(x-6,y+k*h/4,5,1.6); }
    const wy=y+h*(1-L*.85)-4; cx.fillStyle='rgba(60,150,160,.85)'; cx.fillRect(x-6,wy,12,y+h-wy); cx.strokeStyle=warn?'rgba(255,90,90,'+(.6+.4*Math.sin(t*16))+')':'rgba(240,252,250,.95)'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(x-7,wy+Math.sin(t*5)*1.5); cx.quadraticCurveTo(x,wy-3,x+7,wy+Math.sin(t*5+1)*1.5); cx.stroke(); } }
