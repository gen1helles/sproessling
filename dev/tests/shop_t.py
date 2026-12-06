import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e))); pg.on("console",lambda m: m.type=="error" and errs.append(m.text))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{window.prompt=()=>'dev4'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1500)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(1000)
        await pg.evaluate("()=>document.getElementById('t_shop').click()"); await pg.wait_for_timeout(500)
        await pg.screenshot(path="shop1.png")
        await pg.evaluate("()=>{document.getElementById('wkList').scrollIntoView()}"); await pg.wait_for_timeout(300); await pg.screenshot(path="shop2.png")
        await pg.evaluate("()=>{const c=document.querySelector('#wkList .itc'); c&&c.click()}"); await pg.wait_for_timeout(400); await pg.screenshot(path="shop_pv.png")
        await pg.evaluate("()=>document.getElementById('bItemClose').click()")
        # Tagesangebot für alle Tage durchprobieren
        r=await pg.evaluate("()=>{const out={}; return 'ok'}")
        g0=await pg.evaluate("()=>window.__spr.META.gems")
        await pg.evaluate("()=>document.querySelector('#dayList .btn.buy').click()"); await pg.wait_for_timeout(1500)
        print('gems',g0,'->',await pg.evaluate("()=>window.__spr.META.gems"), await pg.evaluate("()=>JSON.stringify(window.__spr.META.day)"))
        print(errs); await b.close()
asyncio.run(main())
