import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ROSTER } from '../../content/roster';
import { LORE } from '../../content/lore';
import { TOURNAMENTS } from '../../content/tournaments';

// Tournaments won by a player (cup images shown on the card)
const titlesOf = (id) => TOURNAMENTS.filter((t) => t.teams.find((x) => x.id === t.champion)?.players.some((p) => p.roster === id));
import { useCinzel } from '../showmatches/common';
import '../showmatches/showmatches.css';
import './roster.css';

// Clan Roster: one card per player with the victory portrait.
function Card({ p }) {
  const navigate = useNavigate();
  // the card is already a link: the cup opens its tournament without nesting links
  const openCup = (e, t) => { e.preventDefault(); e.stopPropagation(); navigate(`/tournaments/${t.id}`); };
  return (
    <Link to={`/clan/roster/${p.id}`} id={p.id} className={'rcard' + (p.active ? '' : ' off')}>
      <div className="rpic">
        <i style={{ backgroundImage: `url(${p.win})` }} />
        {p.role && <span className="badge b-gold rrole">{p.role}</span>}
        {!p.active && <span className="badge b-done rrole">Inactive</span>}
        <div className="rcups">{titlesOf(p.id).map((t) => <img key={t.id} src={t.cup} alt={`${t.name} ${t.edition}`} title={`${t.name} ${t.edition}`} role="link" style={{ cursor: 'pointer' }} onClick={(e) => openCup(e, t)} />)}</div>
        <div className="rname">
          <h3 className="cz">{p.name}</h3>
          <div className="rtitle">{p.title}</div>
        </div>
      </div>
      <div className="rbody">
        {p.aka?.length > 0 && <div className="raka">aka {p.aka.join(' · ')}</div>}
        {p.quote && <blockquote>{[].concat(p.quote).map((q) => <div key={q}>"{q}"</div>)}</blockquote>}
        <p>{p.bio}</p>
        {p.move && <div className="rfact"><small>Signature move</small><b className="mv">{p.move.name}.</b> {p.move.text}</div>}
        {p.opening && <div className="rfact"><small>Favourite opening</small>{p.opening}</div>}
      </div>
    </Link>
  );
}

export default function Roster() {
  useCinzel();
  // Links from other pages (tournament teams) open a player's card: /clan/roster#<id>
  const { hash } = useLocation();
  useEffect(() => {
    const el = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) return;
    el.scrollIntoView({ block: 'center' });
    el.classList.add('pick');
    const t = setTimeout(() => el.classList.remove('pick'), 2600);
    return () => clearTimeout(t);
  }, [hash]);
  const active = ROSTER.filter((p) => p.active);
  const inactive = ROSTER.filter((p) => !p.active);
  return (
    <div className="smx roster">
      <h1 className="pt">Clan Roster</h1>
      <p className="sub">The players of Emputors, their signature moves and their favourite openings.</p>
      <div className="lore-band">
        <p>{LORE.short}</p>
        <div className="motto cz">{LORE.motto}</div>
        <Link className="lk" to="/clan/about">Read the lore</Link>
      </div>
      <div className="sec">Active players · {active.length}</div>
      <div className="rgrid">{active.map((p) => <Card key={p.id} p={p} />)}</div>
      <div className="sec" style={{ marginTop: 40 }}>Inactive · {inactive.length}</div>
      <div className="rgrid">{inactive.map((p) => <Card key={p.id} p={p} />)}</div>
    </div>
  );
}
