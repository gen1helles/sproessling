# Kapitel 12 (Dornenreich, Flucht): Kamera, Dornenwand, Dornentore, Würgeranke, Dornenhetzer, Dornhirsch, Ysolde. Screenshots im aktuellen Ordner.
# Aufruf: python3 dev/tests/k12_t.py
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev12'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.wait_for_timeout(2800); await pg.screenshot(path="k12_info.png")
        await pg.evaluate("()=>{ const s=window.__spr; s.META.seen.k12=1; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); }"); await pg.wait_for_timeout(500); await pg.screenshot(path="k12_insel.png")
        await pg.evaluate("window.__spr.newRun(11)"); await pg.wait_for_timeout(900); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        n=await pg.evaluate("window.__spr.CHAPTERS[11].rooms.length"); assert n==16, n
        st="()=>{const G=window.__spr.G, P=window.__spr.P; return {room:G.room, ph:G.phase, flee:G.flee, rows:Math.round(window.__spr.G.fw?1:0), wall:G.fw&&Math.round(G.fw.y), py:Math.round(P.y), cam:G.cam&&Math.round(G.cam.y), gates:(G.gts||[]).map(g=>g.open?1:0).join(''), en:G.en.filter(e=>!e.dead).length, sl:G.en.filter(e=>!e.dead&&e.sleep).length, lk:G.en.filter(e=>!e.dead&&e.lk).length, boss:G.boss&&G.boss.type}}"
        # Raum 1 ohne Gott-Modus: Wand rückt nach und trifft
        await pg.wait_for_timeout(5000); print('R1 nach 5s', await pg.evaluate(st)); await pg.screenshot(path="k12_raum1.png")
        await pg.evaluate("()=>{ const s=window.__spr; s.P.inv=0; s.P.shield=0; s.G.fw.y=s.P.y-4; }"); await pg.wait_for_timeout(700)
        print('Wand-Treffer', await pg.evaluate("[window.__spr.P.hp,window.__spr.P.maxHp]"))
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); }")
        # Gegner der unteren Sektion töten -> Tor offen
        await pg.evaluate("()=>{ const s=window.__spr, g=s.G.gts[s.G.gts.length-1]; for(const e of s.G.en.slice()) if(!e.dead&&e.y>g.y+40){ e.sleep=false; s.kill(e);} }"); await pg.wait_for_timeout(900)
        print('nach Kills', await pg.evaluate(st))
        await pg.evaluate("()=>{ const s=window.__spr, g=s.G.gts[0]; s.P.x=220; s.P.y=g.y+120; }"); await pg.wait_for_timeout(1500); await pg.screenshot(path="k12_tor.png")
        print('oben', await pg.evaluate(st))
        for i in range(15):
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(2600 if i in (2,3,5,9,14) else 700)
            info=await pg.evaluate(st)
            print(i, info)
            if i==2:
                await pg.evaluate("()=>{ const s=window.__spr; const v=s.G.en.find(e=>e.type==='vine'); if(v){ v.sleep=false; v.lk=false; s.P.x=v.x+60; s.P.y=v.y+90; v.st='wind'; v.t=.6; v.da=Math.atan2(s.P.y-v.y,s.P.x-v.x);} }"); await pg.wait_for_timeout(350); await pg.screenshot(path="k12_ranke.png")
            if i==3:
                await pg.evaluate("()=>{ const s=window.__spr; s.G.fw.y=s.P.y+70; s.G.fw.t=5; s.G.fh=0; }"); await pg.wait_for_timeout(1800); await pg.screenshot(path="k12_wand.png")
                print('  Hetzer', await pg.evaluate("window.__spr.G.en.filter(e=>e.wallH).map(e=>e.st)"))
            if i==5:
                await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='hound'&&!e.dead){ e.sleep=false; e.lk=false; e.x=s.P.x+90; e.y=s.P.y-120; e.st='crouch'; e.t=.5; e.da=Math.atan2(s.P.y-e.y,s.P.x-e.x); break; } }"); await pg.wait_for_timeout(250); await pg.screenshot(path="k12_hetzer.png")
            if i==14:
                await pg.evaluate("()=>{ const s=window.__spr; s.P.y=s.RH?0:0; }"); await pg.screenshot(path="k12_lang.png")
        for i,name in [(7,'k12_mid'),(15,'k12_boss')]:
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(6500)
            print(i, await pg.evaluate(st)); await pg.screenshot(path=name+"1.png")
            await pg.evaluate("()=>{ const B=window.__spr.G.boss; if(B){ B.hp=B.maxHp*.45; } }"); await pg.wait_for_timeout(6000); await pg.screenshot(path=name+"2.png")
            print('  p2', await pg.evaluate("()=>{const B=window.__spr.G.boss; return B&&{st:B.st,p2:B.p2,hp:Math.round(B.hp)}}"), await pg.evaluate(st))
            if i==7:
                await pg.evaluate("()=>{ const B=window.__spr.G.boss; B.seq=['charge']; B.st='idle'; B.t=0; }"); await pg.wait_for_timeout(500); await pg.screenshot(path="k12_mid_sturm.png")
                await pg.evaluate("()=>{ const B=window.__spr.G.boss; window.__spr.G.mk=[]; B.seq=['thorns']; B.st='idle'; B.t=0; }"); await pg.wait_for_timeout(600); await pg.screenshot(path="k12_mid_dornen.png")
        for q,w,nm in [('roses',900,'rosen'),('vines',500,'ranken'),('cage',700,'kaefig'),('storm',1200,'sturm')]:
            await pg.evaluate(f"()=>{{ const s=window.__spr, B=s.G.boss; s.G.bl=[]; s.G.mk=[]; B.seq=['{q}']; B.st='idle'; B.t=0; }}"); await pg.wait_for_timeout(w); await pg.screenshot(path="k12_boss_"+nm+".png"); await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{ const s=window.__spr; s.G.waves=0; for(const e of s.G.en.slice()) if(!e.dead) s.kill(e); }"); await pg.wait_for_timeout(3000)
        print('Ende', await pg.evaluate(st), await pg.evaluate("window.__spr.state"))
        print("ERR", errs[:6]); await b.close()
asyncio.run(main())
