# Kapitel 7 (Kristallgrotten): alle Räume laden und kurz laufen lassen (unverwundbar), Fehler sammeln, Screenshots.
# Aufruf: python3 dev/tests/k7_t.py [räume, z. B. 0,1,2]  -> k7_r<n>.png, k7_mid.png, k7_boss1.png, k7_boss2.png, k7_insel.png
import asyncio, sys
from playwright.async_api import async_playwright
SHOTS={1,2,4,5,12,14,20}
ONLY=[int(x) for x in sys.argv[1].split(',')] if len(sys.argv)>1 else None
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev7'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        if ONLY is None:
            await pg.evaluate("()=>{ const s=window.__spr; }"); await pg.wait_for_timeout(600)
            await pg.screenshot(path="k7_insel.png")
        await pg.evaluate("window.__spr.newRun(6)"); await pg.wait_for_timeout(900); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        n=await pg.evaluate("window.__spr.CHAPTERS[6].rooms.length"); assert n==25, n
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); }")
        for i in (ONLY if ONLY is not None else range(n)):
            await pg.evaluate(f"()=>{{ const s=window.__spr; s.loadRoom({i}); }}")
            t=7000 if i in (12,24) else 4500
            await pg.wait_for_timeout(t if i not in SHOTS else 3000)
            info=await pg.evaluate("()=>{const G=window.__spr.G; return {room:G.room, en:G.en.filter(e=>!e.dead).map(e=>e.type).join(','), discs:G.bl.filter(b=>b.disc).length, bl:G.bl.length, boss:G.boss&&G.boss.type}}")
            print(i, info)
            if i in SHOTS: await pg.screenshot(path=f"k7_r{i+1}.png")
            if i==24:
                await pg.evaluate("()=>{ const B=window.__spr.G.boss; if(B){ B.hp=B.maxHp*.45; } }"); await pg.wait_for_timeout(5000); await pg.screenshot(path="k7_boss2.png")
            if i==12: await pg.screenshot(path="k7_mid.png")
        print("ERR", errs[:5]); await b.close()
asyncio.run(main())
