import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SHOW_MATCHES, statusOf, scoreOf, pairRecords, playerRecords, vodList, fmtDate, fmtTime } from '../../content/showmatches';
import { useCinzel, useNow } from './common';
import { Countdown, Portrait } from './parts';
import './showmatches.css';

const INTRO = 'One on one show matches between Emputors players, cast live on YouTube, grouped by rivalry. Click a show match to open it.';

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
      ) : null}

    </>
  );
}

const face = (name) => `/clan/roster/faces/${name.toLowerCase()}.webp`;

// Weighted win rate: share of series won, each series weighted by its format, so a Bo7 counts more than a Bo3
// and the number of show matches played does not decide the order
function Points() {
  const rows = playerRecords();
  return (
    <div className="pts">
      <div className="pts-hd">
        <h2>Win rate</h2>
        <span>Share of series won, each weighted by its format: Bo1 1, Bo3 2, Bo5 3, Bo7 4, Bo11 6.</span>
      </div>
      {rows.map((r, i) => {
        const pc = Math.round(r.rate * 100);
        return (
          <div className={'pts-r' + (i === 0 ? ' top' : '')} key={r.name}>
            <span className="rk">{i + 1}</span>
            <img src={face(r.name)} alt="" />
            <span className="nm">{r.name}</span>
            <span className="bar"><i style={{ width: `${pc}%` }} /></span>
            <span className="rec">{r.w}-{r.l} series<i> · {r.gw}-{r.gl} games</i></span>
            <b className="pt">{pc}%</b>
          </div>
        );
      })}
    </div>
  );
}

// One block per pair of players: series won by each, then every show match between them, newest first
function Rivalries() {
  const navigate = useNavigate();
  const [player, setPlayer] = useState('');
  const all = pairRecords();
  const players = [...new Set(all.flatMap((h) => h.names))].sort();
  const pairs = all.filter((h) => !player || h.names.includes(player));
  return (
    <>
      <div className="rv-f">
        <button type="button" className={player ? '' : 'on'} onClick={() => setPlayer('')}>All players</button>
        {players.map((n) => (
          <button type="button" key={n} className={player === n ? 'on' : ''} onClick={() => setPlayer(player === n ? '' : n)}>
            <img src={face(n)} alt="" />{n}
          </button>
        ))}
      </div>
      {pairs.map((h) => {
    const [a, b] = h.names;
    const lead = h.series[0] === h.series[1] ? null : h.series[0] > h.series[1] ? 0 : 1;
    return (
      <div className="rv" key={h.names.join('|')}>
        <div className="rv-hd">
          <div className={'rv-p' + (lead === 1 ? ' lo' : '')}><img src={face(a)} alt="" />{a}</div>
          <div className="rv-tot"><b>{h.series[0]} : {h.series[1]}</b><small>{h.matches.length} {h.matches.length === 1 ? 'show match' : 'show matches'}</small></div>
          <div className={'rv-p r' + (lead === 0 ? ' lo' : '')}>{b}<img src={face(b)} alt="" /></div>
        </div>
        {[...h.matches].reverse().map((m) => {
          const s = scoreOf(m);
          const flip = m.players[0].name !== a;
          const sa = flip ? s[1] : s[0], sb = flip ? s[0] : s[1];
          const vod = vodList(m).find((v) => v.url)?.url;
          return (
            <div className="rv-ln" key={m.id} onClick={() => navigate(`/show-matches/${m.id}`)}>
              <span className="dt">{fmtDate(m.startAt, { weekday: undefined })}{m.label && <i>{m.label}</i>}</span>
              <span className={'pa' + (sa > sb ? '' : ' lo')}>{a}</span>
              <b className="sc">{sa} : {sb}</b>
              <span className={'pb' + (sb > sa ? '' : ' lo')}>{b}</span>
              <span className="fm">Bo{m.bestOf} · {m.maps.length > 2 ? `${m.maps.length} maps` : m.maps.join(', ')}</span>
              {vod
                ? <a className="yt" href={vod} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>▶ Watch</a>
                : <span className="fm">No video</span>}
            </div>
          );
        })}
      </div>
    );
      })}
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
      <Points />
      <Rivalries />
    </div>
  );
}
