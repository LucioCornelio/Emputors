import { useState } from 'react';
import { patchOf, useLeat12Data } from './data';
import { OBSERVATIONS, PATTERNS } from '../../../content/leat12/observations';
import { PLANS } from '../../../content/leat12/plans';

// Map Plan (under construction): homework first. A list of pro VODs per map to watch and take notes on;
// the strategies per map will be rebuilt from those notes. Notes are kept in this browser (localStorage).
const icon = (c) => `/civs/${c.toLowerCase()}.png`;
const STUDY_TAGS = ['Strong in both', 'Strong with pros', 'Pros only'];
const MAX_CIVS = 4;
const VODS_PER_CIV = 2;
const MAX_TRAPS = 2;
const STORE = 'leat12-homework';
const QUESTIONS = 'Opening and first units, when they went up to Feudal and Castle, where they took wood and gold, and what decided the game.';

const loadNotes = () => { try { return JSON.parse(localStorage.getItem(STORE) || '{}'); } catch { return {}; } };

// Twitch VODs usually expire after 60 days; links that Liquipedia gives to two different matches are suspect
const TWITCH_DAYS = 60;
const isOldTwitch = (url, date) => url.includes('twitch.tv') && (Date.now() - new Date(date)) / 86400000 > TWITCH_DAYS;

function homework(map, notes) {
  const vodGames = map.games.filter((g) => g.vod_url && g.civ1 !== g.civ2);
  const urlCount = {};
  vodGames.forEach((g) => { const u = g.vod_url.split(' ')[0]; urlCount[u] = (urlCount[u] || 0) + 1; });
  const risk = (g) => { const u = g.vod_url.split(' ')[0]; return (isOldTwitch(u, g.date) ? 2 : 0) + (urlCount[u] > 1 ? 1 : 0); };
  const side = (g, civ) => (g.civ1 === civ ? '1' : '2');
  const allGames = (civ, won) => vodGames
    .filter((g) => (g.civ1 === civ || g.civ2 === civ) && (g.winner === side(g, civ)) === won)
    .map((g) => {
      const me = side(g, civ); const op = me === '1' ? '2' : '1';
      const u = g.vod_url.split(' ')[0];
      return { key: `${map.id}|${g.date}|${g['p' + me]}|${g['p' + op]}|${civ}`, date: g.date, civ, player: g['p' + me], oppCiv: g['civ' + op], opp: g['p' + op], tournament: g.tournament, url: u, won, risk: risk(g), oldTwitch: isOldTwitch(u, g.date), shared: urlCount[u] > 1 };
    })
    .filter((g) => (!notes[g.key]?.broken || notes[g.key]?.text) && !(OBSERVATIONS[map.id] || []).some((o) => o.date === g.date && o.player === g.player))
    .sort((a, b) => a.risk - b.risk || b.date.localeCompare(a.date));
  // Show n games still to watch; watched ones stay on the list, so ticking one brings in the next (optional) VOD
  const pickGames = (civ, wonList, n) => {
    const pool = wonList.flatMap((won) => allGames(civ, won));
    const out = []; let open = 0;
    for (const g of pool) {
      if (open >= n) break;
      out.push({ ...g, extra: out.length >= n });
      if (!notes[g.key]?.done) open += 1;
    }
    return { games: out, more: pool.length > out.length };
  };
  // With plans for this map, the homework follows the plan civs; without, the civs that do well
  const plans = (PLANS[map.id] || []).map((p) => p.civ);
  const studyCivs = plans.length
    ? plans.map((civ) => map.civs.find((c) => c.civ === civ)).filter((c) => c && c.vods > 0)
    : map.civs.filter((c) => STUDY_TAGS.includes(c.tag) && c.vods > 0).sort((a, b) => b.adj - a.adj).slice(0, MAX_CIVS);
  const study = studyCivs
    .map((c) => ({ civ: c.civ, tag: c.tag, record: `${c.wins}-${c.picks - c.wins}`, ...pickGames(c.civ, [true, false], VODS_PER_CIV) }))
    .filter((x) => x.games.length);
  const traps = map.civs.filter((c) => c.tag === 'Trap' && c.vods > 0 && !plans.includes(c.civ)).sort((a, b) => b.picks - a.picks).slice(0, MAX_TRAPS)
    .map((c) => ({ civ: c.civ, tag: c.tag, record: `${c.wins}-${c.picks - c.wins}`, ...pickGames(c.civ, [false], 1) }))
    .filter((x) => x.games.length);
  return { study, traps };
}

export default function MapPlan() {
  const { db, err } = useLeat12Data();
  const [notes, setNotes] = useState(loadNotes);
  const [copied, setCopied] = useState(false);
  const save = (key, patch) => {
    const next = { ...notes, [key]: { ...notes[key], ...patch } };
    setNotes(next); localStorage.setItem(STORE, JSON.stringify(next));
  };
  if (err) return <p className="note">Could not load the data: {err}</p>;
  if (!db) return <p className="note">Loading.</p>;

  const plans = db.maps.map((m) => ({ map: m, ...homework(m, notes) }));
  const copyAll = () => {
    const byMap = {};
    Object.entries(notes).forEach(([k, v]) => {
      if (!v?.text && !v?.done && !v?.broken) return;
      const [mapId, date, player, opp, civ] = k.split('|');
      (byMap[mapId] ||= []).push(`- ${date} ${player} (${civ}) vs ${opp}: ${v.broken ? '[VOD broken] ' : ''}${v.text || '(watched, no notes)'}`);
    });
    const lines = db.maps.filter((m) => byMap[m.id]).flatMap((m) => [`## ${m.name}`, ...byMap[m.id].sort(), '']);
    navigator.clipboard.writeText(lines.join('\n') || 'No notes yet.').then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };

  return (
    <div className="mprep mplan">
      <div className="dcard">
        <h3>Map Plan <span className="uc">Under Construction</span></h3>
        <p>The plans per map will be rebuilt from what the pros really did. First, homework: watch these VODs and note what the winner did. {QUESTIONS}</p>
        <p className="dim small">For each map: the civs that do well there (latest pro wins with VOD, then their losses) and the traps (one loss, to see why they lose). Tick a VOD as watched and the next one for that civ appears, until there are no more. Notes stay in this browser; use Copy my notes to send them over.</p>
        <button className="cbtn" onClick={copyAll}>{copied ? 'Copied' : 'Copy my notes'}</button>
      </div>
      {plans.map(({ map, study, traps }) => {
        const all = [...study, ...traps].flatMap((x) => x.games);
        const done = all.filter((g) => notes[g.key]?.done).length;
        return (
          <div key={map.id} className="dcard pl-map">
            <div className="pl-head">
              <img src={`/maps/leat12/${map.id}.webp`} alt="" />
              <div>
                <h2>{map.name} <span className="dim pl-count">{done} of {all.length} watched</span></h2>
                {!all.length && <p className="dim small">No VODs for the strong civs on this map.</p>}
              </div>
            </div>
            {(PLANS[map.id] || []).length > 0 && (
              <div className="hw-block obs">
                <h4>My plans</h4>
                <ol className="pl-plans">
                  {PLANS[map.id].map((p) => (
                    <li key={p.civ}><img src={icon(p.civ)} alt="" /><b>{p.civ}</b>{p.note && <span> {p.note}</span>}{p.build && <> <a href={`/academy/build-orders/${p.build}`}>Build order ▶</a></>}</li>
                  ))}
                </ol>
              </div>
            )}
            {(OBSERVATIONS[map.id] || []).length > 0 && (
              <div className="hw-block obs">
                <h4>Seen in the VODs</h4>
                {PATTERNS[map.id] && <p className="obs-pattern">{PATTERNS[map.id]}</p>}
                <ul>
                  {OBSERVATIONS[map.id].map((o, i) => (
                    <li key={i}><img src={icon(o.civ)} alt="" /><b>{o.civ}</b> <span className="dim">{o.player} vs {o.opp} ({o.oppCiv}), {o.date}{o.won ? '' : ', loss'}:</span> {o.text}</li>
                  ))}
                </ul>
              </div>
            )}
            {[[(PLANS[map.id] || []).length ? 'VODs of my plan civs' : 'Civs that do well', study], ['Traps: why do they lose? (to ban them or punish them)', traps]].map(([title, list]) => list.length > 0 && (
              <div key={title} className="hw-block">
                <h4>{title}</h4>
                {list.map((x) => [...x.games.map((g) => (
                  <div key={g.key} className={'hw-item' + (notes[g.key]?.done ? ' done' : '')}>
                    <label className="hw-check"><input type="checkbox" checked={!!notes[g.key]?.done} onChange={(e) => save(g.key, { done: e.target.checked })} /></label>
                    <div className="hw-main">
                      <div className="hw-line">
                        <img src={icon(g.civ)} alt="" /><b>{g.civ}</b> <span className="dim">({x.record} with pros)</span>
                        {g.extra && <span className="hw-extra">optional</span>}
                        <span>{g.player} vs {g.opp} ({g.oppCiv}), <span className={g.won ? 'win' : 'loss'}>{g.won ? 'win' : 'loss'}</span></span>
                        <span className="dim">{g.date}, {g.tournament}, update {patchOf(db.patches, g.date)?.id || 'older'}</span>
                        <a href={g.url} target="_blank" rel="noreferrer">Watch ▶</a>
                        {g.oldTwitch && <span className="hw-warn" title="Twitch deletes most VODs after 60 days">old Twitch link, may be gone</span>}
                        {g.shared && <span className="hw-warn" title="Liquipedia gives this same link to another match on this map">link shared with another match, may be wrong</span>}
                        <button className="linkbtn" onClick={() => save(g.key, { broken: !notes[g.key]?.broken })}>{notes[g.key]?.broken ? 'Link works after all' : 'Link broken: give me another'}</button>
                      </div>
                      <textarea placeholder="What did they do?" value={notes[g.key]?.text || ''} onChange={(e) => save(g.key, { text: e.target.value })} rows={2} />
                    </div>
                  </div>
                )), x.games.every((g) => notes[g.key]?.done) && !x.more && (
                  <p key={x.civ + '-end'} className="hw-end">No more VODs of {x.civ} on {map.name}.</p>
                )])}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
