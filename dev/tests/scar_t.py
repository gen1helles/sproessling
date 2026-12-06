import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":780},device_scale_factor=2)
        errs=[]; pg.on("pageerror",lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        await pg.evaluate("()=>window.__spr.newRun(1)"); await pg.wait_for_timeout(300)
        for i in range(6):
            if await pg.evaluate("()=>window.__spr.state")!='pick': break
            await pg.evaluate("()=>{const c=document.querySelector('#cards > *'); c&&c.click()}"); await pg.wait_for_timeout(700)
        # Raum leeren, Skarabäus spawnen, Spieler unverwundbar
        await pg.evaluate("""()=>{const S=window.__spr,G=S.G; G.en=[]; const e=S.mkEnemy('scarab',200,150,0); e.spawnT=0; e.hp=e.maxHp=1e7; G.en.push(e); S.P.hp=1e9; S.P.maxHp=1e9; window.__sc=e; window.__st={};
          setInterval(()=>{window.__st[e.st]=(window.__st[e.st]||0)+1},100);}""")
        # Spieler hinter einem Pfeiler halten: Position eines Hindernisses suchen
        await pg.wait_for_timeout(12000)
        print(await pg.evaluate("()=>JSON.stringify(window.__st)"))
        await pg.screenshot(path="scar.png")
        # Herzen: 2000 Kills bei 50 % Leben simulieren
        r=await pg.evaluate("""()=>{const S=window.__spr,G=S.G,P=S.P; P.maxHp=200; let rooms=0,hearts=0; for(let k=0;k<400;k++){ G.hrtRoom=false; G.gm=[]; G.boss=null; for(let j=0;j<8;j++){ P.hp=100; const e=S.mkEnemy('blob',100,100,0); G.en.push(e); S.kill?S.kill(e):0; } if(G.gm.some(g=>g.h)) hearts++; rooms++; } return [rooms,hearts]; }""")
        print('hearts', r, errs); await b.close()
asyncio.run(main())
