# v1.14.5: Hänger-Suche. Simuliert Runs mit Glut + Albtraum im Schnelldurchlauf, meldet Endlosschleifen (Stack per CDP) und explodierende Gegner-Tempos. Aufruf: python3 dev/tests/hang_t.py [kapitel-index] [runs] [devcode]
import asyncio, sys, json, random
from playwright.async_api import async_playwright
CI=int(sys.argv[1]) if len(sys.argv)>1 else 1
RUNS=int(sys.argv[2]) if len(sys.argv)>2 else 10
DEV=sys.argv[3] if len(sys.argv)>3 else 'dev12'
ALL=['fast','fast','fast','tough','tough','tough','sharp','sharp','sharp','crowd','crowd','heart','few','rage','rage','elite','clock','clock','rust','rust','rust','grave','traps']
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":1280,"height":800})
    errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
    cdp=await pg.context.new_cdp_session(pg); await cdp.send("Debugger.enable")
    stack={}; bad=[]
    def onp(ev):
      stack['f']=[(f['functionName'],f['location']['lineNumber']+1,f['location']['columnNumber'],f.get('url','')) for f in ev['callFrames']][:12]
    cdp.on("Debugger.paused", onp)
    await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(400)
    await pg.evaluate("()=>{window.prompt=()=>'%s'; document.getElementById('bCode').click();}"%DEV); await pg.wait_for_timeout(1800)
    await pg.evaluate("()=>{ document.querySelectorAll('.modal').forEach(m=>m.hidden=true); window.__spr.clearNews(); }")
    for run in range(RUNS):
      gl=random.sample(ALL, random.randint(8,23)) if run%2 else ALL[:]
      info=await pg.evaluate("""([ci,gl])=>{ const s=window.__spr; s.META.glut=s.META.glut||{}; s.META.glut[ci]=gl; s.META.hard=s.META.hard||{}; s.META.hard[ci]=1; s.newRun(ci); s.G.glut=gl.slice(); s.G.hard=true;
        window.__sim=(n)=>{ const G=s.G, P=s.P; for(let i=0;i<n;i++){
          if(state==='pick'){ const c=document.querySelector('#sPick:not([hidden]) .card'); if(c){ pickLock=0; c.click(); } }
          if(state==='picking') continue;
          if(state!=='play') return 'state:'+state;
          P.hp=Math.max(P.hp,P.maxHp*.5);
          if(G.phase==='door'&&!G._adv){ G._adv=1; loadRoom(G.room+1); continue; } if(G.phase!=='door') G._adv=0;
          if(G.phase==='victory'&&G.pt>5) return 'win';
          const dt=1/60; G.run+=dt; G.tot+=dt; update(dt); updParts(dt); phaseLogic(dt); if(i%3==0) render(); for(const e of G.en){ if(!(Math.abs(e.vx)<3000&&Math.abs(e.vy)<3000)) return 'FAST:'+e.type+'/'+e.st+'/'+e.champ+'/'+e.ch2+'/'+e.vx; } }
          return 'r'+G.room; };
        return s.G.glut.length; }""", [CI, gl])
      res=''
      for k in range(400):
        try:
          res=await asyncio.wait_for(pg.evaluate("window.__sim(600)"), timeout=25)
        except asyncio.TimeoutError:
          await cdp.send("Debugger.pause"); await asyncio.sleep(2)
          print("HANG run",run,"glut",gl); print(json.dumps(stack.get('f'))); print("FEHLER"); await b.close(); return
        if not res.startswith('r'): break
        # 'picking' setTimeout braucht echte Zeit
        await pg.wait_for_timeout(5)
      print("run",run,res,"errs",errs[-2:]);
      if res.startswith("FAST") or errs: bad.append(run)
      errs.clear()
      await pg.evaluate("()=>{ try{ toMenu(); }catch(e){} document.querySelectorAll('.modal').forEach(m=>m.hidden=true); }"); await pg.wait_for_timeout(300)
    print("OK" if not bad else "FEHLER "+str(bad)); await b.close()
asyncio.run(main())
