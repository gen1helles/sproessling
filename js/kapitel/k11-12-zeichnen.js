'use strict';
// Kapitel 11/12: Zeichnungen (Gegner, Loren, Fässer, Tore, Gelände)
function drawK11G(){
  if(G.trk) for(const t of G.trk){ if(t.st!=='warn'&&t.st!=='run') continue; const h=t.o==='h', p=t.st==='warn'?1-t.w/(G.room>=15?.85:1):1, bl=.35+.35*Math.sin(G.time*26);
    cx.strokeStyle='rgba(255,50,40,'+(t.st==='warn'?.25+.35*p+.2*bl:.35)+')'; cx.lineWidth=26; cx.lineCap='butt'; cx.beginPath(); if(h){ cx.moveTo(t.a-T/2,t.y); cx.lineTo(t.b+T/2,t.y); } else { cx.moveTo(t.x,t.a-T/2); cx.lineTo(t.x,t.b+T/2); } cx.stroke(); cx.lineCap='round';
    if(t.st==='warn'){ cx.strokeStyle='rgba(255,230,200,'+(.5+.4*bl)+')'; cx.lineWidth=3; const L=(h?t.b-t.a:t.b-t.a)+T, n=Math.max(2,Math.round(L/70)); for(let k=0;k<n;k++){ const q=((k+G.time*2.5)%n)/n, s=(t.d>0?q:1-q)*L+t.a-T/2, d=t.d*7; cx.beginPath(); if(h){ cx.moveTo(s-d,t.y-8); cx.lineTo(s+d,t.y); cx.lineTo(s-d,t.y+8); } else { cx.moveTo(t.x-8,s-d); cx.lineTo(t.x,s+d); cx.lineTo(t.x+8,s-d); } cx.stroke(); }
      const ex=h?(t.d>0?t.a-T*.5:t.b+T*.5):t.x+16, ey=h?t.y-18:(t.d>0?t.a-T*.5:t.b+T*.5); cx.fillStyle='#2a2420'; cx.fillRect(ex-1.5,ey,3,14); circ(ex,ey,6,bl>.35?'#ff3a2a':'#5a1a14',2); if(bl>.35){ cx.fillStyle='rgba(255,60,40,.35)'; cx.beginPath(); cx.arc(ex,ey,14,0,TAU); cx.fill(); } }
    if(t.st==='run') drawCart(h?t.p:t.x,h?t.y:t.p,h,t.d); }
  if(G.kg) for(const k of G.kg){ const lit=k.f>=0, fl=lit&&Math.sin(G.time*(k.f<.3?60:30))>0;
    if(lit){ const p=clamp(1-k.f/.7,0,1); cx.fillStyle='rgba(255,60,30,'+(.08+.14*p)+')'; cx.beginPath(); cx.arc(k.x,k.y,82,0,TAU); cx.fill(); cx.strokeStyle='rgba(255,60,30,'+(.5+.4*Math.sin(G.time*28))+')'; cx.lineWidth=2.5; cx.setLineDash([8,6]); cx.beginPath(); cx.arc(k.x,k.y,82,0,TAU); cx.stroke(); cx.setLineDash([]); }
    drawKeg(k.x,k.y+4,1,fl,lit); }
  if(G.rk) for(const q of G.rk){ if(q.f>=0){ const p=clamp(1-q.f/.45,0,1); cx.fillStyle='rgba(255,50,40,'+(.12+.2*p)+')'; cx.beginPath(); cx.arc(q.x,q.y,56,0,TAU); cx.fill(); cx.strokeStyle='rgba(230,30,40,'+(.6+.4*Math.sin(G.time*30))+')'; cx.lineWidth=2.5; cx.beginPath(); cx.arc(q.x,q.y,56,0,TAU); cx.stroke(); }
    cx.save(); cx.translate(q.x,q.y); cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(1,8,10,3.5,0,0,TAU); cx.fill(); cx.rotate(q.rot); drawKeg(0,0,.5,q.f>=0&&Math.sin(G.time*40)>0,q.f>=0,true); cx.restore(); }
  for(const e of G.en){ if(e.dead||e.spawnT>0) continue;
    if(e.type==='sapper'&&e.st==='wind'){ const n=(G.sr!=null?G.sr:G.room)>=15?2:1, al=.35+.3*Math.sin(G.time*26); for(let k=0;k<n;k++){ const a=e.da+(n>1?(k-.5)*.5:0), l=Math.min(330,rayLen(e.x,e.y+4,a,330)), ex=e.x+Math.cos(a)*l, ey=e.y+4+Math.sin(a)*l; cx.strokeStyle='rgba(255,180,80,'+al+')'; cx.lineWidth=2.5; cx.setLineDash([7,7]); cx.beginPath(); cx.moveTo(e.x,e.y+4); cx.lineTo(ex,ey); cx.stroke(); cx.setLineDash([]); cx.strokeStyle='rgba(255,60,40,'+(al+.2)+')'; cx.beginPath(); cx.arc(ex,ey,56,0,TAU); cx.stroke(); } }
    if((e.type==='orebrute'&&e.st==='brace')||(e.type==='stag'&&e.st==='brace')||(e.type==='hound'&&e.st==='crouch')||(e.type==='vine'&&e.st==='wind')){ const L=e.type==='hound'?262:e.type==='vine'?195:700, l=Math.min(L,rayLen(e.x,e.y,e.da,L)), w=e.type==='orebrute'?(e.hp<e.maxHp*.5?50:46):e.type==='vine'?30:e.r*1.6;
      for(const o of (e.type==='orebrute'&&e.hp<e.maxHp*.5)?[-.3,.3]:[0]){ const l2=o?Math.min(L,rayLen(e.x,e.y,e.da+o,L)):l; cx.save(); cx.translate(e.x,e.y); cx.rotate(e.da+o); cx.fillStyle='rgba(255,50,50,.17)'; cx.fillRect(0,-w/2,l2,w); cx.strokeStyle='rgba(230,30,40,'+(.5+.3*Math.sin(G.time*30))+')'; cx.lineWidth=2.2; cx.strokeRect(0,-w/2,l2,w); cx.restore(); } } }
  if(G.gts) for(const g of G.gts){ if(g.open&&g.op>=1) continue; drawGate(g); }
  if(G.rb) for(const b of G.rb){ cx.fillStyle='rgba(0,0,0,.28)'; cx.beginPath(); cx.ellipse(b.x+3,b.y+b.r*.75,b.r,b.r*.35,0,0,TAU); cx.fill(); cx.save(); cx.translate(b.x,b.y); cx.rotate(b.rot); circ(0,0,b.r,'#7a6e64',3.5); cx.fillStyle='#5c524a'; cx.beginPath(); cx.arc(5,6,b.r*.55,0,TAU); cx.fill(); for(const [a,c] of [[0,'#ffb050'],[2.1,'#6fe0d0'],[4.2,'#ffb050']]){ cx.fillStyle=c; cx.beginPath(); cx.moveTo(Math.cos(a)*b.r*.5,Math.sin(a)*b.r*.5-5); cx.lineTo(Math.cos(a)*b.r*.5+4,Math.sin(a)*b.r*.5); cx.lineTo(Math.cos(a)*b.r*.5,Math.sin(a)*b.r*.5+5); cx.lineTo(Math.cos(a)*b.r*.5-4,Math.sin(a)*b.r*.5); cx.closePath(); cx.fill(); } cx.fillStyle='rgba(255,255,255,.2)'; cx.beginPath(); cx.arc(-b.r*.35,-b.r*.35,b.r*.25,0,TAU); cx.fill(); cx.restore(); }
  for(const m of G.mk){ if(m.t<0||!(m.rock||m.thorn)) continue; const p=clamp(m.t/m.dur,0,1);
    if(m.rock){ const y=m.y-240*(1-p*p); cx.save(); cx.globalAlpha=Math.min(1,p*2.5); cx.translate(m.x,y); cx.rotate(p*4); circ(0,0,11,'#8a7e74',2.5); cx.fillStyle='#ffb050'; cx.fillRect(-3,-3,5,5); cx.restore(); }
    else { cx.strokeStyle='rgba(90,140,60,'+(.3+.5*p)+')'; cx.lineWidth=3; for(let k=0;k<5;k++){ const a=k*TAU/5+m.x; cx.beginPath(); cx.moveTo(m.x+Math.cos(a)*m.r*.3,m.y+Math.sin(a)*m.r*.3); cx.lineTo(m.x+Math.cos(a)*m.r*(.35+.5*p),m.y+Math.sin(a)*m.r*(.35+.5*p)); cx.stroke(); } } }
}
function drawCart(x,y,h,d){ cx.save(); cx.translate(x,y); if(!h) cx.rotate(Math.PI/2); if(d<0) cx.scale(-1,1);
  cx.strokeStyle='rgba(255,220,160,.35)'; cx.lineWidth=3; for(let k=0;k<3;k++){ cx.beginPath(); cx.moveTo(-28-k*12,-10+k*8); cx.lineTo(-48-k*16,-10+k*8); cx.stroke(); }
  cx.fillStyle='rgba(0,0,0,.3)'; cx.beginPath(); cx.ellipse(2,14,26,6,0,0,TAU); cx.fill();
  for(const wx of [-13,13]){ circ(wx,10,6,'#2a2420',2.5); circ(wx,10,2,'#8a8e9c',0); }
  cx.beginPath(); cx.moveTo(-24,-14); cx.lineTo(24,-14); cx.lineTo(20,8); cx.lineTo(-20,8); cx.closePath(); cx.fillStyle='#6a5a4e'; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
  cx.fillStyle='#4a3e36'; cx.fillRect(-22,-6,44,3); cx.fillStyle='#8a8e9c'; for(const bx of [-18,0,18]){ cx.beginPath(); cx.arc(bx,-10,1.6,0,TAU); cx.fill(); }
  for(const [ox,oy,c] of [[-10,-17,'#8a7e74'],[0,-20,'#ffb050'],[10,-17,'#8a7e74'],[5,-16,'#6fe0d0']]) circ(ox,oy,6,c,2);
  if(Math.sin(G.time*30)>0){ cx.fillStyle='#ffe066'; cx.beginPath(); cx.arc(24,8,3,0,TAU); cx.fill(); } cx.restore(); }
function drawKeg(x,y,s,fl,lit,small){ cx.save(); cx.translate(x,y); cx.scale(s,s); const F=c=>fl?'#fff':c;
  if(!small){ cx.fillStyle='rgba(0,0,0,.28)'; cx.beginPath(); cx.ellipse(2,13,15,5,0,0,TAU); cx.fill(); }
  cx.beginPath(); cx.moveTo(-12,-14); cx.quadraticCurveTo(-16,0,-12,14); cx.lineTo(12,14); cx.quadraticCurveTo(16,0,12,-14); cx.closePath(); cx.fillStyle=F('#8a5a32'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
  cx.fillStyle=F('#6a4024'); for(const xx of [-6,0,6]) cx.fillRect(xx-.8,-13,1.6,26);
  cx.fillStyle=F('#a83a2a'); cx.fillRect(-14,-9,28,4); cx.fillRect(-14,5,28,4); cx.lineWidth=1.6; cx.strokeRect(-14,-9,28,4); cx.strokeRect(-14,5,28,4);
  ell(0,-14,12,4,F('#a07048'),2.5); if(!small){ cx.fillStyle=F('#f4e0b0'); cx.beginPath(); cx.moveTo(0,-4); cx.lineTo(3,1); cx.lineTo(-3,1); cx.closePath(); cx.fill(); }
  cx.strokeStyle='#d8c8a0'; cx.lineWidth=1.8; cx.beginPath(); cx.moveTo(2,-16); cx.quadraticCurveTo(6,-22,4,-26); cx.stroke();
  if(lit){ cx.fillStyle='rgba(255,200,80,.5)'; cx.beginPath(); cx.arc(4,-27,6+Math.random()*2,0,TAU); cx.fill(); cx.fillStyle='#fff6c0'; cx.beginPath(); cx.arc(4,-27,2.5,0,TAU); cx.fill(); }
  cx.restore(); }
function drawGate(g){ const a=g.open?1-g.op:1, pul=.5+.5*Math.sin(G.time*5), near=Math.abs(P.y-g.y)<170;
  cx.save(); cx.globalAlpha=a; const y=g.y+T/2;
  for(let c=0;c<COLS;c++){ if(!g.open&&grid[g.r][c]!==4) continue; const x=c*T; cx.fillStyle='rgba(20,10,15,.35)'; cx.fillRect(x,y-10,T,22); }
  for(const [w,col] of [[11,OUT],[7,'#3a2a22'],[3,'#5a4030']]){ cx.strokeStyle=col; cx.lineWidth=w; for(let q=0;q<3;q++){ cx.beginPath(); for(let x=0;x<=RW;x+=10){ const yy=y+Math.sin(x*.07+q*2.1+G.time*.8)*7*(g.open?1+g.op*2:1)+(q-1)*4; x?cx.lineTo(x,yy):cx.moveTo(x,yy); } cx.stroke(); } }
  cx.fillStyle='#d8c8b0'; cx.strokeStyle=OUT; cx.lineWidth=1.4; for(let x=8;x<RW;x+=19){ const yy=y+Math.sin(x*.07+G.time*.8)*7, up=(x*7)%2?1:-1; cx.beginPath(); cx.moveTo(x-3,yy); cx.lineTo(x,yy+up*9); cx.lineTo(x+3,yy); cx.closePath(); cx.fill(); cx.stroke(); }
  for(let x=30;x<RW;x+=88){ const yy=y+Math.sin(x*.07+G.time*.8)*7; circ(x,yy,5.5,'#b8304a',2); circ(x,yy,2,'#ff7a9a',0); }
  if(!g.open&&near){ const n=G.en.filter(e=>!e.dead&&e.type!=='gbeetle'&&e.y>g.y+T).length; cx.fillStyle='rgba(255,80,110,'+(.08+.08*pul)+')'; cx.fillRect(0,y-18,RW,36); if(n){ cx.font='700 13px Fredoka, ui-rounded, sans-serif'; cx.textAlign='center'; cx.lineWidth=4; cx.lineJoin='round'; cx.strokeStyle=OUT; const s='Noch '+n+(n===1?' Gegner':' Gegner'); cx.strokeText(s,RW/2,y-20); cx.fillStyle='#ffc0d0'; cx.fillText(s,RW/2,y-20); } }
  cx.restore(); }
/* Zeichnen: über den Figuren (Dornenwand, Stimmung) */
function drawK11O(){ const W=G.fw;
  if(W&&W.y<RH+T*2){ const y0=W.y, y1=Math.max(RH+B+20,(G.cam?G.cam.y:0)+VH+B+40), t=G.time;
    const gr=cx.createLinearGradient(0,y0-60,0,y0+40); gr.addColorStop(0,'rgba(180,30,60,0)'); gr.addColorStop(1,'rgba(180,30,60,.28)'); cx.fillStyle=gr; cx.fillRect(-B,y0-60,RW+2*B,60);
    cx.beginPath(); cx.moveTo(-B,y1); for(let x=-B,k=0;x<=RW+B;x+=14,k++){ const h=(k%2?10:26)+Math.sin(t*2.3+k*1.7)*5; cx.lineTo(x,y0-(k%2?0:h)+Math.sin(t*1.4+k)*3); } cx.lineTo(RW+B,y1); cx.closePath();
    const g2=cx.createLinearGradient(0,y0-20,0,y0+160); g2.addColorStop(0,'#3a1a2a'); g2.addColorStop(1,'#0e060a'); cx.fillStyle=g2; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    cx.lineCap='round'; for(const [w,col] of [[7,OUT],[4,'#4a2a32']]){ cx.strokeStyle=col; cx.lineWidth=w; for(let q=0;q<5;q++){ cx.beginPath(); for(let x=-B;x<=RW+B;x+=12){ const yy=y0+14+q*16+Math.sin(x*.05+q*1.9+t*(1+q*.2))*8; x>-B?cx.lineTo(x,yy):cx.moveTo(x,yy); } cx.stroke(); } }
    for(let k=0;k<9;k++){ const x=((k*53.7)%RW), yy=y0+22+(k%3)*18, f=.5+.5*Math.sin(t*3+k*2); cx.fillStyle='rgba(255,60,100,'+(.35+.4*f)+')'; cx.beginPath(); cx.arc(x,yy,3.2,0,TAU); cx.fill(); }
    if(Math.random()<.4) part({x:rand(0,RW),y:y0-4,vx:rand(-20,20),vy:rand(-60,-20),r:rand(1.5,3),col:pick(['#b8304a','#5a2a32','#ff7a9a']),life:.6,drag:1}); }
  if(C.mine||C.thorn){ const cm=G.cam||{x:0,y:0}; if(!lite){
      if(C.mine){ for(let i=0;i<16;i++){ const x=cm.x+((i*131.7+Math.sin(G.time*.4+i)*20)%VW+VW)%VW, y=cm.y+((i*77.3+G.time*(8+i%5*3))%(VH+20)+VH+20)%(VH+20)-10; cx.fillStyle='rgba(255,220,170,'+(.18+.12*Math.sin(G.time*2+i))+')'; cx.beginPath(); cx.arc(x,y,1.2+(i%3)*.5,0,TAU); cx.fill(); } }
      else { for(let i=0;i<12;i++){ const sp=18+(i%4)*6, x=cm.x+((i*149.3+Math.sin(G.time*.8+i)*36)%VW+VW)%VW, y=cm.y+((i*97.1+G.time*sp)%(VH+40)+VH+40)%(VH+40)-20, a=G.time*1.6+i*2; cx.save(); cx.translate(x,y); cx.rotate(a); cx.fillStyle=i%3?'rgba(200,40,70,.7)':'rgba(255,120,150,.7)'; cx.beginPath(); cx.ellipse(0,0,4,2.2,0,0,TAU); cx.fill(); cx.restore(); } } }
    const g3=cx.createRadialGradient(cm.x+VW/2,cm.y+VH*.55,VH*.32,cm.x+VW/2,cm.y+VH*.55,VH*.78); g3.addColorStop(0,'rgba(0,0,0,0)'); g3.addColorStop(1,C.mine?'rgba(10,6,2,.45)':'rgba(20,4,12,.4)'); cx.fillStyle=g3; cx.fillRect(cm.x-B,cm.y-B-FACE,VW+2*B,VH+2*B+FACE); }
}

/* Gegner zeichnen */
Object.assign(DR,{
 sapper(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, wd=e.st==='wind', s=1+e.sq*.15, mv=Math.hypot(e.vx,e.vy)>15, bob=mv?Math.abs(Math.sin(G.time*10+e.id))*2:0;
  cx.translate(0,-bob); cx.scale(s,2-s);
  cx.beginPath(); cx.moveTo(-r*.85,r*.85); cx.quadraticCurveTo(-r*.95,-r*.3,-r*.45,-r*.7); cx.quadraticCurveTo(0,-r*1.2,r*.45,-r*.7); cx.quadraticCurveTo(r*.95,-r*.3,r*.85,r*.85); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
  if(!fl){ cx.fillStyle='#3a2a20'; cx.fillRect(-r*.85,r*.25,r*1.7,r*.18); cx.fillStyle='#c9a24a'; cx.fillRect(-r*.15,r*.24,r*.3,r*.2); }
  ell(0,-r*.35,r*.48,r*.4,F('#e8c8a0'),2.5); ell(-r*.17,-r*.33,r*.08,r*.1,F('#1a1210'),0); ell(r*.17,-r*.33,r*.08,r*.1,F('#1a1210'),0); cx.strokeStyle=F('#6a4a30'); cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.22,-r*.12); cx.quadraticCurveTo(0,-r*.02,r*.22,-r*.12); cx.stroke();
  cx.beginPath(); cx.ellipse(0,-r*.72,r*.62,r*.36,0,Math.PI,0); cx.closePath(); cx.fillStyle=F('#d9a441'); cx.fill(); cx.lineWidth=2.5; cx.strokeStyle=OUT; cx.stroke(); cx.fillRect(-r*.7,-r*.74,r*1.4,r*.12); cx.strokeRect(-r*.7,-r*.74,r*1.4,r*.12);
  circ(0,-r*.88,r*.17,fl?'#fff':'#fff6c0',2); if(!fl){ cx.fillStyle='rgba(255,240,180,.18)'; cx.beginPath(); cx.moveTo(0,-r*.88); cx.lineTo((e.face||1)*r*2.6,-r*1.4); cx.lineTo((e.face||1)*r*2.6,-r*.3); cx.closePath(); cx.fill(); }
  if(wd){ const p=clamp(1-e.t/.6,0,1); cx.save(); cx.translate((e.face||1)*r*(.9-p*.3),r*.1-p*r*.5); drawKeg(0,0,.45,fl,true,true); cx.restore(); } },
 mole(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id;
  if(e.st==='burr'||e.st==='warn'){ const w=Math.sin(t*22)*2; cx.translate(0,8); cx.fillStyle=F('#5a4636'); cx.strokeStyle=OUT; cx.lineWidth=3; cx.beginPath(); cx.ellipse(0,0,r*1.05+w,r*.6,0,Math.PI,0); cx.closePath(); cx.fill(); cx.stroke(); cx.fillStyle='rgba(255,255,255,.12)'; cx.beginPath(); cx.ellipse(-r*.25,-r*.28,r*.4,r*.12,0,0,TAU); cx.fill(); circ(r*.5,-r*.1,4,'#8a6a50',2); circ(-r*.6,-r*.05,3.5,'#6a5040',2); return; }
  const s=1+e.sq*.15; cx.scale(s,2-s); const mv=Math.hypot(e.vx,e.vy)>10, wl=mv?Math.sin(t*14)*2.5:0;
  for(const sd of [-1,1]){ cx.save(); cx.translate(sd*r*.75,r*.45+(sd>0?wl:-wl)*.4); cx.rotate(sd*.5); cx.fillStyle=F('#d8c8b0'); cx.strokeStyle=OUT; cx.lineWidth=2.2; for(let k=-1;k<=1;k++){ cx.beginPath(); cx.moveTo(k*3.5,0); cx.lineTo(k*4.5+sd*1,8); cx.lineTo(k*3.5+2,0); cx.closePath(); cx.fill(); cx.stroke(); } ell(0,0,r*.38,r*.26,F('#8a6a52'),2.2); cx.restore(); }
  ell(0,0,r*.98,r*.88,F(col),3); if(!fl){ cx.fillStyle='rgba(0,0,0,.15)'; cx.beginPath(); cx.ellipse(0,r*.45,r*.85,r*.38,0,0,TAU); cx.fill(); for(const [a,c] of [[-2.3,'#ffb050'],[-1.2,'#6fe0d0']]){ const x=Math.cos(a)*r*.7, y=Math.sin(a)*r*.6; cx.fillStyle=c; cx.beginPath(); cx.moveTo(x,y-5); cx.lineTo(x+3,y); cx.lineTo(x,y+3); cx.lineTo(x-3,y); cx.closePath(); cx.fill(); cx.lineWidth=1.3; cx.strokeStyle=OUT; cx.stroke(); } }
  ell((e.face||1)*r*.55,-r*.05,r*.36,r*.26,F('#e8a0a0'),2.2); ell((e.face||1)*r*.28,-r*.3,r*.07,r*.05,'#1a1210',0); ell((e.face||1)*r*.62,-r*.32,r*.07,r*.05,'#1a1210',0); },
 orebrute(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, half=e.hp<e.maxHp*.5, s=1+e.sq*.1, st=e.st, mv=Math.hypot(e.vx,e.vy)>15, wl=mv?Math.sin(G.time*8)*3:0, br=st==='brace'||st==='stompW';
  cx.scale(s,2-s); cx.translate(0,br?3:0);
  for(const sd of [-1,1]){ ell(sd*r*.42,r*.72+(sd>0?wl:-wl),r*.28,r*.2,F('#4a3e36'),3); }
  cx.beginPath(); cx.moveTo(-r*.95,r*.6); cx.quadraticCurveTo(-r*1.15,-r*.5,-r*.5,-r*.9); cx.quadraticCurveTo(0,-r*1.15,r*.5,-r*.9); cx.quadraticCurveTo(r*1.15,-r*.5,r*.95,r*.6); cx.quadraticCurveTo(0,r*.9,-r*.95,r*.6); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3.5; cx.strokeStyle=OUT; cx.stroke();
  if(!fl){ cx.fillStyle='rgba(0,0,0,.18)'; cx.beginPath(); cx.ellipse(r*.2,r*.35,r*.7,r*.3,0,0,TAU); cx.fill(); for(const [x,y,h,c] of [[-r*.55,-r*.75,16,'#ffb050'],[-r*.25,-r*.98,22,'#6fe0d0'],[r*.15,-r*.96,18,'#ffb050'],[r*.5,-r*.78,14,'#6fe0d0']]){ cx.fillStyle=c; cx.beginPath(); cx.moveTo(x-5,y+4); cx.lineTo(x-1,y-h); cx.lineTo(x+5,y+4); cx.closePath(); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); if(half){ cx.fillStyle='rgba(255,200,120,.35)'; cx.beginPath(); cx.arc(x,y-h*.4,7,0,TAU); cx.fill(); } } }
  const arm=br?-.9:st==='fan'?-.4:.2; for(const sd of [-1,1]){ cx.save(); cx.translate(sd*r*.88,-r*.05); cx.rotate(sd*arm); ell(0,r*.35,r*.3,r*.42,F('#5c524a'),3); ell(0,r*.72,r*.32,r*.26,F('#7a6e64'),3); cx.restore(); }
  ell(0,-r*.25,r*.42,r*.26,F('#3a2e28'),0); const ec=fl?'#fff':half||br?'#ff7a3a':'#ffd86a'; ell(-r*.17,-r*.27,r*.09,r*.07,ec,0); ell(r*.17,-r*.27,r*.09,r*.07,ec,0);
  if(br&&!fl){ cx.fillStyle='rgba(255,120,60,.22)'; cx.beginPath(); cx.arc(0,-r*.25,r*.55,0,TAU); cx.fill(); } },
 boss11(e,col,fl){ const r=e.r, t=G.time, F=c=>fl?'#fff':c, p2=e.p2, s=1+e.sq*.1;
  if(e.st==='burr'||e.st==='warn'){ const w=Math.sin(t*20)*3; cx.translate(0,10); cx.fillStyle=F('#4a3a2e'); cx.strokeStyle=OUT; cx.lineWidth=3.5; cx.beginPath(); cx.ellipse(0,0,r*1.2+w,r*.62,0,Math.PI,0); cx.closePath(); cx.fill(); cx.stroke(); for(const [x,y,rr,c] of [[-r*.5,-r*.25,6,'#8a6a50'],[r*.45,-r*.18,5,'#6a5040'],[0,-r*.45,4,'#ffb050']]) circ(x,y,rr,c,2); return; }
  if(e.tr&&e.tr.length>14){ const segs=[]; for(let k=14;k<e.tr.length;k+=14){ const q=e.tr[e.tr.length-1-k]; segs.push(q); if(segs.length>=9) break; }
    for(let i=segs.length-1;i>=0;i--){ const q=segs[i], rr=r*(.82-i*.05), x=q.x-e.x, y=q.y-e.y+e.z; ell(x+3,y+rr*.7,rr*.9,rr*.3,'rgba(0,0,0,.22)',0); ell(x,y,rr,rr*.88,F(i%2?'#6a4e3e':'#7a5a48'),3.2); if(!fl){ cx.fillStyle='#5a4236'; cx.beginPath(); cx.ellipse(x,y+rr*.2,rr*.85,rr*.4,0,0,Math.PI); cx.fill(); cx.fillStyle=i%3?'#ffb050':'#6fe0d0'; cx.beginPath(); cx.moveTo(x-3,y-rr*.55); cx.lineTo(x,y-rr*1.05); cx.lineTo(x+3,y-rr*.55); cx.closePath(); cx.fill(); cx.lineWidth=1.6; cx.strokeStyle=OUT; cx.stroke(); } } }
  cx.scale(s,2-s); const a=e.ang||Math.PI/2, fx=Math.cos(a), fy=Math.sin(a), op=e.st==='spit'||e.st==='cast'?.6+.4*Math.sin(t*20):.25;
  ell(0,0,r*1.02,r*.95,F(col),3.5); if(!fl){ cx.fillStyle='#5a4236'; cx.beginPath(); cx.ellipse(0,r*.25,r*.9,r*.5,0,0,Math.PI); cx.fill(); for(const k of [-1,0,1]){ cx.fillStyle=p2?'#ff8a3a':'#ffb050'; cx.beginPath(); cx.moveTo(k*r*.45-5,-r*.6); cx.lineTo(k*r*.45,-r*1.15+Math.abs(k)*8); cx.lineTo(k*r*.45+5,-r*.6); cx.closePath(); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); } }
  const mx=fx*r*.62, my=fy*r*.45+r*.05; for(const sd of [-1,1]){ const px=-fy*sd, py=fx*sd; cx.strokeStyle=OUT; cx.lineWidth=6; cx.beginPath(); cx.moveTo(mx+px*r*.35,my+py*r*.3); cx.quadraticCurveTo(mx+fx*r*.5+px*r*(.5+op*.3),my+fy*r*.4+py*r*.4,mx+fx*r*.75+px*r*.1,my+fy*r*.6); cx.stroke(); cx.strokeStyle=F('#d8c8b0'); cx.lineWidth=3; cx.stroke(); }
  ell(mx,my,r*.32,r*.22*(.6+op),F('#2a1410'),2.5); if(!fl){ cx.fillStyle='rgba(255,140,60,.5)'; cx.beginPath(); cx.ellipse(mx,my,r*.18,r*.1*(.6+op),0,0,TAU); cx.fill(); }
  const ec=fl?'#fff':p2?'#ff4a2a':'#ffd86a'; for(const k of [-1,0,1]){ const ex=fx*r*.15-fy*k*r*.36, ey=fy*r*.1+fx*k*r*.3-r*.32; circ(ex,ey,k?r*.09:r*.12,ec,2); } },
 vine(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, wd=e.st==='wind', ls=e.lash>0, s=1+e.sq*.12;
  cx.fillStyle='rgba(30,20,20,.3)'; cx.beginPath(); cx.ellipse(0,r*.6,r*1.1,r*.35,0,0,TAU); cx.fill();
  for(let k=0;k<6;k++){ const a=k*TAU/6+Math.sin(t*1.5+k)*.15; cx.strokeStyle=OUT; cx.lineWidth=5; cx.beginPath(); cx.moveTo(0,r*.3); cx.quadraticCurveTo(Math.cos(a)*r*.9,r*.3+Math.sin(a)*r*.35-6,Math.cos(a)*r*1.3,r*.5+Math.sin(a)*r*.4); cx.stroke(); cx.strokeStyle=F('#3a4a2a'); cx.lineWidth=2.5; cx.stroke(); }
  cx.scale(s,2-s);
  if(wd||ls){ const a=e.da, L=ls?195:40+clamp(1-e.t/.6,0,1)*-20; cx.save(); cx.rotate(a); cx.strokeStyle=OUT; cx.lineWidth=8; cx.beginPath(); cx.moveTo(0,-r*.3); for(let x=0;x<=L;x+=12) cx.lineTo(x,-r*.3+Math.sin(x*.12+t*20)*(ls?3:6)); cx.stroke(); cx.strokeStyle=F('#4a6a3a'); cx.lineWidth=4.5; cx.stroke(); cx.fillStyle=F('#d8c8b0'); for(let x=14;x<L;x+=18){ cx.beginPath(); cx.moveTo(x-3,-r*.3); cx.lineTo(x,-r*.3-7); cx.lineTo(x+3,-r*.3); cx.closePath(); cx.fill(); } cx.restore(); }
  cx.beginPath(); cx.moveTo(-r*.8,r*.4); cx.quadraticCurveTo(-r*1.05,-r*.6,0,-r*1.1); cx.quadraticCurveTo(r*1.05,-r*.6,r*.8,r*.4); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
  cx.fillStyle=F('#d8c8b0'); cx.lineWidth=1.5; for(const [x,y,a] of [[-r*.8,-r*.1,-1.9],[r*.8,-r*.1,-1.2],[-r*.45,-r*.75,-2.3],[r*.45,-r*.75,-.8],[0,-r*1.1,-1.57]]){ cx.beginPath(); cx.moveTo(x+Math.cos(a+1.4)*3,y+Math.sin(a+1.4)*3); cx.lineTo(x+Math.cos(a)*9,y+Math.sin(a)*9); cx.lineTo(x+Math.cos(a-1.4)*3,y+Math.sin(a-1.4)*3); cx.closePath(); cx.fill(); cx.strokeStyle=OUT; cx.stroke(); }
  const op=wd?.6+.4*Math.sin(t*30):.25; cx.beginPath(); cx.ellipse(0,-r*.2,r*.42,r*.3*op+2,0,0,TAU); cx.fillStyle=F('#2a0c14'); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke();
  if(!fl){ cx.fillStyle='#ff5a7a'; for(let k=-2;k<=2;k++){ cx.beginPath(); cx.moveTo(k*r*.16-2,-r*.2-r*.3*op); cx.lineTo(k*r*.16,-r*.2-r*.3*op+5); cx.lineTo(k*r*.16+2,-r*.2-r*.3*op); cx.fill(); } circ(-r*.5,-r*.6,4,'#b8304a',1.6); } },
 hound(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, st=e.st, cr=st==='crouch', lp=st==='leap', s=1+e.sq*.15, mv=Math.hypot(e.vx,e.vy)>15, wl=mv?Math.sin(G.time*16+e.id)*3:0;
  cx.scale((e.face||1)*s,2-s); if(cr) cx.translate(-3,3); if(lp) cx.rotate(-.15);
  for(const [x,o] of [[-r*.55,wl],[r*.5,-wl]]){ cx.strokeStyle=OUT; cx.lineWidth=5; cx.beginPath(); cx.moveTo(x,r*.2); cx.lineTo(x+o,r*.85); cx.stroke(); cx.strokeStyle=F('#2a1a20'); cx.lineWidth=2.5; cx.stroke(); }
  cx.beginPath(); cx.moveTo(-r*1.1,r*.1); cx.quadraticCurveTo(-r*.9,-r*.75,0,-r*.62); cx.quadraticCurveTo(r*.7,-r*.75,r*1.05,-r*.35); cx.lineTo(r*1.25,r*.05); cx.quadraticCurveTo(r*.6,r*.55,-r*1.1,r*.1); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
  cx.fillStyle=F('#d8c8b0'); cx.lineWidth=1.4; for(let k=0;k<5;k++){ const x=-r*.8+k*r*.35, y=-r*.68+Math.abs(k-2)*2; cx.beginPath(); cx.moveTo(x-3,y+3); cx.lineTo(x-1,y-7-(k%2)*3); cx.lineTo(x+3,y+3); cx.closePath(); cx.fill(); cx.strokeStyle=OUT; cx.stroke(); }
  ell(r*.78,-r*.28,r*.11,r*.08,fl?'#fff':cr?'#ff3a3a':'#ff7a9a',0); cx.strokeStyle=F('#f4e8d8'); cx.lineWidth=2; cx.beginPath(); cx.moveTo(r*.95,-r*.05); cx.lineTo(r*1.05,r*.1); cx.lineTo(r*1.12,-r*.04); cx.stroke();
  cx.strokeStyle=OUT; cx.lineWidth=4; cx.beginPath(); cx.moveTo(-r*1.05,-r*.05); cx.quadraticCurveTo(-r*1.5,-r*.6+wl,-r*1.35,-r*.95); cx.stroke(); cx.strokeStyle=F('#3a2a22'); cx.lineWidth=2; cx.stroke(); },
 stag(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, half=e.hp<e.maxHp*.5, st=e.st, s=1+e.sq*.1, br=st==='brace', ch=st==='charge', mv=Math.hypot(e.vx,e.vy)>20, wl=mv?Math.sin(G.time*(ch?24:9))*4:0;
  cx.scale((e.face||1)*s,2-s); if(br) cx.translate(-4,3);
  for(const [x,o] of [[-r*.6,wl],[-r*.3,-wl],[r*.35,-wl],[r*.62,wl]]){ cx.strokeStyle=OUT; cx.lineWidth=6; cx.beginPath(); cx.moveTo(x,r*.2); cx.lineTo(x+o,r*.95); cx.stroke(); cx.strokeStyle=F('#2a1e1e'); cx.lineWidth=3; cx.stroke(); }
  cx.beginPath(); cx.ellipse(0,0,r*.95,r*.55,0,0,TAU); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3.5; cx.strokeStyle=OUT; cx.stroke();
  if(!fl){ cx.strokeStyle='#4a6a3a'; cx.lineWidth=3; cx.beginPath(); cx.moveTo(-r*.8,-r*.1); cx.quadraticCurveTo(-r*.2,-r*.5,r*.4,-r*.2); cx.stroke(); for(const x of [-r*.5,0,r*.3]) circ(x,-r*.3,3.5,'#b8304a',1.4); }
  cx.save(); cx.translate(r*.85,-r*.45); cx.rotate(br?.35:ch?.5:0); ell(0,0,r*.38,r*.3,F(col),3); ell(r*.3,r*.08,r*.16,r*.12,F('#2a1e1e'),2); ell(r*.05,-r*.06,r*.07,r*.06,fl?'#fff':half||br?'#ff3a5a':'#ff9ab8',0);
  for(const sd of [-1,1]){ cx.strokeStyle=OUT; cx.lineWidth=5; cx.beginPath(); cx.moveTo(-r*.05,-r*.2); cx.quadraticCurveTo(-r*.3+sd*r*.25,-r*.9,-r*.1+sd*r*.45,-r*1.15); cx.moveTo(-r*.18+sd*r*.12,-r*.55); cx.lineTo(-r*.55+sd*r*.1,-r*.8); cx.moveTo(-r*.12+sd*r*.3,-r*.85); cx.lineTo(sd*r*.5+r*.1,-r*.95); cx.stroke(); cx.strokeStyle=F('#5a3a2e'); cx.lineWidth=2.5; cx.stroke(); }
  cx.restore(); },
 boss12(e,col,fl){ const r=e.r, t=G.time, F=c=>fl?'#fff':c, p2=e.p2, s=1+e.sq*.1, st=e.st, ca=st==='cast'||st==='pat'||st==='wind', h=Math.sin(t*2)*4;
  cx.translate(0,-10+h); cx.scale(s,2-s);
  for(let k=0;k<7;k++){ const a=Math.PI*.15+k*Math.PI*.7/6, L=r*(1.3+.2*Math.sin(t*2+k)); cx.strokeStyle=OUT; cx.lineWidth=6; cx.beginPath(); cx.moveTo(0,r*.3); cx.quadraticCurveTo(Math.cos(a)*L*.5,r*.4+Math.sin(a)*L*.3,Math.cos(a)*L,r*.55+Math.sin(a)*L*.45); cx.stroke(); cx.strokeStyle=F('#3a4a2a'); cx.lineWidth=3; cx.stroke(); }
  cx.beginPath(); cx.moveTo(-r*.9,r*.8); cx.quadraticCurveTo(-r*.75,-r*.1,-r*.32,-r*.35); cx.lineTo(r*.32,-r*.35); cx.quadraticCurveTo(r*.75,-r*.1,r*.9,r*.8); for(let k=0;k<=6;k++) cx.lineTo(r*.9-k*r*.3,r*.8+(k%2?-8:4)); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3.5; cx.strokeStyle=OUT; cx.stroke();
  if(!fl){ for(const [x,y] of [[-r*.45,r*.3],[r*.4,r*.15],[0,r*.55],[-r*.15,r*.05]]){ circ(x,y,5,'#c0304a',1.6); circ(x,y,2,'#ff8aa0',0); } cx.strokeStyle='#4a6a3a'; cx.lineWidth=2.5; cx.beginPath(); cx.moveTo(-r*.7,r*.6); cx.quadraticCurveTo(-r*.2,r*.2,r*.6,r*.5); cx.stroke(); }
  for(const sd of [-1,1]){ cx.save(); cx.translate(sd*r*.42,-r*.2); cx.rotate(sd*(ca?-.9:.35)); ell(0,r*.32,r*.12,r*.36,F('#e8d8d0'),2.5); cx.restore(); }
  ell(0,-r*.62,r*.34,r*.36,F('#efe0d8'),3); ell(-r*.12,-r*.62,r*.06,r*.08,fl?'#fff':p2?'#ff2a4a':'#8a1a3a',0); ell(r*.12,-r*.62,r*.06,r*.08,fl?'#fff':p2?'#ff2a4a':'#8a1a3a',0);
  cx.strokeStyle=OUT; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.08,-r*.45); cx.quadraticCurveTo(0,-r*.42,r*.08,-r*.45); cx.stroke();
  for(let k=0;k<7;k++){ const a=-Math.PI*.85+k*Math.PI*.7/6, L=r*(k%2?.55:.8); cx.strokeStyle=OUT; cx.lineWidth=4.5; cx.beginPath(); cx.moveTo(Math.cos(a)*r*.3,-r*.62+Math.sin(a)*r*.3); cx.lineTo(Math.cos(a)*L,-r*.62+Math.sin(a)*L); cx.stroke(); cx.strokeStyle=F('#5a3a2e'); cx.lineWidth=2.2; cx.stroke(); }
  if(!fl){ circ(0,-r*1.32,5.5,'#c0304a',2); if(ca||p2){ cx.fillStyle='rgba(255,80,120,'+(.12+.1*Math.sin(t*10))+')'; cx.beginPath(); cx.arc(0,-r*.3,r*1.25,0,TAU); cx.fill(); } } }
});

/* Gelände */
function terrK11(g,rnd,ph){
  if(ph==='floor'){
    if(C.mine){ g.strokeStyle='rgba(30,22,18,.28)'; g.lineWidth=1.4; g.beginPath(); for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]===2) continue; if(rnd()<.55){ const x=c*T+rnd()*T, y=r*T+rnd()*T; g.moveTo(x,y); g.lineTo(x+6+rnd()*8,y+rnd()*6-3); g.lineTo(x+10+rnd()*8,y+rnd()*8); } } g.stroke();
      for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]!==0) continue; const q=rnd(), x=c*T, y=r*T; if(q<.12){ g.fillStyle='rgba(20,14,10,.22)'; g.beginPath(); g.ellipse(x+10+rnd()*20,y+10+rnd()*20,10+rnd()*8,5+rnd()*4,0,0,TAU); g.fill(); } else if(q<.2){ g.fillStyle=rnd()<.5?'rgba(255,176,80,.55)':'rgba(111,224,208,.5)'; for(let k=0;k<3;k++){ g.beginPath(); g.arc(x+6+rnd()*28,y+6+rnd()*28,1.4,0,TAU); g.fill(); } } }
      for(const t of G.trk||[]){ const h=t.o==='h', a=t.a-T/2, b=t.b+T/2; g.fillStyle='#4a3626'; g.strokeStyle='rgba(20,14,10,.6)'; g.lineWidth=1.2; for(let s=a+4;s<b;s+=14){ if(h){ g.fillRect(s,t.y-13,7,26); g.strokeRect(s,t.y-13,7,26); } else { g.fillRect(t.x-13,s,26,7); g.strokeRect(t.x-13,s,26,7); } }
        for(const o of [-8,8]){ g.strokeStyle='#2a2420'; g.lineWidth=4; g.beginPath(); if(h){ g.moveTo(a,t.y+o); g.lineTo(b,t.y+o); } else { g.moveTo(t.x+o,a); g.lineTo(t.x+o,b); } g.stroke(); g.strokeStyle='#9a9ea8'; g.lineWidth=1.6; g.beginPath(); if(h){ g.moveTo(a,t.y+o-1); g.lineTo(b,t.y+o-1); } else { g.moveTo(t.x+o-1,a); g.lineTo(t.x+o-1,b); } g.stroke(); } } }
    else { g.strokeStyle='rgba(15,10,12,.3)'; g.lineWidth=1.3; g.beginPath(); for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]===2) continue; const x=c*T, y=r*T; g.moveTo(x+2,y+1); g.lineTo(x+T-2,y+1); g.moveTo(x+1,y+2); g.lineTo(x+1,y+T-2); } g.stroke();
      for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]===2||grid[r][c]===1||grid[r][c]===3) continue; const q=rnd(), x=c*T, y=r*T; if(q<.18){ g.fillStyle='rgba(90,120,60,.25)'; g.beginPath(); g.ellipse(x+10+rnd()*20,y+10+rnd()*20,9+rnd()*8,4+rnd()*4,0,0,TAU); g.fill(); } else if(q<.3){ g.strokeStyle='rgba(40,30,25,.55)'; g.lineWidth=2.2; g.beginPath(); const sx=x+rnd()*T, sy=y+rnd()*T; g.moveTo(sx,sy); g.bezierCurveTo(sx+10,sy-8,sx+18,sy+10,sx+30,sy+2); g.stroke(); } } } }
  if(ph==='vents'){ for(const v of VENTS){ if(C.mine){ g.fillStyle='#2a2420'; rrect(g,v.x-16,v.y-12,32,26,4); g.fill(); g.strokeStyle=OUT; g.lineWidth=2.5; g.stroke(); g.fillStyle='#0e0a08'; for(const dx of [-9,-3,3,9]) g.fillRect(v.x+dx-1.6,v.y-8,3.2,18); g.fillStyle='rgba(160,220,120,.3)'; g.beginPath(); g.ellipse(v.x,v.y+1,10,6,0,0,TAU); g.fill(); }
      else { g.fillStyle='#1a1014'; g.beginPath(); g.ellipse(v.x,v.y+2,15,10,0,0,TAU); g.fill(); g.strokeStyle=OUT; g.lineWidth=2.5; g.stroke(); g.strokeStyle='#4a3a2a'; g.lineWidth=2.2; for(let k=0;k<6;k++){ const a=k*TAU/6+.4; g.beginPath(); g.moveTo(v.x+Math.cos(a)*5,v.y+2+Math.sin(a)*3); g.lineTo(v.x+Math.cos(a)*15,v.y+2+Math.sin(a)*10); g.stroke(); } } } } }
function dekoK11(g,x,y,k,rnd){
  if(C.mine){ if(k<.35){ g.fillStyle='#5c524a'; g.strokeStyle='rgba(20,14,10,.5)'; g.lineWidth=1.3; g.beginPath(); g.ellipse(x,y,3.6,2.6,0,0,TAU); g.fill(); g.stroke(); }
    else if(k<.55){ g.fillStyle=rnd()<.5?'#ffb050':'#6fe0d0'; g.strokeStyle=OUT; g.lineWidth=1.2; g.beginPath(); g.moveTo(x,y-6); g.lineTo(x+3,y); g.lineTo(x,y+2); g.lineTo(x-3,y); g.closePath(); g.fill(); g.stroke(); }
    else if(k<.7){ g.strokeStyle='#6a4a30'; g.lineWidth=2.4; g.lineCap='round'; g.beginPath(); g.moveTo(x-6,y+2); g.lineTo(x+6,y-2); g.stroke(); }
    else if(k<.75){ g.strokeStyle=OUT; g.lineWidth=3; g.beginPath(); g.moveTo(x-7,y+5); g.lineTo(x+6,y-5); g.stroke(); g.strokeStyle='#6a4a30'; g.lineWidth=1.6; g.stroke(); g.fillStyle='#8a8e9c'; g.beginPath(); g.moveTo(x+1,y-9); g.quadraticCurveTo(x+8,y-8,x+11,y-2); g.quadraticCurveTo(x+7,y-5,x+3,y-5); g.closePath(); g.fill(); g.lineWidth=1.2; g.strokeStyle=OUT; g.stroke(); }
    else { g.fillStyle='rgba(30,22,18,.3)'; g.beginPath(); g.ellipse(x,y,6,2.5,0,0,TAU); g.fill(); } return; }
  if(k<.4){ g.save(); g.translate(x,y); g.rotate(rnd()*TAU); g.fillStyle=rnd()<.6?'#a8243a':'#d85a78'; g.beginPath(); g.ellipse(0,0,3.6,2,0,0,TAU); g.fill(); g.restore(); }
  else if(k<.65){ g.fillStyle='#d8c8b0'; g.strokeStyle=OUT; g.lineWidth=1; g.beginPath(); g.moveTo(x-2.5,y+2); g.lineTo(x,y-6); g.lineTo(x+2.5,y+2); g.closePath(); g.fill(); g.stroke(); }
  else if(k<.85){ g.strokeStyle='#5a6a3a'; g.lineWidth=2; g.lineCap='round'; g.beginPath(); g.moveTo(x-3,y); g.lineTo(x-4,y-5); g.moveTo(x,y); g.lineTo(x,y-7); g.moveTo(x+3,y); g.lineTo(x+4,y-5); g.stroke(); }
  else { g.fillStyle='#4a3a3e'; g.strokeStyle='rgba(20,10,15,.5)'; g.lineWidth=1.3; g.beginPath(); g.ellipse(x,y,3.6,2.6,0,0,TAU); g.fill(); g.stroke(); } }
function waterK11(g,x,y,c,r,rnd){
  if(C.mine){ const gr=g.createLinearGradient(0,y,0,y+T); gr.addColorStop(0,'#1a1410'); gr.addColorStop(1,'#060404'); g.fillStyle=gr; g.fillRect(x,y,T,T);
    if(gAt(c,r-1)!==2){ g.fillStyle='#5a4230'; g.fillRect(x,y,T,7); g.strokeStyle='rgba(20,14,10,.7)'; g.lineWidth=1.2; g.strokeRect(x+.5,y+.5,T-1,6); g.fillStyle='rgba(0,0,0,.45)'; g.fillRect(x,y+7,T,8); }
    if(rnd()<.25){ g.fillStyle='rgba(255,180,90,.12)'; g.beginPath(); g.arc(x+8+rnd()*24,y+14+rnd()*20,1.4,0,TAU); g.fill(); } return; }
  g.fillStyle='#1e1216'; g.fillRect(x,y,T,T); if(gAt(c,r-1)!==2){ g.fillStyle='rgba(0,0,0,.4)'; g.fillRect(x,y,T,8); }
  g.lineCap='round'; for(const [w,col] of [[4.5,OUT],[2.2,'#4a3028']]){ g.strokeStyle=col; g.lineWidth=w; for(let k=0;k<2;k++){ const sy=y+8+rnd()*24; g.beginPath(); g.moveTo(x,sy); g.bezierCurveTo(x+12,sy-10,x+24,sy+10,x+T,sy-2); g.stroke(); } }
  g.fillStyle='#d8c8b0'; for(let k=0;k<3;k++){ const sx=x+4+rnd()*32, sy=y+8+rnd()*26; g.beginPath(); g.moveTo(sx-2,sy); g.lineTo(sx,sy-5); g.lineTo(sx+2,sy); g.closePath(); g.fill(); } if(rnd()<.2){ g.fillStyle='#b8304a'; g.beginPath(); g.arc(x+20,y+20,3,0,TAU); g.fill(); } }
function wallK11(g,x,y,c,r,rnd){ const face=gAt(c,r+1)!==1;
  if(C.mine){ g.strokeStyle='rgba(20,14,10,.35)'; g.lineWidth=1.4; g.beginPath(); for(let k=0;k<3;k++){ const sx=x+rnd()*T, sy=y-FACE+rnd()*T; g.moveTo(sx,sy); g.lineTo(sx+8,sy+5); g.lineTo(sx+5,sy+12); } g.stroke();
    if(rnd()<.35){ g.fillStyle=rnd()<.5?'#ffb050':'#6fe0d0'; const ox=x+8+rnd()*24, oy=y-FACE+6+rnd()*16; g.beginPath(); g.moveTo(ox,oy-6); g.lineTo(ox+4,oy); g.lineTo(ox,oy+4); g.lineTo(ox-4,oy); g.closePath(); g.fill(); g.lineWidth=1.3; g.strokeStyle=OUT; g.stroke(); }
    if(face&&(c+r)%3===0){ g.fillStyle='#5a4230'; g.strokeStyle=OUT; g.lineWidth=2; g.fillRect(x+3,y+T-FACE-14,6,FACE+14); g.strokeRect(x+3,y+T-FACE-14,6,FACE+14); g.fillRect(x+T-9,y+T-FACE-14,6,FACE+14); g.strokeRect(x+T-9,y+T-FACE-14,6,FACE+14); g.fillRect(x+1,y+T-FACE-18,T-2,6); g.strokeRect(x+1,y+T-FACE-18,T-2,6); } return; }
  for(let k=0;k<6;k++){ const lx=x+4+rnd()*32, ly=y-FACE+4+rnd()*22, q=rnd(); g.fillStyle=q<.5?'#2a3a24':q<.85?'#33462c':'#1e2a1a'; g.beginPath(); g.arc(lx,ly,4.5+rnd()*4.5,0,TAU); g.fill(); }
  g.fillStyle='#d8c8b0'; for(let k=0;k<3;k++){ const sx=x+4+rnd()*32, sy=y-FACE+4+rnd()*24; g.beginPath(); g.moveTo(sx-2,sy); g.lineTo(sx,sy-5); g.lineTo(sx+2,sy); g.closePath(); g.fill(); }
  if(rnd()<.3){ const rx=x+8+rnd()*24, ry=y-FACE+8+rnd()*14; g.fillStyle='#b8304a'; g.beginPath(); g.arc(rx,ry,4,0,TAU); g.fill(); g.lineWidth=1.4; g.strokeStyle=OUT; g.stroke(); g.fillStyle='#ff7a9a'; g.beginPath(); g.arc(rx-1,ry-1,1.5,0,TAU); g.fill(); } }
function rockK11(g,x,y,rnd){
  if(C.mine){ g.fillStyle='rgba(10,6,4,.3)'; g.beginPath(); g.ellipse(x+3,y+12,T*.44,T*.18,0,0,TAU); g.fill();
    if(rnd()<.35){ for(const [ox,oy,w,h] of [[-14,-4,20,18],[2,-6,16,20],[-6,-22,18,16]]){ g.fillStyle='#7a5a3a'; g.strokeStyle=OUT; g.lineWidth=2.5; g.fillRect(x+ox,y+oy,w,h); g.strokeRect(x+ox,y+oy,w,h); g.strokeStyle='rgba(30,20,10,.5)'; g.lineWidth=1.4; g.beginPath(); g.moveTo(x+ox,y+oy); g.lineTo(x+ox+w,y+oy+h); g.moveTo(x+ox+w,y+oy); g.lineTo(x+ox,y+oy+h); g.stroke(); } return; }
    g.fillStyle=C.rock2; g.strokeStyle=OUT; g.lineWidth=3; g.beginPath(); g.moveTo(x-T*.42,y+10); g.lineTo(x-T*.38,y-8); g.lineTo(x-T*.15,y-T*.42); g.lineTo(x+T*.18,y-T*.38); g.lineTo(x+T*.42,y-6); g.lineTo(x+T*.4,y+10); g.closePath(); g.fill(); g.stroke();
    g.fillStyle=C.rock; g.beginPath(); g.moveTo(x-T*.34,y-6); g.lineTo(x-T*.14,y-T*.36); g.lineTo(x+T*.16,y-T*.32); g.lineTo(x+T*.34,y-6); g.lineTo(x,y); g.closePath(); g.fill();
    for(const [dx,dy,h,c] of [[-8,-4,12,'#ffb050'],[4,-10,16,'#6fe0d0'],[10,0,9,'#ffb050']]){ if(rnd()<.25) continue; g.fillStyle=c; g.beginPath(); g.moveTo(x+dx-4,y+dy+3); g.lineTo(x+dx,y+dy-h); g.lineTo(x+dx+4,y+dy+3); g.closePath(); g.fill(); g.lineWidth=1.6; g.strokeStyle=OUT; g.stroke(); g.fillStyle='rgba(255,255,255,.45)'; g.fillRect(x+dx-1,y+dy-h+4,1.5,h-4); } return; }
  g.fillStyle='rgba(20,5,10,.3)'; g.beginPath(); g.ellipse(x+3,y+12,T*.46,T*.18,0,0,TAU); g.fill();
  g.lineCap='round'; for(const [w,col] of [[6,OUT],[3,'#4a3028']]){ g.strokeStyle=col; g.lineWidth=w; for(let k=0;k<6;k++){ const a=k*1.05+rnd()*.3; g.beginPath(); g.moveTo(x+Math.cos(a)*16,y+4+Math.sin(a)*8); g.quadraticCurveTo(x+Math.cos(a+1.5)*10,y-14+Math.sin(a+1.5)*6,x+Math.cos(a+2.8)*15,y-4+Math.sin(a+2.8)*10); g.stroke(); } }
  g.fillStyle='#2e3a26'; g.strokeStyle=OUT; g.lineWidth=2; for(const [dx,dy,rr] of [[-8,-8,7],[6,-12,8],[0,-2,7]]){ g.beginPath(); g.arc(x+dx,y+dy,rr,0,TAU); g.fill(); g.stroke(); }
  g.fillStyle='#d8c8b0'; g.lineWidth=1.2; for(let k=0;k<7;k++){ const a=rnd()*TAU, rr=13+rnd()*4, sx=x+Math.cos(a)*rr, sy=y-6+Math.sin(a)*rr*.7; g.beginPath(); g.moveTo(sx-2,sy); g.lineTo(sx+Math.cos(a)*6,sy+Math.sin(a)*6); g.lineTo(sx+2,sy); g.closePath(); g.fill(); g.stroke(); }
  if(rnd()<.6){ const rx=x+(rnd()-.5)*12, ry=y-12; g.fillStyle='#b8304a'; g.beginPath(); g.arc(rx,ry,5,0,TAU); g.fill(); g.lineWidth=1.6; g.strokeStyle=OUT; g.stroke(); g.fillStyle='#ff7a9a'; g.beginPath(); g.arc(rx-1,ry-1,2,0,TAU); g.fill(); } }
function bushK11(g,x,y,r){
  if(C.mine){ g.fillStyle='#4a3626'; g.strokeStyle=OUT; g.lineWidth=2.2; g.fillRect(x-3,y-r*1.4,6,r*1.8); g.strokeRect(x-3,y-r*1.4,6,r*1.8); if(r>11){ const gr=g.createRadialGradient(x,y-r,1,x,y-r,r*2.4); gr.addColorStop(0,'rgba(255,190,90,.5)'); gr.addColorStop(1,'rgba(255,190,90,0)'); g.fillStyle=gr; g.beginPath(); g.arc(x,y-r,r*2.4,0,TAU); g.fill(); g.fillStyle='#ffd27a'; rrect(g,x-3.5,y-r-5,7,9,2); g.fill(); g.lineWidth=1.6; g.strokeStyle=OUT; g.stroke(); } return; }
  g.lineCap='round'; for(const [w,col] of [[5,OUT],[2.5,'#3a2a24']]){ g.strokeStyle=col; g.lineWidth=w; for(let k=0;k<4;k++){ const a=-Math.PI/2+(k-1.5)*.6; g.beginPath(); g.moveTo(x,y+r*.4); g.quadraticCurveTo(x+Math.cos(a)*r*.6+4,y+Math.sin(a)*r*.6,x+Math.cos(a)*r*1.3,y+Math.sin(a)*r*1.3); g.stroke(); } }
  g.fillStyle='#2a3a24'; g.beginPath(); g.arc(x,y-r*.2,r*.6,0,TAU); g.fill(); if(r>11){ g.fillStyle='#b8304a'; g.beginPath(); g.arc(x+r*.3,y-r*.5,3.5,0,TAU); g.fill(); } }

/* Inseln */
