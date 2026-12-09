# Garten in der Lobby (v1.9): Mini-Garten an der Insel, Info, Pop-up, Wachsen durch Runs. Aufruf: python3 dev/tests/garden_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'garden'
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; for(const k of ['cgift','chal','chalfair','cu1','duel','fgift','gates','glut','hard','med','rest','rf','risk','secret']) s.META.seen[k]=1; delete s.META.seen.garden; delete s.META.gd; s.META.gdW=0; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.toMenu(); }"); await pg.wait_for_timeout(2500)
        found=False
        for k in range(20):
            t=await pg.evaluate("document.getElementById('sNews').hidden?'':document.getElementById('sNews').innerText")
            if 'Dein Garten' in t: found=True; break
            if not t: break
            await pg.evaluate("document.getElementById('bNwOk').click()"); await pg.wait_for_timeout(350)
        print("Pop-up:", found); ok&=found
        await pg.screenshot(path=PRE+"_pop.png")
        await pg.evaluate("()=>document.querySelectorAll('.modal').forEach(m=>m.hidden=true)")
        gd=await pg.evaluate("JSON.stringify(window.__spr.META.gd)"); print("Garten:",gd)
        has=await pg.evaluate("!!document.querySelector('#island .gmini')"); print("Mini-Garten:",has); ok&=has
        await pg.screenshot(path=PRE+"_lobby.png")
        st=[]
        for k in range(4):
            await pg.evaluate("()=>{ const s=window.__spr; s.newRun(0); }"); await pg.wait_for_timeout(400)
            r=await pg.evaluate("()=>{ const s=window.__spr; s.endRun(false); return [document.getElementById('endStats').innerText.includes('Garten'), JSON.stringify(s.META.gd)] }")
            st.append(r)
        print("Runs:",st); ok&= (not st[0][0]) and st[1][0] and st[3][0]
        await pg.screenshot(path=PRE+"_end.png")
        await pg.evaluate("()=>{ const s=window.__spr; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.toMenu(); }"); await pg.wait_for_timeout(1500)
        await pg.evaluate("()=>document.querySelectorAll('.modal').forEach(m=>m.hidden=true)")
        await pg.evaluate("document.querySelector('#island .gmini').click()"); await pg.wait_for_timeout(700)
        t=await pg.evaluate("document.getElementById('sNews').innerText"); print("Info:",t.replace('\n',' ')[:200]); ok&='Pflanze' in t
        await pg.screenshot(path=PRE+"_info.png")
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
