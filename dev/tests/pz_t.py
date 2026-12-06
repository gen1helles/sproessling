# Feuerschnecken-Spuren verschwinden auch in Räumen ohne Glutspalten (Bug bis v1.4.0: nur mit Spalten)
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev6'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("window.__spr.newRun(4)"); await pg.wait_for_timeout(1000); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{ const s=window.__spr, G=s.G; s.P.hp=1e6; s.P.maxHp=1e6; const e=s.mkEnemy('snail',200,300,0); e.spawnT=0; e.sleep=false; G.en.push(e); }")
        await pg.wait_for_timeout(1500)
        n1=await pg.evaluate("()=>{ const G=window.__spr.G; for(const e of G.en) if(e.type==='snail') window.__spr.kill(e); return {pz:G.pz.length}}")
        await pg.wait_for_timeout(3500)
        n2=await pg.evaluate("window.__spr.G.pz.length")
        assert n1['pz']>0 and n2==0, (n1,n2)
        print("OK", n1, n2, errs[:3]); await b.close()
asyncio.run(main())
