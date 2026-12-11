'use strict';
// Laden: Toast, Kosmetik (HATS/AURAS/TRAILS), Tages-/Wochenangebote, renderShop
let toastT=0;
function toast(t,ms){ const e=$('toast'); e.textContent=t; e.hidden=false; clearTimeout(toastT); toastT=setTimeout(()=>e.hidden=true,ms||Math.max(2000,String(t).length*65)); }
const SUP=[{id:'joker',n:'Joker-Splitter',d:'Ersetzt bei der Fusion bis „Selten“ ein Material – höchstens 1 pro Fusion.',price:450,max:5}];
function supCanvas(id,px){ const c=document.createElement('canvas'); c.width=c.height=px; const g=c.getContext('2d'); g.scale(px/64,px/64);
  if(id==='feather'){ const gr=g.createRadialGradient(32,30,4,32,32,34); gr.addColorStop(0,'#fff2b0'); gr.addColorStop(1,'#ff8a3d'); g.fillStyle=gr; g.beginPath(); g.arc(32,32,28,0,TAU); g.fill();
    g.save(); g.translate(32,34); g.rotate(-.6); g.beginPath(); g.moveTo(0,-24); g.quadraticCurveTo(14,-6,4,20); g.lineTo(-4,20); g.quadraticCurveTo(-14,-6,0,-24); g.fillStyle='#ffd23f'; g.fill(); g.strokeStyle=OUT; g.lineWidth=3; g.stroke(); g.beginPath(); g.moveTo(0,-20); g.lineTo(0,26); g.strokeStyle='#c2410c'; g.lineWidth=2.5; g.stroke(); g.restore(); }
  else { g.save(); g.translate(32,32); for(const [a,col] of [[0,'#ff9ad5'],[2.1,'#ffd23f'],[4.2,'#7fe8ff']]){ g.save(); g.rotate(a); g.beginPath(); g.moveTo(0,-26); g.lineTo(10,-4); g.lineTo(0,2); g.lineTo(-10,-4); g.closePath(); g.fillStyle=col; g.fill(); g.strokeStyle=OUT; g.lineWidth=2.5; g.stroke(); g.restore(); } g.restore(); }
  return c; }
// Aussehen (v1.11, Lukas 10.12.): rein optisch, feste Preise als Kristall-Senke fürs späte Spiel.
const HATS=[{id:'flower',n:'Blütenkranz',p:1500},{id:'cap',n:'Pilzkappe',p:2000},{id:'witch',n:'Zauberhut',p:3000},{id:'crown',n:'Goldkrone',p:6000},{id:'halo',n:'Heiligenschein',p:8000},{id:'acorn',n:'Eichelkappe',wb:1},{id:'antler',n:'Blattgeweih',wb:1},{id:'worldcrown',n:'Weltenkrone',wb:1}];
const AURAS=[{id:'leaf',n:'Blätterwirbel',p:2500},{id:'frost',n:'Frostkreis',p:4000},{id:'ember',n:'Glutfunken',p:4000},{id:'star',n:'Sternenkranz',p:10000},{id:'butterfly',n:'Falter',wb:1},{id:'worldlight',n:'Weltenlicht',wb:1}];
const TRAILS=[{id:'spark',n:'Funkenspur',p:2500},{id:'petal',n:'Blütenspur',p:3000},{id:'shadow',n:'Schattenspur',p:3500},{id:'rainbow',n:'Regenbogen',p:5000},{id:'firefly',n:'Glühwürmchen',wb:1},{id:'goldleaf',n:'Goldlaub',wb:1}];
const COS=[{id:'red',n:'Wanderrot',c:'#c8463d',p:0},{id:'blue',n:'Gletscherblau',c:'#3f8fd8',p:200},{id:'gold',n:'Wüstengold',c:'#e0a43a',p:200},{id:'violet',n:'Schattenviolett',c:'#8a5ad8',p:300},{id:'white',n:'Schneeweiß',c:'#e8eef5',p:300},{id:'ember',n:'Glutorange',c:'#ff7a2b',p:400},{id:'jade',n:'Jadegrün',c:'#2fb88a',p:400},{id:'night',n:'Mitternacht',c:'#2a2a48',p:500}];
const weekNo=()=>Math.floor((Date.now()/864e5+3)/7);
function dayNo(){ const d=new Date(); return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5); }
function dayOffer(){ const r=mulberry(dayNo()*131+7), L=[{t:'chest',c:2,old:150,price:95,w:3},{t:'chest',c:1,old:170,price:110,w:2},{t:'item',r:2,old:240,price:150,w:2},{t:'chest',c:3,old:600,price:450,w:1}];
  let x=r()*L.reduce((a,o)=>a+o.w,0), o=L[0]; for(const q of L){ x-=q.w; if(x<0){ o=q; break; } }
  if(o.t==='item'){ const ks=Object.keys(ITEMS).filter(k=>ITEMS[k].slot!=='bow'||(META.wpns||['bow']).includes(WT(k))); o=Object.assign({},o,{k:ks[(r()*ks.length)|0]}); }
  // wächst mit (Lukas 10.12.): Item ab K10 Episch, Kristalltruhe ab K7 zum neuen Preis
  const h=hiCh(); if(o.t==='item'&&h>=10) o=Object.assign({},o,{r:3,old:3000,price:2100}); else if(o.t==='chest'&&o.c===2&&h>=7) o=Object.assign({},o,{old:300,price:190}); if(o.t!=='pet') o=Object.assign({},o,{old:sp(o.old),price:sp(o.price)}); return o; }
function renderDay(){ const DL=$('dayList'); DL.innerHTML=''; const dn=dayNo(), done=(META.day||{}).d===dn&&META.day.b, o=dayOffer();
  const ms=864e5-((Date.now()-new Date().getTimezoneOffset()*6e4)%864e5), h=Math.floor(ms/36e5), m=Math.floor(ms%36e5/6e4); $('dayT').textContent='Ein Kauf pro Tag · neues Angebot in '+(h?h+' Std ':'')+m+' Min';
  const d=document.createElement('div'); d.className='offer deal'; let ic,title,sub;
  if(o.t==='item'){ ic=itemCanvas({k:o.k,r:o.r},128); ic.className='itc'; ic.onclick=()=>{ sfx('click'); previewItem(o.k,o.r); }; title=ITEMS[o.k].n; sub=RAR[o.r].n+' · '+SLOTS.find(s2=>s2.id===ITEMS[o.k].slot).n; }
  else if(o.t==='chest'){ ic=chestCanvas(o.c,128,false); title=CHESTS[o.c].n; sub=o.c===1?'Sonst nur aus Kapiteln':'Zum Sonderpreis'; }
  else { ic=eggCanvas(128); title='Begleiter-Ruf ×1'; sub='Zum Sonderpreis'; }
  const ds=document.createElement('span'); ds.className='disc'; ds.textContent='−'+Math.round((1-o.price/o.old)*100)+' %'; d.append(ds);
  d.append(ic); const tx=document.createElement('div'); tx.innerHTML='<b></b><span class="sd"></span>'; tx.children[0].textContent=title; tx.children[1].textContent=sub; if(o.t==='item'){ const hh=document.createElement('span'); hh.className='pvh'; hh.textContent='Bild antippen für Werte'; tx.append(hh); } d.append(tx);
  const bw=document.createElement('div'); if(!done){ const ol=document.createElement('span'); ol.className='old'; ol.textContent=o.old; bw.append(ol); }
  const b=document.createElement('button'); b.className='btn buy'; if(done) b.textContent='Gekauft'; else b.append(gemTag(o.price)); b.disabled=done||META.gems<o.price; bw.append(b); d.append(bw);
  b.onclick=()=>{ if(done||META.gems<o.price) return; META.gems-=o.price; META.day={d:dn,b:1}; sfx('coins',{vol:.6});
    if(o.t==='item'){ const it=newItem(o.r); it.k=o.k; saveMeta(); toast(ITEMS[o.k].n+' erhalten'); lobbyTab('shop'); }
    else if(o.t==='chest'){ META.chests.push(o.c); saveMeta(); openChests([o.c],()=>lobbyTab('shop'),o.c!==1); }
    else { META.gems+=100; saveMeta(); openPets(1); } };
  DL.append(d); }
function previewItem(k,r){ const it={k,r,l:1,m:1,sub:[],pv:true}; openItem(it); }
function weekOffers(){ const w=weekNo(), r=mulberry(w*7919+13); const keys=Object.keys(ITEMS); const o=[];
  const k1=keys[(r()*keys.length)|0]; o.push({t:'item',k:k1,r:1,price:90});
  let k2=keys[(r()*keys.length)|0]; if(k2===k1) k2=keys[(keys.indexOf(k1)+5)%keys.length]; o.push({t:'item',k:k2,r:2,price:240});
  if(hiCh()>=8){ o[0]={t:'item',k:k1,r:3,price:3000}; o[1].price=450; } // ab K8: 1 gezieltes Episch-Item pro Woche
  const extra=[{t:'joker',n:1,price:340},{t:'chest',c:1,price:170}]; o.push(extra[(r()*extra.length)|0]); for(const q of o) if(q.t==='item'||q.t==='chest') q.price=sp(q.price); return o; }
let forgeSlot='bow';
// Königstruhe im Shop: Wochenvorrat (Lukas 10.12.: 600 Kristalle unbegrenzt war zu billig gegen die Einnahmen späterer Kapitel). Woche wie Wochenprobe (weekId).
const KING_WK=10, kingLeft=()=>KING_WK-((META.kw&&META.kw.id===weekId())?META.kw.n:0);
// Shop wächst mit dem Fortschritt (Lukas 10.12.): hiCh = höchstes geschafftes Kapitel (1-basiert). Kristalltruhe ab K7 ohne Gewöhnlich + Wochenvorrat 20.
const CRY_WK=20, cryLeft=()=>CRY_WK-((META.kw&&META.kw.id===weekId())?(META.kw.c||0):0);
function hiCh(){ const b=beatenCh(); return b.length?b[b.length-1]+1:0; }
// Preise wachsen mit (Lukas 10.12.): ×(1+0,15×hiCh) für Truhen und Items; Begleiter, Joker, Aussehen fest.
const pf=()=>1+.15*hiCh(), sp=v=>Math.round(v*pf()/5)*5;
const chestOdds=t=>t===2&&hiCh()>=7?[0,76,22,2,0]:CHESTS[t].odds, chestPrice=t=>sp(t===2&&hiCh()>=7?300:CHESTS[t].price);
const shopLeft=t=>t===3?kingLeft():t===2?cryLeft():99;
function renderShop(){
  META.cos=META.cos||{own:['red'],scarf:'red'}; if(!META.wk||META.wk.w!==weekNo()) META.wk={w:weekNo(),b:[]};
  { const I=$('forgeIc'); I.replaceChildren(chestCanvas(4,128,false)); I.style.cssText='flex:none;width:84px'; const FS=$('forgeSl'); FS.innerHTML=''; for(const s2 of SLOTS){ const b=document.createElement('button'); b.textContent=s2.n; b.className=forgeSlot===s2.id?'on':''; b.onclick=()=>{ sfx('click'); forgeSlot=s2.id; renderShop(); }; FS.append(b); }
    const C=CHESTS[4], fp=chestPrice(4), b=$('bForge'); b.replaceChildren(gemTag(fp)); b.disabled=META.gems<fp; b.onclick=()=>{ if(META.gems<fp) return; META.gems-=fp; saveMeta(); chestSlot=forgeSlot; sfx('coins',{vol:.6}); openChests([4],()=>{ chestSlot=null; lobbyTab('shop'); },true); }; }
  renderDay();
  { const WL=$('wkList'); WL.innerHTML=''; const days=7-((Date.now()/864e5+3)%7); $('wkT').textContent='Neue Angebote in '+Math.ceil(days)+(Math.ceil(days)===1?' Tag':' Tagen');
    weekOffers().forEach((o,i)=>{ const done=META.wk.b.includes(i), d=document.createElement('div'); d.className='offer'; let ic,title,sub;
      if(o.t==='item'){ ic=itemCanvas({k:o.k,r:o.r},128); ic.className='itc'; ic.onclick=()=>{ sfx('click'); previewItem(o.k,o.r); }; title=ITEMS[o.k].n; sub=RAR[o.r].n+' · '+SLOTS.find(s2=>s2.id===ITEMS[o.k].slot).n; }
      else if(o.t==='joker'){ ic=supCanvas('joker',128); title='Joker-Splitter'; sub='25 % günstiger'; }
      else if(o.t==='chest'){ ic=chestCanvas(1,128,false); title='Goldtruhe'; sub='Nur diese Woche'; }
      else { ic=eggCanvas(128); title='Begleiter-Ruf ×1'; sub='30 % günstiger'; }
      d.append(ic); const tx=document.createElement('div'); tx.innerHTML='<b></b><span class="sd"></span>'; tx.children[0].textContent=title; tx.children[1].textContent=sub; if(o.t==='item'){ const hh=document.createElement('span'); hh.className='pvh'; hh.textContent='Bild antippen für Werte'; tx.append(hh); } d.append(tx);
      const b=document.createElement('button'); b.className='btn buy'; if(done) b.textContent='Gekauft'; else b.append(gemTag(o.price)); b.disabled=done||META.gems<o.price;
      b.onclick=()=>{ if(done||META.gems<o.price) return; META.gems-=o.price; META.wk.b.push(i); sfx('coins',{vol:.6});
        if(o.t==='item'){ const it=newItem(o.r); it.k=o.k; saveMeta(); toast(ITEMS[o.k].n+' erhalten'); lobbyTab('shop'); }
        else if(o.t==='joker'){ META.joker=(META.joker||0)+1; saveMeta(); lobbyTab('shop'); if(!infoOnce('joker',{tag:'Erhalten!',title:'Joker-Splitter',imgs:[[supCanvas('joker',110),'']],text:SUP[0].d})) toast('Joker-Splitter erhalten'); }
        else if(o.t==='chest'){ META.chests.push(1); saveMeta(); openChests([1],()=>lobbyTab('shop')); }
        else { META.gems+=100; openPets(1); } };
      d.append(b); WL.append(d); }); }
  { const CL=$('cosList'); CL.innerHTML=''; for(const c of COS){ const own=META.cos.own.includes(c.id), on=META.cos.scarf===c.id, b=document.createElement('button'); b.className='cos'+(on?' on':''); const sw=document.createElement('i'); sw.style.background=c.c; b.append(sw); const n=document.createElement('span'); n.textContent=c.n; b.append(n);
      if(!own) b.append(gemTag(c.p)); else if(on){ const q=document.createElement('span'); q.textContent='getragen'; b.append(q); }
      b.onclick=()=>{ if(own){ META.cos.scarf=c.id; saveMeta(); sfx('pick',{vol:.5}); renderShop(); return; } if(META.gems<c.p){ toast('Zu wenig Kristalle'); return; } META.gems-=c.p; META.cos.own.push(c.id); META.cos.scarf=c.id; saveMeta(); sfx('coins',{vol:.6}); toast(c.n+' freigeschaltet'); lobbyTab('shop'); };
      CL.append(b); } }
  for(const [el,L,key] of [['cosHat',HATS,'hat'],['cosAura',AURAS,'aura'],['cosTrail',TRAILS,'trail']]){ const G2=$(el); G2.innerHTML=''; META.cos.ow2=META.cos.ow2||[];
    for(const c of L){ const uid=key+':'+c.id, own=META.cos.ow2.includes(uid), on=META.cos[key]===c.id, b=document.createElement('button'); b.className='cos'+(on?' on':'')+(c.wb?' wbc':''); b.append(cosIcon(key,c.id)); const n=document.createElement('span'); n.textContent=c.n; b.append(n);
      if(!own&&c.wb){ const q=document.createElement('span'); q.className='wbl'; q.textContent='aus dem Weltenbaum'; b.append(q); b.onclick=()=>toast(wbOpen()?'Wird im Weltenbaum gebaut':'Wartet im Weltenbaum ab Kapitel 10'); G2.append(b); continue; }
      if(!own) b.append(gemTag(c.p)); else if(on){ const q=document.createElement('span'); q.textContent='getragen'; b.append(q); }
      b.onclick=()=>{ if(own){ META.cos[key]=on?null:c.id; saveMeta(); sfx('pick',{vol:.5}); renderShop(); return; } if(META.gems<c.p){ toast('Zu wenig Kristalle'); return; } META.gems-=c.p; META.cos.ow2.push(uid); META.cos[key]=c.id; saveMeta(); sfx('coins',{vol:.6}); toast(c.n+' freigeschaltet'); lobbyTab('shop'); };
      G2.append(b); } }
  const SL=$('supList'); SL.innerHTML='';
  for(const u of SUP){ const own=META[u.id]||0, d=document.createElement('div'); d.className='offer'; d.append(supCanvas(u.id,128)); const tx=document.createElement('div'); tx.innerHTML='<b></b><span class="sd"></span>'; tx.children[0].textContent=u.n+' ('+own+'/'+u.max+')'; tx.children[1].textContent=u.d; d.append(tx);
    const b=document.createElement('button'); b.className='btn buy'; b.append(gemTag(u.price)); b.disabled=META.gems<u.price||own>=u.max; b.onclick=()=>{ if(META.gems<u.price||own>=u.max) return; META.gems-=u.price; META[u.id]=own+1; saveMeta(); sfx('coins',{vol:.6}); lobbyTab('shop'); toast(u.n+' gekauft'); }; d.append(b); SL.append(d); }
  const L=$('shopList'); L.innerHTML='';
  for(const t of [2,3]){ const C=CHESTS[t], d=document.createElement('div'); d.className='offer o'+t;
    d.append(chestCanvas(t,180,false)); const tx=document.createElement('div'); tx.innerHTML='<b></b><span class="odds"></span>'; tx.children[0].textContent=C.n;
    const od=chestOdds(t), pr=chestPrice(t); tx.children[1].innerHTML=oddsHTML(od,od.map((o,i)=>RAR[i].c));
    const kl=shopLeft(t), cap=t===3?KING_WK:CRY_WK; { const w=document.createElement('span'); w.className='kwk'; const days=Math.ceil(7-((Date.now()/864e5+3)%7)); w.textContent=kl>0?'Noch '+kl+' von '+cap+' diese Woche':'Ausverkauft · neue in '+days+(days===1?' Tag':' Tagen'); tx.append(w); }
    d.append(tx); const b=document.createElement('button'); b.className='btn buy'; if(kl<=0) b.textContent='Ausverkauft'; else b.append(gemTag(pr)); b.disabled=META.gems<pr||kl<=0;
    b.onclick=()=>{ if(META.gems<pr||shopLeft(t)<=0) return; META.gems-=pr; { const wid=weekId(); if(!META.kw||META.kw.id!==wid) META.kw={id:wid,n:0,c:0}; if(t===3) META.kw.n++; else META.kw.c=(META.kw.c||0)+1; } META.chests.push(t); saveMeta(); sfx('coins',{vol:.6}); openChests([t],()=>lobbyTab('shop'),true); };
    d.append(b); L.append(d); }
  const left=10-META.pity; $('pityF').style.width=(META.pity*10)+'%'; $('pityT').textContent='Episch oder besser garantiert in spätestens '+left+(left===1?' Truhe':' Truhen');
  $('shopChests').hidden=!META.chests.length; $('shopChests').textContent=META.chests.length===1?'1 ungeöffnete Truhe öffnen':META.chests.length+' ungeöffnete Truhen öffnen';
}
