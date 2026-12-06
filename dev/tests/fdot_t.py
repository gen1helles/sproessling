# Roter Hinweis-Punkt am Ausrüstungsreiter, wenn etwas verschmolzen werden kann. Screenshot fdot.png
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{ const s=window.__spr, M=s.META; M.items=[]; M.eq={}; s.toMenu(); }"); await pg.wait_for_timeout(300)
        d0=await pg.evaluate("document.getElementById('t_gear').classList.contains('dot')")
        await pg.evaluate("()=>{ const s=window.__spr, M=s.META; for(let i=0;i<3;i++) M.items.push({id:800+i,k:'ranger',r:0,l:1,m:0,sub:[]}); s.toMenu(); }"); await pg.wait_for_timeout(300)
        d1=await pg.evaluate("document.getElementById('t_gear').classList.contains('dot')")
        await pg.screenshot(path="fdot.png", clip={"x":0,"y":744,"width":390,"height":100})
        assert not d0 and d1, (d0,d1)
        print("OK", d0, d1, errs[:3]); await b.close()
asyncio.run(main())
