'use strict';
// Bildschirme, Fähigkeitenwahl (openPick/choose), Helden CHARS, Glücksrad, Pause
/* ---------- Bildschirme ---------- */
const SCR=['lobby','sPick','sPause','sEnd','sWheel'];
function show(id){ for(const s of SCR) $(s).hidden=s!==id; $('ver').hidden=id==='lobby'; inp.id=null; inp.active=false; }
function showHud(v){ $('hud').hidden=!v; if(!v) $('boss').hidden=true; updHint(v); }
function updHint(v){ const h=!(v!==false&&!$('hud').hidden&&G&&!G.mode&&G.room===0&&CH_I===0&&!META.hint1&&state==='play'); if($('ghint').hidden!==h) $('ghint').hidden=h; }
const RARW={S:1.8,A:6,B:9,X:9}, RARN={S:'Episch',A:'Selten',B:'Normal',X:'Synergie'};
function rollPick(first){ if(G&&G.mode==='week'){ const R0=Math.random; G.pickN=(G.pickN||0)+1; Math.random=mulberry(G.wk.seed+G.room*101+G.pickN*977); try{ return rollPick0(first); } finally{ Math.random=R0; } } return rollPick0(first); }
function rollPick0(first){
  let pool=SK.filter(s=>S[s.id]<s.max&&!(first&&(s.cat==='d'||s.r==='S'||s.r==='X'))&&!(s.r==='S'&&G.room<1)&&(!s.req||s.req.every(q=>S[q]>0))&&skUnl(s.id)&&okW(s)&&(!s.hero||s.hero===G.char)).map(s=>({s,w:RARW[s.r]*((s.r==='S'||s.r==='X')?1+.15*tl('vision'):1)}));
  if(!first&&P.hp<P.maxHp*.95) pool.push({s:HEAL,w:P.hp<P.maxHp*.5?16:4});
  const out=[];
  const nC=glutOn('few')?2:3;
  while(out.length<nC&&pool.length){ let sum=0; for(const p of pool) sum+=p.w; let r=Math.random()*sum, k=0; for(;k<pool.length-1;k++){ r-=pool[k].w; if(r<=0) break; }
    const s=pool[k].s; out.push(s); pool.splice(k,1); if(s.r==='S'||s.r==='X') pool=pool.filter(p=>p.s.r!==s.r); }
  if(!first){ const CORE=['atk','speed','crit','multi','diag','front'], has=out.some(s=>CORE.includes(s.id));
    if(has) G.dry=0; else if((G.dry=(G.dry||0)+1)>=2){ const c=SK.filter(s=>CORE.includes(s.id)&&S[s.id]<s.max&&skUnl(s.id)&&okW(s)&&(s.r!=='S'||!out.some(o=>o.r==='S'))); if(c.length){ const k=out.findIndex(o=>o.r!=='S'&&o.r!=='X'); out[k<0?out.length-1:k]=pick(c); G.dry=0; } } }
  for(let i=0;i<out.length;i++){ const s=out[i]; if((s.id==='atk'||s.id==='speed')&&S[s.id]+2<=s.max&&Math.random()<.22){ out[i]=Object.assign({},s,{dbl:true,r:'A',n:s.n+' ++',d:l=>'+20 % '+(s.id==='atk'?'Schaden':'Angriffstempo')+' auf einmal'+(l>1?' (insgesamt +'+(10*(l+1))+' %)':'')+'.'}); } }
  return out;
}
let pickLock=0, pickFirst=false;
function runStats(){ const dg=Math.min(1,MS.dodge+[0,.1,.18][S.dodge||0]+(P.cdodge||0)), r=[['Leben',Math.ceil(P.hp)+' / '+P.maxHp],['Schaden',Math.round(arrowDmg())],['Angriffe/s',(1/P.interval).toFixed(1).replace('.',',')],['Krit',Math.round(P.critC*100)+' % · ×'+P.critM.toFixed(1).replace('.',',')],['Ausweichen',Math.round(dg*100)+' %'],['Laufen',Math.round(P.speed/168*100)+' %']]; if(MS.projRed) r.push(['Geschoss-Schutz',Math.round(MS.projRed*100)+' %']); if(P.shield) r.push(['Schild',P.shield]); return r; }
function fillStat(){ const E=$('pickStat'); if(!E||!G) return; E.innerHTML=''; for(const [a,b] of runStats()){ const x=document.createElement('span'), y=document.createElement('b'); y.textContent=b; x.append(y,a); E.append(x); } }
function fillOwn(){ fillStat(); const O=$('pickOwn'); if(!O) return; O.innerHTML=''; const own=SK.filter(q=>S[q.id]>0); const pb=PBOON.filter(b=>(G.pb||{})[b.k]);
  if(!own.length&&!pb.length){ O.hidden=true; return; } O.hidden=false; const h=document.createElement('p'); h.textContent='Deine Fähigkeiten (antippen für Details)'; O.append(h);
  for(const q of own){ const sp=document.createElement('span'); sp.append(iconCanvas(q.id,q.cat,68)); if(S[q.id]>1){ const m=document.createElement('em'); m.textContent=S[q.id]; sp.append(m); } sp.onclick=()=>toast(wT(q.n)+(q.max>1?' · Stufe '+S[q.id]:'')+': '+skD(q,S[q.id])); O.append(sp); }
  for(const b of pb){ const sp=document.createElement('span'); sp.className='pk'; sp.append(iconCanvas(b.ic,b.cat,68)); sp.onclick=()=>info({tag:'Pakt',title:b.n,imgs:[[iconCanvas(b.ic,b.cat,84),'']],text:b.d}); O.append(sp); } }
const CAMP=[{id:'camp_heal',r:'A',n:'Am Feuer rasten',d:'Heilt 60 % deines Lebens.',cat:'d',ic:'heal'},{id:'camp_hp',r:'A',n:'Gestärkt aufbrechen',d:'+30 max. Leben für diesen Run, sofort +30 Leben.',cat:'d',ic:'hp'},{id:'camp_gift',r:'S',n:'Geschenk des Feuers',d:'Wähle sofort eine zusätzliche Fähigkeit.',cat:'a',ic:'gem'}];
const CHARS={sprout:{n:'Sprössling',hp:110,atk:1,cost:0,ab:'Wurzeln schlagen',ad:l=>'Nach 1 s Stillstand regenerierst du '+(.5+.03*(l-1)).toFixed(2).replace('.',',')+' % Leben pro Sekunde.'},
 wanderer:{n:'Wanderer',hp:100,atk:1.06,cost:2500,ab:'Schattenschritt',ad:l=>String(Math.round((6+.3*(l-1))*10)/10).replace('.',',')+' % Chance, Treffern auszuweichen. +5 % Lauftempo.'},
 golem:{n:'Steinling',hp:135,atk:.95,cost:4000,ab:'Felshaut',ad:l=>'Alle '+String(golemCd(l).toFixed(1)).replace('.',',')+' s bildet sich eine Steinhaut, die einen Treffer abfängt. −6 % Lauftempo.'}};
function golemCd(l){ return 7-.15*((l||chLv('golem'))-1); }
const CH_MAX=20, chLv=id=>FAIR?10:((META.cl||{})[id])||1, chUpCost=l=>120+l*90;
let charOv=null; const curChar=()=>charOv||((state==='menu'||!G)?(META.char||'sprout'):(G.char||META.char||'sprout'));
function charMul(id){ id=id||curChar(); const c=CHARS[id]||CHARS.sprout, l=chLv(id); return {atk:c.atk*(1+.02*(l-1)),hp:c.hp-100+6*(l-1)}; }
const PBOON=[{k:'atk',n:'Blutzorn',d:'+30 % Schaden für diesen Run.',ic:'atk',cat:'a'},{k:'as',n:'Rastlose Hand',d:'+25 % Angriffstempo für diesen Run.',ic:'speed',cat:'a'},{k:'crit',n:'Schattenauge',d:'+15 % Krit-Chance und +50 % Krit-Schaden für diesen Run.',ic:'crit',cat:'a'}];
function pactSkills(){ let pool=SK.filter(s=>s.r==='S'&&S[s.id]<s.max&&skUnl(s.id)&&okW(s)); if(pool.length<2) pool=pool.concat(SK.filter(s=>s.r==='A'&&!s.hero&&S[s.id]<s.max&&skUnl(s.id))); const o=[]; while(o.length<2&&pool.length){ o.push(pool.splice((Math.random()*pool.length)|0,1)[0]); } return o; }
const WSEG=[{n:'Kristall-\nregen',w:22,c:'#62f0ff'},{n:'Volle\nHeilung',w:16,c:'#6fdc78'},{n:'+25 max.\nLeben',w:14,c:'#ff7a8a'},{n:'Holz-\ntruhe',w:14,c:'#c48a55'},{n:'Neu\nwürfeln +1',w:12,c:'#9fb4ff'},{n:'Epische\nFähigkeit',w:10,c:'#ffb020'},{n:'Gold-\ntruhe',w:6,c:'#ffd23f'},{n:'JACKPOT',w:6,c:'#d48cff'}];
let whAng=0, whBusy=false, whNext=null;
function drawWheel(hi){ const c=$('whC'), g=c.getContext('2d'), tot=WSEG.reduce((a,s)=>a+s.w,0); g.clearRect(0,0,600,600); let a0=-Math.PI/2;
  WSEG.forEach((sg,i)=>{ const sw=sg.w/tot*TAU; g.beginPath(); g.moveTo(300,300); g.arc(300,300,284,a0,a0+sw); g.closePath(); g.fillStyle=sg.c; g.fill(); if(hi===i){ g.fillStyle='rgba(255,255,255,.45)'; g.fill(); } g.lineWidth=6; g.strokeStyle=OUT; g.stroke();
    g.save(); g.translate(300,300); g.rotate(a0+sw/2); g.textAlign='center'; g.textBaseline='middle'; g.font='700 '+(sg.w<8?24:28)+'px Fredoka, ui-rounded, sans-serif'; g.lineJoin='round';
    const ls=sg.n.split('\n'); ls.forEach((l,k)=>{ const y=(k-(ls.length-1)/2)*30; g.lineWidth=7; g.strokeStyle=OUT; g.strokeText(l,180,y); g.fillStyle='#fff'; g.fillText(l,180,y); }); g.restore(); a0+=sw; });
  g.beginPath(); g.arc(300,300,290,0,TAU); g.lineWidth=12; g.strokeStyle=OUT; g.stroke(); g.beginPath(); g.arc(300,300,46,0,TAU); g.fillStyle='#ffd23f'; g.fill(); g.lineWidth=8; g.stroke();
  g.fillStyle='#fff'; g.beginPath(); g.arc(288,288,12,0,TAU); g.fill(); }
function openWheel(next){ state='pick'; whNext=next; whBusy=false; whAng=0; $('whC').style.transform='rotate(0rad)'; drawWheel(-1); $('whRes').textContent=''; $('whRes').className='wres'; $('bSpin').textContent='Drehen!'; $('bSpin').disabled=false; $('bSpin').onclick=spinWheel; show('sWheel'); sfx('open',{vol:.6}); }
function spinWheel(){ if(whBusy) return; whBusy=true; $('bSpin').disabled=true; audioInit(); sfx('click');
  const tot=WSEG.reduce((a,s)=>a+s.w,0); let r=Math.random()*tot, idx=0; for(;idx<WSEG.length-1;idx++){ r-=WSEG[idx].w; if(r<=0) break; }
  let st=0; for(let i=0;i<idx;i++) st+=WSEG[i].w/tot*TAU; const sw=WSEG[idx].w/tot*TAU, mid=st+sw/2+rand(-.35,.35)*sw;
  const target=-mid+TAU*(5+((Math.random()*2)|0)), t0=performance.now(), dur=4200; let lastSeg=-1;
  const segAt=ang=>{ let a=((-ang)%TAU+TAU)%TAU, acc=0; for(let i=0;i<WSEG.length;i++){ acc+=WSEG[i].w/tot*TAU; if(a<acc) return i; } return WSEG.length-1; };
  const step=now=>{ const p=Math.min(1,(now-t0)/dur), e=1-Math.pow(1-p,4); whAng=target*e; $('whC').style.transform='rotate('+whAng+'rad)';
    const sg=segAt(whAng); if(sg!==lastSeg){ lastSeg=sg; tone(900+Math.random()*80,.035,'square',.025,600); }
    if(p<1) requestAnimationFrame(step); else wheelWin(idx); };
  requestAnimationFrame(step); }
function wheelWin(i){ const sg=WSEG[i]; drawWheel(i); let txt=sg.n.replace('\n','').replace('-',''), big=i>=5;
  if(i===0){ const g=Math.round(45*chap().gem); G.gems+=g; txt='+'+g+' Kristalle'; }
  if(i===1){ heal(P.maxHp); txt='Volle Heilung'; }
  if(i===2){ P.campHp=(P.campHp||0)+25; recalc(); heal(25); txt='+25 max. Leben'; }
  if(i===3){ G.chests.push(0); txt='Holztruhe!'; }
  if(i===4){ G.rerolls=(G.rerolls||0)+1; txt='+1 Neu würfeln'; }
  if(i===5||i===7){ const pool=SK.filter(s=>(i===7?s.r!=='X'&&s.r!=='B':s.r==='S')&&S[s.id]<s.max&&skUnl(s.id)&&okW(s)), got=[]; for(let k=0;k<(i===7?2:1)&&pool.length;k++){ const s=pool.splice((Math.random()*pool.length)|0,1)[0]; S[s.id]++; got.push(s.n); if(s.id==='rune') P.shield=(P.shield||0)+1; } recalc(); P.hp=Math.min(P.hp,P.maxHp); txt=(i===7?'JACKPOT: ':'')+(got.join(' + ')||'Kristalle'); if(!got.length) G.gems+=40; }
  if(i===6){ G.chests.push(1); txt='Goldtruhe!'; }
  $('whRes').textContent=txt; $('whRes').className='wres go'; sfx(big?'bell':'levelup',{vol:.7,rate:big?1.3:1}); sfx('coins',{vol:.5}); vibe(big?[30,40,60]:25);
  $('bSpin').textContent='Weiter'; $('bSpin').disabled=false; $('bSpin').onclick=()=>{ sfx('click'); const n=whNext; whNext=null; if(n) n(); else { show(null); state='play'; } }; }
function openPick(first){
  state='pick'; pickFirst=first; if(G){ G.banner=null; if(G.cfly&&G.cfly.length){ for(const f of G.cfly) chestLand(f); G.cfly=[]; } } fillOwn();
  if(!first&&G.wheel){ G.wheel=false; openWheel(()=>openPick(false)); return; }
  if(first==='curse'){ pickFirst=false; G.banner=null; $('pickT').textContent='Verfluchtes Geschenk'; $('pickSub').textContent='Ertrage den Fluch '+CURSE_N+' Räume lang, dann gehört der Segen dir'; const el=$('cards'); el.innerHTML='';
    const cs=CURSES.slice().sort(()=>Math.random()-.5), bs=BLESS.slice().sort(()=>Math.random()-.5); const opts=[0,1].map(i=>({id:'curse_yes',r:'S',c:cs[i],b:bs[i],n:bs[i].n,d:'Segen: '+bs[i].d+'. Fluch für '+CURSE_N+' Räume: '+cs[i].n+' – '+cs[i].d+'.'})).concat([{id:'curse_no',r:'B',n:'Liegen lassen',d:'Kein Risiko, kein Segen.'}]);
    opts.forEach((o,i)=>{ const b=document.createElement('button'); b.className='card r'+o.r+(o.b?' pact curse':''); b.style.animationDelay=(i*.08)+'s'; b.append(o.b?iconCanvas(o.b.ic,o.b.cat,128):iconCanvas('hp','d',128)); const t=document.createElement('div'); t.innerHTML='<b></b><span></span>'; t.children[0].textContent=o.n; t.children[1].textContent=o.d; b.append(t); b.onclick=()=>choose(o,b); el.append(b); });
    $('bReroll').hidden=true; show('sPick'); tone(160,.5,'sawtooth',.05,90); pickLock=performance.now()+600; return; }
  if(first==='spring'){ pickFirst=false; G.banner=null; const q=G.qs||{k:'heal'}, QN={heal:'Heilquelle',wish:'Wunschbrunnen',ghost:'Quellgeist'}; $('pickT').textContent=QN[q.k]; $('pickSub').textContent=q.k==='ghost'?'Der Geist der Quelle verlangt ein Opfer':q.k==='wish'?'Wirf etwas hinein und wünsch dir was':'Klares Wasser, das Kraft schenkt'; const el=$('cards'); el.innerHTML='';
    const cost=Math.max(10,Math.round(G.gems*.25)), opts=[];
    if(q.k==='heal') opts.push({id:'q_heal',ic:'heal',n:'Trinken',d:'Heilt 35 % Leben.'},{id:'q_bless',ic:'heal',n:'Quellsegen',d:'+8 % Schaden für den Rest des Laufs.'});
    if(q.k==='wish'){ if(G.gems>=cost) opts.push({id:'q_wish',ic:'wish',cost,n:'Wunsch',d:'Wirf '+cost+' Kristalle hinein: ein kleiner Bonus nach Wahl.'}); opts.push({id:'q_coin',ic:'wish',n:'Glücksmünze',d:'Halbe Chance: deine Kristalle aus diesem Lauf verdoppeln sich. Sonst ist die Hälfte weg.'}); }
    if(q.k==='ghost'){ opts.push({id:'q_gold',ic:'ghost',n:'Opfer',d:'Gib 25 % deines Lebens: eine Goldtruhe.'}); if(G.room+2<NR()-1) opts.push({id:'q_risk',ic:'ghost',n:'Mutprobe',d:'Der nächste Raum wird gefährlich. Lohn: eine sichere Goldtruhe.'}); }
    if(wbLv('spring')>=5&&!G.qrevU) opts.push({id:'q_rev',ic:'rev',n:'Lebenstropfen',d:'Einmal in diesem Lauf: rettet dich vor dem Tod mit 30 % Leben.'});
    opts.push({id:'q_no',ic:null,n:'Weitergehen',d:'Die Quelle versiegt.'});
    opts.forEach((o,i)=>{ const b=document.createElement('button'); b.className='card '+(o.ic?'rA spring':'rB'); b.style.animationDelay=(i*.08)+'s'; b.append(o.ic?qsCanvas(o.ic,128):iconCanvas('hp','d',128)); const t=document.createElement('div'); t.innerHTML='<b></b><span></span>'; t.children[0].textContent=o.n; t.children[1].textContent=o.d; b.append(t); b.onclick=()=>choose(o,b); el.append(b); });
    $('bReroll').hidden=true; show('sPick'); sfx('bell',{vol:.45,rate:1.2}); tone(520,.4,'sine',.04,780); pickLock=performance.now()+600; return; }
  if(first==='pact'){ pickFirst=false; const sk=pactSkills();
    if(sk.length===2){ G.banner=null; $('pickT').textContent='Schattenpakt'; $('pickSub').textContent='Nimm eine Macht – sie kostet Leben'; const el=$('cards'); el.innerHTML='';
      const cut=Math.min(Math.round(P.maxHp*.35),Math.max(0,P.maxHp-40));
      const bl=PBOON.filter(b=>!((G.pb||{})[b.k])).sort(()=>Math.random()-.5); const opts=sk.map(k=>(bl.length&&Math.random()<.45)?(b=>({id:'pact_yes',r:'S',n:'Pakt: '+b.n,d:b.d+' Kostet '+cut+' max. Leben.',pb:b,cut}))(bl.shift()):({id:'pact_yes',r:'S',n:'Pakt: '+wT(k.n),d:skD(k,S[k.id]+1)+' Kostet '+cut+' max. Leben.',sk:[k],cut})).concat([{id:'pact_no',r:'B',n:'Ablehnen',d:'Standhaft bleiben: heilt 25 % Leben und gibt +1 Neu würfeln.'}]);
      opts.forEach((s,i)=>{ const b=document.createElement('button'); b.className='card r'+s.r+(s.sk||s.pb?' pact':''); b.style.animationDelay=(i*.08)+'s';
        if(s.pb){ b.append(iconCanvas(s.pb.ic,s.pb.cat,128)); } else if(s.sk){ b.append(iconCanvas(s.sk[0].id,s.sk[0].cat,128)); } else b.append(iconCanvas('hp','d',128));
        const t=document.createElement('div'); t.innerHTML='<b></b><span></span>'; t.children[0].textContent=s.n; t.children[1].textContent=s.d; b.append(t); b.onclick=()=>choose(s,b); el.append(b); });
      $('bReroll').hidden=true; show('sPick'); sfx('bell',{vol:.5,rate:.7}); tone(110,.6,'sawtooth',.05,70); pickLock=performance.now()+600; return; } }
  $('pickSub').textContent=G.camp&&!G.campDone?'Wähle eine Belohnung':'Wähle eine Fähigkeit';
  if(G.camp&&!G.campDone){ $('pickT').textContent='Rastplatz'; const el=$('cards'); el.innerHTML='';
    CAMP.forEach((s,i)=>{ const b=document.createElement('button'); b.className='card r'+s.r; b.style.animationDelay=(i*.08)+'s'; b.append(iconCanvas(s.ic,s.cat,128));
      const t=document.createElement('div'); t.innerHTML='<b></b><span></span>'; t.children[0].textContent=s.n; t.children[1].textContent=s.d; b.append(t); b.onclick=()=>choose(s,b); el.append(b); });
    $('bReroll').hidden=true; show('sPick'); sfx('levelup',{vol:.6}); pickLock=performance.now()+450; return; }
  if(!first&&(G.qWish||(!G.camp&&!G.altPick&&CH_I>=1&&(G.forceMinor||(G.room%2===1&&!G.forceSk))&&!G.spawns.some(s=>s.type==='elite'||s.type===chap().mid)))){
    $('pickT').textContent=G.qWish?'Ein kleiner Wunsch':'Raum '+(G.room+1)+' geschafft!'; $('pickSub').textContent=G.qWish?'Wähle einen kleinen Bonus':'Kleiner Bonus – nächster Raum: neue Fähigkeit'; const el=$('cards'); el.innerHTML='';
    const pool=MINOR.filter(m=>m.id!=='m_heal'||P.hp<P.maxHp*.9).slice(), opts=[]; while(opts.length<3&&pool.length) opts.push(pool.splice((Math.random()*pool.length)|0,1)[0]);
    opts.forEach((m,i)=>{ const b=document.createElement('button'); b.className='card rB minor'; b.style.animationDelay=(i*.06)+'s'; b.append(iconCanvas(m.ic,m.cat,128));
      const t=document.createElement('div'); t.innerHTML='<b></b><span></span>'; t.children[0].textContent=m.n; t.children[1].textContent=m.id==='m_gem'?'Sofort +'+gemBonus()+' Kristalle.':m.d; b.append(t); b.onclick=()=>choose(m,b); el.append(b); });
    $('bReroll').hidden=true; show('sPick'); sfx('pick',{vol:.5}); pickLock=performance.now()+350; return; }
  $('pickT').textContent=first?(G.chal?(G.fair?'Faire ':'')+'Herausforderung '+G.chal:G.mode?MODES[G.mode].n:chap().n):G.altPick?'Altar gereinigt!':G.rt==='curse'?'Fluch gebrochen!':G.rt==='shop'?'Handel':G.camp?'Noch ein Geschenk':(G.mode==='arena'?'Runde ':'Raum ')+(G.room+1)+' geschafft!';
  const el=$('cards'); el.innerHTML='';
  const picks=rollPick(first); discId=null;
  if(!first&&!G.disc){ const L=lockedFor(CH_I).filter(id=>okW(SKM[id])); G.discP=(G.discP||0)+1; if(L.length&&picks.length&&Math.random()<Math.min(.6,.1+.07*G.discP)){ discId=L[(Math.random()*L.length)|0]; picks[picks.length-1]=SKM[discId]; } }
  picks.forEach((s,i)=>{
    const b=document.createElement('button'); b.className='card r'+s.r+(s.id===discId?' disc':''); b.style.animationDelay=(i*.08)+'s';
    b.append(iconCanvas(s.id,s.cat,128));
    const lv=s.id==='heal'?0:S[s.id]+1+(s.dbl?0:0);
    const t=document.createElement('div');
    const desc=s.dbl?(typeof s.d==='function'?s.d(lv):s.d):skD(s,lv);
    t.innerHTML='<b></b><em class="rar"></em> <em></em><span></span>';
    t.children[0].textContent=wT(s.n); t.children[1].textContent=RARN[s.r]; t.children[2].textContent=s.id==='heal'?'Sofort':s.r==='X'?SKM[s.req[0]].n+' + '+SKM[s.req[1]].n:(lv===1?'Neu':'Stufe '+lv+'/'+s.max); t.children[3].textContent=desc;
    if(s.id===discId){ t.children[1].textContent='Entdeckung'; const m=document.createElement('em'); m.className='dsc'; m.textContent='✦ Neu – wird dauerhaft freigeschaltet'; t.append(m); }
    if(S[s.id]===0){ const sy=SK.find(x=>x.req&&x.req.includes(s.id)&&!S[x.id]&&S[x.req.find(q=>q!==s.id)]>0); if(sy){ const m=document.createElement('em'); m.className='syn'; m.textContent='⚡ schaltet „'+sy.n+'“ frei'; t.append(m); } }
    b.append(t); b.onclick=()=>choose(s,b); el.append(b);
  });
  $('bReroll').hidden=!(G.rerolls>0); $('bReroll').textContent='Neu würfeln ('+G.rerolls+')';
  show('sPick'); sfx('levelup',{vol:.6}); pickLock=performance.now()+450;
}
function choose(s,btn){
  if(performance.now()<pickLock||state!=='pick') return;
  state='picking'; btn.classList.add('chosen'); sfx('pick',{vol:.8}); tone(660,.12,'sine',.08,990);
  setTimeout(()=>{
    if(s.id.startsWith('shop_')){ if(s.p){ G.gems-=s.p; num(P.x,P.y-30,0,{s:'−'+s.p+' Kristalle',col:'#7fe8ff',size:17}); sfx('coins',{vol:.6}); } if(G.shopN) G.shopN.used=true;
      if(s.id==='shop_sk'){ G.forceSk=true; openPick(false); return; }
      if(s.id==='shop_heal') heal(P.maxHp*.35); if(s.id==='shop_hp'){ P.campHp=(P.campHp||0)+40; recalc(); heal(40); }
      show(null); state='play'; return; }
    if(s.id.startsWith('m_')){ const k=s.id.slice(2);
      if(k==='heal') heal(P.maxHp*.25); else if(k==='gem') G.gems+=gemBonus(); else { G.mn[k]=(G.mn[k]||0)+1; recalc(); if(k==='hp') heal(15); }
      num(P.x,P.y-30,0,{s:s.n,col:CATC[s.cat],size:17}); ring(P.x,P.y,8,50,CATC[s.cat],.35,4);
      if(G.qWish){ G.qWish=false; show(null); state='play'; return; }
      show(null); state='play'; G.phase='door'; G.doorT=0; G.pt=0; sfx('door',{vol:.6}); return; }
    if(s.id.startsWith('q_')){ const k=s.id.slice(2), q=G.qs||{x:P.x,y:P.y}; let msg='', col='#7fe8c8';
      if(k==='heal'){ heal(P.maxHp*.35); msg='Erfrischt'; }
      else if(k==='bless'){ G.qsb=(G.qsb||0)+1; recalc(); msg='Quellsegen +8 % Schaden'; }
      else if(k==='rev'){ G.qrev=1; G.qrevU=1; msg='Lebenstropfen'; col='#ff9ad0'; }
      else if(k==='coin'){ col='#ffd23f'; if(Math.random()<.5){ G.gems*=2; msg='Verdoppelt!'; sfx('levelup',{vol:.5}); } else { G.gems=Math.floor(G.gems/2); msg='Die Hälfte ist weg …'; col='#ff9a7a'; } }
      else if(k==='gold'){ const c=Math.round(P.hp*.25); P.hp=Math.max(1,P.hp-c); num(P.x,P.y-12,c,{col:'#ff5a5a',size:20,s:'-'+c}); gotChest(1,{x:q.x,y:q.y}); msg='Der Geist ist zufrieden'; col='#b0a0ff'; }
      else if(k==='risk'){ G.qRisk=true; msg='Mutprobe angenommen'; col='#b0a0ff'; }
      else if(k==='wish'){ G.gems=Math.max(0,G.gems-(s.cost||0)); msg='Ein Wunsch!'; col='#ffd23f'; }
      if(G.qs){ burst(G.qs.x,G.qs.y,k==='no'?['#9fd8ff','#fff']:['#7fe8c8','#bff8ff','#fff',col],k==='no'?8:20,240); ring(G.qs.x,G.qs.y,8,60,'#9fe8ff',.4,5); G.qs=null; }
      if(msg){ num(P.x,P.y-30,0,{s:msg,col,size:18}); ring(P.x,P.y,8,60,col,.4,5); }
      if(k==='wish'){ G.qWish=true; openPick(false); return; }
      show(null); state='play'; return; }
    if(s.id.startsWith('curse_')){ if(s.id==='curse_yes'){ G.curse={k:s.c.k,bl:s.b.k,left:CURSE_N,n:s.c.n}; recalc(); P.hp=Math.min(P.hp,P.maxHp); num(P.x,P.y-30,0,{s:'Fluch: '+s.c.n,col:'#c9a0ff',size:19}); ring(P.x,P.y,8,80,'#8a4ad8',.5,6); burst(P.x,P.y,['#8a4ad8','#2a1840','#e2c8ff'],22,260); shake(.25); sfx('bell',{vol:.5,rate:.5}); }
      if(G.cg){ burst(G.cg.x,G.cg.y,['#8a4ad8','#e2c8ff','#fff'],16,220); G.cg=null; } show(null); state='play'; return; }
    if(s.id.startsWith('pact_')){
      if(s.id==='pact_yes'){ G.pk=G.pk||[]; if(s.pb){ G.pb=G.pb||{}; G.pb[s.pb.k]=1; G.pk.push(s.pb.n); } else { for(const k of s.sk){ S[k.id]++; G.pk.push(k.n); } } P.campHp=(P.campHp||0)-s.cut; recalc(); P.hp=Math.min(P.hp,P.maxHp);
        num(P.x,P.y-30,0,{s:'Pakt!',col:'#b06cff',size:20}); ring(P.x,P.y,8,80,'#b06cff',.5,6); burst(P.x,P.y,['#b06cff','#2a1840','#fff'],22,260); shake(.3); sfx('bell',{vol:.6,rate:.6}); }
      else { (G.pk=G.pk||[]).push('abgelehnt'); heal(P.maxHp*.25); G.rerolls=(G.rerolls||0)+1; num(P.x,P.y-30,0,{s:'Standhaft',col:'#7fe06a',size:18}); }
      if(G.npc) { burst(G.npc.x,G.npc.y,['#2a1840','#b06cff','#000'],18,220); G.npc=null; } show(null); state='play'; return; }
    if(s.id.startsWith('camp_')){ G.campDone=true;
      if(s.id==='camp_heal') heal(P.maxHp*.6);
      if(s.id==='camp_hp'){ P.campHp=(P.campHp||0)+30; recalc(); heal(30); }
      if(s.id==='camp_gift'){ openPick(false); return; }
    }
    else if(s.id==='heal') heal(P.maxHp*.4);
    else { S[s.id]+=s.dbl?2:1; const oldMax=P.maxHp; recalc(); if(s.id==='hp'){ heal(25); } if(s.id==='rune') P.shield=(P.shield||0)+1; P.hp=Math.min(P.hp,P.maxHp);
      if(s.id===discId&&!META.sk.includes(s.id)){ META.sk.push(s.id); saveMeta(); G.disc=true; G.discNew=(G.discNew||[]).concat(s.id); num(P.x,P.y-52,0,{s:'Neu entdeckt!',col:'#7fe8ff',size:20}); sfx('bell',{vol:.6,rate:1.2}); burst(P.x,P.y,['#7fe8ff','#fff','#b48cff'],24,300); }
      if(s.r==='X'){ sfx('bell',{vol:.6,rate:1.4}); burst(P.x,P.y,['#ff9ad5','#ffd23f','#7fe8ff','#b48cff'],30,320); ring(P.x,P.y,8,110,'#e0b0ff',.6,7); shake(.25); vibe([20,30,40]); } }
    if(!s.id.startsWith('camp_')||1) num(P.x,P.y-30,0,{s:s.n,col:CATC[s.cat],size:18});
    ring(P.x,P.y,8,60,CATC[s.cat],.4,5); burst(P.x,P.y,[CATC[s.cat],'#fff'],14,220);
    show(null); state='play';
    if(pickFirst){ if(G.xp0>0){ G.xp0--; openPick(true); return; } spawnRoom(); }
    else if(G.altPick){ G.altPick=false; }
    else if(G.xtraPick>0){ G.xtraPick--; openPick(false); }
    else { G.phase='door'; G.doorT=0; G.pt=0; sfx('door',{vol:.6}); }
  },230);
}
function pause(){ if(state!=='play') return; state='pause'; sfx('open',{vol:.5}); qArm=null; $('bRestart').textContent='Neustart'; $('bQuit').textContent=G.mode?'Run beenden':'Hauptmenü'; $('quitInfo').textContent='';
  const st=$('pStats'); const rows=[G.mode==='arena'?['Runde',G.room+1]:['Raum',(G.room+1)+' / '+NR()],...runStats(),['Besiegt',G.kills]];
  st.innerHTML=''; for(const [a,b] of rows){ const x=document.createElement('span'); x.textContent=a; const y=document.createElement('span'); y.textContent=b; st.append(x,y); }
  const ow=$('owned'); ow.innerHTML=''; for(const s of SK) if(S[s.id]){ const d=document.createElement('div'); d.append(iconCanvas(s.id,s.cat,60)); d.append(document.createTextNode(s.n+(s.max>1?' '+S[s.id]:''))); ow.append(d); }
  show('sPause'); }
function resume(){ if(state!=='pause') return; sfx('close',{vol:.5}); show(null); state='play'; }
function fmt(t){ const m=Math.floor(t/60), s=Math.floor(t%60); return m+':'+String(s).padStart(2,'0'); }
