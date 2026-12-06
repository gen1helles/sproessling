import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev3'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.click("#bPlay"); await pg.wait_for_timeout(900); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(1500)
        await pg.evaluate("()=>window.__spr.loadRoom(2)"); await pg.wait_for_timeout(500)
        await pg.keyboard.press("p"); await pg.wait_for_timeout(400)
        await pg.click("#bQuit"); await pg.wait_for_timeout(300)
        await pg.screenshot(path="pq_pause.png")
        await pg.click("#bQuit"); await pg.wait_for_timeout(800)
        print('state', await pg.evaluate("window.__spr.state"), await pg.evaluate("document.getElementById('bCont').hidden"), await pg.evaluate("document.getElementById('bCont').textContent"))
        await pg.click("#bCont"); await pg.wait_for_timeout(1200)
        print('resumed', await pg.evaluate("[window.__spr.state, window.__spr.G.room]"))
        print(errs[:3]); await b.close()
asyncio.run(main())
