import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(900)
        await pg.evaluate("window.__spr.newRun(0)"); await pg.wait_for_timeout(900); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{ const s=window.__spr; s.loadRoom(9); s.spawnRoom(); }"); await pg.wait_for_timeout(2500)
        for k in range(20):
            st=await pg.evaluate("()=>{const G=window.__spr.G,P=window.__spr.P;P.hp=P.maxHp;P.inv=1;for(const e of G.en) e.hp=Math.min(e.hp,1);return window.__spr.state}")
            if st=='end': break
            await pg.wait_for_timeout(500)
        await pg.wait_for_timeout(1300); await pg.screenshot(path="win1.png")
        await pg.wait_for_timeout(1500); await pg.screenshot(path="win2.png")
        await pg.evaluate("document.getElementById('bEndDet').click()"); await pg.wait_for_timeout(300); await pg.screenshot(path="win3.png", full_page=True)
        await pg.evaluate("document.getElementById('bMenu').click()"); await pg.wait_for_timeout(1200); await pg.screenshot(path="win4.png")
        print(await pg.evaluate("JSON.stringify(window.__spr.META.news)")); print(errs[:3]); await b.close()
asyncio.run(main())
