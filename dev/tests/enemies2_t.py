import asyncio
from playwright.async_api import async_playwright
TYPES="blob shooter charger jumper mortar".split()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev6'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        for ci in range(6):
            await pg.evaluate(f"window.__spr.newRun({ci})"); await pg.wait_for_timeout(700)
            await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(500)
            await pg.evaluate(f"()=>{{ const s=window.__spr; s.loadRoom({ci}===5?3:1); }}"); await pg.wait_for_timeout(2300)
            await pg.evaluate(f"""()=>{{ const s=window.__spr, G=s.G; G.en=[]; G.waves=0; G.banner=null; const T={TYPES!r}; let i=0; for(const t of T){{ const e=s.mkEnemy(t,50+i*85,500,0); e.spawnT=0; e.t=999; e.st='idle'; e.face=1; G.en.push(e); i++; }} G.phase='fight'; s.P.dead=true; G.ar=[]; for(const e of G.en){{ e.hp=e.maxHp=1e9; }} }}""")
            await pg.wait_for_timeout(200); await pg.evaluate("()=>{ window.__spr.P.dead=true; window.__spr.G.ar=[]; for(const e of window.__spr.G.en){e.hp=e.maxHp=1e9;} }")
            await pg.screenshot(path=f"ee{ci}.png", clip={"x":0,"y":440,"width":390,"height":140})
        print(errs[:3]); await b.close()
asyncio.run(main())
