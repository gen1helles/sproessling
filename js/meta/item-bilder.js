'use strict';
// Bilder für Items, Waffen, Truhen, Begleiter, Eier; statRows, heroCanvas
function itemCanvas(it,px){
  const c=document.createElement('canvas'); c.width=c.height=px; const g=c.getContext('2d'); g.scale(px/64,px/64);
  const rc=RAR[it.r].c, gr=g.createLinearGradient(0,0,0,64); gr.addColorStop(0,rc); gr.addColorStop(1,'#151b21'); g.fillStyle=gr; g.fillRect(0,0,64,64);
  { const rg=g.createRadialGradient(32,30,2,32,32,34); rg.addColorStop(0,'rgba(255,255,255,.32)'); rg.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=rg; g.fillRect(0,0,64,64); }
  if(it.r>=4){ g.save(); g.translate(32,32); g.fillStyle='rgba(255,240,190,.16)'; for(let q=0;q<12;q++){ g.rotate(TAU/12); g.beginPath(); g.moveTo(0,0); g.lineTo(-4,-46); g.lineTo(4,-46); g.closePath(); g.fill(); } g.restore(); }
  g.fillStyle='rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(32,55,18,4.5,0,0,TAU); g.fill();
  drawItem(g,it.k);
  if(it.r>=3){ const sp=(x,y,r)=>{ g.fillStyle='#fffbe6'; g.beginPath(); g.moveTo(x,y-r); g.quadraticCurveTo(x,y,x+r,y); g.quadraticCurveTo(x,y,x,y+r); g.quadraticCurveTo(x,y,x-r,y); g.quadraticCurveTo(x,y,x,y-r); g.fill(); }; sp(10,12,4.5); sp(54,20,3); sp(50,50,3.5); }
  g.fillStyle='rgba(255,255,255,.1)'; g.fillRect(0,0,64,9); g.strokeStyle='rgba(255,255,255,.22)'; g.lineWidth=1.5; g.strokeRect(1.5,1.5,61,61);
  return c;
}

function drawItem(g,k){
  const d=ITEMS[k]; g.lineJoin='round'; g.lineCap='round';
  const S=(w,c)=>{ g.lineWidth=w; g.strokeStyle=c||OUT; g.stroke(); };
  if(d.slot==='ringOLD'){ g.beginPath(); g.ellipse(32,38,16,13,0,0,TAU); S(9); g.strokeStyle='#e8c25a'; g.lineWidth=5; g.stroke(); g.strokeStyle='rgba(255,255,255,.6)'; g.lineWidth=1.5; g.beginPath(); g.ellipse(32,38,16,13,0,3.6,4.6); g.stroke();
    g.beginPath(); g.moveTo(32,12); g.lineTo(42,22); g.lineTo(32,30); g.lineTo(22,22); g.closePath(); g.fillStyle=d.col; g.fill(); S(2.5); g.fillStyle='rgba(255,255,255,.6)'; g.beginPath(); g.moveTo(30,16); g.lineTo(34,20); g.lineTo(29,21); g.closePath(); g.fill(); return; }
  if(d.slot==='bow'&&d.wt==='sickle'){ sickleArt(g,k,d.col); return; }
  if(d.slot==='bow'&&d.wt==='blades'){ bladesArt(g,k,d.col); return; }
  if(d.slot==='cloak'){ cloakArt(g,k,d.col); return; }
  if(d.slot==='mask'){ maskArt(g,k,d.col); return; }
  if(d.slot==='bow'&&d.wt){ g.save(); if(d.wt==='sickle'){ g.translate(28,40); g.rotate(-.5); sickleFull(g,1.15,d.col); } else if(d.wt==='staff'){ g.translate(28,38); g.rotate(-.55); staffFull(g,1.25,d.col); } else { for(const [sd,x] of [[-1,23],[1,41]]){ g.save(); g.translate(x,50); g.rotate(-1.57+sd*.3); daggerFull(g,1.4,d.col); g.restore(); } } g.restore(); return; }
  if(d.slot==='bow'){ bowArt(g,k,d.col); return; }
  if(d.slot==='ring'){ ringArt(g,k,d.col); return; }
  if(d.slot==='charm'){ charmArt(g,k,d.col); return; }
  if(d.slot==='bowOLD'){
    const r=k==='long'?24:20; g.beginPath(); g.arc(22,32,r,-1.15,1.15); S(8); g.strokeStyle=d.col; g.lineWidth=4.5; g.stroke();
    if(k==='storm'){ g.shadowColor='#7fe8ff'; g.shadowBlur=8; g.strokeStyle='#bfe9ff'; g.lineWidth=1.5; g.beginPath(); g.arc(22,32,r-.5,-.9,.9); g.stroke(); g.shadowBlur=0; }
    const ex=22+Math.cos(1.15)*r, ey=Math.sin(1.15)*r; g.strokeStyle='#f2ead8'; g.lineWidth=1.6; g.beginPath(); g.moveTo(ex,32-ey); g.lineTo(ex,32+ey); g.stroke();
    g.fillStyle='#c9a46a'; g.fillRect(22+r-3,28,6,8); g.strokeStyle=OUT; g.lineWidth=1.8; g.strokeRect(22+r-3,28,6,8);
    if(k==='twig'){ g.fillStyle='#62d26f'; g.beginPath(); g.ellipse(34,12,6,3,.6,0,TAU); g.fill(); g.lineWidth=2; g.stroke(); }
    if(k==='thorn'){ g.fillStyle='#e6dcc8'; for(const a of [-.8,-.3,.3,.8]){ const x=22+Math.cos(a)*r, y=32+Math.sin(a)*r; g.beginPath(); g.moveTo(x,y); g.lineTo(x+Math.cos(a)*7,y+Math.sin(a)*7); g.lineTo(x+Math.cos(a+.5)*3,y+Math.sin(a+.5)*3); g.closePath(); g.fill(); g.lineWidth=1.5; g.stroke(); } }
    if(k==='storm'){ g.beginPath(); g.moveTo(50,8); g.lineTo(44,20); g.lineTo(49,20); g.lineTo(45,30); g.lineTo(54,16); g.lineTo(49,16); g.closePath(); g.fillStyle='#ffe94a'; g.fill(); g.lineWidth=2; g.stroke(); }
  } else if(d.slot==='cloak'){
    const body=()=>{ g.beginPath(); g.moveTo(24,22); g.bezierCurveTo(18,32,12,44,12,54); g.quadraticCurveTo(22,58,32,55); g.quadraticCurveTo(42,58,52,54); g.bezierCurveTo(52,44,46,32,40,22); g.closePath(); };
    body(); g.fillStyle=d.col; g.fill(); g.save(); g.clip(); { const sg=g.createLinearGradient(12,20,52,56); sg.addColorStop(0,'rgba(255,255,255,.22)'); sg.addColorStop(.5,'rgba(255,255,255,0)'); sg.addColorStop(1,'rgba(0,0,0,.3)'); g.fillStyle=sg; g.fillRect(0,0,64,64); } g.strokeStyle='rgba(0,0,0,.2)'; g.lineWidth=1.5; for(const x of [20,44]){ g.beginPath(); g.moveTo(x+(x<32?4:-4),30); g.quadraticCurveTo(x,44,x+(x<32?-2:2),56); g.stroke(); } g.restore(); body(); S(3);
    g.beginPath(); g.ellipse(32,20,11,10,0,0,TAU); g.fillStyle=d.col; g.fill(); S(3); g.beginPath(); g.ellipse(32,21,6.5,5.5,0,0,TAU); g.fillStyle='#0f0f18'; g.fill();
    g.beginPath(); g.moveTo(32,30); g.quadraticCurveTo(29,44,28,55); g.quadraticCurveTo(32,56,36,55); g.quadraticCurveTo(35,44,32,30); g.fillStyle='rgba(0,0,0,.35)'; g.fill();
    if(k==='ranger'){ g.fillStyle='#7fbf5e'; for(let x=14;x<50;x+=6){ g.beginPath(); g.moveTo(x,54); g.lineTo(x+3,45); g.lineTo(x+6,54); g.closePath(); g.fill(); } }
    if(k==='shadow'){ g.fillStyle='rgba(150,110,240,.6)'; g.fillRect(30.5,30,3,24); g.fillStyle='#c9a0ff'; g.beginPath(); g.arc(29,21,1.6,0,TAU); g.arc(35,21,1.6,0,TAU); g.fill(); }
    if(k==='rune'){ g.fillStyle='#e8c35a'; g.fillRect(14,42,36,2.5); g.beginPath(); g.arc(32,30,3.5,0,TAU); g.fill(); g.lineWidth=1.5; g.strokeStyle=OUT; g.stroke(); }
    if(k==='bramble'){ g.strokeStyle='#6fa043'; g.lineWidth=2.4; g.beginPath(); g.moveTo(15,40); g.quadraticCurveTo(24,32,32,40); g.quadraticCurveTo(40,48,49,40); g.stroke(); g.fillStyle='#8cc95a'; g.beginPath(); g.ellipse(24,35,3,1.6,.5,0,TAU); g.ellipse(40,45,3,1.6,.5,0,TAU); g.fill(); }
    if(k==='ranger'){ g.lineWidth=5; g.strokeStyle=OUT; const p=[[22,29,5],[27,31,4],[37,31,4],[42,29,5]]; for(const q of p){ g.beginPath(); g.arc(q[0],q[1],q[2],0,TAU); g.stroke(); } g.fillStyle='#b89366'; for(const q of p){ g.beginPath(); g.arc(q[0],q[1],q[2],0,TAU); g.fill(); } }
    if(k==='shadow'){ g.strokeStyle='rgba(190,160,255,.7)'; g.lineWidth=2; for(const x of [16,48]){ g.beginPath(); g.moveTo(x,50); g.quadraticCurveTo(x+(x<32?-6:6),40,x+(x<32?-2:2),30); g.stroke(); } }
    if(k==='rune'){ g.shadowColor='#7fe8ff'; g.shadowBlur=6; g.fillStyle='#9ff3ff'; for(const x of [19,26,38,45]){ g.beginPath(); g.moveTo(x,46); g.lineTo(x+2,49); g.lineTo(x,52); g.lineTo(x-2,49); g.closePath(); g.fill(); } g.shadowBlur=0; }
    if(k==='bramble'){ g.fillStyle='#e6dcc8'; for(const [x,y,a] of [[15,46,-2.4],[20,36,-2.6],[49,46,-.7],[44,36,-.5]]){ g.beginPath(); g.moveTo(x,y); g.lineTo(x+Math.cos(a)*6,y+Math.sin(a)*6); g.lineTo(x+3,y+2); g.closePath(); g.fill(); g.lineWidth=1.5; g.stroke(); } }
  } else if(d.slot==='mask'){
    if(k==='horn'){ for(const s of [-1,1]){ g.beginPath(); g.moveTo(32+s*8,18); g.quadraticCurveTo(32+s*16,8,32+s*10,2); g.quadraticCurveTo(32+s*22,8,32+s*15,20); g.closePath(); g.fillStyle='#d8cdb6'; g.fill(); S(2.5); } }
    if(k==='fox'){ for(const s of [-1,1]){ g.beginPath(); g.moveTo(32+s*6,18); g.lineTo(32+s*16,4); g.lineTo(32+s*18,22); g.closePath(); g.fillStyle=d.col; g.fill(); S(2.5); } }
    if(k==='visor'){ rr2(g,14,14,36,36,10); g.fillStyle=d.col; g.fill(); S(3); g.fillStyle='#14121c'; g.fillRect(19,28,26,6); g.shadowColor='#7fe8ff'; g.shadowBlur=8; g.fillStyle='#7fe8ff'; g.fillRect(21,30,22,2.5); g.shadowBlur=0; g.fillStyle='rgba(255,255,255,.35)'; g.fillRect(19,18,10,4); }
    else { g.beginPath(); g.moveTo(17,22); g.quadraticCurveTo(17,15,25,15); g.lineTo(39,15); g.quadraticCurveTo(47,15,47,22); g.lineTo(45,36); g.quadraticCurveTo(40,48,32,50); g.quadraticCurveTo(24,48,19,36); g.closePath();
      g.fillStyle=k==='fox'?'#f4efe6':d.col; g.fill(); g.save(); g.clip(); { const sg=g.createLinearGradient(16,14,48,50); sg.addColorStop(0,'rgba(255,255,255,.3)'); sg.addColorStop(.55,'rgba(255,255,255,0)'); sg.addColorStop(1,'rgba(0,0,0,.25)'); g.fillStyle=sg; g.fillRect(0,0,64,64); } g.restore(); S(3);
      if(k==='fox'){ g.beginPath(); g.moveTo(19,36); g.quadraticCurveTo(24,30,32,40); g.quadraticCurveTo(40,30,45,36); g.quadraticCurveTo(40,48,32,50); g.quadraticCurveTo(24,48,19,36); g.fillStyle=d.col; g.fill(); }
      g.fillStyle='#1a1420'; for(const s of [-1,1]){ g.save(); g.translate(32+s*7,27); g.rotate(s*.25); g.fillRect(-4.5,-2.2,9,4.4); g.restore(); }
      if(k==='bone'){ g.strokeStyle='#b8382f'; g.lineWidth=2.5; g.beginPath(); g.moveTo(23,16); g.lineTo(24,44); g.stroke(); }
      g.fillStyle=OUT; g.beginPath(); g.arc(32,42,1.8,0,TAU); g.fill(); }
  } else {
    g.strokeStyle=OUT; g.lineWidth=4; g.beginPath(); g.moveTo(18,6); g.quadraticCurveTo(32,30,46,6); g.stroke(); g.strokeStyle='#c9a46a'; g.lineWidth=2; g.stroke();
    if(k==='acorn'){ g.beginPath(); g.ellipse(32,42,10,13,0,0,TAU); g.fillStyle=d.col; g.fill(); S(3); g.beginPath(); g.ellipse(32,31,12,6,0,0,TAU); g.fillStyle='#6b4a2e'; g.fill(); S(3); g.beginPath(); g.moveTo(32,25); g.lineTo(33,21); S(3); }
    else if(k==='feather'){ g.beginPath(); g.moveTo(32,24); g.quadraticCurveTo(46,36,34,58); g.quadraticCurveTo(22,40,32,24); g.fillStyle=d.col; g.fill(); S(3); g.beginPath(); g.moveTo(32,26); g.lineTo(33,56); S(1.5); }
    else { g.shadowColor=d.col; g.shadowBlur=12; g.beginPath(); g.moveTo(32,24); g.lineTo(44,38); g.lineTo(32,54); g.lineTo(20,38); g.closePath(); g.fillStyle=d.col; g.fill(); g.shadowBlur=0; S(3);
      if(k==='frost'){ g.beginPath(); g.ellipse(32,39,5,3.5,0,0,TAU); g.fillStyle='#14121c'; g.fill(); g.beginPath(); g.arc(32,39,1.6,0,TAU); g.fillStyle='#fff'; g.fill(); }
      else { g.fillStyle='rgba(255,240,180,.8)'; g.beginPath(); g.moveTo(32,30); g.lineTo(36,38); g.lineTo(32,46); g.lineTo(28,38); g.closePath(); g.fill(); } }
  }
}
function sickleArt(g,k,col){ g.save(); g.translate(1,3); g.lineJoin='round'; g.lineCap='round';
  // Griff
  g.strokeStyle=OUT; g.lineWidth=8; g.beginPath(); g.moveTo(13,57); g.lineTo(37,31); g.stroke(); g.strokeStyle='#7a4a2c'; g.lineWidth=4.6; g.stroke();
  g.strokeStyle='#3a2620'; g.lineWidth=2; for(const t of [.25,.42,.59]){ const x=13+24*t, y=57-26*t; g.beginPath(); g.moveTo(x-2.4,y-2.2); g.lineTo(x+2.4,y+2.2); g.stroke(); }
  g.fillStyle='#d9a441'; g.beginPath(); g.arc(12,58,3.6,0,TAU); g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke();
  // Klinge (Halbmond)
  const blade=()=>{ g.beginPath(); g.moveTo(35,34); g.quadraticCurveTo(62,6,24,4); g.quadraticCurveTo(10,5,6,14); g.quadraticCurveTo(22,8,34,14); g.quadraticCurveTo(44,22,39,33); g.closePath(); };
  blade(); const gr=g.createLinearGradient(10,4,50,34); gr.addColorStop(0,shade(col,.55)); gr.addColorStop(1,shade(col,-.15)); g.fillStyle=gr; g.fill(); g.lineWidth=2.8; g.strokeStyle=OUT; g.stroke();
  g.save(); blade(); g.clip(); g.strokeStyle='rgba(255,255,255,.85)'; g.lineWidth=2.2; g.beginPath(); g.moveTo(8,13); g.quadraticCurveTo(22,7,34,14); g.quadraticCurveTo(43,22,39,32); g.stroke();
  g.strokeStyle=shade(col,-.35); g.lineWidth=2.4; g.beginPath(); g.moveTo(37,31); g.quadraticCurveTo(56,8,24,6); g.stroke(); g.restore();
  if(k==='reaper'){ g.fillStyle='#ffd9df'; g.beginPath(); g.arc(30,10,1.4,0,TAU); g.arc(42,16,1.2,0,TAU); g.fill(); }
  // Zwinge
  g.save(); g.translate(37,32); g.rotate(-.85); g.fillStyle='#8e9aa8'; rr2(g,-4,-4,8,8,2); g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke(); g.restore();
  if(k==='moon'){ g.shadowColor='#bfe0ff'; g.shadowBlur=8; g.fillStyle='#eef6ff'; g.beginPath(); g.arc(50,46,5,0,TAU); g.arc(52.5,44,4.3,0,TAU,true); g.fill('evenodd'); g.shadowBlur=0; }
  g.restore(); }
function bladesArt(g,k,col){ g.save(); g.lineJoin='round'; g.lineCap='round'; const hot=k==='emblade';
  const dag=(x,y,a)=>{ g.save(); g.translate(x,y); g.rotate(a);
    if(hot){ g.shadowColor='#ff8a3d'; g.shadowBlur=9; }
    g.beginPath(); g.moveTo(5,-4.2); g.lineTo(33,-1.6); g.lineTo(39,0); g.lineTo(33,1.6); g.lineTo(5,4.2); g.closePath(); const gr=g.createLinearGradient(0,-4,0,4); gr.addColorStop(0,hot?'#ffe0b0':'#ffffff'); gr.addColorStop(1,hot?shade(col,-.1):'#a9b6c6'); g.fillStyle=gr; g.fill(); g.shadowBlur=0; g.lineWidth=2.4; g.strokeStyle=OUT; g.stroke();
    g.strokeStyle=hot?'#c0461a':'#7d8a9c'; g.lineWidth=1.4; g.beginPath(); g.moveTo(8,0); g.lineTo(30,0); g.stroke();
    if(hot){ g.fillStyle='#ffd23f'; for(const xx of [14,24]){ g.beginPath(); g.moveTo(xx,-1); g.quadraticCurveTo(xx+3,-6,xx+2,-9); g.quadraticCurveTo(xx+5,-4,xx+4,-1); g.fill(); } }
    g.fillStyle='#d9a441'; rr2(g,1,-8,4.5,16,2); g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke(); g.fillStyle=hot?'#ff5a1a':'#7fe8ff'; g.beginPath(); g.arc(3.2,0,2,0,TAU); g.fill(); g.lineWidth=1.2; g.stroke();
    g.strokeStyle=OUT; g.lineWidth=6; g.beginPath(); g.moveTo(-10,0); g.lineTo(1,0); g.stroke(); g.strokeStyle='#5a3a2a'; g.lineWidth=3.6; g.stroke(); g.strokeStyle='#c9a46a'; g.lineWidth=1.1; for(const xx of [-8,-5,-2]){ g.beginPath(); g.moveTo(xx,-1.6); g.lineTo(xx+1.6,1.6); g.stroke(); }
    g.fillStyle='#d9a441'; g.beginPath(); g.arc(-12,0,3,0,TAU); g.fill(); g.lineWidth=1.8; g.strokeStyle=OUT; g.stroke(); g.restore(); };
  dag(14,52,-.92); dag(50,52,-Math.PI+.92); g.restore(); }
function cloakArt(g,k,col){ g.save(); g.lineJoin='round'; g.lineCap='round';
  const body=()=>{ g.beginPath(); g.moveTo(22,22); g.bezierCurveTo(15,32,9,46,8,58); g.quadraticCurveTo(20,62,32,59); g.quadraticCurveTo(44,62,56,58); g.bezierCurveTo(55,46,49,32,42,22); g.closePath(); };
  body(); g.fillStyle=col; g.fill(); g.save(); g.clip();
  { const gr=g.createLinearGradient(8,20,56,60); gr.addColorStop(0,'rgba(255,255,255,.22)'); gr.addColorStop(.5,'rgba(255,255,255,0)'); gr.addColorStop(1,'rgba(0,0,0,.32)'); g.fillStyle=gr; g.fillRect(0,0,64,64); }
  g.strokeStyle='rgba(0,0,0,.22)'; g.lineWidth=1.6; for(const [x0,x1] of [[20,15],[26,24],[38,40],[44,49]]){ g.beginPath(); g.moveTo(x0,32); g.quadraticCurveTo((x0+x1)/2-2,46,x1,60); g.stroke(); }
  g.fillStyle='rgba(0,0,0,.35)'; g.beginPath(); g.moveTo(32,30); g.quadraticCurveTo(29,46,28,60); g.lineTo(36,60); g.quadraticCurveTo(35,46,32,30); g.fill();
  if(k==='ranger'){ g.fillStyle=shade(col,.3); for(let x=8;x<58;x+=7){ g.beginPath(); g.moveTo(x,60); g.quadraticCurveTo(x+3.5,50,x+7,60); g.fill(); } }
  if(k==='rune'){ g.fillStyle='#e8c35a'; g.fillRect(0,50,64,3); g.shadowColor='#7fe8ff'; g.shadowBlur=6; g.fillStyle='#9ff3ff'; for(const x of [14,22,42,50]){ g.beginPath(); g.moveTo(x,53); g.lineTo(x+2.5,56.5); g.lineTo(x,60); g.lineTo(x-2.5,56.5); g.closePath(); g.fill(); } g.shadowBlur=0; }
  if(k==='shadow'){ g.fillStyle='rgba(160,120,255,.35)'; for(const x of [14,26,38,50]){ g.beginPath(); g.moveTo(x-5,62); g.lineTo(x,52); g.lineTo(x+5,62); g.fill(); } }
  g.restore();
  if(k==='shadow'){ g.fillStyle='#1d1830'; for(const x of [12,22,32,42,52]){ g.beginPath(); g.moveTo(x-4,57); g.lineTo(x,63); g.lineTo(x+4,57); g.fill(); } }
  body(); g.lineWidth=3; g.strokeStyle=OUT; g.stroke();
  // Schulterumhang
  const mc=k==='ranger'?'#8a6a48':k==='bramble'?'#4f7a45':k==='rune'?shade(col,-.15):shade(col,.12);
  g.beginPath(); g.moveTo(17,27); g.quadraticCurveTo(32,20,47,27); g.lineTo(49,36); g.quadraticCurveTo(44,39,40,36); g.quadraticCurveTo(36,40,32,37); g.quadraticCurveTo(28,40,24,36); g.quadraticCurveTo(20,39,15,36); g.closePath(); g.fillStyle=mc; g.fill(); g.lineWidth=2.6; g.strokeStyle=OUT; g.stroke();
  if(k==='rune'){ g.strokeStyle='#e8c35a'; g.lineWidth=1.6; g.beginPath(); g.moveTo(16,34); g.quadraticCurveTo(20,37,24,35); g.quadraticCurveTo(28,38,32,36); g.quadraticCurveTo(36,38,40,35); g.quadraticCurveTo(44,37,48,34); g.stroke(); }
  if(k==='ranger'){ g.strokeStyle='#5a4028'; g.lineWidth=1; for(const x of [22,30,38,44]){ g.beginPath(); g.moveTo(x,28); g.lineTo(x,34); g.stroke(); } }
  // Kapuze
  g.beginPath(); g.moveTo(21,26); g.quadraticCurveTo(19,8,32,6); g.quadraticCurveTo(45,8,43,26); g.quadraticCurveTo(32,31,21,26); g.closePath(); g.fillStyle=shade(col,.08); g.fill(); g.lineWidth=2.8; g.strokeStyle=OUT; g.stroke();
  g.beginPath(); g.ellipse(32,19,7,7.5,0,0,TAU); g.fillStyle='#0f0f18'; g.fill();
  g.strokeStyle='rgba(255,255,255,.25)'; g.lineWidth=1.6; g.beginPath(); g.moveTo(23,22); g.quadraticCurveTo(22,11,30,8); g.stroke();
  if(k==='shadow'){ g.shadowColor='#c9a0ff'; g.shadowBlur=7; g.fillStyle='#d9b8ff'; g.beginPath(); g.ellipse(29,20,1.8,1.2,0,0,TAU); g.ellipse(35,20,1.8,1.2,0,0,TAU); g.fill(); g.shadowBlur=0; }
  // Schließe
  if(k==='rune'){ g.fillStyle='#e8c35a'; g.beginPath(); g.arc(32,31,3.8,0,TAU); g.fill(); g.lineWidth=1.8; g.strokeStyle=OUT; g.stroke(); g.fillStyle='#7fe8ff'; g.beginPath(); g.arc(32,31,1.6,0,TAU); g.fill(); }
  else if(k==='ranger'){ g.fillStyle='#c9a46a'; rr2(g,29,29,6,3.2,1.5); g.fill(); g.lineWidth=1.6; g.strokeStyle=OUT; g.stroke(); }
  else if(k==='shadow'){ g.fillStyle='#8a6ad8'; g.beginPath(); g.moveTo(32,28); g.lineTo(35,31); g.lineTo(32,34); g.lineTo(29,31); g.closePath(); g.fill(); g.lineWidth=1.5; g.strokeStyle=OUT; g.stroke(); }
  if(k==='bramble'){ g.strokeStyle=OUT; g.lineWidth=4; const vine=()=>{ g.beginPath(); g.moveTo(10,52); g.quadraticCurveTo(22,40,32,46); g.quadraticCurveTo(44,52,54,40); }; vine(); g.stroke(); g.strokeStyle='#6fa043'; g.lineWidth=2.2; vine(); g.stroke();
    g.fillStyle='#e6dcc8'; for(const [x,y,a] of [[16,47,-1.8],[27,44,-2.2],[38,49,1.2],[48,45,-.6]]){ g.beginPath(); g.moveTo(x-1.5,y); g.lineTo(x+Math.cos(a)*5,y+Math.sin(a)*5); g.lineTo(x+1.5,y); g.closePath(); g.fill(); g.lineWidth=1.2; g.strokeStyle=OUT; g.stroke(); }
    for(const [x,y,a] of [[21,42,-.6],[44,50,.5]]){ g.save(); g.translate(x,y); g.rotate(a); g.beginPath(); g.ellipse(0,0,3.6,1.8,0,0,TAU); g.fillStyle='#8cc95a'; g.fill(); g.lineWidth=1.2; g.strokeStyle=OUT; g.stroke(); g.restore(); } }
  if(k==='ranger'){ for(const [x,y,a] of [[44,24,.6],[47,28,1.1]]){ g.save(); g.translate(x,y); g.rotate(a); g.beginPath(); g.ellipse(0,0,4,2,0,0,TAU); g.fillStyle='#7fbf5e'; g.fill(); g.lineWidth=1.3; g.strokeStyle=OUT; g.stroke(); g.restore(); } }
  g.restore(); }
function maskArt(g,k,col){ g.save(); g.lineJoin='round'; g.lineCap='round';
  const sh=(path,c0)=>{ path(); g.fillStyle=c0; g.fill(); g.save(); path(); g.clip(); const gr=g.createLinearGradient(14,10,50,54); gr.addColorStop(0,'rgba(255,255,255,.35)'); gr.addColorStop(.55,'rgba(255,255,255,0)'); gr.addColorStop(1,'rgba(0,0,0,.28)'); g.fillStyle=gr; g.fillRect(0,0,64,64); g.restore(); path(); g.lineWidth=3; g.strokeStyle=OUT; g.stroke(); };
  if(k==='visor'){
    g.strokeStyle=OUT; g.lineWidth=5; g.beginPath(); g.moveTo(32,10); g.quadraticCurveTo(44,0,52,8); g.stroke(); g.strokeStyle='#c8463d'; g.lineWidth=3; g.stroke(); g.fillStyle='#c8463d'; g.beginPath(); g.ellipse(46,6,6,3,.4,0,TAU); g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke();
    const helm=()=>{ g.beginPath(); g.moveTo(14,30); g.quadraticCurveTo(14,10,32,9); g.quadraticCurveTo(50,10,50,30); g.lineTo(48,46); g.quadraticCurveTo(40,56,32,56); g.quadraticCurveTo(24,56,16,46); g.closePath(); };
    sh(helm,col);
    g.fillStyle=shade(col,-.2); rr2(g,17,25,30,12,4); g.fill(); g.lineWidth=2.4; g.strokeStyle=OUT; g.stroke();
    g.fillStyle='#14121c'; g.fillRect(19,29,26,4.5); g.shadowColor='#7fe8ff'; g.shadowBlur=8; g.fillStyle='#7fe8ff'; g.fillRect(21,30.4,22,2); g.shadowBlur=0;
    g.strokeStyle=OUT; g.lineWidth=2; g.beginPath(); g.moveTo(32,10); g.lineTo(32,24); g.stroke(); g.fillStyle='#14121c'; for(const y of [42,46,50]){ g.fillRect(25,y,3,2); g.fillRect(36,y,3,2); }
    g.fillStyle='#d9e2ec'; for(const [x,y] of [[18,40],[46,40],[22,20],[42,20]]){ g.beginPath(); g.arc(x,y,1.6,0,TAU); g.fill(); g.lineWidth=1; g.stroke(); }
    g.restore(); return; }
  if(k==='horn'){ for(const s of [-1,1]){ g.save(); g.translate(32+s*12,20); g.scale(s,1); g.beginPath(); g.moveTo(0,4); g.bezierCurveTo(10,-6,22,2,16,14); g.bezierCurveTo(12,20,6,16,9,11); g.bezierCurveTo(12,6,6,0,0,-3); g.closePath(); g.fillStyle='#cdbb94'; g.fill(); g.lineWidth=2.6; g.strokeStyle=OUT; g.stroke(); g.strokeStyle='rgba(90,60,30,.45)'; g.lineWidth=1.2; for(const t of [3,7,11]){ g.beginPath(); g.moveTo(t,-1+t*.3); g.lineTo(t+3,4+t*.2); g.stroke(); } g.restore(); } }
  if(k==='fox'){ for(const s of [-1,1]){ g.beginPath(); g.moveTo(32+s*5,18); g.lineTo(32+s*17,2); g.lineTo(32+s*19,22); g.closePath(); g.fillStyle='#f4efe6'; g.fill(); g.lineWidth=2.6; g.strokeStyle=OUT; g.stroke(); g.beginPath(); g.moveTo(32+s*9,17); g.lineTo(32+s*16,7); g.lineTo(32+s*16.5,19); g.closePath(); g.fillStyle=col; g.fill(); } }
  const face=k==='fox'?()=>{ g.beginPath(); g.moveTo(15,22); g.quadraticCurveTo(16,14,25,14); g.lineTo(39,14); g.quadraticCurveTo(48,14,49,22); g.lineTo(46,34); g.quadraticCurveTo(40,46,32,54); g.quadraticCurveTo(24,46,18,34); g.closePath(); }
    :()=>{ g.beginPath(); g.moveTo(16,22); g.quadraticCurveTo(16,14,25,14); g.lineTo(39,14); g.quadraticCurveTo(48,14,48,22); g.lineTo(46,36); g.quadraticCurveTo(41,50,32,52); g.quadraticCurveTo(23,50,18,36); g.closePath(); };
  sh(face,k==='fox'?'#f4efe6':col);
  if(k==='fox'){ g.save(); face(); g.clip(); g.fillStyle=col; g.beginPath(); g.moveTo(14,36); g.quadraticCurveTo(24,30,32,42); g.quadraticCurveTo(40,30,50,36); g.lineTo(50,60); g.lineTo(14,60); g.closePath(); g.fill(); g.restore(); face(); g.lineWidth=3; g.strokeStyle=OUT; g.stroke();
    g.fillStyle='#c8463d'; for(const s of [-1,1]){ g.beginPath(); g.moveTo(32+s*3,17); g.quadraticCurveTo(32+s*8,15,32+s*11,20); g.quadraticCurveTo(32+s*7,19,32+s*3,21); g.fill(); } g.fillStyle=OUT; g.beginPath(); g.ellipse(32,49,2.4,1.6,0,0,TAU); g.fill(); }
  // Augen
  g.fillStyle='#1a1420'; for(const s of [-1,1]){ g.save(); g.translate(32+s*7.5,28); g.rotate(s*(k==='fox'?.4:.22)); g.beginPath(); g.ellipse(0,0,5,k==='fox'?1.8:2.6,0,0,TAU); g.fill(); g.restore(); }
  if(k==='bone'){ g.strokeStyle='#b8382f'; g.lineWidth=3; g.beginPath(); g.moveTo(22,15); g.lineTo(23,46); g.stroke(); g.strokeStyle='rgba(60,40,30,.55)'; g.lineWidth=1.2; g.beginPath(); g.moveTo(40,15); g.lineTo(37,22); g.lineTo(40,25); g.moveTo(44,38); g.lineTo(40,42); g.stroke();
    g.fillStyle='#1a1420'; g.beginPath(); g.moveTo(30.5,36); g.lineTo(32,32); g.lineTo(33.5,36); g.closePath(); g.fill(); g.strokeStyle=OUT; g.lineWidth=1.4; g.beginPath(); g.moveTo(25,44); g.quadraticCurveTo(32,47,39,44); g.stroke(); for(const x of [28,32,36]){ g.beginPath(); g.moveTo(x,43.5+(x===32?1.5:0)); g.lineTo(x,47.5); g.stroke(); } }
  if(k==='horn'){ g.fillStyle='#8a5a32'; for(const s of [-1,1]){ g.beginPath(); g.moveTo(32+s*4,36); g.lineTo(32+s*13,34); g.lineTo(32+s*12,37); g.lineTo(32+s*5,39); g.fill(); } g.fillStyle=OUT; g.beginPath(); g.arc(32,42,1.8,0,TAU); g.fill(); }
  g.restore(); }

function shade(c,f){ const n=parseInt(c.slice(1),16); let r=n>>16,gg=(n>>8)&255,b=n&255; const t=f<0?0:255, a=Math.abs(f); r=Math.round(r+(t-r)*a); gg=Math.round(gg+(t-gg)*a); b=Math.round(b+(t-b)*a); return 'rgb('+r+','+gg+','+b+')'; }
function gemArt(g,x,y,rx,ry,col,glow){ if(glow){ g.shadowColor=col; g.shadowBlur=10; } g.beginPath(); g.moveTo(x,y-ry); g.lineTo(x+rx,y-ry*.25); g.lineTo(x+rx*.7,y+ry*.6); g.lineTo(x,y+ry); g.lineTo(x-rx*.7,y+ry*.6); g.lineTo(x-rx,y-ry*.25); g.closePath(); g.fillStyle=col; g.fill(); g.shadowBlur=0; g.lineWidth=2.4; g.strokeStyle=OUT; g.stroke();
  g.fillStyle=shade(col,.45); g.beginPath(); g.moveTo(x,y-ry); g.lineTo(x+rx,y-ry*.25); g.lineTo(x,y); g.lineTo(x-rx,y-ry*.25); g.closePath(); g.fill();
  g.fillStyle=shade(col,-.3); g.beginPath(); g.moveTo(x,y); g.lineTo(x+rx*.7,y+ry*.6); g.lineTo(x,y+ry); g.closePath(); g.fill();
  g.fillStyle='rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(x-rx*.35,y-ry*.45,rx*.22,ry*.14,-.5,0,TAU); g.fill(); }
function bowArt(g,k,col){ g.save(); g.translate(31,34); g.rotate(-Math.PI/4); g.lineCap='round'; g.lineJoin='round';
  const R=k==='long'?33:28, A=k==='long'?.92:1, cx0=-R+16, tip=Math.sin(A)*R, tx=cx0+Math.cos(A)*R;
  // Pfeil
  g.strokeStyle=OUT; g.lineWidth=4; g.beginPath(); g.moveTo(-8,0); g.lineTo(27,0); g.stroke(); g.strokeStyle='#e8d6b0'; g.lineWidth=2; g.stroke();
  g.fillStyle=k==='twig'?'#62d26f':k==='storm'?'#7fe8ff':'#e0604f'; for(const s of [-1,1]){ g.beginPath(); g.moveTo(-9,0); g.lineTo(-13,s*5); g.lineTo(-4,s*1.2); g.closePath(); g.fill(); g.lineWidth=1.5; g.strokeStyle=OUT; g.stroke(); }
  g.beginPath(); g.moveTo(33,0); g.lineTo(25,-4.5); g.lineTo(26.5,0); g.lineTo(25,4.5); g.closePath(); g.fillStyle='#dfe6ee'; g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke();
  // Sehne
  g.strokeStyle=k==='storm'?'#bff3ff':'#f2ead8'; g.lineWidth=1.6; if(k==='storm'){ g.shadowColor='#7fe8ff'; g.shadowBlur=6; } g.beginPath(); g.moveTo(tx,-tip); g.lineTo(-8,0); g.lineTo(tx,tip); g.stroke(); g.shadowBlur=0;
  // Wurfarme
  g.beginPath(); g.arc(cx0,0,R,-A,A); g.strokeStyle=OUT; g.lineWidth=9.5; g.stroke(); g.strokeStyle=col; g.lineWidth=5.8; g.stroke();
  g.strokeStyle=shade(col,.4); g.lineWidth=1.8; g.beginPath(); g.arc(cx0,0,R+1.6,-A*.85,-.15); g.stroke(); g.beginPath(); g.arc(cx0,0,R+1.6,.15,A*.6); g.stroke();
  // Griff
  g.save(); g.translate(cx0+R,0); g.fillStyle='#6b4a2e'; rr2(g,-4,-6,8,12,3); g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke(); g.strokeStyle='#c9a46a'; g.lineWidth=1.2; for(const y of [-3,0,3]){ g.beginPath(); g.moveTo(-3.5,y-1); g.lineTo(3.5,y+1); g.stroke(); } g.restore();
  const tips=[[tx,-tip,-A],[tx,tip,A]];
  if(k==='long'){ for(const [x,y] of tips){ g.fillStyle='#e8c25a'; g.beginPath(); g.arc(x,y,2.8,0,TAU); g.fill(); g.lineWidth=1.6; g.strokeStyle=OUT; g.stroke(); } }
  if(k==='twig'){ for(const [x,y,a] of tips){ for(const s of [-1,1]){ g.save(); g.translate(x,y); g.rotate(a*1.5+s*.9); g.beginPath(); g.ellipse(4,0,4.5,2.2,0,0,TAU); g.fillStyle='#62d26f'; g.fill(); g.lineWidth=1.4; g.strokeStyle=OUT; g.stroke(); g.restore(); } } g.save(); g.translate(cx0+Math.cos(-.5)*R,Math.sin(-.5)*R); g.rotate(-.2); g.beginPath(); g.ellipse(5,-1,4,2,0,0,TAU); g.fillStyle='#8ee07a'; g.fill(); g.lineWidth=1.3; g.strokeStyle=OUT; g.stroke(); g.restore(); }
  if(k==='thorn'){ g.fillStyle='#e6dcc8'; for(const a of [-.75,-.4,.4,.75]){ const x=cx0+Math.cos(a)*(R+3), y=Math.sin(a)*(R+3); g.beginPath(); g.moveTo(x-Math.sin(a)*2,y+Math.cos(a)*2); g.lineTo(x+Math.cos(a)*6,y+Math.sin(a)*6); g.lineTo(x+Math.sin(a)*2,y-Math.cos(a)*2); g.closePath(); g.fill(); g.lineWidth=1.3; g.strokeStyle=OUT; g.stroke(); } for(const [x,y] of tips){ g.fillStyle='#e6dcc8'; g.beginPath(); g.arc(x,y,2.4,0,TAU); g.fill(); g.lineWidth=1.4; g.strokeStyle=OUT; g.stroke(); } }
  if(k==='storm'){ g.shadowColor='#7fe8ff'; g.shadowBlur=8; g.strokeStyle='#e8fbff'; g.lineWidth=1.3; g.beginPath(); g.arc(cx0,0,R,-A*.9,A*.9); g.stroke(); g.shadowBlur=0; g.restore(); g.save();
    g.beginPath(); g.moveTo(52,6); g.lineTo(45,19); g.lineTo(50,19); g.lineTo(46,30); g.lineTo(56,15); g.lineTo(51,15); g.closePath(); g.fillStyle='#ffe94a'; g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke(); }
  g.restore(); }
function ringArt(g,k,col){ g.save(); g.translate(32,34); g.scale(1.14,1.14); g.translate(-32,-34); ringArt0(g,k,col); g.restore(); }
function ringArt0(g,k,col){ const band={moss:'#9a7447',night:'#5d5878',volt:'#cfd8e4',stone:'#8f8a82'}[k]||'#e8c25a';
  g.save(); g.lineJoin='round';
  g.beginPath(); g.ellipse(32,42,18,13,0,0,TAU); g.ellipse(32,43,10.5,6.5,0,0,TAU,true); g.fillStyle=band; g.fill('evenodd'); g.lineWidth=2.6; g.strokeStyle=OUT; g.beginPath(); g.ellipse(32,42,18,13,0,0,TAU); g.stroke(); g.beginPath(); g.ellipse(32,43,10.5,6.5,0,0,TAU); g.stroke();
  g.strokeStyle='rgba(0,0,0,.22)'; g.lineWidth=3; g.beginPath(); g.ellipse(32,43,14,9.5,0,.3,2.8); g.stroke(); g.strokeStyle='rgba(255,255,255,.55)'; g.lineWidth=1.8; g.beginPath(); g.ellipse(32,42,15.5,11,0,3.5,4.6); g.stroke();
  if(k==='moss'){ g.strokeStyle='#5a4028'; g.lineWidth=1; for(const a of [2.2,2.6,0.5,0.9]){ g.beginPath(); g.arc(32,42,14,a,a+.25); g.stroke(); } for(const [x,y,a] of [[19,30,-.8],[45,30,.8],[24,52,.4]]){ g.save(); g.translate(x,y); g.rotate(a); g.beginPath(); g.ellipse(0,0,5,2.4,0,0,TAU); g.fillStyle='#62d26f'; g.fill(); g.lineWidth=1.5; g.strokeStyle=OUT; g.stroke(); g.restore(); } }
  if(k==='stone'){ g.shadowColor='#ffb020'; g.shadowBlur=6; g.strokeStyle='#ffcf5a'; g.lineWidth=1.6; g.beginPath(); g.moveTo(20,46); g.lineTo(23,50); g.lineTo(26,46); g.moveTo(38,50); g.lineTo(41,46); g.lineTo(44,50); g.stroke(); g.shadowBlur=0; g.fillStyle='rgba(0,0,0,.18)'; for(const [x,y] of [[18,40],[44,38],[30,54]]){ g.beginPath(); g.arc(x,y,1.6,0,TAU); g.fill(); } }
  // Fassung
  g.fillStyle=shade(band,-.15); g.beginPath(); g.moveTo(24,30); g.lineTo(40,30); g.lineTo(37,24); g.lineTo(27,24); g.closePath(); g.fill(); g.lineWidth=2.2; g.strokeStyle=OUT; g.stroke();
  if(k==='night'){ g.fillStyle='#e8e4ff'; g.beginPath(); g.arc(32,17,10,0,TAU); g.arc(36,14,8.5,0,TAU,true); g.fill('evenodd'); g.lineWidth=2; g.strokeStyle=OUT; g.beginPath(); g.arc(32,17,10,.2,4.4); g.stroke(); gemArt(g,33,19,5,5.5,col,true); g.fillStyle='#fff'; for(const [x,y] of [[16,12],[49,22],[46,8]]){ g.beginPath(); g.arc(x,y,1.3,0,TAU); g.fill(); } }
  else if(k==='volt'){ g.shadowColor='#ffe94a'; g.shadowBlur=10; g.beginPath(); g.moveTo(36,4); g.lineTo(26,18); g.lineTo(32,18); g.lineTo(27,28); g.lineTo(40,13); g.lineTo(34,13); g.closePath(); g.fillStyle='#ffe94a'; g.fill(); g.shadowBlur=0; g.lineWidth=2.2; g.strokeStyle=OUT; g.stroke(); g.fillStyle='rgba(255,255,255,.8)'; g.fillRect(31,9,2,4); }
  else gemArt(g,32,17,9,9,col,k==='stone');
  g.restore(); }
function charmArt(g,k,col){
  // Kette aus Gliedern
  g.save(); for(const s of [-1,1]){ for(let i=0;i<5;i++){ const t=i/5, x=32+s*(18-t*14), y=4+Math.sin(t*Math.PI*.5)*18; g.beginPath(); g.ellipse(x,y,2.6,1.6,s*.9,0,TAU); g.lineWidth=2.6; g.strokeStyle=OUT; g.stroke(); g.lineWidth=1.2; g.strokeStyle='#e8c25a'; g.stroke(); } } g.restore();
  g.fillStyle='#e8c25a'; g.beginPath(); g.arc(32,24,3,0,TAU); g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke();
  if(k==='acorn'){ const gr=g.createLinearGradient(22,30,42,56); gr.addColorStop(0,shade(col,.35)); gr.addColorStop(1,shade(col,-.25)); g.beginPath(); g.ellipse(32,43,10,13,0,0,TAU); g.fillStyle=gr; g.fill(); g.lineWidth=3; g.strokeStyle=OUT; g.stroke();
    g.fillStyle='rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(28,40,2.4,5,-.3,0,TAU); g.fill();
    g.beginPath(); g.ellipse(32,32,12.5,6.5,0,0,TAU); g.fillStyle='#7a5432'; g.fill(); g.lineWidth=3; g.strokeStyle=OUT; g.stroke(); g.save(); g.beginPath(); g.ellipse(32,32,12.5,6.5,0,0,TAU); g.clip(); g.strokeStyle='#5a3a20'; g.lineWidth=1.2; for(let x=18;x<48;x+=4){ g.beginPath(); g.moveTo(x,26); g.lineTo(x+6,38); g.moveTo(x+6,26); g.lineTo(x,38); g.stroke(); } g.restore(); g.beginPath(); g.moveTo(32,26); g.quadraticCurveTo(34,23,33,21); g.lineWidth=3; g.strokeStyle=OUT; g.stroke(); return; }
  if(k==='feather'){ g.save(); g.translate(32,40); g.rotate(.18); const gr=g.createLinearGradient(-8,-16,8,18); gr.addColorStop(0,shade(col,.4)); gr.addColorStop(1,shade(col,-.2)); g.beginPath(); g.moveTo(0,-16); g.quadraticCurveTo(13,-2,3,19); g.quadraticCurveTo(-11,2,0,-16); g.fillStyle=gr; g.fill(); g.lineWidth=2.6; g.strokeStyle=OUT; g.stroke();
    g.strokeStyle='rgba(60,40,0,.45)'; g.lineWidth=1; for(let y=-10;y<14;y+=4){ g.beginPath(); g.moveTo(1,y); g.lineTo(7,y-4); g.moveTo(1,y); g.lineTo(-5,y-3); g.stroke(); } g.beginPath(); g.moveTo(0,-15); g.lineTo(2,22); g.lineWidth=1.8; g.strokeStyle=OUT; g.stroke(); g.restore();
    g.shadowColor='#7fe8ff'; g.shadowBlur=6; g.strokeStyle='#bff3ff'; g.lineWidth=1.4; g.beginPath(); g.moveTo(46,34); g.lineTo(43,40); g.lineTo(47,40); g.lineTo(44,47); g.stroke(); g.shadowBlur=0; return; }
  if(k==='frost'){ g.fillStyle='#dff3ff'; for(const a of [-2.4,-.7,.9,2.5]){ g.save(); g.translate(32,40); g.rotate(a); g.beginPath(); g.moveTo(10,-3); g.lineTo(19,0); g.lineTo(10,3); g.closePath(); g.fill(); g.lineWidth=1.6; g.strokeStyle=OUT; g.stroke(); g.restore(); } gemArt(g,32,40,12,15,col,true); g.beginPath(); g.ellipse(32,41,5,3.6,0,0,TAU); g.fillStyle='#14121c'; g.fill(); g.beginPath(); g.arc(32,41,1.7,0,TAU); g.fillStyle='#fff'; g.fill(); return; }
  if(k==='ember'){ g.fillStyle='rgba(255,150,40,.35)'; g.beginPath(); g.arc(32,40,17,0,TAU); g.fill(); gemArt(g,32,40,12,15,col,true); g.fillStyle='#ffe08a'; g.beginPath(); g.moveTo(32,33); g.quadraticCurveTo(37,40,32,47); g.quadraticCurveTo(27,40,32,33); g.fill(); return; }
  gemArt(g,32,40,12,15,col,true); }
function rr2(g,x,y,w,h,r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); }
function bagCanvas(px,open){ const c=document.createElement('canvas'); c.width=c.height=px; const g=c.getContext('2d'); g.scale(px/64,px/64); g.lineJoin='round';
  g.fillStyle='rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(32,56,20,5,0,0,TAU); g.fill();
  g.beginPath(); g.moveTo(22,22); g.quadraticCurveTo(8,34,12,48); g.quadraticCurveTo(32,60,52,48); g.quadraticCurveTo(56,34,42,22); g.closePath(); g.fillStyle='#c9a46a'; g.fill(); g.lineWidth=3; g.strokeStyle=OUT; g.stroke();
  g.fillStyle='rgba(255,255,255,.25)'; g.beginPath(); g.ellipse(22,38,4,8,-.3,0,TAU); g.fill();
  if(open){ g.fillStyle='#62f0ff'; for(const [x,y] of [[26,14],[34,10],[40,16],[31,18]]){ g.beginPath(); g.moveTo(x,y-6); g.lineTo(x+4,y); g.lineTo(x,y+6); g.lineTo(x-4,y); g.closePath(); g.fill(); g.lineWidth=2; g.stroke(); } }
  else { g.beginPath(); g.moveTo(22,22); g.quadraticCurveTo(32,14,42,22); g.quadraticCurveTo(38,16,32,12); g.quadraticCurveTo(26,16,22,22); g.fillStyle='#a8834e'; g.fill(); g.stroke(); }
  g.strokeStyle='#7a3300'; g.lineWidth=3; g.beginPath(); g.moveTo(20,25); g.quadraticCurveTo(32,30,44,25); g.stroke(); return c; }
function chestCanvas(t,px,open){ if(t===5) return bagCanvas(px,open);
  const c=document.createElement('canvas'); c.width=c.height=px; const g=c.getContext('2d'); g.scale(px/64,px/64); g.lineJoin='round'; g.lineCap='round';
  const T=[{b:'#8a5a36',l:'#9c6a40',tr:'#4a4e58',lk:'#6d717b',in:'#ffe9b0'},{b:'#c07a12',l:'#ffcf45',tr:'#9a2a35',lk:'#ffe27a',in:'#fff3b0'},{b:'#2f7f9e',l:'#3d9cc0',tr:'#dfe8f0',lk:'#bfe9ff',in:'#c8fbff'},{b:'#5a2f8e',l:'#6d3aa8',tr:'#ffc23a',lk:'#ffd23f',in:'#ffe0ff'},{b:'#4f5664',l:'#636b7a',tr:'#2e333c',lk:'#8e9aa8',in:'#ffb46a'}][t];
  const st=(w)=>{ g.lineWidth=w||3; g.strokeStyle=OUT; g.stroke(); }; g.translate(2.6,5); g.scale(.92,.92);
  g.fillStyle='rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(32,55,24,5,0,0,TAU); g.fill();
  if(t===2||t===3){ const hg=g.createRadialGradient(32,32,4,32,32,32); hg.addColorStop(0,t===2?'rgba(120,240,255,.45)':'rgba(255,210,90,.4)'); hg.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=hg; g.beginPath(); g.arc(32,32,32,0,TAU); g.fill(); }
  // Korpus
  rr2(g,9,28,46,25,4); const gb=g.createLinearGradient(0,28,0,53); gb.addColorStop(0,T.l); gb.addColorStop(1,T.b); g.fillStyle=gb; g.fill(); st();
  g.save(); rr2(g,9,28,46,25,4); g.clip();
  if(t===0){ g.strokeStyle='rgba(40,20,10,.45)'; g.lineWidth=1.4; for(const y of [36,44]){ g.beginPath(); g.moveTo(9,y); g.lineTo(55,y); g.stroke(); } g.strokeStyle='rgba(255,220,170,.18)'; for(const [x,y] of [[16,32],[40,40],[24,48]]){ g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+6,y-1.5,x+12,y); g.stroke(); } }
  if(t===2){ g.fillStyle='rgba(255,255,255,.22)'; for(const x of [14,30,44]){ g.beginPath(); g.moveTo(x,28); g.lineTo(x+6,28); g.lineTo(x-4,53); g.lineTo(x-10,53); g.closePath(); g.fill(); } }
  if(t===4){ g.fillStyle='rgba(255,140,40,.35)'; g.fillRect(9,50,46,3); }
  if(t===1){ g.fillStyle='rgba(255,255,230,.55)'; for(const x of [16,38]){ g.beginPath(); g.moveTo(x,28); g.lineTo(x+5,28); g.lineTo(x-5,53); g.lineTo(x-10,53); g.closePath(); g.fill(); }
    g.strokeStyle='rgba(140,80,10,.55)'; g.lineWidth=1.1; for(const [x,y] of [[24,40],[40,40]]){ g.beginPath(); g.moveTo(x,y-5); g.lineTo(x+4,y); g.lineTo(x,y+5); g.lineTo(x-4,y); g.closePath(); g.stroke(); } }
  g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(9,46,46,7); g.restore();
  // Beschläge
  const band=(x,w)=>{ g.fillStyle=T.tr; g.fillRect(x,28,w,25); g.lineWidth=2; g.strokeStyle=OUT; g.strokeRect(x,28,w,25); g.fillStyle='rgba(255,255,255,.35)'; g.fillRect(x+1,29,1.4,23); };
  if(t===0){ band(15,4); band(45,4); g.fillStyle='#2a2e36'; for(const [x,y] of [[17,32],[17,48],[47,32],[47,48]]){ g.beginPath(); g.arc(x,y,1.2,0,TAU); g.fill(); } }
  if(t===1){ band(17,5); band(42,5); g.fillStyle='#ffe27a'; for(const x of [19.5,44.5]) for(const y of [33,41,49]){ g.beginPath(); g.arc(x,y,1.25,0,TAU); g.fill(); g.lineWidth=.8; g.strokeStyle=OUT; g.stroke(); }
    for(const [x,y,sx,sy] of [[9,53,1,-1],[55,53,-1,-1]]){ g.beginPath(); g.moveTo(x,y); g.lineTo(x+sx*8,y); g.lineTo(x,y+sy*8); g.closePath(); g.fillStyle='#a8640e'; g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke(); } }
  if(t===3){ for(const [x,y,sx,sy] of [[9,53,1,-1],[55,53,-1,-1]]){ g.beginPath(); g.moveTo(x,y); g.lineTo(x+sx*10,y); g.lineTo(x,y+sy*10); g.closePath(); g.fillStyle=T.tr; g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke(); } g.fillStyle=T.tr; g.fillRect(9,29,46,3.5); g.lineWidth=1.8; g.strokeStyle=OUT; g.strokeRect(9,29,46,3.5); }
  if(t===2){ band(13,4); band(47,4); }
  if(t===4){ band(13,6); band(45,6); g.fillStyle='#c9d1db'; for(const x of [16,48]) for(const y of [32,40,48]){ g.beginPath(); g.arc(x,y,1.3,0,TAU); g.fill(); } }
  if(t===3){ for(const [x,c2] of [[18,'#ff5a6a'],[46,'#5ab0ff']]){ gemArt(g,x,42,3.6,4.2,c2,false); } }
  if(open){ const ig=g.createRadialGradient(32,28,2,32,28,22); ig.addColorStop(0,'#fff'); ig.addColorStop(.4,T.in); ig.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=ig; g.beginPath(); g.ellipse(32,28,22,7,0,0,TAU); g.fill(); g.fillStyle=T.in; g.beginPath(); g.ellipse(32,28,20,4.6,0,0,TAU); g.fill();
    if(t===1){ for(const [x,y,r] of [[22,27,3.4],[30,25.5,3.6],[38,27,3.4],[44,26,2.8],[26,24,3],[35,23.5,3]]){ g.beginPath(); g.ellipse(x,y,r,r*.62,0,0,TAU); g.fillStyle='#ffd23f'; g.fill(); g.lineWidth=1.1; g.strokeStyle='#a8640e'; g.stroke(); g.fillStyle='rgba(255,255,255,.7)'; g.beginPath(); g.ellipse(x-r*.35,y-r*.2,r*.35,r*.18,0,0,TAU); g.fill(); } } }
  // Deckel
  g.save(); if(open){ g.translate(32,28); g.rotate(-.36); g.translate(-32,-28); g.translate(-2,-7); }
  const lid=()=>{ g.beginPath(); g.moveTo(9,28); g.lineTo(9,21); g.quadraticCurveTo(9,10,32,10); g.quadraticCurveTo(55,10,55,21); g.lineTo(55,28); g.closePath(); };
  lid(); const gl=g.createLinearGradient(0,10,0,28); gl.addColorStop(0,shade(T.l,.25)); gl.addColorStop(1,T.l); g.fillStyle=gl; g.fill(); st();
  g.save(); lid(); g.clip();
  if(t===0){ g.strokeStyle='rgba(40,20,10,.45)'; g.lineWidth=1.4; g.beginPath(); g.moveTo(9,19); g.quadraticCurveTo(32,13,55,19); g.stroke(); }
  if(t===2){ g.fillStyle='rgba(255,255,255,.25)'; g.beginPath(); g.moveTo(20,10); g.lineTo(26,10); g.lineTo(18,28); g.lineTo(12,28); g.closePath(); g.fill(); }
  g.fillStyle='rgba(255,255,255,.18)'; g.beginPath(); g.ellipse(24,15,10,2.4,-.15,0,TAU); g.fill(); g.restore();
  if(t===0){ for(const x of [15,45]){ g.fillStyle=T.tr; g.fillRect(x,11.5,4,16.5); g.lineWidth=2; g.strokeStyle=OUT; g.strokeRect(x,11.5,4,16.5); } }
  if(t===2){ for(const x of [13,47]){ g.fillStyle=T.tr; g.fillRect(x,12,4,16); g.lineWidth=2; g.strokeStyle=OUT; g.strokeRect(x,12,4,16); }
    for(const [x,h,a] of [[26,11,-.3],[33,15,0],[40,10,.35]]){ g.save(); g.translate(x,12); g.rotate(a); g.beginPath(); g.moveTo(-3.5,1); g.lineTo(-2.5,-h+3); g.lineTo(0,-h); g.lineTo(2.5,-h+3); g.lineTo(3.5,1); g.closePath(); g.fillStyle='#8ff4ff'; g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke(); g.fillStyle='rgba(255,255,255,.7)'; g.fillRect(-1.6,-h+4,1.2,h-5); g.restore(); } }
  if(t===1){ for(const x of [17,42]){ g.fillStyle=T.tr; g.fillRect(x,11.2,5,16.8); g.lineWidth=2; g.strokeStyle=OUT; g.strokeRect(x,11.2,5,16.8); g.fillStyle='rgba(255,255,255,.3)'; g.fillRect(x+1,12,1.3,15); }
    g.fillStyle='#ffe27a'; for(const x of [19.5,44.5]){ g.beginPath(); g.arc(x,19,1.25,0,TAU); g.fill(); g.lineWidth=.8; g.strokeStyle=OUT; g.stroke(); }
    g.fillStyle='#a8640e'; g.fillRect(9,25,46,3); g.lineWidth=1.6; g.strokeStyle=OUT; g.strokeRect(9,25,46,3);
    g.save(); g.translate(32,10.5); g.beginPath(); g.moveTo(0,-5.5); g.lineTo(3.2,0); g.lineTo(0,2.6); g.lineTo(-3.2,0); g.closePath(); g.fillStyle='#ffe27a'; g.fill(); g.lineWidth=1.8; g.strokeStyle=OUT; g.stroke(); g.restore(); }
  if(t===3){ g.fillStyle=T.tr; g.beginPath(); g.moveTo(9,26); g.lineTo(9,21); g.quadraticCurveTo(9,10,32,10); g.quadraticCurveTo(55,10,55,21); g.lineTo(55,26); g.lineTo(51,26); g.lineTo(51,21.5); g.quadraticCurveTo(51,14,32,14); g.quadraticCurveTo(13,14,13,21.5); g.lineTo(13,26); g.closePath(); g.fill(); g.lineWidth=1.8; g.strokeStyle=OUT; g.stroke(); }
  if(t===3){ const cy=10; g.beginPath(); g.moveTo(22,cy+1); g.lineTo(21,cy-8); g.lineTo(26.5,cy-3); g.lineTo(32,cy-11); g.lineTo(37.5,cy-3); g.lineTo(43,cy-8); g.lineTo(42,cy+1); g.closePath(); g.fillStyle='#ffd23f'; g.fill(); g.lineWidth=2.2; g.strokeStyle=OUT; g.stroke(); for(const [x,y,c2] of [[21,cy-8,'#ff5a6a'],[32,cy-11,'#7fe8ff'],[43,cy-8,'#7fe06a']]){ g.fillStyle=c2; g.beginPath(); g.arc(x,y,1.9,0,TAU); g.fill(); g.lineWidth=1.2; g.stroke(); } }
  if(t===4){ for(const x of [13,45]){ g.fillStyle=T.tr; g.fillRect(x,12,6,16); g.lineWidth=2; g.strokeStyle=OUT; g.strokeRect(x,12,6,16); }
    g.fillStyle='#2e333c'; g.beginPath(); g.moveTo(24,18); g.lineTo(40,18); g.lineTo(37,21); g.lineTo(35,21); g.lineTo(35,24); g.lineTo(38,26); g.lineTo(26,26); g.lineTo(29,24); g.lineTo(29,21); g.lineTo(26,21); g.closePath(); g.fill(); g.strokeStyle='#c9d1db'; g.lineWidth=1; g.stroke(); }
  g.restore();
  // Schloss
  if(!open){ if(t===0){ rr2(g,28,25,8,9,2); g.fillStyle=T.lk; g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke(); g.fillStyle=OUT; g.fillRect(31,28,2,3.6); }
    else if(t===4){ g.fillStyle=T.lk; g.beginPath(); g.arc(32,29,5,0,TAU); g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke(); g.fillStyle='#ffb46a'; g.beginPath(); g.arc(32,29,2,0,TAU); g.fill(); }
    else if(t===2){ gemArt(g,32,29,5,6,'#7fe8ff',true); }
    else { g.beginPath(); g.moveTo(32,22); g.quadraticCurveTo(39,23,39,29); g.quadraticCurveTo(39,35,32,37); g.quadraticCurveTo(25,35,25,29); g.quadraticCurveTo(25,23,32,22); g.fillStyle=T.lk; g.fill(); g.lineWidth=2.2; g.strokeStyle=OUT; g.stroke(); if(t===1){ gemArt(g,32,29.5,3.4,4,'#ff4a5e',false); } else { g.fillStyle=OUT; g.beginPath(); g.arc(32,28,1.8,0,TAU); g.fill(); g.fillRect(31.2,28,1.6,4.4); } g.fillStyle='rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(29.5,25.5,1.6,1,-.5,0,TAU); g.fill(); } }
  if(t===4&&!open){ g.fillStyle='rgba(255,150,60,.75)'; g.fillRect(12,27.5,40,1.4); }
  return c;
}

function drawPetShape(g,id,t){ g.lineJoin='round'; g.lineCap='round'; const O=OUT, st=(w)=>{ g.lineWidth=w; g.strokeStyle=O; g.stroke(); };
  const E=(x,y,rx,ry,f,w)=>{ g.beginPath(); g.ellipse(x,y,rx,ry,0,0,TAU); if(f){ g.fillStyle=f; g.fill(); } if(w) st(w); };
  const fl=Math.sin(t*12)*2;
  if(id==='owl'||id==='frost'){ const b=id==='owl'?'#9a6a3e':'#e8f2fb', w=id==='owl'?'#6e4a2c':'#9fd2f0';
    E(-9,2+fl*.3,5,8,w,2); E(9,2-fl*.3,5,8,w,2); E(0,0,10,11,b,2.5); g.beginPath(); g.moveTo(-8,-8); g.lineTo(-5,-15); g.lineTo(-2,-9); g.moveTo(8,-8); g.lineTo(5,-15); g.lineTo(2,-9); g.fillStyle=b; g.fill(); st(2);
    E(-4,-3,4,4,'#fff',1.5); E(4,-3,4,4,'#fff',1.5); E(-4,-3,2,2,id==='owl'?'#2a1f2e':'#3fa6d8',0); E(4,-3,2,2,id==='owl'?'#2a1f2e':'#3fa6d8',0); g.beginPath(); g.moveTo(-1.5,1); g.lineTo(1.5,1); g.lineTo(0,4); g.closePath(); g.fillStyle='#ffb020'; g.fill(); return; }
  if(id==='beetle'){ E(0,0,11,8,'#ffd23f',2.5); g.beginPath(); g.moveTo(-2,-14); g.lineTo(3,-6); g.lineTo(-2,-2); g.lineTo(-6,-7); g.closePath(); g.fillStyle='#62f0ff'; g.fill(); st(2); E(6,0,2.6,2.6,'#fff',1.5); E(6.5,0,1.2,1.2,O,0); return; }
  if(id==='wisp'){ for(const [c,s] of [['#ff6a2b',1],['#ffb13b',.72],['#ffe066',.45]]){ g.beginPath(); g.moveTo(-10*s,4); g.quadraticCurveTo(-9*s,-10*s+fl,0,-18*s+fl); g.quadraticCurveTo(9*s,-10*s+fl,10*s,4); g.quadraticCurveTo(0,12*s,-10*s,4); g.fillStyle=c; g.fill(); if(s===1) st(2.5); } E(-3,-1,1.8,2.4,O,0); E(3,-1,1.8,2.4,O,0); return; }
  if(id==='golem'){ g.beginPath(); g.roundRect?g.roundRect(-10,-10,20,20,6):g.rect(-10,-10,20,20); g.fillStyle='#a3b0be'; g.fill(); st(2.5); E(-13,2,4,5,'#8e9aa8',2); E(13,2,4,5,'#8e9aa8',2); g.fillStyle='#7fe8ff'; g.fillRect(-6,-4,4,3); g.fillRect(2,-4,4,3); g.strokeStyle='rgba(43,33,53,.4)'; g.lineWidth=1.5; g.beginPath(); g.moveTo(-4,4); g.lineTo(0,7); g.lineTo(4,3); g.stroke(); return; }
  if(id==='shroom'){ const b=Math.sin(t*6)*1; g.beginPath(); g.moveTo(-7,12); g.quadraticCurveTo(-8.5,1,-5,-2); g.lineTo(5,-2); g.quadraticCurveTo(8.5,1,7,12); g.closePath(); g.fillStyle='#fff0d8'; g.fill(); st(2.4);
    E(-2.8,4,1.5,2,O,0); E(2.8,4,1.5,2,O,0); E(-5,8,2,1.2,'rgba(255,140,140,.6)',0); E(5,8,2,1.2,'rgba(255,140,140,.6)',0);
    g.beginPath(); g.moveTo(-15,b); g.quadraticCurveTo(-14,-16+b,0,-16+b); g.quadraticCurveTo(14,-16+b,15,b); g.quadraticCurveTo(0,4.5+b,-15,b); g.closePath(); g.fillStyle='#8a5ad8'; g.fill(); st(2.6);
    for(const [x,y,r] of [[-7,-8,2.6],[3,-11,2.2],[9,-5,1.8],[-1,-4,1.6]]) E(x,y+b,r,r,'#e8dcff',0); return; }
  if(id==='fairy'){ g.globalAlpha=.3; E(0,-2,19,19,'#fff6b0',0); g.globalAlpha=1; for(const s of [-1,1]){ g.save(); g.rotate(s*(.45+Math.sin(t*16)*.25)); E(s*9,-7,6.5,10,'rgba(205,240,255,.9)',2); g.restore(); }
    E(0,3,6.5,8.5,'#ffe8a0',2.4); E(0,-8,6.5,6.5,'#fff4d0',2.4); E(-2.2,-8,1.2,1.7,O,0); E(2.2,-8,1.2,1.7,O,0); E(-4,-5.5,1.6,1,'rgba(255,140,140,.6)',0); E(4,-5.5,1.6,1,'rgba(255,140,140,.6)',0);
    g.fillStyle='#ffd23f'; g.beginPath(); for(let i=0;i<8;i++){ const a=i*Math.PI/4, rr=i%2?1.2:3.4; g.lineTo(Math.cos(a)*rr,-17+Math.sin(a)*rr); } g.closePath(); g.fill(); return; }
  if(id==='fawn'){ E(0,5,11,8.5,'#7a8ad8',2.5); for(const s of [-1,1]){ g.beginPath(); g.moveTo(s*3.5,-12); g.lineTo(s*7,-19); g.lineTo(s*10.5,-17.5); g.moveTo(s*6,-16.5); g.lineTo(s*3,-21); g.lineWidth=3.8; g.strokeStyle=O; g.stroke(); g.lineWidth=1.8; g.strokeStyle='#ffe9a8'; g.stroke(); }
    E(-9.5,-9,4.4,2,'#8a9ae8',2,-.5); E(9.5,-9,4.4,2,'#8a9ae8',2,.5); E(0,-6,8,7,'#8a9ae8',2.5); E(0,-2.5,3.6,2.6,'#c8d0ff',0); E(-3.2,-7,1.6,2,O,0); E(3.2,-7,1.6,2,O,0); E(0,-3.4,1.6,1.1,O,0);
    g.fillStyle='#fff6c8'; for(const [x,y] of [[-5,5],[4,8],[6.5,2],[-1.5,10]]){ g.beginPath(); for(let i=0;i<8;i++){ const a=i*Math.PI/4, rr=i%2?.9:2.3; g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } g.closePath(); g.fill(); } return; }
  if(id==='dragon'){ for(const s of [-1,1]){ g.beginPath(); g.moveTo(s*4,-2); g.quadraticCurveTo(s*18,-14+fl,s*16,2); g.quadraticCurveTo(s*10,0,s*4,4); g.closePath(); g.fillStyle='#ff9a6a'; g.fill(); st(2); }
    E(0,2,9,9,'#e0453b',2.5); E(0,-8,7,6,'#e0453b',2.5); g.fillStyle='#ffe3a3'; for(const s of [-1,1]){ g.beginPath(); g.moveTo(s*3,-13); g.lineTo(s*6,-19); g.lineTo(s*6,-12); g.closePath(); g.fill(); st(1.6); } E(-2.5,-9,1.6,2,'#ffe066',0); E(2.5,-9,1.6,2,'#ffe066',0); E(0,5,5,4,'#ffd0a0',0); return; }
}
function petCanvas(id,px){ const c=document.createElement('canvas'); c.width=c.height=px; const g=c.getContext('2d'); g.scale(px/64,px/64); const r=PETR[petD(id).r];
  const gr=g.createLinearGradient(0,0,0,64); gr.addColorStop(0,RAR[r].c); gr.addColorStop(1,'#1d252c'); g.fillStyle=gr; g.fillRect(0,0,64,64); g.translate(32,36); g.scale(1.55,1.55); drawPetShape(g,id,.3); return c; }
function eggCanvas(px,col){ const c=document.createElement('canvas'); c.width=c.height=px; const g=c.getContext('2d'); g.scale(px/64,px/64); g.lineJoin='round';
  g.fillStyle='rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(32,56,16,4,0,0,TAU); g.fill();
  g.beginPath(); g.ellipse(32,34,17,22,0,0,TAU); const gr=g.createLinearGradient(16,12,48,56); gr.addColorStop(0,'#fff8e6'); gr.addColorStop(1,col||'#c98cff'); g.fillStyle=gr; g.fill(); g.lineWidth=3; g.strokeStyle=OUT; g.stroke();
  g.fillStyle='rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(25,24,4,7,-.3,0,TAU); g.fill(); g.fillStyle=col||'#c98cff'; for(const [x,y,r] of [[38,30,3.5],[28,42,3],[40,44,2.5]]){ g.beginPath(); g.arc(x,y,r,0,TAU); g.fill(); } return c; }
function gemTag(n){ const s=document.createElement('span'); s.className='gtag'; s.innerHTML='<i class="gem"></i>'; s.append(document.createTextNode(String(n))); return s; }
function statRows(M){ const r=[]; for(const k of ['atk','hp','crit','as','critDmg','move','greed']) if(M[k]) r.push([STN[k],fmtS(k,M[k]).split(' ')[0]]);
  if(M.dodge) r.push(['Ausweichen',pc(M.dodge)]); if(M.shield) r.push(['Runenschild',M.shield+' pro Raum']); if(M.thorns) r.push(['Dornen',pc(M.thorns)]); if(M.bossDmg) r.push(['vs. Elite/Boss','+'+pc(M.bossDmg)]); if(M.hpP) r.push(['Leben (Talent)','+'+pc(M.hpP)]);
  if(M.projRed) r.push(['Geschossschutz',pc(M.projRed)]); if(M.roomHeal) r.push(['Heilung/Raum',pc(M.roomHeal)]); if(M.critN) r.push(['Garantierter Krit','jeder '+M.critN+'.']); if(M.pierce) r.push(['Durchschuss','+'+M.pierce]);
  if(M.bleed) r.push(['Blutung',pc(M.bleed)+'/s']); if(M.storm) r.push(['Kettenblitz',pc(M.storm)]); for(const q of (M.sets||[])) r.push(['Set '+q[0],q[1]]); if(M.start.length) r.push(['Startfähigkeit',M.start.map(x=>({fire:'Feuer',ice:'Frost',bolt:'Blitz'})[x]).join(', ')]); return r; }
function fillStats(el,rows){ el.innerHTML=''; if(!rows.length){ const x=document.createElement('span'); x.textContent='Noch keine Boni'; el.append(x,document.createElement('span')); return; } for(const [a,b] of rows){ const x=document.createElement('span'); x.textContent=a; const y=document.createElement('span'); y.textContent=b; el.append(x,y); } }
/* Zeichnen außerhalb des Spielfelds */
function withCtx(c,fn){ const old=cx; cx=c.getContext('2d'); try{ fn(); } finally { cx=old; } }
function oddsHTML(od,cs){ return '<span class="obar">'+od.map((o,i)=>o?'<i style="flex:'+Math.max(o,4)+';background:'+cs[i]+'"></i>':'').join('')+'</span><span class="oleg">'+od.map((o,i)=>o?'<u><i style="background:'+cs[i]+'"></i>'+String(o).replace('.',',')+'</u>':'').join('')+'<u>%</u></span>'; }
function heroCanvas(w,h,sc,ch){ charOv=ch||null; try{ return heroCanvas0(w,h,sc); } finally { charOv=null; } }
function heroCanvas0(w,h,sc){
  const c=document.createElement('canvas'); c.width=w; c.height=h; P.gear=gearLook();
  const sv=Object.assign({},P);
  Object.assign(P,{x:0,y:0,inv:0,moving:false,dead:false,sq:0,recoil:0,target:null,aim:.5,look:.25,charge:0,walkT:0,shield:0});
  withCtx(c,()=>{ cx.setTransform(sc,0,0,sc,w/2,h*.62); shadow(0,12,15,.35); drawPlayer(true); });
  Object.assign(P,sv); return c;
}
