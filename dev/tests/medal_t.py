# Kapitel-Medaillen (v1.9): Vergabe nach Kampfzeit + Restleben, Insel-Abzeichen, Info, Pop-up, Teilen-Bild. Aufruf: python3 dev/tests/medal_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'medal'
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        # Pop-up
        await pg.evaluate("()=>{ const s=window.__spr; window.__spr.clearNews(); for(const k of ['cgift','chal','chalfair','cu1','duel','fgift','gates','glut','hard','med','rest','rf','risk','secret','garden','rival','rank','glut2','cos2']) s.META.seen[k]=1; delete s.META.seen.med; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.toMenu(); }"); await pg.wait_for_timeout(2500)
        t=await pg.evaluate("document.getElementById('sNews').innerText"); print("Pop-up:", 'Medaillen' in t); ok&='Medaillen' in t
        await pg.screenshot(path=PRE+"_pop.png")
        await pg.evaluate("()=>document.querySelectorAll('.modal').forEach(m=>m.hidden=true)")
        # Vergabe: K1 (10 Räume) Gold bei ≤180 s und ≥50 %, Silber ≤260 s und ≥25 %
        res=[]
        for (t,l,exp) in [(400,.9,1),(250,.3,2),(170,.6,3),(170,.4,2)]:
            r=await pg.evaluate("([t,l])=>{ const s=window.__spr; s.newRun(0); s.G.run=t; s.P.hp=s.P.maxHp*l; const bb=s.CHAPTERS&&window.__spr; return 0 }",[t,l])
            await pg.wait_for_timeout(500)
            m=await pg.evaluate("([t,l])=>{ const s=window.__spr; s.G.run=t; s.P.hp=s.P.maxHp*l; s.endRun(true); return [s.G.medNew, document.getElementById('endStats').innerText.includes('Medaille')] }",[t,l])
            res.append(m)
        print("Vergabe (neu, angezeigt):",res)
        # erwartet: 1. Bronze neu (falls vorher keine/Bronze), 2. Silber neu, 3. Gold neu, 4. nichts neu (Gold schon da)
        ok&= res[1][0]==2 and res[2][0]==3 and res[3][0]==0 and res[2][1]
        await pg.screenshot(path=PRE+"_end.png")
        await pg.evaluate("()=>{ const s=window.__spr; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.toMenu(); }"); await pg.wait_for_timeout(1500)
        await pg.evaluate("()=>document.querySelectorAll('.modal').forEach(m=>m.hidden=true)")
        await pg.evaluate("()=>{ for(let k=0;k<12;k++) document.getElementById('chPrev').click(); }"); await pg.wait_for_timeout(1200)
        has=await pg.evaluate("!!document.querySelector('#island .chmed')"); print("Insel-Medaille:",has); ok&=has
        await pg.screenshot(path=PRE+"_island.png")
        await pg.evaluate("document.querySelector('#island .chmed').click()"); await pg.wait_for_timeout(700)
        t=await pg.evaluate("document.getElementById('sNews').innerText"); print("Info:",t.replace('\n',' ')[:160]); ok&='Gold' in t
        await pg.screenshot(path=PRE+"_info.png")
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
