# 1) Gegner, die in einer abgeschlossenen Felsnische entstehen, werden aufs nächste erreichbare Feld gesetzt (Türme bleiben).
#    Außerdem: kein Kapitel-Raum verschiebt seine festen Spawns.
# 2) Wurzeln schlagen (Sprössling) heilt nur, solange wache Gegner leben.
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev7'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("window.__spr.newRun(4)"); await pg.wait_for_timeout(700); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(200)
        r=await pg.evaluate("""()=>{ const s=window.__spr; s.loadRoom(6); const a=s.mkEnemy('blob',60,220,0), t=s.mkEnemy('pylon',60,220,0);
          return {a:[a.x,a.y], t:[t.x,t.y], fa:s.flow[Math.floor(a.x/40)+Math.floor(a.y/40)*11]}; }""")
        assert r['a']!=[60,220] and r['fa']>=0 and r['t']==[60,220], r
        # Wurzeln
        await pg.evaluate("window.__spr.newRun(5)"); await pg.wait_for_timeout(700); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(200)
        h=await pg.evaluate("""async()=>{ const s=window.__spr, G=s.G, P=s.P; G.char='sprout'; let i=0; for(;i<s.CHAPTERS[5].rooms.length;i++){ s.loadRoom(i); if(G.exp) break; }
          await new Promise(r=>setTimeout(r,1800)); const aw0=G.en.filter(e=>!e.dead&&!e.sleep).length; G.en=G.en.filter(e=>e.sleep); P.inv=99; P.moving=false; P.hp=P.maxHp*.5; const h0=P.hp;
          await new Promise(r=>setTimeout(r,2000)); const h1=P.hp; for(const e of G.en) e.sleep=false; P.inv=99;
          await new Promise(r=>setTimeout(r,2000)); return {room:i,exp:!!G.exp,aw0,h0,h1,h2:P.hp,ph:G.phase}; }""")
        assert abs(h['h1']-h['h0'])<1 and h['h2']>h['h1'], h
        print("OK", r, h, errs[:3]); await b.close()
asyncio.run(main())
