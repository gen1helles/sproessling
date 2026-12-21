'use strict';
// Spiel-Update: Spieler, Pfeile, Geschosse, Begleiter, Fallen, Kristalle, update(), phaseLogic
/* ---------- Update ---------- */
function updatePlayer(dt){
  if(P.inv>0) P.inv-=dt; P.recoil=Math.max(0,P.recoil-dt*7); P.sq=Math.max(0,P.sq-dt*5);
  if(P.dead) return;
  let iv=readInput();
  if(G.trans&&G.trans.out) iv={x:0,y:-1,m:1};
  if(P.rushT>0){ P.rushT-=dt; if(Math.random()<dt*20) part({x:P.x+rand(-8,8),y:P.y+rand(-4,10),vx:-P.vx*.3,vy:-P.vy*.3-20,r:rand(2,3.5),col:pick(['#ff8a3d','#ffd23f']),life:.35,drag:3}); }
  if(P.phT>0) P.phT-=dt;
  const rb=(P.rushT>0?1+(S.rush>=2?.45:.3):1)*(P.phT>0?1.5:1), sp=P.speed*rb*tideSlow()*sporeSlow()*((G.phase==='door'&&!G.ante)||G.phase==='clear'?1.9:1);
  const onIce=ICE.length&&iceAt(P.x,P.y+6); P.onIce=onIce; const tx=iv.x*sp, ty=iv.y*sp, k=1-Math.exp(-dt*(onIce?2.8:30));
  P.vx+=(tx-P.vx)*k; P.vy+=(ty-P.vy)*k;
  if(iv.m===0&&Math.hypot(P.vx,P.vy)<10){ P.vx=P.vy=0; }
  moveCircle(P,P.vx*dt,P.vy*dt,playerSolid); envPlayer(dt);
  P.moving=iv.m>0;
  if(P.shT>0) P.shT-=dt;
  if(G.char==='golem'&&G.phase==='fight'&&!P.dead){ if(!(P.shield>0)){ P.gsT=(P.gsT||0)+dt; if(P.gsT>=golemCd()*(S.h_granite?.6:1)){ P.gsT=0; P.shield=1; ring(P.x,P.y-4,10,26,'#c9b48a',.35,5); sfx('shatter',{vol:.25,rate:.7}); } } else P.gsT=0; }
  if(G.char==='sprout'&&!P.moving&&G.phase==='fight'&&!P.dead&&G.en.some(e=>!e.dead&&!e.sleep&&e.type!=='gbeetle')){ P.stillT=(P.stillT||0)+dt; if(P.stillT>(S.h_roots?.4:1)&&P.hp<P.maxHp){ heal(P.maxHp*(.5+.03*(chLv('sprout')-1))/100*dt*(S.h_roots?2:1),true); if(Math.random()<dt*3) part({x:P.x+rand(-10,10),y:P.y+8,vx:rand(-8,8),vy:-30,r:rand(2,3.5),col:'#8ef07a',life:.6,drag:2}); } } else P.stillT=0;
  if(P.moving){ P.look=Math.atan2(iv.y,iv.x); P.walkT+=dt*iv.m;
    if(Math.random()<dt*9) part({x:P.x+rand(-5,5),y:P.y+P.r*.8,vx:-P.vx*.1,vy:-12,r:rand(3,5),R:1.5,col:'#eef6dc',life:.35,k:'smoke',drag:3}); }
  { const cap=P.moving?P.interval*1.7:Math.max(P.interval,P.charge); P.charge=Math.min(cap,P.charge+dt*rb*(G.wild?wildAs():1)*(P.moving?(G.wpn==='blades'&&P.bReach?.8:1.35):1)); }
  if(G.asp==='bcomet'){ if(P.moving) P.cmT=0; else if(G.phase==='fight'){ const was=(P.cmT||0)>=1.5; P.cmT=(P.cmT||0)+dt; if(P.cmT>=1.5){ if(!was) tone(980,.1,'sine',.04,1500); if(Math.random()<dt*14) part({x:P.x+rand(-16,16),y:P.y+rand(-20,6),vx:0,vy:-30,r:rand(1.5,3),col:pick(['#7fe8ff','#fff']),life:.5,drag:1}); } } }
  P.target=null;
  if(G.wpn==='blades'){ if(G.phase==='fight'){ const t=findTarget(); if(t){ P.target=t; const want=Math.atan2(t.y-P.y,t.x-P.x); if(!P.moving) P.look=want;
      P.bReach=dist(t,P)<=78*(1+.2*(S.bl_wide||0))+t.r+4; if(P.bReach){ P.aim=want; if(P.charge>=P.interval){ const snap=P.charge>=P.interval*1.3; fire(); P.charge-=P.interval; if(snap){ ring(P.x,P.y,6,26,'#ffe066',.18,3); tone(1200,.04,'triangle',.03,1700); } } } } else P.bReach=false; } }
  else if(!P.moving&&G.phase==='fight'){
    const t=findTarget();
    if(t){ P.target=t; const want=Math.atan2(t.y-P.y,t.x-P.x); P.aim=want; P.look=want;
      if(P.charge>=P.interval){ const snap=P.charge>=P.interval*1.3; fire(); P.charge-=P.interval; if(snap){ ring(P.x,P.y,6,26,'#ffe066',.18,3); tone(1200,.04,'triangle',.03,1700); } } }
  }
  if(G.wild) wildRunShoot(dt);
  if(G.qs&&G.phase==='door'&&!G.qs.used&&Math.hypot(P.x-G.qs.x,P.y-G.qs.y)<40&&state==='play'){ G.qs.used=true; sfx('bell',{vol:.5,rate:1.3}); openPick('spring'); }
  if(G.cg&&G.phase==='door'&&!G.cg.used&&Math.hypot(P.x-G.cg.x,P.y-G.cg.y)<40&&state==='play'){ G.cg.used=true; sfx('bell',{vol:.5,rate:.9}); openPick('curse'); }
  if(G.npc&&G.phase==='door'&&!G.npc.used&&Math.hypot(P.x-G.npc.x,P.y-G.npc.y)<44&&state==='play'){ G.npc.used=true; sfx('bell',{vol:.5,rate:.6}); openPick('pact'); }
  if(G.shopN&&!G.shopN.used&&G.phase==='door'&&state==='play'&&Math.hypot(P.x-G.shopN.x,P.y-G.shopN.y)<46){ G.shopN.used=true; openShop(); }
  if(G.phase==='door'&&P.y<4&&!G.trans&&(!G.ante||G.doorT>.5)){ const d=doorList().find(q=>Math.abs(P.x-q.x)<24); if(d){ if(d.ty&&G.pth&&isPath()) G.pth.nx={i:G.room+1,ty:d.ty,mut:d.mut}; if(G.rdo) G.riskNx=d.ty==='elite'; G.npc=null; G.trans={t:0,out:true}; sfx('open',{vol:.5}); } }
}
function orbBoom(a,main){ const R=a.ar||42; if(main) applyHit(main,{dmg:a.dmg,dx:a.vx,dy:a.vy,fc:a.fc});
  for(const o of G.en){ if(o===main||!targetable(o)) continue; if(Math.hypot(o.x-a.x,o.y-a.y)<R+o.r) applyHit(o,{dmg:a.dmg*(a.sun?.9:.5),dx:o.x-a.x,dy:o.y-a.y,sec:true,noChain:true,kbm:.6}); }
  ring(a.x,a.y,6,R,a.sun?'#ffb040':'#c9a0ff',.25,5); burst(a.x,a.y,a.sun?['#ffb040','#fff','#ff7a2b']:['#c9a0ff','#fff','#8a5ad8'],10,220);
  if(S.st_chain){ const ex=new Set(main?[main.id]:[]); for(let k=0;k<3;k++){ const n=nearestEnemy(a.x,a.y,260,ex); if(!n) break; ex.add(n.id); mkArrow(a.x,a.y,Math.atan2(n.y-a.y,n.x-a.x),a.dmg*.35,{split:true,tc:'#c9a0ff'}); } } }
function updArrows(dt){
  if(G.sl&&G.sl.length){ for(const q of G.sl) q.t+=dt; G.sl=G.sl.filter(q=>q.t<.16); }
  for(let i=G.ar.length-1;i>=0;i--){
    const a=G.ar[i]; let dead=false; a.life-=dt;
    if(a.boom){ a.rot+=dt*(a.hov>0?34:20); if(a.out){ if(a.hov>0){ a.vx=a.vy=0; a.hov-=dt; a.hc=(a.hc||0)+dt; if(a.hc>.2){ a.hc=0; a.hit.clear(); } if(Math.random()<dt*25) part({x:a.x+rand(-12,12),y:a.y+rand(-12,12),vx:rand(-20,20),vy:rand(-20,20),r:rand(2,3.5),col:pick(['#b8c8ff','#fff']),life:.35,drag:3}); if(a.hov<=0){ a.out=false; a.hit.clear(); } } else { a.dd+=a.spd*dt; if(a.dd>=a.range){ if(G.asp==='smoon'&&a.hov==null){ a.hov=.7; a.hit.clear(); } else { a.out=false; a.hit.clear(); } } } } else { const dx=P.x-a.x, dy=P.y-a.y, l=Math.hypot(dx,dy)||1; a.vx=dx/l*a.spd*1.2; a.vy=dy/l*a.spd*1.2; if(l<20||P.dead){ G.ar.splice(i,1); continue; } a.life=Math.max(a.life,.5); } }
    if(a.comet&&Math.random()<dt*50) part({x:a.x,y:a.y,vx:rand(-20,20)-a.vx*.08,vy:rand(-20,20)-a.vy*.08,r:rand(3,6),col:pick(['#7fe8ff','#fff','#c8f6ff']),life:.35,drag:2});
    if(a.orb){ const t=nearestEnemy(a.x,a.y,380,new Set()); const cur=Math.atan2(a.vy,a.vx), want=t?Math.atan2(t.y-a.y,t.x-a.x):cur; let d=((want-cur+Math.PI*3)%TAU)-Math.PI; const hm=a.hm||1; if(t&&Math.abs(d)<(hm<1?.6:.95)){ const na=cur+clamp(d,-4*hm*dt,4*hm*dt); a.vx=Math.cos(na)*a.spd; a.vy=Math.sin(na)*a.spd; } if(Math.random()<dt*30) part({x:a.x,y:a.y,vx:rand(-10,10),vy:rand(-10,10),r:rand(2,4),col:pick(['#c9a0ff','#fff']),life:.3,drag:3}); }
    for(let s=0;s<3&&!dead;s++){
      const px=a.x, py=a.y; a.x+=a.vx*dt/3; a.y+=a.vy*dt/3; if(PORTS.length&&!a.boom) portShot(a);
      if(G.kg&&G.kg.length&&!a.boom&&kegHitP(a.x,a.y)){ if(a.orb) orbBoom(a,null); dead=true; break; }
      if(shotSolid(a.x,a.y)&&!(a.boom&&!a.out)){ if(G.sec&&!a.secH){ a.secH=1; secHit(a.x,a.y); }
        if(a.boom){ a.out=false; a.hit.clear(); a.x=px; a.y=py; }
        else if(a.orb){ orbBoom(a,null); dead=true; break; }
        else if(a.bw>0){ a.bw--; a.dmg*=.75; const hx=shotSolid(a.x,py), hy=shotSolid(px,a.y);
          if(hx||!hy) a.vx=-a.vx; if(hy||!hx) a.vy=-a.vy; a.x=px; a.y=py; a.hit.clear(); burst(px,py,'#fff',3,120,{k:'spark',size:.7}); }
        else { dead=true; burst(px,py,['#eef6dc','#fff'],4,110,{size:.7}); break; }
      }
      for(const e of G.en){
        if(!targetable(e)||a.hit.has(e.id)) continue; const rr=e.r+(a.hr||5);
        if((e.x-a.x)**2+(e.y-a.y)**2<rr*rr){
          if(e.type==='guard'&&e.fa!=null&&e.st!=='wind'&&!(e.open>0)&&Math.abs(((Math.atan2(-a.vy,-a.vx)-e.fa+Math.PI*3)%TAU)-Math.PI)<.75){ burst(a.x,a.y,['#ffb13b','#fff'],5,200,{k:'spark'}); sfx('freeze',{vol:.25,rate:1.8,min:.05}); if(a.boom&&a.out){ a.out=false; a.hit.clear(); break; } dead=true; break; }
          if(a.orb){ orbBoom(a,e); dead=true; break; }
          a.hit.add(e.id); applyHit(e,{kbm:a.boom?1.5:1,dmg:a.dmg*(a.hov>0?.4:a.boom&&!a.out?(S.sk_ret?.88:.65):1), /* v1.11.7: Rückweg 65 % (Lukas 10.12.: Sichel zu stark) */dx:a.vx,dy:a.vy,sec:a.split||a.bounced||a.echo,fc:a.fc,split:a.split,echo:a.echo,pf:a.pf,pi:a.pi,fz:a.fz,bm:a.bm});
          if(G.asp==='bstar'&&!a.split&&!a.boom&&!a.orb&&!a.wave&&!a.echo){ const an=Math.atan2(a.vy,a.vx); for(const o of [-.7,.7]) mkArrow(a.x,a.y,an+o,a.dmg*.35,{split:true,skip:e.id,tc:'#ffe066'}); burst(a.x,a.y,['#ffe066','#fff'],5,160,{k:'spark'}); }
          if(a.pierce>0){ a.pierce--; if(!a.boom) a.dmg*=.88; }
          else if(a.rico>0){ const n=nearestEnemy(a.x,a.y,280,a.hit); if(n){ a.rico--; a.bounced=true; a.dmg*=.6; const ang=Math.atan2(n.y-a.y,n.x-a.x); a.vx=Math.cos(ang)*a.spd; a.vy=Math.sin(ang)*a.spd; a.life=Math.max(a.life,.8); } else dead=true; }
          else dead=true;
          break;
        }
      }
    }
    if(a.life<=0) dead=true;
    if(dead) G.ar.splice(i,1);
  }
}
function updBullets(dt){
  if(G.cs&&G.cs.length){ for(const c of G.cs) c.t+=dt; G.cs=G.cs.filter(c=>c.t<c.life); }
  for(let i=G.bl.length-1;i>=0;i--){
    const b=G.bl[i]; if(b.disc){ if(discStep(b,dt)){ G.bl.splice(i,1); continue; } } else { if(b.cv){ const c=Math.cos(b.cv*dt), sn=Math.sin(b.cv*dt), vx=b.vx; b.vx=vx*c-b.vy*sn; b.vy=vx*sn+b.vy*c; } b.x+=b.vx*dt; b.y+=b.vy*dt; } if(b.hd||WG||G.gust) bulX(b,dt); b.life-=dt; let dead=b.life<=0;
    if(b.sp){ b.age=(b.age||0)+dt; if(b.age>=b.st){ ringBullets(b.x,b.y,b.sp,140,b.dmg*.6,rand(0,1)); burst(b.x,b.y,['#ff6a2b','#ffe066','#fff'],10,200); G.bl.splice(i,1); continue; } }
    if(G.kg&&G.kg.length&&!b.disc&&kegHitP(b.x,b.y)){ G.bl.splice(i,1); continue; }
    if(shotSolid(b.x,b.y)){ if(b.bn>0){ b.bn--; const px=b.x-b.vx*dt, py=b.y-b.vy*dt; if(!shotSolid(px,b.y)) b.vx=-b.vx; else if(!shotSolid(b.x,py)) b.vy=-b.vy; else { b.vx=-b.vx; b.vy=-b.vy; } b.x=px; b.y=py; burst(b.x,b.y,['#bfe8ff','#fff'],3,80,{size:.6}); }
      else { dead=true; burst(b.x,b.y,['#ff8fc0','#fff'],4,100,{size:.7}); } }
    else if(!P.dead&&Math.hypot(b.x-P.x,b.y-P.y)<b.r+P.hr){ if(P.inv<=0){ const q=G.pet; if(q&&q.id==='golem'&&q.ch>0&&G.phase==='fight'){ q.ch--; if(q.blk<=0) q.blk=q.cdF; golemBlock(q); ring(P.x,P.y,8,36,'#a3b0be',.3,5); num(P.x,P.y-20,0,{s:'Geblockt',col:'#c9d2e0',size:15}); sfx('freeze',{vol:.35,rate:.7}); } else { HSRC=b.src; hurt(b.dmg,true); } dead=true; } }
    if(dead) G.bl.splice(i,1);
  }
}
// Begleiter-Bund (13.12.): Eigenschaften aus petT(), Bund-Punkte durch gemeinsames Spielen
function petInit(q){ const T=q.T=petT(q.id); q.ch=1; q.max=1+(T.bc||0); q.cdF=Math.max(2.5,5/q.mul)*T.bk; q.jub=0; q.c2=1; q.mk=2; q.sos=0; return q; }
function petBond(n){ const q=G.pet; if(!q||G.fair) return; const b=bondD(q.id), l0=bondLv(b.p); b.p+=n; const l1=bondLv(b.p); if(l1>l0){ if(l1%3===0&&b.t.length<l1/3){ META.bdNew=1; num(P.x,P.y-44,0,{s:bondName(q.id)+': Bund-Stufe '+l1+'!',col:'#ffe27a',size:16}); sfx('levelup',{vol:.5}); } else num(P.x,P.y-44,0,{s:bondName(q.id)+': Bund-Stufe '+l1,col:'#ffe27a',size:14}); } }
function petJubel(){ const q=G.pet; if(!q||P.dead) return; q.jub=2.4; petBond(8); setTimeout(()=>{ if(G.pet===q&&!P.dead){ num(q.x,q.y-34,0,{s:bondName(q.id)+' jubelt!',col:'#ffe27a',size:15}); sfx('bell',{vol:.3,rate:1.6}); } },700); }
function petRoom(){ const q=G.pet; if(!q||P.dead) return; const T=q.T; petBond(1);
  let h=(q.id==='fairy'?.05*q.mul*T.hm:0)+T.rh; if(h>0) heal(P.maxHp*h,true);
  if(T.shield&&P.shield<1) P.shield=1; if(T.rdy||q.id==='golem'){ q.ch=q.max; q.blk=0; } /* v1.16.1: Steinwächter fängt nur noch Schüsse pro Raum ab (Aufladung nur beim Raumwechsel) */ q.sos=0; }
function golemBlock(q){ const T=q.T;
  if(T.push) for(const o of G.en){ if(!targetable(o)||Math.hypot(o.x-P.x,o.y-P.y)>130+o.r) continue; damage(o,P.atk*.15,{dx:o.x-P.x,dy:o.y-P.y,kb:260}); if(!o.dead&&!o.boss&&!o.mid) o.frozen=Math.max(o.frozen||0,.5); }
  if(T.ret){ const n=nearestEnemy(P.x,P.y,420); if(n) damage(n,P.atk*1.5,{col:'#c9d2e0',size:16}); }
  if(T.inv) P.inv=Math.max(P.inv,1); }
function petShots(q,a,dm,o){ const n=1+q.T.n, mm=n>1?1.4/n:1; for(let i=0;i<n;i++){ const b4=G.ar.length; mkArrow(q.x,q.y,a+(i-(n-1)/2)*.28,P.atk*dm*mm,o); if(q.T.pc&&G.ar.length>b4) G.ar[G.ar.length-1].pierce+=q.T.pc; } }
function updPet(dt){ const q=G.pet; if(!q||P.dead) return; const T=q.T||petInit(q); let ty=P.y-24+Math.sin(G.time*3)*3; const tx=P.x+(P.look&&Math.cos(P.look)<0?22:-22); if(q.jub>0){ q.jub-=dt; ty-=Math.abs(Math.sin(q.jub*9))*16; } q.x+=(tx-q.x)*Math.min(1,dt*6); q.y+=(ty-q.y)*Math.min(1,dt*6);
  if(q.fa>0) q.fa-=dt; if(q.blk>0&&q.id!=='golem'){ q.blk-=dt; if(q.blk<=0&&q.ch<q.max){ q.ch++; if(q.ch<q.max) q.blk=q.cdF; } }
  for(const o of G.en) if(o.mark>0) o.mark-=dt;
  if(G.phase!=='fight') return;
  if(T.atk){ q.c2-=dt; if(q.c2<=0){ const t2=findTarget(); if(!t2) q.c2=.3; else { q.c2=1.5; mkArrow(q.x,q.y,Math.atan2(t2.y-q.y,t2.x-q.x),P.atk*.3*q.mul,{split:true,tc:q.id==='fairy'?'#fff6b0':'#c9a36b'}); } } }
  if(T.mark){ q.mk-=dt; if(q.mk<=0){ q.mk=5; let bm=null; for(const o of G.en){ if(!targetable(o)||o.lk) continue; if(!bm||o.maxHp>bm.maxHp) bm=o; } if(bm){ bm.mark=6; G.markV=T.mark; ring(bm.x,bm.y,8,bm.r*1.8,'#ffe27a',.4,5); } } }
  if(T.sos&&!q.sos&&P.hp<P.maxHp*.3){ q.sos=1; heal(P.maxHp*.12*q.mul,true); ring(P.x,P.y,8,50,'#fff6b0',.4,5); }
  q.cd-=dt; if(q.cd>0) return; const tg=findTarget(); if(!tg){ q.cd=.3; return; }
  const dm=T.dm*q.mul*((tg.boss||tg.mid||tg.champ)?1+T.vsB:1);
  if(q.id==='fairy'){ q.cd=10*T.cm; heal(P.maxHp*.015*q.mul*T.hm,true); for(let k=0;k<10;k++){ const aa=Math.random()*TAU; part({x:q.x,y:q.y,vx:Math.cos(aa)*60,vy:Math.sin(aa)*60-40,r:rand(2,3.5),col:pick(['#fff6b0','#ffe27a','#c8f0ff']),life:.6,drag:1.5}); } tone(1320,.12,'sine',.03,1760); return; }
  if(q.id==='shroom'){ q.cd=2.2*T.cm; for(const o of G.en){ if(!targetable(o)||Math.hypot(o.x-tg.x,o.y-tg.y)>70*T.rad+o.r) continue; damage(o,P.atk*.7*dm,{col:'#c9a0ff',size:15}); if(!o.dead){ o.burn=2.5; o.burnDps=Math.max(o.burnDps||0,P.atk*.12*q.mul*T.brn); } }
    for(let k=0;k<16;k++){ const aa=Math.random()*TAU, sp=rand(30,110); part({x:tg.x,y:tg.y,vx:Math.cos(aa)*sp,vy:Math.sin(aa)*sp,r:rand(5,10),R:1.6,col:pick(['#b48cff','#d8c0ff','#8a5ad8']),life:.6,k:'smoke',drag:2.5}); } tone(260,.1,'sine',.03,170); return; }
  if(q.id==='fawn'){ q.cd=3.5*T.cm; const L=G.en.filter(o=>targetable(o)).sort(()=>Math.random()-.5).slice(0,3+T.n); for(const o of L){ damage(o,P.atk*.8*dm,{col:'#fff6a0',size:18}); for(let k=0;k<6;k++) part({x:o.x+30-k*5,y:o.y-120+k*20,vx:-60,vy:500,r:3.5-k*.4,col:k%2?'#fff6c8':'#9fe0ff',life:.22,drag:0}); for(let k=0;k<8;k++){ const aa=Math.random()*TAU; part({x:o.x,y:o.y,vx:Math.cos(aa)*140,vy:Math.sin(aa)*140,r:rand(2,3.5),col:pick(['#fff6c8','#ffe27a','#9fe0ff']),life:.4,drag:2}); } }
    tone(1250,.12,'triangle',.03,620); return; }
  const a=Math.atan2(tg.y-q.y,tg.x-q.x);
  if(q.id==='owl'){ q.cd=1.1*T.cm; petShots(q,a,.55*dm,{split:true,tc:'#e8d0a0'}); sfx('shot1',{vol:.35,rate:1.3,min:.05}); }
  else if(q.id==='wisp'){ q.cd=1.5*T.cm; petShots(q,a,.9*dm,{split:true,pf:true,bm:T.brn,tc:'#ff8a3d'}); tone(420,.08,'triangle',.03,200); }
  else if(q.id==='frost'){ q.cd=1.6*T.cm; petShots(q,a,.75*dm,{split:true,pi:true,fz:.2+T.frzc,tc:'#9fe4ff'}); tone(900,.08,'sine',.03,600); }
  else if(q.id==='dragon'){ q.cd=2.5*T.cm; q.fa=.35; q.fang=a; for(const o of G.en){ if(!targetable(o)) continue; const d=Math.hypot(o.x-q.x,o.y-q.y), da=Math.abs(((Math.atan2(o.y-q.y,o.x-q.x)-a+Math.PI*3)%TAU)-Math.PI); if(d<170*T.rad+o.r&&da<.5*(1+(T.rad-1)*.6)){ damage(o,P.atk*1.5*dm,{col:'#ff8a3d',size:18,dx:o.x-q.x,dy:o.y-q.y,kb:80}); if(!o.dead){ o.burn=2; o.burnDps=Math.max(o.burnDps,P.atk*.4*q.mul*T.brn); } } }
    for(let k=0;k<16;k++){ const aa=a+rand(-.45,.45), sp=rand(160,320); part({x:q.x,y:q.y,vx:Math.cos(aa)*sp,vy:Math.sin(aa)*sp,r:rand(4,8),R:1.8,col:pick(['#ff6a2b','#ffb13b','#ffe066']),life:.45,k:'smoke',drag:2}); } sfx('boom',{vol:.3,rate:1.6,min:.05}); }
  else q.cd=1; }
function updStorm(dt){ if(G.zz&&G.zz.length){ for(const z of G.zz) z.t+=dt; G.zz=G.zz.filter(z=>z.t<.22); } if(G.flashT>0) G.flashT-=dt;
  if(!C.storm||G.phase!=='fight'||G.boss||state!=='play') return; G.stT=(G.stT||3)-dt;
  if(G.stT<=0){ G.stT=rand(2.2,3.2)*(G.room<4?1.3:1); const a=rand(0,TAU), d=rand(20,110), f=freeNear(P.x+Math.cos(a)*d,P.y+Math.sin(a)*d); const sd=12*chap().dmg*(1+chap().dmr*G.room)*(G.hard?1.35:1); G.mk.push({src:curE&&curE.type,x:f.x,y:f.y,r:38,t:0,dur:.8,dmg:sd,bolt:true,env:true}); if(G.room>=8){ const g=freeNear(P.x+P.vx*.5+rand(-40,40),P.y+P.vy*.5+rand(-40,40)); G.mk.push({src:curE&&curE.type,x:g.x,y:g.y,r:34,t:-.25,dur:.8,dmg:sd,bolt:true,env:true}); } } }
function updVents(dt){ updPools(dt); if(!VENTS.length) return; const dmg=14*chap().dmg*(1+chap().dmr*G.room);
  for(const v of VENTS){ v.t+=dt; if(v.t>=3.4){ v.t-=3.4; if(G.phase==='fight'){ if(C.temple){ const D=v.k?[1,3,5,7]:[0,2,4,6]; v.k=!v.k; for(const q of D) bullet(v.x,v.y-4,q*Math.PI/4,170,dmg*.75,7); burst(v.x,v.y-4,['#ffd86a','#fff'],6,150,{size:.8}); if(Math.hypot(P.x-v.x,P.y-v.y)<260) tone(1300,.06,'square',.02,700); continue; }
      if(C.library){ if(Math.hypot(P.x-v.x,P.y-v.y)<44+P.hr){ HSRC='trap'; hurt(dmg); } ring(v.x,v.y,10,50,'#c89cff',.35,5); burst(v.x,v.y,['#c89cff','#f0e0ff','#fff'],12,240,{size:1}); if(Math.hypot(P.x-v.x,P.y-v.y)<260) tone(1200,.14,'triangle',.03,600); continue; }
      if(Math.hypot(P.x-v.x,P.y-v.y)<30+P.hr){ HSRC='trap'; hurt(dmg); }
        if(C.sky){ for(let k=0;k<10;k++) part({x:v.x+rand(-10,10),y:v.y,vx:rand(-50,50),vy:rand(-240,-110),r:rand(4,7),R:1.6,col:pick(['#ffffff','#e0f0ff','#cfe0f4']),life:.5,k:'smoke',drag:2}); ring(v.x,v.y,8,36,'#e8f4ff',.3,5); if(Math.hypot(P.x-v.x,P.y-v.y)<260) noise(.2,.08,1400,'bandpass'); continue; }
        if(C.castle){ G.cs.push({x:v.x,y:v.y,t:0,life:.55,s:.9}); burst(v.x,v.y,['#8a8e9c','#c8ccd8','#fff'],6,180,{size:.9}); if(Math.hypot(P.x-v.x,P.y-v.y)<260) sfx('shatter',{vol:.18,rate:1.8,min:.06}); continue; }
        if(C.twilight||C.thorn){ G.cs.push({x:v.x,y:v.y,t:0,life:.55,s:.9}); burst(v.x,v.y,C.thorn?['#3a2a24','#b8304a','#d8c8b0']:['#3f5a3a','#8a5ad8','#a8e06a'],8,200,{size:1}); if(Math.hypot(P.x-v.x,P.y-v.y)<260) sfx('dash',{vol:.2,rate:1.6,min:.06}); continue; }
        if(C.crystal){ G.cs.push({x:v.x,y:v.y,t:0,life:.55,s:.9}); burst(v.x,v.y,['#e2b2ff','#8ff4ff','#fff'],8,220,{size:1}); if(Math.hypot(P.x-v.x,P.y-v.y)<260) tone(1100,.12,'triangle',.03,1700); continue; }
        for(let k=0;k<10;k++) part({x:v.x+rand(-8,8),y:v.y,vx:rand(-30,30),vy:rand(-260,-120),r:rand(5,9),R:1.6,col:pick(['#ff6a2b','#ffb13b','#ffe066']),life:.5,k:'smoke',drag:2});
        ring(v.x,v.y,8,34,'#ffb13b',.3,5); if(Math.hypot(P.x-v.x,P.y-v.y)<260) sfx('boom',{vol:.18,rate:1.8,min:.06}); } } }
}
function updSaws(dt){ if(!G.sw||!G.sw.length) return; const dmg=16*chap().dmg*(1+chap().dmr*G.room), fight=G.phase==='fight';
  for(let i=G.sw.length-1;i>=0;i--){ const s=G.sw[i]; s.rot+=dt*(fight?16:3);
    if(s.free){ if(s.w>0){ s.w-=dt; continue; } s.life-=dt; if(s.life<=0||!fight){ burst(s.x,s.y,['#c8ccd8','#fff','#ffb13b'],8,180); G.sw.splice(i,1); continue; }
      const nx=s.x+s.vx*dt; if(moveSolid(Math.floor((nx+Math.sign(s.vx)*14)/T),Math.floor(s.y/T))){ s.vx*=-1; sfx('dash',{vol:.15,rate:2,min:.08}); } else s.x=nx;
      const ny=s.y+s.vy*dt; if(moveSolid(Math.floor(s.x/T),Math.floor((ny+Math.sign(s.vy)*14)/T))){ s.vy*=-1; } else s.y=ny; }
    else if(fight){ const l=s.rail, sp=95+2.2*Math.min(G.room,30); s.x+=s.d*sp*dt; if(s.x>l.x1){ s.x=l.x1; s.d=-1; } if(s.x<l.x0){ s.x=l.x0; s.d=1; } }
    if(fight){ if(Math.random()<dt*8) part({x:s.x+rand(-6,6),y:s.y+10,vx:rand(-60,60),vy:rand(-90,-30),r:rand(1,2),col:pick(['#ffd86a','#ffb13b']),life:.3,drag:2});
      if(Math.hypot(P.x-s.x,P.y-s.y)<15+P.hr){ HSRC='saw'; hurt(dmg*(s.free?.8:1)); } } } }
function drawSaws(){ if(!G.sw||!G.sw.length) return;
  for(const s of G.sw){ if(s.free) continue; const l=s.rail; cx.lineCap='round'; cx.strokeStyle='rgba(15,15,22,.55)'; cx.lineWidth=10; cx.beginPath(); cx.moveTo(l.x0-14,l.y+2); cx.lineTo(l.x1+14,l.y+2); cx.stroke(); cx.strokeStyle='#2a2a33'; cx.lineWidth=6; cx.stroke(); cx.strokeStyle='rgba(190,195,210,.55)'; cx.lineWidth=1.5; cx.beginPath(); cx.moveTo(l.x0-14,l.y); cx.lineTo(l.x1+14,l.y); cx.stroke();
    for(const x of [l.x0-14,l.x1+14]){ cx.fillStyle='#4a4a58'; cx.beginPath(); cx.arc(x,l.y+1,5,0,TAU); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); } }
  for(const s of G.sw){ const w=s.free&&s.w>0?1-s.w/.55:1, r=15*(s.free?.6+.4*w:1); cx.save(); cx.translate(s.x,s.y);
    cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(2,r*.65,r*1.05,r*.35,0,0,TAU); cx.fill();
    if(s.free&&s.w>0){ cx.strokeStyle='rgba(230,40,50,'+(.5+.4*Math.sin(G.time*30))+')'; cx.lineWidth=2.5; cx.beginPath(); cx.arc(0,0,22,0,TAU); cx.stroke(); }
    cx.rotate(s.rot); cx.beginPath(); for(let k=0;k<12;k++){ const a=k*TAU/12; cx.lineTo(Math.cos(a)*r*1.18,Math.sin(a)*r*1.18); cx.lineTo(Math.cos(a+TAU/24)*r*.86,Math.sin(a+TAU/24)*r*.86); } cx.closePath(); cx.fillStyle=s.free?'#b8dcef':'#c8ccd8'; cx.fill(); cx.lineWidth=2.6; cx.strokeStyle=OUT; cx.stroke();
    cx.fillStyle=s.free?'#7aa8c8':'#8a8e9c'; cx.beginPath(); cx.arc(0,0,r*.55,0,TAU); cx.fill(); cx.fillStyle='rgba(255,255,255,.55)'; cx.beginPath(); cx.arc(-r*.25,-r*.25,r*.16,0,TAU); cx.fill(); cx.fillStyle='#3a3a46'; cx.beginPath(); cx.arc(0,0,r*.2,0,TAU); cx.fill(); cx.restore(); } }
function updPools(dt){ if(G.pz&&G.pz.length){ for(let i=G.pz.length-1;i>=0;i--){ const z=G.pz[i]; z.t+=dt; if(z.t>z.life){ G.pz.splice(i,1); continue; } if(G.phase==='fight'&&Math.hypot(P.x-z.x,P.y-z.y)<z.r+P.hr*.6) hurt(z.dmg); } } }
function updMarkers(dt){
  for(let i=G.st.length-1;i>=0;i--){ const m=G.st[i]; m.t+=dt; if(m.t>=m.dur){ G.st.splice(i,1);
      for(const o of G.en){ if(!targetable(o)) continue; if(Math.hypot(o.x-m.x,o.y-m.y)<m.r+o.r){ damage(o,m.dmg*rand(.9,1.1),{col:'#ffe066',size:19,dx:o.x-m.x,dy:o.y-m.y,kb:120}); if(S.syn_comet&&!o.dead){ o.burn=2; o.burnDps=Math.max(o.burnDps,m.dmg*.3); } } }
      part({x:m.x,y:m.y,k:'pop',r:m.r*.35,R:m.r*1.05,col:'#ffc23a',life:.2}); ring(m.x,m.y,10,m.r*1.3,'#ff8a1a',.38,9); ring(m.x,m.y,6,m.r*.9,'#fff6c8',.25,5); burst(m.x,m.y,['#ffb13b','#ff7a1a','#fff3a0'],18,320,{size:1.3}); shake(.12,.4); sfx('boom',{vol:.35,rate:1.5,min:.05}); } }
  for(let i=G.ln.length-1;i>=0;i--){ const l=G.ln[i]; l.t+=dt; if(l.t>=l.dur){ const hit=(l.o==='h'?Math.abs(P.y-l.y)<l.w/2+P.hr*.5:Math.abs(P.x-l.x)<l.w/2+P.hr*.5)&&!(l.gw&&Math.abs(P.x-l.gx)<l.gw/2-P.hr*.3); if(hit&&!P.dead) hurt(l.dmg,true);
      for(let k=0;k<7;k++){ const q=k/6; const x=l.o==='h'?q*RW:l.x+rand(-12,12), y=l.o==='h'?l.y+rand(-12,12):q*RH; burst(x,y,C.moor?['#8fe07a','#5a7a3a','#d8ffe8']:C.storm?['#fff6a0','#fff','#9fb4ff']:['#dff4ff','#fff','#8fc8ef'],3,170,{size:1.1}); }
      shake(.12,.4); sfx('shatter',{vol:.35,rate:rand(.9,1.2),min:.04}); G.ln.splice(i,1); } }
  for(let i=G.mk.length-1;i>=0;i--){ const m=G.mk[i]; m.t+=dt; if(m.t>=m.dur){ if(m.dmg) explode(m); G.mk.splice(i,1); } }
}
function orbPos(i,n){ const a=G.orbA+i*TAU/n; return {x:P.x+Math.cos(a)*56,y:P.y+Math.sin(a)*56}; }
const orbN=()=>[0,2,3,4][S.orbs]||0;
function eorbList(){ const l=[]; for(const k of ['fire','ice','bolt']) for(let j=0;j<(S['eorb_'+k]||0);j++) l.push(k); return l; }
function updOrbs(dt){ if(P.dead) return; const vs=S.syn_vortex?1.4:1, vd=S.syn_vortex?1.5:1;
  const n=orbN(); if(n){ G.orbA+=dt*3.4*(S.syn_frostorb?1.4:1)*vs; G.orbCd=G.orbCd||[];
    for(let i=0;i<n;i++){ const o=orbPos(i,n); if(G.orbCd[i]>0) G.orbCd[i]-=dt;
      for(const e of G.en){ if(!targetable(e)||e.orbCd>0) continue; if(Math.hypot(e.x-o.x,e.y-o.y)<e.r+10){ e.orbCd=.3; applyHit(e,{dmg:P.atk*.5*vd,dx:e.x-P.x,dy:e.y-P.y,kbm:.8,noChain:Math.random()<.6,sec:true}); if(S.syn_frostorb&&!e.dead&&!e.boss&&!e.mid&&e.frozen<=0&&Math.random()<.3){ e.frozen=1.1; burst(e.x,e.y,['#bff6ff','#fff'],8,160); sfx('freeze',{vol:.35}); } } }
      if(!(G.orbCd[i]>0)) for(let j=G.bl.length-1;j>=0;j--){ const b=G.bl[j]; if(Math.hypot(b.x-o.x,b.y-o.y)<b.r+10){ G.bl.splice(j,1); G.orbCd[i]=1.4; burst(b.x,b.y,['#ff8fc0','#fff'],5,140,{k:'spark'}); sfx('gem',{vol:.25,rate:.7,min:.05}); break; } } } }
  const el=eorbList(); if(el.length){ G.eoA=(G.eoA||0)-dt*2.6*vs;
    for(let i=0;i<el.length;i++){ const a=G.eoA+i*TAU/el.length, ox=P.x+Math.cos(a)*82, oy=P.y+Math.sin(a)*82, k=el[i];
      if(Math.random()<dt*14) part({x:ox,y:oy,vx:rand(-10,10),vy:rand(-25,-5),r:rand(2,3.5),col:k==='fire'?pick(['#ff6a2b','#ffb13b']):k==='ice'?'#dff6ff':'#fff27a',life:.35,drag:2});
      for(const e of G.en){ if(!targetable(e)) continue; e.eoCd=e.eoCd||{}; if(e.eoCd[k]>G.time) continue; if(Math.hypot(e.x-ox,e.y-oy)<e.r+12){ e.eoCd[k]=G.time+.4; const dm=P.atk*(k==='fire'?.7:k==='ice'?.55:.5)*vd; applyHit(e,{dmg:dm,dx:e.x-P.x,dy:e.y-P.y,kbm:.5,noChain:true,sec:true}); if(e.dead) continue;
          if(k==='fire'){ e.burn=2; e.burnDps=Math.max(e.burnDps,dm*.6); } else if(k==='ice'){ e.slow=1.6; if(!e.boss&&!e.mid&&e.frozen<=0&&Math.random()<.22){ e.frozen=1; burst(e.x,e.y,['#bff6ff','#fff'],8,160); } } else chain(e,dm*.6,2); } } } }
}
function updGems(dt){
  const vac=G.phase!=='fight';
  for(let i=G.gm.length-1;i>=0;i--){
    const g=G.gm[i]; g.t+=dt;
    g.vz-=650*dt; g.z+=g.vz*dt; if(g.z<0){ g.z=0; g.vz=Math.abs(g.vz)>60?-g.vz*.45:0; }
    const d=Math.hypot(P.x-g.x,P.y-g.y);
    if(!g.mag&&!P.dead&&(vac&&g.t>.35||d<55)) g.mag=true;
    if(g.mag&&!P.dead){ g.ms=Math.min(1100,g.ms+dt*1800); g.vx=(P.x-g.x)/d*g.ms; g.vy=(P.y-g.y)/d*g.ms; g.x+=g.vx*dt; g.y+=g.vy*dt;
      if(d<16){ G.gm.splice(i,1); if(g.h) collectHeart(); else collectGem(g.v||1); continue; } }
    else { const ox=g.x, oy=g.y; g.vx*=Math.exp(-dt*4); g.vy*=Math.exp(-dt*4); g.x+=g.vx*dt; g.y+=g.vy*dt; if(moveSolid(Math.floor(g.x/T),Math.floor(g.y/T))){ g.x=ox; g.y=oy; g.vx*=-.5; g.vy*=-.5; } }
  }
}
/* Heilherzen: selten, abhängig vom fehlenden Leben, höchstens eins pro Raum, nie in Bosskämpfen */
function heartDrop(e){ if(e.boss||e.mid||e.type==='gbeetle'||G.mode==='rush'||G.hrtRoom||G.phase==='victory'||(G.boss&&!G.boss.dead)) return;
  const miss=1-P.hp/P.maxHp; if(miss<.1||glutOn('heart')) return; const p=(.01+.08*miss)*(G.hard?.6:1);
  if(Math.random()<p){ G.hrtRoom=true; G.gm.push({h:1,x:e.x,y:e.y,vx:rand(-90,90),vy:rand(-90,90),z:4,vz:rand(180,260),ms:0,mag:false,t:0}); } }
function collectHeart(){ G.hz=(G.hz||0)+1; heal(Math.max(10,P.maxHp*.1)); sfx('gem',{vol:.5,rate:.75,vary:0}); tone(520,.18,'sine',.08,880); burst(P.x,P.y-6,['#ff5a6a','#ffb0b8','#fff'],12,170,{size:.9}); }
function collectGem(v){
  G.gems+=v||1; G.gemCombo=(G.time-G.gemLast<.3)?Math.min(G.gemCombo+1,18):0; G.gemLast=G.time;
  const tn=performance.now(); if(tn-(G.gTn||0)>35){ G.gTn=tn; tone(880*Math.pow(2,G.gemCombo/12),.07,'sine',.1); } if(G.gemCombo%4===0) sfx('gem',{vol:.3,rate:1+G.gemCombo*.05,vary:0});
  burst(P.x,P.y-6,['#62f0ff','#fff'],3,120,{size:.7});
}
/* v1.14.4: Kristalle gebündelt. Ab hohen Kapiteln (Kristall-Faktor bis 14,5) fielen pro Gegner Dutzende Einzel-Kristalle,
   mit Gedränge/Albtraum über 1.000 pro Raum → Ruckeln beim Zeichnen und Hunderte Töne beim Einsammeln. Jetzt höchstens mx Kristalle
   pro Drop (Wert verteilt, Summe gleich) und höchstens 240 im Raum (darüber wird der Wert auf liegende Kristalle gelegt). */
function dropGems(x,y,n,sp,mx){ if(n<=0) return; const k=Math.min(n,mx||8), b=Math.floor(n/k); let r=n-b*k;
  for(let i=0;i<k;i++){ const v=b+(r>0?1:0); r--; if(G.gm.length>=240){ const g=G.gm[(Math.random()*G.gm.length)|0]; if(!g.h){ g.v=(g.v||1)+v; continue; } }
    G.gm.push({x,y,vx:rand(-sp,sp),vy:rand(-sp,sp),z:4,vz:rand(140,240),ms:0,mag:false,t:rand(0,6),v}); } }
function updParts(dt){
  for(let i=G.fx.length-1;i>=0;i--){ const p=G.fx[i]; p.t+=dt; if(p.t>=p.life){ G.fx.splice(i,1); continue; }
    const k=Math.exp(-dt*p.drag); p.vx*=k; p.vy*=k; p.vy+=p.g*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; }
  for(let i=G.tx.length-1;i>=0;i--){ const t=G.tx[i]; t.t+=dt; t.y+=t.vy*dt; t.vy*=Math.exp(-dt*3.5); if(t.t>=t.life) G.tx.splice(i,1); }
  for(let i=G.bo.length-1;i>=0;i--){ const b=G.bo[i]; b.t+=dt; if(b.t>=b.life) G.bo.splice(i,1); }
}
function update(dt){
  G.time+=dt;
  updatePlayer(dt);
  for(let i=G.sched.length-1;i>=0;i--){ const s=G.sched[i]; s.t-=dt; if(s.t<=0){ G.sched.splice(i,1); if(!P.dead&&G.phase==='fight') spawnVolley(); } }
  flowT-=dt; if(flowT<=0){ flowT=.2; calcFlow(); }
  for(const e of G.en) updEnemy(e,dt); curE=null;
  // Abstand zwischen Gegnern
  for(let i=0;i<G.en.length;i++){ const a=G.en[i]; if(a.dead||a.air||a.spawnT>0) continue;
    for(let j=i+1;j<G.en.length;j++){ const b=G.en[j]; if(b.dead||b.air||b.spawnT>0) continue;
      const dx=b.x-a.x, dy=b.y-a.y, d=Math.hypot(dx,dy), m=a.r+b.r;
      if(d<m&&d>0){ const o=(m-d)/2, ux=dx/d, uy=dy/d, wa=a.boss?0:b.boss?1:.5, wb=1-wa;
        a.x-=ux*o*2*wa; a.y-=uy*o*2*wa; b.x+=ux*o*2*wb; b.y+=uy*o*2*wb; } } }
  expLogic(dt); wildLogic(dt); updArrows(dt); updBullets(dt); updBeams(dt); updMarkers(dt); updOrbs(dt); updGems(dt); updPet(dt); updVents(dt); updSaws(dt); updK11(dt); updK15(dt); updK15B(dt); updK16(dt); updK17(dt); updK18(dt); updEnv(dt); updStorm(dt); secretLogic(dt);
  G.en=G.en.filter(e=>!e.dead);
}
function phaseLogic(rdt){
  G.pt+=rdt; if(G.dark>0) G.dark=Math.max(0,G.dark-rdt);
  if(G.slowT>0){ G.slowT-=rdt; if(G.slowT<=0&&G.phase!=='victory'&&G.phase!=='dying') timeScale=1; }
  if(G.cb){ G.cb.t+=rdt; if(G.cb.t>1.3) G.cb=null; }
  if(G.phase==='fight'&&G.waves>0&&G.pt>1.2&&G.en.filter(e=>!e.dead&&e.type!=='gbeetle'&&e.type!=='pylon').length<=(CH_I>=3?2:1)) spawnWave();
  if(G.phase==='fight'&&G.en.length===0&&!(G.waves>0)&&!(G.exp&&G.altars.some(a=>a.st<2))&&!(G.wild&&G.room===0)){
    if(G.pact&&!G.camp&&G.room<NR()-1){ G.pact=false; if(G.mode!=='arena'){ G.pactN=1; if(!G.mode){ META.pactMiss=0; saveMeta(); } } const f=freeNear(RW/2+(Math.random()<.5?-1:1)*52,T*3.5); G.npc={x:f.x,y:f.y,t:0}; sfx('bell',{vol:.35,rate:.55}); }
    (G.rlog=G.rlog||[]).push(G.rdmg||0);
    if(G.mode==='week'){ const i=G.spl.length; G.spl.push(G.run); if(G.ghost){ if(G.ghost[i]!=null){ const d=G.run-G.ghost[i]; G.gd={d,t:0}; num(P.x,P.y-40,0,{s:'Geist '+sgn(d),col:d<=0?'#7fe06a':'#ff7a6a',size:19}); } else if(i===G.ghost.length&&i<(G.mlen||12)-1){ G.gd={d:null,t:0}; banner('Weiter als dein Freund!','Hier ist sein Geist gefallen'); } } }
    if(G.curse&&!G.camp){ G.curse.left--; if(G.curse.left<=0) breakCurse(); else num(P.x,P.y-34,0,{s:'Fluch: noch '+G.curse.left+(G.curse.left===1?' Raum':' Räume'),col:'#c9a0ff',size:16}); }
    if(!G.npc&&cgOk()&&Math.random()<.2){ G.cgN=(G.cgN||0)+1; const f=freeNear(RW/2+(Math.random()<.5?-1:1)*60,T*3.6); G.cg={x:f.x,y:f.y}; sfx('bell',{vol:.3,rate:.8}); }
    if(!G.npc&&!G.cg&&qsOk()&&Math.random()<(wbLv('spring')>=3?.22:.12)){ const lv=wbLv('spring'), ks=['heal']; if(lv>=2) ks.push('wish'); if(lv>=4) ks.push('ghost'); G.qsN=(G.qsN||0)+1; const f=freeNear(RW/2+(Math.random()<.5?-1:1)*60,T*3.6); G.qs={x:f.x,y:f.y,k:pick(ks)}; sfx('bell',{vol:.3,rate:1.4}); }
    G.phase='clear'; G.pt=0; petRoom(); sfx('clear',{vol:.55,vary:0}); if(!G.camp&&G.rt!=='shop') banner('Raum geschafft!',''); if(G.mode) modeClear(); if(G.rt) pathClear(); if(G.risk){ META.st=META.st||{}; META.st.riskW=(META.st.riskW||0)+1; gotChest(1,{x:RW/2,y:RH*.4}); banner('Gefahr gemeistert!','Goldtruhe erbeutet'); }
    G.rdo=riskOffer(G.room); if(G.rdo){ terrDirty=true; if(G.npc){ const f=freeNear(RW/2,T*4.2); G.npc.x=f.x; G.npc.y=f.y; } setTimeout(()=>{ if(G.rdo) if(CH_I<=1) banner('Zwei Türen!','Rechts: Gefahr, dafür sichere Goldtruhe'); },900); }
    const rh=glutOn('heart')?0:MS.roomHeal+.07*(S.breath||0); if(rh&&G.room<NR()-1) heal(P.maxHp*rh);
    for(const b of G.bl) burst(b.x,b.y,['#ff8fc0','#fff'],4,120); G.bl=[]; G.mk=[];G.bm=[]; G.sched=[]; G.ln=[]; G.st=[]; G.pz=[]; if(G.sw) G.sw=G.sw.filter(s=>!s.free);
  }
  if(G.camp&&G.phase==='clear'){ if(Math.hypot(P.x-RW/2,P.y-RH*.45)<74) G.campT=(G.campT||0)+rdt; else G.campT=0; }
  if(G.phase==='clear'&&G.rt==='shop'&&G.pt>.4){ G.phase='door'; G.doorT=0; G.pt=0; sfx('door',{vol:.6}); }
  if(G.phase==='clear'&&(G.camp?(G.campT>.25):(G.pt>1.1&&(G.gm.length===0||G.pt>2.2)))){ if(G.gemCombo>4) sfx('coins',{vol:.5}); openPick(false); }
  if(G.phase==='dying'){ timeScale=Math.min(1,timeScale+rdt*.15); if(G.pt>1.4) endRun(false); }
  if(G.fin){ G.fin.t+=rdt; if(G.fin.t>2) G.fin=null; }
  if(G.phase==='victory'){ if(G.pt>.9) timeScale=Math.min(1,timeScale+rdt*2); if(G.pt>3.2&&G.gm.length===0||G.pt>4.5) endRun(true); }
  if(G.phase==='door'){ if(!G.ante) G.doorT+=rdt; else if(P.y<RH*.5){ if(G.doorT===0){ sfx('door',{vol:.7,rate:.55}); tone(55,1.4,'sawtooth',.05,40); shake(.12); } G.doorT+=rdt*.55; } }
  if(G.intro){ G.intro.t+=rdt; if(G.intro.t>2.9) G.intro=null; }
  if(G.trans){ G.trans.t+=rdt; if(G.trans.out&&G.trans.t>=.32){ if(G.secGo){ G.secGo=false; G.secIn=true; loadRoom(G.room); } else if(anteNext()) loadRoom(G.room,false,true); else loadRoom(G.room+1); G.trans={t:0,out:false}; } else if(!G.trans.out&&G.trans.t>=.32) G.trans=null; }
  if(G.banner){ G.banner.t+=rdt; if(G.banner.t>G.banner.life) G.banner=null; }
  if(G.cfly&&G.cfly.length){ for(let i=G.cfly.length-1;i>=0;i--){ const f=G.cfly[i]; f.a+=rdt; if(f.a>=1.15){ G.cfly.splice(i,1); chestLand(f); } } }
  if(G.hurtFx>0) G.hurtFx=Math.max(0,G.hurtFx-rdt*2.2);
}

