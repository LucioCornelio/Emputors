import { Fragment, useMemo, useState } from 'react';
import { civPatches, ovKey, patchFactor, patchOf, setOverride, useLeat12Data } from './data';
import { PatchNotes } from './PatchBar';

// Map Prep: per map, every civ with pro results (Liquipedia) and ladder results at Javier's level (AoE Buddy)
// Data: public/leat12.json, built by data_builder/leat12/build_leat12.py
const TAGS = ['Strong in both', 'Strong with pros', 'Pros only', 'Ladder only', 'Trap'];
const TAG_CLASS = { 'Strong in both': 't-both', 'Strong with pros': 't-pro', 'Pros only': 't-proonly', 'Ladder only': 't-lad', 'Trap': 't-trap' };
const TAG_HELP = {
  'Strong in both': 'Strong with pros and on the ladder at 1200-1800',
  'Strong with pros': 'Strong with pros; no ladder reference or ladder is average',
  'Pros only': 'Strong with pros but weak on the ladder at 1200-1800',
  'Ladder only': 'Strong on the ladder at 1200-1800, average or few games with pros',
  'Trap': 'Picked a lot by pros but loses often',
};
const SORTS = [['adj', 'Adjusted WR'], ['picks', 'Pro picks'], ['ladder_wr', 'Ladder WR'], ['vods', 'VODs']];
const pct = (x) => (x == null ? '' : `${(x * 100).toFixed(0)}%`);
const wrColor = (x) => (x == null ? '#666' : x >= 0.55 ? '#6fcf6f' : x <= 0.45 ? '#e06666' : '#e0e0e0');
const icon = (c) => `/civs/${c.toLowerCase()}.png`;

export default function MapPrep() {
  const { db, err } = useLeat12Data();
  const [mapId, setMapId] = useState(() => localStorage.getItem('leat12-map') || 'dzong');
  const [tagFilter, setTagFilter] = useState('');
  const [sort, setSort] = useState('adj');
  const [open, setOpen] = useState(null);
  const map = db?.maps.find((m) => m.id === mapId) || db?.maps[0];
  const pick = (id) => { setMapId(id); setOpen(null); localStorage.setItem('leat12-map', id); };

  const rows = useMemo(() => {
    if (!map) return [];
    let r = map.civs.filter((c) => c.picks > 0 || c.ladder_wr != null);
    if (tagFilter) r = r.filter((c) => c.tag === tagFilter);
    const key = (c) => (sort === 'ladder_wr' ? (c.ladder_wr ?? -1) : c[sort]);
    return [...r].sort((a, b) => key(b) - key(a) || b.picks - a.picks);
  }, [map, tagFilter, sort]);

  if (err) return <p className="note">Could not load the data: {err}</p>;
  if (!db) return <p className="note">Loading.</p>;
  const lad = map.ladder;
  const since = map.since.endsWith('-01-01') ? map.since.slice(0, 4) : map.since;

  return (
    <div className="mprep">
      <div className="mp-maps">
        {db.maps.map((m) => (
          <button key={m.id} className={m.id === map.id ? 'on' : ''} onClick={() => pick(m.id)}>
            <img src={`/maps/leat12/${m.id}.webp`} alt="" /><span>{m.name}</span>
          </button>
        ))}
      </div>

      <div className="mp-head">
        <div>
          <h2>{map.name}</h2>
          <p><b>Pros:</b> {map.games_count} 1v1 games since {since} ({map.vod_count} with VOD), Liquipedia.</p>
          <p><b>Your level:</b> {lad ? <>AoE Buddy on {lad.map === 'same map' ? map.name : <>{lad.map} <span className="dim">(closest ladder map)</span></>}, 1v1, last year, ELO 1200 to 1800, {lad.games.toLocaleString('en')} games.</> : <span className="dim">no similar ladder map, pros only.</span>}</p>
        </div>
      </div>

      <div className="mp-bar">
        <div className="chips">
          <button className={!tagFilter ? 'on' : ''} onClick={() => setTagFilter('')}>All</button>
          {TAGS.map((t) => (
            <button key={t} title={TAG_HELP[t]} className={(tagFilter === t ? 'on ' : '') + TAG_CLASS[t]} onClick={() => setTagFilter(tagFilter === t ? '' : t)}>{t}</button>
          ))}
        </div>
        <label>Sort by <select value={sort} onChange={(e) => setSort(e.target.value)}>{SORTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
      </div>

      <div className="mp-table">
        <table>
          <thead>
            <tr>
              <th className="l">Civ</th><th className="l">Verdict</th>
              <th title="Games picked by pros. Second number: weighted games (older games count less after each patch that changed the civ). Arrow: pros pick it more or less since its last patch">Pro picks ⓘ</th><th>Pro WR</th><th title={`Pro win rate pulled towards the civ's ladder win rate on this map when there are few games: (wins + ${db.shrink_k} × ladder WR) / (picks + ${db.shrink_k}). 50% if there is no ladder data`}>Adjusted WR ⓘ</th><th>VODs</th>
              <th>Ladder WR</th><th>Ladder games</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((c) => {
              const raw = c.picks ? c.wins / c.picks : null;
              const isOpen = open === c.civ;
              return (
                <Fragment key={c.civ}>
                  <tr className={'row' + (isOpen ? ' open' : '') + (c.picks ? ' click' : '')} onClick={() => c.picks && setOpen(isOpen ? null : c.civ)}>
                    <td className="l civ"><img src={icon(c.civ)} alt="" />{c.civ}{civPatches(db.patches, c.civ).length > 0 && <span className="pdot" title={`Balance changes in the last year: ${civPatches(db.patches, c.civ).map((p) => p.id).join(', ')}. Click the civ to see them.`}>Δ</span>}</td>
                    <td className="l">{c.tag && <span className={'tag ' + TAG_CLASS[c.tag]} title={TAG_HELP[c.tag]}>{c.tag}</span>}</td>
                    <td>{c.picks ? <>{c.picks}{c.eff != null && Math.abs(c.eff - c.picks) >= 0.1 && <span className="dim eff" title="Weighted games: older games count less after each patch that changed this civ on this map"> · {c.eff}</span>}</> : ''}{c.trend && <Trend t={c.trend} />}</td>
                    <td style={{ color: wrColor(raw) }}>{c.picks ? `${pct(raw)} (${c.wins}-${c.picks - c.wins})` : ''}</td>
                    <td style={{ color: wrColor(c.picks ? c.adj : null) }}>{c.picks ? pct(c.adj) : ''}</td>
                    <td>{c.vods || ''}</td>
                    <td style={{ color: wrColor(c.ladder_wr != null ? c.ladder_wr / 100 : null) }}>{c.ladder_wr != null ? `${c.ladder_wr.toFixed(1)}%` : ''}</td>
                    <td className="dim">{c.ladder_games ? c.ladder_games.toLocaleString('en') : ''}</td>
                  </tr>
                  {isOpen && <tr className="games"><td colSpan={8}><Games map={map} civ={c.civ} patches={db.patches} overrides={db.overrides} raw={db.mode !== 'weighted'} /></td></tr>}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
      {Object.keys(map.excluded || {}).length > 0 && (
        <p className="note">Left out on {map.name}: {Object.entries(map.excluded).map(([c, why]) => `${c} (${why})`).join('; ')}.</p>
      )}
      <p className="note">Click a civ to see its pro games and its balance changes (Δ = changed in the last year). Mirrors are left out of the numbers. Pro results are not corrected for player strength.</p>
    </div>
  );
}

export function Trend({ t }) {
  const p = (x) => `${Math.round(x * 100)}%`;
  return (
    <span className={'trend ' + t.dir} title={`Picked in ${p(t.before)} of pro games on this map before update ${t.patch} (${t.nb} games) and ${p(t.after)} after (${t.na} games)`}>
      {t.dir === 'up' ? '▲' : '▼'}
    </span>
  );
}

// Record of the civ on this map before and after each patch that changed it: the map decides whether a patch helped or hurt
function BeforeAfter({ map, civ, patches, overrides, off }) {
  const all = map.games.filter((g) => g.civ1 !== g.civ2 && (g.civ1 === civ || g.civ2 === civ));
  const rec = (l) => { const w = l.filter((g) => g.winner === (g.civ1 === civ ? '1' : '2')).length; return `${w}-${l.length - w}`; };
  const rows = patches.filter((p) => p.civs[civ] && !(p.no_decay || []).includes(civ))
    .map((p) => ({ p, b: all.filter((g) => g.date < p.date), a: all.filter((g) => g.date >= p.date) }))
    .filter((r) => r.b.length);
  if (!rows.length) return null;
  return (
    <div className="beforeafter">
      <b>{civ} on {map.name}: did each patch change it here?</b>
      {rows.map(({ p, b, a }) => {
        const d = patchFactor(map, civ, p, overrides);
        const auto = patchFactor(map, civ, p, {});
        return (
          <div key={p.id} className="ba-row">
            <span>Update {p.id}: {rec(b)} before, <b>{rec(a)}</b> after.</span>
            <select value={d.manual} onChange={(e) => setOverride(ovKey(map.id, civ, p.id), e.target.value)} onClick={(e) => e.stopPropagation()}>
              <option value="">Automatic (older games ×{auto.f}{auto.measured ? '' : ', not measurable yet'})</option>
              <option value="yes">It changed the civ here (×0.25)</option>
              <option value="no">No effect here (×1)</option>
            </select>
          </div>
        );
      })}
      {off && <span className="dim">Weights apply only with the default "All, older games weigh less" option.</span>}
    </div>
  );
}

function Games({ map, civ, patches, overrides, raw }) {
  const [vodOnly, setVodOnly] = useState(false);
  const list = map.games
    .filter((g) => (g.civ1 === civ || g.civ2 === civ) && g.civ1 !== g.civ2)
    .map((g) => {
      const me = g.civ1 === civ ? '1' : '2';
      return { ...g, player: g['p' + me], opp: g[me === '1' ? 'p2' : 'p1'], oppCiv: g[me === '1' ? 'civ2' : 'civ1'], won: g.winner === me };
    })
    .filter((g) => !vodOnly || g.vod_url);
  const vs = {};
  list.forEach((g) => { const v = (vs[g.oppCiv] ||= { w: 0, l: 0 }); v[g.won ? 'w' : 'l'] += 1; });
  return (
    <div className="mp-games">
      <div className="mp-games-head">
        <b>{civ} on {map.name}</b>
        <label><input type="checkbox" checked={vodOnly} onChange={(e) => setVodOnly(e.target.checked)} /> With VOD only</label>
      </div>
      <BeforeAfter map={map} civ={civ} patches={patches} overrides={overrides} off={raw} />
      <PatchNotes list={civPatches(patches, civ)} compact />
      <table>
        <tbody>
          {list.map((g, i) => (
            <tr key={i}>
              <td className="dim">{g.date}</td>
              <td className={g.won ? 'win' : 'loss'}>{g.won ? 'W' : 'L'}</td>
              <td className="l">{g.player}</td>
              <td className="l dim">vs</td>
              <td className="l civ"><img src={icon(g.oppCiv)} alt="" />{g.oppCiv}</td>
              <td className="l dim">{g.opp}</td>
              <td className="l dim">{g.tournament}</td>
              <td className="l dim" title="Patch in force on that date">{patchOf(patches, g.date)?.id || 'older'}</td>
              <td>{g.vod_url ? <a href={g.vod_url.split(' ')[0]} target="_blank" rel="noreferrer">Watch ▶</a> : ''}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
