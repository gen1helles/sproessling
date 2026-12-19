'use strict';
// Geschosse, Spuren, Pfeile, Ante-Tore, Türen, Warnungen (drawTelegraphs), Partikel, Texte
// Lesbarkeit (v1.17.4): bei vielen Sicheln im Raum werden sie kleiner/transparent, ohne Schweif und UNTER den Gegnern gezeichnet (Pass 'under'); sonst wie bisher darüber.
function sickleBusy(){ let n=0; for(const a of G.ar) if(a.boom) n++; return n; }
function drawSpecialShots(pass){
  const sc=(P.gear&&P.gear.bow&&ITEMS[P.gear.bow.k]&&WT(P.gear.bow.k)==='sickle')?ITEMS[P.gear.bow.k].col:null;
  const nb=sickleBusy(), crowd=nb>5, cf=crowd?clamp((nb-5)/10,0,1):0, sS=.9-.28*cf, sA=1-.5*cf;
  for(const a of G.ar){ if(a.boom){ if(pass==='under'?!crowd:crowd) continue;
      cx.save(); cx.translate(a.x,a.y); for(let k=crowd?0:2;k>=0;k--){ cx.save(); cx.rotate(a.rot-k*.55); cx.globalAlpha=(k?.18/k:1)*(k?1:sA); if(k){ cx.strokeStyle='#fff'; cx.lineWidth=6; cx.beginPath(); cx.arc(0,0,20,-2.4,-.2); cx.stroke(); } else { cx.translate(-10*sS/.9,6*sS/.9); sickleFull(cx,sS,sc); } cx.restore(); } cx.restore(); }
    else if(pass==='under') continue;
    else if(a.wave){ const an=Math.atan2(a.vy,a.vx); cx.save(); cx.translate(a.x,a.y); cx.rotate(an); cx.globalAlpha=Math.min(1,a.life*3); cx.fillStyle='#fff8e6'; cx.beginPath(); cx.arc(-8,0,22,-1,1); cx.arc(-14,0,17,1,-1,true); cx.closePath(); cx.fill(); cx.strokeStyle='rgba(255,210,90,.9)'; cx.lineWidth=2.5; cx.beginPath(); cx.arc(-8,0,22,-1,1); cx.stroke(); cx.restore(); }
    else if(a.orb){ cx.fillStyle='rgba(180,140,255,.35)'; cx.beginPath(); cx.arc(a.x,a.y,13,0,TAU); cx.fill(); circ(a.x,a.y,7.5,'#b48cff',2.5); circ(a.x-2,a.y-2,2.6,'#fff',0); } }
  if(pass!=='under'&&G.sl) for(const q of G.sl){ const p=q.t/.16, hh=q.h||1.05, a0=q.a-hh, a1=q.a+hh; cx.save(); cx.globalAlpha=(1-p)*.85; cx.fillStyle='#fff8e6'; cx.beginPath(); cx.arc(P.x,P.y,q.R*(.75+p*.25),a0,a1); cx.arc(P.x,P.y,q.R*(.45+p*.3),a1,a0,true); cx.closePath(); cx.fill(); cx.strokeStyle=q.fin?'rgba(255,170,40,1)':'rgba(255,210,90,.9)'; cx.lineWidth=q.fin?6:3; cx.beginPath(); cx.arc(P.x,P.y,q.R*(.75+p*.25),a0,a1); cx.stroke(); cx.restore(); } }
function cosIcon(key,id){ const c=document.createElement('canvas'); c.width=c.height=112; const t=1.2;
  withCtx(c,()=>{ if(key==='trail') cx.setTransform(1.45,0,0,1.45,74,56); else cx.setTransform(2.6,0,0,2.6,56,key==='hat'?62:40); cx.lineJoin='round'; cx.lineCap='round';
    if(key==='hat'){ cx.globalAlpha=.25; circ(0,9,9,'#ffd65c',0); cx.globalAlpha=1; drawHat(id,0,t); }
    else if(key==='aura'){ cx.scale(.8,.8); drawAura(id,t,0); circ(0,4,9,'#ffd65c',2.2); drawAura(id,t,1); }
    else { const sv=G, sp0=P.gear; G={ar:[{x:12,y:0,vx:1,vy:0}],time:t}; P.gear={trail:id}; cx.translate(-6,0); drawTrails(); G=sv; P.gear=sp0; cx.strokeStyle=OUT; cx.lineWidth=4.5; cx.beginPath(); cx.moveTo(-2,0); cx.lineTo(16,0); cx.stroke(); cx.strokeStyle='#fff8e6'; cx.lineWidth=2.2; cx.stroke(); cx.fillStyle='#ffd23f'; cx.beginPath(); cx.moveTo(22,0); cx.lineTo(15,-4); cx.lineTo(15,4); cx.closePath(); cx.fill(); cx.lineWidth=1.6; cx.strokeStyle=OUT; cx.stroke(); } });
  return c; }
function drawTrails(){ const id=P.gear&&P.gear.trail; if(!id||!G.ar.length) return; const t=G.time; cx.save(); cx.lineCap='round';
  for(const a of G.ar){ if(a.boom) continue; const l=Math.hypot(a.vx,a.vy)||1, ux=a.vx/l, uy=a.vy/l;
    if(id==='rainbow'){ cx.globalAlpha=.55; cx.lineWidth=2.6; ['#ff5a6a','#ffd23f','#5ad2ff'].forEach((c,i)=>{ const o=(i-1)*2.6; cx.strokeStyle=c; cx.beginPath(); cx.moveTo(a.x-ux*14-uy*o,a.y-uy*14+ux*o); cx.lineTo(a.x-ux*62-uy*o,a.y-uy*62+ux*o); cx.stroke(); }); }
    else if(id==='shadow'){ cx.globalAlpha=.28; cx.strokeStyle='#5a3a9a'; cx.lineWidth=9; cx.beginPath(); cx.moveTo(a.x-ux*12,a.y-uy*12); cx.lineTo(a.x-ux*66,a.y-uy*66); cx.stroke(); cx.globalAlpha=.4; cx.strokeStyle='#b48cff'; cx.lineWidth=3; cx.stroke(); }
    else if(id==='spark'){ cx.fillStyle='#ffe27a'; for(let k=1;k<=5;k++){ const d=10+k*10, w=Math.sin(t*30+k*2+a.x*.1)*4; cx.globalAlpha=.9-k*.15; cx.beginPath(); cx.arc(a.x-ux*d-uy*w,a.y-uy*d+ux*w,2.6-k*.3,0,TAU); cx.fill(); } }
    else if(id==='firefly'){ for(let k=1;k<=4;k++){ const d=12+k*12, w=Math.sin(t*6+k*2.3+a.x*.05)*7, x=a.x-ux*d-uy*w, y=a.y-uy*d+ux*w; cx.globalAlpha=.3*(1-k*.18); cx.fillStyle='#fff3a0'; cx.beginPath(); cx.arc(x,y,6,0,TAU); cx.fill(); cx.globalAlpha=.95-k*.15; cx.fillStyle='#e8ff8a'; cx.beginPath(); cx.arc(x,y,2.2,0,TAU); cx.fill(); } }
    else if(id==='goldleaf'){ for(let k=1;k<=4;k++){ const d=10+k*13, w=Math.sin(t*7+k*1.9)*6; cx.globalAlpha=.9-k*.17; cx.fillStyle=k%2?'#ffd23f':'#ffb83a'; cx.beginPath(); cx.ellipse(a.x-ux*d-uy*w,a.y-uy*d+ux*w,3.6,1.8,t*4+k,0,TAU); cx.fill(); } }
    else if(id==='petal'){ cx.fillStyle='#ff9cc2'; for(let k=1;k<=4;k++){ const d=10+k*13, w=Math.sin(t*8+k*1.7)*5; cx.globalAlpha=.85-k*.15; cx.beginPath(); cx.ellipse(a.x-ux*d-uy*w,a.y-uy*d+ux*w,3.2,1.8,t*5+k,0,TAU); cx.fill(); } } }
  cx.restore(); }
function drawArrows(){
  drawTrails(); drawSpecialShots('over'); const A=G.ar.filter(a=>!a.boom&&!a.orb&&!a.wave); if(!A.length) return; const tc=A[0].tc;
  cx.lineCap='round'; cx.lineJoin='round';
  for(const a of A){ const l=Math.hypot(a.vx,a.vy)||1; a.ux=a.vx/l; a.uy=a.vy/l; }
  cx.globalAlpha=.35; cx.strokeStyle=tc; cx.lineWidth=4; cx.beginPath();
  for(const a of A){ cx.moveTo(a.x-a.ux*38,a.y-a.uy*38); cx.lineTo(a.x-a.ux*14,a.y-a.uy*14); } cx.stroke(); cx.globalAlpha=1;
  const shaft=()=>{ cx.beginPath(); for(const a of A){ cx.moveTo(a.x-a.ux*14,a.y-a.uy*14); cx.lineTo(a.x+a.ux*5,a.y+a.uy*5); } };
  const fl=()=>{ for(const a of A){ const tx=a.x-a.ux*14, ty=a.y-a.uy*14, bx=tx-a.ux*5, by=ty-a.uy*5; cx.moveTo(tx,ty); cx.lineTo(bx-a.uy*5,by+a.ux*5); cx.moveTo(tx,ty); cx.lineTo(bx+a.uy*5,by-a.ux*5); } };
  shaft(); fl(); cx.strokeStyle=OUT; cx.lineWidth=6; cx.stroke();
  shaft(); cx.strokeStyle='#fff8e6'; cx.lineWidth=3; cx.stroke();
  cx.beginPath(); fl(); cx.strokeStyle='#ff6b6b'; cx.lineWidth=2.4; cx.stroke();
  cx.beginPath(); for(const a of A){ const bx=a.x+a.ux*3, by=a.y+a.uy*3; cx.moveTo(a.x+a.ux*12,a.y+a.uy*12); cx.lineTo(bx-a.uy*5.5,by+a.ux*5.5); cx.lineTo(bx+a.uy*5.5,by-a.ux*5.5); cx.closePath(); }
  cx.fillStyle=tc; cx.fill(); cx.strokeStyle=OUT; cx.lineWidth=2.4; cx.stroke();
}
function drawAnteGate(){
  const ac2=ANTE_C[Math.min(ANTE_C.length-1,CH_I)], t=G.time, p=clamp(G.doorT/.5,0,1), dx=RW/2;
  const top=-B-FACE-2, h=B+FACE+34, w=104;
  cx.fillStyle=ac2; cx.globalAlpha=.12+.1*p+.04*Math.sin(t*3); cx.beginPath(); cx.ellipse(dx,14,120,70,0,0,TAU); cx.fill(); cx.globalAlpha=1;
  cx.fillStyle='#1a1220'; cx.fillRect(dx-w/2,top,w,h);
  const ig=cx.createLinearGradient(0,top,0,top+h); ig.addColorStop(0,ac2); ig.addColorStop(1,'rgba(20,10,30,0)');
  cx.globalAlpha=p; cx.fillStyle=ig; cx.fillRect(dx-w/2+6,top,w-12,h); cx.globalAlpha=1;
  const op=p*(w/2-6);
  for(const sd of [-1,1]){ const x0=sd<0?dx-w/2+6-op:dx+op; cx.save(); cx.beginPath(); cx.rect(dx-w/2+6,top,w-12,h); cx.clip();
    cx.fillStyle='#4a3a44'; cx.fillRect(x0,top,w/2-6,h); cx.strokeStyle='#2a2028'; cx.lineWidth=2; for(let y=top+8;y<top+h;y+=9){ cx.beginPath(); cx.moveTo(x0,y); cx.lineTo(x0+w/2-6,y); cx.stroke(); }
    cx.fillStyle=ac2; cx.globalAlpha=.55+.35*Math.sin(t*2.4); cx.beginPath(); cx.arc(sd<0?x0+w/2-6:x0,top+h*.55,13,sd<0?Math.PI/2:-Math.PI/2,sd<0?Math.PI*1.5:Math.PI/2); cx.fill(); cx.globalAlpha=1; cx.restore(); }
  cx.strokeStyle=OUT; cx.lineWidth=3; cx.strokeRect(dx-w/2+6,top,w-12,h);
  for(const sd of [-1,1]){ const x=dx+sd*(w/2-3); rrect(cx,x-7,top-4,14,h+8,3); cx.fillStyle='#6a5a62'; cx.fill(); cx.lineWidth=2.5; cx.strokeStyle=OUT; cx.stroke(); }
  if(p>0&&Math.random()<.35) part({x:dx+rand(-26,26),y:rand(0,26),vx:rand(-6,6),vy:rand(10,30),r:rand(1.5,3),col:ac2,life:.9,drag:0});
}
function drawAnte(){
  const ac2=ANTE_C[Math.min(ANTE_C.length-1,CH_I)], t=G.time, p=clamp(G.doorT/.5,0,1), dx=RW/2;
  // Dunkelheit mit Licht um den Spieler
  const g=cx.createRadialGradient(P.x,P.y,50,P.x,P.y,300); g.addColorStop(0,'rgba(10,6,20,.08)'); g.addColorStop(1,'rgba(10,6,20,.72)');
  cx.fillStyle=g; cx.fillRect(-B-4,-B-FACE-6,RW+2*B+8,RH+2*B+FACE+12);
  // Lichtschleier: Spieler verschwindet im Tor
  { const w=104, vy=Math.max(0,P.y<60?(60-P.y)/60:0)+(G.trans&&G.trans.out?G.trans.t/.32:0); if(vy>0){ const a=Math.min(1,vy); const lg=cx.createLinearGradient(0,-B-FACE,0,64); lg.addColorStop(0,'rgba(255,250,230,'+(.95*a)+')'); lg.addColorStop(.55,'rgba(255,240,200,'+(.55*a)+')'); lg.addColorStop(1,'rgba(255,240,200,0)'); cx.fillStyle=lg; cx.fillRect(dx-w/2+6,-B-FACE-2,w-12,66+B+FACE); } }
  // Feuerschalen
  for(const [c,r] of ANTE_F){ const x=c*T+T/2, y=r*T+T/2-6, f=1+Math.sin(t*11+c*3+r)*.12;
    const gr=44+Math.sin(t*7+c)*3, gg=cx.createRadialGradient(x,y,4,x,y,gr); gg.addColorStop(0,'rgba(255,190,90,.42)'); gg.addColorStop(1,'rgba(255,140,50,0)'); cx.fillStyle=gg; cx.beginPath(); cx.arc(x,y,gr,0,TAU); cx.fill();
    rrect(cx,x-11,y+2,22,8,4); cx.fillStyle='#3a2e34'; cx.fill(); cx.lineWidth=2.2; cx.strokeStyle=OUT; cx.stroke();
    for(const [cl,s2] of [['#ff6a2b',1],['#ffb13b',.68],['#ffe8a0',.36]]){ cx.beginPath(); cx.moveTo(x-9*s2,y+3); cx.quadraticCurveTo(x-8*s2,y-10*s2*f,x,y-22*s2*f); cx.quadraticCurveTo(x+8*s2,y-10*s2*f,x+9*s2,y+3); cx.closePath(); cx.fillStyle=cl; cx.fill(); }
    if(Math.random()<.06) part({x:x+rand(-4,4),y:y-12,vx:rand(-6,6),vy:-40,r:rand(1.2,2),col:'#ffb13b',life:.7,drag:1}); }
  if(G.doorT===0&&P.y>RH*.5){ cx.save(); cx.textAlign='center'; cx.font='600 13px Fredoka, ui-rounded, sans-serif'; cx.globalAlpha=.55+.25*Math.sin(t*3); cx.fillStyle='#e8dcff'; cx.fillText('▲',dx,RH*.44); cx.restore(); }
}
function drawPIco(ty,x,y,k){ cx.save(); cx.translate(x,y); cx.scale(k,k); cx.lineJoin='round'; cx.lineCap='round'; const st=(c,w)=>{ cx.fillStyle=c; cx.fill(); cx.lineWidth=w||2; cx.strokeStyle=OUT; cx.stroke(); };
  if(ty==='fight'){ for(const sd of [-1,1]){ cx.save(); cx.rotate(sd*.75); cx.beginPath(); cx.rect(-1.8,-11,3.6,14); st('#e6eef5'); cx.beginPath(); cx.rect(-5,3,10,2.6); st('#c9a24a'); cx.beginPath(); cx.rect(-1.5,5.6,3,4.5); st('#7a4a2c'); cx.restore(); } }
  else if(ty==='elite'||ty==='mid'){ cx.beginPath(); cx.arc(0,-2,8,Math.PI*.8,Math.PI*.2); cx.lineTo(5,8); cx.lineTo(-5,8); cx.closePath(); st(ty==='mid'?'#ffb0a0':'#f2ead2'); ell(-3,-2,2.2,2.6,OUT,0); ell(3,-2,2.2,2.6,OUT,0); cx.fillStyle=OUT; cx.fillRect(-.8,2,1.6,2.5); }
  else if(ty==='curse'){ cx.beginPath(); cx.moveTo(-10,0); cx.quadraticCurveTo(0,-9,10,0); cx.quadraticCurveTo(0,9,-10,0); cx.closePath(); st('#e8d8ff'); circ(0,0,4.2,'#9a5ad8',1.6); circ(0,0,1.8,OUT,0); }
  else if(ty==='rest'){ cx.beginPath(); cx.moveTo(-6,7); cx.quadraticCurveTo(-8,-2,0,-11); cx.quadraticCurveTo(8,-2,6,7); cx.closePath(); st('#ff8a3d'); cx.beginPath(); cx.moveTo(-3,7); cx.quadraticCurveTo(-3,0,0,-4); cx.quadraticCurveTo(3,0,3,7); cx.closePath(); cx.fillStyle='#ffe066'; cx.fill(); }
  else if(ty==='treasure'){ cx.beginPath(); cx.moveTo(0,-10); cx.lineTo(8,-2); cx.lineTo(0,10); cx.lineTo(-8,-2); cx.closePath(); st('#62f0ff'); cx.fillStyle='#fff'; cx.beginPath(); cx.moveTo(-2,-6); cx.lineTo(1,-3); cx.lineTo(-2,-1); cx.closePath(); cx.fill(); }
  else if(ty==='shop'){ cx.beginPath(); cx.moveTo(-4,-7); cx.lineTo(4,-7); cx.lineTo(3,-4); cx.quadraticCurveTo(10,0,8,6); cx.quadraticCurveTo(0,11,-8,6); cx.quadraticCurveTo(-10,0,-3,-4); cx.closePath(); st('#c98a4a'); cx.strokeStyle='#ffe066'; cx.lineWidth=1.6; cx.beginPath(); cx.arc(0,2,3,0,TAU); cx.stroke(); }
  cx.restore(); }
function drawSign(x,d,b){ const p=PTY[d.ty], y=74+b*.35, sub=d.ty==='curse'?MUTS[d.mut].n:d.ty==='mid'?chap().midN:p.s, w=86;
  cx.save(); cx.translate(x,y); cx.strokeStyle=OUT; cx.lineWidth=3; cx.beginPath(); cx.moveTo(0,-36); cx.lineTo(0,-20); cx.stroke();
  rrect(cx,-w/2,-20,w,40,9); cx.fillStyle='rgba(30,22,40,.93)'; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke(); cx.strokeStyle=p.c; cx.globalAlpha=.7; cx.lineWidth=1.6; rrect(cx,-w/2+3,-17,w-6,34,7); cx.stroke(); cx.globalAlpha=1;
  drawPIco(d.ty,-w/2+17,0,1);
  cx.textAlign='center'; cx.textBaseline='middle'; cx.fillStyle=p.c; cx.font='700 13px Fredoka, ui-rounded, sans-serif'; cx.fillText(p.n,11,sub?-6:0); if(sub){ cx.fillStyle='#e6def5'; cx.font='600 9.5px Fredoka, ui-rounded, sans-serif'; cx.fillText(sub,11,8); }
  cx.restore(); }
function drawDark(){ const tg=G.mut==='dark'&&G.phase==='fight'?1:0; G.dkF=(G.dkF||0)+(tg-(G.dkF||0))*.06; const ea=G.dark>0?Math.min(1,G.dark/.6,((G.darkMax||5)-G.dark)/.6):0, a=Math.max(G.dkF,ea); if(a<=.01) return;
  const g=cx.createRadialGradient(P.x,P.y,115,P.x,P.y,265); g.addColorStop(0,'rgba(6,4,18,0)'); g.addColorStop(1,'rgba(6,4,18,'+(.93*a)+')');
  cx.fillStyle=g; cx.fillRect(-B-20,-B-FACE-20,RW+2*B+40,RH+2*B+FACE+40);
  cx.save(); cx.globalAlpha=a; for(const e of G.en){ if(e.dead||e.spawnT>0||e.type==='gbeetle'||e.air) continue; if(Math.hypot(e.x-P.x,e.y-P.y)<140) continue; const y=e.y-e.z-e.r*.55, sp=e.r*.32; cx.fillStyle='rgba(255,220,120,.2)'; cx.beginPath(); cx.arc(e.x,y,e.r*.8,0,TAU); cx.fill(); cx.fillStyle='#ffe68a'; for(const sd of [-1,1]){ cx.beginPath(); cx.ellipse(e.x+sd*sp,y,2.6,3.4,0,0,TAU); cx.fill(); } } cx.restore();
  if(a>.3) drawTelegraphs(); }
function drawDoor(){
  if(G.ante){ drawAnteGate(); return; }
  const D=(isPath()&&G.pth&&G.pth.doors)||(G.rdo&&RDOORS); if(D&&D.length&&D[0].ty!=='boss'){ for(const d of D) drawDoor1(d.x,d); return; }
  drawDoor1(RW/2,null); }
function drawDoor1(dx,d){
  const top=-B-FACE-2, h=B+FACE+2;
  if(G.phase==='door'||(G.trans&&G.trans.out)){
    const p=Math.min(1,G.doorT/.4);
    cx.fillStyle='#2a1f2e'; cx.fillRect(dx-22,top,44,h);
    const gr=cx.createLinearGradient(0,top,0,top+h); gr.addColorStop(0,'rgba(255,250,210,'+(.95*p)+')'); gr.addColorStop(1,'rgba(255,230,120,'+(.5*p)+')');
    cx.fillStyle=gr; cx.fillRect(dx-22,top,44,h);
    cx.globalAlpha=.25*p; cx.fillStyle='#fff6c8'; cx.beginPath(); cx.moveTo(dx-22,0); cx.lineTo(dx+22,0); cx.lineTo(dx+40,60); cx.lineTo(dx-40,60); cx.closePath(); cx.fill(); cx.globalAlpha=1;
    if(Math.random()<.3) part({x:dx+rand(-18,18),y:rand(-10,30),vx:0,vy:-30,r:rand(1.5,3),col:'#fff6c8',life:.8,drag:0});
    const b=Math.sin(G.time*6)*5;
    if(d) drawSign(dx,d,b); else { cx.save(); cx.translate(dx,44+b); cx.fillStyle='#ffd23f'; cx.strokeStyle=OUT; cx.lineWidth=3;
    cx.beginPath(); cx.moveTo(0,-12); cx.lineTo(12,2); cx.lineTo(5,2); cx.lineTo(5,12); cx.lineTo(-5,12); cx.lineTo(-5,2); cx.lineTo(-12,2); cx.closePath(); cx.fill(); cx.stroke(); cx.restore(); }
  } else {
    cx.fillStyle='#9b6a43'; cx.fillRect(dx-22,top,44,h);
    cx.strokeStyle='#7d5432'; cx.lineWidth=2; for(const x of [-11,0,11]){ cx.beginPath(); cx.moveTo(dx+x,top); cx.lineTo(dx+x,top+h); cx.stroke(); }
    cx.fillStyle='#6b4a3a'; cx.fillRect(dx-22,top+h*.35,44,5);
    cx.strokeStyle=OUT; cx.lineWidth=3; cx.strokeRect(dx-22,top,44,h);
  }
}
/* Strahl-Vorwarnung (v1.8): dunkler Rand + kräftiges Rot, auch auf hellem Tempelboden gut sichtbar */
function warnBand(l,w,p){ const h=w/2, pu=.5+.5*Math.sin(G.time*26); cx.fillStyle='rgba(170,20,10,'+(.16+.24*p)+')'; cx.fillRect(0,-h,l,w);
  cx.setLineDash([9,6]); cx.lineDashOffset=-G.time*40; cx.lineWidth=4; cx.strokeStyle='rgba(40,10,10,'+(.55+.3*p)+')'; cx.beginPath(); cx.moveTo(0,-h); cx.lineTo(l,-h); cx.moveTo(0,h); cx.lineTo(l,h); cx.stroke();
  cx.lineWidth=2.2; cx.strokeStyle='rgba(255,'+Math.round(70+60*pu)+',40,'+(.75+.25*p)+')'; cx.stroke(); cx.setLineDash([]); cx.lineDashOffset=0;
  if(p>.55){ cx.strokeStyle='rgba(255,60,30,'+((p-.55)*1.6)+')'; cx.lineWidth=1.5; cx.beginPath(); cx.moveTo(0,0); cx.lineTo(l,0); cx.stroke(); } }
function drawTelegraphs(){
  if(G.pz) for(const z of G.pz){ const a=Math.min(1,(z.life-z.t)*1.5); cx.fillStyle='rgba(255,110,40,'+(.45*a)+')'; cx.beginPath(); cx.ellipse(z.x,z.y,z.r,z.r*.6,0,0,TAU); cx.fill(); cx.fillStyle='rgba(255,220,120,'+(.5*a)+')'; cx.beginPath(); cx.ellipse(z.x,z.y,z.r*.45,z.r*.27,0,0,TAU); cx.fill(); }
  if(C.library) for(const v of VENTS){ if(v.t>2.2&&G.phase==='fight'){ const p=(v.t-2.2)/1.2; cx.fillStyle='rgba(170,110,255,'+(.1+.25*p)+')'; cx.beginPath(); cx.arc(v.x,v.y,44*p+4,0,TAU); cx.fill(); cx.strokeStyle='rgba(255,70,120,'+(.5+.4*Math.sin(G.time*24))+')'; cx.lineWidth=2.5; cx.beginPath(); cx.arc(v.x,v.y,44,0,TAU); cx.stroke(); cx.save(); cx.translate(v.x,v.y); cx.rotate(G.time*2); cx.strokeStyle='rgba(220,190,255,'+(.4+.5*p)+')'; cx.lineWidth=2; cx.beginPath(); for(let k=0;k<5;k++){ const a=k*TAU/5, b=(k+2)*TAU/5; cx.moveTo(Math.cos(a)*30,Math.sin(a)*30); cx.lineTo(Math.cos(b)*30,Math.sin(b)*30); } cx.stroke(); cx.restore(); } } else  if(C.temple) for(const v of VENTS){ if(v.t>2.4&&G.phase==='fight'){ const p=(v.t-2.4)/1, al=.35+.45*p; cx.fillStyle='rgba(255,215,90,'+(.12+.25*p)+')'; cx.beginPath(); cx.arc(v.x,v.y,16+8*p,0,TAU); cx.fill(); cx.strokeStyle='rgba(255,90,60,'+al+')'; cx.lineWidth=2.5; for(let q=v.k?1:0;q<8;q+=2){ const a=q*Math.PI/4, c=Math.cos(a), s=Math.sin(a), l=26+22*p; cx.beginPath(); cx.moveTo(v.x+c*18,v.y+s*18); cx.lineTo(v.x+c*l,v.y+s*l); cx.moveTo(v.x+c*l-c*7-s*5,v.y+s*l-s*7+c*5); cx.lineTo(v.x+c*l,v.y+s*l); cx.lineTo(v.x+c*l-c*7+s*5,v.y+s*l-s*7-c*5); cx.stroke(); } } }
  else for(const v of VENTS){ if(v.t>2.5&&G.phase==='fight'){ const p=(v.t-2.5)/.9; cx.fillStyle='rgba(255,90,30,'+(.15+.3*p)+')'; cx.beginPath(); cx.arc(v.x,v.y,30*p+4,0,TAU); cx.fill(); cx.strokeStyle='rgba(255,60,30,'+(.5+.4*Math.sin(G.time*24))+')'; cx.lineWidth=2.5; cx.beginPath(); cx.arc(v.x,v.y,30,0,TAU); cx.stroke(); } }
  for(const e of G.en){ if(!e.waveE||e.spawnT<=0) continue; const p=clamp(1-(e.spawnT-.15)/1,0,1), r=e.r*1.6;
    cx.fillStyle='rgba(255,50,50,'+(.18+.2*p)+')'; cx.beginPath(); cx.ellipse(e.x,e.y+6,r*p+4,(r*p+4)*.5,0,0,TAU); cx.fill();
    cx.strokeStyle='rgba(230,30,40,'+(.5+.4*Math.sin(G.time*20))+')'; cx.lineWidth=2.5; cx.beginPath(); cx.ellipse(e.x,e.y+6,r,r*.5,0,0,TAU); cx.stroke(); }
  for(const l of G.ln){ if(l.t<0) continue; const p=clamp(l.t/l.dur,0,1), h=l.o==='h';
    const x=h?0:l.x-l.w/2, y=h?l.y-l.w/2:0, w=h?RW:l.w, hh=h?l.w:RH;
    if(l.gw){ const g0=l.gx-l.gw/2, g1=l.gx+l.gw/2; cx.fillStyle='rgba(255,80,30,'+(.15+.3*p)+')'; cx.fillRect(0,y,g0,hh); cx.fillRect(g1,y,RW-g1,hh); cx.strokeStyle='rgba(255,60,30,.8)'; cx.lineWidth=2.5; cx.strokeRect(0,y,g0,hh); cx.strokeRect(g1,y,RW-g1,hh); continue; }
    cx.fillStyle='rgba(120,200,255,.16)'; cx.fillRect(x,y,w,hh); cx.fillStyle='rgba(255,60,60,'+(.1+.22*p)+')'; if(h) cx.fillRect(x,y,w*p,hh); else cx.fillRect(x,y,w,hh*p);
    cx.strokeStyle='rgba(230,40,60,'+(.5+.4*Math.sin(G.time*22))+')'; cx.lineWidth=2.5; cx.strokeRect(x,y,w,hh); }
  for(const m of G.mk){ const p=clamp(m.t/m.dur,0,1); if(m.t<0) continue;
    if(m.safe){ const pl=.5+.5*Math.sin(G.time*10); cx.fillStyle='rgba(255,236,140,'+(.28+.12*pl)+')'; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.fill(); cx.strokeStyle='rgba(255,250,210,.95)'; cx.lineWidth=3; cx.setLineDash([8,6]); cx.lineDashOffset=-G.time*30; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.stroke(); cx.setLineDash([]); continue; }
    if(m.poison){ cx.fillStyle='rgba(120,220,90,.16)'; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.fill(); cx.fillStyle='rgba(120,220,90,.32)'; cx.beginPath(); cx.arc(m.x,m.y,m.r*p,0,TAU); cx.fill(); cx.strokeStyle='rgba(90,200,70,'+(.6+.4*Math.sin(G.time*16))+')'; cx.lineWidth=2.5; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.stroke(); continue; }
    if(m.sun){ cx.fillStyle='rgba(255,215,90,'+(.05+.18*p)+')'; cx.fillRect(m.x-m.r*.45*p,m.y-320,m.r*.9*p,320); cx.fillStyle='rgba(255,220,100,.18)'; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.fill(); cx.fillStyle='rgba(255,200,60,.35)'; cx.beginPath(); cx.arc(m.x,m.y,m.r*p,0,TAU); cx.fill(); cx.strokeStyle='rgba(255,120,40,'+(.6+.4*Math.sin(G.time*22))+')'; cx.lineWidth=2.5; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.stroke(); continue; }
    if(m.sword){ cx.fillStyle='rgba(255,50,50,.14)'; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.fill(); cx.fillStyle='rgba(255,50,50,.28)'; cx.beginPath(); cx.arc(m.x,m.y,m.r*p,0,TAU); cx.fill(); cx.strokeStyle='rgba(230,30,40,'+(.6+.4*Math.sin(G.time*20))+')'; cx.lineWidth=2.5; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.stroke();
      const sy=m.y-260*(1-p*p); cx.save(); cx.translate(m.x,sy); cx.globalAlpha=Math.min(1,p*2.5); cx.fillStyle='#d8dce8'; cx.strokeStyle=OUT; cx.lineWidth=2.2; cx.beginPath(); cx.moveTo(-4,-34); cx.lineTo(4,-34); cx.lineTo(4,-4); cx.lineTo(0,4); cx.lineTo(-4,-4); cx.closePath(); cx.fill(); cx.stroke(); cx.fillStyle='#8a6a3a'; cx.fillRect(-11,-38,22,5); cx.strokeRect(-11,-38,22,5); cx.fillRect(-2.5,-50,5,12); cx.strokeRect(-2.5,-50,5,12); cx.restore(); continue; }
    if(m.rune||m.ink||m.hail){ const c1=m.rune?'170,110,255':m.ink?'40,50,120':'220,240,255', c2=m.rune?'255,70,140':m.ink?'255,60,80':'255,80,80'; cx.fillStyle='rgba('+c1+','+(m.hail?.22:.18)+')'; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.fill(); cx.fillStyle='rgba('+c1+',.36)'; cx.beginPath(); cx.arc(m.x,m.y,m.r*p,0,TAU); cx.fill(); cx.strokeStyle='rgba('+c2+','+(.6+.4*Math.sin(G.time*20))+')'; cx.lineWidth=2.5; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.stroke();
      if(m.rune){ cx.save(); cx.translate(m.x,m.y); cx.rotate(G.time*1.5); cx.strokeStyle='rgba(230,210,255,'+(.4+.5*p)+')'; cx.lineWidth=1.8; cx.beginPath(); for(let k=0;k<5;k++){ const a=k*TAU/5, b=(k+2)*TAU/5; cx.moveTo(Math.cos(a)*m.r*.7,Math.sin(a)*m.r*.7); cx.lineTo(Math.cos(b)*m.r*.7,Math.sin(b)*m.r*.7); } cx.stroke(); cx.restore(); }
      if(m.hail){ const sy=m.y-240*(1-p*p); cx.fillStyle='rgba(255,255,255,'+Math.min(.9,p*2)+')'; cx.beginPath(); cx.ellipse(m.x,sy-6,16,8,0,0,TAU); cx.ellipse(m.x+9,sy-9,10,7,0,0,TAU); cx.fill(); cx.fillStyle='rgba(180,220,255,'+Math.min(1,p*2)+')'; cx.beginPath(); cx.moveTo(m.x-5,sy); cx.lineTo(m.x,sy+12); cx.lineTo(m.x+5,sy); cx.fill(); }
      continue; }
    if(m.bolt){ cx.fillStyle='rgba(255,220,60,.16)'; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.fill(); cx.fillStyle='rgba(255,230,90,.32)'; cx.beginPath(); cx.arc(m.x,m.y,m.r*p,0,TAU); cx.fill();
      cx.strokeStyle='rgba(255,210,40,'+(.6+.4*Math.sin(G.time*24))+')'; cx.lineWidth=2.5; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.stroke(); continue; }
    cx.fillStyle='rgba(255,50,50,.14)'; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.fill();
    cx.fillStyle='rgba(255,50,50,.28)'; cx.beginPath(); cx.arc(m.x,m.y,m.r*p,0,TAU); cx.fill();
    cx.strokeStyle='rgba(230,30,40,'+(.6+.4*Math.sin(G.time*20))+')'; cx.lineWidth=2.5; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.stroke(); }
  for(const m of G.st){ if(m.t<0) continue; const p=clamp(m.t/m.dur,0,1);
    cx.fillStyle='rgba(255,165,25,'+(.1+.1*p)+')'; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.fill();
    cx.fillStyle='rgba(255,140,20,.22)'; cx.beginPath(); cx.arc(m.x,m.y,m.r*p,0,TAU); cx.fill();
    cx.strokeStyle='rgba(80,40,0,.3)'; cx.lineWidth=6; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.stroke();
    cx.strokeStyle='#ffb21e'; cx.lineWidth=3.2; cx.setLineDash([11,7]); cx.lineDashOffset=-G.time*40; cx.beginPath(); cx.arc(m.x,m.y,m.r,0,TAU); cx.stroke(); cx.setLineDash([]); cx.lineDashOffset=0; }
  for(const e of G.en){ if(e.type!=='pylon'||!e.pt||!e.bs||e.dead) continue; const ax=e.x, ay=e.y-10, bx=e.pt.x, by=e.pt.y-10;
    if(e.bs===1){ cx.strokeStyle='rgba(255,230,90,'+(.25+.25*Math.sin(G.time*30))+')'; cx.lineWidth=2; cx.setLineDash([6,6]); cx.beginPath(); cx.moveTo(ax,ay); cx.lineTo(bx,by); cx.stroke(); cx.setLineDash([]); }
    else { const n=9, pts=[]; for(let k=0;k<=n;k++){ const q=k/n, j=(k&&k<n)?rand(-7,7):0; pts.push([ax+(bx-ax)*q-(by-ay)/Math.hypot(bx-ax,by-ay||1)*j, ay+(by-ay)*q+(bx-ax)/Math.hypot(bx-ax,by-ay||1)*j]); }
      for(const [w,c] of [[10,'rgba(255,220,80,.35)'],[5,'#ffe66a'],[2,'#fff']]){ cx.strokeStyle=c; cx.lineWidth=w; cx.beginPath(); pts.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1])); cx.stroke(); } } }
  if(G.zz) for(const z of G.zz){ const a=1-z.t/.22; for(const [w,c] of [[9,'rgba(255,230,120,'+(.35*a)+')'],[4,'rgba(255,240,150,'+a+')'],[1.8,'rgba(255,255,255,'+a+')']]){ cx.strokeStyle=c; cx.lineWidth=w; cx.beginPath(); z.pts.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1])); cx.stroke(); } }
  if(G.flashT>0){ cx.fillStyle='rgba(235,240,255,'+Math.min(.35,G.flashT*1.6)+')'; cx.fillRect(-40,-40,RW+80,RH+80); }
  for(const e of G.en){ if(e.st!=='aim'||e.type==='shooter'||e.spawnT>0) continue;
    const len=rayLen(e.x,e.y,e.da,560), p=1-e.t/e.aimDur, w=e.r*1.7;
    cx.save(); cx.translate(e.x,e.y); cx.rotate(e.da);
    cx.fillStyle='rgba(255,50,50,.13)'; cx.fillRect(0,-w/2,len,w); cx.fillStyle='rgba(255,50,50,.25)'; cx.fillRect(0,-w/2,len*p,w);
    cx.strokeStyle='rgba(230,30,40,.75)'; cx.lineWidth=2; cx.strokeRect(0,-w/2,len,w); cx.restore(); }
  for(const e of G.en){ if(e.type==='shooter'&&e.st==='aim'){ const n=G.room>=5?3:1; cx.strokeStyle='rgba(255,60,90,'+(.25+.25*Math.sin(G.time*30))+')'; cx.lineWidth=2; cx.setLineDash([6,6]);
      for(let k=0;k<n;k++){ const a=e.aimA+(k-(n-1)/2)*.3; cx.beginPath(); cx.moveTo(e.x,e.y-6); cx.lineTo(e.x+Math.cos(a)*120,e.y-6+Math.sin(a)*120); cx.stroke(); } cx.setLineDash([]); } }
  for(const e of G.en){ if(e.type!=='rival'||e.dead||e.st!=='aim') continue; const al=.25+.25*Math.sin(G.time*30); cx.save();
    if(e.wp==='blades'){ const l=Math.min(190,rayLen(e.x,e.y,e.da,190)), w=e.r*1.8; cx.translate(e.x,e.y); cx.rotate(e.da); cx.fillStyle='rgba(150,90,230,.18)'; cx.fillRect(0,-w/2,l,w); cx.strokeStyle='rgba(150,90,230,'+(al+.3)+')'; cx.lineWidth=2; cx.strokeRect(0,-w/2,l,w); }
    else { const n=e.wp==='bow'?(e.rk>=2?5:3):e.wp==='staff'?1:1; cx.strokeStyle='rgba(170,110,255,'+(al+.2)+')'; cx.lineWidth=2; cx.setLineDash([6,6]); for(let k=0;k<n;k++){ const q=e.da+(k-(n-1)/2)*.2; cx.beginPath(); cx.moveTo(e.x,e.y-6); cx.lineTo(e.x+Math.cos(q)*110,e.y-6+Math.sin(q)*110); cx.stroke(); } cx.setLineDash([]); }
    cx.restore(); }
  for(const e of G.en){ if(e.dead) continue; let L=null;
    if(e.type==='slinger'&&e.st==='wind'){ const n=e.n||1; L=[]; for(let k=0;k<n;k++) L.push([e.da+(k-(n-1)/2)*.34,SLR]); }
    else if(e.type==='warden'&&e.st==='fanW'){ const n=e.hp<e.maxHp*.5?7:5; L=[]; for(let k=0;k<n;k++) L.push([e.da+(k-(n-1)/2)*.26,300]); }
    if(L){ const al=.3+.25*Math.sin(G.time*26); cx.lineWidth=2; for(const [a,D] of L){ const l=discLen(e.x,e.y-8,a,D), ex=e.x+Math.cos(a)*l, ey=e.y-8+Math.sin(a)*l; cx.strokeStyle='rgba(143,244,255,'+al+')'; cx.setLineDash([5,7]); cx.beginPath(); cx.moveTo(e.x,e.y-8); cx.lineTo(ex,ey); cx.stroke(); cx.setLineDash([]);
        cx.strokeStyle='rgba(255,90,120,'+(al+.3)+')'; cx.beginPath(); cx.moveTo(ex-6,ey-6); cx.lineTo(ex+6,ey+6); cx.moveTo(ex+6,ey-6); cx.lineTo(ex-6,ey+6); cx.stroke(); } }
    if(e.type==='warden'&&e.st==='curl'){ const l=rayLen(e.x,e.y,e.da,420); cx.strokeStyle='rgba(255,60,90,'+(.3+.25*Math.sin(G.time*30))+')'; cx.lineWidth=e.r*1.4; cx.lineCap='butt'; cx.beginPath(); cx.moveTo(e.x,e.y); cx.lineTo(e.x+Math.cos(e.da)*l,e.y+Math.sin(e.da)*l); cx.stroke(); cx.lineCap='round'; } }
  for(const e of G.en){ if(e.dead||e.spawnT>0) continue;
    if(e.type==='idol'&&e.st==='glow'){ const n=e.n||1, p=clamp(1-e.t/(e.gd||.9),0,1), al=.3+.3*Math.sin(G.time*26)+.3*p; for(let k=0;k<n;k++){ const a=idolA(e,k), l=beamLen(e.x,e.y-14,a,900); cx.save(); cx.translate(e.x,e.y-14); cx.rotate(a); warnBand(l,14,p); cx.restore(); } }
    if(e.type==='serpent'&&e.st==='coil'){ const l=Math.min(180,rayLen(e.x,e.y,e.da,180)), w=e.r*1.6; cx.save(); cx.translate(e.x,e.y); cx.rotate(e.da); cx.fillStyle='rgba(255,50,50,.18)'; cx.fillRect(0,-w/2,l,w); cx.strokeStyle='rgba(230,30,40,'+(.5+.3*Math.sin(G.time*30))+')'; cx.lineWidth=2; cx.strokeRect(0,-w/2,l,w); cx.restore(); }
    if(e.type==='naga'&&e.st==='coil'){ const l=rayLen(e.x,e.y,e.da,520), w=e.r*1.7; cx.save(); cx.translate(e.x,e.y); cx.rotate(e.da); cx.fillStyle='rgba(255,50,50,.16)'; cx.fillRect(0,-w/2,l,w); cx.strokeStyle='rgba(230,30,40,'+(.5+.3*Math.sin(G.time*30))+')'; cx.lineWidth=2.2; cx.strokeRect(0,-w/2,l,w); cx.restore(); }
    if(e.type==='xbow'&&e.st==='draw'||e.type==='boss10'&&e.st==='aimB'){ const lk=e.t<.25, L=e.type==='boss10'?[-.16,0,.16]:[0]; cx.strokeStyle=lk?'rgba(255,40,50,'+(.75+.25*Math.sin(G.time*40))+')':'rgba(255,60,60,.45)'; cx.lineWidth=lk?2.6:1.6; for(const o of L){ const a=e.da+o, l=rayLen(e.x,e.y-10,a,700); cx.beginPath(); cx.moveTo(e.x,e.y-10); cx.lineTo(e.x+Math.cos(a)*l,e.y-10+Math.sin(a)*l); cx.stroke(); } }
    if(e.type==='bknight'&&e.st==='brace'){ const l=Math.min(540,rayLen(e.x,e.y,e.da,540)), w=e.r*1.6; cx.save(); cx.translate(e.x,e.y); cx.rotate(e.da); cx.fillStyle='rgba(255,50,50,.17)'; cx.fillRect(0,-w/2,l,w); cx.strokeStyle='rgba(230,30,40,'+(.5+.3*Math.sin(G.time*30))+')'; cx.lineWidth=2.2; cx.strokeRect(0,-w/2,l,w); cx.restore(); }
    if((e.type==='wolf'||e.type==='mwolf')&&e.st==='crouch'||e.type==='boss9'&&e.st==='aim'){ const L=e.type==='wolf'?230:e.type==='mwolf'?300:900, l=Math.min(L,rayLen(e.x,e.y,e.da,L)), w=e.r*(e.type==='boss9'?1.5:e.type==='mwolf'?1.7:1.6); cx.save(); cx.translate(e.x,e.y); cx.rotate(e.da); cx.fillStyle='rgba(255,50,50,.17)'; cx.fillRect(0,-w/2,l,w); cx.strokeStyle='rgba(230,30,40,'+(.5+.3*Math.sin(G.time*30))+')'; cx.lineWidth=2.2; cx.strokeRect(0,-w/2,l,w); cx.restore(); }
    if(e.type==='wisp'&&e.st==='blink'){ const p=1-e.t/.6, rr=24-10*p; cx.fillStyle='rgba(160,230,255,'+(.12+.2*p)+')'; cx.beginPath(); cx.arc(e.tx,e.ty,rr,0,TAU); cx.fill(); cx.strokeStyle='rgba(160,230,255,'+(.4+.5*p)+')'; cx.lineWidth=2.5; cx.setLineDash([5,5]); cx.stroke(); cx.setLineDash([]); }
    if(e.type==='priest'&&e.st==='cast'&&e.ally&&!e.ally.dead){ const a=e.ally; cx.strokeStyle='rgba(255,215,90,'+(.5+.3*Math.sin(G.time*25))+')'; cx.lineWidth=3; cx.setLineDash([4,6]); cx.beginPath(); cx.moveTo(e.x+e.r*.85*(e.face||1),e.y-e.r*1.9); cx.lineTo(a.x,a.y-a.r*.4); cx.stroke(); cx.setLineDash([]); } }
  if(G.bm) for(const b of G.bm){ if(b.t>=b.warn) continue; const p=b.t/b.warn, l=b.len, al=.35+.25*Math.sin(G.time*26)+.3*p; cx.save(); cx.translate(b.x,b.y); if(b.rot){ const sp=b.rot*b.dur, R=Math.min(l,520); cx.fillStyle='rgba(255,90,60,'+(.07+.1*p)+')'; cx.beginPath(); cx.moveTo(0,0); cx.arc(0,0,R,b.a,b.a+sp,sp<0); cx.closePath(); cx.fill(); cx.strokeStyle='rgba(255,120,80,'+(.25+.3*p)+')'; cx.lineWidth=2; cx.setLineDash([8,8]); cx.beginPath(); cx.moveTo(0,0); cx.lineTo(Math.cos(b.a+sp)*R,Math.sin(b.a+sp)*R); cx.stroke(); cx.setLineDash([]); cx.lineWidth=4; cx.strokeStyle='rgba(255,230,120,'+(.6+.35*p)+')'; cx.beginPath(); cx.arc(0,0,R*.62,b.a+sp*.15,b.a+sp*.8,sp<0); cx.stroke(); const ea=b.a+sp*.8, ex=Math.cos(ea)*R*.62, ey=Math.sin(ea)*R*.62, ta=ea+(sp>0?1:-1)*Math.PI/2; cx.fillStyle=cx.strokeStyle; cx.beginPath(); cx.moveTo(ex+Math.cos(ta)*16,ey+Math.sin(ta)*16); cx.lineTo(ex+Math.cos(ta+2.5)*12,ey+Math.sin(ta+2.5)*12); cx.lineTo(ex+Math.cos(ta-2.5)*12,ey+Math.sin(ta-2.5)*12); cx.closePath(); cx.fill(); }
    cx.rotate(b.a); warnBand(l,b.w,p);
    if(b.rot){ const sd=b.rot>0?1:-1; cx.strokeStyle='rgba(255,230,120,'+(.5+.4*p)+')'; cx.lineWidth=3; for(const q of [.45,.7,.92]){ const x=Math.min(l-10,q*l); cx.beginPath(); cx.moveTo(x-8,sd*(b.w/2+4)); cx.lineTo(x,sd*(b.w/2+14)); cx.lineTo(x+8,sd*(b.w/2+4)); cx.stroke(); } }
    cx.restore(); }
  if(G.cs) for(const c of G.cs){ const p=c.t/c.life, up=p<.2?p/.2:p>.6?1-(p-.6)/.4:1; if(up<=0) continue; cx.save(); cx.translate(c.x,c.y+6); cx.globalAlpha=Math.min(1,up*1.6);
    for(const [dx,hh,a,col] of (C.castle||c.sw?[[-12,.62,-.3,'#8a8e9c'],[12,.62,.3,'#8a8e9c'],[-6,.85,-.12,'#b8bcc8'],[6,.85,.12,'#b8bcc8'],[0,1,0,'#dde0ea']]:C.twilight||C.thorn?[[-14,.62,-.45,'#3f5a3a'],[14,.62,.45,'#3f5a3a'],[-7,.85,-.2,'#55704a'],[7,.85,.2,'#55704a'],[0,1,0,'#6f8a5a']]:[[-14,.62,-.45,'#8ff4ff'],[14,.62,.45,'#8ff4ff'],[-7,.85,-.2,'#d9a8ff'],[7,.85,.2,'#d9a8ff'],[0,1,0,'#f0dcff']])){ const h=hh*34*c.s*up, w=6*c.s; cx.save(); cx.translate(dx*c.s,0); cx.rotate(a); cx.beginPath(); cx.moveTo(-w,0); cx.lineTo(0,-h); cx.lineTo(w,0); cx.closePath(); cx.fillStyle=col; cx.fill(); cx.lineWidth=2.2; cx.strokeStyle=OUT; cx.stroke(); cx.fillStyle='rgba(255,255,255,.6)'; cx.fillRect(-w*.35,-h*.75,w*.3,h*.55); cx.restore(); }
    cx.restore(); }
}
function drawParticles(){
  const grp=new Map();
  for(const p of G.fx){ const q=p.t/p.life;
    if(p.k==='ring'){ cx.globalAlpha=1-q; cx.strokeStyle=p.col; cx.lineWidth=p.lw*(1-q)+.5; cx.beginPath(); cx.arc(p.x,p.y,lerp(p.r,p.R,1-(1-q)*(1-q)),0,TAU); cx.stroke(); cx.globalAlpha=1; }
    else if(p.k==='star'){ const sz=lerp(p.r,p.R,Math.min(1,q*2.4)); cx.globalAlpha=1-q*q; cx.fillStyle=p.col; cx.beginPath(); for(let i=0;i<8;i++){ const a=i*Math.PI/4+(p.rot||0), rr=i%2?sz*.26:sz; cx.lineTo(p.x+Math.cos(a)*rr,p.y+Math.sin(a)*rr); } cx.closePath(); cx.fill(); cx.globalAlpha=1; }
    else if(p.k==='pop'){ cx.globalAlpha=.8*(1-q); cx.fillStyle=p.col; cx.beginPath(); cx.arc(p.x,p.y,lerp(p.r,p.R,1-(1-q)*(1-q)),0,TAU); cx.fill(); cx.globalAlpha=1; }
    else if(p.k==='smoke'){ cx.globalAlpha=.75*(1-q); cx.fillStyle=p.col; cx.beginPath(); cx.arc(p.x,p.y,p.r*lerp(1,p.R||1.5,q),0,TAU); cx.fill(); cx.globalAlpha=1; }
    else { const key=p.k+p.col; let g=grp.get(key); if(!g){ g=[]; grp.set(key,g); } g.push(p); } }
  cx.lineCap='round';
  for(const g of grp.values()){ const k=g[0].k, col=g[0].col; cx.beginPath();
    if(k==='spark'){ for(const p of g){ const f=1-p.t/p.life; cx.moveTo(p.x,p.y); cx.lineTo(p.x-p.vx*.045*f,p.y-p.vy*.045*f); } cx.strokeStyle=col; cx.lineWidth=2.8; cx.stroke(); }
    else if(k==='chunk'){ for(const p of g){ const q=p.t/p.life, r=Math.max(.1,p.r*1.3*(1-q*q)); cx.moveTo(p.x+r,p.y); cx.arc(p.x,p.y,r,0,TAU); } cx.fillStyle=col; cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); }
    else { for(const p of g){ const r=Math.max(.1,p.r*(1-p.t/p.life)); cx.moveTo(p.x+r,p.y); cx.arc(p.x,p.y,r,0,TAU); } cx.fillStyle=col; cx.fill(); } }
}
/* Schadenszahlen aus vorgerenderten Glyphen */
const glyphC=new Map(); let glyphK=2;
function glyph(ch,col,size,stroke){
  const key=ch+'|'+(stroke?'':col)+'|'+size+'|'+(stroke?1:0); let g=glyphC.get(key); if(g) return g;
  const k=glyphK, pad=Math.ceil(size*.2), f='700 '+size+'px Fredoka, ui-rounded, sans-serif', c=document.createElement('canvas'), x=c.getContext('2d');
  x.font=f; const w=x.measureText(ch).width, h=size*1.25+pad*2;
  c.width=Math.max(1,Math.ceil((w+pad*2)*k)); c.height=Math.ceil(h*k); x.scale(k,k); x.font=f; x.textBaseline='middle'; x.lineJoin='round';
  if(stroke){ x.lineWidth=size*.28; x.strokeStyle=OUT; x.strokeText(ch,pad,h/2); } else { x.fillStyle=col; x.fillText(ch,pad,h/2); }
  g={c,w,pad,h,dw:c.width/k}; glyphC.set(key,g); return g;
}
function prewarm(){ for(const [c,sz] of [['#fff',20],['#ffd23f',31],['#ffa043',15],['#fff27a',16],['#ff5a5a',24],['#8ef07a',15],['#8ef07a',22],['#e6dcc8',16]]) for(const ch of '0123456789!-+'){ glyph(ch,c,sz,true); glyph(ch,c,sz,false); } }
function drawTexts(){
  if(META.clean) return;
  const S0=scale*DPR, bx=(ox+shx-(G.cam?G.cam.x:0)*scale)*DPR, by=(oy+shy-(G.cam?G.cam.y:0)*scale)*DPR;
  for(const t of G.tx){ const q=t.t/t.life; let sc=1;
    if(t.crit) sc=q<.12?lerp(2,1,q/.12):1; else sc=q<.1?lerp(1.45,1,q/.1):1;
    cx.globalAlpha=q>.65?1-(q-.65)/.35:1;
    const rot=t.crit?-.08:0, c=Math.cos(rot)*sc*S0, sn=Math.sin(rot)*sc*S0;
    cx.setTransform(c,sn,-sn,c,bx+t.x*S0,by+t.y*S0);
    let tw=0; for(const ch of t.s) tw+=glyph(ch,t.col,t.size,false).w;
    for(const st of [true,false]){ let x=-tw/2; for(const ch of t.s){ const g=glyph(ch,t.col,t.size,st); cx.drawImage(g.c,x-g.pad,-g.h/2,g.dw,g.h); x+=g.w; } }
  }
  cx.globalAlpha=1; cx.setTransform(S0,0,0,S0,bx,by);
}
