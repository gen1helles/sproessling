import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path="f0.png")
        await pg.evaluate("document.getElementById('t_gear').click()"); await pg.wait_for_timeout(500)
        await pg.screenshot(path="f1.png")
        await pg.evaluate("document.getElementById('t_home').click()"); await pg.wait_for_timeout(500)
        await pg.click("#bPlay"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path="f2.png")
        print(await pg.evaluate("window.__spr.state"))
        print(errs); await b.close()
asyncio.run(main())
