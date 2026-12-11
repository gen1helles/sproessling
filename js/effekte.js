'use strict';
// Partikel, Zahlen, Truhenflug, Boss-Sprechblasen (BSAY), Banner
/* ---------- Effekte ---------- */
function stop(t,force){ if(!force&&hsCd>0) return; hitstop=Math.max(hitstop,t); hsCd=Math.max(hsCd,t*10); hsTot+=t; }
function shake(a,cap){ cap=cap||1; if(trauma<cap) trauma=Math.min(cap,trauma+a); }
function part(o){ if(G.fx.length>(lite?160:300)) G.fx.splice(0,30); G.fx.push(Object.assign({t:0,life:.5,vx:0,vy:0,drag:5,r:4,col:'#fff',k:'dot',g:0},o)); }
function burst(x,y,col,n,spd,o={}){
  if(lite) n=Math.ceil(n/2);
  for(let i=0;i<n;i++){ const a=o.a!=null?o.a+rand(-(o.spread||.6),o.spread||.6):rand(0,TAU), s=rand(spd*.35,spd);
    part({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,r:rand(2.5,5)*(o.size||1),col:Array.isArray(col)?pick(col):col,life:rand(.25,.55)*(o.lf||1),drag:o.drag||5,k:o.k||'dot',g:o.g||0}); }
}
function ring(x,y,r,R,col,life,lw){ part({x,y,r,R,col,life:life||.3,k:'ring',lw:lw||4}); }
function num(x,y,v,o={}){
  if(G.tx.length>(lite?28:45)) G.tx.shift();
  G.tx.push({x:x+rand(-7,7),y:y-12,vy:o.crit?-95:-75,t:0,life:o.crit?.85:.6,s:o.s||String(Math.max(1,Math.round(v))),col:o.col||'#fff',size:o.size||(o.crit?31:20),crit:!!o.crit});
}
/* Truhen-Flug: Truhe hüpft aus dem Gegner und fliegt zum HUD */
const chImg={};
function gotChest(t,e){ G.chests.push(t); if(!G.cfly) G.cfly=[]; G.cfly.push({t,x:e.x,y:e.y-10,a:0}); sfx('pick',{vol:.4,rate:1.25}); }
function chestHud(){ const r=$('chsI').getBoundingClientRect(), c=cv.getBoundingClientRect(); return {x:r.left-c.left+r.width/2,y:r.top-c.top+r.height/2}; }
function chestIcon(t){ hudC.chT=t; const g=$('chsI').getContext('2d'); g.clearRect(0,0,52,52); g.drawImage(chImg[t]||(chImg[t]=chestCanvas(t,64)),0,0,52,52); }
function chestLand(f){ chestIcon(f.t);
  const el=$('chs'); el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); sfx('coins',{vol:.3,rate:1.4}); }
function drawChestFly(){ const L=G.cfly; if(!L||!L.length) return; let hp=null;
  for(const f of L){ const im=chImg[f.t]||(chImg[f.t]=chestCanvas(f.t,64)), ex=ox+(f.x-G.cam.x)*scale, ey=oy+(f.y-G.cam.y)*scale, a=f.a; let x,y,sz,rot=0;
    const PA=.55, PB=.6;
    if(a<PA){ const q=a/PA, k=1-(1-q)*(1-q); x=ex+k*14; y=ey-k*46+Math.sin(q*Math.PI)*-10; sz=34*(q<.35?lerp(.3,1.18,q/.35):lerp(1.18,1,(q-.35)/.65)); rot=Math.sin(q*12)*.18*(1-q); }
    else { hp=hp||chestHud(); const q=Math.min(1,(a-PA)/PB), k=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2, sx=ex+14, sy=ey-46; x=lerp(sx,hp.x,k); y=lerp(sy,hp.y,k)-Math.sin(q*Math.PI)*40; sz=lerp(34,26,k); rot=Math.sin(q*Math.PI)*.35; }
    cx.save(); cx.translate(x,y); cx.globalAlpha=.35; cx.fillStyle='#ffe27a'; cx.beginPath(); cx.arc(0,0,sz*.62,0,TAU); cx.fill(); cx.globalAlpha=1; cx.rotate(rot); cx.drawImage(im,-sz/2,-sz/2,sz,sz); cx.restore(); } }
/* Bosse mit Persönlichkeit (v1.9): kurze Sprechblasen bei Auftritt (i), Phase 2 (p), Sieg (w) und knapper Niederlage (n) */
const BSAY={boss:{i:'Wer stapft durch meinen Moosgrund?',p:'Jetzt wird’s knorrig!',w:'Mein … schönes … Moos …',n:'Fast, kleiner Spross. Fast.'},
 boss2:{i:'Der Sand verschluckt alle Spuren.',p:'Spür die Glut der Wüste!',w:'Der Sand … gibt nach …',n:'Noch ein Korn mehr im Sand.'},
 boss3:{i:'Kalt hier, oder? Wird noch kälter.',p:'Erstarre!',w:'Das Eis … bricht …',n:'Eiskalt erwischt, Kleiner.'},
 boss4:{i:'So weit gelaufen, nur um zu verbrennen?',p:'JETZT kocht es!',w:'Die Glut … erlischt …',n:'Nur Asche bleibt.'},
 boss5:{i:'Hörst du den Sturm? Er singt für dich.',p:'Der Himmel zerreißt!',w:'Der Wind … legt sich …',n:'Vom Winde verweht.'},
 boss6:{i:'Bleib doch. Das Moor ist so gemütlich.',p:'Versinke mit mir!',w:'Der Nebel … lichtet sich …',n:'Das Moor behält dich.'},
 boss7:{i:'Wie hübsch du dich in mir spiegelst.',p:'Sieh, wie ich zerspringe!',w:'Tausend … Splitter …',n:'Glänzend gescheitert.'},
 boss8:{i:'Niemand betritt meinen Tempel ungestraft.',p:'Die Sonne brennt heller!',w:'Die Sonne … geht unter …',n:'Geblendet. Wie alle.'},
 boss9:{i:'Huhu. Du hast dich verlaufen, oder?',p:'Die Nacht gehört mir!',w:'Der Morgen … graut …',n:'Huhu. Nochmal?'},
 boss10:{i:'Ein Sprössling? In MEINER Feste?',p:'Erhebt euch, meine Geister!',w:'Meine Feste … fällt …',n:'Knie nieder, kleiner Spross.'},
 boss11:{i:'Ich rieche frisches Grün …',p:'Ich grabe dich ein!',w:'Zurück … in die Tiefe …',n:'Verschüttet.'},
 boss12:{i:'Wie mutig. Und wie dumm.',p:'Blüht, meine Dornen!',w:'Selbst Rosen … welken …',n:'Meine Dornen vergessen nie.'},
 boss13:{i:'Psst! Hier wird gelesen.',p:'Kapitel zwei: dein Ende!',w:'Das letzte … Kapitel …',n:'Eine Fußnote. Mehr nicht.'},
 boss14:{i:'So hoch hinaus, kleiner Spross?',p:'Spür den Sturm unter meinen Flügeln!',w:'Ich … falle …',n:'Tief gefallen.'}};
function bossSay(e,k,dl){ const L=e&&BSAY[e.type]; if(!L||!L[k]) return; G.say={e,text:L[k],t:-(dl||0),life:k==='i'?2.8:2.3}; }
// Fluch-Anzeige oben links (Name + verbleibende Räume)
function drawGhost(){ if(!G||!G.ghost||state!=='play'&&state!=='pick') return; const q=G.gd, i=(G.spl||[]).length; const t=q&&q.d!=null?'👻 '+sgn(q.d):i>=G.ghost.length?'👻 überholt':'👻 Geist'; cx.save(); cx.setTransform(DPR,0,0,DPR,0,0); cx.font='700 13px Fredoka, ui-rounded, sans-serif'; const w=cx.measureText(t).width+18, x=10, y=(drawCurse.sat||0)+(G.curse?78:52);
  cx.globalAlpha=.92; cx.fillStyle=q&&q.d!=null?(q.d<=0?'#1f5a2a':'#5a1f1f'):'#2a3550'; cx.strokeStyle=OUT; cx.lineWidth=2.5; rrect(cx,x,y,w,22,11); cx.fill(); cx.stroke(); cx.fillStyle='#fff'; cx.textBaseline='middle'; cx.fillText(t,x+9,y+11.5); cx.restore(); }
const clockLim=()=>medT(CH_I).s*(glutLv('clock')>1?1:1.25);
function drawClock(){ if(!G||!glutOn('clock')||G.mode||state!=='play'&&state!=='pick') return; const L=clockLim()-G.run, over=L<0, t='⏳ '+(over?'−'+fmt(-L):fmt(L)); cx.save(); cx.setTransform(DPR,0,0,DPR,0,0); cx.font='700 13px Fredoka, ui-rounded, sans-serif';
  const w=cx.measureText(t).width+18, x=10, y=(drawCurse.sat||0)+52+(G.curse?26:0)+(G.ghost?26:0); cx.globalAlpha=over?.75+.25*Math.sin(G.run*8):.92; cx.fillStyle=over?'#7a1f1f':L<30?'#6a4a10':'#2a3550'; cx.strokeStyle=OUT; cx.lineWidth=2.5; rrect(cx,x,y,w,22,11); cx.fill(); cx.stroke(); cx.fillStyle='#fff'; cx.textBaseline='middle'; cx.fillText(t,x+9,y+11.5); cx.restore(); }
function drawCurse(){ drawGhost(); drawClock(); const c=G&&G.curse; if(!c||state!=='play'&&state!=='pick') return; const t='☠ '+c.n+' · noch '+c.left; cx.save(); cx.setTransform(DPR,0,0,DPR,0,0); cx.font='700 13px Fredoka, ui-rounded, sans-serif'; const w=cx.measureText(t).width+18, x=10, y=(drawCurse.sat??=(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sat'))||0))+52;
  cx.globalAlpha=.92; cx.fillStyle='#3a1f5a'; cx.strokeStyle=OUT; cx.lineWidth=2.5; rrect(cx,x,y,w,22,11); cx.fill(); cx.stroke(); cx.fillStyle='#e2c8ff'; cx.textBaseline='middle'; cx.fillText(t,x+9,y+11.5); cx.restore(); }
const FZ={z:1};
function drawSay(X0,Y0){ const q=G&&G.say; if(!q) return; q.t+=1/60; if(q.t<0) return; if(q.t>q.life){ G.say=null; return; } const e=q.e;
  const al=Math.min(1,q.t/.15,(q.life-q.t)/.3), W=cv.width/DPR; let x=X0+e.x*scale, y=Y0+(e.y-e.r*1.9-(e.z||0))*scale-14; if(FZ.z&&FZ.z!==1){ x=(FZ.z*x*DPR+FZ.cx*(1-FZ.z)+FZ.px)/DPR; y=(FZ.z*y*DPR+FZ.cy*(1-FZ.z)+FZ.py)/DPR; }
  cx.save(); cx.globalAlpha=al; cx.font='700 14px Fredoka, ui-rounded, sans-serif'; const tw=cx.measureText(q.text).width, w=tw+24, h=30; const bx=clamp(x-w/2,8,W-8-w), by=Math.max(70,y-h);
  cx.fillStyle='#fffaf0'; cx.strokeStyle=OUT; cx.lineWidth=3; rrect(cx,bx,by,w,h,12); cx.fill(); cx.stroke();
  const tx=clamp(x,bx+16,bx+w-16); cx.beginPath(); cx.moveTo(tx-7,by+h-1.5); cx.lineTo(tx,by+h+9); cx.lineTo(tx+7,by+h-1.5); cx.fill(); cx.stroke(); cx.fillRect(tx-6,by+h-4,12,4);
  cx.fillStyle=OUT; cx.textAlign='center'; cx.textBaseline='middle'; cx.fillText(q.text,bx+w/2,by+h/2+1); cx.restore(); }
function banner(text,sub){ G.banner={text,sub,t:0,life:1.9}; }

