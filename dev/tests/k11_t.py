# Kapitel 11 (Erzklüfte, 25 Räume): Loren, Sprengfässer, Sprengmeister, Stollenwühler, Erzriese, Mahlgor. Screenshots im aktuellen Ordner.
# Aufruf: python3 dev/tests/k11_t.py
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e))); pg.on("console", lambda m: errs.append(m.text) if m.type=='error' else None)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev11'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.wait_for_timeout(2800); await pg.screenshot(path="k11_info.png")
        await pg.evaluate("()=>{ const s=window.__spr; s.META.seen.k11=1; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); }"); await pg.wait_for_timeout(500); await pg.screenshot(path="k11_insel.png")
        await pg.evaluate("window.__spr.newRun(10)"); await pg.wait_for_timeout(900); await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        n=await pg.evaluate("window.__spr.CHAPTERS[10].rooms.length"); assert n==25, n
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); }")
        st="()=>{const G=window.__spr.G; return {room:G.room, ph:G.phase, camp:G.camp, kegs:(G.kg||[]).length, trk:(G.trk||[]).map(t=>t.o+':'+t.st).join(','), en:G.en.filter(e=>!e.dead).map(e=>e.type+(e.st?':'+e.st:'')).join(','), boss:G.boss&&G.boss.type}}"
        for i in range(24):
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(2600 if i in (0,1,2,3,6,9) else 700)
            info=await pg.evaluate(st)
            if i in (0,3,6,9,17,23): print(i, info)
            if i==0:
                await pg.evaluate("()=>{ const t=window.__spr.G.trk[0]; t.st='warn'; t.w=.5; }"); await pg.wait_for_timeout(250); await pg.screenshot(path="k11_signal.png"); await pg.wait_for_timeout(450); await pg.screenshot(path="k11_lore.png")
            if i==1: await pg.screenshot(path="k11_faesser.png")
            if i==2:
                await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='sapper'&&!e.dead){ e.st='wind'; e.t=.6; e.da=Math.atan2(s.P.y-e.y,s.P.x-e.x); } }"); await pg.wait_for_timeout(300); await pg.screenshot(path="k11_sprengmeister.png")
            if i==3:
                await pg.evaluate("()=>{ const s=window.__spr; for(const e of s.G.en) if(e.type==='mole'&&!e.dead){ e.t=0; } }"); await pg.wait_for_timeout(1600); await pg.screenshot(path="k11_wuehler.png")
            if i==9: await pg.screenshot(path="k11_bunker.png")
            if i==17: await pg.screenshot(path="k11_gleise.png")
        await pg.evaluate("clearInterval(window.__god)")
        # Fass anschießen -> Explosion, Spielerschaden
        await pg.evaluate("window.__spr.loadRoom(1)"); await pg.wait_for_timeout(2200)
        r=await pg.evaluate("()=>{ const s=window.__spr, k=s.G.kg[0]; s.P.inv=0; s.P.shield=0; s.P.x=k.x+40; s.P.y=k.y+30; const h=s.P.hp; s.G.bl.push({x:k.x+30,y:k.y,vx:-200,vy:0,dmg:1,r:6,life:2,bn:0}); return [h,s.G.kg.length]; }"); await pg.wait_for_timeout(1300)
        h2=await pg.evaluate("[window.__spr.P.hp, window.__spr.G.kg.length]"); print('Fass', r, '->', h2); assert h2[1]<r[1] and h2[0]<r[0]
        # Lore trifft
        await pg.evaluate("()=>{ window.__spr.P.hp=window.__spr.P.maxHp; window.__spr.loadRoom(0); }"); await pg.wait_for_timeout(2300)
        r=await pg.evaluate("()=>{ const s=window.__spr, t=s.G.trk[0]; s.P.inv=0; s.P.shield=0; s.P.x=220; s.P.y=t.y; t.st='warn'; t.w=.05; return s.P.hp; }"); await pg.wait_for_timeout(900)
        h2=await pg.evaluate("window.__spr.P.hp"); print('Lore', r, '->', h2); assert h2<r
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ const s=window.__spr; s.P.inv=5; s.P.hp=s.P.maxHp; },100); }")
        for i,name in [(12,'k11_mid'),(24,'k11_boss')]:
            await pg.evaluate(f"window.__spr.loadRoom({i})"); await pg.wait_for_timeout(6500)
            print(i, await pg.evaluate(st)); await pg.screenshot(path=name+"1.png")
            await pg.evaluate("()=>{ const B=window.__spr.G.boss; if(B){ B.hp=B.maxHp*.45; } }"); await pg.wait_for_timeout(6000); await pg.screenshot(path=name+"2.png")
            print('  p2', await pg.evaluate("()=>{const B=window.__spr.G.boss; return B&&{st:B.st,p2:B.p2,hp:Math.round(B.hp)}}"))
            if i==12:
                await pg.evaluate("()=>{ const B=window.__spr.G.boss; B.seq=['boulder']; B.st='idle'; B.t=0; }"); await pg.wait_for_timeout(500); await pg.screenshot(path="k11_mid_fels.png")
                await pg.evaluate("()=>{ const B=window.__spr.G.boss; window.__spr.G.mk=[]; B.seq=['stomp']; B.st='idle'; B.t=0; }"); await pg.wait_for_timeout(1000); await pg.screenshot(path="k11_mid_stampf.png")
        for q,w,nm in [('burrow',1900,'graben'),('spit',600,'spucken'),('quake',500,'beben'),('carts',700,'loren')]:
            await pg.evaluate(f"()=>{{ const s=window.__spr, B=s.G.boss; s.G.bl=[]; B.seq=['{q}']; B.st='idle'; B.air=false; B.t=0; }}"); await pg.wait_for_timeout(w); await pg.screenshot(path="k11_boss_"+nm+".png"); print(q, await pg.evaluate(st)); await pg.wait_for_timeout(1500)
        await pg.evaluate("()=>{ const s=window.__spr; s.G.waves=0; for(const e of s.G.en.slice()) if(!e.dead){ e.air=false; s.kill(e);} }"); await pg.wait_for_timeout(3000)
        print('Ende', await pg.evaluate(st), await pg.evaluate("window.__spr.state"))
        print("ERR", errs[:6]); await b.close()
asyncio.run(main())
