'use strict';
// Kapitel 15 Schiffsfriedhof: Werte, Musik, Insel, Gezeiten, Gegnerverhalten
/* ---------- Kapitel 15 Schiffsfriedhof: Werte, Musik, Insel ---------- */
Object.assign(ED,{
 crab:{hp:170,r:13,spd:118,dmg:17,gems:3,col:'#c8583a'},
 pirate:{hp:185,r:14,spd:72,dmg:21,gems:3,col:'#2f5a64'},
 cannon:{hp:460,r:18,spd:0,dmg:19,gems:4,col:'#5a4030',heavy:true},
 eel:{hp:290,r:15,spd:150,dmg:20,gems:4,col:'#4a6a3e'},
 bosun:{hp:3800,r:32,spd:72,dmg:40,gems:42,col:'#24424a',heavy:true},
 boss15:{hp:240000,r:50,spd:0,dmg:58,gems:225,col:'#6a3a5a',heavy:true,boss:true}});
Object.assign(CH,{K:'crab',P:'pirate',C:'cannon',N:'eel'});
Object.assign(ENN,{crab:'Krabbe',pirate:'Geisterpirat',cannon:'Kanonenwrack',eel:'Muräne',log:'Treibholz',bosun:'Bootsmann Grauhand'});
MTH.push({bpm:92, root:55, lead:'triangle', bass:'sine', cut:1900, dens:.5, del:.44, ch:[[0,3,7],[-2,2,5],[-4,0,3],[-5,-2,2]], sc:[0,2,3,5,7,8,10], drum:'soft', bell:true, bch:[[0,3,7],[1,4,8],[-4,0,3],[-2,1,5]]});
ISL.push({top:'#c8b890',tex:'#a8987a',rim:'#5a6a6a',cl:'#5a4636',cd:'#2a2018',st:'#7a6a50',gl:'rgba(127,224,208,.42)'});
ANTE_C.push('#7fe0d0');
{ const a=CHAPTERS.find(c=>c.pal===PAL_WR); a.islD=islWreck; a.islFx=fxWreck; }
function islWreck(q){ const {g,O,P_,fillS,el,ci_,sh,halo,noHero,islet,bot}=q;
  for(let i=2;i<bot.length-2;i+=2){ const [x,y]=bot[i]; P_([[x-5,y-2],[x+5,y-2],[x,y+8+((i*7)%11)]]); fillS(i%4?'#5a6a6a':'#46565a',2.5); }
  islet(36,62,.85,()=>{ g.fillStyle='#e8e4d8'; g.strokeStyle=O; g.lineWidth=2.2; g.fillRect(-4,-26,8,24); g.strokeRect(-4,-26,8,24); g.fillStyle='#b8304a'; g.fillRect(-4,-18,8,5); g.fillStyle='#ffe9a0'; g.fillRect(-5,-32,10,7); g.strokeRect(-5,-32,10,7); g.fillStyle='#4a3a2a'; P_([[-6,-32],[0,-38],[6,-32]]); fillS('#4a3a2a',2); });
  islet(286,148,.72,()=>{ g.fillStyle='#6a4a30'; g.strokeStyle=O; g.lineWidth=2; rrect(g,-7,-12,14,12,3); g.fill(); g.stroke(); });
  if(!noHero){ const gr=g.createRadialGradient(36,30,2,36,30,70); gr.addColorStop(0,'rgba(255,240,170,.35)'); gr.addColorStop(1,'rgba(255,240,170,0)'); g.fillStyle=gr; g.fillRect(0,0,120,100); }
  g.save(); g.beginPath(); g.ellipse(160,98,131,45,0,0,TAU); g.clip(); g.fillStyle='rgba(46,95,106,.85)'; g.beginPath(); g.ellipse(228,108,60,22,0,0,TAU); g.fill(); g.strokeStyle='rgba(240,252,250,.8)'; g.lineWidth=2; g.beginPath(); g.ellipse(228,108,60,22,0,0,TAU); g.stroke(); g.restore();
  g.save(); g.translate(150,84); g.rotate(-.16);
  P_([[-70,0],[-58,22],[46,22],[70,-4],[60,-10],[-62,-8]]); fillS('#4e3a2c',3); g.strokeStyle='rgba(20,12,8,.55)'; g.lineWidth=1.4; g.beginPath(); for(const y of [-2,6,14]){ g.moveTo(-64,y); g.lineTo(62,y); } g.stroke();
  P_([[-62,-8],[60,-10],[52,-16],[-56,-14]]); fillS('#6a5240',2.4); for(const x of [-30,0,30]){ ci_(x,6,4,'#102026',1.8); }
  g.fillStyle='#e8e4d8'; for(let k=0;k<9;k++){ g.beginPath(); g.arc(-50+k*12,18-((k*5)%6),1.8,0,TAU); g.fill(); }
  g.fillStyle='#3a2a20'; g.strokeStyle=O; g.lineWidth=2.4; g.fillRect(-4,-70,7,58); g.strokeRect(-4,-70,7,58); g.fillRect(-26,-58,48,5); g.strokeRect(-26,-58,48,5);
  P_([[-22,-53],[18,-53],[14,-24],[4,-30],[-6,-22],[-16,-28]]); fillS('#d8ccb0',2.2); g.strokeStyle='rgba(90,70,50,.5)'; g.lineWidth=1.2; g.beginPath(); g.moveTo(-10,-50); g.lineTo(-8,-30); g.moveTo(6,-50); g.lineTo(8,-32); g.stroke();
  g.fillStyle='#1e2a30'; P_([[0,-70],[16,-66],[0,-62]]); fillS('#1e2a30',1.8); g.restore();
  halo(150,62,16,'rgba(127,224,208,.4)');
  for(const [x,y] of [[96,104],[204,100]]){ sh(x,y+8,9); g.save(); g.translate(x,y); g.fillStyle='#8a8a80'; P_([[-10,6],[-8,-6],[0,-10],[9,-4],[10,6]]); fillS('#8a8a80',2.2); g.fillStyle='#e8e4d8'; for(let k=0;k<4;k++){ g.beginPath(); g.arc(-6+k*4,3,1.6,0,TAU); g.fill(); } g.restore(); }
  sh(118,122,10); g.save(); g.translate(118,118); g.rotate(.5); drawAnchor(g,10); g.restore(); }
function fxWreck(g,t,dt,add,R,F){ if(R()<.12*F.n) add({x:R()*320,y:20+R()*60,vx:10+R()*6,vy:(R()-.5)*2,l:6,m:6,r:5+R()*6,c:'rgba(220,235,232,',k:'dot'}); const a=t*.7; g.save(); g.translate(36,30); g.rotate(Math.sin(a)*.9); const gr=g.createLinearGradient(0,0,110,0); gr.addColorStop(0,'rgba(255,240,170,.35)'); gr.addColorStop(1,'rgba(255,240,170,0)'); g.fillStyle=gr; g.beginPath(); g.moveTo(0,0); g.lineTo(110,-14); g.lineTo(110,14); g.closePath(); g.fill(); g.restore();
  for(let k=0;k<2;k++){ const x=((t*18+k*170)%380)-30, y=34+k*22+Math.sin(t*2+k)*4; g.strokeStyle='rgba(30,30,30,.65)'; g.lineWidth=1.6; g.beginPath(); g.moveTo(x-6,y); g.quadraticCurveTo(x-3,y-3-Math.sin(t*9+k)*2,x,y); g.quadraticCurveTo(x+3,y-3-Math.sin(t*9+k)*2,x+6,y); g.stroke(); } }
/* ---------- Kapitel 15 Schiffsfriedhof: Gezeiten ---------- */
// Flut steigt und fällt im Takt. Watt-Felder (,) werden überspült: Held und Landgegner dort langsamer, Strömung schiebt,
// Treibholz treibt durch, Muränen schwimmen hinein. Dafür schweigen überspülte Kanonen, und die Ebbe legt manchmal Muscheln frei.
// Kein Sofort-Tod im Wasser (Recherche: Wasser-Level frustrieren, wenn sie nur einschränken oder sofort töten).
let LOW=null, LOWN=0;
const TIDE={low:5,rise:1.5,high:4.6,fall:1.2};
function initK15(R){ LOW=null; LOWN=0; G.td=null; G.lg=[]; G.tc=[]; G.wp=[];
  if(!(R.low&&R.low.length)) return; LOW=new Uint8Array(COLS*ROWS); for(const [c,r] of R.low){ LOW[c+r*COLS]=1; LOWN++; }
  const boss=G.room===NR()-1&&!G.mode; G.td={ph:'low',t:boss?3:3.6,lvl:0,cur:Math.random()<.5?-1:1,n:0,boss}; }
const lowAt=(x,y)=>{ if(!LOW) return false; const c=Math.floor(x/T), r=Math.floor(y/T); return c>=0&&r>=0&&c<COLS&&r<ROWS&&LOW[c+r*COLS]===1; };
const floodAt=(x,y)=>!!(G.td&&G.td.lvl>.55&&lowAt(x,y));
const waterAt=(x,y)=>gAt(Math.floor(x/T),Math.floor(y/T))===2||floodAt(x,y);
const tideSlow=()=>floodAt(P.x,P.y+6)?.62:1;
const tideE=e=>(G.td&&!e.fly&&!e.air&&e.type!=='eel'&&!e.boss&&floodAt(e.x,e.y))?.6:1;
function tideSet(ph){ const d=G.td; if(!d) return; d.ph=ph; const sr=G.sr!=null?G.sr:G.room, b=d.boss;
  if(ph==='low'){ d.t=(b?3.8:TIDE.low)-Math.min(1,sr*.03); d.n++; d.cur=-d.cur; if(Math.random()<.45) shellPile(); }
  if(ph==='rise'){ d.t=TIDE.rise; sfx('dash',{vol:.3,rate:.45,min:.1}); noise(1.2,.06,500,'lowpass'); tone(110,1.2,'sine',.03,160); }
  if(ph==='high'){ d.t=(b?4:TIDE.high)+Math.min(1,sr*.04); driftLogs(); }
  if(ph==='fall'){ d.t=TIDE.fall; noise(.9,.04,700,'lowpass'); } }
function tideForce(){ const d=G.td; if(d&&(d.ph==='low')){ d.t=.01; } }
function shellPile(){ if(!LOW||G.phase!=='fight') return; for(let q=0;q<20;q++){ const i=(Math.random()*LOW.length)|0; if(!LOW[i]) continue; const x=(i%COLS)*T+T/2, y=((i/COLS)|0)*T+T/2; if(Math.hypot(x-P.x,y-P.y)<90) continue;
    const n=3+((Math.random()*3)|0); for(let k=0;k<n;k++) G.gm.push({x,y,vx:rand(-60,60),vy:rand(-60,60),z:4,vz:rand(120,200),ms:0,mag:false,t:rand(0,6)}); burst(x,y,['#fff4e0','#f0c8b0','#cfe8e0'],8,140); return; } }
function driftLogs(){ const sr=G.sr!=null?G.sr:G.room; if(sr<2&&!G.mode) return; const d=G.td, rows=[];
  for(let r=1;r<ROWS-2;r++){ let n=0; for(let c=0;c<COLS;c++) n+=LOW[c+r*COLS]; if(n>=8) rows.push(r); }
  rows.sort(()=>Math.random()-.5); const k=Math.min(rows.length,sr>=10||d.boss?2:1);
  for(let i=0;i<k;i++){ const y=rows[i]*T+T/2; if(Math.abs(y-P.y)<T*.6&&i===0&&rows.length>1) continue; G.lg.push({x:d.cur>0?-50:RW+50,y,vx:d.cur*(70+sr*1.5),rot:rand(0,1),a:0,hit:0}); } }
function updK15(dt){ const d=G.td; if(!d) return; const fight=G.phase==='fight';
  if(fight&&!d.hold){ d.t-=dt; if(d.t<=0) tideSet({low:'rise',rise:'high',high:'fall',fall:'low'}[d.ph]); }
  if(!fight&&d.lvl>0){ d.lvl=Math.max(0,d.lvl-dt*.8); if(d.ph!=='low'){ d.ph='low'; d.t=99; } }
  const tg=d.ph==='rise'?1-d.t/TIDE.rise:d.ph==='high'?1:d.ph==='fall'?d.t/TIDE.fall:0; if(fight) d.lvl+=(tg-d.lvl)*Math.min(1,dt*8);
  if(fight&&!P.dead&&floodAt(P.x,P.y+6)){ moveCircle(P,d.cur*38*dt,0,playerSolid); if(Math.hypot(P.vx,P.vy)>30&&Math.random()<dt*10) part({x:P.x+rand(-10,10),y:P.y+8,vx:rand(-30,30),vy:rand(-40,-10),r:rand(2,3.5),col:'rgba(230,250,248,.9)',life:.35,drag:2}); }
  for(let i=G.lg.length-1;i>=0;i--){ const l=G.lg[i]; l.x+=l.vx*dt; l.rot+=dt*.4*Math.sign(l.vx); if(l.hit>0) l.hit-=dt; l.a=Math.min(1,l.a+dt*3);
    if(d.lvl<.35||l.x<-90||l.x>RW+90){ l.a-=dt*6; if(l.a<=0||l.x<-90||l.x>RW+90){ G.lg.splice(i,1); continue; } }
    if(fight&&!P.dead&&l.hit<=0&&d.lvl>.5&&Math.abs(P.x-l.x)<34+P.hr*.6&&Math.abs(P.y+4-l.y)<12+P.hr*.6){ HSRC='log'; if(hurt(7*cdm())){ l.hit=.8; moveCircle(P,Math.sign(l.vx)*26,0,playerSolid); burst(P.x,P.y,['#cfe8e0','#fff','#8a6a4a'],10,200); } } } }
function updK15B(dt){ const fight=G.phase==='fight'; curE=null;
  if(G.tc&&G.tc.length) for(let i=G.tc.length-1;i>=0;i--){ const q=G.tc[i]; q.t+=dt; if(!fight){ G.tc.splice(i,1); continue; } if(q.t<q.warn) continue;
    if(!q.sl){ q.sl=1; shake(.3); sfx('boom',{vol:.4,rate:.7,min:.05}); if(q.o==='v') for(let y=T*2.6;y<q.y1;y+=40) burst(q.x+rand(-10,10),y,['#e8fffa','#7fe0d0','#6a3a5a'],3,180); else for(let x=10;x<RW;x+=40) burst(x,q.y+rand(-8,8),['#e8fffa','#7fe0d0','#6a3a5a'],3,180); }
    if(q.t<q.warn+q.stay&&!q.hit&&!P.dead){ const hit=q.o==='v'?Math.abs(P.x-q.x)<q.w/2+P.hr*.5&&P.y<q.y1+8:Math.abs(P.y-q.y)<q.w/2+P.hr*.5; if(hit){ q.hit=true; HSRC='boss15'; hurt(q.dmg); } }
    if(q.t>q.warn+q.stay+.3) G.tc.splice(i,1); }
  if(G.wp&&G.wp.length) for(let i=G.wp.length-1;i>=0;i--){ const w=G.wp[i]; w.t+=dt; if(!fight||w.t>w.life){ G.wp.splice(i,1); continue; } if(w.t<w.warn) continue;
    const dx=w.x-P.x, dy=w.y-P.y, dd=Math.hypot(dx,dy)||1; if(dd<300&&!P.dead) moveCircle(P,dx/dd*72*dt,dy/dd*72*dt,playerSolid);
    w.emit-=dt; if(w.emit<=0){ w.emit=.13; for(let k=0;k<w.arms;k++){ bullet(w.x,w.y,w.sa+k*TAU/w.arms,125,w.dmg,7); const b=G.bl[G.bl.length-1]; b.ink=true; b.src='boss15'; } w.sa+=.26; } } }
const K15INIT={
 crab:e=>{ e.st='move'; e.t=rand(.6,1.4); e.side=Math.random()<.5?-1:1; e.cyc=0; },
 pirate:e=>{ e.st='move'; e.t=rand(1,1.8); e.fly=true; e.ld=0; e.cyc=0; e.alpha=.92; },
 cannon:e=>{ e.st='idle'; e.t=rand(1.2,2.4); e.da=-Math.PI/2; e.ld=0; },
 eel:e=>{ e.st='swim'; e.t=rand(.8,1.6); e.fly=true; e.dmul=.5; e.ld=0; e.da=0; },
 bosun:e=>{ e.k=0; e.an=null; e.ld=0; },
 boss15:e=>{ e.fly=true; e.ld=0; e.x=RW/2; e.y=T*2.1; e.tw=0; }
};
// Vorausschauender Zielwinkel (für Gegner, die selbst zielen und eine sichtbare Ziellinie zeigen)
function aimLead(e,spd,f,ox,oy){ const x=e.x+(ox||0), y=e.y+(oy||0), tt=Math.min(1.1,Math.hypot(P.x-x,P.y-y)/spd), lx=clamp(P.x+(P.vx||0)*tt*f,20,RW-20), ly=clamp(P.y+(P.vy||0)*tt*f,20,RH-20); return Math.atan2(ly-y,lx-x); }
function waterTile(near,rMin,rMax){ let best=null, bd=1e9; for(let q=0;q<28;q++){ const a=rand(0,TAU), rr=rand(rMin,rMax), x=near.x+Math.cos(a)*rr, y=near.y+Math.sin(a)*rr; if(x<20||y<20||x>RW-20||y>RH-20||!waterAt(x,y)) continue; const d=Math.hypot(x-near.x,y-near.y); if(d<bd){ bd=d; best={x,y}; } } return best; }
function eelStep(e,tx,ty,sp,dt){ const dx=tx-e.x, dy=ty-e.y, d=Math.hypot(dx,dy)||1, s=Math.min(d,sp*dt), nx=e.x+dx/d*s, ny=e.y+dy/d*s;
  if(waterAt(nx,ny)){ e.x=nx; e.y=ny; } else if(waterAt(nx,e.y)){ e.x=nx; } else if(waterAt(e.x,ny)){ e.y=ny; } else return false; if(Math.abs(dx)>4) e.face=dx<0?-1:1; e.da=Math.atan2(dy,dx); return true; }
Object.assign(BH,{
  crab(e,dt){ e.t-=dt; const sr=G.sr!=null?G.sr:G.room, d=dist(e,P)||1, sp=ED.crab.spd;
    if(e.st==='dig'){ e.vx=e.vy=0; e.sink=Math.min(1,(e.sink||0)+dt*3); if(e.t<=0){ e.st='under'; e.air=true; e.t=sr>=10?.85:1; e.tx=P.x+P.vx*.5; e.ty=P.y+P.vy*.5; } return; }
    if(e.st==='under'){ const dx=e.tx-e.x, dy=e.ty-e.y, dd=Math.hypot(dx,dy)||1, s=sp*2.3; e.vx=dx/dd*s; e.vy=dy/dd*s; if(dd<10){ e.vx=e.vy=0; } if(Math.random()<dt*14) part({x:e.x+rand(-8,8),y:e.y+6,vx:rand(-20,20),vy:rand(-30,-5),r:rand(2,3.5),col:pick(['#c8b48a','#e8d8b0']),life:.35,drag:2});
      if(e.t<=0){ e.vx=e.vy=0; const f=freeNear(e.x,e.y); e.x=f.x; e.y=f.y; e.st='riseW'; e.t=.55; G.mk.push({src:'crab',x:e.x,y:e.y,r:36,t:0,dur:.55,dmg:e.dmg}); tone(300,.25,'sine',.03,180); } return; }
    if(e.st==='riseW'){ e.vx=e.vy=0; if(e.t<=0){ e.air=false; e.st='rise'; e.t=.3; const n=sr>=10?8:6; ringBullets(e.x,e.y-6,n,150,e.dmg*.6,rand(0,1)); burst(e.x,e.y,['#c8b48a','#fff'],10,180); } return; }
    if(e.st==='rise'){ e.vx=e.vy=0; e.sink=Math.max(0,(e.sink||0)-dt*4); if(e.t<=0){ e.sink=0; e.st='move'; e.t=rand(1,1.6); } return; }
    if(e.st==='aim'){ e.vx=e.vy=0; if(e.t<=0){ e.st='dash'; e.t=.3; e.vx=Math.cos(e.da)*560; e.vy=Math.sin(e.da)*560; sfx('dash',{vol:.25,rate:1.6,min:.05}); } return; }
    if(e.st==='dash'){ if(e.hitWall||e.t<=0){ e.st='rest'; e.t=.5; e.vx=e.vy=0; } return; }
    if(e.st==='rest'){ e.vx*=.8; e.vy*=.8; if(e.t<=0){ e.st='move'; e.t=rand(.9,1.4); } return; }
    // seitwärts krabbeln: hält 110–180 px Abstand und umkreist
    const ux=(P.x-e.x)/d, uy=(P.y-e.y)/d; if(e.hitWall||Math.random()<dt*.5) e.side*=-1; const k=d<110?-.7:d>180?.9:0, ph=Math.sin(G.time*9+e.id)>-.3?1:.25;
    if(d>320){ const p=pathDir(e); e.vx=p.x*sp; e.vy=p.y*sp; } else { e.vx=(-uy*e.side+ux*k)*sp*ph; e.vy=(ux*e.side+uy*k)*sp*ph; } if(Math.abs(e.vx)>5) e.face=e.vx<0?-1:1;
    if(e.t<=0){ e.cyc++; const wet=floodAt(e.x,e.y);
      if(d<190&&los(e.x,e.y,P.x,P.y,moveSolid)){ e.st='aim'; e.t=sr>=10?.38:.45; e.da=Math.atan2(P.y-e.y,P.x-e.x); e.ln=Math.min(170,rayLen(e.x,e.y,e.da,170)); e.vx=e.vy=0; tone(640,.12,'square',.02,900); }
      else if(!wet&&e.cyc%2===0&&d<380){ e.st='dig'; e.t=.35; e.vx=e.vy=0; tone(220,.2,'sine',.03,120); }
      else if(los(e.x,e.y,P.x,P.y,shotSolidT)){ for(const o of [-.12,.12]) bullet(e.x,e.y-8,Math.atan2(P.y-e.y,P.x-e.x)+o,205,e.dmg*.6,6); e.sq=1; tone(520,.08,'triangle',.03,300); e.t=rand(.9,1.3); }
      else e.t=.4; } },
  pirate(e,dt){ e.t-=dt; const sr=G.sr!=null?G.sr:G.room, d=dist(e,P)||1, sp=ED.pirate.spd; e.face=P.x<e.x?-1:1;
    if(e.st==='aim'){ e.vx=e.vy=0; if(e.t>.25) e.da=aimLead(e,430,.9,0,-14); if(e.t<=0){ bullet(e.x,e.y-14,e.da,430,e.dmg,6); G.bl[G.bl.length-1].bolt=true; e.sq=1; sfx('boom',{vol:.22,rate:2.2,min:.05}); burst(e.x+Math.cos(e.da)*20,e.y-14+Math.sin(e.da)*20,['#fff','#cfe8e0'],6,160); e.shots=(e.shots||0)+1;
        if(e.shots%2===0){ e.st='fade'; e.t=.4; } else { e.st='move'; e.t=rand(1.1,1.6); } } return; }
    if(e.st==='blunder'){ e.vx=e.vy=0; if(e.t<=0){ const a0=Math.atan2(P.y-e.y,P.x-e.x), n=sr>=10?7:6; for(let k=0;k<n;k++) bullet(e.x,e.y-12,a0+(k-(n-1)/2)*.17+rand(-.03,.03),265,e.dmg*.55,6); e.sq=1; sfx('boom',{vol:.3,rate:1.6,min:.05}); e.st='move'; e.t=rand(1.2,1.6); } return; }
    if(e.st==='fade'){ e.vx=e.vy=0; e.alpha=Math.max(0,e.t/.4)*.92; if(e.t<=0){ e.air=true; let f=null; for(let k=0;k<16;k++){ const a=rand(0,TAU), rr=rand(170,280), x=clamp(P.x+Math.cos(a)*rr,40,RW-40), y=clamp(P.y+Math.sin(a)*rr,40,RH-40); if(!shotSolid(x,y)&&los(x,y,P.x,P.y,shotSolidT)){ f={x,y}; break; } } if(f){ e.x=f.x; e.y=f.y; } e.st='appear'; e.t=.35; burst(e.x,e.y-10,['#9affe0','#fff'],10,160); } return; }
    if(e.st==='appear'){ e.vx=e.vy=0; e.alpha=(1-Math.max(0,e.t/.35))*.92; if(e.t<=0){ e.alpha=.92; e.air=false; e.st='move'; e.t=rand(.5,.9); } return; }
    if(!e.side) e.side=Math.random()<.5?-1:1; if(Math.random()<dt*.4) e.side*=-1; const ux=(P.x-e.x)/d, uy=(P.y-e.y)/d, k=d<220?-.9:d>320?.8:0; e.vx=(-uy*e.side*.6+ux*k)*sp; e.vy=(ux*e.side*.6+uy*k)*sp+Math.sin(G.time*2+e.id)*12;
    if(e.t<=0){ e.cyc++; if(d<210&&e.cyc%3===0){ e.st='blunder'; e.t=.5; tone(300,.3,'sawtooth',.03,200); } else if(d<560&&los(e.x,e.y-14,P.x,P.y,shotSolidT)){ e.st='aim'; e.t=sr>=10?.78:.88; e.da=aimLead(e,430,.9,0,-14); tone(820,.1,'triangle',.03,1100); } else e.t=.4; } },
  cannon(e,dt){ e.t-=dt; e.vx=e.vy=0; const sr=G.sr!=null?G.sr:G.room; const ta=Math.atan2(P.y-e.y,P.x-e.x); e.da+=adiff(ta,e.da)*Math.min(1,dt*3); e.face=1;
    if(e.st==='wet'){ if(Math.random()<dt*6) part({x:e.x+rand(-8,8),y:e.y-18,vx:rand(-10,10),vy:-50,r:rand(3,5),R:1.6,col:'rgba(230,240,240,.6)',life:.6,k:'smoke',drag:1}); if(!floodAt(e.x,e.y)){ e.st='idle'; e.t=rand(.6,1); } return; }
    if(floodAt(e.x,e.y)&&e.st!=='aim'){ e.st='wet'; burst(e.x,e.y-14,['#e8f4f0','#fff'],8,120); tone(900,.4,'sine',.02,200); return; }
    if(e.st==='aim'){ if(e.t<=0){ const n=sr>=8?3:2, vx=P.vx, vy=P.vy, l=Math.hypot(vx,vy)||1;
        for(let k=0;k<n;k++){ let x=P.x+vx*(k===0?.85:.35), y=P.y+vy*(k===0?.85:.35); if(k===2){ x=P.x; y=P.y; } if(k===1){ x+=-vy/l*64*(Math.random()<.5?1:-1); y+=vx/l*64; } const f=freeNear(x,y);
          G.mk.push({src:'cannon',x:f.x,y:f.y,r:44,t:-k*.14,dur:1.05,dmg:e.dmg*.95,ring:sr>=8&&k===0?6:0,sh:{x:e.x+Math.cos(e.da)*24,y:e.y-14+Math.sin(e.da)*24}}); }
        e.sq=1; e.rc=1; sfx('boom',{vol:.4,rate:.9,min:.05}); shake(.08); burst(e.x+Math.cos(e.da)*26,e.y-14+Math.sin(e.da)*26,['#fff','#cfcfc8','#ffb050'],10,200); e.st='idle'; e.t=(sr>=10?2.1:2.5)+rand(0,.4); } return; }
    if(e.rc>0) e.rc-=dt*3;
    if(e.t<=0){ if(Math.hypot(P.x-e.x,P.y-e.y)<620){ e.st='aim'; e.t=.55; tone(260,.4,'sawtooth',.025,520); } else e.t=.5; } },
  eel(e,dt){ e.t-=dt; const sr=G.sr!=null?G.sr:G.room, d=dist(e,P)||1; e.vx=e.vy=0;
    const inW=waterAt(e.x,e.y);
    if(!inW&&e.st!=='strand'&&e.st!=='lunge'){ e.st='strand'; e.t=.4; e.dmul=1.5; e.air=false; burst(e.x,e.y,['#cfe8e0','#fff'],8,140); }
    if(e.st==='strand'){ e.dmul=1.5; const w=waterTile(e,0,260); if(inW){ e.st='swim'; e.t=.6; e.dmul=.5; return; } if(w){ const dx=w.x-e.x, dy=w.y-e.y, dd=Math.hypot(dx,dy)||1; e.x+=dx/dd*45*dt; e.y+=dy/dd*45*dt; e.face=dx<0?-1:1; } return; }
    if(e.st==='swim'){ e.dmul=.5; if(!e.tg||e.t2<=0||Math.hypot(e.x-e.tg.x,e.y-e.tg.y)<12){ e.tg=waterTile(P,70,230)||waterTile(e,0,120)||{x:e.x,y:e.y}; e.t2=1.1; } e.t2-=dt; if(!eelStep(e,e.tg.x,e.tg.y,ED.eel.spd,dt)) e.t2=0;
      if(Math.random()<dt*8) part({x:e.x+rand(-10,10),y:e.y+4,vx:rand(-20,20),vy:rand(-20,-5),r:rand(2,3),col:'rgba(230,250,248,.8)',life:.4,drag:2});
      if(e.t<=0){ if(d<300){ e.st='surf'; e.t=.4; e.dmul=1; tone(200,.2,'sine',.03,320); } else e.t=.5; } return; }
    if(e.st==='surf'){ e.dmul=1; e.face=P.x<e.x?-1:1; if(e.t<=0){ const a=Math.atan2(P.y-e.y,P.x-e.x), L=Math.min(200,d+30), ex=e.x+Math.cos(a)*L, ey=e.y+Math.sin(a)*L;
        if(d<220&&(waterAt(ex,ey)||sr>=8)&&los(e.x,e.y,P.x,P.y,moveSolid)){ e.st='aim'; e.t=sr>=10?.45:.52; e.da=a; e.ln=L; tone(560,.15,'square',.02,820); }
        else { e.st='spit'; e.t=.2; e.k=2; } } return; }
    if(e.st==='aim'){ e.dmul=1; if(e.t<=0){ e.st='lunge'; e.t=e.ln/600; e.sx=e.x; e.sy=e.y; sfx('dash',{vol:.3,rate:1.3,min:.05}); } return; }
    if(e.st==='lunge'){ e.dmul=1; e.x+=Math.cos(e.da)*600*dt; e.y+=Math.sin(e.da)*600*dt; e.x=clamp(e.x,16,RW-16); e.y=clamp(e.y,16,RH-16); if(e.t<=0){ e.st=waterAt(e.x,e.y)?'dive':'strand'; e.t=.4; if(e.st==='strand') e.dmul=1.5; } return; }
    if(e.st==='spit'){ e.dmul=1; if(e.t<=0){ const a0=aimLead(e,215,.8,0,-8); for(let k=-1;k<=1;k++) bullet(e.x,e.y-8,a0+k*.22,215,e.dmg*.6,7); e.sq=1; tone(380,.1,'triangle',.03,200); if(--e.k>0) e.t=.4; else { e.st='dive'; e.t=.4; } } return; }
    if(e.st==='dive'){ e.dmul=.75; if(e.t<=0){ e.st='swim'; e.t=rand(1.4,2); } return; } },
  bosun(e,dt){ e.t-=dt; const half=e.hp<e.maxHp*.5, sr=G.sr!=null?G.sr:G.room; if(e.an) bosunAnchor(e,dt);
    switch(e.st){
      case 'idle':{ const p=pathDir(e), sp=ED.bosun.spd*(half?1.2:1), d=dist(e,P); if(d>150){ e.vx=p.x*sp; e.vy=p.y*sp; } else { e.vx*=.9; e.vy*=.9; } e.face=P.x<e.x?-1:1;
        if(e.t<=0&&!e.an){ e.vx=e.vy=0; if(!e.seq.length) e.seq=['anchor','volley','broad','anchor','volley'].concat(half?['spin','tide','anchor']:[]).sort(()=>Math.random()-.5); const a=e.seq.shift();
          if(a==='anchor'){ e.st='aimA'; e.t=half?.55:.7; e.k=half?2:1; e.da=Math.atan2(P.y-e.y,P.x-e.x); e.ln=rayLen(e.x,e.y,e.da,520); tone(240,.4,'sawtooth',.04,140); }
          if(a==='volley'){ e.st='volley'; e.k=3; e.t=.35; tone(700,.2,'triangle',.03,900); }
          if(a==='broad'){ e.st='cast'; e.t=1.7; const y0=clamp(P.y,T*1.5,RH-T*1.5), y1=clamp(y0+(Math.random()<.5?-1:1)*rand(100,140),T*1.5,RH-T*1.5);
            for(const [y,dl] of [[y0,0],[y1,.5]]){ const gx=rand(70,RW-70); for(let x=30;x<RW-10;x+=56){ if(Math.abs(x-gx)<56) continue; G.mk.push({src:'bosun',x,y,r:30,t:-dl,dur:1.1,dmg:e.dmg*.75,sh:{x:e.x,y:e.y-30}}); } } sfx('boom',{vol:.5,rate:.7,min:.05}); }
          if(a==='spin'){ e.st='spin'; e.t=2.6; e.sa=Math.atan2(P.y-e.y,P.x-e.x); e.emit=.6; tone(160,.8,'sawtooth',.04,320); }
          if(a==='tide'){ e.st='cast'; e.t=1; tideForce(); ring(e.x,e.y,10,160,'#7fe0d0',.5,8); ringBullets(e.x,e.y-20,14,130,e.dmg*.5,rand(0,1)); sfx('bell',{vol:.5,rate:.5}); }
        } break; }
      case 'aimA':{ e.vx=e.vy=0; if(e.t>.2){ e.da=Math.atan2(P.y-e.y,P.x-e.x); e.ln=rayLen(e.x,e.y,e.da,520); } if(e.t<=0){ e.an={x:e.x,y:e.y-10,d:0,out:true,w:0,hit:false}; e.st='throw'; sfx('dash',{vol:.45,rate:.6}); } break; }
      case 'throw':{ e.vx=e.vy=0; if(!e.an){ if(--e.k>0){ e.st='aimA'; e.t=.4; } else { e.st='cast'; e.t=.6; } } break; }
      case 'volley':{ e.vx=e.vy=0; if(e.t<=0){ const n=half?7:5, a0=aimLead(e,260,.8,0,-20)+(e.k%2?.08:-.08); for(let k=0;k<n;k++) bullet(e.x,e.y-20,a0+(k-(n-1)/2)*.2,260,e.dmg*.5,7); e.sq=1; sfx('boom',{vol:.25,rate:1.9,min:.05}); if(--e.k>0) e.t=.34; else { e.st='cast'; e.t=.6; } } break; }
      case 'spin':{ e.vx=e.vy=0; e.sa+=dt*3.1; const R=140, ax=e.x+Math.cos(e.sa)*R, ay=e.y+Math.sin(e.sa)*R; if(!P.dead&&Math.hypot(P.x-ax,P.y-ay)<26+P.hr){ HSRC='bosun'; hurt(e.dmg*.8); }
        if(Math.random()<dt*20) part({x:ax,y:ay,vx:rand(-30,30),vy:rand(-30,30),r:rand(2,4),col:'#cfe8e0',life:.3,drag:2}); e.emit-=dt; if(e.emit<=0){ e.emit=.75; ringBullets(e.x,e.y-20,10,140,e.dmg*.45,e.sa); }
        if(e.t<=0){ e.st='cast'; e.t=.7; } break; }
      case 'stun': case 'cast':{ e.vx=e.vy=0; if(e.t<=0){ e.st='idle'; e.t=rand(.45,.7); } break; }
    } },
  boss15(e,dt){ const p2=e.p2, ph=e.ph||0; e.t-=dt; if(e.inv>0) e.inv-=dt; e.vx=e.vy=0; e.x+=(RW/2+Math.sin(G.time*.6)*30-e.x)*Math.min(1,dt*2); e.y=T*2.1; e.face=P.x<e.x?-1:1; e.tw+=dt;
    if(e.tfx>0) e.tfx-=dt; if(ph!==(e.vph||0)){ e.vph=ph; e.tfx=1.4; tideForce(); burst(e.x,e.y,['#7fe0d0','#fff','#2e5f6a'],26,340,{size:1.3}); shake(.4); sfx('bell',{vol:.6,rate:.5}); }
    switch(e.st){
      case 'idle':{ if(e.t<=0){ if(e.lph!==ph){ e.lph=ph; e.seq=[]; } if(!e.seq.length) e.seq=(ph>=3?['slam','whirl','wave','ink','slam','sweep','finale']:ph>=2?['slam','sweep','whirl','wave','ink','spawn','slam']:ph>=1?['slam','sweep','whirl','ink','wave','spawn']:['slam','ink','whirl','slam','ink']).sort(()=>Math.random()-.5);
          const q=e.seq.shift(), dm=e.dmg;
          if(q==='slam'){ const n=ph>=2?4:ph>=1?3:2; for(let k=0;k<n;k++){ const x=k===0?clamp(P.x+P.vx*.4,40,RW-40):clamp(P.x+(k%2?1:-1)*rand(80,170),40,RW-40); G.tc.push({o:'v',x,w:54,y1:Math.min(RH-T*.6,P.y+rand(70,150)),t:-k*.28,warn:.85,stay:1.1,dmg:dm*.9,hit:false}); } e.st='cast'; e.t=1.2+n*.28; tone(90,.8,'sawtooth',.05,60); }
          if(q==='sweep'){ const y=clamp(P.y,T*3.5,RH-T); G.tc.push({o:'h',y,w:50,d:Math.random()<.5?1:-1,t:0,warn:.95,stay:.9,dmg:dm*.85,hit:false}); if(ph>=2){ const y2=clamp(y+(y>RH*.6?-1:1)*rand(110,150),T*3.5,RH-T); G.tc.push({o:'h',y:y2,w:50,d:-1,t:-.7,warn:.95,stay:.9,dmg:dm*.85,hit:false}); } e.st='cast'; e.t=ph>=2?2.2:1.6; tone(120,.7,'sawtooth',.05,80); }
          if(q==='ink'){ e.st='ink'; e.k=ph>=2?4:3; e.t=.45; tone(500,.3,'triangle',.04,250); }
          if(q==='whirl'){ let f=null; for(let k=0;k<16;k++){ const a=rand(0,TAU), rr=rand(150,240), x=clamp(P.x+Math.cos(a)*rr,70,RW-70), y=clamp(P.y+Math.sin(a)*rr,T*4,RH-60); if(!shotSolid(x,y)){ f={x,y}; break; } } if(f) G.wp.push({x:f.x,y:f.y,t:0,warn:.8,life:ph>=2?3.6:3,sa:rand(0,TAU),emit:0,dmg:dm*.45,arms:ph>=2?3:2}); e.st='cast'; e.t=1; tone(160,.9,'sine',.05,90); }
          if(q==='wave'){ e.st='wave'; e.k=ph>=2?5:4; e.emit=.5; e.gx=clamp(P.x,70,RW-70); tone(110,.6,'sawtooth',.04,200); }
          if(q==='spawn'){ e.st='cast'; e.t=.9; if(G.en.filter(o=>!o.dead&&!o.boss).length<4) for(const sd of [-1,1]){ const f=freeNear(RW/2+sd*RW*.32,RH*.55); const m=mkEnemy('crab',f.x,f.y,0); m.hp=m.maxHp=m.hp*.35; m.spawnT=.7; G.en.push(m); } tone(300,.4,'triangle',.05,500); }
          if(q==='finale'){ e.st='finale'; e.t=4.4; e.k=0; e.emit=.2; G.wp.push({x:RW/2,y:RH*.55,t:0,warn:.8,life:4.4,sa:rand(0,TAU),emit:0,dmg:dm*.4,arms:2}); tone(70,1.2,'sawtooth',.06,40); }
        } break; }
      case 'ink':{ if(e.t<=0){ const n=ph>=2?11:9, a0=aimLead(e,210,.7,0,10)+(e.k%2?.12:0); for(let k=0;k<n;k++) bullet(e.x,e.y+10,a0+(k-(n-1)/2)*.2,210,e.dmg*.5,8); for(const b of G.bl.slice(-n)) b.ink=true; e.sq=1; sfx('dash',{vol:.3,rate:.8,min:.05}); if(--e.k>0) e.t=.5; else { e.st='cast'; e.t=.6; } } break; }
      case 'wave':{ e.emit-=dt; if(e.emit<=0){ if(e.k<=0){ e.st='cast'; e.t=.7; break; } e.k--; e.emit=ph>=2?.68:.78; const gw=ph>=2?42:48; for(let x=14;x<RW;x+=26){ if(Math.abs(x-e.gx)<gw) continue; bullet(x,T*3,Math.PI/2,140,e.dmg*.5,8); G.bl[G.bl.length-1].ink=true; } e.gx=clamp(e.gx+(Math.random()<.5?-1:1)*rand(55,90),60,RW-60); sfx('dash',{vol:.2,rate:.9,min:.05}); } break; }
      case 'finale':{ e.emit-=dt; if(e.emit<=0){ e.emit=1.1; e.k++; G.tc.push({o:'v',x:clamp(P.x+P.vx*.35,40,RW-40),w:54,y1:RH-T*.6,t:0,warn:.75,stay:.7,dmg:e.dmg*.9,hit:false}); } if(e.t<=0){ e.st='cast'; e.t=.9; } break; }
      case 'stun': case 'cast': case 'roar':{ if(e.t<=0){ e.st='idle'; e.t=ph>=1?.5:.75; } break; }
    } }
});
function bosunAnchor(e,dt){ const a=e.an, sp=a.out?640:520; if(a.w>0){ a.w-=dt; } else { a.d+=(a.out?1:-1)*sp*dt; if(a.out&&a.d>=e.ln){ a.d=e.ln; a.out=false; a.w=.25; shake(.15); burst(e.x+Math.cos(e.da)*a.d,e.y-10+Math.sin(e.da)*a.d,['#cfe8e0','#8a8a80','#fff'],10,200); sfx('boom',{vol:.25,rate:1.2,min:.05}); } if(!a.out&&a.d<=0){ e.an=null; return; } }
  a.x=e.x+Math.cos(e.da)*a.d; a.y=e.y-10+Math.sin(e.da)*a.d; if(!a.hit&&!P.dead&&Math.hypot(P.x-a.x,P.y-a.y)<24+P.hr){ a.hit=true; HSRC='bosun'; if(hurt(e.dmg*.85)) moveCircle(P,(e.x-P.x)*.18,(e.y-P.y)*.18,playerSolid); } }
