// LEAT 12 Map Plan: what Javier saw in the pro VODs (homework notes), one entry per game watched.
// Facts from his notes only; strategies per map are rebuilt from here once there are enough games.
export const OBSERVATIONS = {
  crownwood: [
    { date: '2026-05-24', player: 'ACCM', civ: 'Khitans', opp: 'Liereyy', oppCiv: 'Khmer', won: true, text: 'Double Stable opening, Light Cavalry in Castle Age, then Steppe Lancers.' },
    { date: '2026-05-19', player: 'ACCM', civ: 'Khitans', opp: 'Hearttt', oppCiv: 'Gurjaras', won: true, text: 'Scouts into Skirmishers, plays defensively and wins the late game with Camels and Skirmishers.' },
  ],
  monocle: [
    { date: '2026-12-06', player: 'Scotty', civ: 'Romans', opp: 'steak', oppCiv: 'Sicilians', won: true, text: '17 pop Men-at-Arms into Archers and Skirmishers, then normal macro play.' },
    { date: '2026-03-22', player: 'Hera', civ: 'Romans', opp: 'Liereyy', oppCiv: 'Vikings', won: true, text: '16 villagers, 4 Men-at-Arms. After the first fight he defends, then adds Skirmishers.' },
    { date: '2026-03-15', player: 'TheViper', civ: 'Burgundians', opp: 'Mihai06', oppCiv: 'Italians', won: true, text: 'Plays the Flemish Militia opening, now outdated after the nerfs.' },
    { date: '2026-02-10', player: 'Sobek', civ: 'Dravidians', opp: 'z40', oppCiv: 'Wu', won: true, text: '18 pop Men-at-Arms into Archers. Towers at the fishing spots if needed, no hesitation. Deer pushed from behind the ring.' },
  ],
};

// Patterns that repeat across several games (only written when the notes show them)
export const PATTERNS = {
  monocle: 'Romans and Dravidians open with Men-at-Arms at 16 to 18 pop, then go into Archers and Skirmishers (3 games). The Burgundian Flemish Militia opening is outdated.',
};
