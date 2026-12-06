import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(1200)
        await pg.click("#bPlay"); await pg.wait_for_timeout(900); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(1200)
        for k in range(30):
            if (await pg.evaluate("window.__spr.state"))=='end': break
            await pg.evaluate("()=>{const P=window.__spr.P,G=window.__spr.G;P.inv=0;P.hp=1;P.shield=0;for(const e of G.en){e.x=P.x+4;e.y=P.y}}"); await pg.wait_for_timeout(400)
        await pg.wait_for_timeout(2500); await pg.evaluate("document.getElementById('bMenu').click()"); await pg.wait_for_timeout(600)
        print('shown', await pg.evaluate("!document.getElementById('sInst').hidden"))
        await pg.screenshot(path="inst.png")
        await pg.click("#instNo"); await pg.click("#bInstOk"); print('never', await pg.evaluate("window.__spr.META.instNo"))
        await pg.evaluate("document.getElementById('bSet').click()"); await pg.wait_for_timeout(300); await pg.screenshot(path="inst_set.png")
        print(errs[:3]); await b.close()
asyncio.run(main())
