"""Builds frontend/public/leat12.json for the LEAT 12 prep tool.
Inputs (this folder): liquipedia/<map>.txt (Liquipedia Game history export, bookmarklet TSV)
and aoebuddy/<map>[_as_<ladder map>].csv (AoE Buddy export: 1v1, 365 days, ELO 1200-1800).
Usage: python build_leat12.py (from data_builder/leat12/)"""
import csv, json, os, glob, collections
from liquipedia_parse import parse

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'frontend', 'public', 'leat12.json')
MAPS = [  # id, name, window start (pros), ladder substitute
    ('dzong', 'Dzong', '2025-01-01'), ('crownwood', 'Crownwood', '2026-01-01'), ('monocle', 'Monocle', '2026-01-01'),
    ('bedouins', 'Bedouins', '2025-01-01'), ('vale-da-selva', 'Vale da Selva', '2026-01-01'),
    ('fernando-de-noronha', 'Fernando de Noronha', '2026-01-01'), ('coastarena', 'Coastarena', '2026-01-01'),
]
K = 20  # shrinkage: adjusted WR = (wins + K * ladder WR) / (picks + K); 50% when the civ has no ladder data

def ladder(mid):
    f = glob.glob(os.path.join(HERE, 'aoebuddy', mid + '*.csv'))
    if not f: return None, {}
    lines = open(f[0], encoding='utf-8').read().splitlines()
    src = lines[0].split(',', 1)[1]
    sub = os.path.basename(f[0])[:-4].split('_as_')
    name = sub[1].replace('-', ' ').title() if len(sub) > 1 else None
    rows = {r['civ']: r for r in csv.DictReader(lines[1:])}
    return {'map': name or 'same map', 'url': src, 'games': sum(int(r['games']) for r in rows.values())}, rows

def tag(p, l):
    pro_n, pro_adj = p['picks'], p['adj']
    lw = float(l['winrate']) if l and int(l['games']) >= 100 else None
    pro_strong = pro_n >= 6 and pro_adj >= 0.55
    pro_weak = pro_n >= 8 and pro_adj <= 0.45
    lad_strong = lw is not None and lw >= 53
    lad_weak = lw is not None and lw <= 47
    if pro_weak and not lad_strong: return 'Trap'
    if pro_strong and lad_strong: return 'Strong in both'
    if pro_strong and lad_weak: return 'Pros only'
    if pro_strong: return 'Strong with pros'
    if lad_strong and pro_n >= 3 and not pro_weak: return 'Ladder only'
    return ''

out = {'built': None, 'shrink_k': K, 'maps': []}
for mid, name, start in MAPS:
    games = [g for g in parse(os.path.join(HERE, 'liquipedia', mid + '.txt'))
             if g['mode'] == '1v1' and g['date'] >= start and g['civ1'] and g['civ2']]
    info, lad = ladder(mid)
    st = collections.defaultdict(lambda: {'picks': 0, 'wins': 0, 'vods': 0})
    for g in games:
        if g['civ1'] == g['civ2']: continue  # mirrors say nothing about the civ
        for s in '12':
            c = st[g['civ' + s]]; c['picks'] += 1; c['wins'] += g['winner'] == s; c['vods'] += g['vod'] == '1'
    civs = []
    for c in sorted(set(st) | set(lad)):
        p = st.get(c, {'picks': 0, 'wins': 0, 'vods': 0})
        l = lad.get(c)
        prior = float(l['winrate']) / 100 if l else 0.5
        p = dict(p, adj=round((p['wins'] + K * prior) / (p['picks'] + K), 3))
        civs.append({'civ': c, 'picks': p['picks'], 'wins': p['wins'], 'adj': p['adj'], 'vods': p['vods'],
                     'ladder_wr': float(l['winrate']) if l else None, 'ladder_games': int(l['games']) if l else 0,
                     'ladder_pop': float(l['popularity']) if l else None, 'tag': tag(p, l)})
    out['maps'].append({'id': mid, 'name': name, 'since': start, 'games_count': len(games),
                        'vod_count': sum(g['vod'] == '1' for g in games), 'ladder': info, 'civs': civs,
                        'games': [{k: g[k] for k in ('date', 'tournament', 'p1', 'civ1', 'p2', 'civ2', 'winner', 'vod_url')} for g in games]})
_pj = json.load(open(os.path.join(HERE, 'patches.json'), encoding='utf-8'))
out['patches'] = _pj['patches']
out['overrides'] = _pj.get('overrides', {})
out['excluded'] = _pj.get('excluded', {})  # map id -> {civ: reason}: hidden from every section on that map  # shared manual corrections 'map|civ|patch': 'yes' / 'no'
out['built'] = max(g['date'] for m in out['maps'] for g in m['games'])
json.dump(out, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print('wrote', OUT, os.path.getsize(OUT), 'bytes')
for m in out['maps']:
    print(m['name'], m['games_count'], [ (c['civ'], c['tag']) for c in m['civs'] if c['tag']])
