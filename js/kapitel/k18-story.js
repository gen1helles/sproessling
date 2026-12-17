'use strict';
// Kapitel 18: Story-Tafeln vor dem ersten Abstieg (k18i) und nach dem ersten Sieg über den Welk (k18o). Nutzt das Intro-Fenster (#sIntro).
const STORY={
 k18i:{tx:['Der Welk hat sich ins Herz des Titanen gefressen. Der Riese, der einst die Wurzeln der Welt trug, wandert jetzt als sein Gefäß über das Land.',
   'Spring auf seine Schulter und steig hinab: über die Steinhaut, unter die Rippen, bis ganz nach unten.',
   'Dort, um das Herz geschlungen, wartet der Welk selbst. Reiß ihn heraus, und der Titan ist frei.'],last:'Hinab!',draw:(k,t)=>storyDraw(0,k,t)},
 k18o:{tx:['Das Herz des Titanen schlägt wieder im eigenen Takt. Der Welk zerfällt zu Asche.',
   'Der Riese kniet nieder und schläft ein. Auf seinem Rücken keimt neues Grün, und die Inseln leuchten wieder.',
   'Der erste Zyklus ist geschafft. Doch tief unten im Boden regt sich noch eine einzelne Wurzel …'],last:'Weiter',draw:(k,t)=>storyDraw(1,k,t)}
};
function storyOpen(set,cb){ inSet=set; STORY[set].cb=cb||null; $('sIntro').hidden=false; introShow(0); }
/* Vor dem ersten Lauf in K18 die Intro-Tafeln zeigen (einmalig). */
function storyPre(ci){ const c=CHAPTERS[ci]; if(!c||!c.titan||META.seen.k18i) return false; META.seen.k18i=1; saveMeta(); storyOpen('k18i',()=>newRun(ci)); return true; }
function storyPost(){ if(!chap().titan||META.seen.k18o) return; META.seen.k18o=1; saveMeta(); setTimeout(()=>storyOpen('k18o'),1400); }
let stHero=null; const stIsl=[];
function storyDraw(o,k,t){ const c=$('inC'), g=c.getContext('2d'), W=c.width, H=c.height, rnd=mulberry(31+k+o*7); g.setTransform(1,0,0,1,0,0); g.lineJoin='round'; g.lineCap='round';
  const S=(f,w)=>{ if(f){ g.fillStyle=f; g.fill(); } g.lineWidth=w||4; g.strokeStyle=OUT; g.stroke(); };
  const sky=(a,b)=>{ const s=g.createLinearGradient(0,0,0,H); s.addColorStop(0,a); s.addColorStop(1,b); g.fillStyle=s; g.fillRect(0,0,W,H); };
  const stars=n=>{ for(let i=0;i<n;i++){ const tw=.3+.3*Math.sin(t*2+i); g.fillStyle='rgba(255,255,255,'+(tw*(.4+rnd()*.6))+')'; g.beginPath(); g.arc(rnd()*W,rnd()*H*.6,.5+rnd()*1.4,0,TAU); g.fill(); } };
  const hero=(x,y,s)=>{ if(!stHero) stHero=heroCanvas(340,300,4.3,'sprout'); g.drawImage(stHero,x-170*s,y-250*s,340*s,300*s); };
  const titan=(x,y,s,kn,heart,welk)=>{ g.save(); g.translate(x,y); g.scale(s,s); drawTitanFig(g,{kn,heart,welk,t}); g.restore(); };
  const vg=()=>{ const v=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.85); v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(0,0,0,.5)'); g.fillStyle=v; g.fillRect(0,0,W,H); };
  if(o===0&&k===0){ sky('#2a1a3a','#c86a4a'); stars(40); g.fillStyle='rgba(255,200,140,.5)'; g.beginPath(); g.arc(470,300,70,0,TAU); g.fill();
    for(const [x,y,w] of [[90,300,130],[560,250,90]]){ g.fillStyle='#3a2a3a'; g.beginPath(); g.ellipse(x,y,w,w*.22,0,0,TAU); g.fill(); }
    titan(340+Math.sin(t*.3)*8,470,1.3,false,'#c8303a',true);
    g.fillStyle='rgba(255,230,220,.45)'; for(let i=0;i<5;i++){ const x=((i*170+t*16)%(W+260))-130; g.beginPath(); g.ellipse(x,290+i*18,110,16,0,0,TAU); g.ellipse(x+60,284+i*18,60,12,0,0,TAU); g.fill(); }
    g.fillStyle='#2a1c2a'; g.beginPath(); g.moveTo(0,H); g.lineTo(0,360); g.quadraticCurveTo(70,340,150,365); g.lineTo(170,H); g.closePath(); g.fill(); hero(90,368,.32); }
  else if(o===0&&k===1){ sky('#5a7ab0','#a8c8ec'); for(let i=0;i<6;i++){ const x=((i*150-t*20)%(W+240)+W+240)%(W+240)-120, y=300+i*20; g.fillStyle='rgba(255,255,255,.7)'; g.beginPath(); g.ellipse(x,y,80,14,0,0,TAU); g.fill(); }
    g.beginPath(); g.moveTo(-20,120); g.quadraticCurveTo(300,60,660,150); g.lineTo(660,H); g.lineTo(-20,H); g.closePath(); S('#7a7e8a',5);
    g.strokeStyle='rgba(40,44,56,.4)'; g.lineWidth=3; for(let i=0;i<7;i++){ g.beginPath(); g.moveTo(i*100,110+i*4); g.quadraticCurveTo(i*100+30,220,i*100-20,H); g.stroke(); }
    g.fillStyle='rgba(110,160,80,.9)'; for(let i=0;i<8;i++){ g.beginPath(); g.ellipse(40+i*80,110+(i%3)*8+Math.abs(i-3)*2,28,8,0,0,TAU); g.fill(); }
    const pts=[[170,150],[240,230],[330,300],[440,360]]; g.setLineDash([10,12]); g.lineDashOffset=-t*30; g.strokeStyle='rgba(255,240,200,.9)'; g.lineWidth=4; g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.stroke(); g.setLineDash([]);
    const lab=['Schulter','Brust','Herz']; for(let i=0;i<3;i++){ const [x,y]=pts[i+1]; g.beginPath(); g.arc(x,y,13,0,TAU); S(['#e8eef8','#ffe2a8','#ff8a7a'][i],3); g.font='700 20px Fredoka, sans-serif'; g.lineWidth=5; g.strokeStyle=OUT; g.strokeText(lab[i],x+22,y+7); g.fillStyle='#fff'; g.fillText(lab[i],x+22,y+7); }
    hero(150,140+Math.abs(Math.sin(t*3))*-10,.38); }
  else if(o===0&&k===2){ sky('#14060c','#3a0c18'); stars(20); const hb=1+.08*Math.max(0,Math.sin(t*4.2))**8; const gr=g.createRadialGradient(320,180,10,320,180,230); gr.addColorStop(0,'rgba(255,80,60,'+(.35+.2*hb)+')'); gr.addColorStop(1,'rgba(255,80,60,0)'); g.fillStyle=gr; g.fillRect(0,0,W,H);
    g.save(); g.translate(320,190); g.scale(2.6*hb,2.6*hb); g.beginPath(); g.moveTo(0,40); g.bezierCurveTo(-60,8,-46,-40,0,-22); g.bezierCurveTo(46,-40,60,8,0,40); const hg=g.createLinearGradient(-40,-30,40,40); hg.addColorStop(0,'#ffb0a0'); hg.addColorStop(.5,'#c8303a'); hg.addColorStop(1,'#5a0a18'); S(hg,2); g.restore();
    g.lineWidth=10; for(let i=0;i<9;i++){ const a=i*TAU/9+Math.sin(t*.8+i)*.15, L=150+Math.sin(t+i)*14; g.strokeStyle=OUT; g.beginPath(); g.moveTo(320,190); g.quadraticCurveTo(320+Math.cos(a+.4)*90,190+Math.sin(a+.4)*80,320+Math.cos(a)*L,190+Math.sin(a)*L*.8); g.stroke(); g.strokeStyle='#3e2448'; g.lineWidth=6; g.stroke(); g.lineWidth=10; }
    g.beginPath(); g.moveTo(320,170); g.bezierCurveTo(372,170,374,232,346,258); g.lineTo(320,272); g.lineTo(294,258); g.bezierCurveTo(266,232,268,170,320,170); S('#2a1a2e',4);
    for(const sd of [-1,1]){ g.fillStyle='#e0b0ff'; g.beginPath(); g.ellipse(320+sd*20,206,7,4,sd*.35,0,TAU); g.fill(); g.fillStyle='rgba(224,176,255,.3)'; g.beginPath(); g.arc(320+sd*20,206,16,0,TAU); g.fill(); }
    hero(320,410,.32); }
  else if(o===1&&k===0){ sky('#3a1018','#ff9a5a'); const gr=g.createRadialGradient(320,200,10,320,200,260); gr.addColorStop(0,'rgba(255,230,150,.7)'); gr.addColorStop(1,'rgba(255,230,150,0)'); g.fillStyle=gr; g.fillRect(0,0,W,H);
    const hb=1+.06*Math.max(0,Math.sin(t*3.6))**8; g.save(); g.translate(320,200); g.scale(2.6*hb,2.6*hb); g.beginPath(); g.moveTo(0,40); g.bezierCurveTo(-60,8,-46,-40,0,-22); g.bezierCurveTo(46,-40,60,8,0,40); const hg=g.createLinearGradient(-40,-30,40,40); hg.addColorStop(0,'#fff2c0'); hg.addColorStop(.5,'#ff8a4a'); hg.addColorStop(1,'#c8303a'); S(hg,2); g.restore();
    for(let i=0;i<60;i++){ const p=((t*.25+i/60)%1), a=i*2.4, r=70+p*220; g.fillStyle='rgba(60,30,70,'+(1-p)*.8+')'; g.beginPath(); g.arc(320+Math.cos(a)*r,200+Math.sin(a)*r*.7-p*60,2+3*(1-p),0,TAU); g.fill(); }
    g.fillStyle='rgba(255,255,220,.8)'; for(let i=0;i<20;i++){ const a=rnd()*TAU, r=100+((t*40+i*30)%200); g.beginPath(); g.arc(320+Math.cos(a)*r,200+Math.sin(a)*r*.7,1.6,0,TAU); g.fill(); } hero(320,420,.3); }
  else if(o===1&&k===1){ sky('#ff9a6a','#ffe2a8'); g.fillStyle='rgba(255,250,220,.9)'; g.beginPath(); g.arc(520,250,60,0,TAU); g.fill(); for(const [x,y,w] of [[90,180,90],[580,120,70],[200,90,60]]){ g.fillStyle='#6a8a4a'; g.beginPath(); g.ellipse(x,y,w,w*.24,0,0,TAU); g.fill(); g.fillStyle='rgba(255,230,140,.5)'; g.beginPath(); g.arc(x,y-w*.2,w*.35,0,TAU); g.fill(); }
    titan(300,420,1.0,true,'#ffb060',false); hero(500,392,.3); }
  else { sky('#0e1a2a','#1d3348'); stars(70); const gl=g.createRadialGradient(320,200,10,320,200,200); gl.addColorStop(0,'rgba(255,230,140,.45)'); gl.addColorStop(1,'rgba(255,230,140,0)'); g.fillStyle=gl; g.fillRect(0,0,W,H);
    for(let i=0;i<18;i++){ const a=i*TAU/18+t*.05, x=320+Math.cos(a)*230, y=200+Math.sin(a)*120; const ic=stIsl[i]||(stIsl[i]=islandCanvas(110,77,i,true)); g.globalAlpha=.95; g.drawImage(ic,x-40,y-20+Math.sin(t+i)*3,80,56); } g.globalAlpha=1;
    g.font='700 44px Fredoka, sans-serif'; g.textAlign='center'; g.lineWidth=8; g.strokeStyle=OUT; g.strokeText('Zyklus 1 geschafft',320,195); g.fillStyle='#ffe2a8'; g.fillText('Zyklus 1 geschafft',320,195); g.textAlign='left';
    const w=Math.sin(t*3)*6; g.strokeStyle=OUT; g.lineWidth=8; g.beginPath(); g.moveTo(300,H+4); g.bezierCurveTo(310,H-30,290+w,H-40,306+w,H-62); g.stroke(); g.strokeStyle='#3e2448'; g.lineWidth=4; g.stroke(); g.fillStyle='rgba(200,120,255,'+(.5+.4*Math.sin(t*4))+')'; g.beginPath(); g.arc(306+w,H-62,4,0,TAU); g.fill(); }
  vg(); }
