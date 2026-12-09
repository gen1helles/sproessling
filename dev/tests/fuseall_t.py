# Alles fusionieren + Spielzeit (v1.10). Aufruf: python3 dev/tests/fuseall_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'fuseall'
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        # 9x Gewöhnlich desselben Rings (einer angelegt, Stufe 5) + 2x Gut desselben -> erwartet: angelegter wird Gut, dann 2 weitere Gut... Kette
        st=await pg.evaluate("""()=>{ const s=window.__spr, M=s.META; s.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true);
          const k=newItem(0,'ring').k; M.items=M.items.filter(o=>o.k!==k);
          const L=[]; for(let i=0;i<9;i++){ const it=newItem(0,'ring'); it.k=k; it.r=0; it.l=i===0?5:1; L.push(it); }
          M.eq.ring=L[0].id; M.seen.gearvis=1; M.fuseHint=1; window._k=k; window._eqid=L[0].id; s.lobbyTab('gear'); return [M.items.filter(o=>o.k===k).length, !document.getElementById('bFuseAll').hidden] }""")
        print("vorher:",st); ok&=st[1]
        await pg.screenshot(path=PRE+"_button.png")
        await pg.evaluate("document.getElementById('bFuseAll').click()"); await pg.wait_for_timeout(700)
        t=await pg.evaluate("document.getElementById('sNews').innerText"); print("Frage:",t.replace('\n',' | ')[:220]); ok&='Alles fusionieren?' in t
        await pg.screenshot(path=PRE+"_frage.png")
        await pg.evaluate("document.getElementById('bNwOk').click()"); await pg.wait_for_timeout(1200)
        r=await pg.evaluate("()=>{ const M=window.__spr.M||window.__spr.META; const L=M.items.filter(o=>o.k===window._k); return [L.map(o=>o.r).sort(), M.eq.ring===window._eqid, (L.find(o=>o.id===window._eqid)||{}).r, !document.getElementById('bFuseAll').hidden] }")
        print("nachher:",r); ok&= r[0]==[2] and r[1] and r[2]==2 and not r[3]
        await pg.screenshot(path=PRE+"_fertig.png")
        pt=await pg.evaluate("()=>{ const M=window.__spr.META; delete M.ptEst; M.pt=0; M.fb=[{t:300},{t:500}]; M.st=M.st||{}; M.st.runs=100; M.fbN=100; return [ptText(), M.ptEst] }")
        print("Spielzeit:",pt); ok&= pt[1]==50000 and pt[0].startswith('ca. 13 h')
        await pg.evaluate("()=>{ window.dispatchEvent(new Event('pointerdown')); }"); await pg.wait_for_timeout(2300)
        p2=await pg.evaluate("window.__spr.META.pt"); print("gezählt:",p2); ok&= p2>=1
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
