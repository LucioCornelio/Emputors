// Academy guides registry. To add a guide (for example a 1v1 manual):
// 1. put its Markdown in this folder (kept as written, it is loaded with ?raw),
// 2. add an entry below. The first tab is the default one. Each tab is either a Markdown manual ('markdown') or the 3v3 timings panel ('timings').
// The navbar and the /academy/guides/:guideId page read this list, nothing else needs to change.

export const GUIDES = [
  {
    id: 'team-games',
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
    menu: '1v1 Guide',
    title: '1v1 Guide',
    subtitle: 'Individual play from 0 to 1800 ELO: curriculum, training and mentoring.',
    tabs: [
      { id: 'manual', label: 'Master Manual', kind: 'markdown', load: () => import('./manual-1v1-2026.md?raw').then(m => m.default) },
    ],
  },
  {
    id: 'training-1v1',
    menu: '1v1 Training Guide',
    title: '1v1 Training Guide',
    subtitle: 'Drills and a 2-week plan to turn a strong economy into army (1350 to 1500 ELO).',
    tabs: [
      { id: 'manual', label: 'Training Manual', kind: 'markdown', load: () => import('./training-1v1-2026.md?raw').then(m => m.default) },
    ],
  },
];

export const guideById = (id) => GUIDES.find(g => g.id === id);
