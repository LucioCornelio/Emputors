import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { LORE } from '../content/lore';
import { ROSTER } from '../content/roster';
import { TOURNAMENTS, DUEL } from '../content/tournaments';
import { SHOW_MATCHES, scoreOf, winnerOf, statusOf, playerRecords, fmtDate } from '../content/showmatches';
import { GUIDES } from '../content/academy/guides';
import { useCinzel } from './showmatches/common';
import './showmatches/showmatches.css';
import './home.css';

const face = (name) => `/clan/roster/faces/${String(name).toLowerCase()}.webp`;

// Figure without background (same cut-outs and mirroring as the show match result hero): portraits look left,
// so the left one is mirrored to look inwards; DUEL flip marks a portrait that already looks right. Loser = defeat cut-out
function Figure({ player, side, won }) {
  const id = player.name.toLowerCase();
  const d = DUEL[id] || {};
  const flip = won || d.flipLose === undefined ? !!d.flip : d.flipLose;
  const mirror = side === 0 ? !flip : flip;
  return (
    <div className={`h-fig ${side === 0 ? 'l' : 'r'} ${won ? '' : 'lost'}`}>
      <i style={{ backgroundImage: `url(/clan/roster/cutouts/${id}_${won ? 'win' : 'lose'}.webp)`, transform: mirror ? 'scaleX(-1)' : 'none' }} />
    </div>
  );
}

// Show match to feature: the next one (live or upcoming) if there is one, else the last one played
function featuredMatch(now) {
  const open = SHOW_MATCHES.filter((m) => statusOf(m, now) !== 'finished').sort((a, b) => new Date(a.startAt) - new Date(b.startAt));
  if (open.length) return open[0];
  return [...SHOW_MATCHES].filter((m) => winnerOf(m) !== null).sort((a, b) => new Date(b.startAt) - new Date(a.startAt))[0];
}

// LEAT 12 (external league): dates from the official Handbook T12, same as /competitions/leat-12
function leatLine(now) {
  if (now < new Date('2027-01-18T00:00:00+01:00').getTime()) return 'Registration open until 17 Jan 2027. Starts Wednesday 20 Jan 2027.';
  if (now < new Date('2027-03-24T00:00:00+01:00').getTime()) return 'Season in progress. Group stage until 9 Mar 2027, playoffs until 23 Mar 2027.';
  return 'Season finished.';
}

export default function Home() {
  useCinzel();
  const [user, setUser] = useState(null);
  const [builds, setBuilds] = useState(null);
  const [now] = useState(() => Date.now());

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setUser(session?.user ?? null));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
    supabase.from('build_orders').select('id', { count: 'exact', head: true }).neq('is_deleted', true)
      .then(({ count, error }) => { if (!error && count) setBuilds(count); });
    return () => subscription.unsubscribe();
  }, []);

  const active = ROSTER.filter((r) => r.active);
  const played = SHOW_MATCHES.filter((m) => winnerOf(m) !== null);
  const games = played.reduce((n, m) => n + scoreOf(m)[0] + scoreOf(m)[1], 0);
  const m = featuredMatch(now);
  const st = m ? statusOf(m, now) : null;
  const sc = m ? scoreOf(m) : [0, 0];
  const w = m ? winnerOf(m) : null;
  const top = playerRecords()[0];
  const cups = [...TOURNAMENTS].reverse();
  const userName = user?.user_metadata?.full_name || user?.user_metadata?.name;

  const stats = [
    [active.length, 'Active members', '/clan/roster'],
    [played.length, 'Show matches', '/show-matches'],
    [games, 'Show match games', '/show-matches'],
    [TOURNAMENTS.length, 'Internal tournaments', '/tournaments'],
    ...(builds ? [[builds, 'Build orders', '/academy/build-orders']] : []),
  ];

  return (
    <div className="smx home">
      {/* Hero: logo, motto and the red moon */}
      <section className="h-hero">
        <div className="h-in">
          <img src="/logo_emputors.webp" alt="Emputors" className="h-logo" />
          <div className="h-kick">Age of Empires II clan</div>
          <h1 className="cz h-motto">{LORE.motto}</h1>
          <p className="h-short">{LORE.short}</p>
          {userName && <p className="h-hi">Welcome back, <b>{userName}</b>.</p>}
          <div className="btns h-btns">
            <Link to="/clan/roster" className="btn gold">Meet the clan</Link>
            <Link to="/academy/build-orders" className="btn ghost">Build Orders</Link>
            <Link to="/clan/about" className="h-link">Read the lore ›</Link>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="h-stats">
        {stats.map(([n, label, to]) => (
          <Link key={label} to={to} className="h-stat"><b className="cz">{n}</b><small>{label}</small></Link>
        ))}
      </section>

      {/* What is on: featured show match and competitions */}
      <section className="h-on">
        {m && (
          <Link to={`/show-matches/${m.id}`} className="h-sm" style={{ backgroundImage: `url(${m.banner || '/stream/showmatch/bg.webp'})` }}>
            <div className="h-sm-top">
              <span className="sec">{st === 'finished' ? 'Latest show match' : 'Next show match'}</span>
              {st === 'live' && <span className="badge b-live">Live</span>}
              {st === 'upcoming' && <span className="badge b-gold">Upcoming</span>}
            </div>
            {m.players.map((p, i) => <Figure key={p.name} player={p} side={i} won={w === null || w === i} />)}
            <div className="h-shade" />
            <div className="h-sm-vs">
              <b className={w !== null && w !== 0 ? 'lost' : ''}>{m.players[0].name}</b>
              <span className="h-sm-score cz">{st === 'upcoming' ? 'VS' : `${sc[0]} : ${sc[1]}`}</span>
              <b className={w !== null && w !== 1 ? 'lost' : ''}>{m.players[1].name}</b>
            </div>
            <div className="h-sm-meta">
              {fmtDate(m.startAt)} · Bo{m.bestOf} · {m.maps.join(', ')}{m.label ? ` · ${m.label}` : ''}
              <span className="h-go">Open ›</span>
            </div>
          </Link>
        )}

        <div className="h-comp">
          <div className="sec">Competitions</div>
          <Link to="/competitions/leat-12" className="box h-card">
            <span className="badge b-gold">Active</span>
            <h3>LEAT 12</h3>
            <p>Liga Española de AoE2, season 12. External 1v1 league.</p>
            <small>{leatLine(now)}</small>
          </Link>
          <Link to="/tournaments/master-of-puppets" className="box h-card h-mop">
            <span className="badge b-done">Planned</span>
            <h3>Master of Puppets</h3>
            <p>Internal 2v2 tournament: Puppeteer and Puppet, Arabia and Arena.</p>
            <small>To be confirmed.</small>
          </Link>
          {top && (
            <Link to="/show-matches" className="box h-card h-top">
              <img src={face(top.name)} alt="" />
              <div>
                <small>Best show match win rate</small>
                <h3>{top.name}</h3>
                <p>{Math.round(top.rate * 100)}% · {top.w}-{top.l} series · {top.gw}-{top.gl} games</p>
              </div>
            </Link>
          )}
        </div>
      </section>

      {/* The clan */}
      <section className="h-sec">
        <div className="h-head"><h2 className="cz">The clan</h2><Link to="/clan/roster">Full roster ›</Link></div>
        <div className="h-faces">
          {active.map((r) => (
            <Link key={r.id} to={`/clan/roster/${r.id}`} className="h-face">
              <img src={face(r.id)} alt={r.name} />
              <b>{r.name}</b>
              <small>{r.title}</small>
            </Link>
          ))}
        </div>
      </section>

      {/* Champions */}
      <section className="h-sec">
        <div className="h-head"><h2 className="cz">Champions</h2><Link to="/tournaments">All tournaments ›</Link></div>
        <div className="h-cups">
          {cups.map((t) => {
            const champ = t.teams?.find((x) => x.id === t.champion);
            const names = champ ? (champ.players || []).map((p) => p.now || p.name).join(' and ') : '';
            return (
              <Link key={t.id} to={`/tournaments/${t.id}`} className="h-cup" style={{ backgroundImage: `url(${t.banner})` }}>
                <img src={t.cup} alt="" />
                <div>
                  <h3>{t.name} {t.edition}</h3>
                  <p>{t.summary}</p>
                  {champ && <small>Champion: <b>{champ.name}</b>{champ.players?.length > 1 ? ` (${names})` : ''}</small>}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Academy */}
      <section className="h-sec">
        <div className="h-head"><h2 className="cz">Academy</h2><Link to="/academy">All of the Academy ›</Link></div>
        <div className="h-acad">
          <Link to="/academy/build-orders" className="box h-ac main">
            <h3>Build Orders</h3>
            <p>{builds ? `${builds} build orders` : 'Build orders'} with step by step timings, filters by strategy and a Game Mode to follow them while playing.</p>
          </Link>
          {GUIDES.map((g) => (
            <Link key={g.id} to={`/academy/guides/${g.id}`} className="box h-ac">
              <h3>{g.title}</h3>
              <p>{g.subtitle}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
