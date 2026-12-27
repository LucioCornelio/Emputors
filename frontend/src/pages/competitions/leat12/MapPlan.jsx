import { useLeat12Data } from './data';
import { civScore } from './score';
import { DRAFT_SUMMARY, MAP_PLAN } from '../../../content/leat12/mapPlan';

// Map Plan: draft stance and two plans per map (content in src/content/leat12/mapPlan.js),
// with live scores and the best pro VODs for the plan civs
const icon = (c) => `/civs/${c.toLowerCase()}.png`;
const col = (x) => (x == null ? '#888' : x >= 0.55 ? '#6fcf6f' : x < 0.5 ? '#e06666' : '#e0e0e0');
const STANCE_CLASS = { Home: 't-both', Neutral: 't-pro', Ban: 't-trap' };
const BUILD_LABEL = (id) => id.replace(/-/g, ' ').replace(/\b(\d+)pop\b/, '$1').replace(/\b\w/g, (m) => m.toUpperCase());

function vodsFor(map, civs, n = 3) {
  return map.games
    .filter((g) => g.vod_url && g.civ1 !== g.civ2 && ((civs.includes(g.civ1) && g.winner === '1') || (civs.includes(g.civ2) && g.winner === '2')))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, n)
    .map((g) => {
      const me = civs.includes(g.civ1) && g.winner === '1' ? '1' : '2';
      return { ...g, civ: g['civ' + me], player: g['p' + me], oppCiv: g[me === '1' ? 'civ2' : 'civ1'] };
    });
}

export default function MapPlan({ buildTitles = {} }) {
  const { db, err } = useLeat12Data();
  if (err) return <p className="note">Could not load the data: {err}</p>;
  if (!db) return <p className="note">Loading.</p>;
  return (
    <div className="mprep mplan">
      <div className="dcard">
        <h3>Draft plan</h3>
        <ul>{DRAFT_SUMMARY.map((t, i) => <li key={i}>{t}</li>)}</ul>
      </div>
      {db.maps.map((m) => {
        const p = MAP_PLAN[m.id];
        if (!p) return null;
        return (
          <div key={m.id} className="dcard pl-map">
            <div className="pl-head">
              <img src={`/maps/leat12/${m.id}.webp`} alt="" />
              <div>
                <h2>{m.name} <span className={'tag ' + STANCE_CLASS[p.stance]}>{p.stance}</span></h2>
                <ul>{p.terrain.map((t, i) => <li key={i}>{t}</li>)}</ul>
              </div>
            </div>
            <div className="pl-plans">
              {p.plans.map((pl) => (
                <div key={pl.name} className="pl-plan">
                  <h4>{pl.name}</h4>
                  <div className="pl-civs">
                    {pl.civs.map((c) => {
                      const s = civScore(m, m.civs.find((x) => x.civ === c));
                      return <span key={c} className="cp-chip"><img src={icon(c)} alt="" />{c} <b style={{ color: col(s) }}>{s != null ? (s * 100).toFixed(0) : 'n/a'}</b></span>;
                    })}
                  </div>
                  <p>{pl.idea}</p>
                  {pl.builds?.length > 0 && (
                    <p className="pl-builds">Builds: {pl.builds.map((b, i) => <span key={b}>{i > 0 && ', '}<a href={`/academy/build-orders/${b}`} target="_blank" rel="noreferrer">{buildTitles[b] || BUILD_LABEL(b)}</a></span>)}</p>
                  )}
                  {(() => {
                    const v = vodsFor(m, pl.civs);
                    return v.length ? (
                      <div className="pl-vods">
                        <span className="dim">Watch (latest pro wins with VOD):</span>
                        {v.map((g, i) => (
                          <a key={i} href={g.vod_url.split(' ')[0]} target="_blank" rel="noreferrer">
                            <img src={icon(g.civ)} alt="" />{g.player} ({g.civ}) vs {g.oppCiv}, {g.date} ▶
                          </a>
                        ))}
                      </div>
                    ) : <p className="dim small">No pro VODs won with these civs on this map.</p>;
                  })()}
                </div>
              ))}
            </div>
            {p.avoid?.length > 0 && (
              <p className="pl-avoid"><span className="dim">Avoid:</span> {p.avoid.map((c) => {
                const s = civScore(m, m.civs.find((x) => x.civ === c));
                return <span key={c} className="pl-av"><img src={icon(c)} alt="" />{c} <b style={{ color: col(s) }}>{s != null ? (s * 100).toFixed(0) : ''}</b></span>;
              })}</p>
            )}
          </div>
        );
      })}
      <p className="note">First draft built from the data. Numbers are the map score from Civ Pool. Plans will be refined with build orders worked out for each map.</p>
    </div>
  );
}
