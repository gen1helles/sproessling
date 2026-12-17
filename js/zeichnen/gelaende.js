'use strict';
// Größe/Kamera (resize), Gelände (drawTerrain), Büsche, Felsen
/* ---------- Zeichnen ---------- */
let W=0,H=0,DPR=1,scale=1,ox=0,oy=0,terr=null,terrDirty=true,RS=Math.min(2,window.devicePixelRatio||1),ema=16,slowT=0,perfMode=store.get('perf','auto'),showFps=store.get('fps',false),lite=false,fpsN=0,fpsT=0,fpsMax=0;
function setPerf(m){ perfMode=m; store.set('perf',m); lite=m==='fast'; RS=m==='fast'?1.15:Math.min(2,window.devicePixelRatio||1); for(const id of ['bPerf','bPerfS']) $(id).textContent='Leistung: '+(m==='fast'?'schnell':'Auto'); resize(); }
function camTarget(){ if(G&&G.flee) return {x:0,y:clamp(P.y-VH*.62,0,Math.max(0,RH-VH))}; if(!G||!G.exp) return {x:0,y:0}; return {x:clamp(P.x-VW/2,0,RW-VW),y:clamp(P.y-VH*.55,0,RH-VH)}; }
function resize(){
  pcApply(); DPR=RS; W=innerWidth; H=innerHeight;
  cv.width=Math.round(W*DPR); cv.height=Math.round(H*DPR); cv.style.width=W+'px'; cv.style.height=H+'px';
  const top=($('hud').hidden?60:$('hud').getBoundingClientRect().bottom)+6;
  const sTop=Math.max(top,54), bot=isPC&&kbMode?46:190;
  scale=Math.min((W-6)/(VW+B*2),(H-sTop-bot)/(VH+B*2+FACE));
  ox=(W-VW*scale)/2;
  oy=sTop+(B+FACE)*scale+2; const rb=oy+(VH+B)*scale; joyX=W/2; joyY=Math.min(H-JR-18,rb+(H-rb)/2);
  if(isPC){ const z=uiZ, hw=VW*scale; $('hud').style.left=Math.max(0,(ox-8)/z)+'px'; $('hud').style.right=Math.max(0,(W-ox-hw-8)/z)+'px'; } else { $('hud').style.left=$('hud').style.right=''; }
  { const k=Math.min(3.2,scale*DPR*1.5); if(k!==glyphK||!glyphC.size){ glyphC.clear(); glyphK=k; if(state!=='play') prewarm(); } }
  terrDirty=true;
}
addEventListener('resize',resize);
function homeFit(){ const w=innerWidth, h=innerHeight, off=document.body.classList.contains('pc')||w>560, R=document.documentElement.style; let hv=off?1:Math.max(1,Math.min(1.3,(h/w)/1.78));
  const set=()=>{ R.setProperty('--hv',hv.toFixed(3)); R.setProperty('--hk',Math.max(1,Math.min(hv,w/325)).toFixed(3)); }; set();
  // passt es nicht (z. B. mit Truhen-Knopf), stufenweise kleiner, bis nichts mehr scrollt
  const m=document.querySelector('.lmain'); if(!off&&m&&!$('p_home').hidden) for(let i=0;i<8&&hv>1&&m.scrollHeight>m.clientHeight+1;i++){ hv=Math.max(1,hv-.04); set(); } }
homeFit(); addEventListener('resize',homeFit);

function mulberry(a){ return ()=>{ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
let C=PAL_F;
function buildTerrain(){
  const s=scale*DPR, m=B+14, w=Math.ceil((RW+2*m)*s), h=Math.ceil((RH+2*m)*s);
  if(!terr) terr=document.createElement('canvas');
  terr.width=w; terr.height=h; const g=terr.getContext('2d');
  g.setTransform(s,0,0,s,m*s,m*s); drawTerrain(g,m); terrDirty=false;
}
function drawTerrain(g,m){
  const rnd=mulberry(G?G.room*977+13:7);
  g.fillStyle=C.bg; g.fillRect(-m,-m,RW+2*m,RH+2*m);
  g.fillStyle=C.floor1; g.fillRect(0,0,RW,RH);
  for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++) if((r+c)%2&&grid[r][c]!==2){ g.fillStyle=C.floor2; g.fillRect(c*T,r*T,T,T); }
  if(C.mine||C.thorn) terrK11(g,rnd,'floor');
  if(C.wreck) terrK15(g,rnd,'floor');
  if(C.spore) terrK16(g,rnd,'floor');
  if(C.titan) terrK18(g,rnd,'floor');
  if(C.temple){ g.strokeStyle='rgba(95,78,40,.2)'; g.lineWidth=1.5; g.beginPath(); for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++) if(grid[r][c]!==2) g.rect(c*T+1.5,r*T+1.5,T-3,T-3); g.stroke();
    for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]!==0) continue; const q=rnd(), x=c*T, y=r*T;
      if(q<.05){ g.fillStyle='rgba(217,164,65,.55)'; g.beginPath(); g.arc(x+T/2,y+T/2,6,0,TAU); g.fill(); g.strokeStyle='rgba(217,164,65,.55)'; g.lineWidth=1.8; g.beginPath(); for(let k=0;k<8;k++){ const a=k*Math.PI/4; g.moveTo(x+T/2+Math.cos(a)*8,y+T/2+Math.sin(a)*8); g.lineTo(x+T/2+Math.cos(a)*12,y+T/2+Math.sin(a)*12); } g.stroke(); }
      else if(q<.2){ g.fillStyle='rgba(95,150,70,.35)'; g.beginPath(); g.ellipse(x+8+rnd()*24,y+8+rnd()*24,8+rnd()*8,4+rnd()*4,0,0,TAU); g.fill(); }
      else if(q<.3){ g.strokeStyle='rgba(90,70,40,.3)'; g.lineWidth=1.4; g.beginPath(); const sx=x+6+rnd()*10, sy=y+6+rnd()*10; g.moveTo(sx,sy); g.lineTo(sx+8,sy+6); g.lineTo(sx+10,sy+14); g.moveTo(sx+8,sy+6); g.lineTo(sx+16,sy+5); g.stroke(); } } }
  if(C.castle){ g.strokeStyle='rgba(20,20,30,.28)'; g.lineWidth=1.4; g.beginPath(); for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]===2) continue; const x=c*T, y=r*T; g.moveTo(x,y+.7); g.lineTo(x+T,y+.7); g.moveTo(x+(r%2?T/2:0)+.7,y); g.lineTo(x+(r%2?T/2:0)+.7,y+T); } g.stroke();
    for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]!==0) continue; const q=rnd(), x=c*T, y=r*T; if(q<.12){ g.fillStyle='rgba(90,120,80,.22)'; g.beginPath(); g.ellipse(x+8+rnd()*24,y+8+rnd()*24,7+rnd()*6,3+rnd()*3,0,0,TAU); g.fill(); } else if(q<.22){ g.strokeStyle='rgba(20,20,30,.35)'; g.lineWidth=1.3; g.beginPath(); const sx=x+6+rnd()*14, sy=y+6+rnd()*14; g.moveTo(sx,sy); g.lineTo(sx+7,sy+5); g.lineTo(sx+9,sy+13); g.moveTo(sx+7,sy+5); g.lineTo(sx+15,sy+4); g.stroke(); } else if(q<.3){ g.fillStyle='rgba(255,255,255,.06)'; g.fillRect(x+2,y+2,T/2-3,T-4); } }
    const cc=Math.floor(COLS/2); g.fillStyle='#6e2430'; for(let r=0;r<ROWS;r++){ if(grid[r][cc]!==0) continue; g.fillRect(cc*T-6,r*T,T+12,T); } g.fillStyle='#c9a24a'; for(let r=0;r<ROWS;r++){ if(grid[r][cc]!==0) continue; g.fillRect(cc*T-4,r*T,2.5,T); g.fillRect(cc*T+T+1.5,r*T,2.5,T); if(r%2===0){ g.beginPath(); g.moveTo(cc*T+T/2,r*T+T/2-6); g.lineTo(cc*T+T/2+5,r*T+T/2); g.lineTo(cc*T+T/2,r*T+T/2+6); g.lineTo(cc*T+T/2-5,r*T+T/2); g.closePath(); g.fill(); } } }
  if(C.library){ g.strokeStyle='rgba(20,10,20,.3)'; g.lineWidth=1.2; g.beginPath(); for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]===2) continue; const x=c*T, y=r*T; for(let q=1;q<4;q++){ g.moveTo(x,y+q*T/4); g.lineTo(x+T,y+q*T/4); } const ox=((r*3+c)%4)*T/4; g.moveTo(x+ox,y); g.lineTo(x+ox,y+T/4); g.moveTo(x+(ox+T/2)%T,y+T/4); g.lineTo(x+(ox+T/2)%T,y+T/2); g.moveTo(x+(ox+T/4)%T,y+T/2); g.lineTo(x+(ox+T/4)%T,y+T*.75); g.moveTo(x+(ox+T*.75)%T,y+T*.75); g.lineTo(x+(ox+T*.75)%T,y+T); } g.stroke();
    const cc=Math.floor(COLS/2); g.fillStyle='#3a2448'; for(let r=0;r<ROWS;r++){ if(grid[r][cc]!==0) continue; g.fillRect(cc*T-8,r*T,T+16,T); } g.fillStyle='#c9a24a'; for(let r=0;r<ROWS;r++){ if(grid[r][cc]!==0) continue; g.fillRect(cc*T-6,r*T,2,T); g.fillRect(cc*T+T+4,r*T,2,T); if(r%3===1){ g.strokeStyle='rgba(201,162,74,.75)'; g.lineWidth=1.6; g.beginPath(); g.arc(cc*T+T/2,r*T+T/2,9,0,TAU); g.moveTo(cc*T+T/2,r*T+T/2-9); g.lineTo(cc*T+T/2+7,r*T+T/2+5); g.lineTo(cc*T+T/2-7,r*T+T/2+5); g.closePath(); g.stroke(); } }
    { const mr=Math.floor(ROWS*.42); if(grid[mr]&&grid[mr][cc]===0){ g.strokeStyle='rgba(180,140,255,.16)'; g.lineWidth=2.5; g.beginPath(); g.arc(RW/2,mr*T+T/2,T*1.7,0,TAU); g.stroke(); g.beginPath(); g.arc(RW/2,mr*T+T/2,T*1.35,0,TAU); g.stroke(); g.lineWidth=1.6; g.beginPath(); for(let k=0;k<6;k++){ const a=k*Math.PI/3, b=(k+2)*Math.PI/3; g.moveTo(RW/2+Math.cos(a)*T*1.35,mr*T+T/2+Math.sin(a)*T*1.35); g.lineTo(RW/2+Math.cos(b)*T*1.35,mr*T+T/2+Math.sin(b)*T*1.35); } g.stroke(); } }
    for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]!==0||c===cc) continue; const q=rnd(), x=c*T, y=r*T; if(q<.04){ g.fillStyle='rgba(12,14,40,.55)'; g.beginPath(); g.ellipse(x+10+rnd()*20,y+10+rnd()*20,5+rnd()*5,3+rnd()*3,rnd()*3,0,TAU); g.fill(); g.beginPath(); g.arc(x+8+rnd()*24,y+8+rnd()*24,1.8,0,TAU); g.fill(); } else if(q<.07){ g.save(); g.translate(x+10+rnd()*20,y+10+rnd()*20); g.rotate(rnd()*TAU); g.fillStyle='rgba(240,230,205,.85)'; g.fillRect(-6,-8,12,16); g.strokeStyle='rgba(40,20,30,.5)'; g.lineWidth=1; g.strokeRect(-6,-8,12,16); g.strokeStyle='rgba(80,60,60,.45)'; g.beginPath(); for(let k=0;k<4;k++){ g.moveTo(-4,-5+k*3.5); g.lineTo(4,-5+k*3.5); } g.stroke(); g.restore(); } } }
  if(C.sky){ const cc=Math.floor(COLS/2); for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]!==0) continue; const q=rnd(), x=c*T, y=r*T; if(q<.25){ g.fillStyle='rgba(180,230,140,.35)'; g.beginPath(); g.ellipse(x+10+rnd()*20,y+10+rnd()*20,10+rnd()*8,5+rnd()*4,0,0,TAU); g.fill(); } else if(q<.35){ g.fillStyle='rgba(60,110,50,.18)'; g.beginPath(); g.ellipse(x+T/2,y+T/2,12,6,rnd(),0,TAU); g.fill(); } }
    for(let r=0;r<ROWS;r++){ if(grid[r][cc]!==0) continue; for(let k=0;k<2;k++){ const x=cc*T+6+rnd()*(T-12), y=r*T+5+k*T/2+rnd()*8; g.fillStyle='#e8e6ee'; g.strokeStyle='rgba(60,60,80,.45)'; g.lineWidth=1.5; g.beginPath(); g.ellipse(x,y,9+rnd()*3,5.5,rnd()*.4-.2,0,TAU); g.fill(); g.stroke(); } } }
  if(WIND.length) for(const w of WIND){ const x=w.c*T+T/2, y=w.r*T+T/2; g.fillStyle='rgba(255,255,255,.12)'; g.fillRect(w.c*T,w.r*T+4,T,T-8); g.strokeStyle='rgba(255,255,255,.5)'; g.lineWidth=2.4; g.lineCap='round'; g.beginPath(); for(const o of [-8,6]){ g.moveTo(x+o-w.d*5,y-6); g.lineTo(x+o+w.d*3,y); g.lineTo(x+o-w.d*5,y+6); } g.stroke(); }
  if(C.twilight) for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]!==0) continue; const q=rnd(), x=c*T, y=r*T; if(q<.22){ g.fillStyle='rgba(90,140,110,.16)'; g.beginPath(); g.ellipse(x+10+rnd()*20,y+10+rnd()*20,10+rnd()*8,5+rnd()*4,0,0,TAU); g.fill(); } else if(q<.3){ g.fillStyle='rgba(20,15,40,.18)'; g.beginPath(); g.ellipse(x+T/2,y+T/2,12,6,rnd(),0,TAU); g.fill(); } }
  if(C.library||C.sky) for(const v of VENTS){ if(C.library){ g.fillStyle='rgba(40,20,60,.55)'; g.beginPath(); g.arc(v.x,v.y,20,0,TAU); g.fill(); g.strokeStyle='#8a5ad8'; g.lineWidth=2.2; g.beginPath(); g.arc(v.x,v.y,19,0,TAU); g.stroke(); g.beginPath(); g.arc(v.x,v.y,13,0,TAU); g.stroke(); g.lineWidth=1.6; g.beginPath(); for(let k=0;k<5;k++){ const a=k*TAU/5-Math.PI/2, b=(k+2)*TAU/5-Math.PI/2; g.moveTo(v.x+Math.cos(a)*13,v.y+Math.sin(a)*13); g.lineTo(v.x+Math.cos(b)*13,v.y+Math.sin(b)*13); } g.stroke(); }
    else { g.fillStyle='#d8dce8'; g.strokeStyle=OUT; g.lineWidth=2.5; g.beginPath(); g.ellipse(v.x,v.y+2,17,12,0,0,TAU); g.fill(); g.stroke(); g.fillStyle='#4a6a9a'; g.beginPath(); g.ellipse(v.x,v.y+2,10,6.5,0,0,TAU); g.fill(); g.strokeStyle='rgba(255,255,255,.8)'; g.lineWidth=1.6; g.beginPath(); g.arc(v.x,v.y+2,5,0,4.2); g.stroke(); } } else
  if(C.mine||C.thorn) terrK11(g,rnd,'vents');
  if(C.wreck) terrK15(g,rnd,'vents');
  else if(C.twilight) for(const v of VENTS){ g.fillStyle='#1c1828'; g.beginPath(); g.ellipse(v.x,v.y+2,16,11,0,0,TAU); g.fill(); g.strokeStyle=OUT; g.lineWidth=2.5; g.stroke(); g.strokeStyle='#3f5a3a'; g.lineWidth=2.2; for(let k=0;k<6;k++){ const a=k*TAU/6+.3; g.beginPath(); g.moveTo(v.x+Math.cos(a)*6,v.y+2+Math.sin(a)*4); g.lineTo(v.x+Math.cos(a)*15,v.y+2+Math.sin(a)*10); g.stroke(); } g.fillStyle='#8a5ad8'; g.beginPath(); g.arc(v.x,v.y+2,2.5,0,TAU); g.fill(); }
  else if(C.castle) for(const v of VENTS){ g.fillStyle='#3a3c48'; rrect(g,v.x-16,v.y-13,32,28,4); g.fill(); g.strokeStyle=OUT; g.lineWidth=2.5; g.stroke(); g.fillStyle='#14141c'; for(const dx of [-9,-3,3,9]){ g.fillRect(v.x+dx-1.6,v.y-8,3.2,18); } g.fillStyle='#8a8e9c'; for(const [dx,dy] of [[-12,-9],[12,-9],[-12,11],[12,11]]){ g.beginPath(); g.arc(v.x+dx,v.y+dy,1.8,0,TAU); g.fill(); } }
  else if(C.temple) for(const v of VENTS){ g.fillStyle='#8f7f58'; rrect(g,v.x-16,v.y-14,32,30,4); g.fill(); g.strokeStyle=OUT; g.lineWidth=2.5; g.stroke(); g.fillStyle='#b8a676'; rrect(g,v.x-13,v.y-12,26,24,3); g.fill();
    g.fillStyle='#2a2418'; for(const [dx,dy] of [[0,-9],[0,9],[-10,0],[10,0],[-8,-7],[8,-7],[-8,7],[8,7]]){ g.beginPath(); g.arc(v.x+dx,v.y+dy+1,1.8,0,TAU); g.fill(); } g.fillStyle='#d9a441'; g.beginPath(); g.arc(v.x,v.y+1,4.5,0,TAU); g.fill(); g.lineWidth=1.6; g.stroke(); }
  else if(C.crystal) for(const v of VENTS){ g.fillStyle='#24323e'; g.beginPath(); for(let k=0;k<6;k++){ const a=k*Math.PI/3+.5; g.lineTo(v.x+Math.cos(a)*16,v.y+2+Math.sin(a)*11); } g.closePath(); g.fill(); g.strokeStyle=OUT; g.lineWidth=2.5; g.stroke(); g.fillStyle='#b98cff'; for(const [dx,dy] of [[-6,1],[5,-1],[0,5]]){ g.beginPath(); g.moveTo(v.x+dx-3,v.y+dy+3); g.lineTo(v.x+dx,v.y+dy-5); g.lineTo(v.x+dx+3,v.y+dy+3); g.closePath(); g.fill(); } }
  else for(const v of VENTS){ g.fillStyle='#2a1c1c'; g.beginPath(); g.ellipse(v.x,v.y+2,15,10,0,0,TAU); g.fill(); g.strokeStyle=OUT; g.lineWidth=2.5; g.stroke(); g.fillStyle='#ff6a2b'; g.beginPath(); g.ellipse(v.x,v.y+3,7,4,0,0,TAU); g.fill(); g.fillStyle='#ffe066'; g.beginPath(); g.ellipse(v.x,v.y+3,3,1.8,0,0,TAU); g.fill(); }
  // Eisflächen
  for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(!ICE[r]||!ICE[r][c]) continue; const x=c*T,y=r*T; g.fillStyle='#bfe2f6'; g.fillRect(x,y,T,T);
    g.strokeStyle='rgba(255,255,255,.75)'; g.lineWidth=2.2; g.lineCap='round'; g.beginPath(); const a=rnd()*20; g.moveTo(x+4+a*.5,y+30); g.lineTo(x+16+a*.5,y+18); g.moveTo(x+18+a*.4,y+34); g.lineTo(x+26+a*.4,y+26); g.stroke(); }
  g.strokeStyle='rgba(80,130,180,.55)'; g.lineWidth=2.5; g.beginPath();
  for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(!ICE[r]||!ICE[r][c]) continue; const x=c*T,y=r*T, I=(cc,rr)=>!!(ICE[rr]&&ICE[rr][cc]);
    if(!I(c,r-1)){ g.moveTo(x,y); g.lineTo(x+T,y); } if(!I(c,r+1)){ g.moveTo(x,y+T); g.lineTo(x+T,y+T); } if(!I(c-1,r)){ g.moveTo(x,y); g.lineTo(x,y+T); } if(!I(c+1,r)){ g.moveTo(x+T,y); g.lineTo(x+T,y+T); } }
  g.stroke();
  // Deko
  for(let i=0;i<70;i++){ const x=rnd()*RW, y=rnd()*RH; if(gAt(Math.floor(x/T),Math.floor(y/T))!==0) continue;
    const k=rnd();
    if(ICE[Math.floor(y/T)]&&ICE[Math.floor(y/T)][Math.floor(x/T)]) continue;
    if(C.mine||C.thorn){ dekoK11(g,x,y,k,rnd); continue; }
    if(C.wreck){ dekoK15(g,x,y,k,rnd); continue; }
    if(C.spore){ dekoK16(g,x,y,k,rnd); continue; }
    if(C.titan){ dekoK18(g,x,y,k,rnd); continue; }
    if(C.volcano){ if(k<.4){ g.strokeStyle='rgba(255,120,50,.55)'; g.lineWidth=1.8; g.beginPath(); g.moveTo(x,y); g.lineTo(x+6,y+2); g.lineTo(x+9,y-2); g.moveTo(x+6,y+2); g.lineTo(x+7,y+7); g.stroke(); }
      else if(k<.75){ g.fillStyle='#5a4a46'; g.strokeStyle='rgba(43,33,53,.5)'; g.lineWidth=1.4; g.beginPath(); g.ellipse(x,y,3.6,2.6,0,0,TAU); g.fill(); g.stroke(); }
      else { g.fillStyle='#2a1e1e'; g.beginPath(); g.ellipse(x,y,5,2.4,0,0,TAU); g.fill(); } continue; }
    if(C.library){ if(Math.abs(x-RW/2)<T*.8) continue; if(k<.3){ g.fillStyle=['#7a3a3a','#3a4a7a','#3a6a4a','#6a4a2a'][(rnd()*4)|0]; g.strokeStyle='rgba(20,10,20,.6)'; g.lineWidth=1.2; g.save(); g.translate(x,y); g.rotate(rnd()*3); g.fillRect(-6,-4,12,8); g.strokeRect(-6,-4,12,8); g.fillStyle='#efe2c4'; g.fillRect(-5,2.5,10,1.5); g.restore(); }
      else if(k<.5){ g.fillStyle='rgba(255,210,120,.18)'; g.beginPath(); g.arc(x,y-4,8,0,TAU); g.fill(); g.fillStyle='#efe6d0'; g.strokeStyle='rgba(30,20,20,.6)'; g.lineWidth=1.2; g.fillRect(x-2,y-6,4,8); g.strokeRect(x-2,y-6,4,8); g.fillStyle='#ffcf5a'; g.beginPath(); g.ellipse(x,y-8.5,1.6,2.6,0,0,TAU); g.fill(); }
      else if(k<.75){ g.fillStyle='rgba(190,150,255,.55)'; g.beginPath(); g.arc(x,y,1.4,0,TAU); g.fill(); g.strokeStyle='rgba(190,150,255,.3)'; g.lineWidth=1; g.beginPath(); g.moveTo(x-4,y); g.lineTo(x+4,y); g.moveTo(x,y-4); g.lineTo(x,y+4); g.stroke(); }
      else { g.strokeStyle='rgba(30,20,30,.5)'; g.lineWidth=1.2; g.beginPath(); g.moveTo(x-5,y+2); g.quadraticCurveTo(x,y-3,x+6,y+1); g.stroke(); } continue; }
    if(C.sky){ if(k<.45){ g.strokeStyle=C.tuft; g.lineWidth=2.2; g.lineCap='round'; g.beginPath(); g.moveTo(x-3,y); g.lineTo(x-5,y-6); g.moveTo(x,y); g.lineTo(x,y-8); g.moveTo(x+3,y); g.lineTo(x+5,y-6); g.stroke(); }
      else if(k<.7){ g.fillStyle=rnd()<.5?'#fff':'#ffe9a0'; for(let p=0;p<5;p++){ g.beginPath(); g.arc(x+Math.cos(p*1.26)*2.6,y+Math.sin(p*1.26)*2.6,1.9,0,TAU); g.fill(); } g.fillStyle='#f2b23a'; g.beginPath(); g.arc(x,y,1.4,0,TAU); g.fill(); }
      else if(k<.82){ g.save(); g.translate(x,y); g.rotate(rnd()*TAU); g.strokeStyle='rgba(60,60,80,.5)'; g.lineWidth=1; g.fillStyle='#f4f4fa'; g.beginPath(); g.moveTo(-6,0); g.quadraticCurveTo(0,-3,6,0); g.quadraticCurveTo(0,3,-6,0); g.fill(); g.stroke(); g.restore(); }
      else { g.fillStyle='#c8ccd8'; g.strokeStyle='rgba(43,43,63,.45)'; g.lineWidth=1.4; g.beginPath(); g.ellipse(x,y,3.6,2.6,0,0,TAU); g.fill(); g.stroke(); } continue; }
    if(C.castle){ if(Math.abs(x-RW/2)<T*.7) continue; if(k<.35){ g.save(); g.translate(x,y); g.rotate(rnd()*TAU); g.strokeStyle='#1a1a22'; g.lineWidth=1.3; g.beginPath(); g.moveTo(-6,0); g.lineTo(6,0); g.stroke(); g.fillStyle='#24242e'; g.beginPath(); g.moveTo(-4,0); g.quadraticCurveTo(0,-3.5,6,0); g.quadraticCurveTo(0,3.5,-4,0); g.fill(); g.restore(); }
      else if(k<.6){ g.strokeStyle='rgba(200,170,90,.55)'; g.lineWidth=1.4; g.lineCap='round'; g.beginPath(); for(let p=0;p<3;p++){ const a=rnd()*Math.PI; g.moveTo(x-Math.cos(a)*5,y-Math.sin(a)*2); g.lineTo(x+Math.cos(a)*5,y+Math.sin(a)*2); } g.stroke(); }
      else if(k<.85){ g.fillStyle='#6a6c7a'; g.strokeStyle='rgba(20,20,30,.5)'; g.lineWidth=1.3; g.beginPath(); g.ellipse(x,y,3.6,2.6,0,0,TAU); g.fill(); g.stroke(); }
      else { g.strokeStyle=C.tuft; g.lineWidth=2; g.lineCap='round'; g.beginPath(); g.moveTo(x-3,y); g.lineTo(x-4,y-5); g.moveTo(x,y); g.lineTo(x,y-7); g.moveTo(x+3,y); g.lineTo(x+4,y-5); g.stroke(); } continue; }
    if(C.twilight){ if(k<.45){ g.save(); g.translate(x,y); g.rotate(rnd()*TAU); g.fillStyle=['#d9733a','#b8473a','#e0a840','#8a5a3a'][(rnd()*4)|0]; g.strokeStyle='rgba(30,20,40,.45)'; g.lineWidth=1.1; g.beginPath(); g.moveTo(-5,0); g.quadraticCurveTo(0,-4,5,0); g.quadraticCurveTo(0,4,-5,0); g.fill(); g.stroke(); g.restore(); }
      else if(k<.58){ g.fillStyle='rgba(120,230,255,.18)'; g.beginPath(); g.arc(x,y-3,7,0,TAU); g.fill(); g.strokeStyle='rgba(30,20,40,.6)'; g.lineWidth=1.2; g.fillStyle='#d8d0e8'; g.fillRect(x-1,y-3,2,5); g.beginPath(); g.ellipse(x,y-4,4,2.6,0,Math.PI,TAU); g.closePath(); g.fillStyle='#7fe8ff'; g.fill(); g.stroke(); }
      else if(k<.82){ g.strokeStyle=C.tuft; g.lineWidth=2; g.lineCap='round'; g.beginPath(); g.moveTo(x-3,y); g.lineTo(x-5,y-6); g.moveTo(x,y); g.lineTo(x,y-8); g.moveTo(x+3,y); g.lineTo(x+5,y-6); g.stroke(); }
      else { g.fillStyle='#6a6688'; g.strokeStyle='rgba(20,15,40,.5)'; g.lineWidth=1.3; g.beginPath(); g.ellipse(x,y,3.6,2.6,0,0,TAU); g.fill(); g.stroke(); } continue; }
    if(C.temple){ if(k<.4){ g.strokeStyle=C.tuft; g.lineWidth=2.2; g.lineCap='round'; g.beginPath(); g.moveTo(x-3,y); g.lineTo(x-5,y-6); g.moveTo(x,y); g.lineTo(x,y-8); g.moveTo(x+3,y); g.lineTo(x+5,y-6); g.stroke(); }
      else if(k<.65){ g.save(); g.translate(x,y); g.rotate(rnd()*TAU); g.fillStyle=rnd()<.6?'#6aa84a':'#c9a43f'; g.strokeStyle='rgba(43,33,20,.45)'; g.lineWidth=1.2; g.beginPath(); g.moveTo(-5,0); g.quadraticCurveTo(0,-4,5,0); g.quadraticCurveTo(0,4,-5,0); g.fill(); g.stroke(); g.restore(); }
      else if(k<.82){ g.fillStyle=rnd()<.5?'#ff8a5a':'#ffd23f'; for(let p=0;p<5;p++){ g.beginPath(); g.arc(x+Math.cos(p*1.26)*2.8,y+Math.sin(p*1.26)*2.8,2,0,TAU); g.fill(); } g.fillStyle='#fff4c0'; g.beginPath(); g.arc(x,y,1.4,0,TAU); g.fill(); }
      else { g.fillStyle='#a8946a'; g.strokeStyle='rgba(43,33,20,.45)'; g.lineWidth=1.4; g.beginPath(); g.ellipse(x,y,3.6,2.6,0,0,TAU); g.fill(); g.stroke(); } continue; }
    if(C.crystal){ if(k<.35){ g.strokeStyle='rgba(20,40,50,.35)'; g.lineWidth=1.6; g.beginPath(); g.moveTo(x,y); g.lineTo(x+6,y+2); g.lineTo(x+9,y-2); g.moveTo(x+6,y+2); g.lineTo(x+7,y+7); g.stroke(); }
      else if(k<.7){ g.fillStyle=k<.52?'#d9a8ff':'#8ff4ff'; g.strokeStyle=OUT; g.lineWidth=1.3; g.beginPath(); g.moveTo(x,y-7); g.lineTo(x+3,y); g.lineTo(x,y+2); g.lineTo(x-3,y); g.closePath(); g.fill(); g.stroke(); if(k<.45){ g.beginPath(); g.moveTo(x+5,y-3); g.lineTo(x+7,y+1); g.lineTo(x+5,y+2); g.lineTo(x+3,y+1); g.closePath(); g.fill(); g.stroke(); } }
      else if(k<.85){ g.fillStyle='rgba(200,170,255,.18)'; g.beginPath(); g.ellipse(x,y,9,4,0,0,TAU); g.fill(); g.fillStyle='rgba(255,255,255,.7)'; g.beginPath(); g.arc(x,y,1.2,0,TAU); g.fill(); }
      else { g.fillStyle='#3c5a66'; g.strokeStyle='rgba(20,20,40,.45)'; g.lineWidth=1.4; g.beginPath(); g.ellipse(x,y,3.6,2.6,0,0,TAU); g.fill(); g.stroke(); } continue; }
    if(C.storm){ if(k<.35){ g.strokeStyle='rgba(40,40,80,.4)'; g.lineWidth=1.6; g.beginPath(); g.moveTo(x,y); g.lineTo(x+6,y+2); g.lineTo(x+9,y-2); g.moveTo(x+6,y+2); g.lineTo(x+7,y+7); g.stroke(); }
      else if(k<.6){ g.strokeStyle='rgba(217,164,65,.55)'; g.lineWidth=1.6; g.beginPath(); g.arc(x,y,4,0,TAU); g.moveTo(x-2,y); g.lineTo(x+2,y); g.stroke(); }
      else if(k<.8){ g.fillStyle='#a99cf0'; g.strokeStyle=OUT; g.lineWidth=1.3; g.beginPath(); g.moveTo(x,y-7); g.lineTo(x+3,y); g.lineTo(x,y+2); g.lineTo(x-3,y); g.closePath(); g.fill(); g.stroke(); }
      else { g.fillStyle='#6a7090'; g.strokeStyle='rgba(43,33,53,.45)'; g.lineWidth=1.4; g.beginPath(); g.ellipse(x,y,3.6,2.6,0,0,TAU); g.fill(); g.stroke(); } continue; }
    if(C.frost){ if(k<.45){ g.strokeStyle='#a9bccd'; g.lineWidth=2; g.lineCap='round'; g.beginPath(); g.moveTo(x-3,y); g.lineTo(x-4,y-5); g.moveTo(x,y); g.lineTo(x,y-7); g.moveTo(x+3,y); g.lineTo(x+4,y-5); g.stroke(); g.fillStyle='#fff'; g.beginPath(); g.arc(x,y-7,1.8,0,TAU); g.fill(); }
      else if(k<.75){ g.fillStyle='#fff'; g.strokeStyle='rgba(70,100,140,.35)'; g.lineWidth=1.4; g.beginPath(); g.ellipse(x,y,5,2.6,0,0,TAU); g.fill(); g.stroke(); }
      else if(k<.9){ g.fillStyle='#9fd8f5'; g.strokeStyle=OUT; g.lineWidth=1.4; g.beginPath(); g.moveTo(x,y-8); g.lineTo(x+3,y); g.lineTo(x,y+2); g.lineTo(x-3,y); g.closePath(); g.fill(); g.stroke(); }
      else { g.fillStyle='#a3b4c6'; g.strokeStyle='rgba(43,33,53,.45)'; g.lineWidth=1.4; g.beginPath(); g.ellipse(x,y,3.6,2.6,0,0,TAU); g.fill(); g.stroke(); } continue; }
    if(C.desert){ if(k<.4){ g.strokeStyle='rgba(140,90,40,.35)'; g.lineWidth=1.6; g.beginPath(); g.moveTo(x,y); g.lineTo(x+6,y+2); g.lineTo(x+9,y-2); g.moveTo(x+6,y+2); g.lineTo(x+7,y+7); g.stroke(); }
      else if(k<.72){ g.fillStyle='#c9a46a'; g.strokeStyle='rgba(43,33,53,.45)'; g.lineWidth=1.4; g.beginPath(); g.ellipse(x,y,3.6,2.6,0,0,TAU); g.fill(); g.stroke(); }
      else if(k<.9){ g.fillStyle='#5fa35a'; g.strokeStyle=OUT; g.lineWidth=1.6; rrect(g,x-2.5,y-9,5,10,2.5); g.fill(); g.stroke(); rrect(g,x+1.5,y-6,4,3,1.5); g.fill(); g.stroke(); }
      else { g.strokeStyle='#f4efe6'; g.lineWidth=2.4; g.lineCap='round'; g.beginPath(); g.moveTo(x-4,y); g.lineTo(x+4,y-2); g.stroke(); } continue; }
    if(k<.6){ g.strokeStyle=C.tuft; g.lineWidth=2.2; g.lineCap='round'; g.beginPath(); g.moveTo(x-3,y); g.lineTo(x-4,y-5); g.moveTo(x,y); g.lineTo(x,y-7); g.moveTo(x+3,y); g.lineTo(x+4,y-5); g.stroke(); }
    else if(k<.85){ g.fillStyle=rnd()<.5?'#fff':'#ffe066'; for(let p=0;p<4;p++){ g.beginPath(); g.arc(x+Math.cos(p*1.57)*2.6,y+Math.sin(p*1.57)*2.6,2.2,0,TAU); g.fill(); } g.fillStyle='#ff9a3d'; g.beginPath(); g.arc(x,y,1.6,0,TAU); g.fill(); }
    else { g.fillStyle='#b9c78f'; g.strokeStyle='rgba(43,33,53,.5)'; g.lineWidth=1.5; g.beginPath(); g.ellipse(x,y,4,3,0,0,TAU); g.fill(); g.stroke(); }
  }
  // Schatten unter oberer Kante
  g.fillStyle=C.desert?'rgba(90,50,10,.12)':C.frost?'rgba(30,50,90,.12)':C.crystal?'rgba(10,20,40,.22)':C.temple?'rgba(20,45,20,.2)':C.twilight?'rgba(10,6,30,.28)':C.mine||C.thorn?'rgba(5,3,3,.35)':C.castle?'rgba(8,8,16,.32)':C.library?'rgba(10,6,20,.35)':C.wreck?'rgba(10,30,35,.22)':C.spore?'rgba(12,6,20,.3)':C.sky?'rgba(60,90,140,.12)':'rgba(20,60,20,.13)'; g.fillRect(0,0,RW,12);
  // Wasser
  for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]!==2) continue; const x=c*T,y=r*T;
    g.fillStyle=C.water; g.fillRect(x,y,T,T);
    if(C.mine||C.thorn){ waterK11(g,x,y,c,r,rnd); continue; }
    if(C.wreck){ waterK15(g,x,y,c,r,rnd); continue; }
    if(C.spore){ waterK16(g,x,y,c,r,rnd); continue; }
    if(C.titan){ waterK18(g,x,y,c,r,rnd); continue; }
    if(gAt(c,r-1)!==2){ g.fillStyle=C.water2; g.fillRect(x,y,T,9); }
    g.strokeStyle=C.ripple; g.lineWidth=2; g.lineCap='round';
    if(C.library){ g.fillStyle='rgba(150,130,255,.16)'; g.fillRect(x,y+T-5,T,2); g.fillStyle='rgba(200,190,255,.7)'; for(let k=0;k<2;k++){ g.beginPath(); g.arc(x+5+rnd()*30,y+12+rnd()*24,rnd()<.3?1.4:.8,0,TAU); g.fill(); } if(rnd()<.3){ g.strokeStyle='rgba(150,130,255,.35)'; g.lineWidth=1.5; g.beginPath(); g.ellipse(x+20,y+24,8,3,0,0,TAU); g.stroke(); } continue; }
    if(C.sky){ const gr=g.createLinearGradient(0,y,0,y+T); gr.addColorStop(0,'#a8d8f6'); gr.addColorStop(1,'#8cc6ee'); g.fillStyle=gr; g.fillRect(x,y+(gAt(c,r-1)!==2?9:0),T,T-(gAt(c,r-1)!==2?9:0));
      if(gAt(c,r-1)!==2){ g.fillStyle='#6b4a36'; g.fillRect(x,y,T,11); g.fillStyle='#55392a'; g.fillRect(x,y+7,T,4); g.strokeStyle='#3f8a3e'; g.lineWidth=2; g.beginPath(); for(let k=0;k<3;k++){ const vx=x+5+rnd()*30; g.moveTo(vx,y+9); g.quadraticCurveTo(vx+3,y+15,vx+1,y+19+rnd()*6); } g.stroke(); }
      if(rnd()<.55){ g.fillStyle='rgba(255,255,255,.75)'; const cx0=x+8+rnd()*24, cy0=y+18+rnd()*14; g.beginPath(); g.ellipse(cx0,cy0,9+rnd()*5,4,0,0,TAU); g.ellipse(cx0+6,cy0-2,6,4,0,0,TAU); g.fill(); } continue; }
    if(C.castle){ g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(x,y+T-5,T,2); if(rnd()<.35){ g.fillStyle='rgba(90,140,90,.45)'; g.beginPath(); g.ellipse(x+8+rnd()*24,y+14+rnd()*18,5,2.5,0,0,TAU); g.fill(); } else { g.beginPath(); const wx=x+6+rnd()*24, wy=y+14+rnd()*20; g.moveTo(wx,wy); g.quadraticCurveTo(wx+4,wy-3,wx+8,wy); g.stroke(); } continue; }
    if(C.twilight){ g.fillStyle='rgba(255,255,255,.3)'; g.fillRect(x,y+T-5,T,2); g.fillStyle='rgba(220,230,255,.85)'; for(let k=0;k<2;k++){ g.beginPath(); g.arc(x+4+rnd()*32,y+12+rnd()*24,rnd()<.3?1.5:.9,0,TAU); g.fill(); } if(rnd()<.3){ g.fillStyle='rgba(240,240,255,.3)'; g.beginPath(); g.ellipse(x+20,y+24,9,3,0,0,TAU); g.fill(); } continue; }
    if(C.temple){ g.fillStyle='rgba(255,255,255,.35)'; g.fillRect(x,y+T-5,T,2); if(rnd()<.45){ const lx=x+8+rnd()*24, ly=y+14+rnd()*18, lr=6+rnd()*3, la=rnd()*TAU; g.fillStyle='#4f9a4a'; g.strokeStyle=OUT; g.lineWidth=1.6; g.beginPath(); g.moveTo(lx,ly); g.arc(lx,ly,lr,la+.35,la+TAU-.35); g.closePath(); g.fill(); g.stroke(); if(rnd()<.35){ g.fillStyle='#ffb0c8'; g.beginPath(); g.arc(lx+2,ly-2,2.6,0,TAU); g.fill(); } } else { g.beginPath(); const wx=x+6+rnd()*24, wy=y+14+rnd()*20; g.moveTo(wx,wy); g.quadraticCurveTo(wx+4,wy-3,wx+8,wy); g.stroke(); } continue; }
    if(C.crystal){ g.fillStyle='rgba(255,255,255,.55)'; g.fillRect(x,y+T-6,T,2); g.fillStyle='rgba(255,255,255,.85)'; for(let k=0;k<2;k++){ const sx=x+6+rnd()*28, sy=y+12+rnd()*20; g.beginPath(); g.moveTo(sx,sy-3); g.lineTo(sx+1,sy); g.lineTo(sx,sy+3); g.lineTo(sx-1,sy); g.closePath(); g.moveTo(sx-3,sy); g.lineTo(sx,sy-.8); g.lineTo(sx+3,sy); g.lineTo(sx,sy+.8); g.closePath(); g.fill(); } continue; }
    if(C.storm){ g.fillStyle='rgba(255,255,255,.8)'; for(let k=0;k<3;k++){ g.beginPath(); g.arc(x+4+rnd()*32,y+12+rnd()*24,rnd()<.25?1.6:.9,0,TAU); g.fill(); } g.fillStyle='rgba(120,110,220,.18)'; g.beginPath(); g.ellipse(x+20,y+26,14,6,0,0,TAU); g.fill(); continue; }
    for(let k=0;k<2;k++){ const wx=x+6+rnd()*24, wy=y+14+rnd()*20; g.beginPath(); g.moveTo(wx,wy); g.quadraticCurveTo(wx+4,wy-3,wx+8,wy); g.stroke(); }
  }
  edges(g,v=>v===2,0);
  // Schatten der Hindernisse
  g.fillStyle='rgba(20,50,20,.2)';
  for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ const v=grid[r][c]; if(v===1&&gAt(c,r+1)!==1) g.fillRect(c*T+5,r*T+T,T,8); if(v===3){ g.beginPath(); g.ellipse(c*T+T/2+3,r*T+T-3,T*.46,9,0,0,TAU); g.fill(); } }
  // Plateaus & Felsen zeilenweise
  for(let r=0;r<ROWS;r++){
    for(let c=0;c<COLS;c++){ const v=grid[r][c], x=c*T, y=r*T;
      if(v===1){
        if(gAt(c,r+1)!==1){ g.fillStyle=C.wface; g.fillRect(x,y+T-FACE,T,FACE); g.fillStyle=C.wface2; g.fillRect(x,y+T-4,T,4); }
        g.fillStyle=C.wtop; g.fillRect(x,y-FACE,T,T-(gAt(c,r+1)!==1?0:-FACE)+(gAt(c,r+1)!==1?0:0));
        if(gAt(c,r-1)!==1){ g.fillStyle=C.wlight; g.fillRect(x,y-FACE,T,4); }
        g.fillStyle='rgba(255,255,255,.18)'; g.beginPath(); g.arc(x+10+rnd()*20,y+4+rnd()*14,3,0,TAU); g.fill();
        if(C.temple){ g.fillStyle='#d9a441'; g.fillRect(x,y-FACE+5,T,2.5); if(rnd()<.25){ g.strokeStyle='rgba(20,50,40,.5)'; g.lineWidth=1.8; const gx=x+12+rnd()*14, gy=y+4+rnd()*12; g.strokeRect(gx-5,gy-5,10,10); g.beginPath(); g.moveTo(gx-2,gy); g.lineTo(gx+2,gy); g.stroke(); } if(gAt(c,r+1)!==1&&rnd()<.5){ const vx=x+6+rnd()*28; g.strokeStyle='#2f6a32'; g.lineWidth=3; g.beginPath(); g.moveTo(vx,y+T-FACE-2); g.quadraticCurveTo(vx+4,y+T-2,vx-1,y+T+4+rnd()*6); g.stroke(); g.fillStyle='#5fae4f'; g.beginPath(); g.ellipse(vx+2,y+T-3,3.5,2,.6,0,TAU); g.fill(); } }
        if(C.library){ const top=y-FACE, h=T-2, rows=2, rh=h/rows; for(let q=0;q<rows;q++){ const by=top+3+q*rh; let bx=x+2; while(bx<x+T-3){ const bw=Math.min(x+T-2-bx,3+rnd()*5); const bh=rh-5-rnd()*5; g.fillStyle=['#8a2a2a','#2a4a8a','#2a6a4a','#7a5a2a','#5a2a6a','#a8743a'][(rnd()*6)|0]; g.fillRect(bx,by+rh-3-bh,bw,bh); g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(bx,by+rh-3-bh+2,bw,1.4); bx+=bw+.8; } g.fillStyle='#3a2016'; g.fillRect(x,by+rh-3,T,3); } g.strokeStyle='rgba(15,8,5,.5)'; g.lineWidth=1.2; g.beginPath(); g.moveTo(x,top+2); g.lineTo(x+T,top+2); g.stroke();
          if(gAt(c,r-1)!==1&&rnd()<.22){ const cx0=x+8+rnd()*24; g.fillStyle='#efe6d0'; g.fillRect(cx0-2,y-FACE-10,4,9); g.strokeStyle=OUT; g.lineWidth=1.4; g.strokeRect(cx0-2,y-FACE-10,4,9); g.fillStyle='#ffcf5a'; g.beginPath(); g.ellipse(cx0,y-FACE-13,2,3.2,0,0,TAU); g.fill(); } }
        if(C.sky){ g.fillStyle='#e0b04a'; g.fillRect(x,y-FACE+4,T,2.5); g.strokeStyle='rgba(120,110,150,.35)'; g.lineWidth=1.3; g.beginPath(); for(let q=1;q<3;q++){ g.moveTo(x,y-FACE+q*T/3+4); g.lineTo(x+T,y-FACE+q*T/3+4); } g.stroke(); if(rnd()<.3){ g.strokeStyle='rgba(90,80,110,.45)'; g.beginPath(); const sx=x+8+rnd()*20, sy=y+rnd()*12; g.moveTo(sx,sy); g.lineTo(sx+5,sy+6); g.lineTo(sx+3,sy+12); g.stroke(); } if(gAt(c,r+1)!==1&&rnd()<.45){ g.strokeStyle='#3f8a3e'; g.lineWidth=3; g.beginPath(); const vx=x+6+rnd()*28; g.moveTo(vx,y+T-FACE-8); g.quadraticCurveTo(vx+4,y+T-FACE+2,vx+1,y+T+4); g.stroke(); g.fillStyle='#5fae4f'; g.beginPath(); g.ellipse(vx+3,y+T-FACE,3.5,2,.6,0,TAU); g.fill(); } }
        if(C.castle){ g.strokeStyle='rgba(15,15,25,.4)'; g.lineWidth=1.3; g.beginPath(); for(let q=0;q<3;q++){ const yy=y-FACE+4+q*((T)/3); g.moveTo(x,yy); g.lineTo(x+T,yy); const ox=(q%2?T/4:T*3/4); g.moveTo(x+ox,yy); g.lineTo(x+ox,yy+T/3); } g.stroke(); if(gAt(c,r-1)!==1){ g.fillStyle=C.wlight; for(const bx of [2,22]) g.fillRect(x+bx,y-FACE-6,14,7); g.strokeStyle=OUT; g.lineWidth=2; for(const bx of [2,22]) g.strokeRect(x+bx,y-FACE-6,14,7); }
          if(gAt(c,r+1)!==1&&rnd()<.3){ const bx=x+T/2; g.fillStyle='#8a1a2a'; g.beginPath(); g.moveTo(bx-9,y+T-FACE-14); g.lineTo(bx+9,y+T-FACE-14); g.lineTo(bx+9,y+T+8); g.lineTo(bx,y+T+3); g.lineTo(bx-9,y+T+8); g.closePath(); g.fill(); g.strokeStyle=OUT; g.lineWidth=2; g.stroke(); g.fillStyle='#e0b04a'; g.fillRect(bx-10,y+T-FACE-16,20,3); g.fillStyle='#14141e'; g.beginPath(); g.ellipse(bx,y+T-FACE-2,4,5,0,0,TAU); g.fill(); g.beginPath(); g.moveTo(bx-8,y+T-FACE-4); g.lineTo(bx,y+T-FACE); g.lineTo(bx+8,y+T-FACE-4); g.lineTo(bx,y+T-FACE+4); g.closePath(); g.fill(); } }
        if(C.mine||C.thorn) wallK11(g,x,y,c,r,rnd);
        if(C.wreck) wallK15(g,x,y,c,r,rnd);
        if(C.spore) wallK16(g,x,y,c,r,rnd);
        if(C.titan) wallK18(g,x,y,c,r,rnd);
        if(C.twilight){ for(let k=0;k<5;k++){ const lx=x+4+rnd()*32, ly=y-FACE+5+rnd()*20, q=rnd(); g.fillStyle=q<.18?'#c86a3a':q<.3?'#9a4a3a':q<.65?'#3a5a52':'#2f4a48'; g.beginPath(); g.arc(lx,ly,4.5+rnd()*4.5,0,TAU); g.fill(); if(q>=.3&&rnd()<.5){ g.fillStyle='rgba(255,255,255,.12)'; g.beginPath(); g.arc(lx-1.5,ly-1.5,2,0,TAU); g.fill(); } } if(gAt(c,r+1)!==1&&rnd()<.35){ g.strokeStyle='rgba(15,20,30,.5)'; g.lineWidth=2; const bx=x+8+rnd()*24; g.beginPath(); g.moveTo(bx,y+T-FACE+1); g.lineTo(bx+rnd()*4-2,y+T-2); g.stroke(); } }
        if(C.crystal&&rnd()<.3){ const cx0=x+8+rnd()*24, cy0=y-FACE+10+rnd()*12; g.fillStyle=rnd()<.5?'#d9a8ff':'#8ff4ff'; g.strokeStyle=OUT; g.lineWidth=1.6; g.beginPath(); g.moveTo(cx0-4,cy0); g.lineTo(cx0,cy0-11); g.lineTo(cx0+4,cy0); g.closePath(); g.fill(); g.stroke(); }
      }
      if(v===3) drawRock(g,x+T/2,y+T/2,rnd);
    }
    // Konturen der Plateaus in dieser Zeile
    g.strokeStyle=OUT; g.lineWidth=3; g.lineCap='round'; g.beginPath();
    for(let c=0;c<COLS;c++){ if(grid[r][c]!==1) continue; const x=c*T, y=r*T, below=gAt(c,r+1)===1;
      if(gAt(c,r-1)!==1){ g.moveTo(x,y-FACE); g.lineTo(x+T,y-FACE); }
      if(gAt(c-1,r)!==1){ g.moveTo(x,y-FACE); g.lineTo(x,y+T); }
      if(gAt(c+1,r)!==1){ g.moveTo(x+T,y-FACE); g.lineTo(x+T,y+T); }
      if(!below){ g.moveTo(x,y+T); g.lineTo(x+T,y+T); }
    }
    g.stroke(); g.lineWidth=2; g.beginPath();
    for(let c=0;c<COLS;c++){ if(grid[r][c]!==1||gAt(c,r+1)===1) continue; const x=c*T,y=r*T; g.moveTo(x,y+T-FACE); g.lineTo(x+T,y+T-FACE); }
    g.stroke();
  }
  // Rand
  g.fillStyle=C.wtop;
  g.fillRect(-B,-B-FACE,RW+2*B,B); g.fillRect(-B,-B,B,RH+2*B); g.fillRect(RW,-B,B,RH+2*B); g.fillRect(-B,RH,RW+2*B,B);
  g.fillStyle=C.wface; g.fillRect(0,-FACE,RW,FACE); g.fillStyle=C.wface2; g.fillRect(0,-4,RW,4);
  g.fillStyle='rgba(20,50,20,.18)'; g.fillRect(0,0,6,RH); g.fillRect(RW-4,0,4,RH);
  g.strokeStyle=OUT; g.lineWidth=3; g.beginPath(); g.moveTo(0,RH); g.lineTo(0,-FACE); g.lineTo(RW,-FACE); g.lineTo(RW,RH); g.lineTo(0,RH); g.moveTo(0,0); g.lineTo(RW,0); g.stroke();
  // Büsche am Rand
  for(let i=0;i<26;i++){ const side=i%4; let x,y;
    if(side===0){ x=-B+rnd()*(RW+2*B); y=-B-FACE+rnd()*6; if(doorList().some(d=>Math.abs(x-d.x)<46)) continue; }
    else if(side===1){ x=-B+rnd()*8; y=rnd()*RH; } else if(side===2){ x=RW+B-rnd()*8; y=rnd()*RH; } else { x=-B+rnd()*(RW+2*B); y=RH+B-rnd()*6; }
    bush(g,x,y,8+rnd()*6); }
  // Türrahmen
  for(const dx of doorList().map(d=>d.x)){ g.fillStyle='#6b5a4e'; g.strokeStyle=OUT; g.lineWidth=3;
  for(const s of [-1,1]){ g.beginPath(); g.roundRect?g.roundRect(dx+s*30-8,-B-FACE-8,16,B+FACE+8,5):g.rect(dx+s*30-8,-B-FACE-8,16,B+FACE+8); g.fill(); g.stroke(); g.fillStyle='#8a776a'; g.fillRect(dx+s*30-5,-B-FACE-5,10,5); g.fillStyle='#6b5a4e'; } }
}
function edges(g,is,off){
  g.strokeStyle=OUT; g.lineWidth=3; g.lineCap='round'; g.beginPath();
  for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(!is(grid[r][c])) continue; const x=c*T,y=r*T;
    if(!is(gAt(c,r-1))&&r>0){ g.moveTo(x,y); g.lineTo(x+T,y); }
    if(!is(gAt(c,r+1))&&r<ROWS-1){ g.moveTo(x,y+T); g.lineTo(x+T,y+T); }
    if(!is(gAt(c-1,r))&&c>0){ g.moveTo(x,y); g.lineTo(x,y+T); }
    if(!is(gAt(c+1,r))&&c<COLS-1){ g.moveTo(x+T,y); g.lineTo(x+T,y+T); } }
  g.stroke();
}
function bush(g,x,y,r){
  if(C.library){ const n=3+((x*7+y*3)|0)%3; for(let k=0;k<n;k++){ const w=r*1.6-k*2, yy=y+r*.6-k*5; g.fillStyle=['#7a3a3a','#3a4a7a','#3a6a4a','#6a4a2a','#5a2a6a'][(k+((x|0)%5))%5]; g.strokeStyle=OUT; g.lineWidth=2; rrect(g,x-w/2+((k%2)?2:-2),yy-5,w,6,1.5); g.fill(); g.stroke(); g.fillStyle='#efe2c4'; g.fillRect(x-w/2+((k%2)?3:-1),yy-1.5,w-3,1.4); } return; }
  if(C.sky){ g.fillStyle='rgba(255,255,255,.95)'; g.strokeStyle='rgba(150,180,215,.9)'; g.lineWidth=2; const pts=[[-r*.7,0,r*.6],[r*.6,0,r*.65],[0,-r*.35,r*.8]]; for(const p of pts){ g.beginPath(); g.arc(x+p[0],y+p[1],p[2],0,TAU); g.stroke(); } for(const p of pts){ g.beginPath(); g.arc(x+p[0],y+p[1],p[2],0,TAU); g.fill(); } return; }
  if(C.mine||C.thorn){ bushK11(g,x,y,r); return; }
  if(C.wreck){ bushK15(g,x,y,r); return; }
  if(C.spore){ bushK16(g,x,y,r); return; }
  if(C.titan){ bushK18(g,x,y,r); return; }
  if(C.temple){ g.strokeStyle=OUT; g.lineWidth=2.2; for(const [a,l,c] of [[-2.5,1.5,'#3f7a3a'],[-.65,1.5,'#3f7a3a'],[-2.05,1.7,'#4f9a45'],[-1.1,1.7,'#4f9a45'],[-1.57,1.9,'#5fae4f']]){ g.save(); g.translate(x,y+r*.3); g.rotate(a); g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(r*l*.5,-r*.42,r*l,0); g.quadraticCurveTo(r*l*.5,r*.42,0,0); g.closePath(); g.fillStyle=c; g.fill(); g.stroke(); g.restore(); } return; }
  if(C.crystal){ g.strokeStyle=OUT; g.lineWidth=2.2; for(const [dx,hh,a] of [[-r*.5,r*1.1,-.35],[r*.5,r*1.2,.3],[0,r*1.7,0]]){ g.save(); g.translate(x+dx,y+r*.4); g.rotate(a); g.beginPath(); g.moveTo(-r*.32,0); g.lineTo(-r*.3,-hh+r*.35); g.lineTo(0,-hh); g.lineTo(r*.3,-hh+r*.35); g.lineTo(r*.32,0); g.closePath(); g.fillStyle=dx?'#6a54a8':'#8a6fd0'; g.fill(); g.stroke(); g.restore(); } return; }
  g.fillStyle=C.bush; g.strokeStyle=OUT; g.lineWidth=2.5;
  const pts=[[-r*.6,0,r*.7],[r*.6,0,r*.7],[0,-r*.4,r*.8]];
  for(const p of pts){ g.beginPath(); g.arc(x+p[0],y+p[1],p[2],0,TAU); g.stroke(); }
  for(const p of pts){ g.beginPath(); g.arc(x+p[0],y+p[1],p[2],0,TAU); g.fill(); }
  g.fillStyle='rgba(255,255,255,.2)'; g.beginPath(); g.arc(x-r*.2,y-r*.6,r*.3,0,TAU); g.fill();
}
function drawRock(g,x,y,rnd){
  if(C.library){ g.fillStyle='rgba(10,5,20,.3)'; g.beginPath(); g.ellipse(x+3,y+12,T*.42,T*.18,0,0,TAU); g.fill(); g.strokeStyle=OUT; g.lineWidth=3;
    g.fillStyle=C.rock2; rrect(g,x-T*.36,y-4,T*.72,T*.42,3); g.fill(); g.stroke(); g.fillStyle=C.rock; rrect(g,x-T*.42,y-12,T*.84,10,3); g.fill(); g.stroke();
    g.save(); g.translate(x,y-16); g.rotate(-.08); for(const sd of [-1,1]){ g.beginPath(); g.moveTo(0,4); g.lineTo(sd*15,1); g.lineTo(sd*15,-11); g.lineTo(0,-8); g.closePath(); g.fillStyle='#f2e6cc'; g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke(); g.strokeStyle='rgba(80,60,60,.45)'; g.lineWidth=1; g.beginPath(); for(let k=0;k<3;k++){ g.moveTo(sd*3,-5+k*3); g.lineTo(sd*12,-7+k*3); } g.stroke(); } g.restore();
    if(rnd()<.6){ const sx=x+(rnd()<.5?-T*.3:T*.3); g.fillStyle='#efe6d0'; g.fillRect(sx-2,y-22,4,10); g.strokeStyle=OUT; g.lineWidth=1.4; g.strokeRect(sx-2,y-22,4,10); g.fillStyle='rgba(255,200,90,.3)'; g.beginPath(); g.arc(sx,y-26,6,0,TAU); g.fill(); g.fillStyle='#ffcf5a'; g.beginPath(); g.ellipse(sx,y-25.5,2,3.2,0,0,TAU); g.fill(); }
    return; }
  if(C.sky){ const hh=24+rnd()*12; g.fillStyle='rgba(40,60,100,.2)'; g.beginPath(); g.ellipse(x+3,y+12,T*.42,T*.18,0,0,TAU); g.fill(); g.strokeStyle=OUT; g.lineWidth=3;
    g.fillStyle=C.rock2; rrect(g,x-T*.4,y+3,T*.8,T*.28,4); g.fill(); g.stroke(); g.fillStyle=C.rock; g.beginPath(); g.moveTo(x-T*.28,y+5); g.lineTo(x-T*.28,y+5-hh); g.lineTo(x-T*.08,y+1-hh); g.lineTo(x+T*.06,y+8-hh); g.lineTo(x+T*.28,y+3-hh); g.lineTo(x+T*.28,y+5); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle='rgba(120,120,150,.4)'; g.lineWidth=1.6; for(const dx of [-.14,0,.14]){ g.beginPath(); g.moveTo(x+T*dx,y+2); g.lineTo(x+T*dx,y+10-hh); g.stroke(); } g.fillStyle='#e0b04a'; g.fillRect(x-T*.28,y-8,T*.56,3); g.fillStyle='rgba(255,255,255,.5)'; g.fillRect(x-T*.24,y+8-hh,4,hh-10);
    if(rnd()<.5){ g.fillStyle='#5fae4f'; g.beginPath(); g.ellipse(x-T*.1,y+6-hh,T*.18,3.5,0,0,TAU); g.fill(); } return; }
  if(C.mine||C.thorn){ rockK11(g,x,y,rnd); return; }
  if(C.wreck){ rockK15(g,x,y,rnd); return; }
  if(C.spore){ rockK16(g,x,y,rnd); return; }
  if(C.titan){ rockK18(g,x,y,rnd); return; }
  if(C.castle){ const hh=34; g.fillStyle='rgba(5,5,15,.3)'; g.beginPath(); g.ellipse(x+3,y+13,T*.44,T*.18,0,0,TAU); g.fill(); g.strokeStyle=OUT; g.lineWidth=3;
    g.fillStyle=C.rock2; rrect(g,x-T*.42,y+4,T*.84,T*.26,3); g.fill(); g.stroke(); g.fillStyle=C.rock; g.fillRect(x-T*.28,y+6-hh,T*.56,hh); g.strokeRect(x-T*.28,y+6-hh,T*.56,hh);
    g.strokeStyle='rgba(20,20,30,.35)'; g.lineWidth=1.5; g.beginPath(); for(const dx of [-.12,.04,.18]){ g.moveTo(x+T*dx,y+8-hh); g.lineTo(x+T*dx,y+4); } g.stroke();
    g.fillStyle='rgba(255,255,255,.2)'; g.fillRect(x-T*.24,y+8-hh,4,hh-6); g.fillStyle=C.rock2; g.strokeStyle=OUT; g.lineWidth=3; rrect(g,x-T*.4,y-hh-2,T*.8,10,3); g.fill(); g.stroke();
    if(rnd()<.35){ g.fillStyle='#4f6a3a'; g.beginPath(); g.ellipse(x-T*.15,y-hh+10,6,3,0,0,TAU); g.fill(); } return; }
  if(C.twilight){ const hh=26+rnd()*10; g.fillStyle='rgba(10,6,30,.25)'; g.beginPath(); g.ellipse(x+3,y+12,T*.42,T*.18,0,0,TAU); g.fill(); g.beginPath(); g.moveTo(x-T*.3,y+12); g.lineTo(x-T*.32,y+12-hh+8); g.quadraticCurveTo(x,y+12-hh-8,x+T*.32,y+12-hh+8); g.lineTo(x+T*.3,y+12); g.closePath(); g.fillStyle=C.rock; g.fill(); g.lineWidth=3; g.strokeStyle=OUT; g.stroke(); g.fillStyle=C.rock2; g.fillRect(x-T*.3+1.5,y+6,T*.6-3,6);
    g.fillStyle='rgba(255,255,255,.22)'; g.fillRect(x-T*.24,y+12-hh+10,4,hh-14); const ry=y+12-hh*.55; g.fillStyle='rgba(120,230,255,.16)'; g.beginPath(); g.arc(x,ry,9,0,TAU); g.fill(); g.strokeStyle=rnd()<.5?'#7fe8ff':'#c9a8ff'; g.lineWidth=2; g.beginPath(); g.moveTo(x-4,ry-6); g.lineTo(x+4,ry); g.lineTo(x-4,ry+6); g.moveTo(x+2,ry-7); g.lineTo(x+2,ry+7); g.stroke();
    g.fillStyle='#4f7a5a'; g.beginPath(); g.ellipse(x-T*.12,y+12-hh+2,T*.16,3.5,0,0,TAU); g.fill(); return; }
  if(C.temple){ const hh=22+rnd()*12; g.fillStyle='rgba(30,40,20,.2)'; g.beginPath(); g.ellipse(x+3,y+12,T*.48,T*.2,0,0,TAU); g.fill(); g.fillStyle=C.rock2; g.strokeStyle=OUT; g.lineWidth=3; rrect(g,x-T*.44,y+2,T*.88,T*.3,4); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(x-T*.33,y+4); g.lineTo(x-T*.33,y+4-hh); g.lineTo(x-T*.15,y-hh-2); g.lineTo(x,y-hh+5); g.lineTo(x+T*.12,y-hh-3); g.lineTo(x+T*.33,y-hh+2); g.lineTo(x+T*.33,y+4); g.closePath(); g.fillStyle=C.rock; g.fill(); g.stroke();
    g.strokeStyle='rgba(90,70,40,.4)'; g.lineWidth=1.6; for(const dx of [-.17,0,.17]){ g.beginPath(); g.moveTo(x+T*dx,y+1); g.lineTo(x+T*dx,y-hh+6); g.stroke(); } g.fillStyle='rgba(255,255,255,.25)'; g.fillRect(x-T*.29,y-hh+4,4,hh-6);
    g.fillStyle='#d9a441'; g.fillRect(x-T*.33,y-6,T*.66,3); g.fillStyle='#5fa048'; g.beginPath(); g.ellipse(x-T*.12,y-hh+1,T*.2,4,0,0,TAU); g.fill(); if(rnd()<.5){ g.strokeStyle='#3f7a3a'; g.lineWidth=2.4; g.beginPath(); g.moveTo(x+T*.25,y-hh+3); g.quadraticCurveTo(x+T*.42,y-hh*.5,x+T*.28,y); g.stroke(); }
    return; }
  if(C.crystal){ g.fillStyle='rgba(200,150,255,.16)'; g.beginPath(); g.ellipse(x,y+4,T*.55,T*.28,0,0,TAU); g.fill(); g.fillStyle='#46566a'; g.strokeStyle=OUT; g.lineWidth=3; g.beginPath(); g.ellipse(x,y+8,T*.42,T*.2,0,0,TAU); g.fill(); g.stroke();
    for(const [dx,hh,a,c1,c2] of [[-9,22,-.38,'#8ff4ff','#4ab8cc'],[9,24,.34,C.rock,C.rock2],[0,34,0,C.rock,C.rock2],[-3,16,-.1,'#f0dcff','#b98cff']]){ g.save(); g.translate(x+dx,y+10); g.rotate(a); g.beginPath(); g.moveTo(-6,0); g.lineTo(-6,-hh+8); g.lineTo(0,-hh); g.lineTo(6,-hh+8); g.lineTo(6,0); g.closePath(); g.fillStyle=c2; g.fill(); g.lineWidth=2.6; g.strokeStyle=OUT; g.stroke(); g.beginPath(); g.moveTo(-6,-1); g.lineTo(-6,-hh+8); g.lineTo(0,-hh); g.lineTo(0,-1); g.closePath(); g.fillStyle=c1; g.fill(); g.fillStyle='rgba(255,255,255,.55)'; g.fillRect(-4,-hh+9,2,hh*.5); g.restore(); }
    return; }
  const w=T*.86, h=T*.9;
  g.fillStyle=C.rock2; g.strokeStyle=OUT; g.lineWidth=3;
  rrect(g,x-w/2,y-h/2-6,w,h+4,13); g.fill(); g.stroke();
  g.fillStyle=C.rock; rrect(g,x-w/2+1.5,y-h/2-4.5,w-3,h-10,12); g.fill();
  g.fillStyle='rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(x-w*.18,y-h*.32,5,3,-.4,0,TAU); g.fill();
  g.strokeStyle='rgba(43,33,53,.35)'; g.lineWidth=2; g.beginPath(); g.moveTo(x+4,y-8); g.lineTo(x+9,y-2); g.stroke();
}
