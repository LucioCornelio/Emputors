import { NavLink, Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { supabase } from '../supabaseClient'; // Supabase connection
import useNarrow from '../useNarrow';
import { GUIDES } from '../content/academy/guides';

// External competitions (not organised by the clan): active ones first, then past ones with their tools
const COMPETITIONS = [
  { title: 'Active', links: [['/competitions/leat-12', 'LEAT 12']] },
  { title: 'Past', links: [['/tools/clan-wars-vii', 'Clan Wars VII (3v3)'], ['/tools/leat11', 'LEAT 11']] },
];

// The bar hides while scrolling down and slides back in as soon as the reader scrolls up.
// --nav-h (its height while shown, 0 while hidden) lets sticky parts of the pages sit just under it.
// Jumps made by the page itself (index links) send 'nav:hide' so the bar does not cover the target.
const SLIDE = '0.25s ease';
const useAutoHide = (keepShown) => {
  const ref = useRef(null);
  const [hidden, setHidden] = useState(false);
  const keep = useRef(keepShown);
  useEffect(() => { keep.current = keepShown; }, [keepShown]);

  useEffect(() => {
    let lastY = window.scrollY, frame = 0, quietUntil = 0;
    const height = () => (ref.current ? ref.current.offsetHeight : 0);
    const update = () => {
      const y = Math.max(0, window.scrollY), dy = y - lastY;
      if (y <= height() || keep.current) setHidden(false);
      else if (dy > 4) setHidden(true);
      else if (dy < -4 && Date.now() > quietUntil) setHidden(false);
      if (Math.abs(dy) > 4 || y <= height()) lastY = y;
    };
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    const onHide = () => { quietUntil = Date.now() + 1200; if (window.scrollY > height()) setHidden(true); lastY = window.scrollY; };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('nav:hide', onHide);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('nav:hide', onHide); };
  }, []);

  const show = !hidden || keepShown;
  useEffect(() => {
    const set = () => document.documentElement.style.setProperty('--nav-h', `${show && ref.current ? ref.current.offsetHeight : 0}px`);
    set();
    window.addEventListener('resize', set);
    return () => window.removeEventListener('resize', set);
  });

  const style = {
    position: 'sticky', top: 0, zIndex: 1000,
    transform: show ? 'none' : 'translateY(calc(-100% - 2px))',
    transition: `transform ${SLIDE}, box-shadow ${SLIDE}`,
  };
  return { ref, style };
};

const Navbar = () => {
  const [dropdown, setDropdown] = useState(null);
  const [user, setUser] = useState(null); // State that holds the user
  const narrow = useNarrow();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const { ref: barRef, style: barStyle } = useAutoHide(dropdown !== null || (narrow && menuOpen));

  // Effect that listens for the user logging in or out
  useEffect(() => {
    // Get the initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    // Listen for changes (login or logout clicks)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({ 
      provider: 'discord',
      options: {
        redirectTo: window.location.origin
      }
    });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const navStyle = {
    backgroundColor: '#161920',
    borderBottom: '1px solid #2a2d36',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 2rem',
    height: '65px',
    ...barStyle,
  };

  const menuContainerStyle = {
    display: 'flex',
    gap: '5px',
    height: '100%'
  };

  const itemStyle = {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    height: '100%'
  };

  const getLinkStyle = ({ isActive }) => ({
    padding: '0 15px',
    color: isActive ? '#ffd700' : '#a0aab5',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'color 0.2s'
  });

  const dropdownStyle = {
    position: 'absolute',
    top: '100%',
    left: '0',
    backgroundColor: '#1a1c23',
    minWidth: '180px',
    padding: '8px 0',
    borderRadius: '4px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
    border: '1px solid #2a2d36',
    zIndex: 100,
  };

  const dropLinkStyle = {
    display: 'block',      
    textAlign: 'left',    
    padding: '10px 16px', 
    color: '#e0e0e0',
    textDecoration: 'none',
    fontSize: '14px',
    transition: 'background 0.2s, color 0.2s'
  };

  const dropHeadStyle = {
    textAlign: 'left', padding: '8px 16px 2px', fontSize: '11px', fontWeight: 'bold',
    letterSpacing: '1px', textTransform: 'uppercase', color: '#ffd700',
  };

  // Styles for the authentication section
  const authContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    minWidth: '150px',
    justifyContent: 'flex-end'
  };

  const loginBtnStyle = {
    backgroundColor: '#5865F2',
    color: 'white',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '13px',
    transition: 'background 0.2s',
  };

  const logoutBtnStyle = {
    backgroundColor: 'transparent',
    color: '#a0aab5', // Subtle blue-grey like the rest of the menu
    border: 'none',
    padding: '0',
    cursor: 'pointer',
    fontSize: '11px',
    fontWeight: 'bold',
    textAlign: 'left',
    marginTop: '2px',
    transition: 'color 0.2s'
  };

  const handleMouseEnter = (menu) => setDropdown(menu);
  const handleMouseLeave = () => setDropdown(null);

  const handleLinkHover = (e, isEnter) => {
    e.target.style.color = isEnter ? '#ffd700' : '#e0e0e0';
    e.target.style.backgroundColor = isEnter ? '#2a2d36' : 'transparent';
  };

  if (narrow) return <MobileNav user={user} onLogin={handleLogin} onLogout={handleLogout} open={menuOpen} setOpen={setMenuOpen} barRef={barRef} barStyle={barStyle} />;

  return (
    <nav ref={barRef} style={navStyle}>
      {/* Logo and name */}
      <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', minWidth: '150px' }}>
        <img 
          src="/logo_emputors.webp" 
          alt="Emputors" 
          style={{ height: '70px', objectFit: 'contain' }} 
        />
      </Link>

      {/* Structured navigation */}
      <div style={menuContainerStyle}>
        
        {/* Home */}
        <div style={itemStyle}><NavLink to="/" style={getLinkStyle}>Home</NavLink></div>

        {/* Tournaments Dropdown */}
        <div style={itemStyle} onMouseEnter={() => handleMouseEnter('tournaments')} onMouseLeave={handleMouseLeave}>
          <span style={{ cursor: 'default', padding: '0 15px', color: '#a0aab5', fontSize: '14px', fontWeight: '500' }}>Tournaments ▾</span>
          {dropdown === 'tournaments' && (
            <div style={dropdownStyle}>
              <Link to="/tournaments/internal" style={dropLinkStyle} onMouseEnter={e => handleLinkHover(e, true)} onMouseLeave={e => handleLinkHover(e, false)}>Emputors Tournaments</Link>
              <Link to="/tournaments/hall-of-fame" style={dropLinkStyle} onMouseEnter={e => handleLinkHover(e, true)} onMouseLeave={e => handleLinkHover(e, false)}>Hall of Fame</Link>
            </div>
          )}
        </div>

        {/* Competitions Dropdown: external tournaments (individual or by teams) and their tools */}
        <div style={itemStyle} onMouseEnter={() => handleMouseEnter('competitions')} onMouseLeave={handleMouseLeave}>
          <span onClick={() => setDropdown('competitions')} style={{ ...getLinkStyle({ isActive: pathname.startsWith('/competitions') || pathname === '/tools/clan-wars-vii' || pathname === '/tools/leat11' }), cursor: 'default' }}>Competitions ▾</span>
          {dropdown === 'competitions' && (
            <div style={dropdownStyle}>
              {COMPETITIONS.map(group => (
                <div key={group.title}>
                  <div style={dropHeadStyle}>{group.title}</div>
                  {group.links.map(([to, label]) => (
                    <Link key={to} to={to} style={dropLinkStyle} onMouseEnter={e => handleLinkHover(e, true)} onMouseLeave={e => handleLinkHover(e, false)}>{label}</Link>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Show Matches */}
        <div style={itemStyle}><NavLink to="/show-matches" style={getLinkStyle}>Show Matches</NavLink></div>

        {/* Academy Dropdown: build orders and the guides of content/academy/guides.js */}
        <div style={itemStyle} onMouseEnter={() => handleMouseEnter('academy')} onMouseLeave={handleMouseLeave}>
          {/* Opens the list only (also on a tap on tablets): no page is opened by default */}
          <span onClick={() => setDropdown('academy')} style={{ ...getLinkStyle({ isActive: pathname.startsWith('/academy') }), cursor: 'default' }}>Academy ▾</span>
          {dropdown === 'academy' && (
            <div style={dropdownStyle}>
              <Link to="/academy/build-orders" style={dropLinkStyle} onMouseEnter={e => handleLinkHover(e, true)} onMouseLeave={e => handleLinkHover(e, false)}>Build Orders</Link>
              {GUIDES.map(g => (
                <Link key={g.id} to={`/academy/guides/${g.id}`} style={dropLinkStyle} onMouseEnter={e => handleLinkHover(e, true)} onMouseLeave={e => handleLinkHover(e, false)}>{g.menu}</Link>
              ))}
            </div>
          )}
        </div>

        {/* Tools Dropdown */}
        <div style={itemStyle} onMouseEnter={() => handleMouseEnter('tools')} onMouseLeave={handleMouseLeave}>
          <span style={{ cursor: 'default', padding: '0 15px', color: '#a0aab5', fontSize: '14px', fontWeight: '500' }}>Tools ▾</span>
          {dropdown === 'tools' && (
            <div style={dropdownStyle}>
              <Link to="/tools/advanced-search" style={dropLinkStyle} onMouseEnter={e => handleLinkHover(e, true)} onMouseLeave={e => handleLinkHover(e, false)}>Advanced Search</Link>
            </div>
          )}
        </div>

        {/* Clan Dropdown */}
        <div style={itemStyle} onMouseEnter={() => handleMouseEnter('clan')} onMouseLeave={handleMouseLeave}>
          <span style={{ cursor: 'default', padding: '0 15px', color: '#a0aab5', fontSize: '14px', fontWeight: '500' }}>Clan ▾</span>
          {dropdown === 'clan' && (
            <div style={dropdownStyle}>
              <Link to="/clan/roster" style={dropLinkStyle} onMouseEnter={e => handleLinkHover(e, true)} onMouseLeave={e => handleLinkHover(e, false)}>Roster</Link>
              <Link to="/clan/about" style={dropLinkStyle} onMouseEnter={e => handleLinkHover(e, true)} onMouseLeave={e => handleLinkHover(e, false)}>About</Link>
            </div>
          )}
        </div>
        
      </div>

      {/* Authentication section (User / Login) */}
      {/* Authentication section (User / Login) */}
      <div style={authContainerStyle}>
        {!user ? (
          <button 
            onClick={handleLogin} 
            style={loginBtnStyle}
            onMouseEnter={e => e.currentTarget.style.backgroundColor = '#4752C4'}
            onMouseLeave={e => e.currentTarget.style.backgroundColor = '#5865F2'}
          >
            Login
          </button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span style={{ color: '#e0e0e0', fontSize: '13px', fontWeight: 'bold' }}>
                {user.user_metadata.full_name || user.user_metadata.name || 'Guerrero'}
              </span>
              <button 
                onClick={handleLogout} 
                style={logoutBtnStyle}
                onMouseEnter={e => e.currentTarget.style.color = '#ff6666'}
                onMouseLeave={e => e.currentTarget.style.color = '#a0aab5'}
              >
                Log Out
              </button>
            </div>
            {user.user_metadata.avatar_url && (
              <img 
                src={user.user_metadata.avatar_url} 
                alt="Avatar" 
                style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid #2a2d36' }} 
              />
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

// ---- Phone layout: logo, login and a menu button; the links open in a panel below ----
const MOBILE_SECTIONS = [
  { title: null, links: [['/', 'Home']] },
  { title: 'Academy', links: [['/academy/build-orders', 'Build Orders'], ...GUIDES.map(g => [`/academy/guides/${g.id}`, g.menu])] },
  { title: 'Tournaments', links: [['/tournaments/internal', 'Emputors Tournaments'], ['/tournaments/hall-of-fame', 'Hall of Fame']] },
  { title: 'Competitions', links: COMPETITIONS.flatMap(g => g.links) },
  { title: 'Show Matches', links: [['/show-matches', 'Show Matches']] },
  { title: 'Tools', links: [['/tools/advanced-search', 'Advanced Search']] },
  { title: 'Clan', links: [['/clan/roster', 'Roster'], ['/clan/about', 'About']] },
];

const MobileNav = ({ user, onLogin, onLogout, open, setOpen, barRef, barStyle }) => {
  const name = user && (user.user_metadata.full_name || user.user_metadata.name || 'Guerrero');
  const linkStyle = ({ isActive }) => ({
    display: 'block', textAlign: 'left', padding: '12px 20px', textDecoration: 'none',
    fontSize: '16px', color: isActive ? '#ffd700' : '#e0e0e0',
  });

  return (
    <nav ref={barRef} style={{ backgroundColor: '#161920', borderBottom: '1px solid #2a2d36', ...barStyle }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '56px', padding: '0 12px' }}>
        <Link to="/" onClick={() => setOpen(false)} style={{ display: 'flex', alignItems: 'center' }}>
          <img src="/logo_emputors.webp" alt="Emputors" style={{ height: '52px', objectFit: 'contain' }} />
        </Link>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {!user ? (
            <button onClick={onLogin} style={{ backgroundColor: '#5865F2', color: 'white', border: 'none', padding: '8px 14px', borderRadius: '4px', fontWeight: 'bold', fontSize: '14px' }}>Login</button>
          ) : user.user_metadata.avatar_url ? (
            <img src={user.user_metadata.avatar_url} alt="Avatar" style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid #2a2d36' }} />
          ) : null}
          <button
            type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}
            onClick={() => setOpen(o => !o)}
            style={{ width: '42px', height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: open ? '#2a2d36' : 'transparent', border: '1px solid #2a2d36', borderRadius: '6px', color: '#e0e0e0', fontSize: '22px', lineHeight: 1, cursor: 'pointer' }}
          >{open ? '✕' : '☰'}</button>
        </div>
      </div>

      {open && (
        <div style={{ borderTop: '1px solid #2a2d36', backgroundColor: '#1a1c23', paddingBottom: '8px', maxHeight: 'calc(100vh - 56px)', overflowY: 'auto' }}>
          {MOBILE_SECTIONS.map((sec, i) => (
            <div key={i} style={{ borderBottom: '1px solid #2a2d36', padding: '4px 0' }}>
              {sec.title && <div style={{ textAlign: 'left', padding: '10px 20px 2px', fontSize: '12px', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase', color: '#6b7280' }}>{sec.title}</div>}
              {sec.links.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} style={linkStyle} onClick={() => setOpen(false)}>{label}</NavLink>)}
            </div>
          ))}
          {user && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px 4px' }}>
              <span style={{ color: '#e0e0e0', fontSize: '14px', fontWeight: 'bold' }}>{name}</span>
              <button onClick={onLogout} style={{ background: 'transparent', border: '1px solid #444', borderRadius: '4px', color: '#ff6666', padding: '6px 12px', fontSize: '14px', fontWeight: 'bold' }}>Log Out</button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;