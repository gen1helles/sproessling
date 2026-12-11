'use strict';
// Start: Menü, Splash, Schleife starten, window.__spr (Test-Zugang), Service Worker
window.__wbE=src=>eval(src); // Test-Zugang (dev/tests/wb_t.py)
$('bWBX').onclick=()=>{ sfx('close',{vol:.5}); wbClose(); };
$('bWBBag').onclick=()=>{ sfx('click'); wbBag(); };
$('wbC').addEventListener('pointerdown',e=>{ if(wbFx) return; const r=$('wbC').getBoundingClientRect(), id=wbHit(e.clientX-r.left,e.clientY-r.top); if(id){ sfx('click'); wbSel=id; wbPanel(); } else if(wbSel||!$('wbBag').hidden){ wbSel=null; $('wbPan').hidden=true; $('wbBag').hidden=true; wbHint(); } });
toMenu();
{ $('spTag').textContent='Beta '+VER.slice(1).split('.').slice(0,2).join('.');
  const NS=/[?&]ns\b/.test(location.search), sp=$('sSplash');
  if(NS){ sp.remove(); }
  else { { const c=$('spC'), g=c.getContext('2d'); const gl=g.createRadialGradient(180,170,10,180,170,150); gl.addColorStop(0,'rgba(255,240,160,.55)'); gl.addColorStop(1,'rgba(255,240,160,0)'); g.fillStyle=gl; g.fillRect(0,0,360,300); g.drawImage(heroCanvas(360,300,5.2,'sprout'),0,-10); }
    const t0=performance.now(); let done=false; requestAnimationFrame(()=>requestAnimationFrame(()=>{ $('spBar').style.width='100%'; }));
    const fin=()=>{ if(done) return; done=true; sp.classList.add('out'); setTimeout(()=>{ sp.remove(); if(!META.intro) introOpen(); else notesCheck(); },500); };
    const ready=(document.fonts&&document.fonts.ready)?document.fonts.ready:Promise.resolve();
    ready.then(()=>{ const w=Math.max(0,1500-(performance.now()-t0)); setTimeout(()=>{ $('spHint').textContent='Bereit!'; setTimeout(fin,450); },w); });
    setTimeout(fin,4000); sp.onclick=()=>{ if(performance.now()-t0>600) fin(); };
  } }
if(document.fonts&&document.fonts.load) document.fonts.load('700 20px Fredoka').then(()=>{ glyphC.clear(); prewarm(); }).catch(()=>{});
requestAnimationFrame(frame);
window.__spr={slash:(a,d)=>{ G.vh=new Set(); slash(a,d); },clearNews:()=>{ newsQ=[]; $('sNews').hidden=true; },ports:()=>PORTS,rivTry,rivMeta,secHit,secretStart,damage,bossGates,endRun,chalStart,duelText,lobbyTab,get _ma(){return [ac,mus]},get mus(){return {th:musTh,I:musInt,on:musOn,ac:ac&&ac.state,step:musStep,g:mus&&+mus.gain.value.toFixed(3)}},itemCanvas,ITEMS,chestCanvas,mkEnemy,CHAPTERS,setCh:i=>{CH_I=i;C=CHAPTERS[i].pal;},get G(){return G},get META(){return META},get MS(){return MS},gl:{lift:()=>glutLift(),glutPts:L=>glutPts(L),glutGem:g=>glutGem(g),get MAX(){return GLUT_MAX},glutLv:k=>glutLv(k),glutTier:v=>glutTier(v),clockLim:()=>clockLim()},P,get S(){return S},get state(){return state},openPick,choose,newRun,loadRoom,spawnRoom,appIcon,kill,toMenu,heroCanvas,reachFix,rollPick,RDOORS,riskOffer,openGlut,openFuse,doFuse,get flow(){return flow},get hsT(){return hsTot},get RS(){return RS}};
try{ if('serviceWorker' in navigator&&window.top===window&&location.protocol==='https:') navigator.serviceWorker.register('sw.js').catch(()=>{}); }catch(e){}
