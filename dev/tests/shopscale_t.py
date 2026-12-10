# Shop wächst mit (v1.10.5, Preise ×(1+0,15×Kapitel) ab v1.11.0): Kristalltruhe ab K7 ohne Gewöhnlich/300 + 20 pro Woche, Wochenangebot ab K8 Episch. Aufruf: python3 dev/tests/shopscale_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'shopscale'
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev12'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; s.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.META.gems=99999; delete s.META.kw; s.lobbyTab('shop'); }"); await pg.wait_for_timeout(500)
        t=await pg.evaluate("document.querySelector('.offer.o2').innerText"); print("Kristall:",t.replace('\n',' / '))
        pr=int(t.split('\n')[-1]); ok&= 'Gewöhnlich' not in t and pr>300 and 'Noch 20 von 20' in t
        w=await pg.evaluate("document.getElementById('wkList').innerText"); print("Woche:",w.replace('\n',' / ')); ok&= 'Episch' in w and int(w.split('\n')[3])>3000
        d=await pg.evaluate("document.getElementById('dayList').innerText"); print("Tag:",d.replace('\n',' / '))
        await pg.screenshot(path=PRE+"_shop.png", full_page=True)
        n=0
        for i in range(22):
            r=await pg.evaluate("()=>{ const b=document.querySelector('.offer.o2 .btn.buy'); if(!b||b.disabled) return false; b.click(); return true; }")
            if not r: break
            n+=1; await pg.wait_for_timeout(150)
            await pg.evaluate("()=>{ const s=window.__spr; document.getElementById('sChest').hidden=true; s.META.chests=[]; s.lobbyTab('shop'); }"); await pg.wait_for_timeout(100)
        t=await pg.evaluate("document.querySelector('.offer.o2').innerText"); print("gekauft:",n,"|",t.replace('\n',' / ')); ok&= n==20 and 'Ausverkauft' in t
        k=await pg.evaluate("document.querySelector('.offer.o3').innerText"); ok&= 'Noch 10 von 10' in k
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
