'use strict';
// Weltenbaum: gezeichnete Szene WBS (360×640)
/* ---------- Weltenbaum: Szene (logisch 360×640, Aufrufer setzt Transform) ---------- */
const WBS=(()=>{ const O=OUT, HS=new Map();
function haloSpr(c){ let s=HS.get(c); if(s) return s; if(HS.size>80) HS.clear(); s=document.createElement('canvas'); s.width=s.height=96; const q=s.getContext('2d'), gr=q.createRadialGradient(48,48,0,48,48,48); gr.addColorStop(0,c); gr.addColorStop(1,'rgba(0,0,0,0)'); q.fillStyle=gr; q.fillRect(0,0,96,96); HS.set(c,s); return s; }
function mix(c1,c2,t){ const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)); const a=p(c1),b=p(c2); return '#'+a.map((v,i)=>Math.round(lerp(v,b[i],t)).toString(16).padStart(2,'0')).join(''); }
function wbScene(g, st){ g.lineJoin='round'; g.lineCap='round';
  const L = st.life, t = st.t||0, rnd = mulberry(7);
  const P_=(pts)=>{ g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); };
  const fillS=(f,lw)=>{ g.fillStyle=f; g.fill(); if(lw!==0){ g.lineWidth=lw||3; g.strokeStyle=O; g.stroke(); } };
  const el=(x,y,rx,ry,f,lw,rot)=>{ g.beginPath(); g.ellipse(x,y,rx,ry,rot||0,0,TAU); fillS(f,lw); };
  const ci=(x,y,r,f,lw)=>{ g.beginPath(); g.arc(x,y,r,0,TAU); fillS(f,lw); };
  const halo=(x,y,r,c)=>{ if(r<=0) return; g.drawImage(haloSpr(c),x-r,y-r,2*r,2*r); }; // Leuchtpunkte als gecachte Sprites (schneller als Verläufe pro Bild)
  const H_=640;

  // ---------- Himmel: welk = kühles Zwielicht, lebendig = warmer Morgen
  { const gr=g.createLinearGradient(0,0,0,H_);
    gr.addColorStop(0, mix('#241c3a','#3b5ea8',L)); gr.addColorStop(.55, mix('#3a2f52','#f0a878',L)); gr.addColorStop(1, mix('#2a2340','#ffd9a0',L));
    g.fillStyle=gr; g.fillRect(-700,-300,1760,1240); }
  // Sterne verblassen mit Leben
  g.fillStyle=`rgba(255,250,235,${.8*(1-L)})`; for(let i=0;i<46;i++){ const x=rnd()*360,y=rnd()*260,r=rnd()*1.3+.3; g.beginPath(); g.arc(x,y,r*(0.7+.3*Math.sin(t*2+i)),0,TAU); g.fill(); }
  // Sonne/Licht hinter der Krone
  if(L>0){ halo(180,150,260*L,`rgba(255,236,180,${.55*L})`); }
  // Ferne Wolkenbänke
  const cloud=(x,y,s,c)=>{ g.fillStyle=c; for(const [dx,dy,r] of [[0,0,22],[20,-8,18],[40,0,20],[-20,4,14],[60,6,14]]){ g.beginPath(); g.arc(x+dx*s,y+dy*s,r*s,0,TAU); g.fill(); } };
  const cc=`rgba(${Math.round(lerp(120,255,L))},${Math.round(lerp(105,236,L))},${Math.round(lerp(150,220,L))},${lerp(.25,.5,L)})`;
  cloud(20+((t*4)%60),470,1.3,cc); cloud(250-((t*3)%50),500,1.6,cc); cloud(300,250,.9,cc); cloud(-10,300,1,cc);

  if(st.crown>=3){ for(const [x,y,s2] of [[40,140,.5],[326,120,.45],[300,560,.55]]){ g.save(); g.translate(x,y+Math.sin(t+x)*3); g.scale(s2,s2); g.fillStyle='rgba(120,90,70,.55)'; g.beginPath(); g.moveTo(-30,0); g.lineTo(0,34); g.lineTo(30,0); g.fill(); g.fillStyle='rgba(120,200,110,.7)'; g.beginPath(); g.ellipse(0,0,32,9,0,0,TAU); g.fill(); g.restore(); } }
  if(st.crown>=3&&st.spring>=5){ g.save(); g.globalAlpha=.5; ['#ff7a7a','#ffb45a','#ffe066','#7ad86a','#6ac0ff','#a58aff'].forEach((c,i)=>{ g.strokeStyle=c; g.lineWidth=4; g.beginPath(); g.arc(300,640,150-i*4,Math.PI*1.08,Math.PI*1.62); g.stroke(); }); g.restore(); }
  // ---------- kleine Inseln (Projekte) – zuerst die hinteren
  const PAL = { top:mix('#7a7488','#8fd46a',L), tex:mix('#625c70','#6fb84f',L), rim:mix('#4a4458','#4a8a3a',L), cl:mix('#5a5266','#8a6a4a',L), cd:mix('#2e2838','#4a3424',L), st:mix('#4e475a','#9a7a5a',L) };
  const islet=(x,y,s,seed)=>{ const r=mulberry(seed); g.save(); g.translate(x,y); g.scale(s,s);
    const bot=[]; for(let i=0;i<=10;i++){ const u=i/10, d=Math.sin(u*Math.PI); bot.push([-48+u*96, 2+d*(34+r()*8)+(i%3===1?6:0)]); }
    g.beginPath(); g.moveTo(-48,0); for(const p of bot) g.lineTo(p[0],p[1]); g.lineTo(48,0); g.closePath();
    const gr=g.createLinearGradient(0,0,0,44); gr.addColorStop(0,PAL.cl); gr.addColorStop(1,PAL.cd); fillS(gr,3);
    g.save(); g.clip(); g.strokeStyle=PAL.st; g.lineWidth=2.5; for(const yy of [12,22]){ g.beginPath(); g.moveTo(-50,yy); for(let xx=-40;xx<=50;xx+=12) g.lineTo(xx,yy+(r()-.5)*5); g.stroke(); } g.restore();
    el(0,0,50,14,PAL.rim,3); el(0,-2.5,47,11.5,PAL.top,0);
    g.fillStyle=PAL.tex; for(let i=0;i<7;i++){ g.beginPath(); g.ellipse(-36+r()*72,-3+r()*6-3,4+r()*4,1.6,0,0,TAU); g.fill(); }
    g.restore(); };
  // Brücken (erscheinen ab Fundament)
  const bridge=(x1,y1,x2,y2,on)=>{ if(!on) return; const mx=(x1+x2)/2, my=Math.max(y1,y2)+10;
    g.strokeStyle=O; g.lineWidth=5; g.beginPath(); g.moveTo(x1,y1); g.quadraticCurveTo(mx,my,x2,y2); g.stroke();
    g.strokeStyle='#a07850'; g.lineWidth=2.6; g.stroke();
    for(let i=1;i<10;i++){ const u=i/10, x=(1-u)*(1-u)*x1+2*u*(1-u)*mx+u*u*x2, y=(1-u)*(1-u)*y1+2*u*(1-u)*my+u*u*y2; g.fillStyle='#c89a62'; g.strokeStyle=O; g.lineWidth=1.4; g.beginPath(); g.rect(x-3,y-1.6,6,3.6); g.fill(); g.stroke(); }
    g.strokeStyle='rgba(43,33,53,.8)'; g.lineWidth=1.2; g.beginPath(); g.moveTo(x1,y1-10); g.quadraticCurveTo(mx,my-10,x2,y2-10); g.stroke(); };

  // Grundriss-Markierung (Stufe 0): Pflöcke + Seil + leuchtendes Fragezeichen
  const plot=(x,y)=>{ g.save(); g.translate(x,y); g.strokeStyle='rgba(255,240,200,.6)'; g.setLineDash([4,4]); g.lineWidth=1.6; g.beginPath(); g.ellipse(0,-4,26,8,0,0,TAU); g.stroke(); g.setLineDash([]);
    for(const [px,py] of [[-24,-6],[24,-6],[0,3],[0,-12]]){ g.fillStyle='#8a6a48'; g.strokeStyle=O; g.lineWidth=1.6; g.beginPath(); g.rect(px-1.6,py-9,3.2,9); g.fill(); g.stroke(); }
    halo(0,-26,22,'rgba(255,230,150,.35)'); g.font='700 18px Fredoka, sans-serif'; g.textAlign='center'; g.lineWidth=4; g.strokeStyle=O; g.strokeText('?',0,-18+Math.sin(t*2)*2); g.fillStyle='#ffe9a8'; g.fillText('?',0,-18+Math.sin(t*2)*2); g.restore(); };
  // Gerüst (Stufe 1–2): Holzgerüst über dem Fundament
  const scaffold=(x,y,w,h)=>{ g.save(); g.translate(x,y); g.strokeStyle=O; g.lineWidth=3.6;
    const beams=[[-w/2,0,-w/2,-h],[w/2,0,w/2,-h],[-w/2,-h,w/2,-h],[-w/2,-h*.5,w/2,-h*.5],[-w/2,0,w/2,-h*.5],[w/2,-h*.5,-w/2,-h]];
    for(const b of beams){ g.beginPath(); g.moveTo(b[0],b[1]); g.lineTo(b[2],b[3]); g.stroke(); } g.strokeStyle='#c89a62'; g.lineWidth=1.8; for(const b of beams){ g.beginPath(); g.moveTo(b[0],b[1]); g.lineTo(b[2],b[3]); g.stroke(); } g.restore(); };
  const found=(x,y,w,c)=>{ P_([[x-w/2,y],[x-w/2+4,y-8],[x+w/2-4,y-8],[x+w/2,y]]); fillS(c||'#9a94a8',2.4); g.strokeStyle='rgba(43,33,53,.35)'; g.lineWidth=1.2; for(let i=1;i<4;i++){ g.beginPath(); g.moveTo(x-w/2+i*w/4,y-8); g.lineTo(x-w/2+i*w/4,y); g.stroke(); } };

  // --- Sternwarte (oben links)
  const OBS=[56,338];
  // --- Schneiderei (oben rechts)
  const TAIL=[304,332];

  // ---------- Hauptinsel
  const MX=180, MY=420;
  { const r=mulberry(99), bot=[]; for(let i=0;i<=24;i++){ const u=i/24, d=Math.sin(u*Math.PI); let y=MY+d*(118+r()*16)+(r()-.5)*8; if(i%5===2) y+=12+r()*12; bot.push([MX-150+u*300,y]); } bot[12][1]+=22;
    g.beginPath(); g.moveTo(MX-150,MY); for(const p of bot) g.lineTo(p[0],p[1]); g.lineTo(MX+150,MY); g.closePath();
    const gr=g.createLinearGradient(0,MY,0,MY+150); gr.addColorStop(0,PAL.cl); gr.addColorStop(1,PAL.cd); fillS(gr,3.4);
    g.save(); g.clip(); g.strokeStyle=PAL.st; g.lineWidth=3; for(const y of [26,50,74,98]){ g.beginPath(); g.moveTo(MX-160,MY+y); for(let x=MX-140;x<=MX+160;x+=20) g.lineTo(x,MY+y+(r()-.5)*8); g.stroke(); }
      // Wurzeln, die unten durch den Fels ragen
      for(const [x0,s] of [[MX-40,-1],[MX+30,1],[MX-90,-1],[MX+85,1]]){ g.strokeStyle=O; g.lineWidth=9; g.beginPath(); g.moveTo(x0,MY); g.bezierCurveTo(x0+s*10,MY+40,x0+s*30,MY+70,x0+s*22,MY+150); g.stroke(); g.strokeStyle=mix('#5a5060','#7a5434',L); g.lineWidth=5.5; g.stroke(); }
    g.restore();
    // Wasserfall aus der Quelle (ab Stufe 3)
    if(st.spring>=3){ const wf=g.createLinearGradient(0,MY,0,MY+200); wf.addColorStop(0,'rgba(150,225,255,.95)'); wf.addColorStop(1,'rgba(150,225,255,0)'); g.fillStyle=wf; g.beginPath(); g.moveTo(MX+104,MY+4); g.quadraticCurveTo(MX+118,MY+30,MX+114,MY+210); g.lineTo(MX+98,MY+210); g.quadraticCurveTo(MX+100,MY+30,MX+92,MY+4); g.fill();
      g.strokeStyle='rgba(255,255,255,.7)'; g.lineWidth=1.4; for(let i=0;i<4;i++){ const yy=MY+20+((t*60+i*40)%150); g.beginPath(); g.moveTo(MX+100,yy); g.lineTo(MX+106,yy+14); g.stroke(); } }
    el(MX,MY,152,40,PAL.rim,3.4); el(MX,MY-4,146,35,PAL.top,0);
    g.fillStyle=PAL.tex; for(let i=0;i<22;i++){ const a=r()*TAU, rr=r(); g.beginPath(); g.ellipse(MX+Math.cos(a)*130*rr, MY-4+Math.sin(a)*28*rr, 5+r()*6, 2, 0,0,TAU); g.fill(); }
    // Grasbüschel / welke Halme
    for(let i=0;i<26;i++){ const a=r()*TAU, rr=.55+r()*.45, x=MX+Math.cos(a)*138*rr, y=MY-4+Math.sin(a)*30*rr; if(Math.abs(x-MX)<36&&y<MY+4) continue;
      g.strokeStyle=O; g.lineWidth=2.8; g.beginPath(); for(const d of [-3,0,3]){ g.moveTo(x+d*.6,y); g.lineTo(x+d,y-6-r()*4*L-2); } g.stroke(); g.strokeStyle=mix('#8a8496','#5fb84a',L); g.lineWidth=1.4; g.stroke(); }
    // Blumen ab Leben > .5
    if(L>.45) for(let i=0;i<16;i++){ const a=r()*TAU, rr=.5+r()*.5, x=MX+Math.cos(a)*132*rr, y=MY-2+Math.sin(a)*28*rr; if(Math.abs(x-MX)<40&&y<MY+4) continue; const c=['#ff8fb0','#ffe066','#9fd8ff','#ffffff'][i%4]; ci(x,y-3,2.6,c,1.3); ci(x,y-3,1,'#ffd040',0); }
  }

  { const r=mulberry(31); for(let i=0;i<5;i++){ const y=MY+4+i*7, x=MX+(i%2?5:-5)+(r()-.5)*4; el(x,y,7-i*.4,2.6,mix('#8a8496','#cfc4b0',L),1.6); } }
  // ---------- Quelle (rechts auf der Hauptinsel) & Nest (links auf der Hauptinsel)
  const SP=[MX+98,MY+4], NE=[MX-100,MY+6];

  // ---------- Weltenbaum
  const bark=mix('#6e6676','#8a5a36',L), barkD=mix('#4a4454','#5e3a22',L), barkH=mix('#8e889a','#b07a4a',L);
  // Wurzeln über dem Boden
  for(const [ex,ey,cx1,cy1] of [[MX-74,MY+14,MX-40,MY-4],[MX+70,MY+16,MX+40,MY-2],[MX-30,MY+24,MX-20,MY+8],[MX+26,MY+26,MX+16,MY+10],[MX-110,MY-6,MX-60,MY-20],[MX+112,MY-4,MX+60,MY-18]]){
    g.strokeStyle=O; g.lineWidth=12; g.beginPath(); g.moveTo(MX,MY-18); g.quadraticCurveTo(cx1,cy1,ex,ey); g.stroke(); g.strokeStyle=bark; g.lineWidth=7.5; g.stroke(); g.strokeStyle=barkH; g.lineWidth=2; g.beginPath(); g.moveTo(MX,MY-21); g.quadraticCurveTo(cx1,cy1-3,ex,ey-3); g.stroke(); }
  // Stamm
  { g.beginPath(); g.moveTo(MX-34,MY-6); g.bezierCurveTo(MX-20,MY-60,MX-34,MY-120,MX-18,MY-178); g.lineTo(MX+18,MY-178); g.bezierCurveTo(MX+30,MY-120,MX+18,MY-60,MX+36,MY-6); g.quadraticCurveTo(MX,MY+4,MX-34,MY-6); g.closePath();
    const gr=g.createLinearGradient(MX-36,0,MX+36,0); gr.addColorStop(0,barkD); gr.addColorStop(.45,bark); gr.addColorStop(1,barkD); fillS(gr,3.6);
    g.save(); g.clip(); g.strokeStyle=barkD; g.lineWidth=2.4; for(const [x0,w] of [[-14,1],[2,-1],[14,1],[-4,1]]){ g.beginPath(); g.moveTo(MX+x0,MY); g.bezierCurveTo(MX+x0+8*w,MY-60,MX+x0-6*w,MY-110,MX+x0+4*w,MY-180); g.stroke(); }
      g.strokeStyle=barkH; g.lineWidth=1.6; g.beginPath(); g.moveTo(MX-6,MY-10); g.bezierCurveTo(MX-2,MY-60,MX-12,MY-110,MX-4,MY-176); g.stroke();
      // Lebensadern: leuchten mit Leben
      if(L>0){ g.strokeStyle=`rgba(150,255,190,${.85*L})`; g.lineWidth=2.2; g.shadowColor='rgba(150,255,190,.9)'; g.shadowBlur=8*L; for(const [x0,w] of [[-8,1],[9,-1]]){ g.beginPath(); g.moveTo(MX+x0,MY-4); g.bezierCurveTo(MX+x0+10*w,MY-50,MX+x0-8*w,MY-100,MX+x0+2*w,MY-170); g.stroke(); } g.shadowBlur=0; }
    g.restore();
    // Astloch mit Tür (Herz des Baums)
    g.beginPath(); g.moveTo(MX-12,MY-6); g.lineTo(MX-12,MY-34); g.quadraticCurveTo(MX,MY-48,MX+12,MY-34); g.lineTo(MX+12,MY-6); g.closePath(); fillS(L>.2?'#3a2418':'#221d2a',2.6);
    if(L>.2){ halo(MX,MY-22,30*L,'rgba(255,210,120,.7)'); g.fillStyle=`rgba(255,214,130,${.9*L})`; g.beginPath(); g.moveTo(MX-8,MY-6); g.lineTo(MX-8,MY-30); g.quadraticCurveTo(MX,MY-40,MX+8,MY-30); g.lineTo(MX+8,MY-6); g.fill(); }
  }
  // Äste: verzweigtes Geäst (gleiche Struktur in allen Stufen; die Krone wächst darüber)
  const segs=[], nodes=[];
  { const r=mulberry(12);
    const grow=(x,y,ang,len,w,d)=>{ const x1=x+Math.cos(ang)*len, y1=y+Math.sin(ang)*len; const bend=(r()-.5)*len*.35;
      const cx=(x+x1)/2+Math.cos(ang+Math.PI/2)*bend, cy=(y+y1)/2+Math.sin(ang+Math.PI/2)*bend;
      segs.push([x,y,cx,cy,x1,y1,w,d]); nodes.push([x1,y1,d]);
      if(d>=5||w<1.3) return; const n=d<2?2:(r()<.3?3:2);
      for(let i=0;i<n;i++){ const sp=(n===2?(i?1:-1):(i-1))*(.32+r()*.28); grow(x1,y1,ang+sp+(r()-.5)*.15,len*(.66+r()*.12),w*.64,d+1); } };
    const top=[MX,MY-176];
    for(const [a,l,w] of [[-2.55,64,13],[-2.05,70,13],[-1.62,74,13],[-1.12,70,13],[-.6,64,13]]) grow(top[0]+Math.cos(a)*8,top[1]+4,a,l,w,1);
  }
  const drawSegs=(c,extra)=>{ g.strokeStyle=c; for(const [x,y,cx,cy,x1,y1,w] of segs){ g.lineWidth=w+extra; g.beginPath(); g.moveTo(x,y); g.quadraticCurveTo(cx,cy,x1,y1); g.stroke(); } };
  drawSegs(O,3.6); drawSegs(bark,0);
  g.strokeStyle=barkH; for(const [x,y,cx,cy,x1,y1,w,d] of segs){ if(d>2) continue; g.lineWidth=Math.max(1,w*.22); g.beginPath(); g.moveTo(x-w*.2,y-w*.2); g.quadraticCurveTo(cx-w*.2,cy-w*.2,x1-w*.2,y1-w*.2); g.stroke(); }
  if(L<.05){ // welk: trockene Blätter, Flechten
    const r=mulberry(4); for(const [x,y,d] of nodes){ if(d<4||r()>.22) continue; g.strokeStyle=O; g.lineWidth=1; g.beginPath(); g.moveTo(x,y); g.lineTo(x+1,y+5); g.stroke(); el(x+1,y+8,2.6,3.6,r()<.5?'#8a6a4a':'#a07a52',1.2,r()-.5); }
    for(const [x,y,d] of nodes){ if(d!==2) continue; el(x,y+2,5,2.4,'#7a8a7a',1.2,.3); }
    // fallende Blätter
    const r2=mulberry(9); for(let i=0;i<6;i++){ const x=60+r2()*240, y=200+((t*18+r2()*260)%220); el(x+Math.sin(t+i)*6,y,3,1.8,'#8a6a4a',1.1,t+i); }
  }
  // Krone: Blattwolken an den Astenden, wachsen mit Leben (gemeinsame Kontur)
  if(L>=.05){
    const r=mulberry(5), blobs=[], cr=st.crown|0, crown=cr>=3;
    const cand=nodes.filter(n=>n[2]===2||n[2]===3||(n[2]===4&&r()<.5)).map(([x,y,d])=>[x,y,d,r()]);
    cand.sort((a,b)=>a[3]-b[3]);
    const n=Math.round(cand.length*Math.min(1,.25+L*.75));
    for(let i=0;i<n;i++){ const [x,y,d]=cand[i]; const base=d===2?34:d===3?27:20; blobs.push([x,y-4,base*(.55+.45*L)*(crown?1.15:1)]); }
    blobs.push([MX,MY-236,48*(.6+.4*L)]);
    if(crown) for(const [x,y,rad] of [[MX-150,MY-238,22],[MX+150,MY-232,22],[MX,MY-348,30],[MX-80,MY-334,24],[MX+84,MY-330,24]]) blobs.push([x,y,rad]);
    const sc=[]; for(const [x,y,rad] of blobs){ const k2=Math.max(7,Math.round(rad/5)); for(let i=0;i<k2;i++){ const a=i/k2*TAU+rad; sc.push([x+Math.cos(a)*rad*.9,y+Math.sin(a)*rad*.9,rad*.25]); } }
    if(crown){ // Lichtstrahlen hinter der Krone
      g.save(); g.translate(MX,MY-250); for(let i=0;i<14;i++){ g.rotate(TAU/14); const gr=g.createLinearGradient(0,0,0,-260); gr.addColorStop(0,'rgba(255,236,160,.45)'); gr.addColorStop(1,'rgba(255,236,160,0)'); g.fillStyle=gr; g.beginPath(); g.moveTo(-10,0); g.lineTo(-34,-260); g.lineTo(34,-260); g.lineTo(10,0); g.fill(); } g.restore(); halo(MX,MY-250,190,'rgba(255,240,190,.6)'); }
    const back=crown?'#3a8a3a':mix('#5a6848','#2f7a3c',L), c1=crown?'#46a84c':mix('#7a8a5a','#3f9a4a',L), c2=crown?'#6acb58':mix('#8e9a6a','#5cbf55',L), c3=crown?'#a6ec78':mix('#a6ae80','#8ee070',L);
    g.fillStyle=O; for(const [x,y,rad] of blobs){ g.beginPath(); g.arc(x+rad*.1,y-rad*.28,rad*.92+3.2,0,TAU); g.fill(); }
    g.fillStyle=back; for(const [x,y,rad] of blobs){ g.beginPath(); g.arc(x+rad*.1,y-rad*.28,rad*.92,0,TAU); g.fill(); }
    g.fillStyle=O; for(const [x,y,rad] of blobs.concat(sc)){ g.beginPath(); g.arc(x,y,rad+3.2,0,TAU); g.fill(); }
    g.fillStyle=c1; for(const [x,y,rad] of blobs.concat(sc)){ g.beginPath(); g.arc(x,y,rad,0,TAU); g.fill(); }
    g.fillStyle=c2; for(const [x,y,rad] of blobs){ g.beginPath(); g.arc(x-rad*.12,y-rad*.16,rad*.8,0,TAU); g.fill(); }
    g.fillStyle=c3; for(const [x,y,rad] of blobs){ g.beginPath(); g.arc(x-rad*.28,y-rad*.34,rad*.42,0,TAU); g.fill(); }
    g.strokeStyle=crown?'#3a9a44':mix('#6a7a4a','#3a9a44',L); g.lineWidth=1.6; g.beginPath(); for(let i=0;i<80;i++){ const b=blobs[(r()*blobs.length)|0]; const a=r()*TAU, rr=r()*b[2]*.85, x=b[0]+Math.cos(a)*rr, y=b[1]+Math.sin(a)*rr; g.moveTo(x+3*Math.cos(.2*Math.PI),y+3*Math.sin(.2*Math.PI)); g.arc(x,y,3,.2*Math.PI,.8*Math.PI); } g.stroke();
    if(cr>=1){ // Blüten (Krone 1), Goldfrüchte + Lichterketten (Krone 2), Vögel (Krone 3)
      { const BP=[new Path2D(),new Path2D(),new Path2D()]; for(let i=0;i<60;i++){ const b=blobs[(r()*blobs.length)|0]; const a=r()*TAU, rr=r()*b[2]*.85; const x=b[0]+Math.cos(a)*rr, y=b[1]+Math.sin(a)*rr, P2=BP[i%3?0:1]; for(let p=0;p<5;p++){ const pa=p/5*TAU, px=x+Math.cos(pa)*2.7, py=y+Math.sin(pa)*2.7; P2.moveTo(px+2.3,py); P2.arc(px,py,2.3,0,TAU); } BP[2].moveTo(x+1.6,y); BP[2].arc(x,y,1.6,0,TAU); } g.fillStyle='#ffc2d6'; g.fill(BP[0]); g.fillStyle='#fff0f6'; g.fill(BP[1]); g.fillStyle='#ffd040'; g.fill(BP[2]); }
      if(cr>=2) for(const [x,y] of [[MX-60,MY-212],[MX+34,MY-240],[MX-14,MY-300],[MX+96,MY-208],[MX-110,MY-226],[MX+60,MY-316],[MX-70,MY-300],[MX+126,MY-250]]){ halo(x,y,20,'rgba(255,220,110,.8)'); ci(x,y+2*Math.sin(t*2+x),5.2,'#ffcf3a',2); ci(x-1.6,y-1.6,1.6,'#fff6c8',0); }
      // Lichterketten zwischen den Ästen
      if(cr>=2) for(const [a,b] of [[[MX-130,MY-196],[MX-40,MY-188]],[[MX+40,MY-186],[MX+134,MY-194]]]){ g.strokeStyle=O; g.lineWidth=1.2; const mx=(a[0]+b[0])/2, my=a[1]+20; g.beginPath(); g.moveTo(a[0],a[1]); g.quadraticCurveTo(mx,my,b[0],b[1]); g.stroke(); for(let i=1;i<8;i++){ const u=i/8, x=(1-u)*(1-u)*a[0]+2*u*(1-u)*mx+u*u*b[0], y=(1-u)*(1-u)*a[1]+2*u*(1-u)*my+u*u*b[1]; halo(x,y+4,9,'rgba(255,210,120,.8)'); ci(x,y+4,2.6,['#ffd34a','#ff9ab0','#9fe0ff'][i%3],1.2); } }
      // Vögel
      if(crown) for(let i=0;i<5;i++){ const x=40+((t*22+i*70)%300), y=90+i*14+Math.sin(t*3+i)*6; g.strokeStyle=O; g.lineWidth=2; const f=Math.sin(t*10+i)*3; g.beginPath(); g.moveTo(x-7,y-f); g.quadraticCurveTo(x-3,y-4,x,y); g.quadraticCurveTo(x+3,y-4,x+7,y-f); g.stroke(); }
    } else if(L>.5){ for(let i=0;i<Math.round((L-.5)*30);i++){ const b=blobs[(r()*blobs.length)|0]; const a=r()*TAU, rr=r()*b[2]*.8; const x=b[0]+Math.cos(a)*rr, y=b[1]+Math.sin(a)*rr; ci(x,y,2.2,'#e8f0c0',1); } }
  }
  // ---------- Projekte zeichnen (Stufe 0 = Bauplatz, 1 = Fundament + Material, 2 = Gerüst, 3 = fertig, 4 = verziert, 5 = Meisterstufe)
  bridge(MX-128,MY-22,OBS[0]+34,OBS[1]+4,st.obs>0); bridge(MX+128,MY-22,TAIL[0]-34,TAIL[1]+4,st.tail>0);
  islet(OBS[0],OBS[1],.86,11); islet(TAIL[0],TAIL[1],.84,23);
  const wood='#c89a62', woodD='#8a6238';
  const pole=(x1,y1,x2,y2,w)=>{ g.strokeStyle=O; g.lineWidth=(w||3)+2.6; g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2,y2); g.stroke(); g.strokeStyle=wood; g.lineWidth=w||3; g.stroke(); g.strokeStyle='rgba(255,230,190,.5)'; g.lineWidth=1; g.beginPath(); g.moveTo(x1-.8,y1); g.lineTo(x2-.8,y2); g.stroke(); };
  const lash=(x,y)=>{ g.strokeStyle='#e8d6a8'; g.lineWidth=1.4; g.beginPath(); g.moveTo(x-3,y-2); g.lineTo(x+3,y+1); g.moveTo(x-3,y+1); g.lineTo(x+3,y-2); g.stroke(); };
  const plank=(x,y,w)=>{ P_([[x-w/2,y-3],[x+w/2,y-3],[x+w/2,y+2],[x-w/2,y+2]]); fillS(wood,2); g.strokeStyle=woodD; g.lineWidth=1; for(let i=1;i<w/8;i++){ g.beginPath(); g.moveTo(x-w/2+i*8,y-3); g.lineTo(x-w/2+i*8,y+2); g.stroke(); } };
  const logs=(x,y)=>{ for(const [dx,dy] of [[-7,0],[0,0],[7,0],[-3.5,-6],[3.5,-6]]){ el(x+dx,y+dy,3.6,3.6,'#b07a4a',1.6); ci(x+dx,y+dy,1.4,'#e8c08a',0); } };
  const stones=(x,y)=>{ for(const [dx,dy,w] of [[-6,0,9],[4,0,9],[-1,-6,8]]){ P_([[x+dx-w/2,y+dy],[x+dx-w/2+1,y+dy-6],[x+dx+w/2-1,y+dy-6],[x+dx+w/2,y+dy]]); fillS('#c8c0d0',1.6); } };
  const sign=(x,y)=>{ pole(x,y,x,y-14,1.6); P_([[x-7,y-20],[x+7,y-20],[x+7,y-12],[x-7,y-12]]); fillS('#e8c88a',1.6); g.strokeStyle=O; g.lineWidth=1.2; g.beginPath(); g.moveTo(x-4,y-16); g.lineTo(x+4,y-16); g.stroke(); };
  // aufwendiges Gerüst: Stangen mit Verschnürung, zwei Plattformen, Kreuzstreben, Leiter, Kranarm mit Seilzug und hängendem Stein, Plane
  const scaffoldR=(x,y,w,h,seed)=>{ const r=mulberry(seed);
    const xs=[x-w/2,x-w/6,x+w/6,x+w/2], lv=[y,y-h*.5,y-h];
    // Plane hinten
    g.fillStyle='rgba(120,170,200,.85)'; g.strokeStyle=O; g.lineWidth=2; g.beginPath(); g.moveTo(xs[2],lv[2]); g.lineTo(xs[3],lv[2]); g.quadraticCurveTo(xs[3]+3,lv[1],xs[3]-2,lv[1]+8); g.quadraticCurveTo(xs[2]+6,lv[1]+2,xs[2],lv[1]+10); g.closePath(); g.fill(); g.stroke();
    for(const px of xs) pole(px,y+2,px,lv[2]-6,2.8);
    for(const yy of [lv[1],lv[2]]) pole(xs[0]-3,yy,xs[3]+3,yy,2.4);
    pole(xs[0],lv[0],xs[1],lv[1],1.8); pole(xs[2],lv[1],xs[3],lv[0],1.8); pole(xs[1],lv[1],xs[2],lv[2],1.8);
    for(const px of xs) for(const yy of [lv[1],lv[2]]) lash(px,yy);
    plank(x-w/4,lv[1]-2,w/2+6); plank(x+w/5,lv[2]-2,w*.55);
    // Leiter
    const lx=xs[3]+7; pole(lx,y+2,lx-2,lv[1]-4,1.6); pole(lx+7,y+2,lx+5,lv[1]-4,1.6); for(let i=1;i<5;i++){ const yy=y-i*(h*.5/5); pole(lx-.4*i,yy,lx+7-.4*i,yy,1.2); }
    // Kranarm + Seilzug
    pole(xs[0],lv[2]-6,xs[0]-16,lv[2]-14,2.2); ci(xs[0]-16,lv[2]-14,2.6,'#8a6238',1.4);
    const sw=Math.sin(t*1.6)*2; g.strokeStyle=O; g.lineWidth=1.1; g.beginPath(); g.moveTo(xs[0]-16,lv[2]-12); g.lineTo(xs[0]-16+sw,lv[1]+4); g.stroke();
    P_([[xs[0]-21+sw,lv[1]+4],[xs[0]-11+sw,lv[1]+4],[xs[0]-12+sw,lv[1]+11],[xs[0]-20+sw,lv[1]+11]]); fillS('#c8c0d0',1.6);
    // Fähnchen
    pole(xs[3],lv[2]-6,xs[3],lv[2]-16,1.4); P_([[xs[3],lv[2]-16],[xs[3]+9+Math.sin(t*4)*1.5,lv[2]-13],[xs[3],lv[2]-10]]); fillS('#ff8a5a',1.2);
    // Material am Boden
    logs(x-w/2-12,y-2); stones(x+w/2+20,y);
  };
  const stage1=(x,y,w)=>{ found(x,y,w); logs(x-w/2-6,y-2); stones(x+w/2+6,y); sign(x+w/2-6,y-8); for(const px of [-w/2+4,w/2-4]) pole(x+px,y-8,x+px,y-20,1.8); };
  const sparkle=(x,y,s,c)=>{ g.fillStyle=c||'#fff6d0'; g.beginPath(); for(let p=0;p<8;p++){ const rr=p%2?s*.35:s, pa=p/8*TAU+t; g.lineTo(x+Math.cos(pa)*rr, y+Math.sin(pa)*rr); } g.fill(); };

  // Sternwarte
  const drawObs=(x,y,s)=>{
    if(s===0){ plot(x,y-6); return; } if(s===1){ stage1(x,y-2,52); return; }
    found(x,y-2,56);
    const th=s===2?.55:1, top=y-10-36*th;
    P_([[x-18,y-10],[x-15,top],[x+15,top],[x+18,y-10]]); const gr=g.createLinearGradient(x-18,0,x+18,0); gr.addColorStop(0,'#d6cde6'); gr.addColorStop(1,'#9a90b0'); fillS(gr,2.6);
    g.strokeStyle='rgba(43,33,53,.25)'; g.lineWidth=1; for(let yy=y-18;yy>top;yy-=8){ g.beginPath(); g.moveTo(x-17,yy); g.lineTo(x+17,yy); g.stroke(); }
    if(s===2){ scaffoldR(x,y-8,46,64,5); return; }
    P_([[x-5,y-10],[x-5,y-21],[x+5,y-21],[x+5,y-10]]); fillS('#5a4a7a',1.8); g.beginPath(); g.moveTo(x-4,y-30); g.lineTo(x-4,y-36); g.quadraticCurveTo(x,y-41,x+4,y-36); g.lineTo(x+4,y-30); g.closePath(); fillS('#ffe9a0',1.6);
    g.beginPath(); g.arc(x,y-46,19,Math.PI,0); g.closePath(); const dg=g.createLinearGradient(0,y-66,0,y-46); dg.addColorStop(0,'#7a6af0'); dg.addColorStop(1,'#3d3292'); fillS(dg,2.6);
    g.strokeStyle='#ffd56a'; g.lineWidth=2; g.beginPath(); g.moveTo(x-19,y-46); g.lineTo(x+19,y-46); g.stroke(); for(const a of [-2.4,-1.57,-.75]){ ci(x+Math.cos(a)*13,y-46+Math.sin(a)*13,1.6,'#ffd56a',0); }
    g.save(); g.translate(x+4,y-58); g.rotate(-.7); P_([[-3,-4],[22,-6],[22,6],[-3,4]]); fillS('#d8b45a',2); el(22,0,2.4,6,'#8ab8ff',1.4); g.restore();
    if(s>=4){ // Balkon mit Laternen, Sternenwimpel
      P_([[x-24,y-30],[x+24,y-30],[x+22,y-26],[x-22,y-26]]); fillS('#8a6238',1.8); for(const dx of [-20,20]){ halo(x+dx,y-36,12,'rgba(255,220,140,.8)'); ci(x+dx,y-36,3,'#ffd34a',1.4); }
      g.strokeStyle=O; g.lineWidth=1; g.beginPath(); g.moveTo(x-19,y-46); g.quadraticCurveTo(x-34,y-36,x-40,y-14); g.stroke(); for(let i=1;i<5;i++){ const u=i/5; sparkle(x-19-u*21,y-46+u*30+Math.sin(u*3)*2,3.2,'#ffe9a0'); } }
    if(s>=5){ halo(x+14,y-80,40,'rgba(190,170,255,.7)'); for(let i=0;i<7;i++){ const a=t*.8+i*.9; sparkle(x+Math.cos(a)*34,y-70+Math.sin(a)*12,3.4); } // Sternbild über der Kuppel
      g.strokeStyle='rgba(255,246,208,.8)'; g.lineWidth=1; const pts=[[x-20,y-96],[x-6,y-104],[x+8,y-98],[x+22,y-108],[x+30,y-92]]; g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p)); g.stroke(); for(const p of pts) sparkle(p[0],p[1],3,'#fff6d0'); }
  };
  // Schneiderei
  const drawTail=(x,y,s)=>{
    if(s===0){ plot(x,y-6); return; } if(s===1){ stage1(x,y-2,54); return; }
    found(x,y-2,58,'#d8b080');
    if(s===2){ P_([[x-26,y-10],[x,y-34],[x+26,y-10]]); fillS('rgba(240,190,190,.85)',2); for(const dx of [-12,0,12]){ g.strokeStyle='#ffe6b0'; g.lineWidth=1.6; g.beginPath(); g.moveTo(x,y-32); g.lineTo(x+dx*1.9,y-11); g.stroke(); } scaffoldR(x,y-8,48,56,9); return; }
    P_([[x-28,y-10],[x,y-60],[x+28,y-10]]); const gr=g.createLinearGradient(x-26,0,x+26,0); gr.addColorStop(0,'#d84a62'); gr.addColorStop(.5,'#ff8a8a'); gr.addColorStop(1,'#b83a54'); fillS(gr,2.6);
    for(const dx of [-12,0,12]){ g.strokeStyle='#ffe6b0'; g.lineWidth=2; g.beginPath(); g.moveTo(x,y-58); g.lineTo(x+dx*1.9,y-11); g.stroke(); }
    P_([[x-9,y-10],[x,y-32],[x+9,y-10]]); fillS('#4a2a3a',2); halo(x,y-16,14,'rgba(255,200,140,.6)');
    g.strokeStyle=O; g.lineWidth=2; g.beginPath(); g.moveTo(x,y-60); g.lineTo(x,y-72); g.stroke(); P_([[x,y-72],[x+12+Math.sin(t*3)*2,y-68],[x,y-64]]); fillS('#ffd34a',1.6);
    if(s>=4){ // Schneiderpuppe + Stoffballen + Wimpelkette
      const mx2=x-38; pole(mx2,y-6,mx2,y-18,1.6); el(mx2,y-26,6,9,'#8ee070',1.8); ci(mx2,y-38,3.6,'#e8d6b0',1.6);
      for(const [dx,c] of [[24,'#7ad0ff'],[31,'#c690ff'],[27.5,'#ffd34a']]) el(x+dx,y-14-(dx===27.5?8:0),4.6,6.2,c,1.6);
      g.strokeStyle=O; g.lineWidth=1.2; g.beginPath(); g.moveTo(x-28,y-12); g.quadraticCurveTo(x-44,y-30,x,y-60); g.stroke(); const fl=['#7ad0ff','#ffd34a','#8ee070','#c690ff','#ff8a8a']; for(let i=0;i<5;i++){ const u=(i+.5)/5, fx=(1-u)*(1-u)*(x-28)+2*u*(1-u)*(x-44)+u*u*x, fy=(1-u)*(1-u)*(y-12)+2*u*(1-u)*(y-30)+u*u*(y-60); P_([[fx-3,fy],[fx+3,fy],[fx,fy+6]]); fillS(fl[i],1.1); } }
    if(s>=5){ // Glitzerstoff, der über dem Zelt schwebt (Kosmetik-Meisterstufe)
      halo(x,y-80,34,'rgba(255,200,240,.7)'); g.save(); g.translate(x,y-84+Math.sin(t*2)*2); g.rotate(Math.sin(t)*.15); P_([[-16,-4],[16,-8],[14,6],[-14,8]]); const sg=g.createLinearGradient(-16,0,16,0); sg.addColorStop(0,'#ff9ad6'); sg.addColorStop(.5,'#fff0a0'); sg.addColorStop(1,'#9ad6ff'); fillS(sg,2); g.restore(); for(let i=0;i<5;i++) sparkle(x-20+i*10,y-96+Math.sin(t*3+i)*4,2.6); }
  };
  // Nest
  const drawNest=(x,y,s)=>{
    if(s===0){ plot(x,y-2); return; } if(s===1){ stage1(x,y,48); return; }
    if(s===2){ found(x,y,50,'#a09080'); el(x,y-10,24,8,'#7a5434',2.4); scaffoldR(x,y-6,46,46,3); return; }
    el(x,y-6,32,13,'#7a5434',2.8); g.strokeStyle='#a07850'; g.lineWidth=2; for(let i=0;i<10;i++){ g.beginPath(); g.moveTo(x-32+i*7,y-15); g.quadraticCurveTo(x-25+i*7,y-2,x-35+i*8,y+3); g.stroke(); }
    el(x,y-12,26,7.5,'#4a3020',2); g.fillStyle='#e8d6a8'; for(let i=0;i<6;i++){ el(x-18+i*7,y-13,2.6,1.2,'#f0e0c0',0,.4); }
    const eggs=s>=4?[[-13,'#9fe0ff'],[0,'#ffd0e0'],[13,'#fff0a0']]:[[-6,'#9fe0ff'],[6,'#ffd0e0']];
    for(const [dx,c] of eggs){ el(x+dx,y-18,6.4,8.4,c,2); g.fillStyle='rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(x+dx-2,y-21,1.6,2.6,0,0,TAU); g.fill(); ci(x+dx+2,y-15,1.2,'rgba(43,33,53,.25)',0); }
    halo(x,y-20,30,'rgba(255,240,170,.45)');
    const chick=(cx,cy,c,flip)=>{ g.save(); g.translate(cx,cy+Math.sin(t*4+cx)*1.5); g.scale(flip?-1:1,1); el(0,8,8,7,c,2); ci(-3,0,6.5,c,2); ci(-4.5,-1,1.3,O,0); P_([[-9,0],[-13,2],[-9,3]]); fillS('#ff9a3a',1.2); el(4,6,3.6,2.2,mix(c,'#ffffff',.4),1.2,-.4); g.restore(); };
    chick(x+30,y-24,'#ffd34a');
    if(s>=4){ chick(x-32,y-22,'#9fe0ff',true); // kleines Nest-Dach aus Zweigen
      g.strokeStyle=O; g.lineWidth=4; g.beginPath(); g.moveTo(x-30,y-10); g.quadraticCurveTo(x-30,y-48,x,y-52); g.quadraticCurveTo(x+30,y-48,x+30,y-10); g.stroke(); g.strokeStyle='#8a6238'; g.lineWidth=2.2; g.stroke(); for(const [lx,ly] of [[x-24,y-36],[x,y-52],[x+22,y-38],[x-12,y-48],[x+12,y-48]]) el(lx,ly,4,2.2,'#6ac85a',1.2,lx*.1); }
    if(s>=5){ chick(x,y-40,'#c690ff'); halo(x,y-30,44,'rgba(255,230,160,.5)'); for(let i=0;i<4;i++) sparkle(x-30+i*20,y-58+Math.sin(t*2+i)*3,2.6); }
  };
  // Quelle
  const drawSpring=(x,y,s)=>{
    if(s===0){ plot(x,y-2); return; } if(s===1){ stage1(x,y,46); return; }
    found(x,y,48);
    P_([[x-21,y-8],[x-18,y-20],[x+18,y-20],[x+21,y-8]]); fillS('#c8c0d0',2.4); g.strokeStyle='rgba(43,33,53,.3)'; g.lineWidth=1; for(const dx of [-9,0,9]){ g.beginPath(); g.moveTo(x+dx,y-20); g.lineTo(x+dx,y-8); g.stroke(); }
    if(s===2){ el(x,y-20,18,5,'#7a7488',2); scaffoldR(x,y-6,40,40,7); return; }
    el(x,y-20,18,5,'#5ac8ff',2); g.fillStyle='rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(x-5,y-21,6,1.4,0,0,TAU); g.fill();
    halo(x,y-26,30,'rgba(140,220,255,.55)'); g.strokeStyle='rgba(220,250,255,.95)'; g.lineWidth=2.2; g.beginPath(); g.moveTo(x,y-20); g.quadraticCurveTo(x-2,y-40,x-10,y-30-((t*20)%6)); g.moveTo(x,y-20); g.quadraticCurveTo(x+2,y-42,x+10,y-30-((t*20+3)%6)); g.stroke(); ci(x,y-24,2.4,'#e8fbff',0);
    if(s>=4){ // Seerosen + Steinfigur (Fisch) in der Mitte
      el(x-9,y-20,3.4,1.6,'#6ac85a',1,0); ci(x-9,y-21,1.4,'#ffc2d6',0); el(x+10,y-19,3.4,1.6,'#6ac85a',1,0);
      for(const dx of [-24,24]){ pole(x+dx,y-6,x+dx,y-24,1.6); halo(x+dx,y-27,12,'rgba(160,230,255,.8)'); ci(x+dx,y-27,3,'#bff0ff',1.4); } }
  };
  drawObs(OBS[0],OBS[1],st.obs); drawTail(TAIL[0],TAIL[1],st.tail);
  g.save(); g.translate(NE[0],NE[1]); g.scale(1.15,1.15); g.translate(-NE[0],-NE[1]); drawNest(NE[0],NE[1],st.nest); g.restore();
  g.save(); g.translate(SP[0],SP[1]); g.scale(1.1,1.1); g.translate(-SP[0],-SP[1]); drawSpring(SP[0],SP[1],st.spring); g.restore();

  // Sprössling am Fuß des Baums
  { const x=MX+48, y=MY+8, by=Math.sin(t*3)*1.2; g.fillStyle='rgba(30,20,40,.25)'; g.beginPath(); g.ellipse(x,y+2,13,4,0,0,TAU); g.fill();
    el(x,y-11+by,13,12,'#ffe27a',2.6); ci(x-4,y-13+by,1.8,O,0); ci(x+4,y-13+by,1.8,O,0); el(x-7,y-9+by,2.6,1.6,'rgba(255,140,140,.6)',0); el(x+7,y-9+by,2.6,1.6,'rgba(255,140,140,.6)',0);
    g.strokeStyle=O; g.lineWidth=3; g.beginPath(); g.moveTo(x,y-22+by); g.lineTo(x,y-29+by); g.stroke(); g.strokeStyle='#4a9a3a'; g.lineWidth=1.6; g.stroke(); el(x-6,y-31+by,7,3.6,'#6ac85a',2,-.5); el(x+6,y-31+by,7,3.6,'#6ac85a',2,.5); }

  // Glühwürmchen / Blütenblätter mit Leben
  if(L>.3){ const r=mulberry(3); for(let i=0;i<Math.round(24*L);i++){ const x=(r()*360+t*10*(i%2?1:-1))%360, y=170+r()*300+Math.sin(t+i)*6; halo((x+360)%360,y,7,'rgba(255,240,150,.7)'); ci((x+360)%360,y,1.3,'#fff6c0',0); } }
}
return {scene:wbScene,mix};
})();
