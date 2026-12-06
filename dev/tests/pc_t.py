import asyncio,sys
from playwright.async_api import async_playwright
W,H=int(sys.argv[1]) if len(sys.argv)>1 else 1920, int(sys.argv[2]) if len(sys.argv)>2 else 1080
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":W,"height":H})
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{window.prompt=()=>'dev4'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1500)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(1200)
        await pg.screenshot(path=f"{W}_pc_lobby.png")
        for t in ['t_gear','t_shop']:
            await pg.evaluate(f"()=>document.getElementById('{t}')&&document.getElementById('{t}').click()"); await pg.wait_for_timeout(400)
            await pg.screenshot(path=f"{W}_pc_{t}.png")
        await pg.evaluate("()=>window.__spr.newRun(1)"); await pg.wait_for_timeout(500)
        await pg.screenshot(path=f"{W}_pc_pick.png")
        for i in range(6):
            if await pg.evaluate("()=>window.__spr.state")!='pick': break
            await pg.evaluate("()=>{const c=document.querySelector('#cards > *'); c&&c.click()}"); await pg.wait_for_timeout(900)
        await pg.wait_for_timeout(1500); await pg.screenshot(path=f"{W}_pc_play.png")
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(500); await pg.screenshot(path=f"{W}_pc_pause.png")
        print(errs); await b.close()
asyncio.run(main())
