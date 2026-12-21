'use strict';
// Wildnis: Übersicht (Ausrüstung, Beutel, Vergleich, Stufe, Aufbrechen), Ergebnis nach dem Ausflug, Freischalten per Code.
SCR.push('sWild');
let wSel=null, wDel=null, wShowRes=false;
function wildUnlock(){ const s=wildSave(); s.on=1; wildStore(s); toast('Wildnis (Prototyp) freigeschaltet – zu finden bei den Proben'); if(typeof renderModes==='function') renderModes(); }
function wildCard(L){ if(!wildOn()) return; const s=wildSave(), d=document.createElement('div'); d.className='offer mode wildc'; const ic=itemCanvas({r:4,k:'moon'},128); d.append(ic);
  const tx=document.createElement('div'); tx.innerHTML='<b>Wildnis <i class="wproto">Prototyp</i></b><span class="sd"></span><span class="mrec"></span>';
  tx.children[1].textContent='Freies Gebiet, Gruft und Boss. Beute mit zufälligen Eigenschaften, getrennt von deinem Spielstand.';
  tx.children[2].textContent='Stufe '+s.maxT+' · '+s.wins+' von '+s.runs+' Ausflügen geschafft';
  const b=document.createElement('button'); b.className='btn buy'; b.textContent='Öffnen'; b.onclick=()=>{ audioInit(); sfx('click'); wildOpen(false); }; d.append(tx,b); L.append(d); }
function wildOpen(res){ wShowRes=!!res; wSel=null; wDel=null; wTierSel=wTierSel||wildSave().maxT; wRender(); show('sWild'); $('sWild').scrollTop=0; }
function wFind(s,id){ for(const k of ['w','a','r']) if(s.eq[k]&&s.eq[k].id===id) return {it:s.eq[k],eq:k}; const it=s.bag.find(i=>i.id===id); return it?{it,eq:null}:null; }
function wTile(it,onSel,sel){ const b=document.createElement('button'); b.className='wt'+(sel?' sel':''); b.style.borderColor=RAR[it.r].c; b.append(wCanvas(it,96)); b.onclick=onSel; return b; }
function wRender(){ const s=wildSave();
  // Ergebnis
  const R=$('wRes'); R.hidden=!(wShowRes&&s.last); R.innerHTML='';
  if(!R.hidden){ const L=s.last, h=document.createElement('b'); h.textContent=L.win?'Moderfürst besiegt!':L.room===0?'Gefallen im Wildwald':L.room>=4?'Gefallen beim Moderfürst':'Gefallen in der Gruft ('+L.room+'/3)'; R.append(h);
    const p=document.createElement('p'); p.textContent='Stufe '+L.tier+' · '+fmt(L.t)+' · '+L.k+' besiegt'+(L.win&&s.maxT>L.tier?' · Stufe '+s.maxT+' frei!':''); R.append(p);
    const got=L.got.map(id=>wFind(s,id)).filter(Boolean); const g=document.createElement('div'); g.className='wgrid';
    if(!got.length){ const e=document.createElement('p'); e.textContent='Diesmal keine Beute.'; R.append(e); } else { for(const f of got) g.append(wTile(f.it,()=>{ wSel=f.it.id; wDel=null; wRender(); },wSel===f.it.id)); const e=document.createElement('p'); e.className='wh'; e.textContent='Beute ('+got.length+'), antippen zum Ansehen:'; R.append(e,g); } }
  // Ausrüstung
  const SL=$('wSlots'); SL.innerHTML=''; for(const k of ['w','a','r']){ const it=s.eq[k], c=document.createElement('div'); c.className='wslot';
    if(it) c.append(wTile(it,()=>{ wSel=it.id; wDel=null; wRender(); },wSel===it.id)); else { const e=document.createElement('div'); e.className='wt empty'; e.textContent='–'; c.append(e); }
    const l=document.createElement('span'); l.textContent=WSLOT[k]; c.append(l); SL.append(c); }
  const ag=wildAff(s.eq), sm=$('wSum'); sm.innerHTML=''; const bits=[]; if(ag.B.atk) bits.push('+'+ag.B.atk+' % Angriff'); if(ag.B.hp) bits.push('+'+ag.B.hp+' % Leben'); if(ag.B.crit) bits.push('+'+ag.B.crit+' % Krit');
  for(const k in ag.A) bits.push(AFX[k].n); sm.textContent=bits.length?bits.join(' · '):'Noch nichts angelegt. Ohne Waffe kämpfst du mit deiner normalen Waffe.';
  // Details + Vergleich
  const D=$('wDet'), f=wSel&&wFind(s,wSel); D.hidden=!f; D.innerHTML='';
  if(f){ const it=f.it, top=document.createElement('div'); top.className='wdh'; top.append(wCanvas(it,128)); const tt=document.createElement('div'); const n=document.createElement('b'); n.textContent=wName(it); n.style.color=RAR[it.r].c; const sub=document.createElement('span'); sub.textContent=RAR[it.r].n+' · '+WSLOT[it.slot]+(it.slot==='w'?' ('+WPN[it.wt].n+')':'')+' · Stufe '+it.lv; tt.append(n,sub); top.append(tt); D.append(top);
    const cur=f.eq?null:s.eq[it.slot], ul=document.createElement('ul'); const li=(txt,cls)=>{ const e=document.createElement('li'); e.textContent=txt; if(cls) e.className=cls; ul.append(e); return e; };
    const sv=it.st.atk||it.st.hp||it.st.crit, cv=cur?(cur.st.atk||cur.st.hp||cur.st.crit):0, base=li(wStatTxt(it),'wbase'); if(!f.eq&&sv!==cv){ const q=document.createElement('em'); q.className=sv>cv?'up':'dn'; q.textContent=(sv>cv?' ▲':' ▼')+Math.abs(sv-cv); base.append(q); }
    for(const a of it.af){ const e=li(''); const k=document.createElement('b'); k.textContent=AFX[a.k].n+': '; e.append(k,AFX[a.k].d(a.v)); }
    if(!it.af.length) li('Keine besonderen Eigenschaften','wnone'); D.append(ul);
    if(cur&&!f.eq){ const c=document.createElement('p'); c.className='wcmp'; c.textContent='Angelegt: '+wName(cur)+' ('+RAR[cur.r].n+')'+(cur.af.length?' – '+cur.af.map(a=>AFX[a.k].n).join(', '):''); D.append(c); }
    const row=document.createElement('div'); row.className='row';
    const b1=document.createElement('button'); b1.className='btn alt'; b1.textContent=f.eq?'Ablegen':'Anlegen'; b1.onclick=()=>{ sfx('click'); const S2=wildSave(), g=wFind(S2,it.id); if(!g) return;
      if(g.eq){ if(S2.bag.length>=WBAG){ toast('Beutel voll'); return; } S2.eq[g.eq]=null; S2.bag.unshift(g.it); } else { const old=S2.eq[it.slot]; S2.bag=S2.bag.filter(i=>i.id!==it.id); S2.eq[it.slot]=g.it; if(old) S2.bag.unshift(old); sfx('pick',{vol:.6}); }
      wildStore(S2); wRender(); }; row.append(b1);
    if(!f.eq){ const b2=document.createElement('button'); b2.className='btn alt'; b2.textContent=wDel===it.id?'Wirklich?':'Zerlegen'; b2.onclick=()=>{ sfx('click'); if(wDel!==it.id){ wDel=it.id; wRender(); return; } const S2=wildSave(); S2.bag=S2.bag.filter(i=>i.id!==it.id); wildStore(S2); wSel=null; wDel=null; wRender(); }; row.append(b2); }
    D.append(row); }
  // Beutel
  const BG=$('wBag'); BG.innerHTML=''; $('wBagN').textContent='('+s.bag.length+' / '+WBAG+')';
  if(!s.bag.length){ const e=document.createElement('p'); e.className='wh'; e.textContent='Leer. Beute findest du in Lagern, bei Elite-Gegnern, im Geheimversteck und beim Boss.'; BG.append(e); }
  for(const it of s.bag) BG.append(wTile(it,()=>{ wSel=it.id; wDel=null; wRender(); },wSel===it.id));
  // Stufe
  wTierSel=clamp(wTierSel||s.maxT,1,s.maxT); $('wTier').textContent='Stufe '+wTierSel+(wTierSel>1?' · Gegner +'+Math.round(18*(wTierSel-1))+' % Leben':''); $('wTm').disabled=wTierSel<=1; $('wTp').disabled=wTierSel>=s.maxT;
}
$('wTm').onclick=()=>{ sfx('click'); wTierSel=Math.max(1,wTierSel-1); wRender(); };
$('wTp').onclick=()=>{ sfx('click'); wTierSel=Math.min(wildSave().maxT,wTierSel+1); wRender(); };
$('wGo').onclick=()=>{ audioInit(); sfx('click'); newRun(0,'wild'); };
$('wBack').onclick=()=>{ sfx('click'); toMenu(); };
