import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":900,"height":420})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(800)
        await pg.evaluate("""()=>{ const S=window.__spr, d=document.createElement('div'); d.style.cssText='position:fixed;inset:0;background:#2b3149;z-index:999;display:grid;grid-template-columns:repeat(5,160px);gap:12px;padding:12px';
          for(const o of [false,true]) for(let t=0;t<5;t++){ const c=S.chestCanvas(t,320,o); c.style.cssText='width:160px;height:160px'; d.append(c); } document.body.append(d); }""")
        await pg.wait_for_timeout(300); await pg.screenshot(path="chests.png")
        print(errs[:3]); await b.close()
asyncio.run(main())
