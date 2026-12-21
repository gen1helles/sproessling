'use strict';
// Wildnis: Ablauf eines Ausflugs (Wildwald → 3 Gruft-Räume → Moderfürst), Eigenschaften, Beute am Boden, Zeichnen.
// Haken im Spiel-Code: newRun, recalc, loadRoom, modeRoom/-Banner/-Clear, mkEnemy, applyHit, damage, kill, update, phaseLogic, render, hud, endRun.
let wTierSel=0;
function wildInit(){ const s=wildSave(), ag=wildAff(s.eq), B=beatenCh(), lay=[0,1,2,3,4,5,6,7].sort(()=>Math.random()-.5).slice(0,3);
  G.wild={tier:clamp(wTierSel||s.maxT,1,s.maxT),top:B.length?Math.max(...B):0,A:ag.A,B:ag.B,sr:2,hk:.8,drops:[],got:[],camps:[],dd:0,ft:0,hS:0,hT:0,stT:0,wardT:0,rc:0,
    rule:pick(WDRULES),lay,mir:lay.map(()=>Math.random()<.5),pre:false,spring:null,secret:null,gate:null};
  G.mlen=5; G.beetles=2; if(s.eq.w) G.wpn=s.eq.w.wt; }
function wildRecalc(){ const B=G.wild.B; P.atk*=1+B.atk/100; P.maxHp=Math.round(P.maxHp*(1+B.hp/100)); P.critC+=B.crit/100; }
// Gegnerstärke: höchstes geschafftes Kapitel als Maßstab, Stufe +18 % Leben / +10 % Schaden.
function wildMul(d){ const W=G.wild, ch=CHAPTERS[W.top], t=W.tier;
  return {h:d.boss?1:(1+ch.hpr*W.sr)*ch.hp*(1+.18*(t-1))*W.hk, d:(1+ch.dmr*W.sr)*ch.dmg*(1+.1*(t-1))}; }
function wildMk(e){ const sk=(G.room===0?WSKIN:WSKIN2)[e.type]; if(sk&&!e.boss){ e.col=sk.col; if(sk.skin) e.skin=sk.skin; } }
function wChamp(e){ e.champ=pick(['armor','fast','burst']); e.hp*=1.8; e.maxHp=e.hp; e.r=Math.round(e.r*1.2); e.dmg*=1.15; }
function wildRoom(i){ const W=G.wild; CH_I=0; G.mx=1; G.gmul=.5; G.mmod=null; G.mh=1;
  if(i===0){ G.mdef={exp:true,cols:23,rn:40,rows:WMAP}; C=PAL_WILD; W.sr=2; W.hk=.5; }
  else { C=PAL_GRUFT; W.hk=i>=4?1:W.rule.k==='tough'?.8:W.rule.k==='swarm'?.45:.6; W.sr=i<4?3+i*2:10; G.mdef=i<4?wPrep(WROOMS[W.lay[i-1]],W.mir[i-1]):wPrep(WBOSSR,false); for(const d of W.drops.splice(0)) wTake(d.it,true); }
  W.pre=i===1; }
function wildBanner(boss){ const W=G.wild, i=G.room;
  if(i===0){ banner('Wildwald','Stufe '+W.tier+' · Irgendwo liegt der Eingang zur Gruft'); wildGebiet(); return; }
  if(boss){ const f=freeNear(RW/2,T*4.5), e=mkEnemy('boss6',f.x,f.y,0), est=P.atk/P.interval*(1+P.critC*(P.critM-1))*WP().dm, dps=clamp(W.ft>8?W.dd/W.ft:est,est*.6,est*3);
    e.hp=e.maxHp=Math.round(dps*50*(1+.04*(W.tier-1))); e.spawnT=2.1; G.en.push(e); G.intro={t:0}; banner('Moderfürst','Herr der Wurzelgruft'); if(G.banner) G.banner.life=2.9; return; }
  banner('Wurzelgruft '+i+' / 3',i===1?W.rule.n+': '+W.rule.d:''); G.waves=1+(W.rule.k==='swarm'?1:0);
  if(W.rule.k==='elite'){ const f=freeNear(RW/2,T*3); G.en.push(mkEnemy('elite',f.x,f.y,G.en.length)); }
  for(const e of G.en) if(!e.boss&&e.type!=='elite'&&Math.random()<.1+.03*W.tier) wChamp(e); }
function wildGebiet(){ const W=G.wild, slots=['1','2','3','4','5','7'].map(c=>wMarks(c)[0]).sort(()=>Math.random()-.5);
  slots.slice(0,3).forEach((p,ci)=>{ const n=5+Math.min(3,(W.tier-1)>>1)+(ci?1:0), ty={1:pick(WPOOL[1]),2:pick(WPOOL[2]),3:pick(WPOOL[3])}, ids=[];
    for(let k=0;k<n;k++){ const cls=k===0?3:k%2?2:1, a=k/n*TAU, d=k?rand(46,74):0, f=freeNear(p.x+Math.cos(a)*d,p.y+Math.sin(a)*d), e=mkEnemy(ty[cls],f.x,f.y,k); G.en.push(e); ids.push(e.id); }
    W.camps.push({x:p.x,y:p.y,ids,st:0,k:'camp'}); });
  { const p=slots[3], ids=[], e=mkEnemy('elite',p.x,p.y,0); G.en.push(e); ids.push(e.id);
    for(const s of [-1,1]){ const f=freeNear(p.x+s*58,p.y+24), m=mkEnemy(pick(WPOOL[3]),f.x,f.y,1); wChamp(m); G.en.push(m); ids.push(m.id); }
    W.camps.push({x:p.x,y:p.y,ids,st:0,k:'elite'}); }
  let n=0; for(let q=0;q<80&&n<4;q++){ const f=freeNear(rand(60,RW-60),rand(T*6,RH-T*13)); if(Math.hypot(f.x-P.x,f.y-P.y)<420||W.camps.some(c=>Math.hypot(c.x-f.x,c.y-f.y)<230)) continue; n++;
    const t=pick(WPOOL[pick([1,2])]); for(const s of [-1,1]){ const g=freeNear(f.x+s*24,f.y); G.en.push(mkEnemy(t,g.x,g.y,0)); } }
  const sp=wMarks('6')[0]; W.spring={x:sp.x,y:sp.y,used:false}; const sc=pick(wMarks('9')); W.secret={x:sc.x,y:sc.y,open:false}; W.gate={x:RW/2,y:T*.4}; }
function wildClear(){ const W=G.wild; if(Math.random()<.35*wLuck()) wDrop(RW/2,RH*.42,wItem(W.tier,{boost:wLuck()-1})); }
const wLuck=()=>1+((G.wild.A.luck||0)/100)+(G.wild.rule.k==='tough'&&G.room>0?.5:0);
function wildKill(e){ const W=G.wild, A=W.A, lv=W.tier, lk=wLuck();
  if(!e.boss){ if(A.leech) heal(P.maxHp*A.leech/100,true); if(A.hunt){ W.hS=Math.min(3,W.hS+1); W.hT=3; } }
  if(e.boss){ wDrop(e.x-24,e.y,wItem(lv,{r:Math.random()<.25?4:3})); wDrop(e.x+24,e.y,wItem(lv,{boost:1.5*lk})); return; }
  if(e.type==='elite'){ const it=wItem(lv,{boost:1.5*lk}); if(it.r<2) Object.assign(it,wItem(lv,{r:2,slot:it.slot})); wDrop(e.x,e.y,it); return; }
  if(Math.random()<(e.champ?.3:.045)*lk) wDrop(e.x,e.y,wItem(lv,{boost:lk-1})); }
function wildHitMul(e){ const W=G.wild, A=W.A; let m=1;
  if(A.still&&W.stT>=1) m*=1+A.still/100; if(A.exec&&e.hp<e.maxHp*.35) m*=1+A.exec/100; if(A.giant&&(e.boss||e.mid||e.type==='elite'||e.champ)) m*=1+A.giant/100;
  if(A.fury&&P.hp<P.maxHp*.4) m*=1+A.fury/100; if(A.first&&e.hp>=e.maxHp) m*=1+A.first/100; return m; }
function wildAs(){ const W=G.wild, A=W.A; return 1+(W.hT>0?(A.hunt||0)*W.hS/100:0)+(A.fury&&P.hp<P.maxHp*.4?A.fury/100:0); }
function wildOnHit(e,crit,dmg){ const A=G.wild.A; if(e.dead) return;
  if(A.burn){ e.burn=Math.max(e.burn,3); e.burnDps=Math.max(e.burnDps,P.atk*A.burn/100); }
  if(crit&&A.frost&&!e.boss) e.slow=Math.max(e.slow||0,A.frost);
  if(A.chain&&Math.random()<A.chain/100) chain(e,dmg*.6,1); }
function wildDD(e,dmg){ if(G.room>0&&G.room<4) G.wild.dd+=Math.min(dmg,Math.max(0,e.hp)); }
// Wanderschuss: im Laufen schießen, langsamer als im Stand.
function wildRunShoot(dt){ const W=G.wild; if(!W.A.run||G.wpn==='blades'||!P.moving||G.phase!=='fight'){ W.rc=0; return; }
  W.rc+=dt*W.A.run/100*wildAs(); if(W.rc<P.interval) return; const t=findTarget(); if(!t){ W.rc=P.interval; return; } P.target=t; P.aim=Math.atan2(t.y-P.y,t.x-P.x); fire(); W.rc-=P.interval; }
function wildLogic(dt){ const W=G&&G.wild; if(!W||state!=='play') return;
  if(!P.moving) W.stT+=dt; else W.stT=0; if(W.hT>0){ W.hT-=dt; if(W.hT<=0) W.hS=0; }
  if(W.A.ward&&G.phase==='fight'){ if(!(P.shield>0)){ W.wardT+=dt; if(W.wardT>=W.A.ward){ W.wardT=0; P.shield=1; ring(P.x,P.y-4,10,30,'#c98a4a',.35,5); sfx('shatter',{vol:.22,rate:.8}); } } else W.wardT=0; }
  if(G.room>0&&G.room<4&&G.phase==='fight'&&G.en.some(e=>!e.dead&&e.spawnT<=0)) W.ft+=dt;
  for(let i=W.drops.length-1;i>=0;i--){ const d=W.drops[i]; d.t+=dt; if(d.t>.55&&Math.hypot(P.x-d.x,P.y-d.y)<30&&wTake(d.it,true)) W.drops.splice(i,1); }
  if(G.room!==0) return;
  for(const c of W.camps){ if(c.st===2) continue; const al=G.en.filter(e=>!e.dead&&c.ids.includes(e.id)); if(c.st===0&&al.some(e=>!e.sleep)) c.st=1; if(!al.length){ c.st=2; wCampDone(c); } }
  const sp=W.spring; if(!sp.used&&Math.hypot(P.x-sp.x,P.y-sp.y)<40){ sp.used=true; heal(P.maxHp*.5); ring(sp.x,sp.y,10,90,'#7fe8ff',.5,6); burst(sp.x,sp.y,['#7fe8ff','#fff'],20,240); sfx('bell',{vol:.5,rate:1.4}); num(P.x,P.y-34,0,{s:'Erfrischt',col:'#7fe8ff',size:18}); }
  const sc=W.secret; if(!sc.open&&Math.hypot(P.x-sc.x,P.y-sc.y)<36){ sc.open=true; const it=wItem(W.tier,{boost:2}); if(it.r<2) Object.assign(it,wItem(W.tier,{r:3,slot:it.slot})); wDrop(sc.x,sc.y+18,it); dropGems(sc.x,sc.y,10,80); banner('Geheimversteck!',''); sfx('bell',{vol:.6,rate:1.2}); burst(sc.x,sc.y,['#ffe27a','#fff'],26,280); }
  if(!G.trans&&P.y<T*.8&&Math.abs(P.x-W.gate.x)<T*1.4){ G.trans={t:0,out:true}; sfx('open',{vol:.5,rate:.7}); tone(90,.8,'sawtooth',.05,50); } }
function wCampDone(c){ const W=G.wild; dropGems(c.x,c.y,c.k==='elite'?14:8,80); heal(P.maxHp*.08,true);
  if(c.k==='camp'){ const it=wItem(W.tier,{boost:.6*wLuck()}); if(it.r<2&&Math.random()<.5) Object.assign(it,wItem(W.tier,{r:2,slot:it.slot})); wDrop(c.x,c.y,it); }
  const left=W.camps.filter(q=>q.st<2).length; banner(c.k==='elite'?'Elite besiegt!':'Lager geräumt!',left?'Noch '+left+' im Wildwald':'Der Wildwald ist still'); sfx('clear',{vol:.5}); }
function wDrop(x,y,it){ const f=freeNear(x,y); G.wild.drops.push({x:f.x,y:f.y,it,t:0}); if(it.r>=3){ ring(f.x,f.y,8,60,RAR[it.r].c,.5,6); sfx('bell',{vol:.45,rate:it.r>=4?1.5:1.2}); } else sfx('gem',{vol:.4,rate:.8}); }
function wTake(it,fx){ const s=wildSave(); if(s.bag.length>=WBAG){ if(fx&&!G.wild.full){ G.wild.full=1; toast('Beutel voll – zerlege etwas in der Wildnis-Übersicht'); } return false; }
  s.bag.unshift(it); wildStore(s); G.wild.got.push(it);
  if(fx){ num(P.x,P.y-38,0,{s:RAR[it.r].n+' · '+wName(it),col:RAR[it.r].c,size:it.r>=3?21:17}); sfx('coins',{vol:.4,rate:1.2});
    if(it.r>=4){ ring(P.x,P.y,10,120,RAR[4].c,.6,8); burst(P.x,P.y,[RAR[4].c,'#fff','#ffe9a0'],30,320); vibe([20,30,40]); } }
  return true; }
function wildEnd(win){ const W=G.wild; for(const d of W.drops.splice(0)) wTake(d.it,false); state='end'; showHud(false); if(G.pet) saveMeta();
  const s=wildSave(); s.runs++; if(win){ s.wins++; if(W.tier>=s.maxT) s.maxT=Math.min(10,s.maxT+1); }
  s.last={win:!!win,tier:W.tier,room:G.room,got:W.got.map(i=>i.id),t:Math.round(G.time||0),k:G.kills}; wildStore(s); wildOpen(true); }
const wildRoomTxt=()=>G.room===0?'Wildwald':G.room>=4?'Boss':'Gruft '+G.room+'/3';

/* ---------- Zeichnen ---------- */
function drawWild(){ const W=G.wild; if(!W) return; const t=G.time;
  if(G.room===0){ const g=W.gate;
    cx.fillStyle='#1b130d'; cx.strokeStyle=OUT; cx.lineWidth=3; cx.beginPath(); cx.moveTo(g.x-58,T*1.2); cx.quadraticCurveTo(g.x-56,-T*.9,g.x,-T*.9); cx.quadraticCurveTo(g.x+56,-T*.9,g.x+58,T*1.2); cx.closePath(); cx.fill(); cx.stroke();
    cx.strokeStyle='#6a4a2a'; cx.lineWidth=7; cx.lineCap='round'; for(const s of [-1,1]){ cx.beginPath(); cx.moveTo(g.x+s*60,T*1.3); cx.quadraticCurveTo(g.x+s*44,T*.2,g.x+s*14,-T*.6); cx.stroke(); } cx.lineCap='butt';
    for(const s of [-1,1]){ const a=.55+.45*Math.sin(t*2.3+s); cx.fillStyle='rgba(255,190,90,'+a.toFixed(2)+')'; cx.beginPath(); cx.arc(g.x+s*11,T*.15,3.2,0,TAU); cx.fill(); }
    if(Math.hypot(P.x-g.x,P.y-g.y)<300) wLabel(g.x,T*1.9,'Wurzelgruft');
    for(const c of W.camps){ wCampDraw(c,t); }
    const sp=W.spring; cx.fillStyle='rgba(0,0,0,.2)'; cx.beginPath(); cx.ellipse(sp.x,sp.y+6,30,12,0,0,TAU); cx.fill(); cx.fillStyle='#8e846f'; cx.strokeStyle=OUT; cx.lineWidth=3; cx.beginPath(); cx.ellipse(sp.x,sp.y,28,13,0,0,TAU); cx.fill(); cx.stroke();
    cx.fillStyle=sp.used?'#3a6a78':'#5fd0f0'; cx.beginPath(); cx.ellipse(sp.x,sp.y-1,20,8,0,0,TAU); cx.fill(); if(!sp.used){ cx.strokeStyle='rgba(255,255,255,.7)'; cx.lineWidth=2; const r=(t*14)%16; cx.beginPath(); cx.ellipse(sp.x,sp.y-1,4+r,2+r*.4,0,0,TAU); cx.stroke(); }
    const sc=W.secret; cx.fillStyle='rgba(0,0,0,.22)'; cx.beginPath(); cx.ellipse(sc.x,sc.y+10,18,7,0,0,TAU); cx.fill(); cx.fillStyle='#7a5232'; cx.strokeStyle=OUT; cx.lineWidth=3; rrect(cx,sc.x-14,sc.y-12,28,22,6); cx.fill(); cx.stroke(); cx.fillStyle='#a87a4a'; cx.beginPath(); cx.ellipse(sc.x,sc.y-12,14,5,0,0,TAU); cx.fill(); cx.stroke();
    if(!sc.open){ const a=.5+.5*Math.sin(t*5); cx.fillStyle='rgba(255,236,150,'+a.toFixed(2)+')'; cx.beginPath(); cx.arc(sc.x+8,sc.y-18,2.6,0,TAU); cx.arc(sc.x-6,sc.y-22,1.8,0,TAU); cx.fill(); } }
  for(const d of W.drops){ const c=RAR[d.it.r].c, b=Math.sin(t*3+d.x)*2.5, pop=Math.min(1,d.t/.35), y=d.y-Math.sin(pop*Math.PI)*22;
    if(d.it.r>=2){ const h=d.it.r>=4?110:d.it.r>=3?80:56, gr=cx.createLinearGradient(0,d.y-h,0,d.y); gr.addColorStop(0,c+'00'); gr.addColorStop(1,c+'99'); cx.fillStyle=gr; cx.fillRect(d.x-7,d.y-h,14,h); }
    cx.fillStyle='rgba(0,0,0,.25)'; cx.beginPath(); cx.ellipse(d.x,d.y+8,11,4,0,0,TAU); cx.fill();
    cx.fillStyle=c; cx.strokeStyle=OUT; cx.lineWidth=3; cx.beginPath(); cx.moveTo(d.x-9,y+6+b); cx.quadraticCurveTo(d.x-12,y-6+b,d.x-4,y-9+b); cx.lineTo(d.x+4,y-9+b); cx.quadraticCurveTo(d.x+12,y-6+b,d.x+9,y+6+b); cx.closePath(); cx.fill(); cx.stroke();
    cx.fillStyle='#fffaf0'; cx.fillRect(d.x-5,y-11+b,10,3); }
}
function wCampDraw(c,t){ const x=c.x, y=c.y+30;
  if(c.k==='elite'){ cx.strokeStyle=OUT; cx.lineWidth=3; cx.fillStyle='#5a3a22'; cx.fillRect(x-30,y-46,4,46); cx.strokeRect(x-30,y-46,4,46); cx.fillStyle=c.st===2?'#7a6a5a':'#b8382a'; cx.beginPath(); cx.moveTo(x-26,y-44); cx.quadraticCurveTo(x-10,y-40+Math.sin(t*4)*3,x+2,y-36); cx.lineTo(x-26,y-28); cx.closePath(); cx.fill(); cx.stroke(); return; }
  cx.fillStyle='rgba(0,0,0,.22)'; cx.beginPath(); cx.ellipse(x,y+4,20,7,0,0,TAU); cx.fill();
  cx.strokeStyle=OUT; cx.lineWidth=3; cx.fillStyle='#6a4426'; for(const s of [-1,1]){ cx.save(); cx.translate(x,y); cx.rotate(s*.35); rrect(cx,-15,-3,30,7,3); cx.fill(); cx.stroke(); cx.restore(); }
  if(c.st<2){ const f=1+.12*Math.sin(t*11+x); cx.fillStyle='#ff8a2b'; cx.beginPath(); cx.moveTo(x-9,y-2); cx.quadraticCurveTo(x-8,y-16*f,x,y-24*f); cx.quadraticCurveTo(x+8,y-16*f,x+9,y-2); cx.closePath(); cx.fill(); cx.fillStyle='#ffe066'; cx.beginPath(); cx.moveTo(x-4,y-2); cx.quadraticCurveTo(x,y-14*f,x+4,y-2); cx.fill(); }
  else if(Math.random()<.05) part({x:x+rand(-4,4),y:y-6,vx:rand(-6,6),vy:-24,r:rand(3,5),col:'#8a8a8a',life:1,k:'smoke',drag:1}); }
function wLabel(x,y,s){ cx.font='700 15px Fredoka,sans-serif'; cx.textAlign='center'; cx.lineWidth=4; cx.strokeStyle=OUT; cx.strokeText(s,x,y); cx.fillStyle='#ffe2a8'; cx.fillText(s,x,y); }
function wildMini(x0,y0,k,w,h){ const W=G.wild;
  for(const c of W.camps){ cx.fillStyle=c.st===2?'#6a6a6a':c.k==='elite'?'#ff9a3a':'#ff5a4a'; cx.fillRect(x0+c.x/T*k-3,y0+c.y/T*k-3,6,6); }
  cx.fillStyle='#ffe27a'; cx.fillRect(x0+W.gate.x/T*k-4,y0,8,4);
  for(const d of W.drops){ cx.fillStyle=RAR[d.it.r].c; cx.fillRect(x0+d.x/T*k-2,y0+d.y/T*k-2,4,4); }
  cx.fillStyle='#ffd23f'; cx.fillRect(x0+P.x/T*k-2,y0+P.y/T*k-2,4,4); cx.globalAlpha=1;
  const cp=W.camps.filter(c=>c.k==='camp'), el=W.camps.find(c=>c.k==='elite'), left=cp.filter(c=>c.st<2).length; cx.font='700 12px Fredoka,sans-serif'; cx.textAlign='right'; cx.lineWidth=3; cx.strokeStyle=OUT; const tx='Lager '+(cp.length-left)+'/'+cp.length+(el&&el.st===2?' · Elite ✓':''); cx.strokeText(tx,x0+w,y0+h+16); cx.fillStyle='#fff'; cx.fillText(tx,x0+w,y0+h+16); }
