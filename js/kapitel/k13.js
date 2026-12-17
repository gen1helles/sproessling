'use strict';
// Kapitel 13 Arkane Bibliothek + Umwelt K13/K14 (Portale, Wind, Wirbel): Gegnerverhalten + Zeichnungen
/* ---------- K13/K14: Portale, Wind, Haltegeschosse, Wirbelstürme, Portaltore ---------- */
let PORTS=[], WIND=[], WG=null;
const PCOL=k=>k%2?['#7ff0e0','#c8fff6','#fff']:['#c89cff','#f0e0ff','#fff'];
function envInit(R){ PORTS=[]; const A=R.pa||[], Z=R.pz||[]; for(let k=0;k<Math.min(A.length,Z.length);k++){ const a={x:A[k].x,y:A[k].y,k,fl:0}, b={x:Z[k].x,y:Z[k].y,k,fl:0}; a.o=b; b.o=a; PORTS.push(a,b); }
  WIND=R.wind||[]; WG=null; if(WIND.length){ WG=new Int8Array(COLS*ROWS); for(const w of WIND) WG[w.c+w.r*COLS]=w.d; }
  P.ptIn=null; P.ptCd=0; G.tn=[]; G.gt=[]; G.gust=null; G.pass=null; }
function windAt(x,y){ if(!WG) return 0; const c=Math.floor(x/T), r=Math.floor(y/T); if(c<0||r<0||c>=COLS||r>=ROWS) return 0; return WG[c+r*COLS]; }
function envPlayer(dt){ if(P.dead) return;
  if(PORTS.length){ if(P.ptCd>0) P.ptCd-=dt;
    if(P.ptIn){ if(Math.hypot(P.x-P.ptIn.x,P.y-P.ptIn.y)>26) P.ptIn=null; }
    else if(P.ptCd<=0) for(const p of PORTS){ if(Math.hypot(P.x-p.x,P.y-(p.y+4))<15){ const q=p.o; burst(P.x,P.y,PCOL(p.k),10,180); P.x=q.x; P.y=q.y+4; P.ptIn=q; P.ptCd=.3; p.fl=q.fl=.45; burst(q.x,q.y,PCOL(q.k),14,220); ring(q.x,q.y,6,34,PCOL(q.k)[0],.3,4); sfx('dash',{vol:.35,rate:1.7,min:.05}); tone(880,.12,'sine',.03,1320); if(!G.h13p){ G.h13p=1; } break; } } }
  let wx=0, wy=0; if(WG){ const w=windAt(P.x,P.y+6); if(w) wx+=w*92; }
  if(G.gust&&G.phase==='fight'){ wx+=G.gust.dx*G.gust.f; wy+=(G.gust.dy||0)*G.gust.f; }
  if(wx||wy) moveCircle(P,wx*dt,wy*dt,playerSolid); }
function portShot(a){ if(a.ptN){ if(Math.hypot(a.x-a.ptN.x,a.y-a.ptN.y)>22) a.ptN=null; else return; }
  for(const p of PORTS) if(Math.abs(a.x-p.x)<13&&Math.abs(a.y-p.y)<13){ a.x=p.o.x+(a.x-p.x); a.y=p.o.y+(a.y-p.y); a.ptN=p.o; p.fl=Math.max(p.fl,.2); p.o.fl=Math.max(p.o.fl,.25); a.life=Math.max(a.life,.7); return; } }
function bulX(b,dt){ if(b.hd){ const h=b.hd; h.a=(h.a||0)+dt;
    if(h.a<h.t){ const k=Math.exp(-dt*4.2); b.vx*=k; b.vy*=k; }
    else if(h.a<h.t+h.w){ b.vx*=.75; b.vy*=.75; }
    else { const a=Math.atan2(P.y-b.y,P.x-b.x); b.vx=Math.cos(a)*h.sp; b.vy=Math.sin(a)*h.sp; b.hd=null; part({x:b.x,y:b.y,k:'ring',r:2,R:12,col:'#fff2c8',life:.18,lw:2}); } }
  if(WG){ const w=windAt(b.x,b.y); if(w) b.vx+=w*85*dt; }
  if(G.gust&&G.phase==='fight') b.vx+=G.gust.dx*G.gust.f*.7*dt; }
function updEnv(dt){ for(const p of PORTS) if(p.fl>0) p.fl-=dt;
  if(G.tn&&G.tn.length){ for(let i=G.tn.length-1;i>=0;i--){ const z=G.tn[i]; z.t+=dt; if(z.t>z.life||G.phase!=='fight'){ G.tn.splice(i,1); burst(z.x,z.y-14,['#e8f4ff','#fff','#b8d4ec'],10,170); continue; }
      const a=Math.atan2(P.y-z.y,P.x-z.x); z.vx+=(Math.cos(a)*z.sp-z.vx)*Math.min(1,dt*1.1); z.vy+=(Math.sin(a)*z.sp-z.vy)*Math.min(1,dt*1.1); z.x=clamp(z.x+z.vx*dt,22,RW-22); z.y=clamp(z.y+z.vy*dt,22,RH-22);
      if(z.t>.7&&!P.dead&&Math.hypot(P.x-z.x,P.y-z.y)<z.r+P.hr) { HSRC='tornado'; hurt(z.dmg); };
      if(!lite&&Math.random()<dt*14) part({x:z.x+rand(-14,14),y:z.y-rand(0,40),vx:rand(-60,60),vy:rand(-30,0),r:rand(2,4),col:'rgba(235,245,255,.85)',life:.4,drag:2}); } }
  if(G.gust){ G.gust.t-=dt; if(G.gust.t<=0||G.phase!=='fight') G.gust=null; }
  if(G.pass){ G.pass.t+=dt; if(G.pass.t>.6) G.pass=null; }
  if(G.gt&&G.gt.length){ for(let i=G.gt.length-1;i>=0;i--){ const q=G.gt[i]; q.t+=dt; if(G.phase!=='fight'){ G.gt.splice(i,1); continue; } if(q.t<q.warn) continue; q.cd-=dt;
      if(q.cd<=0&&q.k<q.n){ q.k++; q.cd=.2; const a=Math.atan2(P.y-q.y,P.x-q.x); bullet(q.x,q.y,a,195,q.dmg,8); G.bl[G.bl.length-1].page=true; if(G.time-(q.snd||0)>.15){ q.snd=G.time; tone(900,.05,'square',.015,600); } }
      if(q.k>=q.n&&q.cd<-.45) G.gt.splice(i,1); } } }
function drawEnv(){ const t=G.time;
  for(const p of PORTS){ const c=PCOL(p.k), f=Math.max(0,p.fl||0)/.45;
    cx.save(); cx.translate(p.x,p.y+4); cx.scale(1,.55); cx.fillStyle=p.k%2?'rgba(20,70,70,.55)':'rgba(40,20,70,.55)'; cx.beginPath(); cx.arc(0,0,17,0,TAU); cx.fill();
    cx.lineWidth=3; cx.strokeStyle=OUT; cx.beginPath(); cx.arc(0,0,18.5,0,TAU); cx.stroke();
    for(let k=0;k<3;k++){ cx.strokeStyle=k===1?c[1]:c[0]; cx.lineWidth=2.6-k*.5; cx.beginPath(); cx.arc(0,0,15-k*4.5,t*(3+k)+k*2,t*(3+k)+k*2+4.2); cx.stroke(); }
    if(f>0){ cx.fillStyle='rgba(255,255,255,'+(.55*f)+')'; cx.beginPath(); cx.arc(0,0,18+8*(1-f),0,TAU); cx.fill(); }
    cx.restore(); if(!lite&&Math.random()<.08) part({x:p.x+rand(-10,10),y:p.y+2,vx:rand(-6,6),vy:rand(-40,-20),r:rand(1.5,2.5),col:c[0],life:.6,drag:1}); }
  if(WIND.length){ cx.lineCap='round'; for(const w of WIND){ const x0=w.c*T, y0=w.r*T; for(let k=0;k<2;k++){ const ph=((t*1.6+k*.5+w.c*.13+w.r*.37)%1), x=w.d>0?x0+ph*T:x0+T-ph*T, y=y0+10+k*18+Math.sin(t*3+w.c+k)*3, a=Math.sin(ph*Math.PI);
        cx.strokeStyle='rgba(255,255,255,'+(.55*a)+')'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(x-w.d*12,y); cx.lineTo(x,y); cx.stroke(); } } }
  if(G.gust&&!G.gust.tilt){ const g=G.gust, a=Math.min(1,g.t*2); cx.strokeStyle='rgba(255,255,255,'+(.45*a)+')'; cx.lineWidth=2.2; cx.lineCap='round'; cx.beginPath(); for(let i=0;i<18;i++){ const y=(i*53.7)%RH, ph=((t*1.8*(1+i%3*.3)+i*.37)%1), x=g.dx>0?ph*(RW+80)-40:RW+40-ph*(RW+80); cx.moveTo(x,y); cx.lineTo(x-g.dx*30,y); } cx.stroke(); }
  if(G.gt) for(const q of G.gt){ const w=Math.min(1,Math.max(0,q.t)/q.warn), sh=q.k>=q.n?Math.max(0,1+q.cd/.45):1; if(q.t<0) continue; cx.save(); cx.translate(q.x,q.y); cx.globalAlpha=sh; const R=8+14*w;
    cx.fillStyle='rgba(40,20,70,.6)'; cx.beginPath(); cx.arc(0,0,R,0,TAU); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke(); cx.strokeStyle='#c89cff'; cx.lineWidth=2.4; cx.beginPath(); cx.arc(0,0,R-4,t*6,t*6+4); cx.stroke(); cx.strokeStyle='#fff'; cx.lineWidth=1.6; cx.beginPath(); cx.arc(0,0,R*.5,-t*8,-t*8+3.5); cx.stroke();
    if(q.t<q.warn){ const a=Math.atan2(P.y-q.y,P.x-q.x); cx.strokeStyle='rgba(255,60,60,'+(.35+.35*Math.sin(t*20))+')'; cx.lineWidth=2; cx.setLineDash([6,6]); cx.beginPath(); cx.moveTo(Math.cos(a)*R,Math.sin(a)*R); cx.lineTo(Math.cos(a)*(R+60),Math.sin(a)*(R+60)); cx.stroke(); cx.setLineDash([]); }
    cx.restore(); }
  if(G.tn) for(const z of G.tn){ const s=Math.min(1,z.t/.7), fade=Math.min(1,(z.life-z.t)*2); cx.save(); cx.translate(z.x,z.y); cx.globalAlpha=fade;
    cx.fillStyle='rgba(40,60,90,.22)'; cx.beginPath(); cx.ellipse(0,4,z.r*1.2,z.r*.45,0,0,TAU); cx.fill();
    if(z.t<.7){ cx.strokeStyle='rgba(255,60,60,'+(.5+.4*Math.sin(t*20))+')'; cx.lineWidth=2.5; cx.beginPath(); cx.ellipse(0,4,z.r+4,(z.r+4)*.45,0,0,TAU); cx.stroke(); }
    for(let k=0;k<6;k++){ const yy=-k*9*s, rr=(7+k*4.2)*s, ph=t*9+k*.9; cx.strokeStyle=k%2?'rgba(255,255,255,.9)':'rgba(190,215,240,.95)'; cx.lineWidth=3.2; cx.beginPath(); cx.ellipse(Math.sin(ph*.5+k)*3,yy,rr,rr*.32,0,ph%TAU,ph%TAU+4.4); cx.stroke(); }
    cx.restore(); }
  if(G.pass){ const p=G.pass.t/.6, x=G.pass.d>0?-120+p*(RW+240):RW+120-p*(RW+240); cx.save(); cx.translate(x,G.pass.y); cx.scale(G.pass.d,1); cx.globalAlpha=.55*(1-Math.abs(p-.5)*1.2); cx.fillStyle='#1a2a44';
    cx.beginPath(); cx.moveTo(70,0); cx.quadraticCurveTo(40,-16,0,-10); cx.lineTo(-30,-60); cx.lineTo(-45,-8); cx.lineTo(-110,-4); cx.lineTo(-45,6); cx.lineTo(-30,58); cx.lineTo(0,10); cx.quadraticCurveTo(40,16,70,0); cx.fill(); cx.restore(); }
  for(const e of G.en){ if(e.dead||e.spawnT>0) continue;
    if(e.type==='harpy'&&e.st==='aim'||e.type==='griffin'&&e.st==='aim'){ const l=e.ln||400, w=e.r*1.5; cx.save(); cx.translate(e.x,e.y); cx.rotate(e.da); cx.fillStyle='rgba(255,50,50,.15)'; cx.fillRect(0,-w/2,l,w); cx.strokeStyle='rgba(230,40,60,'+(.5+.4*Math.sin(t*22))+')'; cx.lineWidth=2.2; cx.strokeRect(0,-w/2,l,w); cx.restore(); }
    if(e.type==='drake'&&e.st==='breathW'){ const R=235; cx.save(); cx.translate(e.x,e.y-12); cx.fillStyle='rgba(255,120,40,'+(.1+.12*(1-e.t/.6))+')'; cx.beginPath(); cx.moveTo(0,0); cx.arc(0,0,R,e.da-.34,e.da+.34); cx.closePath(); cx.fill(); cx.strokeStyle='rgba(255,70,40,'+(.45+.35*Math.sin(t*22))+')'; cx.lineWidth=2; cx.stroke(); cx.restore(); }
    if(e.type==='boss14'&&e.st==='breathW'){ const R=420; cx.save(); cx.translate(e.x,e.y-20); cx.fillStyle='rgba(255,120,40,.1)'; cx.beginPath(); cx.moveTo(0,0); const a0=e.da-1*e.sw, a1=e.da+1*e.sw; cx.arc(0,0,R,Math.min(a0,a1),Math.max(a0,a1)); cx.closePath(); cx.fill(); cx.strokeStyle='rgba(255,70,40,'+(.4+.35*Math.sin(t*22))+')'; cx.lineWidth=2; cx.stroke();
      cx.strokeStyle='rgba(255,220,120,.8)'; cx.lineWidth=3; cx.beginPath(); cx.arc(0,0,R*.55,Math.min(a0,a1),Math.max(a0,a1)); cx.stroke(); const ae=a1, xe=Math.cos(ae)*R*.55, ye=Math.sin(ae)*R*.55; cx.fillStyle='rgba(255,220,120,.9)'; cx.beginPath(); cx.moveTo(xe+Math.cos(ae+e.sw*1.57)*10,ye+Math.sin(ae+e.sw*1.57)*10); cx.lineTo(xe+Math.cos(ae)*7,ye+Math.sin(ae)*7); cx.lineTo(xe-Math.cos(ae)*7,ye-Math.sin(ae)*7); cx.fill(); cx.restore(); }
    if(e.type==='jelly'&&e.st==='inhale'){ cx.save(); cx.translate(e.x,e.y-12); cx.strokeStyle='rgba(230,245,255,.55)'; cx.lineWidth=2; for(let k=0;k<3;k++){ const r0=(1-((t*1.4+k/3)%1))*300; cx.globalAlpha=Math.min(1,r0/120)*.8; cx.beginPath(); cx.arc(0,0,r0,0,TAU); cx.stroke(); } cx.restore(); }
  } }

Object.assign(BH,{
  tome(e,dt){ e.t-=dt; e.fly=true; const d=dist(e,P)||1, sp=ED.tome.spd, sr=G.sr!=null?G.sr:G.room; e.face=P.x<e.x?-1:1;
    if(shotSolid(e.x,e.y-12)){ const f=freeNear(e.x,e.y); e.vx=(f.x-e.x)*3; e.vy=(f.y-e.y)*3; if(e.st==='open') e.t=Math.max(e.t,.15); return; }
    if(e.st==='open'){ e.vx*=.85; e.vy*=.85; if(e.t<=0){ const n=sr>=12?7:5, a0=Math.atan2(P.y-e.y,P.x-e.x); for(let k=0;k<n;k++){ bullet(e.x,e.y-12,a0+(k-(n-1)/2)*.34,210,e.dmg*.7,7); const b=G.bl[G.bl.length-1]; b.page=true; b.hd={t:.6,w:.3+Math.abs(k-(n-1)/2)*.08,sp:205}; } e.sq=1; sfx('dash',{vol:.25,rate:1.9,min:.05}); tone(700,.1,'triangle',.025,1000);
        if(e.k>0){ e.k--; e.t=.55; } else { e.st='move'; e.t=rand(2.1,2.7); } } return; }
    const ux=(P.x-e.x)/d, uy=(P.y-e.y)/d; if(!e.side) e.side=Math.random()<.5?-1:1; if(Math.random()<dt*.35) e.side*=-1; const k=d<190?-.9:d>290?.7:0, tx=(-uy*e.side*.7+ux*k)*sp, ty=(ux*e.side*.7+uy*k)*sp+Math.sin(G.time*2+e.id)*20; e.vx+=(tx-e.vx)*Math.min(1,dt*4); e.vy+=(ty-e.vy)*Math.min(1,dt*4);
    if(e.t<=0){ if(d<520){ e.st='open'; e.t=.6; e.k=sr>=18?1:0; tone(420,.25,'sine',.03,640); } else e.t=.4; } },
  inkling(e,dt){ e.t-=dt; const sr=G.sr!=null?G.sr:G.room, d=dist(e,P)||1;
    if(e.st==='sink'){ e.vx=e.vy=0; e.sink=Math.min(1,(e.sink||0)+dt*3); if(e.t<=0){ e.st='under'; e.air=true; e.t=sr>=10?1:1.2; } return; }
    if(e.st==='under'){ const p=pathDir(e), s=ED.inkling.spd*2; e.vx=p.x*s; e.vy=p.y*s; if(Math.random()<dt*12) part({x:e.x+rand(-8,8),y:e.y+6,vx:rand(-20,20),vy:rand(-30,-5),r:rand(2,4),col:pick(['#2a2f5a','#4a4f8a']),life:.4,drag:2});
      if(e.t<=0||d<24){ e.vx=e.vy=0; e.st='riseW'; e.t=.62; G.mk.push({src:curE&&curE.type,x:e.x,y:e.y,r:42,t:0,dur:.62,dmg:e.dmg,ink:true}); tone(260,.3,'sine',.04,180); } return; }
    if(e.st==='riseW'){ e.vx=e.vy=0; if(e.t<=0){ e.air=false; e.st='rise'; e.t=.35; const n=sr>=10?10:8; ringBullets(e.x,e.y-8,n,120,e.dmg*.6,rand(0,1)); for(const b of G.bl.slice(-n)) b.ink=true; sfx('boom',{vol:.2,rate:1.8,min:.06}); } return; }
    if(e.st==='rise'){ e.vx=e.vy=0; e.sink=Math.max(0,(e.sink||0)-dt*4); if(e.t<=0){ e.st='walk'; e.sink=0; e.t=rand(2.2,3); } return; }
    const p=pathDir(e), sp=ED.inkling.spd*(.85+.15*Math.sin(G.time*5+e.id)); e.vx=p.x*sp; e.vy=p.y*sp; if(Math.abs(e.vx)>8) e.face=e.vx<0?-1:1;
    if(e.t<=0&&d<300&&d>90){ e.st='sink'; e.t=.4; e.vx=e.vy=0; tone(200,.2,'sine',.03,120); } },
  scribe(e,dt){ e.t-=dt; const d=dist(e,P)||1, sp=ED.scribe.spd, sr=G.sr!=null?G.sr:G.room; e.face=P.x<e.x?-1:1;
    if(e.st==='cast'){ e.vx=e.vy=0; if(e.t<=0){ const n=sr>=14?5:3, vx=P.vx, vy=P.vy, l=Math.hypot(vx,vy);
        for(let k=0;k<n;k++){ let x=P.x, y=P.y; if(k===1||k===2){ x+=vx*(k===1?.45:.9); y+=vy*(k===1?.45:.9); } if(k>=3){ const s=k===3?1:-1; if(l>5){ x+=-vy/l*72*s; y+=vx/l*72*s; } else x+=72*s; } const f=freeNear(x,y); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:36,t:-k*.12,dur:.95,dmg:e.dmg*.9,rune:true}); }
        e.sq=1; tone(820,.2,'sine',.03,1200); e.casts=(e.casts||0)+1; if(e.casts%2===0){ e.st='fade'; e.t=.35; } else { e.st='move'; e.t=rand(2.3,2.9); } } return; }
    if(e.st==='fade'){ e.vx=e.vy=0; e.alpha=Math.max(0,e.t/.35); if(e.t<=0){ e.air=true; let f=null; for(let k=0;k<16;k++){ const a=rand(0,TAU), rr=rand(190,290), c=freeNear(clamp(P.x+Math.cos(a)*rr,50,RW-50),clamp(P.y+Math.sin(a)*rr,50,RH-50)), fi=Math.floor(c.x/T)+Math.floor(c.y/T)*COLS; if(Math.hypot(c.x-P.x,c.y-P.y)>150&&flow[fi]>=0){ f=c; break; } } if(f){ e.x=f.x; e.y=f.y; } e.st='appear'; e.t=.3; burst(e.x,e.y-10,['#b89cff','#fff'],10,160); } return; }
    if(e.st==='appear'){ e.vx=e.vy=0; e.alpha=1-Math.max(0,e.t/.3); if(e.t<=0){ e.alpha=1; e.air=false; e.st='move'; e.t=rand(1.3,1.9); } return; }
    if(d>340){ const p=pathDir(e); e.vx=p.x*sp; e.vy=p.y*sp; } else { if(!e.side) e.side=Math.random()<.5?-1:1; if(e.hitWall) e.side*=-1; const ux=(P.x-e.x)/d, uy=(P.y-e.y)/d, k=d<200?-.9:0; e.vx=(-uy*e.side*.5+ux*k)*sp; e.vy=(ux*e.side*.5+uy*k)*sp; }
    if(e.t<=0){ if(d<480){ e.st='cast'; e.t=.65; e.vx=e.vy=0; tone(520,.3,'sine',.03,780); } else e.t=.4; } },
  foliant(e,dt){ e.t-=dt; const half=e.hp<e.maxHp*.5;
    switch(e.st){
      case 'idle':{ const p=pathDir(e), sp=ED.foliant.spd*(half?1.25:1); e.vx=p.x*sp; e.vy=p.y*sp; e.face=P.x<e.x?-1:1;
        if(e.t<=0){ e.vx=e.vy=0; if(!e.seq.length) e.seq=['slam','storm','close','slam','pages',G.en.filter(o=>!o.dead&&o.type==='tome').length<2?'summon':'storm'].concat(half?['rain']:[]).sort(()=>Math.random()-.5); const a=e.seq.shift();
          if(a==='slam'){ e.st='crouch'; e.t=.45; e.k=half?2:1; tone(200,.3,'sawtooth',.05,120); }
          if(a==='storm'){ e.st='storm'; e.t=half?2.6:2.2; e.emit=0; e.sa=rand(0,TAU); e.sd=Math.random()<.5?-1:1; tone(600,.5,'triangle',.04,300); }
          if(a==='close'){ e.st='cast'; e.t=1.9; const n=half?3:2; for(let k=0;k<n;k++){ const y=clamp(P.y+(k?rand(-150,150):0),T*1.5,RH-T*1.5), gx=clamp(P.x+rand(-130,130),60,RW-60); G.ln.push({o:'h',y,w:56,t:-k*.45,dur:1.05,dmg:e.dmg*.8,gx,gw:100}); }  tone(300,.6,'sine',.05,160); }
          if(a==='pages'){ e.st='cast'; e.t=1.2; const n=half?11:9, a0=Math.atan2(P.y-e.y,P.x-e.x); for(let k=0;k<n;k++){ bullet(e.x,e.y-24,a0+(k-(n-1)/2)*.27,210,e.dmg*.55,8); const b=G.bl[G.bl.length-1]; b.page=true; b.hd={t:.55,w:.3+Math.abs(k-(n-1)/2)*.05,sp:215}; } e.sq=1; sfx('dash',{vol:.35,rate:1.5,min:.05}); }
          if(a==='rain'){ e.st='rain'; e.k=3; e.emit=.5; e.gx=clamp(P.x,70,RW-70);  tone(700,.4,'triangle',.04,350); }
          if(a==='summon'){ e.st='cast'; e.t=.9; for(const sd of [-1,1]){ const f=freeNear(e.x+sd*90,e.y-40); const m=mkEnemy('tome',f.x,f.y,0); m.spawnT=.6; G.en.push(m); } tone(500,.4,'triangle',.05,800); }
        } break; }
      case 'crouch':{ e.vx=e.vy=0; if(e.t<=0){ const f=freeNear(P.x+P.vx*.3,P.y+P.vy*.3); e.tx=f.x; e.ty=f.y; e.sx=e.x; e.sy=e.y; e.st='jump'; e.jt=0; e.air=true; G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:72,t:0,dur:.85,dmg:0}); sfx('dash',{vol:.4,rate:.7}); } break; }
      case 'jump':{ e.jt+=dt; const q=Math.min(1,e.jt/.85); e.x=lerp(e.sx,e.tx,q); e.y=lerp(e.sy,e.ty,q); e.z=Math.sin(q*Math.PI)*120; e.vx=e.vy=0;
        if(q>=1){ e.z=0; e.air=false; shake(.4); if(Math.hypot(P.x-e.x,P.y-e.y)<72+P.hr*.4) hurt(e.dmg); const n=half?14:12; ringBullets(e.x,e.y,n,125,e.dmg*.5,rand(0,1)); for(const b of G.bl.slice(-n)) b.page=true; burst(e.x,e.y,['#f4ecd8','#c9a46a','#fff'],22,300,{size:1.2}); sfx('boom',{vol:.5,rate:.9,min:.05});
          if(--e.k>0){ e.st='crouch'; e.t=.35; } else { e.st='stun'; e.t=.9; } } break; }
      case 'rain':{ e.vx=e.vy=0; e.emit-=dt; if(e.emit<=0){ if(e.k<=0){ e.st='cast'; e.t=.6; break; } e.k--; e.emit=.85; for(let x=14;x<RW;x+=26){ if(Math.abs(x-e.gx)<52) continue; bullet(x,6,Math.PI/2,130,e.dmg*.5,7); G.bl[G.bl.length-1].page=true; } e.gx=clamp(e.gx+(Math.random()<.5?-1:1)*rand(50,80),60,RW-60); sfx('dash',{vol:.2,rate:1.6,min:.05}); } break; }
      case 'storm':{ e.vx=e.vy=0; e.emit-=dt; if(e.emit<=0){ e.emit=.11; const arms=half?3:2; for(let k=0;k<arms;k++){ bullet(e.x,e.y-24,e.sa+k*TAU/arms,150,e.dmg*.5,7); G.bl[G.bl.length-1].page=true; } e.sa+=.23*e.sd; } if(e.t<=0){ e.st='cast'; e.t=.5; } break; }
      case 'stun': case 'cast':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=rand(.5,.8); } break; }
    } },
  boss13(e,dt){ const p2=e.p2; e.t-=dt; if(e.inv>0) e.inv-=dt; e.fly=true; if(e.tfx>0) e.tfx-=dt;
    if((e.ph||0)!==(e.vph||0)){ e.vph=e.ph||0; e.tfx=1.4; burst(e.x,e.y-24,['#b89cff','#f4ecd8','#ffd86a'],26,340,{size:1.3}); shake(.35); sfx('dash',{vol:.4,rate:.7}); }
    if(!p2&&e.hp<e.maxHp*.5){ e.p2=true; e.st='roar'; e.t=1.3; e.inv=1.3; e.vx=e.vy=0; sfx('bell',{vol:.8,rate:.6}); tone(70,1,'sawtooth',.1,40); shake(.7); G.bl=[]; G.mk=[]; G.ln=[]; G.gt=[]; ring(e.x,e.y,10,180,'#b89cff',.5,8); burst(e.x,e.y-20,['#b89cff','#fff','#ffd86a'],30,360,{size:1.4}); return; }
    switch(e.st){
      case 'idle':{ const spd=ED.boss13.spd*(p2?1.2:1), tx=clamp(P.x+Math.sin(G.time*.8)*110,80,RW-80), ty=RH*.28, dx=tx-e.x, dy=ty-e.y, dd=Math.hypot(dx,dy)||1, m=Math.min(1,dd/40); e.vx=dx/dd*spd*m; e.vy=dy/dd*spd*m; e.face=P.x<e.x?-1:1;
        if(e.t<=0){ const ph=e.ph||0; if(e.lph!==ph){ e.lph=ph; e.seq=[]; } if(!e.seq.length) e.seq=(ph>=3?['finale','orbitRunes','curtain','gates','pages','summon','runes','finale']:p2?['orbit','runes','gates','pages','summon','curtain','orbitRunes','gates']:ph>=1?['orbit','runes','gates','pages','curtain','runes']:['orbit','runes','gates','pages','runes']).sort(()=>Math.random()-.5);
          const q=e.seq.shift(); e.vx=e.vy=0;
          if(q==='orbit'||q==='orbitRunes'){ e.st='orbit'; e.t=p2?3:2.6; e.emit=.35; e.sa=rand(0,TAU); e.sb=e.sa; e.sd=Math.random()<.5?-1:1; e.orR=q==='orbitRunes'; e.rt=.9; tone(500,.6,'sine',.05,250); }
          if(q==='curtain'){ e.st='curtain'; e.k=p2?5:4; e.emit=.55; e.gx=clamp(P.x,70,RW-70);  tone(700,.5,'triangle',.04,350); }
          if(q==='finale'){ e.st='finale'; e.t=4.2; e.emit=.5; e.rt=1.2; e.sa=rand(0,TAU); e.sd=Math.random()<.5?-1:1;  tone(260,1,'sawtooth',.05,520); ring(e.x,e.y-18,10,120,'#ffd86a',.4,6); }
          if(q==='runes'){ e.st='cast'; e.t=1.7; const n=p2?9:6; for(let k=0;k<n;k++){ const a=k*TAU/n+rand(-.2,.2), rr=k%3===0?0:rand(70,150), f=freeNear(P.x+Math.cos(a)*rr+P.vx*.3,P.y+Math.sin(a)*rr+P.vy*.3); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:40,t:-k*.09,dur:1,dmg:e.dmg*.7,rune:true,ring:p2&&k%3===0?6:0}); } tone(820,.4,'sine',.05,1200); }
          if(q==='gates'){ e.st='cast'; e.t=1.9; const n=p2?3:2; for(let k=0;k<n;k++){ const sd=k%2?1:-1, x=k===2?RW/2:(sd<0?T*.9:RW-T*.9), y=k===2?RH-T*1.1:clamp(P.y+rand(-120,60),T*2,RH-T*2); G.gt.push({x,y,t:-k*.25,warn:.85,n:p2?6:5,k:0,cd:0,dmg:e.dmg*.55}); }  tone(330,.6,'sine',.05,660); }
          if(q==='pages'){ e.st='pagesW'; e.t=.55; e.k=2; tone(600,.3,'triangle',.04,900); }
          if(q==='summon'){ e.st='cast'; e.t=.9; if(G.en.filter(o=>!o.dead&&!o.boss).length<4) for(const [ty,sd] of [['scribe',-1],['tome',1]]){ const f=freeNear(RW/2+sd*RW*.32,RH*.45); const m=mkEnemy(ty,f.x,f.y,0); m.spawnT=.7; G.en.push(m); } tone(400,.5,'triangle',.06,700); }
        } break; }
      case 'orbit':{ e.vx=e.vy=0; if(e.orR){ e.rt-=dt; if(e.rt<=0){ e.rt=1.05; const f=freeNear(P.x+P.vx*.35,P.y+P.vy*.35); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:38,t:0,dur:1,dmg:e.dmg*.7,rune:true}); } } e.emit-=dt; if(e.emit<=0){ e.emit=p2?.11:.13; const arms=3; e.ob=(e.ob||0)+1; for(let k=0;k<arms;k++){ bullet(e.x,e.y-18,e.sa+k*TAU/arms,135,e.dmg*.45,7); G.bl[G.bl.length-1].page=true; } if(p2&&e.ob%2===0){ bullet(e.x,e.y-18,e.sb,105,e.dmg*.45,7); bullet(e.x,e.y-18,e.sb+Math.PI,105,e.dmg*.45,7); } e.sa+=.2*e.sd; e.sb-=.17*e.sd; } if(e.t<=0){ e.st='cast'; e.t=.6; } break; }
      case 'curtain':{ e.vx=e.vy=0; e.emit-=dt; if(e.emit<=0){ if(e.k<=0){ e.st='cast'; e.t=.7; break; } e.k--; e.emit=p2?.72:.8; const gw=p2?44:50; for(let x=14;x<RW;x+=26){ if(Math.abs(x-e.gx)<gw) continue; bullet(x,6,Math.PI/2,135,e.dmg*.5,7); G.bl[G.bl.length-1].page=true; } e.gx=clamp(e.gx+(Math.random()<.5?-1:1)*rand(50,85),60,RW-60); sfx('dash',{vol:.2,rate:1.6,min:.05}); } break; }
      case 'finale':{ const tx=RW/2, ty=RH*.3; e.vx=(tx-e.x)*2; e.vy=(ty-e.y)*2; e.emit-=dt; if(e.emit<=0){ e.emit=.2; for(let k=0;k<2;k++){ bullet(e.x,e.y-18,e.sa+k*Math.PI,118,e.dmg*.45,7); G.bl[G.bl.length-1].page=true; bullet(e.x,e.y-18,-e.sa+Math.PI/2+k*Math.PI,98,e.dmg*.45,7); G.bl[G.bl.length-1].page=true; } e.sa+=.24*e.sd; } e.rt-=dt; if(e.rt<=0){ e.rt=1.15; const f=freeNear(P.x+P.vx*.3,P.y+P.vy*.3); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:36,t:0,dur:1,dmg:e.dmg*.7,rune:true}); } if(e.t<=0){ e.st='cast'; e.t=.9; } break; }
      case 'pagesW':{ e.vx=e.vy=0; if(e.t<=0){ const n=p2?13:11, a0=Math.atan2(P.y-e.y,P.x-e.x)+(e.k%2?.1:0); for(let k=0;k<n;k++){ bullet(e.x,e.y-18,a0+(k-(n-1)/2)*.25,215,e.dmg*.5,8); const b=G.bl[G.bl.length-1]; b.page=true; b.hd={t:.55,w:.25+(k%3)*.12,sp:225}; } e.sq=1; sfx('dash',{vol:.4,rate:1.4,min:.05}); if(--e.k>0) e.t=.75; else { e.st='cast'; e.t=.8; } } break; }
      case 'stun': case 'cast': case 'roar':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=p2?.55:.85; } break; }
    } }
});
Object.assign(DR,{
  tome(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, op=e.st==='open', s=1+e.sq*.15, b=Math.sin(t*3)*3;
    cx.fillStyle='rgba(0,0,0,.18)'; cx.beginPath(); cx.ellipse(0,r*.9,r*.8,r*.25,0,0,TAU); cx.fill();
    cx.translate(0,-r*1.05+b); cx.scale(s,2-s);
    if(op&&!fl){ const g=cx.createRadialGradient(0,0,r*.2,0,0,r*2.2); g.addColorStop(0,'rgba(200,150,255,.55)'); g.addColorStop(1,'rgba(200,150,255,0)'); cx.fillStyle=g; cx.beginPath(); cx.arc(0,0,r*2.2,0,TAU); cx.fill(); }
    const fp=op?1:.55+.45*Math.abs(Math.sin(t*5)), w=r*1.15*fp, lift=r*.35*(1-fp);
    for(const sd of [-1,1]){ cx.beginPath(); cx.moveTo(0,-r*.75); cx.lineTo(sd*w,-r*.75-lift); cx.lineTo(sd*w,r*.55-lift); cx.lineTo(0,r*.55); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
      cx.beginPath(); cx.moveTo(0,-r*.62); cx.lineTo(sd*w*.86,-r*.62-lift); cx.lineTo(sd*w*.86,r*.42-lift); cx.lineTo(0,r*.42); cx.closePath(); cx.fillStyle=F('#f2e6cc'); cx.fill(); cx.lineWidth=1.6; cx.stroke();
      if(!fl){ cx.strokeStyle='rgba(90,60,40,.45)'; cx.lineWidth=1.2; for(let k=0;k<4;k++){ const y=-r*.42+k*r*.2; cx.beginPath(); cx.moveTo(sd*r*.18,y); cx.lineTo(sd*w*.72,y-lift*.8); cx.stroke(); } } }
    if(!fl){ cx.strokeStyle=op?'#c08aff':'#8a5ad8'; cx.lineWidth=2; cx.beginPath(); cx.arc(-w*.45,-r*.08-lift*.5,r*.18,0,TAU); cx.moveTo(w*.3,-r*.26-lift*.5); cx.lineTo(w*.6,r*.1-lift*.5); cx.moveTo(w*.6,-r*.26-lift*.5); cx.lineTo(w*.3,r*.1-lift*.5); cx.stroke(); }
    rrect(cx,-r*.12,-r*.8,r*.24,r*1.42,r*.1); cx.fillStyle=F('#3a1a2a'); cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke();
    ell(0,-r*.15,r*.2,r*.22,F('#fff4d0'),2.2); if(!fl){ ell(0,-r*.15,r*.08,r*.15,op?'#8a2aff':'#2a1a3a',0); } },
  inkling(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id;
    if(e.st==='under'){ cx.fillStyle='rgba(20,22,50,.75)'; cx.beginPath(); cx.ellipse(0,r*.5,r*1.15+Math.sin(t*12)*2,r*.45,0,0,TAU); cx.fill(); cx.strokeStyle='rgba(120,130,220,.55)'; cx.lineWidth=1.6; cx.beginPath(); cx.ellipse(0,r*.5,r*1.4+Math.sin(t*8)*3,r*.55,0,0,TAU); cx.stroke(); ell(-r*.25,r*.35,r*.09,r*.06,'#e8ecff',0); ell(r*.25,r*.35,r*.09,r*.06,'#e8ecff',0); return; }
    const k=e.sink||0, mv=Math.hypot(e.vx,e.vy)>15, wb=mv?Math.sin(t*14)*.08:Math.sin(t*4)*.04, s=1+e.sq*.15+wb;
    cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(0,r*.85,r*1.05,r*.32,0,0,TAU); cx.fill();
    cx.translate(0,k*r*.8); cx.scale((e.face||1)*s*(1+k*.3),(2-s)*(1-k*.7));
    cx.beginPath(); cx.moveTo(-r*1.02,r*.85); cx.quadraticCurveTo(-r*1.15,-r*.3,-r*.5,-r*.95); cx.quadraticCurveTo(0,-r*1.35,r*.55,-r*.95); cx.quadraticCurveTo(r*1.15,-r*.3,r*1.02,r*.85);
    for(let q=0;q<4;q++){ const x=r*1.02-q*r*.68; cx.quadraticCurveTo(x-r*.17,r*(1.05+(q%2)*.18+Math.sin(t*6+q)*.05),x-r*.34,r*.85); } cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='rgba(140,150,255,.35)'; cx.beginPath(); cx.ellipse(-r*.4,-r*.5,r*.22,r*.32,-.5,0,TAU); cx.fill(); cx.fillStyle='rgba(255,255,255,.6)'; cx.beginPath(); cx.arc(-r*.45,-r*.62,r*.08,0,TAU); cx.fill();
      cx.fillStyle=col; for(const [x,l] of [[-r*.7,.45],[r*.5,.6]]){ cx.beginPath(); cx.ellipse(x,r*.9+l*r*.3+Math.sin(t*3+x)*2,r*.08,r*.14,0,0,TAU); cx.fill(); } }
    const ang=e.st==='sink'||e.st==='riseW'; ell(-r*.3,-r*.25,r*.2,r*.24,F('#eef0ff'),2); ell(r*.3,-r*.25,r*.2,r*.24,F('#eef0ff'),2);
    if(!fl){ ell(-r*.24,-r*.2,r*.09,r*.12,ang?'#ff4a5a':'#141428',0); ell(r*.36,-r*.2,r*.09,r*.12,ang?'#ff4a5a':'#141428',0); cx.strokeStyle=OUT; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.5,-r*.52); cx.lineTo(-r*.1,-r*.42); cx.moveTo(r*.5,-r*.52); cx.lineTo(r*.1,-r*.42); cx.stroke(); } },
  scribe(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, cs=e.st==='cast', s=1+e.sq*.12, mv=Math.hypot(e.vx,e.vy)>15, bob=mv?Math.abs(Math.sin(t*9))*2:Math.sin(t*2)*1;
    cx.fillStyle='rgba(0,0,0,.22)'; cx.beginPath(); cx.ellipse(0,r*.85,r*.85,r*.28,0,0,TAU); cx.fill(); cx.translate(0,-bob); cx.scale((e.face||1)*s,2-s);
    if(cs&&!fl){ cx.save(); cx.translate(r*.9,-r*1.55); cx.rotate(t*2); cx.strokeStyle='rgba(190,150,255,.9)'; cx.lineWidth=2; cx.beginPath(); cx.arc(0,0,r*.45,0,TAU); for(let k=0;k<5;k++){ const a=k*TAU/5, b2=(k+2)*TAU/5; cx.moveTo(Math.cos(a)*r*.45,Math.sin(a)*r*.45); cx.lineTo(Math.cos(b2)*r*.45,Math.sin(b2)*r*.45); } cx.stroke(); cx.restore(); }
    cx.beginPath(); cx.moveTo(-r*.95,r*.85); cx.quadraticCurveTo(-r*.7,-r*.3,-r*.35,-r*.8); cx.lineTo(r*.35,-r*.8); cx.quadraticCurveTo(r*.7,-r*.3,r*.95,r*.85); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='#e0b04a'; cx.lineWidth=2.2; cx.beginPath(); cx.moveTo(-r*.88,r*.68); cx.lineTo(r*.88,r*.68); cx.stroke(); cx.beginPath(); cx.moveTo(0,-r*.7); cx.lineTo(0,r*.68); cx.stroke(); cx.fillStyle='rgba(255,255,255,.12)'; cx.beginPath(); cx.ellipse(-r*.45,-r*.1,r*.15,r*.45,.2,0,TAU); cx.fill(); }
    cx.beginPath(); cx.moveTo(-r*.6,-r*.55); cx.quadraticCurveTo(-r*.65,-r*1.45,r*.1,-r*1.75); cx.quadraticCurveTo(r*.05,-r*1.4,r*.6,-r*.55); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    ell(0,-r*.82,r*.4,r*.3,F('#140e22'),0); const ec=fl?'#fff':cs?'#ffd86a':'#c8a8ff'; ell(-r*.14,-r*.84,r*.08,r*.06,ec,0); ell(r*.16,-r*.84,r*.08,r*.06,ec,0);
    cx.save(); cx.translate(r*.75,-r*.15); cx.rotate(cs?-1+Math.sin(t*18)*.25:-.35); cx.beginPath(); cx.moveTo(0,r*.3); cx.quadraticCurveTo(r*.35,-r*.4,r*.1,-r*1.2); cx.quadraticCurveTo(-r*.25,-r*.5,0,r*.3); cx.closePath(); cx.fillStyle=F('#f4f0ff'); cx.fill(); cx.lineWidth=2.2; cx.strokeStyle=OUT; cx.stroke(); if(!fl){ cx.strokeStyle='rgba(120,100,160,.6)'; cx.lineWidth=1.2; cx.beginPath(); cx.moveTo(0,r*.25); cx.lineTo(r*.08,-r*1.05); cx.stroke(); } cx.restore(); },
  foliant(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time, half=e.hp<e.maxHp*.5, s=1+e.sq*.1, st=e.st, cr=st==='crouch', mv=Math.hypot(e.vx,e.vy)>15, wl=mv?Math.sin(t*9):0;
    cx.fillStyle='rgba(0,0,0,'+(e.z>0?.15:.28)+')'; cx.beginPath(); cx.ellipse(0,r*.85+e.z,r*1.05,r*.32,0,0,TAU); cx.fill(); cx.scale(s*(e.face||1),(2-s)*(cr?.85:1)); if(cr) cx.translate(0,r*.15);
    for(const [x,ph] of [[-r*.45,1],[r*.45,-1]]){ rrect(cx,x-r*.16,r*.45+wl*ph*r*.08,r*.32,r*.45,r*.1); cx.fillStyle=F('#4a2a1a'); cx.fill(); cx.lineWidth=2.6; cx.strokeStyle=OUT; cx.stroke(); }
    rrect(cx,-r*.95,-r*1.35,r*1.75,r*1.95,r*.12); cx.fillStyle=F('#efe2c4'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='rgba(120,90,60,.45)'; cx.lineWidth=1.2; for(let k=1;k<7;k++){ cx.beginPath(); cx.moveTo(r*.72,-r*1.3+k*r*.27); cx.lineTo(r*.8,-r*1.3+k*r*.27); cx.stroke(); } }
    rrect(cx,-r*1.05,-r*1.42,r*1.75,r*1.98,r*.14); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3.2; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='#d9a441'; cx.lineWidth=2.4; rrect(cx,-r*.88,-r*1.25,r*1.42,r*1.64,r*.1); cx.stroke(); for(const [x,y] of [[-.88,-1.25],[.54,-1.25],[-.88,.39],[.54,.39]]){ cx.fillStyle='#d9a441'; cx.beginPath(); cx.arc(r*x,r*y,r*.09,0,TAU); cx.fill(); }
      cx.fillStyle='#3a1a1a'; rrect(cx,-r*1.12,-r*1.42,r*.2,r*1.98,r*.08); cx.fill(); cx.fillStyle='#d9a441'; cx.fillRect(r*.55,-r*.6,r*.3,r*.26); cx.strokeStyle=OUT; cx.lineWidth=2; cx.strokeRect(r*.55,-r*.6,r*.3,r*.26); }
    const ec=fl?'#fff':half||cr?'#ff4a3a':'#ffd86a'; for(const x of [-.5,.1]){ ell(r*x,-r*.75,r*.2,r*.17,F('#1a0e10'),2.2); ell(r*x+r*.04,-r*.75,r*.08,r*.1,ec,0); if(!fl){ cx.fillStyle=half?'rgba(255,80,60,.3)':'rgba(255,210,100,.25)'; cx.beginPath(); cx.arc(r*x+r*.04,-r*.75,r*.25,0,TAU); cx.fill(); } }
    cx.beginPath(); cx.moveTo(-r*.6,-r*.25); for(let k=0;k<6;k++) cx.lineTo(-r*.6+k*r*.16+r*.08,-r*.25+(k%2?r*.14:0)); cx.lineTo(r*.3,-r*.25); cx.lineWidth=2.4; cx.strokeStyle=fl?'#fff':'#f2e6cc'; cx.stroke(); },
  boss13(e,col,fl){ const r=e.r, t=G.time, F=c=>fl?'#fff':c, p2=e.p2, s=1+e.sq*.1, st=e.st, ch=st==='orbit'||st==='cast'||st==='pagesW';
    { const ph=e.ph||0; if(ph){ cx.save(); cx.translate(0,-r*.6); cx.rotate(t*(.8+ph*.5)); cx.strokeStyle=e.rage?'rgba(255,90,140,.55)':'rgba(190,150,255,.45)'; cx.lineWidth=2.5; for(let k=0;k<ph*2;k++){ cx.beginPath(); cx.arc(0,0,r*(1.75+.12*(k%2)),k*TAU/(ph*2),k*TAU/(ph*2)+.55); cx.stroke(); } cx.restore(); }
      if(e.tfx>0){ const q=1-e.tfx/1.4; cx.save(); cx.translate(0,-r*.6); cx.globalAlpha=1-q; cx.strokeStyle='#ffd86a'; cx.lineWidth=4*(1-q)+1; cx.beginPath(); cx.arc(0,0,r*(.8+q*2.6),0,TAU); cx.stroke(); for(let k=0;k<10;k++){ const a=k*TAU/10+q*4; cx.fillStyle=k%2?'#f4ecd8':'#b89cff'; cx.save(); cx.translate(Math.cos(a)*r*(.6+q*2.2),Math.sin(a)*r*(.6+q*2.2)); cx.rotate(a+q*6); cx.fillRect(-5,-7,10,14); cx.restore(); } cx.restore(); } }
    const nb=(p2?6:4)+((e.ph||0)>=3?2:0); const books=[]; for(let k=0;k<nb;k++){ const a=t*(st==='orbit'?2.6:1.1)+k*TAU/nb; books.push([Math.cos(a)*r*1.55,-r*.6+Math.sin(a)*r*.55,Math.sin(a)]); }
    const drawBook=(b)=>{ cx.save(); cx.translate(b[0],b[1]); cx.rotate(Math.sin(t*3+b[0])*.2); const fp=.5+.5*Math.abs(Math.sin(t*6+b[1])); for(const sd of [-1,1]){ cx.beginPath(); cx.moveTo(0,-7); cx.lineTo(sd*11*fp,-8); cx.lineTo(sd*11*fp,5); cx.lineTo(0,6); cx.closePath(); cx.fillStyle=F(sd<0?'#7a3a5a':'#3a4a8a'); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); cx.fillStyle=F('#f2e6cc'); cx.fillRect(sd>0?1:-9*fp,-6,8*fp,10); } cx.restore(); };
    for(const b of books) if(b[2]<0) drawBook(b);
    cx.save(); cx.translate(0,Math.sin(t*1.5)*5-r*.3); cx.scale(s*(e.face||1),2-s);
    if(!fl){ const g=cx.createRadialGradient(0,-r*.3,r*.2,0,-r*.3,r*2.1); g.addColorStop(0,p2?'rgba(255,200,90,.35)':'rgba(180,140,255,.32)'); g.addColorStop(1,'rgba(180,140,255,0)'); cx.fillStyle=g; cx.beginPath(); cx.arc(0,-r*.3,r*2.1,0,TAU); cx.fill(); }
    cx.beginPath(); cx.moveTo(-r*.6,-r*.7); cx.quadraticCurveTo(-r*1.15,r*.3,-r*.95,r*1.05); for(let k=0;k<4;k++){ const x=-r*.95+k*r*.475, w=Math.sin(t*4+k*1.5)*r*.1; cx.quadraticCurveTo(x+r*.24+w,r*(1.3+(k%2)*.1),x+r*.475,r*1.05); } cx.quadraticCurveTo(r*1.15,r*.3,r*.6,-r*.7); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='#e0b04a'; cx.lineWidth=2.4; cx.beginPath(); cx.moveTo(-r*.92,r*.9); cx.lineTo(r*.92,r*.9); cx.stroke(); cx.fillStyle='#e0b04a'; for(const [x,y] of [[-.5,.2],[.45,.45],[-.2,.65],[.3,-.1]]){ cx.save(); cx.translate(r*x,r*y); cx.rotate(t*.5); cx.beginPath(); for(let k=0;k<8;k++){ const rr=k%2?r*.04:r*.1, a=k*Math.PI/4; cx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } cx.closePath(); cx.fill(); cx.restore(); } }
    const ha=ch?-1.1:Math.sin(t*2)*.15; for(const sd of [-1,1]){ cx.save(); cx.translate(sd*r*.7,-r*.45); cx.rotate(sd*ha); ell(sd*r*.18,r*.3,r*.18,r*.16,F('#e8d8c0'),2.4); if(ch&&!fl){ cx.fillStyle=p2?'rgba(255,200,90,.5)':'rgba(190,150,255,.5)'; cx.beginPath(); cx.arc(sd*r*.18,r*.3,r*.34+Math.sin(t*12)*r*.05,0,TAU); cx.fill(); } cx.restore(); }
    cx.beginPath(); cx.moveTo(-r*.35,-r*.85); cx.quadraticCurveTo(-r*.3,-r*.05,0,r*.35+Math.sin(t*2)*3); cx.quadraticCurveTo(r*.3,-r*.05,r*.35,-r*.85); cx.closePath(); cx.fillStyle=F('#eeeef4'); cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke();
    ell(0,-r*1.02,r*.42,r*.36,F('#e8c8a8'),3); const ec=fl?'#fff':p2?'#ffb13b':'#b89cff'; for(const sd of [-1,1]){ cx.strokeStyle=OUT; cx.lineWidth=2.4; cx.beginPath(); cx.moveTo(sd*r*.3,-r*1.16); cx.lineTo(sd*r*.06,-r*1.1); cx.stroke(); ell(sd*r*.16,-r*1.02,r*.07,r*.06,ec,0); if(!fl){ cx.fillStyle=p2?'rgba(255,180,60,.35)':'rgba(190,150,255,.35)'; cx.beginPath(); cx.arc(sd*r*.16,-r*1.02,r*.16,0,TAU); cx.fill(); } }
    cx.beginPath(); cx.moveTo(-r*.62,-r*1.2); cx.lineTo(r*.62,-r*1.2); cx.lineTo(r*.12,-r*2.25); cx.quadraticCurveTo(r*.4,-r*2.45,r*.55,-r*2.2); cx.lineTo(r*.2,-r*2.05); cx.closePath(); cx.fillStyle=F(p2?'#3a2a7a':'#4a3a9a'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='#e0b04a'; cx.fillRect(-r*.55,-r*1.32,r*1.1,r*.1); cx.beginPath(); cx.arc(r*.05,-r*1.65,r*.09,0,TAU); cx.fill(); }
    cx.restore(); for(const b of books) if(b[2]>=0) drawBook(b); }
});
