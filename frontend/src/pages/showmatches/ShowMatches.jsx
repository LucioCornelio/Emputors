import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { SHOW_MATCHES, statusOf, scoreOf, winnerOf, titleHolder, playerRecords, fmtDate, fmtTime } from '../../content/showmatches';
import { useCinzel, useNow } from './common';
import { Countdown } from './parts';
import './showmatches.css';

const INTRO = 'One on one challenges between Emputors players, cast live on YouTube. The winner holds the title until the next challenge.';

function Overview({ now }) {
  const holder = titleHolder();
  const upcoming = SHOW_MATCHES.filter((m) => statusOf(m, now) !== 'finished').sort((a, b) => new Date(a.startAt) - new Date(b.startAt));
  const next = upcoming[0];
  const past = SHOW_MATCHES.filter((m) => statusOf(m, now) === 'finished').sort((a, b) => new Date(b.startAt) - new Date(a.startAt));

  return (
    <>
      {next ? (
        <div className="feat" style={{ backgroundImage: `url(${next.banner})` }}>
          <div className="por l" style={{ backgroundImage: `url(${next.players[0].win})` }} />
          <div className="por r" style={{ backgroundImage: `url(${next.players[1].win})` }} />
          <div className="mid">
            <span className={'badge ' + (statusOf(next, now) === 'live' ? 'b-live' : 'b-gold')}>{statusOf(next, now) === 'live' ? 'Live now' : 'Next show match'}</span>
            <div className="vs" style={{ marginTop: 12 }}>{next.players[0].name.toUpperCase()}<em>VS</em>{next.players[1].name.toUpperCase()}</div>
            <div className="meta">{fmtDate(next.startAt, { weekday: 'long', month: 'long' })} · {fmtTime(next.startAt)} (Madrid) · Best of {next.bestOf} · {next.maps.join(', ')}</div>
            {statusOf(next, now) === 'upcoming' && <Countdown to={next.startAt} now={now} />}
            <div className="btns" style={{ marginTop: 6 }}><Link className="btn gold" to={`/show-matches/${next.id}`}>Match preview</Link></div>
          </div>
        </div>
      ) : (
        <div className="holder">
          {holder ? (
            <div className="hcard" style={{ backgroundImage: `url(${holder.match.banner})` }}>
              <div className="pp" style={{ backgroundImage: `url(${holder.player.win})` }} />
              <div className="tx">
                <span className="badge b-gold">Title holder</span>
                <div className="cz" style={{ fontWeight: 900, fontSize: 36, color: '#ffd700', marginTop: 8 }}>{holder.player.name.toUpperCase()}</div>
                <div style={{ color: '#cdbb95', fontSize: 13 }}>Since {fmtDate(holder.since, { weekday: undefined })} · Defences: {holder.defences}</div>
              </div>
            </div>
          ) : <div />}
          <div className="next">
            <div className="sec" style={{ marginBottom: 10 }}>Next show match</div>
            <div className="q">{holder ? holder.player.name.toUpperCase() : '???'}<em>VS</em>???</div>
            <div className="meta" style={{ marginTop: 10 }}>Challenger to be announced</div>
          </div>
        </div>
      )}

      {past.length > 0 && <div className="sec">Latest results</div>}
      <div className="grid">
        {past.map((m) => {
          const w = winnerOf(m);
          const s = scoreOf(m);
          return (
            <Link className="card" key={m.id} to={`/show-matches/${m.id}`}>
              <div className="mini" style={{ backgroundImage: `url(${m.banner})` }}>
                <span className="badge b-gold">Bo{m.bestOf} · {m.maps.join(', ')}</span>
                <div className={'p' + (w === 0 ? '' : ' lose')} style={{ backgroundImage: `url(${w === 0 ? m.players[0].win : m.players[0].lose})` }} />
                <div className={'p' + (w === 1 ? '' : ' lose')} style={{ backgroundImage: `url(${w === 1 ? m.players[1].win : m.players[1].lose})` }} />
                <div className="sc">{s[0]} : {s[1]}</div>
              </div>
              <div className="body">
                <h3>{m.players[0].name} vs {m.players[1].name}</h3>
                <p>{fmtDate(m.startAt, { weekday: undefined })} · Best of {m.bestOf} · {m.maps.join(', ')}</p>
                <div className="res"><span>Winner: <b>{m.players[w].name}</b></span><span style={{ color: '#ffd700' }}>Result</span></div>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}

const STATUS_LABEL = { upcoming: 'Upcoming', live: 'Live', finished: 'Finished' };

function Register({ now }) {
  const navigate = useNavigate();
  const [player, setPlayer] = useState('');
  const [status, setStatus] = useState('');
  const [year, setYear] = useState('');
  const players = useMemo(() => [...new Set(SHOW_MATCHES.flatMap((m) => m.players.map((p) => p.name)))].sort(), []);
  const years = useMemo(() => [...new Set(SHOW_MATCHES.map((m) => new Date(m.startAt).getFullYear()))].sort((a, b) => b - a), []);
  const rows = SHOW_MATCHES
    .filter((m) => !player || m.players.some((p) => p.name === player))
    .filter((m) => !status || statusOf(m, now) === status)
    .filter((m) => !year || new Date(m.startAt).getFullYear() === Number(year))
    .sort((a, b) => new Date(b.startAt) - new Date(a.startAt));
  const records = playerRecords();
  const holder = titleHolder();

  return (
    <>
      <div className="reg-top">
        <select value={player} onChange={(e) => setPlayer(e.target.value)} aria-label="Player">
          <option value="">Player: All</option>{players.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
          <option value="">Status: All</option>{Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select value={year} onChange={(e) => setYear(e.target.value)} aria-label="Year">
          <option value="">Year: All</option>{years.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>
      <div className="tw">
        <table className="reg">
          <thead>
            <tr><th>#</th><th>Date</th><th>Status</th><th style={{ textAlign: 'right' }}>Player 1</th><th style={{ textAlign: 'center' }}>Score</th><th>Player 2</th><th>Format</th><th>Map</th><th>Title</th><th>VOD</th></tr>
          </thead>
          <tbody>
            {rows.map((m) => {
              const st = statusOf(m, now);
              const w = winnerOf(m);
              const s = scoreOf(m);
              return (
                <tr key={m.id} className="rowlink" onClick={() => navigate(`/show-matches/${m.id}`)}>
                  <td>{m.number}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>{fmtDate(m.startAt)} · {fmtTime(m.startAt)}</td>
                  <td><span className={'badge ' + (st === 'finished' ? 'b-done' : st === 'live' ? 'b-live' : 'b-gold')}>{STATUS_LABEL[st]}</span></td>
                  <td className={'p' + (w === 1 ? ' l' : '')} style={{ textAlign: 'right' }}>{m.players[0].name}</td>
                  <td className="scr" style={w === null ? { color: '#a0aab5' } : undefined}>{w === null ? 'vs' : `${s[0]} : ${s[1]}`}</td>
                  <td className={'p' + (w === 0 ? ' l' : '')}>{m.players[1].name}</td>
                  <td>Bo{m.bestOf}</td>
                  <td>{m.maps.join(', ')}</td>
                  <td style={{ color: m.title ? '#ffd700' : '#a0aab5' }}>{m.title ? (w === null ? 'At stake' : 'Won') : 'No'}</td>
                  <td>{m.vod ? <a className="lk" href={m.vod} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>YouTube</a> : <span style={{ color: '#a0aab5' }}>Pending</span>}</td>
                </tr>
              );
            })}
            {rows.length === 0 && <tr><td colSpan={10} style={{ color: '#a0aab5', textAlign: 'center' }}>No show matches with these filters.</td></tr>}
          </tbody>
        </table>
      </div>
      <div style={{ color: '#a0aab5', fontSize: 12.5, marginTop: 10 }}>Winner in white, loser in grey. Each row opens the preview before the match and the result after it.</div>

      {records.length > 0 && (
        <>
          <div className="sec" style={{ marginTop: 30 }}>Player record</div>
          <div className="h2h">
            {records.map((r) => (
              <div className="box" key={r.name}>
                <div style={{ fontWeight: 700, color: '#fff', fontSize: 15 }}>{r.name}</div>
                <div className="rec">{r.w} - {r.l}</div>
                <small>Games {r.gw} - {r.gl}{holder?.player.name === r.name ? ' · Title holder' : ''}</small>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}

export default function ShowMatches() {
  useCinzel();
  const now = useNow();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'register' ? 'register' : 'overview';
  return (
    <div className="smx">
      <h1 className="pt">Show Matches</h1>
      <p className="sub">{INTRO}</p>
      <div className="tabs">
        <button type="button" className={tab === 'overview' ? 'on' : ''} onClick={() => setParams({})}>Overview</button>
        <button type="button" className={tab === 'register' ? 'on' : ''} onClick={() => setParams({ tab: 'register' })}>Register</button>
      </div>
      {tab === 'overview' ? <Overview now={now} /> : <Register now={now} />}
    </div>
  );
}
