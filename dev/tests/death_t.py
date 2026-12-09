# v1.8: Todesanalyse auf dem Endbildschirm (Besiegt von, Schaden durch). Screenshot death_end.png
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev10'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; s.META.seen.k10=1; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.newRun(9); }"); await pg.wait_for_timeout(900)
        await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ const s=window.__spr; s.loadRoom(10); }"); await pg.wait_for_timeout(1500)
        await pg.evaluate("()=>{ const s=window.__spr, G=s.G, P=s.P; P.shield=0; P.inv=0; s.META.feather=0; G.bl.push({src:'xbow',x:P.x,y:P.y,vx:0,vy:0,dmg:30,r:8,life:3,bn:0}); }"); await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{ const s=window.__spr, G=s.G, P=s.P; P.hp=10; P.shield=0; P.inv=0; G.bl.push({src:'garg',x:P.x,y:P.y,vx:0,vy:0,dmg:500,r:8,life:3,bn:0}); }")
        for _ in range(40):
            st=await pg.evaluate("window.__spr.state")
            if st=='end': break
            await pg.wait_for_timeout(500)
        await pg.wait_for_timeout(1500)
        txt=await pg.evaluate("document.getElementById('endStats').textContent")
        await pg.screenshot(path="death_end.png")
        fb=await pg.evaluate("(window.__spr.META.fb||[]).slice(-1).map(e=>e.by)")
        assert 'Wasserspeier' in txt and 'Schaden:' in txt, txt
        print("OK", txt, fb, errs[:3]); await b.close()
asyncio.run(main())
