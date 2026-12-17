'use strict';
// Kapitel 18 Der Titan: Werte, Abschnitts-Mechaniken, Gegnerverhalten (Zeichnungen in k18-zeichnen.js, Story in k18-story.js)
/* Schulter: Titanenschritte (Warnpfeile → Boden kippt seitlich + Steinschlag mit Schatten-Warnung).
   Brust/Herz: Herzschlag. Zwei Adern-Sätze glühen abwechselnd auf und schlagen im Takt zu (vorher sichtbar aufgeladen).
   Herz: zusätzlich Welk-Ausbrüche (Fäulnis-Pfützen aus K17). Pulslinge, Schwachstelle 2 und der Welk feuern im Herzschlag-Takt. */
Object.assign(ED,{
 rsent:{hp:420,r:18,spd:0,dmg:20,gems:4,col:'#8a8f9a',heavy:true},
 smite:{hp:110,r:11,spd:125,dmg:14,gems:2,col:'#7a8070'},
 wtick:{hp:240,r:15,spd:80,dmg:20,gems:3,col:'#4a2a4a'},
 pulsl:{hp:300,r:16,spd:48,dmg:16,gems:4,col:'#ffd27a'},
 tweak:{hp:11000,r:50,spd:0,dmg:30,gems:60,col:'#c8b890',heavy:true},
 boss18:{hp:2000000,r:60,spd:0,dmg:24,gems:320,col:'#2a1a2e',heavy:true,boss:true,gates:[.8,.6,.4,.2]}});
Object.assign(ENN,{rsent:'Runenwächter',smite:'Steinmilbe',wtick:'Welkzecke',pulsl:'Pulsling',tweak:'Schwachstelle des Titanen',vein:'Titanenader',debris:'Steinschlag'});
BSAY.boss18={i:'Du bist bis in sein Herz gekrochen? Dann sieh, wem es jetzt gehört.',p:'Jeder Schlag dieses Herzens gehört MIR!',w:'Nein … es schlägt … gegen mich …',n:'Ich bin in jeder Wurzel. Ich komme wieder.'};
MTH.push({bpm:80, root:45, lead:'triangle', bass:'sawtooth', cut:1250, dens:.55, del:.5, ch:[[0,3,7],[-4,0,3],[-2,2,5],[-5,-1,2]], sc:[0,2,3,5,7,8,11], drum:'heavy', bell:true, bch:[[0,3,7],[-4,-1,3],[-2,1,5],[-5,-2,2]]});
ISL.push({top:'#7a7e8a',tex:'#62666f',rim:'#9aa0aa',cl:'#5a5e68',cd:'#24262e',st:'#8a8f9a',gl:'rgba(255,210,122,.45)'});
ANTE_C.push('#ffd27a');
const ti=()=>!!C.titan, sr18=()=>G.sr!=null?G.sr:G.room;
/* ---------- Raum-Start ---------- */
function initK18(R){ G.tl=null; G.tq=null; G.tr=[]; G.vn=null; G.hb=null; G.wo=0; G.tsec=null;
  if(!chap().titan) return; const sr=sr18(), s=G.ante?2:tiSec(sr); C=TI_PAL[s];
  if(G.ante||G.camp) return;
  const mid=R.sp.some(q=>q.type==='tweak'), boss=R.sp.some(q=>q.type==='boss18');
  if((sr===0||sr===9||sr===17)&&!G.mode) G.tsec={s,t:0};
  if(s===0){ if(!mid) G.tl={t:rand(4.5,6),w:0,dx:1,k:0}; return; }
  G.vn=veinGen(sr,(mid||boss)?{x:RW/2,y:T*3.3}:null,s); G.hb={t:2.8,per:boss?2.4:mid?2.3:s===2?2.1:2.5,k:0,fl:0,fs:0,ba:0};
  if(s===2&&!boss) G.wo=rand(4,5.5); }
/* Adern: zwei Sätze (s=0/1). Quer durch den Raum oder strahlenförmig vom Boss aus. Fester Zufall je Raum → lernbar. */
function veinGen(sr,rad,s){ const rnd=mulberry(sr*131+17), V=[];
  if(rad){ const n=8, a0=rnd()*.12; for(let k=0;k<n;k++){ const a=a0+Math.PI*(.04+.92*k/(n-1)); let x=rad.x+Math.cos(a)*70, y=rad.y+Math.sin(a)*70, b=a; const p=[[x,y]];
      for(let q=0;q<30;q++){ b+=(rnd()-.5)*.3; b=a+clamp(b-a,-.3,.3); x+=Math.cos(b)*44; y+=Math.sin(b)*44; p.push([x,y]); if(x<-20||x>RW+20||y>RH+20) break; } V.push({s:k%2,p}); } return V; }
  const n=2; for(let st=0;st<2;st++) for(let k=0;k<n;k++){ const left=(k+st)%2===0; let x=left?-20:RW+20, y=T*2.6+((k*2+st)/(n*2))*(RH-T*6)+rnd()*T*1.2, h=left?0:Math.PI, a=h+(rnd()-.5)*.6; const p=[[x,y]];
    for(let q=0;q<40;q++){ a+=(rnd()-.5)*.7; a=h+clamp(a-h,-.7,.7); x+=Math.cos(a)*44; y=clamp(y+Math.sin(a)*44,T*2.2,RH-T*3.4); p.push([x,y]); if(x<-20||x>RW+20) break; } V.push({s:st,p}); }
  return V; }
function onVein(v,px,py,w){ const p=v.p; for(let i=1;i<p.length;i++) if(segD(px,py,p[i-1][0],p[i-1][1],p[i][0],p[i][1])<w) return true; return false; }
/* ---------- Herzschlag ---------- */
const K18BEAT={};
function tiBeat(){ const H=G.hb, k=H.k; H.fl=.45; H.fs=k; H.k^=1; H.ba=0;
  tone(52,.32,'sine',.2,34); noise(.18,.05,260,'lowpass'); shake(.12,.35); vibe(25);
  if(!P.dead) for(const v of G.vn) if(v.s===k&&onVein(v,P.x,P.y+4,10+P.hr*.5)){ HSRC='vein'; hurt(16*cdm()); break; }
  for(const v of G.vn) if(v.s===k&&!lite){ const q=v.p[(Math.random()*v.p.length)|0]; burst(q[0],q[1],['#ffd27a','#fff2c0','#ff8a3a'],4,160,{size:.9}); }
  for(const e of G.en) if(!e.dead&&e.spawnT<=0&&K18BEAT[e.type]){ curE=e; K18BEAT[e.type](e,k); } curE=null; }
/* ---------- Titanenschritt + Steinschlag ---------- */
function tiQuake(warn,n,f,dmg){ G.tq={t:warn,w:warn,dx:Math.random()<.5?-1:1,n,f,dmg}; tone(42,warn+.4,'sawtooth',.06,30); noise(warn,.05,300,'lowpass'); }
function debris(x,y,dl,dmg){ const f=freeNear(clamp(x,24,RW-24),clamp(y,T*1.6,RH-24)); G.tr.push({x:f.x,y:f.y,r:40,t:-dl,warn:1.05,dmg,hit:false,rot:Math.random()*TAU}); }
function quakeFire(q){ G.gust={dx:q.dx,dy:0,f:q.f,t:1.9,tilt:true}; shake(.5,.6); sfx('boom',{vol:.45,rate:.5,min:.05});
  for(let k=0;k<q.n;k++){ const g=rand(0,TAU), rr=k?rand(60,170):0; debris((k?P.x:P.x+P.vx*.8)+Math.cos(g)*rr+q.dx*40,(k?P.y:P.y+P.vy*.8)+Math.sin(g)*rr,k*.13,q.dmg); } }
function updK18(dt){ if(!ti()) return; const fight=G.phase==='fight';
  if(G.tsec) G.tsec.t+=dt;
  if(G.tl&&fight){ const L=G.tl; L.t-=dt; if(L.t<=0){ const late=sr18()>=4; tiQuake(1.3,late?5:4,late?92:84,18*cdm()); L.t=rand(7.2,9)-(late?1.4:0); } }
  if(G.tq){ G.tq.t-=dt; if(!fight) G.tq=null; else if(G.tq.t<=0){ quakeFire(G.tq); G.tq=null; } }
  for(let i=G.tr.length-1;i>=0;i--){ const d=G.tr[i]; d.t+=dt; if(!fight&&d.t<d.warn){ G.tr.splice(i,1); continue; }
    if(d.t>=d.warn&&!d.hit){ d.hit=true; shake(.14,.4); sfx('shatter',{vol:.28,rate:.55,min:.05}); burst(d.x,d.y,C.ts===2?['#d84a3a','#3a1c22','#ffb060']:['#9aa0aa','#5a606c','#d8d0c0'],10,200,{size:1.1}); if(!P.dead&&Math.hypot(P.x-d.x,(P.y+4-d.y)/.75)<d.r+P.hr*.4){ HSRC='debris'; hurt(d.dmg); } }
    if(d.t>d.warn+.7) G.tr.splice(i,1); }
  if(G.hb&&fight){ const H=G.hb; H.t-=dt; if(H.fl>0) H.fl-=dt; if(!H.ba&&H.t<.24){ H.ba=1; tone(60,.16,'sine',.09,44); } if(H.t<=0){ H.t+=H.per; tiBeat(); } }
  if(G.wo&&fight){ G.wo-=dt; if(G.wo<=0){ G.wo=rand(4.6,6.2); for(let k=0;k<2;k++){ const g=rand(0,TAU), rr=k?rand(80,150):0, f=freeNear(clamp(P.x+P.vx*.9*(k?0:1)+Math.cos(g)*rr,30,RW-30),clamp(P.y+P.vy*.9*(k?0:1)+Math.sin(g)*rr,T*2,RH-30)); rotPool(f.x,f.y,46,1.05+k*.15,4.5,'rot'); } } } }
/* ---------- Gegner ---------- */
const K18INIT={
 rsent:e=>{ e.st='idle'; e.t=rand(1.4,2.6); e.cyc=(Math.random()*2)|0; e.ld=0; },
 smite:e=>{ e.st='move'; e.t=rand(.8,1.6); },
 wtick:e=>{ e.st='move'; e.t=0; e.ld=0; },
 pulsl:e=>{ e.fly=true; e.t=rand(1,2); e.ld=0; e.wa=rand(0,TAU); },
 tweak:e=>{ e.ld=0; e.x=RW/2; e.y=T*3.3; e.v=tiSec(sr18())>=1?2:1; e.bq=0; },
 boss18:e=>{ e.ld=0; e.x=RW/2; e.y=T*3.3; e.bq=0; e.sa=0; e.dir=1; }
};
const K18DIE={
 wtick:e=>{ if(!e.boomed&&G.phase==='fight') rotPool(e.x,e.y,38,.6,3.2,'rot'); },
 boss18:e=>{ burst(e.x,e.y,['#ffd27a','#fff','#ff8a3a'],60,420,{size:1.6}); ring(e.x,e.y,20,300,'#ffd27a',.8,10); G.rl=[]; G.rp=[]; G.tr=[]; if(G.hb) G.hb=null; }
};
function k18Cap(n){ return G.en.filter(o=>!o.dead&&!o.boss&&!o.mid).length<n; }
function k18Call(type,pts){ for(const [x,y] of pts){ const f=freeNear(x,y), m=mkEnemy(type,f.x,f.y,0); m.hp=m.maxHp=m.hp*.5; m.spawnT=.7; G.en.push(m); } }
function tickBoom(e){ if(e.dead) return; e.boomed=true; shake(.25,.4); sfx('boom',{vol:.4,rate:.9,min:.05}); burst(e.x,e.y,['#9a4ad8','#ff8a3a','#2a1a2e'],18,260,{size:1.2}); ring(e.x,e.y,10,92,'#c87aff',.35,6);
  if(!P.dead&&Math.hypot(P.x-e.x,P.y-e.y)<88+P.hr*.4){ HSRC='wtick'; hurt(e.dmg*1.1); }
  curE=e; ringBullets(e.x,e.y,sr18()>=12?12:10,130,e.dmg*.5,rand(0,1)); rotPool(e.x,e.y,52,.3,4.5,'rot'); kill(e); }
function pulseFire(e,k){ e.gl=1; e.sq=1; sfx('pick',{vol:.18,rate:.5,min:.05});
  if(k%2===0){ const a=Math.atan2(P.y-e.y,P.x-e.x); for(let q=-2;q<=2;q++) bullet(e.x,e.y,a+q*.21,150,e.dmg*.55,7); }
  else ringBullets(e.x,e.y,sr18()>=17?14:12,118,e.dmg*.5,rand(0,1)); }
K18BEAT.pulsl=(e,k)=>pulseFire(e,k);
K18BEAT.tweak=(e,k)=>{ if(e.bq>0){ e.bq--; e.gl=1; ringBullets(e.x,e.y-10,16,128,e.dmg*.42,k*.2+e.bq*.13); } };
K18BEAT.boss18=(e,k)=>{ if(e.bq>0){ e.bq--; e.gl=1; const n=24, gap=(Math.random()*n)|0, sp=(e.ph||0)>=3?145:132; for(let q=0;q<n;q++){ const d=(q-gap+n)%n; if(d<4) continue; bullet(e.x,e.y,q*TAU/n+e.bq*.07,sp,e.dmg*.42,8); } } };
const dum18=(x,y,ty)=>({x,y,type:ty||'boss18',dead:false});
Object.assign(BH,{
  rsent(e,dt){ e.vx=e.vy=0; e.t-=dt; e.face=P.x<e.x?-1:1; const sr=sr18();
    if(e.st==='cast'){ if(e.b2>0){ e.b2-=dt; if(e.b2<=0) beam(e,Math.atan2(P.y-e.y,P.x-e.x),{warn:1,dur:.45,w:18,dmg:e.dmg*.5,oy:16}); } if(e.t<=0){ e.st='idle'; e.t=(sr>=12?2.5:3)+rand(0,.6); } return; }
    if(e.t<=0){ if(dist(e,P)>640){ e.t=.5; return; } const a=Math.atan2(P.y-e.y,P.x-e.x);
      beam(e,a,{warn:1,dur:.45,w:18,dmg:e.dmg*.5,oy:16}); if(sr>=17){ e.b2=.7; } // Herz: zweiter Strahl, neu gezielt
      e.st='cast'; e.t=1+.45+.2+(sr>=17?.7:0); e.sq=1; tone(520,.5,'triangle',.04,880); } },
  smite(e,dt){ e.t-=dt; const d=dist(e,P)||1, sr=sr18();
    if(e.st==='aim'){ e.vx=e.vy=0; if(e.t<=0){ e.st='leap'; e.t=.36; const sp=sr>=12?480:440; e.vx=Math.cos(e.da)*sp; e.vy=Math.sin(e.da)*sp; sfx('dash',{vol:.14,rate:1.7,min:.05}); } return; }
    if(e.st==='leap'){ if(e.t<=0||e.hitWall){ e.st='move'; e.t=rand(1,1.6); e.vx*=.2; e.vy*=.2; } return; }
    const p=pathDir(e), sd=Math.sin(G.time*7+e.id*1.7)*.9, vx=p.x-p.y*sd, vy=p.y+p.x*sd, l=Math.hypot(vx,vy)||1; e.vx=vx/l*ED.smite.spd; e.vy=vy/l*ED.smite.spd; e.face=P.x<e.x?-1:1;
    if(e.t<=0){ if(d<210&&d>50&&los(e.x,e.y,P.x,P.y,moveSolid)){ e.st='aim'; e.t=.45; e.da=Math.atan2(P.y+P.vy*.2-e.y,P.x+P.vx*.2-e.x); tone(900,.12,'square',.02,1300); } else e.t=.3; } },
  wtick(e,dt){ e.t-=dt; const d=dist(e,P)||1;
    if(e.st==='swell'){ e.vx=e.vy=0; e.sw=1-Math.max(0,e.t)/.95; if(e.t<=0) tickBoom(e); return; }
    const p=pathDir(e); e.vx=p.x*ED.wtick.spd; e.vy=p.y*ED.wtick.spd; e.face=P.x<e.x?-1:1;
    if(d<95){ e.st='swell'; e.t=.95; e.sw=0; tone(300,.9,'sine',.05,700); } },
  pulsl(e,dt){ e.t-=dt; const d=dist(e,P)||1, a=Math.atan2(P.y-e.y,P.x-e.x), want=d<190?-1:d>300?1:0; e.wa+=dt*.7;
    e.vx=Math.cos(a)*want*ED.pulsl.spd+Math.cos(e.wa)*26; e.vy=Math.sin(a)*want*ED.pulsl.spd+Math.sin(e.wa*1.3)*20; e.face=P.x<e.x?-1:1; e.gl=Math.max(0,(e.gl||0)-dt*2.2);
    if(e.y<T*1.4) e.vy=Math.abs(e.vy); if(!G.hb&&e.t<=0){ e.k2=(e.k2||0)+1; pulseFire(e,e.k2); e.t=2.4; } },
  tweak(e,dt){ const half=e.hp<e.maxHp*.5, v2=e.v===2, dm=e.dmg; e.t-=dt; e.vx=e.vy=0; e.x=RW/2; e.y=T*3.3; e.face=1; e.gl=Math.max(0,(e.gl||0)-dt*2);
    if(e.tfx>0) e.tfx-=dt; if(half&&!e.h2){ e.h2=1; e.tfx=1.4; shake(.4); sfx('bell',{vol:.6,rate:.6}); burst(e.x,e.y,['#ffd27a','#fff','#9a4ad8'],30,360,{size:1.3}); e.seq=[]; }
    if(e.st==='shards'){ e.emit-=dt; if(e.emit<=0){ e.emit=.42; e.k--; ringBullets(e.x,e.y-10,14,128,dm*.45,e.k*.11+e.sa); if(e.k<=0){ e.st='cast'; e.t=.7; } } return; }
    if(e.st==='cage'){ e.emit-=dt; if(e.emit<=0){ e.emit=.5; ringBullets(e.x,e.y-10,10,110,dm*.4,e.sa+=.17); } if(e.t<=0){ e.st='cast'; e.t=.5; } return; }
    if(e.st!=='idle'){ if(e.t<=0){ e.st='idle'; e.t=half?.42:.62; } return; }
    if(e.t>0) return;
    if(!e.seq.length) e.seq=(v2?['stare','tears','beat','stare','call','tears'].concat(half?['lanes','stare','beat','lanes']:[]):['beams','quake','shards','beams','mites','quake'].concat(half?['cage','beams','shards']:[])).sort(()=>Math.random()-.5);
    const q=e.seq.shift(), pa=Math.atan2(P.y-e.y,P.x-e.x); e.gl=1;
    if(q==='beams'){ const n=half?4:3, sw=(Math.random()<.5?1:-1)*.85; for(let k=0;k<n;k++) beam(e,pa-sw*.55-k*TAU/n,{warn:1,dur:2.4,rot:sw,w:20,dmg:dm*.6,oy:10}); e.st='cast'; e.t=3.4; tone(420,.8,'triangle',.05,700); }
    if(q==='quake'){ tiQuake(1.05,6,95,dm*.7); e.st='cast'; e.t=2.4; }
    if(q==='shards'){ e.st='shards'; e.k=3; e.emit=0; e.sa=rand(0,1); tone(700,.4,'triangle',.04,1100); }
    if(q==='mites'){ if(k18Cap(6)) k18Call('smite',[[RW*.2,RH*.45],[RW*.8,RH*.45],[RW*.5,RH*.3]]); e.st='cast'; e.t=1; tone(300,.4,'square',.03,500); }
    if(q==='cage'){ const sw=(Math.random()<.5?1:-1)*.42; for(let k=0;k<4;k++) beam(e,pa+Math.PI/4+k*Math.PI/2,{warn:1.1,dur:3.2,rot:sw,w:18,dmg:dm*.6,oy:10}); e.st='cage'; e.t=4.3; e.emit=1.1; e.sa=rand(0,1); tone(380,1,'triangle',.05,600); }
    if(q==='stare'){ const a=Math.atan2(P.y+P.vy*.4-e.y,P.x+P.vx*.4-e.x), sw=(Math.random()<.5?1:-1)*.4; beam(e,a,{warn:.75,dur:1.5,rot:sw,w:26,dmg:dm*.7,oy:0}); if(half) beam(e,a-sw*1.6,{warn:.75,dur:1.5,rot:sw,w:20,dmg:dm*.6,oy:0}); e.st='cast'; e.t=2.4; tone(880,.6,'sawtooth',.03,440); }
    if(q==='tears'){ const n=half?8:7; for(let k=0;k<n;k++){ const g=rand(0,TAU), rr=k===0?0:rand(60,170); mk17(e,(k===0?P.x+P.vx*.9:P.x)+Math.cos(g)*rr,(k===0?P.y+P.vy*.9:P.y)+Math.sin(g)*rr,42,1.05,dm*.75,k*.11,50,'tweak'); } e.st='cast'; e.t=1.3+n*.11; tone(240,.6,'sine',.05,160); }
    if(q==='beat'){ e.bq=3; e.st='cast'; e.t=1.1; tone(110,.5,'sine',.06,70); }
    if(q==='call'){ if(k18Cap(5)) k18Call('pulsl',[[RW*.22,RH*.4],[RW*.78,RH*.4]]); e.st='cast'; e.t=1; tone(500,.4,'triangle',.04,800); }
    if(q==='lanes'){ const g=(Math.random()*5)|0; for(let k=0;k<6;k++){ if(k===g||k===g+1) continue; beam(dum18(36+k*73.6,4,'tweak'),Math.PI/2,{warn:1.1,dur:.8,w:34,dmg:dm*.6}); } e.st='cast'; e.t=2.2; tone(150,.7,'sawtooth',.05,90); } },
  boss18(e,dt){ const ph=e.ph||0, dm=e.dmg; e.t-=dt; if(e.inv>0) e.inv-=dt; e.vx=e.vy=0; e.x=RW/2; e.y=T*3.3; e.face=1; e.gl=Math.max(0,(e.gl||0)-dt*2);
    if(G.hb) G.hb.per=2.4-ph*.13;
    if(e.tfx>0) e.tfx-=dt; if(ph!==(e.vph||0)){ e.vph=ph; e.tfx=1.6; burst(e.x,e.y,['#ffd27a','#fff','#9a4ad8'],30,360,{size:1.3}); shake(.45); sfx('bell',{vol:.6,rate:.45}); if(ph===2) bossSay(e,'p'); if(ph===4) bossSay(e,'w'); }
    switch(e.st){
      case 'idle':{ if(e.t>0) break; if(e.lph!==ph){ e.lph=ph; e.seq=[]; }
        if(!e.seq.length) e.seq=(ph>=4?['finale','sweep','heart','finale','rain','comb']:ph>=3?['comb','cross','tilt','heart','rain','spiral','grid']:ph>=2?['comb','sweep','heart','grid','rain','spiral','ticks']:ph>=1?['comb','sweep','pools','rain','spiral','ticks']:['comb','sweep','rain','spiral']).sort(()=>Math.random()-.5);
        const q=e.seq.shift(), pa=Math.atan2(P.y-e.y,P.x-e.x); e.gl=1;
        if(q==='comb'){ const g=(Math.random()*4)|0, off=rand(-14,14), xs=[]; for(let k=0;k<5;k++) if(k!==g) xs.push(40+off+k*90); vLanes(xs,1.1,dm*.65,'lane',e.id); e.st='cast'; e.t=1.6; tone(110,.6,'sawtooth',.05,70); }
        if(q==='sweep'){ const sw=(Math.random()<.5?1:-1)*.8; beam(e,pa-sw*.5,{warn:.95,dur:2.4,rot:sw,w:22,dmg:dm*.6,oy:6}); beam(e,pa-sw*.5+Math.PI,{warn:.95,dur:2.4,rot:sw,w:22,dmg:dm*.6,oy:6}); if(ph>=2) beam(e,pa-sw*.5-Math.PI/2,{warn:.95,dur:2.4,rot:sw,w:18,dmg:dm*.55,oy:6}); e.st='cast'; e.t=3; tone(420,.8,'triangle',.05,700); }
        if(q==='rain'){ const n=ph>=2?9:7; for(let k=0;k<n;k++){ const g=rand(0,TAU), rr=k===0?0:rand(60,170); mk17(e,(k===0?P.x+P.vx*.9:P.x)+Math.cos(g)*rr,(k===0?P.y+P.vy*.9:P.y)+Math.sin(g)*rr,44,1.05,dm*.8,k*.1,50,'boss18'); } e.st='cast'; e.t=1.2+n*.1; tone(200,.6,'sine',.05,120); }
        if(q==='spiral'){ e.st='spiral'; e.t=ph>=2?3.4:2.8; e.emit=0; e.sa=rand(0,TAU); e.dir=-e.dir||1; tone(140,.8,'sawtooth',.04,90); }
        if(q==='pools'){ for(let k=0;k<5;k++){ const g=rand(0,TAU), rr=k?rand(70,160):0, f=freeNear(clamp(P.x+P.vx*.9*(k?0:1)+Math.cos(g)*rr,30,RW-30),clamp(P.y+P.vy*.9*(k?0:1)+Math.sin(g)*rr,T*4.5,RH-30)); rotPool(f.x,f.y,48,1+k*.1,6,'rot'); } e.st='cast'; e.t=1.3; tone(260,.5,'sine',.04,150); }
        if(q==='ticks'){ if(k18Cap(5)) k18Call('wtick',[[RW*.15,RH*.6],[RW*.85,RH*.6]]); e.st='cast'; e.t=.9; tone(300,.4,'triangle',.05,500); }
        if(q==='grid'){ const g=(Math.random()*4)|0, h=(Math.random()*4)|0, xs=[], ys=[]; for(let k=0;k<5;k++) if(k!==g) xs.push(40+k*90); for(let k=0;k<5;k++) if(k!==h) ys.push(230+k*85); vLanes(xs,1.15,dm*.6,'lane',e.id); hLanes(ys,1.6,dm*.6,'lane',e.id); e.st='cast'; e.t=2.1; tone(100,.8,'sawtooth',.05,60); }
        if(q==='heart'){ e.bq=3; e.st='cast'; e.t=.9; tone(70,.7,'sine',.08,45); }
        if(q==='tilt'){ tiQuake(1.1,8,98,dm*.7); e.st='cast'; e.t=2.2; }
        if(q==='cross'){ const sw=(Math.random()<.5?1:-1)*.45; for(let k=0;k<4;k++) beam(e,pa+Math.PI/4+k*Math.PI/2,{warn:1.1,dur:3.6,rot:sw,w:20,dmg:dm*.6,oy:6}); e.st='cross'; e.t=4.7; e.emit=1.1; e.sa=rand(0,TAU); tone(380,1,'triangle',.05,600); }
        if(q==='finale'){ const sw=(Math.random()<.5?1:-1)*.5; for(let k=0;k<3;k++) beam(e,pa+Math.PI/3+k*TAU/3,{warn:1.2,dur:6,rot:sw,w:20,dmg:dm*.55,oy:6}); e.st='finale'; e.t=7.2; e.emit=1.2; e.k=0; e.sa=rand(0,TAU); tone(60,1.4,'sawtooth',.07,35); }
        break; }
      case 'spiral':{ e.emit-=dt; if(e.emit<=0){ e.emit=.1; const ar=ph>=1?3:2; for(let k=0;k<ar;k++) bullet(e.x,e.y+10,e.sa+k*TAU/ar,150,dm*.42,7); e.sa+=.23*e.dir; } if(e.t<=0){ e.st='cast'; e.t=.55; } break; }
      case 'cross':{ e.emit-=dt; if(e.emit<=0){ e.emit=.18; for(let k=0;k<2;k++) bullet(e.x,e.y+10,e.sa+k*Math.PI,120,dm*.4,7); e.sa+=.31; } if(e.t<=0){ e.st='cast'; e.t=.5; } break; }
      case 'finale':{ e.emit-=dt; if(e.emit<=0){ e.emit=.15; for(let k=0;k<2;k++) bullet(e.x,e.y+10,e.sa+k*Math.PI,135,dm*.4,7); e.sa+=.21; e.k+=.15; if(e.k>1.7){ e.k=0; const g=(Math.random()*4)|0, xs=[]; for(let k=0;k<5;k++) if(k!==g) xs.push(40+k*90); vLanes(xs,1.05,dm*.6,'lane',e.id); } } if(e.t<=0){ e.st='cast'; e.t=.9; } break; }
      default:{ if(e.t<=0){ e.st='idle'; e.t=ph>=3?.26:ph>=1?.32:.4; } }
    } }
});
