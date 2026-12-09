# K8-Sonnenstrahlen: Vorwarnung und Strahl auf hellem Tempelboden. Aufruf: python3 dev/tests/beam_t.py [präfix] -> präfix_warn.png, präfix_beam.png
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'beam'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; s.META.seen.k8=1; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.newRun(7); }"); await pg.wait_for_timeout(900)
        await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); const s=window.__spr; const R=s.CHAPTERS[7].rooms; let i=R.findIndex(r=>r.join('').includes('y')); window.__ri=i; s.loadRoom(i); }"); await pg.wait_for_timeout(2600)
        await pg.evaluate("()=>{ const G=window.__spr.G; for(const e of G.en) if(e.type!=='idol') e.dead=true; const id=G.en.find(e=>e.type==='idol'&&!e.dead); id.st='glow'; id.t=.35; id.gd=.9; window.__id=id; }")
        await pg.wait_for_timeout(250); await pg.screenshot(path=PRE+"_warn.png")
        await pg.wait_for_timeout(250); await pg.screenshot(path=PRE+"_beam.png")
        n=await pg.evaluate("window.__spr.G.bm.length")
        print("OK", n, errs[:3]); await b.close()
asyncio.run(main())
