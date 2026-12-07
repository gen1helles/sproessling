import asyncio, sys
from playwright.async_api import async_playwright
MODE=sys.argv[1]; ROUNDS=int(sys.argv[2]) if len(sys.argv)>2 else 12
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{window.prompt=()=>'dev6'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await pg.evaluate("document.getElementById('t_modes').click()"); await pg.wait_for_timeout(500)
        await pg.screenshot(path=f"m_tab.png")
        await pg.evaluate(f"()=>{{ [...document.querySelectorAll('#modeList .btn')][{ {'week':0,'arena':3,'rush':4}[MODE] }].click() }}"); await pg.wait_for_timeout(900)
        await pg.screenshot(path=f"m_{MODE}_pick.png")
        log=[]
        for r in range(ROUNDS):
            for k in range(80):
                st=await pg.evaluate("()=>{const G=window.__spr.G,P=window.__spr.P;P.hp=P.maxHp;P.inv=.5;for(const e of G.en) if(e.spawnT<=0&&G.pt>1.5) e.hp=Math.min(e.hp,1); if(G.en.length&&G.pt>3){ const e=G.en[0]; P.x=e.x+(e.x<220?50:-50); P.y=e.y+10; } return [window.__spr.state,G.phase,G.room,G.en.length,G.en.map(e=>e.type).join(','),document.getElementById('room').textContent,(G.banner||{}).sub||'']}")
                if st[0]=='pick':
                    await pg.evaluate("document.querySelector('.card').click()"); await pg.wait_for_timeout(450); continue
                if st[0]=='end': break
                if k==6: log.append((st[2],st[5],st[4][:60],st[6]))
                if k==6 and r in (1,4,9): await pg.screenshot(path=f"m_{MODE}_r{r}.png")
                if st[1]=='door':
                    await pg.evaluate("()=>{const P=window.__spr.P;P.x=220;P.y=30}"); await pg.keyboard.down("w"); await pg.wait_for_timeout(450); await pg.keyboard.up("w"); await pg.wait_for_timeout(500); break
                await pg.wait_for_timeout(250)
            if (await pg.evaluate("window.__spr.state"))=='end': break
        for l in log: print(l)
        if (await pg.evaluate("window.__spr.state"))!='end':
            await pg.evaluate("()=>{const P=window.__spr.P;P.inv=0;P.hp=1;P.shield=0;}")
            for k in range(30):
                if (await pg.evaluate("window.__spr.state"))=='end': break
                await pg.evaluate("()=>{const P=window.__spr.P,G=window.__spr.G;P.inv=0;P.hp=1;P.shield=0;for(const e of G.en){e.x=P.x+4;e.y=P.y}}"); await pg.wait_for_timeout(400)
        await pg.wait_for_timeout(2500); await pg.screenshot(path=f"m_{MODE}_end.png")
        print(await pg.evaluate("[document.getElementById('endT').textContent,document.getElementById('endS').textContent,JSON.stringify(window.__spr.META.mb),window.__spr.META.chests.length]"))
        print(errs[:5]); await b.close()
asyncio.run(main())
