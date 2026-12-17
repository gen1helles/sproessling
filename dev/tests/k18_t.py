# Kapitel 18 (Der Titan): alle Räume laden, Abschnitts-Mechaniken (Schritt, Adern, Welk), neue Gegner, beide Schwachstellen, der Welk mit allen Angriffen, Story-Tafeln, Screenshots.
# Aufruf: python3 dev/tests/k18_t.py [ordner]
import asyncio, sys
from playwright.async_api import async_playwright
OUT=(sys.argv[1] if len(sys.argv)>1 else '.')+'/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=1)
        errs=[]; pg.on("pageerror", lambda e: errs.append(e.stack[:400])); pg.on("console", lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        ci=await pg.evaluate("window.__spr.CHAPTERS.findIndex(c=>c.titan)"); assert ci>0, ci
        await pg.evaluate(f"()=>{{window.prompt=()=>'dev{ci+1}'; document.getElementById('bCode').click();}}"); await pg.wait_for_timeout(1800)
        await pg.wait_for_timeout(2500); await pg.screenshot(path=OUT+"k18_info.png")
        await pg.evaluate("()=>{ const s=window.__spr; s.META.seen.k18=1; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); }"); await pg.wait_for_timeout(600); await pg.screenshot(path=OUT+"k18_insel.png")
        # Story vor dem ersten Lauf
        await pg.evaluate("()=>{ window.__spr.META.seen.k18i=0; document.getElementById('bPlay').click(); }"); await pg.wait_for_timeout(900)
        for k in range(3):
            await pg.screenshot(path=OUT+f"k18_story_i{k}.png"); await pg.click('#bInNext'); await pg.wait_for_timeout(700)
        st="()=>{const G=window.__spr.G; return {room:G.room, ph:G.phase, ts:G.vn?G.vn.length:-1, hb:!!G.hb, tl:!!G.tl, tr:(G.tr||[]).length, rl:(G.rl||[]).length, rp:(G.rp||[]).length, bm:(G.bm||[]).length, en:G.en.filter(e=>!e.dead).map(e=>e.type+(e.st?':'+e.st:'')).join(',')}}"
        print('Run', await pg.evaluate(st))
        await pg.evaluate("document.querySelector('.card')&&document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        n=await pg.evaluate(f"window.__spr.CHAPTERS[{ci}].rooms.length"); print('Räume', n)
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); }")
        shots={0:'schulter1',4:'schulter5',9:'brust1',13:'brust5',17:'herz1',21:'herz5'}
        for i in range(n-1):
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(3600 if i in shots else 400)
            if i in shots: print(i, await pg.evaluate(st)); await pg.screenshot(path=OUT+f"k18_{shots[i]}.png")
        # Titanenschritt
        await pg.evaluate("window.__spr.loadRoom(2)"); await pg.wait_for_timeout(2600)
        await pg.evaluate("()=>{ const G=window.__spr.G; if(G.tl) G.tl.t=0; }"); await pg.wait_for_timeout(700); print('Schritt-Warnung', await pg.evaluate(st)); await pg.screenshot(path=OUT+"k18_schritt.png")
        await pg.wait_for_timeout(900); await pg.screenshot(path=OUT+"k18_steinschlag.png")
        # Herzschlag kurz vor dem Schlag + Gegner-Warnungen
        await pg.evaluate("window.__spr.loadRoom(12)"); await pg.wait_for_timeout(2600)
        await pg.evaluate("()=>{ const s=window.__spr, G=s.G; G.hb.t=.45; for(const e of G.en) if(!e.dead&&['smite','wtick','rsent'].includes(e.type)){ e.t=0; if(e.type==='wtick'){ e.x=s.P.x+60; e.y=s.P.y-60; } if(e.type==='smite'){ e.x=s.P.x-80; e.y=s.P.y-140; } } }"); await pg.wait_for_timeout(420); print('Ader', await pg.evaluate(st)); await pg.screenshot(path=OUT+"k18_ader.png")
        await pg.wait_for_timeout(500); await pg.screenshot(path=OUT+"k18_schlag.png")
        mids=await pg.evaluate(f"window.__spr.CHAPTERS[{ci}].rooms.map((r,i)=>r.join('').includes('G')?i:-1).filter(i=>i>=0)")
        acts={'k18_mid1':['beams','quake','shards','mites','cage'],'k18_mid2':['stare','tears','beat','call','lanes'],'k18_boss':['comb','sweep','rain','spiral','pools','ticks','grid','heart','tilt','cross','finale']}
        for i,name in [(mids[0],'k18_mid1'),(mids[1],'k18_mid2'),(n-1,'k18_boss')]:
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(6500)
            print(i, await pg.evaluate(st)); await pg.screenshot(path=OUT+name+"1.png")
            await pg.evaluate("()=>{ const B=window.__spr.G.boss; if(B){ B.hp=B.maxHp*.45; B.ph=B.boss?3:0; } }"); await pg.wait_for_timeout(3000)
            for a in acts[name]:
                await pg.evaluate(f"()=>{{ const s=window.__spr, B=s.G.boss; s.G.bl=[]; s.G.bm=[]; B.lph=B.ph||0; B.seq=['{a}']; B.st='idle'; B.t=0; B.gate=0; }}"); await pg.wait_for_timeout(1100)
                print(name,a, await pg.evaluate(st)); await pg.screenshot(path=OUT+f"{name}_{a}.png"); await pg.wait_for_timeout(2300)
        # Sieg → Outro
        await pg.evaluate("()=>{ const s=window.__spr, B=s.G.boss; B.ph=4; s.kill(B); }"); await pg.wait_for_timeout(9000)
        print('Ende', await pg.evaluate("()=>({state:window.__spr.state, intro:!document.getElementById('sIntro').hidden})"))
        for k in range(3):
            await pg.screenshot(path=OUT+f"k18_story_o{k}.png"); 
            if await pg.evaluate("!document.getElementById('sIntro').hidden"): await pg.click('#bInNext'); await pg.wait_for_timeout(700)
        print('Fehler', errs[:6])
        await b.close()
asyncio.run(main())
