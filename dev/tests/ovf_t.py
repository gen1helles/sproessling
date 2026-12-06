import asyncio,sys
from playwright.async_api import async_playwright
JS="""()=>{const out=[];for(const el of document.querySelectorAll('*')){const cs=getComputedStyle(el);if(el.offsetParent===null&&cs.position!=='fixed')continue;
 const sy=/(auto|scroll)/.test(cs.overflowY)&&el.scrollHeight>el.clientHeight+1, sx=/(auto|scroll)/.test(cs.overflowX)&&el.scrollWidth>el.clientWidth+1;
 if(sy||sx) out.push((el.id||el.className||el.tagName)+(sy?' Y'+el.scrollHeight+'/'+el.clientHeight:'')+(sx?' X'+el.scrollWidth+'/'+el.clientWidth:''));}
 const d=document.scrollingElement; if(d.scrollHeight>innerHeight+1||d.scrollWidth>innerWidth+1) out.push('DOC '+d.scrollWidth+'x'+d.scrollHeight);
 return out.join(' | ');}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":780},device_scale_factor=2,is_mobile=True,has_touch=True)
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{const M=window.__spr.META; M.chests=[1,3,4,5,1,3]; localStorage.setItem('spr_meta',JSON.stringify(M));}"); await pg.reload(); await pg.wait_for_timeout(800)
        await pg.evaluate("document.getElementById('homeChests')&&document.getElementById('homeChests').click()"); await pg.wait_for_timeout(400)
        seen={}
        for k in range(14):
            await pg.mouse.click(195,300)
            for t in range(16):
                await pg.wait_for_timeout(100); r=await pg.evaluate(JS)
                if r: seen[r]=seen.get(r,0)+1
                if k==2 and t==6: await pg.screenshot(path="ovf.png")
            await pg.evaluate("document.getElementById('bChNext')&&!document.getElementById('bChNext').hidden&&document.getElementById('bChNext').click()")
        for r,c in seen.items(): print(c,r)
        print(errs); await b.close()
asyncio.run(main())
