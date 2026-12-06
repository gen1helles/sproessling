import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev3'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1600)
        for hero in ['golem','wanderer','sprout']:
            await pg.evaluate(f"()=>{{const M=window.__spr.META; if(!M.chars.includes('{hero}')) M.chars.push('{hero}'); M.char='{hero}';}}")
            await pg.evaluate("window.__spr.newRun(2)"); await pg.wait_for_timeout(500)
            await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(800)
            seen=set()
            for i in range(40):
                r=await pg.evaluate("()=>{window.__spr.openPick(false); return [...document.querySelectorAll('.card b')].map(x=>x.textContent)}")
                for x in r: seen.add(x)
            await pg.evaluate("()=>{const S=window.__spr.S; for(const k of ['h_roots','h_germ','h_shade','h_veil','h_granite','h_quake']) S[k]=1; document.querySelector('.card').click()}"); await pg.wait_for_timeout(4000)
            print(hero, sorted(x for x in seen if x in ['Tiefe Wurzeln','Keimkraft','Schattenklinge','Nebelschleier','Granithaut','Bruchbeben']))
        print(errs[:3]); await b.close()
asyncio.run(main())
