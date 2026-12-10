# Weltenbaum (v1.12): Freischaltung ab K10, Intro, Szene, Bauen aller Stufen, Belohnungen, Brüten, Tausch, Material-Beute, Waffen-Aspekte, Quellen im Run.
# Aufruf: python3 dev/tests/wb_t.py [präfix]   (Server: bash dev/srv.sh). Screenshots landen in dev/shots/ (nicht im Repo-Root!).
import asyncio, sys, os
from playwright.async_api import async_playwright
PRE=sys.argv[1] if len(sys.argv)>1 else 'wb'
OUT=os.path.join(os.path.dirname(__file__),'..','shots'); os.makedirs(OUT,exist_ok=True)
async def E(pg,code,arg=None):
    if code.startswith('(id)=>'): return await pg.evaluate("([s,a])=>window.__wbE('('+s+')')(a)",[code,arg])
    return await pg.evaluate("s=>window.__wbE(s)","("+code+")()")
def sp(n): return os.path.join(OUT,PRE+'_'+n+'.png')
async def main():
    ok=True
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={"width":390,"height":844},device_scale_factor=1)
        errs=[]; pg.on("pageerror", lambda e: errs.append(str(e)))
        await pg.goto("http://localhost:8765/index.html?ns"); await pg.wait_for_timeout(500)
        # vor Kapitel 10: kein Knopf
        await E(pg,"()=>{window.prompt=()=>'dev9'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await E(pg,"()=>{ window.__spr.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); window.__spr.lobbyTab('home'); }"); await pg.wait_for_timeout(300)
        n=await E(pg,"()=>[document.querySelectorAll('.wbBtn').length, wbOpen(), META.chap]"); print("K9-Profil (Knopf, offen, chap):",n); ok&= n[0]==0 and n[1] is False
        # ab Kapitel 10: Knopf, Intro, Geschenk
        await E(pg,"()=>{window.prompt=()=>'dev12'; document.getElementById('bCode').click();}"); await pg.wait_for_timeout(1800)
        await E(pg,"()=>{ window.__spr.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); META.seen.wb=0; delete META.wb; window.__spr.lobbyTab('home'); catchUp(); }"); await pg.wait_for_timeout(1500)
        r=await E(pg,"()=>[document.querySelectorAll('.wbBtn').length, !document.getElementById('sIntro').hidden, document.getElementById('inT').textContent.slice(0,30)]"); print("Knopf/Intro:",r); ok&= r[0]==1 and r[1]
        for k in range(3):
            await pg.wait_for_timeout(500); await pg.screenshot(path=sp('intro%d'%(k+1)))
            await pg.click('#bInNext'); await pg.wait_for_timeout(300)
        await pg.wait_for_timeout(900)
        r=await E(pg,"()=>[!document.getElementById('sWB').hidden, Object.values(META.wb.m).reduce((a,v)=>a+v,0), beatenCh().length, !document.getElementById('sNews').hidden]"); print("Szene offen / Geschenk (seit 1.13.1 kein Startmaterial) / geschaffte K / Pop-up:",r); ok&= r[0] and r[1]==0
        await E(pg,"()=>{ for(const ci of beatenCh()) META.wb.m[ci]=10; wbPanel&&0; }")
        await pg.screenshot(path=sp('gift'))
        await E(pg,"()=>{ window.__spr.clearNews(); document.getElementById('sNews').hidden=true; }"); await pg.wait_for_timeout(400)
        await pg.screenshot(path=sp('scene0'))
        # Bauplatz antippen (Nest) über Canvas-Koordinaten
        box=await E(pg,"()=>{ const r=document.getElementById('wbC').getBoundingClientRect(); return [wbOX+WBP.nest.pos[0]*wbK, wbOY+(WBP.nest.pos[1]-14)*wbK] }")
        await pg.mouse.click(box[0],box[1]); await pg.wait_for_timeout(500)
        r=await E(pg,"()=>[wbSel, !document.getElementById('wbPan').hidden, document.querySelector('.wbGo')&&document.querySelector('.wbGo').disabled]"); print("Nest-Panel:",r); ok&= r[0]=='nest' and r[1] and r[2] is False
        await pg.screenshot(path=sp('panel_nest'))
        await pg.click('.wbGo'); await pg.wait_for_timeout(450); await pg.screenshot(path=sp('build_fx'))
        await pg.wait_for_timeout(1500)
        r=await E(pg,"()=>[wbLv('nest'), !document.getElementById('sNews').hidden, document.getElementById('nwT').textContent]"); print("Gebaut:",r); ok&= r[0]==1 and r[1]
        await pg.screenshot(path=sp('build_pop'))
        await E(pg,"()=>{ window.__spr.clearNews(); document.getElementById('sNews').hidden=true; }")
        # Siegel: ohne Medaille gesperrt
        await E(pg,"()=>{ for(let i=0;i<14;i++) META.wb.m[i]=2000; chBest(1).med=1; wbSel='nest'; wbPanel(); }"); await pg.wait_for_timeout(200)
        r=await E(pg,"()=>[wbCan('nest'), document.querySelector('.wbSeal').className]"); print("Siegel fehlt:",r); ok&= r[0] is False and 'ok' not in r[1]
        await pg.screenshot(path=sp('panel_seal'))
        # alles erfüllen und komplett ausbauen
        await E(pg,"()=>{ for(let i=0;i<14;i++){ const b=chBest(i); b.med=3; b.glut=6; b.hwins=1; b.wins=Math.max(1,b.wins||0); } }")
        g0=await E(pg,"()=>META.gems")
        for pid in ['nest','spring','obs','tail']:
            for k in range(5):
                await E(pg,"(id)=>{ wbFx=null; if(wbCan(id)) wbBuild(id); }",pid); await pg.wait_for_timeout(60)
            if pid=='spring':
                await E(pg,"()=>{ wbFx=null; wbDisp=null; }"); await pg.wait_for_timeout(400); await pg.screenshot(path=sp('scene_mid'))
        await E(pg,"()=>{ window.__spr.clearNews(); document.getElementById('sNews').hidden=true; wbFx=null; }")
        r=await E(pg,"()=>[WB_ORD.map(wbLv), wbCrownOpen(), ['shroom','fairy','fawn'].map(k=>(META.pets||{})[k]||0), META.cos.ow2.filter(x=>/acorn|antler|firefly|goldleaf|butterfly/.test(x)).length]"); print("Projekte/Krone offen/neue Begleiter/Kosmetik:",r); ok&= r[0]==[5,5,5,5] and r[1] and r[2]==[1,1,1] and r[3]==5
        for k in range(3):
            await E(pg,"()=>{ wbFx=null; wbBuild('crown'); }"); await pg.wait_for_timeout(80)
        await pg.wait_for_timeout(900); await pg.screenshot(path=sp('crown_fx'))
        await pg.wait_for_timeout(3500)
        r=await E(pg,"()=>[wbLv('crown'), META.gems-%d, META.cos.hat, META.cos.ow2.includes('aura:worldlight'), achCheck().map(a=>a.id).filter(x=>/^wb/.test(x)).length+ (META.ach?Object.keys(META.ach).filter(x=>/^wb/.test(x)).length:0)]"%g0); print("Krone/Ernte/Hut/Aura/Erfolge:",r); ok&= r[0]==3 and r[1]>=3000 and r[2]=='worldcrown' and r[3]
        await E(pg,"()=>{ window.__spr.clearNews(); document.getElementById('sNews').hidden=true; wbFx=null; wbSel=null; document.getElementById('wbPan').hidden=true; }"); await pg.wait_for_timeout(500)
        await pg.screenshot(path=sp('scene_full'))
        # Sternwarte-Panel, Quelle-Panel, Beutel
        await E(pg,"()=>{ wbSel='obs'; wbPanel(); }"); await pg.wait_for_timeout(300); await pg.screenshot(path=sp('panel_obs'))
        await E(pg,"()=>{ wbSel='spring'; wbPanel(); }"); await pg.wait_for_timeout(300); await pg.screenshot(path=sp('panel_spring'))
        await E(pg,"()=>wbBag()"); await pg.wait_for_timeout(300); await pg.screenshot(path=sp('bag'))
        # Tausch 3:1
        r=await E(pg,"()=>{ META.wb.m={0:10,1:3}; const a=wbHas(5); wbSwap(5); return [wbHas(5)-a, wbHas(0), wbHas(1)] }"); print("Tausch:",r); ok&= r==[1,7,3]
        # Brüten kostet Material, keine Kristalle
        r=await E(pg,"()=>{ META.wb.m={0:30}; const g=META.gems, n=Object.values(META.pets).reduce((a,v)=>a+v,0)+Object.values(META.psh||{}).reduce((a,v)=>a+v,0); wbHatch(); return [META.gems-g, wbHas(0), !document.getElementById('sChest').hidden] }"); print("Brüten (Kristalle, Rest, Ei offen):",r); ok&= r[0]>=0 and r[1]==20 and r[2]
        await pg.screenshot(path=sp('hatch'))
        await E(pg,"()=>{ petQ=[]; chestBusy=false; nextPet(); }"); await pg.wait_for_timeout(300)
        r=await E(pg,"()=>!document.getElementById('sWB').hidden"); print("zurück in der Szene:",r); ok&= r
        await E(pg,"()=>wbClose()"); await pg.wait_for_timeout(300)
        await pg.screenshot(path=sp('lobby'))
        # Waffen-Aspekte: Kometenbogen (Bogen), Sonnenstab (Stab)
        r=await E(pg,"()=>{ META.wb.asp={}; META.eq=META.eq||{}; window.__spr.newRun(2); const w=G.wpn, a0=P.atk; state='menu'; META.wb.asp[w]=w==='bow'?'bcomet':w==='staff'?'ssun':w==='sickle'?'smoon':'bshadow'; window.__spr.newRun(2); return [w, G.asp, P.atk/a0, ASPS.length] }"); print("Aspekt (Waffe, Aspekt, Angriff×, Anzahl):",r); ok&= r[1]=={'bow':'bcomet','staff':'ssun','sickle':'smoon','blades':'bshadow'}.get(r[0]) and r[3]==5
        # Quellen im Run
        r=await E(pg,"()=>{ G.room=4; G.gems=200; const out=[]; for(const k of ['heal','wish','ghost']){ G.qs={x:P.x+40,y:P.y,k}; openPick('spring'); out.push([...document.querySelectorAll('#cards .card b')].map(b=>b.textContent).join('|')); } return out }"); print("Quell-Karten:",r); ok&= 'Quellsegen' in r[0] and 'Wunsch' in r[1] and 'Opfer' in r[2] and 'Lebenstropfen' in r[0]
        await pg.wait_for_timeout(700); await pg.screenshot(path=sp('spring_pick'))
        await E(pg,"()=>{ window.__C=(id,x)=>{ pickLock=0; state='pick'; choose(Object.assign({id},x||{}),document.createElement('div')); }; G.qs={x:P.x,y:P.y,k:'heal'}; window.__a=P.atk; __C('q_bless'); }"); await pg.wait_for_timeout(700)
        await E(pg,"()=>{ window.__b=P.atk/__a; G.qs={x:P.x,y:P.y,k:'heal'}; __C('q_rev'); }"); await pg.wait_for_timeout(700)
        await E(pg,"()=>{ G.phase='fight'; MS.dodge=0; P.cdodge=0; S.dodge=0; P.inv=0; P.shield=0; hurt(P.maxHp*5); window.__alive=state!=='dead'&&P.hp>0; window.__hp=Math.round(P.hp/P.maxHp*100); window.__g=G.gems; G.qs={x:P.x,y:P.y,k:'wish'}; __C('q_wish',{cost:50}); }"); await pg.wait_for_timeout(800)
        r=await E(pg,"()=>[__b, __alive, __hp, __g-G.gems, state]"); print("Segen×, Tropfen rettet, Leben %, Wunschkosten, state:",r); ok&= abs(r[0]-1.08)<.01 and r[1] and r[2]==30 and r[3]==50 and r[4]=='pick'
        await E(pg,"()=>{ show(null); state='play'; G.en=[]; G.phase='door'; G.qs={x:P.x+70,y:P.y-30,k:'ghost'}; }"); await pg.wait_for_timeout(900); await pg.screenshot(path=sp('spring_room'))
        r=await E(pg,"()=>{ let n=0; for(let i=0;i<400;i++){ G.qsN=0; G.qs=null; G.cg=null; G.npc=null; G.room=5; if(qsOk()) n++; } return [n, wbLv('spring')] }"); print("qsOk (von 400, Quelle-Stufe):",r); ok&= r[0]==400
        await pg.wait_for_timeout(400)
        r=await E(pg,"()=>{ META.wb.m={}; G.room=11; G.bossHit=1; window.__spr.endRun(true); return [META.wb.m[2]||0, G.wbN, !!document.querySelector('#endRew .wbDrop')] }"); print("Beute K3-Sieg normal (geschafft, Quelle +1):",r); ok&= r[0]==r[1] and r[1]==3 and r[2]
        r=await E(pg,"()=>{ const n=[]; for(const [h,gl,w0] of [[1,[],1],[0,['fast','tough'],1],[0,[],0]]){ state='menu'; window.__spr.newRun(2); G.hard=h; G.glut=gl; chBest(2).wins=w0; G.room=19; G.bossHit=1; META.wb.m={}; window.__spr.endRun(true); n.push(G.wbN); } chBest(2).wins=1; return n }"); print("Albtraum / Glut 2 / Erstsieg:",r); ok&= r==[9,4,7]
        await pg.wait_for_timeout(2200); await pg.screenshot(path=sp('end'))
        await E(pg,"()=>{ window.__spr.clearNews(); document.querySelectorAll('.modal').forEach(m=>m.hidden=true); toMenu(); window.__spr.lobbyTab('shop'); document.getElementById('cosHat').scrollIntoView(); }"); await pg.wait_for_timeout(400)
        await pg.screenshot(path=sp('shop_cos'))
        r=await E(pg,"()=>[!!document.getElementById('bPet1'), dayOffer().t]"); print("Laden ohne Begleiter-Ruf:",r); ok&= r[0] is False and r[1]!='pet'
        await b.close()
    print("Fehler:",errs[:3]); ok&= not errs
    print("OK" if ok else "FEHLER")
asyncio.run(main())
