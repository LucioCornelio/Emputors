import { useEffect } from 'react';
import { Link, useParams, Navigate, useSearchParams, useLocation } from 'react-router-dom';
import { reloadKeepsPosition } from '../../scrollMemory';
import { getTournament, teamOf, scoreOf, winnerOf, fmtDate, ytUrl, leagueTable } from '../../content/tournaments';
import { useCinzel } from '../showmatches/common';
import '../showmatches/showmatches.css';
import './tournaments.css';
import PlayerLink from './PlayerLink';
import TeamLink from './TeamLink';

// Page of one internal tournament: hero with the champion, tabs Bracket, Teams, Rules, Videos.

function MatchBox({ t, m, final }) {
  const s = scoreOf(m);
  const w = winnerOf(m);
  const row = (id, sc) => {
    const team = teamOf(t, id);
    return (
      <div className={'tm' + (w === id ? '' : ' l')}>
        <img src={team.logo} alt="" />
        <span className="n">{team.name}</span>
        <span className="s cz">{sc}</span>
      </div>
    );
  };
  return (
    <Link to={`/tournaments/${t.id}/${m.id}`} className={'mt' + (final ? ' hl' : '')}>
      <div className="hd">
        <span>{m.tag || m.id.toUpperCase()} · {fmtDate(m)}</span>
        {m.vod ? <i className="v">▶ VOD</i> : <i>No video</i>}
      </div>
      {row(m.a, s.a)}
      {row(m.b, s.b)}
    </Link>
  );
}

function Bracket({ t }) {
  const by = (slot) => t.matches.find((m) => m.slot === slot);
  return (
    <>
      <div className="trk-scroll">
        <div className="sec">Winners bracket</div>
        <div className="trk">
          <div style={{ gridArea: '1/1' }}><MatchBox t={t} m={by('WB1')} /></div>
          <div className="join" style={{ gridArea: '1/2/4/3' }}><b /><i /></div>
          <div style={{ gridArea: '2/3' }}><MatchBox t={t} m={by('WBF')} /></div>
          <div className="ln" style={{ gridArea: '2/4' }} />
          <div className="lab" style={{ gridArea: '2/5' }}>To the grand final</div>
          <div style={{ gridArea: '3/1' }}><MatchBox t={t} m={by('WB2')} /></div>
        </div>
        <div className="trk-low">
          <div>
            <div className="sec">Losers bracket</div>
            <div className="trk one">
              <MatchBox t={t} m={by('LB1')} />
              <div className="ln" />
              <MatchBox t={t} m={by('LBF')} />
              <div className="ln" />
              <div className="lab">To the grand final</div>
            </div>
          </div>
          <div>
            <div className="sec gold">Grand final</div>
            <MatchBox t={t} m={by('GF')} final />
          </div>
        </div>
      </div>
      <p className="note" style={{ marginTop: 14 }}>Click a match to see its games, civs and the video at the minute each game starts.</p>
      <div className="sec" style={{ marginTop: 26 }}>Final standings</div>
      <div className="box trk-stand">
        {t.standings.map((id, i) => (
          <span key={id}><b className={i === 0 ? 'gold' : ''}>{i + 1}.</b> <TeamLink t={t} id={id}>{teamOf(t, id).name}</TeamLink></span>
        ))}
      </div>
    </>
  );
}

// 1v1 league: group table, the seven matchdays, then semi-finals, 3rd place match and grand final
function League({ t }) {
  const by = (slot) => t.matches.find((m) => m.slot === slot);
  const table = leagueTable(t);
  const days = [...new Set(t.matches.filter((m) => m.matchday).map((m) => m.matchday))];
  const rest = (d) => t.teams.find((x) => !t.matches.some((m) => m.matchday === d && (m.a === x.id || m.b === x.id)));
  return (
    <>
      <div className="sec">Group stage</div>
      <div className="box lg-wrap">
        <table className="lg-tab">
          <thead><tr><th>#</th><th>Player</th><th>Matches</th><th>Games</th></tr></thead>
          <tbody>
            {table.map((r, i) => {
              const team = teamOf(t, r.id);
              return (
                <tr key={r.id} className={i < 4 ? 'q' : ''}>
                  <td className="cz">{i + 1}</td>
                  <td><TeamLink t={t} id={r.id} className="lg-pl"><img src={team.logo} alt="" /><b>{team.name}</b></TeamLink></td>
                  <td><b>{r.w}</b> W · {r.l} L</td>
                  <td>{r.gw}-{r.gl}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="note" style={{ margin: '10px 0 0' }}>The top four go to the semi-finals.</p>
      </div>
      <div className="lg-days">
        {days.map((d) => (
          <div key={d}>
            <div className="sec sm">Matchday {d}{rest(d) && <small> · {teamOf(t, rest(d).id).name} rests</small>}</div>
            {t.matches.filter((m) => m.matchday === d).map((m) => <MatchBox key={m.id} t={t} m={m} />)}
          </div>
        ))}
      </div>
      <div className="sec" style={{ marginTop: 30 }}>Play-offs</div>
      <div className="trk-scroll">
        <div className="trk">
          <div style={{ gridArea: '1/1' }}><MatchBox t={t} m={by('SF1')} /></div>
          <div className="join" style={{ gridArea: '1/2/4/3' }}><b /><i /></div>
          <div style={{ gridArea: '2/3' }}><MatchBox t={t} m={by('GF')} final /></div>
          <div className="ln" style={{ gridArea: '2/4' }} />
          <div className="lab" style={{ gridArea: '2/5' }}>Champion</div>
          <div style={{ gridArea: '3/1' }}><MatchBox t={t} m={by('SF2')} /></div>
        </div>
        <div className="sec" style={{ marginTop: 22 }}>3rd place match</div>
        <div style={{ width: 250 }}><MatchBox t={t} m={by('3RD')} /></div>
      </div>
      <p className="note" style={{ marginTop: 14 }}>Click a match to see its games and the video.</p>
      <div className="sec" style={{ marginTop: 26 }}>Final standings</div>
      <div className="box trk-stand">
        {t.standings.map((id, i) => (
          <span key={id}><b className={i === 0 ? 'gold' : ''}>{i + 1}.</b> <TeamLink t={t} id={id}>{teamOf(t, id).name}</TeamLink></span>
        ))}
      </div>
    </>
  );
}

function Teams({ t }) {
  const { hash } = useLocation();
  // Arriving from a team link (#teamId): scroll to that team and make it glow for a moment
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1));
    const el = id && document.getElementById(id);
    if (!el) return undefined;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.remove('pick');
    void el.offsetWidth;
    el.classList.add('pick');
    const tm = setTimeout(() => el.classList.remove('pick'), 2600);
    return () => clearTimeout(tm);
  }, [hash]);
  return (
    <div className="trk-teams">
      {t.teams.map((team) => (
        <div key={team.id} id={team.id} className={'box tteam' + (team.id === t.champion ? ' wteam' : '')}>
          {team.id === t.champion && <span className="badge b-gold">Champion</span>}
          <img src={team.logo} alt={team.name} />
          {!t.solo && <h2 className="cz">{team.name}</h2>}
          <div className="tpl">
            {team.players.map((p) => <PlayerLink key={p.name} p={p} />)}
          </div>
        </div>
      ))}
    </div>
  );
}

function Rules({ t }) {
  return (
    <div className="box">
      {t.intro && <p style={{ marginTop: 0 }}>{t.intro}</p>}
      <h2>Rules</h2>
      <ul className="trk-rules">{t.rules.map((r) => <li key={r}>{r}</li>)}</ul>
    </div>
  );
}

function Videos({ t }) {
  const list = [
    ...t.videos,
    ...t.matches.filter((m) => m.vod).sort((x, y) => x.date.localeCompare(y.date))
      .map((m) => ({ label: `${m.tag || m.id.toUpperCase()} · ${m.round}: ${teamOf(t, m.a).name} vs ${teamOf(t, m.b).name}`, vod: m.vod, date: fmtDate(m) })),
  ];
  return (
    <div className="trk-videos">
      {list.map((v) => (
        <a key={v.vod} className="box tvid" href={ytUrl(v.vod)} target="_blank" rel="noreferrer">
          <span className="yt">▶</span>
          <span><b>{v.label}</b>{v.date && <small>{v.date}</small>}</span>
        </a>
      ))}
    </div>
  );
}

export default function TournamentPage() {
  useCinzel();
  const { tournamentId } = useParams();
  // Open at the top (links come from the middle of other pages), except after F5
  const { hash } = useLocation();
  useEffect(() => { if (!hash && !reloadKeepsPosition()) window.scrollTo(0, 0); }, [tournamentId, hash]);
  const t = getTournament(tournamentId);
  // The tab lives in the URL (?tab=teams) so team links can open the Teams tab directly
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') || 'bracket';
  const setTab = (k) => setParams(k === 'bracket' ? {} : { tab: k }, { replace: true });
  if (!t) return <Navigate to="/tournaments/internal" replace />;
  const champ = teamOf(t, t.champion);
  const TABS = [['bracket', t.format === 'league-7-playoffs' ? 'Results' : 'Bracket'], ['teams', t.solo ? 'Players' : 'Teams'], ['rules', 'Rules'], ['videos', 'Videos']];
  return (
    <div className={'smx trn' + (t.solo ? ' solo' : '')}>
      <div className="crumb"><Link to="/tournaments/internal">Emputors Tournaments</Link> › <b>{t.name} {t.edition}</b></div>
      <div className="trn-hero" style={{ backgroundImage: `url(${t.banner})` }}>
        <img className="cup" src={t.cup} alt="" />
        <div>
          <h1 className="pt">{t.name}</h1>
          <div className="meta">{t.edition} edition · {t.summary} · {t.dates}</div>
          {champ && (
            <div className="trn-champ">
              <TeamLink t={t} id={champ.id}><img src={champ.logo} alt="" /></TeamLink>
              <div>
                <small>Champion</small>
                <TeamLink t={t} id={champ.id} className="cz">{champ.name}</TeamLink>
                {!t.solo && <div className="pl">{champ.players.map((p) => p.name).join(' and ')}</div>}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="tabs">
        {TABS.map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}
      </div>
      {tab === 'bracket' && (t.format === 'league-7-playoffs' ? <League t={t} /> : <Bracket t={t} />)}
      {tab === 'teams' && <Teams t={t} />}
      {tab === 'rules' && <Rules t={t} />}
      {tab === 'videos' && <Videos t={t} />}
    </div>
  );
}
