# v1.14.3: Glut-Rekord zurücksetzen (Knopf im Glut-Fenster, Wert wählbar, Bestätigung, gespeichert). Screenshot glrst.png
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev6'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ document.querySelectorAll('.modal').forEach(m=>m.hidden=true); const s=window.__spr; s.toMenu(); for(let i=0;i<20;i++) document.getElementById('chPrev').click(); const b=chBest(0); b.wins=Math.max(1,b.wins||0); b.glut=31; }"); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{ document.querySelectorAll('.modal').forEach(m=>m.hidden=true); openGlut(); }"); await pg.wait_for_timeout(300)
        n0=await pg.evaluate("document.querySelectorAll('#glRec button').length")
        await pg.evaluate("document.querySelector('#glRec .glRst').click()"); await pg.wait_for_timeout(200)
        await pg.wait_for_timeout(2500); await pg.evaluate("document.querySelector('#glList').scrollTop=999")
        lab=await pg.evaluate("document.querySelector('#glRec .glRstL').textContent")
        await pg.screenshot(path="glrst.png")
        # Abbrechen ändert nichts
        await pg.evaluate("[...document.querySelectorAll('#glRec button')].find(x=>x.textContent==='Abbrechen').click()"); await pg.wait_for_timeout(100)
        g1=await pg.evaluate("chBest(0).glut")
        await pg.evaluate("document.querySelector('#glRec .glRst').click()"); await pg.wait_for_timeout(100)
        await pg.evaluate("[...document.querySelectorAll('#glRec button')].find(x=>x.textContent==='Zurücksetzen').click()"); await pg.wait_for_timeout(200)
        g2=await pg.evaluate("[chBest(0).glut, JSON.parse(localStorage.getItem('spr_best')).glut, document.getElementById('glSum').textContent]")
        # auf 0 runter
        await pg.evaluate("document.querySelector('#glRec .glRst').click()"); 
        for _ in range(12): await pg.evaluate("[...document.querySelectorAll('#glRec button')].find(x=>x.textContent==='−').click()")
        await pg.evaluate("[...document.querySelectorAll('#glRec button')].find(x=>x.textContent==='Zurücksetzen').click()"); await pg.wait_for_timeout(200)
        g3=await pg.evaluate("[chBest(0).glut, document.querySelectorAll('#glRec button').length]")
        assert n0==1 and lab=='Rekord Glut 31 → Glut 9' and g1==31 and g2[0]==9 and g2[1]==9 and 'Rekord: Glut 9' in g2[2] and g3==[0,0] and not errs, (n0,lab,g1,g2,g3,errs)
        print("OK", lab, g2, g3); await b.close()
asyncio.run(main())
