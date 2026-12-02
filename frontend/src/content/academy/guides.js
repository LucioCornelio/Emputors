// Academy guides registry. To add a guide (for example a 1v1 manual):
// 1. put its Markdown in this folder (kept as written, it is loaded with ?raw),
// 2. add an entry below. Each tab is either a Markdown manual ('markdown') or the 3v3 timings panel ('timings').
// The navbar and the /academy/guides/:guideId page read this list, nothing else needs to change.

export const GUIDES = [
  {
    id: 'team-games',
    menu: 'Team Games Guide',
    title: 'Team Games Guide',
    subtitle: '3v3 base, with 2v2 and 4v4 notes. Meta 2025-2026.',
    tabs: [
      { id: 'panel', label: 'Quick Panel (3v3 Timings)', kind: 'timings' },
      { id: 'manual', label: 'Master Manual', kind: 'markdown', load: () => import('./manual-tg-2026.md?raw').then(m => m.default) },
    ],
  },
];

export const guideById = (id) => GUIDES.find(g => g.id === id);
