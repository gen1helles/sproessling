'use strict';
// Kapitel 18 Der Titan (Finale Zyklus 1): Raumpläne, Paletten je Abschnitt, Kapitelwerte
// Abschnitte: Schulter (Räume 1–9, Abgrund an den Rändern, Titanenschritte), Brust (10–17, Rippen, Herzschlag-Adern), Herz (18–24, Adern + Welk).
// R Runenwächter · M Steinmilbe · Z Welkzecke · P Pulsling · W Wurzelpeitscher · F Fäulnisbeule · K Wurzelbock · G Schwachstelle (Zwischenboss) · B der Welk
// ~ Abgrund (Schulter) bzw. Glutspalt (Brust/Herz) · # Fels/Rippe/Welkwurzel · o Säulenstumpf/Kristall
const TI_EDGE=[[0,0,1,1,2,2,1,1,2,2,1,1,1,0,0,0,0],[0,0,1,2,2,1,1,1,2,1,1,2,2,1,0,0,0],[0,0,2,2,1,1,2,2,1,1,2,1,1,1,0,0,0],[0,0,1,1,1,2,2,1,1,2,2,2,1,0,0,0,0]];
function tiEdge(rows,k){ const e=TI_EDGE[k%TI_EDGE.length]; return rows.map((l,r)=>{ const s=(l||'').padEnd(11,'.').split(''); for(let c=0;c<(e[r]||0);c++){ if(s[c]==='.') s[c]='~'; if(s[10-c]==='.') s[10-c]='~'; } return s.join(''); }); }
const ROOMS18=[
 // --- Schulter ---
 tiEdge(["","","...R...R",".......","...M..M","","....o","..s.....s","","...M.M..","","","","","","",""],0),
 tiEdge(["","..R",".......R","...o...o","....M.M","...h","","...M...M","..o.....o","....s","","","","","","",""],1),
 tiEdge(["","....R.R","","..o.....o","...M.M.M","","...h...h","..#.....#","...s...s","","....Z","","","","","",""],2),
 tiEdge(["","..R...R","....o","","...Z..M.M","..o.....o","","...R","..M.M","....s...Z","","","","","","",""],3),
 tiEdge(["",".R.....R","","...#.#.#","...M.M","....E","","..o..Z..o","...M.M","","...h..s","","","","","",""],0),
 tiEdge(["","...R.R","..Z...Z","..o.....o","","....R","..M.M.M.M","","..#.....#","...s.Z.s","","","","","","",""],2),
 tiEdge(["",".R.......R","....M.M","..o..R..o","","..Z.....Z","...M.M.M","....#.#","..s.....s","....h","","","","","","",""],1),
 tiEdge(["","","",".....G","","","","..o.....o","","","","","","","","",""],3),
 tiEdge(["","","..o.....o","","","","","","..o.....o","","","","","","","",""],0),
 // --- Brust (Rippen) ---
 ["","..P...P",".#.......#",".##.....##","...M.M","..Z...Z",".#...R...#",".##.....##","....s","..M...M",".#.......#",".##.....##","","","","",""],
 ["","....R","..P...P",".##.....##","..#..o..#","...Z.Z","","..M.M.M",".##.....##","..#.W.#","....s","","","","","",""],
 ["",".P.....P","....R",".#.......#",".##..E..##","..M...M","","...W.W",".##.....##","..#..Z..#","..s.....s","","","","","",""],
 ["","..R...R","....P",".##.....##","..#.Z.Z.#","","...M.M.M","..o..P..o","","..#.....#",".##.W..##","","","","","",""],
 ["","...P.P","..Z...Z",".#...R...#",".##.....##","...M.M","..W.....W","","..#.o.#","...Z.P",".#.......#","....s","","","","",""],
 ["",".R..P..R","",".##..Z..##","..#.....#","..M.M.M.M","...W...W","..o.....o","....P","..Z...Z",".##.....##","","","","","",""],
 ["","","",".....G","","","",".##.....##","","","",".##.....##","","","","",""],
 ["","","..o.....o","",".##.....##","","","",".##.....##","","..o.....o","","","","","",""],
 // --- Herz ---
 ["","..P.R.P","",".o.#.#.o.","..Z...Z","...M.M","..F...F","~~.......~~","...W.W","..Z...Z","","...K","","","","",""],
 ["",".R.....R","...P.P","..#.....#","..Z.K.Z","","~~~..o..~~~","...M.M.M","..F...F","..W...W","","","","","","",""],
 ["","..P...P","..R...R","",".~~.E.~~.","...Z.Z","..W...W","..o.....o","...F.F","....K","..M.M.M","","","","","",""],
 ["","..R.P.R","..Z...Z",".#.......#","...K.K","..F.....F","~~..o.o..~~","...W.W","..P...P","..M.M.M.M","....Z","","","","","",""],
 ["",".P..R..P","...Z.Z",".~~.....~~.","..W.K.W","..F...F","..o..E..o","...M.M.M","..Z...Z",".~~.....~~.","...P.P","","","","","",""],
 ["","..R.P.R",".Z.....Z","..#.K.#","..F...F","..W.P.W","~~~.....~~~","..Z.M.Z","..K...K","..M.M.M.M","...F.F","","","","","",""],
 ["","","",".....B","","","","..o.....o","","","","..o.....o","","","","",""]
];
const PAL_TI0={floor1:'#6c7482',floor2:'#666e7c',tuft:'#6f9a52',wtop:'#8a8f9a',wface:'#555a66',wface2:'#3c404c',wlight:'#b0b6c0',water:'#7fa6d6',water2:'#5c80b4',rock:'#9aa0aa',rock2:'#6a707c',bg:'#1c2232',bush:'#5f7a4a',ripple:'rgba(255,255,255,.4)',desert:false,titan:true,ts:0};
const PAL_TI1={floor1:'#2e2832',floor2:'#2a242e',tuft:'#6a5a4a',wtop:'#4a3e44',wface:'#30282e',wface2:'#201a20',wlight:'#6a5a5e',water:'#3a1a10',water2:'#200c08',rock:'#c8a870',rock2:'#7a6040',bg:'#0e0a10',bush:'#4a3a2e',ripple:'rgba(255,190,80,.45)',desert:false,titan:true,ts:1};
const PAL_TI2={floor1:'#3c1e26',floor2:'#371b22',tuft:'#7a3a3a',wtop:'#2a1830',wface:'#1c1020',wface2:'#120a16',wlight:'#5a3a6a',water:'#5a1408',water2:'#2a0804',rock:'#d84a3a',rock2:'#7a1a1a',bg:'#0c0608',bush:'#3a1a2a',ripple:'rgba(255,150,60,.5)',desert:false,titan:true,ts:2};
const TI_PAL=[PAL_TI0,PAL_TI1,PAL_TI2];
const TI_SEC=['Die Schulter','Die Brust','Das Herz'];
const tiSec=i=>i<=8?0:i<=16?1:2;
CHAPTERS.push(
 {n:'Der Titan',rooms:ROOMS18,cm:{R:'rsent',M:'smite',Z:'wtick',P:'pulsl',W:'lasher',F:'rotter',K:'ram'},hp:44,hpr:.06,dmg:36,dmr:.035,gem:17,boss:'boss18',bossN:'Der Welk',bossSub:'Die Fäulnis im Herzen des Titanen',pal:PAL_TI0,lead:.95,bs:1.2,titan:true,
  skin:{blob:{col:'#8a90a0',skin:'gem'},shooter:{col:'#a8a090',skin:'eye'},charger:{col:'#6a707c',skin:'boar'},jumper:{col:'#9a9488'},elite:{col:'#3a2a44'},golem:{col:'#8a8f9a'},guard:{col:'#4a4050'}},camps:[8,16],
  ms:[{room:12,chest:2},{room:24,chest:3}],mid:'tweak',
  get midN(){ return tiSec(G&&G.sr!=null?G.sr:(G?G.room:0))>=1?'Das Rippenauge':'Die Schulternarbe'; }, midSub:'Schwachstelle des Titanen',
  bg:'radial-gradient(ellipse at 50% 30%,#8a6a5a,#2a1820 58%,#0a0608)',ante:'#ffd27a',info:{k:'k18',title:'Der Titan',ok:'Hinab!',text:'Der Titan, der einst die Wurzeln der Welt trug, wandert als Gefäß des Welk über das Land. Irgendwo tief in ihm schlägt noch sein Herz.'}});
