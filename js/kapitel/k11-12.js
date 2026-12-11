'use strict';
// Kapitel 11 Erzklüfte + 12 Dornenreich: Werte, Mechanik, Gegnerverhalten
/* ---------- Kapitel 11 Erzklüfte und Kapitel 12 Dornenreich: Mechanik ---------- */
ANTE_C.splice(10,0,'#ffb050','#ff7a9a');
MTH.splice(11,0,
 {bpm:96, root:50, lead:'square', bass:'triangle', cut:1400, dens:.5, del:.34, ch:[[0,3,7],[-2,2,5],[-4,0,3],[-5,-1,2]], sc:[0,2,3,5,7,9,10], drum:'hand', bell:true, bch:[[0,3,7],[-2,1,5],[-4,0,3],[-5,-2,2]]},
 {bpm:122, root:53, lead:'sawtooth', bass:'sawtooth', cut:1700, dens:.6, del:.26, ch:[[0,3,7],[1,5,8],[-2,2,5],[-5,-1,2]], sc:[0,1,3,5,7,8,11], drum:'heavy', arp:true, bch:[[0,3,7],[1,4,8],[-2,1,5],[-5,-1,2]]});
ISL.splice(10,0,
 {top:'#7a6a5e',tex:'#5e5048',rim:'#3e342e',cl:'#5a4a40',cd:'#2a221e',st:'#6a5a4e',gl:'rgba(255,180,90,.42)'},
 {top:'#55603f',tex:'#434d33',rim:'#2c3524',cl:'#4a363c',cd:'#20161a',st:'#5a4046',gl:'rgba(255,90,130,.4)'});
Object.assign(ED,{
 sapper:{hp:170,r:15,spd:62,dmg:18,gems:3,col:'#8a5a3a'},
 mole:{hp:260,r:16,spd:74,dmg:20,gems:4,col:'#6a5040'},
 orebrute:{hp:4400,r:34,spd:48,dmg:37,gems:38,col:'#6a5a50',heavy:true},
 boss11:{hp:192000,r:40,spd:82,dmg:54,gems:200,col:'#7a5a48',heavy:true,boss:true},
 vine:{hp:320,r:17,spd:0,dmg:18,gems:4,col:'#4a6a3a',heavy:true},
 hound:{hp:150,r:14,spd:128,dmg:18,gems:3,col:'#4a2a34'},
 stag:{hp:4350,r:34,spd:90,dmg:37,gems:40,col:'#3a2a2e',heavy:true},
 boss12:{hp:232000,r:42,spd:62,dmg:54,gems:215,col:'#5a2a3a',heavy:true,boss:true}});
Object.assign(CH,{u:'sapper',W:'mole',R:'vine',F:'hound'});
{ const a=CHAPTERS.find(c=>c.pal===PAL_E), b=CHAPTERS.find(c=>c.pal===PAL_N); a.islD=islMine; a.islFx=fxMine; b.islD=islThorn; b.islFx=fxThorn; }
const cdm=()=>chap().dmg*(1+chap().dmr*(G.sr!=null?G.sr:G.room))*(G.hard?1.35:1);
const K11INIT={
 sapper:e=>{ e.st='move'; e.t=rand(.8,1.6); },
 mole:e=>{ e.st='up'; e.t=rand(1,2); e.sink=0; },
 vine:e=>{ e.t=rand(.4,1); e.emit=rand(1,2.6); },
 hound:e=>{ e.st='run'; e.t=rand(.6,1.4); },
 boss11:e=>{ e.tr=[]; e.ang=Math.PI/2; e.k=0; },
 stag:e=>{ e.k=0; }
};

/* Raum laden */
function initK11(R){
  G.kg=[]; G.rk=[]; G.rb=[]; G.trk=[]; G.gts=[]; G.fw=null; G.flee=!!R.flee&&!G.mode; G.fh=10;
  for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ const v=grid[r][c]; if(v===5) G.kg.push({c,r,x:c*T+T/2,y:r*T+T/2,f:-1}); }
  for(let r=0;r<ROWS;r++){ if(grid[r].some(v=>v===4)) G.gts.push({r,y:r*T,open:false,op:0}); }
  (R.trk||[]).forEach((t,k)=>G.trk.push(Object.assign({},t,{st:'wait',w:rand(1.6,2.6)+k*1.1,d:k%2?-1:1,p:0,hit:new Set()})));
  if(G.flee) G.fw={y:RH+T*1.6,t:0,dmgT:0};
}
/* Sprengfässer */
function kegAt(x,y){ const c=Math.floor(x/T), r=Math.floor(y/T); if(gAt(c,r)!==5) return null; return G.kg.find(k=>k.c===c&&k.r===r)||null; }
function kegLight(k,f){ if(k.f<0||k.f>f){ if(k.f<0){ sfx('dash',{vol:.25,rate:.6,min:.05}); tone(520,.5,'square',.025,900); } k.f=f; } }
function kegHitP(x,y){ const k=kegAt(x,y); if(!k) return false; if(G.phase==='fight') kegLight(k,.7); burst(x,y,['#c98a3a','#fff'],3,120,{size:.6}); return true; }
function kegBoom(k){ const i=G.kg.indexOf(k); if(i<0) return; G.kg.splice(i,1); grid[k.r][k.c]=0; calcFlow(); const R0=82, dm=14*cdm();
  if(!P.dead&&Math.hypot(P.x-k.x,P.y-k.y)<R0+P.hr*.4){ HSRC='keg'; hurt(dm,true); }
  for(const o of G.en){ if(o.dead||o.spawnT>0||o.air) continue; if(Math.hypot(o.x-k.x,o.y-k.y)<R0+o.r) damage(o,o.maxHp*(o.boss?.015:o.mid?.04:.5),{col:'#ffb050',size:20,dx:o.x-k.x,dy:o.y-k.y,kb:260}); }
  for(const q of G.kg) if(Math.hypot(q.x-k.x,q.y-k.y)<R0+16) kegLight(q,.22);
  part({x:k.x,y:k.y,k:'pop',r:20,R:R0*1.1,col:'#ffc23a',life:.22}); ring(k.x,k.y,10,R0*1.25,'#ff8a1a',.4,9); burst(k.x,k.y,['#ffb13b','#ff6a2b','#fff3a0','#6a4a30'],22,340,{size:1.3});
  for(let n=0;n<8;n++) part({x:k.x+rand(-14,14),y:k.y+rand(-10,10),vx:rand(-60,60),vy:rand(-120,-40),r:rand(7,12),R:1.8,col:'rgba(60,50,45,.7)',life:.9,k:'smoke',drag:2});
  shake(.35,.6); sfx('boom',{vol:.6,rate:.9,min:.05}); noise(.35,.14,400,'lowpass'); }
function boomAt(x,y,R0,dm,o){ if(!P.dead&&Math.hypot(P.x-x,P.y-y)<R0+P.hr*.4){ HSRC='sapper'; hurt(dm,true); }
  if(o&&o.en) for(const e of G.en){ if(e.dead||e.boss||e.mid||e.air||e.spawnT>0) continue; if(Math.hypot(e.x-x,e.y-y)<R0+e.r) damage(e,e.maxHp*o.en,{col:'#ffb050',size:17,dx:e.x-x,dy:e.y-y,kb:200}); }
  for(const q of G.kg) if(Math.hypot(q.x-x,q.y-y)<R0+18) kegLight(q,.25);
  part({x,y,k:'pop',r:R0*.3,R:R0*1.05,col:'#ffc23a',life:.2}); ring(x,y,8,R0*1.2,'#ff8a1a',.35,7); burst(x,y,['#ffb13b','#ff6a2b','#fff3a0'],14,260,{size:1.1}); shake(.18,.4); sfx('boom',{vol:.4,rate:1.3,min:.05}); }
/* Lorenbahnen, Fässchen, Felsbrocken, Dornenwand */
function updK11(dt){ const fight=G.phase==='fight';
  if(G.kg) for(let i=G.kg.length-1;i>=0;i--){ const k=G.kg[i]; if(k.f>=0){ k.f-=dt; if(k.f<=0) kegBoom(k); } }
  if(G.trk&&G.trk.length){ const sr=G.sr!=null?G.sr:G.room, dm=16*cdm();
    for(const t of G.trk){ const L0=t.a-T*1.6, L1=t.b+T*1.6;
      if(t.st==='wait'){ if(fight){ t.w-=dt; if(t.w<=0){ t.st='warn'; t.w=sr>=15?.85:1; t.d=-t.d; if(Math.hypot(P.x-(t.o==='h'?(t.d>0?t.a:t.b):t.x),P.y-(t.o==='h'?t.y:(t.d>0?t.a:t.b)))<520) sfx('bell',{vol:.22,rate:1.7,min:.08}); } } continue; }
      if(t.st==='warn'){ t.w-=dt; if(!fight){ t.st='wait'; t.w=2; continue; } if(t.w<=0){ t.st='run'; t.p=t.d>0?L0:L1; t.hit.clear(); tone(70,.9,'sawtooth',.05,45); } continue; }
      if(t.st==='run'){ t.p+=t.d*620*dt; const cx0=t.o==='h'?t.p:t.x, cy0=t.o==='h'?t.y:t.p;
        if(Math.random()<dt*30) part({x:cx0+rand(-10,10),y:cy0+12,vx:rand(-80,80)-t.d*(t.o==='h'?120:0),vy:rand(-90,-20),r:rand(1,2),col:pick(['#ffd86a','#ffb13b','#fff']),life:.3,drag:2});
        const near=(x,y,rr)=>t.o==='h'?Math.abs(x-cx0)<22+rr&&Math.abs(y-cy0)<14+rr:Math.abs(y-cy0)<22+rr&&Math.abs(x-cx0)<14+rr;
        if(fight&&!P.dead&&near(P.x,P.y,P.hr)){ HSRC='cart'; hurt(dm); }
        for(const e of G.en){ if(e.dead||e.air||e.spawnT>0||e.boss||e.mid||t.hit.has(e.id)||e.fly) continue; if(near(e.x,e.y,e.r*.7)){ t.hit.add(e.id); damage(e,e.maxHp*.35,{col:'#ffb050',size:20,dx:t.o==='h'?t.d:0,dy:t.o==='h'?-.4:t.d,kb:420}); sfx('hit',{vol:.3,rate:.7,min:.05}); } }
        for(const k of G.kg) if(near(k.x,k.y,6)) kegLight(k,.05);
        if((t.d>0&&t.p>L1)||(t.d<0&&t.p<L0)){ t.st='wait'; t.w=rand(4.2,5.8)-Math.min(1.2,sr*.045); } } } }
  if(G.rk) for(let i=G.rk.length-1;i>=0;i--){ const q=G.rk[i];
    if(q.f<0){ const s=Math.hypot(q.vx,q.vy), nx=q.x+q.vx*dt, ny=q.y+q.vy*dt, ux=q.vx/s, uy=q.vy/s; q.rot+=dt*s/9;
      const blk=moveSolid(Math.floor((nx+ux*10)/T),Math.floor((ny+uy*10)/T)); if(gAt(Math.floor((nx+ux*10)/T),Math.floor((ny+uy*10)/T))===5){ const k=kegAt(nx+ux*10,ny+uy*10); if(k) kegLight(k,.3); }
      if(blk||q.L>=q.max||Math.hypot(P.x-q.x,P.y-q.y)<20+P.hr||!fight){ q.f=.45; tone(700,.08,'square',.02,1100); } else { q.x=nx; q.y=ny; q.L+=s*dt; if(Math.random()<dt*14) part({x:q.x+rand(-3,3),y:q.y+6,vx:rand(-20,20),vy:-20,r:rand(1.5,2.5),col:'rgba(160,130,100,.6)',life:.4,k:'smoke',drag:2}); } }
    else { q.f-=dt; if(Math.random()<dt*20) part({x:q.x,y:q.y-10,vx:rand(-30,30),vy:rand(-80,-30),r:1.5,col:pick(['#ffe066','#ff8a3d']),life:.25,drag:2}); if(q.f<=0){ G.rk.splice(i,1); if(fight) boomAt(q.x,q.y,56,q.dmg,{en:.15}); } } }
  if(G.rb) for(let i=G.rb.length-1;i>=0;i--){ const b=G.rb[i]; b.rot+=dt*Math.hypot(b.vx,b.vy)/b.r; const nx=b.x+b.vx*dt, ny=b.y+b.vy*dt, s=Math.hypot(b.vx,b.vy)||1;
    if(!fight||moveSolid(Math.floor((nx+b.vx/s*b.r*.8)/T),Math.floor((ny+b.vy/s*b.r*.8)/T))||nx<0||ny<0||nx>RW||ny>RH){ G.rb.splice(i,1); if(fight){ ringBullets(b.x,b.y,b.n||10,135,b.dmg*.55,rand(0,1)); for(const q of G.kg) if(Math.hypot(q.x-b.x,q.y-b.y)<70) kegLight(q,.2); }
      burst(b.x,b.y,['#8a7e74','#c9b8a0','#ffb050'],18,280,{k:'chunk',size:1.3}); shake(.3,.5); sfx('boom',{vol:.45,rate:.8,min:.05}); continue; }
    b.x=nx; b.y=ny; if(Math.random()<dt*24) part({x:b.x+rand(-b.r,b.r)*.6,y:b.y+b.r*.6,vx:rand(-30,30),vy:rand(-40,-10),r:rand(3,6),R:1.6,col:'rgba(140,120,100,.45)',life:.5,k:'smoke',drag:2});
    if(!P.dead&&Math.hypot(P.x-b.x,P.y-b.y)<b.r+P.hr){ HSRC='rock'; hurt(b.dmg); } }
  updFlee(dt); }
function openGate(g){ g.open=true; for(let c=0;c<COLS;c++) if(grid[g.r][c]===4) grid[g.r][c]=0; calcFlow();
  for(let c=0;c<COLS;c++) burst(c*T+T/2,g.y+T/2,['#3a4a2a','#6a2a3a','#a8c060'],4,160,{k:'chunk',size:.9}); sfx('shatter',{vol:.45,rate:.7,min:.05}); tone(240,.4,'triangle',.05,520); vibe(30); }
function updFlee(dt){ const W=G.fw; if(!W) return; const fight=G.phase==='fight';
  if(G.flee){ for(const g of G.gts){ if(g.open){ g.op=Math.min(1,g.op+dt*2.2); continue; } if(fight&&!G.en.some(e=>!e.dead&&e.type!=='gbeetle'&&e.y>g.y+T)) openGate(g); }
    for(const e of G.en) e.lk=!!e.sleep&&G.gts.some(g=>!g.open&&e.y<g.y&&g.y<P.y); }
  W.t+=dt;
  if(!fight){ if(G.phase!=='dying') W.y=Math.min(RH+T*2.5,W.y+dt*150); return; }
  if(W.t<(W.boss?2.2:3.5)) return;
  const er=G.room<=3?5:G.room<=5?3:2; /* v1.11.4: ab R6 +2, Bremse 55 % (Lukas: R7 nicht stressig) */ // v1.11.2 (Lukas 10.12.): R1–5 waren keine Gefahr mehr → etwas schneller, bremst weniger
  let v=W.boss?36:20+1.1*Math.min(G.room,16)+er; if(!W.boss&&W.y-P.y>540) v*=2.6; else if(!W.boss&&W.y-P.y<T*3) v*=G.room<=5?.6:.55;
  let lim=W.lim!=null?W.lim:-1e9; for(const g of G.gts) if(!g.open&&g.y<W.y) lim=Math.max(lim,g.y+T*4.5); /* v1.11.4: 6,5 → 4,5 Felder, Wand drückt jetzt auch im Abschnitt */
  W.y=Math.max(lim,W.y-v*dt);
  if(!P.dead&&P.y+P.hr>W.y){ const dy=W.y-P.hr-P.y; moveCircle(P,0,Math.max(-8,dy),playerSolid); W.dmgT-=dt; if(W.dmgT<=0){ W.dmgT=.55; HSRC='fw'; hurt(11*cdm()); } } else W.dmgT=Math.min(W.dmgT,.15);
  for(const e of G.en){ if(e.dead||e.boss||e.mid||e.wallH||e.spawnT>0||e.y<W.y+6) continue; e.wT=(e.wT||0)-dt; if(e.wT<=0){ e.wT=.4; damage(e,e.maxHp*.34,{col:'#c07090',size:15}); } }
  if(G.flee&&G.room>=5){ G.fh-=dt; if(G.fh<=0){ G.fh=rand(15,19); if(G.en.filter(e=>e.wallH&&!e.dead).length<(G.room>=10?2:1)&&W.y<RH+T*1.5&&W.y-P.y<480){ const f=freeNear(rand(60,RW-60),Math.min(W.y-T*2.2,RH-T*1.5)); const e=mkEnemy('hound',f.x,f.y,0); e.sleep=false; e.wallH=true; e.spawnT=.9; e.waveE=true; G.en.push(e); tone(160,.4,'sawtooth',.04,90); } } } }

/* Gegnerverhalten */
Object.assign(BH,{
 sapper(e,dt){ e.t-=dt; const d=dist(e,P)||1, sp=ED.sapper.spd, sr=G.sr!=null?G.sr:G.room; e.face=P.x<e.x?-1:1;
  if(e.st==='wind'){ e.vx=e.vy=0; if(e.t<=0){ const n=sr>=15?2:1; for(let k=0;k<n;k++){ const a=e.da+(n>1?(k-.5)*.5:0); G.rk.push({x:e.x+Math.cos(a)*14,y:e.y+4+Math.sin(a)*14,vx:Math.cos(a)*(sr>=14?240:210),vy:Math.sin(a)*(sr>=14?240:210),L:0,max:330,dmg:e.dmg*1.1,f:-1,rot:0}); } e.sq=1; e.st='move'; e.t=rand(2.2,2.9); sfx('dash',{vol:.25,rate:.7,min:.05}); } return; }
  const see=los(e.x,e.y,P.x,P.y,shotSolidT);
  if(!see||d>360){ const p=pathDir(e); e.vx=p.x*sp; e.vy=p.y*sp; }
  else { if(!e.side) e.side=Math.random()<.5?-1:1; if(e.hitWall) e.side*=-1; const ux=(P.x-e.x)/d, uy=(P.y-e.y)/d, k=d<190?-.9:d>290?.5:0; e.vx=(-uy*e.side*.55+ux*k)*sp; e.vy=(ux*e.side*.55+uy*k)*sp; }
  if(e.t<=0){ if(see&&d<420){ e.st='wind'; e.t=.6; e.da=Math.atan2(P.y-e.y,P.x-e.x); e.vx=e.vy=0; tone(300,.18,'triangle',.03,200); } else e.t=.4; } },
 mole(e,dt){ e.t-=dt; const sr=G.sr!=null?G.sr:G.room;
  switch(e.st){
   case 'up':{ const p=pathDir(e), sp=ED.mole.spd; e.vx=p.x*sp; e.vy=p.y*sp; if(Math.abs(e.vx)>5) e.face=e.vx<0?-1:1; if(e.t<=0){ e.st='dig'; e.t=.4; e.vx=e.vy=0; tone(140,.3,'sawtooth',.04,70); } break; }
   case 'dig':{ e.vx=e.vy=0; e.sink=clamp(1-e.t/.4,0,1); if(e.t<=0){ e.st='burr'; e.air=true; e.t=rand(1,1.35); burst(e.x,e.y+6,['#6a5040','#9a7a5a'],10,160,{k:'chunk',size:.8}); } break; }
   case 'burr':{ e.vx=e.vy=0; const dx=P.x-e.x, dy=P.y-e.y, dd=Math.hypot(dx,dy)||1; if(dd>14) moveCircle(e,dx/dd*158*dt,dy/dd*158*dt,moveSolid); if(Math.random()<dt*18) part({x:e.x+rand(-10,10),y:e.y+8,vx:rand(-40,40),vy:rand(-70,-20),r:rand(2,3.5),col:pick(['#6a5040','#8a6a50','#4a3a30']),life:.4,drag:2});
     if(e.t<=0||dd<16){ e.st='warn'; e.t=.7; G.mk.push({x:e.x,y:e.y,r:42,t:0,dur:.7,dmg:e.dmg,ring:sr>=12?8:6}); tone(200,.3,'sine',.05,500); } break; }
   case 'warn':{ e.vx=e.vy=0; if(e.t<=0){ e.st='pop'; e.t=.3; e.sink=1; burst(e.x,e.y,['#6a5040','#9a7a5a','#c9a070'],14,240,{k:'chunk'}); } break; }
   case 'pop':{ e.vx=e.vy=0; e.sink=clamp(e.t/.3,0,1); if(e.t<=0){ e.air=false; e.sink=0; e.st='up'; e.t=rand(1.6,2.2); } break; }
  } },
 orebrute(e,dt){ e.t-=dt; const half=e.hp<e.maxHp*.5;
  switch(e.st){
   case 'idle':{ const p=pathDir(e), sp=ED.orebrute.spd*(half?1.25:1); e.vx=p.x*sp; e.vy=p.y*sp; e.face=P.x<e.x?-1:1;
     if(e.t<=0){ e.vx=e.vy=0; if(!e.seq.length) e.seq=['boulder','stomp','shards','boulder','stomp'].sort(()=>Math.random()-.5); const a=e.seq.shift();
       if(a==='boulder'){ e.st='brace'; e.t=.8; e.da=Math.atan2(P.y-e.y,P.x-e.x); tone(150,.5,'sawtooth',.05,90); }
       if(a==='stomp'){ e.st='stompW'; e.t=.65; G.mk.push({x:e.x,y:e.y,r:100,t:0,dur:.65,dmg:0}); tone(120,.6,'sawtooth',.06,60); }
       if(a==='shards'){ e.st='fan'; e.k=half?3:2; e.t=.35; } } break; }
   case 'brace':{ e.vx=e.vy=0; if(e.t>.2) e.da=Math.atan2(P.y-e.y,P.x-e.x); if(e.t<=0){ for(const o of half?[-.3,.3]:[0]){ const a=e.da+o; G.rb.push({x:e.x+Math.cos(a)*30,y:e.y+Math.sin(a)*30,vx:Math.cos(a)*430,vy:Math.sin(a)*430,r:22,dmg:e.dmg,rot:0,n:half?12:10}); } e.sq=1; shake(.25); sfx('dash',{vol:.4,rate:.5}); e.st='cast'; e.t=.6; } break; }
   case 'stompW':{ e.vx=e.vy=0; if(e.t<=0){ if(dist(e,P)<100+P.hr) hurt(e.dmg); ringBullets(e.x,e.y,half?18:14,150,e.dmg*.6,rand(0,1)); ring(e.x,e.y,20,110,'#c9b8a0',.4,8); burst(e.x,e.y+14,['#8a7e74','#c9b8a0'],22,320,{k:'chunk'}); shake(.5); sfx('boom',{vol:.6,rate:.8});
       const n=half?8:5; for(let k=0;k<n;k++){ const f=freeNear(P.x+(k?rand(-150,150):P.vx*.4),P.y+(k?rand(-150,150):P.vy*.4)); G.mk.push({x:f.x,y:f.y,r:34,t:-k*.06,dur:.95,dmg:e.dmg*.8,rock:true}); } e.st='cast'; e.t=.7; } break; }
   case 'fan':{ e.vx=e.vy=0; if(e.t<=0){ const n=half?7:5, a0=Math.atan2(P.y-e.y,P.x-e.x); for(let k=0;k<n;k++){ bullet(e.x,e.y-14,a0+(k-(n-1)/2)*.2,170,e.dmg*.7,9); G.bl[G.bl.length-1].fire=true; } e.sq=1; tone(330,.1,'square',.03,180); if(--e.k>0) e.t=.4; else { e.st='cast'; e.t=.5; } } break; }
   case 'cast':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=half?.6:.9; } break; }
  } },
 boss11(e,dt){ e.t-=dt; if(e.inv>0) e.inv-=dt; const p2=e.p2;
  if(!e.air) trail(e,150);
  if(!e.air&&e.tr&&!P.dead) for(let k=14;k<e.tr.length;k+=12){ const q=e.tr[e.tr.length-1-k]; if(Math.hypot(P.x-q.x,P.y-q.y)<16+P.hr){ hurt(e.dmg*.55); break; } }
  if(!p2&&e.hp<e.maxHp*.5&&!e.air&&e.st==='idle'){ e.p2=true; e.st='cast'; e.t=1.1; banner(e.n||'Mahlgor','wühlt sich in Raserei!'); shake(.6); tone(60,1.2,'sawtooth',.1,35); for(const sd of [-1,1]){ const f=freeNear(RW/2+sd*RW*.32,RH*.6); const m=mkEnemy('mole',f.x,f.y,0); m.spawnT=.8; G.en.push(m); } return; }
  switch(e.st){
   case 'idle':{ const spd=ED.boss11.spd*(p2?1.2:1), dx=P.x-e.x, dy=P.y-e.y, d=Math.hypot(dx,dy)||1, w=Math.sin(G.time*3)*.7; e.vx=(dx/d-dy/d*w)*spd; e.vy=(dy/d+dx/d*w)*spd; if(d<90){ e.vx*=.3; e.vy*=.3; } e.ang=Math.atan2(e.vy,e.vx);
     if(e.t<=0){ e.vx=e.vy=0; if(!e.seq.length) e.seq=(p2?['burrow','spit','quake','burrow','carts','spit']:['burrow','spit','quake','burrow','carts']).sort(()=>Math.random()-.5); let q=e.seq.shift(); if(q==='carts'&&!G.trk.length) q='quake';
       if(q==='burrow'){ e.st='dig'; e.t=.55; e.k=p2?1:0; tone(110,.6,'sawtooth',.07,50); }
       if(q==='spit'){ e.st='spit'; e.k=3; e.t=.3; }
       if(q==='quake'){ e.st='cast'; e.t=1.3; const n=p2?10:7; for(let k=0;k<n;k++){ const f=freeNear(P.x+(k?rand(-160,160):P.vx*.4),P.y+(k?rand(-160,160):P.vy*.4)); G.mk.push({x:f.x,y:f.y,r:36,t:-k*.05,dur:1,dmg:e.dmg*.8,rock:true}); } ringBullets(e.x,e.y,12,130,e.dmg*.5,rand(0,1)); shake(.5); sfx('boom',{vol:.5,rate:.6}); }
       if(q==='carts'){ e.st='cast'; e.t=1; for(const t of G.trk) if(t.st==='wait'){ t.st='warn'; t.w=1; t.d=-t.d; } sfx('bell',{vol:.4,rate:1.4}); tone(90,.8,'sawtooth',.06,140); if(p2&&G.en.filter(o=>!o.dead&&o.type==='mole').length<3){ const f=freeNear(rand(60,RW-60),RH*.5); const m=mkEnemy('mole',f.x,f.y,0); m.spawnT=.8; G.en.push(m); } } } break; }
   case 'dig':{ e.vx=e.vy=0; e.sink=clamp(1-e.t/.55,0,1); if(e.t<=0){ e.st='burr'; e.air=true; e.t=1.05; e.tr=[]; burst(e.x,e.y+8,['#6a5040','#9a7a5a','#c9a070'],20,260,{k:'chunk'}); } break; }
   case 'burr':{ e.vx=e.vy=0; const dx=P.x-e.x, dy=P.y-e.y, dd=Math.hypot(dx,dy)||1; if(dd>20){ const s=Math.min(260,dd*3); e.x=clamp(e.x+dx/dd*s*dt,50,RW-50); e.y=clamp(e.y+dy/dd*s*dt,50,RH-50); }
     if(Math.random()<dt*30) part({x:e.x+rand(-20,20),y:e.y+10,vx:rand(-60,60),vy:rand(-90,-30),r:rand(2.5,4.5),col:pick(['#6a5040','#8a6a50','#4a3a30']),life:.45,drag:2});
     if(e.t<=0){ e.st='warn'; e.t=.8; G.mk.push({x:e.x,y:e.y,r:78,t:0,dur:.8,dmg:e.dmg,ring:p2?16:12}); tone(90,.8,'sine',.07,300); } break; }
   case 'warn':{ e.vx=e.vy=0; if(e.t<=0){ e.st='pop'; e.t=.4; e.sink=1; e.air=false; const f=freeNear(e.x,e.y); e.x=f.x; e.y=f.y; e.tr=[]; shake(.7); burst(e.x,e.y,['#6a5040','#9a7a5a','#ffb050'],30,380,{k:'chunk',size:1.4}); ring(e.x,e.y,20,130,'#c9a070',.45,9); sfx('boom',{vol:.7,rate:.7}); } break; }
   case 'pop':{ e.vx=e.vy=0; e.sink=clamp(e.t/.4,0,1); if(e.t<=0){ e.sink=0; if(e.k>0){ e.k--; e.st='dig'; e.t=.5; } else { e.st='idle'; e.t=p2?.75:1.05; } } break; }
   case 'spit':{ e.vx=e.vy=0; if(e.t<=0){ const n=p2?7:5, a0=Math.atan2(P.y-e.y,P.x-e.x); e.ang=a0; for(let k=0;k<n;k++){ bullet(e.x+Math.cos(a0)*30,e.y+Math.sin(a0)*30-10,a0+(k-(n-1)/2)*.2,165,e.dmg*.6,10); G.bl[G.bl.length-1].fire=true; } e.sq=1; tone(260,.15,'sawtooth',.05,120); if(--e.k>0) e.t=.45; else { e.st='cast'; e.t=.5; } } break; }
   case 'cast':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=p2?.75:1.05; } break; }
  } },
 vine(e,dt){ e.vx=e.vy=0; e.t-=dt; if(e.lash>0) e.lash-=dt; const d=dist(e,P), sr=G.sr!=null?G.sr:G.room;
  if(e.st==='wind'){ if(e.t<=0){ const a=e.da, dx=P.x-e.x, dy=P.y-e.y, al=dx*Math.cos(a)+dy*Math.sin(a), cr=Math.abs(-dx*Math.sin(a)+dy*Math.cos(a)); if(al>-10&&al<195&&cr<15+P.hr) hurt(e.dmg*1.1);
      e.lash=.3; e.st='idle'; e.t=1.3; e.sq=1; sfx('dash',{vol:.3,rate:.8,min:.05}); for(let k=1;k<=6;k++) burst(e.x+Math.cos(a)*k*32,e.y+Math.sin(a)*k*32,['#4a6a3a','#8a2a3a'],2,90,{size:.7}); } return; }
  if(d<175&&e.t<=0&&los(e.x,e.y,P.x,P.y,shotSolidT)){ e.st='wind'; e.t=.6; e.da=Math.atan2(P.y-e.y,P.x-e.x); tone(220,.2,'sawtooth',.03,330); return; }
  e.emit-=dt; if(e.emit<=0){ e.emit=3.1; ringBullets(e.x,e.y-8,sr>=8?10:8,125,e.dmg*.7,rand(0,1)); e.sq=1; tone(400,.08,'square',.02,200); } },
 hound(e,dt){ e.t-=dt; const sr=G.sr!=null?G.sr:G.room;
  if(e.st==='crouch'){ e.vx=e.vy=0; if(e.t<=0){ e.st='leap'; e.t=.42; e.lx=Math.cos(e.da)*620; e.ly=Math.sin(e.da)*620; sfx('dash',{vol:.3,rate:1.2,min:.05}); } return; }
  if(e.st==='leap'){ e.vx=e.lx; e.vy=e.ly; if(e.t<=0||(e.t<.36&&e.hitWall)){ e.st='rest'; e.t=.55; e.vx=e.vy=0; if(sr>=5){ const a0=Math.atan2(P.y-e.y,P.x-e.x); for(let k=-1;k<=1;k++) bullet(e.x,e.y-6,a0+k*.3,150,e.dmg*.6,6); } } return; }
  if(e.st==='rest'){ e.vx=e.vy=0; if(e.t<=0){ e.st='run'; e.t=rand(.4,.9); } return; }
  const p=pathDir(e); e.vx=p.x*ED.hound.spd; e.vy=p.y*ED.hound.spd; if(Math.abs(e.vx)>5) e.face=e.vx<0?-1:1;
  const d=dist(e,P); if(d<235&&e.t<=0&&los(e.x,e.y,P.x,P.y,moveSolid)&&G.en.filter(o=>o.type==='hound'&&o.st==='crouch').length<2){ e.st='crouch'; e.t=sr>=8?.45:.55; e.da=Math.atan2(P.y-e.y,P.x-e.x); e.vx=e.vy=0; tone(180,.25,'sawtooth',.03,320); } },
 stag(e,dt){ e.t-=dt; const half=e.hp<e.maxHp*.5;
  switch(e.st){
   case 'idle':{ const p=pathDir(e), sp=ED.stag.spd*(half?1.2:1); e.vx=p.x*sp; e.vy=p.y*sp; e.face=P.x<e.x?-1:1;
     if(e.t<=0){ e.vx=e.vy=0; if(!e.seq.length) e.seq=(half?['charge','antler','thorns','charge','call','antler']:['charge','antler','thorns','charge','antler']).sort(()=>Math.random()-.5); const a=e.seq.shift();
       if(a==='charge'){ e.st='brace'; e.t=half?.5:.6; e.k=half?2:1; /* v1.11.4 Dornhirsch gefährlicher (Lukas 10.12.) */ e.da=Math.atan2(P.y-e.y,P.x-e.x); tone(170,.5,'sawtooth',.05,90); }
       if(a==='antler'){ e.st='fan'; e.k=half?3:2; e.t=.35; }
       if(a==='thorns'){ e.st='cast'; e.t=1.2; const xs=[clamp(P.x,40,RW-40)]; for(let q=0;q<(half?3:2);q++){ let x=0; for(let tr=0;tr<12;tr++){ x=rand(40,RW-40); if(xs.every(o=>Math.abs(o-x)>90)) break; } xs.push(x); } for(const x of xs) G.ln.push({o:'v',x,w:52,t:0,dur:.8,dmg:e.dmg*.8}); tone(300,.5,'triangle',.05,140); }
       if(a==='call'){ e.st='cast'; e.t=.9; if(G.en.filter(o=>!o.dead&&o.type==='hound').length<3) for(const sd of [-1,1]){ const f=freeNear(RW/2+sd*RW*.35,RH*.75); const m=mkEnemy('hound',f.x,f.y,0); m.spawnT=.8; G.en.push(m); } sfx('bell',{vol:.4,rate:.6}); } } break; }
   case 'brace':{ e.vx=e.vy=0; if(e.t>.22) e.da=Math.atan2(P.y-e.y,P.x-e.x); e.face=Math.cos(e.da)<0?-1:1; if(e.t<=0){ e.st='charge'; e.t=1.2; sfx('dash',{vol:.5,rate:.6}); } break; }
   case 'charge':{ const s=half?800:720; e.vx=Math.cos(e.da)*s; e.vy=Math.sin(e.da)*s; if(Math.random()<.5) part({x:e.x,y:e.y+e.r*.6,vx:rand(-40,40),vy:-30,r:rand(3,5),R:1.5,col:'rgba(90,70,60,.5)',life:.4,k:'smoke',drag:2});
     if(e.hitWall||e.t<=0){ e.vx=e.vy=0; ringBullets(e.x,e.y,half?16:12,170,e.dmg*.55,rand(0,1)); shake(.5); sfx('boom',{vol:.55,rate:.8}); burst(e.x,e.y,['#4a6a3a','#8a2a3a','#c9b8a0'],18,300,{k:'chunk'});
       for(let k=0;k<3;k++){ const f=freeNear(P.x+(k?rand(-120,120):P.vx*.3),P.y+(k?rand(-120,120):P.vy*.3)); G.mk.push({x:f.x,y:f.y,r:32,t:-k*.08,dur:.9,dmg:e.dmg*.7}); }
       if(e.k>0){ e.k--; e.st='brace'; e.t=.45; e.da=Math.atan2(P.y-e.y,P.x-e.x); } else { e.st='stun'; e.t=.75; } } break; }
   case 'fan':{ e.vx=e.vy=0; if(e.t<=0){ const n=half?11:9, a0=Math.atan2(P.y-e.y,P.x-e.x)+(e.k%2?.09:0); for(let k=0;k<n;k++) bullet(e.x,e.y-16,a0+(k-(n-1)/2)*.18,190,e.dmg*.65,8); e.sq=1; tone(360,.1,'square',.03,200); if(--e.k>0) e.t=.42; else { e.st='cast'; e.t=.5; } } break; }
   case 'stun': case 'cast':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=half?.4:.6; } break; }
  } },
 boss12(e,dt){ e.t-=dt; if(e.inv>0) e.inv-=dt; e.fly=true; const p2=e.p2, D=e.dmg*.42, BX=e.x, BY=e.y-10;
  if(!p2&&e.hp<e.maxHp*.5){ e.p2=true; e.st='cast'; e.t=1.6; G.bl.length=0;  shake(.6); tone(70,1.3,'sawtooth',.1,40); G.fw={y:RH+T*1.2,t:1.4,dmgT:0,lim:RH-T*3.4,boss:true}; return; }
  const sh=(a,v,o)=>{ bullet(BX,BY,a,v,D,9); const b=G.bl[G.bl.length-1]; if(o) Object.assign(b,o); return b; };
  switch(e.st){
   case 'idle':{ const spd=ED.boss12.spd*(p2?1.2:1), tx=clamp(RW/2+Math.sin(G.time*.6)*RW*.22,80,RW-80), ty=RH*(p2?.22:.24), dx=tx-e.x, dy=ty-e.y, dd=Math.hypot(dx,dy)||1, m=Math.min(1,dd/40); e.vx=dx/dd*spd*m; e.vy=dy/dd*spd*m; e.face=P.x<e.x?-1:1;
     if(e.t<=0){ e.vx=e.vy=0; if(!e.seq.length) e.seq=(p2?['bloom','spiral','wheel','curtain','rose','seeds','wheel','rose']:['bloom','spiral','curtain','rose','seeds','vines']).sort(()=>Math.random()-.5); e.pq=e.seq.shift();
       e.st='wind'; e.t=.65; const col={bloom:'#ff8fc0',spiral:'#a8e070',wheel:'#d8a0ff',curtain:'#ffd27a',rose:'#ff6a9a',seeds:'#ffb070',vines:'#80c060'}[e.pq]; ring(e.x,e.y,10,70,col,.6,5); tone(420,.25,'triangle',.04,640); } break; }
   case 'wind':{ e.vx=e.vy=0; if(e.t>0) break; const q=e.pq; e.st='pat'; e.k=0; e.emit=0; e.sa=Math.atan2(P.y-BY,P.x-BX); e.dir=Math.random()<.5?-1:1;
     if(q==='vines'){ e.st='cast'; e.t=1.3; const n=p2?4:3, a0=e.sa; for(let j=0;j<n;j++){ const a=a0+(j-(n-1)/2)*.42; for(let k=1;k<=10;k++){ const x=e.x+Math.cos(a)*k*46, y=e.y+Math.sin(a)*k*46; if(x<8||y<8||x>RW-8||y>RH-8||moveSolid(Math.floor(x/T),Math.floor(y/T))) break; G.mk.push({x,y,r:26,t:-k*.07,dur:.6,dmg:e.dmg*.7,thorn:true}); } } tone(180,.6,'sawtooth',.05,90); }
     break; }
   case 'pat':{ e.vx=e.vy=0; e.emit-=dt; if(e.emit>0) break; const q=e.pq; let done=false;
     if(q==='bloom'){ /* Ringe mit Versatz: Lücke suchen */ const n=p2?20:16, off=e.sa+(e.k%2?Math.PI/n:0); for(let i=0;i<n;i++) sh(off+i*TAU/n,p2?112:100,{rose:1}); e.emit=p2?.5:.6; tone(520+e.k*40,.15,'triangle',.03,700); done=++e.k>=(p2?5:4); }
     else if(q==='spiral'){ /* Spiralarme */ const n=p2?4:3; for(let i=0;i<n;i++) sh(e.sa+i*TAU/n,125,{leaf:1}); e.sa+=.2*e.dir; e.emit=.1; if(e.k%3===0) tone(300,.06,'sine',.02,360); done=++e.k>=(p2?30:26); }
     else if(q==='wheel'){ /* Drehende Speichen, Richtung kippt in der Mitte */ for(let i=0;i<6;i++) sh(e.sa+i*TAU/6,135,{lila:1}); e.sa+=(e.k<16?.085:-.085)*e.dir; e.emit=.12; if(e.k===16){ ring(e.x,e.y,10,60,'#d8a0ff',.4,4); tone(260,.3,'sawtooth',.04,180); } done=++e.k>=32; }
     else if(q==='curtain'){ /* Dornenvorhang von oben mit Lücke */ const gw=2, sp=34, n=Math.ceil(RW/sp), y0=8; let gx=Math.floor(rand(1,n-gw-1)); if(e.k>0&&Math.abs(gx-e.gx)<2) gx=clamp(e.gx+(gx>e.gx?3:-3),1,n-gw-1); e.gx=gx;
       for(let i=0;i<n;i++){ if(i>=gx&&i<gx+gw+(p2?0:1)) continue; bullet(i*sp+sp/2,y0,Math.PI/2,p2?118:105,D,9); G.bl[G.bl.length-1].gold=1; } e.emit=p2?.85:1; tone(200,.2,'triangle',.04,150); done=++e.k>=(p2?5:4); }
     else if(q==='rose'){ /* Blütenblätter, die sich im Kreis drehen */ const pe=5, w=p2?6:5; for(let j=0;j<pe;j++) for(let i=0;i<w;i++){ const a=e.sa+j*TAU/pe+(i-(w-1)/2)*.075; sh(a,95+Math.abs(i-(w-1)/2)*-6+e.k*4,{rose:1,cv:.55*e.dir}); } e.emit=.55; e.dir*=-1; e.sa+=TAU/pe/2; tone(640,.2,'triangle',.04,420); done=++e.k>=(p2?4:3); }
     else if(q==='seeds'){ /* Gezielte Samen, platzen in kleine Ringe */ const n=p2?5:3; for(let i=0;i<n;i++){ const b=sh(e.sa+(i-(n-1)/2)*.38,130,{fire:true}); b.sp=p2?8:7; b.st=rand(.9,1.15); } e.emit=.7; e.sa=Math.atan2(P.y-BY,P.x-BX); tone(500,.3,'triangle',.05,250); done=++e.k>=2; }
     if(done){ e.st='cast'; e.t=p2?.75:.95; } break; }
   case 'cast':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=p2?.55:.8; } break; }
  } }
});

/* Zeichnen: Boden-Ebene (Gleise, Loren, Fässer, Tore) */
