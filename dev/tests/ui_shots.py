import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{window.prompt=()=>'dev4'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.screenshot(path="u_home.png")
        for t in ['shop','gear','tal']:
            await pg.evaluate(f"document.getElementById('t_{t}')&&document.getElementById('t_{t}').click()"); await pg.wait_for_timeout(500)
            await pg.screenshot(path=f"u_{t}.png")
        await pg.evaluate("document.getElementById('t_home').click()"); await pg.wait_for_timeout(300)
        await pg.evaluate("document.getElementById('bSet')&&document.getElementById('bSet').click()"); await pg.wait_for_timeout(400)
        await pg.screenshot(path="u_set.png")
        print(errs, await pg.evaluate("[...document.querySelectorAll('.tabs button, .tabs > *')].map(x=>x.id).join(',')")); await b.close()
asyncio.run(main())
