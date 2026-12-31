import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { supabase } from '../../supabaseClient';
import { SECTIONS, guidesIn } from '../../content/academy/guides';
import { STRATEGY_GROUPS, asList } from '../../data/buildOrderFilters';
import { useCinzel } from '../showmatches/common';
import '../showmatches/showmatches.css';
import './academy.css';

const groupLink = (g) => `/academy/build-orders?group=${encodeURIComponent(g)}`;

// /academy: the three sections of the Academy (Build Orders, Guides, Quick Sheets), from content/academy/guides.js
export default function AcademyHome() {
  const navigate = useNavigate();
  useCinzel();
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    document.title = 'Academy | Emputors';
    supabase.from('build_orders').select('strategy_groups').neq('is_deleted', true).then(({ data, error }) => {
      if (error || !data) return;
      const byGroup = {};
      data.forEach(b => asList(b.strategy_groups).forEach(g => { byGroup[g] = (byGroup[g] || 0) + 1; }));
      setCounts({ total: data.length, byGroup });
    });
  }, []);

  const [bo, guides, sheets] = SECTIONS;
  const groups = STRATEGY_GROUPS.filter(g => !counts || counts.byGroup[g]);

  return (
    <div className="smx academy">
      <header className="ac-top">
        <div className="ac-kick">Learn, train, win</div>
        <h1 className="pt">Academy</h1>
        <p className="sub">Everything the clan uses to get better: openings to follow in game, manuals to study and quick sheets for a matchup.</p>
      </header>

      {/* Build Orders: the tool, with shortcuts to each strategy */}
      <section className="ac-sec">
        <div className="ac-head"><h2 className="cz">{bo.title}</h2><Link to="/academy/build-orders">All build orders ›</Link></div>
        <Link to="/academy/build-orders" className="ac-bo">
          <div>
            <b className="cz">{counts ? counts.total : ''}</b>
            <small>{counts ? 'build orders' : 'Build orders'}</small>
          </div>
          <p>{bo.blurb}</p>
        </Link>
        <div className="ac-groups">
          {groups.map(g => (
            <Link key={g} to={groupLink(g)} className="ac-chip">{g}{counts && <span>{counts.byGroup[g]}</span>}</Link>
          ))}
        </div>
      </section>

      {/* Guides and Quick Sheets: one card per entry of guides.js */}
      {[guides, sheets].map(sec => (
        <section key={sec.id} className="ac-sec">
          <div className="ac-head"><h2 className="cz">{sec.title}</h2></div>
          <p className="ac-blurb">{sec.blurb}</p>
          <div className="ac-grid">
            {guidesIn(sec.id).map(g => (
              // The card opens the guide; each tab chip opens that tab (shortcut tabs are highlighted)
              <div key={g.id} role="link" tabIndex={0} className={`ac-card ${sec.id}`} onClick={() => navigate(`/academy/guides/${g.id}`)} onKeyDown={e => { if (e.key === 'Enter') navigate(`/academy/guides/${g.id}`); }}>
                <h3>{g.title}</h3>
                <p>{g.subtitle}</p>
                <div className="ac-tabs">{g.tabs.map((t, i) => (
                  <Link key={t.id} to={i === 0 ? `/academy/guides/${g.id}` : `/academy/guides/${g.id}?tab=${t.id}`} onClick={e => e.stopPropagation()} className={g.shortcuts?.includes(t.id) ? 'hot' : undefined}>
                    {g.shortcuts?.includes(t.id) ? `${t.label} ›` : t.label}
                  </Link>
                ))}</div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
