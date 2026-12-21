'use strict';
// Wildnis (Prototyp v1.18): Karten, Dungeon-Räume, Beute mit Eigenschaften, eigener Spielstand (spr_wild).
// Läuft als Modus G.mode='wild' über die normale Kampf-Engine. Freischalten mit Code WILDNIS (Einstellungen).

/* ---------- Paletten ---------- */
const PAL_WILD={floor1:'#a9c066',floor2:'#a1b85e',tuft:'#7f9a44',wtop:'#7f9c48',wface:'#5c4a2c',wface2:'#463820',wlight:'#9fbc5c',water:'#4aa6bd',water2:'#327f98',rock:'#c7bda8',rock2:'#8e846f',bg:'#33351f',bush:'#b0602e',ripple:'rgba(255,255,255,.6)',desert:false};
const PAL_GRUFT={floor1:'#5c5048',floor2:'#564a42',tuft:'#6f7c4c',wtop:'#55653c',wface:'#33301f',wface2:'#25231a',wlight:'#76875a',water:'#3b5c4c',water2:'#2a4438',rock:'#8c8272',rock2:'#5c5446',bg:'#15120f',bush:'#3c4c2c',ripple:'rgba(200,255,220,.4)',desert:false};

/* ---------- Gebiet „Wildwald“ (23 × 40) ----------
   1–5, 7 Lager-Plätze (zufällig: 3 Lager + 1 Elite-Gruppe), 6 Quelle, 9 Geheimverstecke (eins davon zufällig), Eingang oben Mitte. */
const WMAP=[
"##########...##########",
"#...#...............#.#",
"#.9.#..o.........o..#9#",
"#...#.....##.##.....#.#",
"##.##.....#...#.....#.#",
"o...o..4..........5...#",
"......................o",
"..###.............###..",
"..###.....ooo.....###..",
"...........o...........",
"....~~...........~~....",
"...~~~~.........~~~~...",
"....~~.....7.....~~....",
".......................",
"##..........o.........#",
"##....###.......###...#",
"#.....###.......###....",
".......................",
"...1.........3......2..",
".......o...........o...",
"..o.......###.........o",
"..........###..........",
".......................",
"~~~~~...~~~~~~~...~~~~~",
"~~~~~...~~~~~~~...~~~~~",
".......................",
"....o.............o....",
"..##.......o.......##..",
"..##...............##..",
".......................",
"o......6...............",
"...........o........###",
"..ooo...............#.9",
"....................#..",
"##.......o.o........#.#",
"#....................o.",
".......................",
"o.....................o",
"###.................###",
"#####.............#####"];
function wMarks(ch){ const L=[]; WMAP.forEach((r,y)=>{ for(let x=0;x<r.length;x++) if(r[x]===ch) L.push({x:x*T+T/2,y:y*T+T/2}); }); return L; }

/* ---------- Wurzelgruft: Räume (11 × 17), 1 = leicht, 2 = Fernkampf, 3 = schwer ---------- */
const WROOMS=[
 ["","..2.....2..","","..#..3..#..","..#.....#..","",".1..o.o..1.","","....1.1....","","..o.....o.."],
 ["","....2.2....",".~~.....~~.",".~~..3..~~.","","1.........1","...~~.~~...","...~~.~~...",".....1.....","",".o.......o."],
 ["",".2.......2.","",".o..o.o..o.","","..3.....3..","",".o..o.o..o.","","...1...1..."],
 ["",".....2.....","","....###....","..1.###.1..","....###....","","3.........3","","...o...o...","","....1.1...."],
 ["","..2..2..2..","","###.....###","###..3..###","","...1...1...","","..~~...~~..","..~~...~~..","","....o.o...."],
 ["","...2...2...","","..ooo.ooo..","..o.....o..","..o..3..o..","..o.....o..","..ooo.ooo..","",".1.......1."],
 ["","1...2.2...1","","~~~~...~~~~","~~~~...~~~~","","..3.....3..","",".#.......#.",".#..1.1..#."],
 ["",".2.......2.","...1.1.1...","",".#.......#.",".#...3...#.",".#.......#.","","..o.....o..","","...1...1..."]];
const WBOSSR=["","","",".o.......o.","","","","","..~.....~..","","",".o.......o."];
const WPOOL={1:['blob','bat','wolf','spark'],2:['shooter','mortar','slinger','xbow'],3:['charger','golem','guard','snail','jumper','whirl']};
const WDRULES=[{k:'swarm',n:'Schwarm',d:'mehr, aber schwächere Gegner'},{k:'elite',n:'Elitenest',d:'in jedem Raum lauert ein Panzerkäfer'},{k:'tough',n:'Wildwuchs',d:'zähere Gegner, mehr Beute'}];
const WSKIN={blob:{col:'#7cb45a',skin:'leaf'},shooter:{col:'#d9a441',skin:'eye'},charger:{col:'#6a5a3a',skin:'boar'},mortar:{col:'#c9803f',skin:'urn'},jumper:{col:'#4fae6a'},golem:{col:'#b9a77a'},bat:{col:'#5a4a3a'},guard:{col:'#4a3a2a'},elite:{col:'#7a3a1e'},snail:{col:'#8a6a3a'},spark:{col:'#ffd27a'}};
const WSKIN2={blob:{col:'#7fb08a',skin:'bog'},shooter:{col:'#4f8a6a',skin:'glow'},charger:{col:'#3a6a5a',skin:'croc'},mortar:{col:'#6a9a5a'},jumper:{col:'#8ab04a'},golem:{col:'#7a9a8a'},bat:{col:'#3a5a4a'},guard:{col:'#2a3a2e'},elite:{col:'#2e4a3a'},snail:{col:'#6a7a4a'},spark:{col:'#c8ff9a'}};
function wPrep(rows,mir){ const ty={}; for(const k of [1,2,3]) ty[k]=pick(WPOOL[k]); const code=t=>Object.keys(CH).find(c=>CH[c]===t);
  return {rows:rows.map(r=>{ let s=(r||'').padEnd(11,'.'); if(mir) s=s.split('').reverse().join(''); return s.replace(/[123]/g,d=>code(ty[d])); })}; }

/* ---------- Beute ---------- */
// Seltenheit (Index in RAR): 0 Gewöhnlich (0 Eigenschaften), 2 Selten (1), 3 Episch (2), 4 Legendär (3, starke Werte).
const WRAR=[0,2,3,4], WRN={0:0,2:1,3:2,4:3};
const WSLOT={w:'Waffe',a:'Amulett',r:'Ring'};
const WWN={bow:'Wildholzbogen',sickle:'Dornsichel',staff:'Moorstab',blades:'Rindenklingen'}, WWK={bow:'long',sickle:'moon',staff:'oak',blades:'twin'};
// Eigenschaften: an Dinge gebunden, die es in jedem Ausflug gibt (Stehen, Laufen, Kill, Treffer, Krit, Leben, Elite/Boss).
const AFX={
 still:{n:'Standfest',lo:20,hi:40,d:v=>'Nach 1 s Stillstehen +'+v+' % Schaden'},
 run:{n:'Wanderschuss',lo:35,hi:60,d:v=>'Schießt auch im Laufen ('+v+' % Tempo)'},
 hunt:{n:'Jagdfieber',lo:6,hi:12,d:v=>'Jeder Kill: +'+v+' % Angriffstempo für 3 s (bis 3×)'},
 leech:{n:'Blutdurst',lo:15,hi:30,f:10,d:v=>'Kills heilen '+fmt1(v)+' % Leben'},
 exec:{n:'Henker',lo:30,hi:60,d:v=>'+'+v+' % Schaden gegen Gegner unter 35 % Leben'},
 giant:{n:'Riesentöter',lo:15,hi:30,d:v=>'+'+v+' % Schaden gegen Elite und Bosse'},
 fury:{n:'Letzte Kraft',lo:20,hi:40,d:v=>'Unter 40 % Leben: +'+v+' % Schaden und Tempo'},
 chain:{n:'Kettenblitz',lo:12,hi:25,d:v=>v+' % Chance: Treffer springt als Blitz weiter'},
 burn:{n:'Glutspitzen',lo:12,hi:24,d:v=>'Treffer entzünden ('+v+' % Angriff pro s)'},
 frost:{n:'Frostbiss',lo:10,hi:20,f:10,d:v=>'Krits verlangsamen '+fmt1(v)+' s lang'},
 ward:{n:'Rindenschild',lo:8,hi:14,inv:true,d:v=>'Alle '+v+' s blockt ein Schild einen Treffer'},
 first:{n:'Erstschlag',lo:40,hi:80,d:v=>'+'+v+' % Schaden gegen unverletzte Gegner'},
 luck:{n:'Spürnase',lo:25,hi:50,d:v=>'+'+v+' % Beutechance'}};
const fmt1=v=>(v/10).toFixed(1).replace('.',',');
const afxVal=(k,v)=>AFX[k].f?v/AFX[k].f:v;
function wRoll(k,legend){ const a=AFX[k]; let q=legend?rand(.6,1):Math.random(); if(a.inv) q=1-q; return Math.round(a.lo+(a.hi-a.lo)*q); }
function wRar(boost){ const r=Math.random()/(1+boost); return r<.04?4:r<.18?3:r<.5?2:0; }
function wItem(lv,o){ o=o||{}; const slot=o.slot||pick(['w','w','a','r']), r=o.r!=null?o.r:wRar(o.boost||0), ri=WRN[r];
  const it={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),slot,r,lv,af:[]};
  const q=rand(.85,1.15);
  if(slot==='w'){ it.wt=pick(['bow','sickle','staff','blades']); it.st={atk:Math.round((6+4*ri)*(1+.12*(lv-1))*q)}; }
  else if(slot==='a') it.st={hp:Math.round((7+4*ri)*(1+.12*(lv-1))*q)};
  else it.st={crit:Math.round((2+1.2*ri)*(1+.08*(lv-1))*q)};
  const pool=Object.keys(AFX).filter(k=>!(slot==='w'&&(k==='luck'||k==='ward')));
  for(let i=0;i<ri;i++){ const k=pool.splice((Math.random()*pool.length)|0,1)[0]; it.af.push({k,v:wRoll(k,r===4)}); }
  return it; }
function wName(it){ return it.slot==='w'?WWN[it.wt]:it.slot==='a'?'Wurzelamulett':'Harzring'; }
function wKey(it){ return it.slot==='w'?WWK[it.wt]:it.slot==='a'?['acorn','ember','frost','feather'][WRN[it.r]]:['moss','night','volt','stone'][WRN[it.r]]; }
function wStatTxt(it){ const s=it.st; return s.atk?'+'+s.atk+' % Angriff':s.hp?'+'+s.hp+' % Leben':'+'+s.crit+' % Krit-Chance'; }
function wCanvas(it,px){ return itemCanvas({r:it.r,k:wKey(it)},px); }

/* ---------- Spielstand (getrennt vom normalen Profil) ---------- */
const WBAG=30;
function wildSave(){ const s=store.get('wild',null)||{}; s.eq=s.eq||{w:null,a:null,r:null}; s.bag=s.bag||[]; s.tier=s.tier||1; s.maxT=s.maxT||1; s.runs=s.runs||0; s.wins=s.wins||0; return s; }
function wildStore(s){ store.set('wild',s); }
const wildOn=()=>!!(store.get('wild',null)||{}).on;
function wildAff(eq){ const A={}, B={atk:0,hp:0,crit:0}; for(const k of ['w','a','r']){ const it=eq[k]; if(!it) continue; for(const s in it.st) B[s]+=it.st[s]; for(const a of it.af) A[a.k]=(A[a.k]||0)+afxVal(a.k,a.v); } if(A.ward) A.ward=Math.min(...['w','a','r'].map(k=>eq[k]).filter(Boolean).flatMap(i=>i.af).filter(a=>a.k==='ward').map(a=>a.v)); return {A,B}; }
MODES.wild={n:'Wurzelgruft',d:''};
