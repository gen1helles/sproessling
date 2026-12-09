# Pop-up-Häppchen (v1.9.2): pro Lobby-Besuch höchstens 2 Nachhol-Pop-ups, Patch-Notes gekürzt. Aufruf: python3 dev/tests/pace_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'pace'
async def visit(pg):
    await pg.evaluate("()=>{ const s=window.__spr; s.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.toMenu(); }"); await pg.wait_for_timeout(1500)
    T=[]
    for k in range(10):
        t=await pg.evaluate("document.getElementById('sNews').hidden?'':document.getElementById('sNews').innerText")
        if not t: break
        T.append(t.split('\n')[1] if '\n' in t else t[:30])
        await pg.evaluate("document.getElementById('bNwOk').click()"); await pg.wait_for_timeout(350)
    return T
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; s.META.seen={}; s.META.wpns=['bow','sickle','staff','blades']; s.META.rv=9999; }")
        seen=[]
        for v in range(8):
            T=await visit(pg); print("Besuch",v+1,T); seen+=T; ok&=len(T)<=2
            if not T: break
        print("gesamt",len(seen),"doppelt:",len(seen)-len(set(seen))); ok&=len(seen)>=8 and len(seen)==len(set(seen))
        await pg.evaluate("()=>{ const s=window.__spr; s.clearNews(); s.META.seenV='1.2'; }")
        n=await pg.evaluate("()=>{ notesCheck(); return [document.querySelectorAll('#nsL li').length, document.querySelectorAll('#nsC .nsCh').length] }")
        print("Notes (Punkte, Kapitel):",n); ok&= n[0]<=7 and n[1]<=3
        await pg.screenshot(path=PRE+"_notes.png")
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
