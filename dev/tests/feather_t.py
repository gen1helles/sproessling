# Phönixfeder per Knopf im Endbildschirm (v1.10). Aufruf: python3 dev/tests/feather_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'feather'
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; s.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.META.feather=2; s.newRun(0); }"); await pg.wait_for_timeout(1500)
        for i in range(5):
            if await pg.evaluate("window.__spr.state")=='play': break
            await pg.evaluate("()=>{ document.querySelectorAll('.modal').forEach(m=>m.hidden=true); const c=document.querySelector('#cards'); if(c&&c.children[0]) c.children[0].click(); }"); await pg.wait_for_timeout(900)
        g0=await pg.evaluate("()=>{ const s=window.__spr; return [s.META.gems, s.META.feather] }")
        await pg.evaluate("()=>{ const s=window.__spr, P=s.P; P.inv=0; s.G.phase='fight'; P.hp=1; s.damage? 0:0; P.hp=0; die(); }"); await pg.wait_for_timeout(3500)
        r=await pg.evaluate("()=>{ const s=window.__spr; return [s.META.feather, !document.getElementById('bRevive').hidden, document.getElementById('bRevive').textContent, s.P.dead] }")
        print("nach Tod:",r, await pg.evaluate("()=>[window.__spr.state, window.__spr.G.phase, window.__spr.G.pt]")); ok&= r[0]==2 and r[1] and r[3]
        await pg.screenshot(path=PRE+"_end.png")
        await pg.evaluate("document.getElementById('bRevive').click()"); await pg.wait_for_timeout(800)
        r2=await pg.evaluate("()=>{ const s=window.__spr; return [s.META.feather, s.META.gems, s.P.dead, Math.round(s.P.hp/s.P.maxHp*100), document.getElementById('sEnd').hidden] }")
        print("nach Wiederbeleben:",r2,"vorher Kristalle",g0[0]); ok&= r2[0]==1 and not r2[2] and r2[3]==50 and r2[4] and r2[1]==g0[0]
        await pg.evaluate("()=>{ const s=window.__spr, P=s.P; P.inv=0; s.G.phase='fight'; P.hp=1; s.damage? 0:0; P.hp=0; die(); }"); await pg.wait_for_timeout(3500)
        r3=await pg.evaluate("()=>{ const s=window.__spr; return [s.META.feather, !document.getElementById('bRevive').hidden] }")
        print("zweiter Tod:",r3); ok&= r3==[1,False]
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
