'use strict';
// Truhen öffnen (einzeln/alle), Fusions-/Legendär-Animation
function chReset(){ $('chStamp').textContent=''; $('chStamp').className=''; $('chRain').innerHTML=''; $('chShock').innerHTML=''; $('chPillar').className=''; $('chConf').innerHTML=''; }
/* Würfelt den Inhalt einer Truhe aus und entfernt sie aus META.chests (gemeinsam für Einzel- und Sammel-Öffnen) */
function rollChest(t){ const i=META.chests.indexOf(t); if(i>=0) META.chests.splice(i,1);
  let rar=rollRar(chestOdds(t));
  if(chestShop){ if(rar>=3) META.pity=0; else if(META.pity>=9){ rar=Math.random()<.85?3:4; META.pity=0; } else META.pity++; }
  let gemsR=0; if(t===5&&Math.random()<.45){ const base=Math.round(30+12*(META.lastReach||5)*(1+.4*(META.lastCh||0))); gemsR=Math.random()<.1?base*4:base; rar=gemsR>base?3:1; META.gems+=gemsR; }
  const fea=!gemsR&&(t===1||t===3)&&(META.feather||0)<3&&Math.random()<(t===3?.03:.012); if(fea){ rar=4; META.feather=(META.feather||0)+1; }
  const it=fea||gemsR?null:newItem(rar,t===4?chestSlot:null); return {t,rar,gemsR,fea,it}; }
/* Alle Truhen auf einmal: Inhalte als Kacheln, beste zuerst; Antippen zeigt die Karte zum Anlegen */
async function openAllChests(){ if(chestBusy||chestQ.length<2||petMode) return; chestBusy=true; chReset();
  const A=chestQ.map(t=>rollChest(t)); saveMeta(); chestQ=A.filter(r=>r.rar>=4); const R=A.filter(r=>r.rar<4).sort((a,b)=>b.rar-a.rar||(b.it?1:0)-(a.it?1:0));
  if(!R.length){ chestBusy=false; nextChest(); return; }
  const best=R[0].rar, box=$('chAll'); /* Legendäres bleibt in chestQ und öffnet danach einzeln mit voller Animation */ box.innerHTML='';
  $('chStage').hidden=true; $('chHint').hidden=true; $('bChAll').hidden=true; $('chCard').hidden=true; $('bChEq').hidden=true; $('chName').textContent=R.length===1?'1 Truhe geöffnet':R.length+' Truhen geöffnet';
  R.forEach((r,k)=>{ const b=document.createElement('button'), c=r.it?itemCanvas(r.it,104):r.fea?supCanvas('feather',104):(()=>{ const x=document.createElement('canvas'); x.width=x.height=104; const g=x.getContext('2d'); g.drawImage(chImg[5]||(chImg[5]=chestCanvas(5,64)),0,0,104,104); return x; })();
    b.style.setProperty('--rc',RAR[r.rar].c); b.style.animationDelay=Math.min(1.6,k*.07)+'s'; if(r.rar>=3) b.classList.add('hi');
    const n=document.createElement('b'); n.textContent=r.it?ITEMS[r.it.k].n:r.fea?'Phönixfeder':'+'+r.gemsR; b.append(c,n);
    b.onclick=()=>{ for(const o of box.children) o.classList.remove('sel'); b.classList.add('sel'); sfx('click');
      if(r.it){ showCard(r.it); eqBtn(r.it); } else if(r.fea){ showFeather(); $('bChEq').hidden=true; } else { showGems(r.gemsR,r.rar>=3); $('bChEq').hidden=true; } };
    box.append(b); setTimeout(()=>tone(523*Math.pow(1.12,Math.min(r.rar,4)),.12,'triangle',.05),Math.min(1600,k*70)); });
  box.hidden=false; sfx('open',{vol:.5}); await wait(Math.min(1600,R.length*70)+250);
  if(best>=3){ const sr=box.getBoundingClientRect(), cy=sr.top+Math.min(sr.height,120)/2; sfx('bell',{vol:.8,rate:1.3}); sfx('coins',{vol:.6}); vibe(best>=4?[40,30,40,30,90]:[30,40,60]);
    const Pl=$('chPillar'); Pl.style.setProperty('--rc',RAR[best].c); Pl.style.setProperty('--ph',cy+'px'); Pl.className=''; void Pl.offsetWidth; Pl.className='go';
    const St=$('chStamp'); St.textContent=['','','','EPISCH!','LEGENDÄR!'][best]; St.style.setProperty('--rc',RAR[best].c); St.className=''; void St.offsetWidth; St.className='go';
    const Rn=$('chRain'); Rn.innerHTML=''; for(let q=0;q<(best>=4?42:18);q++){ const i=document.createElement('i'); i.style.left=(Math.random()*100)+'%'; i.style.setProperty('--c',q%3?RAR[best].c:'#fff8d0'); i.style.animationDuration=(1.6+Math.random()*1.6)+'s'; i.style.animationDelay=(Math.random()*.8)+'s'; const sz=8+Math.random()*10; i.style.width=i.style.height=sz+'px'; Rn.append(i); }
    confetti(RAR[best].c,best>=4?40:24); } else sfx('levelup',{vol:.6});
  $('lGems').replaceChildren(gemTag(META.gems)); $('bChNext').textContent=chestQ.length?'Da ist noch etwas …':'Weiter'; $('bChNext').hidden=false; chestBusy=false; }
$('bChAll').onclick=e=>{ e.stopPropagation(); openAllChests(); };
let chestQ=[], chestBack=null, chestShop=false, chestBusy=false, chSkip=false;
function openChests(list,back,shop){ chestQ=list.slice(); chestBack=back; chestShop=!!shop; nextChest(); }
function nextChest(){
  $('chAll').hidden=true; $('chAll').innerHTML=''; $('chStage').hidden=false;
  if(!chestQ.length){ $('sChest').hidden=true; if(chestBack) chestBack(); return; }
  $('bChAll').hidden=chestQ.length<2||chestQ.some(x=>typeof x==='object'); $('bChAll').textContent='Alle öffnen ('+chestQ.length+')';
  const q0=chestQ[0], t=typeof q0==='object'?q0.t:q0; $('chStage').dataset.k=t; $('chStage').style.setProperty('--lk',t===5?'36%':'48%'); $('chStamp').textContent=''; $('chStamp').className=''; $('chRain').innerHTML=''; $('chShock').innerHTML=''; $('chPillar').className=''; $('sChest').classList.remove('dim'); $('chName').textContent=CHESTS[t].n; $('chImg').replaceChildren(chestCanvas(t,240,false));
  const st=$('chStage'); st.className='stage idle'; st.style.setProperty('--rc','#ffffff55'); $('chFlash').className=''; $('chRays').className='rays';
  $('chCard').hidden=true; $('chCard').className='card2'; $('bChNext').hidden=true; $('bChEq').hidden=true; $('chConf').innerHTML=''; $('chHint').hidden=false; $('sChest').hidden=false; chestBusy=false; sfx('open',{vol:.5});
}
const wait=ms=>new Promise(r=>setTimeout(r,ms)), nextFrame=()=>new Promise(r=>requestAnimationFrame(()=>r()));
async function openChestNow(){
  if(chestBusy||!chestQ.length||!$('chCard').hidden) return; chestBusy=true; $('chHint').hidden=true;
  const q0=chestQ.shift(), {t,rar,gemsR,fea,it}=typeof q0==='object'?q0:rollChest(q0); saveMeta(); const openC=chestCanvas(t,240,true); $('bChAll').hidden=true;
  const st=$('chStage'); chSkip=false; const W=ms=>wait(chSkip?Math.min(ms,60):ms); st.className='stage shake1'; tone(220,.25,'triangle',.06,330);
  await W(650);
  for(let s=0;s<=rar;s++){ st.style.setProperty('--rc',RAR[s].c); st.className='stage shake'+Math.min(3,s+1)+' pulse lv'+s; tone(330*Math.pow(1.26,s),.18,'triangle',.08); if(s) sfx('gem',{vol:.4,rate:1+s*.15,vary:0}); if(s>=3) $('sChest').classList.add('dim'); vibe(s>=3?18:8);
    await W(s===rar?(rar>=3?700:520):430);
    if(s===rar&&rar>=3&&!chSkip){ st.className='stage lv'+s; tone(80,.6,'sine',.12,55); await W(520); st.className='stage shake3 pulse lv'+s; $('sChest').querySelector('.bwrap').classList.add('quake'); tone(440,.4,'sawtooth',.04,880); await W(rar>=4?650:420); } }
  $('sChest').querySelector('.bwrap').classList.remove('quake'); $('sChest').classList.remove('dim');
  const sr=st.getBoundingClientRect(), cy=sr.top+sr.height/2;
  $('chFlash').className='go'; sfx(rar>=3?'bell':'levelup',{vol:.7,rate:rar>=3?1.3:1}); if(rar>=2) sfx('coins',{vol:.5}); vibe(rar>=4?[40,30,40,30,90]:rar>=3?[30,40,60]:25);
  { const notes=[523,659,784,1047,1319,1568]; for(let q=0;q<(rar>=3?rar+2:Math.min(3,rar+1));q++) setTimeout(()=>tone(notes[q],.26,'triangle',.07),120+q*85); if(rar>=4) setTimeout(()=>sfx('bell',{vol:.6,rate:1.6}),700); }
  if(rar>=3){ const Pl=$('chPillar'); Pl.style.setProperty('--rc',RAR[rar].c); Pl.style.setProperty('--ph',cy+'px'); Pl.className=''; void Pl.offsetWidth; Pl.className='go'; }
  st.className='stage open'; $('chImg').replaceChildren(openC); $('chRays').className='rays on'; $('chRays').style.setProperty('--rc',RAR[rar].c); await nextFrame();
  { const Sh=$('chShock'); Sh.innerHTML=''; Sh.style.setProperty('--sy',cy+'px'); Sh.style.setProperty('--rc',RAR[rar].c); for(let q=0;q<(rar>=4?3:rar>=3?2:0);q++){ const i=document.createElement('i'); i.style.animationDelay=(q*.16)+'s'; Sh.append(i); } }
  { const St=$('chStamp'); St.textContent=gemsR&&rar>=3?'JACKPOT!':['','','','EPISCH!','LEGENDÄR!'][rar]||''; St.style.setProperty('--rc',RAR[rar].c); St.className=''; void St.offsetWidth; if(St.textContent) setTimeout(()=>St.className='go',250); }
  if(rar>=3){ const Rn=$('chRain'); Rn.innerHTML=''; const n=rar>=4?42:18; for(let q=0;q<n;q++){ const i=document.createElement('i'); i.style.left=(Math.random()*100)+'%'; i.style.setProperty('--c',q%3?RAR[rar].c:'#fff8d0'); i.style.animationDuration=(1.6+Math.random()*1.6)+'s'; i.style.animationDelay=(.3+Math.random()*1.2)+'s'; const sz=8+Math.random()*10; i.style.width=i.style.height=sz+'px'; Rn.append(i); } }
  confetti(RAR[rar].c, rar>=3?40:rar>=2?22:10); await nextFrame();
  if(gemsR) showGems(gemsR,rar>=3); else if(fea) showFeather(); else showCard(it);
  await wait(500); $('bChNext').hidden=false; if(it) eqBtn(it); $('bChNext').textContent=chestQ.length?'Nächste Truhe ('+chestQ.length+')':'Weiter'; chestBusy=false;
}
let chItem=null;
function showGems(n,jack){ const c=document.createElement('canvas'); c.width=c.height=200; const g=c.getContext('2d'); g.scale(200/64,200/64); const gr=g.createLinearGradient(0,0,0,64); gr.addColorStop(0,jack?'#a46cf0':'#4f97f0'); gr.addColorStop(1,'#1d252c'); g.fillStyle=gr; g.fillRect(0,0,64,64);
  g.lineJoin='round'; for(const [x,y,s] of [[32,30,1.4],[18,42,.9],[46,42,.9]]){ g.beginPath(); g.moveTo(x,y-12*s); g.lineTo(x+8*s,y); g.lineTo(x,y+12*s); g.lineTo(x-8*s,y); g.closePath(); g.fillStyle='#62f0ff'; g.fill(); g.lineWidth=2.5; g.strokeStyle=OUT; g.stroke(); }
  $('chIcon').replaceChildren(c); $('chIcon').style.borderColor=jack?RAR[3].c:RAR[1].c; $('chItName').textContent=jack?'Kristall-Jackpot!':'Kristalle'; $('chRar').hidden=false; $('chQ').hidden=false; $('chRar').textContent=jack?'Jackpot':'Fund'; $('chRar').style.background=jack?RAR[3].c:RAR[1].c;
  const cm=$('chMain'); cm.innerHTML=''; const d=document.createElement('div'); d.append(gemTag('+'+n)); cm.append(d); $('chSpec').textContent=''; $('chQ').textContent=''; $('chCmp').hidden=true; $('chSet').textContent='';
  const card=$('chCard'); card.style.setProperty('--rc',jack?RAR[3].c:RAR[1].c); card.hidden=false; card.className='card2 fly r'+(jack?3:1); $('lGems').replaceChildren(gemTag(META.gems)); }
function showFeather(){ $('chRar').hidden=false; $('chQ').hidden=false; $('chIcon').replaceChildren(supCanvas('feather',200)); $('chIcon').style.borderColor=RAR[4].c; $('chItName').textContent='Phönixfeder'; $('chRar').textContent='Legendär · Einmalig'; $('chRar').style.background=RAR[4].c;
  const cm=$('chMain'); cm.innerHTML=''; const d=document.createElement('div'); d.textContent='Du besitzt jetzt '+META.feather+' / 3'; cm.append(d); $('chSpec').textContent='Stehst einmal pro Run mit 50 % Leben wieder auf. Nach dem Tod kannst du sie im Endbildschirm einsetzen, wenn du willst.'; $('chQ').textContent='Extrem selten!'; $('chCmp').hidden=true; $('chSet').textContent='';
  const card=$('chCard'); card.style.setProperty('--rc',RAR[4].c); card.hidden=false; card.className='card2 fly r4'; }
function showCard(it){ const rar=it.r, d=ITEMS[it.k]; chItem=it; $('chIcon').replaceChildren(itemCanvas(it,200)); $('chIcon').style.borderColor=RAR[rar].c;
  $('chItName').textContent=d.n; $('chRar').hidden=true;
  const cm=$('chMain'); cm.innerHTML=''; for(const [k,v] of itemMains(it)){ const p=document.createElement('div'); p.textContent=fmtS(k,v); cm.append(p); }
  if(it.sub.length){ const p=document.createElement('div'); p.className='sx'; p.textContent=it.sub.map(([k,v])=>'✦ '+fmtS(k,v)).join('   '); cm.append(p); }
  $('chSpec').textContent=rar>=2?d.sd(itemSpec(it)):''; $('chQ').hidden=true;
  setLine(it,$('chSet')); cmpBox(it,$('chCmp'));
  const card=$('chCard'); card.style.setProperty('--rc',RAR[rar].c); card.hidden=false; card.className='card2 fly r'+rar; }
function eqBtn(it){ const b=$('bChEq'), sl=ITEMS[it.k].slot; b.disabled=false;
  if(META.eq[sl]===it.id){ b.hidden=true; return; } b.hidden=false; b.textContent=eqItem(sl)?'Tauschen':'Anlegen';
  b.onclick=()=>{ META.eq[sl]=it.id; saveMeta(); MS=metaStats(); sfx('pick',{vol:.6}); b.textContent='Angelegt ✓'; b.disabled=true; $('chCmp').hidden=true; }; }
async function fuseReveal(it,oldR,back){
  chestQ=[]; chestBack=back; chestShop=false; chestBusy=true; chReset(); $('chName').textContent='Fusion';
  const st=$('chStage'), oc=RAR[oldR].c, nc=RAR[it.r].c; st.dataset.k='fuse'; st.style.setProperty('--rc',oc+'66'); $('chFlash').className=''; $('chRays').className='rays';
  $('chImg').replaceChildren(); $('chCard').hidden=true; $('bChNext').hidden=true; $('bChEq').hidden=true; $('chHint').hidden=true;
  const tri=document.createElement('div'); tri.id='fzTrio'; tri.style.setProperty('--oc',oc);
  for(let k=0;k<3;k++){ const a=-Math.PI/2+k*TAU/3, w=document.createElement('span'); w.style.transform='translate('+Math.round(Math.cos(a)*74)+'px,'+Math.round(Math.sin(a)*74)+'px)'; const c=itemCanvas(Object.assign({},it,{r:oldR}),160); c.style.animationDelay=(k*.12)+'s'; w.append(c); tri.append(w); }
  st.append(tri); st.className='stage'; $('sChest').hidden=false; sfx('open',{vol:.5});
  for(let k=0;k<3;k++) setTimeout(()=>tone(392*Math.pow(1.12,k),.14,'triangle',.06),k*120);
  const bigC=itemCanvas(it,240); await wait(900);
  tri.classList.add('go'); for(const w of tri.children) w.style.transform='translate(0,0) scale(.55)'; $('sChest').classList.add('dim');
  for(let q=0;q<7;q++) setTimeout(()=>{ tone(300*Math.pow(1.13,q),.12,'triangle',.05); if(q%2) sfx('gem',{vol:.3,rate:1+q*.08,vary:0}); },q*150);
  await wait(1100);
  const leg=it.r>=4; let fx=null; if(leg) fx=await legCharge(st,tri);
  tri.remove(); $('sChest').classList.remove('dim');
  const sr=st.getBoundingClientRect(), cy=sr.top+sr.height/2;
  st.style.setProperty('--rc',nc); $('chImg').replaceChildren(bigC); st.className='stage open lv'+Math.min(4,it.r+1)+' fzpop';
  $('chFlash').className='go'; $('sChest').querySelector('.bwrap').classList.add('quake'); setTimeout(()=>$('sChest').querySelector('.bwrap').classList.remove('quake'),460);
  sfx(it.r>=3?'bell':'levelup',{vol:.7,rate:it.r>=3?1.3:1}); sfx('coins',{vol:.45}); vibe(it.r>=3?[30,40,60]:[20,30,20]);
  { const notes=[523,659,784,1047,1319]; for(let q=0;q<Math.min(5,it.r+2);q++) setTimeout(()=>tone(notes[q],.26,'triangle',.07),100+q*85); }
  { const Pl=$('chPillar'); Pl.style.setProperty('--rc',nc); Pl.style.setProperty('--ph',cy+'px'); Pl.className=''; void Pl.offsetWidth; Pl.className='go'; }
  await nextFrame();
  { const Sh=$('chShock'); Sh.innerHTML=''; Sh.style.setProperty('--sy',cy+'px'); Sh.style.setProperty('--rc',nc); for(let q=0;q<(it.r>=3?3:2);q++){ const i=document.createElement('i'); i.style.animationDelay=(q*.16)+'s'; Sh.append(i); } }
  { const St=$('chStamp'); St.textContent=RAR[it.r].n.toUpperCase()+'!'; St.style.setProperty('--rc',nc); St.className=''; void St.offsetWidth; setTimeout(()=>St.className=leg?'go leg':'go',200); }
  $('chRays').className='rays on'+(leg?' leg':''); $('chRays').style.setProperty('--rc',nc);
  confetti(nc, leg?60:it.r>=3?44:30); if(leg) legBurst(fx,cy); await wait(leg?1100:650);
  await nextFrame(); showCard(it); await wait(350); $('bChNext').hidden=false; $('bChNext').textContent='Weiter'; eqBtn(it); chestBusy=false; }
// Episch → Legendär (Lukas 9.12.: „soll krass abgehen“): Dunkelheit, Funken saugen sich in eine pulsierende Kugel, Herzschlag + Beben werden stärker, Weißblitz, dann Explosion mit Ringen, Goldregen und aufsteigender Glut.
async function legCharge(st,tri){ const sr=st.getBoundingClientRect(), cy=sr.top+sr.height/2, fx=document.createElement('div'); fx.id='legFx'; fx.style.setProperty('--cy',cy+'px'); fx.innerHTML='<div class="vig"></div><div class="orb"></div><div class="white"></div>'; document.body.append(fx);
  const orb=fx.querySelector('.orb'), bw=$('sChest').querySelector('.bwrap'); void fx.offsetWidth; fx.classList.add('on'); tri.style.opacity='.35'; vibe(20);
  for(let b=0;b<5;b++){ const k=b/4; orb.style.setProperty('--s',(.6+k*1.1).toFixed(2)); orb.classList.remove('beat'); void orb.offsetWidth; orb.classList.add('beat');
    tone(55+b*6,.3,'sine',.16+.03*b,40); tone(196*Math.pow(1.19,b),.5,'sawtooth',.03+.01*b,196*Math.pow(1.19,b)*1.5); if(b>=2) sfx('gem',{vol:.25+.08*b,rate:.7+b*.15,vary:0}); vibe(25+15*b);
    bw.style.setProperty('--a',(1+b*1.6).toFixed(1)+'px'); bw.classList.add('legshake');
    for(let q=0;q<10+b*4;q++){ const p=document.createElement('i'); p.className='in'; const a=Math.random()*TAU, d=160+Math.random()*220; p.style.cssText='--x:'+Math.cos(a)*d+'px;--y:'+Math.sin(a)*d+'px;animation-delay:'+(Math.random()*.25)+'s'; fx.append(p); setTimeout(()=>p.remove(),1100); }
    await wait(chSkip?60:Math.round(560-b*70)); }
  tone(80,1.2,'sawtooth',.06,880); tone(120,1.2,'square',.03,1400); await wait(chSkip?60:420);
  fx.querySelector('.white').classList.add('go'); bw.classList.remove('legshake'); orb.remove(); await wait(chSkip?60:200); return fx; }
function legBurst(fx,cy){ if(!fx) return; const bw=$('sChest').querySelector('.bwrap'); fx.classList.remove('on'); sfx('bell',{vol:.9,rate:1.1}); setTimeout(()=>sfx('bell',{vol:.7,rate:1.5}),220); sfx('coins',{vol:.7}); setTimeout(()=>sfx('coins',{vol:.6,rate:1.2}),400); vibe([60,40,90,40,140]);
  { const ch=[262,330,392,523,659,784,1047,1319,1568]; ch.forEach((f,q)=>setTimeout(()=>tone(f,.9-q*.05,'triangle',.07),q*70)); setTimeout(()=>{ for(const f of [523,659,784,1047]) tone(f,1.6,'triangle',.05); },700); }
  for(let q=0;q<4;q++) setTimeout(()=>{ const r=document.createElement('i'); r.className='ring'; fx.append(r); setTimeout(()=>r.remove(),950); },q*140);
  bw.style.setProperty('--a','7px'); bw.classList.add('legshake'); setTimeout(()=>bw.classList.remove('legshake'),520);
  setTimeout(()=>confetti('#ffd23f',40),500); setTimeout(()=>confetti('#ff9a3d',30),1000);
  for(let q=0;q<30;q++){ const e=document.createElement('i'); e.className='ember'; e.style.cssText='left:'+(Math.random()*100)+'%;--dx:'+((Math.random()-.5)*120)+'px;animation-duration:'+(2.4+Math.random()*2.6)+'s;animation-delay:'+(Math.random()*2.2)+'s'; fx.append(e); }
  setTimeout(()=>fx.remove(),7500); }
function confetti(col,n){ const box=$('chConf'); box.innerHTML=''; const sr=$('chStage').getBoundingClientRect(); box.style.top=(sr.top+sr.height/2)+'px'; for(let i=0;i<n;i++){ const s=document.createElement('i'); const a=Math.random()*TAU, d=120+Math.random()*180;
  s.style.cssText='--x:'+Math.cos(a)*d+'px;--y:'+(Math.sin(a)*d-60)+'px;background:'+(i%3?col:'#fff')+';animation-delay:'+(Math.random()*.15)+'s'; box.append(s); } }
$('chStage').onclick=()=>{ if(chestBusy){ chSkip=true; return; } petMode?petOpen():openChestNow(); };
$('sChest').addEventListener('click',e=>{ if(e.target.closest('button,#chStage,#chCard')||!$('bChNext').hidden) return; $('chStage').click(); }); $('bChNext').onclick=()=>{ sfx('click'); petMode?nextPet():nextChest(); };
$('bItemClose').onclick=()=>{ sfx('click'); closeItem(); };
$('sItem').onclick=e=>{ if(e.target.id==='sItem') closeItem(); };

/* Talente per Glücksrad */
