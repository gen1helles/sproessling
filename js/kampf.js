'use strict';
// Kampf: Zielwahl, Schüsse, Klingen, Treffer, Phasen-Tore, damage/kill/hurt, Strahlen, Gegnergeschosse, Explosionen
/* ---------- Kampf ---------- */
function targetable(e){ return !e.dead&&e.spawnT<=0&&!e.air; }
function findTarget(){
  let best=null,bd=1e9,bl=null,bld=1e9;
  for(const e of G.en){ if(!targetable(e)) continue; const d=dist(e,P); if(e.lk) continue; if((G.exp||G.flee)&&d>(e.sleep?330:470)) continue;
    if(d<bd){bd=d;best=e;}
    if(d<bld&&los(P.x,P.y,e.x,e.y,shotSolidT)){bld=d;bl=e;} }
  return bl||best;
}
function nearestEnemy(x,y,max,exclude){
  let b=null,bd=max;
  for(const e of G.en){ if(!targetable(e)||exclude.has(e.id)) continue; const d=Math.hypot(e.x-x,e.y-y); if(d<bd){bd=d;b=e;} }
  return b;
}
let KSPL=false; // v1.14.12: Treffer von Splitter-/Echo-Pfeilen lösen keine neuen Splitter aus
function arrowDmg(){ return P.atk*Math.pow(.77,S.multi)*Math.pow(.67,S.front)*WP().dm*(S.h_germ&&G.char==='sprout'&&P.stillT>1?1.2:1)*(S.h_shade&&P.shT>0?1.4:1); }
function fire(){
  const vol=1+S.multi;
  for(let v=0;v<vol;v++) G.sched.push({t:v*.085});
  P.recoil=1;
}
function spawnVolley(){
  P.vc=(P.vc||0)+1; P.fc=MS.critN>0&&P.vc%MS.critN===0;
  const a=P.aim, dmg=arrowDmg(), ca=Math.cos(a), sa=Math.sin(a), nF=1+S.front, W=G.wpn||'bow'; const shoot=(x,y,an,d,xs)=>W==='blades'?slash(an,d):mkArrow(x,y,an,d,{w:true,xs}); G.vh=new Set();
  if(W==='blades'){ P.bc=(P.bc||0)+1; const bF=S.front?.7*nF:1, tid=P.target?P.target.id:null; P.bk=(tid!=null&&tid===P.bkT)?(P.bk||0)+1:1; P.bkT=tid; const fin=P.bk%3===0; // Kombo-Finisher (v1.11.1): 3. Hieb in Folge aufs selbe Ziel
    if(S.bl_spin&&P.bc%6===0){ slash(a,dmg*bF*1.6,true); shake(.12); } else slash(a,dmg*bF*(fin?1.6:1),false,fin); if(fin&&G.asp==='bshadow'){ mkArrow(P.x+ca*14,P.y+sa*14,a,dmg,{wave:true,tc:'#b48cff'}); const A=G.ar[G.ar.length-1]; A.wave=true; A.pierce=99; A.vx*=.8; A.vy*=.8; A.spd*=.8; A.life=.6; A.rico=0; A.bw=0; sfx('dash',{vol:.3,rate:1.4,min:.05}); } if(S.bl_wave&&P.bc%(S.bl_wave>=2?2:3)===0){ mkArrow(P.x+ca*14,P.y+sa*14,a,dmg*.8,{wave:true,tc:'#fff8e6'}); const A=G.ar[G.ar.length-1]; A.wave=true; A.pierce=3; A.vx*=.75; A.vy*=.75; A.spd*=.75; A.life=.5; A.rico=0; A.bw=0; } } else { const n0=G.ar.length, cm=W==='bow'&&G.asp==='bcomet'&&(P.cmT||0)>=1.5; for(let i=0;i<nF;i++){ const off=(i-(nF-1)/2)*10; shoot(P.x+ca*12-sa*off,P.y+sa*12+ca*off,a,dmg); }
    if(cm){ P.cmT=0; for(let k=n0;k<G.ar.length;k++){ const A=G.ar[k]; A.dmg*=2.5; A.pierce=99; A.comet=1; A.tc='#7fe8ff'; A.life=2; } ring(P.x,P.y,8,44,'#7fe8ff',.3,5); tone(520,.25,'triangle',.05,1400); shake(.12); } }
  if(S.diag>=1){ shoot(P.x,P.y,a-.55,dmg,1); shoot(P.x,P.y,a+.55,dmg,1); }
  if(S.diag>=2){ shoot(P.x,P.y,a-.28,dmg,1); shoot(P.x,P.y,a+.28,dmg,1); }
  if(S.side>=1){ shoot(P.x,P.y,a-Math.PI/2,dmg,1); shoot(P.x,P.y,a+Math.PI/2,dmg,1); }
  if(S.side>=2) shoot(P.x,P.y,a+Math.PI,dmg,1);
  if(S.syn_hail&&P.vc%4===0){ for(let k=0;k<8;k++) shoot(P.x,P.y,a+k*TAU/8,dmg*.6,1); }
  if(S.meteor){ P.mc=(P.mc||0)+1; if(P.mc%(S.meteor>=2?4:5)===0){ const tg=findTarget(); if(tg){ const sd=P.atk*(S.meteor>=2?2:1.5); G.st.push({x:tg.x,y:tg.y,t:0,dur:.42,dmg:sd,r:62});
        if(S.syn_comet) for(let k=0;k<2;k++){ const f=freeNear(tg.x+rand(-80,80),tg.y+rand(-80,80)); G.st.push({x:f.x,y:f.y,t:-.12-k*.1,dur:.42,dmg:sd*.5,r:44}); } } } }
  if(W==='bow') sfx('shot'+((Math.random()*4)|0),{vol:.85,vary:.04,min:.025}); else if(W==='sickle') sfx('dash',{vol:.4,rate:1.4,min:.04}); else if(W==='staff') tone(620,.12,'sine',.05,1100); else noise(.07,.06,2600,'highpass');
  burst(P.x+ca*18,P.y+sa*18,['#fff','#fff2b8'],3,140,{a,spread:.5,size:.7,lf:.5});
  P.recoil=1;
}
const WNOUN={bow:['Pfeil','Pfeile'],sickle:['Sichel','Sicheln'],staff:['Kugel','Kugeln'],blades:['Klinge','Klingen']};
const WNAME={blades:{Mehrfachschuss:'Mehrfachhieb',Frontpfeil:'Wuchthieb',Diagonalpfeile:'Fächerhieb',Seitenpfeile:'Seitenhiebe',Echoschuss:'Echohieb'},sickle:{Mehrfachschuss:'Mehrfachwurf',Frontpfeil:'Doppelsichel',Echoschuss:'Echowurf'},staff:{Mehrfachschuss:'Mehrfachzauber',Frontpfeil:'Doppelkugel',Echoschuss:'Echozauber'}};
function wT(t){ const w=(G&&G.wpn)||'bow'; if(w==='bow'||typeof t!=='string') return t; const [sg,pl]=WNOUN[w]; if(WNAME[w]&&WNAME[w][t]) return WNAME[w][t];
  return t.replace(/([A-Za-zÄÖÜäöüß-]*)pfeile\b/g,(m,a)=>a+pl.toLowerCase()).replace(/([A-Za-zÄÖÜäöüß-]*)pfeil\b/g,(m,a)=>a+sg.toLowerCase()).replace(/Pfeile\b/g,pl).replace(/Pfeil\b/g,sg).replace(/-klinge/g,'-Klinge').replace(/-kugel/g,'-Kugel').replace(/-sichel/g,'-Sichel').replace(/Schuss\b/g,w==='blades'?'Hieb':'Wurf'); }
const BLD={front:l=>'Hiebe treffen härter (×'+(.7*(l+1)).toFixed(1).replace('.',',')+' Schaden).',multi:l=>'Jeder Angriff schlägt '+(l+1)+'× zu'+(l>1?' (bisher '+l+'×).':'.'),diag:l=>l===1?'Zusätzliche Hiebe schräg zur Seite – größerer Schlagbereich.':'Noch mehr Schräghiebe – fast ein Halbkreis.',side:l=>l<2?'Zusätzliche Hiebe nach links und rechts.':'Zusätzlich ein Hieb nach hinten.',split:l=>'Besiegte Gegner zerplatzen in '+(2+2*l)+' Klingensplitter.'};
function skD(s,l){ if(G&&G.wpn==='blades'&&BLD[s.id]) return BLD[s.id](l); return wT(typeof s.d==='function'?s.d(l):s.d); }
function slash(a,dmg,spin,fin){ const R=78*(1+.2*(S.bl_wide||0))*(spin?1.3:fin?1.15:1), half=spin?Math.PI:1.05; G.sl=G.sl||[]; G.sl.push({a,t:0,R,h:half,fin}); let hits=0; const pc=!!P.pCrit;
  for(const e of G.en){ if(!targetable(e)||G.vh.has(e.id)) continue; const dx=e.x-P.x, dy=e.y-P.y, d=Math.hypot(dx,dy); if(d>R+e.r||!los(P.x,P.y,e.x,e.y,shotSolidT)) continue; const da=Math.abs(((Math.atan2(dy,dx)-a+Math.PI*3)%TAU)-Math.PI); if(da>half&&d>e.r+14) continue;
    if(e.type==='guard'&&e.fa!=null&&e.st!=='wind'&&!(e.open>0)&&Math.abs(((Math.atan2(-dy,-dx)-e.fa+Math.PI*3)%TAU)-Math.PI)<.75){ burst(e.x,e.y,['#ffb13b','#fff'],5,200,{k:'spark'}); continue; }
    G.vh.add(e.id); applyHit(e,{dmg,dx,dy,kbm:fin?2.4:1.15,sec:hits>0,fc:pc}); hits++; }
  if(hits) heal(Math.min(4,dmg*.02*hits),true); if(hits&&pc) P.pCrit=false;
  if(fin&&hits){ stop(.07,true); shake(.1); tone(180,.12,'square',.05,90); noise(.09,.08,1800,'lowpass'); }
  // Geschosse zerschlagen (v1.11.1, Lukas 10.12.: Klingen zu stark): pro Hieb nur die nächsten 1 (Parade 2) im Bogen, nicht mehr alle
  const cut=[]; for(const b of G.bl){ const dx=b.x-P.x, dy=b.y-P.y, d=Math.hypot(dx,dy); if(d>R) continue; if(Math.abs(((Math.atan2(dy,dx)-a+Math.PI*3)%TAU)-Math.PI)>half) continue; cut.push([d,b]); }
  cut.sort((x,y)=>x[0]-y[0]); for(const [d,b] of cut.slice(0,S.bl_parry?2:1)){ const dx=b.x-P.x, dy=b.y-P.y, j=G.bl.indexOf(b); if(j<0) continue;
    G.bl.splice(j,1); burst(b.x,b.y,['#fff','#ffe066'],4,160,{k:'spark'});
    if(d<28+(b.r||7)){ P.pCrit=true; ring(b.x,b.y,4,38,'#ffffff',.22,4); burst(b.x,b.y,['#fff','#7fe8ff'],8,240,{k:'spark'}); tone(1500,.08,'triangle',.05,2400); // Perfekte Parade (v1.11.1): ganz knapp zerschlagen → Zeitlupe + sicherer Krit
      if(!(G.time-(P.ppT||-9)<1.2)){ P.ppT=G.time; timeScale=.35; G.slowT=.2; } }
    if(S.bl_parry) mkArrow(b.x,b.y,Math.atan2(dy,dx),dmg*.8,{split:true,tc:'#ffd23f'}); } }
function mkArrow(x,y,a,dmg,o={}){
  if(G.ar.length>220) return;
  const tc=S.fire?'#ff8a3d':S.ice?'#7fe8ff':S.bolt?'#ffe94a':'#ffffff';
  const spd=ARROW_SPD*(MS.pierce?1.2:1);
  G.ar.push({x,y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,spd,dmg,pierce:S.pierce+MS.pierce,bw:o.split||o.echo?0:S.wall+(mirOn()?1:0),rico:o.split||o.echo?0:S.rico,hit:new Set(o.skip?[o.skip]:[]),life:1.5,tc:o.tc||(o.echo?'#d8b0ff':tc),split:!!o.split,echo:!!o.echo,pf:!!o.pf,pi:!!o.pi,fz:o.fz,bm:o.bm,fc:!o.split&&!o.echo&&P.fc});
  if(o.w&&G.wpn&&G.wpn!=='bow'){ const A=G.ar[G.ar.length-1];
    if(G.wpn==='sickle'){ A.boom=true; A.spd*=.6; A.vx*=.6; A.vy*=.6; { const t=P.target||findTarget(); A.range=clamp((t?dist(t,P):260)+45,150,420)*(S.sk_far?1.3:1)*(G.asp==='smoon'?.8:1); } A.hr=S.sk_far?16:10; A.out=true; A.dd=0; A.pierce=99; A.rico=0; A.bw=0; A.life=3; A.rot=0; }
    else if(G.wpn==='staff'){ A.orb=true; A.spd*=.42; A.vx*=.42; A.vy*=.42; A.life=2.4; A.pierce=0; A.rico=0; A.bw=0; A.ar=42*(S.st_big?1.45:1); A.hm=o.xs?.35:1; if(G.asp==='ssun'){ A.hm=.0001; A.spd*=1.7; A.vx*=1.7; A.vy*=1.7; A.ar*=1.45; A.sun=1; A.tc='#ffb040'; } } }
}
function applyHit(e,s){
  if(e.dead) return;
  if(e.inv>0){ num(e.x,e.y-e.r,0,{s:'immun',col:'#c9d2ff',size:15}); return; }
  let dmg=s.dmg*rand(.9,1.1); const crit=s.fc||Math.random()<P.critC+(S.syn_blood&&P.rushT>0?.2:0)||e.frozen>0; if(crit) dmg*=P.critM;
  if(S.giant&&e.hp>e.maxHp*.7) dmg*=S.giant>=2?1.7:1.4;
  if(S.syn_thermo&&(e.burn>0||e.slow>0||e.frozen>0)) dmg*=1.4;
  if(MS.bossDmg&&(e.boss||e.type==='elite')) dmg*=1+MS.bossDmg;
  if(G.wild) dmg*=wildHitMul(e);
  const dl=Math.hypot(s.dx,s.dy)||1, nx=s.dx/dl, ny=s.dy/dl;
  KSPL=!!(s.split||s.echo); damage(e,dmg,{crit,dx:nx,dy:ny,kb:(crit?170:95)*(s.kbm||1)}); KSPL=false; if(G.wild&&!s.sec) wildOnHit(e,crit,dmg);
  const hx=e.x-nx*e.r*.6, hy=e.y-ny*e.r*.6;
  const ang=Math.atan2(-ny,-nx);
  if(crit){
    burst(hx,hy,['#fff','#ffe066'],7,380,{a:ang,spread:1.1,k:'spark',size:1.2}); part({x:hx,y:hy,r:6,R:24,col:'#fff3a0',life:.17,k:'star',rot:Math.random()}); part({x:hx,y:hy,r:3,R:12,col:'#fff',life:.12,k:'star',rot:Math.random()+.4});
    ring(hx,hy,4,e.r*1.6,'#fff',.22,5);
    sfx(Math.random()<.5?'crit1':'crit2',{vol:.75,min:.05}); if(!s.sec) stop(.045); shake(.16,.4);
  } else {
    burst(hx,hy,'#fff',4,260,{a:ang,spread:.9,k:'spark'}); if(!lite||Math.random()<.5) part({x:hx,y:hy,r:3,R:11,col:'#fff',life:.1,k:'star',rot:Math.random()});
    sfx(pick(['hit1','hit2','hit3']),{vol:.55,rate:1.15,min:.04}); if(!s.sec) stop(.012); shake(.04,.25);
  }
  if(e.dead) return;
  if(S.fire){ e.burn=2; e.burnDps=Math.max(e.burnDps,s.dmg*(.28+.17*S.fire)); }
  if(S.ice){ e.slow=1.6; if(!e.boss&&!e.mid&&e.frozen<=0&&Math.random()<.08+.08*S.ice){ e.frozen=1.15; sfx('freeze',{vol:.5}); burst(e.x,e.y,['#bff6ff','#fff','#7fe8ff'],10,180); } }
  if(S.poison||(S.syn_plague&&s.split)){ e.psn=Math.min(5,(e.psn||0)+(S.syn_plague&&s.split?3:1)); e.psnT=3; e.psnD=Math.max(e.psnD||0,s.dmg*(S.poison>=2?.12:.07)); }
  if(crit&&MS.critBleed&&!e.dead){ e.burn=Math.max(e.burn,2); e.burnDps=Math.max(e.burnDps,s.dmg*.3); }
  if(s.pf&&!e.dead){ e.burn=2; e.burnDps=Math.max(e.burnDps,s.dmg*.5*(s.bm||1)); }
  if(s.pi&&!e.dead){ e.slow=1.6; if(!e.boss&&!e.mid&&e.frozen<=0&&Math.random()<(s.fz||.2)){ e.frozen=1; burst(e.x,e.y,['#bff6ff','#fff'],8,160); } }
  if(crit&&S.echo&&!s.echo&&!s.split){ const ex=new Set([e.id]); for(let k=0;k<S.echo;k++){ const n=nearestEnemy(e.x,e.y,340,ex); if(!n) break; ex.add(n.id); mkArrow(e.x,e.y,Math.atan2(n.y-e.y,n.x-e.x),s.dmg*.6,{echo:true,skip:e.id}); } }
  if(S.bolt&&!s.noChain) chain(e,s.dmg*(.32+.14*S.bolt)*(S.syn_storm&&Math.random()<P.critC?P.critM:1),1+S.bolt+(S.syn_storm?3:0));
  else if(MS.storm&&!s.noChain&&Math.random()<MS.storm) chain(e,s.dmg*.5,2);
  if(MS.bleed&&!e.dead){ e.burn=Math.max(e.burn,2); e.burnDps=Math.max(e.burnDps,s.dmg*MS.bleed); }
}
// Phasen-Tore (v1.9). Quellen: Shmup-/Boss-Design (Lebensbalken in Abschnitte, jede Phase eskaliert, Profis ca. halbe Zeit, Schwächere nicht 4×),
// Warframe-Feedback (Schadensdämpfung und reines Warten im Schild fühlen sich schlecht an → kurzer Schild MIT Übergangs-Angriff, kein Deckel).
// Tore: K1–K3 eins bei 50 % (= bisherige Phase 2), K4–K9 zwei (50 %, 25 %), ab K10 drei (75 %, 50 %, 25 %). Schaden über ein Tor hinaus verfällt,
// so kann keine Phase übersprungen werden. Danach 2,5 s goldener Schild, in dem der Boss seinen Übergangs-Angriff zeigt. e.ph = erreichte Tore;
// ab dem 25-%-Tor Raserei: Pausen zwischen Angriffen ca. 35 % kürzer (in updEnemy). Eigene Muster je Boss können e.ph abfragen.
const GATE_T=2.5;
function bossGates(e){ const d=ED[e.type]; if(d&&d.gates) return d.gates; const n=+(e.type.slice(4)||1); return n<=3?[.5]:n<=9?[.5,.25]:[.75,.5,.25]; }
function bossGate(e,dmg){ if(e.gate>0){ if(Math.random()<.2) burst(e.x+rand(-e.r,e.r)*.7,e.y-e.z-e.r*rand(.2,1.1),['#ffe9a0','#fff6d0','#d8b860'],2,120,{size:.6}); return 0; }
  const gs=bossGates(e), k=e.ph||0, g=gs[k]; if(g==null) return dmg; const L=e.maxHp*g; if(e.hp-dmg>L) return dmg;
  e.ph=k+1; e.gate=GATE_T; e.rage=g<=.25||glutOn('rage'); e.gw=g===.5&&glutLv('rage')<2?0:3; e.gwt=.35; ring(e.x,e.y-e.z,e.r,e.r*2.6,'#ffe27a',.45,7); burst(e.x,e.y-e.z-e.r*.5,['#ffe9a0','#ffd23f','#fff'],22,300,{size:1.2}); sfx('bell',{vol:.55,rate:1.5}); tone(880,.35,'sine',.05,1320); shake(.25);
  
  return Math.max(0,e.hp-L+1); }
// Übergangs-Angriff an Toren ohne eigene Phase-2-Szene (75 % und 25 %): 3 versetzte Kugelringe während des Schilds
function gateWaves(e,dt){ if(!(e.gw>0)) return; e.gwt-=dt; if(e.gwt>0) return; e.gwt=.6; e.gw--; ringBullets(e.x,e.y-e.z-10,e.rage?16:12,e.rage?125:110,e.dmg*.5,(3-e.gw)*.13+rand(0,.1)); sfx('dash',{vol:.25,rate:1.7,min:.05}); }
function damage(e,dmg,o){
  if(e.dead) return;
  if(e.champ==='armor'||e.ch2==='armor') dmg*=.7;
  if(e.dmul) dmg*=e.dmul;
  if(e.mark>0) dmg*=1+(G.markV||.2);
  if(e.ward>0){ dmg*=.35; if(Math.random()<.15) burst(e.x,e.y-e.r*.4,['#ffe9a0','#fff'],3,120,{size:.6}); }
  if(e.boss&&dmg>0){ dmg=bossGate(e,dmg); if(dmg<=0) return; }
  if(e.shell){ dmg*=e.type==='garg'?.5:.3; if(Math.random()<.12) burst(e.x,e.y-e.r*.4,['#c9c4d8','#fff'],3,120,{size:.6}); }
  if(G.wild) wildDD(e,dmg); e.hp-=dmg; e.flash=.085; e.sq=1; e.hitT=2.5;
  if(o.dx!=null){ const m=e.boss||e.mid||e.champ==='armor'||e.ch2==='armor'?0:e.heavy?.22:1; e.kvx+=o.dx*o.kb*m; e.kvy+=o.dy*o.kb*m; }
  if(o.crit) num(e.x,e.y-e.r,dmg,{crit:true,col:'#ffd23f',s:Math.round(dmg)+'!'});
  else if(!o.col&&!e.boss&&dmg>=e.maxHp*.3) num(e.x,e.y-e.r,dmg,{col:'#ffcf7a',size:25});
  else num(e.x,e.y-e.r,dmg,{col:o.col,size:o.size});
  if(e.hp<=0) kill(e);
}
function chain(from,dmg,n){
  const hitS=new Set([from.id]); let cur=from; const pts=[[from.x,from.y]];
  for(let i=0;i<n;i++){ const nx=nearestEnemy(cur.x,cur.y,170,hitS); if(!nx) break; hitS.add(nx.id); pts.push([nx.x,nx.y]);
    damage(nx,dmg,{col:'#fff27a',size:16}); burst(nx.x,nx.y,['#fff27a','#fff'],5,200,{k:'spark'}); cur=nx; }
  if(pts.length>1){ G.bo.push({pts,t:0,life:.16}); if(Math.random()<.6){ noise(.12,.08,2600); tone(1400,.07,'square',.025,300);} }
}
function kill(e){
  if(e.dead) return; e.dead=true; G.kills++; if(e.boss&&G.pet) petJubel();
  if(e.type==='spling'&&C.spore&&G.phase==='fight') sporeCloud(e.x,e.y,46,2.6,'spling');
  if(K18DIE[e.type]) K18DIE[e.type](e);
  if(e.type==='rotter'&&(C.root||C.titan)&&G.phase==='fight') rotPool(e.x,e.y,50,.8,5,'rot');
  if(!e.boss){ part({x:e.x,y:e.y-(e.z||0),r:e.r*.5,R:e.r*1.8,col:'#fff',life:.15,k:'pop'}); stop(.02); }
  burst(e.x,e.y-e.z,[e.col,'#fff'],e.boss?40:12,e.boss?520:300,{k:'chunk',size:e.boss?1.8:1.1});
  burst(e.x,e.y,['#ffffff'],6,220,{k:'spark'});
  ring(e.x,e.y,e.r*.5,e.r*2.6,'#fff',.32,5);
  for(let i=0;i<4;i++) part({x:e.x+rand(-8,8),y:e.y+rand(-8,8),vx:rand(-30,30),vy:rand(-40,0),r:rand(8,13)*(e.boss?2:1),R:1.8,col:'#f4f1ea',life:rand(.4,.7),k:'smoke',drag:2});
  if((e.champ==='burst'||e.ch2==='burst')&&G.phase!=='victory'){ ringBullets(e.x,e.y,10,130,e.dmg*.6,rand(0,1)); ring(e.x,e.y,10,60,'#ff8a3d',.3,6); }
  if(glutOn('grave')&&!e.boss&&!e.mid&&G.phase==='fight'&&!P.dead){ ringBullets(e.x,e.y,6,92,e.dmg*.45,rand(0,1)); ring(e.x,e.y,8,44,'#b06cff',.3,4); }
  if(e.type==='mite'&&G.phase==='fight'&&!P.dead){ const a0=rand(0,TAU); for(let k=0;k<4;k++) disc(e.x,e.y,a0+k*TAU/4,105,e.dmg*.7,{r:7}); }
  const n=Math.round(ED[e.type].gems*chap().gem*(e.champ?3:1)*(G.gmul||1));
  dropGems(e.x,e.y,n,130);
  heartDrop(e); if(e.type==='rival') rivWin(e);
  sfx(Math.random()<.5?'kill1':'kill2',{vol:.8,rate:e.boss?.6:1.1,min:.04}); tone(e.boss?160:520,.12,'triangle',.06,e.boss?60:180);
  shake(e.boss?1:e.type==='elite'?.5:.2,e.boss||e.type==='elite'?1:.5); stop(e.boss?.28:e.type==='elite'?.08:.045,e.boss||e.type==='elite');
  if(MS.killHeal&&!e.boss) heal(P.maxHp*MS.killHeal,true);
  if(S.vamp) heal(2*S.vamp*(S.syn_blood&&P.rushT>0?3:1),true);
  if(e.type==='gbeetle'){ G.wheel=true; banner('Kristallkäfer!','Nach dem Raum wartet ein Glücksrad'); sfx('coins',{vol:.7}); vibe([20,30,40]); }
  if(!e.boss){ G.combo=(G.time-(G.lastK||-9)<1.4)?(G.combo||0)+1:1; G.lastK=G.time;
    if(G.combo>=3){ G.cb={n:G.combo,t:0}; tone(480+Math.min(G.combo,20)*45,.09,'triangle',.045,0); if(G.combo>=5) dropGems(e.x,e.y,1,130); } }
  if(S.syn_thermo&&e.burn>0&&!e.boss){ ring(e.x,e.y,10,70,'#ffb13b',.3,6); burst(e.x,e.y,['#ff6a2b','#7fe8ff','#fff'],14,260); for(const o of G.en){ if(o===e||!targetable(o)) continue; if(Math.hypot(o.x-e.x,o.y-e.y)<70+o.r) damage(o,P.atk*.8,{col:'#ffb13b',size:16}); } }
  if(S.syn_plague&&e.psn>0){ ring(e.x,e.y,10,100,'#8be36b',.35,6); for(const o of G.en){ if(o===e||o.dead) continue; if(Math.hypot(o.x-e.x,o.y-e.y)<100+o.r){ o.psn=Math.max(o.psn||0,e.psn); o.psnT=3; o.psnD=Math.max(o.psnD||0,e.psnD); } } }
  if(G.wild) wildKill(e);
  const isMid=e.type===chap().mid;
  if((e.type==='elite'||isMid)&&(G.mode==='arena'?G.room-(G.pactR==null?-99:G.pactR)>=10:G.pactOk&&!G.pactN)){ G.pact=true; G.pactR=G.room; }
  if(e.type==='golem'&&G.phase!=='victory'){ for(const sg of [-1,1]){ const f=freeNear(e.x+sg*16,e.y); const m=mkEnemy('shard',f.x,f.y,0); m.spawnT=.12; m.kvx=sg*240; m.kvy=rand(-80,80); G.en.push(m); } sfx('shatter',{vol:.45}); }
  if(e.type==='elite'&&!G.wild&&(G.mode?Math.random()<.3:!G.eliteC)){ G.eliteC=true; gotChest(0,e); }
  else if(e.champ&&!G.mode&&Math.random()<.12){ gotChest(0,e); }
  if(isMid){ const r=Math.random(), t=G.mode?(r<.35?1:r<.7?0:-1):(r<.5?1:0); if(t>=0) gotChest(t,e); }
  if(e.boss&&!G.wild){ const fk='bossC'+CH_I; if(CH_I===0&&!META.boss1){ META.boss1=true; G.chests.push(1); } else if(CH_I>0&&!META[fk]){ META[fk]=true; G.chests.push(3); } else G.chests.push(CH_I>0&&Math.random()<.5?1:0); }
  if(S.rush&&!e.boss){ if(P.rushT<=0) ring(P.x,P.y,8,40,'#ff8a3d',.3,4); P.rushT=S.rush>=2?3:2; }
  if(S.split&&!e.boss&&!KSPL){ const k=2+2*S.split, a0=rand(0,TAU); for(let i=0;i<k;i++) mkArrow(e.x,e.y,a0+i*TAU/k,arrowDmg()*.55,{split:true}); }
  if(!e.boss&&G.phase==='fight'&&!(G.waves>0)&&G.en.every(o=>o===e||o.dead)){ timeScale=.3; G.slowT=.38; }
  if(e.boss&&!G.hitB) G.nohitB=true;
  if(e.boss&&G.mode==='rush'&&G.room<G.mlen-1){ G.bl=[]; G.mk=[];G.bm=[]; for(const o of G.en) if(!o.dead&&o!==e) kill(o); sfx('bell',{vol:.8,rate:1.2}); G.boss=null; }
  else if(e.boss){ G.phase='victory'; G.pt=0; timeScale=.18; G.fin={x:e.x,y:e.y-e.r*.6,t:0}; bossSay(e,'w'); G.bl=[]; G.mk=[];G.bm=[]; for(const o of G.en) if(!o.dead&&o!==e) kill(o); sfx('bell',{vol:.8,rate:1.2}); }
}
function heal(v,quiet){
  if(curseOn('dry')&&G.phase!=='victory') return;
  const old=P.hp; P.hp=Math.min(P.maxHp,P.hp+v); const d=P.hp-old;
  if(d>=1){ num(P.x,P.y-20,d,{s:'+'+Math.round(d),col:'#8ef07a',size:quiet?15:22}); if(!quiet) burst(P.x,P.y,['#8ef07a','#fff'],10,160); }
}
function hurt(d,proj){ const src=HSRC||(curE&&curE.type)||'trap'; HSRC=null; if(curseOn('frail')) d*=1.4; if(glutOn('traps')&&TRAPSRC.has(src)) d*=2;
  if(P.inv>0||P.dead||G.phase!=='fight') return false;
  const dg=MS.dodge+[0,.1,.18][S.dodge||0]+(P.cdodge||0);
  if(dg&&Math.random()<dg){ P.inv=.35; if(S.h_shade){ P.shT=2; ring(P.x,P.y,8,40,'#9a7cff',.3,4); } if(S.syn_phantom){ P.phT=2; ring(P.x,P.y,8,50,'#c9a0ff',.35,5); } num(P.x,P.y-18,0,{s:'Ausgewichen',col:'#c9d2ff',size:16}); sfx('dash',{vol:.3,rate:1.6,min:.1}); return false; }
  if(P.shield>0){ P.shield--; P.inv=.6; if(G.char==='golem'&&S.h_quake){ for(const e of G.en) if(!e.dead&&e.spawnT<=0&&Math.hypot(e.x-P.x,e.y-P.y)<120) damage(e,P.atk*1.6,{}); ring(P.x,P.y,10,120,'#c9b48a',.45,8); shake(.35); } ring(P.x,P.y,10,34,'#7fe8ff',.35,5); num(P.x,P.y-18,0,{s:'Geblockt',col:'#7fe8ff',size:16}); sfx('freeze',{vol:.5}); return false; }
  G.hitB=true; if(G.boss&&!G.boss.dead&&G.room>=NR()-1) G.bossHit=1;
  if(proj) d*=1-MS.projRed;
  d=Math.round(d); G.dmgBy=G.dmgBy||{}; G.dmgBy[src]=(G.dmgBy[src]||0)+Math.min(d,Math.max(0,P.hp)); G.lastHit=src; G.rdmg=(G.rdmg||0)+d/P.maxHp; P.hp-=d; P.inv=.9; P.sq=1; G.hurtFx=1;
  shake(.5); stop(.085,true); sfx('hurt',{vol:.7}); tone(200,.18,'square',.05,90); vibe(45);
  num(P.x,P.y-18,d,{col:'#ff5a5a',size:24,s:'-'+d}); burst(P.x,P.y,['#ffd65c','#fff','#ff7a7a'],10,240);
  if(P.hp<=0&&G.qrev){ G.qrev=0; P.hp=Math.round(P.maxHp*.3); P.inv=2; ring(P.x,P.y,10,110,'#ff9ad0',.6,7); burst(P.x,P.y,['#ff9ad0','#bff8ff','#fff'],30,300); num(P.x,P.y-36,0,{s:'Lebenstropfen!',col:'#ff9ad0',size:22}); sfx('levelup',{vol:.6,rate:.8}); vibe(80); }
  if(P.hp<=0){ P.hp=0; die(); }
  return true;
}
function die(){ if(G.boss&&!G.boss.dead&&G.boss.hp<G.boss.maxHp*.3) bossSay(G.boss,'n',.3);
  P.dead=true; G.phase='dying'; G.pt=0; timeScale=.25; sfx('over',{vol:.8,rate:.8}); tone(300,.9,'triangle',.08,80);
  burst(P.x,P.y,['#ffd65c','#62d26f','#fff'],30,380,{k:'chunk'}); shake(.8);
}
function discLen(x,y,a,D){ const c=Math.cos(a), s=Math.sin(a); for(let l=8;l<=D;l+=8) if(shotSolid(x+c*l,y+s*l)) return Math.max(0,l-12); return D; }
function disc(x,y,a,D,dmg,o){ o=o||{}; const L=discLen(x,y,a,D), T=.32+L/260; G.bl.push({src:curE&&curE.type,x,y,vx:Math.cos(a)*60,vy:Math.sin(a)*60,dmg,r:o.r||9,life:99,disc:true,sx:x,sy:y,ca:Math.cos(a),sa:Math.sin(a),L,T,tt:0,ret:o.ret||0,spl:o.spl||0,big:!!o.big,spin:rand(0,6)}); }
function discStep(b,dt){ b.tt+=dt; const T=b.T, L=b.L; let s, v;
  if(b.tt<T){ const q=1-b.tt/T; s=L*(1-q*q); v=q; }
  else if(b.ret&&b.tt<T+.3){ s=L; v=0; }
  else if(b.ret&&b.tt<2*T+.3){ const q=(b.tt-T-.3)/T; s=L*(1-q*q); v=q; }
  else { burst(b.x,b.y,['#8ff4ff','#e2b2ff','#fff'],b.big?8:5,150,{size:b.big?.9:.7}); if(b.spl) ringBullets(b.x,b.y,b.spl,115,b.dmg*.7,rand(0,1)); tone(1500+Math.random()*400,.05,'triangle',.02,2400); return true; }
  b.spin+=dt*(4+18*v); b.x=b.sx+b.ca*s; b.y=b.sy+b.sa*s; return false; }
function beamLen(x,y,a,max){ const c=Math.cos(a), s=Math.sin(a); for(let l=12;l<max;l+=8) if(shotSolid(x+c*l,y+s*l)) return l; return max; }
function beam(o,a,q){ G.bm.push({o,x:o.x,y:o.y-(q.oy||0),oy:q.oy||0,a,w:q.w||14,warn:q.warn||0,dur:q.dur||.5,rot:q.rot||0,dmg:q.dmg,t:0,len:beamLen(o.x,o.y-(q.oy||0),a,900)}); }
function updBeams(dt){ if(!G.bm||!G.bm.length) return;
  for(let i=G.bm.length-1;i>=0;i--){ const b=G.bm[i], was=b.t; b.t+=dt;
    if(b.o){ if(b.o.dead){ G.bm.splice(i,1); continue; } b.x=b.o.x; b.y=b.o.y-b.oy; }
    const on=b.t>=b.warn; if(on){ if(was<b.warn){ tone(980,.2,'sawtooth',.025,1500); noise(.15,.05,2500,'highpass'); } b.a+=b.rot*dt; }
    b.len=beamLen(b.x,b.y,b.a,900);
    if(b.t>b.warn+b.dur){ G.bm.splice(i,1); continue; }
    if(!on) continue;
    if(G.phase==='fight'&&!P.dead){ const c=Math.cos(b.a), s=Math.sin(b.a), px=P.x-b.x, py=P.y-b.y, q=clamp(px*c+py*s,0,b.len); if(Math.hypot(px-c*q,py-s*q)<b.w*.5+P.hr*.55){ HSRC=b.o&&b.o.type; hurt(b.dmg,true); } }
    if(Math.random()<dt*24){ const q=rand(20,b.len); part({x:b.x+Math.cos(b.a)*q,y:b.y+Math.sin(b.a)*q,vx:rand(-20,20),vy:rand(-40,-10),r:rand(1.5,3),col:pick(['#fff6c0','#ffd86a']),life:.4,drag:1}); }
    if(b.len<880&&Math.random()<dt*18) part({x:b.x+Math.cos(b.a)*b.len,y:b.y+Math.sin(b.a)*b.len,vx:rand(-60,60),vy:rand(-90,-20),r:rand(2,3.5),col:pick(['#ffe066','#fff']),life:.3,drag:2}); } }
function trail(e,n){ const L=e.tr||(e.tr=[]); const l=L[L.length-1]; if(!l){ L.push({x:e.x,y:e.y}); return; } const d=Math.hypot(e.x-l.x,e.y-l.y); if(d<2) return; const k=Math.min(40,Math.floor(d/2)); for(let i=1;i<=k;i++) L.push({x:lerp(l.x,e.x,i/k),y:lerp(l.y,e.y,i/k)}); if(L.length>n) L.splice(0,L.length-n); }
/* Todesanalyse (v1.8): Quelle jedes Treffers merken */
var curE=null, HSRC=null;
const ENN={blob:'Schleimer',shooter:'Schütze',charger:'Stürmer',jumper:'Springer',mortar:'Werfer',elite:'Elite',whirl:'Wirbler',scarab:'Skarabäus',wraith:'Geist',golem:'Golem',shard:'Splitter',colossus:'Koloss',snail:'Schnecke',bat:'Fledermaus',guard:'Wächter',brute:'Brecher',spark:'Funke',pylon:'Pylon',slinger:'Schleuderer',geode:'Druse',mite:'Splitterling',idol:'Sonnenauge',priest:'Priester',serpent:'Jadeschlange',wolf:'Schattenwolf',wisp:'Irrlicht',xbow:'Armbrustschütze',garg:'Wasserspeier',gbeetle:'Goldkäfer',trap:'Fallen',saw:'Sägeblätter',sapper:'Sprengmeister',mole:'Stollenwühler',vine:'Würgeranke',hound:'Dornenhetzer',keg:'Sprengfässer',cart:'Loren',rock:'Felsbrocken',fw:'Dornenwand',tome:'Fliegendes Buch',inkling:'Tintling',scribe:'Runenschreiber',harpy:'Harpyie',jelly:'Wolkenqualle',drake:'Drachling',tornado:'Wirbelsturm'};
function srcName(k){ if(ENN[k]) return ENN[k]; const c=CHAPTERS.find(q=>q.boss===k)||null; if(c) return c.bossN; const m=CHAPTERS.find(q=>q.mid===k); if(m) return m.midN; return 'Gegner'; }
// Ab K15 (Kapitel-Werte lead/bs): Jeder zweite normale Gegner zielt vorausschauend dorthin, wo der Held hinläuft (Fächer werden mitgedreht),
// Gegnerkugeln fliegen schneller. Grund: K13 mit 100 % Leben – wer nur auf die aktuelle Position zielt, verfehlt jeden, der ständig läuft.
const adiff=(a,b)=>((a-b+Math.PI*3)%TAU)-Math.PI;
function leadA(x,y,a,spd){ const ch=chap(), e=curE; if(!ch.lead||!e||e.boss||e.mid||!e.ld||G.mode==='rush') return a; const d0=Math.atan2(P.y-y,P.x-x); if(Math.abs(adiff(a,d0))>.7) return a;
  const tt=Math.min(1.1,Math.hypot(P.x-x,P.y-y)/spd), lx=clamp(P.x+(P.vx||0)*tt*e.ld,20,RW-20), ly=clamp(P.y+(P.vy||0)*tt*e.ld,20,RH-20); return a+adiff(Math.atan2(ly-y,lx-x),d0); }
function bullet(x,y,a,spd,dmg,r,bn){ const ch=chap(); if(ch.lead&&curE&&!curE.boss){ a=leadA(x,y,a,spd); spd*=ch.bs||1; } G.bl.push({src:curE&&curE.type,x,y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,dmg,r:r||7,life:6,bn:(bn||0)+(mirOn()?1:0)}); }
function ringBullets(x,y,n,spd,dmg,off){ for(let i=0;i<n;i++) bullet(x,y,(off||0)+i*TAU/n,spd,dmg); }
function explode(m){
  if(m.safe) return;
  if(m.spore&&C.spore) sporeCloud(m.x,m.y,m.spore,3.4,m.src);
  if(m.rot&&C.root) rotPool(m.x,m.y,m.rot,.25,3.5,'rot');
  if(m.ring){ const ce=curE; curE=m.src?{type:m.src}:null; ringBullets(m.x,m.y,m.ring,105,m.dmg*.7,rand(0,1)); curE=ce; }
  if(Math.hypot(P.x-m.x,P.y-m.y)<m.r+P.hr*.4){ HSRC=m.src; hurt(m.dmg,true); }
  if(m.sun){ burst(m.x,m.y,['#ffd86a','#fff6c0','#fff'],10,260,{size:1.2}); ring(m.x,m.y,m.r*.3,m.r*1.15,'#fff1b0',.35,6); part({x:m.x,y:m.y-4,vx:0,vy:-40,r:16,R:1.8,col:'rgba(255,240,190,.8)',life:.45,k:'smoke',drag:2}); sfx('boom',{vol:.35,rate:1.4,min:.08}); shake(.1,.3); return; }
  if(m.sword){ burst(m.x,m.y,['#c8ccd8','#fff','#8a8e9c'],10,240,{size:1.1}); ring(m.x,m.y,m.r*.3,m.r*1.1,'#e8ecf4',.3,5); G.cs.push({x:m.x,y:m.y,t:0,life:.7,s:1,sw:1}); sfx('shatter',{vol:.3,rate:1.4,min:.06}); shake(.1,.3); return; }
  if(m.rune){ burst(m.x,m.y,['#c89cff','#f0e0ff','#fff'],10,240,{size:1.1}); ring(m.x,m.y,m.r*.3,m.r*1.15,'#e0c8ff',.3,6); sfx('shatter',{vol:.25,rate:1.7,min:.06}); shake(.08,.3); return; }
  if(m.ink){ burst(m.x,m.y,['#2a2f5a','#6a70c0','#141428'],14,240,{size:1.2}); ring(m.x,m.y,m.r*.3,m.r*1.1,'#6a70c0',.3,6); sfx('boom',{vol:.25,rate:1.6,min:.06}); return; }
  if(m.hail&&m.lt){ burst(m.x,m.y,['#ffffff','#cfe8ff'],3,200,{size:1}); sfx('shatter',{vol:.25,rate:1.3,min:.08}); shake(.06,.3); return; }
  if(m.hail){ burst(m.x,m.y,['#ffffff','#cfe8ff','#9fd0f0'],12,260,{size:1.1}); ring(m.x,m.y,m.r*.3,m.r*1.1,'#e8f4ff',.3,6); sfx('shatter',{vol:.3,rate:1.3,min:.06}); shake(.1,.3); return; }
  if(m.cry){ G.cs.push({x:m.x,y:m.y,t:0,life:.6,s:m.r/34}); burst(m.x,m.y,['#e2b2ff','#8ff4ff','#fff'],8,240,{size:1.1}); ring(m.x,m.y,m.r*.3,m.r*1.1,'#e8d0ff',.3,5); return; }
  if(m.bolt){ const pts=[]; let x=m.x+rand(-30,30); for(let k=0;k<=7;k++){ const y=m.y-260+k*260/7; pts.push([k===7?m.x:x,y]); x+=rand(-16,16)+(m.x-x)*.25; } G.zz=G.zz||[]; G.zz.push({pts,t:0}); G.flashT=Math.max(G.flashT||0,.08); noise(.18,.12,1800,'highpass');
    if(m.env) for(const o of G.en){ if(!o.dead&&!o.boss&&targetable(o)&&Math.hypot(o.x-m.x,o.y-m.y)<m.r+o.r) damage(o,m.dmg*2,{dx:o.x-m.x,dy:o.y-m.y,kb:120}); } }
  burst(m.x,m.y,m.poison?['#8fe07a','#3d5a4a','#d8ffe8']:m.bolt||C.storm?['#fff6a0','#fff','#9fb4ff']:C.crystal?['#e2b2ff','#8ff4ff','#fff']:C.frost?['#bfe8ff','#fff','#8fc8ef']:['#ffb13b','#ff6a2b','#ffe066'],9,280,{size:1.3});
  ring(m.x,m.y,m.r*.3,m.r*1.15,'#fff4d0',.3,6);
  part({x:m.x,y:m.y-4,vx:0,vy:-30,r:14,R:1.7,col:'#e9e2d6',life:.5,k:'smoke',drag:2});
  sfx('boom',{vol:.45,rate:1.2,min:.08}); if(G.time-(G.lastNoise||0)>.12){ G.lastNoise=G.time; noise(.25,.12,400,'lowpass'); } shake(.1,.3);
}

