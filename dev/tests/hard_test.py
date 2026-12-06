import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":800},device_scale_factor=2)
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{localStorage.setItem('spr_best',JSON.stringify({room:10,wins:1,time:110,gems:100,kills:50,total:500}));}"); await pg.reload(); await pg.wait_for_timeout(800)
        await pg.click("#chPrev"); await pg.wait_for_timeout(300)
        await pg.click(".hardt"); await pg.wait_for_timeout(400); await pg.screenshot(path="h_lobby.png")
        await pg.click("#bPlay"); await pg.wait_for_timeout(700); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(1500)
        print(await pg.evaluate("()=>[window.__spr.G.hard, window.__spr.G.en.map(e=>Math.round(e.maxHp)).join(',')]"))
        print(errs); await b.close()
asyncio.run(main())
