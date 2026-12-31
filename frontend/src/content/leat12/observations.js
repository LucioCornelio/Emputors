// LEAT 12 Map Plan: what Javier saw in the pro VODs (homework notes), one entry per game watched.
// Facts from his notes only; strategies per map are rebuilt from here once there are enough games.
export const OBSERVATIONS = {
  crownwood: [
    { date: '2026-05-24', player: 'ACCM', civ: 'Khitans', opp: 'Liereyy', oppCiv: 'Khmer', won: true, text: 'Double Stable opening, Light Cavalry in Castle Age, then Steppe Lancers.' },
    { date: '2026-05-19', player: 'ACCM', civ: 'Khitans', opp: 'Hearttt', oppCiv: 'Gurjaras', won: true, text: 'Scouts into Skirmishers, plays defensively and wins the late game with Camels and Skirmishers.' },
    { date: '2026-05-02', player: 'Dr.Kozmonot', civ: 'Mapuche', opp: 'Barles', oppCiv: 'Mayans', won: true, text: 'Opens with Champis and Skirmishers, ends with Skirmishers and Konas against Plume Archers.' },
  ],
  monocle: [
    { date: '2026-12-06', player: 'Scotty', civ: 'Romans', opp: 'steak', oppCiv: 'Sicilians', won: true, text: '17 pop Men-at-Arms into Archers and Skirmishers, then normal macro play.' },
    { date: '2026-03-22', player: 'Hera', civ: 'Romans', opp: 'Liereyy', oppCiv: 'Vikings', won: true, text: '16 villagers, 4 Men-at-Arms. After the first fight he defends, then adds Skirmishers.' },
    { date: '2026-03-21', player: 'Hera', civ: 'Romans', opp: 'ACCM', oppCiv: 'Burgundians', won: true, text: '17 villagers, Men-at-Arms (Barracks before the Mill). Adds Men-at-Arms and a Blacksmith for infantry armor, and a few more Men-at-Arms in answer to Flemish Militia. Then an Archery Range with Skirmishers while keeping a steady flow of Men-at-Arms. Finishes in Castle Age with Long Swordsmen.' },
    { date: '2026-03-19', player: 'Sebastian', civ: 'Romans', opp: 'Barles', oppCiv: 'Mongols', won: true, text: '18 villagers, Men-at-Arms (Barracks before the Mill). Goes to an Archery Range instead of infantry armor: Archers and Skirmishers. Villagers on fish look very important. Chaotic game afterwards.' },
    { date: '2026-03-15', player: 'TheViper', civ: 'Burgundians', opp: 'Mihai06', oppCiv: 'Italians', won: true, text: 'Plays the Flemish Militia opening, now outdated after the nerfs.' },
    { date: '2026-03-06', player: 'Hearttt', civ: 'Burgundians', opp: 'Yo', oppCiv: 'Wei', won: true, text: 'Plays the Flemish Militia opening, now outdated after the nerfs.' },
    { date: '2026-02-25', player: 'Daniel', civ: 'Burgundians', opp: 'Kasva', oppCiv: 'Japanese', won: true, text: 'Plays the Flemish Militia opening, now outdated after the nerfs.' },
    { date: '2026-02-10', player: 'Sobek', civ: 'Dravidians', opp: 'z40', oppCiv: 'Wu', won: true, text: '18 pop Men-at-Arms into Archers. Towers at the fishing spots if needed, no hesitation. Deer pushed from behind the ring.' },
    { date: '2026-02-07', player: 'Hera', civ: 'Dravidians', opp: 'Lucho', oppCiv: 'Armenians', won: true, text: '19 villagers, Men-at-Arms into double Archery Range. Towers the fish and has 9 villagers fishing in Feudal Age (Dravidian bonus).' },
    { date: '2026-01-27', player: 'Gabi', civ: 'Dravidians', opp: 'ThunderboltX', oppCiv: 'Armenians', won: true, text: '19 villagers, walls up, then straight Archers. Looks like an adaptation after losing his Scout.' },
  ],
};

// Patterns that repeat across several games (only written when the notes show them)
export const PATTERNS = {
  monocle: 'Romans and Dravidians open with Men-at-Arms at 16 to 19 pop (Romans build the Barracks before the Mill), then go into Archers and Skirmishers (6 of 7 games). Fishing matters: towers on the fish if needed, Dravidians fish hard in Feudal Age. The Burgundian Flemish Militia opening (3 games, all before or around the nerfs) is outdated.',
};
