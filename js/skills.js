'use strict';
// Run-Fähigkeiten (SK), Waffenarten (WPN), Skill-Stufen S
/* ---------- Fähigkeiten ---------- */
const SK=[
 {id:'multi',r:'S',n:'Mehrfachschuss',d:l=>l===1?'Jede Salve feuert einen zweiten Pfeil kurz hinterher.':'Jede Salve feuert '+(l+1)+' Pfeile hintereinander (bisher '+l+').',max:3,cat:'a'},
 {id:'front',r:'S',n:'Frontpfeil',d:l=>(l+1)+' Pfeile nebeneinander nach vorn'+(l>1?' (bisher '+l+').':'.'),max:3,cat:'a'},
 {id:'diag',r:'A',n:'Diagonalpfeile',d:l=>l===1?'2 zusätzliche Pfeile schräg nach vorn.':'4 Schrägpfeile statt 2 – ein dichter Fächer.',max:2,cat:'a'},
 {id:'side',r:'A',n:'Seitenpfeile',d:l=>l<2?'Je ein Pfeil nach links und rechts.':'Zusätzlich ein Pfeil nach hinten.',max:2,cat:'a'},
 {id:'rico',r:'S',n:'Abpraller',d:l=>'Nach einem Treffer springt der Pfeil zu '+(l===1?'1 weiteren Gegner.':l+' weiteren Gegnern (bisher '+(l-1)+').'),max:3,cat:'a'},
 {id:'wall',r:'A',n:'Wandabpraller',d:l=>'Pfeile prallen '+l+'× von Wänden ab (danach –25 % Schaden)'+(l>1?', bisher 1×.':'.'),max:2,cat:'a'},
 {id:'pierce',r:'A',n:'Durchschuss',d:l=>'Pfeile fliegen durch '+(l===1?'1 Gegner hindurch.':l+' Gegner hindurch (bisher 1).'),max:2,cat:'a'},
 {id:'split',r:'S',n:'Splitterpfeile',d:l=>'Besiegte Gegner zerplatzen in '+(2+2*l)+' Pfeile'+(l>1?' (bisher '+(2*l)+').':'.'),max:2,cat:'a'},
 {id:'fire',r:'A',n:'Feuerpfeile',d:l=>l===1?'Treffer setzen Gegner 2 Sekunden in Brand.':'Brand verursacht 38 % mehr Schaden.',max:2,cat:'e'},
 {id:'ice',r:'A',n:'Frostpfeile',d:l=>l===1?'Verlangsamt, friert manchmal ein (16 %). Gefrorene erleiden immer Krits.':'Einfrier-Chance 24 % (bisher 16 %).',max:2,cat:'e'},
 {id:'bolt',r:'A',n:'Blitzpfeile',d:l=>'Treffer springen als Blitz auf '+(1+l)+' Gegner über'+(l>1?' (bisher '+l+'), mehr Blitzschaden.':'.'),max:2,cat:'e'},
 {id:'orbs',r:'A',n:'Schutzkugeln',d:l=>[0,2,3,4][l]+' Kugeln kreisen um dich, treffen Gegner und fangen Geschosse ab – danach brauchen sie kurz Erholung'+(l>1?' (bisher '+[0,2,3,4][l-1]+').':'.'),max:3,cat:'d'},
 {id:'atk',r:'B',n:'Scharfe Spitzen',d:l=>'+10 % Schaden'+(l>1?' (insgesamt +'+(10*l)+' %)':'')+'.',max:8,cat:'s'},
 {id:'speed',r:'B',n:'Schnelle Sehne',d:l=>'+10 % Angriffstempo'+(l>1?' (insgesamt +'+(10*l)+' %)':'')+'.',max:8,cat:'s'},
 {id:'crit',r:'A',n:'Adlerauge',d:l=>'Krit-Chance '+(8+8*l)+' %, Krit-Schaden ×'+(1.8+.3*l).toFixed(1).replace('.',',')+(l>1?' (bisher '+(8+8*(l-1))+' %, ×'+(1.8+.3*(l-1)).toFixed(1).replace('.',',')+').':'.'),max:3,cat:'s'},
 {id:'hp',r:'B',n:'Herzwurzel',d:l=>'Max. Leben '+(100+25*l)+' (bisher '+(75+25*l)+'), sofort +25 Leben.',max:4,cat:'d'},
 {id:'move',r:'B',n:'Leichtfuß',d:l=>'+12 % Lauftempo'+(l>1?' (insgesamt +'+(12*l)+' %)':'')+'.',max:3,cat:'d'},
 {id:'rush',r:'A',n:'Jagdrausch',d:l=>l===1?'Nach jedem besiegten Gegner 2 s lang +30 % Lauf- und Angriffstempo.':'Jagdrausch hält 3 s und gibt +45 % (bisher 2 s, +30 %).',max:2,cat:'s'},
 {id:'vamp',r:'B',n:'Lebenssaft',d:l=>'Jeder besiegte Gegner heilt '+(2*l)+' Leben'+(l>1?' (bisher '+(2*l-2)+').':'.'),max:2,cat:'d'},
 {id:'poison',r:'A',n:'Giftpfeile',d:l=>l===1?'Treffer vergiften (bis zu 5 Stapel, 3 s). Gift stapelt sich mit jedem Treffer.':'Gift wirkt 70 % stärker.',max:2,cat:'e'},
 {id:'meteor',r:'S',n:'Sternenfall',d:l=>l===1?'Jede 5. Salve lässt einen Stern auf dein Ziel stürzen: 150 % Flächenschaden.':'Jede 4. Salve, 200 % Flächenschaden.',max:2,cat:'e'},
 {id:'giant',r:'A',n:'Erstschlag',d:l=>'+'+(l===1?40:70)+' % Schaden gegen Gegner mit über 70 % Leben'+(l>1?' (bisher +40 %).':'.'),max:2,cat:'s'},
 {id:'echo',r:'A',n:'Echoschuss',d:l=>'Krits feuern '+(l===1?'einen Echo-Pfeil':'2 Echo-Pfeile')+' auf den nächsten Gegner (60 % Schaden).',max:2,cat:'a'},
 {id:'dodge',r:'A',n:'Schattenschritt',d:l=>(l===1?10:18)+' % Chance, Treffern auszuweichen'+(l>1?' (bisher 10 %).':'.'),max:2,cat:'d'},
 {id:'rune',r:'A',n:'Runenschild',d:l=>'Blockt '+l+' Treffer pro Raum'+(l>1?' (bisher 1).':'.'),max:2,cat:'d'},
 {id:'breath',r:'B',n:'Atempause',d:l=>'Heilt nach jedem Raum '+(7*l)+' % Leben'+(l>1?' (bisher 7 %).':'.'),max:2,cat:'d'},
 {id:'eorb_fire',r:'A',n:'Feuerkugel',d:l=>l===1?'Eine Feuerkugel kreist weiter außen um dich (70 % Schaden) und setzt in Brand.':'Zwei Feuerkugeln (bisher eine).',max:2,cat:'e'},
 {id:'eorb_ice',r:'A',n:'Frostkugel',d:l=>l===1?'Eine Frostkugel kreist um dich (55 % Schaden), verlangsamt und friert manchmal ein.':'Zwei Frostkugeln (bisher eine).',max:2,cat:'e'},
 {id:'eorb_bolt',r:'A',n:'Blitzkugel',d:l=>l===1?'Eine Blitzkugel kreist um dich (50 % Schaden), Treffer springen als Blitz auf 2 Gegner.':'Zwei Blitzkugeln (bisher eine).',max:2,cat:'e'},
 {id:'sk_far',wpn:'sickle',r:'A',n:'Weiter Wurf',d:()=>'Sicheln fliegen 30 % weiter und treffen breiter.',max:1,cat:'a'},
 {id:'sk_ret',wpn:'sickle',r:'S',n:'Rückschwung',d:()=>'Auf dem Rückweg macht die Sichel 35 % mehr Schaden (88 % statt 65 %).',max:1,cat:'a'},
 {id:'st_big',wpn:'staff',r:'A',n:'Großer Funke',d:()=>'Explosionen der Zauberkugeln sind 45 % größer.',max:1,cat:'a'},
 {id:'st_chain',wpn:'staff',r:'S',n:'Funkenregen',d:()=>'Explosionen schleudern 3 kleine Funken auf Gegner in der Nähe.',max:1,cat:'a'},
 {id:'bl_wide',wpn:'blades',r:'B',n:'Weiter Schwung',d:l=>'Hiebe reichen '+(20*l)+' % weiter'+(l>1?' (bisher 20 %).':'.'),max:2,cat:'a'},
 {id:'bl_wave',wpn:'blades',r:'A',n:'Klingenwelle',d:l=>'Jeder '+(l===1?'3.':'2.')+' Hieb schleudert eine Welle nach vorn, die durch Gegner fliegt (80 % Schaden).',max:2,cat:'a'},
 {id:'bl_spin',wpn:'blades',r:'S',n:'Wirbelschlag',d:()=>'Jeder 6. Angriff ist ein Rundumschlag mit 30 % mehr Reichweite und 60 % mehr Schaden.',max:1,cat:'a'},
 {id:'bl_parry',wpn:'blades',r:'S',n:'Parade',d:()=>'Jeder Hieb zerschlägt bis zu 2 Geschosse, und sie fliegen als Klingen zurück.',max:1,cat:'a'},
 {id:'syn_thermo',r:'X',req:['fire','ice'],n:'Thermoschock',d:()=>'+40 % Schaden gegen brennende oder verlangsamte Gegner. Brennende Gegner explodieren beim Tod.',max:1,cat:'x'},
 {id:'syn_storm',r:'X',req:['bolt','rico'],n:'Gewittersturm',d:()=>'Blitze springen auf 3 Gegner mehr und können kritisch treffen.',max:1,cat:'x'},
 {id:'syn_hail',r:'X',req:['multi','front'],n:'Pfeilhagel',d:()=>'Jede 4. Salve feuert zusätzlich einen Ring aus 10 Pfeilen.',max:1,cat:'x'},
 {id:'syn_frostorb',r:'X',req:['orbs','ice'],n:'Frostkugeln',d:()=>'Schutzkugeln kreisen 40 % schneller und frieren Gegner oft ein.',max:1,cat:'x'},
 {id:'syn_blood',r:'X',req:['vamp','rush'],n:'Blutrausch',d:()=>'Im Jagdrausch: +20 % Krit-Chance und dreifache Heilung pro Kill.',max:1,cat:'x'},
 {id:'syn_plague',r:'X',req:['poison','split'],n:'Seuche',d:()=>'Splitterpfeile vergiften stark. Vergiftete Gegner geben ihr Gift beim Tod an alle in der Nähe weiter.',max:1,cat:'x'},
 {id:'syn_comet',r:'X',req:['meteor','fire'],n:'Kometenschauer',d:()=>'Jeder Stern bringt 2 kleine Kometen mit und setzt alles in Brand.',max:1,cat:'x'},
 {id:'syn_phantom',r:'X',req:['dodge','speed'],n:'Phantom',d:()=>'Nach jedem Ausweichen 2 s lang +50 % Angriffs- und Lauftempo.',max:1,cat:'x'},
 {id:'syn_vortex',r:'X',req:['orbs','eorb_fire'],n:'Elementarwirbel',d:()=>'Alle Kugeln kreisen 40 % schneller und machen 50 % mehr Schaden.',max:1,cat:'x'},
 {id:'h_roots',r:'A',hero:'sprout',ic:'heal',n:'Tiefe Wurzeln',d:()=>'Sprössling: Wurzeln schlagen wirkt schon nach 0,4 s und heilt doppelt so stark.',max:1,cat:'d'},
 {id:'h_germ',r:'A',hero:'sprout',ic:'atk',n:'Keimkraft',d:()=>'Sprössling: Nach 1 s Stillstand machst du +20 % Schaden.',max:1,cat:'a'},
 {id:'h_shade',r:'A',hero:'wanderer',ic:'crit',n:'Schattenklinge',d:()=>'Wanderer: Nach jedem Ausweichen 2 s lang +40 % Schaden.',max:1,cat:'a'},
 {id:'h_veil',r:'A',hero:'wanderer',ic:'dodge',n:'Nebelschleier',d:()=>'Wanderer: +8 % Chance, Treffern auszuweichen.',max:1,cat:'d'},
 {id:'h_granite',r:'A',hero:'golem',ic:'rune',n:'Granithaut',d:()=>'Steinling: Die Felshaut bildet sich 40 % schneller.',max:1,cat:'d'},
 {id:'h_quake',r:'A',hero:'golem',ic:'meteor',n:'Bruchbeben',d:()=>'Steinling: Bricht die Felshaut, bebt der Boden und trifft alle Gegner in der Nähe hart.',max:1,cat:'a'}
];
const SKM={}; for(const k of SK) SKM[k.id]=k;
const SK_BASE=['multi','front','diag','side','pierce','fire','ice','atk','speed','crit','hp','move','vamp','breath','eorb_fire'];
const SK_TIER={eorb_ice:0,eorb_bolt:0,rico:0,bolt:0,wall:0,rush:0,orbs:0,poison:0,split:1,dodge:1,giant:1,rune:1,echo:2,meteor:2};
function skUnl(id){ const s=SKM[id]; if(!s) return true; if(FAIR) return true; if(s.req) return s.req.every(skUnl); return SK_BASE.includes(id)||!(id in SK_TIER)||(META.sk||[]).includes(id); }
function lockedFor(ci){ return Object.keys(SK_TIER).filter(id=>!(META.sk||[]).includes(id)&&SK_TIER[id]<=ci); }
let discId=null;
const MINOR=[{id:'m_atk',n:'Schärfen',d:'+5 % Schaden.',ic:'atk',cat:'s'},{id:'m_as',n:'Sehne spannen',d:'+4 % Angriffstempo.',ic:'speed',cat:'s'},{id:'m_hp',n:'Zähigkeit',d:'+15 max. Leben, sofort +15 Leben.',ic:'hp',cat:'d'},
 {id:'m_crit',n:'Fokus',d:'+2 % Krit-Chance.',ic:'crit',cat:'s'},{id:'m_heal',n:'Verschnaufen',d:'Heilt 25 % deines Lebens.',ic:'heal',cat:'d'},{id:'m_move',n:'Leichter Schritt',d:'+5 % Lauftempo.',ic:'move',cat:'d'},{id:'m_gem',n:'Kristallfund',d:'Sofort Kristalle.',ic:'gem',cat:'e'}];
const gemBonus=()=>Math.max(50,Math.round(30*chap().gem*(1+G.room*.06)));
const WPN={bow:{n:'Bogen',dm:1,sp:1,d:'Ausgewogen: schnelle Pfeile mit großer Reichweite.',ch:-1},sickle:{n:'Sichel',dm:1.05,sp:.7,d:'Fliegt bis kurz hinter das Ziel und kehrt zurück – trifft hin und zurück (zurück etwas schwächer) und durchdringt alles. Mittlere Reichweite, starker Rückstoß.',ch:0},
 staff:{n:'Stab',dm:.78,sp:1,d:'Zielsuchende Zauberkugeln mit kleinem Flächenschaden. Trifft fast immer.',ch:1},blades:{n:'Klingen',dm:.9,sp:1.35,d:'Schnelle Hiebe im Nahkampf, auch im Laufen. Jeder Hieb zerschlägt ein nahes Geschoss und heilt leicht. +20 Leben.',ch:2}};
const WP=()=>WPN[(G&&G.wpn)||'bow']||WPN.bow;
const eqWpn=()=>{ const it=(typeof META!=='undefined'&&META&&META.items)?META.items.find(i=>i.id===META.eq.bow):null; return it?WT(it.k):'bow'; };
const NOWPN={rico:['sickle','staff','blades'],wall:['sickle','staff','blades'],pierce:['sickle','staff','blades']};
const okW=s=>!!s&&(!s.wpn||s.wpn===((G&&G.wpn)||'bow'))&&!((NOWPN[s.id]||[]).includes((G&&G.wpn)||'bow'));
const HEAL={id:'heal',r:'B',n:'Heiltrank',d:'Heilt 40 % deines Lebens.',cat:'d'};
const CATC={a:'#5fb0ff',e:'#ff9a4d',s:'#ffd23f',d:'#6fdc78',x:'#c98cff'};
let S={};
function resetSkills(){ S={}; for(const s of SK) S[s.id]=0; }

