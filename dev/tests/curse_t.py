# Verfluchte Geschenke (v1.9): Geschenk erscheint, Auswahl, Fluch wirkt 3 Räume, danach Segen. Aufruf: python3 dev/tests/curse_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'curse'
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.newRun(4); }"); await pg.wait_for_timeout(900)
        await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; },50); const s=window.__spr; s.loadRoom(4); }"); await pg.wait_for_timeout(1500)
        # Raum leeren, Zufall erzwingen
        await pg.evaluate("()=>{ const s=window.__spr; Math.__r=Math.random; Math.random=()=>0.05; s.G.pactOk=false; s.G.waves=0; for(const e of s.G.en) s.kill(e); }"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ Math.random=Math.__r; }")
        cg=await pg.evaluate("()=>window.__spr.G.cg"); print("Geschenk:",cg); ok&=bool(cg)
        # Fähigkeitswahl nach Raum abschließen
        for k in range(30):
            st=await pg.evaluate("window.__spr.state")
            if st=='pick': await pg.evaluate("document.querySelector('#cards .card').click()"); await pg.wait_for_timeout(700)
            ph=await pg.evaluate("window.__spr.G.phase")
            if ph=='door': break
            await pg.wait_for_timeout(200)
        await pg.screenshot(path=PRE+"_room.png")
        await pg.evaluate("()=>{ const s=window.__spr; s.P.x=s.G.cg.x; s.P.y=s.G.cg.y; }"); await pg.wait_for_timeout(600)
        t=await pg.evaluate("document.getElementById('pickT').textContent"); print("Auswahl:",t); ok&= t=='Verfluchtes Geschenk'
        await pg.screenshot(path=PRE+"_pick.png")
        atk0=await pg.evaluate("window.__spr.P.atk")
        await pg.evaluate("document.querySelector('#cards .card').click()"); await pg.wait_for_timeout(700)
        c=await pg.evaluate("()=>window.__spr.G.curse"); print("Fluch:",c); ok&= bool(c) and c['left']==3
        seen=[]
        for k in range(6):
            await pg.evaluate("(i)=>{ const s=window.__spr; s.loadRoom(5+i); }",k)
            for q in range(40):
                if await pg.evaluate("window.__spr.G.phase")=='fight' and await pg.evaluate("window.__spr.G.en.length")>0: break
                await pg.wait_for_timeout(150)
            if k==0: await pg.screenshot(path=PRE+"_hud.png")
            for q in range(30):
                await pg.evaluate("()=>{ const s=window.__spr; s.G.waves=0; for(const e of s.G.en) s.kill(e); }"); await pg.wait_for_timeout(200)
                if await pg.evaluate("window.__spr.G.phase")!='fight' or await pg.evaluate("window.__spr.state")=='pick': break
            for q in range(20):
                if await pg.evaluate("window.__spr.state")=='pick': await pg.evaluate("document.querySelector('#cards .card').click()"); await pg.wait_for_timeout(600); break
                await pg.wait_for_timeout(200)
            c=await pg.evaluate("()=>window.__spr.G.curse"); seen.append(c['left'] if c else 0)
            if not c: break
        print("Verlauf:",seen); ok&= seen[-1]==0 and all(a-b in (0,1) for a,b in zip([3]+seen,seen))
        r=await pg.evaluate("()=>({c:window.__spr.G.curse, cbl:window.__spr.G.cbl})"); print("Nach 3 Räumen:",r); ok&= r['c'] is None and bool(r['cbl'])
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
