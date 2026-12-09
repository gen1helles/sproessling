# Geheimräume (v1.9): rissige Wand, Treffer öffnen, Gang nach dem Kampf, Schatz/Rätsel, Rückkehr zum nächsten Raum. Aufruf: python3 dev/tests/secret_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'secret'
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev8'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.newRun(2); }"); await pg.wait_for_timeout(900)
        await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{ window.__god=setInterval(()=>{ window.__spr.P.inv=5; },50); }")
        sec=None
        for room in range(3,12):
            await pg.evaluate("(i)=>{ Math.__r=Math.__r||Math.random; Math.random=()=>0.04; window.__spr.loadRoom(i); Math.random=Math.__r; }",room); await pg.wait_for_timeout(900)
            sec=await pg.evaluate("()=>window.__spr.G.sec")
            if sec: break
        print("Rissige Wand:",sec); ok&=bool(sec)
        await pg.screenshot(path=PRE+"_crack.png")
        r=await pg.evaluate("()=>{ const s=window.__spr, G=s.G, q=G.sec; for(let k=0;k<6;k++) s.secHit(q.c*40+20,q.r*40+20); return {open:q.open} }"); print("Offen:",r); ok&=r['open']
        for q in range(30):
            await pg.evaluate("()=>{ const s=window.__spr; s.G.waves=0; for(const e of s.G.en) s.kill(e); }"); await pg.wait_for_timeout(200)
            st=await pg.evaluate("window.__spr.state")
            if st=='pick': await pg.evaluate("document.querySelector('#cards .card').click()"); await pg.wait_for_timeout(700)
            if await pg.evaluate("window.__spr.G.phase")=='door': break
        await pg.screenshot(path=PRE+"_open.png")
        room0=await pg.evaluate("window.__spr.G.room")
        await pg.evaluate("()=>{ const s=window.__spr, q=s.G.sec; s.P.x=q.c*40+20; s.P.y=q.r*40+20; }"); await pg.wait_for_timeout(1200)
        r=await pg.evaluate("()=>({rn:window.__spr.G.room, pz:!!window.__spr.G.pz3, ch:!!window.__spr.G.sch, ph:window.__spr.G.phase})"); print("Geheimraum:",r); ok&= r['rn']==room0 and (r['pz'] or r['ch']) and r['ph']=='door'
        await pg.wait_for_timeout(1500); await pg.screenshot(path=PRE+"_room.png")
        # Rätsel lösen bzw. Truhe holen (Vorführung startet nach 2,2 s und dauert 3,3 s)
        await pg.wait_for_timeout(4800)
        await pg.evaluate("()=>{ const s=window.__spr, G=s.G; if(G.pz3){ for(const k of G.pz3.ord){ const p=G.pz3.pl[k]; s.P.x=p.x; s.P.y=p.y; window.__spr.__step&&0; } } }")
        if r['pz']:
            for k in range(3):
                await pg.evaluate("(k)=>{ const s=window.__spr, z=s.G.pz3, p=z.pl[z.ord[k]]; s.P.x=p.x; s.P.y=p.y; }",k); await pg.wait_for_timeout(250)
        await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ const s=window.__spr, c=s.G.sch; if(c){ s.P.x=c.x; s.P.y=c.y; } }"); await pg.wait_for_timeout(500)
        c=await pg.evaluate("()=>({sch:window.__spr.G.sch, n:window.__spr.G.chests.length})"); print("Truhe:",c); ok&= c['sch'] and c['sch']['open'] and (not r['pz'] or c['sch']['t']==1)
        await pg.screenshot(path=PRE+"_chest.png")
        await pg.evaluate("()=>{ const s=window.__spr; s.P.x=220; s.P.y=2; }"); await pg.wait_for_timeout(1500)
        rn=await pg.evaluate("window.__spr.G.room"); print("Weiter in Raum:",rn); ok&= rn==room0+1 or rn==room0
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
