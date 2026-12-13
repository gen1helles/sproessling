# Kapitel 17 (Welkwurzeln): alle Räume laden, Wurzelpeitscher/Fäulnisbeule/Wurzelbock, Grimmknorr und Nokthar mit allen Angriffen, Screenshots.
# Aufruf: python3 dev/tests/k17_t.py [ordner]
import asyncio, sys
from playwright.async_api import async_playwright
OUT=(sys.argv[1] if len(sys.argv)>1 else '.')+'/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=1)
        errs=[]; pg.on("pageerror", lambda e: errs.append(e.stack[:400])); pg.on("console", lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        ci=await pg.evaluate("window.__spr.CHAPTERS.findIndex(c=>c.n==='Welkwurzeln')"); assert ci>0, ci
        await pg.evaluate(f"()=>{{window.prompt=()=>'dev{ci+1}'; document.getElementById('bCode').click();}}"); await pg.wait_for_timeout(1800)
        await pg.wait_for_timeout(2500); await pg.screenshot(path=OUT+"k17_info.png")
        await pg.evaluate("()=>{ const s=window.__spr; s.META.seen.k17=1; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); }"); await pg.wait_for_timeout(600); await pg.screenshot(path=OUT+"k17_insel.png")
        await pg.evaluate(f"window.__spr.newRun({ci})"); await pg.wait_for_timeout(900); await pg.evaluate("document.querySelector('.card')&&document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        n=await pg.evaluate(f"window.__spr.CHAPTERS[{ci}].rooms.length"); print('Räume', n)
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); }")
        st="()=>{const G=window.__spr.G; return {room:G.room, ph:G.phase, rl:(G.rl||[]).length, rp:(G.rp||[]).length, en:G.en.filter(e=>!e.dead).map(e=>e.type+(e.st?':'+e.st:'')).join(',')}}"
        shots={0:'raum1',4:'raum5',12:'raum13',22:'spaet'}
        for i in range(n-1):
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(2600 if i in shots else 500)
            if i in shots: print(i, await pg.evaluate(st)); await pg.screenshot(path=OUT+f"k17_{shots[i]}.png")
        await pg.evaluate("window.__spr.loadRoom(5)"); await pg.wait_for_timeout(2400)
        await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(!e.dead&&['lasher','rotter','ram'].includes(e.type)){ e.t=0; e.x=s.P.x+(e.type==='ram'?0:60); e.y=s.P.y-(e.type==='ram'?200:150); } }"); await pg.wait_for_timeout(700); print('Warnung', await pg.evaluate(st)); await pg.screenshot(path=OUT+"k17_warn.png")
        await pg.wait_for_timeout(1200); print('Schlag', await pg.evaluate(st)); await pg.screenshot(path=OUT+"k17_schlag.png")
        await pg.evaluate("()=>{ const s=window.__spr; const e=s.G.en.find(e=>e.type==='rotter'&&!e.dead); if(e) s.kill(e); }"); await pg.wait_for_timeout(1700); await pg.screenshot(path=OUT+"k17_faeule.png")
        mid=await pg.evaluate(f"window.__spr.CHAPTERS[{ci}].rooms.findIndex(r=>r.join('').includes('G'))")
        acts={'k17_mid':['lanes','pools','slam','sweep'],'k17_boss':['comb','grid','pools','rain','spiral','sweep','call','finale']}
        for i,name in [(mid,'k17_mid'),(n-1,'k17_boss')]:
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(6500)
            print(i, await pg.evaluate(st)); await pg.screenshot(path=OUT+name+"1.png")
            await pg.evaluate("()=>{ const B=window.__spr.G.boss; if(B){ B.hp=B.maxHp*.45; B.ph=2; } }"); await pg.wait_for_timeout(3000)
            for a in acts[name]:
                await pg.evaluate(f"()=>{{ const s=window.__spr, B=s.G.boss; s.G.bl=[]; B.lph=B.ph||0; B.seq=['{a}']; B.st='idle'; B.t=0; }}"); await pg.wait_for_timeout(1000)
                print(name,a, await pg.evaluate(st)); await pg.screenshot(path=OUT+f"{name}_{a}.png"); await pg.wait_for_timeout(2500)
        print('Fehler', errs[:5])
        await b.close()
asyncio.run(main())
