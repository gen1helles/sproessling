'use strict';
// Weltenbaum: Projekte WBP, Material, Aspekte, Logik, Material-Symbole
/* ---------- Weltenbaum: Daten (v1.12) ---------- */
// Material: eines pro Kapitel (Index = Kapitel-Index). Bauen nur mit Material + Können-Siegeln, nie mit Kristallen.
const MAT=[{n:'Moosfaser',c:'#6ac85a',d:'#2f7a3a',k:'fiber'},{n:'Glutglas',c:'#ff9a3d',d:'#c8461f',k:'shard'},{n:'Frostkristall',c:'#9fe4ff',d:'#3f8fd8',k:'ice'},{n:'Magmastein',c:'#ff6a3a',d:'#3a2a30',k:'magma'},
 {n:'Sturmfeder',c:'#e8f2ff',d:'#7a9ac8',k:'feather'},{n:'Nebeltau',c:'#b8f0d8',d:'#4a9a8a',k:'drop'},{n:'Prismasplitter',c:'#e0a0ff',d:'#7a4ad8',k:'prism'},{n:'Sonnengold',c:'#ffd23f',d:'#c88a1a',k:'gold'},
 {n:'Mondblatt',c:'#b8c8ff',d:'#5a64b8',k:'leaf'},{n:'Burgstein',c:'#b8b0a8',d:'#6a625a',k:'brick'},{n:'Erzbrocken',c:'#d0905a',d:'#5a4a52',k:'ore'},{n:'Dornenrose',c:'#ff5a7a',d:'#3f8a3e',k:'rose'},
 {n:'Runenseite',c:'#fff0c8',d:'#8a5ad8',k:'page'},{n:'Wolkenwolle',c:'#ffffff',d:'#9ab8e0',k:'wool'},
 {n:'Perlmuschel',c:'#f4d8d0',d:'#b8706a',k:'shell'},{n:'Leuchtspore',c:'#c8f06a',d:'#9a4a9a',k:'spore'},{n:'Wurzelharz',c:'#ffb040',d:'#6a3a1e',k:'resin'},{n:'Herzsplitter',c:'#ff7a5a',d:'#8a1a2a',k:'heart'}];
const WB_ORD=['nest','spring','obs','tail'];
// Siegel: med = Medaille ≥ m, glut = Glut ≥ n geschafft, hard = Albtraum-Sieg, win = Kapitel geschafft (ci = Kapitel-Index)
const WBP={
 nest:{n:'Nest',sub:'Begleiter',pos:[80,426],L:[
  {c:[[0,10],[8,6]],r:{t:'hatch'},rn:'Brüten',rd:'Aus Material brütest du Eier aus. Darin stecken Begleiter oder Seelensplitter für mehr Sterne.'},
  {c:[[0,12],[4,10],[8,8]],s:{t:'med',ci:1,m:2},r:{t:'pet',id:'shroom'},rn:'Pilzling Pip',rd:'Ein neuer Begleiter schlüpft!'},
  {c:[[4,15],[5,14],[8,16]],s:{t:'glut',ci:4,n:2},r:{t:'warm'},rn:'Warmes Nest',rd:'Brüten kostet weniger, und ein Episch-Begleiter kommt schon nach spätestens 10 Eiern.'},
  {c:[[11,20],[0,20],[8,25]],s:{t:'hard',ci:5},r:{t:'pet',id:'fairy'},rn:'Lichtfee Lumi',rd:'Ein neuer Begleiter schlüpft!'},
  {c:[[11,30],[12,25],[8,35]],s:{t:'med',ci:8,m:3},r:{t:'pet',id:'fawn'},rn:'Sternkitz Nova',rd:'Ein legendärer Begleiter schlüpft!'}]},
 spring:{n:'Quelle',sub:'Quellen im Run',pos:[278,424],L:[
  {c:[[2,10],[5,6]],r:{t:'qev',k:'heal'},rn:'Heilquelle',rd:'In Kapiteln taucht ab und zu nach einem Raum eine Heilquelle auf: heilen oder einen Segen für den Rest des Runs mitnehmen. Dazu: Material tauschen (3 : 1).'},
  {c:[[2,12],[5,10],[1,8]],s:{t:'med',ci:2,m:2},r:{t:'qev',k:'wish'},rn:'Wunschbrunnen',rd:'Neue Quelle in Runs: Kristalle gegen einen kleinen Bonus eintauschen oder eine Münze werfen – doppelt oder halb.'},
  {c:[[6,15],[2,15],[5,15]],s:{t:'glut',ci:2,n:3},r:{t:'bonus'},rn:'Sprudel',rd:'Quellen erscheinen öfter, und jeder Kapitel-Run bringt 1 Material mehr.'},
  {c:[[6,20],[10,20],[5,25]],s:{t:'hard',ci:6},r:{t:'qev',k:'ghost'},rn:'Quellgeist',rd:'Neue Quelle in Runs: Leben gegen eine Goldtruhe tauschen oder den nächsten Raum zur Gefahr machen.'},
  {c:[[10,30],[12,25],[6,35]],s:{t:'med',ci:9,m:3},r:{t:'qev',k:'rev'},rn:'Lebenstropfen',rd:'An jeder Quelle kannst du stattdessen einen Lebenstropfen nehmen. Er rettet dich einmal vor dem Tod.'}]},
 obs:{n:'Sternwarte',sub:'Waffen-Aspekte',pos:[56,338],L:[
  {c:[[9,10],[6,6]],r:{t:'asp',id:'bstar'},rn:'Sternbogen',rd:'Neuer Aspekt für den Bogen.'},
  {c:[[9,12],[7,10],[6,8]],s:{t:'med',ci:3,m:2},r:{t:'asp',id:'smoon'},rn:'Mondsichel',rd:'Neuer Aspekt für die Sichel.'},
  {c:[[7,15],[9,15],[8,15]],s:{t:'glut',ci:7,n:2},r:{t:'asp',id:'ssun'},rn:'Sonnenstab',rd:'Neuer Aspekt für den Stab.'},
  {c:[[12,20],[7,20],[9,25]],s:{t:'hard',ci:7},r:{t:'asp',id:'bshadow'},rn:'Schattenklingen',rd:'Neuer Aspekt für die Klingen.'},
  {c:[[12,30],[10,25],[7,35]],s:{t:'win',ci:11},r:{t:'asp',id:'bcomet'},rn:'Kometenbogen',rd:'Zweiter Aspekt für den Bogen.'}]},
 tail:{n:'Schneiderei',sub:'Aussehen',pos:[304,332],L:[
  {c:[[0,8],[1,8]],r:{t:'cos',k:'hat',id:'acorn'},rn:'Eichelkappe',rd:'Ein Hut, den es nirgends zu kaufen gibt.'},
  {c:[[1,12],[4,10],[0,8]],s:{t:'med',ci:0,m:3},r:{t:'cos',k:'trail',id:'firefly'},rn:'Glühwürmchen-Spur',rd:'Glühwürmchen folgen deinen Geschossen.'},
  {c:[[3,15],[1,15],[4,15]],s:{t:'glut',ci:1,n:3},r:{t:'cos',k:'aura',id:'butterfly'},rn:'Falter-Aura',rd:'Schmetterlinge umkreisen deinen Helden.'},
  {c:[[11,20],[3,20],[4,25]],s:{t:'hard',ci:4},r:{t:'cos',k:'hat',id:'antler'},rn:'Blattgeweih',rd:'Ein Geweih aus jungen Zweigen.'},
  {c:[[11,30],[12,25],[1,35]],s:{t:'med',ci:6,m:3},r:{t:'cos',k:'trail',id:'goldleaf'},rn:'Goldlaub-Spur',rd:'Goldene Blätter wirbeln hinter deinen Geschossen.'}]},
 crown:{n:'Krone',sub:'Abschluss',pos:[180,232],L:[
  {c:[[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,8],[7,8],[8,8],[9,8]],s:{t:'med',ci:9,m:2},r:{t:'cos',k:'aura',id:'worldlight'},rn:'Blütenmeer',rd:'Die Krone erblüht. Dazu: die Aura Weltenlicht.'},
  {c:[[3,25],[10,30],[11,30],[12,30]],s:{t:'hard',ci:9},r:{t:'gems',n:3000},rn:'Goldfrüchte',rd:'Goldene Früchte und Lichterketten. Dazu: 3.000 Kristalle Ernte.'},
  {c:[[13,40],[9,30],[7,30],[8,30],[6,20]],s:{t:'win',ci:12},r:{t:'cos',k:'hat',id:'worldcrown'},rn:'Weltenkrone',rd:'Der Weltenbaum erstrahlt in vollem Glanz. Dazu: die Weltenkrone als Hut.'}]}};
// Waffen-Aspekte (Sternwarte, Lukas 10.12.): zweite Form einer Waffe, spielt sich anders, je Waffe einer aktiv (META.wb.asp)
const ASPS=[{id:'bstar',w:'bow',n:'Sternbogen',d:'Jeder Pfeiltreffer sprengt 2 Sternsplitter ab (je 35 % Schaden). Dafür schießt du 12 % langsamer.',c:'#ffe066'},
 {id:'smoon',w:'sickle',n:'Mondsichel',d:'Die Sichel bleibt am weitesten Punkt kurz stehen und wirbelt (trifft mehrmals mit 40 %). Dafür fliegt sie 20 % weniger weit.',c:'#b8c8ff'},
 {id:'ssun',w:'staff',n:'Sonnenstab',d:'Kugeln suchen nicht mehr, fliegen aber viel schneller und explodieren größer mit fast vollem Flächenschaden.',c:'#ffb040'},
 {id:'bshadow',w:'blades',n:'Schattenklingen',d:'Jeder Kombo-Finisher wirft eine Schattenklinge, die alles durchdringt (100 % Schaden). Dafür 10 % langsamere Hiebe.',c:'#b48cff'},
 {id:'bcomet',w:'bow',n:'Kometenbogen',d:'Stehst du 1,5 s still, wird dein nächster Schuss ein Komet: 250 % Schaden, durchdringt alles. Normale Pfeile machen 10 % weniger Schaden.',c:'#7fe8ff'}];
function aspOwn(id){ return ASPS.findIndex(a=>a.id===id)<wbLv('obs'); }
function aspFor(w){ if(!wbOpen()||!META.wb||!META.wb.asp) return null; const id=META.wb.asp[w]; return id&&aspOwn(id)?id:null; }
function aspApply(id){ if(id==='bstar') P.interval*=1.12; else if(id==='bshadow') P.interval*=1.1; else if(id==='bcomet') P.atk*=.9; }
function wbS(){ if(!META.wb) META.wb={m:{},p:{nest:0,spring:0,obs:0,tail:0,crown:0},sign:null}; const w=META.wb; w.m=w.m||{}; w.p=Object.assign({nest:0,spring:0,obs:0,tail:0,crown:0},w.p||{}); return w; }
function wbOpen(){ return (META.chap||0)>=9; }
function wbLv(id){ return wbS().p[id]||0; }
function wbHas(ci){ return Math.floor(wbS().m[ci]||0); }
function wbMax(id){ return WBP[id].L.length; }
function wbSealOk(s){ if(!s) return true; const b=chBest(s.ci); return s.t==='med'?(b.med||0)>=s.m:s.t==='glut'?(b.glut||0)>=s.n:s.t==='hard'?(b.hwins||0)>=1:(b.wins||0)>=1; }
function wbSealTxt(s){ const K='Kapitel '+(s.ci+1); return s.t==='med'?MED[s.m]+'-Medaille in '+K:s.t==='glut'?'Glut '+s.n+' in '+K+' geschafft':s.t==='hard'?'Albtraum-Sieg in '+K:K+' geschafft'; }
function wbCrownOpen(){ return WB_ORD.every(k=>wbLv(k)>=5); }
function wbCan(id){ const lv=wbLv(id), st=WBP[id].L[lv]; if(!st) return false; if(id==='crown'&&!wbCrownOpen()) return false; return st.c.every(([ci,n])=>wbHas(ci)>=n)&&wbSealOk(st.s); }
function wbCanAny(){ return wbOpen()&&[...WB_ORD,'crown'].some(wbCan); }
function wbBuilt(){ return WB_ORD.reduce((a,k)=>a+wbLv(k),0); }
function wbSwapK(){ return wbLv('spring')>=1?3:0; }
function wbHatchCost(){ return wbLv('nest')>=3?10:15; }
// Material-Beute nach Kapitel-Runs (nicht in Proben)
function wbDrop(win,reached){ if(G.mode||!wbOpen()||!MAT[CH_I]) return 0; /* neues Kapitel → Eintrag in MAT ergänzen! */ const w=wbS(), sp=wbLv('spring');
  // Lukas 10.12.: geschaffte Kapitel auf normal geben nur wenig; volle Menge in neuen Kapiteln, gute Menge auf Albtraum und mit Glut
  const bb=chBest(CH_I), fresh=((bb.wins||0)-(win?1:0))<=0, gp=glutPts(G.glut), base=1+Math.floor(reached/6)+(win?2:0);
  const mul=fresh?1:Math.max(.25,(G.hard?1.25:0)+.25*Math.min(gp,12)), n0=Math.max(1,Math.round(base*mul))+(sp>=3?1:0); G.wbFl=win&&!G.bossHit?Math.max(3,Math.round(n0*.5)):0; /* Makellos: Endboss ohne Treffer → +50 %, mind. 3 */ const n=n0+G.wbFl; w.m[CH_I]=(w.m[CH_I]||0)+n; META.st=META.st||{}; META.st.mat=(META.st.mat||0)+n; return n; }
function wbBack(){ /* Lukas 13.2 (Freundes-Feedback): einmalige Nachzahlung für Albtraum-Siege und Glut-Rekorde vor dem Neustart, max. 20 pro Kapitel */
  if(META.wbBack) return 0; META.wbBack=1; const w=wbS(); let n=0; for(let i=0;i<CHAPTERS.length;i++){ if(!MAT[i]) continue; const b=chBest(i), a=Math.min(20,(b.hwins?12:0)+Math.min(8,2*(b.glut||0))); if(a>0){ w.m[i]=(w.m[i]||0)+a; n+=a; } } saveMeta(); return n; }
function wbGift(){ const w=wbS(); if(w.gift) return 0; w.gift=1; saveMeta(); return 0; } // Lukas 10.12.: kein Startmaterial, alles wird erspielt
// v1.13.1 (Lukas 10.12.): Weltenbaum-Neustart für alle – Gebautes zurück, Belohnungen daraus weg, Material auf null
if(META.wb&&!META.wbR1){ const w=META.wb;
  for(const id of [...WB_ORD,'crown']){ const lv=(w.p||{})[id]||0; for(let i=0;i<lv;i++){ const r=WBP[id].L[i]&&WBP[id].L[i].r; if(!r) continue;
    if(r.t==='gems') META.gems=Math.max(0,META.gems-r.n);
    if(r.t==='cos'&&META.cos){ const uid=r.k+':'+r.id; META.cos.ow2=(META.cos.ow2||[]).filter(u=>u!==uid); if(META.cos[r.k]===r.id) META.cos[r.k]=null; } } }
  for(const p of PETS) if(p.nest&&META.pets&&META.pets[p.id]){ delete META.pets[p.id]; if(META.psh) delete META.psh[p.id]; if(META.pet===p.id) META.pet=null; }
  w.m={}; w.p={nest:0,spring:0,obs:0,tail:0,crown:0}; w.asp={}; w.gift=1; META.wbR1=1; META.wbRN=1; store.set('meta',META); }
if(!META.wbR1) META.wbR1=1;

/* ---------- Weltenbaum: Material-Symbole ---------- */
function matDraw(g,ci,t){ const m=MAT[ci], O=OUT; g.lineJoin='round'; g.lineCap='round';
  const S=(f,w)=>{ if(f){ g.fillStyle=f; g.fill(); } g.lineWidth=w||2.6; g.strokeStyle=O; g.stroke(); };
  const E=(x,y,rx,ry,f,w,r)=>{ g.beginPath(); g.ellipse(x,y,rx,ry,r||0,0,TAU); S(f,w); };
  const shine=(x,y,r)=>{ g.fillStyle='rgba(255,255,255,.7)'; g.beginPath(); g.ellipse(x,y,r,r*.55,-.6,0,TAU); g.fill(); };
  const k=m.k;
  if(k==='fiber'){ for(const [dx,a] of [[-5,-.35],[0,0],[5,.35]]){ g.beginPath(); g.moveTo(dx*.4,14); g.quadraticCurveTo(dx*2.2,0,dx*1.6+Math.sin(a)*14,-15); g.lineWidth=7.5; g.strokeStyle=O; g.stroke(); g.lineWidth=4.5; g.strokeStyle=dx?m.d:m.c; g.stroke(); }
    g.beginPath(); g.rect(-7,4,14,6); S('#c89a62',2.2); }
  else if(k==='shard'){ g.beginPath(); g.moveTo(-3,-17); g.lineTo(11,-4); g.lineTo(5,15); g.lineTo(-10,9); g.lineTo(-12,-6); g.closePath(); const gr=g.createLinearGradient(-12,-17,11,15); gr.addColorStop(0,'#ffe0a0'); gr.addColorStop(1,m.d); S(gr); g.beginPath(); g.moveTo(-3,-17); g.lineTo(-1,2); g.lineTo(5,15); g.moveTo(-1,2); g.lineTo(-10,9); g.lineWidth=1.4; g.strokeStyle='rgba(43,33,53,.45)'; g.stroke(); shine(-5,-6,3); }
  else if(k==='ice'){ for(const [x,h,w] of [[-8,12,5],[8,13,5],[0,18,6.5]]){ g.beginPath(); g.moveTo(x-w,12); g.lineTo(x-w,12-h*.75); g.lineTo(x,12-h-4); g.lineTo(x+w,12-h*.75); g.lineTo(x+w,12); g.closePath(); const gr=g.createLinearGradient(x-w,0,x+w,0); gr.addColorStop(0,'#e8fbff'); gr.addColorStop(1,m.c); S(gr,2.4); } shine(-2,-6,2.4); }
  else if(k==='magma'){ g.beginPath(); g.moveTo(-14,4); g.lineTo(-9,-11); g.lineTo(5,-14); g.lineTo(14,-3); g.lineTo(10,12); g.lineTo(-6,14); g.closePath(); S(m.d); g.lineWidth=2.6; g.strokeStyle=m.c; g.beginPath(); g.moveTo(-8,-6); g.lineTo(-1,0); g.lineTo(-4,8); g.moveTo(-1,0); g.lineTo(8,-4); g.stroke(); g.globalAlpha=.35+.25*Math.sin(t*4); E(-1,0,9,8,'#ffb050',0); g.globalAlpha=1; }
  else if(k==='feather'){ g.save(); g.rotate(-.5); g.beginPath(); g.moveTo(0,-18); g.quadraticCurveTo(10,-6,5,12); g.lineTo(0,16); g.lineTo(-5,12); g.quadraticCurveTo(-10,-6,0,-18); g.closePath(); S(m.c); g.strokeStyle=m.d; g.lineWidth=1.6; g.beginPath(); g.moveTo(0,-14); g.lineTo(0,20); for(let i=0;i<4;i++){ g.moveTo(0,-8+i*5); g.lineTo(-5,-11+i*5); g.moveTo(0,-8+i*5); g.lineTo(5,-11+i*5); } g.stroke(); g.restore(); }
  else if(k==='drop'){ g.beginPath(); g.moveTo(-8,-6); g.lineTo(-8,-12); g.lineTo(8,-12); g.lineTo(8,-6); g.quadraticCurveTo(15,0,13,8); g.quadraticCurveTo(10,16,0,16); g.quadraticCurveTo(-10,16,-13,8); g.quadraticCurveTo(-15,0,-8,-6); g.closePath(); S('rgba(220,250,240,.55)'); g.save(); g.clip(); g.fillStyle=m.c; g.fillRect(-16,2,32,16); g.restore(); g.beginPath(); g.rect(-6,-17,12,6); S('#a07850',2.2); shine(-6,2,2.6); }
  else if(k==='prism'){ g.beginPath(); g.moveTo(0,-17); g.lineTo(13,12); g.lineTo(-13,12); g.closePath(); const gr=g.createLinearGradient(-13,0,13,0); gr.addColorStop(0,'#ffb0d8'); gr.addColorStop(.5,m.c); gr.addColorStop(1,'#9fd8ff'); S(gr); g.beginPath(); g.moveTo(0,-17); g.lineTo(2,12); g.lineWidth=1.4; g.strokeStyle='rgba(43,33,53,.4)'; g.stroke(); shine(-4,2,2.6); }
  else if(k==='gold'){ g.beginPath(); g.moveTo(-15,10); g.lineTo(-10,-4); g.lineTo(10,-4); g.lineTo(15,10); g.closePath(); S(m.c); g.beginPath(); g.moveTo(-10,-4); g.lineTo(-7,-10); g.lineTo(7,-10); g.lineTo(10,-4); g.closePath(); S('#ffe88a'); g.fillStyle='rgba(255,255,255,.6)'; g.fillRect(-6,-8.5,7,1.8); }
  else if(k==='leaf'){ g.beginPath(); g.moveTo(-12,14); g.quadraticCurveTo(-16,-8,10,-16); g.quadraticCurveTo(14,8,-12,14); g.closePath(); const gr=g.createLinearGradient(-12,14,10,-16); gr.addColorStop(0,m.d); gr.addColorStop(1,m.c); S(gr); g.strokeStyle='rgba(255,255,255,.6)'; g.lineWidth=1.6; g.beginPath(); g.moveTo(-10,12); g.quadraticCurveTo(-2,-2,8,-13); g.stroke(); g.fillStyle='#fff6c8'; g.beginPath(); g.arc(9,6,2,0,TAU); g.fill(); }
  else if(k==='brick'){ g.beginPath(); g.rect(-15,-8,30,18); S(m.c); g.beginPath(); g.rect(-15,-14,30,6); S('#d8d0c8'); g.strokeStyle='rgba(43,33,53,.45)'; g.lineWidth=1.4; g.beginPath(); g.moveTo(-15,1); g.lineTo(15,1); g.moveTo(-3,-8); g.lineTo(-3,1); g.moveTo(6,1); g.lineTo(6,10); g.stroke(); }
  else if(k==='ore'){ g.beginPath(); g.moveTo(-14,6); g.lineTo(-10,-10); g.lineTo(6,-14); g.lineTo(14,-2); g.lineTo(10,12); g.lineTo(-8,13); g.closePath(); S(m.d); for(const [x,y,r] of [[-4,-4,4],[6,2,3.4],[-2,7,2.6]]){ g.beginPath(); g.moveTo(x,y-r); g.lineTo(x+r,y); g.lineTo(x,y+r); g.lineTo(x-r,y); g.closePath(); S(m.c,1.6); } }
  else if(k==='rose'){ g.strokeStyle=O; g.lineWidth=5; g.beginPath(); g.moveTo(0,18); g.quadraticCurveTo(-3,8,0,0); g.stroke(); g.strokeStyle=m.d; g.lineWidth=2.6; g.stroke(); E(-6,9,5,2.6,'#5fbf4f',1.8,-.5); E(0,-5,11,10,m.c); g.strokeStyle='rgba(120,20,50,.6)'; g.lineWidth=1.6; g.beginPath(); g.arc(0,-5,5,.3,4.5); g.stroke(); g.beginPath(); g.arc(1,-4,8,3.4,5.6); g.stroke(); }
  else if(k==='page'){ g.save(); g.rotate(-.12); g.beginPath(); g.moveTo(-11,-15); g.lineTo(7,-15); g.lineTo(12,-10); g.lineTo(12,15); g.lineTo(-11,15); g.closePath(); S(m.c); g.strokeStyle=m.d; g.lineWidth=2; g.beginPath(); g.moveTo(-4,-6); g.lineTo(4,-6); g.lineTo(0,4); g.closePath(); g.moveTo(0,4); g.lineTo(0,9); g.stroke(); g.globalAlpha=.35+.3*Math.sin(t*3); E(0,0,9,11,'#c9a0ff',0); g.globalAlpha=1; g.restore(); }
  else if(k==='wool'){ g.fillStyle=O; for(const [x,y,r] of [[-8,3,8],[3,-4,9],[9,5,7],[-1,7,7]]){ g.beginPath(); g.arc(x,y,r+2.6,0,TAU); g.fill(); } for(const [x,y,r,c] of [[-8,3,8,m.d],[3,-4,9,m.c],[9,5,7,'#e8f0ff'],[-1,7,7,m.c]]){ g.fillStyle=c; g.beginPath(); g.arc(x,y,r,0,TAU); g.fill(); } shine(0,-7,3); }
  else if(k==='shell'){ g.beginPath(); g.moveTo(0,14); for(let q=0;q<=8;q++){ const a=Math.PI*(1.1+q*.1), r=q%2?15:17; g.lineTo(Math.cos(a)*r,Math.sin(a)*r+4); } g.closePath(); const gr=g.createLinearGradient(0,-14,0,14); gr.addColorStop(0,'#fff4ee'); gr.addColorStop(1,m.c); S(gr); g.strokeStyle=m.d; g.lineWidth=1.6; g.beginPath(); for(let q=1;q<8;q++){ const a=Math.PI*(1.1+q*.1); g.moveTo(0,12); g.lineTo(Math.cos(a)*14,Math.sin(a)*14+4); } g.stroke(); g.beginPath(); g.rect(-5,11,10,5); S(m.d,2.2); E(9,10,5,5,'#f8f4ff',2.2); shine(7.5,8.5,1.8); }
  else if(k==='heart'){ g.beginPath(); g.moveTo(0,15); g.bezierCurveTo(-18,4,-15,-14,0,-7); g.bezierCurveTo(15,-14,18,4,0,15); g.closePath(); const gr=g.createLinearGradient(-14,-12,14,14); gr.addColorStop(0,'#ffd0b0'); gr.addColorStop(.5,m.c); gr.addColorStop(1,m.d); S(gr); g.strokeStyle='rgba(255,230,160,.85)'; g.lineWidth=1.6; g.beginPath(); g.moveTo(-6,-6); g.lineTo(-1,1); g.lineTo(-5,8); g.moveTo(-1,1); g.lineTo(6,-3); g.stroke(); shine(-7,-6,2.4); }
  else if(k==='resin'){ g.beginPath(); g.moveTo(0,-16); g.bezierCurveTo(14,2,14,16,0,16); g.bezierCurveTo(-14,16,-14,2,0,-16); g.closePath(); S(m.d); g.fillStyle=m.c; g.fill(); g.fillStyle='rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(-4,2,2.4,5,.3,0,TAU); g.fill(); g.strokeStyle=m.d; g.lineWidth=2; g.beginPath(); g.moveTo(-9,10); g.lineTo(-3,14); g.moveTo(9,8); g.lineTo(4,13); g.stroke(); }
  else if(k==='spore'){ g.beginPath(); g.rect(-4,-2,8,16); S('#efe2d8',2.4); g.beginPath(); g.moveTo(-15,0); g.bezierCurveTo(-15,-18,15,-18,15,0); g.quadraticCurveTo(0,4,-15,0); g.closePath(); S(m.d); g.fillStyle=m.c; for(const [x,y,r] of [[-7,-6,2.6],[2,-10,2.2],[8,-4,2.4],[-1,-3,1.8]]){ g.beginPath(); g.arc(x,y,r,0,TAU); g.fill(); } g.globalAlpha=.85; for(const [x,y,r] of [[-14,-14,2],[13,-16,1.6],[16,-8,1.4],[-17,-6,1.2]]){ g.beginPath(); g.arc(x,y,r,0,TAU); g.fill(); } g.globalAlpha=1; shine(-6,-11,3); }
}
function matCanvas(ci,px,lock){ const c=document.createElement('canvas'); c.width=c.height=px; const g=c.getContext('2d'); g.scale(px/48,px/48); g.translate(24,25);
  if(lock){ g.globalAlpha=.35; g.filter='grayscale(1)'; } g.scale(1.05,1.05); matDraw(g,ci,0); c.className='mat'; return c; }

