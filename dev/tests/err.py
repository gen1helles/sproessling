import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={"width":390,"height":800})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(800)
        try:
            await pg.click("#bPlay",timeout=2000); await pg.wait_for_timeout(500)
        except Exception as e: errs.append("click:"+str(e)[:100])
        print(errs); await b.close()
asyncio.run(main())
