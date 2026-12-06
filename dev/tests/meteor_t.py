# Sternenfall-Optik: Anflug (eingefroren) und Aufschlag in K1, K2, K3. Aufruf: python3 dev/tests/meteor_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'mt'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{window.prompt=()=>'dev6'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        for ci in (0,1,2):
            await pg.evaluate(f"()=>{{window.__spr.newRun({ci})}}"); await pg.wait_for_timeout(600)
            await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(1800)
            # Spieler unverwundbar, Gegner weit weg/eingefroren
            await pg.evaluate("()=>{const P=window.__spr.P,G=window.__spr.G;P.inv=99;G.bl=[];for(const e of G.en){e.spd=0;e.hp=e.maxHp=1e9;}}")
            # Anflug in drei Phasen, praktisch eingefroren (dur sehr lang)
            await pg.evaluate("()=>{const G=window.__spr.G; G.st=[{x:110,y:330,t:150,dur:1000,dmg:0,r:62},{x:280,y:420,t:550,dur:1000,dmg:0,r:62},{x:170,y:560,t:900,dur:1000,dmg:0,r:62}];}")
            await pg.wait_for_timeout(120); await pg.screenshot(path=f"{PRE}_k{ci+1}_flug.png")
            await pg.evaluate("()=>{const G=window.__spr.G; G.st=[{x:200,y:420,t:.40,dur:.42,dmg:0,r:62}];}")
            await pg.wait_for_timeout(90); await pg.screenshot(path=f"{PRE}_k{ci+1}_auf.png")
        print(errs); await b.close()
asyncio.run(main())
