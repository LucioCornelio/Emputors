import { useMemo, useState } from 'react';
import { civPatches, patchOf, useLeat12Data } from './data';
import { PatchNotes } from './PatchBar';
import { civScore } from './score';

// Civ Analyzer: one civ (or two, head to head) across the 7 LEAT 12 maps, from pro games and ladder data
const icon = (c) => `/civs/${c.toLowerCase()}.png`;
const col = (x) => (x == null ? '#888' : x >= 0.55 ? '#6fcf6f' : x <= 0.45 ? '#e06666' : '#e0e0e0');
const MIN_MU = 3;

function CivSelect({ value, onChange, civs, allowNone }) {
  return (
    <div className="ca-sel">
      {value && <img src={icon(value)} alt="" />}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {allowNone && <option value="">Any opponent</option>}
        {civs.map((c) => <option key={c}>{c}</option>)}
      </select>
    </div>
  );
}

export default function CivAnalyzer() {
  const { db, err } = useLeat12Data();
  const [a, setA] = useState(() => localStorage.getItem('leat12-ca-a') || 'Burgundians');
  const [b, setB] = useState(() => localStorage.getItem('leat12-ca-b') || '');
  const [vodOnly, setVodOnly] = useState(false);
  const setCivA = (c) => { setA(c); localStorage.setItem('leat12-ca-a', c); };
  const setCivB = (c) => { setB(c); localStorage.setItem('leat12-ca-b', c); };

  const civs = useMemo(() => (db ? [...new Set(db.maps.flatMap((m) => m.civs.map((c) => c.civ)))].sort() : []), [db]);

  const games = useMemo(() => {
    if (!db) return [];
    const out = [];
    db.maps.forEach((m) => m.games.forEach((g) => {
      if (g.civ1 === g.civ2) return;
      [['1', '2'], ['2', '1']].forEach(([me, op]) => {
        if (g['civ' + me] === a && (!b || g['civ' + op] === b)) out.push({ ...g, map: m.name, player: g['p' + me], opp: g['p' + op], oppCiv: g['civ' + op], won: g.winner === me });
      });
    }));
    return out.sort((x, y) => y.date.localeCompare(x.date));
  }, [db, a, b]);

  const matchups = useMemo(() => {
    const mu = {};
    games.forEach((g) => { const v = (mu[g.oppCiv] ||= { civ: g.oppCiv, w: 0, n: 0 }); v.n += 1; if (g.won) v.w += 1; });
    return Object.values(mu).filter((v) => v.n >= MIN_MU).map((v) => ({ ...v, adj: (v.w + 2) / (v.n + 4) })).sort((x, y) => y.adj - x.adj);
  }, [games]);

  if (err) return <p className="note">Could not load the data: {err}</p>;
  if (!db) return <p className="note">Loading.</p>;
  const sideCivs = b ? [a, b] : [a];
  const wins = games.filter((g) => g.won).length;
  const shown = vodOnly ? games.filter((g) => g.vod_url) : games;

  return (
    <div className="mprep cana">
      <div className="ca-pick">
        <CivSelect value={a} onChange={setCivA} civs={civs} />
        <span className="dim">vs</span>
        <CivSelect value={b} onChange={setCivB} civs={civs.filter((c) => c !== a)} allowNone />
        {b && <button className="linkbtn" onClick={() => { setCivA(b); setCivB(a); }}>Swap</button>}
      </div>

      <div className="ca-patches">
        {sideCivs.map((c) => (
          <div key={c} className="dcard">
            <h3><img src={icon(c)} alt="" /> {c}: balance changes in the last year</h3>
            {civPatches(db.patches, c).length ? <PatchNotes list={civPatches(db.patches, c)} /> : <p className="dim small">No changes since December 2025.</p>}
          </div>
        ))}
      </div>

      <h3 className="ca-h">By map</h3>
      <div className="mp-table">
        <table>
          <thead>
            <tr>
              <th className="l">Map</th>
              {sideCivs.map((c) => <th key={c} colSpan={4} className="c ca-civh"><img src={icon(c)} alt="" />{c}</th>)}
              {b && <th className="c">Head to head</th>}
            </tr>
            <tr>
              <th />
              {sideCivs.map((c) => <Sub key={c} />)}
              {b && <th className="c">{a} side</th>}
            </tr>
          </thead>
          <tbody>
            {db.maps.map((m) => {
              const h2h = b ? games.filter((g) => g.map === m.name) : [];
              const hw = h2h.filter((g) => g.won).length;
              return (
                <tr key={m.id} className="row">
                  <td className="l"><b>{m.name}</b></td>
                  {sideCivs.map((c) => {
                    const x = m.civs.find((y) => y.civ === c);
                    const s = civScore(m, x);
                    return [
                      <td key={c + 's'} style={{ color: col(s), fontWeight: 700 }}>{s != null ? (s * 100).toFixed(0) : ''}</td>,
                      <td key={c + 'p'}>{x?.picks ? `${x.wins}-${x.picks - x.wins}` : ''}</td>,
                      <td key={c + 'l'} style={{ color: col(x?.ladder_wr != null ? x.ladder_wr / 100 : null) }}>{x?.ladder_wr != null ? `${x.ladder_wr.toFixed(1)}%` : ''}</td>,
                      <td key={c + 't'} className="l">{x?.tag && <span className="tag" style={{ fontSize: 10.5 }}>{x.tag}</span>}</td>,
                    ];
                  })}
                  {b && <td className="c">{h2h.length ? <span style={{ color: col(hw / h2h.length) }}>{hw}-{h2h.length - hw}</span> : <span className="dim">no games</span>}</td>}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className={b ? '' : 'ca-two'}>
        {!b && (
          <div className="dcard ca-mu">
            <h3>Matchups of {a} on the LEAT 12 maps</h3>
            <p className="dim small">Pro games on the 7 maps, opponents with {MIN_MU} or more games, best first. Click one to see the head to head.</p>
            {matchups.length ? <div className="ca-mu-grid">{matchups.map((v) => (
              <div key={v.civ} className="cp-line click" onClick={() => setCivB(v.civ)}>
                <span className="civ"><img src={icon(v.civ)} alt="" />{v.civ}</span>
                <span style={{ color: col(v.adj) }}>{v.w}-{v.n - v.w}</span>
              </div>
            ))}</div> : <p className="dim small">Not enough games.</p>}
          </div>
        )}
        <div className="dcard ca-games">
          <div className="mp-games-head">
            <h3 style={{ margin: 0 }}>{b ? `${a} vs ${b}` : `${a}: all pro games`} <span className="dim" style={{ fontWeight: 400, fontSize: 13 }}>({wins}-{games.length - wins})</span></h3>
            <label><input type="checkbox" checked={vodOnly} onChange={(e) => setVodOnly(e.target.checked)} /> With VOD only</label>
          </div>
          {shown.length ? (
            <div className="mp-games">
              <table>
                <tbody>
                  {shown.map((g, i) => (
                    <tr key={i}>
                      <td className="dim">{g.date}</td>
                      <td className="l">{g.map}</td>
                      <td className={g.won ? 'win' : 'loss'}>{g.won ? 'W' : 'L'}</td>
                      <td className="l">{g.player}</td>
                      <td className="l dim">vs</td>
                      {!b && <td className="l civ"><img src={icon(g.oppCiv)} alt="" />{g.oppCiv}</td>}
                      <td className="l dim">{g.opp}</td>
                      <td className="l dim">{g.tournament}</td>
                      <td className="l dim" title="Patch in force on that date">{patchOf(db.patches, g.date)?.id || 'older'}</td>
                      <td>{g.vod_url ? <a href={g.vod_url.split(' ')[0]} target="_blank" rel="noreferrer">Watch ▶</a> : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <p className="dim small">No pro games on the LEAT 12 maps{b ? ' for this pairing' : ''}.</p>}
        </div>
      </div>
      <p className="note">Score = map score from Civ Pool. Pros = wins and losses on that map (mirrors left out). Ladder = AoE Buddy win rate at 1200 to 1800 on the closest ladder map.</p>
    </div>
  );
}

function Sub() {
  return (
    <>
      <th>Score</th><th>Pros</th><th>Ladder</th><th className="l">Verdict</th>
    </>
  );
}
