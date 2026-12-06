import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":780},device_scale_factor=2)
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e))); pg.on("console",lambda m: m.type=="error" and errs.append(m.text))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{window.prompt=()=>'dev4'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1500)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(1200)
        await pg.screenshot(path="sh_lobby.png", clip={"x":0,"y":0,"width":390,"height":80})
        await pg.evaluate("()=>document.getElementById('bShareTop').click()"); await pg.wait_for_timeout(2500)
        await pg.screenshot(path="sh_modal.png")
        src=await pg.evaluate("()=>document.getElementById('shImg').src")
        import base64; open("sh_card.png","wb").write(base64.b64decode(src.split(',')[1]))
        print(errs); await b.close()
asyncio.run(main())
