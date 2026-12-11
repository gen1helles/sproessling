'use strict';
// Eingabe: Joystick, Maus, Tastatur, PC-Modus
/* ---------- Eingabe ---------- */
const inp={id:null,ox:0,oy:0,x:0,y:0,active:false}, JR=64, JK=27;
const keys={};
addEventListener('pointerdown',()=>audioInit(),true);
let isPC=false, uiZ=1, kbMode=store.get('kb',false);
function pcApply(){ isPC=matchMedia('(pointer:fine)').matches&&innerWidth>innerHeight*1.05&&innerWidth>=800; document.body.classList.toggle('pc',isPC); uiZ=isPC?clamp(innerHeight/830,1,1.45):1; document.documentElement.style.setProperty('--uiz',uiZ.toFixed(3)); }
function setKb(v){ if(kbMode===v) return; kbMode=v; store.set('kb',v); if(isPC) resize(); }
function topLayer(){ const L=[...document.querySelectorAll('.modal,.scr')].filter(e=>e.id!=='lobby'&&!e.hidden&&getComputedStyle(e).display!=='none'); if(!L.length) return null; L.sort((a,b)=>((+getComputedStyle(a).zIndex||0)-(+getComputedStyle(b).zIndex||0))||(a.compareDocumentPosition(b)&4?-1:1)); return L[L.length-1]; }
const vis=e=>e&&!e.hidden&&e.offsetParent!==null&&!e.disabled;
function keyUI(e){ const k=e.key, top=topLayer();
  if(k==='f'||k==='F'){ if(state==='play'&&!top) return false; if(document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{}); return true; }
  if(!top){ if(state==='menu'&&!$('p_home').hidden){ if(k==='ArrowLeft'&&vis($('chPrev'))){ $('chPrev').click(); return true; } if(k==='ArrowRight'&&vis($('chNext'))){ $('chNext').click(); return true; } if(k==='Enter'){ const b=vis($('bCont'))?$('bCont'):$('bPlay'); if(vis(b)){ b.click(); return true; } } } return false; }
  if(top.id==='sPick'&&/^[1-4]$/.test(k)){ const c=$('cards').children[+k-1]; if(c){ c.click(); return true; } return false; }
  if(k==='Escape'){ if(top.id==='sPause') return false; const x=[...top.querySelectorAll('button')].find(b=>vis(b)&&(/(Close|X)$/.test(b.id)||/^(Schließen|✕|×)$/.test(b.textContent.trim()))); if(x){ x.click(); return true; } return false; }
  if(k==='Enter'||k===' '){ if(top.id==='sPick') return false;
    if(top.id==='sChest'&&!vis($('bChNext'))){ $('chStage').click(); return true; }
    const b=[...top.querySelectorAll('.btn')].find(b=>vis(b)&&!b.classList.contains('alt')); if(b){ b.click(); return true; } }
  return false; }
addEventListener('blur',()=>{ for(const k in keys) keys[k]=false; if(inp.id!==null){ inp.id=null; inp.active=false; } if(state==='play'&&G&&!G.trans) pause(); });
document.addEventListener('visibilitychange',()=>{ if(document.hidden){ for(const k in keys) keys[k]=false; if(state==='play'&&G) pause(); } });
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{
  audioInit();
  if(state!=='play'||inp.id!==null) return;
  if(e.pointerType==='mouse') setKb(false);
  inp.id=e.pointerId; inp.x=e.clientX; inp.y=e.clientY; inp.active=true;
  if(joyMode==='fixed'){ inp.ox=joyX; inp.oy=joyY; } else { inp.ox=inp.x; inp.oy=inp.y; }
  try{cv.setPointerCapture(e.pointerId)}catch(_){}
  e.preventDefault();
});
cv.addEventListener('pointermove',e=>{
  if(e.pointerId!==inp.id) return; inp.x=e.clientX; inp.y=e.clientY;
  const dx=inp.x-inp.ox, dy=inp.y-inp.oy, d=Math.hypot(dx,dy), R=JR;
  if(d>R&&joyMode!=='fixed'){ inp.ox=inp.x-dx/d*R; inp.oy=inp.y-dy/d*R; }
});
const endPtr=e=>{ if(e.pointerId===inp.id){ inp.id=null; inp.active=false; } };
cv.addEventListener('pointerup',endPtr); cv.addEventListener('pointercancel',endPtr); cv.addEventListener('lostpointercapture',endPtr);
addEventListener('keydown',e=>{
  audioInit(); if(e.repeat&&!/^(w|a|s|d|arrow)/i.test(e.key)) return;
  if(/^(TEXTAREA|INPUT)$/.test(e.target&&e.target.tagName||'')&&e.key!=='Escape') return;
  if(state!=='play'&&keyUI(e)){ e.preventDefault(); return; }
  keys[e.key.toLowerCase()]=true;
  if(state==='play'&&/^(w|a|s|d|arrowup|arrowdown|arrowleft|arrowright)$/i.test(e.key)) setKb(true);
  if((e.key==='p'||e.key==='P'||e.key==='Escape')){ if(state==='play') pause(); else if(state==='pause') resume(); }
  if(e.key.startsWith('Arrow')||e.key===' ') e.preventDefault();
});
addEventListener('keyup',e=>{ keys[e.key.toLowerCase()]=false; });
function readInput(){
  if(window.__bot){ window.__ms=window.__ms||((x,y)=>moveSolid(Math.floor(x/T),Math.floor(y/T))); return window.__bot(); } // Test-Hook (dev/tools/druck.py)
  if(inp.active){
    const dx=inp.x-inp.ox, dy=inp.y-inp.oy, d=Math.hypot(dx,dy);
    if(d>6){ const m=Math.min(1,(d-6)/14); return {x:dx/d*m,y:dy/d*m,m}; }
    return {x:0,y:0,m:0};
  }
  const kx=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0), ky=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0);
  if(kx||ky){ const l=Math.hypot(kx,ky); return {x:kx/l,y:ky/l,m:1}; }
  return {x:0,y:0,m:0};
}

