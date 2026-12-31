import { Link } from 'react-router-dom';
import { useCinzel } from './common';
import { TOURNAMENTS } from '../../content/tournaments';
import './showmatches.css';

// Tournaments page (/tournaments): internal tournaments and their champions (trophy cabinet). External ones: Competitions (/competitions).

// Played tournaments come from content/tournaments.js (newest first); planned ones are listed here
const PLANNED = [
  { name: 'Master of Puppets', text: 'Internal 2v2 tournament (Puppeteer + Puppet) · Arabia and Arena · To be confirmed', img: '/fondo_torneo.webp', to: '/tournaments/master-of-puppets', link: 'Groups, rules and matches', badge: 'Planned' },
];
// Cup on the card banner: horizontal position of its centre, chosen so it does not cover the main figure of each banner (same size and baseline on every card)
const CUP_X = { 'spring-cup-2021': '50%', 'two-headed-dragon-cup-2020': '22%', 'king-of-the-desert-3': '22%', 'king-of-the-desert-4': '22%' };
const champName = (t) => t.teams.find((x) => x.id === t.champion)?.name;
const INTERNAL = [
  ...PLANNED,
  ...[...TOURNAMENTS].reverse().map((t) => ({
    name: `${t.name} ${t.edition}`, text: `${t.summary} · ${t.dates}`, img: t.banner, to: `/tournaments/${t.id}`,
    link: t.solo ? 'Results, players and videos' : 'Bracket, teams and videos', badge: 'Finished', champion: champName(t),
    cup: t.cup, cupX: CUP_X[t.id] || '50%',
  })),
];

// Titles per player: every player of a champion team gets one title (current nick when it changed)
const TITLES = Object.values([...TOURNAMENTS].reverse().reduce((acc, t) => {
  t.teams.find((x) => x.id === t.champion).players.forEach((p) => {
    acc[p.roster] = acc[p.roster] || { roster: p.roster, name: p.now || p.name, won: [] };
    acc[p.roster].won.push(t);
  });
  return acc;
}, {})).sort((a, b) => b.won.length - a.won.length || a.name.localeCompare(b.name));

// Tournaments page: trophy cabinet (one cup per played tournament, empty slot for the planned ones, titles per player) and then every internal tournament
export function Tournaments() {
  useCinzel();
  return (
    <div className="smx">
      <h1 className="pt">Tournaments</h1>
      <p className="sub">Internal tournaments of the clan and their champions.</p>
      <div className="cab">
        <div className="sec">Trophy Cabinet</div>
        <div className="cab-in">
          <div className="shelf">
            {[...TOURNAMENTS].reverse().map((t) => {
              const team = t.teams.find((x) => x.id === t.champion);
              return (
                <Link className="trophy" key={t.id} to={`/tournaments/${t.id}`}>
                  <img className="logo" src={team.logo} alt={team.name} />
                  <img className="cup" src={t.cup} alt={`${t.name} cup`} />
                  <b>{t.name}</b><small>{t.edition} · {team.name}</small>
                </Link>
              );
            })}
            {PLANNED.map((t) => (
              <Link className="trophy soon" key={t.name} to={t.to}>
                <div className="slot">?</div>
                <b>{t.name}</b><small>Next cup</small>
              </Link>
            ))}
          </div>
          <div className="titles">
            <div className="sec">Titles per player</div>
            {TITLES.map((r) => (
              <Link className="tp" key={r.roster} to={`/clan/roster/${r.roster}`}>
                <img className="face" src={`/clan/roster/faces/${r.roster}.webp`} alt="" />
                <div className="who"><b>{r.name}</b><small>{r.won.map((t) => `${t.name} ${t.edition}`).join(', ')}</small></div>
                <div className="cups">{r.won.map((t) => <img key={t.id} src={t.cup} alt="" title={`${t.name} ${t.edition}`} />)}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="sec">Emputors Tournaments</div>
      <div className="grid">
        {INTERNAL.map((t) => (
          <Link className="card" key={t.name} to={t.to}>
            <div className="mini" style={{ backgroundImage: `url(${t.img})` }}><span className={'badge ' + (t.badge === 'Planned' ? 'b-gold' : 'b-done')}>{t.badge}</span>{t.cup && <img className="bcup" src={t.cup} alt="" style={{ left: t.cupX }} />}</div>
            <div className="body">
              <h3>{t.name}</h3><p>{t.text}</p>
              <div className="res tr-res">{t.champion ? <span>Champion: <b>{t.champion}</b></span> : <span />}<span style={{ color: '#ffd700' }}>{t.link}</span></div>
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
