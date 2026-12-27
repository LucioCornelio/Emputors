import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Browser tab title for every page. Fixed pages are named here by route; pages that show one
// item (a build, a guide, a show match, a player) set their own title with usePageTitle.
const SITE = 'Emputors';
const FIXED = [
  ['/', 'Home'],
  ['/tools/advanced-search', 'Advanced Search'],
  ['/tools/clan-wars-vii', 'Clan Wars VII Assistant'],
  ['/tools/leat11', 'LEAT 11 Draft'],
  ['/academy/build-orders', 'Build Orders'],
  ['/tournaments', 'Tournaments'],
  ['/competitions', 'Competitions'],
  ['/competitions/leat-12', 'LEAT 12'],
  ['/show-matches', 'Show Matches'],
  ['/clan/roster', 'Clan Roster'],
  ['/clan/about', 'About'],
  ['/admin/draft-plan-creator', 'Draft Plan Creator'],
];
const fixedTitle = (pathname) => {
  const path = pathname.replace(/\/+$/, '') || '/';
  const hit = FIXED.find(([p]) => p === path);
  return hit ? hit[1] : null;
};

export const pageTitle = (name) => (name ? `${name} | ${SITE}` : SITE);

// Runs before the pages' own effects (it sits before <Routes>), so a page title set by
// usePageTitle wins. Every route change resets the title, so no page keeps the last one.
export function RouteTitle() {
  const { pathname } = useLocation();
  useEffect(() => { document.title = pageTitle(fixedTitle(pathname)); }, [pathname]);
  return null;
}

// For pages that show one item: pass the item's name once it is known (null keeps the route title)
export function usePageTitle(name, full = false) {
  useEffect(() => { if (name) document.title = full ? name : pageTitle(name); }, [name, full]);
}
