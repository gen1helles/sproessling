'use strict';
// Run-Ende (endRun), Siegesfanfare, Knöpfe in Menü/Pause/Ende
function shareText(){ const B=beatenCh(), mb=META.mb||{}; const top=B.length?CHAPTERS[B[B.length-1]].n:null;
  return 'Sprössling 🌱 Mein Stand: '+(top?B.length+(B.length===1?' Insel':' Inseln')+' befreit (zuletzt '+top+')':'gerade angefangen')+' · Abenteuerstufe '+(META.wl||1)+' · Spielzeit '+ptText()+(mb.arena?' · Wellenprobe: Runde '+mb.arena:'')+(mb.rushT?' · Hüterprobe: '+fmt(mb.rushT):'')+(META.wkp&&META.wkp.id===weekId()&&META.wkp.best?' · Wochenprobe KW '+isoWeek(new Date())+': '+(META.wkp.best===12?'geschafft'+(META.wkp.t?' in '+fmt(META.wkp.t):''):'Raum '+META.wkp.best+'/12'):'')+' – wie weit bist du? https://gen1helles.github.io/sproessling/'; }
// Phönixfeder (v1.10, Lukas 9.12.): nicht mehr automatisch. Bei Tod mit Feder Schnappschuss von META/best vor dem Abrechnen; Knopf im Endbildschirm stellt ihn wieder her und setzt den Run fort.
function featherRevive(){ const sn=G&&G.rvSnap; if(!sn||state!=='end') return; G.rvSnap=null; META=JSON.parse(sn.m); best=JSON.parse(sn.b); if(G.riv) G.riv.res=sn.rr;
  META.feather=Math.max(0,(META.feather||0)-1); saveMeta(); store.set('best',best); G.revived=true; P.dead=false; P.hp=Math.round(P.maxHp*.5); P.inv=2.5; G.bl=[]; G.mk=[]; G.bm=[]; G.ln=[]; G.phase='fight'; G.pt=0; timeScale=1;
  $('bRevive').hidden=true; state='play'; show(null); showHud(true); saveRun(); ring(P.x,P.y,10,140,'#ffd23f',.6,8); burst(P.x,P.y,['#ffd23f','#ff8a3d','#fff'],36,380); shake(.5); sfx('bell',{vol:.8,rate:1.2}); banner('Phönixfeder!','Du stehst wieder auf'); vibe([30,40,60]); }
function endRun(win){
  if(G.wild){ wildEnd(win); return; }
  G.rvSnap=!win&&P.dead&&(META.feather||0)>0&&!G.revived?{m:JSON.stringify(META),b:JSON.stringify(best),rr:G.riv?G.riv.res:null}:null;
  if(!win&&G.riv&&!G.riv.res) rivLose();
  if(win&&!G.mode&&G.pet&&!G.fair){ petBond(15); saveMeta(); } else if(G.pet&&!G.fair) saveMeta(); store.set('run',null); state='end'; const N=NR(), reached=win?N:G.room+1; let rec=false; const bb=G.mode?{room:0,wins:0}:chBest(CH_I); if(G.mode) modeEnd(win);
  if(!G.mode&&win&&CH_I+1<CHAPTERS.length) META.chap=Math.max(META.chap||0,CH_I+1);
  const gp=glutPts(G.glut), earned=Math.round(G.gems*(1+MS.greed)*(G.hard?1.75:1)*(1+glutGem(gp))); G.rkG0=bb.glut||0; if(win&&!G.mode&&gp>(bb.glut||0)){ bb.glut=gp; } if(G.hard&&win){ G.chests.push(CH_I>=2?3:1); bb.hwins=(bb.hwins||0)+1; } META.rvT=Date.now(); const rvB=Math.min(earned,Math.floor(META.rv||0)); META.rv=Math.max(0,(META.rv||0)-rvB); if(earned>0&&!G.chal) META.rvAvg=META.rvAvg?META.rvAvg*.7+earned*.3:earned; G.rvB=rvB; best.total=(best.total||0)+earned+rvB; META.gems+=earned+rvB; if(reached>=3&&!G.mode){ G.chests.push(5); META.lastReach=reached; META.lastCh=CH_I; } META.chests.push(...G.chests);
  const xp0=META.xp, lv0=META.wl, xpG=Math.round(G.kills+reached*4*(1+CH_I*.5)+(win?60*(CH_I+1):0)), ups=grantXp(xpG); saveMeta();
  if(reached>bb.room){ bb.room=reached; rec=true; }
  const newU=(G.discNew||[]).slice(); if(win&&!bb.wins&&!G.mode){ const L=lockedFor(Math.min(2,CH_I+1)); if(L.length){ const id=L[(Math.random()*L.length)|0]; META.sk.push(id); newU.push(id); } }
  const wUnl=['sickle','staff','blades'][CH_I]; let newW=null; if(!G.mode&&win&&wUnl&&!META.wpns.includes(wUnl)){ META.wpns.push(wUnl); newW=newItem(1,'bow',wUnl); }
  if(win&&!G.mode) selCh=-1;
  META.tw=META.tw||{}; if(G.mode){} else if(win) META.tw[CH_I]=0; else if(!bb.wins&&!G.hard) META.tw[CH_I]=(META.tw[CH_I]||0)+1;
  G.medNew=0; if(win&&!G.mode){ META.wwin=META.wwin||{}; META.wwin[G.wpn||'bow']=1; } if(win&&!G.mode){ const md=medalOf(CH_I,G.run,P.hp/P.maxHp); if(md>(bb.med||0)){ bb.med=md; G.medNew=md; } }
  const rkT0=bb.time||0; if(win){ bb.wins=(bb.wins||0)+1; if(!bb.time||G.run<bb.time){ bb.time=G.run; rec=true; } }
  G.rkUp=win&&!G.mode?rkClimb(CH_I,rkT0,bb.time||0,G.rkG0||0,bb.glut||0):'';
  if(G.kills>(best.kills||0)) best.kills=G.kills; META.st=META.st||{}; META.st.runs=(META.st.runs||0)+1; META.st.kills=(META.st.kills||0)+G.kills;
  if(G.gems>(best.gems||0)) best.gems=G.gems;
  store.set('best',best); G.wbN=wbDrop(win,reached); saveMeta();
  $('endT').textContent=win?'Gewonnen!':'Besiegt';
  $('endS').textContent=(G.hard?'Albtraum · ':'')+(glutPts(G.glut)?'Glut '+glutPts(G.glut)+' · ':'')+(win?(CH_I+1<CHAPTERS.length?chap().n+' ist befreit – Kapitel '+(CH_I+2)+' ist offen!':chap().n+' ist befreit.'):'Kapitel '+(CH_I+1)+' · Raum '+reached+' von '+N);
  if(win&&!G.mode){ $('endS').innerHTML=''; $('endS').append(document.createTextNode((G.hard?'Albtraum · ':'')+(glutPts(G.glut)?'Glut '+glutPts(G.glut)+' · ':'')+chap().n+' ist befreit!')); if(CH_I+1<CHAPTERS.length){ const q=document.createElement('span'); q.className='ewOpen'; q.textContent='Kapitel '+(CH_I+2)+' ist offen'; $('endS').append(q); } }
  if(G.mode){ $('endT').textContent=G.mwin?'Geschafft!':'Ende'; $('endS').textContent=modeSub(); }
  const rows=[...(!win&&G.lastHit?[]:[['Gesamtzeit',fmt(G.tot)]]),['Kampfzeit',fmt(G.run)],['Gegner besiegt',G.kills],['Kristalle',G.gems],['Fähigkeiten',SK.reduce((a,s)=>a+S[s.id],0)],['Weitester Raum',Math.min(bb.room,N)+' / '+N]]; if(G.mode) rows.splice(5,1,...modeRows());
  if(bb.time) rows.push(['Bestzeit (Kampf)',fmt(bb.time)]);
  if(G.ghost&&G.mode==='week'){ const n=Math.min((G.spl||[]).length,G.ghost.length); rows.push(['👻 Gegen den Geist',G.mwin&&G.ghost.length>=(G.mlen||12)?sgn(G.run-G.ghost[G.ghost.length-1]):(G.spl||[]).length>G.ghost.length?'weiter gekommen':(G.spl||[]).length<G.ghost.length?'Geist kam weiter':n?sgn(G.spl[n-1]-G.ghost[n-1]):'–']); }
  if(G.riv&&G.riv.txt) rows.push(['👤 Rivale',G.riv.txt]);
  if(G.medNew) rows.push(['🏅 Medaille',MED[G.medNew]+' (neu!)']);
  if(G.rvB>0) rows.push(['🌙 Ausgeruht-Bonus','+'+G.rvB+' Kristalle']);
  if(G.wbN) rows.push(['🌳 '+MAT[CH_I].n,'+'+G.wbN+(G.wbFl?' (Makellos +'+G.wbFl+')':'')]);
  rows.push(['Erfahrung','+'+xpG]);
  const st=$('endStats'); st.innerHTML=''; for(const [a,b] of rows){ const x=document.createElement('span'); x.textContent=a; const y=document.createElement('span'); y.textContent=b; st.append(x,y); }
  if(!win&&G.lastHit){ const L=Object.entries(G.dmgBy||{}).sort((a,b)=>b[1]-a[1]), tot=L.reduce((a,x)=>a+x[1],0)||1, d=document.createElement('div'); d.className='death'; d.textContent='💀 '+srcName(G.lastHit)+' · Schaden: '+L.slice(0,3).map(([k,v])=>srcName(k)+' '+Math.round(v/tot*100)+' %').join(', '); st.append(d); }
  { const E=$('endSk'); E.innerHTML=''; for(const sk of SK){ if(!S[sk.id]) continue; const q=document.createElement('span'); q.title=sk.n; q.append(iconCanvas(sk.id,sk.cat,68)); if(S[sk.id]>1){ const m=document.createElement('em'); m.textContent=S[sk.id]; q.append(m); } E.append(q); }
    for(const b of PBOON) if((G.pb||{})[b.k]){ const q=document.createElement('span'); q.className='pk'; q.title='Pakt: '+b.n; q.append(iconCanvas(b.ic,b.cat,68)); E.append(q); } E.hidden=!E.children.length; }
  fbLog(win,reached);
  const rw=$('endRew'); rw.innerHTML=''; const gl=document.createElement('b'); gl.textContent='Beute: '; rw.append(gl,gemTag('+'+(earned+(G.rvB||0)))); if(G.wbN){ const q=document.createElement('span'); q.className='wbDrop'; q.title=MAT[CH_I].n; q.append(matCanvas(CH_I,96)); const e=document.createElement('b'); e.textContent='+'+G.wbN; q.append(e); if(G.wbFl){ const f=document.createElement('em'); f.className='wbFl'; f.textContent='Makellos!'; q.append(f); } rw.append(q); }
  for(const t of G.chests) rw.append(chestCanvas(t,112,false));
  if(!G.chests.length){ const n=document.createElement('span'); n.className='dim'; n.textContent='· keine Truhe diesmal'; rw.append(n); }
  META.news=META.news||[]; if(newW){ META.news.push({t:'wpn',it:Object.assign({},newW)}); META.seen=META.seen||{}; META.seen['w_'+WT(newW.k)]=1; }
  if(newU.length) META.news.push({t:'sk',ids:newU}); saveMeta();
  $('endLv').textContent='Abenteuerstufe '+lv0; const xf=$('endXp'); xf.style.transition='none'; xf.style.width=Math.min(100,xp0/xpNeed(lv0)*100)+'%';
  setTimeout(()=>{ xf.style.transition='width .9s cubic-bezier(.3,.8,.3,1)'; xf.style.width=ups.length?'100%':Math.min(100,META.xp/xpNeed(META.wl)*100)+'%'; },350);
  if(ups.length) setTimeout(()=>{ $('endLv').textContent='Abenteuerstufe '+META.wl+'!'; $('endLv').classList.add('up'); xf.style.transition='none'; xf.style.width='0%';
    setTimeout(()=>{ xf.style.transition='width .7s'; xf.style.width=Math.min(100,META.xp/xpNeed(META.wl)*100)+'%'; },60); sfx('levelup',{vol:.7}); vibe(30);
    const box=$('endUp'); box.innerHTML=''; for(const u of ups){ const d=document.createElement('div'); d.append(document.createTextNode('Stufe '+u.l+': '),gemTag('+'+u.g)); if(u.ch){ d.append(' + ',chestCanvas(1,80,false)); } box.append(d); } box.hidden=false;
    $('bEndChest').hidden=!META.chests.length; $('bEndChest').textContent=META.chests.length>1?'Beute öffnen ('+META.chests.length+')':'Beute öffnen'; },1300);
  $('bEndRank').hidden=!G.rkUp; $('bEndRank').textContent=G.rkUp?'🏆 '+G.rkUp+' – Code schicken':'';
  $('endLv').classList.remove('up'); $('endUp').hidden=true;
  $('bEndChest').hidden=!META.chests.length; $('bEndChest').textContent=META.chests.length>1?'Beute öffnen ('+META.chests.length+')':'Beute öffnen';
  { const W=!!win, se=$('sEnd'); se.classList.toggle('win',W); se.classList.remove('det'); $('endWin').hidden=!W; $('bEndDet').hidden=!W; $('endMini').hidden=!W; $('ewRain').innerHTML='';
    if(W){ $('ewIsl').replaceChildren(islandCanvas(480,330,CH_I)); $('endMini').innerHTML='Kampfzeit <b>'+fmt(G.run)+'</b> · <b>'+G.kills+'</b> Gegner · <b>'+SK.reduce((a,q)=>a+S[q.id],0)+'</b> Fähigkeiten';
      const cols=['#ffd23f','#ff6a8a','#7fe8ff','#7fe06a','#b48cff','#ffffff']; for(let q=0;q<70;q++){ const i=document.createElement('i'); i.style.left=(Math.random()*100)+'%'; i.style.background=cols[q%cols.length]; i.style.animationDuration=(2.2+Math.random()*2.2)+'s'; i.style.animationDelay=(Math.random()*1.6)+'s'; $('ewRain').append(i); }
      winFanfare(); vibe([30,40,30,40,80]); } }
  $('rec').hidden=!(rec||G.mrec);
  { const shw=(win&&!G.mode&&!(bb.wins>1))||(G.mode&&G.mrec)||(G.mode==='week'&&win)||!!G.chal; $('endShare').hidden=!shw; if(shw){ META.shareNew=1; saveMeta(); } updShareDot(); }
  { const gh=G.ghost&&G.mode==='week'?G.ghost:null, nA=achCheck({ghost:!!gh&&(((G.spl||[]).length>gh.length)||(!!G.mwin&&gh.length>=(G.mlen||12)&&G.run<gh[gh.length-1])),flaw:win&&!G.mode&&CH_I>=7&&P.hp>=P.maxHp-.5,nohit:G.nohitB,syn:SK.filter(q=>q.r==='X'&&S[q.id]).length,pacts:(G.pk||[]).filter(x=>x!=='abgelehnt').length}); if(nA.length) setTimeout(()=>{ info({tag:'Erfolg erreicht!',title:nA.map(a=>a.n).join(' · '),text:nA.map(a=>a.d).join(' ')+' Deine Belohnung ('+nA.reduce((x,a)=>x+(a.g||0),0)+' Kristalle) holst du im Reiter „Proben“ bei den Erfolgen ab.',ok:'Super!'}); },1500); } show('sEnd'); { const rb=$('bRevive'); rb.hidden=!G.rvSnap; if(G.rvSnap) rb.textContent='🪶 Wiederbeleben · '+META.feather+(META.feather===1?' Feder':' Federn'); }; showHud(false); if(win) sfx('coins',{vol:.7});
  if(win&&!G.mode) storyPost();
}
function winFanfare(){ if(!ac||muted) return; const T0=ac.currentTime+.25;
  const nt=(t,f,d,type,v,cut)=>{ const o=ac.createOscillator(), g=ac.createGain(), fl=ac.createBiquadFilter(); o.type=type; o.frequency.value=f; fl.type='lowpass'; fl.frequency.value=cut||3000; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+.02); g.gain.setValueAtTime(v,t+d*.6); g.gain.exponentialRampToValueAtTime(.0008,t+d); o.connect(fl); fl.connect(g); g.connect(master); o.start(t); o.stop(t+d+.05); };
  const hit=(t,v)=>{ const o=ac.createOscillator(), g=ac.createGain(); o.frequency.setValueAtTime(140,t); o.frequency.exponentialRampToValueAtTime(45,t+.3); g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.0008,t+.4); o.connect(g); g.connect(master); o.start(t); o.stop(t+.45);
    const s=ac.createBufferSource(), f=ac.createBiquadFilter(), g2=ac.createGain(); s.buffer=noiseBuf; f.type='highpass'; f.frequency.value=4500; g2.gain.setValueAtTime(v*.35,t); g2.gain.exponentialRampToValueAtTime(.0008,t+1.3); s.connect(f); f.connect(g2); g2.connect(master); s.start(t); s.stop(t+1.35); };
  // Auftakt (Triolen) – dann großer Schlussakkord
  const mel=[[0,392,.14],[.13,523,.14],[.26,659,.14],[.39,784,.32],[.72,659,.14],[.85,784,.14],[.98,1047,1.5]];
  for(const [dt,f,d] of mel){ nt(T0+dt,f,d,'triangle',.16,4000); nt(T0+dt,f*2,d*.8,'sine',.04,6000); nt(T0+dt,f,d,'square',.035,2200); }
  for(const [dt,ch,d] of [[0,[262,330,392],.36],[.39,[330,392,523],.32],[.98,[262,330,392,523],1.6]]) for(const f of ch) nt(T0+dt,f,d,'sawtooth',.045,1800);
  for(const f of [65.4,130.8]) nt(T0+.98,f,1.4,'sawtooth',.07,500);
  hit(T0,.35); hit(T0+.39,.28); hit(T0+.98,.5);
  setTimeout(()=>{ sfx('bell',{vol:.8,rate:1.2}); sfx('coins',{vol:.6}); },1250); }
function menuBest(){}
const BOOT_T=performance.now();
$('bPlay').onclick=()=>{ if(performance.now()-BOOT_T<700||$('sSplash')) return; audioInit(); sfx('click'); const r=store.get('run',null); if(r&&$('bPlay').dataset.ok!=='1'){ $('bPlay').dataset.ok='1'; $('bPlay').textContent='Run verwerfen?'; return; } $('bPlay').dataset.ok=''; store.set('run',null); if(storyPre(selCh)) return; newRun(selCh); };
$('bCont').onclick=()=>{ audioInit(); sfx('click'); resumeRun(); };
$('bAgain').onclick=()=>{ sfx('click'); if(G.mode) newRun(0,G.mode); else newRun(CH_I); };
$('bEndDet').onclick=()=>{ sfx('click'); const se=$('sEnd'); se.classList.toggle('det'); $('bEndDet').textContent=se.classList.contains('det')?'Werte ausblenden ▴':'Alle Werte ▾'; };
$('bMenu').onclick=()=>{ sfx('click'); toMenu(); installTip(); };
$('bEndChest').onclick=()=>openChests(META.chests,()=>{ $('bEndChest').hidden=true; });
$('bResume').onclick=resume;
$('bReroll').onclick=()=>{ if(state!=='pick'||!(G.rerolls>0)) return; G.rerolls--; sfx('pick',{vol:.5,rate:.8}); openPick(pickFirst); };
$('bPerf').onclick=$('bPerfS').onclick=()=>{ sfx('click'); setPerf(perfMode==='auto'?'fast':'auto'); };
$('bFps').onclick=$('bFpsS').onclick=()=>{ sfx('click'); showFps=!showFps; store.set('fps',showFps); $('bFps').textContent=$('bFpsS').textContent='FPS: '+(showFps?'an':'aus'); if(!showFps) $('ver').textContent=VER; };
let qArm=null;
function pArm(id,txt,info,go){ const b=$(id); if(qArm===id){ qArm=null; go(); return; } sfx('click'); qArm=id; $('bRestart').textContent='Neustart'; $('bQuit').textContent=G.mode?'Run beenden':'Hauptmenü'; b.textContent=txt; $('quitInfo').textContent=info; setTimeout(()=>{ if(qArm===id){ qArm=null; b.textContent=id==='bQuit'?(G.mode?'Run beenden':'Hauptmenü'):'Neustart'; $('quitInfo').textContent=''; } },3500); }
$('bRestart').onclick=()=>pArm('bRestart','Wirklich neu?','Der aktuelle Run geht verloren.',()=>{ sfx('click'); if(G.mode) newRun(0,G.mode); else newRun(CH_I); });
$('bQuit').onclick=()=>pArm('bQuit','Wirklich?',G.mode?'Der Run endet – deine bisherige Beute bekommst du.':'Der Run wird gespeichert. Du machst später am Anfang dieses Raums weiter.',()=>{ sfx('click'); if(G.mode){ show(null); endRun(false); return; } saveRun(); toMenu(); });
$('pauseBtn').onclick=e=>{ e.stopPropagation(); audioInit(); pause(); };
$('bJoy1').onclick=$('bJoy2').onclick=()=>{ sfx('click'); setJoy(joyMode==='anchor'?'fixed':joyMode==='fixed'?'float':'anchor'); };
$('bSnd1').onclick=$('bSnd2').onclick=()=>{ audioInit(); setMuted(!muted); sfx('click'); };
{ const bw=document.querySelector('#sChest .bwrap'), bn=$('bChNext'); let bwT=0; new MutationObserver(()=>{ clearTimeout(bwT); if(bn.hidden){ bw.classList.remove('scr'); bw.scrollTop=0; } else bwT=setTimeout(()=>bw.classList.toggle('scr',bw.scrollHeight>bw.clientHeight+2),450); }).observe(bn,{attributes:true,attributeFilter:['hidden']}); }
$('bFull').onclick=()=>{ sfx('click'); if(document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{}); };
function setClean(v){ META.clean=!!v; saveMeta(); $('bClr1').textContent=$('bClr2').textContent='Kampf-Anzeigen: '+(v?'aus':'an'); }
$('bClr1').onclick=$('bClr2').onclick=()=>{ sfx('click'); setClean(!META.clean); };
setClean(META.clean);
$('bMus1').onclick=$('bMus2').onclick=()=>{ audioInit(); setMusic(musOn===1?2:musOn===2?0:1); sfx('click'); };
setMusic(musOn);
document.addEventListener('visibilitychange',()=>{ if(document.hidden) pause(); });

