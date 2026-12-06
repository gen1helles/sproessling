import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev4'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1500)
        await pg.wait_for_timeout(500); await pg.screenshot(path="rev1.png")
        await pg.wait_for_timeout(1000); await pg.screenshot(path="rev2.png")
        await pg.evaluate("document.getElementById('chNext').click()"); await pg.wait_for_timeout(800)
        await pg.screenshot(path="rev_locked.png")
        print(await pg.evaluate("window.__spr.META.seenIsl")); print(errs[:3]); await b.close()
asyncio.run(main())
