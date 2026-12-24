import { Link } from 'react-router-dom';
import { LORE } from '../../content/lore';
import { useCinzel } from '../showmatches/common';
import '../showmatches/showmatches.css';
import './roster.css';

// About: the clan lore, English and Spanish side by side (one under the other on mobile).
export default function About() {
  useCinzel();
  return (
    <div className="smx roster">
      <h1 className="pt">About</h1>
      <div className="lore-band lore-head">
        <div className="sec">The lore of Emputors</div>
        <h2 className="cz">{LORE.title}</h2>
        <div className="motto cz">{LORE.motto}</div>
      </div>
      <div className="lore-cols">
        <div className="box lore-col">
          <div className="sec">English</div>
          <h3 className="cz">{LORE.title}</h3>
          {LORE.paragraphs.map((t) => <p key={t}>{t}</p>)}
        </div>
        <div className="box lore-col" lang="es">
          <div className="sec">Español</div>
          <h3 className="cz">{LORE.es.title}</h3>
          {LORE.es.paragraphs.map((t) => <p key={t}>{t}</p>)}
        </div>
      </div>
      <Link className="lk" style={{ display: 'inline-block', marginTop: 18 }} to="/clan/roster">Meet the Clan Roster</Link>
    </div>
  );
}
