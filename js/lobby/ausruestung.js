'use strict';
// Ausrüstung, Helden-Auswahl, Item-Fenster, Glut-Umschmieden, Begleiter-Liste, Fusion
let sortBy='rar', gearMode='item';
function wpnIcon(w,px){ const c=document.createElement('canvas'); c.width=c.height=px; const g=c.getContext('2d'); g.scale(px/40,px/40); g.lineCap='round'; g.lineJoin='round';
  if(w==='bow'){ g.beginPath(); g.arc(14,20,14,-1.1,1.1); g.lineWidth=5; g.strokeStyle=OUT; g.stroke(); g.lineWidth=2.6; g.strokeStyle='#9a6a3e'; g.stroke(); g.strokeStyle='#cfc6b4'; g.lineWidth=1.2; g.beginPath(); g.moveTo(20,7); g.lineTo(20,33); g.stroke(); }
  else if(w==='sickle'){ g.save(); g.translate(16,28); g.rotate(-.45); sickleFull(g,.75,null); g.restore(); }
  else if(w==='sickleX'){ g.strokeStyle=OUT; g.lineWidth=4.5; g.beginPath(); g.moveTo(8,34); g.lineTo(20,14); g.stroke(); g.strokeStyle='#7a4a2c'; g.lineWidth=2.2; g.stroke(); g.beginPath(); g.arc(24,16,11,-2.6,.3); g.lineWidth=5.5; g.strokeStyle=OUT; g.stroke(); g.lineWidth=2.8; g.strokeStyle='#dfe6ee'; g.stroke(); }
  else if(w==='staff'){ g.strokeStyle=OUT; g.lineWidth=4.5; g.beginPath(); g.moveTo(10,36); g.lineTo(26,10); g.stroke(); g.strokeStyle='#8a5a32'; g.lineWidth=2.2; g.stroke(); g.fillStyle='#b48cff'; g.beginPath(); g.arc(28,8,6,0,TAU); g.fill(); g.lineWidth=2; g.strokeStyle=OUT; g.stroke(); }
  else { for(const [x,a] of [[12,-.4],[28,.4]]){ g.save(); g.translate(x,22); g.rotate(a); g.strokeStyle=OUT; g.lineWidth=4.5; g.beginPath(); g.moveTo(0,10); g.lineTo(0,-14); g.stroke(); g.strokeStyle='#e8eef5'; g.lineWidth=2.2; g.stroke(); g.fillStyle='#d9a441'; g.fillRect(-4,8,8,3); g.restore(); } }
  return c; }
function openChars(){ const L=$('charList'); L.innerHTML='';
  for(const id of Object.keys(CHARS)){ const c=CHARS[id], has=(META.chars||[]).includes(id), l=chLv(id), on=(META.char||'sprout')===id;
    const d=document.createElement('div'); d.className='chc'+(on?' on':'')+(has?'':' lock'); d.append(heroCanvas(200,200,2.6,id));
    const r=document.createElement('div'); const cm=charMul(id); r.innerHTML='<b></b><p></p><p></p><div class="cbt"></div>'; r.querySelector('b').textContent=c.n+(has?' · Stufe '+l:'');
    const ps=r.querySelectorAll('p'); ps[0].textContent=c.ab+': '+c.ad(l); ps[1].textContent='Angriff ×'+cm.atk.toFixed(2).replace('.',',')+' · Leben '+(cm.hp>=0?'+':'')+cm.hp;
    const bt=r.querySelector('.cbt');
    if(has){ const s1=document.createElement('button'); s1.className='alt'; s1.textContent=on?'Ausgewählt':'Auswählen'; s1.disabled=on; s1.onclick=()=>{ META.char=id; saveMeta(); sfx('pick',{vol:.5}); MS=metaStats(); P.gear=gearLook(); openChars(); renderGear(); lobbyHead(); }; bt.append(s1);
      if(l<CH_MAX){ const cost=chUpCost(l), up=document.createElement('button'); up.append('Stufe '+(l+1)+'  ',gemTag(cost)); up.disabled=META.gems<cost; up.onclick=()=>{ if(META.gems<cost) return; META.gems-=cost; META.cl=META.cl||{}; META.cl[id]=l+1; saveMeta(); sfx('levelup',{vol:.6}); openChars(); renderGear(); $('lGems').replaceChildren(gemTag(META.gems)); }; bt.append(up); } }
    else { const u=document.createElement('button'); u.append('Freischalten  ',gemTag(c.cost)); u.disabled=META.gems<c.cost; u.onclick=()=>{ if(META.gems<c.cost) return; META.gems-=c.cost; META.chars.push(id); META.char=id; saveMeta(); sfx('levelup',{vol:.7}); info({tag:'Neuer Held!',title:c.n,text:'Helden-Fähigkeit „'+c.ab+'“: '+c.ad(1)+' '+c.n+' ist jetzt ausgewählt.',ok:'Super!'}); openChars(); renderGear(); lobbyHead(); $('lGems').replaceChildren(gemTag(META.gems)); }; bt.append(u); }
    d.append(r); L.append(d); }
  $('sChar').hidden=false; }
$('bCharClose').onclick=()=>{ sfx('close',{vol:.4}); $('sChar').hidden=true; };
function renderGear(){ $('t_gear').classList.toggle('dot',META.items.some(canFuse));
  MS=metaStats(); P.gear=gearLook();
  if(!META.fuseHint){ const f=META.items.find(canFuse); if(f){ META.fuseHint=1; saveMeta(); setTimeout(()=>{ const R2=$('fhIc'); R2.innerHTML=''; for(let q=0;q<3;q++){ R2.append(itemCanvas(f,104)); if(q<2) R2.append('+'); } R2.append('→'); const up=itemCanvas({k:f.k,r:f.r+1},132); up.className='big'; R2.append(up); $('sFuseHint').hidden=false; sfx('bell',{vol:.5,rate:1.3}); },400); } }
  { const hb=document.createElement('button'); hb.className='herob'; hb.textContent=CHARS[META.char||'sprout'].n+' · Helden ›'; hb.onclick=()=>{ sfx('click'); openChars(); }; const gv=document.createElement('button'), on=META.gearVis!==false; gv.className='gvis'+(on?'':' off'); gv.textContent=(on?'👁 Ausrüstung sichtbar: an':'👁 Ausrüstung sichtbar: aus'); gv.onclick=()=>{ sfx('click'); META.gearVis=!on; saveMeta(); P.gear=gearLook(); renderGear(); }; $('heroStage').replaceChildren(heroCanvas(360,420,5.2),hb,gv);
    infoOnce('gearvis',{tag:'Neu!',title:'Ausrüstung am Helden',imgs:[[heroCanvas(150,170,2.2),'']],text:'Umhang, Maske und Talisman sind jetzt an deinem Helden zu sehen. Gefällt dir das nicht, schalte es unter deinem Helden mit „Ausrüstung sichtbar“ aus. Die Werte bleiben gleich.',ok:'Super!'}); }
  for(const s of SLOTS){ const it=eqItem(s.id), b=$('sl_'+s.id); b.innerHTML='';
    if(it){ b.style.borderColor=RAR[it.r].c; b.append(itemCanvas(it,128)); const l=document.createElement('em'); l.textContent='St. '+it.l; b.append(l); b.classList.toggle('fuse',canFuse(it)); b.onclick=()=>openItem(it); }
    else { b.classList.remove('fuse'); b.style.borderColor=''; const e=document.createElement('span'); e.textContent=s.n; b.append(e); b.onclick=()=>toast('Noch kein '+s.n+' angelegt'); } }
  { const b=$('sl_pet'); b.innerHTML=''; const pid=META.pet; if(pid&&(META.pets||{})[pid]){ b.style.borderColor=RAR[PETR[petD(pid).r]].c; b.append(petCanvas(pid,128)); const l=document.createElement('em'); l.textContent='★'+META.pets[pid]; b.append(l); } else { b.style.borderColor=''; const e=document.createElement('span'); e.textContent='Begleiter'; b.append(e); } b.onclick=()=>{ if(pid&&(META.pets||{})[pid]) openPet(pid); else { gearMode='pet'; renderGear(); } }; }
  { const cm=charMul(); $('heroAtk').textContent=Math.round(45*(1+MS.atk)*cm.atk); $('heroHp').textContent=100+MS.hp+cm.hp; }
  fillStats($('gearStats'),statRows(MS));
  const inv=$('inv'); inv.innerHTML=''; $('gmI').className=gearMode==='item'?'on':''; $('gmP').className=gearMode==='pet'?'on':''; $('bSort').hidden=gearMode==='pet'; $('bFuseAll').hidden=gearMode==='pet'||!META.items.some(canFuse);
  $('gmI').onclick=()=>{ sfx('click'); gearMode='item'; renderGear(); }; $('gmP').onclick=()=>{ sfx('click'); gearMode='pet'; renderGear(); };
  if(gearMode==='pet'){ const own=META.pets||{}; const n=Object.keys(own).length;
    const h=document.createElement('p'); h.className='hint'; h.textContent=n?n+' von '+PETS.length+' Begleitern gefunden. Duplikate geben Seelensplitter für mehr Sterne.':(wbOpen()?'Noch kein Begleiter – brüte im Nest des Weltenbaums Eier aus.':'Begleiter schlüpfen im Nest des Weltenbaums. Er erwacht, sobald du Kapitel 10 erreichst.'); inv.append(h);
    for(const p of PETS.slice().sort((a,b)=>(own[b.id]?1:0)-(own[a.id]?1:0)||b.r-a.r)){ const st=own[p.id], b=document.createElement('button'); b.className='tile'+(st?'':' plock'); b.style.borderColor=st?RAR[PETR[p.r]].c:''; b.append(petCanvas(p.id,128));
      if(st){ const l=document.createElement('em'); l.textContent='★'+st; b.append(l); if(bondPend(p.id)){ const q=document.createElement('i'); q.className='fz'; q.style.left='4px'; q.style.right='auto'; q.textContent='!'; b.append(q); } if(META.pet===p.id){ const q=document.createElement('i'); q.className='eqd'; q.textContent='E'; b.append(q); } if(st<5&&((META.psh||{})[p.id]||0)>=shNeed(st)){ const q=document.createElement('i'); q.className='fz'; q.textContent='⇪'; b.append(q); } }
      b.onclick=()=>{ if(!st){ toast(p.nest?'Schlüpft beim Ausbau des Nests im Weltenbaum':'Noch nicht gefunden – schlüpft im Nest des Weltenbaums'); return; } openPet(p.id); }; inv.append(b); }
    return; }
  const ord={bow:0,cloak:1,mask:2,charm:3,ring:4};
  const eqIds=Object.values(META.eq), its=META.items.filter(it=>!eqIds.includes(it.id)).sort(sortBy==='rar'?(a,b)=>b.r-a.r||b.l-a.l:(a,b)=>ord[ITEMS[a.k].slot]-ord[ITEMS[b.k].slot]||b.r-a.r);
  $('bSort').textContent=sortBy==='rar'?'Nach Seltenheit':'Nach Platz';
  if(!its.length){ const p=document.createElement('p'); p.className='hint'; p.textContent=META.items.length?'Alles angelegt – neue Gegenstände gibt es in Truhen.':'Noch leer. Truhen gibt es beim ersten Bosssieg, über Meilensteine, mit Glück bei Elite-Gegnern und im Laden.'; inv.append(p); }
  for(const it of its){ const b=document.createElement('button'); b.className='tile'; b.style.borderColor=RAR[it.r].c; b.append(itemCanvas(it,128));
    const l=document.createElement('em'); l.textContent='St. '+it.l; b.append(l); if(Object.values(META.eq).includes(it.id)){ const q=document.createElement('i'); q.className='eqd'; q.textContent='E'; b.append(q); }
    if(canFuse(it)){ b.classList.add('fuse'); const q=document.createElement('i'); q.className='fz'; q.textContent='⇪'; b.append(q); }
    b.onclick=()=>openItem(it); inv.append(b); }
}
function openItem(it){
  const d=ITEMS[it.k], mx=RMAX[it.r];
  $('itIcon').replaceChildren(itemCanvas(it,200)); $('itIcon').style.borderColor=RAR[it.r].c;
  $('itName').textContent=d.n; $('itRar').textContent=RAR[it.r].n+' · '+SLOTS.find(s=>s.id===d.slot).n; $('itRar').style.background=RAR[it.r].c;
  const pv=!!it.pv, rows=$('itemBox').querySelectorAll('.row'); rows[0].style.display=pv?'none':''; $('bSalv').style.display=pv?'none':'';
  $('itLvl').textContent=pv?'Vorschau · Werte auf Stufe 1 (±15 %)':'Stufe '+it.l+' / '+mx;
  const ms=$('itMain'); ms.innerHTML=''; const cur=itemMains(it), nx=!pv&&it.l<mx?itemMains(it,it.l+1):null;
  cur.forEach(([k,v],i)=>{ const p=document.createElement('div'); p.textContent=fmtS(k,v); if(nx){ const sm=document.createElement('small'); sm.textContent=' → '+fmtS(k,nx[i][1]).split(' ')[0]; p.append(sm); } ms.append(p); });
  if(it.sub.length){ const p=document.createElement('div'); p.className='sx'; p.textContent=it.sub.map(([k,v])=>'✦ '+fmtS(k,v)).join('   '); ms.append(p); }
  if(pv&&NSUB[it.r]){ const p=document.createElement('div'); p.className='sx'; p.textContent='✦ dazu '+NSUB[it.r]+' zufällige'+(NSUB[it.r]>1?' Zusatzwerte':'r Zusatzwert'); ms.append(p); }
  const sv=itemSpec(it); $('itSpec').textContent=sv?d.sd(sv):'Ab „Selten“: '+d.sd(d.sv[0]); $('itSpec').className=sv?'spec':'spec locked';
  if(d.slot==='bow'){ const wd=WPN[WT(it.k)]; const p=document.createElement('div'); p.className='sx'; p.textContent='Waffenart '+wd.n+': '+wd.d; ms.append(p); }
  setLine(it,$('itSet')); cmpBox(it,$('itCmp'));
  const fb=$('bFuse'), nm=fuseMats(it).length, jk=jokUse(it), ok=nm+jk>=2; fb.hidden=it.r>=4||pv; fb.disabled=!ok;
  fb.textContent=nm>=2?'Fusion → '+RAR[it.r+1].n:ok?'Fusion mit Joker → '+RAR[it.r+1].n:'Fusion: '+nm+' / 2 weitere '+(fuseSame(it)?d.n:SLOTS.find(s=>s.id===d.slot).n)+' ('+RAR[it.r].n+')';
  fb.onclick=()=>{ if(!ok) return; sfx('click'); openFuse(it); };
  $('itTip').hidden=pv||it.r>=4||it.l>=mx||it.l<2;
  const rf=$('bRf'), canRf=!pv&&d.slot==='bow'&&it.r<4&&(META.wpns||[]).length>1; // Legendär nicht umschmiedbar (Lukas 10.12.) rf.hidden=!canRf; rf.onclick=()=>{ sfx('click'); openRf(it); };
  const eq=META.eq[d.slot]===it.id;
  $('bEquip').textContent=eq?'Ablegen':'Anlegen';
  $('bEquip').onclick=()=>{ if(eq) delete META.eq[d.slot]; else META.eq[d.slot]=it.id; saveMeta(); sfx(eq?'close':'pick',{vol:.6}); closeItem(); renderGear(); };
  const c=lvlCost(it); $('bLvl').replaceChildren(document.createTextNode(it.l<mx?'Aufwerten ':'Maximal'),...(it.l<mx?[gemTag(c)]:[])); $('bLvl').disabled=it.l>=mx||META.gems<c;
  $('bLvl').onclick=()=>{ if(META.gems<c||it.l>=mx) return; META.gems-=c; it.l++; saveMeta(); sfx('levelup',{vol:.5}); $('lGems').replaceChildren(gemTag(META.gems)); openItem(it); renderGear(); };
  $('bSalv').replaceChildren(document.createTextNode('Zerlegen +'),gemTag(salvage(it))); $('bSalv').dataset.ok='0';
  $('bSalv').onclick=()=>{ if($('bSalv').dataset.ok!=='1'){ $('bSalv').dataset.ok='1'; $('bSalv').firstChild.textContent='Sicher? +'; return; }
    META.gems+=salvage(it); META.items=META.items.filter(i=>i!==it); for(const k in META.eq) if(META.eq[k]===it.id) delete META.eq[k]; saveMeta(); sfx('coins',{vol:.5}); closeItem(); lobbyTab('gear'); };
  $('sItem').hidden=false;
}
function closeItem(){ $('sItem').hidden=true; }
/* Umschmieden: Waffe in eine andere Waffe umbauen, Seltenheit/Stufe/Zusatzwerte bleiben. Erstes Mal je Waffenart gratis. */
const rfCost=(it,k)=>((META.rf||{})[WT(k)]?60*(it.r+1):0);
let rfIt=null, rfK=null;
function openGlut(){ const ci=selCh; META.glut=META.glut||{}; const cur=META.glut[ci]=META.glut[ci]||[]; const L=$('glList'), st=L.scrollTop; L.innerHTML='';
  for(const g of GLUT){ const lv=glutLvIn(cur,g.id), mx=g.p.length, b=document.createElement('button'); b.className='glr'+(lv?' on':''); b.innerHTML='<b></b><span></span><em></em>';
    b.children[0].textContent=g.n; if(mx>1){ const pi=document.createElement('i'); pi.textContent='●'.repeat(lv)+'○'.repeat(mx-lv); b.children[0].append(pi); }
    b.children[1].textContent=g.d(Math.max(1,lv)); b.children[2].textContent='🔥'.repeat(lv?g.p.slice(0,lv).reduce((a,x)=>a+x,0):g.p[0]);
    b.onclick=()=>{ const nl=(lv+1)%(mx+1); for(let q=cur.length-1;q>=0;q--) if(cur[q]===g.id) cur.splice(q,1); for(let q=0;q<nl;q++) cur.push(g.id); saveMeta(); sfx(nl?'bell':'close',{vol:.4,rate:nl?1.2+nl*.2:1}); openGlut(); }; L.append(b); }
  L.scrollTop=st; const p=glutPts(cur), bb=chBest(ci); $('glSum').textContent='Glut '+p+(p>=GLUT_MAX?' (Maximum)':'')+' · +'+Math.round(100*glutGem(p))+' % Kristalle'+(bb.glut?' · Rekord: Glut '+bb.glut:''); glRecUI(ci,bb); $('sGlut').hidden=false; }
// Glut-Rekord zurücksetzen (z. B. nach einem Lauf mit veralteter Version): wählbarer Wert < Rekord, Bestätigung nötig.
let glRst=null;
function glRecUI(ci,bb){ const R=$('glRec'); R.innerHTML=''; const rec=bb.glut||0; if(!rec){ glRst=null; return; }
  if(glRst===null||glRst.ci!==ci){ glRst=null; const b=document.createElement('button'); b.className='glRst'; b.textContent='Rekord zurücksetzen'; b.onclick=()=>{ sfx('click'); glRst={ci,v:Math.min(rec-1,9)}; glRecUI(ci,bb); }; R.append(b); return; }
  const v=glRst.v=clamp(glRst.v,0,rec-1), mk=(t,f,c)=>{ const b=document.createElement('button'); b.className=c||'glRst'; b.textContent=t; b.onclick=f; return b; }, lab=document.createElement('span');
  lab.className='glRstL'; lab.textContent='Rekord Glut '+rec+' → Glut '+v;
  R.append(mk('−',()=>{ glRst.v--; glRecUI(ci,bb); }), lab, mk('+',()=>{ glRst.v++; glRecUI(ci,bb); }), document.createElement('br'),
    mk('Zurücksetzen',()=>{ bb.glut=v; store.set('best',best); glRst=null; sfx('close'); openGlut(); try{ renderHome(); }catch(e){} },'glRst go'), mk('Abbrechen',()=>{ glRst=null; sfx('close'); glRecUI(ci,bb); })); }
function openRf(it){ rfIt=it; rfK=null; closeItem(); renderRf(); $('sRf').hidden=false; }
function renderRf(){ const it=rfIt, L=$('rfList'); L.innerHTML='';
  for(const k of Object.keys(ITEMS)){ const d=ITEMS[k]; if(d.slot!=='bow'||WT(k)===WT(it.k)||!(META.wpns||['bow']).includes(WT(k))) continue;
    const b=document.createElement('button'); b.className='tile'+(rfK===k?' sel':''); b.style.borderColor=RAR[it.r].c; b.append(itemCanvas(Object.assign({},it,{k}),128)); const e=document.createElement('em'); e.className='wt'; e.textContent=WPN[WT(k)].n; b.append(e);
    b.onclick=()=>{ sfx('click'); rfK=k; renderRf(); }; L.append(b); }
  const g=$('bRfGo'); if(!rfK){ $('rfT').textContent='Wähle eine neue Waffe. Seltenheit, Stufe und Zusatzwerte bleiben.'; g.disabled=true; g.replaceChildren('Umschmieden'); return; }
  const c=rfCost(it,rfK), d=ITEMS[rfK]; $('rfT').textContent=d.n+' ('+WPN[WT(rfK)].n+'): '+d.sd(d.sv[Math.max(0,it.r-2)]);
  g.replaceChildren(document.createTextNode(c?'Umschmieden ':'Umschmieden · gratis'),...(c?[gemTag(c)]:[])); g.disabled=META.gems<c; }
$('bRfGo').onclick=()=>{ const it=rfIt, k=rfK; if(!it||!k) return; const c=rfCost(it,k); if(META.gems<c) return; META.gems-=c; META.rf=META.rf||{}; META.rf[WT(k)]=1; it.k=k; saveMeta(); sfx('levelup',{vol:.6}); vibe(25);
  $('sRf').hidden=true; $('lGems').replaceChildren(gemTag(META.gems)); renderGear(); openItem(it); toast(ITEMS[k].n+' geschmiedet'); };
$('bGlX').onclick=()=>{ sfx('click'); $('sGlut').hidden=true; renderHome(); };
$('bRfX').onclick=()=>{ sfx('click'); $('sRf').hidden=true; if(rfIt) openItem(rfIt); };
const bondPend=id=>{ const b=(META.bd||{})[id]; return !!b&&b.t.length<3&&bondLv(b.p)>=3*(b.t.length+1); };
let petSel=null;
function renderBond(id,st){ const box=$('ptBond'); box.replaceChildren(); if(!st) return; const b=bondD(id), lv=bondLv(b.p), nx=lv<9?BPT[lv+1]:BPT[9], lo=BPT[lv]; const tiers=BUND[id]||[];
  const h=document.createElement('h4'); const nm=document.createElement('span'); nm.textContent='Bund · Stufe '+lv+(lv>=9?' (MAX)':''); const rn=document.createElement('u'); rn.textContent='Name ändern'; rn.onclick=()=>{ const v=prompt('Name für deinen Begleiter (max. 12 Zeichen):',b.nm||bondName(id)); if(v===null) return; b.nm=v.trim().slice(0,12); saveMeta(); renderPet(); }; h.append(nm,rn); box.append(h);
  const bar=document.createElement('div'); bar.className='shbar'; bar.innerHTML='<div class="pbar"><i style="width:'+(lv>=9?100:Math.round((b.p-lo)/(nx-lo)*100))+'%"></i></div><span>'+(lv>=9?'MAX':b.p+' / '+nx)+'</span>'; box.append(bar);
  const hint=document.createElement('p'); hint.className='q'; hint.style.margin='6px 0 0'; hint.textContent='Der Bund wächst, wenn ihr zusammen Räume und Bosse schafft. Auf Stufe 3, 6 und 9 wählst du eine Eigenschaft, die ihn anders spielen lässt.'; box.append(hint);
  tiers.forEach((tier,i)=>{ const need=3*(i+1), pick=b.t[i];
    if(pick!=null){ const o=tier[pick], d=document.createElement('p'); d.className='tr'; d.innerHTML='<b></b> '; d.firstChild.textContent=o.n+':'; d.append(o.d); box.append(d); }
    else if(lv>=need){ const row=document.createElement('div'); row.className='ch'; tier.forEach((o,j)=>{ const bt=document.createElement('button'); bt.innerHTML='<b></b><span></span>'; bt.firstChild.textContent=o.n; bt.lastChild.textContent=o.d; bt.onclick=()=>{ b.t[i]=j; META.bdNew=0; saveMeta(); sfx('levelup',{vol:.6}); vibe([20,30,40]); renderPet(); renderGear(); }; row.append(bt); }); const t=document.createElement('p'); t.className='tr'; t.innerHTML='<b>Stufe '+need+': Wähle eine Eigenschaft</b>'; box.append(t,row); }
    else { const d=document.createElement('p'); d.className='tr lock'; d.textContent='Stufe '+need+': noch gesperrt'; box.append(d); } }); }
function openPetList(){ gearMode='pet'; lobbyTab('gear'); }
function openPet(id){ petSel=id; renderPet(); $('sPet').hidden=false; sfx('open',{vol:.4}); }
function renderPet(){ const id=petSel, p=petD(id), st=(META.pets||{})[id]||0, sh=(META.psh||{})[id]||0, rc=RAR[PETR[p.r]].c, m=starMul(st);
  $('ptIcon').replaceChildren(petCanvas(id,200)); $('ptIcon').style.borderColor=rc; $('ptName').textContent=p.n; $('ptRar').textContent=PETRN[p.r]+' · Begleiter'; $('ptRar').style.background=rc;
  $('ptStars').innerHTML='<b>'+'★'.repeat(st)+'</b><i>'+'★'.repeat(5-st)+'</i>';
  $('ptEff').textContent=PEFF[id](m); $('ptNext').textContent=st<5?'Nächster Stern (★'+(st+1)+'): '+PEFF[id](starMul(st+1)):'Maximale Sterne erreicht – weitere Duplikate geben Kristalle.';
  const need=shNeed(st), c=upCost(id,st); $('ptShF').style.width=st<5?Math.min(100,sh/need*100)+'%':'100%'; $('ptShT').textContent=st<5?'Seelensplitter '+sh+' / '+need:'MAX';
  renderBond(id,st);
  const eq=META.pet===id; $('bPetEq').textContent=eq?'Ablegen':'Anlegen';
  $('bPetEq').onclick=()=>{ META.pet=eq?null:id; saveMeta(); MS=metaStats(); sfx(eq?'close':'pick',{vol:.6}); renderPet(); renderGear(); };
  const up=$('bPetUp'); up.hidden=st>=5; const can=sh>=need&&META.gems>=c; up.disabled=!can; up.replaceChildren(document.createTextNode('★'+(st+1)+' '),gemTag(c));
  up.onclick=()=>{ if(!(sh>=need&&META.gems>=c)) return; META.gems-=c; META.psh[id]=sh-need; META.pets[id]=st+1; saveMeta(); MS=metaStats(); sfx('levelup',{vol:.7}); sfx('bell',{vol:.4,rate:1.4}); vibe([20,30,40]); $('lGems').replaceChildren(gemTag(META.gems)); renderPet(); renderGear(); $('ptStars').classList.remove('pop'); void $('ptStars').offsetWidth; $('ptStars').classList.add('pop'); }; }
$('bPetX').onclick=()=>{ sfx('click'); $('sPet').hidden=true; };
let petMode=false, petQ=[];
function rollPet_old(){ META.ppity=(META.ppity||0)+1; META.lpity=(META.lpity||0)+1; let r=rollRar(PETODDS); if(META.lpity>=60) r=3; else if(META.ppity>=15&&r<2) r=2; if(r>=2) META.ppity=0; if(r>=3) META.lpity=0;
  const pool=PETS.filter(p=>p.r===r); const p=pool[(Math.random()*pool.length)|0]; META.pets=META.pets||{}; const old=META.pets[p.id]||0; let extra=0;
  if(old>=5){ extra=40*(r+1); META.gems+=extra; } else META.pets[p.id]=old+1; if(!META.pet) META.pet=p.id; return {id:p.id,r,old,extra}; }
function rollPet(){ META.ppity=(META.ppity||0)+1; META.lpity=(META.lpity||0)+1; let r=rollRar(PETODDS); if(META.lpity>=60) r=3; else if(META.ppity>=(wbLv('nest')>=3?10:15)&&r<2) r=2; if(r>=2) META.ppity=0; if(r>=3) META.lpity=0;
  const pool=PETS.filter(p=>p.r===r&&(!p.nest||(META.pets||{})[p.id])); const p=pool[(Math.random()*pool.length)|0]; META.pets=META.pets||{}; META.psh=META.psh||{}; const old=META.pets[p.id]||0; let extra=0;
  if(!old) META.pets[p.id]=1; else if(old>=5){ extra=40*(r+1); META.gems+=extra; } else META.psh[p.id]=(META.psh[p.id]||0)+1;
  if(!META.pet) META.pet=p.id; return {id:p.id,r,old,extra}; }
function openPets(n){ const cost=n>=10?900:100; if(META.gems<cost) return; META.gems-=cost; petQ=[]; for(let i=0;i<n;i++) petQ.push(rollPet()); saveMeta(); petMode=true; chestBack=()=>{ petMode=false; lobbyTab('shop'); }; nextPet(); }
function nextPet(){ if(!petQ.length){ $('sChest').hidden=true; petMode=false; if(chestBack) chestBack(); return; }
  $('chStage').dataset.k='egg'; $('chStage').style.setProperty('--lk','46%');
  chReset(); $('chName').textContent='Nest-Ei'+(petQ.length>1?' ('+petQ.length+')':''); $('chImg').replaceChildren(eggCanvas(240,'#9fe0a0')); const st=$('chStage'); st.className='stage idle'; st.style.setProperty('--rc','#ffffff55'); $('chFlash').className=''; $('chRays').className='rays';
  $('chCard').hidden=true; $('chCard').className='card2'; $('bChNext').hidden=true; $('bChEq').hidden=true; $('chConf').innerHTML=''; $('chHint').hidden=false; $('chSet').textContent=''; $('bChAll').hidden=true; $('chAll').hidden=true; $('chStage').hidden=false; $('sChest').hidden=false; chestBusy=false; sfx('open',{vol:.5}); }
async function petOpen(){ if(chestBusy||!petQ.length||!$('chCard').hidden) return; chestBusy=true; $('chHint').hidden=true; const q=petQ.shift(), p=petD(q.id), rr=PETR[q.r];
  const st=$('chStage'); st.className='stage shake1'; tone(220,.25,'triangle',.06,330); await wait(600);
  for(let s=0;s<=q.r;s++){ st.style.setProperty('--rc',RAR[PETR[s]].c); st.className='stage shake'+Math.min(3,s+1)+' pulse'; $('chImg').replaceChildren(eggCanvas(240,RAR[PETR[s]].c)); tone(330*Math.pow(1.26,s),.18,'triangle',.08); if(s) sfx('gem',{vol:.4,rate:1+s*.15,vary:0}); await wait(s===q.r?560:450); }
  $('chFlash').className='go'; sfx(q.r>=2?'bell':'levelup',{vol:.7,rate:q.r>=2?1.3:1}); vibe(q.r>=2?[30,40,60]:25); st.className='stage open'; $('chImg').replaceChildren(petCanvas(q.id,240));
  $('chRays').className='rays on'; $('chRays').style.setProperty('--rc',RAR[rr].c);
  $('chIcon').replaceChildren(petCanvas(q.id,200)); $('chIcon').style.borderColor=RAR[rr].c; $('chItName').textContent=p.n; $('chRar').hidden=false; $('chQ').hidden=false; $('chRar').textContent=PETRN[q.r]+' · Begleiter'; $('chRar').style.background=RAR[rr].c;
  const cm=$('chMain'); cm.innerHTML=''; const d1=document.createElement('div'); const sh=(META.psh||{})[q.id]||0; d1.textContent=q.extra?'Schon ★5 – dafür +'+q.extra+' Kristalle':q.old?'Duplikat: +1 Seelensplitter ('+sh+' / '+shNeed(q.old)+' für ★'+(q.old+1)+')':'Neu entdeckt!'; cm.append(d1);
  $('chSpec').textContent=PEFF[q.id](1); $('chQ').textContent=''; $('chCmp').hidden=true; $('chSet').textContent='';
  const card=$('chCard'); card.style.setProperty('--rc',RAR[rr].c); card.hidden=false; card.className='card2 flip r'+rr; confetti(RAR[rr].c,q.r>=2?40:16);
  await wait(450); const b=$('bChEq'); if(META.pet!==q.id){ b.hidden=false; b.disabled=false; b.textContent='Ausrüsten'; b.onclick=()=>{ META.pet=q.id; saveMeta(); MS=metaStats(); sfx('pick',{vol:.6}); b.textContent='Ausgerüstet ✓'; b.disabled=true; }; }
  $('bChNext').hidden=false; $('bChNext').textContent=petQ.length?'Nächstes Ei ('+petQ.length+')':'Weiter'; chestBusy=false; }
function setLine(it,el){ const id=setOf(it.k); if(!id){ el.textContent=''; return; } const S2=SETS[id]; el.textContent='Set '+S2.n+' · '+setCount(id)+'/5 angelegt'; }
function itemTot(it){ const t={}; if(!it) return t; for(const [k,v] of itemMains(it)) t[k]=(t[k]||0)+v; for(const [k,v] of it.sub) t[k]=(t[k]||0)+v; return t; }
const fv=(k,v)=>k==='hp'?String(Math.round(v)):pc1(v);
function cmpBox(it,box){ box.innerHTML=''; const sl=ITEMS[it.k].slot, eq=eqItem(sl); if(!eq||eq===it){ box.hidden=true; return; } box.hidden=false;
  const a=itemTot(it), b=itemTot(eq), ord=Object.keys(STN); const keys=[...new Set([...Object.keys(a),...Object.keys(b)])].sort((x,y)=>ord.indexOf(x)-ord.indexOf(y));
  const h=document.createElement('p'); h.className='ch'; h.textContent='Im Vergleich zu '+ITEMS[eq.k].n; box.append(h); const w=document.createElement('div'); w.className='chips2';
  for(const k of keys){ const dd=(a[k]||0)-(b[k]||0), eps=k==='hp'?.5:.0005; if(Math.abs(dd)<eps) continue; const c=document.createElement('b'); c.className=dd>0?'up':'dn'; c.textContent=(dd>0?'▲ ':'▼ ')+STN[k]+' '+(dd>0?'+':'−')+fv(k,Math.abs(dd)); w.append(c); }
  const s1=itemSpec(it), s2=itemSpec(eq), d1=ITEMS[it.k], d2=ITEMS[eq.k];
  if(s2&&!(d1.sp===d2.sp&&s1>=s2)){ const c=document.createElement('b'); c.className='dn'; c.textContent='✕ Spezial von '+d2.n; w.append(c); }
  if(s1&&!(d1.sp===d2.sp&&s2>=s1)){ const c=document.createElement('b'); c.className='up'; c.textContent='✓ neues Spezial'; w.append(c); }
  if(!w.children.length){ const c=document.createElement('b'); c.className='eq'; c.textContent='gleichwertig'; w.append(c); } box.append(w); }
const isEq=it=>Object.values(META.eq).includes(it.id);
const fuseSame=it=>true;
const jokUse=it=>it.r<=2?Math.min(1,META.joker||0):0;
const fuseMats=it=>META.items.filter(o=>o!==it&&o.r===it.r&&(fuseSame(it)?o.k===it.k:ITEMS[o.k].slot===ITEMS[it.k].slot)&&!isEq(o));
const canFuse=it=>it.r<4&&fuseMats(it).length>=2;
const spentLvl=it=>{ if(!it.l) return 0; let s=0; for(let l=1;l<it.l;l++) s+=lvlCost({l,r:it.r}); return Math.round(s*.7); };
let fuseMain=null, fuseSel=[];
function openFuse(it){ fuseMain=it; fuseSel=fuseMats(it).sort((a,b)=>a.l-b.l||a.m-b.m).slice(0,2); while(fuseSel.length<2&&fuseSel.filter(x=>x==='J').length<jokUse(it)) fuseSel.push('J'); closeItem(); renderFuse(); $('sFuse').hidden=false; }
function renderFuse(){ const it=fuseMain, nr=it.r+1, sn=SLOTS.find(s=>s.id===ITEMS[it.k].slot).n;
  $('fuA').replaceChildren(itemCanvas(it,160)); $('fuA').style.borderColor=RAR[it.r].c;
  $('fuB').replaceChildren(itemCanvas(Object.assign({},it,{r:nr}),160)); $('fuB').style.borderColor=RAR[nr].c;
  const ref=fuseSel.reduce((a,o)=>a+(o==='J'?0:spentLvl(o)),0);
  $('fuT').textContent=ITEMS[it.k].n+' wird '+RAR[nr].n+' (+1 Zusatzwert'+(NSUB[nr]-NSUB[it.r]>1?'e':'')+', höhere Maximalstufe). Wähle 2 weitere '+(fuseSame(it)?ITEMS[it.k].n:SLOTS.find(s=>s.id===ITEMS[it.k].slot).n)+' ('+RAR[it.r].n+') als Material'+(ref?' – 70 % ihrer Aufwertungen bekommst du zurück.':'.');
  const L=$('fuList'); L.innerHTML='';
  for(const o of fuseMats(it).sort((a,b)=>a.l-b.l||a.m-b.m)){ const b=document.createElement('button'); b.className='tile'+(fuseSel.includes(o)?' sel':''); b.style.borderColor=RAR[o.r].c; b.append(itemCanvas(o,128));
    const l=document.createElement('em'); l.textContent='St. '+o.l; b.append(l);
    b.onclick=()=>{ sfx('click'); if(fuseSel.includes(o)) fuseSel=fuseSel.filter(x=>x!==o); else { fuseSel.push(o); if(fuseSel.length>2) fuseSel.shift(); } renderFuse(); }; L.append(b); }
  const used=fuseSel.filter(x=>x==='J').length; for(let k=0;k<jokUse(it);k++){ const b=document.createElement('button'); const on=k<used; b.className='tile joker'+(on?' sel':''); b.innerHTML='<span>Joker</span>';
    b.onclick=()=>{ sfx('click'); if(on){ const i=fuseSel.lastIndexOf('J'); fuseSel.splice(i,1); } else { fuseSel.push('J'); if(fuseSel.length>2) fuseSel.shift(); } renderFuse(); }; L.append(b); }
  const g=$('bFuseGo'); g.disabled=fuseSel.length<2; g.replaceChildren(document.createTextNode(fuseSel.length<2?'Noch '+(2-fuseSel.length)+' wählen':'Fusionieren'),...(ref&&fuseSel.length===2?[document.createTextNode(' +'),gemTag(ref)]:[])); }
function fuseCore(it,mats){ const ref=mats.reduce((a,o)=>a+(o==='J'?0:spentLvl(o)),0);
  META.joker=(META.joker||0)-mats.filter(x=>x==='J').length; for(const o of mats){ const i=META.items.indexOf(o); if(i>=0) META.items.splice(i,1); } META.gems+=ref; it.r++; it.l=Math.min(it.l,RMAX[it.r]);
  const have=new Set(it.sub.map(x=>x[0])), pool=SUBS.filter(x=>!have.has(x[0]));
  while(it.sub.length<NSUB[it.r]&&pool.length){ const [k,a,b]=pool.splice((Math.random()*pool.length)|0,1)[0]; let v=rand(a,b)*(1+.25*it.r); v=k==='hp'?Math.round(v):Math.round(v*1000)/1000; it.sub.push([k,v]); }
  it.sub=it.sub.map(([k,v])=>[k,k==='hp'?Math.round(v*1.15):Math.round(v*1.15*1000)/1000]); return ref; }
function doFuse(){ const it=fuseMain; if(!it||fuseSel.length<2) return; const oldR=it.r; fuseCore(it,fuseSel);
  saveMeta(); fuseSel=[]; $('sFuse').hidden=true; fuseReveal(it,oldR,()=>lobbyTab('gear')); }
// Alles fusionieren: gleiche Gegenstände gleicher Seltenheit, auch in Ketten (3× Gut → Selten). Angelegte nur als Hauptteil, Material = niedrigste Stufen, Hauptteil = angelegt oder höchste Stufe. Keine Joker.
function fuseAllRun(items,apply){ const eq=new Set(Object.values(META.eq||{})), res=[]; let go=true;
  while(go){ go=false; for(let r=0;r<4;r++) for(const k of [...new Set(items.filter(o=>o.r===r).map(o=>o.k))]) for(;;){ const L=items.filter(o=>o.r===r&&o.k===k), mats=L.filter(o=>!eq.has(o.id)).sort((a,b)=>a.l-b.l||(a.m||0)-(b.m||0)), main=L.find(o=>eq.has(o.id))||mats[mats.length-1];
    const m2=mats.filter(o=>o!==main).slice(0,2); if(!main||m2.length<2) break; apply(main,m2); if(!res.includes(main)) res.push(main); go=true; } }
  return res; }
function fuseAllAsk(){ sfx('click'); const cl=META.items.map(o=>Object.assign({},o)); let n=0, ref=0, res=fuseAllRun(cl,(m,ms)=>{ n++; ref+=ms.reduce((a,o)=>a+spentLvl(o),0); for(const o of ms) cl.splice(cl.indexOf(o),1); m.r++; m.l=Math.min(m.l,RMAX[m.r]); });
  if(!n){ toast('Gerade nichts zu fusionieren'); return; } res=res.filter(m=>cl.includes(m)); const by={}; for(const m of res) by[m.r]=(by[m.r]||0)+1;
  info({tag:'Fusion',title:'Alles fusionieren?',imgs:res.slice().sort((a,b)=>b.r-a.r).slice(0,4).map(m=>[itemCanvas(m,72),'']),text:n+(n===1?' Fusion':' Fusionen')+'. Danach hast du '+Object.keys(by).sort((a,b)=>b-a).map(r=>by[r]+' × '+RAR[r].n).join(', ')+'. Angelegte Teile bleiben angelegt, verbraucht werden die Teile mit der niedrigsten Stufe.'+(ref?' Du bekommst '+ref+' Kristalle für ihre Aufwertungen zurück.':''),go:['Abbrechen',null],ok:'Fusionieren',okFn:fuseAllGo}); }
function fuseAllGo(){ const res=fuseAllRun(META.items,(m,ms)=>fuseCore(m,ms)).filter(m=>META.items.includes(m)); saveMeta(); sfx('levelup',{vol:.6}); vibe([20,30,40]); lobbyTab('gear');
  setTimeout(()=>info({tag:'Fusion',title:res.length===1?'1 Gegenstand verbessert':res.length+' Gegenstände verbessert',imgs:res.slice().sort((a,b)=>b.r-a.r).slice(0,4).map(m=>[itemCanvas(m,72),RAR[m.r].n]),text:'Alle möglichen Fusionen sind erledigt.',ok:'Super!'}),250); }
$('bFuseAll').onclick=fuseAllAsk;
$('bRevive').onclick=()=>featherRevive(); /* Pfeilfunktion: featherRevive steht erst in run/ende.js */ for(const id of ['bEndChest','bAgain','bMenu']) $(id).addEventListener('click',()=>{ if(G) G.rvSnap=null; $('bRevive').hidden=true; },true);
$('bFuseGo').onclick=doFuse; $('bFuseX').onclick=()=>{ sfx('click'); $('sFuse').hidden=true; if(fuseMain) openItem(fuseMain); };

/* Truhen im Booster-Stil */
