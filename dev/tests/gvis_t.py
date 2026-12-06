# Schalter "Ausrüstung sichtbar" im Ausrüstungsreiter + einmaliges Info-Fenster. Screenshots gvis_1.png (Info), gvis_2.png (aus)
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev4'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        for _ in range(3):
            for i in ['bNotes','bNwOk']:
                if await pg.evaluate(f"!!document.getElementById('{i}').offsetParent"): await pg.click('#'+i); await pg.wait_for_timeout(400)
        await pg.click('#t_gear'); await pg.wait_for_timeout(900)
        t=await pg.evaluate("document.getElementById('nwT').textContent"); v=await pg.evaluate("!document.getElementById('sNews').hidden"); await pg.screenshot(path="gvis_1.png")
        await pg.click('#bNwOk'); await pg.wait_for_timeout(300)
        if await pg.evaluate("!!document.getElementById('sFuseHint').offsetParent"): await pg.click('#bFhOk'); await pg.wait_for_timeout(300)
        await pg.click('.gvis'); await pg.wait_for_timeout(400)
        off=await pg.evaluate("[window.__spr.META.gearVis, document.querySelector('.gvis').textContent]"); await pg.screenshot(path="gvis_2.png")
        await pg.click('#t_home'); await pg.wait_for_timeout(300); await pg.click('#t_gear'); await pg.wait_for_timeout(600)
        again=await pg.evaluate("document.getElementById('sNews').hidden")
        print("OK" if v and t=='Ausrüstung am Helden' and off[0]==False and again and not errs else "FEHLER", t, off, again, errs[:3]); await b.close()
asyncio.run(main())
