import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1920,"height":1080})
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{window.prompt=()=>'dev4'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1500)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(1000)
        S="()=>window.__spr.state"
        await pg.keyboard.press('ArrowLeft'); await pg.wait_for_timeout(300)
        print('chap', await pg.evaluate("()=>document.getElementById('chT').textContent"))
        await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(300)
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(900)
        print('after enter', await pg.evaluate(S))
        for i in range(6):
            if await pg.evaluate(S)!='pick': break
            await pg.keyboard.press('2'); await pg.wait_for_timeout(900)
        print('after picks', await pg.evaluate(S))
        await pg.keyboard.down('w'); await pg.wait_for_timeout(600); await pg.keyboard.up('w'); await pg.wait_for_timeout(800)
        await pg.screenshot(path="kb_play.png")
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400); print('esc', await pg.evaluate(S))
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(400); print('esc2', await pg.evaluate(S))
        await pg.evaluate("()=>window.dispatchEvent(new Event('blur'))"); await pg.wait_for_timeout(300); print('blur', await pg.evaluate(S))
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(400); print('enter in pause', await pg.evaluate(S))
        # chest via keyboard
        await pg.evaluate("()=>{const M=window.__spr.META; M.chests=[1]; localStorage.setItem('spr_meta',JSON.stringify(M));}"); await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(1000)
        await pg.evaluate("document.getElementById('homeChests')&&document.getElementById('homeChests').click()"); await pg.wait_for_timeout(400)
        await pg.keyboard.press('Space'); await pg.wait_for_timeout(3500); await pg.screenshot(path="kb_chest.png")
        print('next visible', await pg.evaluate("()=>!document.getElementById('bChNext').hidden"))
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(500); print('chest closed', await pg.evaluate("()=>document.getElementById('sChest').hidden"))
        await pg.evaluate("()=>document.getElementById('bSet').click()"); await pg.wait_for_timeout(300); await pg.screenshot(path="kb_set.png")
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(300); print('set closed', await pg.evaluate("()=>document.getElementById('sSet').hidden"))
        print(errs); await b.close()
asyncio.run(main())
