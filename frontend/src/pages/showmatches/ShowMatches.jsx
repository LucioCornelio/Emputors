import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SHOW_MATCHES, statusOf, scoreOf, winnerOf, playerRecords, pairRecords, vodList, fmtDate, fmtTime } from '../../content/showmatches';
import { useCinzel, useNow } from './common';
import { Countdown, Portrait } from './parts';
import './showmatches.css';

const INTRO = 'One on one show matches between Emputors players, cast live on YouTube. Every match played and every match announced is listed here.';

function Overview({ now }) {
  const upcoming = SHOW_MATCHES.filter((m) => statusOf(m, now) !== 'finished').sort((a, b) => new Date(a.startAt) - new Date(b.startAt));
  const next = upcoming[0];

  return (
    <>
      {next ? (
        <div className="feat" style={{ backgroundImage: `url(${next.banner})` }}>
          <Portrait className="por l" player={next.players[0]} side={0} />
          <Portrait className="por r" player={next.players[1]} side={1} />
          <div className="mid">
            <span className={'badge ' + (statusOf(next, now) === 'live' ? 'b-live' : 'b-gold')}>{statusOf(next, now) === 'live' ? 'Live now' : 'Next show match'}</span>
            <div className="vs" style={{ marginTop: 12 }}>{next.players[0].name}<em>VS</em>{next.players[1].name}</div>
            <div className="meta">{fmtDate(next.startAt, { weekday: 'long', month: 'long' })}{fmtTime(next.startAt) && ` · ${fmtTime(next.startAt)} (Madrid)`} · Best of {next.bestOf} · {next.maps.join(', ')}</div>
            {statusOf(next, now) === 'upcoming' && <Countdown to={next.startAt} now={now} />}
            <div className="btns" style={{ marginTop: 6 }}><Link className="btn gold" to={`/show-matches/${next.id}`}>Match preview</Link></div>
          </div>
        </div>
      ) : (
        <div className="next" style={{ minHeight: 160, marginBottom: 34 }}>
          <div className="sec" style={{ marginBottom: 8 }}>Next show match</div>
          <div className="q" style={{ fontSize: 28 }}>No show match announced</div>
          <div className="meta" style={{ marginTop: 8 }}>New matches are announced here with date, format and stream.</div>
        </div>
      )}

    </>
  );
}

const STATUS_LABEL = { upcoming: 'Upcoming', live: 'Live', finished: 'Finished' };

function Register({ now }) {
  const navigate = useNavigate();
  const [player, setPlayer] = useState('');
  const [status, setStatus] = useState('');
  const [year, setYear] = useState('');
  const [pair, setPair] = useState('');
  const players = useMemo(() => [...new Set(SHOW_MATCHES.flatMap((m) => m.players.map((p) => p.name)))].sort(), []);
  const years = useMemo(() => [...new Set(SHOW_MATCHES.map((m) => new Date(m.startAt).getFullYear()))].sort((a, b) => b - a), []);
  const rows = SHOW_MATCHES
    .filter((m) => !player || m.players.some((p) => p.name === player))
    .filter((m) => !status || statusOf(m, now) === status)
    .filter((m) => !pair || m.players.map((p) => p.name).sort().join('|') === pair)
    .filter((m) => !year || new Date(m.startAt).getFullYear() === Number(year))
    .sort((a, b) => new Date(b.startAt) - new Date(a.startAt) || SHOW_MATCHES.indexOf(b) - SHOW_MATCHES.indexOf(a));
  const records = playerRecords();
  const pairs = pairRecords();

  return (
    <>
      {pairs.length > 0 && (
        <>
          <div className="sec">Head to head</div>
          <div className="pairs">
            {pairs.map((h) => {
              const key = h.names.join('|');
              const lead = h.series[0] === h.series[1] ? null : h.series[0] > h.series[1] ? 0 : 1;
              return (
                <button type="button" key={key} className={'pair' + (pair === key ? ' on' : '')} onClick={() => setPair(pair === key ? '' : key)}>
                  <div className="pr">
                    <span className={lead === 1 ? 'l' : ''}>{h.names[0]}</span>
                    <b>{h.series[0]} : {h.series[1]}</b>
                    <span className={lead === 0 ? 'l' : ''}>{h.names[1]}</span>
                  </div>
                  <div className="hist">
                    {h.matches.map((x) => {
                      const flip = x.players[0].name !== h.names[0];
                      const sc = scoreOf(x);
                      return <span key={x.id} title={fmtDate(x.startAt)}>{flip ? `${sc[1]}:${sc[0]}` : `${sc[0]}:${sc[1]}`}</span>;
                    })}
                  </div>
                  <small>{h.matches.length} {h.matches.length === 1 ? 'show match' : 'show matches'} · games {h.games[0]} - {h.games[1]}</small>
                </button>
              );
            })}
          </div>
          <div style={{ color: '#a0aab5', fontSize: 12.5, margin: '8px 0 26px' }}>Series won by each player, then every result between them, oldest first. Click a pair to list only their show matches.</div>
        </>
      )}
      <div className="sec">All show matches</div>
      <div className="reg-top">
        <select value={player} onChange={(e) => setPlayer(e.target.value)} aria-label="Player">
          <option value="">Player: All</option>{players.map((p) => <option key={p} value={p}>{p}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
          <option value="">Status: All</option>{Object.entries(STATUS_LABEL).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        {pair && <button type="button" className="clr" onClick={() => setPair('')}>{pair.replace('|', ' vs ')} ×</button>}
        <select value={year} onChange={(e) => setYear(e.target.value)} aria-label="Year">
          <option value="">Year: All</option>{years.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>
      <div className="tw">
        <table className="reg">
          <thead>
            <tr><th>Date</th><th>Status</th><th style={{ textAlign: 'right' }}>Player</th><th style={{ textAlign: 'center' }}>Score</th><th>Player</th><th>Format</th><th>Map</th><th>VOD</th></tr>
          </thead>
          <tbody>
            {rows.map((m) => {
              const st = statusOf(m, now);
              // players in alphabetical order, so the winner is not always on the same side
              const o = m.players[0].name.localeCompare(m.players[1].name) <= 0 ? [0, 1] : [1, 0];
              const w0 = winnerOf(m);
              const w = w0 === null ? null : o.indexOf(w0);
              const s0 = scoreOf(m);
              const s = [s0[o[0]], s0[o[1]]];
              return (
                <tr key={m.id} className="rowlink" onClick={() => navigate(`/show-matches/${m.id}`)}>
                  <td style={{ whiteSpace: 'nowrap' }}>{fmtDate(m.startAt)}{m.label && <div style={{ color: '#d4a94a', fontSize: 12 }}>{m.label}</div>}</td>
                  <td><span className={'badge ' + (st === 'finished' ? 'b-done' : st === 'live' ? 'b-live' : 'b-gold')}>{STATUS_LABEL[st]}</span></td>
                  <td className={'p' + (w === 1 ? ' l' : '')} style={{ textAlign: 'right' }}>{m.players[o[0]].name}</td>
                  <td className="scr" style={w === null ? { color: '#a0aab5' } : undefined}>{w === null ? 'vs' : `${s[0]} : ${s[1]}`}</td>
                  <td className={'p' + (w === 0 ? ' l' : '')}>{m.players[o[1]].name}</td>
                  <td>Bo{m.bestOf}</td>
                  <td>{m.maps.length > 2 ? `${m.maps.length} maps` : m.maps.join(', ') || '-'}</td>
                  <td>{vodList(m).some((v) => v.url)
                    ? vodList(m).filter((v) => v.url).map((v, i, arr) => <span key={i}>{i > 0 && ' · '}<a className="lk" href={v.url} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>{arr.length > 1 ? v.label : 'YouTube'}</a></span>)
                    : <span style={{ color: '#a0aab5' }}>Pending</span>}</td>
                </tr>
              );
            })}
            {rows.length === 0 && <tr><td colSpan={8} style={{ color: '#a0aab5', textAlign: 'center' }}>No show matches with these filters.</td></tr>}
          </tbody>
        </table>
      </div>
      <div style={{ color: '#a0aab5', fontSize: 12.5, marginTop: 10 }}>Winner in white, loser in grey. Click a show match to open it: preview before it is played, result after it.</div>

      {records.length > 0 && (
        <>
          <div className="sec" style={{ marginTop: 30 }}>Player record (series won - lost)</div>
          <div className="h2h">
            {records.map((r) => (
              <div className="box" key={r.name}>
                <div style={{ fontWeight: 700, color: '#fff', fontSize: 15 }}>{r.name}</div>
                <div className="rec">{r.w} - {r.l}</div>
                <small>Games {r.gw} - {r.gl}</small>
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
  return (
    <div className="smx">
      <h1 className="pt">Show Matches</h1>
      <p className="sub">{INTRO}</p>
      <Overview now={now} />
      <Register now={now} />
    </div>
  );
}
