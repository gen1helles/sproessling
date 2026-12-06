# Boss-Vorraum: nach dem vorletzten Raum kommt ein ruhiger Gang mit Tor, danach Boss-Intro mit Balken.
# Aufruf: python3 dev/tests/ante_t.py [kapitel 1-6]  -> Screenshots ante_1.png (Gang), ante_2.png (Tor offen), ante_3.png (Boss-Intro)
import asyncio, sys
from playwright.async_api import async_playwright
CH=int(sys.argv[1]) if len(sys.argv)>1 else 3
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev6'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate(f"window.__spr.newRun({CH-1})"); await pg.wait_for_timeout(1000); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(500)
        n=await pg.evaluate("window.__spr.CHAPTERS[%d].rooms.length"%(CH-1))
        # vorletzten Raum laden, sofort als geschafft markieren und durch die Tür gehen
        await pg.evaluate(f"()=>{{ const s=window.__spr; s.loadRoom({n-2},true); s.G.en=[]; s.G.phase='door'; s.G.doorT=1; s.P.y=2; s.G.cam=null; }}"); await pg.wait_for_timeout(1200)
        r=await pg.evaluate("()=>{const G=window.__spr.G; return {ante:!!G.ante, room:G.room, phase:G.phase, en:G.en.length}}")
        assert r['ante'] and r['room']==n-2 and r['phase']=='door' and r['en']==0, r
        await pg.screenshot(path="ante_1.png")
        # Tor geschlossen: oben nicht hinaus
        await pg.evaluate("()=>{ const P=window.__spr.P; P.x=220; P.y=300; }"); await pg.wait_for_timeout(100)
        await pg.evaluate("()=>{ const P=window.__spr.P; P.y=5; }"); await pg.wait_for_timeout(60)
        st=await pg.evaluate("()=>({ante:!!window.__spr.G.ante, d:window.__spr.G.doorT})")
        await pg.wait_for_timeout(1600)
        await pg.screenshot(path="ante_2.png")
        st2=await pg.evaluate("()=>({ante:!!window.__spr.G.ante, d:window.__spr.G.doorT})")
        assert st2['d']>.5, st2
        await pg.evaluate("()=>{ const P=window.__spr.P; P.x=220; P.y=2; }"); await pg.wait_for_timeout(1100)
        r=await pg.evaluate("()=>{const G=window.__spr.G; return {ante:!!G.ante, room:G.room, intro:!!G.intro, sp:G.boss&&G.boss.spawnT, boss:!!(G.boss&&G.boss.boss)}}")
        assert not r['ante'] and r['room']==n-1 and r['intro'] and r['boss'], r
        await pg.screenshot(path="ante_3.png")
        await pg.wait_for_timeout(2600)
        r2=await pg.evaluate("()=>{const G=window.__spr.G; return {intro:!!G.intro, sp:G.boss&&G.boss.spawnT}}")
        assert not r2['intro'] and r2['sp']<=0, r2
        print("OK", CH, st, r, r2, errs[:3]); await b.close()
asyncio.run(main())
