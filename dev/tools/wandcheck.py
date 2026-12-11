# Werte-Mauer-Check: Gegnerstärke je Kapitel gegen Grundstärke des Spielers (ohne Run-Fähigkeiten).
# Aufruf: bash dev/srv.sh && python3 dev/tools/wandcheck.py
# Profile: DEVn (so testen die Threads K n) und MAX (alles auf Maximum = Decke des Fortschritts).
import asyncio, re, pathlib
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC_TXT = '\n'.join(p.read_text(encoding='utf-8') for p in sorted((ROOT / 'js').rglob('*.js')))  # Spiel-Code liegt seit v1.14.2 in js/
BOSSHP = {m[0]: int(m[1]) for m in re.findall(r"\b(boss\d*):\{hp:(\d+)", SRC_TXT)}
JS = r"""
(ch)=>{ const S=window.__spr, M=S.META;
  const setM=o=>{ for(const k of Object.keys(M)) delete M[k]; Object.assign(M,JSON.parse(JSON.stringify(o))); };
  const bak=JSON.parse(JSON.stringify(M)); let prof;
  if(ch==='MAX'){ prof=devProfile(13).M; Object.assign(prof.tal,{str:30,vit:30,agi:20,luck:15,rest:7,greed:15,reroll:3,vision:3,mboss:15,mwucht:15,mzaeh:15}); prof.cl={sprout:20}; prof.wl=60;
    prof.items.forEach(it=>{ it.r=4; it.l=40; it.m=1.15; it.sub=[['atk',.05*2],['crit',.025*2],['critDmg',.12*2]]; }); }
  else prof=devProfile(ch).M;
  setM(prof); const MS=metaStats(), cm=charMul('sprout');
  const atk=45*cm.atk*(1+MS.atk), as=1+MS.as, cc=Math.min(1,.08+MS.crit), cmul=1.8+MS.critDmg;
  const dps=atk*as*(1+cc*(cmul-1))*(1+MS.bossDmg*0), hp=Math.round((100+MS.hp+cm.hp)*(1+(MS.hpP||0)));
  setM(bak);
  return {dps, hp, boss:MS.bossDmg};
}"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto('http://localhost:8765/index.html?ns'); await pg.wait_for_timeout(600)
        chs = await pg.evaluate("()=>window.__spr.CHAPTERS.map(c=>({n:c.n,hp:c.hp,hpr:c.hpr,dmg:c.dmg,dmr:c.dmr,gem:c.gem,R:c.rooms.length,boss:c.boss}))")
        ms = [await pg.evaluate(JS, 'MAX') for _ in range(40)]
        mx = {'dps': sum(q['dps'] for q in ms) / len(ms), 'hp': round(sum(q['hp'] for q in ms) / len(ms))}
        rows = []
        for i, c in enumerate(chs):
            ps = [await pg.evaluate(JS, i + 1) for _ in range(40)]  # DEV-Profile wählen Ausrüstung zufällig → Mittelwert
            pr = {'dps': sum(q['dps'] for q in ps) / len(ps), 'hp': round(sum(q['hp'] for q in ps) / len(ps))}
            last = c['R'] - 1
            ehp = c['hp'] * (1 + c['hpr'] * last); edm = c['dmg'] * (1 + c['dmr'] * last)
            rows.append((i + 1, c['n'], ehp, edm, BOSSHP.get(c['boss'], 0), pr, c['gem']))
        b0 = rows[0]
        print(f"{'K':>3} {'Kapitel':15} {'GegLeben':>8} {'GegSchad':>8} {'Boss':>7} | {'DEV-DPS':>7} {'DEV-HP':>6} | {'Kill-Last':>9} {'Treffer-Last':>12} | {'MAX: Kill':>9} {'MAX: Treff':>10}  Ampel")
        prev = None; warn = []
        for k, n, ehp, edm, bhp, pr, gem in rows:
            kl = (ehp / pr['dps']) / (b0[2] / b0[5]['dps']); tl = (edm / pr['hp']) / (b0[3] / b0[5]['hp'])
            mk = (ehp / mx['dps']) / (b0[2] / b0[5]['dps']); mt = (edm / mx['hp']) / (b0[3] / b0[5]['hp'])
            amp = 'grün'
            if prev and (kl > prev[0] * 1.3 or tl > prev[1] * 1.3): amp = 'gelb'; warn.append(f"K{k}: Sprung >30 % gegenüber K{k-1}")
            # Leitlinie Lukas 9.12.: jedes neue Kapitel eine neue Herausforderung (mind. ~5 Anläufe) → nie leichter als das Vorkapitel.
            if prev and k != 6 and (kl < prev[0] * 0.97 and tl < prev[1] * 0.97): amp = 'gelb'; warn.append(f"K{k}: zu leicht – Kill- und Treffer-Last unter K{k-1}")
            # Leitlinie Lukas 9.12.: Treffer-Last um 1 (so hart wie K1 frisch) ist gewollt; neue Kapitel nicht leichter als K1.
            if mt > 1.3: amp = 'rot' if mt > 1.6 else 'gelb'; warn.append(f"K{k}: selbst mit MAX-Profil Treffer-Last {mt:.2f} (deutlich härter als K1 frisch)")
            if mk > 1.0: amp = 'rot'; warn.append(f"K{k}: selbst mit MAX-Profil Kill-Last {mk:.2f}")
            print(f"{k:>3} {n:15} {ehp:8.1f} {edm:8.2f} {bhp:7d} | {pr['dps']:7.0f} {pr['hp']:6d} | {kl:9.2f} {tl:12.2f} | {mk:9.2f} {mt:10.2f}  {amp}")
            prev = (kl, tl)
        for w in warn: print('!', w)
        print(f"MAX-Profil: DPS {mx['dps']:.0f}, Leben {mx['hp']}")
        print("DEV-Werte: Mittel aus 40 Profilen (Ausrüstung zufällig). Ohne Run-Fähigkeiten, Waffen-Spezial, Begleiter.")
        print("Kill-Last = (Gegnerleben am Kapitelende / Grund-DPS), relativ zu K1 mit DEV1. Treffer-Last = Gegnerschaden / Leben, relativ zu K1.")
        await b.close()
asyncio.run(main())
