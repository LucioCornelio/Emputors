import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import { BO, PLAY_ALL, MAP_POOL, rowGames } from '../../content/masterOfPuppets';
import { fmtTime } from '../../content/tournaments';

// Log match tab of a live tournament (Master of Puppets): date, VOD link and, for every game, map, civs, winner and the minute in the VOD.
// Members of the two teams can log a new match; only admins can change a match already logged (RLS on match_results says the same).
// The tab disappears when the tournament is finished (page decides).

const today = () => new Date().toISOString().slice(0, 10);
const emptyGame = (i) => ({ map: i === 0 ? 'Arabia' : '', winner: '', time: '', civs: {} });

// "42:34", "1:02:10" or "42" (minutes) to seconds; '' = no minute; NaN = not valid
function parseTime(s) {
  const v = (s || '').trim();
  if (!v) return null;
  if (/^\d+$/.test(v)) return Number(v) * 60;
  const p = v.split(':');
  if (p.length < 2 || p.length > 3 || p.some((x) => !/^\d+$/.test(x))) return NaN;
  const n = p.map(Number);
  if (n.slice(1).some((x) => x > 59)) return NaN;
  return p.length === 2 ? n[0] * 60 + n[1] : n[0] * 3600 + n[1] * 60 + n[2];
}

export default function LogMatch({ t, role, nick, reload }) {
  const isAdmin = role === 'admin';
  const [params, setParams] = useSearchParams();
  const [civList, setCivList] = useState([]);
  const [matchId, setMatchId] = useState(params.get('match') || '');
  const [saved, setSaved] = useState(null);

  useEffect(() => {
    fetch('/techtree.json').then((r) => r.json()).then((d) => d?.civs && setCivList(Object.keys(d.civs).sort())).catch(() => console.error('Could not load techtree.json'));
  }, []);

  const choices = t.matches.filter((m) => m.stage === 'group' || ((t.groupDone || isAdmin) && m.names.a && m.names.b));
  const m = t.matches.find((x) => x.id === matchId && choices.includes(x));
  const pick = (id) => { setMatchId(id); setSaved(null); const p = new URLSearchParams(params); if (id) p.set('match', id); else p.delete('match'); setParams(p, { replace: true }); };

  return (
    <div className="box lm">
      <div className="lm-top one">
        <label>Match
          <select value={matchId} onChange={(e) => pick(e.target.value)}>
            <option value="">Choose a match</option>
            {choices.map((x) => <option key={x.id} value={x.id}>{x.round}: {x.names.a} vs {x.names.b}{x.row ? ' (logged)' : ''}</option>)}
          </select>
        </label>
      </div>
      {!t.groupDone && !isAdmin && <p className="note">The play-off matches can be logged once the six group stage matches are in.</p>}
      {/* A new form for every match (and after every save), filled with what is logged */}
      {m && <MatchForm key={`${m.id}-${m.row?.id || 'new'}-${m.row?.created_at || ''}`} t={t} m={m} civList={civList} isAdmin={isAdmin} nick={nick} reload={reload} onSaved={setSaved} />}
      {saved && <p className="lm-saved">{saved}</p>}
    </div>
  );
}

// Form state at start: the logged match, or an empty one
function initial(m, bo) {
  const row = m.row;
  if (!row) return { date: today(), vod: '', games: Array.from({ length: bo }, (_, i) => emptyGame(i)) };
  const g = rowGames(row).map((x) => ({ map: x.map, winner: x.winner, time: x.t == null ? '' : fmtTime(x.t), civs: { ...(x.civs || {}) } }));
  return { date: row.played_on || '', vod: row.youtube_link || '', games: [...g, ...Array.from({ length: Math.max(0, bo - g.length) }, (_, i) => emptyGame(g.length + i))] };
}

function MatchForm({ t, m, civList, isAdmin, nick, reload, onSaved }) {
  const row = m.row;
  const bo = BO[m.stage];
  const A = t.teams.find((x) => x.id === m.a), B = t.teams.find((x) => x.id === m.b);
  const [start] = useState(() => initial(m, bo));
  const [date, setDate] = useState(start.date);
  const [vod, setVod] = useState(start.vod);
  const [games, setGames] = useState(start.games);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  // Who picks a civ: one civ per team in the group stage (1v1 with coaching), one per player in the play-offs (2v2)
  const civSlots = (team) => (m.stage === 'group' ? [{ key: team.name, label: team.name }] : team.players.map((p) => ({ key: p.name, label: p.name })));

  const inTeam = (team) => team?.players.some((p) => p.discord === nick);
  const canLog = isAdmin || inTeam(A) || inTeam(B);
  const locked = row && !isAdmin;

  const setGame = (i, patch) => setGames((gs) => gs.map((g, k) => (k === i ? { ...g, ...patch } : g)));
  const setCiv = (i, key, civ) => setGames((gs) => gs.map((g, k) => (k === i ? { ...g, civs: { ...g.civs, [key]: civ } } : g)));

  // Checks the form and returns the row to save, or a message
  const build = () => {
    if (!date) return 'Set the date of the match.';
    const keys = [...civSlots(A), ...civSlots(B)].map((s) => s.key);
    const used = games.filter((g) => g.map || g.winner || g.time || Object.values(g.civs).some(Boolean));
    if (games.slice(0, used.length).some((g) => !used.includes(g))) return 'Fill the games in order, without leaving an empty game in between.';
    const need = Math.floor(bo / 2) + 1;
    let wa = 0, wb = 0;
    for (let i = 0; i < used.length; i++) {
      const g = used[i];
      if (!g.map || !g.winner) return `Game ${i + 1}: choose the map and the winner.`;
      if (keys.some((k) => !g.civs[k])) return `Game ${i + 1}: choose every civ.`;
      if (Number.isNaN(parseTime(g.time))) return `Game ${i + 1}: write the minute as 42:34 or 1:02:10.`;
      if (!PLAY_ALL[m.stage] && (wa === need || wb === need)) return `The series was already won before game ${i + 1}.`;
      if (g.winner === A.name) wa++; else wb++;
    }
    if (PLAY_ALL[m.stage] ? used.length !== bo : (wa < need && wb < need)) {
      return PLAY_ALL[m.stage] ? `All ${bo} games are played in the group stage: fill the ${bo}.` : `Best of ${bo}: one team must win ${need} games.`;
    }
    return {
      team_a: A.name, team_b: B.name, score_a: wa, score_b: wb, stage: m.stage, played_on: date, youtube_link: vod.trim() || null,
      games: used.map((g) => ({ map: g.map, winner: g.winner, t: parseTime(g.time), civs: Object.fromEntries(keys.map((k) => [k, g.civs[k]])) })),
      submitted_by: nick,
    };
  };

  const save = async (payload) => {
    setBusy(true);
    const res = row
      ? await supabase.from('match_results').update(payload).eq('id', row.id)
      : await supabase.from('match_results').insert([payload]);
    setBusy(false);
    if (res.error) { setMsg({ bad: true, text: 'Could not save: ' + res.error.message }); return; }
    onSaved(row ? 'Match updated.' : 'Match logged.');
    await reload();
  };
  const submit = () => { const p = build(); if (typeof p === 'string') setMsg({ bad: true, text: p }); else save(p); };
  // Admin only: walkover, the winner takes the series without games
  const walkover = (team) => {
    const need = PLAY_ALL[m.stage] ? bo : Math.floor(bo / 2) + 1;
    save({ team_a: A.name, team_b: B.name, score_a: team === A ? need : 0, score_b: team === B ? need : 0, stage: m.stage, played_on: date || today(), youtube_link: null, games: [], submitted_by: nick });
  };

  const opts = useMemo(() => civList.map((c) => <option key={c} value={c}>{c}</option>), [civList]);

  return (
    <>
      <div className="lm-top two">
        <label>Date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        <label>YouTube video (whole match)<input type="url" placeholder="https://www.youtube.com/watch?v=..." value={vod} onChange={(e) => setVod(e.target.value)} /></label>
      </div>
        <>
          <p className="note">{PLAY_ALL[m.stage] ? `Group stage, Play All 3: log the three games. One civ per team.` : `Best of ${bo}: log the games until one team wins ${Math.floor(bo / 2) + 1}. One civ per player.`} Minute = where the game starts in the video (42:34 or 1:02:10); leave it empty if the game is not in the video.</p>
          {games.map((g, i) => (
            <div className="lm-g" key={i}>
              <div className="lm-n">Game {i + 1}{!PLAY_ALL[m.stage] && i >= Math.floor(bo / 2) + 1 && <small>if needed</small>}</div>
              <select value={g.map} onChange={(e) => setGame(i, { map: e.target.value })}>
                <option value="">Map</option>
                {MAP_POOL.map((x) => <option key={x} value={x}>{x}</option>)}
              </select>
              {[A, B].map((team, side) => (
                <div key={team.id} className={'lm-civs ' + (side ? 'b' : 'a')}>
                  {civSlots(team).map((s) => (
                    <select key={s.key} value={g.civs[s.key] || ''} onChange={(e) => setCiv(i, s.key, e.target.value)} title={s.label}>
                      <option value="">{s.label}: civ</option>
                      {opts}
                    </select>
                  ))}
                </div>
              ))}
              <select value={g.winner} onChange={(e) => setGame(i, { winner: e.target.value })} className={g.winner ? (g.winner === A.name ? 'wa' : 'wb') : ''}>
                <option value="">Winner</option>
                <option value={A.name}>{A.name}</option>
                <option value={B.name}>{B.name}</option>
              </select>
              <input className="lm-t" placeholder="Minute" value={g.time} onChange={(e) => setGame(i, { time: e.target.value })} />
            </div>
          ))}
          <div className="lm-foot">
            <div>
              {locked && <span className="bad">This match is already logged. Only admins can change it.</span>}
              {!canLog && !locked && <span className="bad">Only players of {A.name} or {B.name} can log this match.</span>}
              {msg && <span className={msg.bad ? 'bad' : 'ok'}>{msg.text}</span>}
            </div>
            <div className="lm-btns">
              {isAdmin && <><button className="ghost" disabled={busy} onClick={() => walkover(A)}>Walkover {A.name}</button><button className="ghost" disabled={busy} onClick={() => walkover(B)}>Walkover {B.name}</button></>}
              <button className="go" disabled={busy || locked || !canLog} onClick={submit}>{busy ? 'Saving' : row ? 'Save changes' : 'Log match'}</button>
            </div>
          </div>
        </>
    </>
  );
}
