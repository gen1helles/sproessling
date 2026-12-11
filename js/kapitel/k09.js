'use strict';
// Kapitel 9 Zwielichtwald: Gegnerverhalten + Zeichnungen
Object.assign(BH,{
  wolf(e,dt){ e.t-=dt; const d=dist(e,P)||1, sp=ED.wolf.spd, sr=G.sr!=null?G.sr:G.room;
    if(e.st==='crouch'){ e.vx=e.vy=0; if(e.t>.18) e.da=Math.atan2(P.y-e.y,P.x-e.x); e.face=Math.cos(e.da)<0?-1:1; if(e.t<=0){ e.st='pounce'; e.t=Math.min(230,rayLen(e.x,e.y,e.da,230))/560; sfx('dash',{vol:.35,rate:1.3,min:.05}); } return; }
    if(e.st==='pounce'){ e.vx=Math.cos(e.da)*560; e.vy=Math.sin(e.da)*560; if(e.hitWall||e.t<=0){ e.st='rest'; e.t=.55; e.vx=e.vy=0; } return; }
    if(e.st==='rest'){ e.vx*=.8; e.vy*=.8; if(e.t<=0){ e.st='idle'; e.t=rand(1,1.7); } return; }
    const see=los(e.x,e.y,P.x,P.y,moveSolid);
    if(!see||d>260){ const p=pathDir(e); e.vx=p.x*sp; e.vy=p.y*sp; }
    else { if(!e.side) e.side=Math.random()<.5?-1:1; if(e.hitWall) e.side*=-1; const ux=(P.x-e.x)/d, uy=(P.y-e.y)/d, k=d<150?-.7:d>210?.6:0; e.vx=(-uy*e.side*.85+ux*k)*sp; e.vy=(ux*e.side*.85+uy*k)*sp; }
    if(Math.abs(e.vx)>8) e.face=e.vx<0?-1:1;
    if(e.t<=0&&see&&d<250){ if(G.time-(G.wlast||-9)<.45){ e.t=.3; return; } G.wlast=G.time; e.st='crouch'; e.t=sr>=8?.5:.6; e.da=Math.atan2(P.y-e.y,P.x-e.x); e.vx=e.vy=0; tone(300,.18,'sawtooth',.03,200); } },
  wisp(e,dt){ e.vx=e.vy=0; e.t-=dt; e.fly=true; e.face=P.x<e.x?-1:1; const sr=G.sr!=null?G.sr:G.room;
    if(e.st==='blink'){ e.alpha=Math.max(.15,e.t/.6); if(e.t<=0){ burst(e.x,e.y-10,['#9fe8ff','#fff'],8,140); e.x=e.tx; e.y=e.ty; e.alpha=1; e.st='glow'; e.t=.35; burst(e.x,e.y-10,['#9fe8ff','#e6fbff'],10,160); tone(880,.12,'sine',.03,1320); } return; }
    if(e.st==='glow'||e.st==='glow2'){ if(e.t<=0){ const n=e.st==='glow2'?8:sr>=12?8:6, o=e.st==='glow2'?e.o2:rand(0,1); for(let k=0;k<n;k++){ bullet(e.x,e.y-12,o+k*TAU/n,105,e.dmg*.8,8); G.bl[G.bl.length-1].wisp=true; } e.sq=1;
        if(e.st==='glow'&&sr>=10){ e.st='glow2'; e.t=.4; e.o2=o+Math.PI/n; } else { e.st='idle'; e.t=rand(1.8,2.6); } } return; }
    if(e.t<=0){ let f=null; for(let k=0;k<14;k++){ const a=rand(0,TAU), rr=rand(150,240), q=freeNear(clamp(P.x+Math.cos(a)*rr,30,RW-30),clamp(P.y+Math.sin(a)*rr,30,RH-30)); if(Math.hypot(q.x-P.x,q.y-P.y)>120&&!moveSolid(Math.floor(q.x/T),Math.floor(q.y/T))){ f=q; break; } }
      if(f){ e.tx=f.x; e.ty=f.y; e.st='blink'; e.t=.6; tone(600,.2,'sine',.025,900); } else e.t=.5; } },
  mwolf(e,dt){ e.t-=dt; const half=e.hp<e.maxHp*.5;
    switch(e.st){
      case 'idle':{ const p=pathDir(e), sp=ED.mwolf.spd*(half?1.2:1); e.vx=p.x*sp; e.vy=p.y*sp; if(Math.abs(e.vx)>8) e.face=e.vx<0?-1:1;
        if(e.t<=0){ e.vx=e.vy=0; if(!e.seq.length) e.seq=['pounce','claw','howl','pounce','circle'].sort(()=>Math.random()-.5); const a=e.seq.shift();
          if(a==='pounce'){ e.st='crouch'; e.t=half?.48:.62; e.k=half?4:3; e.da=Math.atan2(P.y-e.y,P.x-e.x); tone(260,.3,'sawtooth',.05,150); }
          if(a==='claw'){ e.st='clawW'; e.t=.5; e.k=3; tone(520,.2,'triangle',.05,300); }
          if(a==='howl'){ e.st='howl'; e.t=1.1; tone(330,1,'sine',.07,520); }
          if(a==='circle'){ e.st='run'; e.t=2; e.oa=Math.atan2(e.y-P.y,e.x-P.x); e.sd=Math.random()<.5?-1:1; e.emit=.3; }
        } break; }
      case 'crouch':{ e.vx=e.vy=0; if(e.t>.2) e.da=Math.atan2(P.y-e.y,P.x-e.x); e.face=Math.cos(e.da)<0?-1:1; if(e.t<=0){ e.st='leap'; e.t=Math.min(300,rayLen(e.x,e.y,e.da,300))/620; sfx('dash',{vol:.5,rate:.9}); } break; }
      case 'leap':{ e.vx=Math.cos(e.da)*620; e.vy=Math.sin(e.da)*620; if(e.hitWall||e.t<=0){ e.vx=e.vy=0; ringBullets(e.x,e.y,half?10:8,125,e.dmg*.5,rand(0,1)); burst(e.x,e.y,['#c8d0ff','#fff'],10,200); shake(.15); if(--e.k>0){ e.st='crouch'; e.t=half?.36:.45; } else { e.st='stun'; e.t=.9; } } break; }
      case 'clawW':{ e.vx=e.vy=0; if(e.t<=0){ const n=half?7:5, a0=Math.atan2(P.y-e.y,P.x-e.x)+(e.k%2?.11:0); for(let k=0;k<n;k++) bullet(e.x,e.y-14,a0+(k-(n-1)/2)*.22,165,e.dmg*.6,9); e.sq=1; sfx('dash',{vol:.3,rate:1.7,min:.05}); if(--e.k>0) e.t=.35; else { e.st='cast'; e.t=.6; } } break; }
      case 'howl':{ e.vx=e.vy=0; if(e.t<=0){ ringBullets(e.x,e.y-14,half?16:12,110,e.dmg*.5,rand(0,1)); if(G.en.filter(o=>!o.dead&&o.type==='wolf').length<3) for(const sd of [-1,1]){ const f=freeNear(e.x+sd*90,e.y+40); const m=mkEnemy('wolf',f.x,f.y,0); m.spawnT=.6; G.en.push(m); } shake(.2); e.st='cast'; e.t=.6; } break; }
      case 'run':{ e.oa+=dt*2.1*e.sd; const tx=P.x+Math.cos(e.oa)*190, ty=P.y+Math.sin(e.oa)*190, dx=tx-e.x, dy=ty-e.y, dd=Math.hypot(dx,dy)||1, sp=Math.min(300,dd*6); e.vx=dx/dd*sp; e.vy=dy/dd*sp; if(Math.abs(e.vx)>8) e.face=e.vx<0?-1:1; e.emit-=dt; if(e.emit<=0){ e.emit=half?.22:.3; bullet(e.x,e.y-14,Math.atan2(P.y-e.y,P.x-e.x),170,e.dmg*.55,8); } if(e.t<=0){ e.st='cast'; e.t=.5; e.vx=e.vy=0; } break; }
      case 'stun': case 'cast':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=rand(.5,.8); } break; }
    } },
  boss9(e,dt){ const p2=e.p2; e.t-=dt; if(e.inv>0) e.inv-=dt; e.fly=true;
    if(!p2&&e.hp<e.maxHp*.5&&!['rise','aim','dive'].includes(e.st)){ e.p2=true; e.st='roar'; e.t=1.2; e.inv=1.2; e.vx=e.vy=0; e.air=false; e.z=0; e.alpha=1; G.dark=0; sfx('bell',{vol:.8,rate:.6}); tone(70,.9,'sawtooth',.1,40); shake(.7);  G.bl=[]; G.ln=[]; G.mk=[]; G.bm=[]; ring(e.x,e.y,10,180,'#b9a8ff',.5,8); burst(e.x,e.y-20,['#b9a8ff','#fff6a0','#fff'],30,360,{size:1.4}); return; }
    switch(e.st){
      case 'idle':{ const spd=ED.boss9.spd*(p2?1.2:1), tx=clamp(P.x+Math.sin(G.time*.8)*110,80,RW-80), ty=RH*.28, dx=tx-e.x, dy=ty-e.y, dd=Math.hypot(dx,dy)||1, m=Math.min(1,dd/40); e.vx=dx/dd*spd*m; e.vy=dy/dd*spd*m; e.face=P.x<e.x?-1:1;
        if(e.t<=0){ if(!e.seq.length) e.seq=(p2?['fan','dive','storm','eclipse','dive','wisps','fan']:['fan','dive','eclipse','fan','wisps']).sort(()=>Math.random()-.5);
          const q=e.seq.shift(); e.vx=e.vy=0;
          if(q==='fan'){ e.st='flap'; e.t=.55; e.k=p2?3:2; tone(420,.3,'triangle',.05,640); }
          if(q==='dive'){ e.st='rise'; e.t=.5; e.k=p2?2:1; sfx('dash',{vol:.4,rate:.7}); }
          if(q==='eclipse'){ G.dark=G.darkMax=p2?5.6:5; e.st='ecl'; e.t=G.dark-.4; e.emit=.9; tone(110,1.2,'sine',.08,60);  }
          if(q==='wisps'){ e.st='cast'; e.t=.9; if(G.en.filter(o=>!o.dead&&o.type==='wisp').length<3) for(const sd of [-1,1]){ const f=freeNear(RW/2+sd*RW*.32,RH*.55); const m=mkEnemy('wisp',f.x,f.y,0); m.spawnT=.6; m.t=1.2; G.en.push(m); } tone(700,.5,'sine',.05,1000); }
          if(q==='storm'){ e.st='storm'; e.t=2.8; e.emit=0; e.sa=rand(0,TAU); e.sd=Math.random()<.5?-1:1; tone(200,.8,'sawtooth',.05,400); }
        } break; }
      case 'flap':{ e.vx=e.vy=0; if(e.t<=0){ const n=p2?9:7, a0=Math.atan2(P.y-e.y,P.x-e.x)+(e.k%2?.07:0); for(let k=0;k<n;k++){ bullet(e.x,e.y-16,a0+(k-(n-1)/2)*.14,175,e.dmg*.6,8); G.bl[G.bl.length-1].moon=true; } e.sq=1; sfx('dash',{vol:.35,rate:1.4,min:.05}); if(--e.k>0) e.t=.38; else { e.st='cast'; e.t=.6; } } break; }
      case 'rise':{ e.vx=e.vy=0; e.air=true; e.z=Math.min(70,(e.z||0)+dt*160); if(e.t<=0){ e.st='aim'; e.t=p2?.62:.78; e.da=Math.atan2(P.y-e.y,P.x-e.x); } break; }
      case 'aim':{ e.vx=e.vy=0; if(e.t>.22) e.da=Math.atan2(P.y-e.y,P.x-e.x); if(e.t<=0){ e.st='dive'; e.L=Math.max(80,rayLen(e.x,e.y,e.da,900)-e.r*.6); e.t=e.L/760; e.air=false; e.z=0; sfx('dash',{vol:.6,rate:.8}); } break; }
      case 'dive':{ e.vx=Math.cos(e.da)*760; e.vy=Math.sin(e.da)*760; if(Math.random()<dt*30) part({x:e.x,y:e.y,vx:rand(-30,30),vy:rand(-40,0),r:rand(2,3.5),col:pick(['#b9a8ff','#e8dcc6']),life:.4,drag:2});
        if(e.t<=0){ e.vx=e.vy=0; const n=p2?14:10; ringBullets(e.x,e.y-10,n,120,e.dmg*.5,rand(0,1)); for(const b of G.bl.slice(-n)) b.moon=true; shake(.35); burst(e.x,e.y,['#e8dcc6','#b9a8ff','#fff'],16,260); sfx('boom',{vol:.4,rate:1.1,min:.05}); if(--e.k>0){ e.st='rise'; e.t=.35; } else { e.st='stun'; e.t=p2?.7:1; } } break; }
      case 'ecl':{ e.vx=e.vy=0; e.emit-=dt; if(e.emit<=0){ e.emit=p2?.95:1.15; const n=p2?14:12, o=rand(0,1); for(let k=0;k<n;k++){ bullet(e.x,e.y-16,o+k*TAU/n,92,e.dmg*.55,9); G.bl[G.bl.length-1].moon=true; } e.sq=1; tone(520,.2,'sine',.04,780); } if(e.t<=0){ e.st='idle'; e.t=p2?.6:.9; } break; }
      case 'storm':{ e.vx=e.vy=0; e.emit-=dt; if(e.emit<=0){ e.emit=.13; for(let k=0;k<3;k++){ bullet(e.x,e.y-16,e.sa+k*TAU/3,135,e.dmg*.5,8); G.bl[G.bl.length-1].moon=true; } e.sa+=.24*e.sd; } if(e.t<=0){ e.st='cast'; e.t=.7; } break; }
      case 'stun': case 'cast': case 'roar':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=p2?.55:.85; } break; }
    } }
});
Object.assign(DR,{
  wolf(e,col,fl){ drawWolf(e,col,fl,false); },
  mwolf(e,col,fl){ drawWolf(e,col,fl,true); },
  wisp(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, b=Math.sin(t*3)*3, gl=e.st==='glow'||e.st==='glow2'; cx.translate(0,-r*.9+b);
    if(!fl){ const g=cx.createRadialGradient(0,0,r*.3,0,0,r*(gl?3:2.4)); g.addColorStop(0,'rgba(170,235,255,.55)'); g.addColorStop(1,'rgba(170,235,255,0)'); cx.fillStyle=g; cx.beginPath(); cx.arc(0,0,r*(gl?3:2.4),0,TAU); cx.fill(); }
    const w=Math.sin(t*7)*r*.25; cx.beginPath(); cx.moveTo(-r*.85,0); cx.quadraticCurveTo(-r*.95,-r*1.05,w,-r*2.05); cx.quadraticCurveTo(r*.95,-r*1.05,r*.85,0); cx.arc(0,0,r*.85,0,Math.PI); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=2.6; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.beginPath(); cx.moveTo(-r*.45,r*.1); cx.quadraticCurveTo(-r*.5,-r*.6,w*.6,-r*1.3); cx.quadraticCurveTo(r*.5,-r*.6,r*.45,r*.1); cx.arc(0,r*.1,r*.45,0,Math.PI); cx.closePath(); cx.fillStyle='#eafcff'; cx.fill(); }
    const ey=gl?'#3a6aa0':OUT; ell(-r*.25,r*.05,r*.1,r*.15,fl?'#fff':ey,0); ell(r*.25,r*.05,r*.1,r*.15,fl?'#fff':ey,0); },
  boss9(e,col,fl){ const r=e.r, t=G.time, F=c=>fl?'#fff':c, p2=e.p2, s=1+e.sq*.1, st=e.st, up=st==='flap'||st==='rise'||st==='aim', dv=st==='dive', glow=st==='ecl'||st==='storm'||G.dark>0;
    const wa=dv?1.25:up?.75+Math.sin(t*16)*.35:.12+Math.sin(t*2.4)*.1;
    cx.save(); cx.translate(0,Math.sin(t*1.6)*4-r*.25); cx.scale(s,2-s);
    if(!fl&&glow){ const g=cx.createRadialGradient(0,-r*.3,r*.2,0,-r*.3,r*2.2); g.addColorStop(0,'rgba(185,168,255,.45)'); g.addColorStop(1,'rgba(185,168,255,0)'); cx.fillStyle=g; cx.beginPath(); cx.arc(0,-r*.3,r*2.2,0,TAU); cx.fill(); }
    for(const sd of [-1,1]){ cx.save(); cx.translate(sd*r*.72,-r*.25); cx.rotate(-sd*wa); cx.beginPath(); cx.moveTo(0,-r*.2); cx.quadraticCurveTo(sd*r*1.1,-r*.75,sd*r*1.75,-r*.1); for(let k=0;k<4;k++){ cx.lineTo(sd*r*(1.55-k*.35),r*(.25+k*.12)); cx.lineTo(sd*r*(1.38-k*.35),r*(.12+k*.12)); } cx.lineTo(0,r*.55); cx.closePath(); cx.fillStyle=F(p2?'#4b3a62':'#5a4a6a'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
      if(!fl){ cx.strokeStyle='rgba(230,215,190,.45)'; cx.lineWidth=2; for(const q of [.45,.85,1.25]){ cx.beginPath(); cx.moveTo(sd*r*q*.6,0); cx.lineTo(sd*r*q,r*.25); cx.stroke(); } } cx.restore(); }
    ell(0,0,r*.95,r*1.08,F(col),3.5);
    if(!fl){ ell(0,r*.28,r*.62,r*.7,'#d8c8aa',0); cx.strokeStyle='#8a7460'; cx.lineWidth=2; for(let row=0;row<3;row++) for(let k=-1;k<=1;k++){ const x=k*r*.28+(row%2)*r*.14-r*.07, y=r*(.05+row*.25); cx.beginPath(); cx.moveTo(x-r*.08,y); cx.lineTo(x,y+r*.08); cx.lineTo(x+r*.08,y); cx.stroke(); } }
    for(const sd of [-1,1]){ cx.beginPath(); cx.moveTo(sd*r*.35,-r*.85); cx.lineTo(sd*r*.82,-r*1.45); cx.lineTo(sd*r*.78,-r*.7); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke(); }
    for(const sd of [-1,1]) ell(sd*r*.34,-r*.42,r*.4,r*.36,F('#e8dcc6'),2.6);
    const ec=fl?'#fff':glow?'#fff6a0':p2?'#ff8a3d':'#ffc23e', lx=clamp((P.x-e.x)/120,-1,1)*r*.08, ly=clamp((P.y-e.y)/120,-1,1)*r*.06;
    if(!fl&&(glow||up)){ cx.fillStyle='rgba(255,240,150,.35)'; for(const sd of [-1,1]){ cx.beginPath(); cx.arc(sd*r*.34,-r*.42,r*.42,0,TAU); cx.fill(); } }
    for(const sd of [-1,1]){ ell(sd*r*.34,-r*.42,r*.25,r*.25,ec,2.6); if(!fl){ ell(sd*r*.34+lx,-r*.42+ly,r*.11,r*.14,OUT,0); circ(sd*r*.34+lx-r*.05,-r*.48+ly,r*.04,'#fff',0); } }
    if(!fl&&p2){ cx.strokeStyle=OUT; cx.lineWidth=3; for(const sd of [-1,1]){ cx.beginPath(); cx.moveTo(sd*r*.62,-r*.78); cx.lineTo(sd*r*.12,-r*.62); cx.stroke(); } }
    cx.beginPath(); cx.moveTo(-r*.12,-r*.22); cx.lineTo(r*.12,-r*.22); cx.lineTo(0,r*.06); cx.closePath(); cx.fillStyle=F('#e0a83a'); cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke();
    if(!dv&&!fl){ cx.strokeStyle='#e0a83a'; cx.lineWidth=3; for(const sd of [-1,1]) for(const k of [-1,0,1]){ cx.beginPath(); cx.moveTo(sd*r*.3+k*r*.08,r*1.0); cx.lineTo(sd*r*.3+k*r*.11,r*1.18); cx.stroke(); } }
    cx.restore(); }
});
