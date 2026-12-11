# Rangliste mit Freunden + Glut v1.14. Aufruf: python3 dev/tests/rang_t.py [präfix]
import asyncio, sys
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'rang'
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev12'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("()=>{ const s=window.__spr; s.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); s.META.pname='Lukas'; window.prompt=()=>''; s.lobbyTab('home'); }"); await pg.wait_for_timeout(300)
        # 1 Code: Rundreise + eigener Code abgelehnt + Prüfsumme
        r=await pg.evaluate("""()=>{ const c=rkEncode(), d=rkDecode(c).d, bad=rkDecode(c.slice(0,-6)+'x'+c.slice(-5)); return {len:c.length, n:d.n, ch:d.c.length, own:rkImport(c), bad:bad.err||'', none:rkDecode('hallo').err}; }""")
        print("Code:",r); ok&= r['n']=='Lukas' and r['own']=='Das ist dein eigener Code.' and r['bad']!='' and r['len']<900
        # 2 Freund einfügen: schneller in K9 → Überholt-Meldung
        r=await pg.evaluate("""()=>{ const s=window.__spr, me=rkMeData(); const d=JSON.parse(JSON.stringify(me)); d.i='max123'; d.n='Max'; d.t=Date.now()-864e5;
            d.c=d.c.map(c=>c?[Math.max(10,c[0]-300),c[1]+4,3,c[3]]:0); const j=JSON.stringify(d), b=btoa(unescape(encodeURIComponent(j))).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'');
            const code='SPRR1.'+b+'.'+rkHash(b); const e=rkImport('Text davor '+code+' danach'); return {e, fr:Object.keys(s.META.fr).length, news:document.getElementById('nwT').textContent}; }""")
        print("Import:",r); ok&= r['e'] is None and r['fr']==1 and 'überholt' in r['news']
        await pg.evaluate("()=>{ window.__spr.clearNews(); setInterval(()=>{document.getElementById('sNews').hidden=true},30); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); for(let k=0;k<20&&document.getElementById('chT').textContent!=='Kapitel 9';k++) document.getElementById('chPrev').click(); }"); await pg.wait_for_timeout(500)
        r=await pg.evaluate("[...document.querySelectorAll('#rankL .rk')].map(x=>x.textContent)"); print("Leiste:",r); ok&= len(r)==2 and r[0].startswith('1Max')
        await pg.evaluate("()=>{ window.__spr.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); }")
        await pg.screenshot(path=PRE+"_kapitel.png")
        await pg.evaluate("()=>document.getElementById('rankL').click()"); await pg.wait_for_timeout(700); await pg.screenshot(path=PRE+"_kapitel_modal.png")
        await pg.evaluate("()=>openRankHub('crown')"); await pg.wait_for_timeout(600)
        r=await pg.evaluate("[...document.querySelectorAll('#rkList .rkr .v')].map(x=>x.textContent)"); print("Kronen:",r); ok&= len(r)==2
        await pg.screenshot(path=PRE+"_kronen.png")
        await pg.evaluate("()=>openRankHub('prof')"); await pg.wait_for_timeout(500); await pg.screenshot(path=PRE+"_profil.png")
        r=await pg.evaluate("document.querySelectorAll('.rkprof tr').length"); print("Profil-Zeilen:",r); ok&= r==6
        await pg.evaluate("()=>{ document.getElementById('sRank').hidden=true; window.__spr.lobbyTab('modes'); }"); await pg.wait_for_timeout(500)
        r=await pg.evaluate("document.getElementById('rkHub').innerText"); print("Hub:",r.replace('\n',' / ')); ok&= 'Code teilen' in r
        await pg.evaluate("()=>document.getElementById('rkHub').scrollIntoView()"); await pg.wait_for_timeout(300); await pg.screenshot(path=PRE+"_proben.png")
        # 3 Glut-Oberfläche: Ränge durchschalten, Maximum
        await pg.evaluate("()=>{ window.__spr.lobbyTab('home'); window.__spr.META.glut={}; openGlut(); }"); await pg.wait_for_timeout(300)
        for i in range(3): await pg.evaluate("()=>document.querySelectorAll('#glList .glr')[1].click()")
        r=await pg.evaluate("[document.getElementById('glSum').textContent, document.querySelectorAll('#glList .glr')[1].innerText]"); print("Glut Rang 3:",r); ok&= r[0].startswith('Glut 3 ') and '100 %' in r[1]
        await pg.screenshot(path=PRE+"_glut.png")
        await pg.evaluate("()=>document.querySelectorAll('#glList .glr')[1].click()")
        r=await pg.evaluate("document.getElementById('glSum').textContent"); print("Glut zurück:",r); ok&= r.startswith('Glut 0')
        r=await pg.evaluate("()=>{ const L=[]; for(const b of document.querySelectorAll('#glList .glr')){ for(let i=0;i<3;i++){ b.click(); } } return document.getElementById('glSum').textContent; }")
        # nach Klicks werden Buttons neu gebaut → per META setzen
        r=await pg.evaluate("()=>{ const s=window.__spr, ci=8; s.META.glut[ci]=['fast','fast','fast','tough','tough','tough','sharp','sharp','sharp','crowd','crowd','heart','few','rage','rage','elite','clock','clock','rust','rust','rust','grave','traps']; return s.gl.glutPts(s.META.glut[ci])+'/'+s.gl.MAX+' gem '+s.gl.glutGem(31).toFixed(2); }")
        print("Max:",r); ok&= r.startswith('31/31')
        await pg.evaluate("()=>{ document.getElementById('sGlut').hidden=true; }")
        # 4 Effekte im Run: Rost, Harte Haut, Raserei, Sanduhr
        r=await pg.evaluate("""()=>{ const s=window.__spr; s.META.glut[8]=[]; s.newRun(8); const a0=s.MS.atk, h0=s.MS.hp; s.toMenu&&0;
            s.META.glut[8]=['rust','rust','rust','tough','tough','tough','rage','clock','clock']; s.newRun(8); const a1=s.MS.atk;
            const e=s.mkEnemy('blob',100,100), e2=s.mkEnemy(s.CHAPTERS[8].mid||'blob',100,100); return {a0,a1,rust:s.gl.glutLv('rust'),hp:e.hp/(e.maxHp/1)*1, eh:e.hp, mid:!!e2.rage, lim:s.gl.clockLim()}; }""")
        print("Effekte:",r); ok&= r['a1']<r['a0'] and r['rust']==3 and r['lim']>0
        r=await pg.evaluate("""()=>{ const s=window.__spr; s.META.glut[8]=[]; s.newRun(8); const e=s.mkEnemy('blob',100,100).hp; s.META.glut[8]=['tough','tough','tough']; s.newRun(8); const e3=s.mkEnemy('blob',100,100).hp; return e3/e/s.gl.lift().hp; }""")
        print("Harte Haut III Faktor:",round(r,2)); ok&= abs(r-2)<.05
        # 5 Flammenrahmen
        r=await pg.evaluate("()=>{ const g=window.__spr.gl; return [g.glutTier(9),g.glutTier(10),g.glutTier(20),g.glutTier(31)]; }"); print("Flammen-Stufen:",r); ok&= r==[0,1,2,3]
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
