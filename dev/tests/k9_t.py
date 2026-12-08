# Kapitel 9 (Zwielichtwald, Weggabelung): Türwahl, alle Raumarten, Flüche, Händler, Zwischenboss, Boss. Screenshots im aktuellen Ordner.
# Aufruf: python3 dev/tests/k9_t.py
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev9'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.wait_for_timeout(2600); await pg.screenshot(path="k9_info.png")
        await pg.evaluate("()=>{ const s=window.__spr; s.META.seen.k9=1; document.getElementById('sNews').hidden=true; }")
        await pg.evaluate("window.__spr.newRun(8)"); await pg.wait_for_timeout(900); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        n=await pg.evaluate("window.__spr.CHAPTERS[8].rooms.length"); assert n==24, n
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); }")
        st="()=>{const G=window.__spr.G; return {room:G.room, rt:G.rt, mut:G.mut, ph:G.phase, en:G.en.filter(e=>!e.dead).map(e=>e.type).join(','), doors:(G.pth&&G.pth.doors||[]).map(d=>d.ty+(d.mut?':'+d.mut:'')).join(' | '), boss:G.boss&&G.boss.type}}"
        clear="()=>{ const s=window.__spr; s.G.waves=0; for(const e of s.G.en.slice()) if(!e.dead) s.kill(e); }"
        pickAny="async()=>{}"
        # Weg durch 6 Räume: räumen, Karte wählen, Tür nehmen
        for step in range(6):
            await pg.wait_for_timeout(1500)
            await pg.evaluate(clear); await pg.wait_for_timeout(2600)
            for _ in range(3):
                if await pg.evaluate("window.__spr.state")=='pick':
                    await pg.evaluate("document.querySelector('#cards .card:not(.off)').click()"); await pg.wait_for_timeout(700)
            await pg.evaluate("()=>{ const s=window.__spr; if(s.G.shopN) s.G.shopN.used=true; }")
            info=await pg.evaluate(st); print('nach Raum', info)
            if step==1: await pg.screenshot(path="k9_tueren.png")
            await pg.evaluate("()=>{ const s=window.__spr, D=s.G.pth.doors, d=D[D.length-1]; s.P.x=d.x; s.P.y=30; }")
            for _ in range(10):
                await pg.evaluate("()=>{ const s=window.__spr; s.P.y=Math.max(1,s.P.y-12); }"); await pg.wait_for_timeout(60)
            await pg.wait_for_timeout(900)
            print('  ->', await pg.evaluate(st))
        # gezielt jede Raumart laden
        for i,ty,mut,shot in [(4,'curse','dark','k9_finsternis.png'),(5,'curse','ice','k9_raureif.png'),(6,'curse','mirror',None),(7,'curse','swarm',None),(8,'elite',None,'k9_gefahr.png'),(9,'shop',None,'k9_haendler.png'),(13,'treasure',None,'k9_schatz.png'),(14,'rest',None,None),(15,'fight',None,'k9_spaet.png')]:
            await pg.evaluate(f"()=>{{ const s=window.__spr; s.G.pth.nx={{i:{i},ty:'{ty}',mut:{repr(mut) if mut else 'null'}}}; s.loadRoom({i}); }}")
            await pg.wait_for_timeout(3200)
            info=await pg.evaluate(st); print(i, info)
            if shot: await pg.screenshot(path=shot)
            if ty=='shop':
                await pg.evaluate("()=>{ const s=window.__spr; s.G.gems=900; s.P.x=s.G.shopN.x; s.P.y=s.G.shopN.y+20; }"); await pg.wait_for_timeout(900)
                await pg.screenshot(path="k9_laden.png")
                await pg.evaluate("document.querySelector('#cards .card').click()"); await pg.wait_for_timeout(900)
                print('  shop pick state', await pg.evaluate("window.__spr.state"), await pg.evaluate("document.getElementById('pickT').textContent"))
                if await pg.evaluate("window.__spr.state")=='pick': await pg.evaluate("document.querySelector('#cards .card').click()"); await pg.wait_for_timeout(700)
            if ty=='curse' and mut=='dark':
                await pg.evaluate(clear); await pg.wait_for_timeout(2600)
                t=await pg.evaluate("document.getElementById('pickT').textContent"); print('  curse pick', t)
                for _ in range(3):
                    if await pg.evaluate("window.__spr.state")=='pick': await pg.evaluate("document.querySelector('#cards .card').click()"); await pg.wait_for_timeout(700)
        for i,name in [(11,'k9_mid'),(23,'k9_boss')]:
            await pg.evaluate(f"()=>{{ const s=window.__spr; s.loadRoom({i}); }}"); await pg.wait_for_timeout(6500)
            print(i, await pg.evaluate(st)); await pg.screenshot(path=name+"1.png")
            await pg.evaluate("()=>{ const B=window.__spr.G.boss; if(B){ B.hp=B.maxHp*.45; } }"); await pg.wait_for_timeout(7000); await pg.screenshot(path=name+"2.png")
            print('  p2', await pg.evaluate("()=>{const B=window.__spr.G.boss; return B&&{st:B.st,p2:B.p2,hp:Math.round(B.hp)}}"))
        # Boss: Finsternis und Sturzflug erzwingen
        await pg.evaluate("()=>{ const B=window.__spr.G.boss; B.seq=['eclipse']; B.st='idle'; B.t=0; }"); await pg.wait_for_timeout(1800); await pg.screenshot(path="k9_boss_ecl.png")
        await pg.evaluate("()=>{ const B=window.__spr.G.boss; window.__spr.G.dark=0; B.seq=['dive']; B.st='idle'; B.t=0; }"); await pg.wait_for_timeout(800); await pg.screenshot(path="k9_boss_dive.png")
        print("ERR", errs[:6]); await b.close()
asyncio.run(main())
