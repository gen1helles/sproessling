'use strict';
// Raster, Kollision, Sichtlinie, Wegfindung (CH_I, grid, parseRoom, collide, pathDir)
let CH_I=0;
const chap=()=>CHAPTERS[CH_I], NR=()=>(G&&G.mode)?G.mlen:chap().rooms.length;
let grid=[];
let ICE=[];
let VENTS=[];
const iceAt=(x,y)=>{ const r=ICE[Math.floor(y/T)]; return !!(r&&r[Math.floor(x/T)]); };
function parseRoom(i,d0){
  const def=d0||(G&&G.mdef)||chap().rooms[i], rows=Array.isArray(def)?def:def.rows, g=[], sp=[], ice=[], vents=[], alt=[], rails=[], trk=[], pa=[], pz=[], wind=[], low=[], puff=[]; const CM=chap().cm||{}; COLS=def.cols||11; ROWS=def.rn||17; RW=COLS*T; RH=ROWS*T;
  for(let r=0;r<ROWS;r++){
    const line=(rows[r]||'').padEnd(COLS,'.'); g[r]=[]; ice[r]=[];
    for(let c=0;c<COLS;c++){
      const ch=line[c]; let v=(ch==='N'||(ch==='B'&&C.wreck))?2:0; if(ch===',') low.push([c,r]); if(ch==='O') puff.push([c,r]);
      if(ch==='X') v=5; else if(ch==='^') v=4; else if(ch==='#') v=1; else if(ch==='~') v=2; else if(ch==='o') v=3; else if(ch==='*') ice[r][c]=1; else if(ch==='A') alt.push({x:c*T+T/2,y:r*T+T/2,st:0,t:0}); else if(ch==='v') vents.push({x:c*T+T/2,y:r*T+T/2,t:Math.random()*3.4}); else if(ch==='(') pa.push({x:c*T+T/2,y:r*T+T/2}); else if(ch===')') pz.push({x:c*T+T/2,y:r*T+T/2}); else if(ch==='>'||ch==='<') wind.push({c,r,d:ch==='>'?1:-1});
      else if(CM[ch]||CH[ch]) sp.push({type:ch==='B'?chap().boss:ch==='G'?(chap().mid||'scarab'):CM[ch]||CH[ch],x:c*T+T/2,y:r*T+T/2});
      g[r][c]=v;
    }
    for(let c=0;c<COLS;c++) if(line[c]==='='){ let c1=c; while(line[c1+1]==='=') c1++; if(c1>c) rails.push({y:r*T+T/2,x0:c*T+T/2,x1:c1*T+T/2}); c=c1; }
    for(let c=0;c<COLS;c++) if(line[c]==='-'){ let c1=c; while(line[c1+1]==='-') c1++; if(c1>c) trk.push({o:'h',y:r*T+T/2,a:c*T+T/2,b:c1*T+T/2}); c=c1; }
  }
  for(let c=0;c<COLS;c++) for(let r=0;r<ROWS;r++) if((rows[r]||'')[c]==='|'){ let r1=r; while((rows[r1+1]||'')[c]==='|') r1++; if(r1>r) trk.push({o:'v',x:c*T+T/2,a:r*T+T/2,b:r1*T+T/2}); r=r1; }
  return {g,sp,ice,vents,alt,rails,trk,pa,pz,wind,low,puff,exp:!!def.exp,flee:!!def.flee};
}
const gAt=(c,r)=>(c<0||r<0||c>=COLS||r>=ROWS)?1:grid[r][c];
const moveSolid=(c,r)=>gAt(c,r)!==0;
const shotSolidT=(c,r)=>{const v=gAt(c,r);return v===1||v===3};
const shotSolid=(x,y)=>shotSolidT(Math.floor(x/T),Math.floor(y/T));
function playerSolid(c,r){
  if(r<0 && (G.phase==='door'||G.trans) && (!G.ante||G.doorT>.5) && doorList().some(d=>Math.floor(d.x/T)===c)) return false;
  return moveSolid(c,r);
}
function collide(e,solid){
  let hit=false; const r=e.r;
  const c0=Math.floor((e.x-r)/T), c1=Math.floor((e.x+r)/T), r0=Math.floor((e.y-r)/T), r1=Math.floor((e.y+r)/T);
  for(let rr=r0;rr<=r1;rr++) for(let c=c0;c<=c1;c++){
    if(!solid(c,rr)) continue;
    const nx=clamp(e.x,c*T,c*T+T), ny=clamp(e.y,rr*T,rr*T+T); let dx=e.x-nx, dy=e.y-ny; const d2=dx*dx+dy*dy;
    if(d2<r*r){
      hit=true;
      if(d2<1e-6){ // Mittelpunkt im Block: nach oben/unten schieben
        const cyc=rr*T+T/2; e.y=e.y<cyc?rr*T-r:rr*T+T+r; continue;
      }
      const d=Math.sqrt(d2); e.x+=dx/d*(r-d); e.y+=dy/d*(r-d);
    }
  }
  return hit;
}
function moveCircle(e,dx,dy,solid){
  if(!(Math.abs(dx)<4000&&Math.abs(dy)<4000)){ dx=dy=0; } /* Schutz gegen Endlosschleife bei kaputter Geschwindigkeit */
  const n=Math.max(1,Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/6)); let hit=false;
  for(let i=0;i<n;i++){ e.x+=dx/n; e.y+=dy/n; if(collide(e,solid)) hit=true; }
  return hit;
}
function los(x0,y0,x1,y1,solidT){
  const d=Math.hypot(x1-x0,y1-y0), n=Math.ceil(d/10);
  for(let i=1;i<n;i++){ const x=lerp(x0,x1,i/n), y=lerp(y0,y1,i/n); if(solidT(Math.floor(x/T),Math.floor(y/T))) return false; }
  return true;
}
function rayLen(x,y,a,max){
  for(let l=0;l<max;l+=8){ const px=x+Math.cos(a)*l, py=y+Math.sin(a)*l; if(moveSolid(Math.floor(px/T),Math.floor(py/T))) return l; }
  return max;
}
function freeNear(x,y){
  let c=clamp(Math.floor(x/T),0,COLS-1), r=clamp(Math.floor(y/T),0,ROWS-1);
  if(!moveSolid(c,r)) return {x:clamp(x,c*T+14,c*T+T-14),y:clamp(y,r*T+14,r*T+T-14)};
  for(let k=1;k<5;k++) for(let dr=-k;dr<=k;dr++) for(let dc=-k;dc<=k;dc++) if(!moveSolid(c+dc,r+dr)) return {x:(c+dc)*T+T/2,y:(r+dr)*T+T/2};
  return {x,y};
}
/* Gegner nie in abgeschlossenen Felsnischen: auf nächstes erreichbares Feld setzen */
// Sonnenauge: Strahl 0 zielt immer genau auf den Spieler; bei 2 Strahlen liegt der zweite zufällig links oder rechts daneben (keine sichere Mitte)
// Aurion-Lichtgitter: Strahlen aus den Wänden. Phase 1 erst senkrecht, dann waagerecht; Phase 2 zwei Gitter, das zweite um ein halbes Feld versetzt
function auGrid(e,p2){ const sx=110, sy=150, d=e.dmg*.75, mk=(x,y,a,w)=>beam({x,y,type:'boss8'},a,{w:24,warn:w,dur:.45,dmg:d});
  const V=(o,w)=>{ for(let x=o;x<RW-14;x+=sx) mk(x,4,Math.PI/2,w); }, H=(o,w)=>{ for(let y=o;y<RH-14;y+=sy) mk(4,y,0,w); };
  const ox=rand(24,24+sx-40), oy=rand(70,70+sy-60);
  if(!p2){ V(ox,.95); H(oy,1.75); } else { V(ox,1.05); H(oy,1.05); V(ox+sx/2,2.15); H(oy+sy/2,2.15); } }
const idolA=(e,k)=>{ const n=e.n||1; return n===2?e.da+(k?(e.sd||1)*.36:0):e.da+(k-(n-1)/2)*.34; };
function reachFix(e){ if(G.flee) return; /* v1.11.3: geschlossene Dornentore zählten als Wand → alle Gegner der oberen Abschnitte landeten im untersten */ if(e.boss||e.type==='pylon'||e.type==='idol'||e.type==='wisp'||e.type==='eel'||e.type==='cannon') return; const c0=clamp(Math.floor(e.x/T),0,COLS-1), r0=clamp(Math.floor(e.y/T),0,ROWS-1); if(flow[c0+r0*COLS]>=0) return; if(!flow.some(v=>v>=0)) return;
  const seen=new Uint8Array(COLS*ROWS), q=[c0+r0*COLS]; seen[q[0]]=1; let h=0;
  while(h<q.length){ const i=q[h++], c=i%COLS, r=(i/COLS)|0; if(flow[i]>=0&&!moveSolid(c,r)){ e.x=c*T+T/2; e.y=r*T+T/2; return; }
    for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nc=c+dc, nr=r+dr; if(nc<0||nr<0||nc>=COLS||nr>=ROWS) continue; const j=nc+nr*COLS; if(!seen[j]){ seen[j]=1; q.push(j); } } } }
/* Flussfeld für Wegfindung */
let flow=new Int16Array(COLS*ROWS); let flowT=0;
function calcFlow(){ if(flow.length!==COLS*ROWS) flow=new Int16Array(COLS*ROWS);
  flow.fill(-1); const pc=clamp(Math.floor(P.x/T),0,COLS-1), pr=clamp(Math.floor(P.y/T),0,ROWS-1);
  const q=[pc+pr*COLS]; flow[q[0]]=0; let h=0;
  while(h<q.length){ const i=q[h++], c=i%COLS, r=(i/COLS)|0;
    for(const [dc,dr] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nc=c+dc, nr=r+dr; if(nc<0||nr<0||nc>=COLS||nr>=ROWS||grid[nr][nc]!==0) continue; const j=nc+nr*COLS; if(flow[j]<0){ flow[j]=flow[i]+1; q.push(j);} } }
}
function pathDir(e){
  const dx=P.x-e.x, dy=P.y-e.y, d=Math.hypot(dx,dy)||1;
  if(d<T*1.3||los(e.x,e.y,P.x,P.y,moveSolid)) return {x:dx/d,y:dy/d};
  const c=Math.floor(e.x/T), r=Math.floor(e.y/T); let bv=(c>=0&&r>=0&&c<COLS&&r<ROWS&&flow[c+r*COLS]>=0)?flow[c+r*COLS]:999, bc=null;
  for(let dr=-1;dr<=1;dr++) for(let dc=-1;dc<=1;dc++){
    if(!dc&&!dr) continue; const nc=c+dc, nr=r+dr; if(nc<0||nr<0||nc>=COLS||nr>=ROWS||grid[nr][nc]!==0) continue;
    if(dc&&dr&&(moveSolid(c+dc,r)||moveSolid(c,r+dr))) continue;
    const v=flow[nc+nr*COLS]; if(v>=0&&v<bv){ bv=v; bc=[nc,nr]; }
  }
  if(!bc) return {x:dx/d,y:dy/d};
  const tx=bc[0]*T+T/2-e.x, ty=bc[1]*T+T/2-e.y, l=Math.hypot(tx,ty)||1; return {x:tx/l,y:ty/l};
}

