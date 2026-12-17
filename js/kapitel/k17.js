'use strict';
// Kapitel 17 Welkwurzeln: Werte, Wurzelschläge (Bahnen), Welk-Fäule (Pfützen), Gegnerverhalten + Zeichnungen
/* Wurzelschläge: Bahnen werden erst als Warnband angezeigt und schlagen dann kurz zu. Welk-Fäule: Pfützen warnen mit Ring und liegen dann einige Sekunden. */
Object.assign(ED,{
 lasher:{hp:300,r:16,spd:0,dmg:19,gems:4,col:'#8a5a3a',heavy:true},
 rotter:{hp:300,r:17,spd:44,dmg:19,gems:4,col:'#6a5a4a'},
 ram:{hp:380,r:19,spd:50,dmg:22,gems:4,col:'#5a4a40',heavy:true},
 knorr:{hp:10200,r:36,spd:62,dmg:30,gems:50,col:'#6a4a34',heavy:true},
 boss17:{hp:800000,r:54,spd:0,dmg:28,gems:260,col:'#2a1a1e',heavy:true,boss:true}});
/* Gegnercodes W/F/K nur in K17 (cm im Kapitel-Eintrag), sonst überschreiben sie K11/K12/K15 */
Object.assign(ENN,{lasher:'Wurzelpeitscher',rotter:'Fäulnisbeule',ram:'Wurzelbock',knorr:'Grimmknorr',lane:'Wurzelschlag',rot:'Welk-Fäule'});
BSAY.boss17={i:'Der Welk erwartet dich schon, kleiner Spross.',p:'Die Wurzeln gehorchen mir!',w:'Er … ist … so viel … größer …',n:'Der Welk wächst weiter.'};
MTH.push({bpm:78, root:50, lead:'triangle', bass:'sawtooth', cut:1100, dens:.5, del:.45, ch:[[0,3,7],[-2,2,5],[-4,0,3],[-5,-1,2]], sc:[0,2,3,5,7,8,10], drum:'soft', bell:true, bch:[[0,3,7],[-2,1,5],[-4,-1,3],[-5,-2,2]]});
ISL.push({top:'#5a4034',tex:'#463028',rim:'#6a4a3a',cl:'#4a3430',cd:'#1e1412',st:'#6a5448',gl:'rgba(255,176,64,.42)'});
ANTE_C.push('#ffb040');
function initK17(R){ G.rl=[]; G.rp=[]; G.rpT=0; }
function rootLane(x,y,a,len,w,warn,dmg,src,o){ if(!G.rl) G.rl=[]; if(G.rl.length>40) G.rl.shift(); G.rl.push({x,y,a,len,w,warn,dmg,src:src||'lane',o,t:0,hit:false}); }
function rotPool(x,y,r,warn,life,src){ if(!G.rp) G.rp=[]; if(G.rp.length>14) G.rp.shift(); G.rp.push({x,y,r,warn,life,t:0,src:src||'rot',sd:Math.random()*9}); }
function lanePt(x,y,a,len,px,py){ return segD(px,py,x,y,x+Math.cos(a)*len,y+Math.sin(a)*len); }
function updK17(dt){ if(!(C.root||C.titan)||!G.rl) return; const fight=G.phase==='fight';
  for(let i=G.rl.length-1;i>=0;i--){ const l=G.rl[i]; l.t+=dt;
    if(!fight){ G.rl.splice(i,1); continue; }
    if(l.o){ const own=G.en.find(e=>e.id===l.o); if((!own||own.dead)&&l.t<l.warn){ G.rl.splice(i,1); continue; } }
    if(l.t>=l.warn&&!l.fx){ l.fx=true; shake(.1,.3); sfx('shatter',{vol:.3,rate:.6,min:.05}); for(let k=0;k<6;k++){ const q=Math.random()*l.len; burst(l.x+Math.cos(l.a)*q,l.y+Math.sin(l.a)*q,['#ffb040','#6a4630','#2a1a16'],3,150,{size:1.1}); } }
    if(l.t>=l.warn&&l.t<l.warn+.3&&!l.hit&&!P.dead&&lanePt(l.x,l.y,l.a,l.len,P.x,P.y+4)<l.w/2+P.hr*.5){ l.hit=true; HSRC=l.src; hurt(l.dmg); }
    if(l.t>l.warn+.5) G.rl.splice(i,1); }
  for(let i=G.rp.length-1;i>=0;i--){ const z=G.rp[i]; z.t+=dt; if(!fight||z.t>z.warn+z.life){ G.rp.splice(i,1); continue; } }
  if(fight&&!P.dead){ let inn=false; for(const z of G.rp) if(z.t>z.warn&&Math.hypot(P.x-z.x,(P.y+4-z.y)/.62)<z.r-3){ inn=true; HSRC=z.src; break; }
    if(inn){ G.rpT-=dt; if(G.rpT<=0){ G.rpT=.5; HSRC='rot'; hurt(5*cdm()); } if(Math.random()<dt*8) part({x:P.x+rand(-10,10),y:P.y+rand(-6,8),vx:rand(-15,15),vy:rand(-30,-10),r:rand(2,3.5),col:'rgba(255,170,60,.8)',life:.5}); } else G.rpT=Math.min(G.rpT,.15); } }
const K17INIT={
 lasher:e=>{ e.st='idle'; e.t=rand(1.2,2.4); e.cyc=0; e.ld=0; },
 rotter:e=>{ e.st='move'; e.t=rand(1.5,2.6); e.ld=0; },
 ram:e=>{ e.st='move'; e.t=rand(1,2); e.ld=0; },
 knorr:e=>{ e.ld=0; e.k=0; },
 boss17:e=>{ e.ld=0; e.x=RW/2; e.y=T*3; e.sa=0; e.dir=1; }
};
const sr17=()=>G.sr!=null?G.sr:G.room;
function vLanes(xs,warn,dmg,src,o,w){ for(const x of xs) rootLane(x,8,Math.PI/2,RH-16,w||34,warn,dmg,src,o); }
function hLanes(ys,warn,dmg,src,o,w){ for(const y of ys) rootLane(8,y,0,RW-16,w||34,warn,dmg,src,o); }
function mk17(e,x,y,r,dur,dmg,k,rot,src){ const f=freeNear(clamp(x,24,RW-24),clamp(y,T*1.2,RH-24)); G.mk.push({src,x:f.x,y:f.y,r,t:-k,dur,dmg,rot,sh:{x:e.x,y:e.y-20},shc:'#ffb040'}); }
Object.assign(BH,{
  lasher(e,dt){ e.t-=dt; e.vx=e.vy=0; const sr=sr17(); e.face=P.x<e.x?-1:1;
    if(e.st==='cast'){ if(e.t<=0){ e.st='idle'; e.t=(sr>=12?2.1:2.6)+rand(0,.5); } return; }
    if(e.t<=0){ if(dist(e,P)>560){ e.t=.5; return; } const a=Math.atan2(P.y+P.vy*.35-e.y,P.x+P.vx*.35-e.x), warn=sr>=12?.9:1.05, k=e.cyc++%3, d=e.dmg*.8;
      if(k===0) rootLane(e.x,e.y,a,520,30,warn,d,'lane',e.id);
      else if(k===1){ for(let q=0;q<4;q++) rootLane(e.x,e.y,a+q*Math.PI/2,520,28,warn+.1,d,'lane',e.id); }
      else { for(const o of [-.34,0,.34]) rootLane(e.x,e.y,a+o,520,28,warn,d,'lane',e.id); }
      e.st='cast'; e.t=warn+.35; e.sq=1; tone(150,.5,'sawtooth',.04,90); } },
  rotter(e,dt){ e.t-=dt; const sr=sr17(), d=dist(e,P)||1;
    if(e.st==='lob'){ e.vx=e.vy=0; if(e.t<=0){ const l=Math.hypot(P.vx,P.vy)||1, n=sr>=10?2:1;
        for(let k=0;k<n;k++){ const q=freeNear(clamp(P.x+P.vx*.9*(k?.4:1)+(k?-P.vy/l*70:0),24,RW-24),clamp(P.y+P.vy*.9*(k?.4:1)+(k?P.vx/l*70:0),T*1.5,RH-24)); rotPool(q.x,q.y,46,1,5.5,'rot'); }
        e.sq=1; sfx('dash',{vol:.25,rate:.6,min:.05}); e.st='move'; e.t=(sr>=12?2.6:3.1)+rand(0,.6); } return; }
    const want=d<150?-1:d>250?1:0, p=pathDir(e); e.vx=p.x*ED.rotter.spd*want; e.vy=p.y*ED.rotter.spd*want; e.face=P.x<e.x?-1:1;
    if(e.t<=0){ if(d<420){ e.st='lob'; e.t=.7; tone(240,.3,'sine',.03,150); } else e.t=.5; } },
  ram(e,dt){ e.t-=dt; const sr=sr17(), d=dist(e,P)||1;
    if(e.st==='aim'){ e.vx=e.vy=0; if(e.t>.28) e.da=Math.atan2(P.y-e.y,P.x-e.x); if(e.t<=0){ e.st='dash'; e.t=1.05; e.hp2=false; e.vx=Math.cos(e.da)*(sr>=12?500:460); e.vy=Math.sin(e.da)*(sr>=12?500:460); sfx('dash',{vol:.3,rate:.7,min:.05}); } return; }
    if(e.st==='dash'){ if(!e.hp2&&Math.hypot(P.x-e.x,P.y-e.y)<e.r+P.hr*.8){ e.hp2=true; HSRC='ram'; hurt(e.dmg); }
      if(e.hitWall||e.t<=0){ const w=e.hitWall; e.vx=e.vy=0; if(w){ shake(.25,.4); sfx('boom',{vol:.35,rate:.8,min:.05}); ringBullets(e.x,e.y,sr>=10?10:8,125,e.dmg*.45,rand(0,1)); e.st='stun'; e.t=1.2; burst(e.x,e.y,['#6a4630','#ffb040','#2a1a16'],12,220); } else { e.st='rest'; e.t=.6; } } return; }
    if(e.st==='stun'||e.st==='rest'){ e.vx*=.8; e.vy*=.8; if(e.t<=0){ e.st='move'; e.t=rand(1.3,2.2); } return; }
    const p=pathDir(e), sp=ED.ram.spd; e.vx=p.x*sp; e.vy=p.y*sp; e.face=P.x<e.x?-1:1;
    if(e.t<=0){ if(d<360&&d>120&&los(e.x,e.y,P.x,P.y,moveSolid)){ e.st='aim'; e.t=sr>=12?.7:.85; e.da=Math.atan2(P.y-e.y,P.x-e.x); tone(190,.5,'sawtooth',.04,330); } else e.t=.4; } },
  knorr(e,dt){ e.t-=dt; const half=e.hp<e.maxHp*.5;
    if(e.st==='idle'){ const d=dist(e,P), p=pathDir(e), sp=ED.knorr.spd*(half?1.2:1); if(d>180){ e.vx=p.x*sp; e.vy=p.y*sp; } else { e.vx*=.9; e.vy*=.9; } e.face=P.x<e.x?-1:1;
      if(e.t<=0){ e.vx=e.vy=0; if(!e.seq.length) e.seq=['lanes','pools','slam','lanes','pools'].concat(half?['sweep','slam','lanes']:['slam']).sort(()=>Math.random()-.5); const a=e.seq.shift(), d9=e.dmg;
        if(a==='lanes'){ const off=rand(-40,40), px=P.x+P.vx*.7; vLanes([px+off,px+off-125,px+off+125],1.1,d9*.7,'lane',e.id); if(half) hLanes([clamp(P.y+P.vy*.7,60,RH-60)],1.6,d9*.7,'lane',e.id); e.st='cast'; e.t=1.7; tone(110,.6,'sawtooth',.05,70); }
        if(a==='pools'){ const n=half?5:4; for(let k=0;k<n;k++){ const g=rand(0,TAU), rr=k?rand(70,150):0, f=freeNear(clamp(P.x+P.vx*.8*(k?0:1)+Math.cos(g)*rr,30,RW-30),clamp(P.y+P.vy*.8*(k?0:1)+Math.sin(g)*rr,T*1.5,RH-30)); rotPool(f.x,f.y,48,1+k*.12,6,'rot'); } e.st='cast'; e.t=1.5; tone(260,.5,'sine',.04,150); }
        if(a==='slam'){ const f=freeNear(clamp(P.x+P.vx*.7,40,RW-40),clamp(P.y+P.vy*.7,T*2,RH-40)); G.mk.push({src:'knorr',x:f.x,y:f.y,r:76,t:0,dur:1,dmg:d9,ring:12,rot:56,sh:{x:e.x,y:e.y-20},shc:'#ffb040'}); for(let q=0;q<2;q++) rootLane(f.x,f.y,q*Math.PI/2,420,30,1.5,d9*.6,'lane',e.id), rootLane(f.x,f.y,q*Math.PI/2+Math.PI,420,30,1.5,d9*.6,'lane',e.id); e.st='cast'; e.t=1.9; tone(90,.7,'sine',.06,60); }
        if(a==='sweep'){ const a0=Math.atan2(P.y-e.y,P.x-e.x), dr=Math.random()<.5?1:-1; for(let k=0;k<7;k++) rootLane(e.x,e.y,a0+dr*(k*.3-.9),520,28,.8+k*.14,d9*.6,'lane',e.id); e.st='cast'; e.t=2.1; tone(130,.8,'sawtooth',.05,80); } } }
    else { e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=half?.7:1; } } },
  boss17(e,dt){ const ph=e.ph||0; e.t-=dt; if(e.inv>0) e.inv-=dt; e.vx=e.vy=0; e.x+=(clamp(P.x,100,RW-100)-e.x)*Math.min(1,dt*.5); e.y=T*3; e.face=P.x<e.x?-1:1;
    if(e.tfx>0) e.tfx-=dt; if(ph!==(e.vph||0)){ e.vph=ph; e.tfx=1.4; burst(e.x,e.y,['#ffb040','#fff','#6a2a4a'],26,340,{size:1.3}); shake(.4); sfx('bell',{vol:.6,rate:.5}); for(let k=0;k<3;k++) rotPool(rand(70,RW-70),rand(T*5,RH-90),48,1.2+k*.2,5,'rot'); }
    const dm=e.dmg;
    switch(e.st){
      case 'idle':{ if(e.t<=0){ if(e.lph!==ph){ e.lph=ph; e.seq=[]; } if(!e.seq.length) e.seq=(ph>=3?['comb','sweep','rain','spiral','grid','finale']:ph>=2?['comb','sweep','rain','spiral','call','grid']:ph>=1?['comb','pools','rain','spiral','sweep']:['comb','pools','rain','spiral']).sort(()=>Math.random()-.5);
          const q=e.seq.shift();
          if(q==='comb'){ const g=(Math.random()*4)|0, off=rand(-14,14), xs=[]; for(let k=0;k<5;k++) if(k!==g) xs.push(40+off+k*90); vLanes(xs,1.15,dm*.7,'lane',e.id); e.st='cast'; e.t=1.7; tone(110,.6,'sawtooth',.05,70); }
          if(q==='grid'){ const g=(Math.random()*4)|0, h=(Math.random()*4)|0, xs=[], ys=[]; for(let k=0;k<5;k++) if(k!==g) xs.push(40+k*90); for(let k=0;k<5;k++) if(k!==h) ys.push(200+k*95); vLanes(xs,1.15,dm*.65,'lane',e.id); hLanes(ys,1.6,dm*.65,'lane',e.id); e.st='cast'; e.t=2.1; tone(100,.8,'sawtooth',.05,60); }
          if(q==='pools'){ const n=ph>=2?6:5; for(let k=0;k<n;k++){ const g=rand(0,TAU), rr=k?rand(70,160):0; const f=freeNear(clamp(P.x+P.vx*.9*(k?0:1)+Math.cos(g)*rr,30,RW-30),clamp(P.y+P.vy*.9*(k?0:1)+Math.sin(g)*rr,T*4,RH-30)); rotPool(f.x,f.y,48,1+k*.1,6,'rot'); } e.st='cast'; e.t=1.4; tone(260,.5,'sine',.04,150); }
          if(q==='rain'){ const n=ph>=2?8:6; for(let k=0;k<n;k++){ const g=rand(0,TAU), rr=k===0?0:rand(60,170); mk17(e,(k===0?P.x+P.vx*.9:P.x)+Math.cos(g)*rr,(k===0?P.y+P.vy*.9:P.y)+Math.sin(g)*rr,44,1.05,dm*.8,k*.11,50,'boss17'); } e.st='cast'; e.t=1.2+n*.11; tone(200,.6,'sine',.05,120); }
          if(q==='spiral'){ e.st='spiral'; e.t=ph>=2?3.4:2.8; e.emit=0; e.sa=rand(0,TAU); e.dir=-e.dir||1; tone(140,.8,'sawtooth',.04,90); }
          if(q==='sweep'){ const a0=Math.PI*.1, dr=Math.random()<.5?1:-1; for(let k=0;k<7;k++){ const kk=dr>0?k:6-k; rootLane(e.x,e.y+20,a0+kk*Math.PI*.13,900,30,.8+k*.15,dm*.55,'lane',e.id); } e.st='cast'; e.t=2.0; tone(130,.8,'sawtooth',.05,80); }
          if(q==='call'){ e.st='cast'; e.t=1; if(G.en.filter(o=>!o.dead&&!o.boss).length<5) for(const sd of [-1,1]){ const f=freeNear(RW/2+sd*RW*.33,RH*.5); const m=mkEnemy('rotter',f.x,f.y,0); m.hp=m.maxHp=m.hp*.4; m.spawnT=.7; G.en.push(m); } tone(300,.4,'triangle',.05,500); }
          if(q==='finale'){ e.st='finale'; e.t=5.5; e.emit=0; e.k=0; e.sa=rand(0,TAU); tone(70,1.2,'sawtooth',.06,40); }
        } break; }
      case 'spiral':{ e.emit-=dt; if(e.emit<=0){ e.emit=.1; const ar=ph>=1?3:2; for(let k=0;k<ar;k++) bullet(e.x,e.y+10,e.sa+k*TAU/ar,155,dm*.45,7); e.sa+=.23*e.dir; } if(e.t<=0){ e.st='cast'; e.t=.6; } break; }
      case 'finale':{ e.emit-=dt; if(e.emit<=0){ e.emit=.13; for(let k=0;k<3;k++) bullet(e.x,e.y+10,e.sa+k*TAU/3,145,dm*.4,7); e.sa+=.2; e.k+=.13; if(e.k>1.25){ e.k=0; const g=(Math.random()*4)|0, xs=[]; for(let k=0;k<5;k++) if(k!==g) xs.push(40+k*90); vLanes(xs,1,dm*.6,'lane',e.id); for(let q=0;q<2;q++) mk17(e,P.x+(q?rand(-120,120):P.vx*.8),P.y+(q?rand(-120,120):P.vy*.8),42,1,dm*.75,q*.12,48,'boss17'); } } if(e.t<=0){ e.st='cast'; e.t=1; } break; }
      default:{ if(e.t<=0){ e.st='idle'; e.t=ph>=2?.3:.45; } }
    } }
});
/* ---------- Zeichnen ---------- */
function drawK17G(){ if(!(C.root||C.titan)||!G.rl) return; const t=G.time;
  for(const z of G.rp){ const w=z.t<z.warn, p=w?z.t/z.warn:1, fade=z.t>z.warn+z.life-.8?Math.max(0,(z.warn+z.life-z.t)/.8):1;
    cx.save(); cx.translate(z.x,z.y); cx.scale(1,.62);
    if(w){ cx.strokeStyle='rgba(255,170,60,'+(.35+.4*p)+')'; cx.lineWidth=3; cx.setLineDash([8,6]); cx.lineDashOffset=-t*30; cx.beginPath(); cx.arc(0,0,z.r*(.5+.5*p),0,TAU); cx.stroke(); cx.setLineDash([]); cx.fillStyle='rgba(40,20,20,'+(.18*p)+')'; cx.beginPath(); cx.arc(0,0,z.r*p,0,TAU); cx.fill(); }
    else { cx.globalAlpha=fade; cx.fillStyle='rgba(22,12,16,.85)'; cx.beginPath(); cx.arc(0,0,z.r,0,TAU); cx.fill(); cx.strokeStyle='rgba(255,170,60,.8)'; cx.lineWidth=3; cx.stroke();
      cx.strokeStyle='rgba(255,120,30,.45)'; cx.lineWidth=1.6; for(let k=0;k<5;k++){ const a=z.sd+k*1.26; cx.beginPath(); cx.moveTo(Math.cos(a)*z.r*.2,Math.sin(a)*z.r*.2); cx.lineTo(Math.cos(a+.3)*z.r*.85,Math.sin(a+.3)*z.r*.85); cx.stroke(); }
      cx.fillStyle='rgba(255,190,80,.7)'; for(let k=0;k<3;k++){ const a=z.sd+k*2.1+t*.8, q=(t*.7+k*.33)%1; cx.beginPath(); cx.arc(Math.cos(a)*z.r*.5,Math.sin(a)*z.r*.5,2+q*3,0,TAU); cx.globalAlpha=fade*(1-q); cx.fill(); } }
    cx.restore(); }
  for(const l of G.rl){ cx.save(); cx.translate(l.x,l.y); cx.rotate(l.a);
    if(l.t<l.warn) warnBand(l.len,l.w,l.t/l.warn);
    else { const p=Math.min(1,(l.t-l.warn)/.5), a=1-p*.8; cx.globalAlpha=a; cx.fillStyle='#2a1a16'; cx.fillRect(0,-l.w/2,l.len,l.w); cx.fillStyle='#6a4630'; cx.fillRect(0,-l.w/2+3,l.len,l.w-6);
      cx.fillStyle='#ffb040'; cx.fillRect(0,-2,l.len,4); cx.fillStyle='#2a1a16'; for(let q=0;q<l.len;q+=26){ cx.beginPath(); cx.moveTo(q,-l.w/2); cx.lineTo(q+8,-l.w/2-9*(1-p*.5)); cx.lineTo(q+16,-l.w/2); cx.moveTo(q+10,l.w/2); cx.lineTo(q+18,l.w/2+9*(1-p*.5)); cx.lineTo(q+26,l.w/2); cx.fill(); } }
    cx.restore(); }
  for(const e of G.en){ if(e.dead||e.type!=='ram'||e.st!=='aim') continue; const p=1-Math.max(0,e.t)/.85; cx.save(); cx.translate(e.x,e.y); cx.rotate(e.da); warnBand(rayLen(e.x,e.y,e.da,420),e.r*1.6,p); cx.restore(); } }
function drawK17O(){ if(!C.root) return; }
function eyes17(e,x,y,dx,r,c){ ell(x-dx,y,r,r*1.2,'#140c0c',0); ell(x+dx,y,r,r*1.2,'#140c0c',0); ell(x-dx,y,r*.5,r*.6,c,0); ell(x+dx,y,r*.5,r*.6,c,0); }
Object.assign(DR,{
  lasher(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, cast=e.st==='cast', up=cast?1:0, s=1+e.sq*.15;
    cx.fillStyle='rgba(0,0,0,.28)'; cx.beginPath(); cx.ellipse(0,r*.8,r*1.2,r*.3,0,0,TAU); cx.fill(); cx.scale(s,2-s);
    cx.lineCap='round'; for(let k=-2;k<=2;k++){ const w=Math.sin(t*2+k)*r*.12; cx.strokeStyle=OUT; cx.lineWidth=7; cx.beginPath(); cx.moveTo(k*r*.4,r*.75); cx.quadraticCurveTo(k*r*.7+w,r*.3,k*r*.55,r*.05); cx.stroke(); cx.strokeStyle=F('#6a4630'); cx.lineWidth=3.6; cx.stroke(); }
    ell(0,r*.55,r*.8,r*.4,F('#4a3226'),2.6);
    cx.beginPath(); cx.moveTo(-r*.45,r*.3); cx.bezierCurveTo(-r*.5,-r*.9-up*r*.5,r*.5,-r*.9-up*r*.5,r*.45,r*.3); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ for(const sd of [-1,1]){ cx.fillStyle='#2a1a16'; cx.beginPath(); cx.moveTo(sd*r*.4,-r*.3); cx.lineTo(sd*r*.75,-r*.55-up*r*.2); cx.lineTo(sd*r*.5,-r*.1); cx.fill(); } eyes17(e,0,-r*.1,r*.2,r*.1,cast?'#ff5a2a':'#ffb040'); if(cast){ cx.fillStyle='rgba(255,170,60,'+(.25+.2*Math.sin(t*30))+')'; cx.beginPath(); cx.arc(0,-r*.1,r*.9,0,TAU); cx.fill(); } } },
  rotter(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, lob=e.st==='lob', sw=lob?1-Math.max(0,e.t)/.7:0, s=1+e.sq*.12+sw*.15;
    cx.fillStyle='rgba(0,0,0,.28)'; cx.beginPath(); cx.ellipse(0,r*.85,r*1.1,r*.28,0,0,TAU); cx.fill(); cx.translate(0,-Math.abs(Math.sin(t*5))*r*.1); cx.scale(s,(2-s)*(1+sw*.1));
    ell(0,r*.1,r*1.05,r*.95,F(col),3);
    if(!fl){ cx.fillStyle='rgba(30,16,12,.5)'; for(let k=0;k<6;k++){ const a=k*1.1+e.id; ell(Math.cos(a)*r*.55,Math.sin(a)*r*.5,r*.18,r*.15,'rgba(30,16,12,.5)',0); }
      for(let k=0;k<4;k++){ const a=k*1.7+e.id*.3, px=Math.cos(a)*r*.7, py=Math.sin(a)*r*.6-r*.1; ell(px,py,r*.14,r*.14,lob?'#ffb040':'#9a8a4a',1.6); }
      ell(-r*.3,-r*.1,r*.13,r*.17,'#140c0c',0); ell(r*.3,-r*.1,r*.13,r*.17,'#140c0c',0); ell(-r*.3,-r*.1,r*.05,r*.07,'#ffb040',0); ell(r*.3,-r*.1,r*.05,r*.07,'#ffb040',0);
      cx.fillStyle='#140c0c'; cx.beginPath(); cx.ellipse(0,r*.35,r*.22,lob?r*.2:r*.08,0,0,TAU); cx.fill(); if(lob){ cx.fillStyle='rgba(255,170,60,'+(.4+.3*Math.sin(t*30))+')'; cx.beginPath(); cx.arc(0,r*.35,r*.35*sw+2,0,TAU); cx.fill(); }
      cx.fillStyle='rgba(255,170,60,.6)'; const dy=(t*20)%(r*.9); cx.beginPath(); cx.arc(-r*.55,r*.7+dy*.2,2,0,TAU); cx.arc(r*.6,r*.6+dy*.2,2,0,TAU); cx.fill(); } },
  ram(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, mv=Math.hypot(e.vx,e.vy)>15, am=e.st==='aim', dash=e.st==='dash', st=e.st==='stun', s=1+e.sq*.12;
    cx.fillStyle='rgba(0,0,0,.28)'; cx.beginPath(); cx.ellipse(0,r*.85,r*1.2,r*.28,0,0,TAU); cx.fill(); cx.scale((e.face||1)*s,2-s); cx.translate(am?Math.sin(t*50)*1.5:0,dash?-r*.05:0);
    cx.strokeStyle=OUT; cx.lineWidth=4; cx.lineCap='round'; for(const sd of [-1,1]) for(const o of [-.5,.5]){ const a=mv||dash?Math.sin(t*(dash?30:14)+sd+o*3)*.4:0; cx.beginPath(); cx.moveTo(o*r*.9,r*.3); cx.lineTo(o*r*.9+a*r*.3,r*.9); cx.stroke(); break; }
    rrect(cx,-r*1.1,-r*.55,r*2.1,r*1.1,r*.4); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='rgba(20,12,10,.6)'; cx.lineWidth=1.6; for(let k=-3;k<=2;k++){ cx.beginPath(); cx.moveTo(k*r*.3,-r*.5); cx.quadraticCurveTo(k*r*.3+r*.1,0,k*r*.3,r*.5); cx.stroke(); }
      for(const sd of [0,1]){ cx.fillStyle='#8a6a4a'; cx.beginPath(); cx.moveTo(r*.7+sd*r*.2,-r*.45); cx.quadraticCurveTo(r*1.2+sd*r*.3,-r*1.2-sd*r*.2,r*1.55+sd*r*.2,-r*.75-sd*r*.3); cx.quadraticCurveTo(r*1.15,-r*.7,r*.9,-r*.35); cx.fill(); cx.lineWidth=2; cx.strokeStyle=OUT; cx.stroke(); }
      ell(r*.62,-r*.12,r*.1,r*.12,am||dash?'#ff4a2a':'#ffb040',0); if(st){ cx.fillStyle='#ffe066'; for(let k=0;k<3;k++){ const a=t*5+k*2.1; cx.beginPath(); cx.arc(Math.cos(a)*r*.7,-r*.9+Math.sin(a)*r*.2,3,0,TAU); cx.fill(); } } } },
  knorr(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, s=1+e.sq*.08, cast=e.st==='cast', half=e.hp<e.maxHp*.5;
    cx.fillStyle='rgba(0,0,0,.3)'; cx.beginPath(); cx.ellipse(0,r*.95,r*1.3,r*.3,0,0,TAU); cx.fill(); cx.scale((e.face||1)*s,2-s);
    cx.lineCap='round'; for(const sd of [-1,1]){ const up=cast?-r*.9:0, w=Math.sin(t*2+sd)*r*.08; cx.strokeStyle=OUT; cx.lineWidth=r*.34; cx.beginPath(); cx.moveTo(sd*r*.55,-r*.1); cx.quadraticCurveTo(sd*r*1.3,-r*.1+up*.5+w,sd*r*1.2,r*.55+up); cx.stroke(); cx.strokeStyle=F(half?'#8a4a32':'#5a3c2a'); cx.lineWidth=r*.24; cx.stroke(); }
    rrect(cx,-r*.7,-r*.8,r*1.4,r*1.75,r*.35); cx.fillStyle=F(half?'#8a4a32':col); cx.fill(); cx.lineWidth=3.4; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='rgba(30,16,12,.6)'; cx.lineWidth=2; for(let k=-2;k<=2;k++){ cx.beginPath(); cx.moveTo(k*r*.26,r*.9); cx.quadraticCurveTo(k*r*.3+r*.1,r*.1,k*r*.22,-r*.7); cx.stroke(); }
      cx.fillStyle='#140c0c'; cx.beginPath(); cx.ellipse(0,-r*.25,r*.45,r*.3,0,0,TAU); cx.fill(); eyes17(e,0,-r*.3,r*.2,r*.1,cast?'#ff5a2a':'#ffb040'); cx.fillStyle='#140c0c'; cx.beginPath(); cx.ellipse(0,r*.1,r*.18,cast?r*.14:r*.05,0,0,TAU); cx.fill();
      for(const sd of [-1,1]) for(let k=0;k<3;k++){ cx.strokeStyle='#3a2a1e'; cx.lineWidth=3; cx.beginPath(); cx.moveTo(sd*r*.4,-r*.75); cx.quadraticCurveTo(sd*(r*.7+k*r*.2),-r*(1.05+k*.2),sd*(r*.9+k*r*.3),-r*(1.1+k*.35)+Math.sin(t*2+k)*3); cx.stroke(); } } },
  boss17(e,col,fl){ const r=e.r, t=G.time, F=c=>fl?'#fff':c, s=1+e.sq*.06, ph=e.ph||0, cast=e.st!=='idle', glow=ph>=2?'#ff6a4a':'#ffb040';
    cx.fillStyle='rgba(0,0,0,.32)'; cx.beginPath(); cx.ellipse(0,r*1.05,r*1.4,r*.3,0,0,TAU); cx.fill();
    if(!fl){ const g=cx.createRadialGradient(0,-r*.4,r*.3,0,-r*.4,r*2.5); g.addColorStop(0,ph>=2?'rgba(255,90,60,.3)':'rgba(255,176,64,.26)'); g.addColorStop(1,'rgba(0,0,0,0)'); cx.fillStyle=g; cx.beginPath(); cx.arc(0,-r*.4,r*2.5,0,TAU); cx.fill(); }
    cx.scale(s,2-s); cx.lineCap='round';
    for(let k=0;k<8;k++){ const a=Math.PI*(.05+k*.127), w=Math.sin(t*1.6+k)*.12; cx.strokeStyle=OUT; cx.lineWidth=r*.2; cx.beginPath(); cx.moveTo(Math.cos(a)*r*.4,r*.6); cx.quadraticCurveTo(Math.cos(a+w)*r*1.2,r*1.0,Math.cos(a)*r*1.5,r*1.05+Math.sin(a)*r*.1); cx.stroke(); cx.strokeStyle=F('#4a3024'); cx.lineWidth=r*.12; cx.stroke(); }
    for(const sd of [-1,1]){ const up=cast?-r*.7:0, w=Math.sin(t*2+sd)*r*.1; cx.strokeStyle=OUT; cx.lineWidth=r*.3; cx.beginPath(); cx.moveTo(sd*r*.5,-r*.2); cx.quadraticCurveTo(sd*r*1.5,-r*.3+up*.4+w,sd*r*1.45,r*.5+up); cx.stroke(); cx.strokeStyle=F('#5a3c2a'); cx.lineWidth=r*.2; cx.stroke(); }
    rrect(cx,-r*.55,-r*.5,r*1.1,r*1.45,r*.3); cx.fillStyle=F('#3a2620'); cx.fill(); cx.lineWidth=3.4; cx.strokeStyle=OUT; cx.stroke();
    if(!fl){ cx.strokeStyle='rgba(255,176,64,.5)'; cx.lineWidth=2; for(let k=0;k<5;k++){ cx.beginPath(); cx.moveTo(-r*.4+k*r*.2,r*.85); cx.quadraticCurveTo(-r*.3+k*r*.2+Math.sin(t*2+k)*4,r*.2,-r*.35+k*r*.2,-r*.35); cx.stroke(); } }
    ell(0,-r*.85,r*.62,r*.7,F('#5a3c2a'),3.4);
    if(!fl){ cx.fillStyle='#140c0c'; cx.beginPath(); cx.ellipse(0,-r*.8,r*.42,r*.5,0,0,TAU); cx.fill(); eyes17(e,0,-r*.9,r*.2,r*.12,glow); cx.fillStyle='#140c0c'; cx.beginPath(); cx.ellipse(0,-r*.55,r*.16,cast?r*.14:r*.05,0,0,TAU); cx.fill();
      for(let k=0;k<7;k++){ const a=-Math.PI*(.12+k*.126), L=r*(1.05+((k*5)%4)*.2); cx.strokeStyle=OUT; cx.lineWidth=r*.1; cx.beginPath(); cx.moveTo(Math.cos(a)*r*.5,-r*.95+Math.sin(a)*r*.3); cx.quadraticCurveTo(Math.cos(a)*r*.9,-r*.95+Math.sin(a)*r*1.0,Math.cos(a)*L*1.05+Math.sin(t*2+k)*3,-r*.95+Math.sin(a)*L*1.25); cx.stroke(); cx.strokeStyle='#4a3024'; cx.lineWidth=r*.05; cx.stroke(); }
      cx.fillStyle=glow; cx.globalAlpha=.8; for(let k=0;k<5;k++){ const a=t*.9+k*1.3; cx.beginPath(); cx.arc(Math.cos(a)*r*.8,-r*.2+Math.sin(a)*r*.5,3,0,TAU); cx.fill(); } cx.globalAlpha=1;
      if(e.tfx>0){ cx.strokeStyle='rgba(255,255,255,'+(e.tfx/1.4)+')'; cx.lineWidth=4; cx.beginPath(); cx.arc(0,-r*.4,r*(2.2-e.tfx*.5),0,TAU); cx.stroke(); } } }
});
/* ---------- Insel (Titan-Silhouette am Horizont) ---------- */
{ const a=CHAPTERS.find(c=>c.pal===PAL_RT); a.islD=islRoot; a.islFx=fxRoot; }
function islRoot(q){ const {g,O,P_,fillS,halo,noHero,islet,sh}=q;
  islet(40,70,.8,()=>{ g.strokeStyle=O; g.lineWidth=4; g.lineCap='round'; g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(-3,-14,4,-24); g.stroke(); g.strokeStyle='#5a3c2a'; g.lineWidth=2; g.stroke(); });
  islet(282,150,.7,()=>{ g.fillStyle='#3a2620'; g.strokeStyle=O; g.lineWidth=2; g.beginPath(); g.ellipse(0,-6,10,8,0,0,TAU); g.fill(); g.stroke(); });
  g.save(); g.beginPath(); g.ellipse(160,98,131,45,0,0,TAU); g.clip(); g.strokeStyle='rgba(40,20,16,.7)'; g.lineWidth=3; g.lineCap='round'; for(let k=0;k<10;k++){ g.beginPath(); g.moveTo(40+k*26,130); g.bezierCurveTo(60+k*22,100,40+k*28,92,90+k*20,70); g.stroke(); } g.strokeStyle='rgba(255,176,64,.35)'; g.lineWidth=1.2; for(let k=0;k<10;k++){ g.beginPath(); g.moveTo(40+k*26,130); g.bezierCurveTo(60+k*22,100,40+k*28,92,90+k*20,70); g.stroke(); } g.restore();
  if(!noHero){ const gr=g.createRadialGradient(160,40,4,160,40,110); gr.addColorStop(0,'rgba(255,176,64,.28)'); gr.addColorStop(1,'rgba(255,176,64,0)'); g.fillStyle=gr; g.fillRect(40,0,240,130); }
  sh(150,104,26); g.fillStyle='#2a1a1e'; g.strokeStyle=O; g.lineWidth=3; rrect(g,134,40,32,64,10); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(150,34,24,22,0,0,TAU); g.fillStyle='#5a3c2a'; g.fill(); g.stroke(); g.fillStyle='#140c0c'; g.beginPath(); g.ellipse(150,36,14,15,0,0,TAU); g.fill(); g.fillStyle='#ffb040'; g.beginPath(); g.arc(144,33,3,0,TAU); g.arc(156,33,3,0,TAU); g.fill();
  g.strokeStyle='#4a3024'; g.lineWidth=3; g.lineCap='round'; for(let k=0;k<6;k++){ const a=-Math.PI*(.15+k*.14); g.beginPath(); g.moveTo(150+Math.cos(a)*14,30+Math.sin(a)*12); g.quadraticCurveTo(150+Math.cos(a)*34,30+Math.sin(a)*34,150+Math.cos(a)*44,24+Math.sin(a)*46); g.stroke(); }
  halo(150,34,18,'rgba(255,176,64,.4)');
  g.fillStyle='rgba(10,6,8,.55)'; g.beginPath(); g.moveTo(236,70); g.bezierCurveTo(244,20,262,6,270,40); g.bezierCurveTo(280,20,300,30,296,70); g.closePath(); g.fill(); }
function fxRoot(g,t,dt,add,R,F){ if(R()<.2*F.n) add({x:60+R()*200,y:90+R()*50,vx:(R()-.5)*6,vy:-5-R()*6,l:4,m:4,r:1.4+R()*1.6,c:R()<.6?'rgba(255,176,64,':'rgba(120,80,60,',k:'dot'}); }
