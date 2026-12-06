import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":800},device_scale_factor=2)
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{const M=window.__spr.META; M.chests=[1,1]; localStorage.setItem('spr_meta',JSON.stringify(M));}"); await pg.reload(); await pg.wait_for_timeout(800)
        await pg.evaluate("document.getElementById('homeChests')&&document.getElementById('homeChests').click()"); await pg.wait_for_timeout(500)
        for k in range(8):
            await pg.mouse.click(195,400); await pg.wait_for_timeout(500)
        await pg.screenshot(path="chest.png"); print(errs); await b.close()
asyncio.run(main())
