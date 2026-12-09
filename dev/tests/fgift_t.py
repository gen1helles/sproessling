# Verschmelz-Geschenk: nach erstem Kapitelsieg 3 gleiche Gegenstände + Erklärung; "Jetzt verschmelzen" öffnet Ausrüstung mit Verschmelz-Hinweis.
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev2'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const m=JSON.parse(localStorage.getItem('spr_meta')); m.seen={cu1:1,hard:1,rest:1}; delete m.fuseHint; localStorage.setItem('spr_meta',JSON.stringify(m)); }"); await pg.reload(); await pg.wait_for_timeout(1800)
        if not await pg.evaluate("document.getElementById('sNotes').hidden"): await pg.click('#bNotes'); await pg.wait_for_timeout(900)
        t=await pg.evaluate("document.getElementById('nwT').textContent"); await pg.screenshot(path="fgift_1.png")
        await pg.click('#bNwOk'); await pg.wait_for_timeout(1200)
        fh=await pg.evaluate("!document.getElementById('sFuseHint').hidden"); await pg.screenshot(path="fgift_2.png")
        print("OK" if t=='Fusion' and fh and not errs else "FEHLER", t, fh, errs[:3]); await b.close()
asyncio.run(main())
