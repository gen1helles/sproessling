'use strict';
// Kapitel 16 Sporengrund: Werte, Puffpilze, Sporen, Fäden, Gegnerverhalten + Zeichnungen
/* ---------- Kapitel 16 Sporengrund: Puffpilze, Sporenwolken, Myzelfäden ---------- */
// Puffpilze schwellen an (sichtbar) und platzen zu Sporenwolken: Wolken verlangsamen und zehren, sperren also Wege auf Zeit.
// Nahe Puffpilze platzen mit (Kettenreaktion). Myzelfäden werden erst blass angezeigt und dann scharf; sie fesseln kurz.
Object.assign(ED,{
 spling:{hp:125,r:12,spd:128,dmg:16,gems:3,col:'#b0508a'},
 pcap:{hp:340,r:17,spd:26,dmg:19,gems:4,col:'#c8c08a'},
 weaver:{hp:270,r:15,spd:84,dmg:19,gems:4,col:'#d8d0e0'},
 morel:{hp:10000,r:34,spd:66,dmg:29,gems:46,col:'#8a6a4a',heavy:true},
 boss16:{hp:240000,r:52,spd:0,dmg:26,gems:240,col:'#9a4a9a',heavy:true,boss:true}});
Object.assign(CH,{S:'spling',U:'pcap',Y:'weaver'});
Object.assign(ENN,{spling:'Sporling',pcap:'Puffkappe',weaver:'Myzelweber',spore:'Sporenwolke',thread:'Myzelfaden',morel:'Morchelwächter'});
MTH.push({bpm:84, root:52, lead:'sine', bass:'triangle', cut:1500, dens:.45, del:.5, ch:[[0,3,7],[1,5,8],[-2,2,5],[-4,0,3]], sc:[0,1,3,5,7,8,10], drum:'soft', bell:true, bch:[[0,3,7],[1,4,8],[-2,1,5],[-4,-1,3]]});
ISL.push({top:'#4a3e56',tex:'#3a3046',rim:'#5a4a6a',cl:'#5a4a5a',cd:'#241c28',st:'#6a5a6e',gl:'rgba(200,240,106,.42)'});
ANTE_C.push('#c8f06a');
function initK16(R){ G.pf=[]; G.sc=[]; G.th=[]; G.spT=0; P.web=0; if(!C.spore) return; const sr=G.sr!=null?G.sr:G.room;
  for(const [c,r] of (R.puff||[])) G.pf.push({x:c*T+T/2,y:r*T+T/2,st:'idle',t:rand(3.5,8)-Math.min(1.5,sr*.06),dur:1,s:1,sw:0}); }
function sporeCloud(x,y,r,life,src){ if(!G.sc) G.sc=[]; if(G.sc.length>24) G.sc.shift(); G.sc.push({x,y,r,life,t:0,src:src||'spore',sd:Math.random()*9});
  burst(x,y,['#c8e86a','#9ad04a','#f0ffc0'],10,170); if(Math.hypot(P.x-x,P.y-y)<420){ sfx('dash',{vol:.22,rate:.55,min:.06}); noise(.5,.035,900,'lowpass'); } }
const scR=c=>c.r*Math.min(1,c.t/.35)*(c.t>c.life-.6?Math.max(.15,(c.life-c.t)/.6):1);
function inSpore(x,y){ if(!G.sc) return null; for(const c of G.sc) if(c.t>.25&&Math.hypot(x-c.x,y-c.y)<scR(c)*.82) return c; return null; }
const sporeSlow=()=>!C.spore?1:(P.web>0?.5:1)*(inSpore(P.x,P.y)?.58:1);
function segD(px,py,x0,y0,x1,y1){ const dx=x1-x0, dy=y1-y0, L=dx*dx+dy*dy||1, q=clamp(((px-x0)*dx+(py-y0)*dy)/L,0,1); return Math.hypot(px-x0-dx*q,py-y0-dy*q); }
function threadFrom(x,y,a,len,warn,life,dmg,src,o){ const L=Math.max(30,rayLen(x,y,a,len)); G.th.push({x0:x,y0:y,x1:x+Math.cos(a)*L,y1:y+Math.sin(a)*L,t:0,warn,life,dmg,src,o}); }
function puffSwell(p,d){ if(p.st!=='idle') return; p.st='swell'; p.t=p.dur=d; tone(380,.25,'sine',.02,520); }
function updK16(dt){ if(!C.spore||!G.pf) return; const fight=G.phase==='fight', sr=G.sr!=null?G.sr:G.room;
  if(P.web>0) P.web-=dt;
  for(let i=G.sc.length-1;i>=0;i--){ const c=G.sc[i]; if(!fight) c.life=Math.min(c.life,c.t+.6); c.t+=dt; if(c.t>c.life) G.sc.splice(i,1); }
  if(fight&&!P.dead){ const c=inSpore(P.x,P.y+4); if(c){ G.spT-=dt; if(G.spT<=0){ G.spT=.5; HSRC=c.src; hurt(4.5*cdm()); } if(Math.random()<dt*8) part({x:P.x+rand(-10,10),y:P.y+rand(-6,8),vx:rand(-15,15),vy:rand(-30,-10),r:rand(2,3.5),col:'rgba(200,240,110,.8)',life:.5,drag:2}); } else G.spT=0; }
  for(let i=G.pf.length-1;i>=0;i--){ const p=G.pf[i];
    if(p.st==='idle'){ if(!fight) continue; p.t-=dt; if(Math.hypot(P.x-p.x,P.y-p.y)<52) puffSwell(p,.6); else if(p.t<=0) puffSwell(p,.95); }
    else if(p.st==='swell'){ p.t-=dt; p.sw=1-p.t/p.dur; if(p.t<=0){ sporeCloud(p.x,p.y,68,5+Math.min(1.5,sr*.06),'spore'); p.sw=0; if(p.tmp){ G.pf.splice(i,1); } else { p.st='gone'; p.t=9-Math.min(3,sr*.12); }
        for(const o of G.pf) if(o!==p&&o.st==='idle'&&Math.hypot(o.x-p.x,o.y-p.y)<115) puffSwell(o,.55+Math.random()*.3); } }
    else if(p.st==='gone'){ if(fight) p.t-=dt; if(p.t<=0){ p.st='grow'; p.t=.8; } }
    else if(p.st==='grow'){ p.t-=dt; p.s=1-Math.max(0,p.t)/.8; if(p.t<=0){ p.s=1; p.st='idle'; p.t=rand(6,10)-Math.min(2,sr*.08); } } }
  for(let i=G.th.length-1;i>=0;i--){ const h=G.th[i]; h.t+=dt; if(!fight&&h.life>h.t+.4) h.life=h.t+.4;
    if(h.o){ const own=G.en.find(e=>e.id===h.o); if((!own||own.dead)&&h.life>h.t+.4){ if(h.t<h.warn) h.life=h.t; else h.life=h.t+.4; } }
    if(h.t>h.life){ G.th.splice(i,1); continue; }
    if(fight&&!P.dead&&h.t>h.warn&&h.t<h.life-.3&&segD(P.x,P.y+4,h.x0,h.y0,h.x1,h.y1)<4+P.hr*.55){ HSRC=h.src; if(hurt(h.dmg)){ P.web=1.1; burst(P.x,P.y,['#f0f0ff','#c8f06a'],8,140); } } } }
const K16INIT={
 spling:e=>{ e.st='move'; e.t=rand(.5,1.2); },
 pcap:e=>{ e.st='idle'; e.t=rand(1,2.2); e.ld=0; },
 weaver:e=>{ e.st='move'; e.t=rand(1,2); e.side=Math.random()<.5?-1:1; e.cyc=0; },
 morel:e=>{ e.ld=0; e.k=0; },
 boss16:e=>{ e.ld=0; e.x=RW/2; e.y=T*3; e.sa=0; e.dir=1; }
};
function bossMk(e,x,y,r,dur,dmg,k,spore,src){ const f=freeNear(clamp(x,24,RW-24),clamp(y,T*1.2,RH-24)); G.mk.push({src,x:f.x,y:f.y,r,t:-k,dur,dmg,spore,sh:{x:e.x,y:e.y-20},shc:'#c8e86a'}); }
Object.assign(BH,{
  spling(e,dt){ e.t-=dt; const sr=G.sr!=null?G.sr:G.room, d=dist(e,P)||1, sp=ED.spling.spd*(1+Math.min(.25,sr*.012));
    if(e.st==='aim'){ e.vx=e.vy=0; if(e.t<=0){ e.st='hop'; e.t=.3; e.vx=Math.cos(e.da)*430; e.vy=Math.sin(e.da)*430; e.sq=1; sfx('dash',{vol:.2,rate:1.8,min:.05}); } return; }
    if(e.st==='hop'){ if(e.hitWall||e.t<=0){ e.st='rest'; e.t=.45; e.vx*=.2; e.vy*=.2; } return; }
    if(e.st==='rest'){ e.vx*=.85; e.vy*=.85; if(e.t<=0){ e.st='move'; e.t=rand(.7,1.2); } return; }
    const p=pathDir(e), w=Math.sin(G.time*6+e.id*1.7)*.55; e.vx=(p.x-p.y*w)*sp; e.vy=(p.y+p.x*w)*sp; if(Math.abs(e.vx)>5) e.face=e.vx<0?-1:1;
    if(e.t<=0){ if(d<150&&los(e.x,e.y,P.x,P.y,moveSolid)){ e.st='aim'; e.t=e.aimDur=sr>=12?.34:.42; e.da=Math.atan2(P.y+P.vy*.25-e.y,P.x+P.vx*.25-e.x); e.vx=e.vy=0; tone(700,.08,'square',.02,1000); } else e.t=.3; } },
  pcap(e,dt){ e.t-=dt; const sr=G.sr!=null?G.sr:G.room, d=dist(e,P)||1;
    if(e.st==='lob'){ e.vx=e.vy=0; if(e.t<=0){ const n=sr>=10?3:2, l=Math.hypot(P.vx,P.vy)||1;
        for(let k=0;k<n;k++){ const f=k===0?.9:.4, o=k===0?0:(k===1?1:-1)*rand(60,90); G.mk.push((m=>{ const q=freeNear(clamp(P.x+P.vx*.95*f-P.vy/l*o,24,RW-24),clamp(P.y+P.vy*.95*f+P.vx/l*o,24,RH-24)); m.x=q.x; m.y=q.y; return m; })({src:'pcap',r:40,t:-k*.16,dur:1.1,dmg:e.dmg*.9,spore:50,sh:{x:e.x,y:e.y-18},shc:'#c8e86a'})); }
        e.sq=1; sfx('dash',{vol:.25,rate:.7,min:.05}); e.st='idle'; e.t=(sr>=12?2.2:2.6)+rand(0,.5); } return; }
    const want=d<150?-1:d>260?1:0, p=pathDir(e); e.vx=p.x*ED.pcap.spd*want; e.vy=p.y*ED.pcap.spd*want; e.face=P.x<e.x?-1:1;
    if(e.t<=0){ if(d<100){ ringBullets(e.x,e.y-6,sr>=10?10:8,125,e.dmg*.55,rand(0,1)); e.sq=1; e.t=1.5; tone(300,.2,'sine',.03,200); }
      else if(d<360){ e.st='lob'; e.t=.6; tone(260,.3,'sine',.03,160); } else e.t=.5; } },
  weaver(e,dt){ e.t-=dt; const sr=G.sr!=null?G.sr:G.room, d=dist(e,P)||1, sp=ED.weaver.spd;
    if(e.st==='spin'){ e.vx=e.vy=0; if(e.t<=0){ e.st='move'; e.t=rand(1.3,1.9); } return; }
    if(e.st==='spitA'){ e.vx=e.vy=0; if(e.t<=0){ const a=Math.atan2(P.y-e.y,P.x-e.x); for(const o of [-.2,0,.2]) bullet(e.x,e.y-6,a+o,225,e.dmg*.6,6); e.sq=1; tone(560,.08,'triangle',.03,320); e.st='move'; e.t=rand(1.1,1.6); } return; }
    const ux=(P.x-e.x)/d, uy=(P.y-e.y)/d; if(e.hitWall||Math.random()<dt*.4) e.side*=-1; const k=d<150?-.8:d>240?.9:0;
    if(d>340){ const p=pathDir(e); e.vx=p.x*sp; e.vy=p.y*sp; } else { e.vx=(-uy*e.side+ux*k)*sp; e.vy=(ux*e.side+uy*k)*sp; } if(Math.abs(e.vx)>5) e.face=e.vx<0?-1:1;
    if(e.t<=0){ e.cyc++; e.vx=e.vy=0;
      if(e.cyc%2===1){ const mine=G.th.filter(h=>h.o===e.id); if(mine.length>=2){ mine[0].life=Math.min(mine[0].life,mine[0].t+.4); }
        const a=Math.atan2(P.y+P.vy*.4-e.y,P.x+P.vx*.4-e.x)+rand(-.2,.2); threadFrom(e.x,e.y-4,a,720,.85,sr>=12?5:4.2,e.dmg*.7,'weaver',e.id); if(Math.random()<.5) threadFrom(e.x,e.y-4,a+Math.PI,720,.85,sr>=12?5:4.2,e.dmg*.7,'weaver',e.id);
        e.st='spin'; e.t=.6; e.sq=1; tone(820,.2,'sine',.02,1300); }
      else if(los(e.x,e.y,P.x,P.y,shotSolidT)){ e.st='spitA'; e.t=.3; } else e.t=.4; } },
  morel(e,dt){ e.t-=dt; const half=e.hp<e.maxHp*.5;
    switch(e.st){
      case 'idle':{ const d=dist(e,P), p=pathDir(e), sp=ED.morel.spd*(half?1.2:1); if(d>170){ e.vx=p.x*sp; e.vy=p.y*sp; } else { e.vx*=.9; e.vy*=.9; } e.face=P.x<e.x?-1:1;
        if(e.t<=0){ e.vx=e.vy=0; if(!e.seq.length) e.seq=['stomp','web','spray','stomp','spray'].concat(half?['bloom','stomp','web']:[]).sort(()=>Math.random()-.5); const a=e.seq.shift();
          if(a==='stomp'){ e.st='crouch'; e.t=.55; e.k=half?2:1; tone(160,.4,'sine',.05,90); }
          if(a==='web'){ e.st='cast'; e.t=1.2; const n=half?5:4, a0=Math.atan2(P.y-e.y,P.x-e.x)+TAU/n/2; for(let k=0;k<n;k++) threadFrom(e.x,e.y,a0+k*TAU/n,900,1,5.2,e.dmg*.6,'morel',e.id); tone(820,.4,'sine',.03,1400); }
          if(a==='spray'){ e.st='spray'; e.k=3; e.t=.45; tone(420,.3,'triangle',.04,240); }
          if(a==='bloom'){ e.st='cast'; e.t=1.3; for(let k=0;k<3;k++){ const g=rand(0,TAU), rr=rand(70,140), f=freeNear(clamp(P.x+Math.cos(g)*rr,30,RW-30),clamp(P.y+Math.sin(g)*rr,30,RH-30)); G.pf.push({x:f.x,y:f.y,st:'swell',t:1.3,dur:1.3,s:1,sw:0,tmp:true}); } tone(300,.6,'sine',.04,700); } } break; }
      case 'crouch':{ e.vx=e.vy=0; e.sq=Math.min(1,e.sq+dt*3); if(e.t<=0){ const f=freeNear(clamp(P.x+P.vx*.55,40,RW-40),clamp(P.y+P.vy*.55,60,RH-40)); e.jx0=e.x; e.jy0=e.y; e.jx=f.x; e.jy=f.y; e.st='jump'; e.jt=0; e.air=true; G.mk.push({src:'morel',x:f.x,y:f.y,r:70,t:0,dur:.85,dmg:0,safe:true}); sfx('dash',{vol:.3,rate:.6,min:.05}); } break; }
      case 'jump':{ e.vx=e.vy=0; e.jt+=dt; const k=Math.min(1,e.jt/.85); e.x=lerp(e.jx0,e.jx,k); e.y=lerp(e.jy0,e.jy,k); e.z=Math.sin(k*Math.PI)*90;
        if(k>=1){ e.z=0; e.air=false; shake(.35); sfx('boom',{vol:.5,rate:.7,min:.05}); if(Math.hypot(P.x-e.x,P.y-e.y)<70+P.hr*.4){ HSRC='morel'; hurt(e.dmg); } ringBullets(e.x,e.y,half?14:12,150,e.dmg*.5,rand(0,1)); sporeCloud(e.x,e.y,58,3.4,'morel');
          if(--e.k>0){ e.st='crouch'; e.t=.35; } else { e.st='idle'; e.t=1.1; } } break; }
      case 'spray':{ e.vx=e.vy=0; if(e.t<=0){ const n=half?11:9, a0=aimLead(e,230,.8,0,-10); for(let k=0;k<n;k++) bullet(e.x,e.y-10,a0+(k-(n-1)/2)*.16,230,e.dmg*.5,7); e.sq=1; sfx('dash',{vol:.25,rate:.9,min:.05}); if(--e.k>0) e.t=.55; else { e.st='idle'; e.t=1; } } break; }
      default:{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=.8; } }
    } },
  boss16(e,dt){ const ph=e.ph||0; e.t-=dt; if(e.inv>0) e.inv-=dt; e.vx=e.vy=0; e.x+=(clamp(P.x,100,RW-100)-e.x)*Math.min(1,dt*.45); e.y=T*3; e.face=P.x<e.x?-1:1;
    if(e.tfx>0) e.tfx-=dt; if(ph!==(e.vph||0)){ e.vph=ph; e.tfx=1.4; for(const p of G.pf) puffSwell(p,.5+Math.random()*.7); burst(e.x,e.y,['#c8f06a','#fff','#9a4a9a'],26,340,{size:1.3}); shake(.4); sfx('bell',{vol:.6,rate:.6}); }
    const dm=e.dmg;
    switch(e.st){
      case 'idle':{ if(e.t<=0){ if(e.lph!==ph){ e.lph=ph; e.seq=[]; } if(!e.seq.length) e.seq=(ph>=3?['rain','spiral','web','creep','bloom','finale']:ph>=2?['rain','web','spiral','creep','bloom','spawn']:ph>=1?['rain','web','spiral','creep','spawn']:['rain','spiral','web','creep']).sort(()=>Math.random()-.5);
          const q=e.seq.shift();
          if(q==='rain'){ const n=ph>=2?8:6; for(let k=0;k<n;k++){ const g=rand(0,TAU), rr=k===0?0:rand(60,170); bossMk(e,(k===0?P.x+P.vx*.9:P.x)+Math.cos(g)*rr,(k===0?P.y+P.vy*.9:P.y)+Math.sin(g)*rr,44,1.1,dm*.8,k*.12,k%2?0:46,'boss16'); } e.st='cast'; e.t=1.3+n*.12; tone(200,.6,'sine',.05,120); }
          if(q==='web'){ const n=ph>=2?6:5; for(let k=0;k<n;k++){ const a=Math.PI*(.12+.76*k/(n-1))+rand(-.06,.06); threadFrom(e.x,e.y+20,a,900,1,4.6,dm*.55,'boss16',e.id); } e.st='webW'; e.t=1.15; tone(820,.5,'sine',.03,1400); }
          if(q==='spiral'){ e.st='spiral'; e.t=ph>=2?3.4:2.8; e.emit=0; e.sa=rand(0,TAU); e.dir=-e.dir||1; tone(140,.8,'sawtooth',.04,90); }
          if(q==='creep'){ e.st='creep'; e.k=ph>=2?12:9; e.emit=.2; e.cx=e.x; e.cy=e.y+50; tone(90,.8,'sawtooth',.05,60); }
          if(q==='spawn'){ e.st='cast'; e.t=.9; if(G.en.filter(o=>!o.dead&&!o.boss).length<5) for(const sd of [-1,1]){ const f=freeNear(RW/2+sd*RW*.33,RH*.5); const m=mkEnemy('spling',f.x,f.y,0); m.hp=m.maxHp=m.hp*.35; m.spawnT=.7; G.en.push(m); } tone(300,.4,'triangle',.05,500); }
          if(q==='bloom'){ e.st='cast'; e.t=1.4; for(let k=0;k<4;k++){ const g=k*TAU/4+rand(-.4,.4), rr=rand(90,150), f=freeNear(clamp(P.x+Math.cos(g)*rr,30,RW-30),clamp(P.y+Math.sin(g)*rr,T*4,RH-30)); G.pf.push({x:f.x,y:f.y,st:'swell',t:1.4,dur:1.4,s:1,sw:0,tmp:true}); } tone(300,.6,'sine',.04,700); }
          if(q==='finale'){ e.st='finale'; e.t=5; e.emit=0; e.k=0; e.sa=rand(0,TAU); tone(70,1.2,'sawtooth',.06,40); }
        } break; }
      case 'webW':{ if(e.t<=0){ const n=18, o=rand(0,TAU); for(let k=0;k<n;k++){ if(k%6===0) continue; bullet(e.x,e.y+10,o+k*TAU/n,150,dm*.5,8); } e.sq=1; sfx('boom',{vol:.3,rate:1.2,min:.05}); e.st='cast'; e.t=.9; } break; }
      case 'spiral':{ e.emit-=dt; if(e.emit<=0){ e.emit=.11; const ar=ph>=2?3:2; for(let k=0;k<ar;k++) bullet(e.x,e.y+10,e.sa+k*TAU/ar,150,dm*.45,7); e.sa+=.23*e.dir; } if(e.t<=0){ e.st='cast'; e.t=.7; } break; }
      case 'creep':{ e.emit-=dt; if(e.emit<=0){ if(e.k<=0){ e.st='cast'; e.t=.6; break; } e.k--; e.emit=.13; const a=Math.atan2(P.y-e.cy,P.x-e.cx); e.cx=clamp(e.cx+Math.cos(a)*46,24,RW-24); e.cy=clamp(e.cy+Math.sin(a)*46,T*1.5,RH-24); G.mk.push({src:'boss16',x:e.cx,y:e.cy,r:34,t:0,dur:.7,dmg:dm*.75}); } break; }
      case 'finale':{ e.emit-=dt; if(e.emit<=0){ e.emit=.13; for(let k=0;k<2;k++) bullet(e.x,e.y+10,e.sa+k*Math.PI,140,dm*.4,7); e.sa+=.21; e.k+=.13; if(e.k>1.3){ e.k=0; for(let q=0;q<3;q++) bossMk(e,P.x+(q?rand(-120,120):P.vx*.8),P.y+(q?rand(-120,120):P.vy*.8),42,1.05,dm*.75,q*.12,q===0?44:0,'boss16'); } } if(e.t<=0){ e.st='cast'; e.t=1.2; } break; }
      default:{ if(e.t<=0){ e.st='idle'; e.t=ph>=2?.45:.6; } }
    } }
});
function capSpots(r,n,seed,col){ cx.fillStyle=col; for(let k=0;k<n;k++){ const a=seed+k*2.4, q=.35+((k*37)%10)/22; cx.beginPath(); cx.arc(Math.cos(a)*r*q,-r*.35+Math.sin(a)*r*q*.35,r*(.09+((k*13)%5)/60),0,TAU); cx.fill(); } }
Object.assign(DR,{
  spling(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, mv=Math.hypot(e.vx,e.vy)>15, s=1+e.sq*.18, am=e.st==='aim', hop=e.st==='hop';
    cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(0,r*.85,r*.9,r*.25,0,0,TAU); cx.fill();
    cx.translate(0,hop?-r*.5:-Math.abs(Math.sin(t*12))*(mv?r*.2:0)); cx.scale((e.face||1)*s,2-s);
    cx.strokeStyle=OUT; cx.lineWidth=2.4; for(const sd of [-1,1]){ const a=mv?Math.sin(t*20+sd)*.5:0; cx.beginPath(); cx.moveTo(sd*r*.25,r*.45); cx.lineTo(sd*r*.35+a*r*.3,r*.85); cx.stroke(); }
    ell(0,r*.2,r*.42,r*.5,F('#efe4d0'),2.4); if(!fl){ ell(-r*.14,r*.12,r*.09,r*.12,'#1a1414',0); ell(r*.16,r*.12,r*.09,r*.12,am?'#ff3a3a':'#1a1414',0); }
    cx.beginPath(); cx.moveTo(-r*1.05,-r*.05); cx.quadraticCurveTo(-r*.95,-r*1.1,0,-r*1.12); cx.quadraticCurveTo(r*.95,-r*1.1,r*1.05,-r*.05); cx.quadraticCurveTo(0,r*.12,-r*1.05,-r*.05); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=2.6; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ capSpots(r,5,e.id,'rgba(240,255,190,.85)'); cx.fillStyle='rgba(255,255,255,.2)'; cx.beginPath(); cx.ellipse(-r*.35,-r*.7,r*.3,r*.12,-.3,0,TAU); cx.fill(); } },
  pcap(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, am=e.st==='lob', sw=am?1-Math.max(0,e.t)/.6:0, s=1+e.sq*.12+sw*.12;
    cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(0,r*.75,r*1.1,r*.3,0,0,TAU); cx.fill(); cx.scale(s,(2-s)*(1+sw*.08));
    cx.beginPath(); cx.moveTo(-r*.95,r*.55); cx.quadraticCurveTo(-r*1.15,-r*.6,0,-r*.95); cx.quadraticCurveTo(r*1.15,-r*.6,r*.95,r*.55); cx.quadraticCurveTo(0,r*.85,-r*.95,r*.55); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='rgba(110,90,60,.35)'; for(let k=0;k<7;k++){ const a=k*.9+e.id, q=.25+((k*7)%5)/9; cx.beginPath(); cx.arc(Math.cos(a)*r*q*.8,-r*.2+Math.sin(a)*r*q*.5,r*.07,0,TAU); cx.fill(); }
      cx.fillStyle='rgba(255,255,240,.28)'; cx.beginPath(); cx.ellipse(-r*.35,-r*.5,r*.3,r*.14,-.4,0,TAU); cx.fill();
      ell(0,-r*.85,r*.22,r*.12,am?'#e8ff9a':'#8a8a5a',2); if(am){ cx.fillStyle='rgba(200,240,110,'+(.3+.3*Math.sin(t*20))+')'; cx.beginPath(); cx.arc(0,-r*.95,r*.45*sw+2,0,TAU); cx.fill(); }
      ell(-r*.3,r*.05,r*.1,r*.13,'#1a1414',0); ell(r*.3,r*.05,r*.1,r*.13,'#1a1414',0); cx.strokeStyle='#1a1414'; cx.lineWidth=2; cx.beginPath(); cx.arc(0,r*.25,r*.15,.2,Math.PI-.2); cx.stroke(); } },
  weaver(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, mv=Math.hypot(e.vx,e.vy)>15, s=1+e.sq*.12, sp=e.st==='spin';
    cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(0,r*.8,r*1.3,r*.3,0,0,TAU); cx.fill(); cx.scale(s,2-s);
    cx.strokeStyle=OUT; cx.lineWidth=3.2; cx.lineCap='round'; for(const sd of [-1,1]) for(let q=0;q<4;q++){ const a=mv?Math.sin(t*16+q*1.6+sd)*.3:Math.sin(t*2+q)*.08, y0=-r*.1+q*r*.2; cx.beginPath(); cx.moveTo(sd*r*.4,y0); cx.quadraticCurveTo(sd*r*1.1,y0-r*.55+a*r,sd*r*1.35,y0+r*.55); cx.stroke(); }
    cx.strokeStyle=F('#e8e0f0'); cx.lineWidth=1.6; for(const sd of [-1,1]) for(let q=0;q<4;q++){ const a=mv?Math.sin(t*16+q*1.6+sd)*.3:Math.sin(t*2+q)*.08, y0=-r*.1+q*r*.2; cx.beginPath(); cx.moveTo(sd*r*.4,y0); cx.quadraticCurveTo(sd*r*1.1,y0-r*.55+a*r,sd*r*1.35,y0+r*.55); cx.stroke(); }
    ell(0,r*.15,r*.7,r*.62,F(col),2.6); if(!fl){ cx.strokeStyle='rgba(150,130,170,.5)'; cx.lineWidth=1; for(let k=0;k<5;k++){ cx.beginPath(); cx.moveTo(-r*.5+k*r*.25,r*.65); cx.lineTo(-r*.45+k*r*.22,-r*.2); cx.stroke(); } }
    cx.beginPath(); cx.moveTo(-r*.75,-r*.25); cx.quadraticCurveTo(0,-r*1.05,r*.75,-r*.25); cx.closePath(); cx.fillStyle=F('#6a5a7e'); cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ capSpots(r*.8,3,e.id,'rgba(200,255,230,.8)'); for(const [x,y] of [[-.28,.05],[-.1,-.02],[.1,-.02],[.28,.05]]) ell(r*x,r*y+r*.1,r*.07,r*.07,sp?'#c8f06a':'#7affd0',0); }
    if(sp&&!fl){ cx.strokeStyle='rgba(240,240,255,.8)'; cx.lineWidth=1.2; cx.beginPath(); cx.moveTo(0,r*.75); cx.lineTo(0,r*1.4+Math.sin(t*20)*3); cx.stroke(); } },
  morel(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, s=1+e.sq*.1, cr=e.st==='crouch', half=e.hp<e.maxHp*.5;
    cx.fillStyle='rgba(0,0,0,.28)'; cx.beginPath(); cx.ellipse(0,r*.85+(e.z||0),r*1.1*(1-Math.min(.5,(e.z||0)/200)),r*.3,0,0,TAU); cx.fill(); cx.scale((e.face||1)*s,(2-s)*(cr?.85:1));
    for(const sd of [-1,1]){ cx.strokeStyle=OUT; cx.lineWidth=7; cx.lineCap='round'; cx.beginPath(); cx.moveTo(sd*r*.45,r*.1); cx.quadraticCurveTo(sd*r*.95,r*.15+Math.sin(t*3+sd)*4,sd*r*.9,r*.6); cx.stroke(); cx.strokeStyle=F('#e8dcc4'); cx.lineWidth=4; cx.stroke(); }
    rrect(cx,-r*.5,-r*.2,r,r*1.05,r*.25); cx.fillStyle=F('#efe2c8'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ ell(-r*.2,r*.25,r*.08,r*.11,'#1a1414',0); ell(r*.2,r*.25,r*.08,r*.11,'#1a1414',0); cx.strokeStyle='#1a1414'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.15,r*.55); cx.lineTo(r*.15,r*.55); cx.stroke(); }
    cx.beginPath(); cx.moveTo(-r*.7,-r*.05); cx.quadraticCurveTo(-r*.85,-r*1.1,0,-r*1.55); cx.quadraticCurveTo(r*.85,-r*1.1,r*.7,-r*.05); cx.closePath(); cx.fillStyle=F(half?'#9a5a3a':col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.save(); cx.clip(); cx.strokeStyle='rgba(40,24,14,.65)'; cx.lineWidth=2.2; for(let y=-r*1.4;y<0;y+=r*.26){ for(let x=-r*.8;x<r*.8;x+=r*.3){ const o=((y/r*4)|0)%2?r*.15:0; cx.beginPath(); cx.ellipse(x+o,y,r*.12,r*.1,0,0,TAU); cx.stroke(); } } cx.restore();
      cx.fillStyle='rgba(200,240,110,'+(.35+.2*Math.sin(t*3))+')'; for(let k=0;k<4;k++){ cx.beginPath(); cx.arc(Math.sin(t*1.3+k*1.7)*r*.6,-r*.4-((t*14+k*20)%(r*1.6)),2.2,0,TAU); cx.fill(); } } },
  boss16(e,col,fl){ const r=e.r, t=G.time, F=c=>fl?'#fff':c, s=1+e.sq*.06, ph=e.ph||0, cast=e.st!=='idle', glow=ph>=2?'#ff9af0':'#c8f06a';
    cx.fillStyle='rgba(0,0,0,.3)'; cx.beginPath(); cx.ellipse(0,r*1.05,r*1.3,r*.3,0,0,TAU); cx.fill();
    if(!fl){ const g=cx.createRadialGradient(0,-r*.5,r*.3,0,-r*.5,r*2.4); g.addColorStop(0,ph>=2?'rgba(255,150,240,.28)':'rgba(200,240,106,.25)'); g.addColorStop(1,'rgba(0,0,0,0)'); cx.fillStyle=g; cx.beginPath(); cx.arc(0,-r*.5,r*2.4,0,TAU); cx.fill(); }
    cx.scale(s,2-s);
    cx.strokeStyle=OUT; cx.lineWidth=3; for(let k=0;k<6;k++){ const a=Math.PI*(.1+k*.16), w=Math.sin(t*2+k)*.1; cx.beginPath(); cx.moveTo(Math.cos(a)*r*.4,r*.75); cx.quadraticCurveTo(Math.cos(a+w)*r*1.05,r*.95,Math.cos(a)*r*1.35,r*1.0+Math.sin(t*3+k)*3); cx.stroke(); }
    rrect(cx,-r*.42,-r*.2,r*.84,r*1.1,r*.3); cx.fillStyle=F('#e8dcd0'); cx.fill(); cx.lineWidth=3.2; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='rgba(150,110,140,.35)'; cx.lineWidth=1.4; for(let k=0;k<4;k++){ cx.beginPath(); cx.moveTo(-r*.3+k*r*.2,r*.85); cx.quadraticCurveTo(-r*.28+k*r*.2,r*.3,-r*.32+k*r*.2,-r*.1); cx.stroke(); }
      ell(-r*.17,r*.18,r*.1,r*.13,'#1a1014',0); ell(r*.17,r*.18,r*.1,r*.13,'#1a1014',0); ell(-r*.17,r*.16,r*.04,r*.05,glow,0); ell(r*.17,r*.16,r*.04,r*.05,glow,0);
      cx.fillStyle='#3a1a2a'; cx.beginPath(); cx.ellipse(0,r*.5,r*.13,cast?r*.12:r*.05,0,0,TAU); cx.fill(); }
    cx.fillStyle=F('#efe0e8'); cx.beginPath(); cx.moveTo(-r*1.4,-r*.15); for(let k=0;k<=16;k++){ const x=-r*1.4+k*r*2.8/16; cx.lineTo(x,-r*.15+(k%2?r*.12:0)+Math.sin(t*2+k)*1.5); } cx.lineTo(r*1.4,-r*.15); cx.closePath(); cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke();
    cx.beginPath(); cx.moveTo(-r*1.5,-r*.2); cx.bezierCurveTo(-r*1.55,-r*1.2,-r*.6,-r*1.55,0,-r*1.55); cx.bezierCurveTo(r*.6,-r*1.55,r*1.55,-r*1.2,r*1.5,-r*.2); cx.quadraticCurveTo(0,-r*.02,-r*1.5,-r*.2); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3.6; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.save(); cx.clip(); cx.fillStyle='rgba(60,20,60,.35)'; cx.beginPath(); cx.ellipse(0,-r*.2,r*1.6,r*.5,0,0,TAU); cx.fill(); cx.fillStyle='rgba(255,255,255,.18)'; cx.beginPath(); cx.ellipse(-r*.6,-r*1.15,r*.55,r*.18,-.25,0,TAU); cx.fill(); cx.restore();
      for(let k=0;k<9;k++){ const a=k*1.9, x=Math.cos(a)*r*(.3+((k*5)%7)/9), y=-r*.75+Math.sin(a)*r*.38, pr=r*(.08+((k*3)%4)/40), pu=.7+.3*Math.sin(t*3+k); cx.fillStyle=glow; cx.globalAlpha=pu; cx.beginPath(); cx.arc(x,y,pr,0,TAU); cx.fill(); cx.globalAlpha=1; }
      for(const [x,sz] of [[-.45,.22],[0,.3],[.45,.22]]){ const bx=r*x, by=-r*1.5+Math.abs(x)*r*.4; cx.fillStyle='#e8dcd0'; cx.fillRect(bx-2,by-2,4,r*sz*.5); cx.beginPath(); cx.ellipse(bx,by-2,r*sz*.55,r*sz*.38,0,Math.PI,0); cx.fillStyle=glow; cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); }
      if(e.tfx>0){ cx.strokeStyle='rgba(255,255,255,'+(e.tfx/1.4)+')'; cx.lineWidth=4; cx.beginPath(); cx.arc(0,-r*.5,r*(2.2-e.tfx*.5),0,TAU); cx.stroke(); } } }
});
/* Gelände Sporengrund */
function terrK16(g,rnd,ph){ if(ph!=='floor') return;
  for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]===2) continue; const x=c*T, y=r*T;
    g.strokeStyle='rgba(230,225,240,.09)'; g.lineWidth=1.1; g.beginPath(); for(let k=0;k<2;k++){ const sx=x+rnd()*T, sy=y+rnd()*T; g.moveTo(sx,sy); g.bezierCurveTo(sx+rnd()*20-10,sy+rnd()*20-10,sx+rnd()*30-15,sy+rnd()*30-15,sx+rnd()*40-20,sy+rnd()*40-20); } g.stroke();
    if(rnd()<.07){ const gx=x+rnd()*T, gy=y+rnd()*T, gr=g.createRadialGradient(gx,gy,1,gx,gy,26); gr.addColorStop(0,'rgba(122,255,208,.16)'); gr.addColorStop(1,'rgba(122,255,208,0)'); g.fillStyle=gr; g.fillRect(gx-26,gy-26,52,52); g.fillStyle='rgba(74,106,90,.7)'; for(let q=0;q<5;q++){ g.beginPath(); g.ellipse(gx+rnd()*14-7,gy+rnd()*10-5,2+rnd()*3,1.4+rnd(),0,0,TAU); g.fill(); } }
    if(rnd()<.35){ g.fillStyle=rnd()<.5?'rgba(200,240,106,.28)':'rgba(122,255,208,.22)'; g.beginPath(); g.arc(x+rnd()*T,y+rnd()*T,1.2+rnd()*1.4,0,TAU); g.fill(); } } }
function dekoK16(g,x,y,k,rnd){
  if(k<.3){ const n=2+((rnd()*3)|0), gl=rnd()<.5?'#7affd0':'#c8f06a'; for(let q=0;q<n;q++){ const mx=x+q*6-n*3, h=4+rnd()*6, cr=2.5+rnd()*2.5; g.strokeStyle='#e8dcd0'; g.lineWidth=1.8; g.beginPath(); g.moveTo(mx,y+3); g.lineTo(mx,y+3-h); g.stroke(); g.fillStyle=gl; g.beginPath(); g.ellipse(mx,y+3-h,cr,cr*.65,0,Math.PI,0); g.fill(); g.strokeStyle=OUT; g.lineWidth=1; g.stroke(); } }
  else if(k<.5){ g.fillStyle='#4a6a5a'; for(let q=0;q<4;q++){ g.beginPath(); g.ellipse(x+rnd()*10-5,y+rnd()*6-3,3+rnd()*3,2,0,0,TAU); g.fill(); } }
  else if(k<.62){ g.fillStyle='#5a5066'; g.strokeStyle=OUT; g.lineWidth=1.3; g.beginPath(); g.ellipse(x,y,4,3,0,0,TAU); g.fill(); g.stroke(); }
  else { g.fillStyle='rgba(20,14,26,.3)'; g.beginPath(); g.ellipse(x,y,6,2.4,0,0,TAU); g.fill(); } }
function waterK16(g,x,y,c,r,rnd){ const gr=g.createLinearGradient(0,y,0,y+T); gr.addColorStop(0,'#6a8a2a'); gr.addColorStop(1,'#4a6a1e'); g.fillStyle=gr; g.fillRect(x,y,T,T);
  if(gAt(c,r-1)!==2){ g.fillStyle='rgba(20,30,10,.5)'; g.fillRect(x,y,T,7); g.fillStyle='rgba(220,255,150,.6)'; g.fillRect(x,y+7,T,2); }
  for(let k=0;k<3;k++){ const bx=x+5+rnd()*30, by=y+12+rnd()*24, br=1.5+rnd()*3.5; g.fillStyle='rgba(210,255,140,.35)'; g.beginPath(); g.arc(bx,by,br,0,TAU); g.fill(); g.strokeStyle='rgba(240,255,200,.5)'; g.lineWidth=1; g.stroke(); } }
function wallK16(g,x,y,c,r,rnd){ const face=gAt(c,r+1)!==1, top=y-FACE;
  g.fillStyle='#3e3044'; g.fillRect(x,top,T,T); g.fillStyle='rgba(0,0,0,.18)'; for(let q=0;q<5;q++){ g.beginPath(); g.ellipse(x+rnd()*T,top+rnd()*T,3+rnd()*5,2+rnd()*3,0,0,TAU); g.fill(); }
  g.strokeStyle='#5a4636'; g.lineWidth=2.2; g.lineCap='round'; g.beginPath(); for(let k=0;k<2;k++){ const sx=x+rnd()*T; g.moveTo(sx,top); g.bezierCurveTo(sx+rnd()*14-7,top+T*.3,sx+rnd()*14-7,top+T*.6,sx+rnd()*16-8,top+T); } g.stroke();
  if(gAt(c,r-1)!==1){ g.fillStyle='#4a6a5a'; g.fillRect(x,top,T,5); g.strokeStyle=OUT; g.lineWidth=1.4; g.strokeRect(x+.5,top+.5,T-1,5); }
  if(face&&rnd()<.4){ const sx=x+6+rnd()*24, sy=top+T*.45+rnd()*T*.3, gl=rnd()<.5?'#c8f06a':'#7affd0'; for(let q=0;q<2;q++){ g.fillStyle=q?gl:'#d8c8b0'; g.strokeStyle=OUT; g.lineWidth=1.4; g.beginPath(); g.ellipse(sx+q*7,sy-q*5,8-q*2,3.5-q,0,Math.PI,0); g.closePath(); g.fill(); g.stroke(); } } }
function rockK16(g,x,y,rnd){ g.fillStyle='rgba(10,5,15,.3)'; g.beginPath(); g.ellipse(x+3,y+12,T*.45,T*.18,0,0,TAU); g.fill(); const q=rnd(), gl=rnd()<.5?'#c8f06a':'#7affd0';
  if(q<.65){ g.fillStyle='#e8dcd0'; g.strokeStyle=OUT; g.lineWidth=3; rrect(g,x-6,y-16,12,28,4); g.fill(); g.stroke();
    g.fillStyle=rnd()<.5?'#9a5a9a':'#6a5a9a'; g.beginPath(); g.moveTo(x-T*.48,y-12); g.bezierCurveTo(x-T*.48,y-T*.62,x+T*.48,y-T*.62,x+T*.48,y-12); g.quadraticCurveTo(x,y-6,x-T*.48,y-12); g.fill(); g.stroke();
    g.fillStyle=gl; for(let k=0;k<5;k++){ g.beginPath(); g.arc(x-T*.3+rnd()*T*.6,y-T*.4+rnd()*T*.22,1.6+rnd()*1.8,0,TAU); g.fill(); } g.fillStyle='rgba(255,255,255,.18)'; g.beginPath(); g.ellipse(x-T*.18,y-T*.44,T*.16,T*.06,-.3,0,TAU); g.fill(); }
  else { g.fillStyle=C.rock2; g.strokeStyle=OUT; g.lineWidth=3; g.beginPath(); g.moveTo(x-T*.42,y+10); g.lineTo(x-T*.36,y-10); g.lineTo(x-T*.1,y-T*.42); g.lineTo(x+T*.22,y-T*.36); g.lineTo(x+T*.42,y-4); g.lineTo(x+T*.36,y+10); g.closePath(); g.fill(); g.stroke();
    for(let k=0;k<3;k++){ const sx=x-10+k*9, sy=y-T*.2+rnd()*8; g.fillStyle='#d8c8b0'; g.beginPath(); g.ellipse(sx,sy,6,2.6,0,Math.PI,0); g.closePath(); g.fill(); g.lineWidth=1.2; g.stroke(); g.fillStyle=gl; g.beginPath(); g.arc(sx,sy-1,1.3,0,TAU); g.fill(); } } }
function bushK16(g,x,y,r){ g.lineCap='round'; for(const [w,col] of [[4.4,OUT],[2.4,'#5a8a6a']]){ g.strokeStyle=col; g.lineWidth=w; for(let k=0;k<6;k++){ const a=-Math.PI/2+(k-2.5)*.34; g.beginPath(); g.moveTo(x,y+r*.4); g.quadraticCurveTo(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.5,x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.2); g.stroke(); } } g.fillStyle='#7affd0'; for(let k=0;k<3;k++){ const a=-Math.PI/2+(k-1)*.6; g.beginPath(); g.arc(x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.2,2,0,TAU); g.fill(); } }
/* Puffpilze und Myzelfäden (Bodenebene) */
function drawK16G(){ if(!C.spore||!G.pf) return; const t=G.time;
  for(const p of G.pf){ if(p.st==='gone'){ cx.fillStyle='rgba(30,20,30,.45)'; cx.beginPath(); cx.ellipse(p.x,p.y+6,12,5,0,0,TAU); cx.fill(); cx.fillStyle='#d8c8b0'; cx.strokeStyle=OUT; cx.lineWidth=1.4; for(const o of [-6,1,7]){ cx.beginPath(); cx.ellipse(p.x+o,p.y+4,2.6,4,o*.05,0,TAU); cx.fill(); cx.stroke(); } continue; }
    const sw=p.st==='swell'?p.sw:0, sc=(p.st==='grow'?p.s:1)*(1+sw*.45)*(1+.04*Math.sin(t*2.2+p.x*.07)), sh=sw>0?Math.sin(t*(30+sw*40))*sw*2.5:0, r=15*sc;
    cx.fillStyle='rgba(0,0,0,.28)'; cx.beginPath(); cx.ellipse(p.x,p.y+9,r*1.05,r*.35,0,0,TAU); cx.fill();
    cx.save(); cx.translate(p.x+sh,p.y);
    if(sw>0){ cx.fillStyle='rgba(200,240,106,'+(.12+sw*.25)+')'; cx.beginPath(); cx.arc(0,-2,r+10+sw*24,0,TAU); cx.fill(); }
    cx.beginPath(); cx.moveTo(-r,6); cx.quadraticCurveTo(-r*1.15,-r*1.1,0,-r*1.1); cx.quadraticCurveTo(r*1.15,-r*1.1,r,6); cx.quadraticCurveTo(0,10,-r,6); cx.fillStyle=sw>.6?'#e8f0a0':'#c890c0'; cx.fill(); cx.lineWidth=2.6; cx.strokeStyle=OUT; cx.stroke();
    cx.fillStyle='rgba(200,240,106,'+(.5+.3*Math.sin(t*3+p.y))+')'; for(let k=0;k<5;k++){ cx.beginPath(); cx.arc(Math.cos(k*1.3)*r*.55,-r*.4+Math.sin(k*1.3)*r*.35,1.8*sc,0,TAU); cx.fill(); }
    cx.fillStyle='rgba(255,255,240,.3)'; cx.beginPath(); cx.ellipse(-r*.35,-r*.65,r*.3,r*.13,-.4,0,TAU); cx.fill();
    cx.fillStyle=sw>0?'#c8f06a':'#8a7a6a'; cx.beginPath(); cx.ellipse(0,-r*1.05,r*.22,r*.1,0,0,TAU); cx.fill(); cx.restore(); }
  for(const h of G.th){ const warn=h.t<h.warn, fade=h.t>h.life-.4?Math.max(0,(h.life-h.t)/.4):1;
    if(warn){ const k=h.t/h.warn; cx.strokeStyle='rgba(240,240,255,'+(.15+.35*k)*(.6+.4*Math.sin(t*24))+')'; cx.lineWidth=1.2; cx.setLineDash([7,7]); cx.beginPath(); cx.moveTo(h.x0,h.y0); cx.lineTo(lerp(h.x0,h.x1,Math.min(1,k*1.6)),lerp(h.y0,h.y1,Math.min(1,k*1.6))); cx.stroke(); cx.setLineDash([]); continue; }
    cx.globalAlpha=fade; cx.strokeStyle='rgba(200,240,106,.35)'; cx.lineWidth=8; cx.beginPath(); cx.moveTo(h.x0,h.y0); cx.lineTo(h.x1,h.y1); cx.stroke();
    cx.strokeStyle='#f4f0ff'; cx.lineWidth=2.6; cx.beginPath(); cx.moveTo(h.x0,h.y0); const L=Math.hypot(h.x1-h.x0,h.y1-h.y0), n=Math.max(2,(L/24)|0), nx=-(h.y1-h.y0)/L, ny=(h.x1-h.x0)/L; for(let k=1;k<=n;k++){ const q=k/n, w=Math.sin(k*2.1+t*3)*2.2*(k<n?1:0); cx.lineTo(lerp(h.x0,h.x1,q)+nx*w,lerp(h.y0,h.y1,q)+ny*w); } cx.stroke();
    cx.fillStyle='#c8f06a'; for(let k=1;k<n;k+=2){ cx.beginPath(); cx.arc(lerp(h.x0,h.x1,k/n),lerp(h.y0,h.y1,k/n),2.4,0,TAU); cx.fill(); } cx.globalAlpha=1; } }
/* Sporenwolken, schwebende Sporen, Dunkelheit (über allem) */
function drawK16O(){ if(!C.spore) return; const cm=G.cam||{x:0,y:0}, t=G.time;
  if(G.sc) for(const c of G.sc){ const R=scR(c); if(R<2) continue; for(let k=0;k<5;k++){ const a=c.sd+k*1.26+t*.25*(k%2?1:-1), ox=Math.cos(a)*R*.35, oy=Math.sin(a)*R*.25, rr=R*(.55+.1*Math.sin(t*1.5+k));
      const gr=cx.createRadialGradient(c.x+ox,c.y+oy,rr*.2,c.x+ox,c.y+oy,rr); gr.addColorStop(0,'rgba(196,230,96,.42)'); gr.addColorStop(.7,'rgba(160,200,70,.22)'); gr.addColorStop(1,'rgba(160,200,70,0)'); cx.fillStyle=gr; cx.beginPath(); cx.arc(c.x+ox,c.y+oy,rr,0,TAU); cx.fill(); }
    cx.strokeStyle='rgba(220,255,150,.35)'; cx.lineWidth=1.5; cx.setLineDash([4,6]); cx.beginPath(); cx.arc(c.x,c.y,R*.82,t*.4,t*.4+TAU); cx.stroke(); cx.setLineDash([]);
    cx.fillStyle='rgba(240,255,190,.75)'; for(let k=0;k<6;k++){ const a=c.sd*3+k*1.05+t*.6, rr=R*(.2+((k*7)%5)/7); cx.beginPath(); cx.arc(c.x+Math.cos(a)*rr,c.y+Math.sin(a)*rr*.7-((t*12+k*9)%14),1.6,0,TAU); cx.fill(); } }
  if(!lite){ for(let i=0;i<16;i++){ const x=cm.x+((i*97.3+t*(6+i%5))%(VW+40))-20, y=cm.y+VH-((i*71.7+t*(10+i%7)*1.5)%(VH+40)); cx.fillStyle=i%3?'rgba(200,240,106,.55)':'rgba(122,255,208,.5)'; cx.beginPath(); cx.arc(x+Math.sin(t+i)*6,y,1.3+(i%3)*.6,0,TAU); cx.fill(); } }
  const g3=cx.createRadialGradient(cm.x+VW/2,cm.y+VH*.55,VH*.3,cm.x+VW/2,cm.y+VH*.55,VH*.78); g3.addColorStop(0,'rgba(0,0,0,0)'); g3.addColorStop(1,'rgba(10,4,16,.5)'); cx.fillStyle=g3; cx.fillRect(cm.x-B,cm.y-B-FACE,VW+2*B,VH+2*B+FACE); }
/* Insel */
