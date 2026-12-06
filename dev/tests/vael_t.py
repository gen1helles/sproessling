# K5-Boss Vael: beide Phasen laufen ~12 s fehlerfrei (Smoke-Test nach Buff v1.4.1). Screenshot vael.png
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev6'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("window.__spr.newRun(4)"); await pg.wait_for_timeout(1000); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(500)
        n=await pg.evaluate("window.__spr.CHAPTERS[4].rooms.length")
        await pg.evaluate(f"()=>{{ const s=window.__spr; s.loadRoom({n-1}); s.P.hp=s.P.maxHp=1e7; }}"); await pg.wait_for_timeout(9000)
        r1=await pg.evaluate("()=>{ const B=window.__spr.G.boss; return {hp:B.maxHp, st:B.st, mk:window.__spr.G.mk.length} }")
        await pg.evaluate("()=>{ const B=window.__spr.G.boss; B.hp=B.maxHp*.49; }"); await pg.wait_for_timeout(8000)
        await pg.screenshot(path="vael.png")
        r2=await pg.evaluate("()=>{ const B=window.__spr.G.boss; return {p2:!!B.p2, st:B.st, hp:window.__spr.P.hp, mx:window.__spr.P.maxHp, ph:window.__spr.G.phase, x:Math.round(window.__spr.P.x), y:Math.round(window.__spr.P.y)} }")
        assert r2['p2'] and not errs, (r2,errs)
        print("OK", r1, r2, errs[:3]); await b.close()
asyncio.run(main())
