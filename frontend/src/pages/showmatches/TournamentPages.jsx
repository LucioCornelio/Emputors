import { Link } from 'react-router-dom';
import { titleHolder, fmtDate } from '../../content/showmatches';
import { useCinzel } from './common';
import './showmatches.css';

// Tournaments menu: Emputors Cups (internal), Clan Participations (external), Hall of Fame.

export function EmputorsCups() {
  useCinzel();
  return (
    <div className="smx">
      <h1 className="pt">Emputors Cups</h1>
      <p className="sub">Internal tournaments of the clan, all played under the same format.</p>
      <div className="next" style={{ minHeight: 220 }}>
        <div className="sec" style={{ marginBottom: 10 }}>First cup</div>
        <div className="q" style={{ fontSize: 30 }}>Format in preparation</div>
        <div className="meta" style={{ marginTop: 10 }}>Brackets, results and VODs of every cup will be published here.</div>
      </div>
    </div>
  );
}

const PARTICIPATIONS = [
  { name: 'LEAT 11', text: '2v2 league · Arabia and Arena', img: '/fondo_torneo.png', to: '/tournaments/current', link: 'Standings and matches' },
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
  const holder = titleHolder();
  return (
    <div className="smx">
      <h1 className="pt">Hall of Fame</h1>
      <p className="sub">Champions of the Emputors Cups and holders of the show match title.</p>
      <div className="holder">
        {holder && (
          <Link className="hcard" to={`/show-matches/${holder.match.id}`} style={{ backgroundImage: `url(${holder.match.banner})` }}>
            <div className="pp" style={{ backgroundImage: `url(${holder.player.win})` }} />
            <div className="tx">
              <span className="badge b-gold">Show match title holder</span>
              <div className="cz" style={{ fontWeight: 900, fontSize: 36, color: '#ffd700', marginTop: 8 }}>{holder.player.name.toUpperCase()}</div>
              <div style={{ color: '#cdbb95', fontSize: 13 }}>Since {fmtDate(holder.since, { weekday: undefined })} · Defences: {holder.defences}</div>
            </div>
          </Link>
        )}
        <div className="next">
          <div className="sec" style={{ marginBottom: 10 }}>Emputors Cup champions</div>
          <div className="q" style={{ fontSize: 30 }}>No cup played yet</div>
          <div className="meta" style={{ marginTop: 10 }}>The first champion will be listed here.</div>
        </div>
      </div>
    </div>
  );
}
