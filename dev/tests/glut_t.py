# v1.8: Glut: Auswahlfenster, Wirkung (Leben, Wahl, Wellen), Kristall-Bonus, Rekord. Screenshots glut_*.png
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev6'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ document.querySelectorAll('.modal').forEach(m=>m.hidden=true); const s=window.__spr; s.toMenu(); for(let i=0;i<12;i++) document.getElementById('chPrev').click(); document.getElementById('chNext').click(); }"); await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{ document.querySelectorAll('.modal').forEach(m=>m.hidden=true); const b=document.querySelector('.glutb'); b.click(); }"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ const L=[...document.querySelectorAll('#glList .glr')]; L[1].click(); }"); await pg.wait_for_timeout(100)
        await pg.evaluate("()=>{ const L=[...document.querySelectorAll('#glList .glr')]; L[5].click(); }"); await pg.wait_for_timeout(300)
        await pg.screenshot(path="glut_win.png")
        sm=await pg.evaluate("document.getElementById('glSum').textContent")
        await pg.evaluate("document.getElementById('bGlX').click()"); await pg.wait_for_timeout(400)
        await pg.screenshot(path="glut_home.png")
        lab=await pg.evaluate("document.querySelector('.glutb').textContent")
        sel=await pg.evaluate("window.__spr.flow!==undefined && (window.__spr.META.glut||{})")
        # Lauf im gewählten Kapitel
        r=await pg.evaluate("()=>{ const s=window.__spr; const ci=+Object.keys(s.META.glut)[0]; s.newRun(ci); return {ci, glut:s.G.glut} }"); await pg.wait_for_timeout(900)
        n=await pg.evaluate("document.querySelectorAll('#sPick:not([hidden]) .card').length")
        assert '3' in sm and '45' in sm and lab.endswith('3') and r['glut']==['tough','few'] and n==2, (sm,lab,r,n)
        print("OK", sm, lab, r, n, errs[:3]); await b.close()
asyncio.run(main())
