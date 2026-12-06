import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev4'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const M=window.__spr.META; M.chests=[3,3]; }")
        await pg.evaluate("document.getElementById('t_shop').click()"); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ const b=[...document.querySelectorAll('#shopList .btn.buy')][1]; b.click(); }"); await pg.wait_for_timeout(700)
        await pg.screenshot(path="co0.png")
        await pg.evaluate("()=>{ const r=Math.random; window._r=r; Math.random=()=>0.9995; setTimeout(()=>{Math.random=r},300); document.getElementById('chStage').click(); }")
        for i,t in enumerate([1500,1200,900,700,900,1500]):
            await pg.wait_for_timeout(t); await pg.screenshot(path=f"co{i+1}.png")
        print(await pg.evaluate("document.getElementById('chStamp').textContent"))
        print(errs[:3]); await b.close()
asyncio.run(main())
