'use strict';
// Weltenbaum: Szene/Bedienung, Panel, Bauen, Begleiter-Nest, Intro, Lobby-Knopf
/* ---------- Weltenbaum: Szene ---------- */
let wbRaf=0, wbSel=null, wbFx=null, wbDisp=null, wbK=1, wbOX=0, wbOY=0, wbT0=0;
function wbState(t){ const w=wbS(), p=Object.assign({},w.p,wbDisp||{}); const b=WB_ORD.reduce((a,k)=>a+p[k],0);
  return {life:Math.min(1,b/20),crown:p.crown,nest:p.nest,obs:p.obs,tail:p.tail,spring:p.spring,t}; }
function wbFit(){ const c=$('wbC'), r=c.getBoundingClientRect(), dpr=Math.min(1.5,window.devicePixelRatio||1); const W=Math.max(1,Math.round(r.width*dpr)), H=Math.max(1,Math.round(r.height*dpr)); if(c.width!==W||c.height!==H){ c.width=W; c.height=H; }
  wbK=Math.min(r.width/360,r.height/600); wbOX=(r.width-360*wbK)/2; wbOY=Math.max(0,(r.height-640*wbK)*.3); return dpr; }
function wbLabel(g,id,t){ const P0=WBP[id], [x,y0]=P0.pos, lv=wbLv(id), mx=wbMax(id), y=id==='crown'?92:y0+(id==='nest'||id==='spring'?34:30), lock=id==='crown'&&!wbCrownOpen(), sel=wbSel===id;
  g.save(); g.font='700 11px Fredoka, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; const tw=Math.max(g.measureText((lock?'🔒 ':'')+P0.n).width,mx*8)+16, h=27;
  g.globalAlpha=sel?1:.92; g.fillStyle=sel?'#fff3b0':'rgba(255,250,240,.93)'; g.strokeStyle=OUT; g.lineWidth=2.2; g.beginPath(); g.roundRect?g.roundRect(x-tw/2,y-h/2,tw,h,9):g.rect(x-tw/2,y-h/2,tw,h); g.fill(); g.stroke();
  g.fillStyle=OUT; g.fillText((lock?'🔒 ':'')+P0.n,x,y-5); for(let i=0;i<mx;i++){ g.beginPath(); g.arc(x-(mx-1)*4+i*8,y+6.5,2.6,0,TAU); g.fillStyle=i<lv?'#ffc83a':'rgba(43,33,53,.2)'; g.fill(); if(i<lv){ g.lineWidth=1; g.stroke(); } }
  if(wbCan(id)){ const b=Math.abs(Math.sin(t*3.2))*4; g.globalAlpha=1; g.beginPath(); g.arc(x+tw/2-2,y-h/2-2-b,7,0,TAU); g.fillStyle='#ff5a4a'; g.fill(); g.lineWidth=2; g.stroke(); g.fillStyle='#fff'; g.font='700 10px Fredoka, sans-serif'; g.fillText('!',x+tw/2-2,y-h/2-1.5-b); }
  g.restore(); }
let wbLast=0;
function wbFrame(now){ if($('sWB').hidden){ wbRaf=0; return; } wbRaf=requestAnimationFrame(wbFrame); if(now-wbLast<45) return; wbLast=now; /* ~20 Bilder/s reichen für die ruhige Szene */ const c=$('wbC'), g=c.getContext('2d'), dpr=wbFit(), t=(now-wbT0)/1000;
  let sx=0, sy=0; const f=wbFx; if(f){ const e=t-f.t0; if(e<.9){ const a=(1-e/.9)*3; sx=(Math.random()-.5)*a; sy=(Math.random()-.5)*a; } }
  g.setTransform(1,0,0,1,0,0); g.fillStyle='#1a1428'; g.fillRect(0,0,c.width,c.height);
  g.setTransform(wbK*dpr,0,0,wbK*dpr,(wbOX+sx)*dpr,(wbOY+sy)*dpr); WBS.scene(g,wbState(t));
  for(const id of [...WB_ORD,'crown']) wbLabel(g,id,t);
  if(f) wbFxDraw(g,f,t);
  g.setTransform(1,0,0,1,0,0); const W=c.width, H=c.height, vg=g.createRadialGradient(W/2,H*.45,Math.min(W,H)*.35,W/2,H*.45,Math.max(W,H)*.75); vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(12,8,22,.5)'); g.fillStyle=vg; g.fillRect(0,0,W,H);
  if(f){ const e=t-f.t0; if(e>.42&&e<.9){ g.fillStyle='rgba(255,250,225,'+(.55*(1-(e-.42)/.48))+')'; g.fillRect(0,0,W,H); } if(e>(f.big?4.2:2.2)) wbFx=null; } }
function wbFxDraw(g,f,t){ const e=t-f.t0, [x,y]=f.pos;
  if(!f.P){ f.P=[]; for(let i=0;i<34;i++){ const a=Math.random()*TAU, s=20+Math.random()*60; f.P.push({a,s,r:6+Math.random()*10,k:'d'}); } for(let i=0;i<26;i++){ const a=Math.random()*TAU; f.P.push({a,s:60+Math.random()*90,r:2+Math.random()*2.5,k:'s',c:pick(['#ffe27a','#fff','#9fffd0','#ffb0d8'])}); } }
  if(e>=.42&&wbDisp) wbDisp=null;
  for(const q of f.P){ if(q.k==='d'){ if(e>1.1) continue; const u=Math.min(1,e/.5), al=e<.5?.9:.9*(1-(e-.5)/.6); g.globalAlpha=Math.max(0,al); g.fillStyle=e<.45?'#d8c8b0':'#efe6d6'; g.beginPath(); g.arc(x+Math.cos(q.a)*q.s*u*.7,y-12+Math.sin(q.a)*q.s*u*.45-u*10,q.r*(.6+u*.8),0,TAU); g.fill(); }
    else { if(e<.45||e>2) continue; const u=(e-.45)/1.55; g.globalAlpha=Math.max(0,1-u); g.fillStyle=q.c; const d=q.s*Math.sqrt(u); g.beginPath(); g.arc(x+Math.cos(q.a)*d,y-14+Math.sin(q.a)*d*.7-u*20,q.r,0,TAU); g.fill(); } }
  g.globalAlpha=1;
  if(e>.45&&e<2){ const u=(e-.45)/1.55; g.save(); g.translate(x,y-20); g.globalAlpha=(1-u)*.55; for(let i=0;i<10;i++){ g.rotate(TAU/10+u*.3); g.fillStyle='#fff3c0'; g.beginPath(); g.moveTo(-4,0); g.lineTo(-12,-60-u*40); g.lineTo(12,-60-u*40); g.lineTo(4,0); g.fill(); } g.restore(); g.globalAlpha=1; }
  if(f.big&&e>.5){ const u=Math.min(1,(e-.5)/3.5); g.save(); g.globalAlpha=1-u; for(let i=0;i<60;i++){ const a=i*2.39996, d=40+((e*120+i*37)%260); g.fillStyle=['#ffd23f','#ff8ab3','#9fe0ff','#a6ec78','#fff'][i%5]; g.fillRect(180+Math.cos(a)*d*.9,230+Math.sin(a)*d*.8+e*30,4,7); } g.restore(); }
}
function wbHit(px,py){ const lx=(px-wbOX)/wbK, ly=(py-wbOY)/wbK; let best=null, bd=1e9;
  for(const id of WB_ORD){ const [x,y]=WBP[id].pos, d=Math.hypot(lx-x,(ly-(y-14))*1.1); if(d<54&&d<bd){ bd=d; best=id; } }
  if(!best&&Math.hypot(lx-180,(ly-215)*.9)<115) best='crown'; if(!best&&Math.abs(lx-180)<45&&Math.abs(ly-92)<16) best='crown'; return best; }
function wbOpenScene(){ if(!wbOpen()) return; wbS(); const bk=wbBack(), bt=bk?'Für deine Albtraum-Siege und Glut-Rekorde schenkt dir der Baum einmalig '+bk+' Material aus den passenden Kapiteln.':''; if(META.wbRN){ META.wbRN=0; saveMeta(); setTimeout(()=>info({tag:'Weltenbaum',title:'Ein neuer Anfang',text:'Der Weltenbaum beginnt von vorn. Sein Material holst du dir jetzt selbst aus den Kapiteln – welches es wo gibt, steht bei jedem Kapitel.'+(bt?' '+bt:'')}),400); } else if(bk) setTimeout(()=>info({tag:'Weltenbaum',title:'Der Baum erinnert sich',text:bt}),400); $('sWB').hidden=false; wbSel=null; wbFx=null; wbDisp=null; $('wbPan').hidden=true; $('wbBag').hidden=true; wbT0=performance.now(); if(!wbRaf) wbRaf=requestAnimationFrame(wbFrame); sfx('open',{vol:.5}); wbHint(); }
function wbClose(){ $('sWB').hidden=true; if(wbRaf) cancelAnimationFrame(wbRaf); wbRaf=0; if(state==='menu') lobbyTab(tab); }
function wbHint(){ const h=$('wbHint'), any=WB_ORD.some(k=>wbLv(k)>0); h.hidden=!!wbSel; h.textContent=any?'Tippe ein Bauwerk an':'Tippe einen Bauplatz an, um zu bauen'; }
function wbCostRow(ci,n){ const d=document.createElement('div'), h=wbHas(ci), ok=h>=n, lockC=ci>(META.chap||0); d.className='wbCost'+(ok?' ok':'')+(!ok&&!lockC?' go':''); if(!ok&&!lockC){ d.title='Zum Kapitel'; d.onclick=()=>{ selCh=ci; sfx('click'); wbClose(); renderHome(); }; } d.append(matCanvas(ci,64,lockC)); const s=document.createElement('span'); s.innerHTML='<b></b><i></i>'; s.children[0].textContent=Math.min(h,n)+' / '+n; s.children[1].textContent=MAT[ci].n+' · K'+(ci+1); d.append(s); return d; }
function wbRewardIc(r){ if(r.t==='pet') return petCanvas(r.id,96); if(r.t==='cos') return cosIcon(r.k,r.id); if(r.t==='asp') return aspCanvas(r.id,96); if(r.t==='qev') return qsCanvas(r.k,96); if(r.t==='hatch'||r.t==='warm') return eggCanvas(96,'#9fe0a0'); if(r.t==='gems'){ const c=document.createElement('canvas'); c.width=c.height=96; const g=c.getContext('2d'); g.translate(48,52); g.scale(2.4,2.4); for(const [x,y] of [[-6,4],[6,4],[0,-6]]){ g.save(); g.translate(x,y); matDraw(g,7,0); g.restore(); } return c; }
  const c=document.createElement('canvas'); c.width=c.height=96; const g=c.getContext('2d'); g.translate(48,50); g.scale(2.3,2.3); matDraw(g,r.t==='swap'?13:5,0); return c; }
function wbPanel(){ if(!WBP[wbSel]) return; const id=wbSel, P0=WBP[id], lv=wbLv(id), mx=wbMax(id), st=P0.L[lv], pan=$('wbPan'); pan.innerHTML=''; pan.hidden=false; $('wbBag').hidden=true; wbHint();
  const hd=document.createElement('div'); hd.className='wbHd'; hd.innerHTML='<div><h3></h3><span></span></div><div class="wbPips"></div><button class="ibtn wbX" aria-label="Schließen">✕</button>'; hd.querySelector('h3').textContent=P0.n; hd.querySelector('span').textContent=P0.sub+' · Stufe '+lv+' / '+mx;
  hd.querySelector('.wbPips').innerHTML=Array.from({length:mx},(_,i)=>'<i'+(i<lv?' class="on"':'')+'></i>').join(''); hd.querySelector('.wbX').onclick=()=>{ sfx('click'); wbSel=null; pan.hidden=true; wbHint(); }; pan.append(hd);
  if(id==='crown'&&!wbCrownOpen()){ const p=document.createElement('p'); p.className='wbTx'; p.textContent='Die Krone erwacht erst, wenn Nest, Quelle, Sternwarte und Schneiderei ganz fertig sind (Stufe 5).'; pan.append(p); }
  else if(st){ const nx=document.createElement('div'); nx.className='wbNext'; const ic=document.createElement('div'); ic.className='wbRic'; ic.append(wbRewardIc(st.r)); const tx=document.createElement('div'); tx.innerHTML='<small>Stufe '+(lv+1)+'</small><b></b><span></span>'; tx.children[1].textContent=st.rn; tx.children[2].textContent=st.rd; nx.append(ic,tx); pan.append(nx);
    const cs=document.createElement('div'); cs.className='wbCosts'; for(const [ci,n] of st.c) cs.append(wbCostRow(ci,n)); pan.append(cs);
    if(st.s){ const ok=wbSealOk(st.s), s=document.createElement('div'); s.className='wbSeal'+(ok?' ok':''); s.innerHTML='<i></i><span></span><b></b>'; s.children[0].textContent=ok?'✔':'🔒'; s.children[1].textContent='Können-Siegel: '+wbSealTxt(st.s); s.children[2].textContent=ok?'':'fehlt'; pan.append(s); }
    const b=document.createElement('button'); b.className='btn play wbGo'; b.textContent='Bauen'; b.disabled=!wbCan(id); b.onclick=()=>wbBuild(id); pan.append(b); }
  else { const p=document.createElement('p'); p.className='wbTx done'; p.textContent=id==='crown'?'Der Weltenbaum erstrahlt wieder. Danke, kleiner Sprössling!':'Meisterwerk! Dieses Bauwerk ist fertig.'; pan.append(p); }
  // Dauerhafte Funktionen der Bauwerke
  if(id==='nest'&&lv>=1){ const n=wbHatchCost(), tot=Object.values(wbS().m).reduce((a,v)=>a+Math.floor(v),0), d=document.createElement('div'); d.className='wbAct'; d.innerHTML='<div><b>Ei ausbrüten</b><span></span></div>'; d.querySelector('span').textContent=n+' Material, genommen von deinen größten Vorräten. Episch garantiert in spätestens '+((wbLv('nest')>=3?10:15)-(META.ppity||0))+' Eiern.'; d.prepend(eggCanvas(72,'#9fe0a0')); const b=document.createElement('button'); b.className='btn buy'; b.textContent='Brüten'; b.disabled=tot<n; b.onclick=wbHatch; d.append(b); pan.append(d); }
  if(id==='spring'&&lv>=1){ const k=wbSwapK(), d=document.createElement('div'); d.className='wbAct col'; d.innerHTML='<div><b>Material tauschen '+k+' : 1</b><span>Tippe das Material an, das du haben möchtest. Bezahlt wird mit deinem größten Vorrat.</span></div>'; const gr=document.createElement('div'); gr.className='wbSwap';
    for(let ci=0;ci<=Math.min(MAT.length-1,META.chap||0);ci++){ const q=document.createElement('button'); q.append(matCanvas(ci,56)); const e=document.createElement('em'); e.textContent=wbHas(ci); q.append(e); q.title=MAT[ci].n; q.onclick=()=>wbSwap(ci); gr.append(q); } d.append(gr); pan.append(d); }
  if(id==='obs'&&lv>=1){ const d=document.createElement('div'); d.className='wbAct col'; d.innerHTML='<div><b>Deine Aspekte</b><span>Je Waffe ist einer aktiv. Nochmal antippen schaltet ihn ab. Gilt nicht in fairen Herausforderungen.</span></div>'; const gr=document.createElement('div'); gr.className='wbSigns'; const w=wbS(); w.asp=w.asp||{};
    for(const a of ASPS.filter(q=>aspOwn(q.id))){ const on=w.asp[a.w]===a.id, q=document.createElement('button'); q.className='wbSign'+(on?' on':''); q.append(aspCanvas(a.id,64)); const tx=document.createElement('div'); tx.innerHTML='<b></b><span class="m2"></span><span class="d"></span>'; tx.children[0].textContent=a.n; tx.children[1].textContent=WPN[a.w].n+(on?' · aktiv':''); tx.children[2].textContent=a.d; q.append(tx);
      q.onclick=()=>{ w.asp[a.w]=on?null:a.id; saveMeta(); sfx(on?'close':'pick',{vol:.6}); wbPanel(); }; gr.append(q); } d.append(gr); pan.append(d); }
  if(id==='tail'&&lv>=1){ const d=document.createElement('div'); d.className='wbAct'; d.innerHTML='<div><b>Deine Stücke</b><span>Anziehen kannst du sie im Laden unter „Aussehen“.</span></div>'; const b=document.createElement('button'); b.className='btn buy'; b.textContent='Zum Laden'; b.onclick=()=>{ wbClose(); lobbyTab('shop'); setTimeout(()=>{ const h=$('cosHat'); if(h) h.scrollIntoView({block:'center',behavior:'smooth'}); },60); }; d.append(b); pan.append(d); }
}
function wbBag(){ const B=$('wbBag'); if(!B.hidden){ B.hidden=true; return; } $('wbPan').hidden=true; wbSel=null; wbHint(); B.innerHTML='<h3>Beutel</h3><p>Material gibt es in Kapitel-Runs: viel in Kapiteln, die du noch nicht geschafft hast, und auf Albtraum oder mit Glut. Geschaffte Kapitel auf normal geben nur wenig.</p>'; const gr=document.createElement('div'); gr.className='wbBagG';
  MAT.forEach((m,ci)=>{ const lk=ci>(META.chap||0), d=document.createElement('div'); d.className='wbBi'+(lk?' lk':''); d.append(matCanvas(ci,64,lk)); const s=document.createElement('span'); s.innerHTML='<b></b><i></i>'; s.children[0].textContent=lk?'?':wbHas(ci); s.children[1].textContent=(lk?'???':m.n)+' · K'+(ci+1); d.append(s); gr.append(d); }); B.append(gr); B.hidden=false; sfx('open',{vol:.4}); }
function wbTake(n){ const w=wbS(); for(let i=0;i<n;i++){ let bi=-1, bv=0; for(const k in w.m){ if(w.m[k]>bv){ bv=w.m[k]; bi=k; } } if(bi<0||bv<1) return false; w.m[bi]--; } return true; }
function wbSwap(ci){ const k=wbSwapK(), w=wbS(), tot=Object.entries(w.m).reduce((a,[q,v])=>a+(+q===ci?0:Math.floor(v)),0); if(tot<k){ toast('Zu wenig Material zum Tauschen'); return; }
  const sv=w.m[ci]||0; w.m[ci]=-1e9; const ok=wbTake(k); w.m[ci]=sv; if(!ok){ toast('Zu wenig Material zum Tauschen'); return; } w.m[ci]=sv+1; saveMeta(); sfx('gem',{vol:.6}); tone(700,.08,'sine',.04,1100); wbPanel(); }
function wbHatch(){ const n=wbHatchCost(); if(!wbTake(n)){ toast('Zu wenig Material'); return; } const r=rollPet(); saveMeta(); petQ=[r]; petMode=true; chestBack=()=>{ petMode=false; $('sWB').hidden=false; if(!wbRaf) wbRaf=requestAnimationFrame(wbFrame); wbPanel(); }; $('sWB').hidden=true; nextPet(); $('chName').textContent='Nest-Ei'; }
function wbGrant(r){ const out={imgs:[],text:''}; META.cos=META.cos||{own:['red'],scarf:'red'}; META.cos.own=META.cos.own||['red']; META.cos.ow2=META.cos.ow2||[];
  if(r.t==='pet'){ META.pets=META.pets||{}; META.psh=META.psh||{}; if(!META.pets[r.id]) META.pets[r.id]=1; else META.psh[r.id]=(META.psh[r.id]||0)+1; if(!META.pet) META.pet=r.id; out.imgs=[[petCanvas(r.id,120),'']]; out.text=petD(r.id).n+' gehört jetzt zu dir. '+PEFF[r.id](1)+' Anlegen kannst du ihn in der Ausrüstung unter „Begleiter“.'; }
  else if(r.t==='cos'){ const uid=r.k+':'+r.id; if(!META.cos.ow2.includes(uid)) META.cos.ow2.push(uid); META.cos[r.k]=r.id; out.imgs=[[cosIcon(r.k,r.id),'']]; out.text='Dein Held trägt es gleich. Wechseln kannst du im Laden unter „Aussehen“.'; }
  else if(r.t==='asp'){ const a=ASPS.find(q=>q.id===r.id), w=wbS(); w.asp=w.asp||{}; if(!w.asp[a.w]) w.asp[a.w]=a.id; out.imgs=[[aspCanvas(r.id,110),'']]; out.text=a.d+' Ein- und ausschalten kannst du ihn an der Sternwarte.'; }
  else if(r.t==='qev') out.text=r.k==='rev'?'Ab jetzt bietet jede Quelle auch einen Lebenstropfen an.':'Diese Quelle taucht ab jetzt ab und zu in Kapitel-Runs auf.';
  else if(r.t==='gems'){ META.gems+=r.n; best.total=(best.total||0)+r.n; out.text='Die Ernte bringt '+r.n.toLocaleString('de-DE')+' Kristalle.'; }
  else if(r.t==='hatch') out.text='Tippe das Nest an und brüte Eier aus. Darin stecken Begleiter.';
  else if(r.t==='swap') out.text='An der Quelle tauschst du jetzt '+r.k+' Material gegen 1 Material deiner Wahl.';
  else if(r.t==='bonus') out.text='Quellen erscheinen öfter, und jeder Kapitel-Run bringt 1 Material mehr.';
  else if(r.t==='warm') out.text='Brüten kostet jetzt '+wbHatchCost()+' statt 15 Material, und Episch kommt spätestens nach 10 Eiern.';
  return out; }
function wbBuild(id){ if(!wbCan(id)||wbFx) return; const w=wbS(), lv=wbLv(id), st=WBP[id].L[lv]; for(const [ci,n] of st.c) w.m[ci]-=n; const old={}; old[id]=lv; w.p[id]=lv+1; const rw=wbGrant(st.r); saveMeta(); achCheck();
  const big=id==='crown'&&lv+1>=3, t=(performance.now()-wbT0)/1000, pos=id==='crown'?[180,240]:WBP[id].pos; wbDisp=old; wbFx={t0:t,pos,big}; $('wbPan').hidden=true; wbSel=null;
  if(ac&&!muted){ for(let i=0;i<3;i++) setTimeout(()=>{ tone(150+i*20,.07,'square',.05,80); sfx('hit',{vol:.35,rate:.7}); },i*140); }
  setTimeout(()=>{ sfx('levelup',{vol:.7}); sfx('bell',{vol:.5,rate:1.2}); vibe([20,30,50]); if(big) winFanfare(); },430);
  setTimeout(()=>{ info({tag:id==='crown'?'Der Weltenbaum erwacht!':WBP[id].n+' · Stufe '+(lv+1),title:st.rn,imgs:rw.imgs.length?rw.imgs:[[wbRewardIc(st.r),'']],text:rw.text,ok:big?'Wunderschön!':'Super!',okFn:()=>{ if(!$('sWB').hidden){ wbSel=id; wbPanel(); } }}); },big?2600:1500); }
function aspCanvas(id,px){ const a=ASPS.find(q=>q.id===id), c=document.createElement('canvas'); c.width=c.height=px; const g=c.getContext('2d'); g.scale(px/64,px/64); g.lineCap='round'; g.lineJoin='round';
  const gr=g.createRadialGradient(32,30,4,32,32,32); gr.addColorStop(0,'#33447a'); gr.addColorStop(1,'#141a34'); g.fillStyle=gr; g.beginPath(); g.arc(32,32,30,0,TAU); g.fill(); g.lineWidth=3; g.strokeStyle=OUT; g.stroke();
  for(let i=0;i<9;i++){ const q=(i*2.39)%TAU, r=12+(i*7)%15; g.fillStyle='rgba(255,250,220,.5)'; g.fillRect(32+Math.cos(q)*r,32+Math.sin(q)*r,1.4,1.4); }
  const L=(w,col,f)=>{ g.beginPath(); f(); g.lineWidth=w+3; g.strokeStyle=OUT; g.stroke(); g.lineWidth=w; g.strokeStyle=col; g.stroke(); };
  const star=(x,y,r,col)=>{ g.beginPath(); for(let i=0;i<10;i++){ const rr=i%2?r*.45:r, q=i*Math.PI/5-Math.PI/2; g.lineTo(x+Math.cos(q)*rr,y+Math.sin(q)*rr); } g.closePath(); g.fillStyle=col; g.fill(); g.lineWidth=1.6; g.strokeStyle=OUT; g.stroke(); };
  if(id==='bstar'||id==='bcomet'){ L(3,'#c8925a',()=>{ g.arc(26,32,18,-1.15,1.15); }); g.beginPath(); g.moveTo(26+Math.cos(-1.15)*18,32+Math.sin(-1.15)*18); g.lineTo(26+Math.cos(1.15)*18,32+Math.sin(1.15)*18); g.lineWidth=1.2; g.strokeStyle='#fff6e0'; g.stroke();
    if(id==='bstar'){ L(2.4,'#fff6e0',()=>{ g.moveTo(16,32); g.lineTo(46,32); }); star(48,32,7,a.c); star(40,20,3.5,a.c); star(40,44,3.5,a.c); }
    else { const t2=g.createLinearGradient(14,46,48,18); t2.addColorStop(0,'rgba(127,232,255,0)'); t2.addColorStop(1,'rgba(127,232,255,.95)'); g.strokeStyle=t2; g.lineWidth=7; g.beginPath(); g.moveTo(14,46); g.lineTo(46,20); g.stroke(); g.beginPath(); g.arc(46,20,6,0,TAU); g.fillStyle='#e8fbff'; g.fill(); g.lineWidth=1.6; g.strokeStyle=OUT; g.stroke(); } }
  else if(id==='smoon'){ g.beginPath(); g.arc(32,32,17,0,TAU); g.arc(39,27,14,0,TAU,true); g.fillStyle=a.c; g.fill('evenodd'); g.lineWidth=2; g.strokeStyle=OUT; g.stroke(); for(let k=0;k<3;k++){ g.globalAlpha=.6-k*.18; g.beginPath(); g.arc(32,32,22+k*3,2.2+k*.2,3.6+k*.2); g.lineWidth=1.6; g.strokeStyle='#e8f0ff'; g.stroke(); } g.globalAlpha=1; }
  else if(id==='ssun'){ for(let k=0;k<10;k++){ const q=k*TAU/10; L(2.2,a.c,()=>{ g.moveTo(32+Math.cos(q)*13,32+Math.sin(q)*13); g.lineTo(32+Math.cos(q)*21,32+Math.sin(q)*21); }); } g.beginPath(); g.arc(32,32,11,0,TAU); const sg=g.createRadialGradient(29,29,1,32,32,11); sg.addColorStop(0,'#fff6c8'); sg.addColorStop(1,a.c); g.fillStyle=sg; g.fill(); g.lineWidth=2.2; g.strokeStyle=OUT; g.stroke(); }
  else if(id==='bshadow'){ for(const s2 of [-1,1]) L(3.2,'#d8d0f0',()=>{ g.moveTo(32-s2*15,46); g.lineTo(32+s2*13,17); }); g.globalAlpha=.55; for(const s2 of [-1,1]) L(5,a.c,()=>{ g.moveTo(32-s2*17,50); g.lineTo(32-s2*8,38); }); g.globalAlpha=1; star(32,30,4,a.c); }
  return c; }
function drawQs(){ const q=G.qs, t=G.time, x=q.x, y=q.y, C={heal:['#7fe8c8','#2fa88a','#c8fff0'],wish:['#9fd0ff','#3f6ad8','#dff0ff'],ghost:['#d8c0ff','#7a4ad8','#f0e6ff']}[q.k]||['#7fe8c8','#2fa88a','#c8fff0'];
  const E=(ex,ey,rx,ry,f,w)=>{ cx.beginPath(); cx.ellipse(ex,ey,rx,ry,0,0,TAU); cx.fillStyle=f; cx.fill(); if(w){ cx.lineWidth=w; cx.strokeStyle=OUT; cx.stroke(); } };
  cx.save(); cx.lineJoin='round'; cx.globalAlpha=.22+Math.sin(t*3)*.06; E(x,y+14,46,15,C[0],0); cx.globalAlpha=1;
  E(x,y+12,32,11,'rgba(20,14,30,.28)',0);
  E(x,y+6,30,11,'#8a8296',3); E(x,y+3,30,10,'#a8a0b4',3); E(x,y+2,24,7,C[1],0);
  cx.save(); cx.beginPath(); cx.ellipse(x,y+2,24,7,0,0,TAU); cx.clip(); for(let i=0;i<3;i++){ const ph=(t*.7+i/3)%1; cx.globalAlpha=(1-ph)*.55; cx.strokeStyle=C[2]; cx.lineWidth=1.5; cx.beginPath(); cx.ellipse(x,y+2,4+ph*20,1.2+ph*6,0,0,TAU); cx.stroke(); } cx.globalAlpha=.5; E(x-8+Math.sin(t*1.3)*3,y,6,1.6,'#fff',0); cx.restore(); cx.globalAlpha=1;
  if(q.k==='wish') for(const [ox,oy,ph] of [[-12,3,0],[9,4,1.7],[2,0,3.1]]){ const g=.5+Math.sin(t*3+ph)*.5; E(x+ox,y+oy,2.6,1.4,'#ffd23f',1); if(g>.85){ cx.fillStyle="#fff"; star5(x+ox+2,y+oy-3,3*g,0); cx.fill(); } }
  cx.fillStyle='#b8b0c0'; cx.strokeStyle=OUT; cx.lineWidth=2.5; cx.beginPath(); cx.rect(x-4,y-20,8,22); cx.fill(); cx.stroke(); E(x,y-21,11,4,'#d0c8d8',2.5); E(x,y-22,8,2.4,C[1],0);
  for(let i=0;i<4;i++){ const ph=(t*1.1+i/4)%1, sx=i%2?1:-1, dx=sx*(3+ph*13), dy=-24-Math.sin(ph*Math.PI)*12+ph*20; cx.globalAlpha=1-ph*.6; E(x+dx,y+dy,2.2,2.2,C[0],1.2); } cx.globalAlpha=1;
  if(q.k==='ghost'){ const gy=y-44+Math.sin(t*2)*4, gx=x+Math.sin(t*.9)*10; cx.globalAlpha=.85; cx.fillStyle=C[2]; cx.strokeStyle=OUT; cx.lineWidth=2.5; cx.beginPath(); cx.arc(gx,gy,10,Math.PI,0); for(let i=0;i<=4;i++) cx.lineTo(gx+10-i*5,gy+12+(i%2?-3:2)+Math.sin(t*6+i)*1.5); cx.closePath(); cx.fill(); cx.stroke(); cx.globalAlpha=1; E(gx-3.5,gy-1,1.6,2.4,OUT,0); E(gx+3.5,gy-1,1.6,2.4,OUT,0); }
  if(Math.random()<.2) part({x:x+rand(-20,20),y:y+rand(-4,6),vx:rand(-6,6),vy:-26,r:rand(1.5,3),col:pick([C[0],C[2],'#fff']),life:.8,drag:1});
  const b=Math.sin(t*3)*2; cx.fillStyle='rgba(20,14,30,.55)'; rrect(cx,x-14,y-62+b-(q.k==='ghost'?10:0),28,16,6); cx.fill(); cx.fillStyle='#fff'; cx.font='bold 12px system-ui,sans-serif'; cx.textAlign='center'; cx.textBaseline='middle'; cx.fillText('?',x,y-54+b-(q.k==='ghost'?10:0)); cx.restore(); }
function qsCanvas(k,px){ const c=document.createElement('canvas'); c.width=c.height=px; const g=c.getContext('2d'); g.scale(px/64,px/64); g.lineJoin='round'; const C={heal:['#7fe8c8','#2fa88a'],wish:['#9fd0ff','#3f6ad8'],ghost:['#d8c0ff','#7a4ad8'],rev:['#ffb0c8','#e0507a']}[k];
  const E=(x,y,rx,ry,f,w)=>{ g.beginPath(); g.ellipse(x,y,rx,ry,0,0,TAU); g.fillStyle=f; g.fill(); if(w){ g.lineWidth=w; g.strokeStyle=OUT; g.stroke(); } };
  if(k==='rev'){ g.beginPath(); g.moveTo(32,10); g.quadraticCurveTo(50,34,44,44); g.quadraticCurveTo(38,56,32,56); g.quadraticCurveTo(26,56,20,44); g.quadraticCurveTo(14,34,32,10); g.closePath(); const gr=g.createLinearGradient(20,10,44,56); gr.addColorStop(0,'#ffe0ea'); gr.addColorStop(1,C[1]); g.fillStyle=gr; g.fill(); g.lineWidth=3; g.strokeStyle=OUT; g.stroke(); g.fillStyle='#fff'; g.beginPath(); g.moveTo(32,30); g.bezierCurveTo(28,25,22,30,32,40); g.bezierCurveTo(42,30,36,25,32,30); g.fill(); return c; }
  E(32,46,24,9,'#8a8296',3); E(32,43,20,6,C[1],0); g.globalAlpha=.6; E(27,42,7,2,'#fff',0); g.globalAlpha=1; g.beginPath(); g.rect(28,24,8,18); g.fillStyle='#b8b0c0'; g.fill(); g.lineWidth=2.5; g.strokeStyle=OUT; g.stroke(); E(32,23,9,3.5,'#d0c8d8',2.5);
  for(const [x,y,r] of [[26,14,3],[38,12,2.6],[32,8,2.2]]) E(x,y,r,r,C[0],1.4);
  if(k==='ghost'){ g.globalAlpha=.9; E(48,20,7,9,C[0],2); E(46,18,1.2,1.7,OUT,0); E(50,18,1.2,1.7,OUT,0); g.globalAlpha=1; }
  if(k==='wish') for(const [x,y] of [[18,40],[46,40]]) E(x,y,3,3,'#ffd23f',1.4);
  return c; }
function wbBtnCanvas(px){ const c=document.createElement('canvas'); c.width=c.height=px; const g=c.getContext('2d'), k=px/330; g.setTransform(k,0,0,k,px/2-180*k,px*.5-300*k); WBS.scene(g,wbState(1.5)); return c; }

/* ---------- Weltenbaum: Intro (3 Bilder) ---------- */
const WBINTRO=['Mitten zwischen den Inseln steht der Weltenbaum. Der Welk hat ihn fast verdorren lassen. Doch tief in seinen Wurzeln glimmt noch Licht.',
 'Mit Schätzen aus den befreiten Ländern baust du rund um den Baum: ein Nest, eine Quelle, eine Sternwarte und eine Schneiderei.',
 'Jedes Bauwerk schenkt dir Neues: Begleiter, Waffen-Aspekte, Quellen und Gewänder. Und wenn alles steht, erblüht die Krone.'];
const WBIS=[{life:0,crown:0,nest:0,obs:0,tail:0,spring:0},{life:.45,crown:0,nest:3,obs:2,tail:1,spring:2},{life:1,crown:3,nest:5,obs:5,tail:5,spring:5}];
function wbIntroDraw(k,t){ const c=$('inC'), g=c.getContext('2d'), W=c.width, H=c.height, s=H/430; g.setTransform(1,0,0,1,0,0); g.fillStyle='#1a1428'; g.fillRect(0,0,W,H);
  g.setTransform(s,0,0,s,(W-360*s)/2,-78*s); WBS.scene(g,Object.assign({t},WBIS[k])); g.setTransform(1,0,0,1,0,0);
  if(!wbIsl) wbIsl=[0,2,5,7].map(ci=>islandCanvas(220,150,ci,true)); const lt=[.25,.6,1][k]; g.save(); g.filter=k?'none':'grayscale(.8) brightness(.55)';
  for(const [i,x,y,w] of [[0,62,92,118],[1,580,70,104],[2,40,300,96],[3,602,290,110]]){ const fy=Math.sin(t*1.2+i*1.7)*4; g.globalAlpha=k?.95:.75; g.drawImage(wbIsl[i],x-w/2,y-w*.34+fy,w,w*.68);
    if(k){ g.globalAlpha=.35*lt; g.strokeStyle='#ffe9a0'; g.lineWidth=2; g.setLineDash([3,6]); g.beginPath(); g.moveTo(W/2+(x<W/2?-70:70),H*.62); g.quadraticCurveTo((x+W/2)/2,y+60,x,y+18+fy); g.stroke(); g.setLineDash([]); } } g.restore();
  const vg=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.9); vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(0,0,0,.5)'); g.fillStyle=vg; g.fillRect(0,0,W,H); }
let inSet=null, inRaf=0, wbPend=false, wbIsl=null;
function wbIntroOpen(){ inSet='wb'; $('sIntro').hidden=false; introShow(0); }

/* ---------- Weltenbaum: Lobby-Knopf ---------- */
function wbLobbyBtn(){ const b=document.createElement('button'); b.className='wbBtn'; b.setAttribute('aria-label','Weltenbaum'); b.append(wbBtnCanvas(128)); const l=document.createElement('span'); l.textContent='Weltenbaum'; b.append(l); if(wbCanAny()) b.classList.add('dot');
  b.onclick=()=>{ sfx('click'); audioInit(); wbOpenScene(); }; return b; }
