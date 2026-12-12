import asyncio, json
from playwright.async_api import async_playwright
U="http://localhost:8765/index.html?ns"
F=[]
def ok(c,m):
    print(('OK   ' if c else 'FEHL ')+m); 
    if not c: F.append(m)
OPEN_OUT="()=>{document.getElementById('bSet').click(); document.getElementById('bSaveOut').click();}"
OPEN_IN="()=>{document.getElementById('bSet').click(); document.getElementById('bSaveIn').click();}"
async def cmp(pg,ref):
    now=json.loads(await pg.evaluate("()=>JSON.stringify(realSave())")); r=json.loads(ref); bad=[]
    for k in set(now)|set(r):
        if now.get(k)!=r.get(k):
            try:
                x,y=json.loads(now[k]),json.loads(r[k]); bad+=[k+'.'+q for q in set(x)|set(y) if x.get(q)!=y.get(q)]
            except Exception: bad.append(k)
    print('Abweichungen:',bad); return all(q.split('.')[-1] in ('rv','rvT') for q in bad) or not bad
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); errs=[]
        async def mk(init=None):
            c=await b.new_context(viewport={'width':390,'height':844},accept_downloads=True); pg=await c.new_page(); pg.on("pageerror",lambda e:errs.append(str(e)))
            if init: await pg.add_init_script(init)
            await pg.goto(U); await pg.wait_for_timeout(700); return pg
        a=await mk(); print(await a.evaluate("__spr.META.items.length"))
        await a.evaluate("()=>{for(let i=0;i<150;i++){const b=__spr.META.items; if(!b.length) break; const it=JSON.parse(JSON.stringify(b[i%b.length])); it.id=(it.id||0)+1000+i; b.push(it);} __spr.META.gems=12345; localStorage.setItem('spr_meta',JSON.stringify(__spr.META));}")
        await a.reload(); await a.wait_for_timeout(700)
        n=await a.evaluate("__spr.META.items.length"); print('Items',n)
        await a.evaluate(OPEN_OUT); await a.wait_for_function("document.getElementById('svTxt').value.startsWith('SPR')")
        c=await a.input_value('#svTxt'); old=await a.evaluate("()=>('SPR1:'+btoa(unescape(encodeURIComponent(JSON.stringify(realSave()))))).length")
        print('alt',old,'neu',len(c),'%.0f%%'%(100*len(c)/old)); ok(c.startswith('SPR2:'),'SPR2')
        await a.screenshot(path='out.png')
        async with a.expect_download() as d: await a.click('#svFile')
        dl=await d.value; path=await dl.path(); txt=open(path).read(); ok(txt==c,'Datei = Code (%s)'%dl.suggested_filename)
        ref=await a.evaluate("()=>JSON.stringify(realSave())")
        # Import SPR2 per Datei in frischem Browser
        f=await mk(); await f.evaluate(OPEN_IN); await f.screenshot(path='in.png')
        await f.set_input_files('#svPick',path); await f.wait_for_function("!document.getElementById('svGo').disabled",timeout=5000)
        print(await f.inner_text('#svSum')); await f.screenshot(path='in_ok.png')
        await f.click('#svGo'); await f.click('#svGo'); await f.wait_for_timeout(1800)
        ok(await cmp(f,ref),'Round-Trip per Datei: identischer Spielstand')
        # Datei mit SPR1 (alt)
        old1=await a.evaluate("()=>'SPR1:'+btoa(unescape(encodeURIComponent(JSON.stringify(realSave()))))")
        g=await mk(); await g.evaluate(OPEN_IN); await g.fill('#svTxt',old1); await g.wait_for_function("!document.getElementById('svGo').disabled")
        await g.click('#svGo'); await g.click('#svGo'); await g.wait_for_timeout(1800)
        ok(await cmp(g,ref),'Alter SPR1-Code lädt identisch')
        # Ohne CompressionStream
        h=await mk("delete window.CompressionStream;delete window.DecompressionStream;")
        await h.evaluate(OPEN_OUT); await h.wait_for_function("document.getElementById('svTxt').value.startsWith('SPR')")
        ok((await h.input_value('#svTxt')).startswith('SPR1:'),'Fallback ohne CompressionStream: SPR1')
        # SPR2 in Browser ohne Unterstützung: ungültig, kein Absturz
        await h.evaluate("()=>document.getElementById('svClose').click()"); await h.evaluate(OPEN_IN); await h.fill('#svTxt',c); await h.wait_for_timeout(500)
        print('ohne Support:',await h.inner_text('#svSum'))
        i=await mk(); await i.evaluate(OPEN_IN); await i.fill('#svTxt','SPR2:abc_-xyz'); await i.wait_for_timeout(400); ok(await i.is_disabled('#svGo'),'kaputter SPR2 gesperrt')
        await i.fill('#svTxt',c[:-6]); await i.wait_for_timeout(400); ok(await i.is_disabled('#svGo'),'abgeschnittener SPR2 gesperrt')
        ok(not errs,'keine Fehler %s'%errs[:3]); await b.close()
    print('FERTIG' if not F else 'FEHLER')
asyncio.run(main())
