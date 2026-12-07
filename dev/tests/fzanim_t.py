# Verschmelz-Animation: 3 Gegenstände kreisen zusammen, Blitz + Lichtsäule + Stempel. Screenshots fz_0..3.png
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev6'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("""()=>{ const s=window.__spr, M=s.META; M.fuseHint=1; const L=[]; for(let i=0;i<3;i++){ const it={id:9900+i,k:'long',r:2,l:3,m:1,sub:[['crit',.02]]}; M.items.push(it); L.push(it); }
          s.toMenu(); s.openFuse(L[0]); }"""); await pg.wait_for_timeout(400)
        await pg.evaluate("window.__spr.doFuse()")
        for i,t in enumerate([450,700,1050,1100]):
            await pg.wait_for_timeout(t); await pg.screenshot(path=f"fz_{i}.png")
        r=await pg.evaluate("({st:document.getElementById('chStamp').textContent, next:!document.getElementById('bChNext').hidden, r:window.__spr.META.items.find(i=>i.id===9900).r})")
        assert r['st']=='EPISCH!' and r['next'] and r['r']==3, r
        print("OK", r, errs[:3]); await b.close()
asyncio.run(main())
