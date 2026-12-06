import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); ctx=await b.new_context(); pg=await ctx.new_page()
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{window.__spr.META.gems=4321; localStorage.setItem('spr_meta',JSON.stringify(window.__spr.META));}")
        code=await pg.evaluate("()=>new Promise(r=>{window.prompt=(a,c)=>{r(c);return null}; navigator.clipboard.writeText=t=>{r(t);return Promise.resolve()}; document.getElementById('bSaveOut').click();})")
        print(code[:30], len(code))
        await pg.evaluate("()=>{localStorage.clear()}"); await pg.reload(); await pg.wait_for_timeout(600)
        print('fresh gems', await pg.evaluate("window.__spr.META.gems"))
        await pg.evaluate("(c)=>{window.prompt=()=>c; document.getElementById('bSaveIn').click();}", code); await pg.wait_for_timeout(1500)
        print('restored gems', await pg.evaluate("window.__spr.META.gems"), errs); await b.close()
asyncio.run(main())
