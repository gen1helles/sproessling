'use strict';
// Weggabelung K9, Türen, Händler, loadRoom, saveRun/resumeRun, Wellen, Geheimräume, spawnRoom, mkEnemy
/* ---------- Weggabelung (Spezial-Kapitel 9): nach jedem Raum zwischen 2–3 Türen wählen ---------- */
const PTY={fight:{n:'Kampf',s:'',c:'#f2ead2'},elite:{n:'Gefahr',s:'+ Truhe',c:'#ff9a7a'},curse:{n:'Fluch',s:'',c:'#d6a8ff'},rest:{n:'Rast',s:'Lagerfeuer',c:'#ffc04a'},treasure:{n:'Schatz',s:'Kristalle',c:'#8ff0ff'},shop:{n:'Händler',s:'Tauschen',c:'#ffe066'},mid:{n:'Wächter',s:'Zwischenboss',c:'#ff7a7a'},boss:{n:'',s:'',c:'#fff'}};
const MUTS={dark:{n:'Finsternis',d:'Nur ein Lichtkreis um dich'},ice:{n:'Raureif',d:'Rutschige Eisflächen'},mirror:{n:'Spiegelwelt',d:'Alle Geschosse prallen einmal ab'},swarm:{n:'Schwarm',d:'Eine Gegnerwelle mehr'}};
const isPath=()=>!!(G&&!G.mode&&chap().path);
const mirOn=()=>(G.mode==='week'&&G.wr==='mirror')||G.mut==='mirror';
function pathDef(i){ const ch=chap(), N=ch.rooms.length; if(!G.pth) G.pth={hist:[],used:[],cnt:{},cur:null,nx:null,doors:null}; const Q=G.pth;
  let c=(Q.nx&&Q.nx.i===i)?Q.nx:(Q.cur&&Q.cur.i===i)?Q.cur:null; const fresh=c!==Q.cur;
  if(i===0) c={i,ty:'start'}; else if(i===ch.midI) c={i,ty:'mid'}; else if(i===N-1) c={i,ty:'boss'}; else if(!c||c.ty==='mid'||c.ty==='boss') c={i,ty:'fight'};
  const late=i>ch.midI, pool=late?R9B:R9A, pk=late?'b':'a';
  if((c.ty==='fight'||c.ty==='curse')&&c.L==null){ const ok=pool.map((_,k)=>k).filter(k=>!Q.used.includes(pk+k)); c.L=ok.length?ok[(Math.random()*ok.length)|0]:(Math.random()*pool.length)|0; Q.used.push(pk+c.L); if(Q.used.length>6) Q.used.shift(); }
  if(c.ty==='elite'&&c.L==null) c.L=(Math.random()*R9E.length)|0;
  if(fresh&&i>0){ Q.hist.push(c.ty); Q.cnt[c.ty]=(Q.cnt[c.ty]||0)+1; }
  Q.cur=c; Q.nx=null; Q.doors=null;
  return {start:ch.rooms[0],mid:ch.rooms[ch.midI],boss:ch.rooms[N-1],rest:R9C,treasure:R9T,shop:R9S}[c.ty]||(c.ty==='elite'?R9E[c.L]:pool[c.L]); }
function pathDoors(){ const Q=G.pth; if(Q.doors) return Q.doors; const ch=chap(), N=ch.rooms.length, i=G.room+1; let L;
  if(i>=N-1||i===ch.midI) L=[{ty:i===ch.midI?'mid':'boss'}];
  else { const cnt=Q.cnt, last=Q.hist[Q.hist.length-1], pre=i===ch.midI-1||i===N-2;
    const w={fight:5,elite:i>=1?2.3:0,curse:i>=2?2.5:0,rest:i>=4&&last!=='rest'&&(cnt.rest||0)<2?(pre?4:.9):0,treasure:i>=2&&last!=='treasure'&&(cnt.treasure||0)<2?1.3:0,shop:i>=3&&last!=='shop'&&(cnt.shop||0)<2?(pre?2.5:1.3):0};
    const n=i>=3&&i%3===0?3:2; L=[];
    while(L.length<n){ let tot=0; for(const k in w) tot+=w[k]; if(tot<=0) break; let r=Math.random()*tot, ty='fight'; for(const k in w){ if(!w[k]) continue; r-=w[k]; if(r<=0){ ty=k; break; } } w[ty]=0; L.push({ty}); }
    if(!L.some(d=>d.ty==='fight'||d.ty==='elite'||d.ty==='curse')) L[0]={ty:'fight'};
    const mu=Object.keys(MUTS).sort(()=>Math.random()-.5); for(const d of L) if(d.ty==='curse') d.mut=mu.shift();
    const ord=Object.keys(PTY); L.sort((a,b)=>ord.indexOf(a.ty)-ord.indexOf(b.ty)); }
  const xs=L.length===1?[RW/2]:L.length===2?[T*3.5,T*7.5]:[T*2.5,RW/2,T*8.5]; L.forEach((d,k)=>d.x=xs[k]); return Q.doors=L; }
const doorList=()=>(G&&!G.ante&&isPath()&&G.pth&&G.pth.doors)||(G&&!G.ante&&G.rdo&&RDOORS)||[{x:RW/2}];
/* Gefahren-Tür (v1.8): in normalen Kapiteln manchmal zwei Türen – rechts ein härterer Raum mit garantierter Goldtruhe */
const RDOORS=[{x:RW*.3,ty:'fight'},{x:RW*.7,ty:'elite'}];
function riskOffer(i){ if(G.mode||isPath()||chap().flee||i<2||i+1>=NR()-1||G.camp||chap().camps.includes(i+1)||(G.riskN||0)>=3) return false;
  const rm=(chap().rooms[i+1]||[]).join(''); if(/[GEB]/.test(rm)) return false; return Math.random()<.28; }
function iceMut(){ for(let k=0;k<4;k++){ const c0=1+((Math.random()*(COLS-2))|0), r0=2+((Math.random()*(ROWS-6))|0); for(let r=r0-1;r<=r0+1;r++) for(let c=c0-1;c<=c0+1;c++) if(r>=0&&r<ROWS&&c>=0&&c<COLS&&grid[r][c]===0&&Math.random()<.8) ICE[r][c]=1; } }
function pathClear(){ if(G.rt==='curse'){ G.forceSk=true; G.xtraPick=(G.xtraPick||0)+1; banner('Fluch gebrochen!','Zwei Fähigkeiten warten'); }
  if(G.rt==='treasure'){ G.forceMinor=true; gotChest(Math.random()<.35?1:0,{x:RW/2,y:RH*.4}); } }
function shopPrices(){ const g=chap().gem*(1+.03*G.room); return {sk:Math.round(38*g),heal:Math.round(20*g),hp:Math.round(26*g)}; }
function openShop(){ state='pick'; pickFirst=false; G.banner=null; fillOwn(); const pr=shopPrices();
  $('pickT').textContent='Händler'; $('pickSub').textContent='Du hast '+G.gems+' Kristalle aus diesem Run'; const el=$('cards'); el.innerHTML='';
  const opts=[{id:'shop_sk',r:'S',n:'Fähigkeit',d:'Wähle sofort eine neue Fähigkeit.',ic:'gem',cat:'a',p:pr.sk},{id:'shop_heal',r:'A',n:'Heiltrank',d:'Heilt 35 % deines Lebens.',ic:'heal',cat:'d',p:pr.heal},{id:'shop_hp',r:'A',n:'Wurzeltrunk',d:'+40 max. Leben für diesen Run.',ic:'hp',cat:'d',p:pr.hp},{id:'shop_no',r:'B',n:'Weitergehen',d:'Nichts kaufen, Kristalle behalten.',ic:'speed',cat:'s',p:0}];
  opts.forEach((s,i)=>{ const ok=G.gems>=s.p, b=document.createElement('button'); b.className='card r'+s.r+(ok?'':' off')+(s.p?'':' minor'); b.style.animationDelay=(i*.07)+'s'; b.append(iconCanvas(s.ic,s.cat,128));
    const t=document.createElement('div'); t.innerHTML='<b></b><em class="rar"></em><span></span>'; t.children[0].textContent=s.n; t.children[1].textContent=s.p?(' '+s.p+' Kristalle'):''; t.children[2].textContent=s.d; b.append(t);
    b.onclick=()=>{ if(!ok){ toast('Nicht genug Kristalle'); return; } choose(s,b); }; el.append(b); });
  $('bReroll').hidden=true; show('sPick'); sfx('coins',{vol:.5}); pickLock=performance.now()+450; }
const anteNext=()=>!G.mode&&!G.ante&&G.room===NR()-2;
function loadRoom(i,defer,ante){
  G.room=i; G.rdo=false; G.risk=!ante&&(!!G.riskNx||!!G.qRisk); G.riskNx=false; if(!ante) G.qRisk=false; if(G.risk) G.riskN=(G.riskN||0)+1; G.ante=ante?{t:0,op:0}:null; G.intro=null; if(G.mode) modeRoom(i); if(i>0&&!ante) setTimeout(saveRun,0); const sec=!!G.secIn; G.secIn=false; G.sec=null; G.pz3=null; G.sch=null; const pth=!ante&&isPath(), R=parseRoom(i,ante?ANTE:sec?SECRET:pth?pathDef(i):null); grid=R.g; ICE=R.ice; VENTS=R.vents; envInit(R); G.pz=[]; G.spawns=R.sp; G.exp=R.exp; G.altars=R.alt; G.evt=null; G.altPick=false; G.fog=R.exp?new Uint8Array(COLS*ROWS):null; G.camp=!ante&&!G.mode&&(chap().camps.includes(i)||(pth&&G.pth.cur.ty==='rest')); G.rt=pth?G.pth.cur.ty:null; G.mut=pth?G.pth.cur.mut||null:null; G.forceSk=false; G.forceMinor=false; G.dark=0; G.shopN=null; if(G.mut==='ice') iceMut(); if(pth) pathDoors(); G.campT=0; G.campDone=false;
  G.en=[];G.ar=[];G.bl=[];G.mk=[];G.bm=[];G.zz=[];G.stT=2.5;G.ln=[];G.st=[];G.bo=[];G.npc=null;G.cg=null;G.qs=null;G.rdmg=0;G.sched=[];G.gm=[];G.boss=null;G.hrtRoom=false;G.eliteC=false;G.cs=[];G.bm=[];G.sw=(R.rails||[]).map((l,k)=>({rail:l,x:lerp(l.x0,l.x1,Math.random()),y:l.y,d:k%2?-1:1,rot:0})); initK11(R); initK15(R); initK16(R); initK17(R); initK18(R);
  P.x=RW/2; P.y=RH-T*1.4; P.vx=P.vy=0; P.charge=P.interval; P.shield=MS.shield+(S.rune||0);
  terrDirty=true; calcFlow(); G.cam=camTarget(); 
  if(i>0&&!META.hint1){ META.hint1=1; saveMeta(); } updHint();
  if(ante){ G.phase='door'; G.doorT=0; G.pt=0; banner('Stille …',chap().bossN+' wartet hinter dem Tor'); tone(65,1.6,'sine',.09,48); return; }
  if(sec){ secretStart(); return; }
  if(!defer){ if(G.wild&&G.wild.pre){ G.wild.pre=false; G.phase='pre'; G.xp0=1; setTimeout(()=>{ if(G&&G.wild&&state==='play') openPick(true); },500); } else spawnRoom(); }
}
function saveRun(){ if(G.mode) return; try{ store.set('run',{risk:!!G.risk,riskN:G.riskN||0,tw:G.tw||0,hard:!!G.hard,char:G.char,pb:G.pb||{},pk:G.pk||[],wpn:G.wpn,ci:CH_I,room:G.room,S:Object.assign({},S),hp:P.hp,campHp:P.campHp||0,mn:G.mn||{},gems:G.gems,kills:G.kills,run:G.run,tot:G.tot,chests:G.chests,rerolls:G.rerolls,beetles:G.beetles||0,pth:G.pth||null,disc:!!G.disc,discNew:G.discNew||[],revived:!!G.revived,discP:G.discP||0,t:Date.now()}); }catch(_){} }
function resumeRun(){ const r=store.get('run',null); if(!r) return; newRun(r.ci); show(null); resetSkills(); Object.assign(S,r.S);
  Object.assign(G,{tw:r.tw||0,hard:!!r.hard,char:r.char||META.char||'sprout',pb:r.pb||{},pk:r.pk||[],wpn:r.wpn||'bow',kills:r.kills,gems:r.gems,run:r.run,tot:r.tot,chests:r.chests||[],rerolls:r.rerolls,mn:r.mn||{},pth:r.pth||null,beetles:r.beetles,disc:r.disc,discNew:r.discNew||[],revived:r.revived,discP:r.discP});
  P.campHp=r.campHp; recalc(); P.hp=Math.max(1,Math.min(r.hp,P.maxHp)); G.riskN=(r.riskN||0)-(r.risk?1:0); G.riskNx=!!r.risk; loadRoom(r.room); state='play'; banner('Weiter geht’s','Kapitel '+(r.ci+1)+' · Raum '+(r.room+1)); }
function wavesFor(){ if(G.exp||G.flee||G.mode==='rush') return 0; const sp=G.spawns, boss=G.room===NR()-1, mid=sp.some(s=>s.type===chap().mid); if(G.camp||boss||mid||sp.some(s=>s.type==='elite')||!sp.length) return 0;
  if(G.mode==='arena') return G.room>=8?2:1; if(G.mode==='week') return G.room>=6?2:1;
  const r=G.room; if(chap().path) return r>=9?3:r>=3?2:1; if(CH_I===0) return r>=6?1:0; if(CH_I===1) return r>=12?2:r>=3?1:0; if(CH_I>=3) return r>=12?3:r>=5?2:r>=1?1:0; return r>=13?3:r>=6?2:r>=2?1:0; }
function spawnWave(){ G.waves--; G.waveN=(G.waveN||1)+1; const types=G.spawns.map(s=>s.type).filter(t=>t!=='rsent'), n=Math.max(2,Math.round(types.length*(CH_I>=3?.9:.7)));
  for(let k=0;k<n;k++){ let f=null; const low=k%2===0; for(let q=0;q<24;q++){ const c=freeNear(rand(30,RW-30),low?rand(RH*.55,RH-40):rand(30,RH*.5)); if(Math.hypot(c.x-P.x,c.y-P.y)>150){ f=c; break; } } if(!f) continue;
    let ty=types[(Math.random()*types.length)|0]; if(ty==='garg'&&G.en.filter(o=>!o.dead&&o.type==='garg').length>=3){ const o2=types.filter(t=>t!=='garg'); ty=o2.length?o2[(Math.random()*o2.length)|0]:'charger'; } const e=mkEnemy(ty,f.x,f.y,k); e.spawnT=1.15+k*.06; e.waveE=true; G.en.push(e); }
  tone(180,.4,'sawtooth',.04,90); }
// Geheimräume (v1.9). Hinweise in Stufen (Quelle: Level-Design-Leitfäden zu Geheimnissen): Risse + Funkeln an einer Wand, Treffer klingen hohl
// und lassen Splitter fliegen, nach 6 Treffern (oder 1 s Dagegendrücken nach dem Kampf, für Klingen) bricht sie auf. Belohnung als Bonus, nie Pflicht.
// Dahinter: Schatzkammer (Truhe + Kristalle) oder Platten-Rätsel (Reihenfolge merken → Goldtruhe, sonst Holztruhe).
const SECRET={rn:13,rows:["####...####","#.........#","#..o...o..#","#.........#","#.........#","#.........#","#.........#","#.........#","#.........#","#..o...o..#","#.........#","#.........#","####...####"]};
function secPick(){ const ch=chap(); if(G.mode||G.camp||G.exp||G.flee||ch.rooms[0].exp||G.rt||G.room<2||G.room>=NR()-1||(G.secN||0)>=2||G.spawns.some(s=>s.type===ch.mid||s.type==='elite')) return; if(Math.random()>.13) return;
  const L=[]; for(let r=2;r<ROWS-3;r++) for(let c=0;c<COLS;c++){ if(gAt(c,r)!==1) continue; const nb=[[1,0],[-1,0],[0,1]].filter(([dx,dy])=>gAt(c+dx,r+dy)===0).length; if(nb>=1&&r*T>RH*.15) L.push({c,r}); } if(!L.length) return;
  const q=L[(Math.random()*L.length)|0]; G.sec={c:q.c,r:q.r,hp:6,open:false,push:0}; G.secN=(G.secN||0)+1; }
function secHit(x,y){ const s=G.sec; if(!s||s.open) return; if(Math.floor(x/T)!==s.c||Math.floor(y/T)!==s.r) return; s.hp--; burst(x,y,['#c9b8a0','#8a7e74','#fff'],6,160,{k:'chunk',size:.6}); tone(210+s.hp*25,.08,'square',.04,140); tone(95,.22,'triangle',.07,70); noise(.12,.05,420,'lowpass'); /* hohl */ if(s.hp<=0) secOpen(); }
function secOpen(){ const s=G.sec; s.open=true; grid[s.r][s.c]=0; terrDirty=true; calcFlow(); const x=s.c*T+T/2, y=s.r*T+T/2; burst(x,y,['#c9b8a0','#8a7e74','#ffe9a0'],26,320,{k:'chunk'}); shake(.3); sfx('boom',{vol:.5,rate:1.2}); sfx('bell',{vol:.45,rate:1.6}); banner('Ein Geheimgang!',''); }
function secretStart(){ META.st=META.st||{}; META.st.secret=(META.st.secret||0)+1; G.phase='door'; G.doorT=0; G.pt=0; G.en=[]; const puz=Math.random()<.5; banner('Geheimraum',''); sfx('bell',{vol:.5,rate:1.3});
  if(puz){ const pos=[[T*2.5,RH*.45],[RW/2,RH*.3],[RW-T*2.5,RH*.45],[RW/2,RH*.62]].sort(()=>Math.random()-.5).slice(0,3); G.pz3={pl:pos.map(([x,y])=>({x,y,on:0})),ord:[0,1,2].sort(()=>Math.random()-.5),step:0,show:-2.2,done:false}; }
  else { G.sch={x:RW/2,y:RH*.42,t:Math.random()<.4?1:0,open:false}; dropGems(RW/2,RH*.5,Math.round(10*chap().gem),120,24); } }
function secretLogic(dt){
  const s=G.sec; if(s&&!s.open&&G.phase!=='fight'&&Math.hypot(P.x-(s.c*T+T/2),P.y-(s.r*T+T/2))<T*.95){ s.push+=dt; if(s.push>1) secOpen(); } else if(s) s.push=0;
  if(s&&s.open&&!s.used&&G.phase==='door'&&!G.trans&&Math.hypot(P.x-(s.c*T+T/2),P.y-(s.r*T+T/2))<T*.6){ s.used=true; G.secGo=true; G.trans={t:0,out:true}; sfx('open',{vol:.5}); }
  const z=G.pz3; if(z&&!z.done){ z.show+=dt; const ph=Math.floor(z.show/.55); z.pl.forEach(p=>p.on=Math.max(0,p.on-dt*2)); if(z.show<0){} else if(z.show<3.6){ if(ph<6&&z.show-ph*.55<.05){ const k=z.ord[ph%3]; z.pl[k].on=1; tone(520+k*130,.18,'sine',.05,0); } }
    else for(let i=0;i<3;i++){ const p=z.pl[i]; if(Math.hypot(P.x-p.x,P.y-p.y)<26&&!p.hit){ p.hit=1; p.on=1; if(z.ord[z.step]===i){ z.step++; tone(520+i*130,.2,'sine',.06,0); if(z.step===3){ z.done=true; G.sch={x:RW/2,y:RH*.42,t:1,open:false}; banner('Rätsel gelöst!','Eine Goldtruhe erscheint'); sfx('bell',{vol:.6,rate:1.2}); } } else { z.done=true; G.sch={x:RW/2,y:RH*.42,t:0,open:false}; tone(140,.4,'sawtooth',.06,90); banner('Falsche Platte','Nur eine Holztruhe …'); } } } }
  const c=G.sch; if(c&&!c.open&&Math.hypot(P.x-c.x,P.y-c.y)<30){ c.open=true; gotChest(c.t,c); burst(c.x,c.y,['#ffd23f','#fff'],20,260); } }
function drawSecret(){ const s=G.sec; if(s){ const x=s.c*T, y=s.r*T; if(!s.open){ cx.save(); cx.strokeStyle='rgba(20,14,10,.75)'; cx.lineWidth=2.2; cx.lineCap='round'; const d=1-s.hp/6; cx.beginPath(); cx.moveTo(x+T*.5,y+T*.15); cx.lineTo(x+T*.42,y+T*.4); cx.lineTo(x+T*.58,y+T*.55); cx.lineTo(x+T*.46,y+T*.85); cx.moveTo(x+T*.42,y+T*.4); cx.lineTo(x+T*.2,y+T*.5); cx.moveTo(x+T*.58,y+T*.55); cx.lineTo(x+T*.8,y+T*.62);
    if(d>.3){ cx.moveTo(x+T*.2,y+T*.5); cx.lineTo(x+T*.1,y+T*.78); cx.moveTo(x+T*.8,y+T*.62); cx.lineTo(x+T*.88,y+T*.3); } cx.stroke(); // v1.11.2: etwas deutlicher, aber dezent: warmes Licht sickert durch den Riss, öfter Funkeln, ab und zu rieselt Staub
    const gl=.1+.08*Math.sin(G.time*1.7+s.c); cx.strokeStyle='rgba(255,226,140,'+gl+')'; cx.lineWidth=4.5; cx.stroke();
    if(Math.sin(G.time*2.3+s.c)>.95) part({x:x+rand(T*.2,T*.8),y:y+rand(T*.2,T*.8),vx:0,vy:-20,r:2,col:'#fff6c0',life:.5,drag:1}); if(Math.random()<.012) part({x:x+rand(T*.3,T*.7),y:y+T*.9,vx:rand(-8,8),vy:30,r:1.6,col:'#b8a890',life:.6,drag:1}); cx.restore(); }
    else if(!s.used||G.phase==='door'){ const g=cx.createRadialGradient(x+T/2,y+T/2,2,x+T/2,y+T/2,T*.7); g.addColorStop(0,'rgba(255,233,160,.85)'); g.addColorStop(1,'rgba(255,233,160,0)'); cx.fillStyle=g; cx.fillRect(x-T*.2,y-T*.2,T*1.4,T*1.4); ell(x+T/2,y+T/2,T*.32,T*.38,G.phase==='fight'?'#2a1f18':'#120c08',2); } }
  const z=G.pz3; if(z) for(const p of z.pl){ ell(p.x,p.y,22,13,'#6a6058',2.5); ell(p.x,p.y-2,18,10,p.on>0?'rgba(255,226,122,'+(.4+.6*p.on)+')':'#8a8078',0); if(p.on>.2){ cx.fillStyle='rgba(255,240,170,'+(p.on*.35)+')'; cx.beginPath(); cx.arc(p.x,p.y-2,34,0,TAU); cx.fill(); } }
  const c=G.sch; if(c){ const im=chImg[c.t]||(chImg[c.t]=chestCanvas(c.t,64)); cx.globalAlpha=c.open?.35:1; cx.drawImage(im,c.x-24,c.y-30,48,48); cx.globalAlpha=1; } }
// Wandernder Rivale (v1.9). Nemesis-Prinzip (Shadow of Mordor, PC Gamer „Why hasn't anyone copied …“): eigener Name, erinnert sich an die letzte
// Begegnung, steigt auf, wenn er entkommt oder dich erwischt. Gegen den Mozû-Frust (PC Gamer „F**k this one particular orc“: Gegner levelt immer mit,
// man holt ihn nie ein): Rang gedeckelt auf 3, jeder Sieg senkt ihn um 1, er flieht nach festen Sekunden statt zu heilen. Wie Thanatos (Hades):
// optional, nie im Boss-/Zwischenbossraum, Verlieren kostet nichts außer seinem Aufstieg. Nach 3 Siegen gibt er auf (Königstruhe), ein neuer kommt.
function spawnRoom(){
  G.hitB=false; G.phase='fight'; G.pt=0; G.waveN=1; G.waves=wavesFor()+(G.mut==='swarm'?1:0)+(G.risk?1:0)+(wavesFor()>0?glutLv('crowd'):0);
  G.spawns.forEach((s,k)=>G.en.push(mkEnemy(s.type,s.x,s.y,k))); secPick();
  if(G.rt==='treasure'){ const f=freeNear(RW/2,T*3); G.en.push(mkEnemy('gbeetle',f.x,f.y,0)); const n=Math.round(7*chap().gem); for(const [px,py] of [[T*2.5,RH*.42],[RW-T*2.5,RH*.42],[RW/2,RH*.62]]) dropGems(px,py,n,90,12); }
  if(G.rt==='shop') G.shopN={x:RW/2,y:RH*.4,used:false};
  const boss=G.mode==='rush'||(G.mode!=='arena'&&G.room===NR()-1), mid=G.spawns.some(s=>s.type===chap().mid);
  if(G.mode) modeBanner(boss,mid);
  else if(G.risk) banner('Gefahrenraum',CH_I<=1?'Stärkere Gegner, eine Welle mehr':'');
  else if(G.room===0&&CH_I>0) banner('Kapitel '+(CH_I+1),chap().n);
  else if(G.camp) banner('Rastplatz','Tritt ans Feuer, um zu rasten');
  else if(G.rt==='curse') banner('Fluch: '+MUTS[G.mut].n,'Lohn: 2 Fähigkeiten');
  else if(G.rt==='elite') banner('Raum '+(G.room+1),CH_I<=1?'Gefahr! Der Elite-Gegner trägt eine Truhe':'');
  else if(G.rt==='treasure') banner('Schatzkammer',CH_I<=1?'Fang den Kristallkäfer!':'');
  else if(G.rt==='shop') banner('Händler','');
  else if(G.exp) banner('Gebiet '+(G.room+1),'Finde und reinige die '+G.altars.length+' Altäre');
  else banner(boss?chap().bossN:mid?chap().midN:'Raum '+(G.room+1), boss?chap().bossSub:mid?chap().midSub:(CH_I===0&&G.room===4?'Achtung: Panzerkäfer':''));
  $('bossName').textContent=G.wild?'Moderfürst':boss?chap().bossN:chap().midN||'';
  if(boss||mid){ sfx('bell',{vol:.7}); tone(110,.7,'sawtooth',.08,50); }
  if(boss&&!G.mode&&G.boss){ G.boss.spawnT=2.1; G.intro={t:0}; if(G.banner) G.banner.life=2.9; bossSay(G.boss,'i',2.9); }
  else if(boss&&G.boss&&!G.wild) bossSay(G.boss,'i',.8);
  else if(!G.camp&&!G.flee&&G.rt!=='treasure'&&G.rt!=='shop'&&G.room>=2&&(G.beetles||0)<2&&!G.spawns.some(s=>s.type==='elite')&&Math.random()<.16){ G.beetles=(G.beetles||0)+1;
    let f=null; for(let k=0;k<20;k++){ const q=freeNear(rand(40,RW-40),rand(40,RH*.55)); if(Math.hypot(q.x-P.x,q.y-P.y)>200){ f=q; break; } }
    if(f){ G.en.push(mkEnemy('gbeetle',f.x,f.y,G.spawns.length)); banner('Raum '+(G.room+1),CH_I<=1?'Ein Kristallkäfer! Fang ihn, bevor er flieht!':''); setTimeout(()=>sfx('gem',{vol:.6,rate:1.5,vary:0}),500); } }
  rivTry();
}
function mkEnemy(type,x,y,k){
  const ch=chap(), d=ED[type], sk=ch.skin[type]||{}, sr=G.sr!=null?G.sr:G.room, mx=G.mx||1, WM=G.wild?wildMul(d):null, hm=WM?WM.h:(d.boss?1:(1+ch.hpr*sr)*ch.hp*mx*(G.mh||1))*(G.hard?1.6:1), dm=WM?WM.d:(1+ch.dmr*sr)*ch.dmg*(G.hard?1.35:1)*(1+(mx-1)*.6);
  const e={id:++eid,type,x,y,r:d.r,hp:d.hp*hm,maxHp:d.hp*hm,dmg:d.dmg*dm,col:sk.col||d.col,skin:sk.skin,heavy:!!d.heavy,boss:!!d.boss,
    vx:0,vy:0,kvx:0,kvy:0,st:'idle',t:rand(.4,1.2),spawnT:.55+k*.07+(d.boss?.7:0),flash:0,sq:0,hitT:0,
    burn:0,burnT:0,burnDps:0,slow:0,frozen:0,z:0,air:false,face:1,wa:rand(0,TAU),orbCd:0,inv:0,hop:0,seq:[],p2:false,sa:0,emit:0};
  if(type==='shooter'){ e.st='move'; }
  if(ch.lead&&!d.boss) e.ld=e.id%2?ch.lead:0;
  if(e.boss||type===ch.mid){ G.boss=e; e.t=1.2; if(!e.boss) e.mid=true; }
  if(type==='wraith'){ e.t=rand(.8,1.8); e.alpha=1; }
  if(!e.boss&&!e.mid&&!['elite','gbeetle','shard','wraith','pylon','geode','idol','wisp','garg','vine','rival','cannon','eel'].includes(type)&&(CH_I>0||G.hard)&&G.room>=2&&Math.random()<(CH_I===1?.06:.1)*(G.hard?2:1)*(glutOn('elite')?1.6:1)){ e.champ=pick(['armor','fast','burst']); if(glutOn('elite')) e.ch2=pick(['armor','fast','burst'].filter(c=>c!==e.champ)); e.hp*=1.8; e.maxHp=e.hp; e.r=Math.round(e.r*1.2); e.dmg*=1.15; }
  if((G.exp||G.flee)&&!d.boss&&!e.mid) e.sleep=true;
  if(K11INIT[type]) K11INIT[type](e);
  if(K15INIT[type]) K15INIT[type](e);
  if(K16INIT[type]) K16INIT[type](e);
  if(K17INIT[type]) K17INIT[type](e);
  if(K18INIT[type]) K18INIT[type](e);
  if(type==='rival') rivInit(e);
  if(G.wild) wildMk(e);
  reachFix(e);
  if(type==='gbeetle'){ e.hp=e.maxHp=d.hp*Math.sqrt(hm)*1.4; e.life=7.5; e.t=0; e.st='run'; }
  if(type==='whirl') e.t=rand(1,1.8);
  if(type==='geode'){ e.shell=true; e.op=0; e.t=rand(1.2,2.6); }
  if(type==='slinger') e.st='move';
  if(type==='naga'){ e.tr=[]; for(let i=0;i<90;i++) e.tr.push({x:e.x+Math.sin(i*.12)*16,y:e.y-(89-i)*2}); }
  if(type==='idol') e.t=rand(1.2,2.4);
  if(type==='wisp') e.t=rand(.9,1.8);
  if(type==='wolf') e.t=rand(.8,1.6);
  if(type==='xbow'){ e.st='move'; e.t=rand(.6,1.4); }
  if(type==='garg'){ e.st='stone'; e.shell=true; e.t=rand(1.4,2.8); e.st0=0; }
  if(type==='inkling'){ e.st='walk'; e.t=rand(1,2); }
  if(type==='tome'||type==='drake'||type==='scribe'){ e.st='move'; e.t=rand(.8,1.6); }
  if(type==='harpy'){ e.st='circle'; e.t=rand(1.2,2.2); }
  if(type==='jelly'){ e.st='drift'; e.t=rand(1.2,2.2); }
  if(G.mode==='rush'&&e.boss){ e.hp*=1+.09*G.room; e.maxHp=e.hp; e.dmg*=1+.06*G.room; }
  if(G.glut&&G.glut.length&&!G.mode){ const L=glutLift(); if(L.hp>1){ e.hp*=e.boss?Math.pow(L.hp,.85):L.hp; e.maxHp=e.hp; e.dmg*=L.dm; } }
  if(glutOn('tough')){ e.hp*=[1,1.3,1.65,2][glutLv('tough')]; e.maxHp=e.hp; } if(glutOn('sharp')) e.dmg*=[1,1.25,1.5,1.8][glutLv('sharp')];
  if(glutOn('rage')&&(e.boss||e.mid)){ e.rage=true; if(glutLv('rage')>1) e.dmg*=1.2; }
  if(G.risk&&!e.boss){ e.hp*=1.5; e.maxHp=e.hp; e.dmg*=1.2; e.risk=true; }
  return e;
}

