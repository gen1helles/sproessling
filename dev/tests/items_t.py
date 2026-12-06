import asyncio, sys
from playwright.async_api import async_playwright
OUTP=sys.argv[1] if len(sys.argv)>1 else 'items.png'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":900,"height":700})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(800)
        await pg.evaluate("""()=>{ const S=window.__spr, d=document.createElement('div'); d.style.cssText='position:fixed;inset:0;background:#24313c;z-index:999;display:grid;grid-template-columns:repeat(9,96px);gap:6px;padding:8px'; 
          const keys=Object.keys(S.ITEMS); let i=0; for(const k of keys){ const r=[0,2,4][i++%3]; const c=S.itemCanvas({k,r},192); c.style.cssText='width:96px;height:96px;border-radius:14px;border:3px solid #111'; d.append(c); } document.body.append(d); }""")
        await pg.wait_for_timeout(300); await pg.screenshot(path=""+OUTP)
        print(errs[:3]); await b.close()
asyncio.run(main())
