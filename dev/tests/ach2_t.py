# Neue Erfolge (v1.9.4): Zähler, Bedingungen, Liste. Aufruf: python3 dev/tests/ach2_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'ach2'
NEW=['c10','c14','flaw','gold5','glut9','w40','sec3','nem','leg3','wmas','ghost','risk10']
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        r0=await pg.evaluate("()=>{ const s=window.__spr, M=s.META; s.clearNews(); achCheck(); return %s.filter(k=>M.ach[k]) }"%NEW); print("ohne Zutun:",r0); ok&= r0==[]
        await pg.evaluate("()=>{ for(let i=0;i<3;i++) secretStart(); }"); await pg.wait_for_timeout(300)
        r1=await pg.evaluate("()=>{ const M=window.__spr.META; M.st.riskW=10; M.wwin={bow:1,sickle:1,staff:1,blades:1}; M.rivDone=1; M.mb=Object.assign(M.mb||{},{arena:40}); for(let i=0;i<3;i++){ const it=newItem(4,'ring'); it.r=4; M.items.push(it); } for(let i=0;i<5;i++) chBest(i).med=3; for(let i=0;i<3;i++) chBest(i).glut=9; achCheck({flaw:true,ghost:true}); return [M.st.secret, %s.filter(k=>!M.ach[k])] }"%NEW)
        print("Zähler/fehlend:",r1); ok&= r1[0]>=3 and r1[1]==['c10','c14']
        await pg.evaluate("()=>{ const s=window.__spr; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.toMenu(); s.clearNews(); document.getElementById('t_modes').click(); }"); await pg.wait_for_timeout(900)
        await pg.evaluate("()=>{ window.__spr.clearNews(); const a=document.getElementById('achList'); a.scrollIntoView(); }"); await pg.wait_for_timeout(400)
        await pg.screenshot(path=PRE+"_liste.png")
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
