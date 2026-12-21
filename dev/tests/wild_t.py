# Wildnis-Prototyp (v1.17.6): kompletter Ausflug im Schnelldurchlauf (Gebiet → 3 Gruft-Räume → Boss → Übersicht).
# Prüft: Freischalten, Lager/Elite/Geheimnis/Quelle, Beute aufsammeln, Gruft-Eingang, Fähigkeitenwahl, Boss, Ergebnis, keine JS-Fehler.
import asyncio
from playwright.async_api import async_playwright
U="http://localhost:8765/index.html?ns"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":412,"height":860})
        errs=[]; pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto(U); await pg.wait_for_timeout(700)
        await pg.evaluate("()=>{ const {M,b}=devProfile(12); localStorage.setItem('spr_meta',JSON.stringify(M)); localStorage.setItem('spr_best',JSON.stringify(b)); }")
        await pg.goto(U); await pg.wait_for_timeout(800)
        await pg.evaluate("()=>wildUnlock()"); assert await pg.evaluate("()=>wildOn()")
        await pg.evaluate("()=>{ wildOpen(false); newRun(0,'wild'); P.inv=1e9; }"); await pg.wait_for_timeout(800)
        r=await pg.evaluate("()=>({st:state,room:G.room,camps:G.wild.camps.length,en:G.en.length,sleep:G.en.every(e=>e.sleep)})"); print('Gebiet',r); assert r['camps']==4 and r['en']>20 and r['sleep']
        await pg.evaluate("()=>{ for(const e of G.en.slice()) if(!e.dead) kill(e); }"); await pg.wait_for_timeout(400)
        assert await pg.evaluate("()=>G.wild.camps.every(c=>c.st===2)"), 'Lager nicht geräumt'
        await pg.evaluate("()=>{ const s=G.wild.secret; P.x=s.x; P.y=s.y+30; }"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{ const s=G.wild.spring; P.hp=1; P.x=s.x; P.y=s.y; }"); await pg.wait_for_timeout(300)
        r=await pg.evaluate("async()=>{ for(const d of G.wild.drops.slice()){ P.x=d.x; P.y=d.y; await new Promise(r=>setTimeout(r,250)); } return {sec:G.wild.secret.open,spring:G.wild.spring.used,got:G.wild.got.length,left:G.wild.drops.length}; }"); print('Beute',r)
        assert r['sec'] and r['spring'] and r['got']>=4 and r['left']==0
        await pg.evaluate("()=>{ P.x=G.wild.gate.x; P.y=T*.6; }"); await pg.wait_for_timeout(1800)
        for room in range(1,5):
            for k in range(30):
                st=await pg.evaluate("()=>state"); ph=await pg.evaluate("()=>G.phase")
                if st=='pick': await pg.evaluate("()=>document.querySelector('#cards > *').click()"); await pg.wait_for_timeout(600)
                elif ph=='fight': break
                else: await pg.wait_for_timeout(300)
            await pg.wait_for_timeout(600)
            r=await pg.evaluate("()=>({room:G.room,ph:G.phase,en:G.en.length,boss:!!(G.boss&&G.boss.boss),bhp:G.boss?Math.round(G.boss.maxHp):0,sk:Object.keys(S).filter(k=>S[k]>0).length})"); print('Raum',r)
            assert r['room']==room and r['en']>0
            if room==4: assert r['boss']; break
            await pg.evaluate("()=>{ G.waves=0; for(const e of G.en.slice()) if(!e.dead) kill(e); }")
            for k in range(30):
                st=await pg.evaluate("()=>state"); ph=await pg.evaluate("()=>G.phase")
                if st=='pick': await pg.evaluate("()=>document.querySelector('#cards > *').click()"); await pg.wait_for_timeout(600)
                elif ph=='door': break
                else: await pg.wait_for_timeout(300)
            await pg.evaluate("()=>{ P.x=RW/2; P.y=T*1.2; }"); await pg.wait_for_timeout(150); await pg.evaluate("()=>{ P.y=2; }"); await pg.wait_for_timeout(1200)
        await pg.evaluate("()=>{ G.boss.spawnT=0; kill(G.boss); }"); await pg.wait_for_timeout(5500)
        r=await pg.evaluate("()=>({st:state,vis:!document.getElementById('sWild').hidden,res:!document.getElementById('wRes').hidden,maxT:wildSave().maxT,bag:wildSave().bag.length,meta:!!localStorage.getItem('spr_meta')})"); print('Ende',r)
        assert r['st']=='end' and r['vis'] and r['res'] and r['maxT']==2
        await pg.evaluate("()=>{ const s=wildSave(); wSel=s.bag[0].id; wRender(); document.querySelector('#wDet .row button').click(); }"); await pg.wait_for_timeout(200)
        assert await pg.evaluate("()=>{ const s=wildSave(); return !!(s.eq.w||s.eq.a||s.eq.r); }"), 'Anlegen ging nicht'
        await pg.evaluate("()=>document.getElementById('wBack').click()"); await pg.wait_for_timeout(300)
        print('Fehler:',errs); assert not errs; print('OK'); await b.close()
asyncio.run(main())
