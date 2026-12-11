'use strict';
// Teilen-Bild (shareCard), Duell-Karte
let shBlob=null;
function shareCard(){ const W=1080, H=1350, c=document.createElement('canvas'); c.width=W; c.height=H; const g=c.getContext('2d'); g.lineJoin='round';
  const B=beatenCh(), mb=META.mb||{}, nB=B.length, top=nB?B[nB-1]:0;
  const bg=g.createRadialGradient(W/2,420,60,W/2,600,900); bg.addColorStop(0,'#3f8f6a'); bg.addColorStop(.55,'#1f4a3f'); bg.addColorStop(1,'#10221f'); g.fillStyle=bg; g.fillRect(0,0,W,H);
  g.globalAlpha=.07; g.fillStyle='#fff'; for(let a=0;a<24;a++){ g.beginPath(); g.moveTo(W/2,430); g.arc(W/2,430,1300,a*TAU/24,a*TAU/24+.11); g.fill(); } g.globalAlpha=1;
  const txt=(t,x,y,sz,col,al,sw)=>{ g.font='700 '+sz+'px Fredoka, ui-rounded, sans-serif'; g.textAlign=al||'center'; g.textBaseline='middle'; const lw=sw==null?sz*.22:sw; if(lw>0){ g.lineWidth=lw; g.strokeStyle=OUT; g.strokeText(t,x,y); } g.fillStyle=col||'#fff'; g.fillText(t,x,y); };
  const rr=(x,y,w,h,r,f,st)=>{ g.beginPath(); g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h); if(f){ g.fillStyle=f; g.fill(); } if(st){ g.lineWidth=st; g.strokeStyle=OUT; g.stroke(); } };
  txt('Sprössling',W/2,84,96,'#fff'); txt('Mein Fortschritt',W/2,160,40,'#ffd23f');
  // Held
  g.fillStyle='rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(W/2,468,200,42,0,0,TAU); g.fill();
  const hero=heroCanvas(460,370,5.6); g.drawImage(hero,W/2-230,176);
  txt(CHARS[META.char||'sprout'].n,W/2,552,50,'#fff'); rr(W/2-170,588,340,56,28,'#ffd23f',5); txt('Abenteuerstufe '+(META.wl||1),W/2,617,32,OUT,'center',0);
  // Ausrüstung
  const tiles=[]; for(const sl of SLOTS){ const it=(META.items||[]).find(x=>x.id===(META.eq||{})[sl.id]); tiles.push(it?itemCanvas(it,150):null); }
  if(META.pet&&(META.pets||{})[META.pet]) tiles.push(petCanvas(META.pet,150));
  const tw=142, gap=16, tx0=W/2-(tiles.length*tw+(tiles.length-1)*gap)/2;
  tiles.forEach((t,i)=>{ const x=tx0+i*(tw+gap), y=672; if(t){ g.save(); rr(x,y,tw,tw,22); g.clip(); g.drawImage(t,x,y,tw,tw); g.restore(); rr(x,y,tw,tw,22,null,6); } else { rr(x,y,tw,tw,22,'rgba(0,0,0,.3)',5); txt('–',x+tw/2,y+tw/2,40,'rgba(255,255,255,.4)','center',0); } });
  // Inseln
  txt('Inseln befreit: '+nB+' / '+CHAPTERS.length,W/2,866,40,'#fff');
  const NI=CHAPTERS.length, nc=NI<=6?3:NI<=8?4:NI<=10?5:6, nr=Math.ceil(NI/nc), gp=nc>3?14:24, rg=nc>3?8:-2, iw=Math.round(Math.min(nc>3?214:256,(1040-gp*(nc-1))/nc,((nr>2?370:340)-rg*(nr-1))/nr*256/176)), ih=Math.round(iw*176/256), ks=iw/214, y0=nc>3?904:900; for(let i=0;i<NI;i++){ const col=i%nc, row=(i/nc)|0, rn=Math.min(nc,NI-row*nc), x=W/2-(iw*rn+gp*(rn-1))/2+col*(iw+gp), y=y0+row*(ih+rg); const done=B.includes(i), open=i<=(META.chap||0);
    const ic=islandCanvas(iw,ih,i,true); g.save(); if(!done) g.filter=open?'saturate(.55) brightness(.7)':'grayscale(1) brightness(.32)'; g.drawImage(ic,x,y); g.restore(); g.filter='none';
    if(done){ drawMedal(g,x+iw-34*ks,y+30*ks,22*ks,chBest(i).med||1); }
    else if(done){ const cx1=x+iw-34*ks, cy1=y+34*ks; g.fillStyle='#7fe06a'; g.beginPath(); g.arc(cx1,cy1,20*ks,0,TAU); g.fill(); g.lineWidth=5*ks; g.strokeStyle=OUT; g.stroke(); g.lineWidth=7*ks; g.lineCap='round'; g.beginPath(); g.moveTo(cx1-10*ks,cy1); g.lineTo(cx1-3*ks,cy1+8*ks); g.lineTo(cx1+11*ks,cy1-8*ks); g.stroke(); }
    else if(!open) txt('?',x+iw/2,y+ih/2-6,Math.round(64*ks),'rgba(255,255,255,.5)','center',0); }
  // Rekorde
  const chips=[]; if(mb.arena) chips.push('Wellenprobe: Runde '+mb.arena); if(mb.rushT) chips.push('Hüterprobe: '+(mb.rushN||'')+' Hüter in '+fmt(mb.rushT)); const nA=Object.values(META.ach||{}).filter(v=>v>=1).length; chips.push('Erfolge: '+nA+' / '+ACH.length);
  g.font='700 30px Fredoka, ui-rounded, sans-serif'; const cw=chips.map(t=>g.measureText(t).width+44), tot=cw.reduce((a,b)=>a+b,0)+(chips.length-1)*14; let cx0=W/2-tot/2;
  chips.forEach((t,i)=>{ rr(cx0,1258,cw[i],50,25,'rgba(0,0,0,.4)',0); txt(t,cx0+cw[i]/2,1284,30,'#fff','center',0); cx0+=cw[i]+14; });
  txt('Wie weit bist du?  gen1helles.github.io/sproessling',W/2,1328,26,'rgba(255,255,255,.75)','center',0);
  return c; }
// Duell-Karte (v1.9): Ergebnisbild nach Herausforderung/Wochenprobe. Vorbild Wordle: der Lauf als Kästchen-Reihe erzählt die Geschichte
// (grün = ohne Treffer, gelb = leicht, orange = schwer, Totenkopf = hier gefallen), ohne die Räume zu verraten; Link nur klein, nicht aufdringlich.
const rlogSq=v=>v<=0.001?'🟩':v<.25?'🟨':'🟧';
function duelRow(){ const L=(G.rlog||[]).slice(0,G.mlen||12), n=G.mlen||12, out=L.map(rlogSq); if(!G.mwin&&out.length<n) out.push('💀'); while(out.length<n) out.push('⬛'); return out; }
function duelText(){ const row=duelRow().join(''); const head=G.chal?'Sprössling-Duell '+G.chal+(G.fair?' (fair)':''):'Sprössling-Wochenprobe '+(G.wid||''); return head+'\n'+row+'\n'+(G.mwin?'Geschafft in '+fmt(G.run):'Raum '+Math.min(G.room+1,G.mlen||12)+(G.lastHit?' · 💀 '+srcName(G.lastHit):''))+(G.chal?'\nSchaffst du es besser? Unter Proben → Herausforderung → Code:\n'+ghostCode():'')+'\ngen1helles.github.io/sproessling'; }
function duelCard(){ const W=1080, H=1350, c=document.createElement('canvas'); c.width=W; c.height=H; const g=c.getContext('2d'); g.lineJoin='round';
  const bg=g.createRadialGradient(W/2,380,60,W/2,600,950); bg.addColorStop(0,'#5a3f9a'); bg.addColorStop(.55,'#2a2350'); bg.addColorStop(1,'#120f24'); g.fillStyle=bg; g.fillRect(0,0,W,H);
  const txt=(t,x,y,sz,col,al,sw)=>{ g.font='700 '+sz+'px Fredoka, ui-rounded, sans-serif'; g.textAlign=al||'center'; g.textBaseline='middle'; const lw=sw==null?sz*.22:sw; if(lw>0){ g.lineWidth=lw; g.strokeStyle=OUT; g.strokeText(t,x,y); } g.fillStyle=col||'#fff'; g.fillText(t,x,y); };
  const rr=(x,y,w,h,r,f,st)=>{ g.beginPath(); g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h); if(f){ g.fillStyle=f; g.fill(); } if(st){ g.lineWidth=st; g.strokeStyle=OUT; g.stroke(); } };
  txt(G.chal?'Duell':'Wochenprobe',W/2,96,104,'#fff'); if(G.chal){ rr(W/2-230,170,460,84,42,'#ffd23f',6); txt(G.chal,W/2,213,56,OUT,'center',0); if(G.fair) txt('fair · gleiche Ausrüstung',W/2,290,34,'#c9b8ff','center',0); }
  // Held mit Waffe
  g.fillStyle='rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(W/2,640,170,36,0,0,TAU); g.fill(); const hero=heroCanvas(400,320,4.8); g.drawImage(hero,W/2-200,340);
  // Ergebnis
  txt(G.mwin?'Geschafft!':'Raum '+Math.min(G.room+1,G.mlen||12)+' von '+(G.mlen||12),W/2,712,72,G.mwin?'#7fe06a':'#fff'); txt(G.mwin?'in '+fmt(G.run):(G.lastHit?'💀 '+srcName(G.lastHit):''),W/2,790,48,'#ffd23f');
  // Raumleiste
  const row=duelRow(), n=row.length, sz=Math.min(70,Math.floor(960/n)-10), x0=W/2-(n*(sz+10)-10)/2; row.forEach((q,i)=>{ const x=x0+i*(sz+10), y=850, col=q==='🟩'?'#5fd068':q==='🟨'?'#f3d23a':q==='🟧'?'#f39a3a':q==='💀'?'#e5413a':'rgba(255,255,255,.12)'; rr(x,y,sz,sz,12,col,q==='⬛'?0:5); if(q==='💀') txt('☠',x+sz/2,y+sz/2+2,sz*.6,'#fff','center',0); });
  txt('grün = kein Treffer · gelb = leicht · orange = schwer',W/2,850+sz+40,28,'rgba(255,255,255,.7)','center',0);
  // Fähigkeiten
  const sk=SK.filter(k=>S[k.id]>0).slice(0,14), iw=96, gp=14, per=7; sk.forEach((k,i)=>{ const r=(i/per)|0, cI=i%per, nr=Math.min(per,sk.length-r*per), x=W/2-(nr*iw+(nr-1)*gp)/2+cI*(iw+gp), y=1010+r*(iw+gp); const ic=iconCanvas(k.id,k.cat,iw); g.drawImage(ic,x,y,iw,iw); if(S[k.id]>1){ g.fillStyle=OUT; g.beginPath(); g.arc(x+iw-12,y+iw-12,18,0,TAU); g.fill(); txt(''+S[k.id],x+iw-12,y+iw-11,24,'#fff','center',0); } });
  txt(G.chal?'Schlägst du mich? Code unter Proben → Herausforderung':'Wie weit kommst du diese Woche?',W/2,1268,34,'#fff','center',0); txt('gen1helles.github.io/sproessling',W/2,1318,24,'rgba(255,255,255,.55)','center',0);
  return c; }
let shDuel=false;
function doShare(){ if(state==='end'&&G&&(G.chal||G.mode==='week')){ sfx('click'); shDuel=true; $('sShare').hidden=false; $('bShGo').disabled=true; $('shImg').removeAttribute('src'); $('sShare').querySelector('h3').textContent=G.chal?'Duell-Karte':'Wochenprobe';
    setTimeout(()=>{ let c; try{ c=duelCard(); }catch(e){ console.error(e); c=null; } if(!c){ $('bShGo').disabled=false; shBlob=null; return; } $('shImg').src=c.toDataURL('image/png'); c.toBlob(b=>{ shBlob=b; $('bShGo').disabled=false; },'image/png'); },30); return; }
  shDuel=false; $('sShare').querySelector('h3').textContent='Dein Stand';
  sfx('click'); META.shareNew=0; saveMeta(); updShareDot(); $('sShare').hidden=false; $('bShGo').disabled=true; $('shImg').removeAttribute('src');
  setTimeout(()=>{ let c; try{ c=shareCard(); }catch(e){ console.error(e); c=null; } if(!c){ $('bShGo').disabled=false; shBlob=null; return; } $('shImg').src=c.toDataURL('image/png'); c.toBlob(b=>{ shBlob=b; $('bShGo').disabled=false; },'image/png'); },30); }
function shareGo(){ sfx('click'); const t=shDuel?duelText():shareText(); const f=shBlob?new File([shBlob],shDuel?'sproessling-duell.png':'sproessling-fortschritt.png',{type:'image/png'}):null;
  if(f&&navigator.canShare&&navigator.canShare({files:[f]})){ navigator.share({files:[f],text:t}).catch(()=>{}); return; }
  if(f){ const a=document.createElement('a'); a.href=URL.createObjectURL(f); a.download=f.name; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),4000); }
  if(navigator.clipboard) navigator.clipboard.writeText(t).then(()=>toast(f?'Bild gespeichert, Text kopiert – schick beides deinen Freunden!':'Text kopiert – schick ihn deinen Freunden!')).catch(()=>{}); else if(navigator.share) navigator.share({text:t}).catch(()=>{}); }
$('bShGo').onclick=shareGo; $('bShX').onclick=()=>{ sfx('close',{vol:.4}); $('sShare').hidden=true; };
function updShareDot(){ $('bShareTop').classList.toggle('new',!!META.shareNew); }
$('bShare').onclick=$('bShareTop').onclick=$('bEndShare').onclick=doShare; updShareDot();
