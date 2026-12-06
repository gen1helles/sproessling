import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev6'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        for i in range(6):
            await pg.wait_for_timeout(1600)
            await pg.screenshot(path=f"isl{5-i}.png", clip={"x":0,"y":120,"width":390,"height":420})
            await pg.evaluate("document.getElementById('chPrev').click()")
        print(errs[:3]); await b.close()
asyncio.run(main())
