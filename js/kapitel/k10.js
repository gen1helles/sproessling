'use strict';
// Kapitel 10: Gegnerverhalten + Zeichnungen
Object.assign(BH,{
  xbow(e,dt){ e.t-=dt; const d=dist(e,P)||1, sp=ED.xbow.spd, sr=G.sr!=null?G.sr:G.room; e.face=P.x<e.x?-1:1;
    if(e.st==='draw'){ e.vx=e.vy=0; if(e.t>.25) e.da=Math.atan2(P.y-e.y,P.x-e.x); if(e.t<=0){ bullet(e.x,e.y-10,e.da,520,e.dmg*.9,6); G.bl[G.bl.length-1].bolt=true; e.sq=1; sfx('dash',{vol:.3,rate:2,min:.05}); tone(900,.06,'square',.02,500);
        if(e.k>0){ e.k--; e.t=.55; } else { e.st='move'; e.t=rand(1.6,2.3); } } return; }
    const see=los(e.x,e.y,P.x,P.y,shotSolidT);
    if(!see||d>380){ const p=pathDir(e); e.vx=p.x*sp; e.vy=p.y*sp; }
    else { if(!e.side) e.side=Math.random()<.5?-1:1; if(e.hitWall) e.side*=-1; const ux=(P.x-e.x)/d, uy=(P.y-e.y)/d, k=d<260?-.9:d>340?.5:0; e.vx=(-uy*e.side*.6+ux*k)*sp; e.vy=(ux*e.side*.6+uy*k)*sp; }
    if(e.t<=0){ if(see&&d<470){ e.st='draw'; e.t=sr>=15?.9:1.05; e.k=sr>=18?1:0; e.da=Math.atan2(P.y-e.y,P.x-e.x); e.vx=e.vy=0; tone(260,.2,'triangle',.03,420); } else e.t=.4; } },
  garg(e,dt){ e.t-=dt; e.face=P.x<e.x?-1:1; const sr=G.sr!=null?G.sr:G.room;
    if(e.st==='stone'){ e.vx=e.vy=0; e.shell=true; e.fly=false; e.st0+=dt; if((e.t<=0||(e.st0>.8&&dist(e,P)<130))&&G.en.filter(o=>!o.dead&&o.type==='garg'&&(o.st==='fly'||o.st==='wake')).length<2){ e.st='wake'; e.t=.5; tone(150,.4,'sawtooth',.04,300); } return; }
    if(e.st==='wake'){ e.vx=e.vy=0; if(e.t<=0){ e.st='fly'; e.shell=false; e.t=2.6; e.emit=.55; e.oa=Math.atan2(e.y-P.y,e.x-P.x); e.sd=Math.random()<.5?-1:1; burst(e.x,e.y-8,['#8a8c9a','#c8ccd8'],8,160); } return; }
    if(e.st==='fly'){ e.fly=true; e.oa+=dt*.65*e.sd; const tx=P.x+Math.cos(e.oa)*170, ty=P.y+Math.sin(e.oa)*170-30, dx=tx-e.x, dy=ty-e.y, dd=Math.hypot(dx,dy)||1, s2=Math.min(ED.garg.spd*.9,dd*4); e.vx=dx/dd*s2; e.vy=dy/dd*s2;
      e.emit-=dt; if(e.emit<=0){ e.emit=sr>=18?1:1.2; const a0=Math.atan2(P.y-e.y,P.x-e.x); for(let k=-1;k<=1;k++){ bullet(e.x,e.y-14,a0+k*.25,150,e.dmg*.75,8); G.bl[G.bl.length-1].fire=true; } e.sq=1; tone(330,.1,'sawtooth',.03,180); }
      if(e.t<=0){ e.st='land'; e.t=.35; } return; }
    if(e.st==='land'){ e.vx=e.vy=0; if(e.t<=0){ const f=freeNear(e.x,e.y); e.x=f.x; e.y=f.y; e.fly=false; e.st='stone'; e.shell=true; e.st0=0; e.t=rand(1.8,2.6); burst(e.x,e.y+6,['#6a6c7a','#c8ccd8'],8,140); sfx('boom',{vol:.15,rate:2,min:.08}); } return; }
    e.st='stone'; },
  bknight(e,dt){ e.t-=dt; const half=e.hp<e.maxHp*.5;
    switch(e.st){
      case 'idle':{ const p=pathDir(e), sp=ED.bknight.spd*(half?1.2:1); e.vx=p.x*sp; e.vy=p.y*sp; e.face=P.x<e.x?-1:1;
        if(e.t<=0){ e.vx=e.vy=0; if(!e.seq.length) e.seq=['charge','sweep','rain','charge','sweep'].sort(()=>Math.random()-.5); const a=e.seq.shift();
          if(a==='charge'){ e.st='brace'; e.t=half?.6:.75; e.k=half?2:1; e.da=Math.atan2(P.y-e.y,P.x-e.x); tone(220,.35,'sawtooth',.05,120); }
          if(a==='sweep'){ e.st='swW'; e.t=.55; e.k=3; tone(480,.2,'triangle',.05,260); }
          if(a==='rain'){ e.st='cast'; e.t=1.5; const n=half?9:6; for(let k=0;k<n;k++){ const f=freeNear(P.x+(k?rand(-160,160):P.vx*.4),P.y+(k?rand(-160,160):P.vy*.4)); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:36,t:-k*.11,dur:1,dmg:e.dmg*.7,sword:true}); } tone(700,.4,'sine',.05,1100); }
        } break; }
      case 'brace':{ e.vx=e.vy=0; if(e.t>.22) e.da=Math.atan2(P.y-e.y,P.x-e.x); e.face=Math.cos(e.da)<0?-1:1; if(e.t<=0){ e.st='charge'; e.t=.95; sfx('dash',{vol:.5,rate:.8}); } break; }
      case 'charge':{ const sp=half?600:540; e.vx=Math.cos(e.da)*sp; e.vy=Math.sin(e.da)*sp; if(Math.random()<dt*25) part({x:e.x,y:e.y+e.r*.6,vx:rand(-20,20),vy:rand(-30,0),r:rand(5,8),R:1.6,col:'#9a9aa8',life:.35,k:'smoke',drag:3});
        if(e.hitWall||e.t<=0){ const hw=e.hitWall; e.vx=e.vy=0; if(hw){ shake(.35); ringBullets(e.x,e.y,half?12:9,130,e.dmg*.5,rand(0,1)); burst(e.x,e.y,['#c8ccd8','#ffb13b','#fff'],12,240); sfx('boom',{vol:.45,rate:1.1,min:.05}); }
          if(--e.k>0){ e.st='brace'; e.t=.45; } else { e.st='stun'; e.t=hw?1.1:.6; } } break; }
      case 'swW':{ e.vx=e.vy=0; if(e.t<=0){ const n=half?7:5, a0=Math.atan2(P.y-e.y,P.x-e.x)+(e.k%2?.1:0); for(let k=0;k<n;k++) bullet(e.x,e.y-14,a0+(k-(n-1)/2)*.2,160,e.dmg*.6,9); e.sq=1; sfx('dash',{vol:.35,rate:1.5,min:.05}); if(--e.k>0) e.t=.38; else { e.st='cast'; e.t=.6; } } break; }
      case 'stun': case 'cast':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=rand(.5,.8); } break; }
    } },
  boss10(e,dt){ const p2=e.p2; e.t-=dt; if(e.inv>0) e.inv-=dt; e.fly=true;
    if(!p2&&e.hp<e.maxHp*.5&&e.st!=='blinkO'&&e.st!=='blinkI'){ e.p2=true; e.st='roar'; e.t=1.3; e.inv=1.3; e.vx=e.vy=0; e.alpha=1; sfx('bell',{vol:.8,rate:.55}); tone(65,1,'sawtooth',.1,40); shake(.7);  G.bl=[]; G.ln=[]; G.mk=[]; G.bm=[]; G.sw=G.sw.filter(s=>!s.free); ring(e.x,e.y,10,180,'#bfe4ef',.5,8); burst(e.x,e.y-20,['#bfe4ef','#fff','#7ad0ff'],30,360,{size:1.4});
      for(const sd of [-1,1]){ const f=freeNear(RW/2+sd*RW*.34,RH*.5); const m=mkEnemy('garg',f.x,f.y,0); m.spawnT=.8; m.t=2; G.en.push(m); } return; }
    switch(e.st){
      case 'idle':{ const spd=ED.boss10.spd*(p2?1.2:1), tx=clamp(P.x+Math.sin(G.time*.75)*100,80,RW-80), ty=RH*.27, dx=tx-e.x, dy=ty-e.y, dd=Math.hypot(dx,dy)||1, m=Math.min(1,dd/40); e.vx=dx/dd*spd*m; e.vy=dy/dd*spd*m; e.face=P.x<e.x?-1:1;
        if(e.t<=0){ if(!e.seq.length) e.seq=(p2?['saws','wall','blink','bolts','gargs','wall','blink','saws']:['saws','wall','blink','bolts','saws']).sort(()=>Math.random()-.5);
          const q=e.seq.shift(); e.vx=e.vy=0;
          if(q==='saws'){ e.st='cast'; e.t=1; const n=Math.min(p2?3:2,4-G.sw.filter(s=>s.free).length), a0=Math.atan2(P.y-e.y,P.x-e.x); for(let k=0;k<n;k++){ const a=a0+(k-(n-1)/2)*.75, f=freeNear(e.x+Math.cos(a)*40,e.y+Math.sin(a)*40+20); G.sw.push({free:true,x:f.x,y:f.y,vx:Math.cos(a)*(p2?230:205),vy:Math.sin(a)*(p2?230:205),life:p2?7:6,w:.55,rot:0}); } tone(240,.5,'sawtooth',.05,520); }
          if(q==='wall'){ e.st='wall'; e.k=p2?4:3; e.emit=.25; e.gx=clamp(P.x,80,RW-80); if(!G.h10w){ G.h10w=1;  } tone(160,.8,'sine',.06,90); }
          if(q==='blink'){ e.st='blinkO'; e.t=.45; e.inv=1.2; let f=null; for(let k=0;k<14;k++){ const a=rand(0,TAU), rr=rand(150,220), c=freeNear(clamp(P.x+Math.cos(a)*rr,60,RW-60),clamp(P.y+Math.sin(a)*rr,60,RH-60)); if(Math.hypot(c.x-P.x,c.y-P.y)>130){ f=c; break; } } f=f||{x:RW/2,y:RH*.3}; e.tx=f.x; e.ty=f.y; G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:58,t:0,dur:1.2,dmg:e.dmg*.6}); tone(500,.4,'sine',.05,250); }
          if(q==='bolts'){ e.st='aimB'; e.t=p2?.72:.85; e.k=p2?4:3; e.da=Math.atan2(P.y-e.y,P.x-e.x); tone(300,.3,'triangle',.04,520); }
          if(q==='gargs'){ e.st='cast'; e.t=.9; if(G.en.filter(o=>!o.dead&&o.type==='garg').length<3) for(const sd of [-1,1]){ const f=freeNear(RW/2+sd*RW*.34,RH*.55); const m=mkEnemy('garg',f.x,f.y,0); m.spawnT=.6; m.t=1.4; G.en.push(m); } tone(150,.5,'sawtooth',.06,90); }
        } break; }
      case 'wall':{ e.vx=e.vy=0; e.emit-=dt; if(e.emit<=0){ if(e.k<=0){ e.st='cast'; e.t=.8; break; } e.k--; e.emit=p2?1.05:1.2; e.gx=clamp(e.gx+rand(-130,130),70,RW-70); const gw=p2?44:48;
          for(let x=14;x<RW;x+=26){ if(Math.abs(x-e.gx)<gw) continue; bullet(x,T*.5,Math.PI/2,p2?128:115,e.dmg*.55,9); G.bl[G.bl.length-1].ghost=true; } sfx('dash',{vol:.25,rate:.7,min:.05}); } break; }
      case 'blinkO':{ e.vx=e.vy=0; e.alpha=Math.max(0,e.t/.45); if(e.t<=0){ e.st='blinkI'; e.t=.75; e.alpha=0; e.air=true; burst(e.x,e.y-20,['#bfe4ef','#fff'],12,180); } break; }
      case 'blinkI':{ e.vx=e.vy=0; e.alpha=0; if(e.t<=0){ e.x=e.tx; e.y=e.ty; e.alpha=1; e.air=false; const n=p2?16:12; ringBullets(e.x,e.y-14,n,115,e.dmg*.5,rand(0,1)); for(const b of G.bl.slice(-n)) b.ghost=true; burst(e.x,e.y-20,['#bfe4ef','#7ad0ff','#fff'],16,240); shake(.25); tone(800,.2,'sine',.05,400); e.st='cast'; e.t=p2?.6:.8; } break; }
      case 'aimB':{ e.vx=e.vy=0; if(e.t>.25) e.da=Math.atan2(P.y-e.y,P.x-e.x); if(e.t<=0){ for(const o of [-.16,0,.16]){ bullet(e.x,e.y-16,e.da+o,540,e.dmg*.55,7); G.bl[G.bl.length-1].bolt=true; } e.sq=1; sfx('dash',{vol:.4,rate:1.6,min:.05}); if(--e.k>0){ e.t=.5; } else { e.st='cast'; e.t=.7; } } break; }
      case 'stun': case 'cast': case 'roar':{ e.vx=e.vy=0; e.alpha=1; if(e.t<=0){ e.st='idle'; e.t=p2?.55:.85; } break; }
    } }
});
Object.assign(DR,{
  xbow(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, dr=e.st==='draw', s=1+e.sq*.15, mv=Math.hypot(e.vx,e.vy)>15, bob=mv?Math.abs(Math.sin(G.time*10+e.id))*2:0;
    cx.fillStyle='rgba(0,0,0,.22)'; cx.beginPath(); cx.ellipse(0,r*.85,r*.85,r*.28,0,0,TAU); cx.fill(); cx.translate(0,-bob);
    const fa=dr?e.da:Math.atan2(P.y-e.y,P.x-e.x); cx.scale(s,2-s);
    cx.beginPath(); cx.moveTo(-r*.85,r*.85); cx.quadraticCurveTo(-r*.95,-r*.2,-r*.5,-r*.75); cx.quadraticCurveTo(0,-r*1.5,r*.5,-r*.75); cx.quadraticCurveTo(r*.95,-r*.2,r*.85,r*.85); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='#8a3a3a'; cx.fillRect(-r*.85,r*.35,r*1.7,r*.16); cx.fillStyle='rgba(255,255,255,.12)'; cx.beginPath(); cx.ellipse(-r*.35,-r*.55,r*.2,r*.32,-.4,0,TAU); cx.fill(); }
    ell(0,-r*.45,r*.46,r*.38,F('#1a1622'),0); const ec=fl?'#fff':dr?'#ff5a4a':'#ffd86a'; ell(-r*.17,-r*.45,r*.09,r*.06,ec,0); ell(r*.17,-r*.45,r*.09,r*.06,ec,0);
    cx.save(); cx.translate(0,-r*.05); cx.rotate(fa); const pull=dr?clamp(1-e.t/1.05,0,1):0;
    cx.lineWidth=4.5; cx.strokeStyle=OUT; cx.beginPath(); cx.moveTo(-r*.2,0); cx.lineTo(r*1.25,0); cx.stroke(); cx.lineWidth=2.6; cx.strokeStyle=F('#7a5030'); cx.stroke();
    cx.lineWidth=4; cx.strokeStyle=OUT; cx.beginPath(); cx.moveTo(r*.95,-r*.65); cx.quadraticCurveTo(r*1.25,0,r*.95,r*.65); cx.stroke(); cx.lineWidth=2.2; cx.strokeStyle=F('#b8bcc8'); cx.stroke();
    cx.strokeStyle=fl?'#fff':'#e8e0c8'; cx.lineWidth=1.2; cx.beginPath(); cx.moveTo(r*.95,-r*.65); cx.lineTo(r*(.75-pull*.5),0); cx.lineTo(r*.95,r*.65); cx.stroke();
    if(dr&&!fl){ cx.strokeStyle='#c8ccd8'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(r*(.75-pull*.5),0); cx.lineTo(r*1.45,0); cx.stroke(); }
    cx.restore(); },
  garg(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, st=e.st, fly=st==='fly'||st==='land', wk=st==='wake', s=1+e.sq*.12, t=G.time+e.id, h=fly?-14-Math.sin(t*6)*3:0;
    cx.fillStyle='rgba(0,0,0,'+(fly?.15:.25)+')'; cx.beginPath(); cx.ellipse(0,r*.8,r*(fly?.7:.95),r*.3,0,0,TAU); cx.fill();
    if(wk) cx.translate(Math.sin(G.time*60)*1.4,0); cx.translate(0,h); cx.scale(s*(e.face||1),2-s);
    const stone=F(col), dk=F('#5e606e'), wa=fly?Math.sin(t*16)*.6:wk?.3:0;
    for(const sd of [-1,1]){ cx.save(); cx.translate(sd*r*.55,-r*.35); cx.rotate(-sd*(fly?.5+wa:.15)); cx.beginPath(); cx.moveTo(0,0); cx.lineTo(sd*r*(fly?1.5:.75),-r*(fly?.75:.65)); cx.lineTo(sd*r*(fly?1.3:.7),-r*.05); cx.lineTo(sd*r*(fly?1.0:.55),r*.25); cx.lineTo(sd*r*(fly?.6:.35),r*.1); cx.lineTo(sd*r*.2,r*.45); cx.closePath(); cx.fillStyle=dk; cx.fill(); cx.lineWidth=2.6; cx.strokeStyle=OUT; cx.stroke(); cx.restore(); }
    rrect(cx,-r*.75,-r*.6,r*1.5,r*1.45,r*.45); cx.fillStyle=stone; cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='rgba(40,40,50,.45)'; cx.lineWidth=1.6; cx.beginPath(); cx.moveTo(-r*.4,r*.1); cx.lineTo(-r*.15,r*.35); cx.lineTo(-r*.25,r*.6); cx.moveTo(r*.35,-r*.3); cx.lineTo(r*.5,0); cx.stroke(); cx.fillStyle='rgba(255,255,255,.15)'; cx.fillRect(-r*.55,-r*.45,r*.4,r*.15); }
    for(const sd of [-1,1]){ cx.beginPath(); cx.moveTo(sd*r*.3,-r*.95); cx.lineTo(sd*r*.6,-r*1.45); cx.lineTo(sd*r*.6,-r*.9); cx.closePath(); cx.fillStyle=dk; cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke(); }
    ell(r*.1,-r*.75,r*.55,r*.42,stone,3); ell(r*.42,-r*.62,r*.24,r*.16,dk,2.2);
    const on=!e.shell||wk, ec=fl?'#fff':on?'#ff9a3d':'#3a3a46'; ell(-r*.05,-r*.82,r*.1,r*.08,ec,0); ell(r*.28,-r*.82,r*.1,r*.08,ec,0);
    if(on&&!fl){ cx.fillStyle='rgba(255,150,60,.35)'; cx.beginPath(); cx.arc(r*.12,-r*.82,r*.38,0,TAU); cx.fill(); }
    if(!fl){ cx.fillStyle='#eef0f6'; for(const x of [.28,.5]){ cx.beginPath(); cx.moveTo(r*x,-r*.52); cx.lineTo(r*(x+.05),-r*.4); cx.lineTo(r*(x+.1),-r*.52); cx.fill(); } } },
  bknight(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, half=e.hp<e.maxHp*.5, s=1+e.sq*.1, st=e.st, mv=Math.hypot(e.vx,e.vy)>20, wl=mv?Math.sin(G.time*(st==='charge'?22:9)):0, br=st==='brace'||st==='charge';
    cx.fillStyle='rgba(0,0,0,.28)'; cx.beginPath(); cx.ellipse(0,r*.85,r*1.05,r*.32,0,0,TAU); cx.fill(); cx.scale(s*(e.face||1),2-s);
    for(const [x,ph] of [[-r*.35,1],[r*.35,-1]]){ rrect(cx,x-r*.18,r*.3+wl*ph*r*.06,r*.36,r*.58,r*.1); cx.fillStyle=F('#1e2030'); cx.fill(); cx.lineWidth=2.6; cx.strokeStyle=OUT; cx.stroke(); }
    cx.beginPath(); cx.moveTo(-r*.95,r*.55); cx.lineTo(-r*.7,-r*.5); cx.lineTo(r*.7,-r*.5); cx.lineTo(r*.95,r*.55); cx.closePath(); cx.fillStyle=F('#5a1a24'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    rrect(cx,-r*.72,-r*.75,r*1.44,r*1.15,r*.3); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle='rgba(255,255,255,.14)'; cx.fillRect(-r*.55,-r*.62,r*.35,r*.9); cx.strokeStyle='#6a6e80'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.7,-r*.1); cx.lineTo(r*.7,-r*.1); cx.stroke(); }
    const sw=st==='swW'?-1.4+clamp(1-e.t/.55,0,1)*2.4:st==='cast'?-1.6:-.5; cx.save(); cx.translate(-r*.6,-r*.3); cx.rotate(sw); cx.lineWidth=5; cx.strokeStyle=OUT; cx.beginPath(); cx.moveTo(0,0); cx.lineTo(0,-r*1.5); cx.stroke(); cx.lineWidth=3; cx.strokeStyle=F('#d8dce8'); cx.stroke(); cx.fillStyle=F('#8a6a3a'); cx.fillRect(-r*.25,-r*.08,r*.5,r*.14); cx.strokeStyle=OUT; cx.lineWidth=2; cx.strokeRect(-r*.25,-r*.08,r*.5,r*.14); cx.restore();
    ell(0,-r*.95,r*.48,r*.44,F(col),3); if(!fl){ cx.fillStyle=F('#14141e'); cx.fillRect(-r*.05,-r*1.02,r*.48,r*.1); const ec=half||br?'#ff4a3a':'#ff9a5a'; cx.fillStyle=ec; cx.fillRect(r*.1,-r*1.0,r*.25,r*.06); cx.fillStyle='rgba(255,90,60,.3)'; cx.beginPath(); cx.arc(r*.22,-r*.97,r*.22,0,TAU); cx.fill(); }
    cx.beginPath(); cx.moveTo(-r*.1,-r*1.35); cx.quadraticCurveTo(-r*.7,-r*1.7,-r*.85,-r*1.05); cx.quadraticCurveTo(-r*.5,-r*1.35,-r*.05,-r*1.25); cx.closePath(); cx.fillStyle=F('#8a1a2a'); cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke();
    cx.save(); cx.translate(r*(br?.62:.5),-r*.2); cx.beginPath(); cx.moveTo(-r*.38,-r*.55); cx.lineTo(r*.38,-r*.55); cx.lineTo(r*.38,r*.1); cx.quadraticCurveTo(r*.3,r*.55,0,r*.75); cx.quadraticCurveTo(-r*.3,r*.55,-r*.38,r*.1); cx.closePath(); cx.fillStyle=F('#3a3c4e'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='#b8a46a'; cx.lineWidth=2; cx.stroke(); cx.fillStyle='#14141e'; cx.beginPath(); cx.moveTo(0,-r*.35); cx.quadraticCurveTo(r*.22,-r*.15,r*.24,r*.1); cx.lineTo(0,0); cx.lineTo(-r*.24,r*.1); cx.quadraticCurveTo(-r*.22,-r*.15,0,-r*.35); cx.fill(); cx.fillStyle='#ff6a4a'; cx.beginPath(); cx.arc(r*.05,-r*.2,r*.04,0,TAU); cx.fill(); }
    cx.restore(); },
  boss10(e,col,fl){ const r=e.r, t=G.time, F=c=>fl?'#fff':c, p2=e.p2, s=1+e.sq*.1, st=e.st, ch=st==='aimB'||st==='wall'||st==='cast';
    cx.save(); cx.translate(0,Math.sin(t*1.5)*5-r*.35); cx.scale(s*(e.face||1),2-s);
    if(!fl){ const g=cx.createRadialGradient(0,-r*.2,r*.2,0,-r*.2,r*2.1); g.addColorStop(0,p2?'rgba(140,210,255,.4)':'rgba(191,228,239,.32)'); g.addColorStop(1,'rgba(191,228,239,0)'); cx.fillStyle=g; cx.beginPath(); cx.arc(0,-r*.2,r*2.1,0,TAU); cx.fill(); }
    cx.beginPath(); cx.moveTo(-r*.75,-r*.6); cx.quadraticCurveTo(-r*1.25,r*.4,-r*.9,r*1.1); for(let k=0;k<5;k++){ const x=-r*.9+k*r*.45, w=Math.sin(t*5+k*1.7)*r*.12; cx.quadraticCurveTo(x+r*.22+w,r*(1.45+(k%2)*.12),x+r*.45,r*1.1); } cx.quadraticCurveTo(r*1.25,r*.4,r*.75,-r*.6); cx.closePath();
    cx.fillStyle=fl?'#fff':(p2?'rgba(150,205,235,.88)':'rgba(191,228,239,.85)'); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='rgba(80,120,150,.45)'; cx.lineWidth=2; for(const x of [-.45,0,.45]){ cx.beginPath(); cx.moveTo(r*x*.6,-r*.3); cx.quadraticCurveTo(r*x,r*.4,r*x*1.1,r*1.1); cx.stroke(); } cx.fillStyle='#5a2a6a'; cx.beginPath(); cx.moveTo(-r*.8,-r*.45); cx.quadraticCurveTo(0,-r*.05,r*.8,-r*.45); cx.lineTo(r*.6,-r*.75); cx.lineTo(-r*.6,-r*.75); cx.closePath(); cx.fill(); cx.strokeStyle=OUT; cx.lineWidth=2.4; cx.stroke(); cx.fillStyle='#e0b04a'; for(const x of [-.4,0,.4]){ cx.beginPath(); cx.arc(r*x,-r*.42+Math.abs(x)*r*.1,r*.07,0,TAU); cx.fill(); } }
    const ha=ch?-.9:Math.sin(t*2)*.2; for(const sd of [-1,1]){ cx.save(); cx.translate(sd*r*.9,-r*.25); cx.rotate(sd*ha); ell(sd*r*.25,r*.15,r*.22,r*.2,fl?'#fff':'rgba(220,240,250,.9)',2.4); if(ch&&!fl){ cx.fillStyle='rgba(140,220,255,.45)'; cx.beginPath(); cx.arc(sd*r*.25,r*.15,r*.4+Math.sin(t*12)*r*.05,0,TAU); cx.fill(); } cx.restore(); }
    ell(0,-r*.95,r*.55,r*.5,fl?'#fff':'rgba(220,240,250,.95)',3); ell(0,-r*.88,r*.4,r*.34,F('#1a2030'),0);
    const ec=fl?'#fff':p2?'#ff6a5a':'#7ae8ff'; for(const sd of [-1,1]){ ell(sd*r*.16,-r*.92,r*.1,r*.08,ec,0); if(!fl){ cx.fillStyle=p2?'rgba(255,100,90,.35)':'rgba(120,230,255,.35)'; cx.beginPath(); cx.arc(sd*r*.16,-r*.92,r*.2,0,TAU); cx.fill(); } }
    cx.beginPath(); cx.moveTo(-r*.45,-r*1.3); cx.lineTo(-r*.5,-r*1.75); cx.lineTo(-r*.25,-r*1.5); cx.lineTo(0,-r*1.85); cx.lineTo(r*.25,-r*1.5); cx.lineTo(r*.5,-r*1.75); cx.lineTo(r*.45,-r*1.3); cx.closePath(); cx.fillStyle=F('#e0b04a'); cx.fill(); cx.lineWidth=2.6; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.fillStyle=p2?'#7ad0ff':'#c8463d'; cx.beginPath(); cx.arc(0,-r*1.45,r*.08,0,TAU); cx.fill(); if(p2){ cx.fillStyle='rgba(120,210,255,'+(.5+.3*Math.sin(t*14))+')'; for(const x of [-.5,0,.5]){ cx.beginPath(); cx.arc(r*x,-r*(x?1.8:1.92),r*.1,0,TAU); cx.fill(); } } }
    cx.restore(); }
});
