# Spielstand übertragen (Sichern/Laden) und Test-Codes (DEVn/NORMAL).
# Zwei getrennte Browser-Kontexte stehen für zwei Browser (z. B. Edge und Chrome).
import asyncio, base64, json, urllib.parse, zlib
from playwright.async_api import async_playwright
U="http://localhost:8765/index.html?ns"
fails=[]
def ok(c,msg):
    print(('OK   ' if c else 'FEHL ')+msg)
    if not c: fails.append(msg)
async def st(pg):
    return await pg.evaluate("({gems:__spr.META.gems,dev:__spr.META.dev||0,bak:!!localStorage.getItem('spr_bak_meta'),run:!!localStorage.getItem('spr_run'),ver:document.getElementById('ver').textContent})")
async def code(pg,c):
    await pg.evaluate("(c)=>{window.prompt=()=>c; document.getElementById('bCode').click();}",c); await pg.wait_for_timeout(1600)
async def export(pg):
    await pg.evaluate("()=>{document.getElementById('bSet').click(); document.getElementById('bSaveOut').click();}")
    await pg.wait_for_function("document.getElementById('svTxt').value.startsWith('SPR')")
    c=await pg.input_value('#svTxt'); await pg.click('#svClose'); await pg.evaluate("()=>document.getElementById('bSetClose').click()"); return c
async def load(pg,c,shot=None):
    await pg.evaluate("()=>{document.getElementById('bSet').click(); document.getElementById('bSaveIn').click();}")
    await pg.fill('#svTxt',c); await pg.wait_for_timeout(100)
    if shot: await pg.screenshot(path=shot)
    await pg.click('#svGo'); await pg.click('#svGo'); await pg.wait_for_timeout(1600)
async def setgems(pg,g,run=False):
    await pg.evaluate("([g,r])=>{__spr.META.gems=g; localStorage.setItem('spr_meta',JSON.stringify(__spr.META)); if(r) localStorage.setItem('spr_run',JSON.stringify({room:3,ci:0}));}",[g,run]); await pg.reload(); await pg.wait_for_timeout(700)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); errs=[]
        pgs=[]
        for _ in range(2):
            ctx=await b.new_context(viewport={'width':390,'height':844}); pg=await ctx.new_page(); pg.on("pageerror",lambda e: errs.append(str(e)))
            await pg.goto(U); await pg.wait_for_timeout(700); pgs.append(pg)
        edge,chrome=pgs
        await setgems(edge,777,run=True); await setgems(chrome,111)
        # Codes: fester Wert, nie addieren
        await code(edge,'dev4'); s1=await st(edge); ok(s1['dev']==4 and s1['gems']==8500 and 'DEV K4' in s1['ver'],'DEV4 setzt Profil mit 8500 Kristallen %s'%s1)
        await edge.evaluate("()=>{__spr.META.gems=99999; localStorage.setItem('spr_meta',JSON.stringify(__spr.META));}")
        await code(edge,'dev4'); ok((await st(edge))['gems']==8500,'DEV4 erneut: wieder 8500, nichts addiert')
        await code(edge,'dev2'); ok((await st(edge))['gems']==5500,'DEV2: 5500')
        # Sichern im Test-Profil liefert den echten Stand
        c=await export(edge); ok(c.startswith('SPR2:'),'Export nutzt kurzes SPR2-Format')
        z=c[5:]; o=json.loads(zlib.decompress(base64.urlsafe_b64decode(z+'='*(-len(z)%4)),-15).decode())
        oldlen=await edge.evaluate("()=>('SPR1:'+btoa(unescape(encodeURIComponent(JSON.stringify(realSave()))))).length")
        ok(o==json.loads(await edge.evaluate("()=>JSON.stringify(realSave())")),'SPR2 entpackt = exakt realSave()'); print('LAENGE alt',oldlen,'neu',len(c))
        ok(json.loads(o['spr_meta']).get('gems')==777 and not any(k.startswith('spr_bak_') for k in o),'Sichern im Test-Profil exportiert echten Stand (777)')
        # Laden in anderem Browser (der selbst im Test-Profil ist)
        await code(chrome,'dev4'); await load(chrome,'  '+c[:40]+'\n'+c[40:]+'  ','save_load.png')
        s2=await st(chrome); ok(s2['gems']==777 and s2['dev']==0 and not s2['bak'] and s2['run'],'Laden übernimmt echten Stand inkl. Run (Zeilenumbruch toleriert) %s'%s2)
        await chrome.screenshot(path='save_loaded.png')
        # Alter Code (vor dem Fix) aus einem Test-Profil: enthält spr_bak_* -> echter Stand wird geladen
        m=json.loads(await chrome.evaluate("localStorage.getItem('spr_meta')")); real=dict(m,gems=4242); dev=dict(m,gems=8500,dev=4)
        legacy={'spr_meta':json.dumps(dev),'spr_best':'{}','spr_bak_meta':json.dumps(real),'spr_bak_best':'{}'}
        lc='SPR1:'+base64.b64encode(json.dumps(legacy).encode()).decode()
        await load(chrome,lc); s3=await st(chrome); ok(s3['gems']==4242 and s3['dev']==0,'Alter Code aus Test-Profil lädt den echten Stand %s'%s3)
        # Ungültiger Code: Knopf bleibt aus
        await chrome.evaluate("()=>{document.getElementById('bSet').click(); document.getElementById('bSaveIn').click();}")
        await chrome.fill('#svTxt','SPR1:kaputt'); ok(await chrome.is_disabled('#svGo'),'Ungültiger Code: Übernehmen gesperrt'); await chrome.click('#svClose')
        # NORMAL stellt exakt den vorherigen Stand her (inkl. Run)
        await code(edge,'normal'); s4=await st(edge); ok(s4['gems']==777 and s4['dev']==0 and not s4['bak'] and s4['run'],'NORMAL: zurück auf 777, Run wieder da %s'%s4)
        await code(edge,'normal'); ok((await st(edge))['gems']==777,'NORMAL ohne Test-Profil ändert nichts')
        # Frischer Browser: DEV -> NORMAL -> wieder frisch
        ctx=await b.new_context(); f=await ctx.new_page(); await f.goto(U); await f.wait_for_timeout(700)
        g0=(await st(f))['gems']; await code(f,'dev3'); await code(f,'normal'); ok((await st(f))['gems']==g0 and not (await st(f))['dev'],'Frischer Browser: DEV3 -> NORMAL -> wieder frisch')
        # Sichern ohne Test-Profil
        await edge.evaluate("()=>{document.getElementById('bSet').click(); document.getElementById('bSaveOut').click();}"); await edge.wait_for_timeout(200); await edge.screenshot(path='save_out.png')
        ok(not errs,'keine JS-Fehler %s'%errs[:3]); await b.close()
    print('FERTIG' if not fails else 'FEHLER: %d'%len(fails))
asyncio.run(main())
