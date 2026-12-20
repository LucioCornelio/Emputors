import { Link, useParams } from 'react-router-dom';
import { SHOW_MATCHES, statusOf, scoreOf, winnerOf, winsNeeded, headToHead, fmtDate, fmtTime } from '../../content/showmatches';
import { useCinzel, useNow, useLiveGames, civIcon, youtubeId } from './common';
import { Countdown, Crown, Portrait } from './parts';
import './showmatches.css';

const P_COLORS = ['#6f9bf0', '#e0675a'];

function Tape({ m }) {
  const max = Math.max(...m.tape.flatMap(([, a, b]) => [a, b])) * 1.05;
  return (
    <div className="box">
      <h2>Tale of the Tape</h2>
      <div className="note">{m.tapeSource}</div>
      <div className="tape-row" style={{ borderTop: 0, fontSize: 12, color: '#a0aab5', fontWeight: 700, letterSpacing: '.12em' }}>
        <span>{m.players[0].name.toUpperCase()}</span><span /><span /><span /><span style={{ textAlign: 'right' }}>{m.players[1].name.toUpperCase()}</span>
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
  const yt = youtubeId(m.vod);
  const upset = m.players[w].odds < m.players[l].odds;
  const civsOf = (i) => m.games.map((g) => ({ civ: g.civs[i], won: g.winner === i }));
  const hasTime = m.games.some((g) => g.duration);
  const hasVodAt = yt && m.games.some((g) => g.vodAt);
  const secs = (t) => t.split(':').reduce((a, x) => a * 60 + Number(x), 0);
  return (
    <>
      <div className="rhero" style={{ backgroundImage: `url(${m.banner})` }}>
        <Portrait className="win" player={m.players[w]} side={0} />
        <Portrait className="lose" player={m.players[l]} kind="lose" side={1} />
        <div className="mid">
          <Crown />
          <div className="tag" style={{ margin: '8px 0 6px' }}>WINNER</div>
          <div className="champ">{m.players[w].name}</div>
          <div className="final">{s[w]}<em>:</em>{s[l]}</div>
          <div className="fnames"><span>{m.players[w].name}</span><span>{m.players[l].name}</span></div>
          <div className="meta" style={{ marginTop: 14 }}>
            {fmtDate(m.startAt, { weekday: undefined })} · Best of {m.bestOf} · {m.maps.length > 2 ? `${m.maps.length} maps` : m.maps.join(', ')}{upset ? ` · Upset (${m.players[w].odds}% odds)` : ''}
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
              <thead><tr><th>#</th><th>Map</th><th>{m.players[0].name}</th><th>{m.players[1].name}</th><th>Winner</th>{hasTime && <th>Time</th>}{hasVodAt && <th>Watch</th>}</tr></thead>
              <tbody>
                {m.games.map((g, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{g.map}</td>
                    {[0, 1].map((k) => <td key={k}><span className={'civ ' + (g.winner === k ? 'w' : 'l')}><img src={civIcon(g.civs[k])} alt="" />{g.civs[k]}</span></td>)}
                    <td><span className="wtag" style={{ color: P_COLORS[g.winner] }}>{m.players[g.winner].name}</span></td>
                    {hasTime && <td>{g.duration || '-'}</td>}
                    {hasVodAt && <td>{g.vodAt ? <a className="lk" href={`https://www.youtube.com/watch?v=${yt}&t=${secs(g.vodAt)}s`} target="_blank" rel="noreferrer" style={{ whiteSpace: 'nowrap' }} title="Watch this game on YouTube">{g.vodAt}</a> : '-'}</td>}
                  </tr>
                ))}
              </tbody>
            </table></div>
          </div>
          <div className="box">
            <h2>Civs played</h2>
            <div className="civsum">
              {[w, l].map((i) => (
                <div key={i}>
                  <h4>{m.players[i].name}</h4>
                  <div className="row">{civsOf(i).map(({ civ, won }) => <img key={civ} className={won ? '' : 'lost'} src={civIcon(civ)} alt={civ} title={civ} />)}</div>
                </div>
              ))}
            </div>
            <div className="note" style={{ margin: '12px 0 0' }}>Green border: won with it. Red: lost.</div>
          </div>
          <HeadToHead m={m} />
        </div>
        <div>
          <div className="box">
            <h2>Full VOD</h2>
            {m.casters?.length > 0 && <div className="note">Cast by {m.casters.join(' and ')}</div>}
            <div className="vod" style={{ backgroundImage: `url(${m.banner})` }}>
              {yt
                ? <iframe src={`https://www.youtube-nocookie.com/embed/${yt}`} title={`${m.players[0].name} vs ${m.players[1].name}`} allow="encrypted-media; picture-in-picture" allowFullScreen />
                : <div className="pending">VOD coming soon</div>}
            </div>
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
      <div className="crumb"><Link to="/show-matches">Show Matches</Link> / <b>{m.players[0].name} vs {m.players[1].name}</b></div>
      {status === 'finished' || liveDone
        ? <Result m={liveDone ? { ...m, games: liveGames } : m} />
        : <Preview m={m} now={now} live={status === 'live'} liveGames={liveGames} />}
    </div>
  );
}
