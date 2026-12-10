# Königstruhe Wochenvorrat (v1.10.4): 10 pro Woche, dann ausverkauft, neue Woche wieder 10. Aufruf: python3 dev/tests/kingwk_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'kingwk'
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; s.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.META.gems=99999; delete s.META.kw; s.lobbyTab('shop'); }"); await pg.wait_for_timeout(500)
        await pg.screenshot(path=PRE+"_voll.png")
        n=0
        for i in range(12):
            r=await pg.evaluate("()=>{ const b=document.querySelector('.offer.o3 .btn.buy'); if(!b||b.disabled) return false; b.click(); return true; }")
            if not r: break
            n+=1; await pg.wait_for_timeout(200)
            await pg.evaluate("()=>{ const s=window.__spr; document.getElementById('sChest').hidden=true; s.META.chests=[]; s.lobbyTab('shop'); }"); await pg.wait_for_timeout(150)
        t=await pg.evaluate("document.querySelector('.offer.o3').innerText")
        print("gekauft:",n,"|",t.replace('\n',' / ')); ok&= n==10 and 'Ausverkauft' in t
        await pg.screenshot(path=PRE+"_leer.png")
        r=await pg.evaluate("()=>{ const s=window.__spr; s.META.kw.id-=1; s.lobbyTab('shop'); return document.querySelector('.offer.o3').innerText }")
        print("neue Woche:",r.replace('\n',' / ')); ok&= 'Noch 10 von 10' in r
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
