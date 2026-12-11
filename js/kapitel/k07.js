'use strict';
// Kapitel 7 Kristallgrotten: Gegnerverhalten + Zeichnungen
Object.assign(BH,{
  slinger(e,dt){ e.t-=dt; const d=dist(e,P)||1, sp=ED.slinger.spd; e.face=P.x<e.x?-1:1;
    if(e.st==='wind'){ e.vx=e.vy=0; if(e.t>.22) e.da=Math.atan2(P.y+P.vy*.25-e.y,P.x+P.vx*.25-e.x);
      if(e.t<=0){ const n=e.n||1; for(let k=0;k<n;k++) disc(e.x,e.y-8,e.da+(k-(n-1)/2)*.34,SLR,e.dmg*.9); e.sq=1; sfx('dash',{vol:.3,rate:1.7,min:.05}); tone(520,.1,'triangle',.04,260);
        if(e.k>0){ e.k--; e.t=.42; } else { e.st='move'; e.t=rand(1.5,2.1); } } return; }
    const see=los(e.x,e.y,P.x,P.y,shotSolidT);
    if(!see||d>300){ const p=pathDir(e); e.vx=p.x*sp; e.vy=p.y*sp; }
    else { if(!e.side) e.side=Math.random()<.5?-1:1; if(e.hitWall) e.side*=-1; const ux=(P.x-e.x)/d, uy=(P.y-e.y)/d, k=d<180?-.9:d>250?.5:0; e.vx=(-uy*e.side*.7+ux*k)*sp; e.vy=(ux*e.side*.7+uy*k)*sp; }
    if(e.t<=0){ if(see&&d<SLR+70){ e.st='wind'; e.t=.75; e.n=G.room>=7?3:1; e.k=G.room>=17?1:0; e.da=Math.atan2(P.y-e.y,P.x-e.x); e.vx=e.vy=0; tone(300,.15,'triangle',.04,520); } else e.t=.4; } },
  geode(e,dt){ e.t-=dt; e.face=P.x<e.x?-1:1;
    if(e.st==='open'){ e.vx=e.vy=0; e.op=Math.min(1,(e.op||0)+dt/.45); if(e.t<=0){ e.shell=false; e.op=1; const big=G.room>=12, n=big?11:9, a0=rand(0,TAU); ringBullets(e.x,e.y-8,n,125,e.dmg*.6,a0); if(big){ e.k2=.35; e.a0=a0+Math.PI/n; }
        burst(e.x,e.y-10,['#e2b2ff','#8ff4ff','#fff'],10,200); e.sq=1; tone(640,.15,'triangle',.05,980); e.st='vuln'; e.t=1.5; } return; }
    if(e.st==='vuln'){ e.vx=e.vy=0; e.shell=false; if(e.k2>0){ e.k2-=dt; if(e.k2<=0) ringBullets(e.x,e.y-8,11,100,e.dmg*.6,e.a0); } if(e.t<=0){ e.st='idle'; e.t=rand(2.2,3); e.shell=true; tone(160,.15,'sine',.04,90); } return; }
    e.shell=true; e.op=Math.max(0,(e.op||0)-dt*4); const p=pathDir(e); e.vx=p.x*ED.geode.spd; e.vy=p.y*ED.geode.spd;
    if(e.t<=0){ e.st='open'; e.t=.45; e.vx=e.vy=0; tone(180,.3,'sine',.05,360); } },
  mite(e,dt){ e.t-=dt; const p=pathDir(e), w=Math.sin(G.time*9+e.id)*.6, sp=ED.mite.spd;
    if(e.st==='pause'){ e.vx*=.82; e.vy*=.82; if(e.t<=0){ e.st='run'; e.t=rand(.7,1); } }
    else { e.vx=(p.x-p.y*w)*sp; e.vy=(p.y+p.x*w)*sp; if(e.t<=0){ e.st='pause'; e.t=rand(.3,.55); } }
    if(Math.abs(e.vx)>8) e.face=e.vx<0?-1:1; },
  warden(e,dt){ e.t-=dt; const half=e.hp<e.maxHp*.5;
    switch(e.st){
      case 'idle':{ e.shell=false; const p=pathDir(e), sp=ED.warden.spd*(half?1.25:1); e.vx=p.x*sp; e.vy=p.y*sp; e.face=P.x<e.x?-1:1;
        if(e.t<=0){ e.vx=e.vy=0; if(!e.seq.length) e.seq=['fan','roll','spikes','fan','roll'].sort(()=>Math.random()-.5); const a=e.seq.shift();
          if(a==='fan'){ e.st='fanW'; e.t=.65; e.k=half?2:1; e.da=Math.atan2(P.y-e.y,P.x-e.x); tone(300,.2,'triangle',.05,520); }
          if(a==='roll'){ e.st='curl'; e.t=.75; e.shell=true; e.da=Math.atan2(P.y-e.y,P.x-e.x); tone(140,.5,'sawtooth',.05,70); }
          if(a==='spikes'){ e.st='cast'; e.t=1.2; const a0=Math.atan2(P.y-e.y,P.x-e.x); for(const da of half?[-.4,0,.4]:[-.2,.2]){ for(let k=1;k<=8;k++){ const x=e.x+Math.cos(a0+da)*(20+k*44), y=e.y+Math.sin(a0+da)*(20+k*44); if(x<12||y<12||x>RW-12||y>RH-12) break; if(moveSolid(Math.floor(x/T),Math.floor(y/T))) continue; G.mk.push({src:curE&&curE.type,x,y,r:26,t:-k*.07,dur:.8,dmg:e.dmg*.75,cry:true}); } } tone(700,.3,'triangle',.05,1100); }
        } break; }
      case 'fanW':{ e.vx=e.vy=0; if(e.t>.2) e.da=Math.atan2(P.y-e.y,P.x-e.x); if(e.t<=0){ const n=half?7:5; for(let k=0;k<n;k++) disc(e.x,e.y-10,e.da+(k-(n-1)/2)*.26,300,e.dmg*.7,{r:11,big:true,spl:half?3:0}); e.sq=1; sfx('dash',{vol:.4,rate:1.2,min:.05}); if(--e.k>0){ e.t=.5; } else { e.st='cast'; e.t=.6; } } break; }
      case 'curl':{ e.vx=e.vy=0; e.shell=true; if(e.t>.25) e.da=Math.atan2(P.y-e.y,P.x-e.x); if(e.t<=0){ e.st='roll'; e.t=1.8; e.bn=half?3:2; sfx('dash',{vol:.5,rate:.8}); } break; }
      case 'roll':{ e.shell=true; const sp=half?400:360; e.spin=(e.spin||0)+dt*12; e.face=Math.cos(e.da)<0?-1:1;
        if(e.hitWall){ shake(.25); ringBullets(e.x,e.y,8,120,e.dmg*.45,rand(0,1)); burst(e.x,e.y,['#e2b2ff','#c9c4d8','#fff'],10,220); sfx('boom',{vol:.4,rate:1.3,min:.05});
          if(e.bn-->0) e.da=Math.atan2(P.y-e.y,P.x-e.x)+rand(-.25,.25); else { e.st='stun'; e.t=1.1; e.vx=e.vy=0; break; } }
        e.vx=Math.cos(e.da)*sp; e.vy=Math.sin(e.da)*sp; if(Math.random()<dt*25) part({x:e.x,y:e.y+e.r*.6,vx:rand(-20,20),vy:rand(-30,0),r:rand(5,8),R:1.6,col:'#9fb0b8',life:.35,k:'smoke',drag:3});
        if(e.t<=0){ e.st='stun'; e.t=.9; e.vx=e.vy=0; } break; }
      case 'stun':{ e.vx=e.vy=0; e.shell=false; if(e.t<=0){ e.st='idle'; e.t=rand(.5,.8); } break; }
      case 'cast':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=rand(.5,.8); } break; }
    } },
  boss7(e,dt){ const p2=e.p2; e.t-=dt; if(e.inv>0) e.inv-=dt; e.fly=true;
    if(!p2&&e.hp<e.maxHp*.5){ e.p2=true; e.st='roar'; e.t=1.2; e.inv=1.2; e.vx=e.vy=0; sfx('bell',{vol:.8,rate:.6}); tone(75,.9,'sawtooth',.1,40); shake(.7);  G.bl=[]; G.ln=[]; G.mk=[];G.bm=[]; ring(e.x,e.y,10,170,'#e2b2ff',.5,8); burst(e.x,e.y-20,['#e2b2ff','#8ff4ff','#fff'],30,360,{size:1.4}); return; }
    switch(e.st){
      case 'idle':{ const d=dist(e,P), spd=ED.boss7.spd*(p2?1.2:1); e.face=P.x<e.x?-1:1; const a=Math.atan2(P.y-e.y,P.x-e.x);
        if(d>240){ e.vx=Math.cos(a)*spd; e.vy=Math.sin(a)*spd; } else { const b=a+Math.PI/2*(e.id%2?1:-1); e.vx=Math.cos(b)*spd*.7; e.vy=Math.sin(b)*spd*.7+(e.y>RH*.55?-spd*.5:0); }
        if(e.t<=0){ if(!e.seq.length) e.seq=(p2?['discs','cage','shards','shatter','summon','discs']:['discs','cage','shards','shatter']).sort(()=>Math.random()-.5);
          const q=e.seq.shift(); e.vx=e.vy=0;
          if(q==='discs'){ e.st='discs'; e.k=p2?4:3; e.emit=.5; tone(440,.25,'triangle',.05,880); }
          if(q==='cage'){ e.st='cast'; e.t=1.6; const n=12, R0=100, g0=rand(0,TAU), px=P.x, py=P.y; for(let k=2;k<n;k++){ const b=g0+k*TAU/n, x=px+Math.cos(b)*R0, y=py+Math.sin(b)*R0; if(x<10||y<10||x>RW-10||y>RH-10||moveSolid(Math.floor(x/T),Math.floor(y/T))) continue; G.mk.push({src:curE&&curE.type,x,y,r:30,t:0,dur:1.05,dmg:e.dmg*.75,cry:true}); }
            G.mk.push({src:curE&&curE.type,x:px,y:py,r:64,t:-.55,dur:1.05,dmg:e.dmg*.8,cry:true}); tone(900,.4,'triangle',.05,1500); }
          if(q==='shards'){ e.st='cast'; e.t=1.25; const n=p2?9:6; for(let k=0;k<n;k++){ const f=freeNear(P.x+(k?rand(-140,140):P.vx*.35),P.y+(k?rand(-140,140):P.vy*.35)); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:40,t:-k*.1,dur:1.05,dmg:e.dmg*.75,sh:{x:e.x,y:e.y-44},cry:true}); } tone(260,.3,'sine',.07,620); }
          if(q==='shatter'){ e.st='shatW'; e.t=.75; e.k=p2?2:1; e.a0=rand(0,TAU); G.mk.push({src:curE&&curE.type,x:e.x,y:e.y,r:84,t:0,dur:.75,dmg:0}); tone(160,.6,'sawtooth',.06,60); }
          if(q==='summon'){ e.st='cast'; e.t=.8; for(const sd of [-1,1]){ const f=freeNear(e.x+sd*80,e.y+20); const m=mkEnemy(sd<0?'slinger':'mite',f.x,f.y,0); m.spawnT=.5; G.en.push(m); } tone(330,.3,'sine',.07,180); }
        } break; }
      case 'discs':{ e.vx=e.vy=0; e.emit-=dt; if(e.emit<=0&&e.k>0){ e.k--; e.emit=.55; const n=p2?7:5, a0=Math.atan2(P.y-e.y,P.x-e.x)+(e.k%2?.13:-.13); for(let i=0;i<n;i++) disc(e.x,e.y-16,a0+(i-(n-1)/2)*.27,330,e.dmg*.6,{r:10,big:true,ret:p2?1:0}); e.sq=1; sfx('dash',{vol:.35,rate:1.5,min:.05}); }
        if(e.k<=0&&e.emit<=0){ e.st='idle'; e.t=p2?1.1:1; } break; }
      case 'shatW':{ e.vx=e.vy=0; if(e.t<=0){ if(dist(e,P)<84+P.hr) hurt(e.dmg*.8); const n=p2?18:16; for(let k=0;k<n;k++) disc(e.x,e.y,e.a0+k*TAU/n,260,e.dmg*.55,{r:9}); e.a0+=Math.PI/n; shake(.4); ring(e.x,e.y,20,110,'#e8d0ff',.35,8); burst(e.x,e.y,['#e2b2ff','#8ff4ff','#fff'],22,320,{size:1.3}); sfx('boom',{vol:.6,rate:1.1});
          if(--e.k>0){ e.t=.6; G.mk.push({src:curE&&curE.type,x:e.x,y:e.y,r:84,t:0,dur:.6,dmg:0}); } else { e.st='cast'; e.t=.6; } } break; }
      case 'cast': case 'roar':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=p2?.5:.8; } break; }
    } }
});
Object.assign(DR,{
  slinger(e,col,fl){ const r=e.r, w=e.st==='wind', s=1+e.sq*.15, F=c=>fl?'#fff':c; cx.fillStyle='rgba(0,0,0,.22)'; cx.beginPath(); cx.ellipse(0,r*.85,r*.95,r*.32,0,0,TAU); cx.fill();
    const step=Math.abs(e.vx)+Math.abs(e.vy)>10?Math.sin(G.time*14+e.id)*2:0; cx.scale(s*(e.face||1),2-s);
    ell(-r*.42,r*.78+step,r*.26,r*.15,F('#2e2440'),2.5); ell(r*.42,r*.78-step,r*.26,r*.15,F('#2e2440'),2.5);
    for(const sd of [-1,1]){ cx.beginPath(); cx.moveTo(sd*r*.45,-r*.6); cx.lineTo(sd*r*.85,-r*1.25); cx.lineTo(sd*r*.2,-r*.85); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=2.5; cx.strokeStyle=OUT; cx.stroke(); cx.beginPath(); cx.moveTo(sd*r*.68,-r*1.0); cx.lineTo(sd*r*.85,-r*1.25); cx.lineTo(sd*r*.55,-r*1.05); cx.closePath(); cx.fillStyle=F('#8ff4ff'); cx.fill(); }
    ell(0,0,r*.95,r*.9,F(col),3); if(!fl){ ell(0,r*.3,r*.6,r*.42,'#a99ad8',0); ell(-r*.38,-r*.42,r*.2,r*.12,'rgba(255,255,255,.45)',0,-.5); }
    eyes(r*.12,-r*.12,r*.3,0,0,.9,fl);
    const ay=w?-r*1.75:-r*.1, ax=w?-r*.1:r*.95; cx.strokeStyle=OUT; cx.lineWidth=3; cx.beginPath(); cx.moveTo(r*.6,-r*.1); cx.quadraticCurveTo(r*1.1,w?-r*1.2:-r*.1,ax,ay); cx.stroke();
    cx.save(); cx.translate(ax,ay); cx.scale(1,.55); const sp=w?G.time*22:0; cx.beginPath(); for(let k=0;k<6;k++){ const a=sp+k*Math.PI/3; cx.lineTo(Math.cos(a)*r*.62,Math.sin(a)*r*.62); } cx.closePath(); cx.fillStyle=F('#8ff4ff'); cx.fill(); cx.lineWidth=2.6; cx.stroke(); cx.restore();
    if(w&&!fl){ cx.strokeStyle='rgba(143,244,255,.6)'; cx.lineWidth=2; cx.beginPath(); cx.arc(ax,ay,r*.9,G.time*22,G.time*22+2.2); cx.stroke(); } },
  geode(e,col,fl){ const r=e.r, k=e.op||0, F=c=>fl?'#fff':c, s=1+e.sq*.1; cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(0,r*.75,r*1.05,r*.34,0,0,TAU); cx.fill(); cx.scale(s,2-s);
    if(k>0&&!fl){ cx.fillStyle='rgba(220,160,255,'+(.25*k)+')'; cx.beginPath(); cx.arc(0,-r*.2,r*1.5,0,TAU); cx.fill(); }
    cx.beginPath(); cx.arc(0,-r*.05,r,0,Math.PI); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(k>.05){ for(const [dx,hh,a,c] of [[-r*.45,.55,-.4,'#8ff4ff'],[r*.45,.6,.4,'#8ff4ff'],[-r*.15,.8,-.12,'#d9a8ff'],[r*.18,.75,.15,'#e2b2ff']]){ cx.save(); cx.translate(dx,-r*.05); cx.rotate(a); const h=r*hh*k; cx.beginPath(); cx.moveTo(-r*.14,0); cx.lineTo(0,-h); cx.lineTo(r*.14,0); cx.closePath(); cx.fillStyle=F(c); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); cx.restore(); }
      eyes(0,r*.28,r*.28,0,0,.75,fl); }
    else { cx.strokeStyle=OUT; cx.lineWidth=2.4; for(const sd of [-1,1]){ cx.beginPath(); cx.moveTo(sd*r*.18,r*.25); cx.lineTo(sd*r*.42,r*.22); cx.stroke(); } }
    cx.save(); cx.translate(-r,-r*.05); cx.rotate(-k*1.05); cx.translate(r,0);
    cx.beginPath(); cx.arc(0,0,r,Math.PI,TAU); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='rgba(255,255,255,.22)'; cx.beginPath(); cx.ellipse(-r*.35,-r*.55,r*.28,r*.14,-.4,0,TAU); cx.fill(); cx.fillStyle='rgba(40,30,60,.35)'; for(const [x,y,q] of [[r*.35,-r*.45,.16],[-r*.1,-r*.25,.11],[r*.55,-r*.15,.09]]){ cx.beginPath(); cx.arc(x,y,r*q,0,TAU); cx.fill(); }
      cx.strokeStyle='rgba(30,20,50,.45)'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.6,-r*.1); cx.lineTo(-r*.3,-r*.35); cx.lineTo(-r*.05,-r*.15); cx.stroke(); }
    cx.restore(); },
  mite(e,col,fl){ const r=e.r, t=G.time*20+e.id, F=c=>fl?'#fff':c, mv=e.st!=='pause'; cx.fillStyle='rgba(0,0,0,.22)'; cx.beginPath(); cx.ellipse(0,r*.75,r*.9,r*.3,0,0,TAU); cx.fill(); cx.scale(e.face||1,1);
    cx.strokeStyle=OUT; cx.lineWidth=2.2; for(let k=0;k<3;k++){ const x=-r*.5+k*r*.5, q=mv?Math.sin(t+k*2)*r*.18:0; for(const sd of [-1,1]){ cx.beginPath(); cx.moveTo(x,r*.2); cx.lineTo(x+q*sd+sd*r*.15,r*.75); cx.stroke(); } }
    cx.translate(0,mv?-Math.abs(Math.sin(t*.5))*2:0); cx.beginPath(); cx.moveTo(-r*1.05,r*.15); cx.lineTo(-r*.4,-r*.75); cx.lineTo(r*.55,-r*.6); cx.lineTo(r*1.05,r*.1); cx.lineTo(r*.3,r*.5); cx.lineTo(-r*.6,r*.45); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=2.6; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.beginPath(); cx.moveTo(-r*.4,-r*.75); cx.lineTo(r*.55,-r*.6); cx.lineTo(r*.1,-r*.05); cx.lineTo(-r*.55,0); cx.closePath(); cx.fillStyle='#f0d4ff'; cx.fill(); cx.strokeStyle='rgba(60,20,90,.4)'; cx.lineWidth=1.4; cx.beginPath(); cx.moveTo(r*.1,-r*.05); cx.lineTo(r*.3,r*.5); cx.stroke(); }
    ell(r*.55,-r*.1,r*.13,r*.17,fl?'#fff':OUT,0); ell(r*.85,-r*.05,r*.11,r*.15,fl?'#fff':OUT,0); },
  warden(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, roll=e.st==='roll'||e.st==='curl', s=1+e.sq*.1; cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(0,r*.75,r*1.2,r*.38,0,0,TAU); cx.fill();
    if(roll){ cx.translate(0,-r*.1); if(e.st==='curl') cx.translate(Math.sin(G.time*60)*1.5,0); ell(0,0,r*.95,r*.95,F(col),3.5); if(!fl){ cx.save(); cx.beginPath(); cx.arc(0,0,r*.92,0,TAU); cx.clip(); cx.strokeStyle='#c39cff'; cx.lineWidth=r*.28; const sp=e.spin||0; for(let k=0;k<3;k++){ const a=sp+k*TAU/3; cx.beginPath(); cx.moveTo(Math.cos(a)*-r,Math.sin(a)*-r*.3); cx.quadraticCurveTo(0,Math.sin(sp*2+k)*r*.4,Math.cos(a)*r,Math.sin(a)*r*.3); cx.stroke(); } cx.restore(); ell(-r*.35,-r*.4,r*.25,r*.13,'rgba(255,255,255,.35)',0,-.5); } return; }
    cx.scale(s*(e.face||1),2-s);
    for(const [x,y] of [[-r*.7,r*.55],[r*.55,r*.6]]) ell(x,y,r*.28,r*.2,F('#3a4654'),2.6);
    ell(r*.95,r*.1,r*.42,r*.36,F('#7f8f9c'),3); if(!fl){ ell(r*.85,-r*.05,r*.16,r*.1,'rgba(255,255,255,.4)',0); } ell(r*1.0,r*.02,r*.08,r*.11,fl?'#fff':'#ffe066',1.6); ell(r*1.22,r*.04,r*.07,r*.1,fl?'#fff':'#ffe066',1.6);
    cx.beginPath(); cx.ellipse(-r*.05,0,r*1.05,r*.85,0,Math.PI,0); cx.lineTo(r*1.0,r*.3); cx.quadraticCurveTo(0,r*.55,-r*1.1,r*.3); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3.5; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='rgba(20,30,40,.35)'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.9,r*.15); cx.quadraticCurveTo(0,r*.35,r*.9,r*.15); cx.stroke(); }
    for(const [x,hh,a,c] of [[-r*.6,.55,-.45,'#8ff4ff'],[-r*.2,.85,-.15,'#c39cff'],[r*.2,.75,.12,'#e2b2ff'],[r*.55,.5,.4,'#8ff4ff'],[0,.45,0,'#f0dcff']]){ cx.save(); cx.translate(x,-r*.62+Math.abs(x)*.25); cx.rotate(a); const h=r*hh; cx.beginPath(); cx.moveTo(-r*.15,r*.1); cx.lineTo(-r*.13,-h+r*.12); cx.lineTo(0,-h); cx.lineTo(r*.13,-h+r*.12); cx.lineTo(r*.15,r*.1); cx.closePath(); cx.fillStyle=F(c); cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke(); if(!fl){ cx.fillStyle='rgba(255,255,255,.5)'; cx.fillRect(-r*.08,-h+r*.15,r*.06,h*.5); } cx.restore(); } },
  boss7(e,col,fl){ const r=e.r, t=G.time, bob=Math.sin(t*2)*5, F=c=>fl?'#fff':c, ec=e.p2?'#ff7ad9':'#8ff4ff', s=1+e.sq*.1, oa=t*(e.p2?2.2:1.4);
    cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(0,r*1.05,r*.95,r*.3,0,0,TAU); cx.fill();
    const shard=(a,back)=>{ const y=Math.sin(a), x=Math.cos(a); if((y<0)!==back) return; const R=r*1.55, px=x*R, py=y*R*.38-r*.35+bob; cx.save(); cx.translate(px,py); cx.rotate(a*.5); const q=r*.2*(back?.85:1); cx.beginPath(); cx.moveTo(0,-q*1.6); cx.lineTo(q*.7,0); cx.lineTo(0,q*1.1); cx.lineTo(-q*.7,0); cx.closePath(); cx.fillStyle=F(back?'#9a7ad8':'#d9a8ff'); cx.fill(); cx.lineWidth=2.2; cx.strokeStyle=OUT; cx.stroke(); cx.restore(); };
    const n=e.p2?8:6; for(let k=0;k<n;k++) shard(oa+k*TAU/n,true);
    cx.save(); cx.translate(0,bob-r*.2); cx.scale(s,2-s);
    if(!fl){ const gl=cx.createRadialGradient(0,0,r*.2,0,0,r*1.9); gl.addColorStop(0,e.p2?'rgba(255,120,220,.4)':'rgba(170,140,255,.4)'); gl.addColorStop(1,'rgba(0,0,0,0)'); cx.fillStyle=gl; cx.beginPath(); cx.arc(0,0,r*1.9,0,TAU); cx.fill(); }
    for(const sd of [-1,1]){ const hy=Math.sin(t*2.4+sd)*4; cx.save(); cx.translate(sd*r*1.25,r*.25+hy); cx.rotate(sd*.3); cx.beginPath(); cx.moveTo(0,-r*.45); cx.lineTo(sd*r*.28,-r*.05); cx.lineTo(0,r*.4); cx.lineTo(-sd*r*.22,0); cx.closePath(); cx.fillStyle=F('#8a6ad0'); cx.fill(); cx.lineWidth=2.6; cx.strokeStyle=OUT; cx.stroke(); cx.restore(); }
    for(const [x,hh,a] of [[-r*.42,.55,-.35],[0,.85,0],[r*.42,.55,.35]]){ cx.save(); cx.translate(x,-r*.95); cx.rotate(a); cx.beginPath(); cx.moveTo(-r*.12,r*.1); cx.lineTo(0,-r*hh); cx.lineTo(r*.12,r*.1); cx.closePath(); cx.fillStyle=F(e.p2?'#ffb0ea':'#c9f8ff'); cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke(); cx.restore(); }
    const body=[[0,-r*1.15],[r*.82,-r*.55],[r*.7,r*.55],[0,r*1.05],[-r*.7,r*.55],[-r*.82,-r*.55]]; cx.beginPath(); body.forEach((q,i)=>i?cx.lineTo(q[0],q[1]):cx.moveTo(q[0],q[1])); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3.5; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.beginPath(); cx.moveTo(0,-r*1.15); cx.lineTo(-r*.82,-r*.55); cx.lineTo(-r*.7,r*.55); cx.lineTo(0,r*1.05); cx.lineTo(-r*.15,-r*.2); cx.closePath(); cx.fillStyle='rgba(255,255,255,.18)'; cx.fill();
      cx.beginPath(); cx.moveTo(0,-r*1.15); cx.lineTo(r*.82,-r*.55); cx.lineTo(r*.7,r*.55); cx.lineTo(0,r*1.05); cx.lineTo(r*.15,-r*.2); cx.closePath(); cx.fillStyle='rgba(20,10,50,.18)'; cx.fill();
      cx.strokeStyle='rgba(255,255,255,.3)'; cx.lineWidth=1.6; cx.beginPath(); cx.moveTo(-r*.82,-r*.55); cx.lineTo(-r*.15,-r*.2); cx.lineTo(r*.82,-r*.55); cx.moveTo(-r*.15,-r*.2); cx.lineTo(0,r*1.05); cx.stroke();
      if(e.p2){ cx.strokeStyle='#ffd6f4'; cx.lineWidth=2.2; cx.beginPath(); cx.moveTo(r*.5,-r*.6); cx.lineTo(r*.25,-r*.2); cx.lineTo(r*.42,r*.1); cx.lineTo(r*.2,r*.45); cx.moveTo(-r*.55,r*.1); cx.lineTo(-r*.3,r*.3); cx.stroke(); } }
    const ex=clamp((P.x-e.x)/80,-1,1)*r*.12, ey=clamp((P.y-e.y)/80,-1,1)*r*.08;
    if(!fl){ const g2=cx.createRadialGradient(0,-r*.1,0,0,-r*.1,r*.55); g2.addColorStop(0,ec); g2.addColorStop(1,'rgba(0,0,0,0)'); cx.fillStyle=g2; cx.beginPath(); cx.arc(0,-r*.1,r*.55,0,TAU); cx.fill(); }
    ell(0,-r*.1,r*.36,r*.3,fl?'#fff':'#f4fdff',3); ell(ex,-r*.1+ey,r*.11,r*.22,fl?'#fff':(e.st==='cast'||e.st==='shatW'?ec:'#2b2135'),0); if(!fl) ell(ex-r*.08,-r*.2+ey,r*.06,r*.05,'#fff',0);
    cx.restore();
    for(let k=0;k<n;k++) shard(oa+k*TAU/n,false); }
});
