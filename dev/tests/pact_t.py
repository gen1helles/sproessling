# Wellenprobe: Dämon (Pakt) höchstens alle 10 Runden; Gegner-Multiplikator wächst spät stark (R40 ~3,3x Leben).
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev7'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("document.getElementById('t_modes').click()"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{ [...document.querySelectorAll('#modeList .btn')][4].click() }"); await pg.wait_for_timeout(900)
        r=await pg.evaluate("""()=>{ const s=window.__spr, G=s.G, out=[];
          for(const rm of [4,8,13,14,24]){ G.room=rm; G.pact=false; const e=s.mkEnemy('elite',200,300,0); G.en.push(e); s.kill(e); out.push(G.pact); }
          return {mode:G.mode,out}; }""")
        assert r['mode']=='arena' and r['out']==[True,False,False,True,True], r
        print("OK", r, errs[:3]); await b.close()
asyncio.run(main())
