import { useState } from 'react';
import { patchOf, useLeat12Data } from './data';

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

function homework(map) {
  const vodGames = map.games.filter((g) => g.vod_url && g.civ1 !== g.civ2);
  const side = (g, civ) => (g.civ1 === civ ? '1' : '2');
  const pickGames = (civ, won, n) => vodGames
    .filter((g) => (g.civ1 === civ || g.civ2 === civ) && (g.winner === side(g, civ)) === won)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, n)
    .map((g) => {
      const me = side(g, civ); const op = me === '1' ? '2' : '1';
      return { key: `${map.id}|${g.date}|${g['p' + me]}|${g['p' + op]}|${civ}`, date: g.date, civ, player: g['p' + me], oppCiv: g['civ' + op], opp: g['p' + op], tournament: g.tournament, url: g.vod_url.split(' ')[0], won };
    });
  const study = map.civs.filter((c) => STUDY_TAGS.includes(c.tag) && c.vods > 0).sort((a, b) => b.adj - a.adj).slice(0, MAX_CIVS)
    .map((c) => ({ civ: c.civ, tag: c.tag, record: `${c.wins}-${c.picks - c.wins}`, games: pickGames(c.civ, true, VODS_PER_CIV) }))
    .filter((x) => x.games.length);
  const traps = map.civs.filter((c) => c.tag === 'Trap' && c.vods > 0).sort((a, b) => b.picks - a.picks).slice(0, MAX_TRAPS)
    .map((c) => ({ civ: c.civ, tag: c.tag, record: `${c.wins}-${c.picks - c.wins}`, games: pickGames(c.civ, false, 1) }))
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

  const plans = db.maps.map((m) => ({ map: m, ...homework(m) }));
  const copyAll = () => {
    const lines = [];
    plans.forEach(({ map, study, traps }) => {
      const items = [...study, ...traps].flatMap((x) => x.games).filter((g) => notes[g.key]?.text || notes[g.key]?.done);
      if (!items.length) return;
      lines.push(`## ${map.name}`);
      items.forEach((g) => lines.push(`- ${g.date} ${g.player} (${g.civ}) vs ${g.opp} (${g.oppCiv}), ${g.won ? 'win' : 'loss'}: ${notes[g.key]?.text || '(watched, no notes)'}`));
      lines.push('');
    });
    navigator.clipboard.writeText(lines.join('\n') || 'No notes yet.').then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };

  return (
    <div className="mprep mplan">
      <div className="dcard">
        <h3>Map Plan <span className="uc">Under Construction</span></h3>
        <p>The plans per map will be rebuilt from what the pros really did. First, homework: watch these VODs and note what the winner did. {QUESTIONS}</p>
        <p className="dim small">For each map: the civs that do well there (latest pro wins with VOD) and the traps (one loss, to see why they lose). Notes stay in this browser; use Copy my notes to send them over.</p>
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
            {[['Civs that do well', study], ['Traps: why do they lose?', traps]].map(([title, list]) => list.length > 0 && (
              <div key={title} className="hw-block">
                <h4>{title}</h4>
                {list.map((x) => x.games.map((g) => (
                  <div key={g.key} className={'hw-item' + (notes[g.key]?.done ? ' done' : '')}>
                    <label className="hw-check"><input type="checkbox" checked={!!notes[g.key]?.done} onChange={(e) => save(g.key, { done: e.target.checked })} /></label>
                    <div className="hw-main">
                      <div className="hw-line">
                        <img src={icon(g.civ)} alt="" /><b>{g.civ}</b> <span className="dim">({x.record} with pros)</span>
                        <span>{g.player} vs {g.opp} ({g.oppCiv}), <span className={g.won ? 'win' : 'loss'}>{g.won ? 'win' : 'loss'}</span></span>
                        <span className="dim">{g.date}, {g.tournament}, update {patchOf(db.patches, g.date)?.id || 'older'}</span>
                        <a href={g.url} target="_blank" rel="noreferrer">Watch ▶</a>
                      </div>
                      <textarea placeholder="What did they do?" value={notes[g.key]?.text || ''} onChange={(e) => save(g.key, { text: e.target.value })} rows={2} />
                    </div>
                  </div>
                )))}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
