'use strict';
// HUD, Symbole (drawIcon), App-Symbol
/* ---------- HUD ---------- */
const hudC={};
function setTxt(id,v){ if(hudC[id]!==v){ hudC[id]=v; $(id).textContent=v; } }
function setW(id,v){ v=Math.round(v*1000)/10; if(hudC[id]!==v){ hudC[id]=v; $(id).style.width=v+'%'; } }
function updHud(){
  if(!G||$('hud').hidden) return;
  setTxt('hpt',String(Math.ceil(P.hp))); setW('hpf',P.hp/P.maxHp);
  setTxt('room',G.mode==='wild'?wildRoomTxt():G.mode==='arena'?'Runde '+(G.room+1):G.mode==='rush'?'Hüter '+(G.room+1)+'/'+G.mlen:G.room===NR()-1?'Boss':(G.exp?'Gebiet ':'Raum ')+(G.room+1)+'/'+NR()); setTxt('gemt',String(G.gems));
  const nc=G.chests.length, na=nc-(G.cfly?G.cfly.length:0); if($('chs').hidden!==(nc===0)) $('chs').hidden=nc===0; $('chs').classList.toggle('e',na<=0); setTxt('chn',na>1?String(na):'');
  if(na>0&&hudC.chT===undefined){ const t=G.chests[G.chests.length-1]; chestIcon(t); }
  const b=G.boss&&!G.boss.dead&&G.boss.spawnT<=0; if($('boss').hidden===!!b) $('boss').hidden=!b; if(b){ setW('bossf',Math.max(0,G.boss.hp/G.boss.maxHp)); const bx=$('boss'), sh=G.boss.gate>0, gk=G.boss.boss?bossGates(G.boss).join(','):''; if(bx.dataset.g!==gk){ bx.dataset.g=gk; const br=bx.querySelector('.bar'); br.querySelectorAll('.gt').forEach(n=>n.remove()); if(gk) for(const g of gk.split(',')){ const t=document.createElement('b'); t.className='gt'; t.style.left=(g*100)+'%'; br.appendChild(t); } } if(bx.classList.contains('shield')!==sh) bx.classList.toggle('shield',sh); }
}

/* ---------- Symbole ---------- */
function iconCanvas(id,cat,px){
  const c=document.createElement('canvas'); c.width=c.height=px; const g=c.getContext('2d'); g.scale(px/64,px/64);
  const sy=SKM[id]; if(sy&&sy.req){ const gr=g.createLinearGradient(0,0,64,64); gr.addColorStop(0,'#ffb3e0'); gr.addColorStop(.5,'#ffe58a'); gr.addColorStop(1,'#9fe8ff'); g.fillStyle=gr; g.fillRect(0,0,64,64);
    g.save(); g.translate(1,1); g.scale(.6,.6); drawIcon(g,sy.req[0]); g.restore(); g.save(); g.translate(25,25); g.scale(.6,.6); drawIcon(g,sy.req[1]); g.restore();
    g.font='700 20px Fredoka,sans-serif'; g.textAlign='center'; g.lineWidth=4; g.strokeStyle=OUT; g.strokeText('+',50,20); g.fillStyle='#fff'; g.fillText('+',50,20); return c; }
  const gr=g.createRadialGradient(26,22,4,32,32,46); gr.addColorStop(0,'#fff'); gr.addColorStop(1,CATC[cat]); g.fillStyle=gr; g.fillRect(0,0,64,64);
  if(sy&&sy.wpn){ g.globalAlpha=.85; g.drawImage(wpnIcon(sy.wpn,64),6,8,46,46); g.globalAlpha=1; g.lineCap='round'; g.lineJoin='round'; const k=id.split('_')[1];
    g.save(); g.translate(46,46); g.fillStyle='#fffaf0'; g.strokeStyle=OUT; g.lineWidth=2.5; g.beginPath(); g.arc(0,0,13,0,TAU); g.fill(); g.stroke(); g.strokeStyle=OUT; g.fillStyle=OUT; g.lineWidth=2.6;
    if(k==='far'||k==='wide'){ g.beginPath(); g.moveTo(-7,0); g.lineTo(7,0); g.moveTo(-3,-4); g.lineTo(-7,0); g.lineTo(-3,4); g.moveTo(3,-4); g.lineTo(7,0); g.lineTo(3,4); g.stroke(); }
    else if(k==='ret'||k==='parry'||k==='spin'){ g.beginPath(); g.arc(0,0,6.5,k==='spin'?-2.6:-.4,k==='spin'?2.2:3.6); g.stroke(); g.beginPath(); g.moveTo(5.5,-7); g.lineTo(6.5,-3); g.lineTo(2.5,-2.5); g.stroke(); }
    else if(k==='big'){ g.beginPath(); g.arc(0,0,7,0,TAU); g.stroke(); g.beginPath(); g.arc(0,0,2.5,0,TAU); g.fill(); }
    else if(k==='chain'){ g.beginPath(); g.moveTo(-7,-5); g.lineTo(-1,1); g.lineTo(1,-2); g.lineTo(7,5); g.stroke(); }
    else if(k==='wave'){ g.beginPath(); g.arc(-3,0,8,-1,1); g.stroke(); g.beginPath(); g.arc(-7,0,8,-1,1); g.stroke(); }
    g.restore(); return c; }
  drawIcon(g,id); return c;
}
function icArrow(g,x,y,a,len,col){
  g.save(); g.translate(x,y); g.rotate(a); g.lineCap='round'; g.lineJoin='round';
  g.strokeStyle=OUT; g.lineWidth=6; g.beginPath(); g.moveTo(-len/2,0); g.lineTo(len/2-4,0); g.stroke(); g.strokeStyle='#fff8e6'; g.lineWidth=3; g.stroke();
  g.beginPath(); g.moveTo(-len/2,0); g.lineTo(-len/2-5,-5); g.moveTo(-len/2,0); g.lineTo(-len/2-5,5); g.strokeStyle=OUT; g.lineWidth=5; g.stroke(); g.strokeStyle='#ff6b6b'; g.lineWidth=2.4; g.stroke();
  g.beginPath(); g.moveTo(len/2+4,0); g.lineTo(len/2-6,-6); g.lineTo(len/2-6,6); g.closePath(); g.fillStyle=col||'#fff'; g.strokeStyle=OUT; g.lineWidth=2.5; g.fill(); g.stroke(); g.restore();
}
function icC(g,x,y,r,f,lw){ g.beginPath(); g.arc(x,y,r,0,TAU); if(f){g.fillStyle=f; g.fill();} if(lw!==0){ g.strokeStyle=OUT; g.lineWidth=lw||2.5; g.stroke(); } }
function heart(g,x,y,s,f){ g.beginPath(); g.moveTo(x,y+s*.9); g.bezierCurveTo(x-s*1.4,y-s*.1,x-s*.8,y-s*1.1,x,y-s*.4); g.bezierCurveTo(x+s*.8,y-s*1.1,x+s*1.4,y-s*.1,x,y+s*.9); g.fillStyle=f; g.fill(); g.strokeStyle=OUT; g.lineWidth=2.8; g.stroke(); }
function drawIcon(g,id){
  if(SKM[id]&&SKM[id].ic) id=SKM[id].ic;
  const P2=Math.PI/2;
  switch(id){
    case 'multi': icArrow(g,22,42,-.8,26); icArrow(g,40,24,-.8,26); break;
    case 'eorb_fire': case 'eorb_ice': case 'eorb_bolt': { const c={eorb_fire:'#ff8a3d',eorb_ice:'#9fe4ff',eorb_bolt:'#ffe94a'}[id]; g.strokeStyle='rgba(43,33,53,.45)'; g.lineWidth=2.5; g.setLineDash([5,4]); g.beginPath(); g.arc(32,34,20,0,TAU); g.stroke(); g.setLineDash([]); icC(g,32,34,7,'#3a3f5c'); icC(g,47,20,10,c,3); icC(g,44,17,3,'#fff',0); break; }
    case 'poison': icArrow(g,26,38,-.8,32,'#8be36b'); icC(g,46,18,6,'#8be36b'); icC(g,52,32,4,'#8be36b'); icC(g,40,10,3.5,'#c8f59a'); break;
    case 'meteor': g.strokeStyle='rgba(255,240,180,.9)'; g.lineWidth=7; g.lineCap='round'; g.beginPath(); g.moveTo(12,54); g.lineTo(34,28); g.stroke(); g.save(); g.translate(40,22); g.beginPath(); for(let k=0;k<10;k++){ const rr=k%2?6:14, a=k*Math.PI/5-P2; g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } g.closePath(); g.fillStyle='#ffe066'; g.fill(); g.strokeStyle=OUT; g.lineWidth=2.8; g.stroke(); g.restore(); break;
    case 'giant': icC(g,44,22,11,'#b07cf5'); g.fillStyle='#6fdc78'; g.fillRect(32,6,24,5); g.strokeStyle=OUT; g.lineWidth=2; g.strokeRect(32,6,24,5); icArrow(g,24,40,-.75,34); break;
    case 'echo': icArrow(g,24,40,-.8,30); g.strokeStyle='#9b6cf0'; g.lineCap='round'; for(const [r,w] of [[10,3.5],[17,3]]){ g.lineWidth=w; g.beginPath(); g.arc(38,26,r,-1.9,.3); g.stroke(); } break;
    case 'dodge': g.globalAlpha=.4; icC(g,22,34,11,'#3a3f5c'); g.globalAlpha=1; icC(g,40,30,12,'#3a3f5c'); icC(g,36,28,2.5,'#ffe066',0); icC(g,44,28,2.5,'#ffe066',0); g.strokeStyle=OUT; g.lineWidth=3; g.lineCap='round'; for(const y of [44,52]){ g.beginPath(); g.moveTo(8,y); g.lineTo(22,y); g.stroke(); } break;
    case 'rune': g.beginPath(); g.moveTo(32,6); g.lineTo(54,14); g.lineTo(50,40); g.lineTo(32,58); g.lineTo(14,40); g.lineTo(10,14); g.closePath(); g.fillStyle='#7fe8ff'; g.fill(); g.strokeStyle=OUT; g.lineWidth=3; g.stroke(); g.strokeStyle='#fff'; g.lineWidth=3.5; g.lineCap='round'; g.beginPath(); g.moveTo(32,18); g.lineTo(32,44); g.moveTo(24,26); g.lineTo(32,32); g.lineTo(40,24); g.stroke(); break;
    case 'breath': g.beginPath(); g.moveTo(14,50); g.quadraticCurveTo(14,14,50,12); g.quadraticCurveTo(50,48,14,50); g.closePath(); g.fillStyle='#6fdc78'; g.fill(); g.strokeStyle=OUT; g.lineWidth=3; g.stroke(); g.strokeStyle='#e8ffe0'; g.lineWidth=2.5; g.beginPath(); g.moveTo(18,46); g.lineTo(42,20); g.stroke(); break;
    case 'front': icArrow(g,24,34,-P2,34); icArrow(g,40,34,-P2,34); break;
    case 'diag': icArrow(g,32,34,-P2,30); icArrow(g,19,38,-P2-.6,24); icArrow(g,45,38,-P2+.6,24); break;
    case 'side': icC(g,32,32,7,'#ffd65c'); icArrow(g,15,32,Math.PI,20); icArrow(g,49,32,0,20); break;
    case 'rico': icC(g,24,22,8,'#b07cf5'); icC(g,48,44,8,'#b07cf5'); g.setLineDash([4,4]); g.strokeStyle=OUT; g.lineWidth=2.5; g.beginPath(); g.moveTo(8,54); g.lineTo(22,26); g.lineTo(42,42); g.stroke(); g.setLineDash([]); icArrow(g,34,36,.65,16); break;
    case 'wall': g.fillStyle='#8e9aa8'; g.fillRect(6,8,52,9); g.strokeStyle=OUT; g.lineWidth=2.5; g.strokeRect(6,8,52,9); g.setLineDash([4,4]); g.beginPath(); g.moveTo(14,56); g.lineTo(30,18); g.stroke(); g.setLineDash([]); icArrow(g,40,40,1.15,26); break;
    case 'pierce': icC(g,32,32,11,'#b07cf5'); icArrow(g,32,32,0,48); break;
    case 'split': icC(g,32,32,7,'#b07cf5'); for(let k=0;k<4;k++){ const a=k*P2+.785; icArrow(g,32+Math.cos(a)*17,32+Math.sin(a)*17,a,16); } break;
    case 'fire': icArrow(g,26,38,-.8,30,'#ff8a3d'); g.beginPath(); g.moveTo(46,10); g.bezierCurveTo(58,24,54,36,46,38); g.bezierCurveTo(36,38,34,26,40,20); g.bezierCurveTo(42,26,46,26,46,10); g.fillStyle='#ff6a2b'; g.fill(); g.strokeStyle=OUT; g.lineWidth=2.5; g.stroke(); g.fillStyle='#ffe066'; g.beginPath(); g.arc(45,31,4,0,TAU); g.fill(); break;
    case 'ice': g.lineCap='round'; for(let k=0;k<3;k++){ const a=k*Math.PI/3; for(const [w,c] of [[7,OUT],[3.5,'#bff6ff']]){ g.strokeStyle=c; g.lineWidth=w; g.beginPath(); g.moveTo(32-Math.cos(a)*20,32-Math.sin(a)*20); g.lineTo(32+Math.cos(a)*20,32+Math.sin(a)*20); g.stroke(); } } icC(g,32,32,5,'#fff'); break;
    case 'bolt': g.beginPath(); g.moveTo(36,6); g.lineTo(18,36); g.lineTo(30,36); g.lineTo(26,58); g.lineTo(46,26); g.lineTo(34,26); g.closePath(); g.fillStyle='#ffe94a'; g.fill(); g.strokeStyle=OUT; g.lineWidth=3; g.lineJoin='round'; g.stroke(); break;
    case 'orbs': g.strokeStyle='rgba(43,33,53,.4)'; g.lineWidth=2; g.beginPath(); g.arc(32,32,19,0,TAU); g.stroke(); icC(g,32,32,8,'#ffd65c'); for(let k=0;k<3;k++){ const a=k*TAU/3-.3; icC(g,32+Math.cos(a)*19,32+Math.sin(a)*19,6,'#a5f3ff'); } break;
    case 'atk': g.beginPath(); g.moveTo(32,6); g.lineTo(50,46); g.lineTo(32,38); g.lineTo(14,46); g.closePath(); g.fillStyle='#fff'; g.fill(); g.strokeStyle=OUT; g.lineWidth=3; g.lineJoin='round'; g.stroke(); g.strokeStyle='#c8cfda'; g.lineWidth=2; g.beginPath(); g.moveTo(32,10); g.lineTo(32,36); g.stroke(); break;
    case 'speed': icArrow(g,38,32,0,30); g.strokeStyle=OUT; g.lineWidth=3; g.lineCap='round'; for(const y of [22,32,42]){ g.beginPath(); g.moveTo(6,y); g.lineTo(y===32?14:18,y); g.stroke(); } break;
    case 'crit': icC(g,32,32,18,'#fff',3); icC(g,32,32,9,'#ff6262',3); g.strokeStyle=OUT; g.lineWidth=3; g.beginPath(); for(const [a,b,c,d] of [[32,6,32,16],[32,48,32,58],[6,32,16,32],[48,32,58,32]]){ g.moveTo(a,b); g.lineTo(c,d); } g.stroke(); break;
    case 'hp': heart(g,32,32,17,'#ff5a6e'); g.fillStyle='#fff'; g.fillRect(29,22,6,16); g.fillRect(24,27,16,6); break;
    case 'gem': g.beginPath(); g.moveTo(32,10); g.lineTo(50,32); g.lineTo(32,54); g.lineTo(14,32); g.closePath(); g.fillStyle='#62f0ff'; g.fill(); g.lineWidth=3; g.strokeStyle=OUT; g.stroke(); g.fillStyle='#fff'; g.beginPath(); g.moveTo(26,24); g.lineTo(32,18); g.lineTo(30,30); g.closePath(); g.fill(); break;
    case 'reroll': g.lineCap='round'; for(const [w,c] of [[8,OUT],[4,'#fff']]){ g.strokeStyle=c; g.lineWidth=w; g.beginPath(); g.arc(32,32,16,.3,Math.PI-.2); g.stroke(); g.beginPath(); g.arc(32,32,16,Math.PI+.3,-.2); g.stroke(); }
      g.fillStyle='#fff'; g.strokeStyle=OUT; g.lineWidth=2.5; for(const [x,y,a] of [[17,36,1.9],[47,28,-1.2]]){ g.save(); g.translate(x,y); g.rotate(a); g.beginPath(); g.moveTo(0,-7); g.lineTo(7,2); g.lineTo(-7,2); g.closePath(); g.fill(); g.stroke(); g.restore(); } break;
    case 'vision': g.beginPath(); g.moveTo(8,32); g.quadraticCurveTo(32,8,56,32); g.quadraticCurveTo(32,56,8,32); g.fillStyle='#fff'; g.fill(); g.lineWidth=3; g.strokeStyle=OUT; g.stroke(); g.beginPath(); g.arc(32,32,9,0,TAU); g.fillStyle='#4f97f0'; g.fill(); g.stroke(); g.beginPath(); g.arc(32,32,4,0,TAU); g.fillStyle=OUT; g.fill(); g.fillStyle='#fff'; g.beginPath(); g.arc(29,29,2,0,TAU); g.fill(); break;
    case 'move': g.lineJoin='round'; g.beginPath(); g.moveTo(26,14); g.lineTo(40,14); g.lineTo(40,36); g.lineTo(54,42); g.quadraticCurveTo(56,50,50,50); g.lineTo(26,50); g.closePath(); g.fillStyle='#a0603a'; g.fill(); g.strokeStyle=OUT; g.lineWidth=3; g.stroke(); g.fillStyle='#fff'; g.beginPath(); g.moveTo(26,20); g.quadraticCurveTo(14,16,12,24); g.quadraticCurveTo(18,24,26,28); g.closePath(); g.fill(); g.stroke(); g.lineCap='round'; for(const y of [34,42]){ g.beginPath(); g.moveTo(8,y); g.lineTo(18,y); g.stroke(); } break;
    case 'rush': g.lineJoin='round'; for(const [x,c] of [[14,'#ffd23f'],[30,'#ff8a3d']]){ g.beginPath(); g.moveTo(x,14); g.lineTo(x+16,32); g.lineTo(x,50); g.lineTo(x+8,50); g.lineTo(x+24,32); g.lineTo(x+8,14); g.closePath(); g.fillStyle=c; g.fill(); g.strokeStyle=OUT; g.lineWidth=3; g.stroke(); } break;
    case 'vamp': heart(g,30,34,16,'#e0457b'); g.beginPath(); g.moveTo(48,10); g.quadraticCurveTo(56,22,48,26); g.quadraticCurveTo(40,22,48,10); g.fillStyle='#8ef07a'; g.fill(); g.strokeStyle=OUT; g.lineWidth=2.5; g.stroke(); break;
    case 'heal': g.fillStyle='#8ef07a'; g.strokeStyle=OUT; g.lineWidth=3; rrect(g,20,24,24,30,9); g.fill(); g.stroke(); g.fillStyle='#e8d6b5'; g.fillRect(26,12,12,13); g.strokeRect(26,12,12,13); g.fillStyle='#fff'; g.fillRect(29,31,6,16); g.fillRect(24,36,16,6); break;
  }
}


/* ---------- App-Symbol ---------- */
function appIcon(size){
  const c=document.createElement('canvas'); c.width=c.height=size; const old=cx; cx=c.getContext('2d');
  const k=size/64; cx.setTransform(k,0,0,k,0,0);
  const g=cx.createLinearGradient(0,0,0,64); g.addColorStop(0,'#251d4a'); g.addColorStop(.5,'#7a4377'); g.addColorStop(.78,'#e8835e'); g.addColorStop(1,'#ffc27a'); cx.fillStyle=g; cx.fillRect(0,0,64,64);
  cx.fillStyle='#fff'; for(const [x,y,r] of [[8,7,.9],[18,13,.6],[52,6,.8],[58,16,.6],[40,10,.5],[29,5,.6]]){ cx.beginPath(); cx.arc(x,y,r,0,TAU); cx.fill(); }
  cx.fillStyle='rgba(255,226,150,.95)'; cx.beginPath(); cx.arc(46,41,9,0,TAU); cx.fill();
  cx.fillStyle='#4e3466'; cx.beginPath(); cx.moveTo(0,46); cx.lineTo(13,29); cx.lineTo(22,39); cx.lineTo(35,22); cx.lineTo(49,37); cx.lineTo(57,30); cx.lineTo(64,36); cx.lineTo(64,64); cx.lineTo(0,64); cx.closePath(); cx.fill();
  cx.fillStyle='#f4eefc'; for(const [x,y] of [[13,29],[35,22],[57,30]]){ cx.beginPath(); cx.moveTo(x,y); cx.lineTo(x+3.6,y+4.5); cx.lineTo(x+1,y+3.5); cx.lineTo(x-1.5,y+5); cx.lineTo(x-3.6,y+4.5); cx.closePath(); cx.fill(); }
  cx.fillStyle='#271f3d'; cx.beginPath(); cx.moveTo(0,53); cx.quadraticCurveTo(16,43,32,51); cx.quadraticCurveTo(48,59,64,47); cx.lineTo(64,64); cx.lineTo(0,64); cx.closePath(); cx.fill();
  icArrow(cx,35,27,-.72,50,'#ffd23f');
  const sv=Object.assign({},P);
  Object.assign(P,{x:0,y:0,inv:0,moving:false,dead:false,sq:0,recoil:0,target:{x:1,y:0},aim:-.4,look:-.4,charge:P.interval});
  charOv='sprout'; cx.save(); cx.translate(29,48); cx.scale(1.05,1.05); drawPlayer(true); cx.restore(); charOv=null;
  Object.assign(P,sv); cx=old; return c;
}
