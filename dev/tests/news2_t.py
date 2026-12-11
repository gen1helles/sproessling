# Pop-ups nach dem Update: Umschmieden + Herausforderung erscheinen einmal (Screenshots n2_*.png)
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev6'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const m=JSON.parse(localStorage.getItem('spr_meta')); m.seen={rank:1,glut2:1,cu1:1,fgift:1,gearvis:1,k7:1,mst:1,hard:1,rest:1,glut:1,risk:1,rival:1,garden:1,duel:1,cgift:1,med:1,chalfair:1,cos2:1}; localStorage.setItem('spr_meta',JSON.stringify(m)); }"); await pg.reload(); await pg.wait_for_timeout(1800)
        if not await pg.evaluate("document.getElementById('sNotes').hidden"): await pg.evaluate("document.getElementById('bNotes').click()"); await pg.wait_for_timeout(900)
        seen=[]
        for i in range(4):
            if await pg.evaluate("document.getElementById('sNews').hidden"): break
            t=await pg.evaluate("document.getElementById('nwT').textContent"); seen.append(t); await pg.screenshot(path=f"n2_{i}.png")
            await pg.evaluate("document.getElementById('bNwOk').click()"); await pg.wait_for_timeout(900)
        await pg.reload(); await pg.wait_for_timeout(2000)
        again=not await pg.evaluate("document.getElementById('sNews').hidden")
        assert 'Umschmieden' in seen and 'Herausforderung' in seen and not again, (seen,again)
        print("OK", seen, errs[:3]); await b.close()
asyncio.run(main())
