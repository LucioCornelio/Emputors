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

// 1v1 league tournaments: tab Play-offs (semi-finals, final, 3rd place, final standings) and tab Group stage (table and crosstable)
function Face({ t, id, size }) {
  const team = teamOf(t, id);
  return <img className="face" src={team.logo} alt="" style={size ? { width: size, height: size } : undefined} />;
}

function PoBox({ t, m, final }) {
  const s = scoreOf(m), w = winnerOf(m);
  const row = (id, sc) => (
    <div className={'po-r' + (w === id ? '' : ' l')}>
      <Face t={t} id={id} />
      <span className="n">{teamOf(t, id).name}</span>
      <span className="s cz">{sc}</span>
    </div>
  );
  return (
    <Link to={`/tournaments/${t.id}/${m.id}`} className={'po-box' + (final ? ' hl' : '')}>
      <div className="hd"><span>{m.round} · Bo{m.bo}</span>{m.vod ? <i className="v">▶ VOD</i> : <i>No video</i>}</div>
      {row(m.a, s.a)}
      {row(m.b, s.b)}
    </Link>
  );
}

function Playoffs({ t }) {
  const by = (slot) => t.matches.find((m) => m.slot === slot);
  const table = leagueTable(t);
  const seed = (id) => table.findIndex((r) => r.id === id) + 1;
  return (
    <>
      <div className="po-br">
        <small className="h1">Semi-finals</small>
        <small className="h3 gold">Grand final</small>
        <div className="sf">
          <div><PoBox t={t} m={by('SF1')} /></div>
          <div><PoBox t={t} m={by('SF2')} /></div>
        </div>
        <div className="jn" aria-hidden="true"><i /></div>
        <div className="gf"><PoBox t={t} m={by('GF')} final /></div>
        <div className="th">
          <small>3rd place match · semi-final losers</small>
          <PoBox t={t} m={by('3RD')} />
        </div>
      </div>
      <div className="sec" style={{ marginTop: 30 }}>Final standings</div>
      <div className="po-stand">
        {t.standings.map((id, i) => (
          <TeamLink key={id} t={t} id={id} className={'box po-st' + (i === 0 ? ' win' : '')}>
            <b className="cz">{i + 1}</b>
            <Face t={t} id={id} />
            <span>{teamOf(t, id).name}{i >= 4 && <small>Group stage, {seed(id)}th</small>}</span>
          </TeamLink>
        ))}
      </div>
    </>
  );
}

function GroupStage({ t }) {
  const table = leagueTable(t);
  const ids = table.map((r) => r.id);
  const group = t.matches.filter((m) => m.matchday);
  const find = (x, y) => group.find((m) => (m.a === x && m.b === y) || (m.a === y && m.b === x));
  return (
    <>
      <div className="box lg-wrap">
        <table className="lg-tab xt">
          <thead>
            <tr>
              <th>#</th><th>Player</th><th>W-L</th><th>Games</th>
              {ids.map((id) => <th key={id} className="c" title={teamOf(t, id).name}><Face t={t} id={id} size={30} /></th>)}
            </tr>
          </thead>
          <tbody>
            {table.map((r, i) => (
              <tr key={r.id} className={i < 4 ? 'q' : ''}>
                <td className="cz">{i + 1}</td>
                <td><TeamLink t={t} id={r.id} className="lg-pl"><Face t={t} id={r.id} /><b>{teamOf(t, r.id).name}</b></TeamLink></td>
                <td><b>{r.w}-{r.l}</b></td>
                <td>{r.gw}-{r.gl}</td>
                {ids.map((o) => {
                  if (o === r.id) return <td key={o} className="c self" />;
                  const m = find(r.id, o);
                  const s = scoreOf(m);
                  const mine = m.a === r.id ? s.a : s.b, theirs = m.a === r.id ? s.b : s.a;
                  return (
                    <td key={o} className="c">
                      <Link to={`/tournaments/${t.id}/${m.id}`} className={'xc ' + (mine > theirs ? 'w' : 'l')} title={`Matchday ${m.matchday}${m.vod ? ' · video' : ' · no video'}`}>
                        {mine}-{theirs}{m.vod && <i>▶</i>}
                      </Link>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note" style={{ marginTop: 10 }}>Each row is the player's result against the player of each column (green = won). Click a score to open the match; ▶ = with video. The top four go to the semi-finals.</p>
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
          <img src={team.portrait || team.logo} alt={team.name} />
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
  const box = (
    <div className="box" style={{ margin: 0 }}>
      {t.intro && <p style={{ marginTop: 0 }}>{t.intro}</p>}
      <h2>Rules</h2>
      <ul className="trk-rules">{t.rules.map((r) => <li key={r}>{r}</li>)}</ul>
    </div>
  );
  if (!t.poster) return box;
  return (
    <div className="trk-rules-wrap">
      {box}
      <a href={t.poster} target="_blank" rel="noreferrer" className="trk-poster" title="Open the poster"><img src={t.poster} alt={`${t.name} poster`} /></a>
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
  const league = t.format === 'league-7-playoffs';
  // Videos tab only when the tournament has videos that are not one match (draw): match videos live on each match page
  const TABS = [
    ...(league ? [['bracket', 'Play-offs'], ['group', 'Group stage']] : [['bracket', 'Bracket']]),
    ['teams', t.solo ? 'Players' : 'Teams'], ['rules', 'Rules'],
    ...(t.videos.length ? [['videos', 'Videos']] : []),
  ];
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
      {tab === 'bracket' && (league ? <Playoffs t={t} /> : <Bracket t={t} />)}
      {tab === 'group' && <GroupStage t={t} />}
      {tab === 'teams' && <Teams t={t} />}
      {tab === 'rules' && <Rules t={t} />}
      {tab === 'videos' && <Videos t={t} />}
    </div>
  );
}
