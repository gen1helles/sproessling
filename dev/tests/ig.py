import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{window.prompt=()=>'dev4'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.wait_for_timeout(800); await pg.click("#bPlay"); await pg.wait_for_timeout(900)
        await pg.screenshot(path="g_pick.png")
        await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path="g_room.png")
        await pg.evaluate("()=>{window.__spr.openPick('pact')}"); await pg.wait_for_timeout(700)
        await pg.screenshot(path="g_pact.png")
        await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(500)
        await pg.keyboard.press("p"); await pg.wait_for_timeout(500)
        await pg.screenshot(path="g_pause.png")
        await pg.keyboard.press("p"); await pg.wait_for_timeout(300)
        for k in range(30):
            st=await pg.evaluate("window.__spr.state")
            if st=='end': break
            await pg.evaluate("()=>{const P=window.__spr.P,G=window.__spr.G;P.inv=0;P.hp=1;P.shield=0; for(const e of G.en){e.x=P.x+5;e.y=P.y;}}")
            await pg.wait_for_timeout(400)
        await pg.wait_for_timeout(2500); await pg.screenshot(path="g_end.png")
        print(errs); await b.close()
asyncio.run(main())
