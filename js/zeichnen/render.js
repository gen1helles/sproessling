'use strict';
// render() (Hauptzeichnung), Altäre, Nebel, Minikarte, Expedition (K6)
function render(){
  cx.setTransform(1,0,0,1,0,0); cx.fillStyle=C.bg; cx.fillRect(0,0,cv.width,cv.height);
  if(!G) return;
  if(terrDirty) buildTerrain();
  const s=scale*DPR, m=B+14; if(G.exp||G.flee){ const t=camTarget(); G.cam=G.cam||t; G.cam.x+=(t.x-G.cam.x)*.18; G.cam.y+=(t.y-G.cam.y)*.18; } else G.cam={x:0,y:0};
  const X0=ox+shx-G.cam.x*scale, Y0=oy+shy-G.cam.y*scale; cx.save();
  let fz=1, fcx=0, fcy=0; if(G.fin){ const t=G.fin.t; fz=1+.38*(t<.3?t/.3*(2-t/.3):t<1.25?1:Math.max(0,1-(t-1.25)/.6)); fcx=(X0+G.fin.x*scale)*DPR; fcy=(Y0+G.fin.y*scale)*DPR; }
  // Zoom um den Boss und gleichzeitig ein Stück zur Bildmitte schwenken
  const fpk=(fz-1)/.38, fpx=(cv.width/2-fcx)*.4*fpk, fpy=(cv.height*.45-fcy)*.4*fpk;
  FZ.z=fz; FZ.cx=fcx; FZ.cy=fcy; FZ.px=fpx; FZ.py=fpy;
  const fzT=(a,b,c,d,e2,f)=>cx.setTransform(a*fz,b,c,d*fz,fz*e2+fcx*(1-fz)+fpx,fz*f+fcy*(1-fz)+fpy);
  if(fz!==1) fzT(1,0,0,1,0,0);
  if(G.exp||G.flee){ cx.beginPath(); cx.rect((ox-B*scale)*DPR,(oy-(B+FACE)*scale)*DPR,(VW+2*B)*scale*DPR,(VH+2*B+FACE)*scale*DPR); cx.clip(); }
  cx.drawImage(terr,Math.round(X0*DPR-m*s),Math.round(Y0*DPR-m*s));
  if(fz!==1) fzT(s,0,0,s,X0*DPR,Y0*DPR); else cx.setTransform(s,0,0,s,X0*DPR,Y0*DPR);
  drawDoor(); drawTelegraphs(); drawSaws(); drawK11G(); drawK15G(); drawK16G(); drawK17G(); drawK18G(); drawK15A(); drawEnv(); drawSecret(); if(G.exp) drawAltars(); if(G.wild) drawWild();
  if(G.camp){ const fx=RW/2, fy=RH*.45; cx.fillStyle='rgba(255,170,60,.18)'; cx.beginPath(); cx.arc(fx,fy,70+Math.sin(G.time*8)*4,0,TAU); cx.fill();
    for(const a of [-.5,.5]){ cx.save(); cx.translate(fx,fy+8); cx.rotate(a); rrect(cx,-18,-4,36,8,4); cx.fillStyle='#8a5a3a'; cx.fill(); cx.lineWidth=2.5; cx.strokeStyle=OUT; cx.stroke(); cx.restore(); }
    for(const [c,s] of [['#ff6a2b',1],['#ffb13b',.7],['#ffe066',.4]]){ const fl=1+Math.sin(G.time*14+s*5)*.12; cx.beginPath(); cx.moveTo(fx-12*s,fy+4); cx.quadraticCurveTo(fx-10*s,fy-14*s*fl,fx,fy-28*s*fl); cx.quadraticCurveTo(fx+10*s,fy-14*s*fl,fx+12*s,fy+4); cx.closePath(); cx.fillStyle=c; cx.fill(); }
    if(Math.random()<.2) part({x:fx+rand(-8,8),y:fy-10,vx:rand(-8,8),vy:-50,r:rand(1.5,2.5),col:'#ffb13b',life:.8,drag:1}); }
  // Kristalle
  // Schatten (gebündelt)
  cx.beginPath();
  const sh=(x,y,r)=>{ cx.moveTo(x+r,y); cx.ellipse(x,y,r,r*.42,0,0,TAU); };
  for(const g of G.gm) sh(g.x,g.y+4,5);
  if(!P.dead) sh(P.x,P.y+11,13);
  for(const e of G.en){ if(e.spawnT>.55||e.under||(e.alpha!=null&&e.alpha<.35)) continue; const k=e.air?clamp(1-e.z/160,.4,1):1; sh(e.x,e.y+e.r*.7,e.r*1.05*k); }
  for(const m of G.mk) if(m.sh&&m.t>0){ const p=m.t/m.dur; sh(lerp(m.sh.x,m.x,p),lerp(m.sh.y+14,m.y,p),5); }
  cx.fillStyle='rgba(30,60,30,.24)'; cx.fill();
  // Kristalle (gebündelt)
  if(G.gm.length){ let hs=null; cx.beginPath(); for(const g of G.gm){ if(g.h){ (hs||(hs=[])).push(g); continue; } const x=g.x, y=g.y-g.z-6+Math.sin(g.t*5)*1.5, q=g.v>1?Math.min(1.45,1+Math.log2(g.v)*.1):1; g.dy=y; g.q=q; cx.moveTo(x,y-7*q); cx.lineTo(x+5*q,y); cx.lineTo(x,y+7*q); cx.lineTo(x-5*q,y); cx.closePath(); }
    cx.fillStyle='#62f0ff'; cx.fill(); cx.strokeStyle=OUT; cx.lineWidth=2.2; cx.lineJoin='round'; cx.stroke();
    cx.beginPath(); for(const g of G.gm){ if(g.h) continue; const q=g.q||1; cx.moveTo(g.x-q,g.dy-4*q); cx.lineTo(g.x+1.5*q,g.dy-q); cx.lineTo(g.x-q,g.dy); } cx.fillStyle='#fff'; cx.fill();
    if(hs) for(const g of hs) drawHeart(g.x,g.y-g.z-9+Math.sin(g.t*4)*2,1+Math.sin(g.t*7)*.07); }
  if(G.shopN){ const n=G.shopN, t=G.time, x=n.x, y=n.y;
    cx.fillStyle='rgba(255,210,90,'+(.16+.06*Math.sin(t*3))+')'; cx.beginPath(); cx.ellipse(x,y+22,50,16,0,0,TAU); cx.fill();
    cx.save(); cx.translate(x,y+Math.sin(t*2)*1.5); cx.scale(1.55,1.55);
    rrect(cx,-16,-22,18,26,4); cx.fillStyle='#8a5a3a'; cx.fill(); cx.lineWidth=2.5; cx.strokeStyle=OUT; cx.stroke(); cx.fillStyle='#c9a24a'; cx.fillRect(-15,-12,16,3); cx.fillStyle='#5a7a4a'; rrect(cx,-18,-30,14,9,3); cx.fill(); cx.stroke();
    cx.beginPath(); cx.moveTo(-10,14); cx.quadraticCurveTo(-12,-10,0,-18); cx.quadraticCurveTo(12,-10,10,14); cx.closePath(); cx.fillStyle='#4a5a7a'; cx.fill(); cx.lineWidth=2.5; cx.strokeStyle=OUT; cx.stroke(); cx.fillStyle='#c9a24a'; cx.fillRect(-9,4,18,2.5);
    ell(0,-10,7,6,'#1c1a2a',2); ell(-2.5,-10,1.4,1.1,'#ffe066',0); ell(2.5,-10,1.4,1.1,'#ffe066',0);
    cx.strokeStyle=OUT; cx.lineWidth=3.5; cx.beginPath(); cx.moveTo(12,14); cx.lineTo(12,-24); cx.stroke(); cx.strokeStyle='#8a5a2a'; cx.lineWidth=1.8; cx.stroke();
    const gl=.5+.5*Math.sin(t*4); cx.fillStyle='rgba(255,210,90,'+(.25+.2*gl)+')'; cx.beginPath(); cx.arc(16,-20,9,0,TAU); cx.fill(); rrect(cx,13,-24,6,8,2); cx.fillStyle='#ffd86a'; cx.fill(); cx.lineWidth=1.6; cx.strokeStyle=OUT; cx.stroke();
    cx.restore();
    if(!n.used&&G.phase==='door'){ const fy=Math.sin(t*3)*3; cx.save(); cx.textAlign='center'; cx.font='700 13px Fredoka, ui-rounded, sans-serif'; cx.lineWidth=4; cx.lineJoin='round'; cx.strokeStyle=OUT; cx.strokeText('Händler',x,y-62+fy); cx.fillStyle='#ffe066'; cx.fillText('Händler',x,y-62+fy); cx.restore(); } }
  if(G.qs) drawQs();
  if(G.cg){ const t=G.time, x=G.cg.x, y=G.cg.y, fy=Math.sin(t*2.6)*3; cx.fillStyle='rgba(138,74,216,'+(.25+Math.sin(t*4)*.08)+')'; cx.beginPath(); cx.ellipse(x,y+16,40,13,0,0,TAU); cx.fill();
    if(Math.random()<.25) part({x:x+rand(-14,14),y:y+rand(-8,8),vx:rand(-8,8),vy:-30,r:rand(2,4),col:pick(['#b06cff','#e2c8ff']),life:.7,drag:1});
    cx.save(); cx.translate(x,y-6+fy); cx.lineJoin='round'; cx.fillStyle='#5a2a8a'; cx.strokeStyle=OUT; cx.lineWidth=3; rrect(cx,-17,-10,34,26,5); cx.fill(); cx.stroke(); cx.fillStyle='#7a3ab8'; rrect(cx,-20,-18,40,11,4); cx.fill(); cx.stroke();
    cx.fillStyle='#ffd23f'; cx.fillRect(-3,-18,6,34); cx.strokeRect(-3,-18,6,34); cx.beginPath(); cx.ellipse(-7,-21,7,4,-.4,0,TAU); cx.ellipse(7,-21,7,4,.4,0,TAU); cx.fill(); cx.stroke();
    cx.strokeStyle='rgba(30,20,40,.85)'; cx.lineWidth=2; cx.setLineDash([3,2]); cx.beginPath(); cx.moveTo(-17,-6); cx.lineTo(17,12); cx.moveTo(17,-6); cx.lineTo(-17,12); cx.stroke(); cx.setLineDash([]);
    ell(0,2,4,4,'#e2c8ff',2); cx.restore(); }
  if(G.npc){ const n=G.npc, t=G.time, fy=Math.sin(t*2.2)*4, x=n.x, y=n.y;
    cx.fillStyle='rgba(120,60,200,'+(.22+Math.sin(t*4)*.08)+')'; cx.beginPath(); cx.ellipse(x,y+22,54,18,0,0,TAU); cx.fill();
    if(Math.random()<.3) part({x:x+rand(-14,14),y:y+rand(-10,12),vx:rand(-6,6),vy:-28,r:rand(3,6),R:1.6,col:'#2a1840',life:.7,k:'smoke',drag:1});
    cx.save(); cx.translate(x,y-8+fy); cx.scale(1.7,1.7);
    cx.beginPath(); cx.moveTo(-15,18); cx.quadraticCurveTo(-19,-14,0,-22); cx.quadraticCurveTo(19,-14,15,18); for(let k=0;k<=4;k++) cx.lineTo(15-k*7.5,18+(k%2?-5:3)+Math.sin(t*5+k)*2); cx.closePath();
    cx.fillStyle='#231a35'; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    cx.fillStyle='#e9dcff'; cx.strokeStyle=OUT; cx.lineWidth=2.5; for(const sd of [-1,1]){ cx.beginPath(); cx.moveTo(sd*7,-18); cx.quadraticCurveTo(sd*18,-30,sd*14,-38); cx.quadraticCurveTo(sd*12,-28,sd*3,-21); cx.closePath(); cx.fill(); cx.stroke(); }
    ell(0,-6,9,7,'#0c0812',0); ell(-3.5,-7,2.4,1.6,'#ff4a6a',0); ell(3.5,-7,2.4,1.6,'#ff4a6a',0);
    cx.restore();
    if(G.phase==='door'&&!n.used){ cx.save(); cx.textAlign='center'; cx.font='700 13px Fredoka, ui-rounded, sans-serif'; cx.lineWidth=4; cx.lineJoin='round'; cx.strokeStyle=OUT; cx.strokeText('Pakt?',x,y-78+fy); cx.fillStyle='#d8b0ff'; cx.fillText('Pakt?',x,y-78+fy); cx.restore(); } }
  // Figuren nach Tiefe
  const act=G.en.slice(); act.push(P); act.sort((a,b)=>a.y-b.y);
  drawSpecialShots('under');
  for(const a of act){ if(a===P){ if(!(P.y<-4&&(G.phase==='door'||G.trans))) drawPlayer(); } else drawEnemy(a); }
  if(!P.dead&&G.phase==='fight'&&P.charge>=P.interval*1.3){ const a=P.look||0, bx=P.x+Math.cos(a)*13, by=P.y-2+Math.sin(a)*7, rr=5+Math.sin(G.time*14)*1.2; cx.fillStyle='rgba(255,226,110,.35)'; cx.beginPath(); cx.arc(bx,by,rr*2,0,TAU); cx.fill(); cx.fillStyle='#fff6c0'; cx.beginPath(); cx.arc(bx,by,rr*.6,0,TAU); cx.fill(); }
  if(G.pet&&!P.dead){ const q=G.pet; cx.fillStyle='rgba(30,40,30,.18)'; cx.beginPath(); cx.ellipse(q.x,q.y+22,8,3,0,0,TAU); cx.fill(); cx.save(); cx.translate(q.x,q.y); if(q.id==='golem'&&q.ch<1) cx.globalAlpha=.55; drawPetShape(cx,q.id,G.time); cx.restore(); }
  // Schutzkugeln
  const n=orbN(); if(n&&!P.dead){ cx.strokeStyle='rgba(255,255,255,.18)'; cx.lineWidth=2; cx.beginPath(); cx.arc(P.x,P.y,56,0,TAU); cx.stroke();
    const oc=S.fire?'#ff9a4d':S.ice?'#8fefff':S.bolt?'#ffe94a':'#a5f3ff';
    for(let i=0;i<n;i++){ const o=orbPos(i,n), cd=G.orbCd&&G.orbCd[i]>0; if(cd) cx.globalAlpha=.3; circ(o.x,o.y,9,oc,2.8); circ(o.x-3,o.y-3,2.6,'rgba(255,255,255,.85)',0); cx.globalAlpha=1; } }
  { const el=P.dead?[]:eorbList(); if(el.length){ cx.strokeStyle='rgba(255,255,255,.12)'; cx.lineWidth=2; cx.setLineDash([6,8]); cx.beginPath(); cx.arc(P.x,P.y,82,0,TAU); cx.stroke(); cx.setLineDash([]);
      for(let i=0;i<el.length;i++){ const a=G.eoA+i*TAU/el.length, x=P.x+Math.cos(a)*82, y=P.y+Math.sin(a)*82, k=el[i], c=k==='fire'?'#ff8a3d':k==='ice'?'#9fe4ff':'#ffe94a';
        cx.fillStyle=c+'55'; cx.beginPath(); cx.arc(x,y,17+Math.sin(G.time*10+i)*2,0,TAU); cx.fill(); circ(x,y,11,c,3); circ(x,y,5,k==='fire'?'#ffe066':'#ffffff',0); } } }
  drawArrows(); drawK11O(); drawK15O(); drawK16O(); drawK17O(); drawK18O(); drawK18A();
  for(const m of G.st){ if(m.t<0) continue; const p=clamp(m.t/m.dur,0,1), x=lerp(m.x+70,m.x,p), y=lerp(m.y-260,m.y,p);
    cx.lineCap='round'; cx.strokeStyle='rgba(255,120,20,.45)'; cx.lineWidth=15; cx.beginPath(); cx.moveTo(x+34,y-110); cx.lineTo(x,y); cx.stroke();
    cx.strokeStyle='rgba(255,245,200,.95)'; cx.lineWidth=5; cx.beginPath(); cx.moveTo(x+30,y-98); cx.lineTo(x,y); cx.stroke();
    cx.fillStyle='rgba(255,175,40,.4)'; cx.beginPath(); cx.arc(x,y,23,0,TAU); cx.fill();
    cx.save(); cx.translate(x,y); cx.rotate(G.time*8); cx.beginPath(); for(let k=0;k<10;k++){ const rr=k%2?7:16, a=k*Math.PI/5; cx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } cx.closePath(); cx.fillStyle='#ffd23a'; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke(); cx.restore(); }
  if(C.volcano&&!lite){ cx.beginPath(); for(let i=0;i<26;i++){ const x=((i*151.3+Math.sin(G.time*.7+i)*14)%RW+RW)%RW, y=RH-((i*83.7+G.time*(18+(i%6)*6))%RH), r=1+(i%3)*.6; cx.moveTo(x+r,y); cx.arc(x,y,r,0,TAU); } cx.fillStyle='rgba(255,170,70,.8)'; cx.fill(); }
  if(C.moor&&!lite){ cx.fillStyle='rgba(220,245,230,.07)'; cx.beginPath(); const cxm=G.cam?G.cam.x:0, cym=G.cam?G.cam.y:0; for(let i=0;i<12;i++){ const x=cxm-120+((i*173.3+G.time*(10+i%4*4))%(VW+240)), y=cym+((i*97.7)%VH), rx=70+(i%3)*25; cx.moveTo(x+rx,y); cx.ellipse(x,y,rx,rx*.3,0,0,TAU); } cx.fill(); }
  if(C.temple){ cx.save(); cx.globalCompositeOperation='lighter'; for(let i=0;i<4;i++){ const x0=((i*131+40)%RW)+Math.sin(G.time*.25+i*2)*24, w=46+(i%3)*22, a=.05+.025*Math.sin(G.time*.6+i); cx.fillStyle='rgba(255,226,140,'+a+')'; cx.beginPath(); cx.moveTo(x0,-20); cx.lineTo(x0+w,-20); cx.lineTo(x0+w-120,RH+20); cx.lineTo(x0-120,RH+20); cx.closePath(); cx.fill(); } cx.restore();
    if(!lite){ for(let i=0;i<14;i++){ const sp=16+(i%5)*5, x=((i*149.3+Math.sin(G.time*.9+i)*30)%RW+RW)%RW, y=((i*87.1+G.time*sp)%(RH+40)+RH+40)%(RH+40)-20, a=Math.sin(G.time*1.7+i*2)*1.2; cx.save(); cx.translate(x,y); cx.rotate(a); cx.fillStyle=i%3?'rgba(110,170,70,.85)':'rgba(220,180,70,.85)'; cx.beginPath(); cx.moveTo(-4,0); cx.quadraticCurveTo(0,-3,4,0); cx.quadraticCurveTo(0,3,-4,0); cx.fill(); cx.restore(); } } }
  if(C.twilight){ if(!lite){ for(let i=0;i<16;i++){ const x=((i*151.7+Math.sin(G.time*.5+i*1.3)*40)%RW+RW)%RW, y=((i*97.3+Math.cos(G.time*.4+i)*30)%RH+RH)%RH, tw=.5+.5*Math.sin(G.time*2.2+i*1.9); cx.fillStyle='rgba(210,255,140,'+(.12*tw)+')'; cx.beginPath(); cx.arc(x,y,7,0,TAU); cx.fill(); cx.fillStyle='rgba(235,255,170,'+(.5+.5*tw)+')'; cx.beginPath(); cx.arc(x,y,1.6,0,TAU); cx.fill(); }
      for(let i=0;i<10;i++){ const sp=14+(i%4)*5, x=((i*163.3+Math.sin(G.time*.8+i)*36)%RW+RW)%RW, y=((i*101.1+G.time*sp)%(RH+40)+RH+40)%(RH+40)-20, a=Math.sin(G.time*1.5+i*2)*1.3; cx.save(); cx.translate(x,y); cx.rotate(a); cx.fillStyle=['rgba(230,120,50,.85)','rgba(200,70,60,.85)','rgba(235,180,70,.85)'][i%3]; cx.beginPath(); cx.moveTo(-4,0); cx.quadraticCurveTo(0,-3,4,0); cx.quadraticCurveTo(0,3,-4,0); cx.fill(); cx.restore(); } }
    if(!G.vig||G.vig.w!==RW||G.vig.k!=='tw'){ const gr=cx.createRadialGradient(RW/2,RH*.55,RH*.3,RW/2,RH*.55,RH*.8); gr.addColorStop(0,'rgba(10,6,30,0)'); gr.addColorStop(1,'rgba(10,6,30,.42)'); G.vig={w:RW,g:gr,k:'tw'}; } cx.fillStyle=G.vig.g; cx.fillRect(0,0,RW,RH); }
  if(C.castle){ if(!lite){ for(let i=0;i<9;i++){ const sp=20+(i%4)*6, x=((i*163.3+Math.sin(G.time*.7+i)*40)%RW+RW)%RW, y=((i*101.1+G.time*sp)%(RH+40)+RH+40)%(RH+40)-20, a=Math.sin(G.time*1.4+i*2)*1.1; cx.save(); cx.translate(x,y); cx.rotate(a); cx.strokeStyle='rgba(20,20,30,.8)'; cx.lineWidth=1; cx.beginPath(); cx.moveTo(-7,0); cx.lineTo(6,0); cx.stroke(); cx.fillStyle='rgba(30,30,44,.85)'; cx.beginPath(); cx.moveTo(-5,0); cx.quadraticCurveTo(0,-3.5,6,0); cx.quadraticCurveTo(0,3.5,-5,0); cx.fill(); cx.restore(); } }
    if(!G.vig||G.vig.w!==RW||G.vig.k!=='rf'){ const gr=cx.createRadialGradient(RW/2,RH*.55,RH*.3,RW/2,RH*.55,RH*.8); gr.addColorStop(0,'rgba(8,8,18,0)'); gr.addColorStop(1,'rgba(8,8,18,.45)'); G.vig={w:RW,g:gr,k:'rf'}; } cx.fillStyle=G.vig.g; cx.fillRect(0,0,RW,RH); }
  if(C.library){ if(!lite){ for(let i=0;i<14;i++){ const sp=10+(i%4)*5, x=((i*149.3+Math.sin(G.time*.6+i)*30)%RW+RW)%RW, y=RH-((i*91.7+G.time*sp)%(RH+40))+20, tw=.5+.5*Math.sin(G.time*2.5+i*1.7); cx.fillStyle=i%3?'rgba(200,160,255,'+(.15*tw)+')':'rgba(255,210,120,'+(.15*tw)+')'; cx.beginPath(); cx.arc(x,y,6,0,TAU); cx.fill(); cx.fillStyle=i%3?'rgba(230,210,255,'+(.5+.5*tw)+')':'rgba(255,230,160,'+(.5+.5*tw)+')'; cx.beginPath(); cx.arc(x,y,1.5,0,TAU); cx.fill(); }
      for(let i=0;i<4;i++){ const sp=18+i*5, x=((i*211.3+Math.sin(G.time*.5+i)*50)%RW+RW)%RW, y=((i*157.1+G.time*sp)%(RH+60)+RH+60)%(RH+60)-30, a=Math.sin(G.time*1.2+i*2)*.9; cx.save(); cx.translate(x,y); cx.rotate(a); cx.scale(1,.6+.4*Math.sin(G.time*3+i)); cx.fillStyle='rgba(245,236,212,.8)'; cx.fillRect(-6,-8,12,16); cx.strokeStyle='rgba(60,40,40,.5)'; cx.lineWidth=1; cx.strokeRect(-6,-8,12,16); cx.restore(); } }
    if(!G.vig||G.vig.w!==RW||G.vig.k!=='lb'){ const gr=cx.createRadialGradient(RW/2,RH*.55,RH*.3,RW/2,RH*.55,RH*.8); gr.addColorStop(0,'rgba(12,6,24,0)'); gr.addColorStop(1,'rgba(12,6,24,.46)'); G.vig={w:RW,g:gr,k:'lb'}; } cx.fillStyle=G.vig.g; cx.fillRect(0,0,RW,RH); }
  if(C.sky){ if(!lite){ cx.fillStyle='rgba(255,255,255,.16)'; cx.beginPath(); for(let i=0;i<5;i++){ const sp=8+i*3, x=((i*233.3+G.time*sp)%(RW+300))-150, y=(i*173.7)%RH, rx=80+(i%3)*30; cx.moveTo(x+rx,y); cx.ellipse(x,y,rx,rx*.35,0,0,TAU); cx.moveTo(x+rx*.5+40,y-14); cx.ellipse(x+40,y-14,rx*.5,rx*.25,0,0,TAU); } cx.fill();
      for(let i=0;i<3;i++){ const x=((i*301.7+G.time*(26+i*6))%(RW+120))-60, y=40+i*90+Math.sin(G.time+i)*10, w=Math.sin(G.time*8+i*2)*3; cx.strokeStyle='rgba(40,50,70,.55)'; cx.lineWidth=1.6; cx.beginPath(); cx.moveTo(x-6,y-1-w); cx.quadraticCurveTo(x-2.5,y-3.5,x,y); cx.quadraticCurveTo(x+2.5,y-3.5,x+6,y-1-w); cx.stroke(); } }
    cx.save(); cx.globalCompositeOperation='lighter'; for(let b=0;b<3;b++){ const x=RW*.2+b*RW*.3+Math.sin(G.time*.3+b)*20, a=.035+.02*Math.sin(G.time*.7+b*2); cx.fillStyle='rgba(255,250,220,'+a+')'; cx.beginPath(); cx.moveTo(x,-20); cx.lineTo(x+50,-20); cx.lineTo(x-60,RH+20); cx.lineTo(x-110,RH+20); cx.closePath(); cx.fill(); } cx.restore(); }
  if(C.crystal&&!lite){ cx.beginPath(); for(let i=0;i<22;i++){ const x=((i*137.1+Math.sin(G.time*.6+i)*16)%RW+RW)%RW, y=RH-((i*91.7+G.time*(9+(i%5)*4))%RH), tw=.5+.5*Math.sin(G.time*3+i*1.7), r=.8+tw*1.4; cx.moveTo(x+r,y); cx.arc(x,y,r,0,TAU); } cx.fillStyle='rgba(225,200,255,.85)'; cx.fill(); }
  if(C.crystal){ if(!G.vig||G.vig.w!==RW){ const gr=cx.createRadialGradient(RW/2,RH*.55,RH*.32,RW/2,RH*.55,RH*.78); gr.addColorStop(0,'rgba(8,10,30,0)'); gr.addColorStop(1,'rgba(8,10,30,.42)'); G.vig={w:RW,g:gr}; } cx.fillStyle=G.vig.g; cx.fillRect(0,0,RW,RH); }
  if(C.storm&&!lite){ cx.strokeStyle='rgba(190,205,255,.45)'; cx.lineWidth=1.4; cx.beginPath(); for(let i=0;i<40;i++){ const sp=420+(i%5)*60, x=((i*97.3-G.time*sp*.25)%RW+RW)%RW, y=((i*53.1+G.time*sp)%RH+RH)%RH; cx.moveTo(x,y); cx.lineTo(x-4,y+14); } cx.stroke(); }
  if(C.frost&&!lite){ cx.beginPath(); for(let i=0;i<34;i++){ const sp=22+(i%7)*7, x=((i*137.5+G.time*(10+(i%5)*5)+Math.sin(G.time*.8+i)*12)%RW+RW)%RW, y=((i*71.3+G.time*sp)%RH+RH)%RH, r=1.2+(i%3)*.6; cx.moveTo(x+r,y); cx.arc(x,y,r,0,TAU); } cx.fillStyle='rgba(255,255,255,.85)'; cx.fill(); }
  drawDark();
  // Mörser-Samen
  for(const sh of G.mk) if(sh.sh&&sh.t>0){ const p=sh.t/sh.dur, x=lerp(sh.sh.x,sh.x,p), y=lerp(sh.sh.y,sh.y,p)-Math.sin(p*Math.PI)*110; circ(x,y,C.frost||C.crystal?8:7,sh.shc||(C.frost?'#9fd2f0':C.crystal?'#d9a8ff':'#8a5a3a'),2.5); circ(x-2,y-2,2,'#fff',0); }
  // Gegnergeschosse
  let hasD=false; for(const b of G.bl) if(b.disc){ hasD=true; const ex=b.sx+b.ca*b.L, ey=b.sy+b.sa*b.L, rr=b.r;
    if(b.tt<b.T){ const p=b.tt/b.T; cx.strokeStyle='rgba(143,244,255,'+(.35+.4*p)+')'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(ex,ey-rr*.6); cx.lineTo(ex+rr*.9,ey); cx.lineTo(ex,ey+rr*.6); cx.lineTo(ex-rr*.9,ey); cx.closePath(); cx.stroke(); }
    cx.fillStyle='rgba(10,20,30,.28)'; cx.beginPath(); cx.ellipse(b.x,b.y+5,rr*1.2,rr*.42,0,0,TAU); cx.fill();
    const tl=Math.min(22,(b.ret&&b.tt>b.T?0:1)*Math.hypot(b.x-b.sx,b.y-b.sy)); if(tl>3){ cx.strokeStyle=b.big?'rgba(226,178,255,.35)':'rgba(143,244,255,.35)'; cx.lineWidth=rr*1.1; cx.beginPath(); cx.moveTo(b.x-b.ca*tl,b.y-b.sa*tl); cx.lineTo(b.x,b.y); cx.stroke(); }
    cx.save(); cx.translate(b.x,b.y); cx.scale(1,.56); cx.beginPath(); for(let k=0;k<6;k++){ const a=b.spin+k*Math.PI/3; cx.lineTo(Math.cos(a)*rr*1.3,Math.sin(a)*rr*1.3); } cx.closePath(); cx.fillStyle=b.big?'#d9a8ff':'#8ff4ff'; cx.fill(); cx.lineWidth=3.2; cx.strokeStyle=OUT; cx.stroke();
    cx.beginPath(); for(let k=0;k<6;k++){ const a=b.spin+k*Math.PI/3; cx.lineTo(Math.cos(a)*rr*.65,Math.sin(a)*rr*.65); } cx.closePath(); cx.fillStyle=b.big?'#f4e4ff':'#e6fdff'; cx.fill();
    cx.strokeStyle='rgba(40,60,90,.45)'; cx.lineWidth=1.6; cx.beginPath(); for(let k=0;k<3;k++){ const a=b.spin+k*Math.PI/3; cx.moveTo(Math.cos(a)*rr*1.25,Math.sin(a)*rr*1.25); cx.lineTo(-Math.cos(a)*rr*1.25,-Math.sin(a)*rr*1.25); } cx.stroke(); cx.restore(); }
  if(G.bm) for(const b of G.bm){ if(b.t<b.warn) continue; const q=b.t-b.warn, f=Math.min(1,q/.08)*Math.min(1,(b.dur-q)/.12), fl=1+.08*Math.sin(G.time*40); cx.save(); cx.translate(b.x,b.y); cx.rotate(b.a); cx.lineCap='round';
    for(const [w,c] of [[b.w*2.4*fl,'rgba(255,90,30,'+(.25*f)+')'],[b.w*1.4*fl,'rgba(70,15,5,'+(.6*f)+')'],[b.w*fl,'rgba(255,100,30,'+(.95*f)+')'],[b.w*.55,'rgba(255,225,90,'+f+')'],[b.w*.22,'rgba(255,255,240,'+f+')']]){ cx.strokeStyle=c; cx.lineWidth=w; cx.beginPath(); cx.moveTo(0,0); cx.lineTo(b.len,0); cx.stroke(); }
    cx.fillStyle='rgba(255,250,220,'+f+')'; cx.beginPath(); cx.arc(0,0,b.w*.75,0,TAU); cx.fill(); if(b.len<880){ cx.fillStyle='rgba(255,230,140,'+(.7*f)+')'; cx.beginPath(); cx.arc(b.len,0,b.w*.9*fl,0,TAU); cx.fill(); } cx.lineCap='round'; cx.restore(); }
  for(const b of G.bl) if(b.wisp||b.moon){ cx.fillStyle=b.wisp?'rgba(150,225,255,.42)':'rgba(190,170,255,.42)'; cx.beginPath(); cx.arc(b.x,b.y,b.r*2,0,TAU); cx.fill(); }
  for(const b of G.bl) if(b.page||b.ink||b.wind){ cx.fillStyle=b.page?(b.hd?'rgba(255,240,200,.55)':'rgba(255,236,190,.38)'):b.ink?'rgba(50,60,150,.45)':'rgba(230,245,255,.5)'; cx.beginPath(); cx.arc(b.x,b.y,b.r*(b.hd&&b.hd.a>b.hd.t?2.3:1.9),0,TAU); cx.fill(); }
  for(const b of G.bl) if(b.ghost){ cx.fillStyle='rgba(190,235,250,.4)'; cx.beginPath(); cx.arc(b.x,b.y,b.r*2,0,TAU); cx.fill(); }
  for(const b of G.bl) if(b.bolt){ const v=Math.hypot(b.vx,b.vy)||1; cx.strokeStyle='rgba(255,230,200,.7)'; cx.lineWidth=b.r*.9; cx.lineCap='round'; cx.beginPath(); cx.moveTo(b.x-b.vx/v*26,b.y-b.vy/v*26); cx.lineTo(b.x,b.y); cx.stroke(); }
  for(const b of G.bl) if(b.sun){ cx.fillStyle='rgba(255,210,80,.38)'; cx.beginPath(); cx.arc(b.x,b.y,b.r*1.9,0,TAU); cx.fill(); }
  for(const b of G.bl) if(b.rose||b.leaf||b.lila||b.gold){ cx.fillStyle=b.rose?'rgba(255,90,150,.34)':b.leaf?'rgba(140,220,90,.38)':b.lila?'rgba(200,150,255,.38)':'rgba(255,210,110,.38)'; cx.beginPath(); cx.arc(b.x,b.y,b.r*1.9,0,TAU); cx.fill(); }
  for(const b of G.bl) if(b.fire){ cx.fillStyle='rgba(255,120,40,.35)'; cx.beginPath(); cx.arc(b.x,b.y,b.r*1.8,0,TAU); cx.fill(); }
  if(G.bl.length){ cx.beginPath(); for(const b of G.bl){ if(b.disc) continue; cx.moveTo(b.x+b.r+1,b.y); cx.arc(b.x,b.y,b.r+1,0,TAU); } if(sickleBusy()>5){ cx.lineWidth=6.4; cx.strokeStyle='rgba(255,255,255,.9)'; cx.stroke(); } cx.fillStyle='#ff4f9a'; cx.fill(); cx.lineWidth=2.8; cx.strokeStyle=OUT; cx.stroke();
    cx.beginPath(); for(const b of G.bl){ if(b.disc) continue; const r=b.r*.42; cx.moveTo(b.x-1.5+r,b.y-1.5); cx.arc(b.x-1.5,b.y-1.5,r,0,TAU); } cx.fillStyle='#ffe0ef'; cx.fill(); }
  drawParticles();
  for(const b of G.bo){ const a=1-b.t/b.life; cx.globalAlpha=a; cx.lineCap='round'; cx.lineJoin='round';
    for(const [w,c] of [[6,'#ffe94a'],[2.2,'#fff']]){ cx.strokeStyle=c; cx.lineWidth=w; cx.beginPath(); cx.moveTo(b.pts[0][0],b.pts[0][1]);
      for(let i=1;i<b.pts.length;i++){ const [x0,y0]=b.pts[i-1],[x1,y1]=b.pts[i]; for(let k=1;k<=4;k++){ const q=k/4; cx.lineTo(lerp(x0,x1,q)+(k<4?rand(-8,8):0),lerp(y0,y1,q)+(k<4?rand(-8,8):0)); } } cx.stroke(); }
    cx.globalAlpha=1; }
  if(G.exp) drawFog(); if(G.ante) drawAnte(); drawTexts();
  cx.restore();
  // Bildschirmebene
  cx.setTransform(DPR,0,0,DPR,0,0); if(G.exp) drawMinimap();
  if(G.fin&&G.fin.t<.35){ cx.fillStyle='rgba(255,250,230,'+(.55*(1-G.fin.t/.35))+')'; cx.fillRect(0,0,cv.width,cv.height); }
  drawSay(X0,Y0); drawCurse();
  if(G.banner){ const b=G.banner, q=b.t/b.life, sc=q<.12?lerp(.4,1,q/.12)*(q<.08?1.15:1):1, al=q>.75?1-(q-.75)/.25:1;
    cx.globalAlpha=al; cx.save(); cx.translate(W/2,oy+VH*scale*.3); cx.scale(sc,sc); cx.textAlign='center'; cx.textBaseline='middle'; cx.lineJoin='round';
    cx.font='700 40px Fredoka, ui-rounded, sans-serif'; cx.lineWidth=11; cx.strokeStyle=OUT; cx.strokeText(b.text,0,0); cx.fillStyle='#fff'; cx.fillText(b.text,0,0);
    if(b.sub){ cx.font='600 19px Fredoka, ui-rounded, sans-serif'; cx.lineWidth=6; cx.strokeText(b.sub,0,36); cx.fillStyle='#ffd23f'; cx.fillText(b.sub,0,36); }
    cx.restore(); cx.globalAlpha=1; }
  if(G.intro){ const t=G.intro.t, k=t<.4?t/.4:t>2.4?Math.max(0,1-(t-2.4)/.5):1, e=k*k*(3-2*k), h=VH*scale*.055*e; cx.fillStyle='#0b0710'; cx.fillRect(0,oy-2,W,h+2); cx.fillRect(0,oy+VH*scale-h,W,h+2); }
  drawChestFly();
  if(G.cb&&state==='play'&&!META.clean){ const c=G.cb, q=c.t/1.3, sc=q<.1?lerp(1.6,1,q/.1):1, al=q>.7?1-(q-.7)/.3:1, n=c.n, lab=n>=10?'Wahnsinn!':n>=5?'Super-Combo':'Combo';
    cx.globalAlpha=al; cx.save(); cx.translate(W/2,oy+VH*scale*.12); cx.scale(sc,sc); cx.rotate(-.04); cx.textAlign='center'; cx.textBaseline='middle'; cx.lineJoin='round';
    cx.font='700 '+Math.min(36,22+n*1.4)+'px Fredoka, ui-rounded, sans-serif'; cx.lineWidth=8; cx.strokeStyle=OUT; const tx=lab+' ×'+n; cx.strokeText(tx,0,0); cx.fillStyle=n>=10?'#ff7ad9':n>=5?'#ffd23f':'#fff'; cx.fillText(tx,0,0); cx.restore(); cx.globalAlpha=1; }
  if(G.hurtFx>0){ const gr=cx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.75); gr.addColorStop(0,'rgba(255,30,30,0)'); gr.addColorStop(1,'rgba(255,30,30,'+(.45*G.hurtFx)+')'); cx.fillStyle=gr; cx.fillRect(0,0,W,H); }
  if(state==='play'&&!G.trans){
    let bx=joyX, by=joyY, kx=joyX, ky=joyY, al=.4;
    if(inp.active){ bx=inp.ox; by=inp.oy; const dx=inp.x-inp.ox, dy=inp.y-inp.oy, d=Math.hypot(dx,dy), k=d>JR?JR/d:1; kx=bx+dx*k; ky=by+dy*k; al=.9; }
    if(inp.active||(joyMode!=='float'&&!(isPC&&kbMode))){ cx.globalAlpha=al; cx.fillStyle='rgba(255,255,255,.14)'; cx.strokeStyle='rgba(255,255,255,.55)'; cx.lineWidth=3; cx.beginPath(); cx.arc(bx,by,JR,0,TAU); cx.fill(); cx.stroke();
      cx.fillStyle='rgba(255,255,255,.78)'; cx.strokeStyle=OUT; cx.beginPath(); cx.arc(kx,ky,JK,0,TAU); cx.fill(); cx.stroke(); cx.globalAlpha=1; } }
  if(G.trans){ const q=clamp(G.trans.t/.32,0,1), R=Math.hypot(W,H), r=G.trans.out?lerp(R,0,q*q):lerp(0,R,q*(2-q));
    const px=ox+(P.x-G.cam.x)*scale, py=oy+(P.y-G.cam.y)*scale; cx.fillStyle='#1d2233'; cx.beginPath(); cx.rect(0,0,W,H); cx.arc(px,py,Math.max(0,r),0,TAU,true); cx.fill(); }
}

function drawAltars(){ for(const a of G.altars){ const t=G.time+a.x*.01, x=a.x, y=a.y;
    cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(x,y+8,30,11,0,0,TAU); cx.fill();
    cx.fillStyle='#7f8a7c'; cx.strokeStyle=OUT; cx.lineWidth=3; cx.beginPath(); cx.ellipse(x,y+4,26,10,0,0,TAU); cx.fill(); cx.stroke();
    const col=a.st===2?'#7fe06a':a.st===1?'#ff6a5a':'#b48cff';
    cx.fillStyle=col+'44'; cx.beginPath(); cx.arc(x,y-14,22+Math.sin(t*4)*3,0,TAU); cx.fill();
    cx.beginPath(); cx.moveTo(x,y-34+Math.sin(t*2)*2); cx.lineTo(x+9,y-14); cx.lineTo(x,y+2); cx.lineTo(x-9,y-14); cx.closePath(); cx.fillStyle=col; cx.fill(); cx.lineWidth=2.5; cx.stroke();
    if(a.st===1){ cx.strokeStyle='rgba(255,106,90,'+(.4+.3*Math.sin(t*10))+')'; cx.lineWidth=3; cx.beginPath(); cx.arc(x,y,200,0,TAU); cx.stroke(); }
    if(a.st===0){ cx.fillStyle='#fff'; cx.font='700 16px Fredoka,sans-serif'; cx.textAlign='center'; cx.fillText('!',x,y-40+Math.sin(t*5)*2); } } }
function drawFog(){ const F=G.fog; if(!F) return; const c0=Math.max(0,Math.floor(G.cam.x/T)-1), c1=Math.min(COLS-1,Math.ceil((G.cam.x+VW)/T)+1), r0=Math.max(0,Math.floor(G.cam.y/T)-2), r1=Math.min(ROWS-1,Math.ceil((G.cam.y+VH)/T)+1);
  cx.fillStyle='rgba(18,26,22,.93)'; cx.beginPath(); const half=[];
  for(let r=r0;r<=r1;r++) for(let c=c0;c<=c1;c++){ const v=F[c+r*COLS]; if(v===2) continue; if(v===1) half.push(c,r); else cx.rect(c*T-.5,r*T-.5,T+1,T+1); }
  cx.fill(); cx.fillStyle='rgba(18,26,22,.5)'; cx.beginPath(); for(let i=0;i<half.length;i+=2) cx.rect(half[i]*T-.5,half[i+1]*T-.5,T+1,T+1); cx.fill(); }
function drawMinimap(){ const k=3, w=COLS*k, h=ROWS*k, x0=ox+VW*scale-w-6, y0=oy+4; cx.globalAlpha=.85; cx.fillStyle='rgba(10,16,14,.75)'; cx.fillRect(x0-3,y0-3,w+6,h+6);
  for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(!G.fog[c+r*COLS]) continue; const v=grid[r][c]; cx.fillStyle=v===0?'#8fa88a':v===2?'#3d5a4a':'#3a4436'; cx.fillRect(x0+c*k,y0+r*k,k,k); }
  for(const a of G.altars){ if(!G.fog[Math.floor(a.x/T)+Math.floor(a.y/T)*COLS]) continue; cx.fillStyle=a.st===2?'#7fe06a':a.st===1?'#ff6a5a':'#d8b0ff'; cx.fillRect(x0+a.x/T*k-3,y0+a.y/T*k-3,6,6); }
  cx.fillStyle='#ffd23f'; cx.fillRect(x0+P.x/T*k-2,y0+P.y/T*k-2,4,4); cx.globalAlpha=1;
  if(G.wild){ wildMini(x0,y0,k,w,h); return; }
  const left=G.altars.filter(a=>a.st<2).length; cx.font='700 12px Fredoka,sans-serif'; cx.textAlign='right'; cx.lineWidth=3; cx.strokeStyle=OUT; const tx=left?'Altäre: '+(G.altars.length-left)+'/'+G.altars.length:'Tor offen!'; cx.strokeText(tx,x0+w,y0+h+16); cx.fillStyle='#fff'; cx.fillText(tx,x0+w,y0+h+16); }
function expLogic(dt){ if(!G.exp||G.phase!=='fight') return;
  const pc=Math.floor(P.x/T), pr=Math.floor(P.y/T); for(let r=pr-6;r<=pr+6;r++) for(let c=pc-6;c<=pc+6;c++){ if(c<0||r<0||c>=COLS||r>=ROWS) continue; const d=Math.hypot(c-pc,r-pr); const i=c+r*COLS; if(d<4.6) G.fog[i]=2; else if(d<6&&!G.fog[i]) G.fog[i]=1; }
  if(!G.evt){ for(const a of G.altars){ if(a.st===0&&Math.hypot(P.x-a.x,P.y-a.y)<44){ a.st=1; G.evt={a,w:2+Math.min(2,G.room)}; banner('Altar erwacht',''); sfx('bell',{vol:.6,rate:.8}); tone(160,.6,'sawtooth',.06,80); expWave(a); break; } } }
  else { const al=G.en.filter(e=>e.evt&&!e.dead).length;
    if(al<=1&&G.evt.w>0&&!G.en.some(e=>e.evt&&e.spawnT>0)) expWave(G.evt.a);
    else if(al===0&&G.evt.w<=0){ const a=G.evt.a; a.st=2; G.evt=null; ring(a.x,a.y,10,140,'#7fe06a',.6,8); burst(a.x,a.y,['#7fe06a','#fff'],24,260); sfx('clear',{vol:.6}); heal(P.maxHp*.12);
      if(G.altars.every(q=>q.st===2)){ for(const e of G.en) if(!e.dead){ burst(e.x,e.y,['#2a3a30','#fff'],8,140); } G.en=[]; banner('Alle Altäre gereinigt!','Das Tor ist offen'); }
      else { G.altPick=true; setTimeout(()=>{ if(state==='play') openPick(false); },700); } } } }
function expWave(a){ G.evt.w--; const pool=chap().exPool, n=4+G.room+(G.hard?2:0);
  for(let k=0;k<n;k++){ const an=k/n*TAU+rand(-.3,.3), d=rand(150,230), f=freeNear(a.x+Math.cos(an)*d,a.y+Math.sin(an)*d); if(Math.hypot(f.x-P.x,f.y-P.y)<110) continue;
    const e=mkEnemy(pick(pool),f.x,f.y,k); e.evt=true; e.sleep=false; e.spawnT=1.1+k*.06; e.waveE=true; G.en.push(e); } tone(180,.4,'sawtooth',.04,90); }
