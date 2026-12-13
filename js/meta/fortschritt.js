'use strict';
// Dauerhafter Stand: META + Migrationen, Items/Seltenheiten/Sets, Talente TAL, Truhenarten, Begleiter PETS, Spielzeit, metaStats
/* ---------- Fortschritt: Ausrüstung, Truhen, Talente ---------- */
const RAR=[{n:'Gewöhnlich',c:'#9aa3ad'},{n:'Gut',c:'#5fc46a'},{n:'Selten',c:'#4f97f0'},{n:'Episch',c:'#a46cf0'},{n:'Legendär',c:'#ffb020'}];
const RMUL=[1,1.5,2.2,3.2,4.5], RMAX=[10,15,20,30,40], NSUB=[0,1,1,2,3];
const SLOTS=[{id:'bow',n:'Waffe'},{id:'cloak',n:'Umhang'},{id:'mask',n:'Maske'},{id:'charm',n:'Talisman'},{id:'ring',n:'Ring'}];
const pc=v=>Math.round(v*100)+' %';
const pc1=v=>{ const x=Math.round(v*1000)/10; return (x%1?x.toFixed(1).replace('.',','):x)+' %'; };
const STN={atk:'Angriff',hp:'Leben',crit:'Krit-Chance',as:'Angriffstempo',critDmg:'Krit-Schaden',move:'Lauftempo',greed:'Kristalle'};
const fmtS=(k,v)=>'+'+(k==='hp'?Math.round(v):pc1(v))+' '+STN[k];
const ITEMS={
 twig:{slot:'bow',n:'Zweigbogen',col:'#9a6a3e',main:[['atk',.05],['as',.03]],sp:'critN',sv:[5,4,3],sd:v=>'Jeder '+v+'. Schuss ist ein garantierter Krit.'},
 long:{slot:'bow',n:'Langbogen',col:'#5b3a22',main:[['atk',.08]],sp:'pierce',sv:[1,1,2],sd:v=>'Pfeile fliegen 20 % schneller und durchbohren '+v+' Gegner.'},
 thorn:{slot:'bow',n:'Dornenbogen',col:'#8c2f3a',main:[['atk',.05],['critDmg',.08]],sp:'bleed',sv:[.15,.22,.3],sd:v=>'Treffer lassen Gegner bluten ('+pc(v)+' Schaden pro Sekunde).'},
 moon:{slot:'bow',wt:'sickle',n:'Mondsichel',col:'#cfe0f5',main:[['atk',.06],['as',.02]],sp:'bleed',sv:[.15,.22,.3],sd:v=>'Treffer lassen Gegner bluten ('+pc(v)+' Schaden pro Sekunde).'},
 reaper:{slot:'bow',wt:'sickle',n:'Schnittersichel',col:'#b04a5a',main:[['atk',.08]],sp:'critN',sv:[5,4,3],sd:v=>'Jeder '+v+'. Wurf ist ein garantierter Krit.'},
 oak:{slot:'bow',wt:'staff',n:'Eichenstab',col:'#7fd46a',main:[['atk',.05],['hp',8]],sp:'storm',sv:[.08,.12,.18],sd:v=>pc(v)+' Chance auf einen Kettenblitz.'},
 starst:{slot:'bow',wt:'staff',n:'Sternenstab',col:'#b48cff',main:[['atk',.04],['as',.05]],sp:'critN',sv:[5,4,3],sd:v=>'Jeder '+v+'. Zauber ist ein garantierter Krit.'},
 twin:{slot:'bow',wt:'blades',n:'Zwillingsdolche',col:'#e8eef5',main:[['atk',.05],['as',.04]],sp:'bleed',sv:[.15,.22,.3],sd:v=>'Treffer lassen Gegner bluten ('+pc(v)+' Schaden pro Sekunde).'},
 emblade:{slot:'bow',wt:'blades',n:'Glutklingen',col:'#ff8a3d',main:[['atk',.06],['critDmg',.1]],sp:'startFire',sv:[1,1,1],sd:()=>'Jeder Run startet mit Feuerklingen.'},
 storm:{slot:'bow',n:'Sturmbogen',col:'#5a7bea',main:[['atk',.04],['as',.05]],sp:'storm',sv:[.08,.12,.18],sd:v=>pc(v)+' Chance auf einen Kettenblitz.'},
 ranger:{slot:'cloak',n:'Waldläufermantel',col:'#4a7d45',main:[['hp',8],['move',.03]],sp:'move',sv:[.06,.09,.12],sd:v=>'+'+pc(v)+' Lauftempo.'},
 shadow:{slot:'cloak',n:'Schattenmantel',col:'#2b2440',main:[['hp',7],['crit',.01]],sp:'dodge',sv:[.06,.09,.13],sd:v=>pc(v)+' Chance, Treffern auszuweichen.'},
 rune:{slot:'cloak',n:'Runenmantel',col:'#2c4f96',main:[['hp',14]],sp:'shield',sv:[1,1,2],sd:v=>'Ein Runenschild blockt '+v+' Treffer pro Raum.'},
 bramble:{slot:'cloak',n:'Dornenmantel',col:'#7a5230',main:[['hp',10],['atk',.02]],sp:'thorns',sv:[.5,.8,1.2],sd:v=>'Wer dich berührt, erleidet '+pc(v)+' deines Schadens.'},
 bone:{slot:'mask',n:'Knochenmaske',col:'#ebe2cf',main:[['crit',.02],['critDmg',.06]],sp:'critDmg',sv:[.3,.45,.65],sd:v=>'+'+pc(v)+' Krit-Schaden.'},
 horn:{slot:'mask',n:'Hornmaske',col:'#d8cdb6',main:[['crit',.015],['atk',.03]],sp:'bossDmg',sv:[.12,.18,.26],sd:v=>'+'+pc(v)+' Schaden gegen Elite und Boss.'},
 visor:{slot:'mask',n:'Visierhelm',col:'#8e9aa8',main:[['hp',8],['crit',.01]],sp:'projRed',sv:[.1,.15,.22],sd:v=>'Geschosse und Explosionen machen '+pc(v)+' weniger Schaden.'},
 fox:{slot:'mask',n:'Fuchsmaske',col:'#e08a3c',main:[['crit',.02],['move',.02]],sp:'greed',sv:[.15,.25,.4],sd:v=>'+'+pc(v)+' Kristalle.'},
 acorn:{slot:'charm',n:'Eichelamulett',col:'#a0603a',main:[['hp',10],['atk',.01]],sp:'roomHeal',sv:[.05,.08,.12],sd:v=>'Heilt nach jedem Raum '+pc(v)+' Leben.'},
 ember:{slot:'charm',n:'Glutstein',col:'#ff6a2b',main:[['atk',.04]],sp:'startFire',sv:[1,1,1],sd:()=>'Jeder Run startet mit Feuerpfeilen.'},
 frost:{slot:'charm',n:'Frostauge',col:'#7fe8ff',main:[['crit',.015],['hp',5]],sp:'startIce',sv:[1,1,1],sd:()=>'Jeder Run startet mit Frostpfeilen.'},
 moss:{slot:'ring',n:'Moosring',col:'#6fb24c',main:[['hp',6],['move',.02]],sp:'roomHeal',sv:[.03,.05,.08],sd:v=>'Heilt nach jedem Raum '+pc(v)+' Leben.'},
 night:{slot:'ring',n:'Nachtring',col:'#8a6ad8',main:[['crit',.015],['critDmg',.05]],sp:'critDmg',sv:[.15,.25,.4],sd:v=>'+'+pc(v)+' Krit-Schaden.'},
 volt:{slot:'ring',n:'Sturmring',col:'#5a9bea',main:[['as',.03],['atk',.02]],sp:'storm',sv:[.05,.08,.12],sd:v=>pc(v)+' Chance auf einen Kettenblitz.'},
 stone:{slot:'ring',n:'Steinring',col:'#a3b0be',main:[['hp',10]],sp:'projRed',sv:[.06,.1,.15],sd:v=>'Geschosse machen '+pc(v)+' weniger Schaden.'},
 feather:{slot:'charm',n:'Sturmfeder',col:'#ffe94a',main:[['as',.04]],sp:'startBolt',sv:[1,1,1],sd:()=>'Jeder Run startet mit Blitzpfeilen.'}
};
const SETS={wald:{n:'Waldläufer',it:['twig','ranger','fox','acorn','moss'],b2:['move',.12,'+12 % Lauftempo'],b4:['killHeal',.01,'Jeder Kill heilt 1 % Leben']},
 schatten:{n:'Schattenjäger',it:['thorn','shadow','bone','ember','night'],b2:['critDmg',.15,'+15 % Krit-Schaden'],b4:['critBleed',1,'Krits lassen Gegner bluten']},
 sturm:{n:'Sturmläufer',it:['storm','rune','visor','feather','volt'],b2:['as',.08,'+8 % Angriffstempo'],b4:['storm',.12,'+12 % Kettenblitz-Chance']},
 bollwerk:{n:'Bollwerk',it:['long','bramble','horn','frost','stone'],b2:['hp',20,'+20 Leben'],b4:['shield',1,'+1 Runenschild pro Raum']}};
const setOf=k=>Object.keys(SETS).find(id=>SETS[id].it.includes(k));
function setCount(id){ return SLOTS.filter(s=>{ const it=eqItem(s.id); return it&&setOf(it.k)===id; }).length; }
const SUBS=[['atk',.02,.05],['hp',4,12],['crit',.01,.025],['as',.02,.04],['critDmg',.05,.12],['move',.02,.04],['greed',.03,.08]];
const TAL=[
 {id:'str',n:'Kraft',d:l=>'+'+(3*l)+' % Angriff',max:20,mx2:30,w:10,ic:'atk',cat:'s'},
 {id:'vit',n:'Zähigkeit',d:l=>'+'+(6*l)+' Leben',max:20,mx2:30,w:10,ic:'hp',cat:'d'},
 {id:'agi',n:'Schnelligkeit',d:l=>'+'+(2*l)+' % Angriffstempo',max:15,mx2:20,w:8,ic:'speed',cat:'s'},
 {id:'luck',n:'Glück',d:l=>'+'+l+' % Krit-Chance',max:10,mx2:15,w:8,ic:'crit',cat:'s'},
 {id:'rest',n:'Erholung',d:l=>'Heilt '+(3*l)+' % Leben nach jedem Raum',max:5,w:6,ic:'heal',cat:'d'},
 {id:'greed',n:'Gier',d:l=>'+'+(5*l)+' % Kristalle',max:10,mx2:15,w:7,ic:'gem',cat:'e'},
 {id:'reroll',n:'Neuwahl',d:l=>l+'× pro Run die Fähigkeitenwahl neu würfeln',max:3,w:3,ic:'reroll',cat:'a'},
 {id:'vision',n:'Weitblick',d:l=>'Epische Fähigkeiten und Synergien erscheinen '+(15*l)+' % häufiger',max:3,w:2,ic:'vision',cat:'a'},
 {id:'mboss',n:'Bosstöter',d:l=>'+'+(4*l)+' % Schaden gegen Elite und Bosse',max:10,w:0,ic:'giant',cat:'s',mx2:15,mst:true},
 {id:'mwucht',n:'Wucht',d:l=>'+'+(6*l)+' % Krit-Schaden',max:10,w:0,ic:'crit',cat:'a',mx2:15,mst:true},
 {id:'mzaeh',n:'Zähes Holz',d:l=>'+'+(2*l)+' % Leben',max:10,w:0,ic:'hp',cat:'a',mx2:15,mst:true}
];
const mstOpen=()=>TAL.filter(t=>!t.mst&&tl(t.id)>=t.max).length>=5;
/* Erwachen (v1.8): sind alle normalen Talente mit Ausbau-Stufen auf MAX, steigt deren Maximum (mx2); Meister-Talente erwachen, wenn alle drei auf 10 sind */
const awkN=()=>TAL.filter(t=>!t.mst&&(t.mx2||t.id==='rest')).every(t=>tl(t.id)>=t.max), awkM=()=>TAL.filter(t=>t.mst).every(t=>tl(t.id)>=t.max);
const tMax=t=>t.mx2&&(t.mst?awkM():awkN())?t.mx2:t.max;
const CHESTS=[{n:'Holztruhe',odds:[70,27,3,0,0],col:'#a0603a'},{n:'Goldtruhe',odds:[25,50,22,3,0],col:'#ffb020'},
  {n:'Kristalltruhe',odds:[50,38,11,1,0],col:'#62f0ff',price:150},{n:'Königstruhe',odds:[0,35,50,14,1],col:'#c48cff',price:600},{n:'Schmiedetruhe',odds:[45,40,13.5,1.5,0],col:'#8e9aa8',price:170},{n:'Fundbeutel',odds:[58,32,9,1,0],col:'#c9a46a'}];
let chestSlot=null;
const MILES=[{room:5,chest:0},{room:10,chest:1}];
let META=store.get('meta',null);
if(!META) META={gems:best.total||0,items:[],eq:{},tal:{},iid:0,boss1:false,chests:[]};
META.ms=META.ms||{}; META.pity=META.pity||0;
// v1.9: Erholung höchstens Stufe 5 (15 % pro Raum) – gekaufte erwachte Stufen werden erstattet
if(META.tal&&META.tal.rest>5){ let r=0; for(let L=5;L<META.tal.rest;L++) r+=Math.round(55*Math.pow(L+1,1.35)*1.6/5)*5; META.gems+=r; META.tal.rest=5; META.restRef=(META.restRef||0)+r; store.set('meta',META); }
if(!META.starter){ META.starter=1; if(!META.items.some(i=>ITEMS[i.k]&&ITEMS[i.k].slot==='bow')){ const it={id:++META.iid,k:'long',r:0,l:1,m:1,sub:[]}; META.items.push(it); if(!META.eq.bow) META.eq.bow=it.id; } }
if(!META.wgift){ META.wgift=1; for(const w of (META.wpns||[])){ if(w==='bow'||META.items.some(i=>ITEMS[i.k].slot==='bow'&&WT(i.k)===w)) continue; const it=newItem(1,'bow',w); if(META.weapon===w) META.eq.bow=it.id; } }
if(!META.chars){ META.chars=['sprout']; META.cl={}; if((best.total||0)>0||(META.wl||1)>1){ META.chars.push('wanderer'); META.char='wanderer'; } else META.char='sprout'; }
if(!META.wpns){ META.wpns=['bow']; if(best.wins) META.wpns.push('sickle'); if(best.c2&&best.c2.wins) META.wpns.push('staff'); if(best.c3&&best.c3.wins) META.wpns.push('blades'); META.weapon='bow'; }
if(!META.sk){ META.sk=[]; const won=[best.wins,best.c2&&best.c2.wins,best.c3&&best.c3.wins]; let n=0; won.forEach((w,ci)=>{ if(!w) return; for(let k=0;k<3;k++){ const L=Object.keys(SK_TIER).filter(id=>!META.sk.includes(id)&&SK_TIER[id]<=ci); if(!L.length) break; META.sk.push(L[(Math.random()*L.length)|0]); n++; } }); META.skRetro=n; } if(META.wl==null){ META.wl=1; META.xp=0; META.retro=Math.round((best.total||0)/3); } for(const it of META.items){ if(!it.m) it.m=1; if(!it.sub) it.sub=[]; }
function saveMeta(){ store.set('meta',META); }
/* Spielzeit (v1.10): echte aktive Zeit in META.pt (s), Startwert-Schätzung META.ptEst aus Run-Verlauf (Runs × Ø-Dauer der letzten Runs × 1,25 für Menüs) */
let ptIn=Date.now(), ptS=0; ['pointerdown','keydown','touchstart','wheel'].forEach(ev=>addEventListener(ev,()=>{ ptIn=Date.now(); },{passive:true,capture:true}));
function ptInit(){ if(!META||META.ptEst!=null) return; const fb=(META.fb||[]).filter(e=>e.t>0), runs=Math.max((META.st||{}).runs||0,META.fbN||0); const avg=fb.length?fb.reduce((a,e)=>a+e.t,0)/fb.length:0; META.ptEst=Math.round(runs*avg*1.25); META.pt=META.pt||0; }
setInterval(()=>{ if(!META||document.visibilityState!=='visible') return; if(state!=='play'&&Date.now()-ptIn>120000) return; ptInit(); META.pt=(META.pt||0)+1; if(++ptS>=30){ ptS=0; saveMeta(); } },1000);
function ptText(){ ptInit(); const est=META.ptEst||0, pt=META.pt||0, t=est+pt, h=Math.floor(t/3600), m=Math.floor(t%3600/60); return (est>0&&pt<est*3?'ca. ':'')+(h?h+' h '+m+' min':m+' min'); }
// Ausgeruht-Bonus (v1.9, Ruhe-Vorrat wie WoW, immer als Bonus formuliert): füllt sich in Pausen linear in 20 h bis zu einer Run-Ladung
// (gleitender Schnitt der verdienten Kristalle, mind. 100). Solange etwas drin ist, zählen am Run-Ende verdiente Kristalle doppelt.
const RV_H=20;
function rvCap(){ return Math.max(100,Math.round(META.rvAvg||0)); }
function rvTick(){ const now=Date.now(); if(!META.rvT){ META.rvT=now; META.rv=META.rv||0; return; } const h=Math.max(0,(now-META.rvT)/36e5); META.rv=Math.min(rvCap(),(META.rv||0)+rvCap()*h/RV_H); META.rvT=now; }
const xpNeed=l=>80+40*l;
function grantXp(x){ META.xp=(META.xp||0)+x; const ups=[]; while(META.xp>=xpNeed(META.wl)){ META.xp-=xpNeed(META.wl); META.wl++; const g=30+10*META.wl, ch=META.wl%5===0; META.gems+=g; if(ch) META.chests.push(1); ups.push({l:META.wl,g,ch}); } return ups; }
let TLF=1; /* Rostige Talente (Glut): Faktor nur beim Run-Start in metaStats */
const tl=k=>((FAIR?FAIRM.tal:META.tal)[k]||0)*TLF;
const talTotal=()=>TAL.reduce((a,t)=>a+tl(t.id),0);
const TALB={str:25,vit:25,agi:30,luck:35,rest:55,greed:40,reroll:150,vision:900,mboss:200,mwucht:200,mzaeh:200};
const talCostOf=t=>Math.round(TALB[t.id]*Math.pow(tl(t.id)+1,1.35)*(tl(t.id)>=t.max?1.6:1)/5)*5;
const talCost=()=>30+12*talTotal();
let talSel=0;
const lvlCost=it=>Math.round(12*Math.pow(it.l,1.45)*(1+it.r*.6)/5)*5;
const salvage=it=>8*(it.r+1)*(it.r+1)+4*(it.l-1);
const itemMains=(it,l)=>ITEMS[it.k].main.map(([k,v])=>[k,v*RMUL[it.r]*(1+.12*((l||it.l)-1))*it.m]);
const itemSpec=it=>it.r>=2?ITEMS[it.k].sv[it.r-2]:0;
const eqItem=sl=>META.items.find(i=>i.id===META.eq[sl]);
function metaStats(){
  const M={killHeal:0,critBleed:0,atk:.03*tl('str'),hp:6*tl('vit'),as:.02*tl('agi'),crit:.01*tl('luck'),roomHeal:.03*tl('rest'),greed:.05*tl('greed'),move:0,critDmg:0,dodge:0,shield:0,thorns:0,bossDmg:0,projRed:0,critN:0,pierce:0,bleed:0,storm:0,start:[]};
  const wl=(META.wl||1)-1; M.atk+=.01*wl; M.hp+=3*wl; M.bossDmg+=.04*tl('mboss'); M.critDmg+=.06*tl('mwucht'); M.hpP=.02*tl('mzaeh');
  for(const s of SLOTS){ const it=eqItem(s.id); if(!it) continue;
    for(const [k,v] of itemMains(it)) M[k]+=v; for(const [k,v] of it.sub) M[k]+=v;
    const sv=itemSpec(it), sp=ITEMS[it.k].sp; if(!sv) continue;
    if(sp==='startFire') M.start.push('fire'); else if(sp==='startIce') M.start.push('ice'); else if(sp==='startBolt') M.start.push('bolt'); else M[sp]+=sv; }
  M.sets=[]; for(const id in SETS){ const n=setCount(id); if(n>=2){ const S2=SETS[id]; M[S2.b2[0]]=(M[S2.b2[0]]||0)+S2.b2[1]; M.sets.push([S2.n+' (2)',S2.b2[2]]); if(n>=4){ M[S2.b4[0]]=(M[S2.b4[0]]||0)+S2.b4[1]; M.sets.push([S2.n+' (4)',S2.b4[2]]); } } }
  if(META.pet&&(META.pets||{})[META.pet]&&META.pet==='beetle') M.greed+=.2*petMul()*petT('beetle').crys;
  M.hp=Math.round(M.hp); return M;
}
const PETS=[{id:'owl',n:'Eule Uhu',r:0,d:'Schießt alle 1,2 s einen Pfeil auf den nächsten Gegner (40 % deines Schadens).'},{id:'beetle',n:'Kristallkäfer Klix',r:0,d:'+15 % Kristalle pro Run.'},
 {id:'wisp',n:'Glutgeist',r:1,d:'Wirft alle 1,6 s einen Feuerball (55 % Schaden), der in Brand setzt.'},{id:'frost',n:'Frostkauz',r:1,d:'Eisgeschoss alle 1,8 s (50 % Schaden), verlangsamt und friert manchmal ein.'},
 {id:'golem',n:'Steinwächter',r:2,d:'Fängt alle 4 s ein Geschoss ab, das dich treffen würde.'},{id:'dragon',n:'Drachenküken',r:3,d:'Speit alle 3 s einen Feuerkegel (120 % Schaden, setzt in Brand).'},
 {id:'shroom',n:'Pilzling Pip',r:1,nest:1,d:''},{id:'fairy',n:'Lichtfee Lumi',r:2,nest:1,d:''},{id:'fawn',n:'Sternkitz Nova',r:3,nest:1,d:''}];
const PETR=[0,2,3,4], PETRN=['Gewöhnlich','Selten','Episch','Legendär'], PETODDS=[62,28,8.5,1.5];
const petD=id=>PETS.find(p=>p.id===id);
const PEFF={owl:m=>'Schießt alle 1,1 s einen Pfeil auf den nächsten Gegner ('+Math.round(55*m)+' % deines Schadens).',beetle:m=>'+'+Math.round(20*m)+' % Kristalle pro Run.',wisp:m=>'Wirft alle 1,5 s einen Feuerball ('+Math.round(90*m)+' % Schaden), der in Brand setzt.',
 frost:m=>'Eisgeschoss alle 1,6 s ('+Math.round(75*m)+' % Schaden), verlangsamt und friert manchmal ein.',golem:m=>'Fängt alle '+Math.max(2.5,5/m).toFixed(1).replace('.',',')+' s ein Geschoss ab, das dich treffen würde.',dragon:m=>'Speit alle 2,5 s einen Feuerkegel ('+Math.round(150*m)+' % Schaden), setzt in Brand.',
 shroom:m=>'Lässt alle 2,2 s beim nächsten Gegner eine Sporenwolke platzen ('+Math.round(70*m)+' % Schaden im Umkreis), vergiftet.',fairy:m=>'Heilt dich nach jedem Raum um '+Math.round(5*m)+' % und alle 10 s um '+(1.5*m).toFixed(1).replace('.',',').replace(',0','')+' % deines Lebens.',fawn:m=>'Ruft alle 3,5 s drei Sternschnuppen auf Gegner herab (je '+Math.round(80*m)+' % Schaden).'};
// Begleiter-Bund (13.12.): Bund-Punkte durch gemeinsames Spielen; Stufe 3/6/9 = je 1 von 2 Eigenschaften (seitlich, nicht stärker)
const BPT=[0,15,40,90,150,220,300,400,540,700];
const bondLv=p=>{ let l=0; for(let i=1;i<BPT.length;i++) if(p>=BPT[i]) l=i; return l; };
const bondD=id=>{ META.bd=META.bd||{}; return META.bd[id]||(META.bd[id]={p:0,t:[],nm:''}); };
const BT1=[{n:'Flink',d:'Handelt viel öfter, dafür schwächer.',m:{cm:.65,dm:.7}},{n:'Wuchtig',d:'Handelt seltener, dafür deutlich härter.',m:{cm:1.4,dm:1.5}}];
const BT3=[{n:'Bossjäger',d:'+60 % Schaden gegen Bosse und Elite.',m:{vsB:.6}},{n:'Wirbel',d:'Handelt 25 % öfter.',m:{cm:.75}}];
const BUND={owl:[BT1,[{n:'Jagdmal',d:'Markiert den stärksten Gegner: er nimmt 20 % mehr Schaden von allem.',m:{mark:.2}},{n:'Doppelschuss',d:'Schießt zwei Pfeile fächerförmig.',m:{n:1}}],BT3],
 wisp:[BT1,[{n:'Flächenbrand',d:'Brennt doppelt so stark.',m:{brn:2}},{n:'Funkenregen',d:'Wirft zwei Feuerbälle fächerförmig.',m:{n:1}}],BT3],
 frost:[BT1,[{n:'Tiefkühler',d:'Friert Gegner viel öfter ein.',m:{frzc:.5}},{n:'Zwillingskauz',d:'Schießt zwei Eisgeschosse fächerförmig.',m:{n:1}}],BT3],
 dragon:[BT1,[{n:'Weiter Atem',d:'Der Feuerkegel reicht weiter und ist breiter.',m:{rad:1.4}},{n:'Glutkern',d:'Brandschaden doppelt so stark.',m:{brn:2}}],BT3],
 shroom:[BT1,[{n:'Große Wolke',d:'Die Sporenwolke ist viel größer.',m:{rad:1.5}},{n:'Starkes Gift',d:'Das Gift wirkt doppelt so stark.',m:{brn:2}}],BT3],
 fawn:[BT1,[{n:'Schauer',d:'Fünf statt drei Sternschnuppen, jede etwas schwächer.',m:{n:2,dm:.8}},{n:'Komet',d:'Seltener, dafür schlägt der Komet 60 % härter ein.',m:{dm:1.6,cm:1.3}}],BT3],
 golem:[[{n:'Wachsam',d:'Blockt 25 % öfter.',m:{bk:.75}},{n:'Rückstoß',d:'Ein Block stößt Gegner in der Nähe weg.',m:{push:1}}],[{n:'Zwei Schilde',d:'Speichert zwei Blocks, lädt dafür langsamer.',m:{bc:1,bk:1.3}},{n:'Zurückgeworfen',d:'Ein geblocktes Geschoss schlägt beim nächsten Gegner ein.',m:{ret:1}}],[{n:'Bereit',d:'Zu Beginn jedes Raums sofort einsatzbereit.',m:{rdy:1}},{n:'Schutzschein',d:'Ein Block macht dich 1 Sekunde unverwundbar.',m:{inv:1}}]],
 fairy:[[{n:'Quelle',d:'Heilt nach jedem Raum doppelt.',m:{hm:2,cm:1}},{n:'Atem',d:'Heilt doppelt so oft zwischendurch.',m:{cm:.5}}],[{n:'Schutzlicht',d:'Nach jedem Raum ein Schild gegen einen Treffer.',m:{shield:1}},{n:'Lichtpfeile',d:'Schießt zusätzlich Lichtpfeile auf Gegner.',m:{atk:1}}],[{n:'Notlicht',d:'Heilt einmal pro Raum 12 %, wenn dein Leben unter 30 % fällt.',m:{sos:1}},{n:'Glanz',d:'Alle Heilungen wirken 50 % stärker.',m:{hm:1.5}}]],
 beetle:[[{n:'Sammler',d:'+40 % Kristalle zusätzlich.',m:{crys:1.4}},{n:'Steinwerfer',d:'Wirft Steine auf Gegner.',m:{atk:1}}],[{n:'Schatzspürer',d:'Noch einmal +40 % Kristalle.',m:{crys:1.4}},{n:'Panzerrast',d:'Heilt dich nach jedem Raum um 3 %.',m:{rh:.03}}],[{n:'Goldrausch',d:'Noch einmal +40 % Kristalle.',m:{crys:1.4}},{n:'Schutzpanzer',d:'Nach jedem Raum ein Schild gegen einen Treffer.',m:{shield:1}}]]};
const BADD=['n','pc','mark','vsB','rh','frzc'], BMUL=['cm','dm','bk','rad','brn','crys','hm'];
function petT(id){ const T={cm:1,dm:1,bk:1,rad:1,brn:1,crys:1,hm:1,n:0,pc:0,mark:0,vsB:0,rh:0,frzc:0}; const b=((META.bd||{})[id]||{}).t||[]; (BUND[id]||[]).forEach((tier,i)=>{ const o=tier[b[i]]; if(!o) return; for(const k in o.m){ if(BMUL.includes(k)) T[k]*=o.m[k]; else if(BADD.includes(k)) T[k]+=o.m[k]; else T[k]=o.m[k]; } }); return T; }
const bondName=id=>((META.bd||{})[id]||{}).nm||petD(id).n.split(' ')[0];
const starMul=st=>1+.25*(st-1);
const shNeed=st=>st, upCost=(id,st)=>80*st*(petD(id).r+1);
const petMul=()=>1+.25*(((META.pets||{})[META.pet]||1)-1);
let MS=metaStats();
function rollRar(odds){ let r=Math.random()*odds.reduce((a,b)=>a+b,0); for(let i=0;i<odds.length;i++){ r-=odds[i]; if(r<=0) return i; } return 0; }
function WT(k){ return (ITEMS[k]&&ITEMS[k].wt)||'bow'; }
function newItem(rar,slot,wt){
  const it={id:++META.iid,k:pick(Object.keys(ITEMS).filter(k=>(!slot||ITEMS[k].slot===slot)&&(wt?ITEMS[k].slot==='bow'&&WT(k)===wt:(ITEMS[k].slot!=='bow'||(META.wpns||['bow']).includes(WT(k)))))),r:rar,l:1,m:Math.round(rand(.85,1.15)*100)/100,sub:[]};
  const pool=SUBS.slice();
  for(let i=0;i<NSUB[rar];i++){ const j=(Math.random()*pool.length)|0, [k,a,b]=pool.splice(j,1)[0]; let v=rand(a,b)*(1+.25*rar); v=k==='hp'?Math.round(v):Math.round(v*1000)/1000; it.sub.push([k,v]); }
  META.items.push(it); return it;
}
