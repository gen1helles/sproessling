# Regressionstest: Hrimgar (K3-Boss) darf in Phase 2 beim Eiszapfen-Angriff nicht einfrieren (Endlosschleife bis v1.3.1).
# Erzwingt ~150 Eiszapfen-Würfe in Phase 2 und prüft, dass das Spiel weiterläuft.
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev3'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("window.__spr.newRun(2)"); await pg.wait_for_timeout(1000); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{ window.__spr.loadRoom(19); window.__spr.spawnRoom(); }"); await pg.wait_for_timeout(2500)
        await pg.evaluate("""()=>{ window.__n=0; window.__iv=setInterval(()=>{ const G=window.__spr.G,P=window.__spr.P,e=G.boss; if(!e) return; P.hp=P.maxHp; P.inv=1;
            e.hp=Math.min(e.maxHp*.3,Math.max(e.hp,e.maxHp*.1)); if(!e.p2) return; if(e.st==='cast') e.t=Math.min(e.t,.02); if(e.st==='idle'){ e.seq=['icicles']; e.t=0; window.__n++; P.x=40+((window.__n*37)%360); } },30); }""")
        ok=True
        for i in range(12):
            try: await asyncio.wait_for(pg.evaluate("1"),timeout=5)
            except asyncio.TimeoutError: ok=False; break
            await pg.wait_for_timeout(1000)
        n=await asyncio.wait_for(pg.evaluate("[window.__n, window.__spr.G.boss&&window.__spr.G.boss.p2, window.__spr.G.ln.length]"),timeout=5) if ok else None
        print("OK" if ok and n[0]>50 else "FEHLER (eingefroren?)", n, errs[:3]); await b.close()
asyncio.run(main())
