'use strict';
// Hauptschleife frame(), Startzustand, Tab-Knöpfe
/* ---------- Schleife ---------- */
let last=performance.now();
function frame(now){
  requestAnimationFrame(frame);
  const rdt=Math.min(.05,(now-last)/1000); last=now;
  if(hsCd>0) hsCd-=rdt;
  if(G&&(state==='pick'||state==='picking')) G.tot+=rdt;
  if(G&&state==='play'){
    G.run+=rdt; G.tot+=rdt;
    if(glutOn('clock')&&!G.mode&&G.phase!=='victory'&&!P.dead&&G.run>clockLim()){ P.hp=Math.max(1,P.hp-P.maxHp*.02*rdt); }
    ema=ema*.94+rdt*1000*.06; if(ema>19&&perfMode==='auto'){ slowT+=rdt; if(slowT>1.2&&RS>1.15){ RS=Math.max(1.1,RS-.3); slowT=0; resize(); } } else slowT=Math.max(0,slowT-rdt);
    if(hitstop>0) hitstop-=rdt;
    else update(rdt*timeScale);
    updParts(rdt*(hitstop>0?.15:timeScale));
    phaseLogic(rdt);
  }
  trauma=Math.max(0,trauma-rdt*1.7); const sa=trauma*trauma*11;
  shx=sa*(Math.sin(now*.083)*.6+(Math.random()-.5)*.8); shy=sa*(Math.cos(now*.071)*.6+(Math.random()-.5)*.8);
  if(state!=='menu'&&$('sChest').hidden) render(); updHud(); musWatch(); if(!META.hint1) updHint();
  if(showFps){ fpsN++; fpsT+=rdt; fpsMax=Math.max(fpsMax,rdt); if(fpsT>=.5){ $('ver').textContent=VER+' · '+Math.round(fpsN/fpsT)+' fps · min '+Math.round(1/fpsMax)+' · '+RS.toFixed(2)+'x'; fpsN=0; fpsT=0; fpsMax=0; } }
}
// Vorschau im Menü
G={room:0,time:0,phase:'menu',en:[],ar:[],bl:[],mk:[],ln:[],st:[],gm:[],fx:[],tx:[],bo:[],sched:[],doorT:0,banner:null,trans:null,hurtFx:0,boss:null,gems:0};
resetSkills(); resetPlayer(); grid=parseRoom(0).g;
setMuted(muted); menuBest(); setJoy(joyMode); setPerf(perfMode); resize();
$('bFps').textContent=$('bFpsS').textContent='FPS: '+(showFps?'an':'aus');
$('verSet').textContent='Beta · Version '+VER.slice(1);
for(const t of ['shop','gear','home','tal','modes']) $('t_'+t).prepend(tabIcon(t));
$('t_modes').onclick=()=>{ sfx('click'); lobbyTab('modes'); };
