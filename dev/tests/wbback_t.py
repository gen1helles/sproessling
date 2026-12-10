# v1.13.2: einmalige Weltenbaum-Nachzahlung (Albtraum/Glut) + Makellos-Bonus (Endboss ohne Treffer).
# Aufruf: python3 dev/tests/wbback_t.py   (Server: bash dev/srv.sh). Screenshots in dev/shots/.
import asyncio, os
from playwright.async_api import async_playwright
OUT=os.path.join(os.path.dirname(__file__),'..','shots'); os.makedirs(OUT,exist_ok=True)
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        E=lambda c: pg.evaluate("s=>window.__wbE(s)","("+c+")()")
        await E("()=>{window.prompt=()=>'dev12'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await E("()=>{ window.__spr.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); META.seen.wb=1; META.wbRN=0; META.wbBack=0; const w=wbS(); w.m={}; for(let i=0;i<14;i++){ const b=chBest(i); b.hwins=0; b.glut=0; } chBest(0).hwins=2; chBest(0).glut=6; chBest(3).hwins=1; chBest(5).glut=2; }")
        await E("()=>wbOpenScene()"); await pg.wait_for_timeout(1200)
        r=await E("()=>[wbHas(0), wbHas(3), wbHas(5), wbHas(1), META.wbBack, document.getElementById('sNews').hidden?'':document.getElementById('nwT').textContent]")
        print("Nachzahlung K1/K4/K6/K2, Flag, Pop-up:",r); ok&= r[:5]==[20,12,4,0,1] and 'erinnert' in r[5]
        await pg.screenshot(path=os.path.join(OUT,'wbback_pop.png'))
        await E("()=>{ window.__spr.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); META.wbBack=1; wbClose(); }")
        r=await E("()=>{ const a=wbHas(0); wbOpenScene(); return wbHas(0)-a }"); print("kein zweites Mal:",r); ok&= r==0
        await E("()=>wbClose()")
        # Makellos
        r=await E("()=>{ state='menu'; window.__spr.newRun(2); G.room=NR()-1; G.boss={dead:false,hp:1,maxHp:1}; G.phase='fight'; P.inv=0; P.shield=0; MS.dodge=0; S.dodge=0; hurt(1); return G.bossHit||0 }"); print("Boss-Treffer gemerkt:",r); ok&= r==1
        r=await E("()=>{ const n=[]; for(const h of [0,1]){ state='menu'; window.__spr.newRun(2); chBest(2).wins=1; G.room=19; G.bossHit=h; window.__spr.endRun(true); n.push([G.wbN,G.wbFl]); } return n }"); print("Beute [mit Makellos, mit Treffer]:",r); ok&= r[0][1]>=3 and r[1][1]==0 and r[0][0]==r[1][0]+r[0][1]
        await pg.wait_for_timeout(2500)
        await E("()=>{ state='menu'; window.__spr.newRun(2); G.room=19; G.bossHit=0; window.__spr.endRun(true); }"); await pg.wait_for_timeout(2600)
        r=await E("()=>!!document.querySelector('#endRew .wbFl')"); print("Abzeichen:",r); ok&= r
        await pg.screenshot(path=os.path.join(OUT,'wbback_end.png'))
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
