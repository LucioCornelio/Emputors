import { memo, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import useMinWidth from './useMinWidth';
import { C, IMPORTANCE } from './theme';
import { fold, splitSections, remarkAcademy, rehypeHighlight, rehypeTableCols, refTable, remarkRefs } from './mdTools';
import { Formula, Flowchart } from './MdVisuals';
import { reloadKeepsPosition } from '../../scrollMemory';

// Reader of a Markdown guide: sticky index with scroll spy, instant search, importance filter,
// GitHub alerts as callouts, wide tables, light flowcharts and formulas. The Markdown is shown as written.

const SPY_OFFSET = 140;
const NAV_TOP = 'var(--nav-h, 0px)';            // height of the site navbar while shown, 0 while hidden
const SLIDE = 'top 0.25s ease';                 // sticky parts follow the navbar as it slides

// Shareable links: the URL hash names a section (#nivel-1)
const setHash = (id) => window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}#${id}`);
const sectionUrl = (id) => `${window.location.origin}${window.location.pathname}${window.location.search}#${id}`;
const copyText = async (text) => {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { ok = false; }
    ta.remove();
    return ok;
  }
};

const LINK_CSS = `
.acad-h { position: relative; }
.acad-h .acad-link { opacity: 0; transition: opacity 0.15s; }
.acad-h:hover .acad-link, .acad-h .acad-link:focus-visible { opacity: 1; }
.acad-h.acad-tap { cursor: pointer; }
.acad-h.acad-tap .acad-link { opacity: 0.45; }
.acad-ref { color: #ffd700; text-decoration: underline dotted; text-underline-offset: 3px; cursor: pointer; }
.acad-ref:hover { text-decoration-style: solid; }
@keyframes acad-flash { from { background: rgba(255,215,0,0.22); } to { background: transparent; } }
section.acad-flash > .acad-h { animation: acad-flash 1.8s ease-out; border-radius: 4px; }
`;

const LinkIcon = () => (
  <svg width="0.8em" height="0.8em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

const CALLOUT = {
  note: { label: 'Note', color: '#66b2ff', icon: 'ℹ' },
  tip: { label: 'Tip', color: '#4ade80', icon: '✦' },
  important: { label: 'Important', color: '#a78bfa', icon: '!' },
  warning: { label: 'Warning', color: '#fbbf24', icon: '▲' },
  caution: { label: 'Caution', color: '#ff5c5c', icon: '✕' },
};

const mdComponents = (narrow) => ({
  p: ({ children }) => <p style={{ margin: '8px 0' }}>{children}</p>,
  strong: ({ children }) => <strong style={{ color: C.textH, fontWeight: 700 }}>{children}</strong>,
  em: ({ children }) => <em style={{ color: '#d4d8de' }}>{children}</em>,
  a: ({ href, children, ...props }) => props['data-ref']
    ? <a href={href} data-ref={props['data-ref']} className="acad-ref">{children}</a>
    : <a href={href} target="_blank" rel="noreferrer" style={{ color: C.gold }}>{children}</a>,
  hr: () => <hr style={{ border: 'none', borderTop: `1px solid ${C.border}`, margin: '22px 0' }} />,
  ul: ({ children }) => <ul style={{ margin: '6px 0', paddingLeft: '22px' }}>{children}</ul>,
  ol: ({ children, start }) => <ol start={start} style={{ margin: '6px 0', paddingLeft: '24px' }}>{children}</ol>,
  li: ({ children }) => <li style={{ margin: '5px 0' }}>{children}</li>,
  mark: ({ children }) => <mark style={{ background: 'rgba(255,215,0,0.35)', color: '#fff', borderRadius: '2px', padding: '0 1px' }}>{children}</mark>,
  span: (props) => {
    if (props['data-math']) return <Formula latex={props['data-math']} />;
    const rest = { ...props };
    delete rest.node;
    return <span {...rest} />;
  },
  pre: ({ children }) => <>{children}</>,
  code: ({ className, children }) => {
    const lang = /language-(\w+)/.exec(className || '')?.[1];
    const text = String(children ?? '');
    if (lang === 'mermaid') return <Flowchart code={text} narrow={narrow} />;
    if (lang === 'math') return <Formula latex={text} />;
    if (lang || text.includes('\n')) {
      return <pre style={{ background: '#12141a', border: `1px solid ${C.border}`, borderRadius: '8px', padding: '12px', overflowX: 'auto', fontSize: '13px', color: C.text }}><code>{children}</code></pre>;
    }
    return <code className={text.length <= 18 ? 'acad-cs' : undefined} style={{ display: 'inline', fontFamily: 'ui-monospace, Consolas, monospace', fontSize: '0.88em', padding: '1px 5px', borderRadius: '4px', background: '#262a35', color: '#fde68a', overflowWrap: 'anywhere' }}>{children}</code>;
  },
  blockquote: ({ children, ...props }) => {
    const c = CALLOUT[props['data-callout']];
    if (!c) {
      return <blockquote style={{ margin: '12px 0', padding: '10px 16px', borderLeft: `3px solid ${C.gold}`, background: 'rgba(255,215,0,0.05)', borderRadius: '0 6px 6px 0', color: C.text }}>{children}</blockquote>;
    }
    return (
      <div role="note" style={{ margin: '14px 0', padding: '10px 16px 8px', border: `1px solid ${c.color}55`, borderLeft: `4px solid ${c.color}`, background: `${c.color}12`, borderRadius: '8px', color: C.text }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: 800, letterSpacing: '0.8px', textTransform: 'uppercase', color: c.color }}>
          <span style={{ width: '18px', height: '18px', borderRadius: '50%', border: `1.5px solid ${c.color}`, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px' }}>{c.icon}</span>
          {c.label}
        </div>
        <div>{children}</div>
      </div>
    );
  },
  table: ({ children, ...props }) => <WideTable cols={Number(props['data-cols']) || 0} narrow={narrow}>{children}</WideTable>,
  thead: ({ children }) => <thead>{children}</thead>,
  tr: ({ children }) => <tr>{children}</tr>,
  th: ({ children, style }) => <th style={style}>{children}</th>,
  td: ({ children, style }) => <td style={style}>{children}</td>,
});

const TABLE_CSS = `
.acad-tw { position: relative; margin: 14px 0; }
.acad-ts { overflow-x: auto; border: 1px solid ${C.border}; border-radius: 8px; scrollbar-color: #4b5060 transparent; }
.acad-t { border-collapse: separate; border-spacing: 0; width: 100%; font-size: 14px; line-height: 1.5; }
.acad-t th, .acad-t td { text-align: left; padding: 10px 14px; }
.acad-t th { background: #22252f; color: ${C.gold}; font-size: 12.5px; font-weight: 800; letter-spacing: 0.3px; vertical-align: bottom; border-bottom: 2px solid ${C.border}; }
.acad-t td { vertical-align: top; color: #c9ced6; border-top: 1px solid ${C.border}; }
.acad-t tbody tr:first-child td { border-top: none; }
.acad-t.minw th { min-width: 140px; } .acad-t.minw td { min-width: 150px; }
.acad-t.minw.nw th { min-width: 120px; } .acad-t.minw.nw td { min-width: 130px; }
.acad-t.compact { font-size: 13.5px; } .acad-t.compact th, .acad-t.compact td { padding: 9px 10px; }
.acad-t.compact th { min-width: 0; } .acad-t.compact td { min-width: 0; }
.acad-t.compact td:first-child { min-width: 130px; }
.acad-t.dense { font-size: 13px; } .acad-t.dense th, .acad-t.dense td { padding: 8px 8px; } .acad-t.dense td:first-child { min-width: 110px; }
.acad-t.compact code.acad-cs { white-space: nowrap; }
.acad-t.stick th:first-child, .acad-t.stick td:first-child { position: sticky; left: 0; z-index: 1; background: ${C.bg}; box-shadow: 1px 0 0 ${C.border}; }
.acad-t.stick th:first-child { background: #22252f; }
.acad-t.stick.nw th:first-child, .acad-t.stick.nw td:first-child { min-width: 0; max-width: 34vw; }
.acad-tw .acad-fade { position: absolute; top: 1px; bottom: 1px; right: 1px; width: 44px; pointer-events: none; border-radius: 0 8px 8px 0; background: linear-gradient(to right, rgba(22,25,32,0), rgba(22,25,32,0.95)); }
.acad-hint { display: flex; justify-content: flex-end; align-items: center; gap: 6px; font-size: 11.5px; font-weight: 700; color: ${C.textDim}; margin: 0 2px 4px; }
`;

// Tables. On a computer a table with 4 or more columns uses a compact style so the whole table fits
// next to the index. When a table is still wider than the text (always on a phone) it scrolls sideways
// with the first column fixed, a fade on the cut edge and a hint above, so no column hides unannounced
const WideTable = ({ cols, narrow, children }) => {
  const box = useRef(null);
  const [over, setOver] = useState({ any: false, right: false });
  const compact = narrow ? cols < 3 : cols >= 4;
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const check = () => setOver({ any: el.scrollWidth > el.clientWidth + 2, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 2 });
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    el.addEventListener('scroll', check, { passive: true });
    return () => { ro.disconnect(); el.removeEventListener('scroll', check); };
  }, []);
  const cls = ['acad-t', compact ? 'compact' : 'minw', compact && cols >= 6 ? 'dense' : '', narrow ? 'nw' : '', over.any ? 'stick' : ''].join(' ');
  return (
    <div className="acad-tw">
      {over.any && <div className="acad-hint no-print">Scroll sideways to see all {cols} columns <span aria-hidden="true">→</span></div>}
      <div style={{ position: 'relative' }}>
        <div className="acad-ts" ref={box}><table className={cls}>{children}</table></div>
        {over.right && <div className="acad-fade" />}
      </div>
    </div>
  );
};

const Badge = ({ section }) => {
  if (!section.tagText) return null;
  const imp = IMPORTANCE[section.importance] || { color: C.textMute };
  return (
    <span style={{ display: 'inline-block', verticalAlign: 'middle', marginLeft: '10px', padding: '2px 9px', borderRadius: '999px', fontSize: '11px', fontWeight: 800, letterSpacing: '0.3px', color: imp.color, background: `${imp.color}1f`, border: `1px solid ${imp.color}66`, whiteSpace: 'nowrap' }}>
      {section.tagText}
    </span>
  );
};

const HEAD_STYLE = {
  1: { fontSize: '26px', color: C.textH, margin: '0 0 8px', lineHeight: 1.25, fontWeight: 800, letterSpacing: '-0.3px' },
  2: { fontSize: '22px', color: C.gold, margin: '34px 0 8px', lineHeight: 1.3, fontWeight: 800, paddingBottom: '8px', borderBottom: `1px solid ${C.border}` },
  3: { fontSize: '18px', color: C.textH, margin: '26px 0 6px', lineHeight: 1.35, fontWeight: 700 },
  4: { fontSize: '15.5px', color: '#d7dbe2', margin: '18px 0 4px', lineHeight: 1.4, fontWeight: 700 },
};

const inlineComponents = (narrow) => ({ ...mdComponents(narrow), p: ({ children }) => <>{children}</> });

const SectionBlock = memo(({ section, showBody, query, narrow, onCopy, refs }) => {
  const Tag = `h${section.level}`;
  const copy = (e) => { e.preventDefault(); e.stopPropagation(); onCopy(section.id); };
  const rehype = useMemo(() => [rehypeHighlight(query), rehypeTableCols], [query]);
  const comps = useMemo(() => mdComponents(narrow), [narrow]);
  const inline = useMemo(() => inlineComponents(narrow), [narrow]);
  const remark = useMemo(() => [remarkGfm, remarkAcademy, remarkRefs(refs, [section.id, ...section.ancestors])], [refs, section]);
  return (
    <section id={section.id} data-level={section.level} style={{ scrollMarginTop: `${SPY_OFFSET - 20}px` }}>
      <Tag className={`acad-h${narrow ? ' acad-tap' : ''}`} style={HEAD_STYLE[section.level]} onClick={narrow ? copy : undefined}>
        <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={rehype} components={inline}>{section.title.replace(/^(\d+)\.(\s)/, '$1\\.$2')}</ReactMarkdown>
        <Badge section={section} />
        <a href={`#${section.id}`} className="acad-link no-print" onClick={copy} aria-label="Copy link to this section" title="Copy link to this section"
          style={{ display: 'inline-flex', verticalAlign: 'middle', marginLeft: '8px', padding: '2px 4px', color: C.textMute, textDecoration: 'none', borderRadius: '4px' }}>
          <LinkIcon />
        </a>
      </Tag>
      {showBody && section.body && (
        <ReactMarkdown remarkPlugins={remark} rehypePlugins={rehype} components={comps}>{section.body}</ReactMarkdown>
      )}
    </section>
  );
});

const ManualView = ({ source }) => {
  const wide = useMinWidth(1024);
  const narrow = !useMinWidth(641);
  const sections = useMemo(() => splitSections(source), [source]);
  const refs = useMemo(() => refTable(sections), [sections]);
  const [query, setQuery] = useState('');
  const [levels, setLevels] = useState([]); // importance keys; empty = all
  const [activeId, setActiveId] = useState(null);
  const q = useDeferredValue(query);
  const contentRef = useRef(null);

  const doc = sections[0]?.level === 1 ? sections[0] : null;
  const body = doc ? sections.slice(1) : sections;

  // Which sections match the search and the importance filter; their ancestors stay as headings for context
  const { shown, context, count } = useMemo(() => {
    const fq = fold(q.trim());
    const filtering = fq.length > 0 || levels.length > 0;
    const shownSet = new Set(), ctx = new Set();
    body.forEach(s => {
      const okQ = !fq || s.search.includes(fq);
      const okL = !levels.length || levels.includes(s.importance);
      if (okQ && okL) { shownSet.add(s.id); s.ancestors.forEach(a => ctx.add(a)); }
    });
    return { shown: filtering ? shownSet : null, context: ctx, count: shownSet.size };
  }, [body, q, levels]);

  const toc = useMemo(() => body.filter(s => s.level === 2 || s.level === 3), [body]);
  const tocIdOf = useMemo(() => {
    const ids = new Set(toc.map(t => t.id));
    const map = {};
    body.forEach(s => { map[s.id] = ids.has(s.id) ? s.id : [...s.ancestors].reverse().find(a => ids.has(a)) || null; });
    return map;
  }, [body, toc]);

  const counts = useMemo(() => {
    const c = {};
    body.forEach(s => { if (s.tagText) c[s.importance] = (c[s.importance] || 0) + 1; });
    return c;
  }, [body]);

  // Scroll spy
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const els = contentRef.current ? contentRef.current.querySelectorAll('section[id]') : [];
        let cur = null;
        for (const el of els) {
          if (el.getBoundingClientRect().top <= Math.min(window.innerHeight * 0.35, 320)) cur = el.id; else break;
        }
        setActiveId(cur);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); };
  }, [shown]);

  // Open the section named in the URL hash. The text is rendered after load and flowcharts can still
  // change the height, so the jump is repeated briefly until the reader scrolls on their own.
  useEffect(() => {
    let timers = [];
    const stop = () => { timers.forEach(clearTimeout); timers = []; };
    const jumpToHash = () => {
      stop();
      const id = decodeURIComponent(window.location.hash.slice(1));
      // Back from a cross reference: the popstate handler puts the reader where they were
      if (!id || reloadKeepsPosition() || typeof window.history.state?.acadY === 'number') return;
      const go = () => { const el = document.getElementById(id); if (el) { window.dispatchEvent(new Event('nav:hide')); el.scrollIntoView({ block: 'start' }); setActiveId(id); } };
      go();
      timers = [100, 400, 900, 1600].map(ms => setTimeout(go, ms));
    };
    const userScroll = (e) => { if (e.type !== 'keydown' || ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) stop(); };
    jumpToHash();
    window.addEventListener('hashchange', jumpToHash);
    const evs = ['wheel', 'touchmove', 'keydown', 'mousedown'];
    evs.forEach(ev => window.addEventListener(ev, userScroll, { passive: true }));
    return () => { stop(); window.removeEventListener('hashchange', jumpToHash); evs.forEach(ev => window.removeEventListener(ev, userScroll)); };
  }, [sections]);

  const [toast, setToast] = useState(null);
  const toastTimer = useRef(0);
  const copyLink = useCallback(async (id) => {
    setHash(id);
    const ok = await copyText(sectionUrl(id));
    setToast(ok ? 'Link copied' : 'Copy failed, use the address bar');
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 1800);
  }, []);

  // Cross references in the text: each jump is a history entry, so the Back button and the browser's back
  // both return to the exact place of the click (saved in the entry left behind as acadY)
  const [canBack, setCanBack] = useState(() => !!window.history.state?.acadRef);
  const flashTimer = useRef(0);
  const jumpTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return false;
    window.dispatchEvent(new Event('nav:hide'));
    el.scrollIntoView({ block: 'start' });
    setActiveId(id);
    document.querySelectorAll('section.acad-flash').forEach(x => x.classList.remove('acad-flash'));
    void el.offsetWidth;
    el.classList.add('acad-flash');
    clearTimeout(flashTimer.current);
    flashTimer.current = setTimeout(() => el.classList.remove('acad-flash'), 1900);
    return true;
  }, []);
  const followRef = (id) => {
    const st = window.history.state || {};
    window.history.replaceState({ ...st, acadY: Math.round(window.scrollY) }, '');
    const next = { ...st, acadRef: id };
    delete next.acadY;
    window.history.pushState(next, '', `${window.location.pathname}${window.location.search}#${id}`);
    setCanBack(true);
    if (!jumpTo(id)) { setQuery(''); setLevels([]); [80, 250, 600, 1100].forEach(ms => setTimeout(() => jumpTo(id), ms)); }
  };
  const onContentClick = (e) => {
    const a = e.target.closest && e.target.closest('a[data-ref]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    followRef(a.getAttribute('data-ref'));
  };
  useEffect(() => {
    const onPop = () => {
      const st = window.history.state;
      setCanBack(!!st?.acadRef);
      if (typeof st?.acadY === 'number') {
        window.dispatchEvent(new Event('nav:hide'));
        window.scrollTo({ top: st.acadY, behavior: 'instant' });
      }
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const activeToc = activeId ? tocIdOf[activeId] : null;
  const goTo = (id) => { const el = document.getElementById(id); if (el) { window.dispatchEvent(new Event('nav:hide')); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); setHash(id); } };
  const toggleLevel = (k) => setLevels(l => l.includes(k) ? l.filter(x => x !== k) : [...l, k]);
  const isShown = (s) => !shown || shown.has(s.id);
  const isVisible = (s) => isShown(s) || context.has(s.id);

  const chip = (on, color) => ({
    padding: '5px 11px', borderRadius: '999px', cursor: 'pointer', fontSize: '12px', fontWeight: 700,
    border: `1px solid ${on ? color : C.border}`, background: on ? `${color}26` : 'transparent', color: on ? color : C.textDim,
  });

  const toolbar = (
    <div style={{ position: wide ? 'sticky' : 'static', top: NAV_TOP, transition: SLIDE, zIndex: 5, background: C.bg, padding: '12px 0 10px', borderBottom: wide ? `1px solid ${C.border}` : 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <div style={{ position: 'relative', flex: 1 }}>
          <input
            type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search the manual"
            aria-label="Search the manual"
            style={{ width: '100%', boxSizing: 'border-box', padding: '9px 34px 9px 12px', borderRadius: '8px', border: `1px solid ${C.border}`, background: C.card, color: C.textH, fontSize: '14px', outline: 'none' }}
          />
          {query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')} style={{ position: 'absolute', right: '6px', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', color: C.textDim, fontSize: '16px', cursor: 'pointer' }}>✕</button>}
        </div>
        {(shown) && <span style={{ fontSize: '12px', color: C.textDim, whiteSpace: 'nowrap' }}>{count} {count === 1 ? 'section' : 'sections'}</span>}
      </div>
      {/* Importance filter only for manuals whose sections carry importance tags */}
      {Object.keys(counts).length > 0 && <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
        <span style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.6px', textTransform: 'uppercase', color: C.textMute, marginRight: '2px' }}>Importance</span>
        <button type="button" onClick={() => setLevels([])} style={chip(levels.length === 0, C.gold)}>All</button>
        {Object.entries(IMPORTANCE).map(([k, v]) => (
          <button key={k} type="button" onClick={() => toggleLevel(k)} style={chip(levels.includes(k), v.color)}>
            {v.label}{counts[k] ? ` (${counts[k]})` : ' (0)'}
          </button>
        ))}
      </div>}
    </div>
  );

  const jump = !wide && (
    <div style={{ position: 'sticky', top: NAV_TOP, transition: SLIDE, zIndex: 5, background: C.bg, padding: '8px 0', borderBottom: `1px solid ${C.border}` }}>
        <select value={activeToc || ''} onChange={e => goTo(e.target.value)} aria-label="Jump to section"
          style={{ width: '100%', padding: '9px 10px', borderRadius: '8px', border: `1px solid ${C.border}`, background: C.card, color: C.text, fontSize: '14px' }}>
          <option value="" disabled>Jump to section</option>
          {toc.filter(isVisible).map(t => <option key={t.id} value={t.id}>{t.level === 3 ? '   ' : ''}{t.plain}</option>)}
        </select>
    </div>
  );

  return (
    <div style={{ display: 'grid', gridTemplateColumns: wide ? '270px minmax(0, 1fr)' : 'minmax(0, 1fr)', gap: '28px', textAlign: 'left', alignItems: 'start' }}>
      <style>{LINK_CSS + TABLE_CSS}</style>
      {toast && (
        <div role="status" className="no-print" style={{ position: 'fixed', left: '50%', bottom: '28px', transform: 'translateX(-50%)', zIndex: 50, padding: '9px 16px', borderRadius: '8px', background: '#1f2937', border: `1px solid ${C.gold}`, color: C.textH, fontSize: '14px', fontWeight: 700, boxShadow: '0 6px 20px rgba(0,0,0,0.45)' }}>
          {toast}
        </div>
      )}
      {wide && (
        <aside style={{ position: 'sticky', top: `calc(${NAV_TOP} + 12px)`, maxHeight: `calc(100vh - ${NAV_TOP} - 24px)`, transition: SLIDE, overflowY: 'auto', paddingRight: '6px', fontSize: '13px' }}>
          <div style={{ fontSize: '11px', fontWeight: 800, letterSpacing: '0.8px', textTransform: 'uppercase', color: C.textMute, padding: '14px 10px 8px' }}>Contents</div>
          <nav aria-label="Manual contents">
            {toc.map(t => {
              const on = t.id === activeToc;
              const vis = isVisible(t);
              const imp = IMPORTANCE[t.importance];
              return (
                <a key={t.id} href={`#${t.id}`} onClick={e => { e.preventDefault(); goTo(t.id); }}
                  style={{
                    display: 'flex', gap: '7px', alignItems: 'baseline', textDecoration: 'none',
                    padding: t.level === 2 ? '7px 10px' : '4px 10px 4px 20px', marginTop: t.level === 2 ? '6px' : 0,
                    borderLeft: `2px solid ${on ? C.gold : 'transparent'}`, background: on ? 'rgba(255,215,0,0.07)' : 'transparent',
                    color: on ? C.gold : t.level === 2 ? C.textH : C.textDim, fontWeight: t.level === 2 ? 700 : 500,
                    opacity: vis ? 1 : 0.35, lineHeight: 1.35,
                  }}>
                  {t.level === 3 && <span style={{ width: '6px', height: '6px', borderRadius: '50%', flexShrink: 0, background: imp && t.tagText ? imp.color : 'transparent', transform: 'translateY(-1px)' }} />}
                  <span>{t.plain}</span>
                </a>
              );
            })}
          </nav>
        </aside>
      )}

      {canBack && (
        <button type="button" className="no-print" onClick={() => window.history.back()} aria-label="Back to where you were" title="Back to where you were"
          style={{ position: 'fixed', right: narrow ? '14px' : '28px', bottom: narrow ? '18px' : '28px', zIndex: 40, display: 'flex', alignItems: 'center', gap: '8px', padding: narrow ? '10px 16px' : '9px 16px', borderRadius: '999px', background: '#1f2937', border: `1px solid ${C.gold}`, color: C.gold, fontSize: '14px', fontWeight: 800, cursor: 'pointer', boxShadow: '0 6px 20px rgba(0,0,0,0.45)' }}>
          <span aria-hidden="true" style={{ fontSize: '16px', lineHeight: 1 }}>←</span> Back
        </button>
      )}
      <div ref={contentRef} onClick={onContentClick} style={{ minWidth: 0, color: '#c9ced6', fontSize: '15px', lineHeight: 1.65 }}>
        {doc && (
          <div style={{ marginBottom: '6px' }}>
            <SectionBlock section={doc} showBody={!shown} query={q} narrow={narrow} onCopy={copyLink} refs={refs} />
          </div>
        )}
        {toolbar}
        {jump}
        {shown && count === 0 && <div style={{ padding: '30px 0', color: C.textDim }}>No sections match.</div>}
        {body.map(s => isVisible(s) && (
          <SectionBlock key={s.id} section={s} showBody={isShown(s)} query={q} narrow={narrow} onCopy={copyLink} refs={refs} />
        ))}
      </div>
    </div>
  );
};

export default ManualView;
