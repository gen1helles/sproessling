# Nachhol-Pop-ups nach dem Update (ab 1.9.2 max. 2 pro Besuch, daher mehrere Besuche): Spieler mit Siegen bekommt einmalig Waffen- und Albtraum-Erklärung, danach nie wieder.
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev3'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const m=JSON.parse(localStorage.getItem('spr_meta')); delete m.seen; localStorage.setItem('spr_meta',JSON.stringify(m)); }")
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(1800)
        seen=[]
        for v in range(10):
          if v: await pg.reload(); await pg.wait_for_timeout(1800)
          for i in range(6):
              if await pg.evaluate("document.getElementById('sNews').hidden"):
                  if not await pg.evaluate("document.getElementById('sNotes').hidden"): await pg.click('#bNotes'); await pg.wait_for_timeout(1000); continue
                  break
              seen.append(await pg.evaluate("document.getElementById('nwT').textContent"))
              if i==0: await pg.screenshot(path="cu_1.png")
              if seen[-1]=='Fusion': await pg.screenshot(path="cu_fuse.png")
              await pg.click('#bNwOk'); await pg.wait_for_timeout(500)
        await pg.reload(); await pg.wait_for_timeout(1800)
        again=await pg.evaluate("document.getElementById('sNews').hidden")
        nf=await pg.evaluate("()=>{ const m=window.__spr.META, c={}; for(const it of m.items) c[it.k+'/'+it.r]=(c[it.k+'/'+it.r]||0)+1; return Math.max(...Object.values(c)) }")
        print("OK" if nf>=3 and 'Fusion' in seen and 'Albtraum-Modus' in seen and len(seen)>=2 and again and not errs else "FEHLER", seen, again, errs[:3]); await b.close()
asyncio.run(main())
