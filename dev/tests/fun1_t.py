# Boss-Sprechblasen, Phasen-Tore (Schild bei 66 %/33 %) und Finisher-Zeitlupe (v1.9). Aufruf: python3 dev/tests/fun1_t.py [präfix] [kapitel]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'fun1'; CI=int(sys.argv[2]) if len(sys.argv)>2 else 0
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev14'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate(f"()=>{{ const s=window.__spr; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.newRun({CI}); }}"); await pg.wait_for_timeout(900)
        await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; s.P.atk=1; },50); const s=window.__spr; s.loadRoom(s.CHAPTERS[s.G?0:0]&&window.__spr.CHAPTERS[%d].rooms.length-1); }" % CI)
        say=None
        for k in range(60):
            say=await pg.evaluate("()=>{ const q=window.__spr.G.say; return q&&q.t>.3?q.text:null }")
            if say: break
            await pg.wait_for_timeout(100)
        print("Intro-Spruch:",say); ok&=bool(say)
        await pg.screenshot(path=PRE+"_say.png")
        await pg.wait_for_timeout(1500)
        # Phasen-Tore: ein Riesentreffer darf kein Tor überspringen; im Schild zählt kein Schaden
        gates=await pg.evaluate("()=>{ const s=window.__spr, e=s.G.en.find(o=>o.boss&&!o.dead); e.spawnT=0; return s.bossGates(e) }")
        print("Tore:",gates)
        for k,g in enumerate(gates):
            r=await pg.evaluate("()=>{ const s=window.__spr, e=s.G.en.find(o=>o.boss&&!o.dead); s.damage(e,e.maxHp*.95,{}); const f=e.hp/e.maxHp; s.damage(e,e.maxHp*.5,{}); return {f, f2:e.hp/e.maxHp, g:e.gate, ph:e.ph} }")
            print(" Tor",k+1,r); ok&= abs(r['f']-g)<.01 and abs(r['f2']-g)<.01 and r['g']>2 and r['ph']==k+1
            if k==0: await pg.wait_for_timeout(300); await pg.screenshot(path=PRE+"_gate.png")
            for q in range(150):
                if not await pg.evaluate("()=>{ const e=window.__spr.G.en.find(o=>o.boss&&!o.dead); return e&&e.gate>0 }"): break
                await pg.wait_for_timeout(100)
            await pg.wait_for_timeout(1500)
        p2=await pg.evaluate("()=>{ const e=window.__spr.G.en.find(o=>o.boss&&!o.dead); return {p2:e.p2, rage:!!e.rage} }"); print("Phase:",p2); ok&= bool(p2['p2'])
        await pg.evaluate("()=>{ const s=window.__spr, e=s.G.en.find(o=>o.boss&&!o.dead); s.damage(e,e.maxHp,{}); }")
        await pg.wait_for_timeout(150)
        fin=await pg.evaluate("()=>{ const G=window.__spr.G; return {ph:G.phase, fin:!!G.fin, say:G.say&&G.say.text} }")
        print("Finisher:",fin); ok&= fin['ph']=='victory' and fin['fin']
        await pg.wait_for_timeout(500); await pg.screenshot(path=PRE+"_fin.png")
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
