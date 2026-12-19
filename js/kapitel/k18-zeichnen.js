'use strict';
// Kapitel 18 Der Titan: Gelände je Abschnitt (Schulter/Brust/Herz), Adern, Steinschlag, Atmosphäre, Tiefenanzeige, Gegner- und Boss-Zeichnungen, Insel
/* ---------- Gelände (Hooks aus drawTerrain, C.ts = Abschnitt) ---------- */
function terrK18(g,rnd,ph){ if(ph!=='floor') return; const s=C.ts;
  if(s===0){ // Steinhaut der Schulter: große Platten, Moos, alte Runen
    const pts=[]; for(let y=-1;y<=ROWS/2+1;y++) for(let x=-1;x<=COLS/2+1;x++) pts.push([x*T*2+rnd()*T*1.2,y*T*2+rnd()*T*1.2]);
    const W=Math.ceil(COLS/2)+3; g.lineCap='round';
    for(const [w,col] of [[3.2,'rgba(40,44,56,.55)'],[1.2,'rgba(200,205,215,.22)']]){ g.strokeStyle=col; g.lineWidth=w; g.beginPath();
      for(let i=0;i<pts.length;i++){ const [x,y]=pts[i]; for(const j of [i+1,i+W]){ if(!pts[j]||(j===i+1&&(i+1)%W===0)) continue; const q=pts[j], mx=(x+q[0])/2+(rnd()-.5)*10, my=(y+q[1])/2+(rnd()-.5)*10; g.moveTo(x+(w<2?1:0),y+(w<2?1:0)); g.quadraticCurveTo(mx,my,q[0],q[1]); } } g.stroke(); }
    for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]===2) continue; const x=c*T, y=r*T, nearA=gAt(c-1,r)===2||gAt(c+1,r)===2;
      if(rnd()<(nearA?.55:.12)){ g.fillStyle=rnd()<.5?'rgba(110,160,80,.42)':'rgba(80,130,70,.38)'; for(let k=0;k<4;k++){ g.beginPath(); g.ellipse(x+rnd()*T,y+rnd()*T,5+rnd()*9,3+rnd()*5,rnd()*3,0,TAU); g.fill(); } }
      if(rnd()<.05){ g.fillStyle='rgba(20,22,30,.25)'; g.beginPath(); g.ellipse(x+T/2,y+T/2,8+rnd()*6,5,rnd()*3,0,TAU); g.fill(); } }
    const rc=1+((rnd()*2)|0); for(let k=0;k<rc;k++){ const x=T*2+rnd()*(RW-T*4), y=T*3+rnd()*(RH-T*7), R=T*(1.1+rnd()*.6); g.strokeStyle='rgba(255,210,122,.16)'; g.lineWidth=2.4; g.beginPath(); g.arc(x,y,R,0,TAU); g.stroke(); g.beginPath(); g.arc(x,y,R*.72,0,TAU); g.stroke(); g.lineWidth=1.8; g.beginPath(); for(let q=0;q<12;q++){ const a=q*TAU/12; g.moveTo(x+Math.cos(a)*R*.76,y+Math.sin(a)*R*.76); g.lineTo(x+Math.cos(a)*R*(q%3?.9:.98),y+Math.sin(a)*R*(q%3?.9:.98)); } g.moveTo(x-R*.4,y); g.lineTo(x,y-R*.45); g.lineTo(x+R*.4,y); g.lineTo(x,y+R*.45); g.closePath(); g.stroke(); } }
  else if(s===1){ // Inneres: Basalt mit Fasern, die zum Herzen laufen
    g.strokeStyle='rgba(120,90,80,.14)'; g.lineWidth=1.4; g.beginPath(); for(let k=0;k<26;k++){ let x=rnd()*RW, y=-10; g.moveTo(x,y); for(let q=0;q<9;q++){ const nx=x+(rnd()-.5)*40, ny=y+RH/8; g.quadraticCurveTo(x+(rnd()-.5)*30,y+RH/16,nx,ny); x=nx; y=ny; } } g.stroke();
    for(let k=0;k<7;k++){ const x=rnd()*RW, y=rnd()*RH, R=40+rnd()*50, gr=g.createRadialGradient(x,y,2,x,y,R); gr.addColorStop(0,'rgba(255,150,60,.1)'); gr.addColorStop(1,'rgba(255,150,60,0)'); g.fillStyle=gr; g.fillRect(x-R,y-R,R*2,R*2); }
    for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]!==0||rnd()>.06) continue; const x=c*T+rnd()*T, y=r*T+rnd()*T; g.fillStyle='rgba(255,200,120,.35)'; g.beginPath(); g.moveTo(x,y-5); g.lineTo(x+2.4,y); g.lineTo(x,y+2); g.lineTo(x-2.4,y); g.closePath(); g.fill(); } }
  else { // Herzkammer: facettierter Kristallboden mit goldenen Rissen
    for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ if(grid[r][c]===2) continue; const x=c*T, y=r*T, d=rnd()<.5; g.fillStyle='rgba(255,120,110,'+(.03+rnd()*.06)+')'; g.beginPath(); if(d){ g.moveTo(x,y); g.lineTo(x+T,y); g.lineTo(x,y+T); } else { g.moveTo(x+T,y); g.lineTo(x+T,y+T); g.lineTo(x,y); } g.closePath(); g.fill(); g.fillStyle='rgba(10,0,6,'+(.05+rnd()*.08)+')'; g.beginPath(); if(d){ g.moveTo(x+T,y); g.lineTo(x+T,y+T); g.lineTo(x,y+T); } else { g.moveTo(x,y); g.lineTo(x,y+T); g.lineTo(x+T,y+T); } g.closePath(); g.fill(); }
    g.strokeStyle='rgba(255,180,90,.22)'; g.lineWidth=1.4; g.beginPath(); for(let k=0;k<14;k++){ let x=rnd()*RW, y=rnd()*RH; g.moveTo(x,y); for(let q=0;q<4;q++){ x+=(rnd()-.5)*60; y+=(rnd()-.5)*60; g.lineTo(x,y); } } g.stroke();
    g.fillStyle='rgba(40,10,40,.35)'; for(let k=0;k<6;k++){ const x=rnd()*RW, y=rnd()*RH; for(let q=0;q<5;q++){ g.beginPath(); g.ellipse(x+rnd()*30-15,y+rnd()*20-10,4+rnd()*8,2+rnd()*4,rnd()*3,0,TAU); g.fill(); } } } }
function waterK18(g,x,y,c,r,rnd){ const s=C.ts, top=gAt(c,r-1)!==2, lf=gAt(c-1,r)!==2&&c>0, rt=gAt(c+1,r)!==2&&c<COLS-1;
  if(s===0){ const gr=g.createLinearGradient(0,y,0,y+T); gr.addColorStop(0,'#9cc4ec'); gr.addColorStop(1,'#86b0e0'); g.fillStyle=gr; g.fillRect(x,y,T,T);
    if(rnd()<.5){ g.fillStyle='rgba(255,255,255,.55)'; const cx0=x+6+rnd()*28, cy0=y+10+rnd()*24; g.beginPath(); g.ellipse(cx0,cy0,7+rnd()*5,2.6,0,0,TAU); g.ellipse(cx0+5,cy0-1.5,4,2.4,0,0,TAU); g.fill(); }
    if(rnd()<.18){ g.fillStyle='rgba(70,110,80,.35)'; g.beginPath(); g.ellipse(x+rnd()*T,y+rnd()*T,6,2,0,0,TAU); g.fill(); }
    if(top){ g.fillStyle='#4a4e5a'; g.fillRect(x,y,T,8); g.fillStyle='#2e3240'; g.fillRect(x,y+8,T,5); g.strokeStyle='#5f8a4a'; g.lineWidth=2; g.beginPath(); for(let k=0;k<2;k++){ const vx=x+6+rnd()*28; g.moveTo(vx,y+10); g.quadraticCurveTo(vx+3,y+16,vx+1,y+20+rnd()*8); } g.stroke(); }
    g.fillStyle='rgba(40,50,80,.25)'; if(lf) g.fillRect(x,y,7,T); if(rt) g.fillRect(x+T-7,y,7,T);
    g.strokeStyle='rgba(40,44,56,.85)'; g.lineWidth=3; g.beginPath(); if(lf){ g.moveTo(x+1.5,y); g.lineTo(x+1.5,y+T); } if(rt){ g.moveTo(x+T-1.5,y); g.lineTo(x+T-1.5,y+T); } if(gAt(c,r+1)!==2&&r<ROWS-1){ g.moveTo(x,y+T-1.5); g.lineTo(x+T,y+T-1.5); } g.stroke(); return; }
  const gr=g.createLinearGradient(0,y,0,y+T); gr.addColorStop(0,s===2?'#5a140a':'#3a180c'); gr.addColorStop(1,s===2?'#2a0604':'#1a0a06'); g.fillStyle=gr; g.fillRect(x,y,T,T);
  if(top){ g.fillStyle='rgba(0,0,0,.55)'; g.fillRect(x,y,T,9); }
  g.strokeStyle=s===2?'rgba(255,120,50,.7)':'rgba(255,170,70,.55)'; g.lineWidth=1.8; g.beginPath(); const sx=x+rnd()*T; g.moveTo(sx,y+10); g.lineTo(sx+rnd()*16-8,y+22); g.lineTo(sx+rnd()*20-10,y+T); g.stroke();
  g.fillStyle='rgba(255,180,80,.5)'; for(let k=0;k<2;k++){ g.beginPath(); g.arc(x+4+rnd()*32,y+14+rnd()*22,1+rnd()*1.2,0,TAU); g.fill(); } }
function wallK18(g,x,y,c,r,rnd){ const s=C.ts, top=y-FACE, up=gAt(c,r-1)!==1, face=gAt(c,r+1)!==1;
  if(s===0){ g.fillStyle='#8a8f9a'; g.fillRect(x,top,T,T); g.strokeStyle='rgba(40,44,56,.45)'; g.lineWidth=1.4; g.beginPath(); g.moveTo(x+T*.5,top); g.lineTo(x+T*.45,top+T); g.moveTo(x,top+T*.55); g.lineTo(x+T,top+T*.5); g.stroke(); if(up){ g.fillStyle='#d8b060'; g.fillRect(x,top+4,T,2.4); g.fillStyle='rgba(95,138,74,.8)'; for(let k=0;k<3;k++){ g.beginPath(); g.ellipse(x+rnd()*T,top+2,4+rnd()*4,2.4,0,0,TAU); g.fill(); } } if(face){ g.fillStyle='#555a66'; g.fillRect(x,y+T-FACE,T,FACE); g.fillStyle='rgba(255,210,122,.35)'; g.fillRect(x+T*.5-1,y+T-FACE+2,2,FACE-4); } return; }
  if(s===1){ const L=gAt(c-1,r)===1, Rr=gAt(c+1,r)===1, U=gAt(c,r-1)===1, D=gAt(c,r+1)===1, x0=x+(L?-1:5), x1=x+T-(Rr?-1:5), y0=top+(U?-1:5), y1=top+T-(D?-1:3);
    g.fillStyle='#3a3036'; g.fillRect(x,top,T,T); rrect(g,x0,y0,x1-x0,y1-y0,L||Rr?6:11); const gr=g.createLinearGradient(0,y0,0,y1); gr.addColorStop(0,'#f2e8d4'); gr.addColorStop(.55,'#d8cbb2'); gr.addColorStop(1,'#a8987c'); g.fillStyle=gr; g.fill(); g.lineWidth=2.4; g.strokeStyle=OUT; g.stroke();
    g.strokeStyle='rgba(255,255,255,.45)'; g.lineWidth=2; g.beginPath(); g.moveTo(x0+6,y0+5); g.lineTo(x1-6,y0+5); g.stroke();
    g.strokeStyle='rgba(120,95,60,.4)'; g.lineWidth=1.2; g.beginPath(); for(let k=0;k<2;k++){ const yy=y0+10+rnd()*(y1-y0-14); g.moveTo(x0+4,yy); g.quadraticCurveTo((x0+x1)/2,yy+(rnd()-.5)*5,x1-4,yy); } g.stroke();
    if(rnd()<.5){ g.strokeStyle='rgba(255,180,80,.6)'; g.lineWidth=1.5; g.beginPath(); g.moveTo(x0+4+rnd()*8,y1-2); g.bezierCurveTo(x+T*.4,y0+T*.5,x+T*.7,y0+T*.4,x1-4,y0+6); g.stroke(); } return; }
  g.fillStyle='#2a1830'; g.fillRect(x,top,T,T); g.lineCap='round'; for(const [w,col] of [[6,'#120a16'],[3.4,'#3e2448']]){ g.strokeStyle=col; g.lineWidth=w; g.beginPath(); for(let k=0;k<3;k++){ const sx=x+rnd()*T; g.moveTo(sx,top); g.bezierCurveTo(sx+rnd()*20-10,top+T*.35,sx+rnd()*20-10,top+T*.7,x+rnd()*T,top+T); } g.stroke(); }
  g.fillStyle='rgba(200,120,255,.7)'; for(let k=0;k<2;k++){ g.beginPath(); g.arc(x+4+rnd()*32,top+4+rnd()*30,1.4+rnd()*1.4,0,TAU); g.fill(); } if(face){ g.fillStyle='#1c1020'; g.fillRect(x,y+T-FACE,T,FACE); } }
function rockK18(g,x,y,rnd){ const s=C.ts; g.fillStyle='rgba(10,5,15,.3)'; g.beginPath(); g.ellipse(x+3,y+12,T*.45,T*.18,0,0,TAU); g.fill();
  if(s===0){ g.fillStyle='#9aa0aa'; g.strokeStyle=OUT; g.lineWidth=3; g.beginPath(); g.moveTo(x-14,y+12); g.lineTo(x-13,y-16); g.lineTo(x-6,y-22); g.lineTo(x+2,y-17); g.lineTo(x+8,y-24); g.lineTo(x+14,y-15); g.lineTo(x+14,y+12); g.closePath(); g.fill(); g.stroke();
    g.fillStyle='rgba(40,44,56,.25)'; g.fillRect(x+5,y-16,8,27); g.strokeStyle='rgba(255,210,122,.6)'; g.lineWidth=1.6; g.beginPath(); g.arc(x-1,y-2,5,0,TAU); g.moveTo(x-1,y-8); g.lineTo(x-1,y+4); g.stroke(); g.fillStyle='rgba(110,160,80,.85)'; g.beginPath(); g.ellipse(x-6,y-19,5,2.6,-.3,0,TAU); g.ellipse(x+9,y-20,4,2.2,.4,0,TAU); g.fill(); return; }
  const cols=s===1?['#ffd27a','#c8903a','#fff2c0']:['#ff6a5a','#a81a2a','#ffc0a0'];
  for(const [dx,h,w] of [[-8,16,6],[7,19,6],[0,26,7.5]]){ g.beginPath(); g.moveTo(x+dx-w,y+10); g.lineTo(x+dx-w,y+10-h*.7); g.lineTo(x+dx,y+10-h-4); g.lineTo(x+dx+w,y+10-h*.7); g.lineTo(x+dx+w,y+10); g.closePath(); const gr=g.createLinearGradient(x+dx-w,0,x+dx+w,0); gr.addColorStop(0,cols[2]); gr.addColorStop(.5,cols[0]); gr.addColorStop(1,cols[1]); g.fillStyle=gr; g.fill(); g.strokeStyle=OUT; g.lineWidth=2.6; g.stroke(); }
  g.fillStyle='rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(x-3,y-8,1.6,5,.2,0,TAU); g.fill(); }
function dekoK18(g,x,y,k,rnd){ const s=C.ts;
  if(s===0){ if(k<.4){ g.strokeStyle='#6f9a52'; g.lineWidth=2.2; g.lineCap='round'; g.beginPath(); g.moveTo(x-3,y); g.lineTo(x-5,y-6); g.moveTo(x,y); g.lineTo(x,y-8); g.moveTo(x+3,y); g.lineTo(x+5,y-6); g.stroke(); }
    else if(k<.55){ g.fillStyle=rnd()<.5?'#fff4d0':'#c8d8ff'; for(let p=0;p<5;p++){ g.beginPath(); g.arc(x+Math.cos(p*1.26)*2.4,y+Math.sin(p*1.26)*2.4,1.7,0,TAU); g.fill(); } g.fillStyle='#e0a840'; g.beginPath(); g.arc(x,y,1.2,0,TAU); g.fill(); }
    else if(k<.8){ g.fillStyle='#8a8f9a'; g.strokeStyle='rgba(40,44,56,.55)'; g.lineWidth=1.3; g.beginPath(); g.ellipse(x,y,3.6,2.6,0,0,TAU); g.fill(); g.stroke(); } return; }
  if(s===1){ if(k<.3){ g.fillStyle='#d8cbb2'; g.strokeStyle='rgba(60,40,30,.6)'; g.lineWidth=1.2; g.save(); g.translate(x,y); g.rotate(rnd()*3); g.beginPath(); g.ellipse(0,0,5,1.8,0,0,TAU); g.fill(); g.stroke(); g.restore(); }
    else if(k<.5){ g.fillStyle='rgba(255,190,90,.45)'; g.beginPath(); g.arc(x,y,1.4,0,TAU); g.fill(); } return; }
  if(k<.3){ g.fillStyle='#ff7a6a'; g.strokeStyle=OUT; g.lineWidth=1.2; g.beginPath(); g.moveTo(x,y-6); g.lineTo(x+2.6,y); g.lineTo(x,y+2); g.lineTo(x-2.6,y); g.closePath(); g.fill(); g.stroke(); }
  else if(k<.5){ g.fillStyle='rgba(60,20,70,.5)'; g.beginPath(); g.ellipse(x,y,5,2.4,rnd()*3,0,TAU); g.fill(); } }
function bushK18(g,x,y,r){ const s=C.ts;
  if(s===0){ g.fillStyle='#5f7a4a'; g.strokeStyle=OUT; g.lineWidth=2.4; g.beginPath(); g.ellipse(x,y,r*.9,r*.6,0,0,TAU); g.fill(); g.stroke(); g.fillStyle='#8aa86a'; g.beginPath(); g.ellipse(x-r*.2,y-r*.15,r*.45,r*.25,0,0,TAU); g.fill(); return; }
  g.lineCap='round'; for(const [w,col] of [[5,OUT],[2.6,s===1?'#d8cbb2':'#3e2448']]){ g.strokeStyle=col; g.lineWidth=w; for(let k=0;k<4;k++){ const a=-Math.PI/2+(k-1.5)*.45; g.beginPath(); g.moveTo(x,y+r*.4); g.quadraticCurveTo(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.3,x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.1); g.stroke(); } } }
/* ---------- Bodenebene: Adern, Kipp-Warnung, Steinschlag-Schatten, Zecken, Milben ---------- */
function veinPath(v){ if(!v.path){ const p=new Path2D(); v.p.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1])); v.path=p; } return v.path; }
function drawK18G(){ if(!C.titan) return; const t=G.time, H=G.hb;
  if(G.vn){ const hot=C.ts===2; cx.lineCap='round'; cx.lineJoin='round';
    for(const v of G.vn){ const P2=veinPath(v), next=H&&H.k===v.s, ch=next?clamp(1-H.t/1,0,1):0, fl=H&&H.fl>0&&H.fs===v.s?H.fl/.45:0;
      cx.strokeStyle='rgba(20,6,6,.55)'; cx.lineWidth=20; cx.stroke(P2);
      cx.strokeStyle=hot?'rgba(110,26,18,.85)':'rgba(96,52,28,.85)'; cx.lineWidth=14; cx.stroke(P2);
      cx.strokeStyle=hot?'rgba(255,110,60,'+(.18+ch*.65)+')':'rgba(255,190,90,'+(.16+ch*.65)+')'; cx.lineWidth=4+ch*7; cx.stroke(P2);
      if(ch>0){ cx.setLineDash([10,14]); cx.lineDashOffset=-t*120; cx.strokeStyle='rgba(255,245,200,'+(.35+ch*.55)+')'; cx.lineWidth=3+ch*2; cx.stroke(P2); cx.setLineDash([]); }
      if(fl>0){ cx.strokeStyle='rgba(255,240,190,'+fl+')'; cx.lineWidth=24; cx.stroke(P2); cx.strokeStyle='rgba(255,255,255,'+fl+')'; cx.lineWidth=10; cx.stroke(P2); } } }
  if(G.tq){ const q=G.tq, p=1-q.t/q.w, a=.25+.35*p+.15*Math.sin(t*20); cx.strokeStyle='rgba(255,220,140,'+a+')'; cx.lineWidth=6; cx.lineCap='round'; cx.lineJoin='round';
    for(let r=0;r<4;r++) for(let k=0;k<3;k++){ const y=RH*(.2+r*.2), x=RW/2+q.dx*(((t*120+k*70)%210)-105); cx.beginPath(); cx.moveTo(x-q.dx*12,y-16); cx.lineTo(x+q.dx*6,y); cx.lineTo(x-q.dx*12,y+16); cx.stroke(); } }
  for(const d of G.tr){ if(d.t>=d.warn) continue; const p=clamp(d.t/d.warn,0,1); if(p<=0) continue; cx.fillStyle='rgba(20,10,20,'+(.12+.35*p)+')'; cx.beginPath(); cx.ellipse(d.x,d.y,d.r*(.4+.6*p),d.r*.75*(.4+.6*p),0,0,TAU); cx.fill(); cx.strokeStyle='rgba(255,90,60,'+(.35+.4*p)+')'; cx.lineWidth=2.4; cx.setLineDash([7,6]); cx.beginPath(); cx.ellipse(d.x,d.y,d.r,d.r*.75,0,0,TAU); cx.stroke(); cx.setLineDash([]); }
  for(const e of G.en){ if(e.dead) continue;
    if(e.type==='wtick'&&e.st==='swell'){ const p=e.sw||0; cx.fillStyle='rgba(160,60,220,'+(.08+.18*p)+')'; cx.beginPath(); cx.arc(e.x,e.y,88*p,0,TAU); cx.fill(); cx.strokeStyle='rgba(200,120,255,'+(.4+.4*Math.sin(t*30))+')'; cx.lineWidth=3; cx.setLineDash([8,6]); cx.beginPath(); cx.arc(e.x,e.y,88,0,TAU); cx.stroke(); cx.setLineDash([]); }
    if(e.type==='smite'&&e.st==='aim'){ const p=1-Math.max(0,e.t)/.45; cx.save(); cx.translate(e.x,e.y); cx.rotate(e.da); warnBand(rayLen(e.x,e.y,e.da,175),e.r*1.8,p); cx.restore(); } } }
/* ---------- Über den Figuren: fallende Felsen ---------- */
function drawK18O(){ if(!C.titan||!G.tr.length) return; const s=C.ts;
  for(const d of G.tr){ if(d.t<0) continue; if(d.t<d.warn){ const p=d.t/d.warn, h=(1-p)*(1-p)*460; cx.save(); cx.translate(d.x,d.y-h-14); cx.rotate(d.rot+p*3); cx.fillStyle=s===2?'#a83a3a':'#8a8f9a'; cx.strokeStyle=OUT; cx.lineWidth=3; cx.beginPath(); cx.moveTo(-15,-6); cx.lineTo(-6,-15); cx.lineTo(10,-12); cx.lineTo(16,2); cx.lineTo(6,14); cx.lineTo(-12,10); cx.closePath(); cx.fill(); cx.stroke(); cx.fillStyle='rgba(255,255,255,.2)'; cx.beginPath(); cx.moveTo(-6,-12); cx.lineTo(8,-9); cx.lineTo(0,-3); cx.closePath(); cx.fill(); cx.restore(); }
    else { const p=(d.t-d.warn)/.7; cx.strokeStyle='rgba(230,220,200,'+(.5*(1-p))+')'; cx.lineWidth=5*(1-p)+1; cx.beginPath(); cx.ellipse(d.x,d.y,d.r*(1+p*.6),d.r*.75*(1+p*.6),0,0,TAU); cx.stroke(); } } }
/* ---------- Atmosphäre, Herzschlag-Licht, Abschnitts-Titel, Tiefenanzeige ---------- */
function drawK18A(){ if(!C.titan) return; const t=G.time, s=C.ts, H=G.hb;
  if(!lite){ cx.beginPath(); for(let i=0;i<(s===0?18:24);i++){ const sp=(s===0?30:14)+(i%5)*6, x=((i*149.3+Math.sin(t*.6+i)*26)%RW+RW)%RW, y=RH+20-((i*91.7+t*sp)%(RH+40)), r=s===0?1+(i%3)*.5:.9+(i%3)*.6; cx.moveTo(x+r,y); cx.arc(x,y,r,0,TAU); }
    cx.fillStyle=s===0?'rgba(255,255,255,.5)':s===1?'rgba(255,200,110,.7)':'rgba(255,140,90,.75)'; cx.fill();
    if(s===0){ cx.fillStyle='rgba(255,255,255,.1)'; cx.beginPath(); for(let i=0;i<4;i++){ const x=(i%2?RW-30:30)+Math.sin(t*.4+i)*16, y=RH+60-((i*233+t*(22+i*5))%(RH+140)); cx.moveTo(x+60,y); cx.ellipse(x,y,60,16,0,0,TAU); } cx.fill(); } }
  const vk='ti'+s; if(!G.vig||G.vig.w!==RW||G.vig.k!==vk){ const gr=cx.createRadialGradient(RW/2,RH*.5,RH*.28,RW/2,RH*.5,RH*.8), c0=s===0?'20,26,48':s===1?'12,6,10':'20,4,8'; gr.addColorStop(0,'rgba('+c0+',0)'); gr.addColorStop(1,'rgba('+c0+','+(s===0?.3:.38)+')'); G.vig={w:RW,g:gr,k:vk}; } cx.fillStyle=G.vig.g; cx.fillRect(0,0,RW,RH);
  if(H&&H.fl>0){ cx.fillStyle=(s===2?'rgba(255,60,40,':'rgba(255,170,60,')+(.12*H.fl/.45)+')'; cx.fillRect(0,0,RW,RH); }
  if(G.tsec&&G.tsec.t<3.4){ const q=G.tsec, a=clamp(Math.min(q.t/.5,(3.4-q.t)/.7),0,1); cx.save(); cx.globalAlpha=a; cx.textAlign='center'; cx.fillStyle='rgba(10,6,12,.45)'; cx.fillRect(0,RH*.36-34,RW,66); cx.font='700 30px Fredoka, ui-rounded, sans-serif'; cx.lineWidth=5; cx.strokeStyle=OUT; cx.strokeText(TI_SEC[q.s],RW/2,RH*.36+2); cx.fillStyle=['#e8eef8','#ffe2a8','#ffb0a0'][q.s]; cx.fillText(TI_SEC[q.s],RW/2,RH*.36+2);
    cx.font='600 14px Fredoka, ui-rounded, sans-serif'; cx.fillStyle='rgba(255,240,210,.85)'; cx.fillText(['Der Abstieg beginnt','Unter den Rippen schlägt etwas','Ganz unten wartet der Welk'][q.s],RW/2,RH*.36+24); cx.restore(); }
  if(!G.mode&&chap().titan) tiGauge(); }
function tiGauge(){ const n=chap().rooms.length, p=clamp((sr18()+(G.phase==='door'?.6:0))/(n-1),0,1), x0=10, y=-B-FACE+9, w=RW/2-54, seg=[[0,9],[9,17],[17,n]], cl=['#b0b6c0','#ffd27a','#ff6a5a'];
  cx.save(); cx.lineJoin='round'; cx.lineCap='round'; cx.fillStyle='rgba(20,14,24,.6)'; rrect(cx,x0-4,y-7,w+8,14,7); cx.fill();
  for(let k=0;k<3;k++){ const a=x0+seg[k][0]/n*w, b=x0+seg[k][1]/n*w; cx.fillStyle=cl[k]; cx.globalAlpha=.55; rrect(cx,a+1,y-3,b-a-2,6,3); cx.fill(); }
  cx.globalAlpha=1; const mx=x0+p*w, hb=G.hb?Math.max(0,G.hb.fl/.45):0; cx.fillStyle='rgba(255,90,70,'+(.6+.4*hb)+')'; cx.beginPath(); cx.arc(x0+w-2,y,3.4+hb*1.6,0,TAU); cx.fill();
  cx.fillStyle='#7fd860'; cx.strokeStyle=OUT; cx.lineWidth=1.8; cx.beginPath(); cx.arc(mx,y,5,0,TAU); cx.fill(); cx.stroke(); cx.restore(); }
/* ---------- Gegner ---------- */
function eye18(x,y,r,c,glow){ ell(x,y,r,r*1.05,'#140c10',0); ell(x,y,r*.55,r*.6,c,0); if(glow){ cx.fillStyle=c+'55'; cx.beginPath(); cx.arc(x,y,r*1.9,0,TAU); cx.fill(); } }
Object.assign(DR,{
  rsent(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time+e.id, cast=e.st==='cast', s=1+e.sq*.12, warm=cast?1:0;
    cx.fillStyle='rgba(0,0,0,.3)'; cx.beginPath(); cx.ellipse(0,r*.85,r*1.2,r*.32,0,0,TAU); cx.fill(); cx.scale(s,2-s);
    cx.beginPath(); cx.moveTo(-r*.9,r*.85); cx.lineTo(-r*.6,-r*1.5); cx.lineTo(0,-r*1.9); cx.lineTo(r*.6,-r*1.5); cx.lineTo(r*.9,r*.85); cx.closePath(); cx.fillStyle=F(col); cx.fill(); cx.lineWidth=3; cx.strokeStyle=OUT; cx.stroke();
    if(fl) return; cx.fillStyle='rgba(40,44,56,.3)'; cx.beginPath(); cx.moveTo(r*.15,-r*1.75); cx.lineTo(r*.6,-r*1.5); cx.lineTo(r*.9,r*.85); cx.lineTo(r*.3,r*.85); cx.closePath(); cx.fill();
    cx.fillStyle='rgba(110,160,80,.9)'; cx.beginPath(); cx.ellipse(-r*.3,-r*1.6,r*.35,r*.15,-.4,0,TAU); cx.ellipse(r*.25,-r*1.7,r*.25,r*.12,.3,0,TAU); cx.fill();
    cx.strokeStyle='rgba(255,210,122,'+(.45+.5*warm)+')'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.4,r*.1); cx.lineTo(r*.4,r*.1); cx.moveTo(0,r*.1); cx.lineTo(0,r*.6); cx.moveTo(-r*.25,r*.45); cx.lineTo(r*.25,r*.45); cx.stroke();
    eye18(0,-r*.75,r*.32,cast?'#fff2c0':'#ffd27a',cast);
    for(let k=0;k<3;k++){ const a=t*1.6+k*TAU/3, x=Math.cos(a)*r*1.25, y=-r*.75+Math.sin(a)*r*.4; cx.fillStyle='rgba(255,210,122,'+(.5+.4*warm)+')'; cx.save(); cx.translate(x,y); cx.rotate(a); cx.fillRect(-2.5,-2.5,5,5); cx.restore(); } },
  smite(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time*12+e.id, mv=Math.hypot(e.vx,e.vy)>10, am=e.st==='aim';
    cx.fillStyle='rgba(0,0,0,.28)'; cx.beginPath(); cx.ellipse(0,r*.7,r*1.25,r*.32,0,0,TAU); cx.fill(); cx.scale(e.face||1,1);
    cx.strokeStyle=OUT; cx.lineWidth=2.6; cx.lineCap='round'; for(let k=0;k<3;k++) for(const sd of [-1,1]){ const w=mv?Math.sin(t+k*2+sd)*r*.25:0, bx=(k-1)*r*.55; cx.beginPath(); cx.moveTo(bx,r*.1*sd+r*.15); cx.lineTo(bx+w+sd*r*.1,r*.15+sd*r*.75); cx.stroke(); }
    ell(0,0,r*1.15,r*.8,F(col),2.6); if(fl) return;
    cx.fillStyle='rgba(110,160,80,.85)'; cx.beginPath(); cx.ellipse(-r*.3,-r*.3,r*.4,r*.22,-.2,0,TAU); cx.fill(); cx.strokeStyle='rgba(30,30,40,.4)'; cx.lineWidth=1.3; cx.beginPath(); cx.moveTo(-r*.2,-r*.75); cx.lineTo(r*.1,r*.75); cx.moveTo(-r*.8,0); cx.lineTo(r*.9,-r*.1); cx.stroke();
    ell(r*.75,-r*.1,r*.16,r*.16,am?'#ff4a2a':'#ffd27a',0); ell(r*.45,-r*.2,r*.12,r*.12,am?'#ff4a2a':'#ffd27a',0); },
  wtick(e,col,fl){ const r=e.r, F=c=>fl?'#fff':c, t=G.time*10+e.id, sw=e.st==='swell'?(e.sw||0):0, mv=Math.hypot(e.vx,e.vy)>10, bs=1+sw*.55+(sw>0?Math.sin(G.time*40)*.04*sw:0);
    cx.fillStyle='rgba(0,0,0,.3)'; cx.beginPath(); cx.ellipse(0,r*.85,r*1.3*bs,r*.32,0,0,TAU); cx.fill(); cx.scale(e.face||1,1);
    cx.strokeStyle=OUT; cx.lineWidth=2.4; cx.lineCap='round'; for(let k=0;k<4;k++) for(const sd of [-1,1]){ const w=mv?Math.sin(t+k*1.6+sd)*r*.2:0, bx=r*.6-k*r*.25; cx.beginPath(); cx.moveTo(bx,sd*r*.2); cx.quadraticCurveTo(bx+sd*r*.1,sd*r*.6,bx+w-r*.1,sd*r*1.05); cx.stroke(); }
    cx.save(); cx.translate(-r*.25,0); cx.scale(bs,bs); ell(0,0,r*.95,r*.82,F(col),2.8); if(!fl){ cx.fillStyle='rgba(20,10,20,.4)'; cx.beginPath(); cx.ellipse(r*.1,r*.25,r*.7,r*.4,0,0,TAU); cx.fill();
      for(let k=0;k<5;k++){ const a=k*1.25+e.id, px=Math.cos(a)*r*.5, py=Math.sin(a)*r*.45; const gl=sw>0?1:.6+.3*Math.sin(G.time*3+k); cx.fillStyle='rgba(255,140,50,'+gl+')'; cx.beginPath(); cx.arc(px,py,r*.14+sw*r*.08,0,TAU); cx.fill(); } } cx.restore();
    ell(r*.75,0,r*.32,r*.3,F('#2a1a2a'),2.4); if(!fl){ ell(r*.85,-r*.1,r*.07,r*.07,'#c87aff',0); cx.strokeStyle=OUT; cx.lineWidth=2; cx.beginPath(); cx.moveTo(r*1.02,-r*.12); cx.lineTo(r*1.22,-r*.2); cx.moveTo(r*1.02,r*.12); cx.lineTo(r*1.22,r*.2); cx.stroke(); } },
  pulsl(e,col,fl){ const r=e.r, t=G.time+e.id, H=G.hb, pre=H?clamp(1-H.t/.6,0,1):0, gl=Math.max(e.gl||0,pre*.7), bob=Math.sin(t*2.2)*4;
    cx.fillStyle='rgba(0,0,0,.22)'; cx.beginPath(); cx.ellipse(0,r*1.3,r*.9,r*.22,0,0,TAU); cx.fill(); cx.translate(0,-r*.5+bob);
    if(!fl){ const g=cx.createRadialGradient(0,0,2,0,0,r*(2+gl)); g.addColorStop(0,'rgba(255,220,140,'+(.35+gl*.4)+')'); g.addColorStop(1,'rgba(255,220,140,0)'); cx.fillStyle=g; cx.beginPath(); cx.arc(0,0,r*(2+gl),0,TAU); cx.fill(); }
    const sc=1+e.sq*.15+gl*.12; cx.scale(sc,sc); cx.beginPath(); for(let k=0;k<6;k++){ const a=k*Math.PI/3+t*.3; cx.lineTo(Math.cos(a)*r*.9,Math.sin(a)*r*.9); } cx.closePath(); cx.fillStyle=fl?'#fff':col; cx.fill(); cx.lineWidth=2.8; cx.strokeStyle=OUT; cx.stroke();
    if(fl) return; cx.fillStyle='rgba(255,255,255,.75)'; cx.beginPath(); cx.moveTo(-r*.3,-r*.5); cx.lineTo(r*.1,-r*.6); cx.lineTo(-r*.1,-r*.1); cx.closePath(); cx.fill(); ell(0,0,r*.32,r*.32,gl>.5?'#fff':'#ff9a3a',0);
    for(let k=0;k<3;k++){ const a=t*2+k*TAU/3, x=Math.cos(a)*r*1.35, y=Math.sin(a)*r*.6; cx.fillStyle='#c8903a'; cx.strokeStyle=OUT; cx.lineWidth=1.6; cx.beginPath(); cx.moveTo(x,y-5); cx.lineTo(x+3,y); cx.lineTo(x,y+5); cx.lineTo(x-3,y); cx.closePath(); cx.fill(); cx.stroke(); } },
  tweak(e,col,fl){ if(e.v===2) drawEye18(e,fl); else { cx.scale(1.35,1.35); drawScar18(e,fl); } },
  boss18(e,col,fl){ cx.scale(1.2,1.2); drawWelk(e,fl); }
});
function drawScar18(e,fl){ const r=e.r, t=G.time, half=e.hp<e.maxHp*.5, gl=e.gl||0, F=c=>fl?'#fff':c;
  cx.strokeStyle='rgba(255,210,122,'+(.3+gl*.4)+')'; cx.lineWidth=3; cx.beginPath(); cx.ellipse(0,r*.6,r*2.1,r*.8,0,0,TAU); cx.stroke(); cx.lineWidth=2; cx.beginPath(); for(let k=0;k<16;k++){ const a=k*TAU/16+t*.15; cx.moveTo(Math.cos(a)*r*1.85,r*.6+Math.sin(a)*r*.7); cx.lineTo(Math.cos(a)*r*2.05,r*.6+Math.sin(a)*r*.78); } cx.stroke();
  ell(0,r*.6,r*1.5,r*.55,F('#555a66'),3); ell(0,r*.5,r*1.25,r*.42,F('#3c404c'),0);
  const s=1+e.sq*.05; cx.save(); cx.scale(s,s); cx.beginPath(); cx.moveTo(0,-r*1.7); cx.lineTo(r*.75,-r*.3); cx.lineTo(r*.5,r*.6); cx.lineTo(-r*.5,r*.6); cx.lineTo(-r*.75,-r*.3); cx.closePath(); const g=cx.createLinearGradient(-r,0,r,0); g.addColorStop(0,F('#fff2c0')); g.addColorStop(.5,F(half?'#d8a8ff':'#ffd27a')); g.addColorStop(1,F('#c8903a')); cx.fillStyle=g; cx.fill(); cx.lineWidth=3.4; cx.strokeStyle=OUT; cx.stroke();
  if(!fl){ cx.strokeStyle='#2a1030'; cx.lineWidth=3; cx.beginPath(); cx.moveTo(-r*.1,-r*1.5); cx.lineTo(r*.15,-r*.9); cx.lineTo(-r*.2,-r*.4); cx.lineTo(r*.1,r*.2); cx.moveTo(r*.15,-r*.9); cx.lineTo(r*.5,-r*.6); cx.stroke(); cx.strokeStyle='rgba(200,120,255,'+(.6+.4*Math.sin(t*6))+')'; cx.lineWidth=1.6; cx.stroke();
    cx.lineCap='round'; for(let k=0;k<5;k++){ const a=Math.PI*(.15+k*.17), w=Math.sin(t*2+k)*.1; for(const [lw,c2] of [[r*.2,OUT],[r*.12,'#3e2448']]){ cx.strokeStyle=c2; cx.lineWidth=lw; cx.beginPath(); cx.moveTo(Math.cos(a)*r*1.4,r*.5+Math.sin(a)*r*.3); cx.quadraticCurveTo(Math.cos(a+w)*r*.9,-r*.2,Math.cos(a)*r*.25*(k%2?1:-1),-r*(.6+k*.15)); cx.stroke(); } }
    cx.fillStyle='rgba(255,255,255,.6)'; cx.beginPath(); cx.moveTo(-r*.45,-r*.4); cx.lineTo(-r*.15,-r*1.2); cx.lineTo(-r*.25,-r*.3); cx.closePath(); cx.fill();
    const hg=cx.createRadialGradient(0,-r*.6,2,0,-r*.6,r*1.6); hg.addColorStop(0,'rgba(255,220,140,'+(.25+gl*.35)+')'); hg.addColorStop(1,'rgba(255,220,140,0)'); cx.fillStyle=hg; cx.beginPath(); cx.arc(0,-r*.6,r*1.6,0,TAU); cx.fill();
    if(e.tfx>0){ cx.strokeStyle='rgba(255,255,255,'+(e.tfx/1.4)+')'; cx.lineWidth=4; cx.beginPath(); cx.arc(0,-r*.5,r*(2.2-e.tfx*.5),0,TAU); cx.stroke(); } } cx.restore(); }
function drawEye18(e,fl){ const r=e.r, t=G.time, half=e.hp<e.maxHp*.5, gl=e.gl||0, F=c=>fl?'#fff':c, H=G.hb, pre=H?clamp(1-H.t/.6,0,1):0, a=Math.atan2(P.y-e.y,P.x-e.x), lx=Math.cos(a)*r*.32, ly=Math.sin(a)*r*.22;
  cx.lineCap='round'; for(const [lw,c2] of [[r*.42,OUT],[r*.32,F('#d8cbb2')]]){ cx.strokeStyle=c2; cx.lineWidth=lw; cx.beginPath(); cx.moveTo(0,-r*1.9); cx.lineTo(0,r*1.7); cx.stroke(); }
  for(let k=0;k<4;k++) for(const sd of [-1,1]){ const y0=-r*1.55+k*r*.85, L=1-Math.abs(k-1.3)*.12; for(const [lw,c2] of [[r*.3,OUT],[r*.21,F(k%2?'#cbbda2':'#d8cbb2')]]){ cx.strokeStyle=c2; cx.lineWidth=lw; cx.beginPath(); cx.moveTo(sd*r*.12,y0); cx.bezierCurveTo(sd*r*1.3*L,y0-r*.55,sd*r*2.25*L,y0-r*.1,sd*r*2.1*L,y0+r*.95); cx.stroke(); } if(!fl){ cx.strokeStyle='rgba(255,180,80,.45)'; cx.lineWidth=1.6; cx.beginPath(); cx.moveTo(sd*r*.3,y0-r*.08); cx.bezierCurveTo(sd*r*1.3*L,y0-r*.6,sd*r*2.2*L,y0-r*.15,sd*r*2.05*L,y0+r*.85); cx.stroke(); } }
  const op=.75+.25*Math.sin(t*1.3); cx.save(); cx.scale(1+e.sq*.05+pre*.04,1+e.sq*.05+pre*.04);
  cx.beginPath(); cx.ellipse(0,0,r*1.35,r*.95*op,0,0,TAU); cx.fillStyle=F('#5a4a44'); cx.fill(); cx.lineWidth=3.4; cx.strokeStyle=OUT; cx.stroke();
  cx.beginPath(); cx.ellipse(0,0,r*1.15,r*.78*op,0,0,TAU); cx.fillStyle=F('#f4e8d8'); cx.fill(); cx.lineWidth=2.4; cx.stroke();
  if(!fl){ cx.save(); cx.clip(); cx.strokeStyle='rgba(140,40,180,.55)'; cx.lineWidth=1.6; for(let k=0;k<7;k++){ const b=k*.9; cx.beginPath(); cx.moveTo(Math.cos(b)*r*1.2,Math.sin(b)*r*.8); cx.quadraticCurveTo(Math.cos(b+.4)*r*.8,Math.sin(b+.4)*r*.5,Math.cos(b)*r*.55,Math.sin(b)*r*.4); cx.stroke(); }
    const ig=cx.createRadialGradient(lx,ly,2,lx,ly,r*.58); ig.addColorStop(0,'#fff2c0'); ig.addColorStop(.5,half?'#d8a8ff':'#ffb03a'); ig.addColorStop(1,half?'#6a2a9a':'#a8501a'); cx.fillStyle=ig; cx.beginPath(); cx.arc(lx,ly,r*.56,0,TAU); cx.fill(); cx.lineWidth=2.4; cx.strokeStyle=OUT; cx.stroke();
    cx.fillStyle='#140c10'; cx.beginPath(); cx.ellipse(lx,ly,r*.1+gl*r*.06,r*.4,0,0,TAU); cx.fill(); cx.fillStyle='rgba(255,255,255,.8)'; cx.beginPath(); cx.arc(lx-r*.2,ly-r*.2,r*.09,0,TAU); cx.fill(); cx.restore();
    cx.fillStyle='rgba(255,200,120,'+(.15+pre*.25+gl*.3)+')'; cx.beginPath(); cx.ellipse(0,0,r*1.7,r*1.25,0,0,TAU); cx.fill();
    if(e.tfx>0){ cx.strokeStyle='rgba(255,255,255,'+(e.tfx/1.4)+')'; cx.lineWidth=4; cx.beginPath(); cx.arc(0,0,r*(2.2-e.tfx*.5),0,TAU); cx.stroke(); } }
  cx.restore(); }
function drawWelk(e,fl){ const r=e.r, t=G.time, ph=e.ph||0, H=G.hb, beat=H?Math.max(0,H.fl/.45):0, pre=H?clamp(1-H.t/.5,0,1):0, gl=e.gl||0, F=c=>fl?'#fff':c, hb=1+beat*.08+pre*.03, free=ph/4;
  // Herz des Titanen (wird mit jeder Phase heller: es wehrt sich)
  if(!fl){ const g=cx.createRadialGradient(0,-r*.1,4,0,-r*.1,r*2.8); g.addColorStop(0,'rgba(255,'+(90+free*120|0)+',60,'+(.3+beat*.3)+')'); g.addColorStop(1,'rgba(255,90,60,0)'); cx.fillStyle=g; cx.beginPath(); cx.arc(0,-r*.1,r*2.8,0,TAU); cx.fill(); }
  cx.save(); cx.translate(0,-r*.15); cx.scale(hb,hb); cx.beginPath(); cx.moveTo(0,r*1.05); cx.bezierCurveTo(-r*1.5,r*.2,-r*1.25,-r*1.05,-r*.45,-r*1.0); cx.bezierCurveTo(-r*.15,-r*.98,0,-r*.75,0,-r*.62); cx.bezierCurveTo(0,-r*.75,r*.15,-r*.98,r*.45,-r*1.0); cx.bezierCurveTo(r*1.25,-r*1.05,r*1.5,r*.2,0,r*1.05); cx.closePath();
  const hg=cx.createLinearGradient(-r,-r,r,r); hg.addColorStop(0,F('#ffb0a0')); hg.addColorStop(.45,F(ph>=3?'#ff7a4a':'#c8303a')); hg.addColorStop(1,F('#5a0a18')); cx.fillStyle=hg; cx.fill(); cx.lineWidth=4; cx.strokeStyle=OUT; cx.stroke();
  if(!fl){ cx.strokeStyle='rgba(255,'+(200+free*55|0)+',140,'+(.45+beat*.5)+')'; cx.lineWidth=2; cx.beginPath(); cx.moveTo(-r*.6,-r*.5); cx.lineTo(-r*.2,-r*.1); cx.lineTo(-r*.5,r*.35); cx.moveTo(-r*.2,-r*.1); cx.lineTo(r*.3,-r*.2); cx.lineTo(r*.7,r*.1); cx.moveTo(r*.3,-r*.2); cx.lineTo(r*.1,r*.5); cx.stroke(); cx.fillStyle='rgba(255,255,255,.4)'; cx.beginPath(); cx.ellipse(-r*.65,-r*.55,r*.18,r*.08,-.6,0,TAU); cx.fill(); }
  cx.restore();
  // Welk: Ranken um das Herz
  cx.lineCap='round'; const nT=8-Math.min(4,ph); for(let k=0;k<nT;k++){ const a=k*TAU/nT+.3, w=Math.sin(t*1.8+k*1.3)*.25, L=r*(1.7+.25*Math.sin(t+k));
    for(const [lw,c2] of [[r*.27,OUT],[r*.17,F('#3e2448')]]){ cx.strokeStyle=c2; cx.lineWidth=lw; cx.beginPath(); cx.moveTo(Math.cos(a)*r*.3,-r*.15+Math.sin(a)*r*.3); cx.bezierCurveTo(Math.cos(a+w)*r*1.1,-r*.15+Math.sin(a+w)*r*1.0,Math.cos(a-w)*r*1.3,-r*.15+Math.sin(a-w)*r*1.3,Math.cos(a)*L,-r*.15+Math.sin(a)*L*.85); cx.stroke(); }
    if(!fl){ cx.fillStyle='rgba(200,120,255,.8)'; cx.beginPath(); cx.arc(Math.cos(a)*L,-r*.15+Math.sin(a)*L*.85,2.4,0,TAU); cx.fill(); } }
  // Maske des Welk
  const s=(1+e.sq*.06)*1.25; cx.save(); cx.translate(0,r*.5); cx.scale(s,s); const cast=e.st!=='idle'&&e.st!=='cast';
  cx.beginPath(); cx.moveTo(0,-r*.75); cx.bezierCurveTo(r*.7,-r*.75,r*.72,r*.1,r*.35,r*.5); cx.lineTo(0,r*.72); cx.lineTo(-r*.35,r*.5); cx.bezierCurveTo(-r*.72,r*.1,-r*.7,-r*.75,0,-r*.75); cx.closePath(); cx.fillStyle=F('#2a1a2e'); cx.fill(); cx.lineWidth=3.6; cx.strokeStyle=OUT; cx.stroke();
  if(!fl){ cx.strokeStyle='rgba(120,80,140,.6)'; cx.lineWidth=1.6; cx.beginPath(); cx.moveTo(-r*.5,-r*.4); cx.quadraticCurveTo(-r*.2,-r*.2,-r*.45,r*.3); cx.moveTo(r*.5,-r*.4); cx.quadraticCurveTo(r*.2,-r*.2,r*.45,r*.3); cx.moveTo(0,-r*.7); cx.lineTo(0,-r*.35); cx.stroke();
    const ec=ph>=4?'#ff5a7a':'#e0b0ff'; for(const sd of [-1,1]){ cx.fillStyle='#0a0408'; cx.beginPath(); cx.ellipse(sd*r*.27,-r*.12,r*.17,r*.12,sd*.35,0,TAU); cx.fill(); cx.fillStyle=ec; cx.beginPath(); cx.ellipse(sd*r*.27,-r*.1,r*.07+gl*r*.03,r*.05,sd*.35,0,TAU); cx.fill(); cx.fillStyle=ec+'44'; cx.beginPath(); cx.arc(sd*r*.27,-r*.1,r*.25,0,TAU); cx.fill(); }
    cx.fillStyle='#0a0408'; cx.beginPath(); cx.moveTo(-r*.22,r*.28); cx.quadraticCurveTo(0,r*(cast?.6:.42),r*.22,r*.28); cx.quadraticCurveTo(0,r*.36,-r*.22,r*.28); cx.fill();
    for(let k=0;k<7;k++){ const a=-Math.PI*(.12+k*.126), L=r*(.95+((k*5)%3)*.18); for(const [lw,c2] of [[r*.11,OUT],[r*.06,'#4a2a54']]){ cx.strokeStyle=c2; cx.lineWidth=lw; cx.beginPath(); cx.moveTo(Math.cos(a)*r*.45,-r*.45+Math.sin(a)*r*.25); cx.quadraticCurveTo(Math.cos(a)*r*.8,-r*.45+Math.sin(a)*r*.8,Math.cos(a)*L+Math.sin(t*2+k)*3,-r*.5+Math.sin(a)*L); cx.stroke(); } }
    if(e.tfx>0){ cx.strokeStyle='rgba(255,255,255,'+(e.tfx/1.6)+')'; cx.lineWidth=4; cx.beginPath(); cx.arc(0,-r*.4,r*(2.4-e.tfx*.5),0,TAU); cx.stroke(); } }
  cx.restore(); }
/* ---------- Insel: Titan auf der Insel ---------- */
{ const a=CHAPTERS.find(c=>c.titan); a.islD=islTitan; a.islFx=fxTitan; }
function islTitan(q){ const {g,O,halo,noHero,islet,sh}=q;
  islet(44,64,.75,()=>{ g.fillStyle='#9aa0aa'; g.strokeStyle=O; g.lineWidth=2.4; g.beginPath(); g.moveTo(-8,0); g.lineTo(-6,-16); g.lineTo(2,-20); g.lineTo(8,-12); g.lineTo(8,0); g.closePath(); g.fill(); g.stroke(); });
  islet(282,150,.7,()=>{ g.fillStyle='#ffd27a'; g.strokeStyle=O; g.lineWidth=2; g.beginPath(); g.moveTo(0,-14); g.lineTo(5,-4); g.lineTo(0,2); g.lineTo(-5,-4); g.closePath(); g.fill(); g.stroke(); });
  if(!noHero){ const gr=g.createRadialGradient(170,60,4,170,60,120); gr.addColorStop(0,'rgba(255,210,122,.3)'); gr.addColorStop(1,'rgba(255,210,122,0)'); g.fillStyle=gr; g.fillRect(40,0,260,140); }
  sh(172,104,46); g.save(); g.translate(172,104); g.scale(.3,.3); drawTitanFig(g,{heart:'#ff6a5a',welk:true,t:0,tiny:true}); g.restore();
  g.fillStyle='rgba(255,255,255,.75)'; g.beginPath(); g.ellipse(128,60,22,6,0,0,TAU); g.ellipse(216,66,20,5,0,0,TAU); g.fill(); }
function fxTitan(g,t,dt,add,R,F){ if(R()<.22*F.n) add({x:110+R()*130,y:96+R()*20,vx:(R()-.5)*6,vy:-6-R()*8,l:4,m:4,r:1.3+R()*1.6,c:R()<.6?'rgba(255,210,122,':'rgba(220,226,240,',k:'dot'}); }
/* ---------- Titan-Figur (Story-Tafeln + Insel): Füße bei (0,0), ca. 330 hoch. o={kn,heart,welk,t,tiny} ---------- */
function drawTitanFig(g,o){ const t=o.t||0, kn=!!o.kn, O=OUT, st=kn?0:Math.sin(t*1.1)*6, ST='#8a8478', SD='#6a655c', LT='#a8a294';
  const limb=(pts,w,col)=>{ g.lineCap='round'; g.lineJoin='round'; for(const [lw,c] of [[w+9,O],[w,col]]){ g.strokeStyle=c; g.lineWidth=lw; g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.stroke(); } };
  const blob=(x,y,rx,ry,col)=>{ g.beginPath(); g.ellipse(x,y,rx,ry,0,0,TAU); g.fillStyle=col; g.fill(); g.lineWidth=4; g.strokeStyle=O; g.stroke(); };
  g.save(); g.fillStyle='rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(0,0,140,18,0,0,TAU); g.fill();
  if(kn){ limb([[-70,-6],[-110,-40],[-60,-70]],50,SD); limb([[70,-6],[112,-44],[64,-72]],50,SD); blob(-96,-6,34,14,SD); blob(96,-6,34,14,SD); g.translate(0,96); }
  else { limb([[-46,-124],[-54+st,-62],[-58,-8]],50,SD); limb([[46,-124],[52-st,-62],[58,-8]],50,SD); blob(-62,-6,32,13,SD); blob(62,-6,32,13,SD); }
  const aL=kn?[[-104,-248],[-150,-170],[-150,-108]]:[[-104,-252],[-142+st*.6,-170],[-130+st,-96]], aR=kn?[[104,-248],[150,-170],[150,-108]]:[[104,-252],[142-st*.6,-170],[130-st,-96]];
  limb(aL,48,SD); limb(aR,48,SD);
  g.beginPath(); g.moveTo(-60,-118); g.bezierCurveTo(-84,-150,-102,-196,-104,-228); g.lineTo(-122,-252); g.lineTo(-104,-266); g.lineTo(-112,-290); g.lineTo(-82,-296); g.lineTo(-66,-312); g.lineTo(-34,-304); g.quadraticCurveTo(0,-296,34,-304); g.lineTo(62,-316); g.lineTo(80,-298); g.lineTo(110,-292); g.lineTo(104,-268); g.lineTo(124,-250); g.lineTo(104,-228); g.bezierCurveTo(102,-196,84,-150,60,-118); g.quadraticCurveTo(0,-96,-60,-118); g.closePath();
  g.fillStyle=ST; g.fill(); g.lineWidth=5; g.strokeStyle=O; g.stroke();
  g.save(); g.clip(); g.fillStyle='rgba(40,36,30,.22)'; g.beginPath(); g.moveTo(30,-320); g.quadraticCurveTo(110,-260,100,-120); g.lineTo(130,-120); g.lineTo(130,-330); g.closePath(); g.fill(); g.fillStyle='rgba(255,255,255,.12)'; g.beginPath(); g.ellipse(-60,-260,30,14,-.4,0,TAU); g.fill();
  g.strokeStyle='rgba(40,36,30,.45)'; g.lineWidth=3; g.beginPath(); g.moveTo(-90,-230); g.lineTo(-40,-214); g.lineTo(-30,-170); g.moveTo(-40,-214); g.lineTo(10,-236); g.lineTo(60,-220); g.lineTo(90,-240); g.moveTo(60,-220); g.lineTo(50,-160); g.lineTo(20,-130); g.moveTo(-30,-170); g.lineTo(-60,-140); g.stroke(); g.restore();
  for(const [x,y] of [[-150,-104],[150,-104]]){ const k=kn?1:0; blob(x+(x<0?st*k:0),y+(kn?4:0),24,20,SD); }
  g.fillStyle='#6f9a52'; for(const [x,y,rx] of [[-92,-280,30],[88,-282,28],[-20,-302,18],[30,-300,16]]){ g.beginPath(); g.ellipse(x,y,rx,rx*.32,0,0,TAU); g.fill(); }
  if(!o.tiny) for(const [x,y,h] of [[-104,-290,22],[-90,-292,16],[-78,-296,26],[86,-296,20],[100,-292,15]]){ g.fillStyle='#3f6a3a'; g.strokeStyle=O; g.lineWidth=2; g.beginPath(); g.moveTo(x-h*.32,y); g.lineTo(x,y-h); g.lineTo(x+h*.32,y); g.closePath(); g.fill(); g.stroke(); }
  const hb=1+.12*Math.max(0,Math.sin(t*4.4))**8; g.save(); g.translate(0,-188); g.scale(hb,hb); const hg=g.createRadialGradient(0,0,2,0,0,58); hg.addColorStop(0,o.heart); hg.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=hg; g.beginPath(); g.arc(0,0,58,0,TAU); g.fill();
  g.beginPath(); g.moveTo(0,18); g.bezierCurveTo(-26,2,-20,-18,0,-9); g.bezierCurveTo(20,-18,26,2,0,18); g.fillStyle=o.heart; g.fill(); g.lineWidth=3; g.strokeStyle=O; g.stroke(); g.restore();
  if(o.welk){ g.lineCap='round'; for(const [lw,c] of [[9,O],[5,'#3e2448']]){ g.strokeStyle=c; g.lineWidth=lw; for(const [x1,y1] of [[-90,-230],[86,-236],[-56,-130],[50,-126],[-10,-290],[-130,-150],[128,-160]]){ g.beginPath(); g.moveTo(0,-188); g.bezierCurveTo(x1*.3,-188+(y1+188)*.1+14,x1*.7,y1-14,x1,y1); g.stroke(); } } g.fillStyle='rgba(210,130,255,.85)'; for(const [x,y] of [[-60,-214],[52,-220],[-34,-150],[30,-146],[-98,-180],[96,-190]]){ g.beginPath(); g.arc(x,y,3,0,TAU); g.fill(); } }
  g.save(); g.translate(0,kn?-282:-300); if(kn) g.rotate(.18); g.beginPath(); g.moveTo(-30,4); g.quadraticCurveTo(-34,-30,0,-34); g.quadraticCurveTo(34,-30,30,4); g.quadraticCurveTo(0,16,-30,4); g.closePath(); g.fillStyle=LT; g.fill(); g.lineWidth=4; g.strokeStyle=O; g.stroke();
  g.fillStyle='rgba(40,36,30,.35)'; g.fillRect(-26,-12,52,6); const ec=o.welk?'#e0b0ff':kn?'#ffd27a':'#ffd27a';
  if(kn){ g.strokeStyle=ec; g.lineWidth=3; g.beginPath(); g.moveTo(-17,-6); g.quadraticCurveTo(-11,-2,-5,-6); g.moveTo(5,-6); g.quadraticCurveTo(11,-2,17,-6); g.stroke(); }
  else { g.fillStyle=ec; g.beginPath(); g.ellipse(-11,-6,6,3,.2,0,TAU); g.ellipse(11,-6,6,3,-.2,0,TAU); g.fill(); g.fillStyle=ec+'44'; g.beginPath(); g.arc(-11,-6,13,0,TAU); g.arc(11,-6,13,0,TAU); g.fill(); }
  g.restore();
  if(kn){ g.strokeStyle='#4f9a3a'; g.lineWidth=4; g.lineCap='round'; for(let i=0;i<11;i++){ const x=-96+i*19, y=-290+Math.abs(i-5)*5; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(x+4,y-12,x+((i%2)?8:-6),y-22-(i%3)*5); g.stroke(); } g.fillStyle='#ffd0e0'; for(let i=0;i<6;i++){ g.beginPath(); g.arc(-74+i*30,-318+(i%2)*8,4.5,0,TAU); g.fill(); } }
  g.restore(); }
