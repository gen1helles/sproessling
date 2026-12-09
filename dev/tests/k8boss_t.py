# K8-Bosse (v1.9): neue Angriffe von Jadeschlange (Umschlingen, Abtauchen) und Aurion (Sonnensturz, Lichtgitter, Sonnenfinsternis)
# plus Sonnenauge-Doppelstrahl (ein Strahl genau auf den Spieler). Aufruf: python3 dev/tests/k8boss_t.py [präfix] -> präfix_*.png
import asyncio, sys, math
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'k8b'
async def setup(p):
    b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=1)
    errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
    await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
    await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
    await pg.evaluate("()=>{ const s=window.__spr; s.META.seen.k8=1; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.newRun(7); }"); await pg.wait_for_timeout(900)
    await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
    await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; s.P.atk=1; },50); }")
    return b,pg,errs
async def force(pg,typ,att):
    await pg.evaluate("([t,a])=>{ const e=window.__spr.G.en.find(o=>o.type===t&&!o.dead); e.seq=[a]; e.st='idle'; e.t=0; e.spawnT=0; }",[typ,att])
async def watch(pg,typ,ms,shots=()):
    seen=set(); t=0; k=0
    while t<ms:
        st=await pg.evaluate("(t)=>{ const e=window.__spr.G.en.find(o=>o.type===t&&!o.dead); return e?e.st:null }",typ); seen.add(st)
        for (at,name) in shots:
            if t<=at<t+100: await pg.screenshot(path=f"{PRE}_{name}.png")
        await pg.wait_for_timeout(100); t+=100
    return seen
async def main():
    ok=True
    async with async_playwright() as p:
        # --- Jadeschlange ---
        b,pg,errs=await setup(p)
        await pg.evaluate("()=>{ const s=window.__spr, R=s.CHAPTERS[7].rooms; s.loadRoom(R.length-2); }"); await pg.wait_for_timeout(1500)
        await pg.evaluate("()=>{ const s=window.__spr, G=s.G; for(const e of G.en) e.dead=true; G.en=[]; const n=s.mkEnemy?s.mkEnemy('naga',220,200,0):null; }")
        has=await pg.evaluate("!!window.__spr.mkEnemy")
        if not has:
            print("FEHLT: __spr.mkEnemy"); ok=False
        else:
            await pg.evaluate("()=>{ const s=window.__spr, G=s.G; const e=s.mkEnemy('naga',220,180,0); e.spawnT=0; G.en.push(e); s.P.x=220; s.P.y=420; }")
            await force(pg,'naga','coil'); s1=await watch(pg,'naga',3200,[(1300,'naga_coil'),(2000,'naga_coil2')])
            print("Umschlingen:",sorted(x for x in s1 if x)); ok&= 'coilR' in s1 and 'coilS' in s1
            await force(pg,'naga','burrow'); s2=await watch(pg,'naga',3200,[(900,'naga_under'),(1500,'naga_erupt')])
            print("Abtauchen:",sorted(x for x in s2 if x)); ok&= {'digN','underN','eruptN'}<=s2
            st=await pg.evaluate("()=>{ const e=window.__spr.G.en.find(o=>o.type==='naga'); return {u:!!e.under,a:!!e.air} }")
            ok&= not st['u'] and not st['a']
        await b.close()
        # --- Aurion ---
        b,pg,errs2=await setup(p); errs+=errs2
        await pg.evaluate("()=>{ const s=window.__spr, R=s.CHAPTERS[7].rooms; s.loadRoom(R.length-1); }"); await pg.wait_for_timeout(5200)
        await pg.evaluate("()=>{ const s=window.__spr, G=s.G; for(const e of G.en) if(e.type!=='boss8') e.dead=true; const e=G.en.find(o=>o.type==='boss8'); e.hp=e.maxHp; s.P.x=220; s.P.y=480; }")
        await force(pg,'boss8','dive'); s3=await watch(pg,'boss8',2200,[(700,'au_dive')])
        print("Sonnensturz:",sorted(x for x in s3 if x)); ok&= 'diveF' in s3
        z=await pg.evaluate("window.__spr.G.en.find(o=>o.type==='boss8').z"); ok&= z==0
        await force(pg,'boss8','grid'); await pg.wait_for_timeout(250)
        n=await pg.evaluate("window.__spr.G.bm.length"); print("Lichtgitter Strahlen:",n); ok&= n>=6
        await pg.wait_for_timeout(600); await pg.screenshot(path=f"{PRE}_au_grid.png"); await pg.wait_for_timeout(2500)
        await pg.evaluate("()=>{ const e=window.__spr.G.en.find(o=>o.type==='boss8'); e.hp=e.maxHp*.45; }"); await pg.wait_for_timeout(1800)
        p2=await pg.evaluate("window.__spr.G.en.find(o=>o.type==='boss8').p2"); ok&=bool(p2)
        await force(pg,'boss8','grid'); await pg.wait_for_timeout(300)
        n2=await pg.evaluate("window.__spr.G.bm.length"); print("Lichtgitter P2:",n2); ok&= n2>n
        await pg.wait_for_timeout(3000)
        await force(pg,'boss8','eclipse'); s4=await watch(pg,'boss8',3000,[(1800,'au_ecl')])
        mk=await pg.evaluate("window.__spr.G.mk.filter(m=>m.sun).length"); print("Finsternis:",sorted(x for x in s4 if x),"Säulen",mk); ok&= 'ecl' in s4
        # --- Sonnenauge: Doppelstrahl, Strahl 0 genau auf den Spieler ---
        await b.close()
        b,pg,errs3=await setup(p); errs+=errs3
        await pg.evaluate("()=>{ const s=window.__spr; const R=s.CHAPTERS[7].rooms; s.loadRoom(R.findIndex(r=>r.join('').includes('y'))); }"); await pg.wait_for_timeout(2600)
        await pg.evaluate("()=>{ const s=window.__spr, G=s.G; G.bm=[]; for(const e of G.en) if(e.type!=='idol') e.hp=1e9; const e=G.en.find(o=>o.type==='idol'&&!o.dead); for(const o of G.en) if(o.type==='idol'&&o!==e) o.t=99; e.x=220; e.y=200; e.st='glow'; e.t=.34; e.n=2; e.sd=1; window.__id=e; s.P.x=300; s.P.y=480; }")
        await pg.wait_for_timeout(420)
        r=await pg.evaluate("()=>{ const G=window.__spr.G, P=window.__spr.P, e=window.__id; return {a:G.bm.filter(b=>b.o===e).map(b=>b.a), want:Math.atan2(P.y-(e.y-14),P.x-e.x)} }")
        d=min(abs(a-r['want']) for a in r['a']) if r['a'] else 9
        print("Sonnenauge Winkel-Abweichung:",round(d,3),"Strahlen",len(r['a'])); ok&= d<.05 and len(r['a'])==2
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
