# Sichtbare Ausrüstung am Sprössling (Umhang, Maske, Talisman): rendert 5 Kombinationen nach look0-4.png
import asyncio, json, base64
from playwright.async_api import async_playwright
COMBOS=[[None,None,None],['ranger','fox','acorn'],['shadow','horn','frost'],['rune','visor','ember'],['bramble','bone','feather']]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844})
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        for i,cmb in enumerate(COMBOS):
            d=await pg.evaluate(f"""()=>{{ const s=window.__spr, M=s.META; M.eq={{}}; let id=900+{i}*10;
              for(const k of {json.dumps(cmb)}){{ if(!k) continue; const it={{id:++id,k,r:2,l:1,m:1,sub:[]}}; M.items.push(it); M.eq[s.ITEMS[k].slot]=it.id; }}
              return s.heroCanvas(220,220,4).toDataURL(); }}""")
            open(f"look{i}.png","wb").write(base64.b64decode(d.split(',')[1]))
        print(errs[:3]); await b.close()
asyncio.run(main())
