# Knorzbart: wer sich hinter einem Felsen versteckt, wird angesprungen oder beregnet (kein Ausbuggen mehr).
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev2'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("window.__spr.newRun(0)"); await pg.wait_for_timeout(800); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ const s=window.__spr; s.loadRoom(9); window.__st=[]; window.__iv=setInterval(()=>{ const G=s.G,P=s.P,e=G.boss; if(!e) return; P.hp=P.maxHp; P.inv=1; P.x=1.5*40; P.y=10.9*40; if(!window.__st.includes(e.st)) window.__st.push(e.st); },30); }")
        await pg.wait_for_timeout(12000)
        st=await pg.evaluate("window.__st")
        print("OK" if ('crouch' in st or 'cast' in st) and not errs else "FEHLER", st, errs[:3]); await b.close()
asyncio.run(main())
