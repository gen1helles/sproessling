# Geister-Lauf (v1.9): Code mit Geist einlesen, Abstand pro Raum, Endbildschirm, Duell-Text mit Geist-Code. Aufruf: python3 dev/tests/ghost_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'ghost'
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        # Geist: Räume nach 20, 45, 70 s geschafft, dann gefallen
        await pg.evaluate("()=>{ document.querySelectorAll('.modal').forEach(m=>m.hidden=true); window.prompt=()=>'Schaffst du es? KX7QP-GEIST-0k191y'; const s=window.__spr; s.lobbyTab?s.lobbyTab('modes'):null; }"); await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{ const b=[...document.querySelectorAll('.chbtns button')].find(x=>x.textContent==='Code'); b.click(); }"); await pg.wait_for_timeout(1000)
        g=await pg.evaluate("()=>({gh:window.__spr.G.ghost, chal:window.__spr.G.chal})"); print("Geist:",g); ok&= g['gh']==[20,45,70] and g['chal']=='KX7QP'
        await pg.evaluate("document.querySelector('.card')&&document.querySelector('.card').click()"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{ const G=window.__spr.G; G.spl=[18]; G.gd={d:-2,t:0}; }"); await pg.wait_for_timeout(300)
        await pg.screenshot(path=PRE+"_hud.png")
        await pg.evaluate("()=>{ const s=window.__spr, G=s.G; G.spl=[18,47,66,90]; G.rlog=[0,0,.1,0]; G.room=4; G.run=97; G.lastHit='blob'; s.endRun(false); }"); await pg.wait_for_timeout(800)
        t=await pg.evaluate("document.getElementById('endStats').innerText"); print("Ende:", 'weiter gekommen' in t); ok&='weiter gekommen' in t
        d=await pg.evaluate("window.__spr.duelText()"); print(d); ok&= 'KX7QP-GEIST-0i1b1u2i' in d
        await pg.screenshot(path=PRE+"_end.png")
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
