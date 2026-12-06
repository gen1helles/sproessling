import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(viewport={"width":390,"height":844}); await ctx.grant_permissions(["clipboard-read","clipboard-write"],origin="http://localhost:8765")
        pg=await ctx.new_page(); errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{window.prompt=()=>'dev3'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1500)
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(1000)
        async def run(ch,mode=None,kill=True):
            await pg.evaluate(f"()=>window.__spr.newRun({ch}{','+repr(mode) if mode else ''})"); await pg.wait_for_timeout(300)
            for i in range(8):
                if await pg.evaluate("()=>window.__spr.state")!='pick': break
                await pg.evaluate("()=>{const c=document.querySelector('#cards > *'); c&&c.click()}"); await pg.wait_for_timeout(600)
            await pg.wait_for_timeout(1500)
            await pg.evaluate("()=>{const P=window.__spr.P; P.hp=0; P.inv=0; }"); 
            await pg.evaluate("()=>{const S=window.__spr; const e=S.G.en.find(e=>!e.dead); if(e){ S.P.x=e.x; S.P.y=e.y; } S.P.hp=1;}"); await pg.wait_for_timeout(6000)
            print('state', await pg.evaluate("()=>window.__spr.state"))
            await pg.evaluate("()=>{const b=document.getElementById('bMenu'); b&&b.click()}"); await pg.wait_for_timeout(800)
        await run(1); await run(0,'rush')
        await pg.evaluate("()=>document.getElementById('bSet').click()"); await pg.wait_for_timeout(300)
        await pg.evaluate("()=>document.getElementById('bFb').click()"); await pg.wait_for_timeout(500)
        print(await pg.evaluate("()=>navigator.clipboard.readText()"))
        await pg.evaluate("()=>document.getElementById('bFb').click()"); await pg.wait_for_timeout(500)
        print('---'); print((await pg.evaluate("()=>navigator.clipboard.readText()")).split('\n')[0])
        print(errs); await b.close()
asyncio.run(main())
