// Register of Emputors show matches (past and upcoming). Every show match page reads from here.
// To add a show match: append an entry (oldest first; on the same day, in the order they were played). Fields:
//   id          url slug (/show-matches/<id>)
//   startAt     ISO date and time with the Madrid offset, or only the date ('YYYY-MM-DD') when the time is unknown
//   players     [p1, p2]: p1 is home (left), p2 is away (right). { name, handle, elo, odds (AoE Buddy % before the match, optional),
//               win, lose (portraits), facing ('left' | 'right': where the portrait looks; it is mirrored when it would look outwards) }
//   label       optional name shown with the match (e.g. 'Cave Cup')
//   endAt       optional last day ('YYYY-MM-DD') when the match was played over several days
//   vods        optional, several videos: [{ label, url, date }]; each game then says which one with day (index)
//   bestOf, maps, rules, casters, vod (YouTube url, '' = pending), vodNote (optional note under the VOD, e.g. games missing from it)
//   tape        pre-match AoE Buddy comparison frozen on the day: [label, p1 value, p2 value] (optional)
//   stickers    sticker shown for each player after losing (index = player)
//   games       finished games: { map, civs: [p1 civ, p2 civ], winner: 0 | 1, duration ('mm:ss' or ''), vodAt (start of the game in the VOD, 'h:mm:ss' or 'mm:ss') }
//   stateId     row of showmatch_state (stream overlay) that drives the LIVE score while the match is on
const IMG = '/stream/showmatch/';
const ROSTER = '/clan/roster/';

export const SHOW_MATCHES = [
  {
    id: 'caronte-vs-luciocornelio-2020-10-02-1',
    startAt: '2020-10-02',
    players: [
      { name: 'Caronte', handle: 'Caronte', win: IMG + 'caronte_win.webp', lose: IMG + 'caronte_lose.webp', facing: 'left' },
      { name: 'LucioCornelio', handle: 'LucioCornelio', win: IMG + 'luciocornelio_win.webp', lose: IMG + 'luciocornelio_lose.webp', facing: 'left' },
    ],
    bestOf: 3,
    maps: ['Arabia'],
    rules: ['Best of 3: first to 2 wins takes the match.', 'Arabia on every game.'],
    casters: [],
    vod: 'https://youtube.com/live/0mNAIAjpZSk',
    banner: IMG + 'bg.webp',
    stickers: [],
    games: [
      { map: 'Arabia', civs: ['Persians', 'Burmese'], winner: 1, duration: '', vodAt: '1:28' },
      { map: 'Arabia', civs: ['Huns', 'Lithuanians'], winner: 1, duration: '', vodAt: '19:47' },
    ],
  },
  {
    id: 'caronte-vs-luciocornelio-2020-10-02-2',
    startAt: '2020-10-02',
    players: [
      { name: 'Caronte', handle: 'Caronte', win: IMG + 'caronte_win.webp', lose: IMG + 'caronte_lose.webp', facing: 'left' },
      { name: 'LucioCornelio', handle: 'LucioCornelio', win: IMG + 'luciocornelio_win.webp', lose: IMG + 'luciocornelio_lose.webp', facing: 'left' },
    ],
    bestOf: 3,
    maps: ['Arabia'],
    rules: ['Best of 3: first to 2 wins takes the match.', 'Arabia on every game.'],
    casters: [],
    vod: 'https://youtube.com/live/iM35MJEj3ZM',
    banner: IMG + 'bg.webp',
    stickers: [],
    games: [
      { map: 'Arabia', civs: ['Britons', 'Mayans'], winner: 1, duration: '', vodAt: '0:00' },
      { map: 'Arabia', civs: ['Lithuanians', 'Huns'], winner: 1, duration: '', vodAt: '23:03' },
    ],
  },
  {
    id: 'lezus-vs-caronte-2021',
    startAt: '2021-02-07',
    endAt: '2021-02-21',
    players: [
      { name: 'Lezus', handle: 'Lezus', win: ROSTER + 'lezus_win.webp', lose: ROSTER + 'cutouts/lezus_lose.webp', facing: 'right' },
      { name: 'Caronte', handle: 'Caronte', win: IMG + 'caronte_win.webp', lose: IMG + 'caronte_lose.webp', facing: 'left' },
    ],
    bestOf: 3,
    maps: ['Arabia'],
    rules: ['Best of 3: first to 2 wins takes the match.', 'Arabia on every game.', 'Played over two streams.'],
    casters: [],
    vod: 'https://youtube.com/live/CQ-mSURjQQE',
    vods: [
      { label: 'Part I', url: 'https://youtube.com/live/CQ-mSURjQQE', date: '2021-02-07' },
      { label: 'Part II', url: 'https://youtube.com/live/9f7Zx65KXFI', date: '2021-02-21' },
    ],
    banner: IMG + 'bg.webp',
    stickers: [],
    games: [
      { map: 'Arabia', civs: ['Franks', 'Britons'], winner: 0, duration: '', day: 0, vodAt: '0:00' },
      { map: 'Arabia', civs: ['Franks', 'Indians'], winner: 0, duration: '', day: 1, vodAt: '0:00' },
    ],
  },
  {
    id: 'lezus-vs-costalceleste-2021',
    startAt: '2021-02-21',
    players: [
      { name: 'Lezus', handle: 'Lezus', win: ROSTER + 'lezus_win.webp', lose: ROSTER + 'cutouts/lezus_lose.webp', facing: 'right' },
      { name: 'CoSTaLCeLeSTe', handle: 'CoSTaLCeLeSTe', win: ROSTER + 'costalceleste_win.webp', lose: ROSTER + 'cutouts/costalceleste_lose.webp', facing: 'right' },
    ],
    bestOf: 3,
    maps: ['Arabia'],
    rules: ['Best of 3: first to 2 wins takes the match.', 'Arabia on every game.'],
    casters: [],
    vod: 'https://www.youtube.com/live/FOSHVEqQnSw',
    vods: [
      { label: 'Part I', url: 'https://www.youtube.com/live/FOSHVEqQnSw', date: '2021-02-21' },
      { label: 'Part II', url: 'https://www.youtube.com/live/r2ByPSZ-97w', date: '2021-02-21' },
    ],
    banner: IMG + 'bg.webp',
    stickers: [],
    games: [
      { map: 'Arabia', civs: ['Malians', 'Burmese'], winner: 1, duration: '', day: 0, vodAt: '0:52' },
      { map: 'Arabia', civs: ['Aztecs', 'Huns'], winner: 1, duration: '', day: 1, vodAt: '0:00' },
    ],
  },
  {
    id: 'costalceleste-vs-caronte-2021',
    startAt: '2021-02-26',
    players: [
      { name: 'CoSTaLCeLeSTe', handle: 'CoSTaLCeLeSTe', win: ROSTER + 'costalceleste_win.webp', lose: ROSTER + 'cutouts/costalceleste_lose.webp', facing: 'right' },
      { name: 'Caronte', handle: 'Caronte', win: IMG + 'caronte_win.webp', lose: IMG + 'caronte_lose.webp', facing: 'left' },
    ],
    bestOf: 1,
    maps: ['Arabia'],
    rules: ['Best of 1: a single game.', 'Arabia.'],
    casters: [],
    vod: 'https://www.youtube.com/live/LFSxmm6jmZY',
    banner: IMG + 'bg.webp',
    stickers: [],
    games: [
      { map: 'Arabia', civs: ['Magyars', 'Malians'], winner: 1, duration: '', vodAt: '0:00' },
    ],
  },
  {
    id: 'costalceleste-vs-gatherchaos-2021',
    startAt: '2021-03-18',
    players: [
      { name: 'CoSTaLCeLeSTe', handle: 'CoSTaLCeLeSTe', win: ROSTER + 'costalceleste_win.webp', lose: ROSTER + 'cutouts/costalceleste_lose.webp', facing: 'right' },
      { name: 'Gatherchaos', handle: 'Gatherchaos', win: ROSTER + 'gatherchaos_win.webp', lose: ROSTER + 'cutouts/gatherchaos_lose.webp', facing: 'left' },
    ],
    bestOf: 1,
    maps: ['Arabia'],
    rules: ['Best of 1: a single game.', 'Arabia.'],
    casters: [],
    vod: 'https://www.youtube.com/live/YP_82eiiZgo',
    banner: IMG + 'bg.webp',
    stickers: [],
    games: [
      { map: 'Arabia', civs: ['Goths', 'Italians'], winner: 0, duration: '', vodAt: '0:00' },
    ],
  },
  {
    id: 'caronte-vs-costalceleste-2021-09-17',
    startAt: '2021-09-17',
    players: [
      { name: 'Caronte', handle: 'Caronte', win: IMG + 'caronte_win.webp', lose: IMG + 'caronte_lose.webp', facing: 'left' },
      { name: 'CoSTaLCeLeSTe', handle: 'CoSTaLCeLeSTe', win: ROSTER + 'costalceleste_win.webp', lose: ROSTER + 'cutouts/costalceleste_lose.webp', facing: 'right' },
    ],
    bestOf: 3,
    maps: ['Arabia'],
    rules: ['Best of 3: first to 2 wins takes the match.', 'Arabia on every game.'],
    casters: [],
    vod: 'https://www.youtube.com/live/a0C5Lzx1SgE',
    banner: IMG + 'bg.webp',
    stickers: [],
    games: [
      { map: 'Arabia', civs: ['Vikings', 'Berbers'], winner: 0, duration: '', vodAt: '1:05' },
      { map: 'Arabia', civs: ['Persians', 'Turks'], winner: 0, duration: '', vodAt: '33:17' },
    ],
  },
  {
    id: 'costalceleste-vs-lezus-2022-07-08',
    startAt: '2022-07-08',
    players: [
      { name: 'CoSTaLCeLeSTe', handle: 'CoSTaLCeLeSTe', win: ROSTER + 'costalceleste_win.webp', lose: ROSTER + 'cutouts/costalceleste_lose.webp', facing: 'right' },
      { name: 'Lezus', handle: 'Lezus', win: ROSTER + 'lezus_win.webp', lose: ROSTER + 'cutouts/lezus_lose.webp', facing: 'right' },
    ],
    bestOf: 1,
    maps: ['Arabia'],
    rules: ['Best of 1: a single game.', 'Arabia.'],
    casters: [],
    vod: 'https://www.youtube.com/live/t67-6tB6iYw',
    banner: IMG + 'bg.webp',
    stickers: [],
    games: [
      { map: 'Arabia', civs: ['Ethiopians', 'Chinese'], winner: 0, duration: '', vodAt: '' },
    ],
  },
  {
    id: 'lezus-vs-caronte-2022-07-08',
    startAt: '2022-07-08',
    players: [
      { name: 'Lezus', handle: 'Lezus', win: ROSTER + 'lezus_win.webp', lose: ROSTER + 'cutouts/lezus_lose.webp', facing: 'right' },
      { name: 'Caronte', handle: 'Caronte', win: IMG + 'caronte_win.webp', lose: IMG + 'caronte_lose.webp', facing: 'left' },
    ],
    bestOf: 1,
    maps: ['Arabia'],
    rules: ['Best of 1: a single game.', 'Arabia.'],
    casters: [],
    vod: 'https://www.youtube.com/watch?v=suEnxD6RkDI',
    banner: IMG + 'bg.webp',
    stickers: [],
    games: [
      { map: 'Arabia', civs: ['Bulgarians', 'Magyars'], winner: 0, duration: '', vodAt: '' },
    ],
  },
  {
    id: 'cave-cup-2023',
    label: 'Cave Cup',
    startAt: '2023-06-21',
    endAt: '2023-06-29',
    players: [
      { name: 'Caronte', handle: 'Caronte', win: IMG + 'caronte_win.webp', lose: IMG + 'caronte_lose.webp', facing: 'left' },
      { name: 'LucioCornelio', handle: 'LucioCornelio', win: IMG + 'luciocornelio_win.webp', lose: IMG + 'luciocornelio_lose.webp', facing: 'left' },
    ],
    bestOf: 11,
    maps: ['Arabia'],
    rules: ['Best of 11: first to 6 wins takes the match.', 'Arabia on every game.', 'Played over three streams.'],
    casters: [],
    vod: 'https://youtube.com/live/sihy8sgs23k',
    vods: [
      { label: 'Day 1', url: 'https://youtube.com/live/sihy8sgs23k', date: '2023-06-21' },
      { label: 'Day 2', url: 'https://youtube.com/live/IndzleLzXK0', date: '2023-06-23' },
      { label: 'Day 3', url: 'https://youtube.com/live/mfYyn1YacfE', date: '2023-06-29' },
    ],
    banner: IMG + 'bg_cave.webp',
    stickers: [],
    games: [
      { map: 'Arabia', civs: ['Bohemians', 'Japanese'], winner: 1, duration: '', day: 0, vodAt: '0:52' },
      { map: 'Arabia', civs: ['Turks', 'Berbers'], winner: 1, duration: '', day: 0, vodAt: '20:06' },
      { map: 'Arabia', civs: ['Celts', 'Malians'], winner: 1, duration: '', day: 1, vodAt: '4:37' },
      { map: 'Arabia', civs: ['Mongols', 'Magyars'], winner: 1, duration: '', day: 1, vodAt: '9:59' },
      { map: 'Arabia', civs: ['Incas', 'Huns'], winner: 1, duration: '', day: 2, vodAt: '7:01' },
      { map: 'Arabia', civs: ['Franks', 'Burgundians'], winner: 1, duration: '', day: 2, vodAt: '28:23' },
    ],
  },
  {
    id: 'caronte-vs-ruizk-2024',
    startAt: '2024-05-25',
    players: [
      { name: 'Caronte', handle: 'Caronte', win: IMG + 'caronte_win.webp', lose: IMG + 'caronte_lose.webp', facing: 'left' },
      { name: 'Ruizk', handle: 'ruizcanela', win: IMG + 'ruizk_win.webp', lose: IMG + 'ruizk_lose.webp', facing: 'right' },
    ],
    bestOf: 3,
    maps: ['Arabia'],
    rules: ['Best of 3: first to 2 wins takes the match.', 'Arabia on every game.'],
    casters: [],
    vod: 'https://www.youtube.com/live/c1vfjxv5Tqs',
    banner: IMG + 'bg.webp',
    stickers: [],
    games: [
      { map: 'Arabia', civs: ['Persians', 'Khmer'], winner: 0, duration: '', vodAt: '9:03' },
      { map: 'Arabia', civs: ['Hindustanis', 'Portuguese'], winner: 1, duration: '', vodAt: '47:28' },
      { map: 'Arabia', civs: ['Japanese', 'Ethiopians'], winner: 1, duration: '', vodAt: '1:10:51' },
    ],
  },
  {
    id: 'caronte-vs-ruizk-2025',
    startAt: '2025-02-09',
    players: [
      { name: 'Caronte', handle: 'Caronte', win: IMG + 'caronte_win.webp', lose: IMG + 'caronte_lose.webp', facing: 'left' },
      { name: 'Ruizk', handle: 'ruizcanela', win: IMG + 'ruizk_win.webp', lose: IMG + 'ruizk_lose.webp', facing: 'right' },
    ],
    bestOf: 3,
    maps: ['Arabia'],
    rules: ['Best of 3: first to 2 wins takes the match.', 'Arabia on every game.'],
    casters: [],
    vod: 'https://www.youtube.com/live/J_tmg3WzYI4',
    banner: IMG + 'bg.webp',
    stickers: [],
    games: [
      { map: 'Arabia', civs: ['Aztecs', 'Portuguese'], winner: 0, duration: '', vodAt: '0:55' },
      { map: 'Arabia', civs: ['Saracens', 'Persians'], winner: 1, duration: '', vodAt: '26:02' },
      { map: 'Arabia', civs: ['Britons', 'Berbers'], winner: 1, duration: '', vodAt: '36:21' },
    ],
  },
  {
    id: 'ruizk-vs-caronte-2025-07-13',
    startAt: '2025-07-13T15:30:00+02:00',
    players: [
      { name: 'Ruizk', handle: 'ruizcanela', win: IMG + 'ruizk_win.webp', lose: IMG + 'ruizk_lose.webp', facing: 'right' },
      { name: 'Caronte', handle: 'Caronte', win: IMG + 'caronte_win.webp', lose: IMG + 'caronte_lose.webp', facing: 'left' },
    ],
    bestOf: 7,
    maps: ['Claro', 'Arabia', 'Pilgrims', 'Outcrop', 'Guaridas'],
    rules: ['Best of 7: first to 4 wins takes the match.'],
    casters: [],
    vod: 'https://www.youtube.com/live/7W61t3Fp5SA',
    vodNote: 'Only games 1 and 2 were cast: games 3 to 5 are not on YouTube.',
    banner: IMG + 'bg.webp',
    stickers: [],
    games: [
      { map: 'Claro', civs: ['Malians', 'Aztecs'], winner: 0, duration: '', vodAt: '0:00' },
      { map: 'Arabia', civs: ['Mongols', 'Persians'], winner: 1, duration: '', vodAt: '26:49' },
      { map: 'Pilgrims', civs: ['Malay', 'Saracens'], winner: 1, duration: '', vodAt: '' },
      { map: 'Outcrop', civs: ['Berbers', 'Byzantines'], winner: 1, duration: '', vodAt: '' },
      { map: 'Guaridas', civs: ['Portuguese', 'Bohemians'], winner: 1, duration: '', vodAt: '' },
    ],
  },
  {
    id: 'caronte-vs-ryzenvelos-2026',
    startAt: '2026-03-07',
    players: [
      { name: 'Caronte', handle: 'Caronte', win: IMG + 'caronte_win.webp', lose: IMG + 'caronte_lose.webp', facing: 'left' },
      { name: 'Ryzenvelos', handle: 'Ryzenvelos', win: IMG + 'ryzenvelos_win.webp', lose: IMG + 'ryzenvelos_lose.webp', facing: 'left' },
    ],
    bestOf: 5,
    maps: ['Arabia', 'Skukuza', 'Thames', 'Coast to Mountain'],
    rules: ['Best of 5: first to 3 wins takes the match.', 'A different map in every game.'],
    casters: [],
    vod: 'https://www.youtube.com/live/4lqVwUNiinQ',
    banner: IMG + 'bg.webp',
    stickers: [],
    games: [
      { map: 'Arabia', civs: ['Celts', 'Vietnamese'], winner: 1, duration: '', vodAt: '0:00' },
      { map: 'Skukuza', civs: ['Mongols', 'Malay'], winner: 0, duration: '', vodAt: '33:50' },
      { map: 'Thames', civs: ['Japanese', 'Khitans'], winner: 1, duration: '', vodAt: '1:01:19' },
      { map: 'Coast to Mountain', civs: ['Huns', 'Magyars'], winner: 1, duration: '', vodAt: '1:34:07' },
    ],
  },
  {
    id: 'ruizk-vs-caronte-2026-03-10',
    startAt: '2026-03-10T22:08:00+01:00',
    players: [
      { name: 'Ruizk', handle: 'ruizcanela', win: IMG + 'ruizk_win.webp', lose: IMG + 'ruizk_lose.webp', facing: 'right' },
      { name: 'Caronte', handle: 'Caronte', win: IMG + 'caronte_win.webp', lose: IMG + 'caronte_lose.webp', facing: 'left' },
    ],
    bestOf: 5,
    maps: ['Stranded', 'Thames', 'Coast to Mountain'],
    rules: ['Best of 5: first to 3 wins takes the match.'],
    casters: [],
    vod: 'https://www.youtube.com/live/o9SrgR-dwSM',
    vodNote: 'Only game 1 was cast: games 2 to 4 are not on YouTube.',
    banner: IMG + 'bg.webp',
    stickers: [],
    games: [
      { map: 'Stranded', civs: ['Italians', 'Vikings'], winner: 1, duration: '', vodAt: '0:00' },
      { map: 'Thames', civs: ['Vietnamese', 'Japanese'], winner: 0, duration: '', vodAt: '' },
      { map: 'Thames', civs: ['Vietnamese', 'Bohemians'], winner: 1, duration: '', vodAt: '' },
      { map: 'Coast to Mountain', civs: ['Mongols', 'Berbers'], winner: 1, duration: '', vodAt: '' },
    ],
  },
  {
    id: 'ruizk-vs-caronte-2026',
    startAt: '2026-12-19T21:30:00+01:00',
    players: [
      { name: 'Ruizk', handle: 'ruizcanela', elo: 1367, odds: 65, win: IMG + 'ruizk_win.webp', lose: IMG + 'ruizk_lose.webp', facing: 'right' },
      { name: 'Caronte', handle: 'Caronte', elo: 1186, odds: 35, win: IMG + 'caronte_win.webp', lose: IMG + 'caronte_lose.webp', facing: 'left' },
    ],
    bestOf: 5,
    maps: ['Arabia'],
    rules: ['Best of 5: first to 3 wins takes the match.', 'Arabia on every game.', 'No repeat civs: each player can use a civ only once.'],
    casters: ['LucioCornelio'],
    vod: 'https://youtube.com/live/H7laGc3bnrk',
    banner: IMG + 'bg.webp',
    stickers: [IMG + 'sticker_remazo.webp', IMG + 'sticker_canelazo.webp'],
    tapeSource: 'AoE Buddy comparison, last 20 ranked 1v1 games (18 Dec 2026)',
    tape: [
      ['Elo 1v1 ranked', 1367, 1186],
      ['Gameplay Elo', 1258, 1147],
      ['Macro', 1106, 1149],
      ['Economy', 1302, 1348],
      ['Micro', 1226, 1097],
      ['Speed', 1316, 1051],
      ['Army control', 1327, 1391],
      ['Multitasking', 1508, 1113],
      ['Map control', 1728, 1064],
    ],
    games: [
      { map: 'Arabia', civs: ['Khitans', 'Persians'], winner: 1, duration: '', vodAt: '11:07' },
      { map: 'Arabia', civs: ['Magyars', 'Japanese'], winner: 1, duration: '', vodAt: '55:08' },
      { map: 'Arabia', civs: ['Mayans', 'Celts'], winner: 1, duration: '', vodAt: '1:29:47' },
    ],
    stateId: 'ruizk-caronte-2026',
  },
];

export const winsNeeded = (m) => Math.floor(m.bestOf / 2) + 1;

export function scoreOf(m, games = m.games) {
  const s = [0, 0];
  for (const g of games) if (g.winner === 0 || g.winner === 1) s[g.winner] += 1;
  return s;
}

export function winnerOf(m, games = m.games) {
  const s = scoreOf(m, games);
  const need = winsNeeded(m);
  if (s[0] >= need) return 0;
  if (s[1] >= need) return 1;
  return null;
}

// upcoming: before start and no result; live: started, no winner yet; finished: a player reached the wins needed
export function statusOf(m, now = Date.now()) {
  if (winnerOf(m) !== null) return 'finished';
  return now >= new Date(m.startAt).getTime() ? 'live' : 'upcoming';
}

// Finished show matches between the same two players (either order), oldest first.
// Record and games are counted from the point of view of m.players.
export function headToHead(m, list = SHOW_MATCHES) {
  const names = m.players.map((p) => p.name);
  const same = (x) => x.players.every((p) => names.includes(p.name));
  const matches = list.filter((x) => same(x) && winnerOf(x) !== null).sort((a, b) => new Date(a.startAt) - new Date(b.startAt));
  const rec = { series: [0, 0], games: [0, 0] };
  for (const x of matches) {
    const flip = x.players[0].name !== names[0];
    const s = scoreOf(x);
    const w = winnerOf(x);
    const side = (i) => (flip ? 1 - i : i);
    rec.series[side(w)] += 1;
    rec.games[side(0)] += s[0];
    rec.games[side(1)] += s[1];
  }
  return { matches, ...rec };
}

// Series and games won and lost per player. Each series weighs the wins it needed (Bo1 1, Bo3 2, Bo5 3, Bo7 4, Bo11 6):
// pts = weight of the series won, stake = weight of every series played, rate = pts / stake (weighted win rate, so playing
// more show matches does not by itself push a player up). Ties: more weight played first
export function playerRecords(list = SHOW_MATCHES) {
  const rec = {};
  for (const m of list) {
    const w = winnerOf(m);
    if (w === null) continue;
    const s = scoreOf(m);
    m.players.forEach((p, i) => {
      const r = (rec[p.name] ||= { name: p.name, w: 0, l: 0, gw: 0, gl: 0, pts: 0, stake: 0 });
      if (w === i) r.w += 1; else r.l += 1;
      r.gw += s[i];
      r.gl += s[1 - i];
      if (w === i) r.pts += winsNeeded(m);
      r.stake += winsNeeded(m);
    });
  }
  for (const r of Object.values(rec)) r.rate = r.pts / r.stake;
  return Object.values(rec).sort((a, b) => b.rate - a.rate || b.stake - a.stake || b.gw - a.gw);
}

export const fmtDate = (iso, opts = {}) =>
  new Date(iso).toLocaleDateString('en-GB', { timeZone: 'Europe/Madrid', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', ...opts });
// '' when only the date is known
export const fmtTime = (iso) =>
  (iso.length <= 10 ? '' : new Date(iso).toLocaleTimeString('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit' }));
export const fmtDateTime = (iso) => [fmtDate(iso), fmtTime(iso)].filter(Boolean).join(' · ');

// Portraits look towards the centre: mirror one when its side would make it look outwards
export const mirrored = (player, side) => (side === 0 ? player.facing === 'left' : player.facing === 'right');

// Every pair of players that has met in a finished show match, names in alphabetical order:
// { names: [a, b], series: [a, b], games: [a, b], matches (oldest first) }
export function pairRecords(list = SHOW_MATCHES) {
  const out = {};
  for (const m of list) {
    if (winnerOf(m) === null) continue;
    const names = m.players.map((p) => p.name).sort();
    const key = names.join('|');
    if (!out[key]) out[key] = { names, ...headToHead({ players: names.map((name) => ({ name })) }, list) };
  }
  return Object.values(out).sort((a, b) => b.matches.length - a.matches.length || a.names[0].localeCompare(b.names[0]));
}

// Videos of a show match: the vods list when it was played over several streams, else the single vod
export function vodList(m) {
  if (m.vods?.length) return m.vods;
  return [{ label: '', url: m.vod }];
}
