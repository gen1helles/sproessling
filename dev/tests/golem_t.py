import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev3'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("document.getElementById('t_gear').click()"); await pg.wait_for_timeout(400)
        await pg.evaluate("document.querySelector('.herob').click()"); await pg.wait_for_timeout(500)
        await pg.evaluate("document.getElementById('charList').scrollTop=999"); await pg.wait_for_timeout(200)
        await pg.screenshot(path="gl_list.png")
        await pg.evaluate("()=>{const M=window.__spr.META; M.gems=99999; }"); 
        await pg.evaluate("()=>{ const bs=[...document.querySelectorAll('#charList .chc.lock button')]; bs[bs.length-1].click(); }"); await pg.wait_for_timeout(500)
        await pg.evaluate("document.getElementById('bCharClose').click()"); await pg.wait_for_timeout(300)
        await pg.screenshot(path="gl_gear.png")
        print(await pg.evaluate("[window.__spr.META.char, window.__spr.META.chars.join()]"))
        await pg.evaluate("document.getElementById('t_home').click()"); await pg.wait_for_timeout(300)
        await pg.screenshot(path="gl_home.png")
        await pg.click("#bPlay"); await pg.wait_for_timeout(900); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(9000)
        print(await pg.evaluate("[window.__spr.P.shield, window.__spr.G.char, Math.round(window.__spr.P.maxHp), Math.round(window.__spr.P.speed)]"))
        await pg.screenshot(path="gl_run.png")
        print(errs[:5]); await b.close()
asyncio.run(main())
