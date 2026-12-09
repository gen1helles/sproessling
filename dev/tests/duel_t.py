# Duell-Karte (v1.9): Ergebnisbild + Text mit Raumleiste nach einer Herausforderung. Aufruf: python3 dev/tests/duel_t.py [präfix]
import asyncio, sys, base64
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'duel'
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ document.querySelectorAll('.modal').forEach(m=>m.hidden=true); window.__spr.chalStart?window.__spr.chalStart('KX7QP'):null; }")
        has=await pg.evaluate("!!window.__spr.chalStart")
        if not has: print("FEHLT __spr.chalStart"); ok=False
        await pg.wait_for_timeout(900); await pg.evaluate("document.querySelector('.card')&&document.querySelector('.card').click()"); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ const s=window.__spr, G=s.G; G.rlog=[0,0,.1,0,.4,0,.05]; G.room=7; G.run=251; G.lastHit='garg'; s.S.multi=2; s.S.front=1; s.S.crit=1; s.endRun(false); }")
        await pg.wait_for_timeout(800)
        await pg.evaluate("document.getElementById('bEndShare').click()"); await pg.wait_for_timeout(1500)
        src=await pg.evaluate("document.getElementById('shImg').src")
        t=await pg.evaluate("window.__spr.duelText()")
        print(t); ok&= src.startswith('data:image/png') and '💀' in t and '🟩' in t
        open(PRE+"_card.png","wb").write(base64.b64decode(src.split(',')[1]))
        await pg.screenshot(path=PRE+"_modal.png")
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
