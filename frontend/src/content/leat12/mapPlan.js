// LEAT 12 Map Plan: draft stance and two plans per map.
// First draft by Claude from the data in public/leat12.json (pros + ladder at 1200-1800); to be refined by Javier
// with build orders worked out in Carbon. Edit this file to change the plan; the scores and VODs come from the data.
//
// stance: 'Home' (pick it as one of your 2 home maps), 'Neutral' (fine if it lands), 'Ban' (ban or snipe it)
// builds: ids from the build_orders table (shown as links to /academy/build-orders/<id>)

export const DRAFT_SUMMARY = [
  'Homes: Monocle and Bedouins. Each one is covered by a different main civ (Burgundians and Chinese), so the two homes do not fight over the same pick.',
  'Ban: Vale da Selva. It is the weakest map for the pool (best options score 56 and 53) and the ladder reference (Socotra) is loose.',
  'Snipe: take the opponent\'s home that is worst for your pool. Vale da Selva first if they home it, then Fernando de Noronha if you have not practised water.',
  'Dzong and Coastarena are good neutrals: Burgundians and Persians cover them well.',
  'Civ picks: 4 civs per series. Burgundians, Chinese, Persians and one of Vikings or Romans give every map at least one option scoring 54 or more. The handbook does not say whether a civ can be repeated within a series: ask the admins before the first match.',
];

export const MAP_PLAN = {
  dzong: {
    stance: 'Neutral',
    terrain: [
      'Each base starts inside a wall, as on Arena, but there is little wood inside it.',
      'The middle is open. You will need to take wood outside the wall early, so the Arena boom is less safe here.',
    ],
    plans: [
      { name: 'Plan A: Fast Castle boom', civs: ['Burgundians', 'Bohemians'], idea: 'Fast Castle behind the wall, get the first outside woodline covered with Scouts or a tower, then Knights (Burgundians) or Monks and Hussite Wagons (Bohemians).', builds: ['burgundians-arena-27pop-fc-scouts', 'any-arena-26pop-fc-scouts-monks'] },
      { name: 'Plan B: Castle drop and relics', civs: ['Wei', 'Malay'], idea: 'Castle on the opponent\'s outside woodline or on relics; deny their wood and they cannot boom.', builds: ['any-arena-25pop-castle-drop', 'any-arena-25-2-fc-light-cav-relic-control'] },
    ],
    avoid: ['Turks', 'Mayans'],
  },
  crownwood: {
    stance: 'Neutral',
    terrain: [
      'Open land with many small forests in hollows. There is plenty of wood everywhere and no single safe woodline.',
      'Easy to raid and easy to wall badly: plan for an open, mobile game.',
    ],
    plans: [
      { name: 'Plan A: Scouts into Knights', civs: ['Magyars', 'Persians'], idea: 'Feudal Scouts to deny wood and keep the opponent in their base, then Knights in Castle Age.', builds: ['any-any-18-1-stable-scouts', 'any-any-18-double-stable-scouts'] },
      { name: 'Plan B: Archers and map control', civs: ['Wei', 'Khitans'], idea: 'Archers in Feudal to take the forests between the bases. Wei is great with pros but only 52% at your level: practise it before you rely on it.', builds: ['any-arabia-19-1-range-archers'] },
    ],
    avoid: ['Vietnamese', 'Jurchens'],
  },
  monocle: {
    stance: 'Home',
    terrain: [
      'Both players start inside a ring, with a big forest in the middle of it.',
      'No ladder map is similar, so the plan rests on pro games only.',
    ],
    plans: [
      { name: 'Plan A: Burgundian Knights', civs: ['Burgundians'], idea: 'Fast Castle into Knights with early economy upgrades; Burgundians are 14-4 with pros here.', builds: ['any-any-25pop-fc-knights', 'burgundians-arena-27pop-fc-scouts'] },
      { name: 'Plan B: Infantry and archers', civs: ['Romans', 'Dravidians'], idea: 'Early pressure with Men-at-Arms (Romans) or archers and skirmishers (Dravidians) before the opponent booms.', builds: ['romans-morass-maa', 'dravidians-stranded-archers'] },
    ],
    avoid: ['Sicilians', 'Japanese', 'Armenians'],
  },
  bedouins: {
    stance: 'Home',
    terrain: [
      'Desert with a grid of tiny tree clumps and no big forests: lumber camps run out fast and must move.',
      'Very open. Feudal aggression works and walling is almost impossible.',
    ],
    plans: [
      { name: 'Plan A: Chinese Fast Feudal', civs: ['Chinese'], idea: 'Fast Feudal pressure with the Chinese extra villagers; strong both with pros and on African Clearing at your level.', builds: ['chinese-any-20-fast-feudal'] },
      { name: 'Plan B: Scouts into Knights', civs: ['Persians', 'Romans'], idea: 'Scouts to hunt woodcutters on the small clumps, then Knights.', builds: ['any-any-18-1-stable-scouts', 'any-any-25pop-fc-knights'] },
    ],
    avoid: ['Cumans', 'Mongols', 'Berbers'],
  },
  'vale-da-selva': {
    stance: 'Ban',
    terrain: [
      'Bases are close together and the edges of the map are thick jungle.',
      'Socotra is only a loose ladder reference, so the numbers here are the least reliable.',
    ],
    plans: [
      { name: 'Plan A: Infantry rush', civs: ['Romans'], idea: 'Men-at-Arms straight away: the bases are close, so early infantry arrives in time. Romans are the only pool civ that is good here.', builds: ['romans-morass-maa', 'any-chicken-arabia-19-men-at-arms'] },
      { name: 'Plan B: Archers', civs: ['Mayans', 'Celts'], idea: 'Archer play for the civs that pros win with here. Mayans are also strong on the ladder; neither is in the suggested pool.', builds: ['any-arabia-19-1-range-archers'] },
    ],
    avoid: ['Khitans', 'Tatars', 'Turks'],
  },
  'fernando-de-noronha': {
    stance: 'Neutral',
    terrain: [
      'Island map: each player has a big island, with small islands in between.',
      'The game is decided on the water. Only take it as a home if you have practised water.',
    ],
    plans: [
      { name: 'Plan A: Fishing Ships into Galleys', civs: ['Vikings', 'Armenians'], idea: 'Win the water in Feudal with Galleys, then land on the small islands. Vikings are 66 and Armenians 63 here.', builds: ['any-islands-19-3-fishing-ships-galleys'] },
      { name: 'Plan B: Water plus Castle Age landing', civs: ['Dravidians', 'Koreans'], idea: 'Hold the water, then land with siege and infantry in Castle Age.', builds: ['any-islands-19-3-fishing-ships-galleys'] },
    ],
    avoid: ['Byzantines', 'Romans'],
  },
  coastarena: {
    stance: 'Neutral',
    terrain: [
      'Arena-like base inside a wall, with a coast and fish behind it, and a big crescent forest between the players.',
      'No ladder map is similar: pro games only. It plays like a hybrid map: decide early whether to fight on the water.',
    ],
    plans: [
      { name: 'Plan A: Fast Castle boom', civs: ['Burgundians', 'Persians'], idea: 'Fish and boom behind the wall, then Fast Castle into Knights. Persians are 3-0 with pros here: good sign, tiny sample.', builds: ['any-any-24pop-fc-boom', 'any-any-25pop-fc-knights'] },
      { name: 'Plan B: Water pressure', civs: ['Muisca', 'Spanish'], idea: 'Fishing Ships and Fire Galleys to take the water, then archers on land.', builds: ['any-hybrid-21-4-fire-galleys-archers', 'any-hybrid-19-3-fishing-ships-archers'] },
    ],
    avoid: ['Armenians', 'Dravidians', 'Koreans'],
  },
};
