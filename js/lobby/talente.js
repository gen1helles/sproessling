'use strict';
// Talente (renderTal), Einstellungen, Feedback kopieren, Sichern/Laden, DEV-Codes
let talBusy=false;
function renderTal(){
  const G2=$('talGrid'); G2.innerHTML='';
  const mo=mstOpen(), sn=META.seen||{}; if(mo&&!sn.mst) infoOnce('mst',{tag:'Freigeschaltet!',title:'Meister-Talente',text:'Du hast 5 Talente gemeistert. Drei neue Talente mit je 10 Stufen warten: Bosstöter, Wucht und Zähes Holz.',ok:'Super!'}); else if(awkN()&&!sn.awk) infoOnce('awk',{tag:'Erwacht!',title:'Erwachte Talente',imgs:[[iconCanvas('atk','s',112),'']],text:'Alle Talente sind gemeistert. Kraft, Zähigkeit, Schnelligkeit, Glück, Erholung und Gier erwachen und lassen sich weiter ausbauen. Erwachte Stufen sind teurer und leuchten golden.',ok:'Weiter geht’s!'}); else if(awkM()) infoOnce('awkm',{tag:'Erwacht!',title:'Meister erwacht',text:'Alle Meister-Talente sind auf 10. Sie lassen sich jetzt bis Stufe 15 ausbauen.',ok:'Super!'});
  TAL.forEach((t,i)=>{ if(t.mst&&i===TAL.findIndex(q=>q.mst)){ const h=document.createElement('h4'); h.className='msth'; h.textContent=mo?'Meister-Talente':'Meister-Talente · ab 5 × MAX'; G2.append(h); }
    const lk=t.mst&&!mo, l=tl(t.id), d=document.createElement('button'); d.className='tcard'+(l>=tMax(t)?' max':'')+(l>=t.max&&tMax(t)>t.max?' awk':'')+(i===talSel?' hi':'')+(t.mst?' mst':'')+(lk?' lock':''); d.id='tc'+i;
    d.append(iconCanvas(t.ic,t.cat,112)); const n=document.createElement('b'); n.textContent=t.n; const lv=document.createElement('em'); lv.textContent=lk?'🔒':l>=tMax(t)?'MAX':'St. '+l+'/'+tMax(t); d.append(n,lv);
    d.onclick=()=>{ sfx('click'); talSel=i; renderTal(); }; G2.append(d); });
  const t=TAL[talSel], l=tl(t.id), mx=l>=tMax(t), c=talCostOf(t), lk=t.mst&&!mo;
  $('talInfo').textContent=lk?t.n+': '+t.d(1)+' pro Stufe. Wird frei, sobald 5 Talente auf MAX sind.':t.n+': '+(l?t.d(l):'noch nicht gelernt')+(mx?' (Maximum)':' → nächste Stufe: '+t.d(l+1));
  $('bTalRoll').replaceChildren(document.createTextNode(lk?'Gesperrt':mx?'Maximal':'Aufwerten '),...(mx||lk?[]:[gemTag(c)])); $('bTalRoll').disabled=lk||mx||META.gems<c;
  $('bTalRoll').onclick=()=>{ const t=TAL[talSel], c=talCostOf(t); if(tl(t.id)>=tMax(t)||META.gems<c||(t.mst&&!mstOpen())) return; META.gems-=c; META.tal[t.id]=tl(t.id)+1; saveMeta(); MS=metaStats(); sfx('levelup',{vol:.6}); vibe(20);
    $('lGems').replaceChildren(gemTag(META.gems)); renderTal(); const e=$('tc'+talSel); if(e) e.classList.add('won'); };
  $('talSum').textContent='Gelernte Stufen: '+talTotal();
  const kg=$('kodGrid'); kg.innerHTML=''; let n=0;
  for(const s of SK){ const u=skUnl(s.id); if(u) n++; const d=document.createElement('button'); d.className='kd'+(s.req?' syn':'');
    if(u) d.append(iconCanvas(s.id,s.cat,96)); else { const c=document.createElement('canvas'); c.width=c.height=96; const g=c.getContext('2d'); g.fillStyle=s.req?'#3a2a50':'#2a3140'; g.fillRect(0,0,96,96); g.font='700 48px Fredoka, sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillStyle='#7b869a'; g.fillText('?',48,52); d.append(c); }
    d.onclick=()=>{ sfx('click'); $('kodInfo').textContent=u?s.n+(s.req?' (Synergie aus '+SKM[s.req[0]].n+' + '+SKM[s.req[1]].n+')':'')+': '+(typeof s.d==='function'?s.d(1):s.d):s.req?'Geheime Synergie – entdecke zuerst beide Fähigkeiten, aus denen sie besteht.':'Noch unentdeckt. Taucht '+(SK_TIER[s.id]>0?'ab Kapitel '+(SK_TIER[s.id]+1)+' ':'')+'in Runs als Entdeckung auf – oder beim ersten Sieg in einem Kapitel.'; };
    kg.append(d); }
  $('kodSum').textContent=n+' von '+SK.length+' entdeckt (inkl. Synergien)';
}
async function rollTalent(){
  const c=talCost(); if(talBusy||META.gems<c) return; const pool=TAL.map((t,i)=>({t,i})).filter(x=>tl(x.t.id)<tMax(x.t)); if(!pool.length) return;
  talBusy=true; META.gems-=c; saveMeta(); $('lGems').replaceChildren(gemTag(META.gems)); $('bTalRoll').disabled=true;
  let sum=0; for(const p of pool) sum+=p.t.w; let r=Math.random()*sum, win=pool[0]; for(const p of pool){ r-=p.t.w; if(r<=0){ win=p; break; } }
  const order=pool.map(p=>p.i); let idx=(Math.random()*order.length)|0, delay=55; const steps=14+((Math.random()*order.length)|0);
  for(let s=0;s<steps||order[idx%order.length]!==win.i;s++){ idx++; const cur=order[idx%order.length];
    document.querySelectorAll('.tcard').forEach(e=>e.classList.remove('hi')); $('tc'+cur).classList.add('hi'); tone(500+(s%2)*80,.04,'square',.025);
    await wait(delay); if(s>steps*.5) delay=Math.min(300,delay*1.17); if(s>60) break; }
  META.tal[win.t.id]=tl(win.t.id)+1; saveMeta(); sfx('levelup',{vol:.6}); vibe(30);
  const el=$('tc'+win.i); el.classList.add('won'); $('talInfo').textContent=win.t.n+' ist jetzt Stufe '+tl(win.t.id)+': '+win.t.d(tl(win.t.id));
  await wait(900); talBusy=false; renderTal(); $('tc'+win.i).classList.add('won2');
}

for(const t of ['home','shop','gear','tal']) $('t_'+t).onclick=()=>{ if(t!==tab) sfx('click'); lobbyTab(t); };
$('bSort').onclick=()=>{ sortBy=sortBy==='rar'?'slot':'rar'; renderGear(); };
$('homeChests').onclick=$('shopChests').onclick=()=>openChests(META.chests,()=>lobbyTab(tab));
$('bSet').onclick=()=>{ sfx('open',{vol:.4}); $('ptSet').textContent='Spielzeit: '+ptText(); $('sSet').hidden=false; };
$('bFb').onclick=()=>{ const t=fbText(); const done=()=>{ META.fbSent=fbLast; saveMeta(); $('fbInfo').textContent='Kopiert! Einfach per Nachricht an Lukas schicken.'; sfx('pick',{vol:.5}); };
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done,()=>{ prompt('Kopieren:',t); }); else prompt('Kopieren:',t); };
/* Spielstand übertragen: Sichern liefert immer den echten Spielstand (auch während eines Test-Profils). */
const BAKK=['meta','best','run'];
function realSave(){ const o={}; for(let i=0;i<localStorage.length;i++){ const k=localStorage.key(i); if(k&&k.startsWith('spr_')&&!k.startsWith('spr_bak_')) o[k]=localStorage.getItem(k); }
  const bm=localStorage.getItem('spr_bak_meta'); if(META.dev&&bm) for(const k of BAKK){ const v=localStorage.getItem('spr_bak_'+k); if(v&&v!=='null') o['spr_'+k]=v; else delete o['spr_'+k]; }
  return o; }
/* Code-Formate: SPR1 = Base64 (alt, bleibt lesbar), SPR2 = deflate-raw + Base64url (kürzer). */
function saveObj(o){ try{ if(!o||typeof o.spr_meta!=='string') return null; let M=JSON.parse(o.spr_meta);
    if(M&&M.dev&&o.spr_bak_meta){ for(const k of BAKK){ const v=o['spr_bak_'+k]; if(v&&v!=='null') o['spr_'+k]=v; else delete o['spr_'+k]; } M=JSON.parse(o.spr_meta); }
    for(const k of Object.keys(o)) if(!k.startsWith('spr_')||k.startsWith('spr_bak_')) delete o[k];
    if(!M||typeof M!=='object'||!Array.isArray(M.items)) return null; let B={}; try{ B=JSON.parse(o.spr_best||'{}')||{}; }catch(_){}
    return {o,M,B}; }catch(_){ return null; } }
function saveParse(c){ c=(c||'').replace(/\s+/g,''); const i=c.indexOf('SPR1:'); if(i<0) return null;
  try{ return saveObj(JSON.parse(decodeURIComponent(escape(atob(c.slice(i+5)))))); }catch(_){ return null; } }
const b64u=u8=>{ let s=''; for(let i=0;i<u8.length;i+=8192) s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192)); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); };
const unb64u=t=>{ t=t.replace(/-/g,'+').replace(/_/g,'/'); while(t.length%4) t+='='; const s=atob(t), u=new Uint8Array(s.length); for(let i=0;i<s.length;i++) u[i]=s.charCodeAt(i); return u; };
const zPipe=async(u8,S)=>new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(S)).arrayBuffer());
const zOk=()=>typeof CompressionStream==='function'&&typeof DecompressionStream==='function'&&typeof Response==='function'&&typeof Blob==='function';
async function saveEncode(obj){ const js=JSON.stringify(obj), old='SPR1:'+btoa(unescape(encodeURIComponent(js)));
  if(!zOk()) return old;
  try{ const code='SPR2:'+b64u(await zPipe(new TextEncoder().encode(js),new CompressionStream('deflate-raw')));
    const P=await saveParseA(code); if(P&&JSON.stringify(P.o)===JSON.stringify(saveObj(JSON.parse(js)).o)&&code.length<old.length) return code; }catch(_){}
  return old; }
async function saveParseA(c){ c=(c||'').replace(/\s+/g,''); const i=c.indexOf('SPR2:'); if(i<0||(c.indexOf('SPR1:')>=0&&c.indexOf('SPR1:')<i)) return saveParse(c);
  if(!zOk()) return null;
  try{ const u=await zPipe(unb64u(c.slice(i+5)),new DecompressionStream('deflate-raw')); return saveObj(JSON.parse(new TextDecoder().decode(u))); }catch(_){ return null; } }
function saveSum(M,B){ let w=B.wins?1:0; for(let i=2;i<=CHAPTERS.length;i++) if(B['c'+i]&&B['c'+i].wins) w++;
  return w+' von '+CHAPTERS.length+' Kapiteln geschafft · '+(M.gems|0)+' Kristalle · Stufe '+(M.wl||1)+' · '+(M.items||[]).length+' Gegenstände'+(M.dev?' · Test-Profil':''); }
let svMode='out', svData=null;
function svOpen(mode){ svMode=mode; svData=null; const out=mode==='out', T=$('svTxt'); $('svT').textContent=out?'Spielstand sichern':'Spielstand laden';
  T.readOnly=out; $('svSum').hidden=true; $('svSum').className='note2'; $('svPaste').hidden=out||!(navigator.clipboard&&navigator.clipboard.readText); $('svGo').textContent=out?'Kopieren':'Übernehmen'; $('svGo').disabled=true; $('svGo').dataset.ok='';
  $('svFile').textContent=out?'Als Datei sichern':'Aus Datei laden'; $('svFile').disabled=out;
  if(out){ T.value='Code wird erstellt …';
    $('svInfo').textContent=(META.dev&&localStorage.getItem('spr_bak_meta')?'Du nutzt gerade ein Test-Profil. Gesichert wird trotzdem dein echter Spielstand. ':'')+'Code kopieren und im anderen Browser unter „Laden“ einfügen.';
    saveEncode(realSave()).then(async code=>{ if(svMode!=='out') return; T.value=code; $('svFile').disabled=false; $('svGo').disabled=false; const P=await saveParseA(code); if(P){ $('svSum').textContent=saveSum(P.M,P.B); $('svSum').hidden=false; } T.focus(); T.select(); }); }
  else { T.value=''; T.placeholder='Code hier einfügen (beginnt mit SPR)'; $('svInfo').textContent='Der Code ersetzt den Spielstand in diesem Browser.'; }
  $('sSave').hidden=false; }
let svTok=0;
async function svCheck(){ const v=$('svTxt').value.trim(), tk=++svTok; svData=null; const sm=$('svSum'); $('svGo').disabled=true; $('svGo').dataset.ok=''; $('svGo').textContent='Übernehmen';
  if(!v){ sm.hidden=true; return; } const d=await saveParseA(v); if(tk!==svTok) return; svData=d; $('svGo').disabled=!d; sm.hidden=false; sm.className='note2'+(d?'':' bad');
  sm.textContent=d?'Gefunden: '+saveSum(d.M,d.B):'Code ungültig oder unvollständig – bitte komplett kopieren.'; }
$('svFile').onclick=()=>{ if(svMode==='out'){ const T=$('svTxt'); if(!T.value.startsWith('SPR')) return; const a=document.createElement('a'), u=URL.createObjectURL(new Blob([T.value],{type:'text/plain'})); a.href=u; a.download='sproessling-spielstand.txt'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(u),4000); sfx('pick',{vol:.5}); $('svInfo').textContent='Datei gespeichert. Zum Laden im anderen Browser „Aus Datei laden“ wählen.'; }
  else $('svPick').click(); };
$('svPick').onchange=e=>{ const f=e.target.files&&e.target.files[0]; e.target.value=''; if(!f) return; if(f.size>8e6){ toast('Datei zu groß.'); return; } const r=new FileReader(); r.onload=()=>{ $('svTxt').value=String(r.result||''); svCheck(); }; r.onerror=()=>toast('Datei konnte nicht gelesen werden.'); r.readAsText(f); };
$('svTxt').addEventListener('input',()=>{ if(svMode==='in') svCheck(); });
$('svPaste').onclick=()=>{ navigator.clipboard.readText().then(t=>{ $('svTxt').value=t||''; svCheck(); },()=>toast('Bitte lang drücken und „Einfügen“ wählen.')); };
$('svClose').onclick=()=>{ sfx('close',{vol:.4}); $('sSave').hidden=true; };
$('svGo').onclick=()=>{ const T=$('svTxt');
  if(svMode==='out'){ const done=()=>{ $('svInfo').textContent='Kopiert! Irgendwo sicher ablegen (z. B. Notiz) und im anderen Browser unter „Laden“ einfügen.'; sfx('pick',{vol:.5}); };
    T.focus(); T.select(); if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(T.value).then(done,()=>{ try{ if(document.execCommand('copy')) done(); }catch(_){} }); else { try{ if(document.execCommand('copy')) done(); }catch(_){} } return; }
  if(!svData) return; const ab=$('svGo'); if(ab.dataset.ok!=='1'){ ab.dataset.ok='1'; ab.textContent='Wirklich ersetzen?'; return; } ab.dataset.ok='';
  saveLock=true; try{ for(const k of Object.keys(localStorage)) if(k.startsWith('spr_')) localStorage.removeItem(k); for(const k in svData.o) localStorage.setItem(k,svData.o[k]);
    if(localStorage.getItem('spr_meta')!==svData.o.spr_meta) throw 0; sessionStorage.setItem('sprLoaded',saveSum(svData.M,svData.B)); }catch(_){ saveLock=false; toast('Speichern fehlgeschlagen – Browser-Speicher voll oder gesperrt.'); return; }
  location.reload(); };
$('bSaveOut').onclick=()=>{ sfx('open',{vol:.4}); svOpen('out'); };
$('bSaveIn').onclick=()=>{ sfx('open',{vol:.4}); svOpen('in'); };
try{ const l=sessionStorage.getItem('sprLoaded'); if(l){ sessionStorage.removeItem('sprLoaded'); setTimeout(()=>toast('Spielstand geladen: '+l,4000),900); } }catch(_){}
function devProfile(ch){ const w=ch-1, b={room:10,wins:w>=1?1:0,time:220,gems:0,kills:0,total:20000};
  for(let i=2;i<=CHAPTERS.length;i++) b['c'+i]=i<=w?{room:i>=2?20:10,wins:1,time:420}:{room:0,wins:0,time:0};
  const lw=Math.max(0,w), r=Math.min(4,[0,0,1,1,2,2,3,3,3,3,3,3,3,3,3,3][lw]||0), lv=Math.min(RMAX[r],1+lw);
  const M={intro:1,hint1:1,gems:4000+1500*lw,items:[],eq:{},tal:{},iid:0,boss1:lw>0,chests:[],ms:{},pity:0,wgift:1,chars:['sprout','wanderer'],cl:{sprout:1+lw,wanderer:1+lw},char:'sprout',
    wpns:['bow','sickle','staff','blades'].slice(0,1+Math.min(3,lw)),weapon:'bow',sk:Object.keys(SK_TIER).filter(id=>SK_TIER[id]<=Math.min(2,lw-1)),wl:3+2*lw,xp:0,dev:ch,seen:{cu1:1,fgift:1,rf:1,chal:1,chalfair:1,mst:1,awk:1,awkm:1,risk:1,glut:1,k11:1,k12:1,wb:1},fb:[],chap:Math.min(CHAPTERS.length-1,lw),tw:{}};
  for(const t of TAL) if(t.id!=='vision'&&!t.mst) M.tal[t.id]=Math.min(t.max,Math.round(lw*t.max/10));
  const add=(k,eq)=>{ const it={id:++M.iid,k,r,l:lv,m:1,sub:[]}; M.items.push(it); if(eq) M.eq[ITEMS[k].slot]=it.id; };
  for(const sl of ['cloak','mask','charm','ring']){ const ks=Object.keys(ITEMS).filter(k=>ITEMS[k].slot===sl); add(pick(ks),true); }
  for(const wt of M.wpns){ const ks=Object.keys(ITEMS).filter(k=>ITEMS[k].slot==='bow'&&WT(k)===wt); add(pick(ks),wt==='bow'); }
  return {M,b}; }
$('bCode').onclick=()=>{ const c=(prompt('Code eingeben:')||'').trim().toUpperCase(); if(!c) return; if(c==='WILDNIS'){ wildUnlock(); return; } const m=c.match(/^DEV([1-9]|1[0-9])$/);
  if(m){ const ch=Math.min(CHAPTERS.length,+m[1]); if(!META.dev){ saveMeta(); for(const k of BAKK){ const v=localStorage.getItem('spr_'+k); localStorage.setItem('spr_bak_'+k,v!=null?v:'null'); } } saveLock=true;
    const {M,b}=devProfile(ch); localStorage.setItem('spr_meta',JSON.stringify(M)); localStorage.setItem('spr_best',JSON.stringify(b)); localStorage.removeItem('spr_run'); $('sSet')&&($('sSet').hidden=true); toast('Test-Profil K'+ch+' – lädt neu …'); setTimeout(()=>location.reload(),500); return; }
  if(c==='NORMAL'){ const bm=localStorage.getItem('spr_bak_meta'); if(!META.dev){ toast('Du spielst bereits mit deinem echten Spielstand.'); return; } if(!bm){ toast('Kein echter Spielstand in diesem Browser gesichert.'); return; } saveLock=true;
    for(const k of BAKK){ const v=localStorage.getItem('spr_bak_'+k); if(v&&v!=='null') localStorage.setItem('spr_'+k,v); else localStorage.removeItem('spr_'+k); localStorage.removeItem('spr_bak_'+k); }
    $('sSet')&&($('sSet').hidden=true); toast('Echter Spielstand – lädt neu …'); setTimeout(()=>location.reload(),500); return; }
  toast('Unbekannter Code.'); };
if(META.dev) $('ver').textContent=VER+' · DEV K'+META.dev;
$('bSetClose').onclick=()=>{ sfx('close',{vol:.4}); $('sSet').hidden=true; };

