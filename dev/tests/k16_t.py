# Kapitel 16 (Sporengrund): alle Räume laden, Puffpilze/Sporenwolken, Myzelfäden, neue Gegner, Morchelwächter und Mykora mit allen Angriffen, Screenshots.
# Aufruf: python3 dev/tests/k16_t.py [ordner]
import asyncio, sys
from playwright.async_api import async_playwright
OUT=(sys.argv[1] if len(sys.argv)>1 else '.')+'/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(e.stack[:400])); pg.on("console", lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        ci=await pg.evaluate("window.__spr.CHAPTERS.findIndex(c=>c.n==='Sporengrund')"); assert ci>0, ci
        await pg.evaluate(f"()=>{{window.prompt=()=>'dev{ci+1}'; document.getElementById('bCode').click();}}"); await pg.wait_for_timeout(1800)
        await pg.wait_for_timeout(2800); await pg.screenshot(path=OUT+"k16_info.png")
        await pg.evaluate("()=>{ const s=window.__spr; s.META.seen.k16=1; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); }"); await pg.wait_for_timeout(600); await pg.screenshot(path=OUT+"k16_insel.png")
        await pg.evaluate(f"window.__spr.newRun({ci})"); await pg.wait_for_timeout(900); await pg.evaluate("document.querySelector('.card')&&document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        n=await pg.evaluate(f"window.__spr.CHAPTERS[{ci}].rooms.length"); print('Räume', n)
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); }")
        st="()=>{const G=window.__spr.G; return {room:G.room, ph:G.phase, sc:(G.sc||[]).length, th:(G.th||[]).length, pf:(G.pf||[]).map(p=>p.st[0]).join(''), en:G.en.filter(e=>!e.dead).map(e=>e.type+(e.st?':'+e.st:'')).join(','), boss:G.boss&&G.boss.type}}"
        shots={0:'raum1',3:'raum4',6:'raum7',13:'mitte',21:'spaet'}
        for i in range(n-1):
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(2600 if i in shots else 600)
            info=await pg.evaluate(st)
            if i in shots: print(i, info); await pg.screenshot(path=OUT+f"k16_{shots[i]}.png")
        # Puffpilze platzen lassen, Gegner-Angriffe erzwingen
        await pg.evaluate("window.__spr.loadRoom(3)"); await pg.wait_for_timeout(2300)
        await pg.evaluate("()=>{ const G=window.__spr.G; G.pf[0].st='idle'; G.pf[0].t=0; }"); await pg.wait_for_timeout(500); await pg.screenshot(path=OUT+"k16_schwellen.png")
        await pg.wait_for_timeout(900); print('Wolke', await pg.evaluate(st)); await pg.screenshot(path=OUT+"k16_wolke.png")
        await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='weaver'&&!e.dead){ e.st='move'; e.t=0; e.cyc=0; } }"); await pg.wait_for_timeout(500); await pg.screenshot(path=OUT+"k16_faden_warn.png")
        await pg.wait_for_timeout(700); print('Faden', await pg.evaluate(st)); await pg.screenshot(path=OUT+"k16_faden.png")
        await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='pcap'&&!e.dead){ e.st='idle'; e.t=0; e.x=s.P.x; e.y=s.P.y-220; } }"); await pg.wait_for_timeout(1000); await pg.screenshot(path=OUT+"k16_puffkappe.png")
        await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='spling'&&!e.dead){ e.x=s.P.x+50; e.y=s.P.y-110; e.st='move'; e.t=0; } }"); await pg.wait_for_timeout(300); await pg.screenshot(path=OUT+"k16_sporling.png")
        await pg.evaluate("()=>{ const s=window.__spr; const e=s.G.en.find(e=>e.type==='spling'&&!e.dead); if(e) s.kill(e); }"); await pg.wait_for_timeout(500); await pg.screenshot(path=OUT+"k16_sporling_tod.png")
        mid=await pg.evaluate(f"window.__spr.CHAPTERS[{ci}].rooms.findIndex(r=>r.join('').includes('G'))")
        acts={'k16_mid':['stomp','web','spray','bloom'],'k16_boss':['rain','web','spiral','creep','spawn','bloom','finale']}
        for i,name in [(mid,'k16_mid'),(n-1,'k16_boss')]:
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
