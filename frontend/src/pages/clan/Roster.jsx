import { useState } from 'react';
import { ROSTER } from '../../content/roster';
import { useCinzel } from '../showmatches/common';
import '../showmatches/showmatches.css';
import './roster.css';

// Clan Roster: one card per player. Hover (or tap) shows the defeat portrait.
function Card({ p }) {
  const [lose, setLose] = useState(false);
  return (
    <article className={'rcard' + (p.active ? '' : ' off')}>
      <div className={'rpic' + (lose ? ' lose' : '')} onClick={() => setLose(!lose)} title="Tap to switch portrait">
        <i className="w" style={{ backgroundImage: `url(${p.win})` }} />
        <i className="l" style={{ backgroundImage: `url(${p.lose})` }} />
        {p.role && <span className="badge b-gold rrole">{p.role}</span>}
        {!p.active && <span className="badge b-done rrole">Inactive</span>}
        <div className="rname">
          <h3 className="cz">{p.name}</h3>
          <div className="rtitle">{p.title}</div>
        </div>
      </div>
      <div className="rbody">
        {p.aka?.length > 0 && <div className="raka">aka {p.aka.join(' · ')}</div>}
        {p.quote && <blockquote>"{p.quote}"</blockquote>}
        <p>{p.bio}</p>
        {p.move && <div className="rfact"><small>Signature move</small>{p.move}</div>}
        {p.opening && <div className="rfact"><small>Favourite opening</small>{p.opening}</div>}
      </div>
    </article>
  );
}

export default function Roster() {
  useCinzel();
  const active = ROSTER.filter((p) => p.active);
  const inactive = ROSTER.filter((p) => !p.active);
  return (
    <div className="smx roster">
      <h1 className="pt">Clan Roster</h1>
      <p className="sub">The players of Emputors, their signature moves and their favourite openings. Hover over a portrait to see how the game usually ends.</p>
      <div className="sec">Active players · {active.length}</div>
      <div className="rgrid">{active.map((p) => <Card key={p.id} p={p} />)}</div>
      <div className="sec" style={{ marginTop: 40 }}>Inactive · {inactive.length}</div>
      <div className="rgrid">{inactive.map((p) => <Card key={p.id} p={p} />)}</div>
    </div>
  );
}
