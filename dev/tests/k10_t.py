# Kapitel 10 (Rabenfeste, 30 Räume): Sägeblätter, Armbrustschützen, Wasserspeier, Speerfallen, Zwischenboss, Boss. Screenshots im aktuellen Ordner.
# Aufruf: python3 dev/tests/k10_t.py
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev10'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.wait_for_timeout(2600); await pg.screenshot(path="k10_info.png")
        await pg.evaluate("()=>{ const s=window.__spr; s.META.seen.k10=1; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); }"); await pg.wait_for_timeout(500); await pg.screenshot(path="k10_insel.png")
        await pg.evaluate("window.__spr.newRun(9)"); await pg.wait_for_timeout(900); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        n=await pg.evaluate("window.__spr.CHAPTERS[9].rooms.length"); assert n==30, n
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); }")
        st="()=>{const G=window.__spr.G; return {room:G.room, ph:G.phase, camp:G.camp, saws:(G.sw||[]).length, en:G.en.filter(e=>!e.dead).map(e=>e.type+(e.st?':'+e.st:'')).join(','), boss:G.boss&&G.boss.type}}"
        # Alle Räume einmal laden (Fehlerprüfung), einige fotografieren
        for i in range(29):
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(2600 if i in (0,1,2,3,9,14,26) else 900)
            info=await pg.evaluate(st)
            if i in (0,2,9,15,26): print(i, info)
            if i==0: await pg.screenshot(path="k10_raum1.png")
            if i==2:
                await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='xbow'&&!e.dead){ e.st='draw'; e.t=.6; e.da=Math.atan2(s.P.y-e.y,s.P.x-e.x); } }"); await pg.wait_for_timeout(250); await pg.screenshot(path="k10_armbrust.png")
            if i==1:
                await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='garg'&&!e.dead){ e.t=0; } }"); await pg.wait_for_timeout(1400); await pg.screenshot(path="k10_speier.png")
            if i==3:
                await pg.evaluate("()=>{ const s=window.__spr; s.G.waves=0; }"); await pg.wait_for_timeout(1200); await pg.screenshot(path="k10_speere.png")
            if i==26: await pg.screenshot(path="k10_spaet.png")
        # Speerfallen-Schaden + Säge-Schaden ohne Gott-Modus prüfen
        await pg.evaluate("clearInterval(window.__god)")
        await pg.evaluate("window.__spr.loadRoom(0)"); await pg.wait_for_timeout(2200)
        r=await pg.evaluate("()=>{ const s=window.__spr, w=s.G.sw[0]; s.P.inv=0; s.P.shield=0; const h=s.P.hp; s.P.x=w.x; s.P.y=w.y; return h; }"); await pg.wait_for_timeout(200)
        h2=await pg.evaluate("window.__spr.P.hp"); print('Säge-Treffer', r, '->', h2); assert h2<r
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); }")
        for i,name in [(15,'k10_mid'),(29,'k10_boss')]:
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(6500)
            print(i, await pg.evaluate(st)); await pg.screenshot(path=name+"1.png")
            await pg.evaluate("()=>{ const B=window.__spr.G.boss; if(B){ B.hp=B.maxHp*.45; } }"); await pg.wait_for_timeout(6000); await pg.screenshot(path=name+"2.png")
            print('  p2', await pg.evaluate("()=>{const B=window.__spr.G.boss; return B&&{st:B.st,p2:B.p2,hp:Math.round(B.hp)}}"))
            if i==15:
                await pg.evaluate("()=>{ const B=window.__spr.G.boss; B.seq=['rain']; B.st='idle'; B.t=0; }"); await pg.wait_for_timeout(700); await pg.screenshot(path="k10_mid_regen.png")
                await pg.evaluate("()=>{ const B=window.__spr.G.boss; window.__spr.G.mk=[]; B.seq=['charge']; B.st='idle'; B.t=0; }"); await pg.wait_for_timeout(400); await pg.screenshot(path="k10_mid_sturm.png")
        await pg.evaluate("()=>{ const B=window.__spr.G.boss; B.seq=['wall']; B.st='idle'; B.t=0; }"); await pg.wait_for_timeout(2100); await pg.screenshot(path="k10_boss_wand.png")
        await pg.evaluate("()=>{ const s=window.__spr, B=s.G.boss; s.G.bl=[]; B.seq=['saws']; B.st='idle'; B.t=0; }"); await pg.wait_for_timeout(1300); await pg.screenshot(path="k10_boss_saegen.png")
        await pg.evaluate("()=>{ const B=window.__spr.G.boss; B.seq=['bolts']; B.st='idle'; B.t=0; }"); await pg.wait_for_timeout(450); await pg.screenshot(path="k10_boss_bolzen.png")
        await pg.evaluate("()=>{ const B=window.__spr.G.boss; B.seq=['blink']; B.st='idle'; B.t=0; }"); await pg.wait_for_timeout(1500); print('blink', await pg.evaluate(st))
        await pg.evaluate("()=>{ const s=window.__spr; s.G.waves=0; for(const e of s.G.en.slice()) if(!e.dead) s.kill(e); }"); await pg.wait_for_timeout(3000)
        print('Ende', await pg.evaluate(st), await pg.evaluate("window.__spr.state"))
        print("ERR", errs[:6]); await b.close()
asyncio.run(main())
