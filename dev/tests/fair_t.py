# v1.7.5: Faire Herausforderung (Code F+5): gleiche Werte, Waffe, Held, Skill-Angebote unabhängig vom eigenen Profil. Screenshots fair_*.png
import asyncio
from playwright.async_api import async_playwright
JS="""(code)=>{ const s=window.__spr; window.prompt=()=>code; s.toMenu(); document.getElementById('t_modes').click(); [...document.querySelectorAll('.chbtns .btn')][2].click();
  const G=s.G, P=s.P; const o=s.rollPick? null:null;
  return {fair:!!G.fair, chal:G.chal, wid:G.wid, wpn:G.wpn, char:G.char, pet:G.pet?G.pet.id:null, hp:P.maxHp, rr:G.rerolls, wr:G.wr, S:JSON.stringify(s.S)} }"""
PICK="""()=>{ const s=window.__spr; s.G.pickN=0; return s.rollPick(true).map(o=>(o.s||o).id||o.id); }"""
async def run(pg,dev,code):
    await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
    await pg.evaluate(f"()=>{{window.prompt=()=>'{dev}'; document.getElementById('bCode').click();}}"); await pg.wait_for_timeout(1800)
    r=await pg.evaluate(JS,code); await pg.wait_for_timeout(800)
    r['offer']=await pg.evaluate(PICK)
    return r
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        a=await run(pg,'dev3','FABCDE'); c=await run(pg,'dev9','FABCDE')
        for k in ['fair','wid','wpn','char','pet','hp','rr','wr','S','offer']: assert a[k]==c[k], (k,a[k],c[k])
        assert a['fair'] and a['pet'] is None and a['wpn']=='bow' and a['char']=='sprout', a
        n1=await run(pg,'dev3','ABCDE'); n2=await run(pg,'dev9','ABCDE')
        assert not n1['fair'] and n1['hp']!=n2['hp'], (n1['hp'],n2['hp'])
        # Proben-Seite + Pop-up
        await pg.evaluate("()=>{ const s=window.__spr; for(const k of ['cu1','rest','hard','fgift','rf','glut','risk','rival','garden','duel','cgift','med','chal']) s.META.seen[k]=1; s.META.seen.chalfair=0; s.toMenu(); document.getElementById('t_modes').click(); }"); await pg.wait_for_timeout(1800)
        pop=await pg.evaluate("!document.getElementById('sNews').hidden && document.getElementById('sNews').textContent.includes('Faire')")
        await pg.screenshot(path="fair_pop.png"); assert pop
        await pg.evaluate("()=>{ const b=document.getElementById('bNwOk'); if(b) b.click(); }"); await pg.wait_for_timeout(500)
        await pg.screenshot(path="fair_modes.png")
        print("OK", a['hp'], n1['hp'], n2['hp'], a['offer'], errs[:3]); await b.close()
asyncio.run(main())
