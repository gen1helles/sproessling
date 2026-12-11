'use strict';
// Kapitel 8: Gegnerverhalten + Zeichnungen
Object.assign(BH,{
  idol(e,dt){ e.vx=e.vy=0; e.t-=dt; e.face=P.x<e.x?-1:1; const sr=G.sr!=null?G.sr:G.room;
    if(e.st==='glow'){ if(e.t>.3) e.da=Math.atan2(P.y-(e.y-14),P.x-e.x);
      if(e.t<=0){ const n=e.n||1; for(let k=0;k<n;k++) beam(e,idolA(e,k),{w:14,dur:.55,dmg:e.dmg,oy:14}); e.sq=1; e.st='idle'; e.t=rand(2,2.8); }
      return; }
    if(e.t<=0){ if(dist(e,P)<620){ e.st='glow'; e.gd=e.t=sr>=16?.8:.95; e.n=sr>=16?3:sr>=7?2:1; e.sd=Math.random()<.5?-1:1; e.da=Math.atan2(P.y-(e.y-14),P.x-e.x); tone(520,.3,'sine',.035,780); } else e.t=.5; } },
  priest(e,dt){ e.t-=dt; e.wd=(e.wd==null?rand(.8,1.8):e.wd)-dt; const d=dist(e,P)||1, sp=ED.priest.spd; e.face=P.x<e.x?-1:1;
    if(e.st==='cast'){ e.vx=e.vy=0; if(e.t<=0){ const a=e.ally; if(a&&!a.dead){ a.ward=4.5; a.wardBy=e.id; ring(a.x,a.y-a.r*.3,6,a.r*1.8,'#ffd86a',.4,5); burst(a.x,a.y-a.r,['#ffe9a0','#fff'],8,160); tone(990,.25,'sine',.05,1480); } e.ally=null; e.st='move'; e.t=rand(.8,1.3); e.wd=rand(4.2,5.2); } return; }
    if(e.st==='shoot'){ e.vx=e.vy=0; if(e.t<=0){ const a0=Math.atan2(P.y-e.y,P.x-e.x); for(let k=-1;k<=1;k++){ bullet(e.x,e.y-12,a0+k*.28,135,e.dmg*.8,8); G.bl[G.bl.length-1].sun=true; } e.sq=1; tone(700,.12,'triangle',.04,520); e.st='move'; e.t=rand(1.8,2.4); } return; }
    const see=los(e.x,e.y,P.x,P.y,shotSolidT);
    if(!see||d>320){ const p=pathDir(e); e.vx=p.x*sp; e.vy=p.y*sp; }
    else { if(!e.side) e.side=Math.random()<.5?-1:1; if(e.hitWall) e.side*=-1; const ux=(P.x-e.x)/d, uy=(P.y-e.y)/d, k=d<200?-.9:d>280?.5:0; e.vx=(-uy*e.side*.6+ux*k)*sp; e.vy=(ux*e.side*.6+uy*k)*sp; }
    if(e.wd<=0){ let best=null, bd=300; for(const o of G.en){ if(o===e||o.dead||o.spawnT>0||o.boss||o.mid||o.type==='priest'||o.type==='gbeetle'||o.ward>0) continue; const q=dist(o,e); if(q<bd){ bd=q; best=o; } }
      if(best){ e.ally=best; e.st='cast'; e.t=.7; e.vx=e.vy=0; tone(440,.3,'sine',.04,660); return; } e.wd=1; }
    if(e.t<=0){ if(see&&d<360){ e.st='shoot'; e.t=.45; e.vx=e.vy=0; } else e.t=.5; } },
  serpent(e,dt){ e.t-=dt; trail(e,40); const d=dist(e,P)||1, sp=ED.serpent.spd;
    if(e.st==='coil'){ e.vx=e.vy=0; if(e.t>.2) e.da=Math.atan2(P.y-e.y,P.x-e.x); e.face=Math.cos(e.da)<0?-1:1; if(e.t<=0){ e.st='lunge'; e.t=Math.min(180,rayLen(e.x,e.y,e.da,180))/520; sfx('dash',{vol:.35,rate:1.5,min:.05}); } return; }
    if(e.st==='lunge'){ e.vx=Math.cos(e.da)*520; e.vy=Math.sin(e.da)*520; if(e.hitWall||e.t<=0){ e.st='rest'; e.t=.6; e.vx=e.vy=0; } return; }
    if(e.st==='rest'){ e.vx*=.8; e.vy*=.8; if(e.t<=0){ e.st='idle'; e.t=rand(.6,1.1); } return; }
    const p=pathDir(e), w=Math.sin(G.time*7+e.id)*.75; e.vx=(p.x-p.y*w)*sp; e.vy=(p.y+p.x*w)*sp; if(Math.abs(e.vx)>8) e.face=e.vx<0?-1:1;
    if(e.t<=0&&d<200&&los(e.x,e.y,P.x,P.y,moveSolid)){ e.st='coil'; e.t=.6; e.da=Math.atan2(P.y-e.y,P.x-e.x); e.vx=e.vy=0; tone(380,.15,'sawtooth',.03,240); } },
  naga(e,dt){ e.t-=dt; const half=e.hp<e.maxHp*.5, coilSt=e.st==='coilR'||e.st==='coilS'; if(!e.under) trail(e,coilSt?440:90);
    if(e.tr&&!P.dead&&!e.under) for(let k=10;k<e.tr.length;k+=8){ const q=e.tr[e.tr.length-1-k]; if(Math.hypot(P.x-q.x,P.y-q.y)<14+P.hr){ hurt(e.dmg*.5); break; } }
    switch(e.st){
      case 'idle':{ const p=pathDir(e), sp=ED.naga.spd*(half?1.2:1), w=Math.sin(G.time*4)*.6; e.vx=(p.x-p.y*w)*sp; e.vy=(p.y+p.x*w)*sp; if(Math.abs(e.vx)>8) e.face=e.vx<0?-1:1;
        if(e.t<=0){ e.vx=e.vy=0; if(!e.seq.length) e.seq=(half?['lunge','sweep','coil','burrow','scales','lunge','spit']:['lunge','spit','sweep','coil','scales','burrow']).sort(()=>Math.random()-.5); const a=e.seq.shift();
          // v1.9: Umschlingen – zieht einen Ring um den Spieler (Spur verletzt), dann Schuppen nach innen. Abtauchen – gräbt sich zum Spieler und bricht hervor
          if(a==='coil'){ e.st='coilR'; e.cx=clamp(P.x,100,RW-100); e.cy=clamp(P.y,120,RH-100); e.cr=half?118:132; e.ca=Math.atan2(e.y-e.cy,e.x-e.cx); e.cd=Math.random()<.5?-1:1; e.k=0; e.t=2.6; tone(340,.5,'sawtooth',.05,520); }
          if(a==='burrow'){ e.st='digN'; e.t=.5; e.k=half?2:1; tone(150,.4,'sawtooth',.05,80); }
          if(a==='lunge'){ e.st='coil'; e.t=half?.55:.7; e.k=half?2:1; e.da=Math.atan2(P.y-e.y,P.x-e.x); tone(300,.3,'sawtooth',.05,160); }
          if(a==='spit'){ e.st='spitW'; e.t=.6; tone(520,.2,'triangle',.05,300); }
          if(a==='sweep'){ const rot=(Math.random()<.5?-1:1)*(half?1.05:.9), a0=Math.atan2(P.y-(e.y-22),P.x-e.x)-rot*.75; beam(e,a0,{w:18,warn:.85,dur:1.5,rot,dmg:e.dmg*.8,oy:22}); if(half) beam(e,a0+Math.PI,{w:18,warn:.85,dur:1.5,rot,dmg:e.dmg*.8,oy:22}); e.st='cast'; e.t=2.65; tone(600,.5,'sine',.05,900); }
          if(a==='scales'){ e.st='scalesW'; e.t=.7; tone(250,.4,'triangle',.05,500); }
        } break; }
      case 'coil':{ e.vx=e.vy=0; if(e.t>.22) e.da=Math.atan2(P.y-e.y,P.x-e.x); e.face=Math.cos(e.da)<0?-1:1; if(e.t<=0){ e.st='lunge'; e.t=.9; sfx('dash',{vol:.5,rate:.9}); } break; }
      case 'lunge':{ const sp=half?600:540; e.vx=Math.cos(e.da)*sp; e.vy=Math.sin(e.da)*sp; if(Math.random()<dt*25) part({x:e.x,y:e.y+e.r*.6,vx:rand(-20,20),vy:rand(-30,0),r:rand(5,8),R:1.6,col:'#e9e2c6',life:.35,k:'smoke',drag:3});
        if(e.hitWall||e.t<=0){ const hw=e.hitWall; e.vx=e.vy=0; if(hw){ shake(.3); ringBullets(e.x,e.y,half?12:9,130,e.dmg*.5,rand(0,1)); burst(e.x,e.y,['#e9e2c6','#7fd09a','#fff'],12,240); sfx('boom',{vol:.4,rate:1.2,min:.05}); }
          if(--e.k>0){ e.st='coil'; e.t=.45; } else { e.st='stun'; e.t=hw?1:.6; } } break; }
      case 'spitW':{ e.vx=e.vy=0; if(e.t<=0){ const n=half?9:7, a0=Math.atan2(P.y-e.y,P.x-e.x); for(let k=0;k<n;k++) bullet(e.x,e.y-14,a0+(k-(n-1)/2)*.2,150+(k%2)*25,e.dmg*.6,9); e.sq=1; sfx('dash',{vol:.3,rate:1.8,min:.05}); e.st='cast'; e.t=.5; } break; }
      case 'scalesW':{ e.vx=e.vy=0; if(e.t<=0){ const L=e.tr||[]; for(let k=10;k<L.length-3;k+=12){ const q=L[L.length-1-k], q2=L[L.length-1-k-3]; const a=Math.atan2(q.y-q2.y,q.x-q2.x)+Math.PI/2; bullet(q.x,q.y-6,a,115,e.dmg*.5,8); bullet(q.x,q.y-6,a+Math.PI,115,e.dmg*.5,8); } ringBullets(e.x,e.y-14,half?10:8,120,e.dmg*.5,rand(0,1)); e.sq=1; tone(820,.2,'triangle',.05,1200); e.st='cast'; e.t=.6; } break; }
      case 'coilR':{ const tx=e.cx+Math.cos(e.ca)*e.cr, ty=e.cy+Math.sin(e.ca)*e.cr, dx=tx-e.x, dy=ty-e.y, dd=Math.hypot(dx,dy)||1;
        if(e.k===0&&dd>26){ const sp=620; e.vx=dx/dd*sp; e.vy=dy/dd*sp; } else { const w=(half?5:4.3)*e.cd; e.ca+=w*dt; e.k+=Math.abs(w)*dt; const nx=e.cx+Math.cos(e.ca)*e.cr, ny=e.cy+Math.sin(e.ca)*e.cr; e.vx=(nx-e.x)/Math.max(dt,.001); e.vy=(ny-e.y)/Math.max(dt,.001); const v=Math.hypot(e.vx,e.vy); if(v>900){ e.vx*=900/v; e.vy*=900/v; } }
        if(Math.abs(e.vx)>8) e.face=e.vx<0?-1:1; if(Math.random()<dt*20) part({x:e.x,y:e.y+e.r*.6,vx:rand(-20,20),vy:rand(-30,0),r:rand(5,8),R:1.6,col:'#e9e2c6',life:.35,k:'smoke',drag:3});
        if(e.k>=TAU*.97||e.t<=0){ e.vx=e.vy=0; e.st='coilS'; e.t=.45; e.k2=half?2:1; tone(820,.25,'triangle',.05,1200); } break; }
      case 'coilS':{ e.vx=e.vy=0; if(e.t<=0){ const L=e.tr||[], n=14, st=Math.max(1,Math.floor(L.length/n)), off=(e.k2===1&&half)?Math.floor(st/2):0; for(let k=off;k<L.length;k+=st){ const q=L[k]; bullet(q.x,q.y-6,Math.atan2(e.cy-q.y,e.cx-q.x),100,e.dmg*.5,8); } e.sq=1; sfx('dash',{vol:.3,rate:1.6,min:.05}); if(--e.k2>0) e.t=.55; else { e.st='cast'; e.t=1.1; } } break; }
      case 'digN':{ e.vx=e.vy=0; if(Math.random()<dt*30) part({x:e.x+rand(-e.r,e.r),y:e.y+e.r*.6,vx:rand(-60,60),vy:rand(-70,-20),r:rand(6,10),R:1.5,col:'#e9e2c6',life:.5,k:'smoke',drag:3});
        if(e.t<=0){ e.st='underN'; e.under=true; e.air=true; e.tr=[]; e.t=half?1.05:1.3; burst(e.x,e.y+6,['#e9e2c6','#7fd09a'],12,200,{k:'chunk',size:.8}); } break; }
      case 'underN':{ e.vx=e.vy=0; const dx=P.x-e.x, dy=P.y-e.y, l=Math.hypot(dx,dy)||1, sp=half?215:185; if(l>8){ e.x+=dx/l*Math.min(l,sp*dt); e.y+=dy/l*Math.min(l,sp*dt); } e.x=clamp(e.x,30,RW-30); e.y=clamp(e.y,30,RH-30);
        if(Math.random()<dt*25) part({x:e.x+rand(-20,20),y:e.y+rand(-4,10),vx:rand(-40,40),vy:rand(-60,-10),r:rand(5,9),R:1.5,col:'#e9e2c6',life:.5,k:'smoke',drag:3});
        if(e.t<=0){ const f=freeNear(e.x,e.y); e.x=f.x; e.y=f.y; e.st='eruptN'; e.t=half?.5:.6; G.mk.push({src:'naga',x:e.x,y:e.y,r:60,t:0,dur:e.t,dmg:0}); tone(240,.4,'sine',.07,700); } break; }
      case 'eruptN':{ e.vx=e.vy=0; if(e.t<=0){ e.under=false; e.air=false; e.sq=1; if(dist(e,P)<60+P.hr){ HSRC='naga'; hurt(e.dmg); } ringBullets(e.x,e.y,half?12:9,140,e.dmg*.5,rand(0,1)); ring(e.x,e.y,20,90,'#e9e2c6',.35,8); burst(e.x,e.y+6,['#e9e2c6','#7fd09a','#fff'],22,320,{size:1.2}); shake(.4); sfx('boom',{vol:.55,rate:1});
          if(--e.k>0){ e.st='digN'; e.t=.35; } else { e.st='stun'; e.t=.8; } } break; }
      case 'stun': case 'cast':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=rand(.5,.8); } break; }
    } },
  boss8(e,dt){ const p2=e.p2; e.t-=dt; if(e.inv>0) e.inv-=dt; e.fly=true;
    if(!p2&&e.hp<e.maxHp*.5&&e.st!=='diveU'&&e.st!=='diveF'){ e.p2=true; e.st='roar'; e.t=1.2; e.inv=1.2; e.vx=e.vy=0; e.z=0; sfx('bell',{vol:.8,rate:.6}); tone(75,.9,'sawtooth',.1,40); shake(.7);  G.bl=[]; G.ln=[]; G.mk=[]; G.bm=[]; ring(e.x,e.y,10,180,'#ffd86a',.5,8); burst(e.x,e.y-20,['#ffd86a','#fff6c0','#ff9a3d'],30,360,{size:1.4}); return; }
    switch(e.st){
      case 'idle':{ const spd=ED.boss8.spd*(p2?1.2:1), tx=clamp(P.x+Math.sin(G.time*.7)*90,80,RW-80), ty=RH*.3, dx=tx-e.x, dy=ty-e.y, dd=Math.hypot(dx,dy)||1, m=Math.min(1,dd/40); e.vx=dx/dd*spd*m; e.vy=dy/dd*spd*m; e.face=P.x<e.x?-1:1;
        if(e.t<=0){ if(!e.seq.length) e.seq=(p2?['rays','grid','dive','eclipse','cross','summon','orbs','pillars']:['rays','pillars','orbs','cross','dive','grid']).sort(()=>Math.random()-.5);
          const q=e.seq.shift(); e.vx=e.vy=0;
          if(q==='rays'){ const n=p2?4:3, rot=(Math.random()<.5?-1:1)*(p2?.8:.65), a0=Math.atan2(P.y-e.y,P.x-e.x)+Math.PI/n, dur=p2?3:2.6; for(let k=0;k<n;k++) beam(e,a0+k*TAU/n,{w:20,warn:1,dur,rot,dmg:e.dmg*.7,oy:12}); e.st='rays'; e.t=1.2+dur; e.emit=1.4; tone(520,.6,'sine',.06,780); }
          if(q==='pillars'){ e.st='cast'; e.t=1.5; const n=p2?7:5; for(let k=0;k<n;k++){ const f=freeNear(P.x+(k?rand(-150,150):P.vx*.4),P.y+(k?rand(-150,150):P.vy*.4)); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:42,t:-k*.12,dur:1,dmg:e.dmg*.75,sun:true}); } tone(300,.4,'sine',.06,700); }
          if(q==='orbs'){ e.st='cast'; e.t=1.1; const n=p2?4:3, a0=Math.atan2(P.y-e.y,P.x-e.x); for(let k=0;k<n;k++){ bullet(e.x,e.y-12,a0+(k-(n-1)/2)*.42,110,e.dmg*.7,14); const b=G.bl[G.bl.length-1]; b.sp=p2?8:7; b.st=rand(1,1.4); b.sun=true; } e.sq=1; tone(260,.3,'sawtooth',.05,120); }
          if(q==='cross'){ e.st='cast'; e.t=p2?2.3:1.5; const a0=Math.random()<.5?0:Math.PI/4; for(let k=0;k<4;k++) beam(e,a0+k*Math.PI/2,{w:22,warn:.8,dur:.45,dmg:e.dmg*.8,oy:12}); if(p2) for(let k=0;k<4;k++) beam(e,a0+Math.PI/4+k*Math.PI/2,{w:22,warn:1.5,dur:.45,dmg:e.dmg*.8,oy:12}); tone(700,.4,'sine',.05,1050); }
          // v1.9: Sonnensturz (stürzt auf die markierte Stelle), Lichtgitter (Strahlen aus den Wänden, sichere Felder finden), Sonnenfinsternis (Phase 2: drehende Strahlen + jagende Lichtsäulen)
          if(q==='dive'){ e.st='diveU'; e.t=.45; e.k=p2?2:1; tone(420,.4,'sine',.05,900); }
          if(q==='grid'){ e.st='cast'; e.t=p2?3.1:2.7; auGrid(e,p2); tone(640,.5,'sine',.05,960); }
          if(q==='eclipse'){ const n=6, a0=rand(0,TAU), rot=(Math.random()<.5?-1:1)*.42; for(let k=0;k<n;k++) beam(e,a0+k*TAU/n,{w:18,warn:1.2,dur:3.6,rot,dmg:e.dmg*.7,oy:12}); e.st='ecl'; e.t=4.9; e.emit=1.5; tone(160,1,'sawtooth',.06,90); }
          if(q==='summon'){ e.st='cast'; e.t=.9; if(G.en.filter(o=>!o.dead&&o.type==='idol').length<2) for(const sd of [-1,1]){ const f=freeNear(RW/2+sd*RW*.33,RH*.62); const m=mkEnemy('idol',f.x,f.y,0); m.spawnT=.6; m.t=1.6; G.en.push(m); } tone(200,.5,'sine',.07,120); }
        } break; }
      case 'diveU':{ e.vx=e.vy=0; e.z=Math.min(70,(e.z||0)+dt*160); if(e.t<=0){ const f=freeNear(clamp(P.x+P.vx*.25,60,RW-60),clamp(P.y+P.vy*.25,80,RH-60)); e.sx=e.x; e.sy=e.y; e.tx=f.x; e.ty=f.y; e.st='diveF'; e.t=e.dd=p2?.75:.9; e.z0=e.z; G.mk.push({src:'boss8',x:f.x,y:f.y,r:70,t:0,dur:e.dd,dmg:e.dmg*.9,sun:true}); sfx('dash',{vol:.4,rate:.7}); } break; }
      case 'diveF':{ e.vx=e.vy=0; const q=clamp(1-e.t/e.dd,0,1), ez=q*q*(3-2*q); e.x=lerp(e.sx,e.tx,ez); e.y=lerp(e.sy,e.ty,ez); e.z=e.z0*(1-q)+Math.sin(q*Math.PI)*40; e.face=e.tx<e.sx?-1:1;
        if(e.t<=0){ e.z=0; e.x=e.tx; e.y=e.ty; ringBullets(e.x,e.y,p2?14:10,135,e.dmg*.5,rand(0,1)); shake(.45); if(--e.k>0){ e.st='diveU'; e.t=.3; } else { e.st='cast'; e.t=p2?.7:.9; } } break; }
      case 'ecl':{ e.vx=e.vy=0; e.emit-=dt; if(e.emit<=0&&e.t>1){ e.emit=.85; const f=freeNear(P.x+P.vx*.3,P.y+P.vy*.3); G.mk.push({src:'boss8',x:f.x,y:f.y,r:40,t:0,dur:.95,dmg:e.dmg*.7,sun:true}); tone(300,.25,'sine',.04,700); }
        if(e.t<=0){ e.st='idle'; e.t=.6; } break; }
      case 'rays':{ e.vx=e.vy=0; if(p2){ e.emit-=dt; if(e.emit<=0){ e.emit=1.5; ringBullets(e.x,e.y-12,8,95,e.dmg*.5,rand(0,1)); } } if(e.t<=0){ e.st='idle'; e.t=p2?.6:.9; } break; }
      case 'cast': case 'roar':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=p2?.5:.8; } break; }
    } }
});
Object.assign(DR,{
  idol(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, gl=e.st==='glow'?clamp(1-e.t/(e.gd||.9),0,1):0, s=1+e.sq*.12;
    cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(0,r*.8,r*1.15,r*.36,0,0,TAU); cx.fill(); cx.scale(s,2-s);
    cx.fillStyle=F('#8f7f58'); rrect(cx,-r*1.02,r*.15,r*2.04,r*.72,4); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    cx.fillStyle=F(col); rrect(cx,-r*.72,-r*1.25,r*1.44,r*1.55,5); cx.fill(); cx.stroke();
    if(!fl){ cx.fillStyle='rgba(255,255,255,.2)'; cx.fillRect(-r*.6,-r*1.15,r*.22,r*1.3); cx.strokeStyle='rgba(70,55,30,.5)'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.45,-r*.3); cx.lineTo(r*.45,-r*.3); cx.moveTo(-r*.45,-r*.02); cx.lineTo(r*.45,-r*.02); cx.stroke();
      cx.fillStyle='#2f6656'; for(const x of [-.3,0,.3]){ cx.fillRect(r*x-r*.07,-r*.24,r*.14,r*.18); }
      cx.fillStyle='#5f9a48'; cx.beginPath(); cx.ellipse(-r*.35,-r*1.22,r*.45,r*.15,0,0,TAU); cx.fill(); cx.beginPath(); cx.ellipse(r*.6,r*.2,r*.35,r*.12,0,0,TAU); cx.fill();
      cx.strokeStyle='#3f7a3a'; cx.lineWidth=2.2; cx.beginPath(); cx.moveTo(-r*.6,-r*1.2); cx.quadraticCurveTo(-r*.85,-r*.6,-r*.62,-r*.1); cx.stroke(); }
    cx.save(); cx.translate(0,-r*1.55);
    if(!fl&&gl>0){ cx.fillStyle='rgba(255,215,90,'+(.2+.45*gl)+')'; cx.beginPath(); cx.arc(0,0,r*(1+gl*.7),0,TAU); cx.fill(); }
    cx.beginPath(); for(let k=0;k<16;k++){ const a=k*TAU/16+G.time*(.3+gl*3), rr=k%2?r*.62:r*.88; cx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } cx.closePath(); cx.fillStyle=F('#e0a83a'); cx.fill(); cx.lineWidth=2.5; cx.strokeStyle=OUT; cx.stroke();
    ell(0,0,r*.52,r*.4,F(gl>0?'#fff6d0':'#f4ecd0'),2.5); const ex=clamp((P.x-e.x)/90,-1,1)*r*.18, ey=clamp((P.y-e.y)/90,-1,1)*r*.08; ell(ex,ey,r*.15,r*.27,fl?'#fff':(gl>0?'#ff7a2b':OUT),0);
    cx.restore(); },
  priest(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, ca=e.st==='cast', s=1+e.sq*.12, bob=Math.sin(G.time*3+e.id)*1.5; cx.fillStyle='rgba(0,0,0,.22)'; cx.beginPath(); cx.ellipse(0,r*.85,r*.9,r*.3,0,0,TAU); cx.fill(); cx.scale(s*(e.face||1),2-s); cx.translate(0,bob);
    cx.beginPath(); cx.moveTo(-r*.95,r*.85); cx.quadraticCurveTo(-r*.9,-r*.3,-r*.45,-r*.95); cx.quadraticCurveTo(0,-r*1.55,r*.45,-r*.95); cx.quadraticCurveTo(r*.9,-r*.3,r*.95,r*.85); cx.closePath(); cx.fillStyle=F('#3f7a5a'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle=col; cx.fillRect(-r*.13,-r*.25,r*.26,r*1.05); cx.strokeStyle='rgba(20,40,20,.45)'; cx.lineWidth=1.6; cx.beginPath(); cx.moveTo(-r*.9,r*.6); cx.lineTo(r*.9,r*.6); cx.stroke(); cx.fillStyle='#e0b04a'; cx.fillRect(-r*.9,r*.62,r*1.8,r*.1); }
    ell(0,-r*.55,r*.5,r*.42,F('#1c2a20'),0); ell(0,-r*.55,r*.36,r*.3,F(col),2.2); if(!fl){ cx.strokeStyle='#8a5a1a'; cx.lineWidth=1.4; cx.beginPath(); cx.moveTo(0,-r*.8); cx.lineTo(0,-r*.68); cx.stroke(); } eyes(0,-r*.55,r*.15,0,0,.7,fl);
    const sa=ca?-r*1.95:-r*1.3; cx.strokeStyle=OUT; cx.lineWidth=4.5; cx.beginPath(); cx.moveTo(r*.85,r*.8); cx.lineTo(r*.85,sa); cx.stroke(); cx.strokeStyle=F('#8a5a2a'); cx.lineWidth=2.2; cx.stroke();
    if(!fl){ const p=ca?1:.5+.5*Math.sin(G.time*4+e.id); cx.fillStyle='rgba(255,220,100,'+(.22+.35*p)+')'; cx.beginPath(); cx.arc(r*.85,sa,r*(.5+.35*p),0,TAU); cx.fill(); }
    circ(r*.85,sa,r*.26,F('#ffd86a'),2.2); },
  serpent(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, L=e.tr||[];
    for(let k=4;k>=1;k--){ const q=L[L.length-1-k*6]; if(!q) continue; const rr=r*(1-k*.14), x=q.x-e.x, y=q.y-e.y; ell(x,y,rr,rr*.8,F(col),2.6); if(!fl) ell(x,y+rr*.25,rr*.55,rr*.25,'#d8c46a',0); }
    const co=e.st==='coil'; cx.scale(e.face||1,1); if(co) cx.translate(-r*.25+Math.sin(G.time*50),0);
    ell(0,-r*.1,r,r*.8,F(col),3); if(!fl){ ell(r*.1,r*.2,r*.6,r*.28,'#d8c46a',0); cx.fillStyle='#2a6a44'; for(const [x,y] of [[-r*.45,-r*.45],[-r*.05,-r*.62],[-r*.2,-r*.25]]){ cx.beginPath(); cx.arc(x,y,r*.12,0,TAU); cx.fill(); } }
    eyes(r*.32,-r*.32,r*.24,0,0,.8,fl);
    if(co||e.st==='lunge'){ cx.strokeStyle=F('#c8463d'); cx.lineWidth=2; cx.beginPath(); cx.moveTo(r*.95,0); cx.lineTo(r*1.35,0); cx.lineTo(r*1.5,-r*.14); cx.moveTo(r*1.35,0); cx.lineTo(r*1.5,r*.14); cx.stroke(); } },
  naga(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, L=e.tr||[], half=e.hp<e.maxHp*.5, gw=e.st==='scalesW';
    const segs=[]; for(let k=L.length-1-10, i=1; k>=0; k-=8, i++) segs.push([L[k],i]);
    for(let j=segs.length-1;j>=0;j--){ const [q,i]=segs[j], rr=r*Math.max(.3,.78-i*.045), x=q.x-e.x, y=q.y-e.y; cx.fillStyle='rgba(0,0,0,.18)'; cx.beginPath(); cx.ellipse(x,y+rr*.75,rr,rr*.35,0,0,TAU); cx.fill(); ell(x,y,rr,rr*.85,F(col),3);
      if(!fl){ ell(x,y+rr*.3,rr*.62,rr*.3,'#e6c86a',0); ell(x-rr*.3,y-rr*.38,rr*.28,rr*.14,'rgba(255,255,255,.3)',0); if(i%2) ell(x+rr*.15,y-rr*.15,rr*.18,rr*.14,'#2a6a4a',0); if(gw){ cx.fillStyle='rgba(255,220,90,'+(.35+.3*Math.sin(G.time*30))+')'; cx.beginPath(); cx.arc(x,y,rr*1.25,0,TAU); cx.fill(); } } }
    const s=1+e.sq*.1, co=e.st==='coil'; cx.scale(s*(e.face||1),2-s); if(co) cx.translate(-r*.15+Math.sin(G.time*60)*1.2,0);
    cx.beginPath(); cx.moveTo(-r*.2,-r*1.45); cx.quadraticCurveTo(-r*1.55,-r*1.05,-r*1.2,r*.4); cx.quadraticCurveTo(-r*.5,r*.15,0,r*.5); cx.quadraticCurveTo(r*.5,r*.15,r*1.0,r*.3); cx.quadraticCurveTo(r*1.3,-r*1.05,r*.2,-r*1.45); cx.closePath(); cx.fillStyle=F(half?'#2f7a52':'#2a6a4a'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='#e0b04a'; cx.lineWidth=2.4; cx.beginPath(); cx.moveTo(-r*.95,-r*.6); cx.quadraticCurveTo(0,-r*1.05,r*.85,-r*.6); cx.stroke(); cx.fillStyle='#e0b04a'; for(const x of [-.78,-.42,.42,.74]){ cx.beginPath(); cx.arc(r*x,-r*.2+Math.abs(x)*r*.15,r*.08,0,TAU); cx.fill(); } }
    ell(r*.15,-r*.35,r*.75,r*.6,F(col),3); if(!fl){ ell(r*.3,-r*.1,r*.45,r*.22,'#e6c86a',0); ell(-r*.1,-r*.65,r*.22,r*.1,'rgba(255,255,255,.3)',0,-.3); }
    const sw=e.st==='cast'&&G.bm.some(b=>b.o===e); if(!fl&&sw){ cx.fillStyle='rgba(255,220,90,'+(.35+.15*Math.sin(G.time*20))+')'; cx.beginPath(); cx.arc(r*.15,-r*.75,r*.55,0,TAU); cx.fill(); } ell(r*.15,-r*.75,r*.16,r*.2,F('#ffd23f'),2);
    ell(-r*.12,-r*.4,r*.12,r*.14,fl?'#fff':'#ffe066',1.8); ell(r*.42,-r*.4,r*.12,r*.14,fl?'#fff':'#ffe066',1.8); if(!fl){ ell(-r*.1,-r*.4,r*.04,r*.11,OUT,0); ell(r*.44,-r*.4,r*.04,r*.11,OUT,0); }
    if(co||e.st==='lunge'||e.st==='spitW') ell(r*.6,-r*.02,r*.22,r*.12,F('#5a1a2a'),2); },
  boss8(e,col,fl){ const r=e.r, t=G.time, bob=Math.sin(t*1.8)*5, F=c=>fl?'#fff':c, s=1+e.sq*.1, p2=e.p2, ch=e.st==='rays'||e.st==='cast'||e.st==='ecl'||e.st==='diveU';
    cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(0,r*1.05,r*.95,r*.3,0,0,TAU); cx.fill();
    cx.save(); cx.translate(0,bob-r*.3); cx.scale(s,2-s);
    if(!fl){ const gl=cx.createRadialGradient(0,0,r*.3,0,0,r*2.3); gl.addColorStop(0,p2?'rgba(255,140,60,.5)':'rgba(255,215,100,.45)'); gl.addColorStop(1,'rgba(0,0,0,0)'); cx.fillStyle=gl; cx.beginPath(); cx.arc(0,0,r*2.3,0,TAU); cx.fill(); }
    cx.save(); cx.rotate(t*(p2?.9:.45)); const n=12; cx.beginPath(); for(let k=0;k<n*2;k++){ const a=k*Math.PI/n, rr=k%2?r*1.02:r*(1.62+(p2?.16*Math.sin(t*8+k):0)); cx.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } cx.closePath(); cx.fillStyle=F(p2?'#ff9a3d':'#f2c14e'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke(); cx.restore();
    circ(0,0,r*1.08,F(col),3.5); if(!fl){ cx.strokeStyle='#b8862a'; cx.lineWidth=2; cx.beginPath(); cx.arc(0,0,r*.9,0,TAU); cx.stroke(); cx.fillStyle='#3fae8a'; for(let k=0;k<8;k++){ const a=k*TAU/8+.2; cx.beginPath(); cx.arc(Math.cos(a)*r*.99,Math.sin(a)*r*.99,r*.07,0,TAU); cx.fill(); } }
    cx.beginPath(); cx.moveTo(0,-r*.82); cx.quadraticCurveTo(r*.7,-r*.75,r*.68,-r*.05); cx.quadraticCurveTo(r*.6,r*.6,0,r*.82); cx.quadraticCurveTo(-r*.6,r*.6,-r*.68,-r*.05); cx.quadraticCurveTo(-r*.7,-r*.75,0,-r*.82); cx.closePath(); cx.fillStyle=F('#f7dc8a'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='rgba(255,255,255,.28)'; cx.beginPath(); cx.ellipse(-r*.3,-r*.45,r*.18,r*.1,-.5,0,TAU); cx.fill(); cx.beginPath(); cx.moveTo(0,-r*.7); cx.lineTo(r*.1,-r*.52); cx.lineTo(0,-r*.38); cx.lineTo(-r*.1,-r*.52); cx.closePath(); cx.fillStyle='#3fae8a'; cx.fill(); cx.lineWidth=1.8; cx.strokeStyle=OUT; cx.stroke();
      cx.strokeStyle='#b8862a'; cx.lineWidth=2; for(const sd of [-1,1]){ cx.beginPath(); cx.moveTo(sd*r*.5,r*.05); cx.quadraticCurveTo(sd*r*.35,r*.4,sd*r*.12,r*.52); cx.stroke(); } }
    const ec=fl?'#fff':ch?(p2?'#ff5a2a':'#fff6c0'):'#2b2135'; for(const sd of [-1,1]){ cx.save(); cx.translate(sd*r*.3,-r*.12); cx.rotate(sd*.18); ell(0,0,r*.2,r*.09,ec,2.2); cx.restore(); }
    if(!fl&&ch){ cx.fillStyle=p2?'rgba(255,110,40,.45)':'rgba(255,240,170,.5)'; for(const sd of [-1,1]){ cx.beginPath(); cx.arc(sd*r*.3,-r*.12,r*.3,0,TAU); cx.fill(); } }
    ell(0,r*.42,r*.16,r*.07,F('#7a4a1a'),2);
    if(!fl&&p2){ cx.strokeStyle='#ff7a2b'; cx.lineWidth=2.2; cx.beginPath(); cx.moveTo(r*.45,-r*.55); cx.lineTo(r*.28,-r*.3); cx.lineTo(r*.4,-r*.05); cx.moveTo(-r*.5,r*.2); cx.lineTo(-r*.3,r*.35); cx.stroke(); }
    cx.restore(); }
});
