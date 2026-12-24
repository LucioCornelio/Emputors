import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// F5 keeps the reading position. Pages load their content after the first paint (guides, build orders),
// so the browser's own restore lands too early. The position is kept per page (path + query) in
// sessionStorage and set again after a reload, a few times while the content grows, until the reader
// scrolls on their own. Only a reload restores: a shared link with a section (#nivel-1) opens that section.

const KEY = 'scroll-pos:';
const pageKey = () => `${KEY}${window.location.pathname}${window.location.search}`;

const isReload = () => {
  try {
    const nav = performance.getEntriesByType('navigation')[0];
    return nav ? nav.type === 'reload' : performance.navigation?.type === 1;
  } catch { return false; }
};

// Decided once, at load: the saved position of this page if the page was reloaded
const initial = (() => {
  if (typeof window === 'undefined' || !isReload()) return null;
  const y = Number(sessionStorage.getItem(pageKey()));
  return y > 0 ? { key: pageKey(), y } : null;
})();
let pending = !!initial;

// After a reload the saved position wins over the section in the URL, while that section is the one
// the page was loaded with (the index changes the hash when used)
const initialHash = typeof window === 'undefined' ? '' : window.location.hash;
export const reloadKeepsPosition = () => !!initial && window.location.hash === initialHash;

export const useScrollMemory = () => {
  const { pathname, search, hash } = useLocation();
  const navType = useNavigationType();
  const firstPath = useRef(pathname);

  useEffect(() => {
    if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
  }, []);

  // Save the position of the current page
  useEffect(() => {
    const key = `${KEY}${pathname}${search}`;
    let frame = 0;
    const save = () => { try { sessionStorage.setItem(key, String(Math.round(window.scrollY))); } catch { /* storage full or blocked */ } };
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(save); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', save);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('pagehide', save); };
  }, [pathname, search]);

  // Moving to another page: a link opens it at the top (or at its #section, which the page handles);
  // Back/Forward returns to where the reader was on that page
  useEffect(() => {
    if (firstPath.current === pathname) { firstPath.current = null; return undefined; }
    firstPath.current = null;
    if (navType !== 'POP') {
      if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
      return undefined;
    }
    const y = Number(sessionStorage.getItem(`${KEY}${pathname}${search}`)) || 0;
    const go = () => { if (Math.abs(window.scrollY - y) > 2) window.scrollTo({ top: y, behavior: 'instant' }); };
    go();
    const timers = [50, 200, 500].map(ms => setTimeout(go, ms));
    return () => timers.forEach(clearTimeout);
    // Only a change of page counts, not a change of tab (?tab=) or section (#)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // After a reload, go back to the saved position while the content loads
  useEffect(() => {
    if (!pending || !initial || initial.key !== `${KEY}${pathname}${search}`) { pending = false; return; }
    const y = initial.y;
    const evs = ['wheel', 'touchmove', 'keydown', 'mousedown'];
    let timers = [];
    const clear = () => { timers.forEach(clearTimeout); timers = []; evs.forEach(ev => window.removeEventListener(ev, userScroll)); };
    const stop = () => { pending = false; clear(); };
    const go = () => { if (Math.abs(window.scrollY - y) > 2) window.scrollTo({ top: y, behavior: 'instant' }); };
    const userScroll = (e) => { if (e.type !== 'keydown' || ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) stop(); };
    evs.forEach(ev => window.addEventListener(ev, userScroll, { passive: true }));
    go();
    timers = [50, 150, 300, 600, 1000, 1600, 2500, 4000].map(ms => setTimeout(go, ms));
    timers.push(setTimeout(stop, 4100));
    return clear;
    // Runs on the first page only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
};
