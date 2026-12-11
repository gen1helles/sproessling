'use strict';
// Soundeffekte (SFX, sfx) und prozedurale Musik (MTH, musSet, musBoss)
/* ---------- Audio ---------- */
const SFX=['shot0','shot1','shot2','shot3','hit1','hit2','hit3','crit1','crit2','kill1','kill2','hurt','boom','bell','shatter','clear','levelup','pick','click','open','close','gem','over','dash','door','coins','freeze'];
let ac=null, master=null, noiseBuf=null; const bufs={}, lastP={};
function audioInit(){
  if(ac){ if(ac.state==='suspended') ac.resume(); return; }
  const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return;
  try{ ac=new AC(); }catch(e){ return; }
  master=ac.createGain(); master.gain.value=muted?0:.8; master.connect(ac.destination);
  noiseBuf=ac.createBuffer(1,ac.sampleRate*.5,ac.sampleRate); const d=noiseBuf.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
  for(const n of SFX) fetch('sfx/'+n+'.wav').then(r=>r.arrayBuffer()).then(b=>new Promise((res,rej)=>ac.decodeAudioData(b,res,rej))).then(buf=>{bufs[n]=buf}).catch(()=>{});
}
// Stimmen-Begrenzung: verhindert, dass viele Treffer gleichzeitig hunderte Audio-Knoten erzeugen (Ruckler auf dem Handy)
const auW={s:{t:-1,n:0},y:{t:-1,n:0}}, auL={};
function auOk(key,min,cap){ const now=performance.now()/1000, w=key?auW.y:auW.s; if(now-w.t>.1){ w.t=now; w.n=0; } if(w.n>=cap) return false; if(key){ if(auL[key]!=null&&now-auL[key]<min) return false; auL[key]=now; } w.n++; return true; }
function sfx(name,o={}){
  if(!ac||muted) return; const b=bufs[name]; if(!b) return;
  const now=ac.currentTime, min=o.min??.03; if(lastP[name]&&now-lastP[name]<min) return; if(!auOk(null,0,12)) return; lastP[name]=now;
  const s=ac.createBufferSource(); s.buffer=b; const v=o.vary??.08; s.playbackRate.value=(o.rate||1)*(1+(Math.random()*2-1)*v);
  const g=ac.createGain(); g.gain.value=o.vol??1; s.connect(g); g.connect(master); s.start();
}
function tone(f,d,type,v,f2){
  if(!ac||muted) return; const t=ac.currentTime; if(!auOk('t'+f+(type||''),.05,10)) return; const o=ac.createOscillator(), g=ac.createGain();
  o.type=type||'sine'; o.frequency.setValueAtTime(f,t); if(f2) o.frequency.exponentialRampToValueAtTime(f2,t+d);
  g.gain.setValueAtTime(v||.1,t); g.gain.exponentialRampToValueAtTime(.0008,t+d); o.connect(g); g.connect(master); o.start(t); o.stop(t+d+.03);
}
function noise(d,v,fc,type){
  if(!ac||muted) return; const t=ac.currentTime; if(!auOk('n'+(fc||0)+(type||''),.05,10)) return; const s=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain();
  s.buffer=noiseBuf; f.type=type||'bandpass'; f.frequency.value=fc||1500; g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.0008,t+d);
  s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t+d+.03);
}
const JOYN={anchor:'unten',fixed:'fest',float:'schwebend'};
function setJoy(m){ joyMode=m; store.set('joy2',m); $('bJoy1').textContent=$('bJoy2').textContent='Joystick: '+JOYN[m]; }
function setMuted(m){ muted=m; store.set('muted',m); if(master) master.gain.value=m?0:.8; $('bSnd1').textContent=$('bSnd2').textContent='Ton: '+(m?'aus':'an'); }
/* ---------- Musik (prozedural, je Kapitel) ---------- */
const MTH=[
 {bpm:94, root:60, lead:'triangle', bass:'sine', cut:2600, dens:.55, del:.28, ch:[[0,4,7],[-3,0,4],[5,9,12],[7,11,14]], sc:[0,2,4,7,9], drum:'soft'},
 {bpm:100,root:62, lead:'square',   bass:'triangle', cut:1500, dens:.6, del:.22, ch:[[0,4,7],[1,5,8],[0,4,7],[-2,1,5]], sc:[0,1,4,5,7,8,10], drum:'hand'},
 {bpm:82, root:57, lead:'sine',     bass:'sine', cut:3200, dens:.42, del:.4, ch:[[0,3,7],[-4,0,3],[3,7,10],[-2,2,5]], sc:[0,2,3,5,7,9,10], drum:'soft', bell:true},
 {bpm:110,root:52, lead:'sawtooth', bass:'sawtooth', cut:1300, dens:.55, del:.2, ch:[[0,3,7],[-4,0,3],[5,8,12],[7,11,14]], sc:[0,2,3,5,7,8,11], drum:'heavy'},
 {bpm:118,root:59, lead:'square',   bass:'sawtooth', cut:1700, dens:.65, del:.25, ch:[[0,3,7],[-2,2,5],[-4,0,3],[-5,-1,2]], sc:[0,2,3,5,7,8,10], drum:'heavy', arp:true},
 {bpm:74, root:54, lead:'sine',     bass:'sine', cut:2200, dens:.32, del:.45, ch:[[0,3,7],[5,9,12],[0,3,7],[-2,2,5]], sc:[0,2,3,5,7,9,10], drum:'none', bell:true},
 {bpm:80, root:60, lead:'sine', bass:'sine', cut:2400, dens:.38, del:.4, ch:[[0,4,7],[5,9,12],[-3,0,4],[7,11,14]], sc:[0,2,4,7,9], drum:'none', bell:true},
 {bpm:90, root:61, lead:'triangle', bass:'sine', cut:2900, dens:.5, del:.36, ch:[[0,3,7],[-4,0,3],[2,6,9],[-2,2,5]], sc:[0,2,3,6,7,9,10], drum:'soft', bell:true, arp:true, bch:[[0,3,7],[1,4,8],[-4,0,3],[-1,2,6]]},
 {bpm:98, root:57, lead:'triangle', bass:'triangle', cut:2500, dens:.58, del:.3, ch:[[0,4,7],[2,6,9],[-3,0,4],[-5,-1,2]], sc:[0,2,4,7,9,11], drum:'soft', arp:true, bch:[[0,3,7],[-2,2,5],[-4,0,3],[1,5,8]]},
 {bpm:86, root:56, lead:'triangle', bass:'sine', cut:2100, dens:.5, del:.42, ch:[[0,3,7],[-4,0,3],[-2,2,5],[-5,-2,2]], sc:[0,2,3,5,7,8,10], drum:'soft', bell:true, bch:[[0,3,7],[-4,0,3],[1,5,8],[-1,3,6]]},
 {bpm:104, root:50, lead:'sawtooth', bass:'triangle', cut:1500, dens:.55, del:.3, ch:[[0,3,7],[1,5,8],[-4,0,3],[-1,2,7]], sc:[0,2,3,5,7,8,11], drum:'heavy', bell:true, bch:[[0,3,7],[1,4,8],[-4,0,3],[-1,3,6]]},
 {bpm:84, root:58, lead:'sine', bass:'triangle', cut:2300, dens:.46, del:.45, ch:[[0,3,7],[-4,0,3],[-7,-3,0],[-5,-1,2]], sc:[0,2,3,5,7,8,11], drum:'soft', bell:true, arp:true, bch:[[0,3,7],[1,4,8],[-4,0,3],[-1,2,6]]},
 {bpm:112, root:62, lead:'triangle', bass:'sine', cut:3200, dens:.6, del:.32, ch:[[0,4,7],[5,9,12],[-3,0,4],[7,11,14]], sc:[0,2,4,5,7,9,11], drum:'hand', arp:true, bch:[[0,3,7],[-4,0,3],[1,5,8],[-2,2,5]]}];
let musOn=store.get('music',1), mus=null, musDel=null, musTh=-1, musInt=0, musNext=0, musStep=0, musPat=null, musTimer=null;
const mf=m=>440*Math.pow(2,(m-69)/12);
const BCH=[[0,3,7],[-4,0,3],[-2,2,5],[-5,-1,2]], BSC=[0,2,3,5,7,8,10]; let musPatB=null;
function musBuild(ti,boss){ const th0=MTH[ti], th=boss?Object.assign({},th0,{ch:th0.bch||BCH,sc:BSC,dens:.78}):th0, R=mulberry(1000+ti*77+(boss?500:0)), pat=[]; let cur=th.root+12+th.sc[2];
  for(let bar=0;bar<8;bar++){ const chd=th.ch[bar%4]; for(let st=0;st<8;st++){ const strong=st%4===0;
      if(R()<(strong?th.dens+.25:th.dens*.8)){ let n;
        if(strong){ const c=chd[(R()*3)|0]; n=th.root+12+c; while(n<th.root+9) n+=12; while(n>th.root+26) n-=12; }
        else { const deg=[...th.sc,...th.sc.map(x=>x+12)].map(x=>th.root+12+x); let i=deg.findIndex(x=>x>=cur); if(i<0) i=deg.length-1; i=clamp(i+((R()*5)|0)-2,0,deg.length-1); n=deg[i]; }
        cur=n; pat.push({bar,st,n,len:R()<.25?2:1}); } } }
  return pat; }
function musInit(){ if(mus||!ac) return; mus=ac.createGain(); mus.gain.value=0; mus.connect(master);
  musDel=ac.createDelay(1); const fb=ac.createGain(), lp=ac.createBiquadFilter(), wet=ac.createGain(); lp.type='lowpass'; lp.frequency.value=2200; fb.gain.value=.32; wet.gain.value=.35; musDel.connect(lp); lp.connect(fb); fb.connect(musDel); lp.connect(wet); wet.connect(mus);
  musTimer=setInterval(musTick,90); document.addEventListener('visibilitychange',()=>{ if(!ac) return; if(document.hidden) ac.suspend&&ac.suspend(); else ac.resume&&ac.resume(); }); }
function musVol(){ return musOn===0?0:musOn===2?.28:.6; }
let musKey='', musSw=0;
function musGain(v,d){ const t=ac.currentTime; mus.gain.cancelScheduledValues(t); mus.gain.setValueAtTime(mus.gain.value,t); mus.gain.linearRampToValueAtTime(v,t+d); }
function musSet(ti,I,duck){ if(!ac) return; const k=ti+'|'+I+'|'+(duck?1:0)+'|'+musOn; if(k===musKey) return; musKey=k; musInit(); musInt=I;
  const mI=I>=2?1.6:I===1?1.3:1, vol=ti<0?0:musVol()*mI*(duck?.35:1);
  if(ti!==musTh){ clearTimeout(musSw); musGain(0,musTh<0?.05:.6); musSw=setTimeout(()=>{ musTh=ti; musPat=ti>=0?musBuild(ti):null; musPatB=ti>=0?musBuild(ti,true):null; musStep=0; musNext=ac.currentTime+.08; if(ti>=0) musGain(vol,1.4); },musTh<0?60:620); }
  else musGain(vol,.4); }
function musWatch(){ if(!ac) return; let ti=6, I=0, duck=false;
  if(state==='end') ti=-1;
  else if(G&&G.phase!=='menu'&&state!=='menu'){ ti=CH_I>=6?CH_I+1:Math.min(5,CH_I|0); I=(G.boss&&!G.boss.dead)?2:1; duck=state==='pause'||!!G.ante; }
  musSet(ti,I,duck); }
function mNote(t,f,d,type,v,cut,att,toDel){ const o=ac.createOscillator(), g=ac.createGain(), fl=ac.createBiquadFilter(); o.type=type; o.frequency.setValueAtTime(f,t); fl.type='lowpass'; fl.frequency.value=cut; fl.Q.value=.7;
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(v,t+(att||.012)); g.gain.exponentialRampToValueAtTime(.0006,t+d); o.connect(fl); fl.connect(g); g.connect(mus); if(toDel) g.connect(musDel); o.start(t); o.stop(t+d+.05); }
function mNoise(t,d,v,fc,type){ const s=ac.createBufferSource(), f=ac.createBiquadFilter(), g=ac.createGain(); s.buffer=noiseBuf; f.type=type; f.frequency.value=fc; g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.0006,t+d); s.connect(f); f.connect(g); g.connect(mus); s.start(t,Math.random()*.3); s.stop(t+d+.03); }
function mKick(t,v){ const o=ac.createOscillator(), g=ac.createGain(); o.frequency.setValueAtTime(130,t); o.frequency.exponentialRampToValueAtTime(42,t+.16); g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.0006,t+.22); o.connect(g); g.connect(mus); o.start(t); o.stop(t+.25); }
function musTick(){ if(!ac||!mus||musTh<0||!musPat||musOn===0||muted) { if(ac&&musTh>=0) musNext=Math.max(musNext,ac.currentTime); return; }
  const th=MTH[musTh], sd=60/(musInt>=2?Math.max(128,th.bpm*1.2):th.bpm)/2;
  if(musNext<ac.currentTime-.2) musNext=ac.currentTime+.05;
  while(musNext<ac.currentTime+.35){ const t=musNext, bar=Math.floor(musStep/8)%8, st=musStep%8, chd=th.ch[bar%4], I=musInt;
    if(I>=2){ musBoss(t,th,bar,st,sd); musNext+=sd; musStep++; continue; }
    // Pad
    if(st===0) for(const c of chd) mNote(t,mf(th.root+c),sd*8.2,th.bell?'sine':'triangle',.022,900,sd*2,false);
    // Bass
    if(st===0||st===4||(I>=2&&st===6)) mNote(t,mf(th.root-12+chd[0]+(st===6?12:0)),sd*(st===6?1.5:3),th.bass,I>=1?.11:.08,th.bass==='sine'?800:420,.008,false);
    // Melodie
    for(const p of musPat) if(p.bar===bar&&p.st===st){ mNote(t,mf(p.n),sd*(th.bell?4:1.6)*p.len,th.lead,th.lead==='sine'?.07:th.lead==='triangle'?.06:.035,th.cut,.008,true); }
    // Arpeggio
    if((th.arp&&I>=1)||I>=2){ const c=chd[st%3]+(st>=4?12:0); mNote(t,mf(th.root+12+c),sd*.9,'square',.018,1600,.004,false); }
    // Schlagwerk
    if(I>=1&&th.drum!=='none'){ const D=th.drum;
      if(D==='soft'){ if(st%2===1) mNoise(t,.05,.025,7000,'highpass'); if(st===0) mKick(t,.12); }
      if(D==='hand'){ if(st===0||st===3||st===6) mNoise(t,.09,.06,420,'bandpass'); if(st%2===1) mNoise(t,.04,.02,6000,'highpass'); }
      if(D==='heavy'){ if(st%4===0) mKick(t,.2); if(st===4) mNoise(t,.12,.06,1800,'bandpass'); if(st%2===1) mNoise(t,.04,.03,7000,'highpass'); }
      if(I>=2&&st%2===0&&D!=='heavy') mKick(t,.14); }
    musNext+=sd; musStep++; } }
function mSnare(t,v){ mNoise(t,.16,v,1900,'bandpass'); mNoise(t,.08,v*.6,5000,'highpass'); const o=ac.createOscillator(), g=ac.createGain(); o.type='triangle'; o.frequency.setValueAtTime(210,t); o.frequency.exponentialRampToValueAtTime(120,t+.08); g.gain.setValueAtTime(v*1.4,t); g.gain.exponentialRampToValueAtTime(.0006,t+.12); o.connect(g); g.connect(mus); o.start(t); o.stop(t+.14); }
function mTom(t,f,v){ const o=ac.createOscillator(), g=ac.createGain(); o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*.55,t+.2); g.gain.setValueAtTime(v,t); g.gain.exponentialRampToValueAtTime(.0006,t+.25); o.connect(g); g.connect(mus); o.start(t); o.stop(t+.27); }
function musBoss(t,th,bar,st,sd){ const chd=(th.bch||BCH)[bar%4], r=th.root, fill=bar%4===3&&st>=6;
  // Akkord-Stöße (synkopiert) + Fläche
  if(st===0||st===3||(st===6&&!fill)) for(const c of chd) mNote(t,mf(r+c),.2,'sawtooth',.03,2400,.004,false);
  if(st===0) for(const c of chd) mNote(t,mf(r+c+12),sd*7.5,'sawtooth',.012,1100,sd,false);
  // Treibender Bass in Achteln
  mNote(t,mf(r-12+chd[0]+(st%2?12:0)),sd*.85,'sawtooth',.1,520,.004,false);
  // Melodie
  for(const p of musPatB) if(p.bar===bar&&p.st===st) mNote(t,mf(p.n),sd*1.5*p.len,'square',.045,3200,.005,true);
  // Schlagzeug
  if(fill){ mTom(t,st===6?190:140,.22); mTom(t+sd/2,st===6?165:120,.2); }
  else { if(st%2===0) mKick(t,.28); if(st===2||st===6) mSnare(t,.11); }
  mNoise(t,.035,st%2?.04:.025,8500,'highpass');
  if(st===0&&bar%4===0) mNoise(t,.9,.05,4500,'highpass'); }
function setMusic(v){ musOn=v; store.set('music',v); const L=['aus','an','leise']; for(const id of ['bMus1','bMus2']) if($(id)) $(id).textContent='Musik: '+L[v]; musKey=''; }
function vibe(ms){ try{ navigator.vibrate&&navigator.vibrate(ms); }catch(e){} }

