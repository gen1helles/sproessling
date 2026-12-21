'use strict';
// Gegnerwerte ED, Gegnercodes CH, Run-Zustand G/P, newRun, Flüche/Segen, recalc, Glücksrad-Ante
/* ---------- Spielzustand ---------- */
const ED={
 blob:{hp:110,r:15,spd:126,dmg:12,gems:2,col:'#b07cf5'},
 shooter:{hp:90,r:15,spd:48,dmg:10,gems:2,col:'#ff6262'},
 charger:{hp:150,r:16,spd:52,dmg:16,gems:3,col:'#5a7bea'},
 jumper:{hp:130,r:15,spd:0,dmg:14,gems:3,col:'#ffa53a'},
 mortar:{hp:120,r:16,spd:0,dmg:15,gems:3,col:'#ff7fc4'},
 elite:{hp:950,r:24,spd:52,dmg:20,gems:14,col:'#3d56c8',heavy:true},
 rival:{hp:2600,r:16,spd:100,dmg:14,gems:22,col:'#4a3a5e'},
 boss:{hp:15000,r:38,spd:55,dmg:22,gems:40,col:'#a87447',heavy:true,boss:true},
 whirl:{hp:140,r:15,spd:72,dmg:12,gems:3,col:'#d8b57a'},
 scarab:{hp:2800,r:30,spd:62,dmg:24,gems:20,col:'#e0b040',heavy:true},
 boss2:{hp:28000,r:40,spd:60,dmg:26,gems:60,col:'#d9a25b',heavy:true,boss:true},
 wraith:{hp:130,r:14,spd:0,dmg:13,gems:3,col:'#a9dcff'},
 golem:{hp:300,r:21,spd:40,dmg:18,gems:4,col:'#8fb3d9',heavy:true},
 shard:{hp:60,r:10,spd:135,dmg:10,gems:1,col:'#c4ecff'},
 colossus:{hp:2600,r:34,spd:38,dmg:28,gems:26,col:'#7fa6cf',heavy:true},
 snail:{hp:260,r:17,spd:42,dmg:16,gems:3,col:'#c0503a'},
 bat:{hp:110,r:13,spd:150,dmg:14,gems:3,col:'#6a3a5a'},
 guard:{hp:340,r:18,spd:40,dmg:18,gems:4,col:'#3a3048',heavy:true},
 brute:{hp:2400,r:34,spd:40,dmg:30,gems:30,col:'#5a4440',heavy:true},
 boss4:{hp:64000,r:40,spd:60,dmg:34,gems:100,col:'#3a2a2a',heavy:true,boss:true},
 gbeetle:{hp:180,r:13,spd:150,dmg:0,gems:14,col:'#ffd23f'},
 spark:{hp:100,r:12,spd:110,dmg:15,gems:3,col:'#ffe66a'},
 pylon:{hp:260,r:17,spd:0,dmg:16,gems:4,col:'#6a6ad0',heavy:true},
 boss6:{hp:95000,r:44,spd:62,dmg:44,gems:140,col:'#4a6a3a',heavy:true,boss:true},
 boss5:{hp:80000,r:40,spd:70,dmg:38,gems:120,col:'#3a3866',heavy:true,boss:true},
 boss3:{hp:42000,r:36,spd:70,dmg:30,gems:80,col:'#4f63b0',heavy:true,boss:true},
 slinger:{hp:150,r:15,spd:62,dmg:15,gems:3,col:'#6f5aa8'},
 geode:{hp:300,r:19,spd:30,dmg:16,gems:4,col:'#6d6a82',heavy:true},
 mite:{hp:85,r:12,spd:118,dmg:13,gems:2,col:'#d58cff'},
 warden:{hp:3100,r:34,spd:46,dmg:30,gems:30,col:'#5d6f80',heavy:true},
 boss7:{hp:115000,r:42,spd:64,dmg:46,gems:150,col:'#7a5ad0',heavy:true,boss:true},
 idol:{hp:300,r:18,spd:0,dmg:17,gems:4,col:'#cdbd8e',heavy:true},
 priest:{hp:170,r:15,spd:58,dmg:14,gems:3,col:'#e0b04a'},
 serpent:{hp:130,r:13,spd:100,dmg:15,gems:2,col:'#3fa36a'},
 naga:{hp:2800,r:30,spd:82,dmg:32,gems:32,col:'#3f9a6a',heavy:true},
 boss8:{hp:126000,r:44,spd:60,dmg:46,gems:160,col:'#e8b84a',heavy:true,boss:true},
 wolf:{hp:140,r:14,spd:118,dmg:16,gems:3,col:'#4f4a70'},
 wisp:{hp:115,r:12,spd:0,dmg:15,gems:3,col:'#9fe8ff'},
 mwolf:{hp:4000,r:30,spd:95,dmg:34,gems:34,col:'#565a86',heavy:true},
 boss9:{hp:165000,r:46,spd:70,dmg:50,gems:170,col:'#6a5878',heavy:true,boss:true},
 xbow:{hp:150,r:14,spd:70,dmg:20,gems:3,col:'#5a4a6a'},
 garg:{hp:290,r:16,spd:130,dmg:16,gems:4,col:'#8a8c9a'},
 bknight:{hp:4500,r:32,spd:85,dmg:38,gems:36,col:'#2e3040',heavy:true},
 boss10:{hp:175000,r:46,spd:70,dmg:54,gems:185,col:'#bfe4ef',heavy:true,boss:true},
 tome:{hp:150,r:14,spd:90,dmg:15,gems:3,col:'#7a3a5a'},
 inkling:{hp:180,r:15,spd:100,dmg:16,gems:3,col:'#2a2f5a'},
 scribe:{hp:160,r:15,spd:60,dmg:17,gems:3,col:'#5a4aa0'},
 foliant:{hp:4000,r:34,spd:55,dmg:34,gems:34,col:'#7a3436',heavy:true},
 boss13:{hp:285000,r:46,spd:66,dmg:32,gems:195,col:'#6a4ac0',heavy:true,boss:true},
 harpy:{hp:150,r:14,spd:125,dmg:17,gems:3,col:'#b88a5a'},
 jelly:{hp:240,r:17,spd:40,dmg:15,gems:4,col:'#eef4ff'},
 drake:{hp:170,r:15,spd:85,dmg:16,gems:3,col:'#3f9aa6'},
 griffin:{hp:3900,r:34,spd:95,dmg:36,gems:36,col:'#d2a456',heavy:true},
 boss14:{hp:300000,r:50,spd:72,dmg:31,gems:205,col:'#8ab8e8',heavy:true,boss:true}
};
const CH={c:'blob',s:'shooter',h:'charger',j:'jumper',m:'mortar',E:'elite',w:'whirl',g:'wraith',k:'golem',n:'snail',b:'bat',q:'guard',z:'spark',t:'pylon',l:'slinger',d:'geode',x:'mite',y:'idol',p:'priest',r:'serpent',f:'wolf',i:'wisp',a:'xbow',e:'garg',T:'tome',I:'inkling',M:'scribe',H:'harpy',Q:'jelly',D:'drake',G:'scarab',B:'boss'};
let state='menu', G=null, eid=0;
const P={};
let hitstop=0, hsCd=0, hsTot=0, trauma=0, shx=0, shy=0, timeScale=1;

function twBonus(ci){ if(chBest(ci).wins||((META.hard||{})[ci])) return 0; const f=((META.tw||{})[ci])||0; return f>=3?Math.min(.16,.04*(f-2)):0; }
function newRun(ci,mode){
  rvTick();
  CH_I=ci||0; delete hudC.chT; C=chap().pal; const fair=!!(mode==='week'&&chalNext&&chalFair(chalNext)); FAIR=fair; if(fair){ const real=META; META=Object.assign({},real,FAIRM); try{ MS=metaStats(); } finally{ META=real; } } else { const gl=(!mode&&chBest(ci||0).wins&&(META.glut||{})[ci||0])||[]; TLF=[1,.75,.5,.25][glutLvIn(gl,'rust')]; try{ MS=metaStats(); } finally{ TLF=1; } } resetSkills(); for(const k of MS.start) S[k]=Math.max(S[k],1); eid=0;
  G={room:0,time:0,run:0,kills:0,gems:0,phase:'pre',pt:0,en:[],ar:[],bl:[],mk:[],ln:[],st:[],gm:[],fx:[],tx:[],bo:[],sched:[],spawns:[],orbA:0,doorT:0,banner:null,trans:null,hurtFx:0,gemCombo:0,gemLast:0,boss:null,chests:[],cfly:[],rerolls:fair?FAIRM.tal.reroll:tl('reroll'),fair,tot:0,pact:false,tw:twBonus(ci||0),mn:{},pb:{},pk:[],char:fair?'sprout':META.char||'sprout',hard:!!((META.hard||{})[ci||0]&&chBest(ci||0).wins),wpn:fair?'bow':eqWpn()};
  G.glut=(!mode&&chBest(CH_I).wins&&(META.glut||{})[CH_I])?(META.glut[CH_I]||[]).slice():[];
  if(mode){ G.mode=mode; G.hard=false; G.glut=[]; G.tw=0; G.beat=beatenCh(); G.mlen=mode==='rush'?G.beat.length:mode==='week'?12:999; if(mode==='rush'){ G.xp0=4; G.rerolls+=1; } if(mode==='week'){ G.chal=chalNext; chalNext=null; G.wid=G.chal?100000+chalNum(G.chal):weekId(); G.wk=weekPlan(G.wid); G.wr=G.wk.rule.k; if(G.wr==='head') G.xp0=2; } if(mode==='wild') wildInit(); }
  // Dämon (v1.9): höchstens einmal pro Run. In Kapiteln nur in etwa jedem 2.–3. Run – spätestens nach 2 Runs ohne ihn kommt er sicher
  G.ghost=(G.mode==='week'&&G.chal&&ghostNext)?ghostNext:null; ghostNext=null; G.spl=[];
  G.riv=null; G.rivR=-1; if(!G.mode&&beatenCh().length){ const rm=META.rivMiss||0; if(rm>=3||Math.random()<.3){ G.rivR=3+((Math.random()*Math.max(1,NR()-6))|0); META.rivMiss=0; } else META.rivMiss=rm+1; }
  G.pactN=0; if(!G.mode){ const pm=META.pactMiss||0; G.pactOk=pm>=2||Math.random()<.35; META.pactMiss=pm+1; saveMeta(); } else G.pactOk=G.mode!=='wild';
  resetPlayer(); loadRoom(0,true); timeScale=1; trauma=0; G.pet=!G.fair&&META.pet&&(META.pets||{})[META.pet]?petInit({id:META.pet,x:P.x-24,y:P.y-20,cd:1.5,blk:0,mul:petMul(),fa:0}):null;
  showHud(true); if(G.mode==='wild'){ show(null); state='play'; spawnRoom(); } else openPick(true);
}
function resetPlayer(){
  Object.assign(P,{rushT:0,campHp:0,x:RW/2,y:RH-T*1.6,vx:0,vy:0,r:13,hr:9,inv:0,aim:-Math.PI/2,look:-Math.PI/2,charge:1,recoil:0,sq:0,dead:false,moving:false,walkT:0,maxHp:100});
  G.asp=FAIR||!G.wpn?null:aspFor(G.wpn); G.qrev=0; G.qsb=G.qsb||0; recalc(); P.hp=P.maxHp; if(FAIR){ const real=META; META=Object.assign({},real,FAIRM); try{ P.gear=gearLook(); } finally{ META=real; } } else P.gear=gearLook();
}
// Verfluchte Geschenke (v1.9, Vorbild Hades-Chaos: Fluch für wenige Räume, danach dauerhafter Segen für den Run).
// Spieler-Rückmeldung: Flüche in Bosskämpfe hinein fühlen sich schlecht an → Angebot nur, wenn die nächsten 3 Räume keinen Boss/Zwischenboss haben.
const CURSES=[{k:'frail',n:'Zerbrechlich',d:'du nimmst 40 % mehr Schaden'},{k:'slow',n:'Bleifüße',d:'du bist 25 % langsamer'},{k:'weak',n:'Kraftlos',d:'30 % weniger Angriff'},{k:'swift',n:'Hetzjagd',d:'Gegner sind 30 % schneller'},{k:'dry',n:'Dürre',d:'keine Heilung'}];
const BLESS=[{k:'atk',n:'Urkraft',d:'+30 % Angriff',ic:'atk',cat:'s'},{k:'hp',n:'Eichenherz',d:'+35 % max. Leben',ic:'hp',cat:'d'},{k:'as',n:'Wirbelwind',d:'+25 % Angriffstempo',ic:'speed',cat:'s'},{k:'crit',n:'Adlerauge',d:'+12 % Krit-Chance, +40 % Krit-Schaden',ic:'crit',cat:'s'},{k:'feet',n:'Federleicht',d:'+15 % Lauftempo, 8 % Ausweichen',ic:'move',cat:'d'}];
const CURSE_N=3;
const curseOn=k=>!!(G&&G.curse&&G.curse.k===k);
function qsOk(){ if(G.mode||G.fair||G.curse||G.npc||G.cg||G.camp||G.exp||chap().rooms[0].exp||G.flee||typeof wbOpen!=='function'||!wbOpen()) return false; const lv=wbLv('spring'); if(!lv) return false; const N=NR(); if(G.room<1||G.room>=N-3) return false; return (G.qsN||0)<(lv>=3?3:2); }
function cgOk(){ const ch=chap(); if(G.mode||G.curse||G.npc||G.camp||G.exp||ch.rooms[0].exp||G.flee) return false; const N=NR(); if(G.room<2||G.room+CURSE_N>=N-1) return false; if((G.cgN||0)>=(N>=25?2:1)) return false;
  const mc=Object.keys(CH).find(c=>CH[c]===ch.mid); for(let i=G.room+1;i<=G.room+CURSE_N;i++){ if(ch.midI===i) return false; const d=ch.rooms[i]; const rows=d&&(Array.isArray(d)?d:d.rows); if(mc&&rows&&rows.join('').includes(mc)) return false; } return true; }
function breakCurse(){ const c=G.curse; if(!c) return; G.curse=null; G.cbl=G.cbl||{}; G.cbl[c.bl]=(G.cbl[c.bl]||0)+1; const b=BLESS.find(x=>x.k===c.bl); const mh=P.maxHp; recalc(); if(P.maxHp>mh) heal(P.maxHp-mh,true); (G.pk=G.pk||[]).push('Segen: '+b.n);
  banner('Fluch gebrochen!',b.n+': '+b.d); ring(P.x,P.y,10,120,'#ffe27a',.5,8); burst(P.x,P.y,['#ffe27a','#fff','#b06cff'],30,320); sfx('bell',{vol:.7,rate:1.3}); vibe([20,30,40]); }
function recalc(){ const mn=(G&&G.mn)||{};
  const pb=(G&&G.pb)||{}, cm=charMul(), tw=(G&&G.tw)||0; P.atk=(1+tw)*cm.atk*45*(1+.1*S.atk+MS.atk)*(1+.05*(mn.atk||0))*(1+.3*(pb.atk||0)); P.interval=.6/(1+.1*S.speed+MS.as+.04*(mn.as||0))/WP().sp/(1+.25*(pb.as||0)); P.critC=.08+.08*S.crit+MS.crit+.02*(mn.crit||0)+.15*(pb.crit||0); P.critM=1.8+.3*S.crit+MS.critDmg+.5*(pb.crit||0); P.maxHp=100+25*S.hp+MS.hp+(P.campHp||0)+15*(mn.hp||0)+((G&&G.wpn)==='blades'?20:0)+cm.hp; P.maxHp=Math.round(P.maxHp*(1+tw)*(1+(MS.hpP||0))*(G&&G.wr==='glass'&&G.mode==='week'?.6:1)); if(G&&G.wr==='glass'&&G.mode==='week') P.atk*=1.5; P.speed=168*(1+.12*S.move+MS.move+.05*(mn.move||0))*(curChar()==='wanderer'?1.05:curChar()==='golem'?.94:1); P.cdodge=(curChar()==='wanderer'?(6+.3*(chLv('wanderer')-1))/100:0)+(S.h_veil?.08:0);
  { const cb=(G&&G.cbl)||{}; if(cb.atk) P.atk*=1+.3*cb.atk; if(cb.hp) P.maxHp=Math.round(P.maxHp*(1+.35*cb.hp)); if(cb.as) P.interval/=1+.25*cb.as; if(cb.crit){ P.critC+=.12*cb.crit; P.critM+=.4*cb.crit; } if(cb.feet){ P.speed*=1+.15*cb.feet; P.cdodge+=.08*cb.feet; }
    if(curseOn('weak')) P.atk*=.7; if(curseOn('slow')) P.speed*=.75; }
  if(G&&G.asp) aspApply(G.asp); if(G&&G.qsb) P.atk*=1+.08*G.qsb; if(G&&G.wild) wildRecalc();
}
// Vorraum vor dem Endboss: ruhiger Gang, Halle, Tor (nur Kapitel)
const ANTE=["###.....###","##.......##","##.......##","##.......##","##.......##","##.......##","###.....###","####...####","####...####","####...####","####...####","####...####","####...####","####...####","####...####","####...####","####...####"];
const ANTE_F=[[3,8],[7,8],[3,11],[7,11],[3,14],[7,14],[1,1.6],[9,1.6],[1,4.6],[9,4.6]];
const ANTE_C=['#9cff6a','#ffb13b','#8fe4ff','#ff6a2b','#c39cff','#9affc8','#e2b2ff','#ffd86a','#b9a8ff','#ff9a5a','#c89cff','#e8f4ff'];
