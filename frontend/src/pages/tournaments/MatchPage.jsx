import { useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { usePageTitle } from '../../pageTitle';
import { reloadKeepsPosition } from '../../scrollMemory';
import { teamOf, scoreOf, winnerOf, fmtDate, ytUrl, fmtTime, civIcon } from '../../content/tournaments';
import { useCinzel } from '../showmatches/common';
import PlayerLink from './PlayerLink';
import TeamLink from './TeamLink';
import useTournament from './useTournament';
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

function Civs({ team, g, right, coached }) {
  // Group stage of Master of Puppets: 1v1 with live coaching, one civ per team
  if (coached) {
    const civ = g.civs[team.id];
    return (
      <div className={'pc' + (right ? ' r' : '') + (g.winner === team.id ? '' : ' lo')}>
        <div>{civ && <img src={civIcon(civ)} alt="" />}<b>{team.name}</b><em>{civ || 'Civ not recorded'}</em></div>
      </div>
    );
  }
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

export default function MatchPage() {
  useCinzel();
  const { tournamentId, matchId } = useParams();
  // Open at the top (links come from the middle of other pages), except after F5
  useEffect(() => { if (!reloadKeepsPosition()) window.scrollTo(0, 0); }, [matchId]);
  const { t, loading, role } = useTournament(tournamentId);
  const m = t?.matches.find((x) => x.id === matchId);
  const tA = t && m ? teamOf(t, m.a) : null, tB = t && m ? teamOf(t, m.b) : null;
  usePageTitle(tA && tB ? `${tA.name} vs ${tB.name}` : null);
  if (loading) return <div className="smx trn"><p className="note">Loading the match</p></div>;
  if (!t) return <Navigate to="/tournaments" replace />;
  if (!m || m.pending) return <Navigate to={`/tournaments/${t.id}${m?.matchday ? '?tab=group' : ''}`} replace />;
  const A = teamOf(t, m.a), B = teamOf(t, m.b);
  const s = scoreOf(m), w = winnerOf(m);
  const bestOf = m.bo || 3;
  // Back to the tab the match belongs to: group stage, play-offs or bracket
  const back = m.matchday || m.group
    ? { to: `/tournaments/${t.id}?tab=group`, label: 'group stage' }
    : { to: `/tournaments/${t.id}${t.live && !t.groupDone ? '?tab=bracket' : ''}`, label: t.format.startsWith('double') ? 'bracket' : 'play-offs' };
  return (
    <div className={'smx trn' + (t.solo ? ' solo' : '')}>
      <div className="crumb">
        <Link className="back" to={back.to}>‹ Back to {back.label}</Link>
        <span><Link to="/tournaments">Tournaments</Link> › <Link to={`/tournaments/${t.id}`}>{t.name}{t.edition ? ` ${t.edition}` : ''}</Link> › <b>{m.round}</b></span>
        {t.live && !t.finished && role === 'admin' && <Link className="back edit" to={`/tournaments/${t.id}?tab=log&match=${m.id}`}>Edit in Log match</Link>}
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
        {m.parts
          ? <div className="parts">{m.parts.map((v, i) => <a key={v} className="btn ytb" href={ytUrl(v)} target="_blank" rel="noreferrer">▶ Part {i + 1}</a>)}</div>
          : m.vod
            ? <a className="btn ytb" href={ytUrl(m.vod)} target="_blank" rel="noreferrer">▶ Watch the full video on YouTube</a>
            : <span className="note" style={{ margin: 0 }}>No video of this match</span>}
      </div>
      {m.extras?.map((x) => (
        <a key={x.label} className="box gx" href={ytUrl(m.vod, x.t)} target="_blank" rel="noreferrer">▶ {x.label} <small>from {fmtTime(x.t)}</small></a>
      ))}
      {m.games.length === 0 && (
        <div className="box nogames">{m.woText ? m.woText : m.walkover
          ? `Walkover: ${teamOf(t, w).name} takes the series ${s.a}-${s.b}, ${teamOf(t, w === m.a ? m.b : m.a).name} did not show up.`
          : t.live
          ? `Walkover: ${teamOf(t, w).name} takes the series ${s.a}-${s.b} without games.`
          : `Game-by-game details not recorded: final score ${s.a}-${s.b}${m.bo ? `, all games on ${t.format === 'league-7-playoffs' ? 'Arabia' : 'the agreed maps'}` : ''}.`}</div>
      )}
      {m.games.map((g, i) => {
        // Game number skips the voided games; the video of a game can be another part of the match
        const n = m.games.slice(0, i + 1).filter((x) => !x.void).length;
        const vod = g.vod || m.vod;
        const part = m.parts ? m.parts.indexOf(vod) + 1 : 0;
        const label = g.void ? 'Voided game' : `Game ${n}`;
        return (
        <div key={i}>
        <div className={'g' + (g.void ? ' void' : '')}>
          <div className="map" style={{ backgroundImage: `url("/maps/${encodeURI(g.map)}.png")` }}><span>{label} · {g.map}</span></div>
          {Object.keys(g.civs).length ? (
            <>
              <Civs team={A} g={g} coached={m.coached} />
              <div className="win">Winner<div className="cz"><i className={'ar' + (g.winner === m.a ? '' : ' off')}>◀</i><TeamLink t={t} id={g.winner}>{teamOf(t, g.winner).name}</TeamLink><i className={'ar' + (g.winner === m.b ? '' : ' off')}>▶</i></div></div>
              <Civs team={B} g={g} right coached={m.coached} />
            </>
          ) : (
            <div className="nociv">Civs not recorded · Winner<b className="cz"><TeamLink t={t} id={g.winner}>{teamOf(t, g.winner).name}</TeamLink></b></div>
          )}
          {vod && g.t !== null
            ? <a className="yt" href={ytUrl(vod, g.t)} target="_blank" rel="noreferrer">▶ Watch {g.void ? 'the voided game' : `game ${n}`}<small>{part ? `part ${part}, ` : ''}from {fmtTime(g.t)}</small></a>
            : g.insights
              ? <a className="yt ins" href={`https://www.aoe2insights.com/match/${g.insights}/`} target="_blank" rel="noreferrer">AoE2 Insights<small>no video</small></a>
              : <span className="yt off">{m.vod && t.timesPending && !g.novid ? 'Minute not set yet' : 'Not in the video'}</span>}
        </div>
        {g.note && <p className="note gnote">{g.note}</p>}
        </div>
        );
      })}
      {m.vodNote && <p className="note">{m.vodNote}</p>}
      {m.dateNote && <p className="note">Date: {m.dateNote}.</p>}

    </div>
  );
}
