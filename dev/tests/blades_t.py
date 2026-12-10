# Klingen (v1.11.1): pro Hieb nur 1 Geschoss zerschlagen (Parade 2), Wuchthieb ×0,7·(l+1), 8 s Kampf ohne Fehler. Aufruf: python3 dev/tests/blades_t.py
import asyncio
from playwright.async_api import async_playwright
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev12'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; s.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.META.weapon='blades'; s.setCh(10); s.newRun(); }"); await pg.wait_for_timeout(1500)
        if await pg.evaluate("window.__spr.state")=='pick': await pg.evaluate("document.querySelector('#cards .card').click()"); await pg.wait_for_timeout(600)
        r=await pg.evaluate("""()=>{ const s=window.__spr, G=s.G, P=s.P; const mk=()=>{ G.bl.length=0; for(let i=0;i<5;i++) G.bl.push({x:P.x+30+i*8,y:P.y,vx:0,vy:0,dmg:1,r:7,life:6}); };
          G.wpn='blades'; const o=[G.wpn]; mk(); s.slash(0,1); o.push(G.bl.length); s.S.bl_parry=1; mk(); s.slash(0,1); o.push(G.bl.length); s.S.bl_parry=0; G.bl.length=0; return o; }""")
        print("Waffe, übrig ohne/mit Parade:",r); ok&= r[1:]==[4,3]
        r=await pg.evaluate("""()=>{ const s=window.__spr, G=s.G, P=s.P; P.pCrit=false; G.bl.length=0; G.bl.push({x:P.x+60,y:P.y,vx:0,vy:0,dmg:1,r:7,life:6}); s.slash(0,1); const far=!!P.pCrit;
          G.bl.push({x:P.x+16,y:P.y,vx:0,vy:0,dmg:1,r:7,life:6}); s.slash(0,1); return [far, !!P.pCrit]; }""")
        print("Perfekte Parade weit/knapp:",r); ok&= r==[False,True]
        await pg.wait_for_timeout(8000)
        print("Zustand:",await pg.evaluate("[window.__spr.state, window.__spr.G.room, Math.round(window.__spr.P.hp)]"))
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
