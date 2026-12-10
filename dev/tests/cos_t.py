# Aussehen (v1.11): Hüte/Auren/Spuren kaufen, tragen, ablegen; Vorschau-Raster aller Helden. Aufruf: python3 dev/tests/cos_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'cos'
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev12'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; s.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.META.gems=99999; s.lobbyTab('shop'); }"); await pg.wait_for_timeout(500)
        n=await pg.evaluate("()=>document.querySelectorAll('#cosHat .cos,#cosAura .cos,#cosTrail .cos').length"); print("Angebote:",n); ok&= n==20  # v1.12: +7 Weltenbaum-Stücke
        g0=await pg.evaluate("()=>window.__spr.META.gems")
        await pg.evaluate("()=>document.querySelector('#cosHat .cos').click()"); await pg.wait_for_timeout(200)
        r=await pg.evaluate("()=>{ const M=window.__spr.META; return [M.gems, M.cos.hat, M.cos.ow2.join()] }"); print("Kauf:",g0,r); ok&= r[0]==g0-1500 and r[1]=='flower'
        await pg.evaluate("()=>document.querySelector('#cosHat .cos').click()"); await pg.wait_for_timeout(200)
        r=await pg.evaluate("()=>[window.__spr.META.cos.hat, window.__spr.META.gems]"); print("Ablegen:",r); ok&= r[0] is None and r[1]==g0-1500
        el=await pg.query_selector('#cosHat'); await pg.evaluate("()=>document.querySelector('#cosAura').scrollIntoView()"); await pg.wait_for_timeout(200)
        await pg.screenshot(path=PRE+"_shop.png")
        # Vorschau-Raster: jeder Hut x Held, plus Auren
        await pg.evaluate("""()=>{ const s=window.__spr, M=s.META; const c=document.createElement('canvas'); c.width=900; c.height=760; c.id='grid'; const g=c.getContext('2d'); g.fillStyle='#4e8a5a'; g.fillRect(0,0,900,760);
          const hats=['flower','cap','witch','crown','halo'], ch=['sprout','wanderer','golem'], au=['leaf','frost','ember','star'];
          hats.forEach((h,i)=>ch.forEach((cid,j)=>{ M.cos.hat=h; M.cos.aura=null; g.drawImage(s.heroCanvas(170,150,2.6,cid),i*175,j*150); }));
          au.forEach((a,i)=>{ M.cos.hat=null; M.cos.aura=a; g.drawImage(s.heroCanvas(170,150,2.6,'sprout'),i*175,455); g.drawImage(s.heroCanvas(170,150,2.6,'golem'),i*175,605); });
          M.cos.aura=null; document.body.append(c); c.style.cssText='position:fixed;left:0;top:0;width:450px;z-index:9999'; }""")
        await pg.wait_for_timeout(200); g=await pg.query_selector('#grid'); await g.screenshot(path=PRE+"_grid.png")
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
