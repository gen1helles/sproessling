import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(900)
        await pg.evaluate("()=>{ const M=window.__spr.META; for(let i=0;i<3;i++) M.items.push({id:++M.iid,k:'fox',r:1,l:1,m:1,sub:[]}); }")
        await pg.evaluate("document.getElementById('t_gear').click()"); await pg.wait_for_timeout(900)
        print(await pg.evaluate("!document.getElementById('sFuseHint').hidden"))
        await pg.screenshot(path="fh.png")
        await pg.click('#bFhOk'); await pg.evaluate("document.getElementById('t_home').click()"); await pg.evaluate("document.getElementById('t_gear').click()"); await pg.wait_for_timeout(700)
        print(await pg.evaluate("!document.getElementById('sFuseHint').hidden"))
        print(errs[:3]); await b.close()
asyncio.run(main())
