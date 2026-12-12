'use strict';
// Gegnerverhalten BH für K1–K6, Elite, Standardboss + updEnemy (Kapitel-Gegner in kapitel/*.js)
/* ---------- Gegnerverhalten ---------- */
function wander(e,spd,dt){
  e.wt=(e.wt||0)-dt; if(e.wt<=0||e.hitWall){ e.wa=e.hitWall?e.wa+Math.PI+rand(-.8,.8):rand(0,TAU); e.wt=rand(.6,1.4); }
  e.vx=Math.cos(e.wa)*spd; e.vy=Math.sin(e.wa)*spd;
}
const SLR=270;
const BH={
  rival(e,dt){ rivBH(e,dt); },
  blob(e,dt){
    e.t+=dt; const ph=(e.t%.78)/.78; e.hop=ph;
    if(ph<.55){ const d=pathDir(e), s=ED.blob.spd*Math.sin(ph/.55*Math.PI)*1.5; e.vx=d.x*s; e.vy=d.y*s; e.face=d.x<0?-1:1; }
    else { e.vx=e.vy=0; }
  },
  shooter(e,dt){
    e.t-=dt; const d=dist(e,P); e.face=P.x<e.x?-1:1;
    if(e.st==='hide'){ e.vx=e.vy=0; e.sink=Math.min(1,(e.sink||0)+dt*3.2); if(e.sink>=1) e.air=true;
      if(e.t<=0){ let f=null; for(let k=0;k<18;k++){ const a=Math.atan2(e.y-P.y,e.x-P.x)+rand(-1.6,1.6), r=rand(150,240), q=freeNear(P.x+Math.cos(a)*r,P.y+Math.sin(a)*r); if(q.x<24||q.x>RW-24||q.y<24||q.y>RH-24) continue; if(Math.hypot(q.x-P.x,q.y-P.y)>130&&los(q.x,q.y,P.x,P.y,shotSolidT)){ f=q; break; } }
        if(f){ e.x=f.x; e.y=f.y; } e.air=false; e.st='pop'; e.t=.4; burst(e.x,e.y+8,['#dfe9c9','#fff'],6,120); } return; }
    if(e.st==='pop'){ e.vx=e.vy=0; e.sink=Math.max(0,e.t/.4); if(e.t<=0){ e.sink=0; e.st='aim'; e.t=.5; tone(700,.08,'triangle',.04); } return; }
    if(e.st==='move'){
      if(d<110){ e.vx=(e.x-P.x)/d*70; e.vy=(e.y-P.y)/d*70; }
      else if(!los(e.x,e.y,P.x,P.y,shotSolidT)){ const p=pathDir(e); e.vx=p.x*55; e.vy=p.y*55; }
      else wander(e,30,dt);
      if(e.t<=0){ e.cyc=(e.cyc||0)+1;
        if(G.room>=2&&e.cyc%3===0){ e.st='hide'; e.t=.75; e.sink=0; tone(260,.2,'sine',.03,120); }
        else if(d<460&&los(e.x,e.y,P.x,P.y,shotSolidT)){ e.st='aim'; e.t=.6; tone(700,.08,'triangle',.04); } else e.t=.5; }
    } else if(e.st==='aim'){
      e.vx=e.vy=0; e.aimA=Math.atan2(P.y+P.vy*.2-e.y,P.x+P.vx*.2-e.x);
      if(e.t<=0){
        if(G.room>=4&&(e.cyc||0)%2===1){ const f=freeNear(P.x+P.vx*.4,P.y+P.vy*.4); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:30,t:0,dur:.9,dmg:e.dmg*.8,ring:G.room>=10?8:6,sh:{x:e.x,y:e.y-10}}); tone(360,.15,'sine',.05,620); }
        else { const n=G.room>=5?3:1; for(let k=0;k<n;k++) bullet(e.x,e.y-6,e.aimA+(k-(n-1)/2)*.3,180,e.dmg); tone(420,.1,'triangle',.06,200); }
        e.sq=1; e.st='move'; e.t=rand(.9,1.3); }
    }
  },
  charger(e,dt){
    const elite=e.type!=='charger', d=dist(e,P)||1, spd=ED[e.type].spd;
    if(e.st==='idle'){ e.t-=dt; const nx=-(P.y-e.y)/d*e.r*.8, ny=(P.x-e.x)/d*e.r*.8; const see=los(e.x,e.y,P.x,P.y,moveSolid)&&los(e.x+nx,e.y+ny,P.x+nx,P.y+ny,moveSolid)&&los(e.x-nx,e.y-ny,P.x-nx,P.y-ny,moveSolid);
      if(e.hitWall) e.pf=.7; if(e.pf>0) e.pf-=dt;
      if(!see||d>320||e.pf>0){ const p=pathDir(e); e.vx=p.x*spd*1.6; e.vy=p.y*spd*1.6; }
      else { if(!e.side) e.side=Math.random()<.5?-1:1; if(e.hitWall) e.side*=-1; const ux=(P.x-e.x)/d, uy=(P.y-e.y)/d, k=d<150?-.7:.2;
        e.vx=(-uy*e.side+ux*k)*spd*1.4; e.vy=(ux*e.side+uy*k)*spd*1.4; }
      e.face=e.vx<0?-1:1;
      if(e.t<=0){ if(see&&d<(elite?520:390)){ e.st='aim'; e.aimDur=e.t=elite?.55:.65; e.da=Math.atan2(P.y-e.y,P.x-e.x); e.dd=d; tone(560,.12,'triangle',.05,760); } else e.t=.25; } }
    else if(e.st==='aim'){ e.vx=e.vy=0; e.t-=dt;
      if(e.t>.25){ const tx=P.x+P.vx*.3, ty=P.y+P.vy*.3; e.da=Math.atan2(ty-e.y,tx-e.x); e.dd=Math.hypot(tx-e.x,ty-e.y); }
      e.face=Math.cos(e.da)<0?-1:1;
      if(e.t<=0){ e.st='dash'; const sp=elite?520:480; e.t=Math.min(elite?.75:.6,(e.dd+120)/sp); sfx('dash',{vol:.5,rate:1.2}); } }
    else if(e.st==='dash'){ const sp=elite?520:480; e.vx=Math.cos(e.da)*sp; e.vy=Math.sin(e.da)*sp; e.t-=dt;
      if(Math.random()<dt*30) part({x:e.x,y:e.y+e.r*.6,vx:rand(-20,20),vy:rand(-30,0),r:rand(4,7),R:1.6,col:C.desert?'#f3e2b8':'#e9f3d6',life:.35,k:'smoke',drag:3});
      if(e.hitWall||e.t<=0){ const hw=e.hitWall; e.st='stun'; e.t=hw?(elite?.8:.6):.22; e.vx=e.vy=0;
        if(hw){ shake(elite?.3:.12,.4); burst(e.x+Math.cos(e.da)*e.r,e.y+Math.sin(e.da)*e.r,['#dfe9c9','#fff'],8,200); sfx('boom',{vol:.25,rate:1.5,min:.05}); }
        if(elite) ringBullets(e.x,e.y,e.type==='scarab'?16:12,150,e.dmg*.6,rand(0,1)); } }
    else if(e.st==='stun'){ e.vx=e.vy=0; e.t-=dt; if(e.t<=0){ e.st='idle'; e.t=elite?rand(.4,.7):rand(.5,.9); } }
  },
  scarab(e,dt){
    if(e.st==='dig'){ e.vx=e.vy=0; e.t-=dt; e.sink=1-Math.max(0,e.t)/.5; if(Math.random()<dt*30) part({x:e.x+rand(-e.r,e.r),y:e.y+e.r*.6,vx:rand(-60,60),vy:rand(-70,-20),r:rand(6,10),R:1.5,col:'#e8c98f',life:.5,k:'smoke',drag:3});
      if(e.t<=0){ e.st='under'; e.under=true; e.air=true; e.sink=1; e.t=1.15; } return; }
    if(e.st==='under'){ e.vx=e.vy=0; e.t-=dt; const dx=P.x-e.x, dy=P.y-e.y, l=Math.hypot(dx,dy)||1; if(l>8){ e.x+=dx/l*Math.min(l,185*dt); e.y+=dy/l*Math.min(l,185*dt); } e.x=clamp(e.x,30,RW-30); e.y=clamp(e.y,30,RH-30);
      if(Math.random()<dt*25) part({x:e.x+rand(-20,20),y:e.y+rand(-4,10),vx:rand(-40,40),vy:rand(-60,-10),r:rand(5,9),R:1.5,col:'#e8c98f',life:.5,k:'smoke',drag:3});
      if(e.t<=0){ const f=freeNear(e.x,e.y); e.x=f.x; e.y=f.y; e.st='erupt'; e.t=.6; G.mk.push({src:curE&&curE.type,x:e.x,y:e.y,r:60,t:0,dur:e.t,dmg:0}); tone(240,.4,'sine',.07,700); } return; }
    if(e.st==='erupt'){ e.vx=e.vy=0; e.t-=dt; if(e.t<=0){ e.under=false; e.air=false; e.sink=0; e.sq=1; if(dist(e,P)<60+P.hr) hurt(e.dmg);
        ringBullets(e.x,e.y,12,140,e.dmg*.55,rand(0,1)); ring(e.x,e.y,20,90,'#fff4d0',.35,8); burst(e.x,e.y+6,['#e8c98f','#c99a5b','#fff'],22,340,{size:1.3}); shake(.45); sfx('boom',{vol:.6,rate:.9});
        e.st='stun'; e.t=.75; e.blind=0; e.digT=0; } return; }
    if(e.st==='idle'&&e.spawnT<=0){ const see=los(e.x,e.y,P.x,P.y,moveSolid); e.blind=see?Math.max(0,(e.blind||0)-dt*2):(e.blind||0)+dt; e.digT=(e.digT||0)+dt;
      if(e.blind>1.4||e.digT>9){ e.st='dig'; e.t=.5; e.vx=e.vy=0; tone(150,.35,'sawtooth',.05,70); return; } }
    BH.charger(e,dt); },
  whirl(e,dt){
    e.t-=dt;
    if(e.st!=='spin'){ const p=pathDir(e), w=Math.sin(G.time*3+e.id)*.8, sp=ED.whirl.spd; e.vx=(p.x-p.y*w)*sp; e.vy=(p.y+p.x*w)*sp;
      if(e.t<=0){ if(dist(e,P)<430){ e.st='spin'; e.t=1.3; e.emit=0; e.sa=rand(0,TAU); tone(300,.3,'sawtooth',.03,600); } else e.t=.5; } }
    else { e.vx*=.9; e.vy*=.9; e.emit-=dt; if(e.emit<=0){ e.emit=.16; for(let k=0;k<3;k++) bullet(e.x,e.y-8,e.sa+k*TAU/3,125,e.dmg*.8); e.sa+=.45; }
      if(e.t<=0){ e.st='idle'; e.t=rand(1.8,2.6); } }
  },
  boss2(e,dt){ BH.boss(e,dt); },
  gbeetle(e,dt){ e.life-=dt; e.t-=dt; if(Math.random()<dt*10) part({x:e.x+rand(-12,12),y:e.y-rand(0,16),vx:0,vy:-30,r:rand(1.5,3),col:pick(['#fff','#ffe066','#7fe8ff']),life:.5,k:'spark',drag:1});
    if(e.st==='dig'){ e.vx=e.vy=0; e.sink=1-Math.max(0,e.t)/.6; if(e.t<=0){ e.dead=true; burst(e.x,e.y,['#e8c98f','#fff'],10,160); banner('Entkommen!','Der Kristallkäfer ist weg'); sfx('close',{vol:.5}); } return; }
    if(e.life<=0){ e.st='dig'; e.t=.6; tone(300,.4,'sine',.05,120); return; }
    if(e.t<=0){ e.t=.28; let best=null, bs=-1e9; for(let k=0;k<12;k++){ const a=k*TAU/12, l=rayLen(e.x,e.y,a,90); if(l<40) continue; const nx=e.x+Math.cos(a)*l, ny=e.y+Math.sin(a)*l, sc=Math.hypot(nx-P.x,ny-P.y)+l*.6+rand(0,40); if(sc>bs){ bs=sc; best=a; } }
      if(best!=null){ e.da=best; } }
    const sp=ED.gbeetle.spd*(dist(e,P)<150?1.15:.8); e.vx=Math.cos(e.da||0)*sp; e.vy=Math.sin(e.da||0)*sp; e.face=e.vx<0?-1:1; },
  snail(e,dt){ const p=pathDir(e); e.vx=p.x*ED.snail.spd; e.vy=p.y*ED.snail.spd; e.face=P.x<e.x?-1:1; e.t-=dt;
    if(e.t<=0){ e.t=.32; if(G.pz.length<70) G.pz.push({src:curE&&curE.type,x:e.x,y:e.y+e.r*.5,r:16,t:0,life:3,dmg:e.dmg*.55}); } },
  bat(e,dt){ e.t-=dt; e.fly=true; e.face=P.x<e.x?-1:1;
    if(e.st==='idle'||e.st==='circle'){ e.st='circle'; e.oa=(e.oa==null?Math.atan2(e.y-P.y,e.x-P.x):e.oa)+dt*1.6*(e.id%2?1:-1); const tx=P.x+Math.cos(e.oa)*150, ty=P.y+Math.sin(e.oa)*150, dx=tx-e.x, dy=ty-e.y, l=Math.hypot(dx,dy)||1;
      e.vx=dx/l*Math.min(ED.bat.spd,l*4); e.vy=dy/l*Math.min(ED.bat.spd,l*4); if(e.t<=0){ e.st='aim'; e.aimDur=e.t=.5; e.da=Math.atan2(P.y-e.y,P.x-e.x); e.vx=e.vy=0; tone(900,.12,'square',.03,1300); } }
    else if(e.st==='aim'){ e.vx=e.vy=0; if(e.t>.2) e.da=Math.atan2(P.y-e.y,P.x-e.x); if(e.t<=0){ e.st='dash'; e.t=.55; sfx('dash',{vol:.35,rate:1.4,min:.05}); } }
    else if(e.st==='dash'){ e.vx=Math.cos(e.da)*430; e.vy=Math.sin(e.da)*430; if(e.t<=0){ e.st='circle'; e.t=rand(1.4,2.2); e.oa=null; } } },
  guard(e,dt){ e.t-=dt; const ta=Math.atan2(P.y-e.y,P.x-e.x); e.fa=e.fa==null?ta:e.fa; let d=((ta-e.fa+Math.PI*3)%TAU)-Math.PI; e.fa+=clamp(d,-.45*dt,.45*dt); if(e.open>0) e.open-=dt; e.face=Math.cos(e.fa)<0?-1:1;
    if(e.st==='idle'){ const p=pathDir(e); e.vx=p.x*ED.guard.spd; e.vy=p.y*ED.guard.spd; if(e.t<=0){ if(dist(e,P)<320){ e.st='wind'; e.t=.5; e.vx=e.vy=0; tone(300,.2,'sawtooth',.04,150); } else e.t=.5; } }
    else if(e.st==='wind'){ e.vx=e.vy=0; if(e.t<=0){ for(let k=-1;k<=1;k++) bullet(e.x,e.y-6,e.fa+k*.28,160,e.dmg*.7); e.sq=1; e.st='idle'; e.t=rand(1.8,2.4); e.open=1.2; } } },
  brute(e,dt){ BH.colossus(e,dt); },
  boss6(e,dt){ const p2=e.p2; e.t-=dt; if(e.inv>0) e.inv-=dt;
    if(!p2&&e.hp<e.maxHp*.5&&e.st!=='diveO'&&e.st!=='diveI'){ e.p2=true; e.st='roar'; e.t=1.2; e.inv=1.2; e.vx=e.vy=0; e.alpha=1; e.air=false; sfx('bell',{vol:.8,rate:.55}); tone(60,1,'sawtooth',.1,35); shake(.7);  G.bl=[]; G.ln=[]; G.mk=[];G.bm=[]; ring(e.x,e.y,10,170,'#8fe07a',.5,8); return; }
    switch(e.st){
      case 'idle':{ const d=dist(e,P), spd=ED.boss6.spd*(p2?1.25:1); e.face=P.x<e.x?-1:1; const a=Math.atan2(P.y-e.y,P.x-e.x);
        if(d>200){ e.vx=Math.cos(a)*spd; e.vy=Math.sin(a)*spd; } else { e.vx=Math.cos(a+1.4)*spd*.6; e.vy=Math.sin(a+1.4)*spd*.6; }
        if(e.t<=0){ if(!e.seq.length) e.seq=(p2?['spores','spray','roots','dive','spores','summon','spray']:['spores','spray','roots','dive']).sort(()=>Math.random()-.5);
          const q=e.seq.shift(); e.vx=e.vy=0;
          if(q==='spores'){ e.st='cast'; e.t=1.2; const n=p2?7:5; for(let k=0;k<n;k++){ const f=freeNear(P.x+(k?rand(-140,140):P.vx*.4),P.y+(k?rand(-140,140):P.vy*.4)); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:44,t:-k*.1,dur:1.1,dmg:e.dmg*.8,poison:true}); } tone(220,.4,'sine',.06,120); }
          if(q==='spray'){ e.st='spray'; e.k=p2?4:3; e.emit=0; }
          if(q==='roots'){ e.st='cast'; e.t=1.4; const r0=clamp(Math.floor(P.y/T),1,ROWS-2), c0=clamp(Math.floor(P.x/T),0,COLS-1); G.ln.push({src:curE&&curE.type,o:'h',y:r0*T+T/2,w:T,t:0,dur:.95,dmg:e.dmg*.8}); G.ln.push({src:curE&&curE.type,x:c0*T+T/2,w:T,t:-.2,dur:.95,dmg:e.dmg*.8}); if(p2){ G.ln.push({src:curE&&curE.type,o:'h',y:clamp(r0+3,1,ROWS-2)*T+T/2,w:T,t:-.4,dur:.95,dmg:e.dmg*.8}); G.ln.push({src:curE&&curE.type,o:'h',y:clamp(r0-3,1,ROWS-2)*T+T/2,w:T,t:-.4,dur:.95,dmg:e.dmg*.8}); } tone(110,.5,'sawtooth',.05,70); }
          if(q==='dive'){ e.st='diveO'; e.t=.6; tone(90,.5,'sine',.08,50); burst(e.x,e.y,['#3d5a4a','#8fe07a'],16,200); }
          if(q==='summon'){ e.st='cast'; e.t=.9; for(const sd of [-1,1]){ const f=freeNear(e.x+sd*90,e.y+30); const m=mkEnemy(pick(['wraith','snail']),f.x,f.y,0); m.spawnT=.6; G.en.push(m); } tone(300,.3,'sine',.07,160); }
        } break; }
      case 'spray':{ e.vx=e.vy=0; e.emit-=dt; if(e.emit<=0&&e.k>0){ e.k--; e.emit=.42; const a=Math.atan2(P.y-e.y,P.x-e.x), n=p2?9:7; for(let i=0;i<n;i++) bullet(e.x,e.y-10,a+(i-(n-1)/2)*.17,150+(e.k%2)*25,e.dmg*.5,9); noise(.15,.07,700,'lowpass'); e.sq=1; }
        if(e.k<=0&&e.emit<=0){ e.st='idle'; e.t=p2?.6:.9; } break; }
      case 'diveO':{ e.vx=e.vy=0; e.alpha=Math.max(0,e.t/.6); if(e.t<=0){ e.air=true; e.tx=P.x; e.ty=P.y; G.mk.push({src:curE&&curE.type,x:P.x,y:P.y,r:70,t:0,dur:.9,dmg:e.dmg*.9,poison:true}); e.st='diveI'; e.t=.9; } break; }
      case 'diveI':{ e.vx=e.vy=0; if(e.t<=0){ const f=freeNear(e.tx,e.ty); e.x=f.x; e.y=f.y; e.alpha=1; e.air=false; ringBullets(e.x,e.y,p2?14:10,140,e.dmg*.45,rand(0,1)); shake(.4); burst(e.x,e.y,['#3d5a4a','#8fe07a','#fff'],22,280); e.st='idle'; e.t=.8; } break; }
      case 'cast': case 'roar':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=p2?.5:.8; } break; }
    } },
  spark(e,dt){ e.t-=dt; e.fly=true; e.face=P.x<e.x?-1:1; e.oa=(e.oa==null?Math.atan2(e.y-P.y,e.x-P.x):e.oa)+dt*.9*(e.id%2?1:-1);
    const R0=170+Math.sin(G.time*1.3+e.id)*40, tx=clamp(P.x+Math.cos(e.oa)*R0,30,RW-30), ty=clamp(P.y+Math.sin(e.oa)*R0,30,RH-30), dx=tx-e.x, dy=ty-e.y, l=Math.hypot(dx,dy)||1;
    e.vx=dx/l*Math.min(ED.spark.spd,l*3)+Math.sin(G.time*7+e.id)*30; e.vy=dy/l*Math.min(ED.spark.spd,l*3)+Math.cos(G.time*6+e.id)*30;
    if(e.t<=0){ e.t=rand(2.4,3.2); const f=freeNear(P.x+P.vx*.35,P.y+P.vy*.35); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:34,t:0,dur:.8,dmg:e.dmg,bolt:true}); e.sq=1; tone(1200,.12,'square',.03,1800); } },
  pylon(e,dt){ e.vx=e.vy=0; e.t-=dt; let pt=null,bd=1e9; for(const o of G.en) if(o!==e&&o.type==='pylon'&&!o.dead&&o.spawnT<=0){ const d=dist(o,e); if(d<bd&&d<340){ bd=d; pt=o; } }
    e.pt=pt; const old=e.bs||0;
    if(pt&&e.spawnT<=0){ if(e.id<pt.id){ const ph=(G.time+e.id*.37)%3.6; e.bs=ph<1.1?1:ph<2.3?2:0;
        if(e.bs===2){ if(old!==2){ noise(.3,.1,3000,'highpass'); tone(150,.3,'sawtooth',.04,90); }
          const ax=e.x, ay=e.y-10, bx=pt.x, by=pt.y-10, vx=bx-ax, vy=by-ay, L2=vx*vx+vy*vy||1, q=clamp(((P.x-ax)*vx+(P.y-ay)*vy)/L2,0,1), d=Math.hypot(P.x-(ax+vx*q),P.y-(ay+vy*q)); if(d<10+P.hr*.55) hurt(e.dmg*.8); } }
      else e.bs=0; }
    else { e.bs=0; if(e.t<=0){ e.t=rand(2.2,2.8); ringBullets(e.x,e.y-20,8,120,e.dmg*.6,rand(0,1)); e.sq=1; tone(700,.15,'triangle',.04,400); } } },
  boss5(e,dt){ const p2=e.p2; e.t-=dt; if(e.inv>0) e.inv-=dt; e.fly=true;
    if(!p2&&e.hp<e.maxHp*.5&&e.st!=='blinkO'&&e.st!=='blinkI'){ e.p2=true; e.st='roar'; e.t=1.1; e.inv=1.1; e.vx=e.vy=0; e.alpha=1; e.air=false; sfx('bell',{vol:.8,rate:.65}); tone(70,.9,'sawtooth',.1,40); shake(.7);  G.bl=[]; G.ln=[]; G.mk=[];G.bm=[]; G.flashT=.25; ring(e.x,e.y,10,160,'#ffe66a',.5,8); return; }
    switch(e.st){
      case 'idle':{ const d=dist(e,P); e.face=P.x<e.x?-1:1; const spd=ED.boss5.spd*(p2?1.25:1);
        if(d>220){ const a=Math.atan2(P.y-e.y,P.x-e.x); e.vx=Math.cos(a)*spd; e.vy=Math.sin(a)*spd; } else { const a=Math.atan2(P.y-e.y,P.x-e.x)+Math.PI/2*(e.id%2?1:-1); e.vx=Math.cos(a)*spd*.7; e.vy=Math.sin(a)*spd*.7+(e.y>RH*.55?-spd*.5:0); }
        if(e.t<=0){ if(!e.seq.length) e.seq=(p2?['strike','spiral','cross','blink','strike','summon','spiral']:['strike','spiral','cross','blink']).sort(()=>Math.random()-.5);
          const a=e.seq.shift(); e.vx=e.vy=0;
          if(a==='strike'){ e.st='cast'; e.t=1.25; const n=p2?10:6; for(let k=0;k<n;k++){ const f=freeNear(P.x+(k?rand(-130,130):P.vx*.35),P.y+(k?rand(-130,130):P.vy*.35)); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:40,t:-k*.1,dur:p2?rand(.8,1.05):rand(.9,1.15),dmg:e.dmg*.85,bolt:true}); } tone(1300,.3,'square',.04,500); }
          if(a==='cross'){ e.st='cast'; e.t=1.3; const c0=clamp(Math.floor(P.x/T),0,COLS-1), r0=clamp(Math.floor(P.y/T),1,ROWS-2); G.ln.push({src:curE&&curE.type,x:c0*T+T/2,w:T,t:0,dur:.9,dmg:e.dmg*.8}); G.ln.push({src:curE&&curE.type,o:'h',y:r0*T+T/2,w:T,t:-.15,dur:.9,dmg:e.dmg*.8});
            if(p2){ for(const dc of [-4,4]){ const c=c0+dc; if(c>=0&&c<COLS) G.ln.push({src:curE&&curE.type,x:c*T+T/2,w:T,t:-.35,dur:.9,dmg:e.dmg*.8}); } } tone(900,.4,'sawtooth',.04,300); }
          if(a==='spiral'){ e.st='spiral'; e.k=p2?34:24; e.emit=0; e.sa=rand(0,TAU); if(p2) for(let k=0;k<3;k++){ const f=freeNear(P.x+rand(-110,110),P.y+rand(-110,110)); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:40,t:-.5-k*.45,dur:1.05,dmg:e.dmg*.85,bolt:true}); } }
          if(a==='blink'){ e.st='blinkO'; e.t=.4; tone(1000,.3,'sine',.04,400); }
          if(a==='summon'){ e.st='cast'; e.t=.8; for(const sd of [-1,1]){ const f=freeNear(e.x+sd*80,e.y+20); const m=mkEnemy('spark',f.x,f.y,0); m.spawnT=.5; G.en.push(m); } tone(330,.3,'sine',.07,180); }
        } break; }
      case 'spiral':{ e.vx=e.vy=0; e.emit-=dt; if(e.emit<=0&&e.k>0){ e.k--; e.emit=.09; const arms=p2?4:3; for(let k=0;k<arms;k++) bullet(e.x,e.y-14,e.sa+k*TAU/arms,p2?155:145,e.dmg*.5,8); e.sa+=.23; if(e.k%4===0) tone(500+e.k*10,.06,'triangle',.03,700); }
        if(e.k<=0){ e.st='idle'; e.t=p2?.45:.75; } break; }
      case 'blinkO':{ e.vx=e.vy=0; e.alpha=Math.max(0,e.t/.4); if(e.t<=0){ e.air=true; const ox=e.x, oy=e.y; let f=null; for(let k=0;k<20;k++){ const q=freeNear(rand(60,RW-60),rand(60,RH*.6)); if(Math.hypot(q.x-P.x,q.y-P.y)>170){ f=q; break; } } if(f){ e.x=f.x; e.y=f.y; } G.mk.push({src:curE&&curE.type,x:ox,y:oy,r:56,t:0,dur:.5,dmg:e.dmg*.7,bolt:true}); e.st='blinkI'; e.t=.45; burst(e.x,e.y,['#fff6a0','#fff'],12,180); } break; }
      case 'blinkI':{ e.vx=e.vy=0; e.alpha=1-Math.max(0,e.t)/.45; if(e.t<=0){ e.alpha=1; e.air=false; ringBullets(e.x,e.y,p2?16:12,150,e.dmg*.5,rand(0,1)); noise(.2,.1,2500,'highpass'); e.st='idle'; e.t=.6; } break; }
      case 'cast': case 'roar':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=p2?.35:.6; } break; }
    } },
  boss4(e,dt){ const p2=e.p2; e.t-=dt; if(e.inv>0) e.inv-=dt;
    if(!p2&&e.hp<e.maxHp*.5){ e.p2=true; e.st='roar'; e.t=1.1; e.inv=1.1; e.vx=e.vy=0; sfx('bell',{vol:.8,rate:.6}); tone(80,.9,'sawtooth',.1,40); shake(.7);  G.bl=[]; G.ln=[]; ring(e.x,e.y,10,170,'#ff8a3d',.5,8); return; }
    switch(e.st){
      case 'idle':{ const d=dist(e,P), spd=ED.boss4.spd*(p2?1.25:1); e.face=P.x<e.x?-1:1;
        if(d>220){ const p=pathDir(e); e.vx=p.x*spd; e.vy=p.y*spd; } else if(d<140){ const a=Math.atan2(e.y-P.y,e.x-P.x); e.vx=Math.cos(a)*spd; e.vy=Math.sin(a)*spd; } else { const a=Math.atan2(P.y-e.y,P.x-e.x)+Math.PI/2; e.vx=Math.cos(a)*spd*.5; e.vy=Math.sin(a)*spd*.5; }
        if(e.t<=0){ if(!e.seq.length) e.seq=(p2?['eruption','fireballs','lavawave','summon','fireballs']:['eruption','fireballs','lavawave']).sort(()=>Math.random()-.5); const a=e.seq.shift(); e.vx=e.vy=0;
          if(a==='eruption'){ e.st='cast'; e.t=1.6; const n=p2?11:7; for(let k=0;k<n;k++){ const f=freeNear(P.x+(k?rand(-170,170):P.vx*.3),P.y+(k?rand(-170,170):P.vy*.3)); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:46,t:-k*.1,dur:rand(.95,1.3),dmg:e.dmg*.8,sh:{x:e.x,y:e.y-60}}); } tone(200,.4,'sine',.08,600); }
          if(a==='fireballs'){ e.st='cast'; e.t=1; const n=p2?5:3, a0=Math.atan2(P.y-e.y,P.x-e.x); for(let k=0;k<n;k++){ bullet(e.x,e.y-14,a0+(k-(n-1)/2)*.35,115,e.dmg*.7,15); const b=G.bl[G.bl.length-1]; b.sp=p2?10:8; b.st=rand(.9,1.3); b.fire=true; } tone(260,.3,'sawtooth',.06,120); }
          if(a==='lavawave'){ e.st='cast'; e.t=2.6; let gx=P.x; for(let k=0;k<7;k++){ const rr=1+k*2; if(rr>=ROWS-1) break; gx=clamp(gx+rand(-90,90),60,RW-60); G.ln.push({src:curE&&curE.type,o:'h',y:rr*T+T/2,w:T,t:-k*.28,dur:.8,dmg:e.dmg*.8,gx,gw:92}); } tone(150,.5,'sawtooth',.06,80); }
          if(a==='summon'){ e.st='cast'; e.t=.8; for(const sd of [-1,1]){ const f=freeNear(e.x+sd*80,e.y+20); const m=mkEnemy('bat',f.x,f.y,0); m.spawnT=.5; G.en.push(m); } tone(330,.3,'sine',.07,180); }
        } break; }
      case 'cast': case 'roar':{ e.vx=e.vy=0; if(p2&&e.st==='cast') e.t-=dt*.3; if(e.t<=0){ e.st='idle'; e.t=p2?.25:.55; } break; }
    } },
  wraith(e,dt){ e.t-=dt; e.vx=e.vy=0; e.face=P.x<e.x?-1:1;
    if(e.st==='idle'){ e.alpha=1; if(e.t<=0){ e.st='fade'; e.t=.35; tone(900,.25,'sine',.025,1400); } }
    else if(e.st==='fade'){ e.alpha=Math.max(0,e.t/.35); if(e.t<=0){ e.air=true; e.st='gone'; e.t=rand(.35,.6); } }
    else if(e.st==='gone'){ e.alpha=0; if(e.t<=0){ let b=null; for(let k=0;k<16;k++){ const a=rand(0,TAU), d=rand(115,185), f=freeNear(P.x+Math.cos(a)*d,P.y+Math.sin(a)*d); if(f.x<24||f.x>RW-24||f.y<24||f.y>RH-24||Math.hypot(f.x-P.x,f.y-P.y)<95) continue; if(los(f.x,f.y,P.x,P.y,shotSolidT)){ b=f; break; } }
        if(b){ e.x=b.x; e.y=b.y; } e.air=false; e.st='appear'; e.t=.5; burst(e.x,e.y,['#bfe8ff','#fff'],8,140); } }
    else if(e.st==='appear'){ e.alpha=1-Math.max(0,e.t)/.5; if(e.t<=0){ e.alpha=1; const n=G.room>=15?5:3, a0=Math.atan2(P.y-e.y,P.x-e.x); for(let k=0;k<n;k++) bullet(e.x,e.y-6,a0+(k-(n-1)/2)*.22,170,e.dmg*.8); tone(620,.12,'triangle',.05,300); e.sq=1; e.st='idle'; e.t=rand(1.6,2.3); } }
  },
  golem(e,dt){ e.t-=dt;
    if(e.st==='idle'){ const p=pathDir(e); e.vx=p.x*ED.golem.spd; e.vy=p.y*ED.golem.spd; e.face=P.x<e.x?-1:1; if(e.t<=0){ if(dist(e,P)<170){ e.st='wind'; e.t=.6; e.vx=e.vy=0; tone(160,.4,'sawtooth',.04,90); } else e.t=.4; } }
    else if(e.st==='wind'){ e.vx=e.vy=0; if(e.t<=0){ ringBullets(e.x,e.y,G.room>=15?12:10,120,e.dmg*.6,rand(0,1)); e.sq=1; shake(.15); sfx('boom',{vol:.3,rate:1.3,min:.05}); burst(e.x,e.y+10,['#dff4ff','#fff'],10,200); e.st='idle'; e.t=rand(1.8,2.6); } }
  },
  shard(e,dt){ const p=pathDir(e), w=Math.sin(G.time*6+e.id)*.4; e.vx=(p.x-p.y*w)*ED.shard.spd; e.vy=(p.y+p.x*w)*ED.shard.spd; e.face=P.x<e.x?-1:1; },
  colossus(e,dt){ e.t-=dt; const half=e.hp<e.maxHp*.5;
    switch(e.st){
      case 'idle':{ const p=pathDir(e); e.vx=p.x*ED.colossus.spd*(half?1.3:1); e.vy=p.y*ED.colossus.spd*(half?1.3:1); e.face=P.x<e.x?-1:1;
        if(e.t<=0){ e.vx=e.vy=0; if(!e.seq.length) e.seq=['throw','stomp','throw','stomp','spikes'].sort(()=>Math.random()-.5); const a=e.seq.shift();
          if(a==='throw'){ e.st='cast'; e.t=.75; const n=half?5:3; for(let k=0;k<n;k++){ const f=freeNear(P.x+(k?rand(-110,110):P.vx*.35),P.y+(k?rand(-110,110):P.vy*.35)); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:46,t:-k*.12,dur:1.1,dmg:e.dmg*.9,sh:{x:e.x,y:e.y-50}}); } tone(220,.3,'sine',.07,520); }
          if(a==='stomp'){ e.st='stompW'; e.t=.62; G.mk.push({src:curE&&curE.type,x:e.x,y:e.y,r:96,t:0,dur:.62,dmg:0}); tone(120,.6,'sawtooth',.06,60); }
          if(a==='spikes'){ e.st='cast'; e.t=1.3; const c0=clamp(Math.floor(P.x/T),0,COLS-1); for(const [k,dc] of [[0,0],[1,-3],[2,3]].concat(half?[[3,-6],[4,6]]:[])){ const c=c0+dc; if(c<0||c>=COLS) continue; G.ln.push({src:curE&&curE.type,x:c*T+T/2,w:T,t:-k*.14,dur:.9,dmg:e.dmg*.8}); } tone(700,.3,'triangle',.05,1100); }
        } break; }
      case 'stompW':{ e.vx=e.vy=0; e.face=P.x<e.x?-1:1; if(e.t<=0){ if(dist(e,P)<96+P.hr) hurt(e.dmg); ringBullets(e.x,e.y,18,140,e.dmg*.5,rand(0,1)); ringBullets(e.x,e.y,18,95,e.dmg*.5,rand(0,1)); ring(e.x,e.y,20,100,'#fff',.35,8); burst(e.x,e.y+10,['#dff4ff','#fff','#8fc8ef'],24,340,{size:1.4}); shake(.5); sfx('boom',{vol:.65,rate:.85}); e.sq=1; e.st='cast'; e.t=.5; } break; }
      case 'cast':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=rand(.4,.7); } break; }
    }
  },
  boss3(e,dt){ const p2=e.p2; e.t-=dt; if(e.inv>0) e.inv-=dt;
    if(!p2&&e.hp<e.maxHp*.5&&e.st!=='blinkO'&&e.st!=='blinkI'){ e.p2=true; e.st='roar'; e.t=1.1; e.inv=1.1; e.vx=e.vy=0; e.alpha=1; e.air=false; sfx('bell',{vol:.8,rate:.7}); tone(90,.9,'sawtooth',.1,45); shake(.7);  G.bl=[]; G.ln=[]; ring(e.x,e.y,10,160,'#9fe4ff',.5,8); return; }
    switch(e.st){
      case 'idle':{ const d=dist(e,P); e.face=P.x<e.x?-1:1; const spd=ED.boss3.spd*(p2?1.25:1);
        if(d>210){ const p=pathDir(e); e.vx=p.x*spd; e.vy=p.y*spd; } else if(d<140){ const a=Math.atan2(e.y-P.y,e.x-P.x)+Math.sin(G.time)*.6; e.vx=Math.cos(a)*spd; e.vy=Math.sin(a)*spd; } else { const a=Math.atan2(P.y-e.y,P.x-e.x)+Math.PI/2; e.vx=Math.cos(a)*spd*.6; e.vy=Math.sin(a)*spd*.6; }
        if(e.t<=0){ if(!e.seq.length) e.seq=(p2?['icicles','nova','shards','blink','icicles','summon']:['icicles','nova','shards','blink']).sort(()=>Math.random()-.5);
          const a=e.seq.shift(); e.vx=e.vy=0;
          if(a==='icicles'){ e.st='cast'; e.t=1.35; const c0=clamp(Math.floor(P.x/T),0,COLS-1), cols=[c0]; while(cols.length<(p2?5:4)){ const free=[]; for(let c=0;c<COLS;c++) if(!cols.some(q=>Math.abs(q-c)<2)) free.push(c); if(!free.length) break; cols.push(free[(Math.random()*free.length)|0]); }
            cols.forEach((c,k)=>G.ln.push({src:curE&&curE.type,x:c*T+T/2,w:T,t:-k*.12,dur:.85,dmg:e.dmg*.8}));
            if(p2){ const r0=clamp(Math.floor(P.y/T),1,ROWS-2); G.ln.push({src:curE&&curE.type,o:'h',y:r0*T+T/2,w:T,t:-.5,dur:.95,dmg:e.dmg*.8}); }
            tone(880,.4,'triangle',.05,1300); }
          if(a==='nova'){ e.st='nova'; e.waves=p2?4:3; e.emit=.25; e.gap=Math.atan2(P.y-e.y,P.x-e.x)+rand(1,2)*(Math.random()<.5?1:-1); }
          if(a==='shards'){ e.st='cast'; e.t=.9; const n=p2?7:5, a0=Math.atan2(P.y-e.y,P.x-e.x); for(let k=0;k<n;k++) bullet(e.x,e.y-14,a0+(k-(n-1)/2)*.3,190,e.dmg*.6,10,2); tone(500,.2,'square',.04,900); }
          if(a==='blink'){ e.st='blinkO'; e.t=.4; tone(1000,.3,'sine',.04,400); }
          if(a==='summon'){ e.st='cast'; e.t=.8; for(const s of [-1,1]){ const f=freeNear(e.x+s*80,e.y+20); const m=mkEnemy('wraith',f.x,f.y,0); m.spawnT=.5; G.en.push(m); } tone(330,.3,'sine',.07,180); }
        } break; }
      case 'nova':{ e.vx=e.vy=0; e.emit-=dt;
        if(e.emit<=0&&e.waves>0){ e.waves--; e.emit=p2?.55:.7; const n=30; for(let k=4;k<n;k++) bullet(e.x,e.y-10,e.gap+k*TAU/n,128,e.dmg*.5,8); e.gap+=(p2?.9:.7)*(e.waves%2?1:-1); tone(300,.2,'triangle',.05,600); }
        if(e.waves<=0&&e.emit<=0){ e.st='idle'; e.t=p2?.6:.9; } break; }
      case 'blinkO':{ e.vx=e.vy=0; e.alpha=Math.max(0,e.t/.4); if(e.t<=0){ e.air=true; let f=null; for(let k=0;k<20;k++){ const q=freeNear(rand(60,RW-60),rand(60,RH*.6)); if(Math.hypot(q.x-P.x,q.y-P.y)>170){ f=q; break; } } if(f){ e.x=f.x; e.y=f.y; } e.st='blinkI'; e.t=.45; burst(e.x,e.y,['#bfe8ff','#fff'],12,180); } break; }
      case 'blinkI':{ e.vx=e.vy=0; e.alpha=1-Math.max(0,e.t)/.45; if(e.t<=0){ e.alpha=1; e.air=false; ringBullets(e.x,e.y,p2?16:12,150,e.dmg*.5,rand(0,1)); sfx('freeze',{vol:.5}); e.st='idle'; e.t=.6; } break; }
      case 'cast': case 'roar':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=(p2?.5:.8)*(e.type==='boss'?1:.7); } break; }
    }
  },
  jumper(e,dt){
    if(e.st==='idle'){ e.vx=e.vy=0; e.t-=dt; e.face=P.x<e.x?-1:1; if(e.t<=0){ e.st='crouch'; e.t=.38; } }
    else if(e.st==='crouch'){ e.t-=dt; if(e.t<=0){
      let tx=P.x+P.vx*.25, ty=P.y+P.vy*.25; const dx=tx-e.x, dy=ty-e.y, l=Math.hypot(dx,dy); if(l>260){ tx=e.x+dx/l*260; ty=e.y+dy/l*260; }
      const f=freeNear(tx,ty); e.sx=e.x; e.sy=e.y; e.tx=f.x; e.ty=f.y; e.st='jump'; e.jt=0; e.air=true;
      G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:36,t:0,dur:.7,dmg:0}); tone(300,.25,'sine',.05,700); } }
    else if(e.st==='jump'){ e.jt+=dt; const p=Math.min(1,e.jt/.7); e.x=lerp(e.sx,e.tx,p); e.y=lerp(e.sy,e.ty,p); e.z=Math.sin(p*Math.PI)*75; e.vx=e.vy=0;
      if(p>=1){ e.air=false; e.z=0; e.st='idle'; e.t=rand(1.1,1.6); e.sq=1;
        if(dist(e,P)<36+P.hr) hurt(e.dmg);
        ringBullets(e.x,e.y,G.room>=7?10:8,130,e.dmg*.75,rand(0,1));
        burst(e.x,e.y+8,['#dfe9c9','#fff'],10,200); ring(e.x,e.y,10,44,'#fff',.25,4); shake(.12); sfx('boom',{vol:.3,rate:1.6,min:.05}); } }
  },
  mortar(e,dt){
    e.vx=e.vy=0; e.t-=dt; e.face=P.x<e.x?-1:1;
    if(e.st==='idle'&&e.t<=0){ e.st='charge'; e.t=.5; }
    else if(e.st==='charge'&&e.t<=0){
      const n=G.room>=7?2:1;
      for(let k=0;k<n;k++){ const f=freeNear(P.x+(k?rand(-70,70):P.vx*.3),P.y+(k?rand(-70,70):P.vy*.3)); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:44,t:0,dur:1.05,dmg:e.dmg,sh:{x:e.x,y:e.y-14}}); }
      e.sq=1; tone(260,.15,'sine',.07,520); e.st='idle'; e.t=rand(2,2.6);
    }
  },
  elite(e,dt){ BH.charger(e,dt); },
  boss(e,dt){
    const p2=e.p2; e.t-=dt; if(e.inv>0) e.inv-=dt;
    if(!p2&&e.hp<e.maxHp*.5&&e.st!=='jump'&&!e.under&&e.st!=='dig'){ e.p2=true; e.st='roar'; e.t=1.1; e.inv=1.1; e.vx=e.vy=0; sfx('bell',{vol:.8,rate:.8}); tone(90,.9,'sawtooth',.1,45); shake(.7);  G.bl=[]; ring(e.x,e.y,10,160,'#ff5a4a',.5,8); return; }
    switch(e.st){
      case 'idle':{
        const d=dist(e,P); if(d>150){ const p=pathDir(e); e.vx=p.x*ED.boss.spd*(p2?1.3:1); e.vy=p.y*ED.boss.spd*(p2?1.3:1);} else { e.vx=e.vy=0; }
        e.face=P.x<e.x?-1:1;
        if(e.type==='boss'){ e.blind=los(e.x,e.y,P.x,P.y,shotSolidT)?0:(e.blind||0)+dt; if(e.blind>1.2){ e.blind=0; if(e.seq[0]!=='slam'&&e.seq[0]!=='rain') e.seq.unshift(Math.random()<.65?'slam':'rain'); e.t=Math.min(e.t,.35); } }
        if(e.t<=0){ if(!e.seq.length){ e.seq=(e.type==='boss2'?(p2?['burrow','beams','wall','rain']:['burrow','beams','wall']):['spiral','charge','slam','rain']).sort(()=>Math.random()-.5); if(p2) e.seq.splice(2,0,'summon'); }
          const a=e.seq.shift(); e.vx=e.vy=0;
          if(a==='burrow'){ e.st='dig'; e.t=.55; e.left=p2?2:1; e.inv=.6; tone(140,.5,'sawtooth',.06,60); noise(.5,.08,500,'lowpass'); }
          if(a==='beams'){ e.st='beams'; e.t=p2?3.6:3; e.emit=0; e.sa=Math.atan2(P.y-e.y,P.x-e.x)+Math.PI/4; e.rot=(Math.random()<.5?-1:1)*(p2?.85:.7); e.flipped=!p2; e.hold=0; tone(520,.4,'triangle',.06,880); }
          if(a==='wall'){ e.st='wall'; e.waves=p2?4:3; e.emit=.35; e.gap0=null; }
          if(a==='spiral'){ e.st='spiral'; e.t=p2?3:2.5; e.emit=0; e.sa=rand(0,TAU); }
          if(a==='charge'){ e.st='aim'; e.left=p2?3:2; e.aimDur=e.t=p2?.55:.7; e.da=Math.atan2(P.y-e.y,P.x-e.x); tone(500,.15,'triangle',.06,800); }
          if(a==='slam'){ e.st='crouch'; e.t=.45; }
          if(a==='rain'){ e.st='cast'; e.t=1; const n=e.type==='boss2'?(p2?7:5):(p2?9:6); for(let k=0;k<n;k++){ const f=freeNear(P.x+(k?rand(-150,150):0),P.y+(k?rand(-150,150):0)); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:42,t:-k*.08,dur:rand(.95,1.35),dmg:e.dmg*.8,sh:{x:e.x,y:e.y-50}}); } tone(220,.3,'sine',.08,660); }
          if(a==='summon'){ e.st='cast'; e.t=.8; for(const s of [-1,1]){ const f=freeNear(e.x+s*70,e.y+20); const m=mkEnemy(e.type==='boss2'?'whirl':'blob',f.x,f.y,0); m.spawnT=.5; G.en.push(m);} tone(330,.3,'sine',.07,180); }
        } break; }
      case 'wall':{ e.vx=e.vy=0; e.emit-=dt;
        if(e.emit<=0&&e.waves>0){ e.waves--; e.emit=p2?.9:1.05; const gap=e.gap0!=null&&e.waves<(p2?3:2)?clamp(e.gap0+rand(-140,140),70,RW-70):rand(70,RW-70), gw=p2?92:110; e.gap0=gap; for(let x=12;x<RW;x+=24){ if(Math.abs(x-gap)<gw/2) continue; bullet(x,6,Math.PI/2,p2?140:118,e.dmg*.5,7); } tone(160,.25,'sawtooth',.05,80); shake(.1,.3); }
        if(e.waves<=0&&e.emit<=0){ e.st='idle'; e.t=p2?.6:.9; } break; }
      case 'dig':{ e.vx=e.vy=0; e.sink=1-Math.max(0,e.t)/.55; if(Math.random()<dt*30) part({x:e.x+rand(-e.r,e.r),y:e.y+e.r*.6,vx:rand(-60,60),vy:rand(-70,-20),r:rand(6,10),R:1.5,col:'#e8c98f',life:.5,k:'smoke',drag:3});
        if(e.t<=0){ e.st='under'; e.under=true; e.air=true; e.sink=1; e.t=p2?1.3:1.6; } break; }
      case 'under':{ e.vx=e.vy=0; const dx=P.x-e.x, dy=P.y-e.y, l=Math.hypot(dx,dy)||1, s=p2?200:170; if(l>8){ e.x+=dx/l*Math.min(l,s*dt); e.y+=dy/l*Math.min(l,s*dt); } e.x=clamp(e.x,30,RW-30); e.y=clamp(e.y,30,RH-30);
        if(Math.random()<dt*25) part({x:e.x+rand(-22,22),y:e.y+rand(-4,10),vx:rand(-40,40),vy:rand(-60,-10),r:rand(5,9),R:1.5,col:'#e8c98f',life:.5,k:'smoke',drag:3});
        if(Math.random()<dt*6) tone(rand(70,110),.08,'sawtooth',.02,50);
        if(e.t<=0){ const f=freeNear(e.x,e.y); e.x=f.x; e.y=f.y; e.st='erupt'; e.t=p2?.5:.62; G.mk.push({src:curE&&curE.type,x:e.x,y:e.y,r:66,t:0,dur:e.t,dmg:0}); tone(240,.4,'sine',.07,700); } break; }
      case 'erupt':{ e.vx=e.vy=0; if(e.t<=0){ e.under=false; e.air=false; e.sink=0; e.sq=1; if(dist(e,P)<66+P.hr) hurt(e.dmg);
          ringBullets(e.x,e.y,p2?16:12,150,e.dmg*.55,rand(0,1)); ring(e.x,e.y,20,95,'#fff4d0',.35,8); burst(e.x,e.y+6,['#e8c98f','#c99a5b','#fff'],26,360,{size:1.4}); shake(.55); sfx('boom',{vol:.7,rate:.85}); noise(.4,.15,300,'lowpass');
          e.left--; if(e.left>0){ e.st='dig'; e.t=.45; } else { e.st='stun'; e.t=p2?.6:.9; } } break; }
      case 'beams':{ e.vx=e.vy=0; e.sa+=e.rot*dt; if(!e.flipped&&e.t<1.8){ e.flipped=true; e.rot*=-1; e.hold=.45; tone(700,.15,'triangle',.05,400); } e.emit-=dt; if(e.hold>0){ e.hold-=dt; e.sa-=e.rot*dt; e.emit=Math.max(e.emit,.05); }
        if(e.emit<=0){ e.emit=.11; const arms=4; for(let k=0;k<arms;k++) bullet(e.x,e.y-12,e.sa+k*TAU/arms,165,e.dmg*.5,8); if(Math.random()<.3) tone(rand(420,520),.05,'triangle',.025,300); }
        if(e.t<=0){ e.st='idle'; e.t=p2?.6:.9; } break; }
      case 'spiral':{ e.emit-=dt; if(e.emit<=0){ e.emit=p2?.075:.1; const arms=p2?3:2; for(let k=0;k<arms;k++) bullet(e.x,e.y-10,e.sa+k*TAU/arms,145,e.dmg*.55); e.sa+=.29; if(Math.random()<.35) tone(380,.05,'triangle',.03,260); }
        if(e.t<=0){ e.st='idle'; e.t=p2?.55:.9; } break; }
      case 'aim':{ if(e.t>.25) e.da=Math.atan2(P.y-e.y,P.x-e.x); e.face=Math.cos(e.da)<0?-1:1; if(e.t<=0){ e.st='dash'; e.t=.9; sfx('dash',{vol:.6,rate:.8}); } break; }
      case 'dash':{ const s=p2?560:500; e.vx=Math.cos(e.da)*s; e.vy=Math.sin(e.da)*s;
        if(Math.random()<dt*40) part({x:e.x,y:e.y+e.r*.7,vx:rand(-30,30),vy:rand(-30,0),r:rand(6,10),R:1.6,col:'#e9f3d6',life:.4,k:'smoke',drag:3});
        if(e.hitWall||e.t<=0){ e.vx=e.vy=0; if(e.hitWall){ shake(.35); ringBullets(e.x,e.y,p2?12:8,150,e.dmg*.55,rand(0,1)); sfx('boom',{vol:.45,rate:.9}); burst(e.x,e.y,['#dfe9c9','#fff'],14,260); }
          e.left--; if(e.left>0){ e.st='aim'; e.aimDur=e.t=p2?.45:.6; } else { e.st='stun'; e.t=p2?.5:.8; } } break; }
      case 'stun':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=p2?.5:.8; } break; }
      case 'crouch':{ e.vx=e.vy=0; if(e.t<=0){ const f=freeNear(P.x,P.y); e.sx=e.x; e.sy=e.y; e.tx=f.x; e.ty=f.y; e.jt=0; e.st='jump'; e.air=true; G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:72,t:0,dur:.85,dmg:0}); tone(200,.4,'sine',.07,600); } break; }
      case 'jump':{ e.jt+=dt; const p=Math.min(1,e.jt/.85); e.x=lerp(e.sx,e.tx,p); e.y=lerp(e.sy,e.ty,p); e.z=Math.sin(p*Math.PI)*120;
        if(p>=1){ e.air=false; e.z=0; e.sq=1; if(dist(e,P)<72+P.hr) hurt(e.dmg); ringBullets(e.x,e.y,p2?22:14,140,e.dmg*.55,rand(0,1));
          ring(e.x,e.y,20,90,'#fff',.35,8); burst(e.x,e.y+10,['#dfe9c9','#fff','#a87447'],24,340,{size:1.4}); shake(.6); sfx('boom',{vol:.7,rate:.8}); noise(.4,.15,300,'lowpass');
          e.st='stun'; e.t=p2?.5:.8; } break; }
      case 'cast': case 'roar':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=(p2?.5:.8)*(e.type==='boss'?1:.7); } break; }
    }
  }
};
function updEnemy(e,dt){ curE=e; if(e.boss&&e.p2&&!e.sp2){ e.sp2=1; bossSay(e,'p'); }
  if(e.gate>0){ e.gate-=dt; gateWaves(e,dt); if(e.gate<=0){ ring(e.x,e.y-e.z,e.r*2.4,e.r*.8,'#ffe27a',.35,5); sfx('shatter',{vol:.35,rate:1.3}); } }
  if(e.flash>0) e.flash-=dt; e.sq=Math.max(0,e.sq-dt*6); if(e.ward>0){ e.ward-=dt; if(!G.en.some(o=>o.id===e.wardBy&&!o.dead)) e.ward=0; } if(e.hitT>0) e.hitT-=dt; if(e.orbCd>0) e.orbCd-=dt;
  if(e.spawnT>0){ e.spawnT-=dt; if(e.spawnT<=0){ burst(e.x,e.y,['#fff',e.col],8,160); sfx('pick',{vol:.25,rate:.7,min:.05}); if(e.boss&&G.intro){ shake(.45); ring(e.x,e.y,12,170,e.col,.5,8); burst(e.x,e.y,[e.col,'#fff','#2a1f2e'],26,320); tone(70,.9,'sawtooth',.1,40); vibe(60); } } return; }
  if(e.burn>0){ e.burn-=dt; e.burnT-=dt; if(e.burnT<=0){ e.burnT=.4; damage(e,e.burnDps*.4,{col:'#ffa043',size:15}); if(e.dead) return; }
    if(Math.random()<dt*16) part({x:e.x+rand(-e.r*.6,e.r*.6),y:e.y-e.z-rand(0,e.r*.6),vx:rand(-10,10),vy:-70,r:rand(3,5.5),col:pick(['#ffb13b','#ff6a2b','#ffe066']),life:.45,drag:1}); }
  if(e.psn>0){ e.psnT-=dt; e.psnK=(e.psnK||0)-dt; if(e.psnK<=0){ e.psnK=.5; damage(e,e.psnD*e.psn*.5,{col:'#8be36b',size:14}); if(e.dead) return; }
    if(Math.random()<dt*6*e.psn) part({x:e.x+rand(-e.r*.6,e.r*.6),y:e.y-e.z-rand(0,e.r*.5),vx:rand(-8,8),vy:-40,r:rand(2.5,4),col:pick(['#8be36b','#c8f59a']),life:.5,drag:1});
    if(e.psnT<=0) e.psn=0; }
  if(e.slow>0) e.slow-=dt;
  e.kvx*=Math.exp(-dt*10); e.kvy*=Math.exp(-dt*10);
  if(e.frozen>0){ e.frozen-=dt; if(e.frozen<=0){ burst(e.x,e.y,['#bff6ff','#fff'],8,160); sfx('shatter',{vol:.4}); } e.hitWall=moveCircle(e,e.kvx*dt,e.kvy*dt,moveSolid); return; }
  if(e.sleep){ if(!e.lk&&(dist(e,P)<300||e.hp<e.maxHp)){ e.sleep=false; for(const o of G.en) if(o.sleep&&!o.lk&&dist(o,e)<170) o.sleep=false; } else { e.vx=e.vy=0; return; } }
  BH[e.type](e,dt); if(e.rage&&e.st==='idle'&&e.t>0) e.t-=dt*.55;
  if((e.boss||e.mid)&&CH_I>=12&&!G.mode&&e.t>0) e.t-=dt*.14; // ab K13: Bosse/Zwischenbosse takten 14 % schneller (Lukas 12.12.)
  if(e.dead) return;
  /* v1.14.5: Tempo-Faktoren nur für die Bewegung, nicht mehr in e.vx gespeichert. Vorher wuchs die Geschwindigkeit bei Gegnern, die e.vx über Frames behalten (Wirbler-Drehung, Sprünge), exponentiell (×1,35 pro Frame bei Flinke Feinde III) → Endlosschleife in moveCircle, Spiel hing (v. a. bei 144-Hz-Bildschirmen). */
  const fm=((e.champ==='fast'||e.ch2==='fast')?1.4:1)*(glutOn('fast')?[1,1.2,1.35,1.5][glutLv('fast')]:1)*(curseOn('swift')?1.3:1);
  const sm=(e.slow>0?.55:1)*tideE(e)*fm;
  if(e.air){ e.hitWall=false; }
  else if(e.fly){ e.x=clamp(e.x+(e.vx*sm+e.kvx)*dt,16,RW-16); e.y=clamp(e.y+(e.vy*sm+e.kvy)*dt,16,RH-16); e.hitWall=false; }
  else e.hitWall=moveCircle(e,(e.vx*sm+e.kvx)*dt,(e.vy*sm+e.kvy)*dt,moveSolid);
  if(!e.air&&e.dmg>0&&!P.dead&&Math.hypot(P.x-e.x,P.y-e.y)<e.r*.82+P.hr){ if(hurt(e.dmg)&&MS.thorns) damage(e,P.atk*MS.thorns,{col:'#e6dcc8',size:16}); }
}

