import { Link } from 'react-router-dom';
import { LORE } from '../../content/lore';
import { useCinzel } from '../showmatches/common';
import '../showmatches/showmatches.css';
import './roster.css';

export default function About() {
  useCinzel();
  return (
    <div className="smx roster">
      <h1 className="pt">About</h1>
      <div className="lore-hero">
        <div className="lore-in">
          <div className="sec">The lore of Emputors</div>
          <h2 className="cz">{LORE.title}</h2>
          {LORE.paragraphs.map((t) => <p key={t}>{t}</p>)}
          <div className="motto cz">{LORE.motto}</div>
          <Link className="lk" to="/clan/roster">Meet the Clan Roster</Link>
        </div>
      </div>
    </div>
  );
}
