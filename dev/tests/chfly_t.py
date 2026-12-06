# Truhen-Flug: Elite besiegt -> Holztruhe hüpft heraus, fliegt zum HUD (oben rechts) und bleibt als Icon. Kein Text-Banner.
# Screenshots chfly_1.png (Hüpfer), chfly_2.png (Flug), chfly_3.png (Icon im HUD)
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev6'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("window.__spr.newRun(0)"); await pg.wait_for_timeout(1000); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(500)
        r0=await pg.evaluate("()=>({hid:document.getElementById('chs').hidden})")
        assert r0['hid'], r0
        # Elite + ein Wächter (damit der Raum nicht sofort endet), Elite töten
        await pg.evaluate("""()=>{ const s=window.__spr, G=s.G; G.en=[]; const e=s.mkEnemy('elite',200,300,0); e.spawnT=0; e.sleep=false; const w=s.mkEnemy('elite',60,80,1); w.spawnT=0; G.en.push(w);
          G.en.push(e); s.P.hp=1e6; s.P.maxHp=1e6; G.eliteC=false; G.mode=null; s.kill(e); }""")
        await pg.wait_for_timeout(250); await pg.screenshot(path="chfly_1.png")
        r1=await pg.evaluate("()=>({ch:window.__spr.G.chests.length, fly:window.__spr.G.cfly.length, ban:!!window.__spr.G.banner&&window.__spr.G.banner.text})")
        await pg.wait_for_timeout(500); await pg.screenshot(path="chfly_2.png")
        await pg.wait_for_timeout(900); await pg.screenshot(path="chfly_3.png")
        r2=await pg.evaluate("()=>({ch:window.__spr.G.chests.length, fly:(window.__spr.G.cfly||[]).length, hid:document.getElementById('chs').hidden, e:document.getElementById('chs').classList.contains('e')})")
        assert r1['ch']==1 and r1['fly']==1 and r1['ban']!='Holztruhe!', r1
        assert r2['ch']==1 and r2['fly']==0 and not r2['hid'] and not r2['e'], r2
        # zweite Truhe -> Zahl 2
        await pg.evaluate("()=>{ const s=window.__spr, e=s.mkEnemy('elite',150,350,2); e.spawnT=0; s.G.en.push(e); s.G.eliteC=false; s.kill(e); }"); await pg.wait_for_timeout(1500)
        n=await pg.evaluate("document.getElementById('chn').textContent")
        await pg.screenshot(path="chfly_4.png")
        print("OK", r1, r2, n, errs[:3]); await b.close()
asyncio.run(main())
