# Ausweich-Druck messen: ein einfacher Ausweich-Bot spielt Räume eines Kapitels mit festen Endgame-Werten.
# Misst je Raum: Schaden in max. Leben (1,0 = einmal komplett tot) und Räumzeit.
# Aufruf: bash dev/srv.sh && python3 dev/tools/druck.py <Kapitelnummer> [Raumliste z. B. 1,4,8] [atk] [hp]
# Grenzen: Bot sieht Kugeln, Bodenmarker, Nahkämpfer, Sporenwolken und Myzelfäden (K16), aber keine Strahlen/Sägen/Loren. Er ist schlechter als
# ein guter Mensch beim Lesen von Mustern, aber perfekt im Reagieren. Nur als Vergleich zwischen Kapiteln nutzen.
import asyncio, sys
from playwright.async_api import async_playwright
K = int(sys.argv[1]) if len(sys.argv) > 1 else 13
ROOMS = [int(x) for x in sys.argv[2].split(',')] if len(sys.argv) > 2 and sys.argv[2] else None
ATK = float(sys.argv[3]) if len(sys.argv) > 3 else 409
HP = float(sys.argv[4]) if len(sys.argv) > 4 else 600
BOT = r"""
(()=>{ const S=window.__spr; const DIRS=[]; for(let k=0;k<16;k++) DIRS.push([Math.cos(k*Math.PI/8),Math.sin(k*Math.PI/8)]); DIRS.push([0,0]);
 let keep=[0,0], last=-9; const RT=window.__RT||.22;
 window.__bot=()=>{ const G=S.G, P=S.P; if(!G||G.phase!=='fight') return {x:0,y:0,m:0};
  if(G.time-last<RT){ return {x:keep[0],y:keep[1],m:keep[0]||keep[1]?1:0}; } last=G.time; // Reaktionszeit wie ein Mensch
  const sp=P.speed||170;
  let best=null, bs=1e9; const en=G.en.filter(e=>!e.dead&&!e.air);
  for(const [dx,dy] of DIRS){ let s=0; let ok=true;
   for(const t of [.08,.16,.26,.38]){ const px=P.x+dx*sp*t, py=P.y+dy*sp*t; if(window.__ms&&window.__ms(px+dx*14,py+dy*14)){ s+=50; ok=false; break; }
    for(const b of G.bl){ if(6-(b.life||6)<RT) continue; const bx=b.x+b.vx*t, by=b.y+b.vy*t, d=Math.hypot(bx-px,by-py); const R=(b.r||7)+(P.hr||12)+6; if(d<R) s+=30*(1-t); else if(d<R+18) s+=3*(1-t); }
    for(const m of G.mk){ const left=(m.dur||1)-(m.t||0); if(left<t+.15&&Math.hypot(m.x-px,m.y-py)<(m.r||30)+(P.hr||12)+4) s+=25; }
    for(const c of (G.sc||[])) if(Math.hypot(c.x-px,c.y-py)<c.r*.85+(P.hr||12)) s+=15*(1-t);
    for(const h of (G.th||[])){ if(h.t<h.warn-.45||h.t>h.life) continue; const dx=h.x1-h.x0, dy=h.y1-h.y0, L=dx*dx+dy*dy||1, q=Math.max(0,Math.min(1,((px-h.x0)*dx+(py-h.y0)*dy)/L)); if(Math.hypot(px-h.x0-dx*q,py-h.y0-dy*q)<10+(P.hr||12)) s+=20*(1-t); }
    for(const e of en){ const d=Math.hypot(e.x-px,e.y-py); if(d<e.r+(P.hr||12)+30) s+=e.boss?25:12; } }
   if(dx===0&&dy===0) s-=1.2; // stehen = schießen
   // Wunschabstand zum nächsten Gegner
   let nd=1e9; for(const e of en) nd=Math.min(nd,Math.hypot(e.x-P.x-dx*30,e.y-P.y-dy*30)); if(nd<1e9) s+=Math.abs(nd-190)/400;
   if(keep&&dx===keep[0]&&dy===keep[1]) s-=.4;
   if(s<bs){ bs=s; best=[dx,dy]; } }
  keep=best; const m=best[0]||best[1]?1:0; window.__rec&&0; return {x:best[0],y:best[1],m}; };
})();
"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={"width": 390, "height": 844})
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate(f"()=>{{window.prompt=()=>'dev{min(19,K+1)}'; document.getElementById('bCode').click();}}"); await pg.wait_for_timeout(2600)
        await pg.evaluate("()=>document.querySelectorAll('.modal').forEach(m=>m.hidden=true)")
        ci = K - 1
        await pg.evaluate(f"window.__spr.newRun({ci})"); await pg.wait_for_timeout(900)
        await pg.evaluate("document.querySelector('.card')&&document.querySelector('.card').click()"); await pg.wait_for_timeout(300)
        await pg.evaluate(BOT)
        n = await pg.evaluate(f"window.__spr.CHAPTERS[{ci}].rooms.length")
        rooms = ROOMS or list(range(0, n - 1, 3))
        tot = 0
        print(f"K{K} ({await pg.evaluate(f'window.__spr.CHAPTERS[{ci}].n')}), Angriff {ATK}, Leben {HP}")
        for i in rooms:
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(300); await pg.evaluate("window.__spr.G.dmgBy={}")
            await pg.evaluate(f"""()=>{{ const s=window.__spr; const P=s.P; const sk={{multi:1,front:1,diag:2,fire:1,ice:1,speed:2,crit:3,dodge:1}}; for(const k in sk) s.S[k]=sk[k];
              clearInterval(window.__keep); window.__keep=setInterval(()=>{{ P.atk={ATK}; P.maxHp={HP}; if(P.hp<1e8) P.hp=1e9; document.querySelectorAll('.modal').forEach(m=>{{ if(m.id==='sPick'&&!m.hidden){{ const c=m.querySelector('.card'); c&&c.click(); }} }}); }},50); }}""")
            t0 = await pg.evaluate("window.__spr.G.time")
            done = False
            for _ in range(160):  # max 80 s
                await pg.wait_for_timeout(500)
                st = await pg.evaluate("()=>{const G=window.__spr.G; return {ph:G.phase, n:G.en.filter(e=>!e.dead).length, w:G.waves||0, room:G.room}}")
                if st['ph'] != 'fight' and st['n'] == 0: done = True; break
            dt = await pg.evaluate("window.__spr.G.time") - t0
            dm = await pg.evaluate("window.__spr.G.rdmg||0")
            tot += dm
            by = await pg.evaluate("()=>{const G=window.__spr.G,P=window.__spr.P; const o={}; for(const k in G.dmgBy||{}) o[k]=+(G.dmgBy[k]/P.maxHp).toFixed(2); const b=G.en.find(e=>(e.boss||e.mid)&&!e.dead); return [o, b?Math.round(100*b.hp/b.maxHp):null, G.en.filter(e=>!e.dead).map(e=>e.type+':'+Math.round(100*e.hp/e.maxHp)+'%')]}")
            print(f"  Raum {i+1:2d}: Schaden {dm:5.2f} × max. Leben, Zeit {dt:5.1f} s{'' if done else ' (nicht geräumt)'}{'' if by[1] is None else f', Boss-Rest {by[1]} %'}  {by[0]}{'' if done else '  übrig '+str(by[2])}")
        print(f"  Summe {tot:.2f} × max. Leben über {len(rooms)} Räume, Ø {tot/len(rooms):.2f}")
        print("ERR", errs[:4]); await b.close()
asyncio.run(main())
