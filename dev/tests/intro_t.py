import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html"); await pg.wait_for_timeout(700); await pg.screenshot(path="sp0.png"); await pg.wait_for_timeout(2600)
        for i in range(3):
            await pg.screenshot(path=f"in{i}.png")
            await pg.click("#bInNext"); await pg.wait_for_timeout(700)
        print('intro hidden', await pg.evaluate("document.getElementById('sIntro').hidden"), await pg.evaluate("window.__spr.META.intro"))
        await pg.wait_for_timeout(300); await pg.click("#bPlay"); await pg.wait_for_timeout(1000)
        await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path="f3.png")
        print('hint', await pg.evaluate("document.getElementById('ghint').hidden"))
        await pg.evaluate("()=>{window.__spr.loadRoom(1)}"); await pg.wait_for_timeout(300)
        print('hint after', await pg.evaluate("document.getElementById('ghint').hidden"), await pg.evaluate("window.__spr.META.hint1"))
        await pg.reload(); await pg.wait_for_timeout(1200)
        print('intro after reload hidden', await pg.evaluate("document.getElementById('sIntro').hidden"))
        print(errs); await b.close()
asyncio.run(main())
