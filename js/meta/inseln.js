'use strict';
// Kapitel-Inseln (ISL, islandCanvas, Insel-Effekte) + Installations-Tipp; Inseln K11/K12/K16
const ISL=[
 {top:'#8fd060',tex:'#6fb24c',rim:'#4e9a47',cl:'#7a5236',cd:'#4f321f',st:'#8f6544',gl:'rgba(190,255,150,.38)'},
 {top:'#f2d99a',tex:'#d8b46a',rim:'#c0844a',cl:'#b5743f',cd:'#7e4c27',st:'#cf9459',gl:'rgba(255,214,120,.45)'},
 {top:'#f2f7fc',tex:'#c9d8e6',rim:'#7d95b2',cl:'#5f7590',cd:'#3d4d63',st:'#8299b5',gl:'rgba(160,225,255,.45)'},
 {top:'#5c4a47',tex:'#433534',rim:'#2e2221',cl:'#3d2d2b',cd:'#1f1515',st:'#54403c',gl:'rgba(255,110,50,.5)'},
 {top:'#9298ad',tex:'#6f7592',rim:'#41445b',cl:'#4c506a',cd:'#2c2f44',st:'#626886',gl:'rgba(170,160,255,.45)'},
 {top:'#71896a',tex:'#526b4b',rim:'#35442f',cl:'#404c3b',cd:'#232b20',st:'#58664f',gl:'rgba(170,255,210,.32)'},
 {top:'#5c8a8c',tex:'#45706f',rim:'#2d4a54',cl:'#3a4660',cd:'#1b2236',st:'#4d5a7a',gl:'rgba(205,150,255,.48)'},
 {top:'#8fb86a',tex:'#6f9a4f',rim:'#4a6a36',cl:'#8a7a56',cd:'#4a3f2a',st:'#a8946a',gl:'rgba(255,215,110,.45)'},
 {top:'#5e5a8e',tex:'#4c4878',rim:'#33305a',cl:'#5a4a5e',cd:'#2a2032',st:'#6a5a70',gl:'rgba(185,168,255,.45)'},
 {top:'#6e7080',tex:'#55576a',rim:'#3a3c4c',cl:'#4a4c5c',cd:'#24252f',st:'#5e6070',gl:'rgba(255,150,90,.38)'},
 {top:'#6a5a7c',tex:'#54466a',rim:'#3a2e4a',cl:'#4a3a5a',cd:'#221a30',st:'#5a4a6a',gl:'rgba(190,150,255,.48)',k:'lib'},
 {top:'#a2d68c',tex:'#7ab866',rim:'#5a8a4a',cl:'#8a6a4a',cd:'#4a3424',st:'#9a7a5a',gl:'rgba(255,245,210,.55)',k:'sky'}];
function islandCanvas(w,h,ci,noHero){
  const c=document.createElement('canvas'); c.width=w; c.height=h; const k=w/320, g=c.getContext('2d'), L=ISL[ci]||ISL[0], rnd=mulberry(77+ci*13);
  g.setTransform(k,0,0,k,0,0); g.lineJoin='round'; g.lineCap='round';
  const O=OUT, P_=(pts)=>{ g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); };
  const fillS=(f,lw)=>{ g.fillStyle=f; g.fill(); if(lw!==0){ g.lineWidth=lw||3; g.strokeStyle=O; g.stroke(); } };
  const el=(x,y,rx,ry,f,lw,rot)=>{ g.beginPath(); g.ellipse(x,y,rx,ry,rot||0,0,TAU); fillS(f,lw); };
  const ci_=(x,y,r,f,lw)=>{ g.beginPath(); g.arc(x,y,r,0,TAU); fillS(f,lw); };
  // ---- Hintergrund-Glühen
  if(!noHero){ const gr=g.createRadialGradient(160,104,10,160,104,175); gr.addColorStop(0,L.gl); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.fillRect(0,0,320,220); }
  if(ci===1&&!noHero){ const gr=g.createRadialGradient(250,40,4,250,40,46); gr.addColorStop(0,'rgba(255,245,200,.95)'); gr.addColorStop(.45,'rgba(255,200,110,.55)'); gr.addColorStop(1,'rgba(255,170,80,0)'); g.fillStyle=gr; g.fillRect(190,0,130,100); }
  if(ci===8&&!noHero){ const gr=g.createRadialGradient(256,32,2,256,32,44); gr.addColorStop(0,'rgba(240,236,255,.95)'); gr.addColorStop(.35,'rgba(190,170,255,.42)'); gr.addColorStop(1,'rgba(190,170,255,0)'); g.fillStyle=gr; g.fillRect(200,0,120,90); ci_(256,32,11,'#f2eeff',0); g.fillStyle='rgba(170,160,210,.5)'; for(const [x,y,r] of [[252,29,2.6],[260,36,1.8],[259,27,1.3]]){ g.beginPath(); g.arc(x,y,r,0,TAU); g.fill(); } }
  if(ci===5&&!noHero){ const gr=g.createRadialGradient(70,34,2,70,34,34); gr.addColorStop(0,'rgba(235,255,240,.9)'); gr.addColorStop(.35,'rgba(200,240,220,.4)'); gr.addColorStop(1,'rgba(200,240,220,0)'); g.fillStyle=gr; g.fillRect(20,0,110,80); ci_(70,34,9,'#e8fff0',0); }
  // ---- kleine Schwebe-Inseln
  const islet=(x,y,s,deco)=>{ g.save(); g.translate(x,y); g.scale(s,s); P_([[-22,0],[-14,14],[-4,26],[4,20],[12,12],[22,0]]); const gr=g.createLinearGradient(0,0,0,26); gr.addColorStop(0,L.cl); gr.addColorStop(1,L.cd); fillS(gr,3); el(0,0,23,8,L.rim,3); el(0,-2,21,6.5,L.top,0); if(deco) deco(); g.restore(); };
  // ---- Unterseite (Felsen)
  const bot=[]; for(let i=0;i<=22;i++){ const t=i/22, x=26+t*268, d=Math.sin(t*Math.PI); let y=104+d*(78+rnd()*14)+(rnd()-.5)*8; if(i%5===2) y+=10+rnd()*10; bot.push([x,y]); }
  bot[11]=[bot[11][0],bot[11][1]+18];
  g.beginPath(); g.moveTo(26,104); for(const p of bot) g.lineTo(p[0],p[1]); g.lineTo(294,104); g.closePath();
  { const gr=g.createLinearGradient(0,100,0,205); gr.addColorStop(0,L.cl); gr.addColorStop(1,L.cd); g.fillStyle=gr; g.fill(); }
  g.save(); g.clip(); g.strokeStyle=L.st; g.lineWidth=3; for(const y of [124,142,160,178]){ g.beginPath(); g.moveTo(20,y+rnd()*4); for(let x=40;x<=300;x+=20) g.lineTo(x,y+(rnd()-.5)*7); g.stroke(); }
  g.fillStyle='rgba(255,255,255,.08)'; for(let i=0;i<9;i++){ const x=50+rnd()*220, y=118+rnd()*50; P_([[x,y],[x+12,y-3],[x+16,y+6],[x+4,y+9]]); g.fill(); }
  g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(160,100,140,110); g.restore();
  g.beginPath(); g.moveTo(26,104); for(const p of bot) g.lineTo(p[0],p[1]); g.lineTo(294,104); g.lineWidth=4; g.strokeStyle=O; g.stroke();
  const hl0=(x,y,r,c)=>{ const gr=g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,c); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.fillRect(x-r,y-r,2*r,2*r); };
  // Hängendes je Kapitel
  const hang=(x,y,len,f,wd)=>{ P_([[x-wd,y-2],[x+wd,y-2],[x,y+len]]); fillS(f,2.5); };
  for(let i=2;i<bot.length-2;i+=2){ const [x,y]=bot[i];
    if(ci===0){ g.strokeStyle=O; g.lineWidth=4; g.beginPath(); g.moveTo(x,y-4); g.quadraticCurveTo(x+6,y+10,x+2,y+18+rnd()*10); g.stroke(); g.strokeStyle='#8a6a48'; g.lineWidth=2; g.stroke(); if(rnd()<.5){ g.strokeStyle='#5fae4f'; g.lineWidth=3; g.beginPath(); g.moveTo(x+4,y-2); g.lineTo(x+5,y+12); g.stroke(); } }
    else if(ci===2) hang(x,y,10+rnd()*16,'#dff3ff',4);
    else if(ci===3) hang(x,y,8+rnd()*12,'#2a1e1e',5);
    else if(ci===4){ hang(x,y,8+rnd()*12,L.cd,5); if(rnd()<.4) ci_(x+rnd()*6,y+18,3,'#b48cff',2); }
    else if(ci===5){ g.strokeStyle=O; g.lineWidth=4; g.beginPath(); g.moveTo(x,y-4); g.quadraticCurveTo(x-6,y+12,x+1,y+20+rnd()*12); g.stroke(); g.strokeStyle='#5d7a52'; g.lineWidth=2; g.stroke(); }
    else if(ci===6){ hang(x,y,10+rnd()*14,rnd()<.5?'#c39cff':'#8ff4ff',4); }
    else if(ci===7){ g.strokeStyle=O; g.lineWidth=4; g.beginPath(); g.moveTo(x,y-4); g.quadraticCurveTo(x+7,y+14,x+1,y+24+rnd()*16); g.stroke(); g.strokeStyle='#3f8a3e'; g.lineWidth=2.2; g.stroke(); if(rnd()<.6){ g.fillStyle='#5fae4f'; g.beginPath(); g.ellipse(x+4,y+12,4,2.2,.7,0,TAU); g.fill(); } }
    else if(ci===9){ hang(x,y,8+rnd()*12,L.cd,5); if(rnd()<.3){ g.strokeStyle='#8a8e9c'; g.lineWidth=2; for(let q=0;q<4;q++){ g.beginPath(); g.ellipse(x+3,y+4+q*5,2,3,0,0,TAU); g.stroke(); } } }
    else if(L.k==='lib'){ hang(x,y,8+rnd()*12,L.cd,5); if(rnd()<.3){ g.strokeStyle=O; g.lineWidth=1.6; g.beginPath(); g.moveTo(x+3,y); g.lineTo(x+3,y+14); g.stroke(); hl0(x+3,y+18,7,'rgba(200,160,255,.6)'); ci_(x+3,y+18,3,'#e0c8ff',1.4); } }
    else if(L.k==='sky'){ g.strokeStyle=O; g.lineWidth=4; g.beginPath(); g.moveTo(x,y-4); g.quadraticCurveTo(x-5,y+10,x+2,y+16+rnd()*10); g.stroke(); g.strokeStyle='#8a6a4a'; g.lineWidth=2; g.stroke(); if(rnd()<.4){ g.fillStyle='rgba(255,255,255,.85)'; g.beginPath(); g.ellipse(x+6,y+20,10,4,0,0,TAU); g.fill(); } }
    else if(ci===1){ hang(x,y,6+rnd()*8,L.cd,5); } }
  if(ci===3){ for(const [x,y] of [[bot[9][0],bot[9][1]],[bot[15][0],bot[15][1]]]){ g.fillStyle='rgba(255,120,40,.9)'; g.beginPath(); g.ellipse(x,y+8,3,6,0,0,TAU); g.fill(); } }
  // Inseln am Rand
  if(ci===0){ islet(30,58,.9,()=>{ ci_(-6,-14,8,'#3f8a3e',2.5); ci_(5,-10,6,'#4fa24a',2.5); }); islet(292,150,.75,()=>{ ci_(0,-8,5,'#e04a3d',2); }); }
  if(ci===1){ islet(32,64,.85,()=>{ g.fillStyle='#d8b46a'; g.strokeStyle=O; g.lineWidth=2.5; g.fillRect(-4,-16,8,14); g.strokeRect(-4,-16,8,14); }); islet(290,152,.7); }
  if(ci===2){ islet(34,60,.85,()=>{ P_([[-10,-2],[0,-20],[10,-2]]); fillS('#dff3ff',2.5); }); islet(288,150,.72); }
  if(ci===3){ islet(36,62,.85,()=>{ P_([[-8,-2],[-2,-18],[6,-2]]); fillS('#1e1515',2.5); }); islet(288,154,.7); }
  if(ci===4){ islet(30,52,.8,()=>{ P_([[-6,-2],[0,-24],[6,-2]]); fillS('#6f7592',2.5); }); islet(294,140,.7); islet(46,152,.55); }
  if(ci===6){ islet(32,58,.85,()=>{ P_([[-7,-2],[-3,-22],[1,-26],[5,-20],[7,-2]]); fillS('#d9a8ff',2.5); }); islet(290,150,.72,()=>{ P_([[-4,-2],[0,-12],[4,-2]]); fillS('#8ff4ff',2); }); }
  if(ci===7){ islet(34,60,.85,()=>{ g.fillStyle='#d8c89c'; g.strokeStyle=O; g.lineWidth=2.5; g.fillRect(-5,-20,10,18); g.strokeRect(-5,-20,10,18); g.fillStyle='#d9a441'; g.fillRect(-5,-10,10,2.5); }); islet(288,150,.72,()=>{ ci_(-4,-8,6,'#3f8a3e',2); ci_(4,-6,5,'#5fae4f',2); }); }
  if(ci===9){ islet(34,58,.85,()=>{ g.fillStyle='#6e7080'; g.strokeStyle=O; g.lineWidth=2.5; g.fillRect(-6,-26,12,24); g.strokeRect(-6,-26,12,24); P_([[-9,-26],[0,-38],[9,-26]]); fillS('#5a2a3a',2.5); }); islet(288,150,.72,()=>{ g.fillStyle='#8a8c9a'; g.strokeStyle=O; g.lineWidth=2; g.fillRect(-4,-10,8,8); g.strokeRect(-4,-10,8,8); }); }
  if(ci===5){ islet(290,58,.8,()=>{ g.strokeStyle=O; g.lineWidth=3; g.beginPath(); g.moveTo(0,-2); g.lineTo(-3,-18); g.lineTo(-9,-24); g.moveTo(-3,-14); g.lineTo(4,-20); g.stroke(); }); islet(34,150,.7); }
  if(L.k==='lib'){ islet(34,58,.85,()=>{ for(let k=0;k<3;k++){ g.fillStyle=['#7a3a3a','#3a4a7a','#3a6a4a'][k]; g.strokeStyle=O; g.lineWidth=2; g.fillRect(-9+k,-8-k*5,18-k*2,5); g.strokeRect(-9+k,-8-k*5,18-k*2,5); } }); islet(288,150,.72,()=>{ g.fillStyle='#efe6d0'; g.strokeStyle=O; g.lineWidth=2; g.fillRect(-2,-12,4,10); g.strokeRect(-2,-12,4,10); hl0(0,-15,7,'rgba(255,210,120,.7)'); ci_(0,-15,2.5,'#ffcf5a',0); }); }
  if(L.k==='sky'){ islet(36,60,.85,()=>{ g.fillStyle='#ecebf4'; g.strokeStyle=O; g.lineWidth=2.4; g.fillRect(-4,-22,8,20); g.strokeRect(-4,-22,8,20); g.fillRect(-7,-25,14,4); g.strokeRect(-7,-25,14,4); }); islet(286,148,.7,()=>{ ci_(-3,-8,6,'#5fae4f',2); ci_(4,-6,5,'#7ac86a',2); }); islet(58,160,.5); islet(262,52,.5); }
  // ---- Oberfläche
  el(160,104,135,50,L.rim,4); el(160,98,131,45,L.top,0);
  { const gr=g.createLinearGradient(0,54,0,142); gr.addColorStop(0,'rgba(255,255,255,.16)'); gr.addColorStop(1,'rgba(0,0,0,.08)'); g.save(); g.beginPath(); g.ellipse(160,98,131,45,0,0,TAU); g.clip(); g.fillStyle=gr; g.fillRect(20,50,280,100);
    g.strokeStyle=L.tex; g.lineWidth=2;
    for(let i=0;i<34;i++){ const a=rnd()*TAU, r=Math.sqrt(rnd()), x=160+Math.cos(a)*r*120, y=98+Math.sin(a)*r*40;
      if(ci===0||ci===5){ g.beginPath(); g.moveTo(x-3,y); g.lineTo(x-4,y-5); g.moveTo(x,y); g.lineTo(x,y-7); g.moveTo(x+3,y); g.lineTo(x+4,y-5); g.stroke(); }
      else if(ci===1){ g.beginPath(); g.moveTo(x-10,y); g.quadraticCurveTo(x,y-4,x+10,y); g.stroke(); }
      else if(ci===2){ g.fillStyle='#fff'; g.beginPath(); g.arc(x,y,1.5,0,TAU); g.fill(); }
      else if(ci===3){ g.beginPath(); g.moveTo(x-6,y); g.lineTo(x-1,y-2); g.lineTo(x+5,y+1); g.stroke(); }
      else if(ci===7){ g.strokeStyle='rgba(90,75,40,.35)'; g.lineWidth=1.4; g.strokeRect(x-6,y-3,12,6); }
      else if(ci===9){ g.strokeStyle='rgba(20,20,30,.35)'; g.lineWidth=1.4; g.strokeRect(x-7,y-3,14,6); }
      else if(L.k==='lib'){ g.strokeStyle='rgba(30,20,40,.3)'; g.lineWidth=1.3; g.beginPath(); g.moveTo(x-8,y); g.lineTo(x+8,y); g.moveTo(x-4,y-3); g.lineTo(x-4,y+3); g.stroke(); }
      else if(L.k==='sky'){ g.beginPath(); g.moveTo(x-3,y); g.lineTo(x-4,y-5); g.moveTo(x,y); g.lineTo(x,y-7); g.moveTo(x+3,y); g.lineTo(x+4,y-5); g.stroke(); }
      else if(ci===6){ g.fillStyle=rnd()<.5?'rgba(226,178,255,.8)':'rgba(143,244,255,.8)'; g.beginPath(); g.moveTo(x,y-3); g.lineTo(x+2,y); g.lineTo(x,y+2); g.lineTo(x-2,y); g.closePath(); g.fill(); }
      else { g.beginPath(); g.moveTo(x-6,y-2); g.lineTo(x+6,y+2); g.stroke(); } }
    if(ci===3){ g.strokeStyle='#ff7a2b'; g.lineWidth=2.5; g.shadowColor='#ff5a1a'; g.shadowBlur=6; for(const pts of [[[60,96],[80,104],[96,100],[112,110]],[[196,118],[214,112],[230,120]],[[90,126],[104,122]]]){ g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.stroke(); } g.shadowBlur=0; }
    if(ci===4){ g.strokeStyle='rgba(40,40,60,.35)'; g.lineWidth=1.5; for(let x=50;x<280;x+=26){ g.beginPath(); g.moveTo(x,64); g.lineTo(x-10,136); g.stroke(); } }
    g.restore(); }
  // ---- Requisiten
  const sh=(x,y,rx)=>el(x+3,y+2,rx,rx*.32,'rgba(0,0,0,.22)',0);
  const tree=(x,y,s,col)=>{ sh(x,y,16*s); g.fillStyle='#6b4a2e'; g.fillRect(x-3*s,y-14*s,6*s,16*s); g.lineWidth=2.5; g.strokeStyle=O; g.strokeRect(x-3*s,y-14*s,6*s,16*s);
    const cs=[[0,-30,16],[-11,-22,12],[11,-22,12]]; g.lineWidth=6; for(const q of cs){ g.beginPath(); g.arc(x+q[0]*s,y+q[1]*s,q[2]*s,0,TAU); g.stroke(); } g.fillStyle=col||'#3f8a3e'; for(const q of cs){ g.beginPath(); g.arc(x+q[0]*s,y+q[1]*s,q[2]*s,0,TAU); g.fill(); }
    g.fillStyle='rgba(255,255,255,.18)'; g.beginPath(); g.arc(x-5*s,y-36*s,5*s,0,TAU); g.fill(); };
  const bigTree=(x,y,s)=>{ sh(x,y,30*s); g.fillStyle='#6b4a2e'; g.strokeStyle=O; g.lineWidth=3;
    P_([[x-9*s,y+2],[x-14*s,y+4],[x-6*s,y-6*s],[x-5*s,y-34*s],[x+5*s,y-34*s],[x+6*s,y-6*s],[x+15*s,y+4],[x+9*s,y+2]]); fillS('#6b4a2e',3);
    g.strokeStyle='rgba(0,0,0,.25)'; g.lineWidth=2; g.beginPath(); g.moveTo(x-1*s,y-30*s); g.lineTo(x-2*s,y-4*s); g.stroke();
    const cs=[[0,-58,22],[-20,-46,17],[20,-46,17],[-10,-66,15],[12,-68,14],[0,-40,16]]; g.lineWidth=7; g.strokeStyle=O; for(const q of cs){ g.beginPath(); g.arc(x+q[0]*s,y+q[1]*s,q[2]*s,0,TAU); g.stroke(); }
    for(const [col,dx,dy] of [['#3d8a3c',0,0],['#58b04f',-3,-4]]){ g.fillStyle=col; for(const q of cs){ g.beginPath(); g.arc(x+(q[0]+dx)*s,y+(q[1]+dy)*s,q[2]*s*(col==='#58b04f'?.72:1),0,TAU); g.fill(); } }
    g.fillStyle='#fff4a8'; for(let i=0;i<7;i++){ g.beginPath(); g.arc(x+(rnd()-.5)*44*s,y+(-46-rnd()*26)*s,1.6*s,0,TAU); g.fill(); } };
  const shroom=(x,y,s)=>{ g.fillStyle='#f4ead8'; g.strokeStyle=O; g.lineWidth=2; g.fillRect(x-2.5*s,y-8*s,5*s,9*s); g.strokeRect(x-2.5*s,y-8*s,5*s,9*s); g.beginPath(); g.ellipse(x,y-9*s,9*s,6*s,0,Math.PI,0); g.closePath(); fillS('#e04a3d',2.5); g.fillStyle='#fff'; for(const d of [-4,2,5]){ g.beginPath(); g.arc(x+d*s,y-11*s+(d>3?2:0),1.4*s,0,TAU); g.fill(); } };
  const cactus=(x,y,s)=>{ sh(x,y,12*s); g.fillStyle='#5fa35a'; g.strokeStyle=O; g.lineWidth=3; rrect(g,x-6*s,y-36*s,12*s,38*s,6*s); g.fill(); g.stroke(); rrect(g,x-16*s,y-26*s,8*s,16*s,4*s); g.fill(); g.stroke(); rrect(g,x+8*s,y-30*s,8*s,14*s,4*s); g.fill(); g.stroke(); ci_(x,y-37*s,3.6*s,'#ff7aa8',2); };
  const pine=(x,y,s)=>{ sh(x,y,14*s); g.fillStyle='#5a4030'; g.fillRect(x-3*s,y-8*s,6*s,10*s);
    for(const [yy,ww] of [[-8,16],[-20,13],[-31,9]]){ P_([[x-ww*s,y+yy*s],[x,y+(yy-16)*s],[x+ww*s,y+yy*s]]); fillS('#3d6b62',2.5); P_([[x-ww*s*.55,y+(yy-7)*s],[x,y+(yy-16)*s],[x+ww*s*.55,y+(yy-7)*s]]); fillS('#fff',0); } };
  const obsid=(x,y,s)=>{ sh(x,y,10*s); P_([[x-8*s,y],[x-4*s,y-26*s],[x+2*s,y-34*s],[x+7*s,y-14*s],[x+9*s,y]]); fillS('#241a20',2.5); g.strokeStyle='rgba(255,110,60,.75)'; g.lineWidth=1.6; g.beginPath(); g.moveTo(x-3*s,y-4*s); g.lineTo(x+1*s,y-30*s); g.stroke(); };
  const spire=(x,y,s,h)=>{ sh(x,y,16*s); P_([[x-14*s,y],[x-9*s,y-h*.45*s],[x-6*s,y-h*.7*s],[x-1*s,y-h*s],[x+4*s,y-h*.78*s],[x+7*s,y-h*.4*s],[x+14*s,y]]); const gr=g.createLinearGradient(x-14*s,0,x+14*s,0); gr.addColorStop(0,'#7a80a0'); gr.addColorStop(1,'#4a4e6a'); fillS(gr,3);
    g.strokeStyle='rgba(30,30,50,.4)'; g.lineWidth=1.6; for(let q=1;q<5;q++){ g.beginPath(); g.moveTo(x-10*s+q,y-h*s*q/6); g.lineTo(x+8*s-q,y-h*s*q/6+3); g.stroke(); } };
  const deadTree=(x,y,s)=>{ sh(x,y,14*s); for(const [w,col] of [[9*s,O],[5*s,'#5a4a3a']]){ g.strokeStyle=col; g.lineWidth=w; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x-4*s,y-20*s,x+2*s,y-34*s); g.moveTo(x-1*s,y-16*s); g.quadraticCurveTo(x-12*s,y-22*s,x-16*s,y-30*s); g.moveTo(x+1*s,y-24*s); g.quadraticCurveTo(x+12*s,y-28*s,x+14*s,y-40*s); g.moveTo(x+2*s,y-34*s); g.lineTo(x-4*s,y-44*s); g.stroke(); } };
  const pillar=(x,y,s,br,col)=>{ sh(x,y,11*s); const hh=br?20:42; g.fillStyle=col||'#d6b37a'; g.strokeStyle=O; g.lineWidth=2.5; g.fillRect(x-7*s,y-hh*s,14*s,hh*s); g.strokeRect(x-7*s,y-hh*s,14*s,hh*s); g.fillRect(x-9*s,y-hh*s-4*s,18*s,5*s); g.strokeRect(x-9*s,y-hh*s-4*s,18*s,5*s); g.strokeStyle='rgba(0,0,0,.2)'; g.lineWidth=1.5; for(const d of [-3,1,5]){ g.beginPath(); g.moveTo(x+d*s,y-(hh-3)*s); g.lineTo(x+d*s,y-2); g.stroke(); } };
  const crystal=(x,y,s,col)=>{ for(const [dx,hh,a] of [[-5,16,-.25],[0,26,0],[6,14,.3]]){ g.save(); g.translate(x+dx*s,y); g.rotate(a); P_([[-4*s,0],[-3*s,-hh*s+4*s],[0,-hh*s],[3*s,-hh*s+4*s],[4*s,0]]); fillS(col,2.2); g.fillStyle='rgba(255,255,255,.5)'; g.fillRect(-2*s,-hh*s+5*s,1.5*s,hh*s*.6); g.restore(); } };
  if(ci===0){
    bigTree(96,90,1.3); tree(252,84,.95); tree(280,104,.7,'#4a9a45'); tree(44,110,.65,'#4a9a45');
    // Bach + Wasserfall
    g.strokeStyle=O; g.lineWidth=13; g.beginPath(); g.moveTo(226,80); g.quadraticCurveTo(232,104,256,112); g.quadraticCurveTo(268,118,270,132); g.stroke(); g.strokeStyle='#5fc4f0'; g.lineWidth=8; g.stroke(); g.strokeStyle='rgba(255,255,255,.6)'; g.lineWidth=2; g.beginPath(); g.moveTo(230,90); g.quadraticCurveTo(236,104,252,110); g.stroke();
    g.fillStyle=O; g.fillRect(262,130,17,62); const wf=g.createLinearGradient(0,130,0,192); wf.addColorStop(0,'#7fd6ff'); wf.addColorStop(1,'rgba(127,214,255,.25)'); g.fillStyle=wf; g.fillRect(264,130,13,62);
    shroom(214,122,1.1); shroom(226,128,.75); shroom(66,124,.8);
    for(let i=0;i<14;i++){ const x=60+rnd()*200, y=78+rnd()*52; if(Math.abs(x-160)<30&&y>84) continue; ci_(x,y,1.8,['#ffd23f','#ff9ad5','#fff','#b48cff'][i%4],0); }
    g.fillStyle='#8a8f86'; P_([[180,120],[186,112],[196,114],[198,122]]); fillS('#8a8f86',2); g.fillStyle='#5fae4f'; g.beginPath(); g.ellipse(189,113,6,2.5,0,0,TAU); g.fill();
  }
  if(ci===1){
    // Tempel
    { const x=236,y=86; sh(x,y,40); for(let q=0;q<4;q++){ const ww=38-q*8, hh=10; g.fillStyle=q%2?'#e0be80':'#d4ac68'; g.strokeStyle=O; g.lineWidth=2.5; g.fillRect(x-ww,y-(q+1)*hh,ww*2,hh); g.strokeRect(x-ww,y-(q+1)*hh,ww*2,hh); }
      g.fillStyle='#3a2416'; rrect(g,x-6,y-16,12,16,5); g.fill(); g.lineWidth=2.5; g.strokeStyle=O; g.stroke(); ci_(x,y-46,4,'#ffd23f',2); }
    pillar(70,94,1); pillar(92,100,.85,true); pillar(272,112,.7,true);
    cactus(56,118,.9); cactus(214,126,.7);
    // Oase
    el(110,126,24,8,'#3cb8c8',2.5); g.strokeStyle='rgba(255,255,255,.6)'; g.lineWidth=1.5; g.beginPath(); g.moveTo(98,125); g.lineTo(108,125); g.stroke();
    { const x=124,y=124; g.strokeStyle=O; g.lineWidth=5; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+4,y-16,x+1,y-30); g.stroke(); g.strokeStyle='#8a6a48'; g.lineWidth=3; g.stroke();
      for(const a of [-2.6,-1.9,-1.2,-.5,.2]){ g.save(); g.translate(x+1,y-30); g.rotate(a); el(10,0,11,3.4,'#4fa24a',2); g.restore(); } }
    // Sandfall links
    { const sf=g.createLinearGradient(0,116,0,182); sf.addColorStop(0,'rgba(232,201,143,.95)'); sf.addColorStop(1,'rgba(232,201,143,0)'); g.fillStyle=sf; g.beginPath(); g.moveTo(40,116); g.lineTo(52,116); g.lineTo(56,182); g.lineTo(36,182); g.closePath(); g.fill(); }
  }
  if(ci===2){
    // Berge
    for(const [x,hh,ww] of [[112,74,52],[200,92,60],[250,58,40]]){ P_([[x-ww,96],[x,96-hh],[x+ww,96]]); const gr=g.createLinearGradient(x-ww,0,x+ww,0); gr.addColorStop(0,'#8aa0bf'); gr.addColorStop(1,'#5c6f8c'); fillS(gr,3);
      P_([[x-ww*.38,96-hh*.62],[x,96-hh],[x+ww*.38,96-hh*.62],[x+ww*.2,96-hh*.52],[x+2,96-hh*.66],[x-ww*.18,96-hh*.5]]); fillS('#fff',0); }
    el(160,100,131,10,'rgba(242,247,252,.95)',0);
    pine(56,110,.95); pine(268,108,1.05); pine(244,128,.7); pine(80,128,.65);
    el(208,124,26,8,'#bfe6ff',2.5); g.strokeStyle='rgba(255,255,255,.8)'; g.lineWidth=1.5; g.beginPath(); g.moveTo(194,122); g.lineTo(206,126); g.lineTo(216,121); g.stroke();
    crystal(120,128,.9,'#9fe8ff');
  }
  if(ci===3){
    // Vulkan
    { const x=226,y=96,s=1.5; sh(x,y,36*s); P_([[x-34*s,y],[x-11*s,y-40*s],[x+11*s,y-40*s],[x+34*s,y]]); const gr=g.createLinearGradient(x-34*s,0,x+34*s,0); gr.addColorStop(0,'#5a4240'); gr.addColorStop(1,'#2e2222'); fillS(gr,3);
      el(x,y-40*s,11*s,3.5*s,'#ff6a2b',2.5); g.fillStyle='#ffd23f'; g.beginPath(); g.ellipse(x,y-40*s,6*s,1.8*s,0,0,TAU); g.fill();
      g.strokeStyle=O; g.lineWidth=9; g.beginPath(); g.moveTo(x-2*s,y-38*s); g.quadraticCurveTo(x-10*s,y-20*s,x+2,y-2); g.quadraticCurveTo(x+16,y+14,x+30,y+34); g.stroke(); g.strokeStyle='#ff7a2b'; g.lineWidth=5.5; g.stroke(); g.strokeStyle='#ffd23f'; g.lineWidth=2; g.stroke(); }
    g.fillStyle=O; g.fillRect(250,130,16,58); const lf=g.createLinearGradient(0,130,0,190); lf.addColorStop(0,'#ffb03a'); lf.addColorStop(1,'rgba(255,90,30,.3)'); g.fillStyle=lf; g.fillRect(252,130,12,58);
    obsid(62,104,1.1); obsid(84,124,.8); obsid(118,86,.7); obsid(284,116,.6);
  }
  const halo=(x,y,r,col)=>{ const gr=g.createRadialGradient(x,y,0,x,y,r); gr.addColorStop(0,col); gr.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=gr; g.beginPath(); g.arc(x,y,r,0,TAU); g.fill(); };
  if(ci===4){
    // Steinplatten, Heidekraut, Runenkreis
    g.save(); g.beginPath(); g.ellipse(160,98,131,45,0,0,TAU); g.clip();
    for(let yy=56;yy<146;yy+=13) for(let xx=24+((yy/13)%2)*11;xx<300;xx+=22){ g.fillStyle=rnd()<.5?'rgba(255,255,255,.07)':'rgba(30,30,60,.09)'; g.fillRect(xx+1,yy+1,20,11); }
    g.strokeStyle='rgba(40,40,70,.28)'; g.lineWidth=1.2; for(let yy=56;yy<146;yy+=13){ g.beginPath(); g.moveTo(24,yy); g.lineTo(300,yy); g.stroke(); }
    for(const [x,y] of [[52,98],[268,94],[230,128],[90,118],[150,70],[196,72]]){ for(let q=0;q<7;q++){ ci_(x+(rnd()-.5)*18,y+(rnd()-.5)*7,1.8+rnd(),q%3?'#a77ad8':'#d0a8ff',0); } g.strokeStyle='#5f7a5a'; g.lineWidth=1.5; for(let q=0;q<4;q++){ const xx=x+(rnd()-.5)*16; g.beginPath(); g.moveTo(xx,y+3); g.quadraticCurveTo(xx+3,y-3,xx+7,y-6); g.stroke(); } }
    g.restore();
    g.save(); g.translate(78,118); g.scale(1,.34); halo(0,0,30,'rgba(140,200,255,.55)'); g.strokeStyle='#8fd8ff'; g.lineWidth=3; g.beginPath(); g.arc(0,0,20,0,TAU); g.stroke(); g.lineWidth=1.6; g.beginPath(); g.arc(0,0,13,0,TAU); g.stroke(); for(let q=0;q<6;q++){ const a=q*TAU/6; g.beginPath(); g.moveTo(Math.cos(a)*13,Math.sin(a)*13); g.lineTo(Math.cos(a)*20,Math.sin(a)*20); g.stroke(); } g.restore();
    // Menhire mit Runen um den Kreis
    for(const [x,y,s] of [[58,114,.9],[98,112,.8],[78,128,1]]){ sh(x,y,7*s); P_([[x-6*s,y],[x-5*s,y-22*s],[x,y-27*s],[x+5*s,y-21*s],[x+6*s,y]]); fillS('#7d83a0',2.5); g.strokeStyle='#9fe8ff'; g.lineWidth=1.6; g.shadowColor='#7fe8ff'; g.shadowBlur=5; g.beginPath(); g.moveTo(x-2*s,y-16*s); g.lineTo(x+2*s,y-12*s); g.lineTo(x-2*s,y-8*s); g.stroke(); g.shadowBlur=0; }
    spire(254,104,1.15,84); spire(286,122,.6,40); spire(212,84,.7,46);
    // Kette von der Felsnadel zur Schwebeinsel
    g.strokeStyle=O; g.lineWidth=2.4; g.setLineDash([4,3]); g.beginPath(); g.moveTo(256,40); g.quadraticCurveTo(280,58,300,130); g.stroke(); g.setLineDash([]);
    // Sturmturm mit Kugel
    { const x=124,y=90; sh(x,y,16); g.fillStyle='#8d93a8'; g.strokeStyle=O; g.lineWidth=2.5; P_([[x-11,y],[x-9,y-42],[x+9,y-42],[x+11,y]]); fillS('#8d93a8',2.5); g.fillStyle='#41445b'; rrect(g,x-4,y-16,8,12,4); g.fill(); g.stroke(); rrect(g,x-3,y-34,6,7,3); g.fillStyle='#ffd23f'; g.fill(); g.stroke();
      P_([[x-13,y-42],[x,y-56],[x+13,y-42]]); fillS('#5d6280',2.5); g.strokeStyle=O; g.lineWidth=3; g.beginPath(); g.moveTo(x,y-56); g.lineTo(x,y-66); g.stroke(); halo(x,y-70,16,'rgba(150,230,255,.7)'); ci_(x,y-70,5,'#d8f6ff',2); }
    // Wimpel
    for(const [x,y,col] of [[176,74,'#7f6ad9'],[290,108,'#ffd23f']]){ g.strokeStyle=O; g.lineWidth=2.5; g.beginPath(); g.moveTo(x,y); g.lineTo(x,y-30); g.stroke(); P_([[x,y-30],[x+18,y-26],[x+6,y-23],[x+16,y-18],[x,y-18]]); fillS(col,2); }
    crystal(212,130,.9,'#c6a8ff'); halo(212,118,18,'rgba(200,160,255,.45)'); crystal(150,128,.55,'#9fe8ff'); halo(150,122,10,'rgba(160,230,255,.4)');
    for(const [x,y] of [[176,124],[240,96]]){ P_([[x-6,y],[x-2,y-6],[x+6,y-4],[x+7,y+1]]); fillS('#6f7592',2); }
  }
  if(ci===5){
    // Moorflecken und Moospolster
    g.save(); g.beginPath(); g.ellipse(160,98,131,45,0,0,TAU); g.clip();
    for(const [x,y,rx] of [[70,84,26],[250,80,22],[140,134,30],[200,64,18]]){ el(x,y,rx,rx*.33,'rgba(30,50,40,.55)',0); el(x-3,y-1,rx*.6,rx*.15,'rgba(120,200,160,.18)',0); }
    g.restore();
    for(const [x,y,s] of [[48,104,1],[278,112,.9],[180,132,.8],[116,74,.8]]){ el(x,y,10*s,5*s,'#4f7a45',2); el(x-2*s,y-2*s,6*s,2.4*s,'#6fa25e',0); }
    // Torbogen mit Ranken
    { g.fillStyle='#7f8a7c'; g.strokeStyle=O; g.lineWidth=3; g.fillRect(128,40,14,48); g.strokeRect(128,40,14,48); g.fillRect(178,52,14,36); g.strokeRect(178,52,14,36);
      g.beginPath(); g.moveTo(126,44); g.quadraticCurveTo(160,18,194,46); g.lineTo(190,54); g.quadraticCurveTo(160,30,130,50); g.closePath(); fillS('#8d988a',3);
      g.strokeStyle='#4f8a45'; g.lineWidth=2.4; g.beginPath(); g.moveTo(130,48); g.quadraticCurveTo(136,64,131,84); g.moveTo(150,30); g.quadraticCurveTo(156,40,152,52); g.moveTo(190,52); g.quadraticCurveTo(184,66,188,80); g.stroke();
      g.fillStyle='#6fbf5e'; for(const [x,y] of [[133,60],[131,74],[153,44],[186,64],[188,74]]) { g.beginPath(); g.ellipse(x,y,3,1.8,.6,0,TAU); g.fill(); }
      g.shadowColor='#6fdc9a'; g.shadowBlur=6; g.fillStyle='#9fffc8'; for(const [x,y] of [[135,58],[185,66],[160,30]]){ g.fillRect(x-1.5,y,3,7); } g.shadowBlur=0; }
    deadTree(62,108,1.15); deadTree(266,98,.85);
    // Teich mit Seerosen
    el(224,122,32,11,'#2f5a4a',2.5); halo(224,121,30,'rgba(140,255,200,.25)'); g.fillStyle='rgba(170,255,210,.35)'; g.beginPath(); g.ellipse(224,121,18,4,0,0,TAU); g.fill();
    for(const [x,y] of [[210,122],[234,118],[240,126]]){ g.beginPath(); g.moveTo(x,y); g.arc(x,y,4.5,.4,TAU-.2); g.closePath(); fillS('#5fae4f',1.6); } ci_(234,117,2.2,'#ff9ad5',1.2);
    for(const [x,y] of [[198,126],[204,128],[250,116],[256,118]]){ g.strokeStyle='#3e5a36'; g.lineWidth=2; g.beginPath(); g.moveTo(x,y); g.lineTo(x-2,y-12); g.stroke(); el(x-2,y-13,1.8,4,'#6a4a2a',0); }
    // Leuchtpilze
    const gsh=(x,y,s,col)=>{ halo(x,y-6*s,14*s,col.replace('1)','.45)')); g.fillStyle='#e8f0e0'; g.strokeStyle=O; g.lineWidth=1.6; g.fillRect(x-1.5*s,y-6*s,3*s,6*s); g.strokeRect(x-1.5*s,y-6*s,3*s,6*s); g.beginPath(); g.ellipse(x,y-7*s,6*s,4*s,0,Math.PI,0); g.closePath(); fillS(col,2); };
    gsh(84,98,1,'rgba(110,240,255,1)'); gsh(92,100,.7,'rgba(110,240,255,1)'); gsh(282,122,.9,'rgba(200,140,255,1)'); gsh(190,132,.8,'rgba(110,240,255,1)'); gsh(104,132,.75,'rgba(200,140,255,1)');
    // Laternen
    for(const [x,y] of [[40,116],[296,104]]){ g.strokeStyle=O; g.lineWidth=3; g.beginPath(); g.moveTo(x,y); g.lineTo(x,y-26); g.lineTo(x+7,y-26); g.stroke(); halo(x+7,y-20,16,'rgba(255,220,120,.6)'); rrect(g,x+3,y-24,8,9,2); g.fillStyle='#ffd86a'; g.fill(); g.lineWidth=2; g.stroke(); }
    // Runenaltar
    { const x=104,y=118; el(x,y,13,5,'#7f8a7c',2.5); halo(x,y-10,16,'rgba(180,140,255,.5)'); ci_(x,y-10,3,'#e8dcff',0); }
  }
  if(ci===6){
    // Grottenmund, leuchtender Teich, Kristallnadeln
    g.save(); g.beginPath(); g.ellipse(160,98,131,45,0,0,TAU); g.clip(); for(const [x,y,rx] of [[86,82,22],[230,74,18],[150,136,26]]){ el(x,y,rx,rx*.3,'rgba(20,30,50,.35)',0); } g.restore();
    { const x=82,y=96; P_([[x-34,y+4],[x-30,y-26],[x-14,y-44],[x+8,y-46],[x+26,y-30],[x+32,y+4]]); fillS('#3a4660',3); P_([[x-30,y-26],[x-14,y-44],[x+8,y-46],[x-6,y-30]]); fillS('#4d5a7a',0); g.beginPath(); g.moveTo(x-18,y+4); g.quadraticCurveTo(x-16,y-30,x+2,y-30); g.quadraticCurveTo(x+18,y-28,x+18,y+4); g.closePath(); fillS('#0e1222',2.5); halo(x,y-8,22,'rgba(200,150,255,.45)'); crystal(x-2,y+2,.6,'#d9a8ff'); }
    el(232,124,30,10,'#2aa0b0',2.5); halo(232,122,30,'rgba(143,244,255,.4)'); g.fillStyle='rgba(225,255,255,.55)'; g.beginPath(); g.ellipse(228,121,16,3.5,0,0,TAU); g.fill();
    const big=(x,y,s,c1,c2)=>{ sh(x,y,14*s); for(const [dx,hh,a] of [[-8,30,-.3],[8,26,.28],[0,46,0]]){ g.save(); g.translate(x+dx*s,y); g.rotate(a); P_([[-6*s,0],[-6*s,-hh*s+9*s],[0,-hh*s],[6*s,-hh*s+9*s],[6*s,0]]); fillS(c2,2.6); P_([[-6*s,-1],[-6*s,-hh*s+9*s],[0,-hh*s],[0,-1]]); fillS(c1,0); g.fillStyle='rgba(255,255,255,.55)'; g.fillRect(-4*s,-hh*s+10*s,1.8*s,hh*s*.5); g.restore(); } };
    halo(244,70,40,'rgba(210,150,255,.55)'); big(244,94,1.25,'#efd8ff','#b07ae8'); big(280,112,.7,'#c9f8ff','#4ab8cc'); big(196,78,.6,'#efd8ff','#b07ae8');
    crystal(130,128,.8,'#8ff4ff'); halo(130,118,14,'rgba(143,244,255,.4)'); crystal(48,112,.7,'#d9a8ff'); crystal(196,132,.55,'#d9a8ff');
    for(const [x,y] of [[118,74],[166,70],[268,132]]){ P_([[x-6,y],[x-2,y-6],[x+6,y-4],[x+7,y+1]]); fillS('#4d5a7a',2); }
    for(const [x,y] of [[60,128],[290,96]]){ g.strokeStyle=O; g.lineWidth=3; g.beginPath(); g.moveTo(x,y); g.lineTo(x,y-24); g.stroke(); halo(x,y-28,14,'rgba(143,244,255,.6)'); P_([[x-4,y-24],[x,y-34],[x+4,y-24]]); fillS('#c9f8ff',2); }
  }
  if(ci===7){
    // Stufentempel mit Sonnenscheibe, Dschungel, Kanal
    g.save(); g.beginPath(); g.ellipse(160,98,131,45,0,0,TAU); g.clip(); for(const [x,y,rx] of [[70,86,26],[250,110,22]]){ el(x,y,rx,rx*.32,'rgba(40,80,30,.3)',0); } g.restore();
    el(92,126,30,8,'#2a8c82',2.5); el(92,124,26,6,'#3fb3a4',0); g.fillStyle='#4f9a4a'; for(const [x,y] of [[82,124],[102,125]]){ g.beginPath(); g.moveTo(x,y); g.arc(x,y,4,.4,TAU-.4); g.closePath(); g.fill(); }
    { const x=240,y=104; sh(x,y,48); const st=[[46,12,'#bfae80'],[36,11,'#cdbd8e'],[27,10,'#d8c89c'],[18,9,'#e2d4a8']]; let yy=y;
      for(const [w,h,c] of st){ P_([[x-w,yy],[x-w+4,yy-h],[x+w-4,yy-h],[x+w,yy]]); fillS(c,3); g.fillStyle='#d9a441'; g.fillRect(x-w+5,yy-h+2,(w-5)*2,2); yy-=h; }
      P_([[x-7,y],[x-7,y-42],[x+7,y-42],[x+7,y]]); fillS('#a8946a',2.5); for(let q=0;q<4;q++){ g.strokeStyle='rgba(60,45,20,.5)'; g.lineWidth=1.5; g.beginPath(); g.moveTo(x-7,y-6-q*10); g.lineTo(x+7,y-6-q*10); g.stroke(); }
      P_([[x-10,yy],[x-10,yy-12],[x+10,yy-12],[x+10,yy]]); fillS('#cdbd8e',2.5); g.fillStyle='#1e2a20'; g.fillRect(x-4,yy-10,8,10);
      halo(x,yy-24,28,'rgba(255,215,100,.55)'); g.save(); g.translate(x,yy-24); g.beginPath(); for(let k=0;k<24;k++){ const a=k*Math.PI/12, rr=k%2?10:15; g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } g.closePath(); fillS('#f2c14e',2.4); g.restore(); ci_(x,yy-24,8,'#ffe9a0',2); }
    tree(56,100,1.05,'#3f8a3e'); tree(112,80,.8,'#4f9a45'); tree(292,104,.75,'#5fae4f');
    pillar(192,80,.75,false,'#d8c89c'); pillar(200,128,.7,true,'#cdbd8e'); pillar(276,126,.65,true,'#d8c89c');
    for(const [x,y,s] of [[40,114,.9],[232,132,.8],[130,134,.7]]){ g.strokeStyle=O; g.lineWidth=2; for(const a of [-2.4,-1.57,-.7]){ g.save(); g.translate(x,y); g.rotate(a); g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(7*s,-4*s,14*s,0); g.quadraticCurveTo(7*s,4*s,0,0); g.closePath(); g.fillStyle='#4f9a45'; g.fill(); g.stroke(); g.restore(); } }
  }
  if(ci===8){
    // Zwielichtwald: Wegkreuzung mit Wegweiser, Herbstbäume, Mondteich, leuchtende Pilze
    g.save(); g.beginPath(); g.ellipse(160,98,131,45,0,0,TAU); g.clip(); g.strokeStyle='rgba(225,200,150,.5)'; g.lineWidth=8; g.beginPath(); g.moveTo(34,104); g.quadraticCurveTo(110,96,160,100); g.quadraticCurveTo(220,104,292,92); g.moveTo(160,100); g.quadraticCurveTo(170,122,186,148); g.moveTo(160,100); g.quadraticCurveTo(150,80,142,54); g.stroke(); g.restore();
    el(234,124,26,7,'#1b2454',2.5); el(234,122,22,5,'#26306c',0); el(238,122,6,1.6,'rgba(240,240,255,.6)',0);
    tree(62,98,1.05,'#c8643a'); tree(100,80,.8,'#b84a3a'); tree(270,96,.85,'#d99a3a'); tree(206,76,.7,'#7a4a8a'); tree(290,124,.6,'#c8643a');
    { const x=160,y=104; sh(x,y,12); g.fillStyle='#7a5236'; g.fillRect(x-2.5,y-46,5,46); g.lineWidth=2.5; g.strokeStyle=O; g.strokeRect(x-2.5,y-46,5,46);
      for(const [yy,dir,c] of [[-40,1,'#d9b47a'],[-30,-1,'#c9a46a'],[-20,1,'#d9b47a']]){ P_([[x,y+yy-4],[x+dir*22,y+yy-4],[x+dir*28,y+yy],[x+dir*22,y+yy+4],[x,y+yy+4]]); fillS(c,2.2); }
      g.strokeStyle=O; g.lineWidth=2; g.beginPath(); g.moveTo(x+2,y-47); g.lineTo(x+9,y-51); g.stroke(); halo(x+10,y-46,16,'rgba(255,210,100,.75)'); g.fillStyle='#ffd86a'; g.fillRect(x+7,y-50,6,8); g.lineWidth=1.8; g.strokeRect(x+7,y-50,6,8); }
    for(const [x,y] of [[118,120],[126,124],[206,130],[76,118]]){ halo(x,y-3,9,'rgba(120,230,255,.6)'); g.fillStyle='#d8d0e8'; g.fillRect(x-1,y-3,2,5); g.beginPath(); g.ellipse(x,y-4,4.5,3,0,Math.PI,TAU); g.closePath(); fillS('#7fe8ff',1.4); }
    for(let k=0;k<16;k++){ const x=60+rnd()*200, y=88+rnd()*34; g.fillStyle=['#d9733a','#b8473a','#e0a840'][k%3]; g.beginPath(); g.ellipse(x,y,3,1.8,rnd()*3,0,TAU); g.fill(); }
  }
  if(L.k==='lib'){
    // Arkane Bibliothek: runder Turm mit Kuppel, Bücherstapel, schwebende Bücher
    if(!noHero){ const gr=g.createRadialGradient(250,34,2,250,34,40); gr.addColorStop(0,'rgba(240,225,255,.9)'); gr.addColorStop(.4,'rgba(190,150,255,.4)'); gr.addColorStop(1,'rgba(190,150,255,0)'); g.fillStyle=gr; g.fillRect(200,0,110,90); ci_(250,34,8,'#f4eaff',0); }
    const books=(x,y,n)=>{ sh(x,y,14); for(let k=0;k<n;k++){ g.fillStyle=['#8a2a2a','#2a4a8a','#2a6a4a','#7a5a2a','#5a2a6a'][k%5]; g.strokeStyle=O; g.lineWidth=2; const w=22-(k%3)*3; g.fillRect(x-w/2+(k%2?2:-2),y-6-k*6,w,6); g.strokeRect(x-w/2+(k%2?2:-2),y-6-k*6,w,6); g.fillStyle='#efe2c4'; g.fillRect(x-w/2+(k%2?3:-1),y-3-k*6,w-3,1.5); } };
    { const x=226, y=104; sh(x,y,34); g.fillStyle='#5a4a6a'; g.strokeStyle=O; g.lineWidth=3; g.fillRect(x-26,y-62,52,62); g.strokeRect(x-26,y-62,52,62); g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(x+6,y-62,20,62);
      g.strokeStyle='rgba(20,10,30,.35)'; g.lineWidth=1.3; for(let yy=y-54;yy<y;yy+=9){ g.beginPath(); g.moveTo(x-26,yy); g.lineTo(x+26,yy); g.stroke(); }
      g.fillStyle='#6a4ac0'; g.beginPath(); g.moveTo(x-31,y-62); g.quadraticCurveTo(x-30,y-100,x,y-104); g.quadraticCurveTo(x+30,y-100,x+31,y-62); g.closePath(); g.fill(); g.lineWidth=3; g.strokeStyle=O; g.stroke(); g.strokeStyle='#d9a441'; g.lineWidth=2; g.beginPath(); g.moveTo(x-31,y-62); g.lineTo(x+31,y-62); g.stroke();
      g.strokeStyle=O; g.lineWidth=2.4; g.beginPath(); g.moveTo(x,y-104); g.lineTo(x,y-116); g.stroke(); ci_(x,y-118,4,'#ffd86a',2);
      for(const [wx,wy] of [[x-14,y-48],[x+8,y-48],[x-3,y-28]]){ halo(wx+3,wy+6,9,'rgba(255,200,110,.6)'); g.fillStyle='#ffcf6a'; g.beginPath(); g.moveTo(wx,wy+12); g.lineTo(wx,wy+3); g.quadraticCurveTo(wx+3,wy-1,wx+6,wy+3); g.lineTo(wx+6,wy+12); g.closePath(); g.fill(); g.lineWidth=1.8; g.strokeStyle=O; g.stroke(); }
      g.fillStyle='#2a1a2a'; g.beginPath(); g.moveTo(x-8,y); g.lineTo(x-8,y-14); g.quadraticCurveTo(x,y-22,x+8,y-14); g.lineTo(x+8,y); g.closePath(); g.fill(); g.lineWidth=2.2; g.strokeStyle=O; g.stroke(); }
    books(84,108,4); books(150,96,5); books(112,126,2); books(270,128,3);
    for(const [x,y] of [[70,92],[252,90],[130,118]]){ g.fillStyle='#efe6d0'; g.strokeStyle=O; g.lineWidth=1.8; g.fillRect(x-2,y-10,4,10); g.strokeRect(x-2,y-10,4,10); halo(x,y-13,8,'rgba(255,210,120,.7)'); ci_(x,y-13,2.5,'#ffcf5a',0); }
  }
  if(L.k==='sky'){
    // Wolkenreich: Tempelruine mit Säulen, Wolken, Windfahnen
    if(!noHero){ const gr=g.createRadialGradient(256,30,2,256,30,46); gr.addColorStop(0,'rgba(255,252,230,.95)'); gr.addColorStop(.4,'rgba(255,240,180,.45)'); gr.addColorStop(1,'rgba(255,240,180,0)'); g.fillStyle=gr; g.fillRect(200,0,120,100); ci_(256,30,10,'#fffbe8',0); }
    const col=(x,y,h,br)=>{ sh(x,y,10); g.fillStyle='#ecebf4'; g.strokeStyle=O; g.lineWidth=2.5; g.fillRect(x-6,y-h,12,h); g.strokeRect(x-6,y-h,12,h); g.strokeStyle='rgba(120,110,150,.35)'; g.lineWidth=1.3; for(const d of [-2,2]){ g.beginPath(); g.moveTo(x+d,y-h+3); g.lineTo(x+d,y-2); g.stroke(); } if(!br){ g.fillStyle='#e0b04a'; g.strokeStyle=O; g.lineWidth=2.2; g.fillRect(x-9,y-h-5,18,5); g.strokeRect(x-9,y-h-5,18,5); } else { g.fillStyle='#ecebf4'; g.strokeStyle=O; g.lineWidth=2.2; g.beginPath(); g.moveTo(x-6,y-h); g.lineTo(x-2,y-h-6); g.lineTo(x+2,y-h-2); g.lineTo(x+6,y-h-5); g.lineTo(x+6,y-h); g.closePath(); g.fill(); g.stroke(); } };
    { const x=160,y=98; g.fillStyle='#d8d6e4'; g.strokeStyle=O; g.lineWidth=3; g.fillRect(x-46,y-6,92,8); g.strokeRect(x-46,y-6,92,8); for(const dx of [-36,-12,12,36]) col(x+dx,y-6,dx===36?30:40,dx===36);
      g.fillStyle='#ecebf4'; g.beginPath(); g.moveTo(x-48,y-50); g.lineTo(x+26,y-50); g.lineTo(x+20,y-56); g.lineTo(x-2,y-70); g.lineTo(x-42,y-56); g.closePath(); g.fill(); g.lineWidth=3; g.strokeStyle=O; g.stroke(); g.fillStyle='#e0b04a'; g.fillRect(x-46,y-52,70,3);
      g.strokeStyle='#3f8a3e'; g.lineWidth=2.6; g.beginPath(); g.moveTo(x-38,y-46); g.quadraticCurveTo(x-30,y-30,x-36,y-14); g.stroke(); }
    { const x=90,y=104; g.strokeStyle=O; g.lineWidth=3; g.beginPath(); g.moveTo(x,y); g.lineTo(x,y-40); g.stroke(); g.fillStyle='#ffb13b'; g.beginPath(); g.moveTo(x,y-40); g.lineTo(x+18,y-35); g.lineTo(x,y-30); g.closePath(); g.fill(); g.lineWidth=2; g.stroke(); }
    tree(240,104,.8,'#5fae4f'); tree(262,122,.6,'#4f9a45');
    g.fillStyle='rgba(255,255,255,.92)'; for(const [x,y,s] of [[44,112,1],[284,98,.8],[120,140,.7],[226,142,.8]]){ g.beginPath(); g.ellipse(x,y,22*s,8*s,0,0,TAU); g.ellipse(x+10*s,y-5*s,13*s,8*s,0,0,TAU); g.ellipse(x-10*s,y-3*s,10*s,6*s,0,0,TAU); g.fill(); }
  }
  if(ci===9){
    // Rabenfeste: Burg mit Türmen, Toren, Bannern
    if(!noHero){ const gr=g.createRadialGradient(64,30,2,64,30,38); gr.addColorStop(0,'rgba(255,245,230,.9)'); gr.addColorStop(.35,'rgba(255,190,140,.35)'); gr.addColorStop(1,'rgba(255,190,140,0)'); g.fillStyle=gr; g.fillRect(20,0,100,80); ci_(64,30,8,'#fff2e0',0); }
    const tower=(x,y,w,h,roof)=>{ sh(x,y,w*.8); g.fillStyle='#6e7080'; g.strokeStyle=O; g.lineWidth=2.6; g.fillRect(x-w/2,y-h,w,h); g.strokeRect(x-w/2,y-h,w,h); g.strokeStyle='rgba(20,20,30,.35)'; g.lineWidth=1.2; for(let yy=y-h+8;yy<y;yy+=8){ g.beginPath(); g.moveTo(x-w/2,yy); g.lineTo(x+w/2,yy); g.stroke(); }
      if(roof){ P_([[x-w/2-3,y-h],[x,y-h-w*.9],[x+w/2+3,y-h]]); fillS('#5a2a3a',2.6); } else { g.fillStyle='#7e8090'; g.strokeStyle=O; g.lineWidth=2.4; for(let q=0;q<3;q++){ const bx=x-w/2+q*w/2.5; g.fillRect(bx,y-h-6,w/4,6); g.strokeRect(bx,y-h-6,w/4,6); } }
      halo(x,y-h*.55,9,'rgba(255,170,80,.7)'); g.fillStyle='#ffb050'; rrect(g,x-2.5,y-h*.62,5,8,2.5); g.fill(); g.lineWidth=1.5; g.strokeStyle=O; g.stroke(); };
    g.fillStyle='#5e6070'; g.strokeStyle=O; g.lineWidth=3; g.fillRect(96,58,128,40); g.strokeRect(96,58,128,40); g.fillStyle='#7e8090'; for(let x=96;x<224;x+=14){ g.fillRect(x+1,52,8,7); g.strokeRect(x+1,52,8,7); }
    g.strokeStyle='rgba(20,20,30,.3)'; g.lineWidth=1.2; for(let yy=66;yy<98;yy+=8){ g.beginPath(); g.moveTo(96,yy); g.lineTo(224,yy); g.stroke(); }
    g.fillStyle='#1a1a24'; g.beginPath(); g.moveTo(148,98); g.lineTo(148,80); g.quadraticCurveTo(160,68,172,80); g.lineTo(172,98); g.closePath(); g.fill(); g.lineWidth=2.4; g.strokeStyle=O; g.stroke(); g.strokeStyle='#4a4c5c'; g.lineWidth=1.6; for(const x of [153,159,165]){ g.beginPath(); g.moveTo(x,76); g.lineTo(x,96); g.stroke(); }
    for(const x of [116,204]){ g.fillStyle='#8a1a2a'; P_([[x-7,62],[x+7,62],[x+7,84],[x,80],[x-7,84]]); fillS('#8a1a2a',2); g.fillStyle='#e0b04a'; g.fillRect(x-8,60,16,3); g.fillStyle='#14141e'; g.beginPath(); g.ellipse(x,71,3,4,0,0,TAU); g.fill(); }
    tower(96,100,26,56,true); tower(224,100,26,56,true); tower(160,58,30,30,false);
    g.strokeStyle='#5a4a3a'; g.lineWidth=2; g.beginPath(); g.moveTo(160,28); g.lineTo(160,14); g.stroke(); P_([[160,14],[174,18],[160,22]]); fillS('#8a1a2a',1.6);
    g.save(); g.beginPath(); g.ellipse(160,98,131,45,0,0,TAU); g.clip(); g.fillStyle='rgba(120,40,50,.75)'; g.fillRect(150,98,20,60); g.restore();
    for(const [x,y] of [[60,120],[262,116],[120,132]]){ g.fillStyle='#5a4a3a'; g.fillRect(x-1.5,y-16,3,16); g.strokeStyle=O; g.lineWidth=1.6; g.strokeRect(x-1.5,y-16,3,16); halo(x,y-19,10,'rgba(255,170,60,.7)'); g.fillStyle='#ffb13b'; g.beginPath(); g.moveTo(x-3,y-16); g.quadraticCurveTo(x,y-26,x+3,y-16); g.closePath(); g.fill(); }
    for(const [x,y,s] of [[250,40,1],[272,52,.8],[40,70,.7]]){ g.strokeStyle='#14141e'; g.lineWidth=2.4*s; g.beginPath(); g.moveTo(x-8*s,y-2*s); g.quadraticCurveTo(x-4*s,y-6*s,x,y); g.quadraticCurveTo(x+4*s,y-6*s,x+8*s,y-2*s); g.stroke(); }
  }
  { const cq=CHAPTERS[ci]; if(cq&&cq.islD) cq.islD({g,O,P_,fillS,el,ci_,sh,halo,rnd,noHero,islet,bot}); }
  if(!noHero){ const hero=heroCanvas(Math.round(150*k),Math.round(110*k),1.9*k); g.setTransform(1,0,0,1,0,0); g.drawImage(hero,160*k-hero.width/2,108*k-hero.height*.66); }
  return c;
}
// ---- animierte Effekte über der Insel
let islFx=null;
let instEv=null; window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); instEv=e; });
const isApp=()=>{ try{ return matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||matchMedia('(display-mode: minimal-ui)').matches||navigator.standalone===true; }catch(_){ return false; } };
function installTip(force){ if(!force&&(isApp()||META.instNo)) return; const n=(META.st||{}).runs||0; if(!force&&!(n===1||(n>1&&n%4===0))) return;
  const ua=navigator.userAgent, ios=/iPhone|iPad|iPod/.test(ua), ff=/Firefox|FxiOS/.test(ua), sam=/SamsungBrowser/.test(ua);
  $('instTx').innerHTML='Sprössling läuft dann im <b>Vollbild</b> ohne Browser-Leisten und startet direkt vom Startbildschirm.'+(ios?' Achtung: Auf dem iPhone hat die App einen eigenen Spielstand – nimm ihn vorher mit „Sichern“ und „Laden“ in den Einstellungen mit.':' Dein Spielstand bleibt erhalten.')+'<br><br>'+(instEv?'Tippe einfach auf „Jetzt installieren“.':ios?'In Safari: <b>Teilen-Symbol</b> → <b>„Zum Home-Bildschirm“</b>.':ff?'Im Firefox-Menü <b>⋮</b> → <b>„Installieren“</b> bzw. <b>„Zum Startbildschirm hinzufügen“</b>.':sam?'Im Menü <b>≡</b> → <b>„Seite hinzufügen zu“</b> → <b>„Startbildschirm“</b>.':'Im Browser-Menü <b>⋮</b> → <b>„App installieren“</b> oder <b>„Zum Startbildschirm hinzufügen“</b>.');
  $('bInstGo').hidden=!instEv; $('instNo').checked=false; { const c=$('instIc').getContext('2d'); c.clearRect(0,0,128,128); c.drawImage(appIcon(128),0,0,128,128); } $('sInst').hidden=false; sfx('open',{vol:.4}); }
$('bInstGo').onclick=async()=>{ if(!instEv) return; sfx('click'); instEv.prompt(); try{ const r=await instEv.userChoice; if(r&&r.outcome==='accepted'){ META.instNo=1; saveMeta(); } }catch(_){} instEv=null; $('sInst').hidden=true; };
$('bInstSet').onclick=()=>{ $('sSet').hidden=true; installTip(true); };
$('bFhOk').onclick=()=>{ sfx('click'); $('sFuseHint').hidden=true; };
$('bInstOk').onclick=()=>{ sfx('click'); if($('instNo').checked){ META.instNo=1; saveMeta(); } $('sInst').hidden=true; };
function islReveal(name){ const h=$('island'); h.classList.remove('reveal'); void h.offsetWidth; h.classList.add('reveal'); setTimeout(()=>h.classList.remove('reveal'),1900); const r=document.createElement('div'); r.className='irays'; h.prepend(r); setTimeout(()=>r.remove(),3200);
  setTimeout(()=>{ sfx('bell',{vol:.6,rate:.8}); },250); setTimeout(()=>{ sfx('levelup',{vol:.6}); toast('Neue Insel entdeckt: '+name); },1100); vibe([20,40,30]); }
function islFxStart(ci,locked){ const host=$('island'); let f=$('islFx'); if(!f){ f=document.createElement('canvas'); f.id='islFx'; } host.append(f);
  const W=640, H=440; f.width=W; f.height=H; const g=f.getContext('2d'), k=W/320; const R=Math.random;
  const ps=[]; const n=lite?.5:1;
  islFx={ci,locked,g,k,ps,t:0,last:performance.now(),bolt:0,next:2,n}; if(!islFx._raf) islFxLoop(); }
function islFxLoop(){ const F=islFx; if(!F) return; F._raf=requestAnimationFrame(islFxLoop);
  if(document.hidden||state!=='menu'||tab!=='home'||!$('islFx')||!$('sChest').hidden) return; const now=performance.now(), dt=Math.min(.05,(now-F.last)/1000); if(dt<1/40) return; F.last=now; F.t+=dt;
  const g=F.g, k=F.k, t=F.t, ci=F.ci; g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,640,440); if(F.locked) return; g.setTransform(k,0,0,k,0,0);
  const add=(o)=>F.ps.push(o), R=Math.random;
  // Fälle (Wasser/Sand/Lava)
  const fall=(x,w,y0,y1,col,sp)=>{ g.save(); g.beginPath(); g.rect(x,y0,w,y1-y0); g.clip(); g.strokeStyle=col; g.lineWidth=1.6; for(let i=0;i<4;i++){ const xx=x+2+i*(w-4)/3, off=((t*sp+i*13)%20); for(let y=y0-20+off;y<y1;y+=20){ g.beginPath(); g.moveTo(xx,y); g.lineTo(xx,y+9); g.stroke(); } } g.restore(); };
  if(ci===0){ fall(264,13,130,192,'rgba(255,255,255,.75)',70); if(R()<.5) add({x:270+(R()-.5)*14,y:190,vx:(R()-.5)*14,vy:-8-R()*10,l:1.2,m:1.2,r:4+R()*4,c:'rgba(230,248,255,',k:'mist'}); }
  if(ci===1){ fall(40,14,118,176,'rgba(150,110,60,.35)',45); if(R()<.25) add({x:R()*320,y:60+R()*90,vx:30+R()*30,vy:(R()-.5)*4,l:2.5,m:2.5,r:1.2,c:'rgba(255,230,170,',k:'dot'}); }
  if(ci===3){ fall(252,12,130,188,'rgba(255,240,150,.7)',35); if(R()<.6*F.n) add({x:150+R()*140,y:40+R()*90,vx:(R()-.5)*10,vy:-14-R()*16,l:2.2,m:2.2,r:1.4+R(),c:'rgba(255,'+(120+(R()*100|0))+',40,',k:'dot'}); if(R()<.08) add({x:226+(R()-.5)*8,y:34,vx:(R()-.5)*6,vy:-10,l:3,m:3,r:6,c:'rgba(120,110,110,',k:'smoke'});
    const p=.5+.5*Math.sin(t*2.2); g.fillStyle='rgba(255,140,40,'+(.18+.18*p)+')'; g.beginPath(); g.arc(226,36,22,0,TAU); g.fill(); }
  if(ci===2){ if(R()<.9*F.n) add({x:R()*320,y:-4,vx:-4+R()*4,vy:16+R()*12,l:12,m:12,r:1+R()*1.3,c:'rgba(255,255,255,',k:'snow'});
    g.save(); g.globalAlpha=.32; for(let b=0;b<2;b++){ g.beginPath(); for(let x=0;x<=320;x+=8){ const y=18+b*12+Math.sin(x*.03+t*.8+b)*8; x?g.lineTo(x,y):g.moveTo(x,y); } for(let x=320;x>=0;x-=8){ const y=34+b*12+Math.sin(x*.03+t*.8+b+.6)*10; g.lineTo(x,y); } g.closePath(); g.fillStyle=b?'rgba(140,120,255,.7)':'rgba(90,255,190,.8)'; g.fill(); } g.restore(); }
  if(ci===4){ for(let i=0;i<(F.n>.6?3:1);i++) add({x:R()*360-20,y:-6,vx:-30,vy:220,l:1.2,m:1.2,r:0,c:'rgba(200,210,255,',k:'rain'});
    { const ox=Math.sin(t*.35)*5, C=[[196,10,16],[214,4,20],[238,0,24],[262,6,20],[282,12,15],[226,14,18],[252,16,17]]; for(const [col,dy,sc] of [['rgba(28,28,52,.9)',0,1],['rgba(70,70,112,.9)',-3,.82],['rgba(110,110,160,.55)',-6,.55]]){ g.fillStyle=col; for(const [x,y,r] of C){ g.beginPath(); g.arc(x+ox,y+dy,r*sc,0,TAU); g.fill(); } } }
    F.next-=dt; if(F.next<=0){ F.next=2+R()*3; F.bolt=.35; F.bx=Math.random()<.6?250:110; F.by=F.bx===250?20:33; }
    if(F.bolt>0){ F.bolt-=dt; const a=Math.max(0,F.bolt/.35); g.fillStyle='rgba(255,255,255,'+(.25*a)+')'; g.fillRect(0,0,320,220); g.strokeStyle='rgba(255,246,170,'+a+')'; g.lineWidth=3; g.beginPath(); let x=F.bx+(Math.sin(F.bx)*8), y=0; g.moveTo(x,y); while(y<F.by){ y+=6; x+=(Math.random()-.5)*8; g.lineTo(x,y); } g.lineTo(F.bx,F.by); g.stroke(); g.strokeStyle='rgba(255,255,255,'+a+')'; g.lineWidth=1.2; g.stroke(); } }
  if(ci===5){ if(R()<.05&&F.ps.filter(p=>p.k==='wisp').length<7) add({x:40+R()*240,y:70+R()*60,vx:(R()-.5)*8,vy:-3,l:5,m:5,r:3,c:'rgba(190,255,220,',k:'wisp',ph:R()*6});
    g.save(); for(let b=0;b<3;b++){ const x=((t*(8+b*4)+b*120)%440)-60, y=112+b*14; g.fillStyle='rgba(220,245,235,.10)'; g.beginPath(); g.ellipse(x,y,70,9,0,0,TAU); g.fill(); } g.restore();
    const p=.5+.5*Math.sin(t*1.7); g.fillStyle='rgba(180,140,255,'+(.12+.15*p)+')'; g.beginPath(); g.arc(96,122,14,0,TAU); g.fill(); }
  if(ci===6){ if(R()<.12*F.n) add({x:40+R()*240,y:90+R()*60,vx:(R()-.5)*6,vy:-6-R()*8,l:4,m:4,r:1.2+R()*1.2,c:R()<.5?'rgba(226,178,255,':'rgba(160,245,255,',k:'fly',ph:R()*6});
    const p=.5+.5*Math.sin(t*1.6); g.fillStyle='rgba(210,150,255,'+(.1+.16*p)+')'; g.beginPath(); g.arc(244,62,30,0,TAU); g.fill(); g.fillStyle='rgba(143,244,255,'+(.08+.1*(1-p))+')'; g.beginPath(); g.ellipse(232,122,30,10,0,0,TAU); g.fill(); }
  if(ci===8){ if(R()<.06*F.n&&F.ps.filter(p=>p.k==='fly').length<12) add({x:40+R()*240,y:60+R()*70,vx:(R()-.5)*10,vy:(R()-.5)*6,l:6,m:6,r:1.8,c:R()<.5?'rgba(210,255,140,':'rgba(160,235,255,',k:'fly',ph:R()*6});
    const p=.5+.5*Math.sin(t*1.2); g.fillStyle='rgba(200,185,255,'+(.08+.1*p)+')'; g.beginPath(); g.arc(256,32,30,0,TAU); g.fill(); g.fillStyle='rgba(255,210,100,'+(.1+.14*(1-p))+')'; g.beginPath(); g.arc(170,58,12,0,TAU); g.fill(); }
  if((ISL[ci]||{}).k==='lib'){ if(R()<.06*F.n&&F.ps.filter(p=>p.k==='fly').length<12) add({x:60+R()*200,y:60+R()*70,vx:(R()-.5)*8,vy:-4-R()*6,l:5,m:5,r:1.5,c:R()<.6?'rgba(210,180,255,':'rgba(255,220,140,',k:'fly',ph:R()*6});
    const p=.5+.5*Math.sin(t*1.3); g.fillStyle='rgba(200,160,255,'+(.08+.1*p)+')'; g.beginPath(); g.arc(250,34,28,0,TAU); g.fill();
    for(let i=0;i<3;i++){ const a=t*(.6+i*.15)+i*2.1, x=160+Math.cos(a)*(54+i*12), y=40+Math.sin(a)*12+i*4, f=.5+.5*Math.abs(Math.sin(t*6+i)); g.save(); g.translate(x,y); g.fillStyle=['#8a2a2a','#2a4a8a','#2a6a4a'][i]; g.strokeStyle='#2b2135'; g.lineWidth=1.6; for(const sd of [-1,1]){ g.beginPath(); g.moveTo(0,-4); g.lineTo(sd*8*f,-5); g.lineTo(sd*8*f,3); g.lineTo(0,4); g.closePath(); g.fill(); g.stroke(); } g.restore(); } }
  if((ISL[ci]||{}).k==='sky'){ g.fillStyle='rgba(255,255,255,.35)'; for(let i=0;i<3;i++){ const x=((t*(8+i*4)+i*120)%400)-40, y=30+i*50; g.beginPath(); g.ellipse(x,y,30,9,0,0,TAU); g.ellipse(x+14,y-5,18,8,0,0,TAU); g.fill(); }
    for(let i=0;i<3;i++){ const a=t*(.5+i*.1)+i*2, x=160+Math.cos(a)*(90+i*14), y=30+Math.sin(a)*10+i*7, w=Math.sin(t*9+i)*2.5; g.strokeStyle='#2b3550'; g.lineWidth=2; g.beginPath(); g.moveTo(x-6,y-1-w); g.quadraticCurveTo(x-3,y-4,x,y); g.quadraticCurveTo(x+3,y-4,x+6,y-1-w); g.stroke(); } }
  if(ci===9){ const p=.5+.5*Math.sin(t*7)*Math.sin(t*3.1); g.fillStyle='rgba(255,160,70,'+(.1+.12*p)+')'; for(const [x,y] of [[96,60],[224,60],[160,42],[60,101],[262,97],[120,113]]){ g.beginPath(); g.arc(x,y,8+p*3,0,TAU); g.fill(); }
    for(let i=0;i<3;i++){ const a=t*(.5+i*.12)+i*2.1, x=160+Math.cos(a)*(70+i*18), y=34+Math.sin(a)*14+i*6, w=Math.sin(t*9+i)*2.5; g.strokeStyle='#14141e'; g.lineWidth=2.2; g.beginPath(); g.moveTo(x-7,y-1-w); g.quadraticCurveTo(x-3,y-4,x,y); g.quadraticCurveTo(x+3,y-4,x+7,y-1-w); g.stroke(); } }
  if(ci===7){ if(R()<.05*F.n&&F.ps.filter(p=>p.k==='fly').length<10) add({x:40+R()*240,y:70+R()*60,vx:(R()-.5)*8,vy:(R()-.5)*5,l:5,m:5,r:1.6,c:'rgba(255,230,140,',k:'fly',ph:R()*6});
    g.save(); g.globalCompositeOperation='lighter'; for(let b=0;b<3;b++){ const x=150+b*55+Math.sin(t*.4+b)*10, a=.05+.03*Math.sin(t*.8+b*2); g.fillStyle='rgba(255,226,140,'+a+')'; g.beginPath(); g.moveTo(x,0); g.lineTo(x+26,0); g.lineTo(x-14,140); g.lineTo(x-40,140); g.closePath(); g.fill(); } g.restore();
    const p=.5+.5*Math.sin(t*1.5); g.fillStyle='rgba(255,215,100,'+(.12+.16*p)+')'; g.beginPath(); g.arc(240,36,24,0,TAU); g.fill(); }
  if(ci===0){ if(R()<.06&&F.ps.filter(p=>p.k==='fly').length<12) add({x:40+R()*240,y:50+R()*80,vx:(R()-.5)*10,vy:(R()-.5)*6,l:6,m:6,r:2,c:'rgba(230,255,140,',k:'fly',ph:R()*6}); }
  { const cq=CHAPTERS[ci]; if(cq&&cq.islFx) cq.islFx(g,t,dt,add,R,F); }
  for(let i=F.ps.length-1;i>=0;i--){ const p=F.ps[i]; p.l-=dt; if(p.l<=0){ F.ps.splice(i,1); continue; }
    if(p.k==='fly'||p.k==='wisp'){ p.vx+=Math.sin(t*1.3+p.ph)*6*dt; p.vy+=Math.cos(t*1.1+p.ph)*5*dt; }
    p.x+=p.vx*dt; p.y+=p.vy*dt; const a=Math.min(1,p.l/p.m*2,(p.m-p.l)*3);
    if(p.k==='rain'){ g.strokeStyle=p.c+(.45*a)+')'; g.lineWidth=1; g.beginPath(); g.moveTo(p.x,p.y); g.lineTo(p.x-2,p.y+9); g.stroke(); continue; }
    if(p.k==='fly'||p.k==='wisp'){ const tw=.55+.45*Math.sin(t*5+p.ph); g.fillStyle=p.c+(.25*a*tw)+')'; g.beginPath(); g.arc(p.x,p.y,p.r*3.2,0,TAU); g.fill(); }
    g.fillStyle=p.c+((p.k==='smoke'||p.k==='mist'?.35:.9)*a)+')'; g.beginPath(); g.arc(p.x,p.y,p.r*(p.k==='smoke'?1+(p.m-p.l)*.6:1),0,TAU); g.fill(); }
}

{ const a=CHAPTERS.find(c=>c.pal===PAL_SP); a.islD=islSpore; a.islFx=fxSpore; }
function islSpore(q){ const {g,O,P_,fillS,halo,noHero,islet,sh}=q;
  islet(40,70,.8,()=>{ g.fillStyle='#e8dcd0'; g.strokeStyle=O; g.lineWidth=2; g.fillRect(-3,-18,6,18); g.strokeRect(-3,-18,6,18); g.beginPath(); g.ellipse(0,-18,13,8,0,Math.PI,0); g.closePath(); g.fillStyle='#9a5a9a'; g.fill(); g.stroke(); g.fillStyle='#c8f06a'; g.beginPath(); g.arc(-4,-22,1.8,0,TAU); g.arc(4,-21,1.5,0,TAU); g.fill(); });
  islet(282,150,.7,()=>{ g.fillStyle='#c8b8a0'; g.strokeStyle=O; g.lineWidth=2; g.beginPath(); g.ellipse(0,-6,10,9,0,0,TAU); g.fill(); g.stroke(); });
  g.save(); g.beginPath(); g.ellipse(160,98,131,45,0,0,TAU); g.clip(); g.strokeStyle='rgba(240,235,250,.25)'; g.lineWidth=1.2; for(let k=0;k<9;k++){ g.beginPath(); g.moveTo(60+k*24,120); g.bezierCurveTo(70+k*22,95,90+k*18,110,100+k*16,80); g.stroke(); } g.fillStyle='rgba(106,138,42,.85)'; g.beginPath(); g.ellipse(225,112,46,16,0,0,TAU); g.fill(); g.strokeStyle='rgba(220,255,150,.7)'; g.lineWidth=2; g.stroke(); g.restore();
  if(!noHero){ const gr=g.createRadialGradient(160,40,4,160,40,110); gr.addColorStop(0,'rgba(200,240,106,.32)'); gr.addColorStop(1,'rgba(200,240,106,0)'); g.fillStyle=gr; g.fillRect(40,0,240,130); }
  sh(150,104,26); g.fillStyle='#e8dcd0'; g.strokeStyle=O; g.lineWidth=3; rrect(g,138,44,24,60,8); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(96,52); g.bezierCurveTo(96,4,204,4,204,52); g.quadraticCurveTo(150,62,96,52); g.fillStyle='#9a4a9a'; g.fill(); g.lineWidth=3; g.stroke();
  g.fillStyle='rgba(255,255,255,.2)'; g.beginPath(); g.ellipse(128,24,20,7,-.3,0,TAU); g.fill(); g.fillStyle='#c8f06a'; for(const [x,y,r] of [[118,38,4],[140,22,3.5],[166,30,5],[186,42,3.5],[150,42,3]]){ g.beginPath(); g.arc(x,y,r,0,TAU); g.fill(); }
  halo(150,30,18,'rgba(200,240,106,.4)');
  for(const [x,y,c] of [[92,100,'#7affd0'],[208,96,'#c8f06a'],[112,112,'#c8f06a']]){ sh(x,y+6,8); g.fillStyle='#e8dcd0'; g.strokeStyle=O; g.lineWidth=2; g.fillRect(x-2,y-10,4,12); g.strokeRect(x-2,y-10,4,12); g.beginPath(); g.ellipse(x,y-10,9,6,0,Math.PI,0); g.closePath(); g.fillStyle=c; g.fill(); g.stroke(); }
  for(const [x,y] of [[200,118],[84,86]]){ sh(x,y+4,7); g.fillStyle='#c8b8a0'; g.strokeStyle=O; g.lineWidth=2; g.beginPath(); g.ellipse(x,y-4,8,7,0,0,TAU); g.fill(); g.stroke(); } }
function fxSpore(g,t,dt,add,R,F){ if(R()<.25*F.n) add({x:60+R()*200,y:60+R()*60,vx:(R()-.5)*8,vy:-6-R()*8,l:5,m:5,r:1.5+R()*1.8,c:R()<.5?'rgba(200,240,106,':'rgba(122,255,208,',k:'dot'}); }
function islMine(q){ const {g,O,P_,fillS,el,ci_,sh,halo,noHero,islet,bot}=q;
  for(let i=2;i<bot.length-2;i+=2){ const [x,y]=bot[i]; P_([[x-5,y-2],[x+5,y-2],[x,y+8+((i*7)%11)]]); fillS(i%4?'#3a2e28':'#2a221e',2.5); if(i%6===0){ g.fillStyle='#ffb050'; g.beginPath(); g.arc(x+2,y+6,2.5,0,TAU); g.fill(); } }
  islet(34,60,.85,()=>{ P_([[-8,-2],[-4,-18],[2,-22],[7,-2]]); fillS('#6a5a4e',2.5); P_([[-1,-12],[2,-20],[4,-12]]); fillS('#ffb050',1.6); }); islet(288,150,.72,()=>{ g.fillStyle='#7a5a3a'; g.strokeStyle=O; g.lineWidth=2; g.fillRect(-6,-12,12,10); g.strokeRect(-6,-12,12,10); });
  if(!noHero){ const gr=g.createRadialGradient(160,70,4,160,70,90); gr.addColorStop(0,'rgba(255,170,80,.28)'); gr.addColorStop(1,'rgba(255,170,80,0)'); g.fillStyle=gr; g.fillRect(60,0,200,160); }
  P_([[70,100],[82,52],[108,34],[150,26],[196,30],[230,46],[250,100]]); fillS('#5c4e44',3); P_([[92,98],[104,60],[140,48],[188,50],[220,66],[232,98]]); fillS('#6e6054',0);
  g.fillStyle='#120c0a'; g.beginPath(); g.moveTo(136,100); g.lineTo(136,74); g.quadraticCurveTo(160,58,184,74); g.lineTo(184,100); g.closePath(); g.fill(); g.lineWidth=2.5; g.strokeStyle=O; g.stroke();
  g.fillStyle='#6a4a30'; g.strokeStyle=O; g.lineWidth=2.4; g.fillRect(128,66,9,36); g.strokeRect(128,66,9,36); g.fillRect(183,66,9,36); g.strokeRect(183,66,9,36); g.fillRect(124,60,72,9); g.strokeRect(124,60,72,9);
  halo(160,86,18,'rgba(255,170,80,.45)');
  for(const [x,y,h,c] of [[96,86,18,'#ffb050'],[104,90,12,'#6fe0d0'],[218,84,20,'#6fe0d0'],[226,90,13,'#ffb050'],[150,40,10,'#ffb050']]){ P_([[x-5,y],[x,y-h],[x+5,y]]); fillS(c,2); }
  g.save(); g.beginPath(); g.ellipse(160,98,131,45,0,0,TAU); g.clip(); g.strokeStyle='#2a2420'; g.lineWidth=3; for(const o of [-6,6]){ g.beginPath(); g.moveTo(160+o,100); g.quadraticCurveTo(170+o,118,210+o*2,150); g.stroke(); } g.restore();
  sh(212,124,18); g.save(); g.translate(206,118); g.rotate(-.18); g.fillStyle='#6a5a4e'; g.strokeStyle=O; g.lineWidth=2.5; P_([[-18,-12],[18,-12],[14,6],[-14,6]]); fillS('#6a5a4e',2.5); ci_(-9,8,4,'#2a2420',2); ci_(9,8,4,'#2a2420',2); ci_(-6,-15,5,'#8a7e74',2); ci_(4,-16,5,'#ffb050',2); g.restore();
  for(const [x,y] of [[70,118],[250,116]]){ g.fillStyle='#4a3626'; g.fillRect(x-1.5,y-18,3,18); halo(x,y-20,11,'rgba(255,180,80,.7)'); g.fillStyle='#ffd27a'; rrect(g,x-3,y-24,6,8,2); g.fill(); g.lineWidth=1.4; g.strokeStyle=O; g.stroke(); }
  sh(110,128,8); g.save(); g.translate(110,124); g.rotate(-.6); g.strokeStyle=O; g.lineWidth=4; g.beginPath(); g.moveTo(0,8); g.lineTo(0,-12); g.stroke(); g.strokeStyle='#6a4a30'; g.lineWidth=2.2; g.stroke(); g.fillStyle='#9a9ea8'; P_([[-10,-10],[0,-15],[10,-10],[0,-12]]); fillS('#9a9ea8',1.8); g.restore(); }
function islThorn(q){ const {g,O,P_,fillS,el,ci_,sh,halo,noHero,islet,bot}=q;
  for(let i=2;i<bot.length-2;i+=2){ const [x,y]=bot[i]; g.strokeStyle=O; g.lineWidth=4; g.beginPath(); g.moveTo(x,y-4); g.quadraticCurveTo(x+7,y+12,x,y+22+(i%5)*3); g.stroke(); g.strokeStyle='#4a3028'; g.lineWidth=2; g.stroke(); if(i%4===0){ ci_(x+2,y+14,3,'#b8304a',1.4); } }
  islet(32,58,.85,()=>{ g.strokeStyle=O; g.lineWidth=3.5; g.beginPath(); g.moveTo(-8,-2); g.quadraticCurveTo(-2,-20,6,-24); g.stroke(); g.strokeStyle='#4a3028'; g.lineWidth=1.8; g.stroke(); ci_(6,-24,4,'#b8304a',1.6); }); islet(290,150,.72);
  if(!noHero){ const gr=g.createRadialGradient(252,34,2,252,34,42); gr.addColorStop(0,'rgba(255,200,210,.9)'); gr.addColorStop(.35,'rgba(255,120,150,.35)'); gr.addColorStop(1,'rgba(255,120,150,0)'); g.fillStyle=gr; g.fillRect(200,0,110,90); ci_(252,34,8,'#ffd8e0',0); }
  g.fillStyle='#6a6470'; g.strokeStyle=O; g.lineWidth=2.6; for(const [x,w,h] of [[112,14,44],[196,16,52]]){ g.fillRect(x-w/2,100-h,w,h); g.strokeRect(x-w/2,100-h,w,h); P_([[x-w/2-2,100-h],[x,100-h-10],[x+w/2+2,100-h]]); fillS('#4a4450',2.4); }
  g.fillStyle='#5a5460'; g.fillRect(124,74,62,26); g.strokeRect(124,74,62,26); g.fillStyle='#1a1014'; g.beginPath(); g.moveTo(146,100); g.lineTo(146,86); g.quadraticCurveTo(155,78,164,86); g.lineTo(164,100); g.closePath(); g.fill(); g.lineWidth=2; g.stroke();
  g.lineCap='round'; for(const [w,col] of [[6,O],[3,'#3a2a24']]){ g.strokeStyle=col; g.lineWidth=w; for(const pts of [[[80,104],[96,70],[118,58],[140,66]],[[230,104],[214,64],[190,48],[168,60]],[[100,110],[140,92],[176,96],[222,112]],[[120,60],[140,38],[166,36],[184,50]]]){ g.beginPath(); g.moveTo(pts[0][0],pts[0][1]); g.bezierCurveTo(pts[1][0],pts[1][1],pts[2][0],pts[2][1],pts[3][0],pts[3][1]); g.stroke(); } }
  g.fillStyle='#d8c8b0'; g.lineWidth=1.2; g.strokeStyle=O; for(const [x,y,a] of [[96,72,-2],[118,60,-1.2],[214,66,-1],[190,50,-2],[150,42,-1.6],[140,92,-1.7],[176,96,-1.4]]){ g.beginPath(); g.moveTo(x-2,y); g.lineTo(x+Math.cos(a)*7,y+Math.sin(a)*7); g.lineTo(x+2,y); g.closePath(); g.fill(); g.stroke(); }
  for(const [x,y,s] of [[104,66,1],[206,56,1.1],[150,40,.9],[128,100,.8],[226,104,.9],[86,108,.8]]){ ci_(x,y,5*s,'#b8304a',1.8); ci_(x-1,y-1,2*s,'#ff7a9a',0); g.fillStyle='#3a5a2a'; g.beginPath(); g.ellipse(x+5*s,y+3*s,4*s,2*s,.5,0,TAU); g.fill(); }
  g.save(); g.beginPath(); g.ellipse(160,98,131,45,0,0,TAU); g.clip(); g.fillStyle='rgba(30,10,20,.55)'; g.beginPath(); g.moveTo(30,142); for(let x=30;x<=290;x+=10) g.lineTo(x,128-((x/10)%2?0:8)-Math.sin(x*.05)*4); g.lineTo(290,150); g.lineTo(30,150); g.closePath(); g.fill(); g.restore(); }
function fxMine(g,t,dt,add,R,F){ if(R()<.25*F.n) add({x:60+R()*200,y:40+R()*80,vx:(R()-.5)*6,vy:6+R()*8,l:4,m:4,r:1+R()*.8,c:'rgba(255,220,170,',k:'dot'}); const p=.5+.5*Math.sin(t*7)*Math.sin(t*3.3); g.fillStyle='rgba(255,170,80,'+(.1+.12*p)+')'; for(const [x,y] of [[70,96],[250,94],[160,86]]){ g.beginPath(); g.arc(x,y,9+p*3,0,TAU); g.fill(); } g.fillStyle='rgba(111,224,208,'+(.08+.08*(1-p))+')'; for(const [x,y] of [[104,78],[218,72]]){ g.beginPath(); g.arc(x,y,8,0,TAU); g.fill(); } }
function fxThorn(g,t,dt,add,R,F){ if(R()<.12*F.n) add({x:R()*320,y:-4,vx:8+R()*10,vy:14+R()*10,l:10,m:10,r:1.6+R(),c:R()<.6?'rgba(200,40,70,':'rgba(255,130,160,',k:'dot'}); const p=.5+.5*Math.sin(t*1.4); g.fillStyle='rgba(255,80,120,'+(.06+.1*p)+')'; g.beginPath(); g.arc(160,70,40,0,TAU); g.fill(); }
