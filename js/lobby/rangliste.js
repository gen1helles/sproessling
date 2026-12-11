'use strict';
// Freundes-Rangliste (rk*), Kronen, Profil-Vergleich, Import/Export
const RKC=['#ffd23f','#cfd8e2','#d08a4a'], RKAV=['#e0604a','#4f97f0','#5fc46a','#a46cf0','#e09a2a','#2ab0a0'];
function rkId(){ if(!META.pid){ META.pid=Math.random().toString(36).slice(2,8)+Date.now().toString(36).slice(-3); saveMeta(); } return META.pid; }
function rkMeData(){ const mb=META.mb||{}, w=META.wkp||{}, pt=Math.round((META.ptEst||0)+(META.pt||0));
  return {v:1,i:rkId(),n:META.pname||'Spieler',t:Date.now(),c:CHAPTERS.map((_,ci)=>{ const b=chBest(ci); return b.wins?[Math.round((b.time||0)*10),b.glut||0,b.med||0,b.hwins||0]:0; }),
    h:mb.rushT?[mb.rushN||0,Math.round(mb.rushT*10)]:0,a:mb.arena||0,w:w.id?[w.id,w.best||0,Math.round((w.t||0)*10)]:0,
    s:[META.wl||1,pt,beatenCh().length,(META.items||[]).filter(x=>x.r>=4).length,Object.keys(META.ach||{}).length]}; }
function rkHash(t){ let h=7; for(let i=0;i<t.length;i++) h=(h*31+t.charCodeAt(i))>>>0; return (h%1679616).toString(36).padStart(4,'0'); }
function rkEncode(){ const j=JSON.stringify(rkMeData()), b=btoa(unescape(encodeURIComponent(j))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); return 'SPRR1.'+b+'.'+rkHash(b); }
function rkDecode(t){ const m=String(t||'').replace(/\s+/g,'').match(/SPRR1\.([A-Za-z0-9_-]+)\.([a-z0-9]{4})/); if(!m) return {err:'Kein Ranglisten-Code gefunden.'}; if(rkHash(m[1])!==m[2]) return {err:'Der Code ist unvollständig. Bitte komplett kopieren.'};
  try{ let b=m[1].replace(/-/g,'+').replace(/_/g,'/'); while(b.length%4) b+='='; const d=JSON.parse(decodeURIComponent(escape(atob(b)))); if(!d||!d.i||!Array.isArray(d.c)) throw 0; return {d}; }catch(_){ return {err:'Der Code ist beschädigt.'}; } }
function rkName(then){ if(META.pname) return then(); const n=(prompt('Unter welchem Namen sollen dich deine Freunde sehen?','')||'').trim().slice(0,14); if(!n) return; META.pname=n; saveMeta(); then(); }
function rkShare(){ rkName(()=>{ const c=rkEncode(), t='Meine Sprössling-Bestzeiten ('+META.pname+'). Füge den Code im Spiel unter Proben → Rangliste ein:\n'+c; META.rkSent=Date.now(); saveMeta();
  if(navigator.share) navigator.share({text:t}).catch(()=>{}); else if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(()=>toast('Code kopiert – schick ihn deinen Freunden!'),()=>prompt('Kopieren:',t)); else prompt('Kopieren:',t); sfx('pick',{vol:.5}); }); }
/* Werte je Person; Zeiten in Zehntelsekunden im Code */
function rkPeople(){ const me=rkMeData(); me.me=true; return [me,...Object.values(META.fr||{})]; }
function rkChVal(p,ci,cat){ const c=p.c&&p.c[ci]; if(!c) return 0; return cat==='glut'?c[1]||0:cat==='hard'?c[3]||0:(c[0]||0)/10; }
function rkBoard(vals,low){ const L=vals.filter(r=>r.v>0); L.sort((a,b)=>low?a.v-b.v:b.v-a.v); return L; }
function rkRows(ci,cat){ return rkBoard(rkPeople().map(p=>({p,v:rkChVal(p,ci,cat),m:(p.c&&p.c[ci]&&p.c[ci][2])||0})),cat==='time'); }
const rkFmt=(v,cat)=>cat==='time'?fmt(v):cat==='glut'?'🔥 '+v:cat==='arena'?'Runde '+v:cat==='week'?(v>=1e5?'geschafft':'Raum '+v):v+'×';
const rkAv=p=>RKAV[[...(p.i||'x')].reduce((a,c)=>a+c.charCodeAt(0),0)%RKAV.length];
function rankStrip(ci){ const box=$('rankL'); box.innerHTML=''; if(!Object.keys(META.fr||{}).length) return; const R=rkRows(ci,'time'); if(!R.length) return;
  R.slice(0,3).forEach((r,k)=>{ const d=document.createElement('span'); d.className='rk'+(r.p.me?' me':''); d.style.setProperty('--c',RKC[k]); d.innerHTML='<i></i><span></span>'; d.children[0].textContent=k+1; d.children[1].textContent=r.p.n+' · '+fmt(r.v); box.append(d); });
  box.onclick=()=>{ sfx('click'); openRank(ci,'time'); }; }
function rkList(R,cat,low){ const L=$('rkList'); L.innerHTML=''; const mine=R.findIndex(r=>r.p.me);
  R.forEach((r,k)=>{ const d=document.createElement('div'); d.className='rkr'+(r.p.me?' me':'')+(k===0?' p1':''); d.style.setProperty('--c',RKC[k]||'#e8e0d0'); d.style.animationDelay=(k*.06)+'s';
    const i=document.createElement('i'); i.textContent=k===0?'👑':k+1; const av=document.createElement('span'); av.className='av'; av.style.background=rkAv(r.p); av.textContent=(r.p.n||'?')[0].toUpperCase();
    const nm=document.createElement('div'); nm.innerHTML='<b></b><small></small>'; nm.children[0].textContent=r.p.n+(r.p.me?' (du)':''); nm.children[1].textContent=r.sub||(r.m?MED[r.m]+'-Medaille':'');
    const v=document.createElement('div'); v.className='v'; v.textContent=r.txt||rkFmt(r.v,cat); if(!r.p.me&&mine>=0&&low){ const sm=document.createElement('small'); const df=r.v-R[mine].v; sm.textContent=(df<0?'−':'+')+fmt(Math.abs(df)); v.append(sm); }
    d.append(i,av,nm,v); L.append(d); });
  if(!R.length){ const e=document.createElement('p'); e.className='note2'; e.textContent='Noch keine Einträge.'; L.append(e); } }
function rkTabs(list,cur,go){ const T=$('rkTabs'); T.innerHTML=''; for(const [k,n] of list){ const b=document.createElement('button'); b.textContent=n; if(k===cur) b.className='on'; b.onclick=()=>{ sfx('click'); go(k); }; T.append(b); } }
function rkNote(){ const fr=Object.values(META.fr||{}); $('rkNote').textContent=fr.length?'Stand: '+fr.map(p=>p.n+' '+rkAgo(p.t)).join(' · '):'Füge Freunde über ihren Code hinzu (Einstellungen oder Proben → Rangliste).'; }
function openRank(ci,cat){ $('rkT').textContent='Kapitel '+(ci+1)+' · Rangliste'; rkTabs([['time','Bestzeit'],['glut','Glut'],['hard','Albtraum']],cat,k=>openRank(ci,k)); rkList(rkRows(ci,cat),cat,cat==='time'); rkNote(); $('sRank').hidden=false; }
/* Kronen: Platz 1 je Kapitel (Bestzeit, Glut) + Hüterprobe + Wellenprobe; Wochen-Duell zählt extra */
function rkCrowns(){ const P=rkPeople(), n={}; const give=R=>{ if(R.length>1||(R.length===1&&P.length>1)){ if(R[0]) n[R[0].p.i]=(n[R[0].p.i]||0)+1; } };
  CHAPTERS.forEach((_,ci)=>{ give(rkRows(ci,'time')); give(rkRows(ci,'glut')); }); give(rkProbe('rush')); give(rkProbe('arena')); return P.map(p=>({p,v:n[p.i]||0})).sort((a,b)=>b.v-a.v); }
function rkProbe(k){ const P=rkPeople(), wk=weekId();
  if(k==='rush') return rkBoard(P.map(p=>({p,v:p.h?p.h[1]/10:0,sub:p.h?p.h[0]+' Hüter':''})),true).sort((a,b)=>(b.p.h[0]-a.p.h[0])||(a.v-b.v));
  if(k==='arena') return rkBoard(P.map(p=>({p,v:p.a||0})),false);
  return rkBoard(P.map(p=>{ const w=p.w&&p.w[0]===wk?p.w:null; return {p,v:w?(w[1]>=12&&w[2]?1e5+1e5-w[2]:w[1]):0,txt:w?(w[1]>=12&&w[2]?fmt(w[2]/10):'Raum '+w[1]+' / 12'):''}; }),false); }
function openRankHub(k){ $('rkT').textContent='Rangliste'; rkTabs([['crown','Kronen'],['rush','Hüterprobe'],['arena','Wellenprobe'],['week','Woche'],['prof','Profil']],k,openRankHub);
  if(k==='crown'){ rkList(rkCrowns().map(r=>Object.assign(r,{txt:'👑 '+r.v,sub:r.v===1?'1 Platz 1':r.v+' × Platz 1'})),'n',false); }
  else if(k==='prof') rkProfile();
  else { const R=rkProbe(k); rkList(R,k==='rush'?'time':k,k==='rush'); if(k==='week'){ const e=document.createElement('p'); e.className='note2'; e.textContent='Wochen-Duell: Wochenprobe, gleiche Karte für alle. Startet jeden Montag neu.'; $('rkList').append(e); } }
  rkNote(); $('sRank').hidden=false; }
function rkProfile(){ const L=$('rkList'); L.innerHTML=''; const P=rkPeople(), rows=[['Heldenstufe',0],['Spielzeit',1],['Kapitel geschafft',2],['Legendäre Teile',3],['Erfolge',4]], t=document.createElement('table'); t.className='rkprof';
  const hr=t.insertRow(); hr.insertCell().textContent=''; for(const p of P){ const th=document.createElement('th'); th.textContent=p.me?'Du':p.n; if(!p.me){ const x=document.createElement('button'); x.className='rkx'; x.textContent='×'; x.title='Entfernen'; x.onclick=()=>{ if(!confirm(p.n+' aus der Rangliste entfernen?')) return; delete META.fr[p.i]; saveMeta(); openRankHub('prof'); renderHome(); }; th.append(x); } hr.append(th); }
  for(const [n,k] of rows){ const r=t.insertRow(); r.insertCell().textContent=n; const vs=P.map(p=>(p.s||[])[k]||0), mx=Math.max(...vs); P.forEach((p,q)=>{ const c=r.insertCell(); const v=vs[q]; c.textContent=k===1?Math.floor(v/3600)+' h':v; if(v===mx&&P.length>1&&v>0) c.className='b'; }); }
  L.append(t); }
/* Nach dem Run: Platz in der Freundes-Rangliste verbessert? → Knopf „Code schicken“ im Endbildschirm */
function rkClimb(ci,t0,t1,g0,g1){ const fr=Object.values(META.fr||{}); if(!fr.length) return ''; const pl=(v,cat)=>!v?fr.length+2:1+fr.filter(f=>{ const x=rkChVal(f,ci,cat); return x&&(cat==='time'?x<v:x>v); }).length;
  if(t1&&t1!==t0&&pl(t1,'time')<pl(t0,'time')) return 'Platz '+pl(t1,'time')+' in Kapitel '+(ci+1);
  if(g1>g0&&pl(g1,'glut')<pl(g0,'glut')) return 'Glut-Platz '+pl(g1,'glut')+' in Kapitel '+(ci+1); return ''; }
$('bEndRank').onclick=()=>{ rkShare(); $('bEndRank').hidden=true; };
function rkAgo(t){ const d=Math.floor((Date.now()-t)/864e5); return d<=0?'heute':d===1?'gestern':'vor '+d+' Tagen'; }
/* Einfügen: Überholt-Meldung (Platzwechsel holt Spieler zurück) */
function rkImport(t){ const r=rkDecode(t); if(r.err) return r.err; const d=r.d; if(d.i===rkId()) return 'Das ist dein eigener Code.';
  META.fr=META.fr||{}; const old=META.fr[d.i], me=rkMeData(); META.fr[d.i]=d; saveMeta(); const msg=[];
  CHAPTERS.forEach((ch,ci)=>{ const ft=rkChVal(d,ci,'time'), mt=rkChVal(me,ci,'time'), ot=old?rkChVal(old,ci,'time'):0; if(ft&&mt&&ft<mt&&!(ot&&ot<mt)) msg.push('Kapitel '+(ci+1)+': '+fmt(ft)+' (du '+fmt(mt)+')');
    const fg=rkChVal(d,ci,'glut'), mg=rkChVal(me,ci,'glut'), og=old?rkChVal(old,ci,'glut'):0; if(fg>mg&&!(og>mg)) msg.push('Kapitel '+(ci+1)+': Glut '+fg+' (du '+mg+')'); });
  if(msg.length) info({tag:'Rangliste',title:d.n+' hat dich überholt!',text:msg.slice(0,4).join(' · ')+(msg.length>4?' · und '+(msg.length-4)+' weitere':'')+'. Hol dir die Plätze zurück!',ok:'Na warte!'});
  else toast((old?'Stand von ':'Neu in der Rangliste: ')+d.n); sfx('bell',{vol:.5,rate:1.3}); renderHome(); rkHubRender(); return null; }
function rkHubRender(){ const H=$('rkHub'); if(!H) return; H.innerHTML=''; const box=document.createElement('div'); box.className='rkhub'; const fr=Object.keys(META.fr||{}).length;
  const p=document.createElement('p'); p.className='note2'; p.style.margin='0'; p.textContent=fr?'Wer hält die meisten Platz 1?':'Teile deinen Code mit Freunden und füge ihren ein. Dann siehst du unter jedem Kapitel, wer vorne liegt.'; box.append(p);
  if(fr){ const c=document.createElement('div'); c.className='crw'; for(const r of rkCrowns()){ const s=document.createElement('span'); s.textContent='👑 '+r.v+' '+(r.p.me?'Du':r.p.n); c.append(s); } box.append(c); }
  const row=document.createElement('div'); row.className='row2'; for(const [n,fn] of [['Code teilen',rkShare],['Code einfügen',rkInOpen],...(fr?[['Rangliste',()=>openRankHub('crown')]]:[])]){ const b=document.createElement('button'); b.className='btn alt'; b.textContent=n; b.onclick=()=>{ sfx('click'); fn(); }; row.append(b); } box.append(row); H.append(box); }
function rkInOpen(){ $('rkTxt').value=''; $('rkErr').textContent=''; $('bRkPaste').hidden=!(navigator.clipboard&&navigator.clipboard.readText); $('sRkCode').hidden=false; }
$('bRkGo').onclick=()=>{ const e=rkImport($('rkTxt').value); if(e){ $('rkErr').textContent=e; sfx('close'); return; } $('sRkCode').hidden=true; };
$('bRkX').onclick=()=>{ sfx('click'); $('sRkCode').hidden=true; };
$('bRkPaste').onclick=()=>{ navigator.clipboard.readText().then(t=>{ $('rkTxt').value=t||''; },()=>toast('Bitte lang drücken und „Einfügen“ wählen.')); };
$('bRkOut').onclick=()=>rkShare(); $('bRkIn').onclick=()=>{ sfx('click'); rkInOpen(); };
$('bRkClose').onclick=()=>{ sfx('click'); $('sRank').hidden=true; };
$('bRkShare').onclick=()=>rkShare();
