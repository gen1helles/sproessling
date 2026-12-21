'use strict';
// Feedback-Log, Wochenregeln, Glut (GLUT), Herausforderung/Fair, Geister-Lauf, Proben (MODES), Erfolge (ACH)
const FBQ=[{id:'diff',q:'Wie schwer war dieser Run?',o:['Zu leicht','Genau richtig','Zu schwer']},{id:'wpn',q:'Wie fühlt sich deine Waffe an?',o:['Super','Okay','Nervig']},{id:'build',q:'Wie gut war dein Build am Ende?',o:['Schwach','Normal','Übermächtig']},{id:'boss',q:'Wie war der letzte Boss oder Zwischenboss?',o:['Zu leicht','Gut','Zu schwer','Keinen gesehen']},{id:'fun',q:'Wie viel Spaß hat der Run gemacht?',o:['Wenig','Okay','Viel']}];
function fbLog(win,reached){ META.fb=META.fb||[]; const sk=SK.filter(q=>S[q.id]).map(q=>q.id+(S[q.id]>1?S[q.id]:'')).join(' ');
  const dt=new Date(), by=!win&&G.lastHit?srcName(G.lastHit):!win&&G.boss&&!G.boss.dead?(G.boss.boss?chap().bossN:chap().midN):'';
  META.fbN=(META.fbN||0)+1; const e={n:META.fbN,d:dt.getDate()+'.'+(dt.getMonth()+1)+'.',hero:G.char||'sprout',v:VER,ch:CH_I+1,r:reached,w:win?1:0,wp:G.wpn||'bow',t:Math.round(G.run),hp:Math.round(P.hp/P.maxHp*100),sk,pk:(G.pk||[]).join('/'),a:{},mo:G.mode||'',hd:G.hard?1:0,gl:glutPts(G.glut)||0,lv:META.wl||1,atk:Math.round(P.atk),mhp:Math.round(P.maxHp),hz:G.hz||0,gm:G.gems||0,by,ml:G.mlen||0}; META.fb.push(e); if(META.fb.length>80) META.fb.shift(); saveMeta();
  const box=$('endFb'); box.hidden=true; if(reached<3&&!win) return; const qs=FBQ.filter(q=>q.id!=='boss'||reached>=10||win); const q=qs[(META.fb.length+CH_I)%qs.length];
  box.innerHTML=''; const b=document.createElement('b'); b.textContent=q.q; const o=document.createElement('div'); o.className='fbo';
  for(const a of q.o){ const bt=document.createElement('button'); bt.textContent=a; bt.onclick=()=>{ e.a[q.id]=a; saveMeta(); box.innerHTML='<b>Danke! Gesammelt in Einstellungen → Feedback kopieren.</b>'; sfx('pick',{vol:.4}); }; o.append(bt); }
  const sm=document.createElement('small'); sm.textContent='Kurze Frage für die Weiterentwicklung'; box.append(b,o,sm); box.hidden=false; }
let fbLast=0;
function fbText(){ const all=META.fb||[], sent=META.fbSent||0, nw=all.filter(e=>(e.n||0)>sent), use=nw.length?nw:all.slice(-15); fbLast=all.length?(all[all.length-1].n||0):0;
  const W={bow:'Bogen',sickle:'Sichel',staff:'Stab',blades:'Klingen'}, MO={arena:'Wellenprobe',rush:'Hüterprobe',week:'Wochenprobe'};
  const head='Sprössling-Feedback '+VER+' · '+(nw.length?use.length+' neue Runs':'keine neuen Runs, letzte '+use.length)+' · Stufe '+(META.wl||1)+' · '+beatenCh().length+' Inseln';
  return head+'\n'+use.map(e=>{ const where=e.mo?(MO[e.mo]||e.mo)+' '+(e.mo==='arena'?'Runde '+e.r:e.r+'/'+(e.ml||'?')):'K'+e.ch+' R'+e.r+(e.hd?' (schwer)':'')+(e.gl?' (Glut '+e.gl+')':'');
    return (e.d?e.d+' ':'')+(e.v&&e.v!==VER?e.v+' ':'')+where+(e.w?' SIEG':' †'+(e.by?' '+e.by:''))+' · '+(W[e.wp]||e.wp)+(e.hero?' · '+(CHARS[e.hero]||{n:e.hero}).n:'')+' · '+Math.floor(e.t/60)+':'+String(e.t%60).padStart(2,'0')+(e.w?' · Leben '+e.hp+'%':'')
      +(e.atk?'\n  Werte: Angriff '+e.atk+' · Leben '+e.mhp+' · Stufe '+e.lv+(e.hz?' · Herzen '+e.hz:'')+' · Kristalle '+e.gm:'')
      +'\n  Skills: '+(e.sk||'–')+(e.pk?'\n  Pakt: '+e.pk:'')+(Object.keys(e.a||{}).length?'\n  Antworten: '+Object.entries(e.a).map(([k,v])=>k+'='+v).join(', '):''); }).join('\n'); }
const WRULES=[{k:'glass',n:'Glaskanone',d:'+50 % Schaden, aber −40 % Leben'},{k:'mirror',n:'Spiegelwelt',d:'Alle Geschosse prallen einmal von Wänden ab – deine und die der Gegner'},{k:'head',n:'Vorsprung',d:'Du startest mit 2 zusätzlichen Fähigkeiten'},{k:'swarm',n:'Schwarm',d:'In jedem Raum eine Welle mehr'}];
const weekId=()=>Math.floor((Date.now()/864e5+3)/7);
function isoWeek(d){ const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())); const day=t.getUTCDay()||7; t.setUTCDate(t.getUTCDate()+4-day); const y0=new Date(Date.UTC(t.getUTCFullYear(),0,1)); return Math.ceil(((t-y0)/864e5+1)/7); }
/* Herausforderung: Wochenprobe-Format mit eigenem Code – Freunde spielen exakt dieselben Räume und Fähigkeits-Angebote */
/* Glut (v1.8): optionale Erschwernisse in geschafften Kapiteln, je Glut +15 % Kristalle, höchste Glut je Kapitel */
/* Glut v1.14 (Lukas 11.12.: Max-Glut soll Langzeitprojekt sein). Vorbild Hades-Pakt der Strafe: Werte-Bedingungen mit Rängen + Bedingungen mit neuer Mechanik.
   Punkte nach Lukas' Einschätzung: Elite-Eigenschaft nur 1, Rostige Talente 1 pro Rang (hart), Bosse waren bisher zu harmlos → Wütende Hüter 2 pro Rang.
   META.glut[ci] = Liste von ids, ein id mehrfach = höherer Rang (alte Spielstände = Rang 1). p = Kosten pro Rang. */
const GLUT=[{id:'fast',n:'Flinke Feinde',d:l=>'Gegner sind '+[20,35,50][l-1]+' % schneller.',p:[1,1,1]},{id:'tough',n:'Harte Haut',d:l=>'Gegner haben '+[30,65,100][l-1]+' % mehr Leben.',p:[1,1,1]},{id:'sharp',n:'Scharfe Klingen',d:l=>'Gegner machen '+[25,50,80][l-1]+' % mehr Schaden.',p:[1,1,1]},
  {id:'crowd',n:'Gedränge',d:l=>'In jedem Kampfraum '+(l>1?'zwei Wellen':'eine Welle')+' mehr.',p:[2,2]},{id:'heart',n:'Kaltes Herz',d:()=>'Keine Heilherzen, keine Heilung nach Räumen.',p:[2]},{id:'few',n:'Enge Wahl',d:()=>'Nur 2 statt 3 Fähigkeiten zur Auswahl.',p:[2]},
  {id:'rage',n:'Wütende Hüter',d:l=>l>1?'Bosse und Zwischenbosse toben von Beginn an, greifen an jedem Tor mit Kugelwellen an und machen 20 % mehr Schaden.':'Bosse und Zwischenbosse toben von Beginn an.',p:[2,2]},
  {id:'elite',n:'Elite-Gefolge',d:()=>'Elite-Gegner kommen öfter und haben eine zweite Eigenschaft.',p:[1]},
  {id:'clock',n:'Sanduhr',d:l=>'Zeitlimit: '+(l>1?'Silber-Zeit':'Silber-Zeit + 25 %')+'. Danach verlierst du langsam Leben.',p:[2,1]},
  {id:'rust',n:'Rostige Talente',d:l=>'Talente wirken nur zu '+[75,50,25][l-1]+' %.',p:[1,1,1]},
  {id:'grave',n:'Todesgruß',d:()=>'Besiegte Gegner hinterlassen einen Kugelring.',p:[2]},
  {id:'traps',n:'Tückische Fallen',d:()=>'Fallen und Gelände machen doppelten Schaden.',p:[1]}];
const glutLvIn=(L,k)=>(L||[]).reduce((a,x)=>a+(x===k),0), glutLv=k=>G&&G.glut?glutLvIn(G.glut,k):0, glutOn=k=>glutLv(k)>0;
const glutPts=L=>GLUT.reduce((a,g)=>a+g.p.slice(0,glutLvIn(L,g.id)).reduce((x,y)=>x+y,0),0), GLUT_MAX=GLUT.reduce((a,g)=>a+g.p.reduce((x,y)=>x+y,0),0);
/* Kristall-Bonus: bis Glut 9 je +15 %, darüber je +5 % (sonst explodiert die Ökonomie bei Glut 30) */
const glutGem=gp=>.15*Math.min(gp,9)+.05*Math.max(0,gp-9);
/* Glut-Angleich (v1.14.1, Lukas: Max-Glut soll überall ein Langzeitziel sein): je Glut-Punkt rücken Gegnerleben und -schaden eines älteren Kapitels
   geometrisch an das Kapitelende deines stärksten geschafften Kapitels heran; bei Glut 31 = dessen Endwerte. Bosse beim Leben etwas schwächer (^0,85, Boss-Leben wächst langsamer als Gegnerleben). */
function glutLift(){ if(G._gl&&G._gl.ci===CH_I) return G._gl; const t=Math.max(CH_I,hiCh()-1), f=Math.min(1,glutPts(G.glut)/GLUT_MAX), end=c=>{ const q=CHAPTERS[c], n=q.rooms.length; return [(1+q.hpr*n)*q.hp,(1+q.dmr*n)*q.dmg]; };
  const a=end(CH_I), b=end(t); return G._gl={ci:CH_I,hp:Math.pow(b[0]/a[0],f),dm:Math.pow(b[1]/a[1],f)}; }
const TRAPSRC=new Set(['trap','saw','cart','rock','fw','log','tornado','lava','spike','thorn','beam']);
let chalNext=null; // FAIR (var) steht in kern.js; true während eines fairen Herausforderungs-Laufs
/* Fairer Vergleich (Code mit 6 Zeichen, beginnt mit F): alle spielen mit derselben Standard-Ausrüstung */
const FAIRM={tal:{str:10,vit:10,agi:8,luck:5,rest:3,greed:0,reroll:1,vision:1},cl:{sprout:10},wl:15,char:'sprout',pet:null,pets:{},sk:[],
  items:[{id:-1,k:'long',r:3,l:10,m:1,sub:[['crit',.03],['atk',.04]]},{id:-2,k:'rune',r:2,l:10,m:1,sub:[['hp',12]]},{id:-3,k:'horn',r:2,l:10,m:1,sub:[['as',.03]]},{id:-4,k:'acorn',r:2,l:10,m:1,sub:[['crit',.02]]},{id:-5,k:'volt',r:2,l:10,m:1,sub:[['atk',.03]]}],
  eq:{bow:-1,cloak:-2,mask:-3,charm:-4,ring:-5}};
const chalFair=c=>c.length===6&&c[0]==='F'; const CHA='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const chalNum=c=>{ let n=0; for(const ch of c) n=n*32+Math.max(0,CHA.indexOf(ch)); return n; };
const chalNew=f=>{ let c=f?'F':''; for(let i=0;i<5;i++) c+=CHA[(Math.random()*32)|0]; return c; };
const chalClean=t=>String(t||'').toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/[IO01]/g,'');
// Geister-Lauf (v1.9): Zwischenzeiten des Freundes reisen im Code mit („KX7QP-GEIST-0a1b…“, je Raum 2 Zeichen Basis 36 = Sekunden Kampfzeit).
// Im Lauf zeigt jeder geschaffte Raum den Abstand wie ein Speedrun-Timer (grün schneller, rot langsamer).
let ghostNext=null;
const ghostEnc=a=>a.map(v=>Math.min(1295,Math.max(0,Math.round(v))).toString(36).padStart(2,'0')).join('');
function ghostParse(t){ const m=String(t||'').match(/GEIST[^0-9a-zA-Z]*([0-9a-zA-Z]+)/i); if(!m) return null; const q=m[1].toLowerCase(), a=[]; for(let i=0;i+1<q.length&&a.length<12;i+=2){ const v=parseInt(q.substr(i,2),36); if(isNaN(v)) return null; a.push(v); } return a.length?a:null; }
const ghostCode=()=>G.chal+'-GEIST-'+ghostEnc(G.spl||[]);
const sgn=d=>(d<0?'−':'+')+fmt(Math.abs(d));
function chalStart(c){ if(!beatenCh().length) return; audioInit(); sfx('click'); store.set('run',null); chalNext=c; newRun(0,'week'); }
function chalText(){ return 'Sprössling-Herausforderung '+G.chal+(G.fair?' (fair, gleiche Ausrüstung)':'')+': '+(G.mwin?'geschafft in '+fmt(G.run):'Raum '+G.room+' von 12')+'. Schaffst du es besser? Im Spiel unter Proben → Herausforderung den Code eingeben: https://gen1helles.github.io/sproessling/'; }
function weekPlan(wid){ const R=mulberry(wid*7919+17), rule=WRULES[(R()*WRULES.length)|0], rooms=[];
  [0,0,0,1,1,1,2,2,2,3,3].forEach((ci,i)=>{ const ch=CHAPTERS[ci], L=ch.rooms; let k=-1;
    if(i===5) k=L.findIndex((d,q)=>q<L.length-1&&!d.exp&&hasG(d));
    if(k<0){ const ok=[]; L.forEach((d,q)=>{ if(q===L.length-1||q===0||ch.camps.includes(q)||d.exp||hasG(d)) return; ok.push(q); }); k=ok[(R()*ok.length)|0]; }
    rooms.push({ci,k}); });
  const bc=(R()*3)|0; rooms.push({ci:bc,k:CHAPTERS[bc].rooms.length-1});
  return {rule,rooms,seed:wid*131+7}; }
const MODES={week:{n:'Wochenprobe'},arena:{n:'Wellenprobe',d:'Endlose Runden aus allen befreiten Inseln, immer härter, mit Zufalls-Ereignissen. Alle 10 Runden eine Truhe.'},
 rush:{n:'Hüterprobe',d:'Alle besiegten Hüter am Stück. Starke Startfähigkeiten, dazwischen Heilung, am Ende Goldtruhen.'}};
const AMODS=[{k:'gold',n:'Kristallregen',d:'Doppelte Kristalle'},{k:'tough',n:'Zähe Brut',d:'Gegner +60 % Leben, +60 % Kristalle'},{k:'swarm',n:'Schwarm',d:'Eine Welle mehr'},{k:'heal',n:'Quelle',d:'+20 % Leben'}];
function beatenCh(){ const L=[]; for(let i=0;i<CHAPTERS.length;i++) if(chBest(i).wins) L.push(i); return L; }
const hasG=d=>(Array.isArray(d)?d:d.rows).join('').includes('G'), hasE=d=>(Array.isArray(d)?d:d.rows).join('').includes('E');
function modeRoom(i){ G.gmul=1; G.mmod=null; G.mh=1; if(G.mode==='wild'){ wildRoom(i); return; }
  if(G.mode==='week'){ const q=G.wk.rooms[i]; CH_I=q.ci; G.mdef=chap().rooms[q.k]; G.sr=q.k; G.mx=1; G.gmul=.6; C=chap().pal; return; }
  if(G.mode==='rush'){ CH_I=G.beat[i]; const R=CHAPTERS[CH_I].rooms; G.mdef=R[R.length-1]; G.sr=R.length-1; G.mx=1; C=chap().pal; return; }
  const B=G.beat, top=Math.min(B.length-1,Math.floor(i/4)), midR=i>0&&i%5===4;
  let ci=Math.random()<.65?B[top]:B[(Math.random()*(top+1))|0], k=-1;
  if(midR){ for(let t=top;t>=0&&k<0;t--){ const R=CHAPTERS[B[t]].rooms; const j=R.findIndex((d,q)=>q<R.length-1&&!d.exp&&hasG(d)); if(j>=0){ ci=B[t]; k=j; } }
    if(k<0){ const R=CHAPTERS[B[0]].rooms; const j=R.findIndex((d,q)=>q<R.length-1&&!d.exp&&hasE(d)); if(j>=0){ ci=B[0]; k=j; } } }
  if(k<0){ for(let tries=0;tries<6&&k<0;tries++){ const ch=CHAPTERS[ci], R=ch.rooms, ok=[]; R.forEach((d,q)=>{ if(q===R.length-1||q===0||ch.camps.includes(q)||d.exp||d.flee||hasG(d)) return; ok.push(q); }); if(ok.length) k=ok[(Math.random()*ok.length)|0]; else ci=B[(Math.random()*B.length)|0]; } }
  if(k<0){ ci=B[0]; k=1; }
  CH_I=ci; C=chap().pal; G.mdef=chap().rooms[k]; G.sr=k; const ax=Math.max(0,i-4*(B.length-1)-3); G.mx=1+.1*ax+.006*ax*ax; G.mh=Math.pow(1.03,Math.max(0,i-20));
  if(i>=2&&!midR&&Math.random()<.4) G.mmod=AMODS[(Math.random()*AMODS.length)|0];
}
function modeBanner(boss,mid){
  if(G.mode==='wild'){ wildBanner(boss); return; }
  if(G.mode==='week'){ banner(boss?chap().bossN:mid?chap().midN:'Raum '+(G.room+1)+' / 12',boss?chap().bossSub:G.room===0?(G.chal?'Code '+G.chal+' · ':'')+G.wk.rule.n+': '+G.wk.rule.d:chap().n); if(G.wr==='swarm'&&!boss&&!mid&&G.waves>0) G.waves++; else if(G.wr==='swarm'&&!boss&&!mid) G.waves=1; return; }
  if(G.mode==='rush'){ banner(chap().bossN,'Hüter '+(G.room+1)+' von '+G.mlen); return; }
  const m=G.mmod; banner('Runde '+(G.room+1),m?m.n+': '+m.d:mid?chap().midN:chap().n);
  if(m){ if(m.k==='gold') G.gmul=2; if(m.k==='tough'){ G.gmul=1.6; for(const e of G.en){ e.hp*=1.6; e.maxHp*=1.6; } } if(m.k==='swarm') G.waves=(G.waves||0)+1; if(m.k==='heal') heal(P.maxHp*.2); }
}
function modeClear(){
  if(G.mode==='week') return; if(G.mode==='wild'){ wildClear(); return; }
  if(G.mode==='rush'){ const b=Math.round(60*chap().gem); G.gems+=b; heal(P.maxHp*.25); G.xtraPick=1; banner('Hüter besiegt!','+'+b+' Kristalle · +25 % Leben · 2 Fähigkeiten'); return; }
  const n=G.room+1, b=Math.round(10*chap().gem*(1+.05*G.room)); G.gems+=b;
  if(n%10===0){ gotChest(n>=20?1:0,P); banner('Runde '+n+' geschafft!','+'+b+' Kristalle'); sfx('bell',{vol:.6,rate:1.3}); }
  else banner('Runde '+n+' geschafft!','+'+b+' Kristalle');
}
function modeEnd(win){ META.mb=META.mb||{}; const mb=META.mb; G.mrec=false; G.mwin=!!win;
  if(G.mode==='week'&&G.chal){ mb.chal=(mb.chal||0)+1; return; }
  if(G.mode==='week'){ const n=win?12:G.room; if(!META.wkp||META.wkp.id!==G.wid) META.wkp={id:G.wid,best:0}; const w=META.wkp; if(n>w.best||(win&&w.best===12&&(!w.t||G.run<w.t))){ w.best=n; if(win) w.t=G.run; G.mrec=n>0; } if(win&&!w.paid){ w.paid=1; G.gems+=300; G.chests.push(1); } if(win){ META.st=META.st||{}; META.st.weekWin=(META.st.weekWin||0)+1; } return; }
  if(G.mode==='arena'){ const r=G.room; if(r>(mb.arena||0)){ mb.arena=r; G.mrec=true; } return; }
  if(win){ G.gems+=Math.round(60*chap().gem); G.chests.push(1); if(G.mlen>=4) G.chests.push(1); }
  const n=win?G.mlen:G.room; if(n>(mb.rush||0)){ mb.rush=n; G.mrec=true; }
  if(win&&(G.mlen>(mb.rushN||0)||!mb.rushT||G.run<mb.rushT)){ mb.rushN=G.mlen; mb.rushT=G.run; G.mrec=true; }
}
function modeRows(){ const mb=META.mb||{};
  if(G.mode==='week'&&G.chal) return [['Räume',(G.mwin?12:G.room)+' / 12'],['Code',G.chal]];
  if(G.mode==='week'){ const w=META.wkp||{}; return [['Räume',(G.mwin?12:G.room)+' / 12'],['Wochenbestwert',w.best===12&&w.t?'geschafft · '+fmt(w.t):'Raum '+(w.best||0)+' / 12']]; }
  if(G.mode==='arena') return [['Runden geschafft',G.room],['Rekord','Runde '+(mb.arena||0)]];
  const r=[['Hüter besiegt',(G.mwin?G.mlen:G.room)+' / '+G.mlen]]; if(mb.rushT) r.push(['Bestzeit ('+mb.rushN+' Hüter)',fmt(mb.rushT)]); return r; }
function modeSub(){ if(G.mode==='week'&&G.chal) return G.mwin?'Herausforderung '+G.chal+' geschafft!':'Herausforderung '+G.chal+' · Raum '+(G.room+1)+' von 12'; if(G.mode==='week') return G.mwin?'Wochenprobe geschafft!':'Wochenprobe · Raum '+(G.room+1)+' von 12'; if(G.mode==='arena') return 'Wellenprobe · '+G.room+(G.room===1?' Runde':' Runden')+' geschafft';
  return G.mwin?'Hüterprobe – alle '+G.mlen+' Hüter besiegt!':'Hüterprobe · '+G.room+' von '+G.mlen+' Hütern'; }
function modeIcon(k){ const c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d'); g.scale(2,2); g.lineJoin='round'; g.lineCap='round';
  if(k==='chal'){ g.beginPath(); g.arc(32,34,25,0,TAU); g.fillStyle='#e0526a'; g.fill(); g.lineWidth=3.5; g.strokeStyle=OUT; g.stroke();
    for(const sg of [-1,1]){ g.save(); g.translate(32,34); g.rotate(sg*.75); g.strokeStyle=OUT; g.lineWidth=7; g.beginPath(); g.moveTo(0,16); g.lineTo(0,-14); g.stroke(); g.strokeStyle='#fffaf0'; g.lineWidth=3.5; g.stroke();
      g.fillStyle='#ffd23f'; g.beginPath(); g.moveTo(0,-21); g.lineTo(7,-10); g.lineTo(-7,-10); g.closePath(); g.fill(); g.lineWidth=2.5; g.strokeStyle=OUT; g.stroke(); g.restore(); } return c; }
  if(k==='week'){ g.fillStyle='#fffaf0'; g.strokeStyle=OUT; g.lineWidth=3.5; rrect(g,10,14,44,40,7); g.fill(); g.stroke(); g.fillStyle='#ff6a5a'; rrect(g,10,14,44,12,7); g.fill(); g.stroke(); g.fillStyle=OUT; for(const x of [20,44]){ rrect(g,x-2,8,4,10,2); g.fill(); }
    g.fillStyle='#ffd23f'; g.beginPath(); for(let q=0;q<10;q++){ const a=q*Math.PI/5-Math.PI/2, r=q%2?5:11; g.lineTo(32+Math.cos(a)*r,40+Math.sin(a)*r); } g.closePath(); g.fill(); g.lineWidth=2.5; g.stroke(); }
  else if(k==='arena'){ g.beginPath(); g.arc(32,34,25,0,TAU); g.fillStyle='#3a5a8c'; g.fill(); g.lineWidth=3.5; g.strokeStyle=OUT; g.stroke(); g.save(); g.beginPath(); g.arc(32,34,23,0,TAU); g.clip(); g.strokeStyle='#9fd0ff'; g.lineWidth=3; g.beginPath(); for(let a=0;a<TAU*2.3;a+=.2){ const r=3+a*1.4; g.lineTo(32+Math.cos(a)*r,34+Math.sin(a)*r); } g.stroke(); g.restore();
    g.fillStyle='#ffd23f'; g.strokeStyle=OUT; g.lineWidth=2.5; g.beginPath(); g.arc(32,34,5,0,TAU); g.fill(); g.stroke(); }
  else { g.fillStyle='#ffd23f'; g.strokeStyle=OUT; g.lineWidth=3.5; g.beginPath(); g.moveTo(10,46); g.lineTo(8,18); g.lineTo(21,30); g.lineTo(32,12); g.lineTo(43,30); g.lineTo(56,18); g.lineTo(54,46); g.closePath(); g.fill(); g.stroke();
    g.fillStyle='#e0a800'; g.fillRect(11,40,42,6); g.strokeRect(11,40,42,6); for(const [x,col] of [[20,'#ff5a6a'],[32,'#7fe8ff'],[44,'#7fe06a']]){ g.fillStyle=col; g.beginPath(); g.arc(x,33,3.6,0,TAU); g.fill(); g.lineWidth=2; g.stroke(); } }
  return c; }
const ACH=[
 {id:'c1',n:'Erste Insel',d:'Befreie Kapitel 1.',g:100,t:()=>beatenCh().length>=1},
 {id:'c3',n:'Inselspringer',d:'Befreie 3 Kapitel.',g:300,t:()=>beatenCh().length>=3},
 {id:'c6',n:'Der Baum erwacht',d:'Befreie 6 Kapitel.',g:1000,t:()=>beatenCh().length>=6},
 {id:'nohit',n:'Unberührt',d:'Besiege einen Hüter, ohne getroffen zu werden.',g:400,t:c=>c&&c.nohit},
 {id:'hard',n:'Albtraumfest',d:'Gewinne ein Kapitel im Albtraum-Modus.',g:500,t:()=>CHAPTERS.some((_,i)=>chBest(i).hwins)},
 {id:'fast',n:'Flinke Sohlen',d:'Befreie Moosgrund in unter 2:30 Kampfzeit.',g:200,t:()=>best.wins&&best.time&&best.time<150},
 {id:'syn',n:'Perfekter Build',d:'Sammle 3 Synergien in einem Run.',g:300,t:c=>c&&c.syn>=3},
 {id:'pact',n:'Schattenhandel',d:'Nimm 3 Pakte in einem Run an.',g:200,t:c=>c&&c.pacts>=3},
 {id:'kills',n:'Pfeilregen',d:'Besiege insgesamt 2500 Gegner.',g:300,t:()=>((META.st||{}).kills||0)>=2500},
 {id:'w10',n:'Wellenreiter',d:'Erreiche Runde 10 in der Wellenprobe.',g:200,t:()=>((META.mb||{}).arena||0)>=10},
 {id:'w25',n:'Sturmflut',d:'Erreiche Runde 25 in der Wellenprobe.',g:600,t:()=>((META.mb||{}).arena||0)>=25},
 {id:'rush',n:'Hüterjäger',d:'Schließe die Hüterprobe mit mindestens 3 Hütern ab.',g:400,t:()=>((META.mb||{}).rushN||0)>=3},
 {id:'week',n:'Wochensieger',d:'Schaffe alle 12 Räume einer Wochenprobe.',g:300,t:()=>((META.st||{}).weekWin||0)>=1},
 {id:'heroes',n:'Heldentrio',d:'Schalte alle 3 Helden frei.',g:300,t:()=>(META.chars||[]).length>=3},
 {id:'wpns',n:'Waffenkunde',d:'Besitze alle 4 Waffenarten.',g:200,t:()=>(META.wpns||[]).length>=4},
 {id:'leg',n:'Legendär',d:'Besitze einen legendären Gegenstand.',g:300,t:()=>META.items.some(i=>i.r>=4)},
 {id:'pet',n:'Treuer Freund',d:'Finde deinen ersten Begleiter.',g:100,t:()=>Object.keys(META.pets||{}).length>0},
 {id:'wb1',n:'Erster Spatenstich',d:'Baue die erste Stufe am Weltenbaum.',g:200,t:()=>!!META.wb&&wbBuilt()>0},{id:'wb10',n:'Baumeister',d:'Baue 10 Stufen am Weltenbaum.',g:600,t:()=>!!META.wb&&wbBuilt()>=10},{id:'wbc',n:'Krone der Welt',d:'Lass die Krone des Weltenbaums ganz erstrahlen.',g:2500,t:()=>!!META.wb&&wbLv('crown')>=3},
 {id:'c10',n:'Halbe Welt',d:'Befreie 10 Kapitel.',g:1500,t:()=>beatenCh().length>=10},
 {id:'c14',n:'Himmelsstürmer',d:'Befreie 14 Kapitel.',g:3000,t:()=>beatenCh().length>=14},
 {id:'flaw',n:'Makellos',d:'Gewinne ein Kapitel ab Kapitel 8 mit vollem Leben.',g:600,t:c=>c&&c.flaw},
 {id:'gold5',n:'Goldsammler',d:'Hole 5 Gold-Medaillen.',g:600,t:()=>CHAPTERS.filter((_,i)=>(chBest(i).med||0)>=3).length>=5},
 {id:'glut9',n:'Glutherz',d:'Schaffe Glut 9 in 3 verschiedenen Kapiteln.',g:800,t:()=>CHAPTERS.filter((_,i)=>(chBest(i).glut||0)>=9).length>=3},
 {id:'w40',n:'Sturmbrecher',d:'Erreiche Runde 40 in der Wellenprobe.',g:1000,t:()=>((META.mb||{}).arena||0)>=40},
 {id:'sec3',n:'Geheimniskrämer',d:'Finde 3 Geheimräume.',g:300,t:()=>((META.st||{}).secret||0)>=3},
 {id:'nem',n:'Erzfeind',d:'Bring deinen Rivalen dazu aufzugeben.',g:500,t:()=>(META.rivDone||0)>=1},
 {id:'leg3',n:'Schatzkammer',d:'Besitze 3 legendäre Gegenstände.',g:500,t:()=>META.items.filter(i=>i.r>=4).length>=3},
 {id:'wmas',n:'Waffenmeister',d:'Befreie mit jeder der 4 Waffenarten mindestens ein Kapitel.',g:600,t:()=>Object.keys(META.wwin||{}).length>=4},
 {id:'ghost',n:'Geisterjäger',d:'Schlage in einer Herausforderung den Geist eines Freundes.',g:300,t:c=>c&&c.ghost},
 {id:'risk10',n:'Wagemut',d:'Schaffe 10 Gefahren-Türen.',g:300,t:()=>((META.st||{}).riskW||0)>=10}];
function achCheck(c){ META.ach=META.ach||{}; const nw=[]; for(const a of ACH){ if(META.ach[a.id]) continue; let ok=false; try{ ok=!!a.t(c); }catch(_){} if(ok){ META.ach[a.id]=1; nw.push(a); } } if(nw.length) saveMeta(); return nw; }
const achOpen=()=>ACH.filter(a=>(META.ach||{})[a.id]===1).length;
function achIcon(done){ const c=document.createElement('canvas'); c.width=c.height=96; const g=c.getContext('2d'); g.scale(1.5,1.5); g.lineJoin='round';
  g.fillStyle=done?'#ffd23f':'#8b95a1'; g.strokeStyle=OUT; g.lineWidth=3; g.beginPath(); g.moveTo(18,12); g.lineTo(46,12); g.quadraticCurveTo(46,36,32,40); g.quadraticCurveTo(18,36,18,12); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(18,16); g.quadraticCurveTo(8,16,10,24); g.quadraticCurveTo(12,30,20,30); g.moveTo(46,16); g.quadraticCurveTo(56,16,54,24); g.quadraticCurveTo(52,30,44,30); g.stroke();
  g.fillRect(28,40,8,8); g.strokeRect(28,40,8,8); g.beginPath(); g.rect(20,48,24,6); g.fill(); g.stroke();
  if(done){ g.fillStyle='#fff7c0'; g.beginPath(); g.ellipse(26,20,3,6,-.3,0,TAU); g.fill(); } return c; }
function renderAch(){ achCheck(); const L=$('achList'); L.innerHTML=''; const A=META.ach||{}; const n=ACH.filter(a=>A[a.id]).length; $('achSum').textContent=n+' von '+ACH.length+' erreicht';
  const ord=ACH.slice().sort((a,b)=>((A[b.id]===1)-(A[a.id]===1))||((!A[b.id])-(!A[a.id])));
  for(const a of ord){ const st=A[a.id]||0, d=document.createElement('div'); d.className='ach'+(st===2?' got':st===1?' can':''); d.append(achIcon(st>0));
    const tx=document.createElement('div'); tx.innerHTML='<b></b><span></span>'; tx.children[0].textContent=a.n; tx.children[1].textContent=a.d; d.append(tx);
    const b=document.createElement('button'); b.className='btn buy'; if(st===1){ b.append('Abholen ',gemTag(a.g)); b.onclick=()=>{ META.ach[a.id]=2; META.gems+=a.g; saveMeta(); sfx('coins',{vol:.7}); vibe(20); toast(a.n+': +'+a.g+' Kristalle'); $('lGems').replaceChildren(gemTag(META.gems)); renderAch(); $('t_modes').classList.toggle('dot',achOpen()>0); }; }
    else if(st===2){ b.textContent='Erhalten'; b.disabled=true; } else { b.append(gemTag(a.g)); b.disabled=true; b.classList.add('ghost'); }
    d.append(b); L.append(d); } }
function renderModes(){ const L=$('modeList'); L.innerHTML=''; if(typeof wildCard==='function') wildCard(L); const B=beatenCh(), mb=META.mb||{};
  { const wid=weekId(), wp=weekPlan(wid), w=(META.wkp&&META.wkp.id===wid)?META.wkp:{best:0}, days=Math.ceil(7-((Date.now()/864e5+3)%7)), d=document.createElement('div'); d.className='offer mode week'+(B.length?'':' lock'); d.append(modeIcon('week'));
    const tx=document.createElement('div'); tx.innerHTML='<b></b><span class="sd"></span><span class="mrec"></span>'; tx.children[0].textContent='Wochenprobe';
    tx.children[1].textContent='12 Räume, für alle gleich. Regel: '+wp.rule.n+' – '+wp.rule.d+'. Erster Sieg: Goldtruhe.';
    tx.children[2].textContent=!B.length?'Freigeschaltet, sobald du Kapitel 1 befreit hast.':'KW '+isoWeek(new Date())+' · '+(w.best===12?'Geschafft'+(w.t?' in '+fmt(w.t):''):w.best?'Bestwert: Raum '+w.best+' / 12':'Noch nicht versucht')+' · neu in '+days+(days===1?' Tag':' Tg.');
    d.append(tx); const b=document.createElement('button'); b.className='btn buy'; b.textContent='Start'; b.disabled=!B.length; b.onclick=()=>{ if(!beatenCh().length) return; audioInit(); sfx('click'); store.set('run',null); newRun(0,'week'); }; d.append(b); L.append(d); }
  { const d=document.createElement('div'); d.className='offer mode'+(B.length?'':' lock'); d.append(modeIcon('chal'));
    const tx=document.createElement('div'); tx.innerHTML='<b>Herausforderung</b><span class="sd"></span><span class="mrec"></span>'; tx.children[1].textContent='Dieselben 12 Räume wie deine Freunde. „Neu“ mit deiner Ausrüstung, „Fair“ mit gleicher Ausrüstung für alle.';
    tx.children[2].textContent=!B.length?'Freigeschaltet, sobald du Kapitel 1 befreit hast.':META.chalLast?'Zuletzt: Code '+META.chalLast:'Noch nicht gespielt';
    const bx=document.createElement('div'); bx.className='chbtns'; const b1=document.createElement('button'); b1.className='btn buy'; b1.textContent='Neu'; b1.disabled=!B.length; b1.onclick=()=>{ const c=chalNew(); META.chalLast=c; saveMeta(); chalStart(c); };
    const b2=document.createElement('button'); b2.className='btn buy alt'; b2.textContent='Code'; b2.disabled=!B.length; b2.onclick=()=>{ const raw=prompt('Code deines Freundes (gern mit Geist):',''), gh=ghostParse(raw); const mg=String(raw||'').match(/([A-Za-z0-9]{5,6})\s*-\s*GEIST/i), c=chalClean(mg?mg[1]:raw); if(c.length!==5&&!chalFair(c)){ if(c) toast('Der Code hat 5 oder 6 Zeichen'); return; } META.chalLast=c; saveMeta(); ghostNext=gh; chalStart(c); };
    const b3=document.createElement('button'); b3.className='btn buy alt'; b3.textContent='Fair'; b3.disabled=!B.length; b3.onclick=()=>{ const c=chalNew(true); META.chalLast=c; saveMeta(); chalStart(c); };
    bx.append(b1,b3,b2); d.append(tx,bx); L.append(d); }
  for(const k of ['arena','rush']){ const M=MODES[k], d=document.createElement('div'); d.className='offer mode'+(B.length?'':' lock'); d.append(modeIcon(k));
    const tx=document.createElement('div'); tx.innerHTML='<b></b><span class="sd"></span><span class="mrec"></span>'; tx.children[0].textContent=M.n; tx.children[1].textContent=M.d;
    tx.children[2].textContent=!B.length?'Freigeschaltet, sobald du Kapitel 1 befreit hast.':k==='arena'?(mb.arena?'Rekord: Runde '+mb.arena:'Noch kein Rekord'):(B.length+(B.length===1?' Hüter':' Hüter')+' · '+(mb.rushT?'Bestzeit '+fmt(mb.rushT)+' ('+mb.rushN+')':mb.rush?'Rekord: '+mb.rush+' besiegt':'Noch kein Rekord'));
    d.append(tx); const b=document.createElement('button'); b.className='btn buy'; b.textContent='Start'; b.disabled=!B.length; b.onclick=()=>{ if(!beatenCh().length) return; audioInit(); sfx('click'); store.set('run',null); newRun(0,k); }; d.append(b); L.append(d); }
  renderAch(); rkHubRender();
}
