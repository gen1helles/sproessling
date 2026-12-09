# v1.8: Erwachte Talente (über MAX hinaus), Pop-up, Kosten. Screenshots awk_*.png
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev9'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        # noch nicht alle MAX -> kein Erwachen
        await pg.evaluate("()=>{ const s=window.__spr, M=s.META; M.tal={str:20,vit:20,agi:15,luck:10,rest:5,greed:9,reroll:3,vision:3,mboss:10,mwucht:10,mzaeh:3}; M.seen.awk=0; M.seen.awkm=0; M.gems=200000; s.toMenu(); document.getElementById('t_tal').click(); }"); await pg.wait_for_timeout(1500)
        r0=await pg.evaluate("()=>({lv:document.getElementById('tc0').textContent, pop:!document.getElementById('sNews').hidden && document.getElementById('sNews').textContent})")
        assert 'MAX' in r0['lv'] and not r0['pop'], r0
        # Gier auf MAX -> Erwachen
        await pg.evaluate("()=>{ const s=window.__spr; s.META.tal.greed=10; s.toMenu(); document.getElementById('t_tal').click(); }"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path="awk_pop.png")
        pop=await pg.evaluate("!document.getElementById('sNews').hidden && document.getElementById('sNews').textContent.includes('Erwachte')")
        await pg.evaluate("()=>{ const b=document.getElementById('bNwOk'); if(b) b.click(); }"); await pg.wait_for_timeout(500)
        lv=await pg.evaluate("document.getElementById('tc0').textContent")
        g0=await pg.evaluate("window.__spr.META.gems")
        await pg.evaluate("()=>{ document.getElementById('tc0').click(); document.getElementById('bTalRoll').click(); }"); await pg.wait_for_timeout(400)
        r1=await pg.evaluate("()=>({str:window.__spr.META.tal.str, cost:%d-window.__spr.META.gems, info:document.getElementById('talInfo').textContent})" % g0)
        await pg.screenshot(path="awk_tal.png")
        assert pop and '20/30' in lv and r1['str']==21 and r1['cost']>0, (pop,lv,r1)
        print("OK", lv, r1, errs[:3]); await b.close()
asyncio.run(main())
