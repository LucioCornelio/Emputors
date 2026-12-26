import { Link } from 'react-router-dom';
import { useCinzel } from './common';
import { TOURNAMENTS } from '../../content/tournaments';
import './showmatches.css';

// Tournaments menu: Emputors Tournaments (internal) and Hall of Fame (internal champions). External ones: Competitions (/competitions).

// Played tournaments come from content/tournaments.js (newest first); planned ones are listed here
const PLANNED = [
  { name: 'Master of Puppets', text: 'Internal 2v2 tournament (Puppeteer + Puppet) · Arabia and Arena · To be confirmed', img: '/fondo_torneo.webp', to: '/tournaments/master-of-puppets', link: 'Groups, rules and matches', badge: 'Planned' },
];
const champName = (t) => t.teams.find((x) => x.id === t.champion)?.name;
const INTERNAL = [
  ...PLANNED,
  ...[...TOURNAMENTS].reverse().map((t) => ({
    name: `${t.name} ${t.edition}`, text: `${t.summary} · ${t.dates}`, img: t.banner, to: `/tournaments/${t.id}`,
    link: 'Bracket, teams and videos', badge: 'Finished', champion: champName(t),
  })),
];

export function EmputorsTournaments() {
  useCinzel();
  return (
    <div className="smx">
      <h1 className="pt">Emputors Tournaments</h1>
      <p className="sub">Internal tournaments of the clan.</p>
      <div className="grid">
        {INTERNAL.map((t) => (
          <Link className="card" key={t.name} to={t.to}>
            <div className="mini" style={{ backgroundImage: `url(${t.img})` }}><span className={'badge ' + (t.badge === 'Planned' ? 'b-gold' : 'b-done')}>{t.badge}</span></div>
            <div className="body">
              <h3>{t.name}</h3><p>{t.text}</p>
              <div className="res">{t.champion ? <span>Champion: <b>{t.champion}</b></span> : <span />}<span style={{ color: '#ffd700' }}>{t.link}</span></div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// External competitions (individual or by teams), also listed in the Competitions menu
const COMPETITIONS = [
  { name: 'LEAT 12', text: 'Liga Española de AoE2, season 12 · 1v1 league · Jan to Mar 2027', img: '/maps/leat12/dzong.webp', to: '/competitions/leat-12', link: 'Dates, maps, drafts and rules', badge: 'Active' },
  { name: 'Clan Wars VII', text: '3v3 clan wars · Emputors team', img: '/maps/Arabia.png', to: '/tools/clan-wars-vii', link: 'Draft tool archive', badge: 'Past' },
  { name: 'LEAT 11', text: 'Liga Española de AoE2, season 11 · 1v1 league', img: '/maps/Arena.png', to: '/tools/leat11', link: 'Draft tool archive', badge: 'Past' },
];

export function Competitions() {
  useCinzel();
  return (
    <div className="smx">
      <h1 className="pt">Competitions</h1>
      <p className="sub">External tournaments where Emputors players take part.</p>
      <div className="grid">
        {COMPETITIONS.map((t) => (
          <Link className="card" key={t.name} to={t.to}>
            <div className="mini" style={{ backgroundImage: `url(${t.img})` }}><span className={'badge ' + (t.badge === 'Active' ? 'b-gold' : 'b-done')}>{t.badge}</span></div>
            <div className="body">
              <h3>{t.name}</h3><p>{t.text}</p>
              <div className="res"><span /><span style={{ color: '#ffd700' }}>{t.link}</span></div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function HallOfFame() {
  useCinzel();
  return (
    <div className="smx">
      <h1 className="pt">Hall of Fame</h1>
      <p className="sub">Champions of the Emputors Tournaments.</p>
      <div className="grid">
        {[...TOURNAMENTS].reverse().map((t) => {
          const team = t.teams.find((x) => x.id === t.champion);
          return (
            <Link className="card" key={t.id} to={`/tournaments/${t.id}`}>
              <div className="mini hof" style={{ backgroundImage: `url(${t.banner})` }}>
                <img src={t.cup} alt="" />
                <img className="logo" src={team.logo} alt={team.name} />
              </div>
              <div className="body">
                <h3>{team.name}</h3>
                <p>{team.players.map((p) => p.name).join(' and ')}</p>
                <div className="res"><span>{t.name} {t.edition}</span><span style={{ color: '#ffd700' }}>See the tournament</span></div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
