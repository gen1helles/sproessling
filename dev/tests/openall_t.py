# "Alle öffnen" (v1.13.3): Sammel-Öffnen mit Kacheln, Episch mit Effekt, Legendär danach einzeln. Aufruf: python3 dev/tests/openall_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'openall'
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        # erzwinge: Truhe 2 episch, Truhe 4 legendär
        await pg.evaluate("""()=>{ const s=window.__spr; s.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); setInterval(()=>{document.getElementById('sNews').hidden=true},40);
          const R=Math.random; let k=0; Math.random=()=>{ if((new Error().stack||'').includes('rollRar')){ k++; if(k===2) return .99; if(k===4) return .9999; } return R(); };
          s.META.chests=[1,1,2,3,2,1,1,2,1]; s.lobbyTab('home'); }"""); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{document.querySelectorAll('.modal').forEach(m=>m.hidden=true); document.getElementById('homeChests').click()}"); await pg.wait_for_timeout(600)
        t=await pg.evaluate("[!document.getElementById('bChAll').hidden, document.getElementById('bChAll').textContent]"); print("Knopf:",t); ok&= t[0] and '(9)' in t[1]
        await pg.screenshot(path=PRE+"_1.png")
        await pg.click('#bChAll'); await pg.wait_for_timeout(2600)
        r=await pg.evaluate("()=>({n:document.querySelectorAll('#chAll>button').length, hi:document.querySelectorAll('#chAll>button.hi').length, st:document.getElementById('chStamp').textContent, nx:document.getElementById('bChNext').textContent, left:window.__spr.META.chests.length})")
        print("Übersicht:",r); ok&= r['n']==8 and r['hi']==1 and r['st']=='EPISCH!' and r['left']==0 and 'noch' in r['nx']
        await pg.screenshot(path=PRE+"_2.png")
        await pg.click('#chAll>button:nth-child(1)'); await pg.wait_for_timeout(700)
        c=await pg.evaluate("[!document.getElementById('chCard').hidden, !document.getElementById('bChEq').hidden]"); print("Karte:",c); ok&= c[0]
        await pg.screenshot(path=PRE+"_3.png")
        await pg.click('#bChNext'); await pg.wait_for_timeout(500)
        r=await pg.evaluate("[document.getElementById('chAll').hidden, !document.getElementById('chStage').hidden, document.getElementById('bChAll').hidden]"); print("Legendär einzeln:",r); ok&= all(r)
        await pg.click('#chStage'); await pg.wait_for_timeout(6500)
        r=await pg.evaluate("document.getElementById('chStamp').textContent"); print("Stempel:",r); ok&= r=='LEGENDÄR!'
        await pg.screenshot(path=PRE+"_4.png")
        await pg.click('#bChNext'); await pg.wait_for_timeout(500)
        r=await pg.evaluate("document.getElementById('sChest').hidden"); print("zu:",r); ok&= r
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
