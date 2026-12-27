import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { usePageTitle } from '../../pageTitle';
import { reloadKeepsPosition } from '../../scrollMemory';
import { ROSTER } from '../../content/roster';
import { TOURNAMENTS } from '../../content/tournaments';
import { useCinzel } from '../showmatches/common';
import '../showmatches/showmatches.css';
import './roster.css';

const PLACES = ['Champion', 'Runner-up', '3rd place', '4th place'];

// Internal tournaments a player took part in (newest first), with the team and the final place.
function historyOf(id) {
  return [...TOURNAMENTS].reverse().flatMap((t) => {
    const team = t.teams.find((x) => x.players.some((p) => p.roster === id));
    if (!team) return [];
    const place = t.standings ? t.standings.indexOf(team.id) : -1;
    return [{ t, team, place, champion: t.champion === team.id }];
  });
}

// Profile of one player: same facts as the roster card, plus their honours.
export default function PlayerPage() {
  useCinzel();
  const { playerId } = useParams();
  // Open at the top (links come from the middle of other pages), except after F5
  useEffect(() => { if (!reloadKeepsPosition()) window.scrollTo(0, 0); }, [playerId]);
  const p = ROSTER.find((x) => x.id === playerId);
  usePageTitle(p?.name);
  if (!p) return <Navigate to="/clan/roster" replace />;
  const history = historyOf(p.id);
  const titles = history.filter((h) => h.champion);

  return (
    <div className="smx roster">
      <div className="crumb"><Link to="/clan/roster">Clan Roster</Link> / <b>{p.name}</b></div>
      <div className="pp-wrap">
        <div className={'rcard pp-pic' + (p.active ? '' : ' off')}>
          <div className="rpic">
            <i style={{ backgroundImage: `url(${p.win})` }} />
            {p.role && <span className="badge b-gold rrole">{p.role}</span>}
            {!p.active && <span className="badge b-done rrole">Inactive</span>}
          </div>
        </div>
        <div className="pp-info">
          <h1 className="pt">{p.name}</h1>
          <div className="rtitle" style={{ fontSize: 15 }}>{p.title}</div>
          {p.aka?.length > 0 && <div className="raka" style={{ marginTop: 6 }}>aka {p.aka.join(' · ')}</div>}
          {titles.length > 0 && (
            <div className="pp-trophies" title="Tournaments won">
              {titles.map((h) => <Link key={h.t.id} to={`/tournaments/${h.t.id}`} title={`${h.t.name} ${h.t.edition}`}><img src={h.t.cup} alt={`${h.t.name} ${h.t.edition}`} /></Link>)}
            </div>
          )}
          <div className="rbody" style={{ padding: '16px 0 0', fontSize: 15.5 }}>
            {p.quote && <blockquote>{[].concat(p.quote).map((q) => <div key={q}>"{q}"</div>)}</blockquote>}
            <p>{p.bio}</p>
            {p.move && <div className="rfact"><small>Signature move</small><b className="mv">{p.move.name}.</b> {p.move.text}</div>}
            {p.opening && <div className="rfact"><small>Favourite opening</small>{p.opening}</div>}
          </div>
        </div>
      </div>

      <div className="sec" style={{ marginTop: 34 }}>Honours</div>
      {history.length === 0 ? (
        <div className="box" style={{ color: 'var(--dim)' }}>No Emputors Tournaments played yet.</div>
      ) : (
        <div className="pp-hist">
          {history.map((h) => (
            <Link key={h.t.id} to={`/tournaments/${h.t.id}`} className={'box pp-row' + (h.champion ? ' win' : '')}>
              <img src={h.champion ? h.t.cup : h.team.logo} alt="" />
              <div>
                <div className="pp-place">{h.place >= 0 ? PLACES[h.place] || `${h.place + 1}th place` : 'Played'}</div>
                <h3 className="cz">{h.t.name} {h.t.edition}</h3>
                <small>{h.t.solo ? '' : `Team ${h.team.name} · `}{h.t.summary} · {h.t.dates}</small>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
