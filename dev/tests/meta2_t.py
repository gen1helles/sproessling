# v1.4.4: Umschmieden (Waffenart wechseln), Hinweis am Aufwerten, Meister-Talente, Herausforderung. Screenshots m2_*.png
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev6'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        # Umschmieden
        await pg.evaluate("""()=>{ const s=window.__spr, M=s.META; M.wpns=['bow','sickle','staff','blades']; M.rf={}; Object.assign(M.seen,{gearvis:1,rf:1,chal:1,mst:1}); M.gems=5000; const it={id:9800,k:'long',r:3,l:8,m:1,sub:[['crit',.02],['atk',.03]]}; M.items.push(it); M.eq.bow=it.id; s.toMenu(); document.getElementById('t_gear').click(); }""")
        await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ document.getElementById('sl_bow').click(); }"); await pg.wait_for_timeout(500)
        await pg.screenshot(path="m2_item.png")
        tip=await pg.evaluate("!document.getElementById('itTip').hidden && !document.getElementById('bRf').hidden")
        await pg.evaluate("document.getElementById('bRf').click()"); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ const t=[...document.querySelectorAll('#rfList .tile')]; t.find(x=>x.textContent.includes('Sichel')).click(); }"); await pg.wait_for_timeout(300)
        await pg.screenshot(path="m2_rf.png")
        g0=await pg.evaluate("window.__spr.META.gems"); await pg.evaluate("document.getElementById('bRfGo').click()"); await pg.wait_for_timeout(500)
        r1=await pg.evaluate("()=>{ const s=window.__spr, it=s.META.items.find(i=>i.id===9800); return {k:it.k, wt:s.ITEMS[it.k].wt, r:it.r, l:it.l, sub:it.sub.length, gems:s.META.gems, eq:s.META.eq.bow===9800} }")
        assert tip and r1['wt']=='sickle' and r1['r']==3 and r1['l']==8 and r1['sub']==2 and r1['gems']==g0 and r1['eq'], (tip,r1)
        await pg.evaluate("()=>{ document.getElementById('bItemClose').click(); }")
        # Meister-Talente
        await pg.evaluate("()=>{ const s=window.__spr, M=s.META; M.tal={str:3,vit:3,agi:15,luck:10,rest:5,greed:10,reroll:3,vision:3}; M.seen.mst=0; s.toMenu(); document.getElementById('t_tal').click(); }"); await pg.wait_for_timeout(500)
        await pg.screenshot(path="m2_mst.png")
        for _ in range(3):
            await pg.evaluate("()=>{ const b=document.getElementById('bNwOk'); if(b&&!document.getElementById('sNews').hidden) b.click(); }"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ document.getElementById('tc8').click(); }"); await pg.wait_for_timeout(200)
        hp0=await pg.evaluate("window.__spr.P.maxHp")
        await pg.evaluate("()=>{ document.getElementById('tc10').click(); document.getElementById('bTalRoll').click(); }"); await pg.wait_for_timeout(300)
        await pg.screenshot(path="m2_tal.png")
        mz=await pg.evaluate("window.__spr.META.tal.mzaeh||0")
        assert mz==1, mz
        # Herausforderung
        await pg.evaluate("()=>{ document.getElementById('t_modes').click(); }"); await pg.wait_for_timeout(400)
        await pg.screenshot(path="m2_modes.png")
        await pg.evaluate("()=>{ window.prompt=()=>'ab-c2d'; [...document.querySelectorAll('.chbtns .btn')][1].click(); }"); await pg.wait_for_timeout(1200)
        r2=await pg.evaluate("()=>({chal:window.__spr.G.chal, mode:window.__spr.G.mode, wid:window.__spr.G.wid, pt:document.getElementById('pickT').textContent})")
        assert r2['chal']=='ABC2D' and r2['mode']=='week' and r2['wid']>100000, r2
        print("OK", r1, mz, r2, errs[:3]); await b.close()
asyncio.run(main())
