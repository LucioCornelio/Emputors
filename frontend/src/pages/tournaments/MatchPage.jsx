import { useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { reloadKeepsPosition } from '../../scrollMemory';
import { getTournament, teamOf, scoreOf, winnerOf, fmtDate, ytUrl, fmtTime, civIcon, orderOf } from '../../content/tournaments';
import { useCinzel } from '../showmatches/common';
import PlayerLink from './PlayerLink';
import TeamLink from './TeamLink';
import '../showmatches/showmatches.css';
import './tournaments.css';

// One match of an internal tournament: score, one row per game (map, civ of each player, winner, video at the minute).

// home = left side: portraits look to the left, so the left one is mirrored to face the rival
function Side({ t, team, lost, home }) {
  return (
    <div className={'side' + (lost ? ' lo' : '') + (home ? ' home' : '')}>
      <TeamLink t={t} id={team.id}><img src={team.portrait || team.logo} alt={team.name} /></TeamLink>
      {t.solo
        ? <div className="pls">{team.players.map((p) => <PlayerLink key={p.name} p={p} />)}</div>
        : <>
          <div className="t cz"><TeamLink t={t} id={team.id}>{team.name}</TeamLink></div>
          <div className="pls">{team.players.map((p) => <PlayerLink key={p.name} p={p} />)}</div>
        </>}
    </div>
  );
}

function Civs({ team, g, right }) {
  return (
    <div className={'pc' + (right ? ' r' : '') + (g.winner === team.id ? '' : ' lo')}>
      {team.players.map((p) => {
        const civ = g.civs[p.name];
        return (
          <div key={p.name}>
            {civ && <img src={civIcon(civ)} alt="" />}
            <b>{p.name}</b>
            <em>{civ || 'Civ not recorded'}</em>
          </div>
        );
      })}
    </div>
  );
}

// Figure of a 1v1 player on the match hero: victory or defeat cut-out, framed with its zoom.
// Portraits look left, so the left figure is mirrored; flip marks a portrait that looks right (mirrored on the right instead)
// flip: the portrait looks right; flipLose overrides it for the defeat portrait
const flipOf = (p, won) => (won || p.duel.flipLose === undefined ? !!p.duel.flip : p.duel.flipLose);
const duelStyle = (p, won) => ({
  backgroundImage: `url(${won ? p.cutWin : p.cutLose})`,
  backgroundSize: `auto ${p.duel.zoom}%`,
  backgroundPosition: `${flipOf(p, won) ? 'left' : 'right'} -${p.duel.dx || 0}px top ${p.duel.y}%`,
});

// Path of a team to this match: its earlier matches in the tournament
function path(t, m, id) {
  const before = orderOf(t, m);
  return t.matches
    .filter((x) => orderOf(t, x) < before && (x.a === id || x.b === id))
    .sort((x, y) => orderOf(t, x).localeCompare(orderOf(t, y)))
    .map((x) => {
      const s = scoreOf(x);
      const mine = x.a === id ? s.a : s.b;
      const theirs = x.a === id ? s.b : s.a;
      return `${winnerOf(x) === id ? 'won' : 'lost'} ${x.matchday ? `vs ${teamOf(t, x.a === id ? x.b : x.a).name}` : x.tag || x.id.toUpperCase()} (${mine}-${theirs})`;
    });
}

export default function MatchPage() {
  useCinzel();
  const { tournamentId, matchId } = useParams();
  // Open at the top (links come from the middle of other pages), except after F5
  useEffect(() => { if (!reloadKeepsPosition()) window.scrollTo(0, 0); }, [matchId]);
  const t = getTournament(tournamentId);
  const m = t?.matches.find((x) => x.id === matchId);
  if (!t) return <Navigate to="/tournaments/internal" replace />;
  if (!m) return <Navigate to={`/tournaments/${t.id}`} replace />;
  const A = teamOf(t, m.a), B = teamOf(t, m.b);
  const s = scoreOf(m), w = winnerOf(m);
  const bestOf = m.bo || 3;
  // Back to the tab the match belongs to: group stage, play-offs or bracket
  const back = m.matchday
    ? { to: `/tournaments/${t.id}?tab=group`, label: 'group stage' }
    : { to: `/tournaments/${t.id}`, label: t.format.startsWith('league') ? 'play-offs' : 'bracket' };
  return (
    <div className={'smx trn' + (t.solo ? ' solo' : '')}>
      <div className="crumb">
        <Link className="back" to={back.to}>‹ Back to {back.label}</Link>
        <span><Link to="/tournaments/internal">Emputors Tournaments</Link> › <Link to={`/tournaments/${t.id}`}>{t.name} {t.edition}</Link> › <b>{m.round}</b></span>
      </div>
      {t.solo ? (
        // 1v1: figures without background standing on the tournament background, defeat figure for the loser
        <div className="trn-duel" style={{ backgroundImage: `url(${t.banner})` }}>
          <div className={'por l' + (flipOf(A, w === m.a) ? ' nf' : '')}><i style={duelStyle(A, w === m.a)} /></div>
          <div className={'por r' + (flipOf(B, w === m.b) ? ' nf' : '')}><i style={duelStyle(B, w === m.b)} /></div>
          <div className="du-mid">
            <small>{m.round} · Bo{bestOf}</small>
            <div className="du-row">
              <div className={'du-n' + (w === m.a ? '' : ' lo')}><PlayerLink p={A.players[0]} /></div>
              <div className="cz du-s">{s.a} – {s.b}</div>
              <div className={'du-n' + (w === m.b ? '' : ' lo')}><PlayerLink p={B.players[0]} /></div>
            </div>
            <div className="dt">{fmtDate(m)}</div>
          </div>
        </div>
      ) : (
        <div className="trn-vsb" style={{ backgroundImage: `url(${t.banner})` }}>
          <Side t={t} team={A} lost={w !== m.a} home />
          <div className="scb">
            <small>{m.round} · Bo{bestOf}</small>
            <div className="cz">{s.a} – {s.b}</div>
            <div className="dt">{fmtDate(m)}</div>
          </div>
          <Side t={t} team={B} lost={w !== m.b} />
        </div>
      )}

      <div className="ghead">
        <div className="sec" style={{ margin: 0 }}>Games</div>
        {m.vod
          ? <a className="btn ytb" href={ytUrl(m.vod)} target="_blank" rel="noreferrer">▶ Watch the full video on YouTube</a>
          : <span className="note" style={{ margin: 0 }}>No video of this match</span>}
      </div>
      {m.extras?.map((x) => (
        <a key={x.label} className="box gx" href={ytUrl(m.vod, x.t)} target="_blank" rel="noreferrer">▶ {x.label} <small>from {fmtTime(x.t)}</small></a>
      ))}
      {m.games.length === 0 && (
        <div className="box nogames">Game-by-game details not recorded: final score {s.a}-{s.b}{m.bo ? `, all games on ${t.format === 'league-7-playoffs' ? 'Arabia' : 'the agreed maps'}` : ''}.</div>
      )}
      {m.games.map((g, i) => (
        <div className="g" key={i}>
          <div className="map" style={{ backgroundImage: `url(/maps/${g.map}.png)` }}><span>Game {i + 1} · {g.map}</span></div>
          {Object.keys(g.civs).length ? (
            <>
              <Civs team={A} g={g} />
              <div className="win">Winner<div className="cz"><i className={'ar' + (g.winner === m.a ? '' : ' off')}>◀</i><TeamLink t={t} id={g.winner}>{teamOf(t, g.winner).name}</TeamLink><i className={'ar' + (g.winner === m.b ? '' : ' off')}>▶</i></div></div>
              <Civs team={B} g={g} right />
            </>
          ) : (
            <div className="nociv">Civs not recorded · Winner<b className="cz"><TeamLink t={t} id={g.winner}>{teamOf(t, g.winner).name}</TeamLink></b></div>
          )}
          {m.vod && g.t !== null
            ? <a className="yt" href={ytUrl(m.vod, g.t)} target="_blank" rel="noreferrer">▶ Watch game {i + 1}<small>from {fmtTime(g.t)}</small></a>
            : g.insights
              ? <a className="yt ins" href={`https://www.aoe2insights.com/match/${g.insights}/`} target="_blank" rel="noreferrer">AoE2 Insights<small>no video</small></a>
              : <span className="yt off">{m.vod && t.timesPending && !g.novid ? 'Minute not set yet' : 'Not in the video'}</span>}
        </div>
      ))}
      {m.vodNote && <p className="note">{m.vodNote}</p>}
      {m.dateNote && <p className="note">Date: {m.dateNote}.</p>}

      <div className="sec" style={{ marginTop: 24 }}>{t.solo ? 'Earlier matches' : 'Path to this match'}</div>
      <div className="box trk-path">
        {[A, B].map((team) => {
          const p = path(t, m, team.id);
          return <div key={team.id}><b><TeamLink t={t} id={team.id}>{team.name}</TeamLink>:</b> {p.length ? p.join(', ') : 'first match of the tournament'}.</div>;
        })}
      </div>
    </div>
  );
}
