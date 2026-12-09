# Wandernder Rivale (v1.9): Erscheinen, Sprechblase, Angriffe je Waffe, Flucht → Aufstieg, Sieg → Truhe/Abstieg, Tod → Aufstieg, 3 Siege → gibt auf, Pop-up.
# Aufruf: python3 dev/tests/rival_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'rival'
SPAWN="""(w)=>{ const s=window.__spr; s.G.wpn=w; s.G.rivR=3; for(let r=3;r<12&&!s.G.riv;r++){ s.G.rivR=r; s.loadRoom(r); } return s.G.riv?[s.G.room,s.G.riv.n,s.G.say&&s.G.say.text]:null }"""
async def spawn(pg,w):
    await pg.evaluate("()=>{ const s=window.__spr; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.newRun(2); }"); await pg.wait_for_timeout(900)
    await pg.evaluate("()=>{ const c=document.querySelector('.card'); if(c) c.click(); }"); await pg.wait_for_timeout(400)
    return await pg.evaluate(SPAWN,w)
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; delete s.META.riv; delete s.META.rivDone; delete s.META.seen.rival; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); }")
        inv="()=>{ window.__spr.P.inv=99; }"
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ window.__spr.P.inv=5; },50); }")
        # 1. Erscheinen + Flucht
        r=await spawn(pg,'bow'); print("Spawn:",r); ok&=bool(r) and 'Schatten' in (r[2] or '')
        await pg.evaluate("()=>{ window.__spr.state; }")
        for k in range(8): await pg.evaluate(inv); await pg.wait_for_timeout(250)
        await pg.screenshot(path=PRE+"_spawn.png")
        for k in range(10): await pg.evaluate(inv); await pg.wait_for_timeout(250)
        await pg.screenshot(path=PRE+"_bow.png")
        await pg.evaluate("()=>{ const e=window.__spr.G.riv.e; e.life=e.flee+1; }"); await pg.wait_for_timeout(400)
        m=await pg.evaluate("()=>{ const s=window.__spr; return [s.G.riv.res, s.META.riv.rk, s.META.riv.last] }"); print("Flucht:",m); ok&= m==['flee',2,'flee']
        await pg.screenshot(path=PRE+"_flee.png")
        # 2. Waffen-Angriffe (Rang 2)
        for w in ['sickle','staff','blades']:
            r=await spawn(pg,w); 
            for k in range(14): await pg.evaluate(inv); await pg.wait_for_timeout(250)
            n=await pg.evaluate("()=>{ const s=window.__spr; return [s.G.bl.length, s.G.riv.e.st, s.G.riv.e.rk] }"); print(w, "Spawn:",r and r[2],"Geschosse/Status:",n)
            await pg.screenshot(path=PRE+"_"+w+".png")
            await pg.evaluate("()=>{ const e=window.__spr.G.riv.e; e.life=e.flee+1; }"); await pg.wait_for_timeout(300)
        rk=await pg.evaluate("window.__spr.META.riv.rk"); print("Rang nach Fluchten (max 3):",rk); ok&= rk==3
        # 3. Sieg: Truhe, Rang sinkt
        r=await spawn(pg,'bow'); print("Spawn nach Flucht:",r); ok&= 'schneller' in (r[2] or '')
        await pg.wait_for_timeout(1600)
        c0=await pg.evaluate("window.__spr.G.chests.length")
        m=await pg.evaluate("()=>{ const s=window.__spr, e=s.G.riv.e; s.damage(e,e.hp+10,{}); return [s.G.riv.res, s.META.riv.w, s.META.riv.rk] }"); await pg.wait_for_timeout(1500)
        c1=await pg.evaluate("window.__spr.G.chests.length"); print("Sieg:",m,"Truhen +",c1-c0); ok&= m==['win',1,2] and c1-c0>=1
        await pg.screenshot(path=PRE+"_win.png")
        # 4. Tod mit Rivale im Raum → Aufstieg + Zeile
        r=await spawn(pg,'bow'); await pg.wait_for_timeout(1500)
        m=await pg.evaluate("()=>{ const s=window.__spr; s.endRun(false); return [s.META.riv.rk, s.META.riv.last, document.getElementById('endStats').innerText.includes('Rivale')] }"); print("Tod:",m); ok&= m==[3,'kill',True]
        await pg.screenshot(path=PRE+"_end.png")
        await pg.evaluate("()=>document.querySelectorAll('.modal').forEach(m=>m.hidden=true)")
        # 5. Zwei weitere Siege → gibt auf
        for k in range(2):
            r=await spawn(pg,'staff'); await pg.wait_for_timeout(1500)
            await pg.evaluate("()=>{ const s=window.__spr, e=s.G.riv.e; s.damage(e,e.hp+10,{}); }"); await pg.wait_for_timeout(400)
        m=await pg.evaluate("()=>{ const s=window.__spr; return [s.META.riv, s.META.rivDone, s.G.riv.txt, s.G.chests.slice(-1)[0]] }"); print("Aufgabe:",m); ok&= m[0] is None and m[1]==1 and m[3]==3
        await pg.wait_for_timeout(1200); await pg.screenshot(path=PRE+"_fin.png")
        # 6. Pop-up
        await pg.evaluate("()=>{ const s=window.__spr; s.endRun(true); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.toMenu(); }"); await pg.wait_for_timeout(2500)
        found=False
        for k in range(20):
            t=await pg.evaluate("document.getElementById('sNews').hidden?'':document.getElementById('sNews').innerText")
            if 'Dein Rivale' in t: found=True; break
            if not t: break
            await pg.evaluate("document.getElementById('bNwOk').click()"); await pg.wait_for_timeout(350)
        print("Pop-up:",found); ok&=found
        await pg.screenshot(path=PRE+"_pop.png")
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
