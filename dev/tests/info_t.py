# Große Info-Fenster: Albtraum beim ersten Einschalten, Rückenwind/Pakt per Tipp. Screenshots info_hard.png
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev3'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const m=JSON.parse(localStorage.getItem('spr_meta')); m.seen={cu1:1}; localStorage.setItem('spr_meta',JSON.stringify(m)); }"); await pg.reload(); await pg.wait_for_timeout(1500)
        await pg.evaluate("()=>{ for(const id of ['sNews','sNotes','sInst']) document.getElementById(id).hidden=true; for(let i=0;i<6&&!document.querySelector('.hardt');i++) document.getElementById('chPrev').click(); document.querySelector('.hardt').click(); }"); await pg.wait_for_timeout(700)
        v1=await pg.evaluate("[!document.getElementById('sNews').hidden, document.getElementById('nwT').textContent]"); await pg.screenshot(path="info_hard.png")
        await pg.click("#bNwOk"); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ document.querySelector('.hardt').click(); }"); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ document.querySelector('.hardt').click(); }"); await pg.wait_for_timeout(500)
        v2=await pg.evaluate("[document.getElementById('sNews').hidden, !document.getElementById('toast').hidden]")
        print("OK" if v1[0] and v1[1]=='Albtraum-Modus' and v2==[True,True] and not errs else "FEHLER", v1, v2, errs[:3]); await b.close()
asyncio.run(main())
