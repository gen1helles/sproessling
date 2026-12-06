# Freischaltungen nach Kapitelsieg: mittiges Pop-up mit Bild (neue Waffe, neue Fähigkeiten). Screenshots news_1.png, news_2.png
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{ const s=window.__spr; s.META.news=[{t:'wpn',it:{k:'oak',r:1,lv:1}},{t:'sk',ids:['st_chain','meteor']}]; s.toMenu(); }"); await pg.wait_for_timeout(1300)
        v1=await pg.evaluate("!document.getElementById('sNews').hidden"); await pg.screenshot(path="news_1.png")
        await pg.click("#bNwOk"); await pg.wait_for_timeout(900)
        v2=await pg.evaluate("[!document.getElementById('sNews').hidden, document.getElementById('nwT').textContent]"); await pg.screenshot(path="news_2.png")
        await pg.click("#bNwOk"); await pg.wait_for_timeout(500)
        v3=await pg.evaluate("document.getElementById('sNews').hidden")
        print("OK" if v1 and v2[0] and v3 and not errs else "FEHLER", v1, v2, v3, errs[:3]); await b.close()
asyncio.run(main())
