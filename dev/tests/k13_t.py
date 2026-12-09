# Kapitel 13 (Arkane Bibliothek) und 14 (Wolkenreich): alle Räume laden, Portale, Wind, Gegner, Zwischenboss, Boss beide Phasen.
# Aufruf: python3 dev/tests/k13_t.py lib|sky   (Screenshots im aktuellen Ordner)
import asyncio, sys
from playwright.async_api import async_playwright
K=sys.argv[1] if len(sys.argv)>1 else 'lib'
NAME={'lib':'Arkane Bibliothek','sky':'Wolkenreich'}[K]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        ci=await pg.evaluate(f"window.__spr.CHAPTERS.findIndex(c=>c.n==='{NAME}')"); assert ci>0, ci
        await pg.evaluate(f"()=>{{window.prompt=()=>'dev{ci+1}'; document.getElementById('bCode').click();}}"); await pg.wait_for_timeout(1800)
        await pg.wait_for_timeout(2800); await pg.screenshot(path=f"{K}_info.png")
        await pg.evaluate("()=>{ const s=window.__spr; s.META.seen.k13=1; s.META.seen.k14=1; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); }"); await pg.wait_for_timeout(600); await pg.screenshot(path=f"{K}_insel.png")
        await pg.evaluate(f"window.__spr.newRun({ci})"); await pg.wait_for_timeout(900); await pg.evaluate("document.querySelector('.card')&&document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        n=await pg.evaluate(f"window.__spr.CHAPTERS[{ci}].rooms.length"); print('Räume', n)
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); }")
        st="()=>{const G=window.__spr.G; return {room:G.room, ph:G.phase, en:G.en.filter(e=>!e.dead).map(e=>e.type+(e.st?':'+e.st:'')).join(','), boss:G.boss&&G.boss.type}}"
        shots={'lib':{0:'raum1',1:'portale',2:'runen',3:'tinte',9:'kelch',14:'gaenge',20:'spaet'},'sky':{0:'raum1',1:'wind',2:'drache',3:'qualle',5:'bruecke',12:'inseln',26:'spaet'}}[K]
        for i in range(n-1):
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(2900 if i in shots else 700)
            info=await pg.evaluate(st)
            if i in shots: print(i, info); await pg.screenshot(path=f"{K}_{shots[i]}.png")
        if K=='lib':
            await pg.evaluate("window.__spr.loadRoom(1)"); await pg.wait_for_timeout(2300)
            r=await pg.evaluate("()=>{ const s=window.__spr; const g=s.G; const pt=window.__spr.PORTS||null; return null }")
            # Portal: Spieler auf ein Portal setzen -> muss am Partner landen
            res=await pg.evaluate("()=>{ const s=window.__spr; const P=s.P; const L=s.ports(); const a=L[0]; P.ptIn=null; P.ptCd=0; P.x=a.x; P.y=a.y+4; return {a:[a.x,a.y],o:[a.o.x,a.o.y]}; }")
            await pg.wait_for_timeout(200); pos=await pg.evaluate("[window.__spr.P.x,window.__spr.P.y]"); print('Portal', res, '->', pos); assert abs(pos[0]-res['o'][0])<30
            await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='tome'&&!e.dead){ e.st='open'; e.t=.05; } }"); await pg.wait_for_timeout(600); await pg.screenshot(path="lib_seiten.png")
            await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='inkling'&&!e.dead){ e.st='sink'; e.t=.05; } }"); await pg.wait_for_timeout(1500); await pg.screenshot(path="lib_tintling.png")
        else:
            await pg.evaluate("window.__spr.loadRoom(1)"); await pg.wait_for_timeout(2300)
            await pg.evaluate("clearInterval(window.__god)")
            x0=await pg.evaluate("()=>{ const s=window.__spr, P=s.P; P.x=200; P.y=5*40+20; s.G.en.forEach(e=>e.t=9); return P.x; }"); await pg.wait_for_timeout(500)
            x1=await pg.evaluate("window.__spr.P.x"); print('Wind', x0,'->',x1); assert x1>x0+20
            await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); }")
            await pg.evaluate("window.__spr.loadRoom(0)"); await pg.wait_for_timeout(2300)
            await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='harpy'&&!e.dead){ e.t=0; e.st='circle'; } }"); await pg.wait_for_timeout(350); await pg.screenshot(path="sky_harpyie.png")
            await pg.evaluate("window.__spr.loadRoom(2)"); await pg.wait_for_timeout(2300)
            await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='drake'&&!e.dead){ e.x=s.P.x+60; e.y=s.P.y-150; e.st='breathW'; e.t=.5; } }"); await pg.wait_for_timeout(300); await pg.screenshot(path="sky_feuer1.png"); await pg.wait_for_timeout(500); await pg.screenshot(path="sky_feuer2.png")
            await pg.evaluate("window.__spr.loadRoom(3)"); await pg.wait_for_timeout(2300)
            await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='jelly'&&!e.dead){ e.st='inhale'; e.t=1; break; } }"); await pg.wait_for_timeout(500); await pg.screenshot(path="sky_sog.png")
        mid=await pg.evaluate(f"window.__spr.CHAPTERS[{ci}].rooms.findIndex(r=>r.join('').includes('G'))")
        for i,name in [(mid,f'{K}_mid'),(n-1,f'{K}_boss')]:
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(6500)
            print(i, await pg.evaluate(st)); await pg.screenshot(path=name+"1.png")
            await pg.evaluate("()=>{ const B=window.__spr.G.boss; if(B){ B.hp=B.maxHp*.45; } }"); await pg.wait_for_timeout(6500); await pg.screenshot(path=name+"2.png")
            print('  p2', await pg.evaluate("()=>{const B=window.__spr.G.boss; return B&&{st:B.st,p2:B.p2,hp:Math.round(B.hp)}}"))
            acts={'lib_mid':['slam','storm','close','pages','summon','rain'],'lib_boss':['orbit','runes','gates','pages','summon','curtain','orbitRunes','finale'],'sky_mid':['dive','feathers','gust','tornado','cross'],'sky_boss':['breath','dive','hail','gust','tornado','summon','cyclone','skyfall']}[name]
            for a in acts:
                await pg.evaluate(f"()=>{{ const s=window.__spr, B=s.G.boss; s.G.bl=[]; B.lph=B.ph||0; B.seq=['{a}']; B.st='idle'; B.t=0; B.alpha=1; B.air=false; }}"); await pg.wait_for_timeout(900 if a not in ('dive','gates','breath','gust','curtain','rain','finale','cyclone','skyfall','cross') else 1500)
                await pg.screenshot(path=f"{name}_{a}.png"); await pg.wait_for_timeout(1800)
                print('  ', a, await pg.evaluate("()=>{const B=window.__spr.G.boss; return B&&B.st}"))
        await pg.evaluate("()=>{ const s=window.__spr; s.G.waves=0; for(const e of s.G.en.slice()) if(!e.dead) s.kill(e); }"); await pg.wait_for_timeout(3500)
        print('Ende', await pg.evaluate(st), await pg.evaluate("window.__spr.state"))
        print("ERR", errs[:6]); await b.close()
asyncio.run(main())
