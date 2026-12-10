# Kapitel 15 (Schiffsfriedhof): alle Räume laden, Gezeiten, neue Gegner, Bootsmann und Morgrath mit allen Angriffen, Screenshots.
# Aufruf: python3 dev/tests/k15_t.py [ordner]
import asyncio, sys
from playwright.async_api import async_playwright
OUT=(sys.argv[1] if len(sys.argv)>1 else '.')+'/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        ci=await pg.evaluate("window.__spr.CHAPTERS.findIndex(c=>c.n==='Schiffsfriedhof')"); assert ci>0, ci
        await pg.evaluate(f"()=>{{window.prompt=()=>'dev{ci+1}'; document.getElementById('bCode').click();}}"); await pg.wait_for_timeout(1800)
        await pg.wait_for_timeout(2800); await pg.screenshot(path=OUT+"k15_info.png")
        await pg.evaluate("()=>{ const s=window.__spr; s.META.seen.k15=1; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); }"); await pg.wait_for_timeout(600); await pg.screenshot(path=OUT+"k15_insel.png")
        await pg.evaluate(f"window.__spr.newRun({ci})"); await pg.wait_for_timeout(900); await pg.evaluate("document.querySelector('.card')&&document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        n=await pg.evaluate(f"window.__spr.CHAPTERS[{ci}].rooms.length"); print('Räume', n)
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); }")
        st="()=>{const G=window.__spr.G; return {room:G.room, ph:G.phase, td:G.td&&[G.td.ph,+G.td.lvl.toFixed(2)], en:G.en.filter(e=>!e.dead).map(e=>e.type+(e.st?':'+e.st:'')).join(','), boss:G.boss&&G.boss.type}}"
        shots={0:'raum1',2:'kanonen',3:'muraenen',7:'mitte',14:'spaet'}
        for i in range(n-1):
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(2600 if i in shots else 600)
            info=await pg.evaluate(st)
            if i in shots: print(i, info); await pg.screenshot(path=OUT+f"k15_{shots[i]}.png")
        # Flut erzwingen und prüfen: langsamer, Kanone nass, Muräne schwimmt
        await pg.evaluate("window.__spr.loadRoom(3)"); await pg.wait_for_timeout(2300)
        await pg.evaluate("()=>{ const G=window.__spr.G; G.td.ph='low'; G.td.t=.01; }"); await pg.wait_for_timeout(1700)
        print('Flut', await pg.evaluate(st)); await pg.screenshot(path=OUT+"k15_flut.png")
        await pg.wait_for_timeout(1500); await pg.screenshot(path=OUT+"k15_flut2.png")
        await pg.evaluate("window.__spr.loadRoom(2)"); await pg.wait_for_timeout(2300)
        await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='cannon'&&!e.dead){ e.st='idle'; e.t=0; } }"); await pg.wait_for_timeout(900); await pg.screenshot(path=OUT+"k15_schuss.png")
        await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='pirate'&&!e.dead){ e.st='move'; e.t=0; } }"); await pg.wait_for_timeout(450); await pg.screenshot(path=OUT+"k15_pirat.png")
        await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='crab'&&!e.dead){ e.x=s.P.x+60; e.y=s.P.y-120; e.st='move'; e.t=0; e.cyc=1; } }"); await pg.wait_for_timeout(250); await pg.screenshot(path=OUT+"k15_krabbe.png")
        mid=await pg.evaluate(f"window.__spr.CHAPTERS[{ci}].rooms.findIndex(r=>r.join('').includes('G'))")
        acts={'k15_mid':['anchor','volley','broad','spin','tide'],'k15_boss':['slam','ink','whirl','sweep','wave','spawn','finale']}
        for i,name in [(mid,'k15_mid'),(n-1,'k15_boss')]:
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(6500)
            print(i, await pg.evaluate(st)); await pg.screenshot(path=OUT+name+"1.png")
            await pg.evaluate("()=>{ const B=window.__spr.G.boss; if(B){ B.hp=B.maxHp*.45; B.ph=2; } }"); await pg.wait_for_timeout(3000); await pg.screenshot(path=OUT+name+"2.png")
            for a in acts[name]:
                await pg.evaluate(f"()=>{{ const s=window.__spr, B=s.G.boss; s.G.bl=[]; B.lph=B.ph||0; B.seq=['{a}']; B.st='idle'; B.t=0; B.an=null; }}"); await pg.wait_for_timeout(1000)
                await pg.screenshot(path=OUT+f"{name}_{a}.png"); await pg.wait_for_timeout(1700)
                print('  ', a, await pg.evaluate("()=>{const B=window.__spr.G.boss; return B&&B.st}"))
        await pg.evaluate("()=>{ const s=window.__spr; s.G.waves=0; for(const e of s.G.en.slice()) if(!e.dead) s.kill(e); }"); await pg.wait_for_timeout(3500)
        print('Ende', await pg.evaluate(st), await pg.evaluate("window.__spr.state"))
        print("ERR", errs[:6]); await b.close()
asyncio.run(main())
