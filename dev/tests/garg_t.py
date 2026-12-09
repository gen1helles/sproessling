# v1.7.6: Wasserspeier (K10) fair: max. 2 gleichzeitig in der Luft, langsamer als der Held, Wellen bringen höchstens 3 gleichzeitig.
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev10'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; s.META.seen.k10=1; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.newRun(9); }"); await pg.wait_for_timeout(900)
        await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); window.__spr.loadRoom(10); }"); await pg.wait_for_timeout(1500)
        await pg.evaluate("""()=>{ const s=window.__spr; s.P.atk=1; window.__mx={fly:0,sp:0,g:0}; window.__t=setInterval(()=>{ const G=s.G, g=G.en.filter(e=>!e.dead&&e.type==='garg'), f=g.filter(e=>e.st==='fly'||e.st==='wake');
          __mx.fly=Math.max(__mx.fly,f.length); __mx.g=Math.max(__mx.g,g.length); for(const e of f) __mx.sp=Math.max(__mx.sp,Math.hypot(e.vx,e.vy)); s.P.x=G.time%6<3?100:300; },50); }""")
        await pg.wait_for_timeout(15000)
        mx=await pg.evaluate("window.__mx"); ps=await pg.evaluate("window.__spr.P.speed")
        assert mx['fly']<=2 and mx['sp']<ps, (mx,ps)
        print("OK", mx, round(ps), errs[:3]); await b.close()
asyncio.run(main())
