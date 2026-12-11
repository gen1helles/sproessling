'use strict';
// Wandernder Rivale (rivTry, rivBH, rivDraw)
const RIV_N1=['Ruß','Dorn','Nacht','Moder','Asch','Distel','Krähen','Nebel'], RIV_N2=['zweig','wurz','ling','keim','blatt','spross'], RIV_T=['','der Freche','der Gerissene','der Gefürchtete'], RIV_C=['','#8fd0a0','#ffb13b','#ff4a6a'];
function rivMeta(){ if(!META.riv){ let n; do n=pick(RIV_N1)+pick(RIV_N2); while(n===META.rivOld); META.riv={n,rk:1,w:0,met:0,last:null}; } return META.riv; }
function rivName(){ const r=rivMeta(); return r.n+' '+RIV_T[r.rk]; }
function rivTry(){ if(G.rivR==null||G.rivR<0||G.room<G.rivR||G.riv||G.mode) return; const ch=chap();
  if(G.camp||G.exp||G.flee||G.rt||G.risk||G.boss||G.room>=NR()-2||!G.spawns.length||G.spawns.some(s=>s.type===ch.mid||s.type==='elite')){ G.rivR=G.room+1; return; }
  let f=null; for(let k=0;k<24;k++){ const q=freeNear(rand(60,RW-60),rand(50,RH*.42)); if(Math.hypot(q.x-P.x,q.y-P.y)>230){ f=q; break; } } if(!f){ G.rivR=G.room+1; return; }
  G.rivR=-1; const r=rivMeta(), e=mkEnemy('rival',f.x,f.y,0); e.spawnT=1.3; G.en.push(e); G.riv={e,res:null,n:r.n}; r.met++; saveMeta();
  const say=r.met===1?'Ich bin '+r.n+'. Dein Schatten!':r.last==='flee'?'Letztes Mal war ich schneller!':r.last==='kill'?'Na, wieder aufgestanden?':r.last==='win'?'Diesmal nicht, Grünling!':'Da bist du ja wieder!';
  G.say={e,text:say,t:-1.2,life:2.6}; banner(rivName(),r.met===1?'':'Dein Rivale ist zurück · Siege '+r.w+'/3'); sfx('bell',{vol:.5,rate:.6}); tone(140,.5,'sawtooth',.05,70); }
function rivInit(e){ const r=rivMeta(); e.rk=r.rk; e.hp*=[1,1,1.3,1.6][r.rk]; e.maxHp=e.hp; e.dmg*=[1,1,1.12,1.25][r.rk]; e.wp=G.wpn||'bow'; e.st='move'; e.t=1.1; e.life=0; e.flee=r.rk>=3?24:21; e.blk=0; e.acc=0; e.lhp=e.hp; e.side=Math.random()<.5?-1:1; }
function rivBH(e,dt){ e.life+=dt; e.t-=dt; if(e.blk>0) e.blk-=dt; const d=dist(e,P)||1, rg=e.rk>=3?.75:e.rk>=2?.88:1, spd=ED.rival.spd*(e.rk>=3?1.15:1);
  e.acc=Math.max(0,e.acc+(e.lhp-e.hp)-dt*e.maxHp*.06); e.lhp=e.hp;
  if(e.life>e.flee&&e.st!=='dash'){ rivFlee(e); return; }
  if(e.st==='blink'){ e.vx=e.bx*440; e.vy=e.by*440; if(Math.random()<.6) part({x:e.x,y:e.y-6,vx:0,vy:-20,r:rand(6,10),R:1.6,col:'rgba(90,60,130,.8)',life:.35,k:'smoke',drag:2}); if(e.t<=0){ e.st='move'; e.t=rand(.25,.5); } return; }
  if(e.st==='move'&&e.acc>e.maxHp*.1&&e.blk<=0){ e.acc=0; e.blk=e.rk>=3?2.6:3.4; const a=Math.atan2(P.y-e.y,P.x-e.x)+(Math.random()<.5?1:-1)*Math.PI/2; e.bx=Math.cos(a); e.by=Math.sin(a); e.st='blink'; e.t=.2; sfx('dash',{vol:.35,rate:1.2,min:.1}); burst(e.x,e.y,['#9a7cff','#2e2440'],8,160); return; }
  if(e.st==='move'){ e.face=P.x<e.x?-1:1; const want=e.wp==='blades'?70:e.wp==='sickle'?170:220; if(e.hitWall||Math.random()<dt*.35) e.side*=-1;
    const ux=(P.x-e.x)/d, uy=(P.y-e.y)/d, k=d>want+40?.8:d<want-40?-.8:0, see=los(e.x,e.y,P.x,P.y,shotSolidT);
    if(!see&&d>110){ const p=pathDir(e); e.vx=p.x*spd; e.vy=p.y*spd; } else { e.vx=(-uy*e.side+ux*k)*spd; e.vy=(ux*e.side+uy*k)*spd; }
    if(e.t<=0){ if(see&&d<480){ e.st='aim'; e.t=e.wp==='blades'?.62:.5; e.da=Math.atan2(P.y-e.y,P.x-e.x); tone(640,.1,'triangle',.05,820); } else e.t=.3; } return; }
  if(e.st==='aim'){ e.vx=e.vy=0; if(e.t>.2) e.da=Math.atan2(P.y+P.vy*.15-e.y,P.x+P.vx*.15-e.x); e.face=Math.cos(e.da)<0?-1:1; if(e.t<=0) rivAttack(e,rg); return; }
  if(e.st==='dash'){ e.vx=Math.cos(e.da)*540; e.vy=Math.sin(e.da)*540; if(Math.random()<.7) part({x:e.x,y:e.y-6,vx:0,vy:0,r:rand(7,11),R:1.5,col:'rgba(90,60,130,.7)',life:.3,k:'smoke',drag:2});
    if(e.t<=0||e.hitWall){ e.st='move'; e.t=rand(1,1.4)*rg; ring(e.x,e.y,8,54,'#9a7cff',.3,5); if(e.rk>=2) ringBullets(e.x,e.y,e.rk>=3?10:8,150,e.dmg*.6,rand(0,1)); } return; } }
function rivAttack(e,rg){ const a=e.da; e.sq=1;
  if(e.wp==='blades'){ e.st='dash'; e.t=.34; sfx('dash',{vol:.45,rate:.8}); return; }
  if(e.wp==='sickle'){ disc(e.x,e.y-6,a,250,e.dmg,{ret:1,r:11}); if(e.rk>=2){ disc(e.x,e.y-6,a+.5,210,e.dmg*.8,{ret:1}); disc(e.x,e.y-6,a-.5,210,e.dmg*.8,{ret:1}); } sfx('dash',{vol:.3,rate:1.5,min:.05}); }
  else if(e.wp==='staff'){ const n=e.rk>=2?4:3; for(let k=0;k<n;k++){ const o=k-(n-1)/2; bullet(e.x,e.y-6,a+o*.55,155,e.dmg*.8,9); G.bl[G.bl.length-1].cv=-o*.8; } tone(820,.14,'sine',.05,1200); }
  else { const n=e.rk>=2?5:3; for(let k=0;k<n;k++) bullet(e.x,e.y-6,a+(k-(n-1)/2)*.2,260,e.dmg*.8,6); sfx('shot1',{vol:.35,rate:.75,min:.05}); }
  e.st='move'; e.t=rand(1,1.4)*rg; }
function rivFlee(e){ const r=rivMeta(); e.dead=true; burst(e.x,e.y,['#4a3a5e','#9a7cff','#fff'],22,260,{k:'chunk'}); for(let i=0;i<6;i++) part({x:e.x+rand(-10,10),y:e.y+rand(-10,10),vx:rand(-30,30),vy:rand(-50,-10),r:rand(9,14),R:1.8,col:'rgba(70,50,100,.85)',life:rand(.5,.8),k:'smoke',drag:2});
  r.rk=Math.min(3,r.rk+1); r.last='flee'; saveMeta(); G.riv.res='flee'; G.riv.txt='entkommen · jetzt '+RIV_T[r.rk];
  G.say={e:{x:e.x,y:e.y,r:e.r,z:0},text:'Zu langsam! Bis bald!',t:0,life:2.2}; banner(r.n+' ist entkommen',r.rk>=3?'Er ist jetzt '+RIV_T[3]:'Beim nächsten Mal ist er stärker'); sfx('dash',{vol:.5,rate:.7}); }
function rivWin(e){ const r=rivMeta(); r.w++; r.last='win'; r.rk=Math.max(1,r.rk-1); G.riv.res='win'; const fin=r.w>=3; gotChest(fin?3:1,e);
  G.say={e:{x:e.x,y:e.y,r:e.r,z:0},text:fin?'Du bist besser … nimm das.':'Das … zählt nicht!',t:0,life:2.4};
  if(fin){ G.riv.txt=r.n+' gibt auf · Königstruhe'; META.rivDone=(META.rivDone||0)+1; META.rivOld=r.n; META.riv=null; banner(r.n+' gibt auf!','Königstruhe · irgendwann kommt ein neuer Rivale'); sfx('levelup',{vol:.5}); }
  else { G.riv.txt='besiegt · '+r.w+'/3 Siege · Goldtruhe'; banner(r.n+' besiegt!','Noch '+(3-r.w)+(3-r.w===1?' Sieg':' Siege')+', dann gibt er auf'); }
  saveMeta(); }
function rivLose(){ const r=rivMeta(); r.rk=Math.min(3,r.rk+1); r.last='kill'; G.riv.res='kill'; G.riv.txt=r.n+' hat gewonnen · jetzt '+RIV_T[r.rk]; saveMeta(); }
function rivCanvas(){ const c=document.createElement('canvas'); c.width=c.height=192; const g=c.getContext('2d'), o=cx; cx=g; c.style.width='110px'; g.scale(2,2); g.translate(44,60); g.scale(1.3,1.3); const e={x:P.x,r:16,vx:0,vy:0,id:1,face:1,sq:0,rk:2,wp:eqWpn(),st:'move',life:0,flee:20,noName:1}; rivDraw(e,'',false); cx=o; return c; }
function rivDraw(e,col,fl){ cx.scale(1.15,1.15); const r=e.r, t=G?G.time:0, F=c=>fl?'#fff':c, mv=Math.hypot(e.vx,e.vy)>20, wk=mv?Math.sin(t*16+e.id):0, f=e.face||1, lx=clamp((P.x-e.x)/60,-1,1)*2.4;
  if(!fl){ cx.fillStyle='rgba(120,80,200,.2)'; cx.beginPath(); cx.arc(0,-2,r*1.55+Math.sin(t*5)*2,0,TAU); cx.fill(); }
  cx.lineJoin='round'; cx.lineCap='round'; ell(-6,11+wk*2.5,4.8,3.6,F('#2e2440'),2.5); ell(6,11-wk*2.5,4.8,3.6,F('#2e2440'),2.5);
  cx.save(); cx.translate(0,-2-(mv?Math.abs(wk)*2:0)); const sq=1+e.sq*.15; cx.scale(sq,2-sq);
  circ(0,0,14.5,F('#4a3a5e'),3.2); if(!fl) ell(0,5,9,5.5,'#5e4c76',0);
  cx.strokeStyle=OUT; cx.lineWidth=5; cx.beginPath(); cx.moveTo(0,-13); cx.quadraticCurveTo(1,-20,3,-23); cx.stroke(); cx.strokeStyle=F('#6a4a8a'); cx.lineWidth=2.5; cx.stroke();
  const sw=Math.sin(t*4+1)*.15; ell(-4,-24,6,3.4,F('#7a4aa0'),2.5,-.5+sw); ell(9,-24,6.5,3.6,F('#7a4aa0'),2.5,.45+sw);
  for(const ex of [-5,5]){ if(!fl){ cx.fillStyle='rgba(255,80,110,.35)'; cx.beginPath(); cx.arc(ex+lx,-3,4.8,0,TAU); cx.fill(); } ell(ex+lx,-3,2.6,2.2,F('#ff5a7a'),0); }
  cx.strokeStyle=OUT; cx.lineWidth=2.4; cx.beginPath(); cx.moveTo(-9+lx,-9.5); cx.lineTo(-2+lx,-6.5); cx.moveTo(9+lx,-9.5); cx.lineTo(2+lx,-6.5); cx.stroke();
  cx.lineWidth=2; cx.beginPath(); cx.arc(lx*.5,2.5,4,.25,Math.PI-.25); cx.stroke();
  cx.fillStyle=F(RIV_C[e.rk||1]); cx.strokeStyle=OUT; cx.lineWidth=2.2; rrect(cx,-11,7,22,5,2.5); cx.fill(); cx.stroke();
  cx.beginPath(); cx.moveTo(-6*f,10); cx.quadraticCurveTo(-13*f,15+Math.sin(t*8)*2,-18*f,12+Math.sin(t*9)*3); cx.lineTo(-12*f,8.5); cx.closePath(); cx.fill(); cx.stroke();
  cx.restore();
  cx.save(); const wa=e.st==='aim'||e.st==='dash'?e.da:(f<0?Math.PI:0); cx.translate(Math.cos(wa)*17,-2+Math.sin(wa)*12); cx.rotate(wa); cx.strokeStyle=OUT; cx.lineWidth=2.4; cx.fillStyle=F('#8a6ad8');
  if(e.wp==='bow'){ cx.beginPath(); cx.arc(-4,0,11,-1.2,1.2); cx.lineWidth=5; cx.stroke(); cx.strokeStyle=F('#8a6ad8'); cx.lineWidth=2.6; cx.stroke(); cx.strokeStyle='rgba(255,255,255,.6)'; cx.lineWidth=1; cx.beginPath(); cx.moveTo(-4+Math.cos(-1.2)*11,Math.sin(-1.2)*11); cx.lineTo(-4+Math.cos(1.2)*11,Math.sin(1.2)*11); cx.stroke(); }
  else if(e.wp==='sickle'){ cx.beginPath(); cx.arc(0,0,9,-2.2,1.2); cx.arc(3,-2,6,1.2,-2.2,true); cx.closePath(); cx.fill(); cx.stroke(); }
  else if(e.wp==='staff'){ cx.lineWidth=5; cx.beginPath(); cx.moveTo(-8,0); cx.lineTo(8,0); cx.stroke(); cx.strokeStyle=F('#6a4a3a'); cx.lineWidth=2.6; cx.stroke(); circ(10,0,4.5,F('#ff5a7a'),2); }
  else { for(const o of [-4,4]){ cx.beginPath(); cx.moveTo(-3,o); cx.lineTo(11,o*.6); cx.lineTo(-1,o+2*Math.sign(o)); cx.closePath(); cx.fill(); cx.stroke(); } }
  cx.restore();
  if(fl||e.noName) return; const ny=-r*3.05, rem=Math.max(0,1-e.life/e.flee); cx.font='700 11px Fredoka, ui-rounded, sans-serif'; cx.textAlign='center'; cx.textBaseline='middle'; cx.lineWidth=3; cx.strokeStyle=OUT; cx.fillStyle=RIV_C[e.rk||1];
  const nm=(G.riv&&G.riv.n)||''; cx.strokeText(nm,4,ny); cx.fillText(nm,4,ny); const tw=cx.measureText(nm).width; cx.lineWidth=2;
  cx.fillStyle='rgba(20,14,30,.6)'; cx.beginPath(); cx.arc(-tw/2-5,ny,5,0,TAU); cx.fill(); cx.fillStyle=rem<.25?'#ff6a5a':'#e8e0ff'; cx.beginPath(); cx.moveTo(-tw/2-5,ny); cx.arc(-tw/2-5,ny,4.2,-Math.PI/2,-Math.PI/2+TAU*rem); cx.closePath(); cx.fill();
  for(let k=0;k<(e.rk||1);k++) star(4-((e.rk||1)-1)*5+k*10,ny-12,3.6); }
