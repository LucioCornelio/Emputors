import { Link } from 'react-router-dom';
import { useCinzel } from './common';
import './showmatches.css';

// Tournaments menu: Emputors Tournaments (internal), Clan Participations (external), Hall of Fame (internal champions).

const INTERNAL = [
  { name: 'Master of Puppets', text: 'Internal tournament · Planned, to be confirmed', img: '/fondo_torneo.png', status: 'Coming soon' },
];

export function EmputorsTournaments() {
  useCinzel();
  return (
    <div className="smx">
      <h1 className="pt">Emputors Tournaments</h1>
      <p className="sub">Internal tournaments of the clan.</p>
      <div className="grid">
        {INTERNAL.map((t) => (
          <div className="card" key={t.name}>
            <div className="mini" style={{ backgroundImage: `url(${t.img})` }}><span className="badge b-gold">Planned</span></div>
            <div className="body">
              <h3>{t.name}</h3><p>{t.text}</p>
              <div className="res"><span /><span style={{ color: '#ffd700' }}>{t.status}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const PARTICIPATIONS = [
  { name: 'LEAT 11', text: '2v2 league · Arabia and Arena', img: '/maps/Arena.png', to: '/tournaments/current', link: 'Standings and matches' },
  { name: 'Clan Wars VII', text: '3v3 clan wars · Emputors team', img: '/maps/Arabia.png', to: '/tools/clan-wars-vii', link: 'Draft tool archive' },
];

export function ClanParticipations() {
  useCinzel();
  return (
    <div className="smx">
      <h1 className="pt">Clan Participations</h1>
      <p className="sub">External tournaments where Emputors took part.</p>
      <div className="grid">
        {PARTICIPATIONS.map((t) => (
          <Link className="card" key={t.name} to={t.to}>
            <div className="mini" style={{ backgroundImage: `url(${t.img})` }}><span className="badge b-gold">Tournament</span></div>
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
      <div className="next" style={{ minHeight: 220 }}>
        <div className="sec" style={{ marginBottom: 10 }}>Champions</div>
        <div className="q" style={{ fontSize: 30 }}>No tournament played yet</div>
        <div className="meta" style={{ marginTop: 10 }}>The first champion will be listed here.</div>
      </div>
    </div>
  );
}
