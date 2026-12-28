import { useMemo, useState } from 'react';
import { useLeat12Data } from './data';
import { civScore, suggestPool } from './score';
import { PLANS } from '../../../content/leat12/plans';

// Civ Pool: Javier's pool (the civs of his plans per map, content/leat12/plans.js) with its gaps,
// a suggested pool built around it, civ x map heatmap, versatile civs and traps
const METRICS = [['score', 'Map score'], ['pros', 'Pros (adjusted WR)'], ['ladder', 'Ladder WR']];
const STRONG = 0.53;
const icon = (c) => `/civs/${c.toLowerCase()}.png`;
const short = { 'Fernando de Noronha': 'Noronha', 'Vale da Selva': 'Vale' };
const MIN_PLANS = 3;
const scoreColor = (v) => (v == null ? '#a0aab5' : v >= STRONG ? '#6fcf6f' : v < 0.5 ? '#e06666' : '#e0e0e0');

function cellColor(v) {
  if (v == null) return 'transparent';
  const d = Math.max(-1, Math.min(1, (v - 0.5) / 0.12));
  return d >= 0 ? `rgba(111,207,111,${0.1 + 0.55 * d})` : `rgba(224,102,102,${0.1 + 0.55 * -d})`;
}

export default function CivPool() {
  const { db, err } = useLeat12Data();
  const [metric, setMetric] = useState('score');
  const [size, setSize] = useState(() => Number(localStorage.getItem('leat12-pool-size')) || 7);
  const [locked, setLocked] = useState(() => JSON.parse(localStorage.getItem('leat12-pool-locked') || '[]'));
  const [onlyPool, setOnlyPool] = useState(false);
  const saveLocked = (l) => { setLocked(l); localStorage.setItem('leat12-pool-locked', JSON.stringify(l)); };
  const toggleLock = (c) => saveLocked(locked.includes(c) ? locked.filter((x) => x !== c) : [...locked, c]);

  const data = useMemo(() => {
    if (!db) return null;
    const byCiv = {};
    db.maps.forEach((m) => m.civs.forEach((c) => { (byCiv[c.civ] ||= {})[m.id] = c; }));
    const rows = Object.keys(byCiv).map((civ) => {
      const cells = db.maps.map((m) => {
        const c = byCiv[civ][m.id];
        return { map: m, c, score: civScore(m, c) };
      });
      const strong = cells.filter((x) => x.score != null && x.score >= STRONG).length;
      const traps = cells.filter((x) => x.c?.tag === 'Trap').map((x) => x.map.name);
      const known = cells.filter((x) => x.score != null);
      const avg = known.length ? known.reduce((a, x) => a + x.score, 0) / known.length : 0;
      return { civ, cells, strong, traps, avg, picks: cells.reduce((a, x) => a + (x.c?.picks || 0), 0) };
    });
    rows.sort((a, b) => b.strong - a.strong || b.avg - a.avg);
    return { rows };
  }, [db]);

  // My pool: every civ in my plans, in order of first appearance
  const mine = useMemo(() => [...new Set(Object.values(PLANS).flat().map((p) => p.civ))], []);
  const sugg = useMemo(() => (db ? suggestPool(db, Math.max(size, mine.length), [...mine, ...locked.filter((c) => !mine.includes(c))]) : null), [db, size, locked, mine]);

  if (err) return <p className="note">Could not load the data: {err}</p>;
  if (!db || !data) return <p className="note">Loading.</p>;
  const pool = sugg.pool;
  const value = (x) => {
    if (metric === 'pros') return x.c && x.c.picks ? x.c.adj : null;
    if (metric === 'ladder') return x.c?.ladder_wr != null ? x.c.ladder_wr / 100 : null;
    return x.score;
  };
  const rows = onlyPool ? data.rows.filter((r) => pool.includes(r.civ)) : data.rows;
  const versatile = data.rows.filter((r) => r.strong >= 3).slice(0, 10);
  const traps = data.rows.filter((r) => r.traps.length).sort((a, b) => b.traps.length - a.traps.length);

  const sc = (civ, mapId) => sugg.scores[civ]?.[mapId] ?? null;
  const mapsOf = (civ) => db.maps.filter((m) => (PLANS[m.id] || []).some((p) => p.civ === civ));
  const single = mine.filter((c) => mapsOf(c).length === 1);
  const fillers = (m) => {
    const used = (PLANS[m.id] || []).map((p) => p.civ);
    const best = (list) => list.filter((c) => !used.includes(c) && (sc(c, m.id) ?? 0) >= 0.5).sort((a, b) => sc(b, m.id) - sc(a, m.id));
    return { fromPool: best(mine).slice(0, 3), others: best(Object.keys(sugg.scores).filter((c) => !mine.includes(c))).slice(0, 3) };
  };

  return (
    <div className="mprep cpool">
      <div className="dcard cp-mine">
        <h3>My pool</h3>
        <p className="dim small">The civs of my plans per map, main plan first. Each map wants {MIN_PLANS} or more, for bans, snipes or the rival taking the civ. Numbers are the map score; my plans are kept even when the score is low.</p>
        <div className="cp-chips">
          {mine.length ? mine.map((c) => <span key={c} className="cp-chip locked"><img src={icon(c)} alt="" />{c} <span className="dim">{mapsOf(c).length} {mapsOf(c).length === 1 ? 'map' : 'maps'}</span></span>) : <span className="dim small">No plans yet.</span>}
        </div>
        <table className="cp-cover cp-mine-t">
          <tbody>
            {db.maps.map((m) => {
              const plans = PLANS[m.id] || [];
              const f = plans.length < MIN_PLANS ? fillers(m) : null;
              return (
                <tr key={m.id}>
                  <td className="l cp-mapname">{m.name} <span className={plans.length >= MIN_PLANS ? 'ok' : 'warn'}>{plans.length} of {MIN_PLANS}</span></td>
                  <td className="l">
                    {plans.map((p, i) => (
                      <span key={p.civ} className="cp-plan" title={p.note || ''}>
                        <span className="dim">{i + 1}</span><img src={icon(p.civ)} alt="" />{p.civ} <b style={{ color: scoreColor(sc(p.civ, m.id)) }}>{sc(p.civ, m.id) != null ? (sc(p.civ, m.id) * 100).toFixed(0) : ''}</b>
                      </span>
                    ))}
                    {f && (
                      <span className="cp-gap">
                        Needs {MIN_PLANS - plans.length} more.
                        {f.fromPool.length > 0 && <> From my pool: {f.fromPool.map((c) => `${c} ${(sc(c, m.id) * 100).toFixed(0)}`).join(', ')}.</>}
                        {f.others.length > 0 && <> Others: {f.others.map((c) => `${c} ${(sc(c, m.id) * 100).toFixed(0)}`).join(', ')}.</>}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {single.length > 0 && <p className="dim small">Only on one map so far: {single.join(', ')}.</p>}
      </div>
      <div className="cp-top">
        <div className="dcard cp-pool">
          <div className="cp-pool-head">
            <h3>Suggested pool</h3>
            <label>Size <select value={size} onChange={(e) => { setSize(Number(e.target.value)); localStorage.setItem('leat12-pool-size', e.target.value); }}>{[5, 6, 7, 8, 9, 10].map((n) => <option key={n}>{n}</option>)}</select></label>
          </div>
          <p className="dim small">Starts from my pool and adds the civs that best give every map three good options (a main plan and two backups). Click a civ in the table to lock it in too.</p>
          <div className="cp-chips">
            {pool.map((c) => (
              <span key={c} className={'cp-chip' + (mine.includes(c) || locked.includes(c) ? ' locked' : '')} onClick={() => !mine.includes(c) && toggleLock(c)} title={mine.includes(c) ? 'In my plans' : locked.includes(c) ? 'Locked: click to unlock' : 'Suggested: click to lock'}>
                <img src={icon(c)} alt="" />{c}{mine.includes(c) ? ' ★' : locked.includes(c) ? ' 🔒' : ''}
              </span>
            ))}
          </div>
          <table className="cp-cover">
            <tbody>
              {db.maps.map((m) => {
                const best = pool.map((c) => ({ c, s: sugg.scores[c]?.[m.id] ?? null })).filter((x) => x.s != null).sort((a, b) => b.s - a.s).slice(0, 3);
                return (
                  <tr key={m.id}>
                    <td className="l">{m.name}</td>
                    {[0, 1, 2].map((i) => (
                      <td key={i} className="l">{best[i] && <span className="cp-cciv"><img src={icon(best[i].c)} alt="" />{best[i].c} <b style={{ color: best[i].s >= STRONG ? '#6fcf6f' : best[i].s < 0.5 ? '#e06666' : '#e0e0e0' }}>{(best[i].s * 100).toFixed(0)}</b></span>}</td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
          {locked.length > 0 && <p className="small"><button className="linkbtn" onClick={() => saveLocked([])}>Unlock all</button></p>}
        </div>
        <div className="cp-side">
          <div className="dcard">
            <h3>Versatile</h3>
            <p className="dim small">Map score {STRONG * 100}+ on 3 or more maps.</p>
            {versatile.map((r) => <div key={r.civ} className="cp-line"><span className="civ"><img src={icon(r.civ)} alt="" />{r.civ}</span><span>{r.strong} maps</span></div>)}
          </div>
          <div className="dcard">
            <h3>Traps</h3>
            <p className="dim small">Picked a lot by pros, loses often.</p>
            {traps.map((r) => <div key={r.civ} className="cp-line"><span className="civ"><img src={icon(r.civ)} alt="" />{r.civ}</span><span className="dim">{r.traps.join(', ')}</span></div>)}
          </div>
        </div>
      </div>

      <div className="mp-bar">
        <div className="chips">
          {METRICS.map(([k, l]) => <button key={k} className={metric === k ? 'on' : ''} onClick={() => setMetric(k)}>{l}</button>)}
        </div>
        <label><input type="checkbox" checked={onlyPool} onChange={(e) => setOnlyPool(e.target.checked)} /> Pool only</label>
      </div>
      <div className="mp-table">
        <table className="cp-heat">
          <thead>
            <tr>
              <th className="l">Civ</th>
              {db.maps.map((m) => <th key={m.id} className="c">{short[m.name] || m.name}</th>)}
              <th title={`Maps with map score ${STRONG * 100} or more`}>Strong on</th><th>Pro picks</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.civ} className={'row click' + (pool.includes(r.civ) ? ' inpool' : '')} onClick={() => toggleLock(r.civ)}>
                <td className="l civ"><img src={icon(r.civ)} alt="" />{r.civ}{mine.includes(r.civ) ? ' ★' : locked.includes(r.civ) ? ' 🔒' : ''}</td>
                {r.cells.map((x) => {
                  const v = value(x);
                  const tip = `${r.civ} on ${x.map.name}: ${x.c?.picks || 0} pro picks${x.c?.picks ? ` (${x.c.wins}-${x.c.picks - x.c.wins}, adjusted ${(x.c.adj * 100).toFixed(0)}%)` : ''}${x.c?.ladder_wr != null ? `, ladder ${x.c.ladder_wr.toFixed(1)}% in ${x.c.ladder_games.toLocaleString('en')} games` : ''}${x.c?.tag ? `. ${x.c.tag}` : ''}`;
                  return (
                    <td key={x.map.id} className="c hc" style={{ background: cellColor(v) }} title={tip}>
                      {v != null ? (v * 100).toFixed(0) : ''}{x.c?.tag === 'Trap' && <span className="trapdot">!</span>}
                    </td>
                  );
                })}
                <td>{r.strong || ''}</td>
                <td className="dim">{r.picks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">
        Map score = adjusted pro WR blended with the ladder WR at 1200 to 1800 (ladder weighs 40%, 20% on Vale da Selva because Socotra is a loose substitute;
        pros only on Monocle and Coastarena). Pro data needs 3 or more picks and ladder data 300 or more games. Traps are capped at 45. Hover a cell for the details.
      </p>
    </div>
  );
}
