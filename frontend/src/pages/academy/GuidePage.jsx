import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import useNarrow from '../../useNarrow';
import { C } from './theme';
import { guideById, SECTIONS } from '../../content/academy/guides';

const SECTION_NAME = Object.fromEntries(SECTIONS.map(s => [s.id, s.title]));
import TimingsPanel from './TimingsPanel';

// The manual reader carries react-markdown: load it only when a Markdown tab is opened
const ManualView = lazy(() => import('./ManualView'));
// Tactical sheets carry Tailwind and recharts: same, only when a sheet tab is opened
const SheetView = lazy(() => import('./SheetView'));

const MAX_W = 1320, GUTTER = 24, WIDE_FROM = 1180;

// Loads the Markdown of a tab (kept in content/academy, imported with ?raw)
const MarkdownTab = ({ tab }) => {
  const [src, setSrc] = useState({ id: null, text: null });
  useEffect(() => {
    let alive = true;
    tab.load().then(text => { if (alive) setSrc({ id: tab.id, text }); });
    return () => { alive = false; };
  }, [tab]);
  if (src.id !== tab.id) return <Loading />;
  return <Suspense fallback={<Loading />}><ManualView source={src.text} /></Suspense>;
};

const Loading = () => <div style={{ padding: '40px 0', color: C.textDim, textAlign: 'center' }}>Loading...</div>;

const GuidePage = () => {
  const { guideId } = useParams();
  const [params, setParams] = useSearchParams();
  const narrow = useNarrow();
  const guide = guideById(guideId);
  const [vw, setVw] = useState(() => window.innerWidth);

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Wider page on big screens; the site frame (navbar) follows it, as in the build order detail
  const width = vw >= WIDE_FROM ? Math.min(MAX_W, vw - 2 * GUTTER) : null;
  useEffect(() => {
    const root = document.documentElement;
    if (width) { root.style.setProperty('--page-w', `${width}px`); root.setAttribute('data-page-w', ''); }
    else root.removeAttribute('data-page-w');
    return () => root.removeAttribute('data-page-w');
  }, [width]);

  useEffect(() => { if (guide) document.title = `${guide.title} | Emputors`; }, [guide]);

  if (!guide) {
    return (
      <div style={{ padding: '3rem', color: C.text, textAlign: 'center' }}>
        <h2 style={{ color: C.textH }}>Guide not found</h2>
        <Link to="/academy" style={{ color: C.gold }}>Back to the Academy</Link>
      </div>
    );
  }

  const tab = guide.tabs.find(t => t.id === params.get('tab')) || guide.tabs[0];
  const setTab = (id) => setParams(id === guide.tabs[0].id ? {} : { tab: id }, { replace: true });

  return (
    <div style={{ textAlign: 'left' }}>
      {/* Sub tabs, same bar as Clan Wars VII */}
      <div className="no-print" role="tablist" style={{ display: 'flex', overflowX: 'auto', borderBottom: `2px solid ${C.border}`, backgroundColor: C.cardAlt, padding: narrow ? '0 0.5rem' : '0 1rem' }}>
        {guide.tabs.map(t => {
          const on = t.id === tab.id;
          return (
            <div key={t.id} role="tab" aria-selected={on} tabIndex={0} onClick={() => setTab(t.id)} onKeyDown={e => { if (e.key === 'Enter') setTab(t.id); }}
              style={{ padding: '10px 15px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', whiteSpace: 'nowrap', color: on ? C.gold : '#888', borderBottom: on ? `3px solid ${C.gold}` : '3px solid transparent', transition: 'all 0.2s' }}>
              {t.label}
            </div>
          );
        })}
      </div>

      <div style={{ padding: narrow ? '14px 12px 40px' : '20px 24px 60px' }}>
      <div className="no-print" style={{ marginBottom: '16px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '1px', textTransform: 'uppercase', color: C.textMute }}><Link to="/academy" style={{ color: 'inherit', textDecoration: 'none' }}>Academy</Link>{SECTION_NAME[guide.section] ? ` · ${SECTION_NAME[guide.section]}` : ''}</div>
        <div style={{ fontSize: narrow ? '22px' : '26px', fontWeight: 800, color: C.textH, lineHeight: 1.2 }}>{guide.title}</div>
        {guide.subtitle && <div style={{ fontSize: '13px', color: C.textDim, marginTop: '2px' }}>{guide.subtitle}</div>}
        </div>
        {/* Direct entry to a highlighted tab of the guide (shortcuts in guides.js), hidden while it is open */}
        {(guide.shortcuts || []).filter(id => id !== tab.id).map(id => {
          const t = guide.tabs.find(x => x.id === id);
          return t && (
            <button key={id} onClick={() => setTab(id)} style={{ background: C.gold, color: '#1a1408', border: 'none', borderRadius: '6px', padding: '9px 16px', fontSize: '14px', fontWeight: 800, cursor: 'pointer', whiteSpace: 'nowrap' }}>
              Open {t.label} ›
            </button>
          );
        })}
      </div>

      {tab.kind === 'timings' && <TimingsPanel />}
      {tab.kind === 'markdown' && <MarkdownTab tab={tab} />}
      {tab.kind === 'sheet' && <Suspense fallback={<Loading />}><SheetView tab={tab} /></Suspense>}
      </div>
    </div>
  );
};

export default GuidePage;
