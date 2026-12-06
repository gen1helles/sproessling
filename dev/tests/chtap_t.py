# Truhe öffnet auch per Tipp irgendwo auf den Bildschirm (nicht nur auf die Truhe).
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{ const s=window.__spr; s.META.chests.push(0,0); document.getElementById('homeChests').hidden=false; document.getElementById('homeChests').click(); }"); await pg.wait_for_timeout(600)
        n0=await pg.evaluate("window.__spr.META.chests.length")
        await pg.mouse.click(40,800); await pg.wait_for_timeout(4000)
        n1=await pg.evaluate("window.__spr.META.chests.length"); nx=await pg.evaluate("!document.getElementById('bChNext').hidden")
        await pg.mouse.click(40,800); await pg.wait_for_timeout(500)
        n2=await pg.evaluate("window.__spr.META.chests.length")
        ok=n1==n0-1 and nx and n2==n1
        print("OK" if ok else "FEHLER", n0,n1,n2,nx, errs[:3]); await b.close()
asyncio.run(main())
