import { lazy } from 'react';

// Academy guides registry. To add a guide (for example a 1v1 manual):
// 1. put its Markdown in this folder (kept as written, it is loaded with ?raw),
// 2. add an entry below, with its section ('guides' for long manuals, 'sheets' for one screen quick sheets). The first tab is the default one. Each tab is either a Markdown manual ('markdown') the 3v3 timings panel ('timings') or a one screen tactical sheet ('sheet', a React file in sheets/).
// The navbar and the /academy/guides/:guideId page read this list, nothing else needs to change.

export const GUIDES = [
  {
    id: 'team-games',
    section: 'guides',
    menu: 'Team Games Guide',
    title: 'Team Games Guide',
    subtitle: '3v3 base, with 2v2 and 4v4 notes. Meta 2025-2026.',
    tabs: [
      { id: 'manual', label: 'Master Manual', kind: 'markdown', load: () => import('./manual-tg-2026.md?raw').then(m => m.default) },
      { id: 'panel', label: 'Quick Panel (3v3 Timings)', kind: 'timings' },
    ],
  },
  {
    id: '1v1',
    section: 'guides',
    menu: '1v1 Guide',
    title: '1v1 Guide',
    subtitle: 'Individual play from 0 to 1800 ELO: curriculum, training and mentoring.',
    tabs: [
      { id: 'manual', label: 'Master Manual', kind: 'markdown', load: () => import('./manual-1v1-2026.md?raw').then(m => m.default) },
    ],
  },
  {
    id: 'training-1v1',
    section: 'guides',
    menu: '1v1 Training Guide',
    title: '1v1 Training Guide',
    subtitle: 'Drills and a 2-week plan to turn a strong economy into army (1350 to 1500 ELO).',
    tabs: [
      { id: 'manual', label: 'Training Manual', kind: 'markdown', load: () => import('./training-1v1-2026.md?raw').then(m => m.default) },
    ],
  },
  {
    id: 'skirms-vs-cav-archers',
    section: 'sheets',
    menu: 'Skirms vs Cav Archers',
    title: 'Cheat Sheet: Elite Skirmishers vs Cavalry Archers',
    subtitle: 'One screen tactical HUD for ~1400 ELO: base plan, numbers, scouting tree and STOP rules.',
    tabs: [
      { id: 'sheet', label: 'Tactical Sheet', kind: 'sheet', component: lazy(() => import('./sheets/skirm-vs-ca.tsx')) },
    ],
  },
  {
    id: 'mapuche',
    section: 'sheets',
    menu: 'Mapuche (1v1 open maps)',
    title: 'Mapuche Master Manual',
    subtitle: 'Mapuche in 1v1 on open maps (Arabia): economy, openings, win conditions, units, rival archetypes and STOP rules, plus a timeline decision tree.',
    tabs: [
      { id: 'sheet', label: 'Master Manual', kind: 'sheet', component: lazy(() => import('./sheets/mapuche.tsx')) },
      { id: 'tree', label: 'Decision Tree', kind: 'sheet', component: lazy(() => import('./sheets/mapuche-tree.tsx')) },
    ],
    // Direct entries (menu and /academy) that open one tab of this guide
    shortcuts: [
      { tab: 'tree', menu: 'Mapuche Decision Tree', title: 'Mapuche Decision Tree', subtitle: 'Step by step decisions for Mapuche in 1v1 open maps, from map generation to the late game, plus the answers to the 14 most common rival compositions.' },
    ],
  },
];

// Sections of the Academy, in the order of the menu and the /academy page
export const SECTIONS = [
  { id: 'build-orders', title: 'Build Orders', blurb: 'Step by step openings with timings, filters by strategy and a Game Mode to follow them while playing.' },
  { id: 'guides', title: 'Guides', blurb: 'Long manuals to read and study: how to play team games and 1v1, and how to train.' },
  { id: 'sheets', title: 'Quick Sheets', blurb: 'One screen tactical cards for a matchup or a civ, made to keep open on a second monitor.' },
];

export const guidesIn = (section) => GUIDES.filter(g => g.section === section);


// Menu groups (navbar and phone menu): the Academy page, then each section with its links
export const ACADEMY_MENU = [
  { title: null, links: [['/academy', 'Academy Overview']] },
  ...SECTIONS.map(s => ({
    title: s.title,
    links: s.id === 'build-orders' ? [['/academy/build-orders', 'All Build Orders']] : guidesIn(s.id).flatMap(g => [[`/academy/guides/${g.id}`, g.menu], ...(g.shortcuts || []).map(c => [`/academy/guides/${g.id}?tab=${c.tab}`, c.menu])]),
  })),
];

export const guideById = (id) => GUIDES.find(g => g.id === id);
