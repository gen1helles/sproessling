import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required"]); pg=await b.new_page(viewport={"width":390,"height":780})
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        await pg.mouse.click(195,300); await pg.wait_for_timeout(500)
        await pg.evaluate("""()=>{const [ac,m]=window.__spr._ma; const an=ac.createAnalyser(); an.fftSize=2048; m.connect(an); window.__an=an; window.__pk=0; window.__rms=[]; const buf=new Float32Array(2048);
          setInterval(()=>{an.getFloatTimeDomainData(buf); let p=0,s=0; for(const v of buf){p=Math.max(p,Math.abs(v)); s+=v*v;} window.__pk=Math.max(window.__pk,p); window.__rms.push(Math.sqrt(s/buf.length));},40);}""")
        async def meas(lbl):
            await pg.evaluate("()=>{window.__pk=0; window.__rms=[]}"); await pg.wait_for_timeout(5000)
            print(lbl, await pg.evaluate("()=>window.__pk.toFixed(3)+' rms '+(window.__rms.reduce((a,b)=>a+b,0)/window.__rms.length).toFixed(3)"))
        await meas('lobby')
        for ch in [0,1,3,5]:
            await pg.evaluate('()=>{window.__spr.G.boss=null}')
            await pg.evaluate(f"()=>{{window.__spr.newRun({ch}); }}"); await pg.wait_for_timeout(300)
            for i in range(6):
                if await pg.evaluate("()=>window.__spr.state")!='pick': break
                await pg.evaluate("()=>{const c=document.querySelector('#cards > *'); c&&c.click()}"); await pg.wait_for_timeout(700)
            await pg.wait_for_timeout(1500); await meas(f'ch{ch+1}')
            await pg.evaluate(f"()=>{{const S=window.__spr; S.P.hp=1e9; S.loadRoom(S.CHAPTERS[{ch}].rooms.length-1)}}"); await pg.wait_for_timeout(3000)
            await meas(f'ch{ch+1} boss {await pg.evaluate("()=>window.__spr.mus.I")}')
            await pg.evaluate("()=>{window.__spr.G.boss=null}")
        print(errs); await b.close()
asyncio.run(main())
