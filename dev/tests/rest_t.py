# Ausgeruht-Bonus (v1.9): Vorrat füllt sich in der Pause, Lobby-Abzeichen, Pop-up, doppelte Kristalle am Run-Ende. Aufruf: python3 dev/tests/rest_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'rest'
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        # 25 h Pause simulieren, Run-Schnitt 300
        await pg.evaluate("()=>{ const s=window.__spr, M=s.META; M.rvAvg=300; M.rv=0; M.rvT=Date.now()-25*36e5; window.__spr.clearNews(); for(const k of ['cgift','chal','chalfair','cu1','duel','fgift','gates','glut','hard','med','rest','rf','risk','secret','garden','rival']) M.seen[k]=1; delete M.seen.rest; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.toMenu(); }")
        await pg.wait_for_timeout(2500)
        r=await pg.evaluate("()=>({rv:window.__spr.META.rv, badge:!document.getElementById('lRv').hidden, pop:!document.getElementById('sNews').hidden, t:document.getElementById('sNews').innerText.slice(0,80)})")
        print("Nach Pause:",r); ok&= abs(r['rv']-300)<1 and r['badge'] and 'Ausgeruht' in r['t']
        await pg.screenshot(path=PRE+"_pop.png")
        await pg.evaluate("()=>{ document.querySelectorAll('.modal').forEach(m=>m.hidden=true); }"); await pg.wait_for_timeout(300)
        await pg.screenshot(path=PRE+"_lobby.png", clip={"x":0,"y":0,"width":390,"height":120})
        # Run mit 120 Kristallen beenden: Bonus = 120 (×Gier etc.)
        g0=await pg.evaluate("()=>{ const s=window.__spr; s.newRun(0); return s.META.gems }"); await pg.wait_for_timeout(800)
        await pg.evaluate("document.querySelector('.card')&&document.querySelector('.card').click()"); await pg.wait_for_timeout(300)
        r2=await pg.evaluate("()=>{ const s=window.__spr; s.G.gems=120; s.endRun(false); return {g:s.META.gems, rvB:s.G.rvB, rv:s.META.rv, t:document.getElementById('endStats').innerText} }")
        print("Run-Ende:",{k:r2[k] for k in ('g','rvB','rv')}); ok&= r2['rvB']>0 and 'Ausgeruht' in r2['t'] and r2['g']-g0>=2*r2['rvB']-1
        await pg.wait_for_timeout(600); await pg.screenshot(path=PRE+"_end.png")
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
