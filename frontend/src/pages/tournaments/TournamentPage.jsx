import { useEffect } from 'react';
import { Link, useParams, Navigate, useSearchParams, useLocation } from 'react-router-dom';
import { usePageTitle } from '../../pageTitle';
import { reloadKeepsPosition } from '../../scrollMemory';
import { teamOf, scoreOf, winnerOf, fmtDate, ytUrl, leagueTable, isGroupMatch } from '../../content/tournaments';
import useTournament from './useTournament';
import LogMatch from './LogMatch';
import { useCinzel } from '../showmatches/common';
import '../showmatches/showmatches.css';
import './tournaments.css';
import PlayerLink from './PlayerLink';
import TeamLink from './TeamLink';

// Page of one internal tournament: hero with the champion, tabs Bracket, Teams, Rules; button to the video of the draw.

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
        {/* One grid for the whole double elimination: both finals of each bracket feed the grand final */}
        <div className="trk2">
          <div style={{ gridArea: '1/1' }}><MatchBox t={t} m={by('WB1')} /></div>
          <div className="join" style={{ gridArea: '1/2/4/3' }}><b /><i /></div>
          <div style={{ gridArea: '2/3' }}><MatchBox t={t} m={by('WBF')} /></div>
          <div style={{ gridArea: '3/1' }}><MatchBox t={t} m={by('WB2')} /></div>
          <div className="sec lsec" style={{ gridArea: '4/1/5/4' }}>Losers bracket</div>
          <div style={{ gridArea: '5/1' }}><MatchBox t={t} m={by('LB1')} /></div>
          <div className="ln" style={{ gridArea: '5/2' }} />
          <div style={{ gridArea: '5/3' }}><MatchBox t={t} m={by('LBF')} /></div>
          <div className="join gf" style={{ gridArea: '2/4/6/5' }}><b /><i /></div>
          <div className="gfbox" style={{ gridArea: '2/5/6/6' }}>
            <div className="sec gold">Grand final</div>
            <MatchBox t={t} m={by('GF')} final />
          </div>
        </div>
      </div>
      <div className="sec" style={{ marginTop: 30 }}>Final standings</div>
      <div className="po-stand">
        {t.standings.map((id, i) => (
          <TeamLink key={id} t={t} id={id} className={'box po-st' + (i === 0 ? ' win' : '')}>
            <b className="cz">{i + 1}</b>
            <img className="po-crest" src={teamOf(t, id).logo} alt="" />
            <span>{teamOf(t, id).name}</span>
          </TeamLink>
        ))}
      </div>
    </>
  );
}

// 6 players: round 1 in the winners bracket for four of them, the other two start in the semi-finals; losers bracket in three rounds and a final
function Bracket6({ t }) {
  const by = (slot) => t.matches.find((m) => m.slot === slot);
  const box = (slot, area) => by(slot) && <div style={{ gridArea: area }}><MatchBox t={t} m={by(slot)} /></div>;
  return (
    <>
      <div className="trk-scroll">
        <div className="sec">Winners bracket</div>
        <div className="trk6">
          {box('WB1', '1/1')}
          <div className="ln" style={{ gridArea: '1/2' }} />
          {box('WS1', '1/3')}
          {box('WB2', '3/1')}
          <div className="ln" style={{ gridArea: '3/2' }} />
          {box('WS2', '3/3')}
          <div className="join" style={{ gridArea: '1/4/4/5' }}><b /><i /></div>
          {box('WBF', '2/5')}
          <div className="ln gfl" style={{ gridArea: '2/6/3/8' }} />
          <div className="sec lsec" style={{ gridArea: '4/1/5/8' }}>Losers bracket</div>
          <div className="bye" style={{ gridArea: '5/1' }}>Round 1 not played: Menino and CayusBonus did not meet</div>
          <div className="ln" style={{ gridArea: '5/2' }} />
          {box('LB2', '5/3')}
          <div className="ln" style={{ gridArea: '5/4' }} />
          {box('LB3', '5/5')}
          <div className="ln" style={{ gridArea: '5/6' }} />
          {box('LBF', '5/7')}
          <div className="join gf" style={{ gridArea: '2/8/6/9' }}><b /><i /></div>
          <div className="gfbox" style={{ gridArea: '2/9/6/10' }}>
            <div className="sec gold">Grand final</div>
            <MatchBox t={t} m={by('GF')} final />
          </div>
        </div>
      </div>
      <Standings t={t} />
    </>
  );
}

// 1v1 league tournaments: tab Play-offs (semi-finals, final, 3rd place, final standings) and tab Group stage (table and crosstable)
function Face({ t, id, size }) {
  const team = teamOf(t, id);
  // 1v1: round face; teams: the crest as it is
  return <img className={t.solo ? 'face' : 'po-crest'} src={team.logo} alt="" style={size ? { width: size, height: size } : undefined} />;
}

function PoBox({ t, m, final }) {
  // Not played yet: teams known (or "1st of the group" until the group stage ends), no score, no link
  if (m.pending) {
    const row = (id, ph) => (
      <div className="po-r tbd">
        {id ? <Face t={t} id={id} /> : <span className="po-crest ph" />}
        <span className="n">{id ? teamOf(t, id).name : ph}</span>
        <span className="s cz">–</span>
      </div>
    );
    return (
      <div className={'po-box' + (final ? ' hl' : '')}>
        <div className="hd"><span>{m.round} · Bo{m.bo}</span><i>Not played yet</i></div>
        {row(m.a, m.placeholder?.[0])}
        {row(m.b, m.placeholder?.[1])}
      </div>
    );
  }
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

// Final standings box, shared by every format
function Standings({ t, note }) {
  return (
    <>
      <div className="sec" style={{ marginTop: 30 }}>Final standings</div>
      <div className="po-stand">
        {t.standings.map((id, i) => (
          <TeamLink key={id} t={t} id={id} className={'box po-st' + (i === 0 ? ' win' : '')}>
            <b className="cz">{i + 1}</b>
            <Face t={t} id={id} />
            <span>{teamOf(t, id).name}{note && note(id, i)}</span>
          </TeamLink>
        ))}
      </div>
    </>
  );
}

// Group stage of four, then 1st vs 2nd in the grand final and 3rd vs 4th for 3rd place (Master of Puppets)
function Finals({ t }) {
  const by = (slot) => t.matches.find((m) => m.slot === slot);
  return (
    <>
      <div className="po-fin">
        <div><small className="gold">Grand final · 1st vs 2nd of the group</small><PoBox t={t} m={by('GF')} final /></div>
        <div><small>Duel of Dwarves · 3rd vs 4th of the group</small><PoBox t={t} m={by('3RD')} /></div>
      </div>
      {!t.groupDone && <p className="note" style={{ marginTop: 12 }}>The play-off teams are set when the group stage ends.</p>}
      {t.finished && <Standings t={t} />}
    </>
  );
}

function GroupTable({ t, table, qualify }) {
  const ids = table.map((r) => r.id);
  const group = t.matches.filter(isGroupMatch);
  const find = (x, y) => group.find((m) => (m.a === x && m.b === y) || (m.a === y && m.b === x));
  return (
    <div className="box lg-wrap">
      <table className="lg-tab xt">
        <thead>
          <tr>
            <th>#</th><th>{t.solo ? 'Player' : 'Team'}</th><th>W-L</th><th>Games</th>{t.points && <th title="1 point per map won, plus 1 per series won">Pts</th>}
            {ids.map((id) => <th key={id} className="c" title={teamOf(t, id).name}><Face t={t} id={id} size={30} /></th>)}
          </tr>
        </thead>
        <tbody>
          {table.map((r, i) => (
            <tr key={r.id} className={i < qualify ? 'q' : ''}>
              <td className="cz">{i + 1}</td>
              <td><TeamLink t={t} id={r.id} className="lg-pl"><Face t={t} id={r.id} /><b>{teamOf(t, r.id).name}</b></TeamLink></td>
              <td><b>{r.w}-{r.l}</b></td>
              <td>{r.gw}-{r.gl}</td>
              {t.points && <td className="gold"><b>{r.pts}</b></td>}
              {ids.map((o) => {
                if (o === r.id) return <td key={o} className="c self" />;
                const m = find(r.id, o);
                if (!m || m.pending) return <td key={o} className="c"><span className="xc p" title="Not played yet">–</span></td>;
                const s = scoreOf(m);
                const mine = m.a === r.id ? s.a : s.b, theirs = m.a === r.id ? s.b : s.a;
                const tip = `${m.matchday ? `Matchday ${m.matchday}` : m.round}${m.walkover ? ' · walkover' : m.vod ? ' · video' : ' · no video'}`;
                return (
                  <td key={o} className="c">
                    <Link to={`/tournaments/${t.id}/${m.id}`} className={'xc ' + (mine > theirs ? 'w' : 'l')} title={tip}>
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
  );
}

function GroupStage({ t }) {
  if (t.groups) {
    return (
      <>
        {t.groups.map((g) => (
          <div key={g.name}>
            <div className="sec">{g.name}</div>
            <GroupTable t={t} table={leagueTable(t, g)} qualify={2} />
          </div>
        ))}
        <p className="note" style={{ marginTop: 10 }}>Each row is the player's result against the player of each column (green = won). Click a score to open the match; ▶ = with video. The top two of each group go to the semi-finals: the 1st of one group plays the 2nd of the other.</p>
      </>
    );
  }
  const table = t.table || leagueTable(t);
  return (
    <>
      <GroupTable t={t} table={table} qualify={t.format === 'groups-4-finals' ? table.length : 4} />
      <p className="note" style={{ marginTop: 10 }}>
        {t.format === 'groups-4-finals'
          ? 'Each row is the team\'s result against the team of each column (green = won, – = not played yet). Click a score to open the match; ▶ = with video. 1st and 2nd play the grand final, 3rd and 4th the Duel of Dwarves.'
          : 'Each row is the player\'s result against the player of each column (green = won). Click a score to open the match; ▶ = with video. The top four go to the semi-finals.'}
      </p>
    </>
  );
}

// Videos of the tournament that are not matches (draft tutorial, draw)
function Videos({ t }) {
  return (
    <div className="trn-vids">
      {t.videos.map((v) => (
        <a key={v.vod} className="box trn-vid" href={ytUrl(v.vod)} target="_blank" rel="noreferrer">
          <img src={v.img} alt="" />
          <b>{v.title}</b>
          <small>▶ YouTube · {v.date}</small>
        </a>
      ))}
    </div>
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
            {team.players.map((p, i) => (
              <div key={p.name} className="tpl-p">
                {p.role && <small className={'role r' + i}>{p.role}</small>}
                <PlayerLink p={p} />
              </div>
            ))}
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
      {t.ruleVideo && <a className="btn ytb" href={ytUrl(t.ruleVideo.vod)} target="_blank" rel="noreferrer">▶ {t.ruleVideo.label}</a>}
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

export default function TournamentPage() {
  useCinzel();
  const { tournamentId } = useParams();
  // Open at the top (links come from the middle of other pages), except after F5
  const { hash } = useLocation();
  useEffect(() => { if (!hash && !reloadKeepsPosition()) window.scrollTo(0, 0); }, [tournamentId, hash]);
  const { t, loading, reload, role, nick } = useTournament(tournamentId);
  usePageTitle(t ? `${t.name}${t.edition ? ` ${t.edition}` : ''}` : null);
  // The tab lives in the URL (?tab=teams) so team links can open the Teams tab directly
  const [params, setParams] = useSearchParams();
  if (loading) return <div className="smx trn"><p className="note">Loading the tournament</p></div>;
  if (!t) return <Navigate to="/tournaments" replace />;
  // A live tournament opens on the group stage until the group is over
  const first = t.live && !t.groupDone ? 'group' : 'bracket';
  const tab = params.get('tab') || first;
  const setTab = (k) => setParams(k === first ? {} : { tab: k }, { replace: true });
  const champ = t.champion && teamOf(t, t.champion);
  const league = t.format === 'league-7-playoffs' || t.format === 'groups-4-finals' || t.format === 'groups-2-playoffs';
  // Log match: only while the tournament is not finished, for admins and members
  const canLog = t.live && !t.finished && (role === 'admin' || role === 'member');
  const TABS = [
    ...(league ? [['bracket', 'Play-offs'], ['group', 'Group stage']] : [['bracket', 'Bracket']]),
    ['teams', t.solo ? 'Players' : 'Teams'], ['rules', 'Rules'],
    ...(t.videos ? [['videos', 'Videos']] : []),
    ...(canLog ? [['log', 'Log match']] : []),
  ];
  return (
    <div className={'smx trn' + (t.solo ? ' solo' : '')}>
      <div className="crumb">
        <Link className="back" to="/tournaments">‹ All Tournaments</Link>
        <span><Link to="/tournaments">Tournaments</Link> › <b>{t.name}{t.edition ? ` ${t.edition}` : ''}</b></span>
      </div>
      <div className="trn-hero" style={{ backgroundImage: `url(${t.banner})` }}>
        {t.cup && <img className="cup" src={t.cup} alt="" />}
        <div className={t.cup ? '' : 'nocup'}>
          <h1 className="pt">{t.name}</h1>
          {t.tagline && <div className="tagline">{t.tagline}</div>}
          <div className="meta">{t.edition ? `${t.edition} edition · ` : ''}{t.summary} · {t.dates}</div>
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
          {/* Video of the draw. Javier wants this one word in Spanish */}
          {t.draw && (
            <a className="trn-draw" href={ytUrl(t.draw.vod)} target="_blank" rel="noreferrer">
              <span className="yt">▶</span> Sorteo
            </a>
          )}
        </div>
      </div>
      <div className="tabs">
        {TABS.map(([k, l]) => <button key={k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>{l}</button>)}
      </div>
      {tab === 'bracket' && (t.format === 'groups-4-finals' ? <Finals t={t} /> : league ? <Playoffs t={t} /> : t.format === 'double-elim-6' ? <Bracket6 t={t} /> : <Bracket t={t} />)}
      {tab === 'group' && <GroupStage t={t} />}
      {tab === 'teams' && <Teams t={t} />}
      {tab === 'rules' && <Rules t={t} />}
      {tab === 'videos' && t.videos && <Videos t={t} />}
      {tab === 'log' && canLog && <LogMatch t={t} role={role} nick={nick} reload={reload} />}
    </div>
  );
}
