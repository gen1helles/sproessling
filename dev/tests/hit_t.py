import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev4'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("window.__spr.newRun(1)"); await pg.wait_for_timeout(1200); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{const S=window.__spr.S; S.multi=2; S.diag=2; S.crit=3; window.__spr.loadRoom(6); window.__spr.spawnRoom(); }"); await pg.wait_for_timeout(2200)
        for i in range(5):
            await pg.evaluate("()=>{const G=window.__spr.G,P=window.__spr.P;P.hp=P.maxHp;P.inv=1; for(const e of G.en) if(e.spawnT<=0) e.hp=Math.min(e.hp,e.maxHp*.15);}")
            await pg.wait_for_timeout(260); await pg.screenshot(path=f"hit{i}.png")
        print(errs[:3]); await b.close()
asyncio.run(main())
