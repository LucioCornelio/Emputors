import { Link, useParams } from 'react-router-dom';
import { SHOW_MATCHES, statusOf, scoreOf, winnerOf, winsNeeded, headToHead, vodList, fmtDate, fmtTime } from '../../content/showmatches';
import { useCinzel, useNow, useLiveGames, civIcon, youtubeId } from './common';
import { Countdown, Crown, Portrait } from './parts';
import { DUEL } from '../../content/tournaments';
import './showmatches.css';

// Figure without background on the result hero (same cut-outs and framing as the tournament match pages).
// Portraits look left, so the left figure is mirrored; DUEL flip marks a portrait that looks right
function Figure({ player, won, side }) {
  const id = player.name.toLowerCase();
  const d = DUEL[id] || { zoom: 120, y: 0 };
  const flip = won || d.flipLose === undefined ? !!d.flip : d.flipLose;
  const style = {
    backgroundImage: `url(/clan/roster/cutouts/${id}_${won ? 'win' : 'lose'}.webp)`,
    backgroundSize: `auto ${d.zoom}%`,
    backgroundPosition: `${flip ? 'left' : 'right'} -${d.dx || 0}px top ${d.y}%`,
  };
  return <div className={'fig ' + (side === 0 ? 'l' : 'r') + (flip ? ' nf' : '')}><i style={style} /></div>;
}

const P_COLORS = ['#6f9bf0', '#e0675a'];

function Tape({ m }) {
  const max = Math.max(...m.tape.flatMap(([, a, b]) => [a, b])) * 1.05;
  return (
    <div className="box">
      <h2>Tale of the Tape</h2>
      <div className="note">{m.tapeSource}</div>
      <div className="tape-row" style={{ borderTop: 0, fontSize: 12, color: '#a0aab5', fontWeight: 700, letterSpacing: '.12em' }}>
        <span>{m.players[0].name}</span><span /><span /><span /><span style={{ textAlign: 'right' }}>{m.players[1].name}</span>
      </div>
      {m.tape.map(([k, a, b]) => (
        <div className="tape-row" key={k}>
          <span className={'v ' + (a >= b ? 'hi' : 'lo')}>{a}</span>
          <div className="bar l"><i style={{ width: `${(a / max) * 100}%`, background: a >= b ? '#3b6fd1' : '#2b3a5c' }} /></div>
          <span className="k">{k}</span>
          <div className="bar"><i style={{ width: `${(b / max) * 100}%`, background: b > a ? '#c0392b' : '#5a2a25' }} /></div>
          <span className={'v ' + (b > a ? 'hi' : 'lo')} style={{ textAlign: 'right' }}>{b}</span>
        </div>
      ))}
    </div>
  );
}

function HeadToHead({ m }) {
  const h = headToHead(m);
  const [a, b] = m.players;
  return (
    <div className="box">
      <h2>Head to head</h2>
      <div className="note">Every show match between {a.name} and {b.name}</div>
      {h.matches.length === 0 ? (
        <div style={{ color: '#a0aab5', fontSize: 14 }}>First show match between them.</div>
      ) : (
        <>
          <div className="h2hsum">
            <div><span>{a.name}</span><b style={{ color: h.series[0] >= h.series[1] ? '#ffd700' : '#7d8794' }}>{h.series[0]}</b></div>
            <div className="mid2"><small>Series</small><small>Games {h.games[0]} - {h.games[1]}</small></div>
            <div><b style={{ color: h.series[1] >= h.series[0] ? '#ffd700' : '#7d8794' }}>{h.series[1]}</b><span>{b.name}</span></div>
          </div>
          {h.matches.slice().reverse().map((x) => {
            const s = scoreOf(x);
            const w = winnerOf(x);
            const here = x.id === m.id;
            const row = (
              <>
                <span>{fmtDate(x.startAt, { weekday: undefined })}</span>
                <span className="cz" style={{ fontWeight: 900, color: '#fff' }}>{x.players[0].name} {s[0]} : {s[1]} {x.players[1].name}</span>
                <span style={{ color: here ? '#a0aab5' : '#ffd700' }}>{here ? 'This match' : `Won by ${x.players[w].name}`}</span>
              </>
            );
            return here
              ? <div className="h2hrow" key={x.id}>{row}</div>
              : <Link className="h2hrow" key={x.id} to={`/show-matches/${x.id}`}>{row}</Link>;
          })}
        </>
      )}
    </div>
  );
}

function Preview({ m, now, live, liveGames }) {
  const s = scoreOf(m, liveGames || []);
  const [a, b] = m.players;
  return (
    <>
      <div className="hero" style={{ backgroundImage: `url(${m.banner})` }}>
        <Portrait className="por l" player={a} side={0} />
        <Portrait className="por r" player={b} side={1} />
        <div className="mid">
          <img className="logo" src="/stream/showmatch/logo.webp" alt="Emputors" />
          <div className="tag">AOE2 SHOW MATCH</div>
          <div className="names">
            <div className="nm"><div className="n">{a.name}</div><div className="h">{[a.handle, a.elo && `${a.elo} Elo`].filter(Boolean).join(' · ')}</div></div>
            <div className="vsb">VS</div>
            <div className="nm"><div className="n">{b.name}</div><div className="h">{[b.handle, b.elo && `${b.elo} Elo`].filter(Boolean).join(' · ')}</div></div>
          </div>
          {!live && <Countdown to={m.startAt} now={now} />}
          {m.vod && <div className="btns" style={{ marginTop: live ? 20 : 0 }}><a className="btn ytb" href={m.vod} target="_blank" rel="noreferrer">Watch on YouTube</a></div>}
        </div>
      </div>
      {live && (
        <div className="livebar">
          <span className="badge b-live"><span className="dot" />Live</span>
          <span style={{ color: '#a0aab5', fontSize: 13 }}>Game {(liveGames || []).length + 1} in progress</span>
          <div className="sc">{a.name} <span style={{ color: P_COLORS[0] }}>{s[0]}</span><em>:</em><span style={{ color: P_COLORS[1] }}>{s[1]}</span> {b.name}</div>
        </div>
      )}
      <div className="strip">
        <div><small>Date</small><b>{fmtDate(m.startAt)}</b></div>
        <div><small>Start</small><b>{fmtTime(m.startAt) ? `${fmtTime(m.startAt)} (Madrid)` : 'To be confirmed'}</b></div>
        <div><small>Format</small><b>Best of {m.bestOf}</b></div>
        <div><small>Map</small><b>{m.maps.join(', ')}{m.maps.length === 1 ? ' only' : ''}</b></div>
        <div><small>Stream</small><b>YouTube</b></div>
      </div>
      <div className="cols">
        <div>{m.tape?.length > 0 && <Tape m={m} />}</div>
        <div>
          {a.odds != null && (
            <div className="box">
              <h2>Win probability</h2>
              <div className="note">AoE Buddy estimate</div>
              <div className="prob"><span style={{ color: P_COLORS[0] }}>{a.odds}%</span><span style={{ color: P_COLORS[1] }}>{b.odds}%</span></div>
              <div className="pbar"><i style={{ width: `${a.odds}%`, background: '#3b6fd1' }} /><i style={{ width: `${b.odds}%`, background: '#c0392b' }} /></div>
            </div>
          )}
          <HeadToHead m={m} />
          <div className="box">
            <h2>Rules</h2>
            <ul className="rules">{m.rules.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
          {m.casters?.length > 0 && (
            <div className="box">
              <h2>Casters</h2>
              {m.casters.map((c) => <div className="cast" key={c}><div className="av">{c[0]}</div><div>{c}</div></div>)}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function Result({ m }) {
  const w = winnerOf(m);
  const l = 1 - w;
  const s = scoreOf(m);
  const vods = vodList(m);
  const upset = m.players[w].odds < m.players[l].odds;
  const hasTime = m.games.some((g) => g.duration);
  const gameVod = (g) => youtubeId(vods[g.day || 0]?.url);
  const hasMap = m.games.some((g) => g.map);
  const hasVodAt = m.games.some((g) => g.vodAt && gameVod(g));
  const secs = (t) => t.split(':').reduce((a, x) => a * 60 + Number(x), 0);
  return (
    <>
      <div className="rhero cut" style={{ backgroundImage: `url(${m.banner})` }}>
        <Figure player={m.players[w]} won side={0} />
        <Figure player={m.players[l]} side={1} />
        <div className="mid">
          <Crown />
          <div className="tag" style={{ margin: '8px 0 6px' }}>WINNER</div>
          <div className="champ">{m.players[w].name}</div>
          <div className="frow">
            <span className="fn">{m.players[w].name}</span>
            <div className="final">{s[w]}<em>:</em>{s[l]}</div>
            <span className="fn lo">{m.players[l].name}</span>
          </div>
          <div className="meta" style={{ marginTop: 14 }}>
            {m.label ? `${m.label} · ` : ''}{fmtDate(m.startAt, { weekday: undefined })}{m.endAt ? ` to ${fmtDate(m.endAt, { weekday: undefined })}` : ''} · Best of {m.bestOf} · {m.maps.length > 2 ? `${m.maps.length} maps` : m.maps.join(', ') || 'Maps not recorded'}{upset ? ` · Upset (${m.players[w].odds}% odds)` : ''}
          </div>
        </div>
        {m.stickers?.[l] && <div className="stk"><img src={m.stickers[l]} alt="" /><small>NEW STICKER UNLOCKED</small></div>}
      </div>
      <div className="cols" style={{ marginTop: 24 }}>
        <div>
          <div className="box">
            <h2>Games</h2>
            <div className="note">Winner in bold</div>
            <div className="tscroll"><table className="games">
              <thead><tr><th>#</th>{hasMap && <th>Map</th>}<th style={{ textTransform: 'none' }}>{m.players[0].name}</th><th style={{ textTransform: 'none' }}>{m.players[1].name}</th><th>Winner</th>{hasTime && <th>Time</th>}{hasVodAt && <th>Watch</th>}</tr></thead>
              <tbody>
                {m.games.map((g, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    {hasMap && <td>{g.map || '-'}</td>}
                    {[0, 1].map((k) => <td key={k}><span className={'civ ' + (g.winner === k ? 'w' : 'l')}><img src={civIcon(g.civs[k])} alt="" />{g.civs[k]}</span></td>)}
                    <td><span className="wtag" style={{ color: P_COLORS[g.winner] }}>{m.players[g.winner].name}</span></td>
                    {hasTime && <td>{g.duration || '-'}</td>}
                    {hasVodAt && <td>{g.vodAt && gameVod(g) ? <a className="lk" href={`https://www.youtube.com/watch?v=${gameVod(g)}&t=${secs(g.vodAt)}s`} target="_blank" rel="noreferrer" style={{ whiteSpace: 'nowrap' }} title="Watch this game on YouTube">{vods.length > 1 && <small style={{ display: 'block', color: '#a0aab5' }}>{vods[g.day || 0].label}</small>}{g.vodAt}</a> : '-'}</td>}
                  </tr>
                ))}
              </tbody>
            </table></div>
          </div>
          <HeadToHead m={m} />
        </div>
        <div>
          <div className="box">
            <h2>{vods.length > 1 ? 'Full VODs' : 'Full VOD'}</h2>
            {m.casters?.length > 0 && <div className="note">Cast by {m.casters.join(' and ')}</div>}
            {vods.map((v, i) => {
              const id = youtubeId(v.url);
              return (
                <div key={i} style={{ marginTop: i ? 16 : 0 }}>
                  {v.label && <div className="note" style={{ margin: '0 0 6px' }}>{v.label}{v.date ? ` · ${fmtDate(v.date, { weekday: undefined })}` : ''}</div>}
                  <div className="vod" style={{ backgroundImage: `url(${m.banner})` }}>
                    {id
                      ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}`} title={`${m.players[0].name} vs ${m.players[1].name}${v.label ? ` (${v.label})` : ''}`} allow="encrypted-media; picture-in-picture" allowFullScreen />
                      : <div className="pending">VOD coming soon</div>}
                  </div>
                </div>
              );
            })}
            {m.vodNote && <div className="note" style={{ margin: '10px 0 0' }}>{m.vodNote}</div>}
          </div>
          {m.players.every((p) => p.elo) && (
            <div className="box">
              <h2>Pre-match tape</h2>
              <div className="note">{m.tapeSource}</div>
              <div className="kv"><span>Elo 1v1 ranked</span><span>{m.players.map((p, i) => <b key={i} style={{ color: i === w ? '#ffd700' : '#7d8794' }}>{i ? ' · ' : ''}{p.elo}</b>)}</span></div>
              <div className="kv"><span>Win probability</span><span>{m.players.map((p, i) => <b key={i} style={{ color: i === w ? '#ffd700' : '#7d8794' }}>{i ? ' · ' : ''}{p.odds}%</b>)}</span></div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default function ShowMatchPage() {
  useCinzel();
  const { matchId } = useParams();
  const now = useNow();
  const m = SHOW_MATCHES.find((x) => x.id === matchId);
  const status = m ? statusOf(m, now) : null;
  const liveGames = useLiveGames(m?.stateId, status === 'live', m?.maps[0]);

  if (!m) {
    return <div className="smx"><p className="sub">Show match not found. <Link to="/show-matches" style={{ color: '#ffd700' }}>Back to Show Matches</Link></p></div>;
  }
  // While live, a finished series in the overlay state is shown as the result straight away
  const liveDone = status === 'live' && liveGames && winnerOf(m, liveGames) !== null && liveGames.length >= winsNeeded(m);
  return (
    <div className="smx">
      <div className="crumb"><Link to="/show-matches">Show Matches</Link> / <b>{m.label ? `${m.label}: ` : ''}{m.players[0].name} vs {m.players[1].name}</b></div>
      {status === 'finished' || liveDone
        ? <Result m={liveDone ? { ...m, games: liveGames } : m} />
        : <Preview m={m} now={now} live={status === 'live'} liveGames={liveGames} />}
    </div>
  );
}
