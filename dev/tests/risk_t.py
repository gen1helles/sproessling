# v1.8: Gefahren-Tür: zwei Türen, rechts härterer Raum (+50 % Leben, +1 Welle), Goldtruhe nach Sieg. Screenshots risk_*.png
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev6'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.newRun(4); }"); await pg.wait_for_timeout(900)
        await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); const s=window.__spr; Math.random0=Math.random; s.loadRoom(4); }"); await pg.wait_for_timeout(1500)
        # Raum leeren, Gefahren-Tür erzwingen
        await pg.evaluate("()=>{ const s=window.__spr, G=s.G; const r0=Math.random; Math.random=()=>.01; G.waves=0; for(const e of G.en) if(!e.dead) s.kill(e); setTimeout(()=>{Math.random=r0},700); }"); await pg.wait_for_timeout(3500)
        r=await pg.evaluate("()=>({rdo:window.__spr.G.rdo, ph:window.__spr.G.phase})")
        for _ in range(4):
            await pg.evaluate("()=>{ const b=document.querySelector('#sPick:not([hidden]) .card'); if(b) b.click(); }"); await pg.wait_for_timeout(500)
        await pg.wait_for_timeout(800); await pg.screenshot(path="risk_doors.png")
        r=await pg.evaluate("()=>({rdo:window.__spr.G.rdo, ph:window.__spr.G.phase})")
        assert r['rdo'], r
        # rechts durchgehen
        await pg.evaluate("()=>{ const s=window.__spr; s.P.x=s.RW?s.RW*.7:0; }")
        await pg.evaluate("()=>{ const s=window.__spr, G=s.G; const x=G.rdo?(document.querySelector('canvas').width,0):0; }")
        await pg.evaluate("()=>{ const s=window.__spr; s.P.x=390*.7; }")
        rw=await pg.evaluate("window.__spr.RWv")
        await pg.evaluate("()=>{ const s=window.__spr; s.P.x=s.RDOORS[1].x; s.P.y=2; }"); await pg.wait_for_timeout(2500)
        r2=await pg.evaluate("()=>{ const G=window.__spr.G; return {room:G.room, risk:G.risk, en:G.en.filter(e=>!e.dead&&e.risk).length, waves:G.waves} }")
        await pg.screenshot(path="risk_room.png")
        assert r2['risk'] and r2['room']==5 and r2['en']>0, r2
        c0=await pg.evaluate("window.__spr.G.chests.length")
        await pg.evaluate("()=>{ const s=window.__spr, G=s.G; G.waves=0; for(const e of G.en) if(!e.dead) s.kill(e); }"); await pg.wait_for_timeout(2500)
        c1=await pg.evaluate("window.__spr.G.chests.length")
        assert c1>c0, (c0,c1)
        print("OK", r, r2, c0, c1, errs[:3]); await b.close()
asyncio.run(main())
