// Emputors Tournaments (internal tournaments of the clan): one entry per edition, historical data kept in this file.
//   id          URL slug: /tournaments/<id>
//   format      'double-elim-4' (4 teams, winners and losers bracket, grand final)
//               'double-elim-6' (6 players, two of them start in the winners bracket semi-finals)
//               'groups-2-playoffs' (two groups of four in groups [{ name, ids }], 1st vs 2nd of the other group in the semi-finals)
//               'league-7-playoffs' (1v1 round robin of 7 players, top 4 to semi-finals, 3rd place match and final)
//   solo        true for 1v1 tournaments: every "team" is one player and its logo is the player portrait
//   teams       id, name, logo, players [{ name as played, roster id in content/roster.js, now: current nick }]
//   matches     id (URL /tournaments/<id>/<match id>), slot, round label, bo (Best of, default 3), date, a/b team ids,
//               vod (YouTube id), games [{ map, winner (team id), t (seconds in the VOD, null = not in the video),
//               civs { player name: civ } (empty = not recorded), insights (AoE2 Insights match id) }]
//               score { a, b } when the score is known but not the order of the games (games left empty)
//               matchday (league), tag (short label on the match card, default the id)
//   parts       several videos for one match: list of YouTube ids (game vod overrides the match vod); game void = replayed, not counted
//   walkover    the series was given without games (score set); videos: non-match videos of the tournament (Videos tab)
//   poster      optional tournament poster, shown in the Rules tab
//   dateNote    optional note when the date is approximate; dateShort: how that date is shown on cards
//   Matches are listed in the order they were played when the dates are the same.
// Only facts given by Javier. Civ names as they were called when the games were played (Indians).

const IMG = '/tournaments/thd2020/';

const KOTD3 = '/tournaments/kotd3/';
// 1v1 player as a one-man team: logo = face crop (small places), portrait = full victory portrait, cutWin / cutLose = victory / defeat figure without background (transparent)
// Framing of each figure on 1v1 match pages: zoom = figure height in % of the hero (above 100 the legs go below the frame
// so nobody floats), y = vertical anchor in %. Default 120 / 0.
export const DUEL = { luciocornelio: { zoom: 215, y: 38, dx: 140, wide: true }, caronte: { zoom: 120, y: 0, wide: true }, ruizk: { zoom: 120, y: 0, flip: true }, lezus: { zoom: 140, y: 6, flip: true }, gatherchaos: { zoom: 160, y: 8 }, costalceleste: { zoom: 108, y: 100, flip: true }, sarmadillo: { zoom: 120, y: 0, flipLose: true } };
const kp = (roster, name, now) => ({ duel: DUEL[roster] || { zoom: 120, y: 0 }, id: roster, name, logo: `/clan/roster/faces/${roster}.webp`, portrait: `/clan/roster/${roster}_win.webp`, cutWin: `/clan/roster/cutouts/${roster}_win.webp`, cutLose: `/clan/roster/cutouts/${roster}_lose.webp`, players: [{ name, roster, ...(now ? { now } : {}) }] });
// Group stage match: date unknown inside the group stage week. Scores 2-0 list both games, 2-1 only the score (order not recorded).
const GROUP_NOTE = 'Group stage, 5 to 11 Oct 2020, exact day not recorded';
const KN = { luciocornelio: 'LucioCornelio', lezus: 'Lezus', caronte: 'Caronte', ersabo: 'ErSabo', gatherchaos: 'Gatherchaos', sarmadillo: 'antoniosar69', costalceleste: 'CoSTaLCeLeSTe' };
// x (optional, filled from the VOD): { date, games: [[seconds, civ of a, civ of b, winner 'a' or 'b' (only needed for 2-1)], ...] }; a null or missing game = not in the video
const gm = (md, n, a, b, sa, sb, vod, x = {}) => ({
  id: `md${md}-${n}`, tag: `MD${md}`, matchday: md, round: `Group stage, matchday ${md}`, bo: 3,
  date: x.date || '2020-10-05', dateNote: x.date ? 'taken from the date of the video' : GROUP_NOTE, dateShort: x.date ? null : 'Oct 2020', a, b, vod: vod || null,
  ...(sa + sb === 2
    ? { games: [0, 1].map((i) => {
      const g = (x.games || [])[i];
      return { map: 'Arabia', winner: sa > sb ? a : b, t: g ? g[0] : null, civs: g ? { [KN[a]]: g[1], [KN[b]]: g[2] } : {}, ...(x.games && !g ? { novid: true } : {}) };
    }) }
    : x.games && x.games.length === 3
      ? { games: x.games.map((g) => ({ map: 'Arabia', winner: g[3] === 'a' ? a : b, t: g[0], civs: { [KN[a]]: g[1], [KN[b]]: g[2] } })) }
      : { score: { a: sa, b: sb }, games: [] }),
});
// Play-off match: winner of each game known (W/L per game in the results sheet), all on Arabia
// x (optional, from the VOD): { date, games: [[seconds, civ of a, civ of b], ...] }, null = not in the video
const po = (id, tag, slot, round, bo, date, dateNote, a, b, wins, vod, x = {}) => ({
  id, tag, slot, round, bo, date: x.date || date, dateNote: x.date ? null : dateNote, dateShort: x.date ? null : 'Oct 2020', a, b, vod,
  games: wins.map((w, i) => {
    const g = (x.games || [])[i];
    return { map: 'Arabia', winner: w === 'a' ? a : b, t: g ? g[0] : null, civs: g ? { [KN[a]]: g[1], [KN[b]]: g[2] } : {}, ...(x.games && !g ? { novid: true } : {}) };
  }),
});


// Emputors' Spring Cup 2021: two groups of four (Bo3), semi-finals Bo5, 3rd place and grand final Bo7.
// Game rows: [map, seconds in the video (null = not in it), civ of a, civ of b, winner 'a' or 'b', extra fields]
const ESC = '/tournaments/esc2021/';
const EN = { luciocornelio: 'LucioCornelio', lezus: 'Lezus', caronte: 'Caronte', ersabo: 'ErSabo', gatherchaos: 'Gatherchaos', sarmadillo: 'Sarmadillo', costalceleste: 'CoSTaLCeLeSTe', emanuelmugna: 'emanuelmugna' };
const ESC_DATE = { date: '2021-04-16', dateShort: 'Spring 2021', dateNote: 'between 16 Apr and 7 May 2021, exact day not recorded' };
const eg = (a, b, rows) => rows.map(([map, t, ca, cb, w, x = {}]) => ({ map, winner: w === 'a' ? a : b, t, civs: ca ? { [EN[a]]: ca, [EN[b]]: cb } : {}, ...x }));
const esg = (group, n, a, b, vod, rows, x = {}) => ({
  id: `g${group}-${n}`, tag: `G${group}`, group, round: `Group stage, group ${group}`, bo: 3,
  ...(x.date ? { date: x.date } : ESC_DATE), a, b, vod: vod || null, games: eg(a, b, rows), ...x,
});
const esp = (id, slot, round, bo, a, b, vod, rows, x = {}) => ({
  id, tag: slot === 'GF' ? 'FINAL' : slot, slot, round, bo, ...ESC_DATE, a, b, vod, games: eg(a, b, rows), ...x,
});

const KOTD4 = '/tournaments/kotd4/';
const K4N = { luciocornelio: 'LucioCornelio', lezus: 'Lezus', caronte: 'Caronte', ersabo: 'ErSabo', cayusbonus: 'CayusBonus', menino: 'Menino' };
// Bracket from Challonge (screenshot in the stream); every game from the AoE2 match history (aoe2companion) and the videos.
// Rows: [civ a, civ b, winner 'a' | 'b', insights id, second in the video (null or missing = not in it), video part, note]
const k4 = (id, slot, round, bo, date, a, b, rows, x = {}) => ({
  id, tag: slot === 'GF' ? 'FINAL' : slot, slot, round, bo, date, a, b, vod: null,
  games: rows.map(([ca, cb, w, ins, t = null, vod, note]) => ({ map: 'Arabia', winner: w === 'a' ? a : b, t, civs: { [K4N[a]]: ca, [K4N[b]]: cb }, insights: ins, ...(vod ? { vod } : {}), ...(note ? { note } : {}) })),
  ...x,
});
export const TOURNAMENTS = [
  {
    id: 'king-of-the-desert-3',
    name: 'King of the Desert 3',
    edition: '2020',
    format: 'league-7-playoffs',
    solo: true,
    summary: '1v1 · Round robin and play-offs · Arabia',
    dates: '5 to 17 Oct 2020',
    cup: `${KOTD3}cup.webp`,
    banner: `${KOTD3}bg.webp`,
    poster: `${KOTD3}poster.webp`,
    champion: 'luciocornelio',
    standings: ['luciocornelio', 'caronte', 'lezus', 'ersabo', 'gatherchaos', 'sarmadillo', 'costalceleste'],
    rules: [
      'Seven players, 1v1, every game on Arabia.',
      'Group stage: a round robin in seven matchdays (each player rests on one of them). Every match is a Best of 3.',
      'The top four of the group go to the semi-finals: 1st vs 4th and 2nd vs 3rd, Best of 5.',
      'The losers of the semi-finals play for 3rd place, Best of 5.',
      'Grand final: Best of 7.',
      'Civs are drafted on aoe2cm.net, with one draft preset for each stage.',
      'Planned dates: group stage 5 to 11 Oct 2020, semi-finals 15 and 16 Oct, grand final 17 Oct.',
    ],
    teams: [
      kp('luciocornelio', 'LucioCornelio'),
      kp('lezus', 'Lezus'),
      kp('caronte', 'Caronte'),
      kp('ersabo', 'ErSabo'),
      kp('gatherchaos', 'Gatherchaos'),
      kp('sarmadillo', 'antoniosar69', 'Sarmadillo'),
      kp('costalceleste', 'CoSTaLCeLeSTe'),
    ],
    matches: [
      gm(1, 1, 'costalceleste', 'lezus', 0, 2),
      gm(1, 2, 'gatherchaos', 'sarmadillo', 2, 0, 'uhEAclyM_eE', { date: '2020-10-10', games: [[268, 'Mayans', 'Byzantines'], [2214, 'Koreans', 'Lithuanians']] }),
      gm(1, 3, 'caronte', 'ersabo', 2, 1, '22XJQjRkUhg', { games: [[291, 'Persians', 'Turks', 'a'], [3380, 'Celts', 'Goths', 'b'], [6292, 'Huns', 'Mongols', 'a']] }),
      gm(2, 1, 'sarmadillo', 'caronte', 0, 2, '05FXupB4ft0', { games: [[240, 'Byzantines', 'Britons'], [4823, 'Lithuanians', 'Chinese']] }),
      gm(2, 2, 'lezus', 'gatherchaos', 2, 0),
      gm(2, 3, 'luciocornelio', 'costalceleste', 2, 0, 'M2jH9z8QNMc', { games: [[116, 'Ethiopians', 'Mongols'], [631, 'Vikings', 'Lithuanians']] }),
      gm(3, 1, 'gatherchaos', 'luciocornelio', 0, 2, '1bX_1RvzfGM', { date: '2020-10-10', games: [[61, 'Britons', 'Franks'], [675, 'Mayans', 'Ethiopians']] }),
      gm(3, 2, 'caronte', 'lezus', 0, 2, 'LkOK51ogA3E', { date: '2020-10-09', games: [[291, 'Persians', 'Franks'], [1499, 'Mongols', 'Khmer']] }),
      gm(3, 3, 'ersabo', 'sarmadillo', 2, 0, 'lWnipPZ1d44', { games: [[1504, 'Aztecs', 'Chinese'], [2817, 'Chinese', 'Byzantines']] }),
      gm(4, 1, 'lezus', 'ersabo', 2, 0, 'MoREqUBM_l0', { date: '2020-10-08', games: [[308, 'Mongols', 'Ethiopians'], [3266, 'Vikings', 'Franks']] }),
      gm(4, 2, 'luciocornelio', 'caronte', 2, 0, 'J7xYBpDDPJg', { games: [[44, 'Vikings', 'Aztecs'], [2017, 'Japanese', 'Huns']] }),
      gm(4, 3, 'costalceleste', 'gatherchaos', 0, 2, 'vd3IOHfWOWs', { games: [[0, 'Japanese', 'Britons']] }),
      gm(5, 1, 'caronte', 'costalceleste', 2, 0, 'e0QAAji89TE', { games: [null, [15, 'Mongols', 'Lithuanians']] }),
      gm(5, 2, 'ersabo', 'luciocornelio', 0, 2, 'kt7Tuousr1w', { games: [[276, 'Incas', 'Vikings'], [1115, 'Goths', 'Ethiopians']] }),
      gm(5, 3, 'sarmadillo', 'lezus', 0, 2, 'kSsCHuK7YeA', { games: [[279, 'Britons', 'Lithuanians'], [2435, 'Byzantines', 'Teutons']] }),
      gm(6, 1, 'luciocornelio', 'sarmadillo', 2, 0, 'w4pPqJG56ws', { games: [[426, 'Franks', 'Magyars'], [1859, 'Vikings', 'Britons']] }),
      gm(6, 2, 'costalceleste', 'ersabo', 0, 2),
      gm(6, 3, 'gatherchaos', 'caronte', 0, 2, '1SjTFF9em4A', { games: [null, [0, 'Celts', 'Mongols']] }),
      gm(7, 1, 'ersabo', 'gatherchaos', 2, 0),
      gm(7, 2, 'sarmadillo', 'costalceleste', 2, 1, '2OUlob1ys-8', { date: '2020-10-14', games: [[326, 'Lithuanians', 'Japanese', 'b'], [3001, 'Magyars', 'Mongols', 'a'], [5620, 'Persians', 'Britons', 'a']] }),
      gm(7, 3, 'lezus', 'luciocornelio', 0, 2, '7Xocd7jb8QA', { games: [[431, 'Vikings', 'Japanese'], [2173, 'Aztecs', 'Franks']] }),
      po('sf1', 'SF1', 'SF1', 'Semi-final 1', 5, '2020-10-15', 'Semi-finals planned for 15 and 16 Oct 2020', 'lezus', 'caronte', ['b', 'a', 'b', 'b'], 'PVRt8MKfv0E', { date: '2020-10-15', games: [[399, 'Vikings', 'Mongols'], [2892, 'Franks', 'Huns'], [4619, 'Khmer', 'Chinese'], [7818, 'Ethiopians', 'Indians']] }),
      po('sf2', 'SF2', 'SF2', 'Semi-final 2', 5, '2020-10-15', 'Semi-finals planned for 15 and 16 Oct 2020', 'luciocornelio', 'ersabo', ['a', 'a', 'a'], 'RLfLWgalBtE', { date: '2020-10-16', games: [[306, 'Ethiopians', 'Huns'], [2538, 'Vikings', 'Khmer'], [4027, 'Saracens', 'Vietnamese']] }),
      po('third', '3RD', '3RD', '3rd place match', 5, '2020-10-16', 'October 2020, exact day not recorded', 'lezus', 'ersabo', ['a', 'a', 'a'], '3-TQ-A5yIF8', { date: '2020-10-17', games: [[440, 'Indians', 'Ethiopians'], [2568, 'Franks', 'Mayans'], [4327, 'Saracens', 'Spanish']] }),
      po('final', 'FINAL', 'GF', 'Grand final', 7, '2020-10-17', 'Grand final planned for 17 Oct 2020', 'luciocornelio', 'caronte', ['a', 'a', 'a', 'a'], 'NeharEKtlSA', { date: '2020-10-18', games: [[440, 'Vikings', 'Franks'], [1724, 'Lithuanians', 'Teutons'], [3216, 'Mongols', 'Britons'], [4522, 'Saracens', 'Goths']] }),
    ],
  },
  {
    id: 'two-headed-dragon-cup-2020',
    name: 'Two-Headed Dragon Cup',
    edition: '2020',
    format: 'double-elim-4',
    summary: '2v2 · Double elimination · Bo3 · Arabia and Arena',
    dates: '4 Dec 2020 to 22 Jan 2021',
    cup: `${IMG}cup.webp`,
    banner: `${IMG}bg.webp`,
    champion: 'sarcornelio',
    standings: ['sarcornelio', 'cayonte', 'lechazoceleste', 'saberchaos'],
    rules: [
      'Teams of two players. Each team name mixes the names of its two members.',
      'Four teams, drawn live before the tournament.',
      'Double elimination: a team is out after its second lost match.',
      'Every match is a Best of 3.',
      'The first game is always played on Arabia.',
      'The team that lost the previous game picks the next map: Arabia or Arena.',
    ],
    draw: { vod: '3Y8631l2euk', date: '2020-12-02' }, // video of the draw, button in the hero
    teams: [
      { id: 'lechazoceleste', name: 'LeCHaZoCeLeSTe', logo: `${IMG}lechazoceleste.webp`, players: [{ name: 'Lezus', roster: 'lezus' }, { name: 'CoSTaLCeLeSTe', roster: 'costalceleste' }] },
      { id: 'cayonte', name: 'Cayonte', logo: `${IMG}cayonte.webp`, players: [{ name: 'CayusBonus', roster: 'cayusbonus' }, { name: 'Caronte', roster: 'caronte' }] },
      { id: 'saberchaos', name: 'SaberChaos', logo: `${IMG}saberchaos.webp`, players: [{ name: 'ErSabo', roster: 'ersabo' }, { name: 'Gatherchaos', roster: 'gatherchaos' }] },
      { id: 'sarcornelio', name: 'SarCornelio', logo: `${IMG}sarcornelio.webp`, players: [{ name: 'antoniosar69', roster: 'sarmadillo', now: 'Sarmadillo' }, { name: 'LucioCornelio', roster: 'luciocornelio' }] },
    ],
    matches: [
      {
        id: 'm1', slot: 'WB1', round: 'Winners bracket, round 1', date: '2020-12-04', a: 'lechazoceleste', b: 'cayonte', vod: 'O9vYmHYedo8',
        vodNote: 'Game 1 is not in the video, which starts with game 2.',
        games: [
          { map: 'Arabia', winner: 'lechazoceleste', t: null, civs: {} },
          { map: 'Arena', winner: 'cayonte', t: 0, civs: {} },
          { map: 'Arabia', winner: 'lechazoceleste', t: 2554, civs: {} },
        ],
      },
      {
        id: 'm2', slot: 'WB2', round: 'Winners bracket, round 1', date: '2020-12-05', a: 'saberchaos', b: 'sarcornelio', vod: 'McrVvOq1LxU',
        games: [
          { map: 'Arabia', winner: 'saberchaos', t: 1716, civs: { ErSabo: 'Slavs', Gatherchaos: 'Ethiopians', antoniosar69: 'Magyars', LucioCornelio: 'Vikings' } },
          { map: 'Arena', winner: 'sarcornelio', t: 4302, civs: { ErSabo: 'Teutons', Gatherchaos: 'Saracens', antoniosar69: 'Lithuanians', LucioCornelio: 'Britons' } },
          { map: 'Arabia', winner: 'sarcornelio', t: 7116, civs: { ErSabo: 'Franks', Gatherchaos: 'Mongols', antoniosar69: 'Persians', LucioCornelio: 'Cumans' } },
        ],
      },
      {
        id: 'm3', slot: 'WBF', round: 'Winners bracket final', date: '2020-12-11', a: 'lechazoceleste', b: 'sarcornelio', vod: 'qlDk5-32p64',
        games: [
          { map: 'Arabia', winner: 'sarcornelio', t: 179, civs: { Lezus: 'Mongols', CoSTaLCeLeSTe: 'Ethiopians', antoniosar69: 'Magyars', LucioCornelio: 'Saracens' } },
          { map: 'Arabia', winner: 'sarcornelio', t: 4920, civs: { Lezus: 'Lithuanians', CoSTaLCeLeSTe: 'Vikings', antoniosar69: 'Persians', LucioCornelio: 'Indians' } },
        ],
      },
      {
        id: 'm4', slot: 'LB1', round: 'Losers bracket, round 1', date: '2020-12-06', a: 'saberchaos', b: 'cayonte', vod: 'LV67BQUhi5o',
        extras: [{ label: 'Draft', t: 159 }],
        games: [
          { map: 'Arabia', winner: 'cayonte', t: 1052, civs: { ErSabo: 'Magyars', Gatherchaos: 'Vikings', CayusBonus: 'Huns', Caronte: 'Mongols' } },
          { map: 'Arena', winner: 'cayonte', t: 3458, civs: { ErSabo: 'Lithuanians', Gatherchaos: 'Britons', CayusBonus: 'Indians', Caronte: 'Chinese' } },
        ],
      },
      {
        id: 'm5', slot: 'LBF', round: 'Losers bracket final', date: '2021-01-17', dateNote: 'January 2021, exact day unknown', dateShort: 'Jan 2021', a: 'lechazoceleste', b: 'cayonte', vod: null,
        games: [
          { map: 'Arabia', winner: 'cayonte', t: null, civs: {}, insights: '62588202' },
          { map: 'Arena', winner: 'cayonte', t: null, civs: {}, insights: '62598022' },
        ],
      },
      {
        id: 'm6', slot: 'GF', round: 'Grand final', date: '2021-01-22', a: 'cayonte', b: 'sarcornelio', vod: 'mX-1pjlaYP0',
        games: [
          { map: 'Arabia', winner: 'cayonte', t: 729, civs: { CayusBonus: 'Franks', Caronte: 'Chinese', antoniosar69: 'Byzantines', LucioCornelio: 'Indians' } },
          { map: 'Arena', winner: 'sarcornelio', t: 3727, civs: { CayusBonus: 'Teutons', Caronte: 'Khmer', antoniosar69: 'Lithuanians', LucioCornelio: 'Britons' } },
          { map: 'Arabia', winner: 'sarcornelio', t: 7161, civs: { CayusBonus: 'Bulgarians', Caronte: 'Vietnamese', antoniosar69: 'Magyars', LucioCornelio: 'Cumans' } },
        ],
      },
    ],
  },
  {
    id: 'spring-cup-2021',
    name: "Emputors' Spring Cup",
    edition: '2021',
    format: 'groups-2-playoffs',
    solo: true,
    summary: '1v1 · Two groups and play-offs · Bo3 to Bo7',
    dates: '16 Apr to 7 May 2021',
    cup: `${ESC}cup.webp`,
    banner: `${ESC}bg.webp`,
    champion: 'luciocornelio',
    standings: ['luciocornelio', 'lezus', 'caronte', 'costalceleste'],
    groups: [
      { name: 'Group 1', ids: ['lezus', 'caronte', 'ersabo', 'sarmadillo'] },
      { name: 'Group 2', ids: ['luciocornelio', 'costalceleste', 'emanuelmugna', 'gatherchaos'] },
    ],
    rules: [
      'Eight players, 1v1, drawn live into two groups of four.',
      'Group stage: a round robin inside each group. Every match is a Best of 3.',
      'Semi-finals: the 1st of each group against the 2nd of the other group, Best of 5.',
      'The losers of the semi-finals play for 3rd place, Best of 7. Grand final: Best of 7.',
      'Map pool, voted by the clan: Acropolis, Arena, Four Lakes, Ghost Lake, Gold Rush, Golden Pit, Hideout and Valley.',
      'The first game of every match is played on Arabia. After each game, the loser picks the next map from their own drafted maps.',
      'Host and guest are chosen at random. Maps and civs are drafted on aoe2cm.net, with one preset for each length of match (Bo3, Bo5 and Bo7).',
      'Map draft order. Bo3: ban (host), ban (guest), pick (guest), pick (host). Bo5: the same, then pick (host), pick (guest). Bo7: the Bo5 order, then pick (guest), pick (host).',
      'Disputes not covered by the rules are settled by the admin, LucioCornelio.',
      'Planned dates: 16 Apr to 7 May 2021.',
    ],
    ruleVideo: { label: 'Map and civ draft tutorial', vod: 'Cw3-GdktPL4' },
    draw: { vod: 'TWsEIQ4lf68', date: '2021-03-06' },
    videos: [
      { title: 'Map and civ draft tutorial', vod: 'Cw3-GdktPL4', date: '4 Apr 2021', img: `${ESC}draft-tutorial.webp` },
      { title: 'Group draw', vod: 'TWsEIQ4lf68', date: '6 Mar 2021', img: `${ESC}group-draw.webp` },
    ],
    teams: [
      kp('luciocornelio', 'LucioCornelio'),
      kp('lezus', 'Lezus'),
      kp('caronte', 'Caronte'),
      kp('costalceleste', 'CoSTaLCeLeSTe'),
      kp('ersabo', 'ErSabo'),
      kp('emanuelmugna', 'emanuelmugna'),
      kp('sarmadillo', 'Sarmadillo'),
      kp('gatherchaos', 'Gatherchaos'),
    ],
    matches: [
      esg(1, 1, 'caronte', 'lezus', 'loldOWyHFxg', [['Arabia', 1363, 'Chinese', 'Mongols', 'b'], ['Four Lakes', 3435, 'Persians', 'Huns', 'a'], ['Arena', 6588, 'Malians', 'Turks', 'b']], { date: '2021-04-16' }),
      esg(1, 2, 'caronte', 'ersabo', '6qPFETdVbG8', [['Arabia', 144, 'Celts', 'Vietnamese', 'a'], ['Ghost Lake', 1600, 'Vikings', 'Mongols', 'a']], { date: '2021-04-16' }),
      esg(1, 3, 'lezus', 'ersabo', 'ex3OzqaJy84', [['Arabia', null, 'Lithuanians', 'Mongols', 'a', { novid: true }], ['Four Lakes', 158, 'Magyars', 'Britons', 'a']], { date: '2021-04-17', vodNote: 'Game 1 is not in the video, which starts with game 2.' }),
      esg(1, 4, 'lezus', 'sarmadillo', 'L3rspMGFCMI', [['Arabia', 25, 'Mayans', 'Chinese', 'a'], ['Four Lakes', 0, 'Bulgarians', 'Persians', 'a', { vod: '-6HbFdFPROo' }]], { parts: ['L3rspMGFCMI', '-6HbFdFPROo'] }),
      esg(1, 5, 'caronte', 'sarmadillo', 'zDZa08W7vy4', [['Arabia', 0, 'Spanish', 'Magyars', 'a'], ['Arabia', 1967, 'Celts', 'Britons', 'a']], { vodNote: 'Both games were played on Arabia.' }),
      esg(1, 6, 'ersabo', 'sarmadillo', null, [['Arabia', null, 'Magyars', 'Lithuanians', 'a', { insights: '88086174' }], ['Gold Rush', null, 'Britons', 'Italians', 'a', { insights: '88090531' }]]),
      esg(2, 1, 'luciocornelio', 'emanuelmugna', '-z1NZnGjYH8', [['Arabia', 174, 'Ethiopians', 'Khmer', 'a'], ['Arena', 1615, 'Tatars', 'Berbers', 'a']], { date: '2021-04-17' }),
      esg(2, 2, 'luciocornelio', 'costalceleste', 'H6BiJikDDUk', [['Arabia', 405, 'Ethiopians', 'Malians', 'a'], ['Acropolis', 1722, 'Berbers', 'Khmer', 'a']]),
      esg(2, 3, 'emanuelmugna', 'costalceleste', 'Od4CxEoJVCo', [['Arabia', 100, 'Mongols', 'Magyars', 'b'], ['Golden Pit', null, 'Mayans', 'Teutons', 'b', { insights: '85018334', novid: true }]], { vodNote: 'Game 2 was not recorded properly in the video.' }),
      esg(2, 4, 'gatherchaos', 'costalceleste', 'kHzH6NVBw_4', [['Arabia', 253, 'Celts', 'Mongols', 'b'], ['Four Lakes', 2926, 'Britons', 'Teutons', 'b']]),
      esg(2, 5, 'luciocornelio', 'gatherchaos', null, [], { score: { a: 2, b: 0 }, walkover: true }),
      esg(2, 6, 'emanuelmugna', 'gatherchaos', null, [], { score: { a: 2, b: 0 }, walkover: true }),
      esp('sf1', 'SF1', 'Semi-final 1', 5, 'luciocornelio', 'caronte', 'KVAauFEJD1M', [['Arabia', 308, 'Bulgarians', 'Persians', 'b'], ['Ghost Lake', 2711, 'Britons', 'Mongols', 'a'], ['Arena', 4414, 'Vikings', 'Goths', 'a'], ['Hideout', 0, 'Huns', 'Celts', 'a', { vod: 'NS6itwkNzJQ' }]], { parts: ['KVAauFEJD1M', 'NS6itwkNzJQ'] }),
      esp('sf2', 'SF2', 'Semi-final 2', 5, 'lezus', 'costalceleste', 'V1HxvF8A1WQ', [['Arabia', 420, 'Mongols', 'Vikings', 'b'], ['Golden Pit', 3232, 'Teutons', 'Huns', 'a'], ['Gold Rush', 5976, 'Berbers', 'Tatars', 'a'], ['Valley', 8183, 'Magyars', 'Malians', 'a']]),
      esp('third', '3RD', '3rd place match', 7, 'costalceleste', 'caronte', '7YdGOHmCvI8', [
        ['Arabia', 316, 'Lithuanians', 'Persians', 'b', { void: true, note: 'Voided game: Caronte went for a drush, there was a dispute and the game was replayed. It does not count for the score.' }],
        ['Arabia', 0, 'Lithuanians', 'Persians', 'b', { vod: 'EW5z4gMwTI4', note: 'Replay of the voided game.' }],
        ['Arabia', 1867, 'Huns', 'Berbers', 'b', { vod: 'EW5z4gMwTI4', note: 'Played on Arabia by mistake instead of Valley. The result stood.' }],
        ['Ghost Lake', 0, 'Khmer', 'Vikings', 'b', { vod: '4Wk5H1DwWuE' }],
        ['Gold Rush', 639, 'Mongols', 'Spanish', 'b', { vod: '4Wk5H1DwWuE', note: 'Gold Rush was not one of the drafted maps. The result stood.' }],
      ], { parts: ['7YdGOHmCvI8', 'EW5z4gMwTI4', '4Wk5H1DwWuE'] }),
      esp('final', 'GF', 'Grand final', 7, 'luciocornelio', 'lezus', 'kUGmsIOGkgM', [['Arabia', 375, 'Berbers', 'Mongols', 'a'], ['Hideout', 1856, 'Indians', 'Khmer', 'a'], ['Valley', 2901, 'Chinese', 'Turks', 'a'], ['Golden Pit', 4206, 'Britons', 'Teutons', 'a']]),
    ],
  },
  {
    id: 'king-of-the-desert-4',
    name: 'King of the Desert 4',
    edition: '2021',
    format: 'double-elim-6',
    solo: true,
    summary: '1v1 · Double elimination · Arabia',
    dates: '19 Nov 2021 to 11 Mar 2022',
    cup: `${KOTD4}cup.webp`,
    banner: `${KOTD3}bg.webp`,
    champion: 'luciocornelio',
    standings: ['luciocornelio', 'caronte', 'lezus', 'ersabo', 'cayusbonus', 'menino'],
    rules: [
      'Six players, 1v1, every game on Arabia. Bracket on Challonge.',
      'Seeds: 1 LucioCornelio, 2 Lezus, 3 Caronte, 4 ErSabo, 5 CayusBonus, 6 Menino. Seeds 1 and 2 start in round 2 of the winners bracket.',
      'Double elimination: a player is out after losing two series. The winner of the losers bracket meets the winner of the winners bracket in the grand final; had the winner of the losers bracket won it, a second grand final would have been played.',
      'Winners bracket and losers bracket round 1: Best of 3. Losers bracket round 2 and final: Best of 5. Grand final: Best of 7.',
      'The rules document of this edition was not kept: the lengths of the series come from the games played.',
    ],
    teams: [
      kp('luciocornelio', 'LucioCornelio'),
      kp('caronte', 'Caronte'),
      kp('lezus', 'Lezus'),
      kp('ersabo', 'ErSabo'),
      kp('cayusbonus', 'CayusBonus'),
      kp('menino', 'Menino'),
    ],
    matches: [
      k4('wb1', 'WB1', 'Winners bracket, round 1', 3, '2021-11-19', 'ersabo', 'cayusbonus', [['Celts', 'Lithuanians', 'a', '129373629', 268], ['Mayans', 'Berbers', 'a', '129377456', 1819]], { vod: 'GPmWBAwZ-Lo' }),
      k4('wb2', 'WB2', 'Winners bracket, round 1', 3, '2021-11-19', 'caronte', 'menino', [['Huns', 'Ethiopians', 'a', '129363194', 133], ['Mayans', 'Japanese', 'a', '129367540', 1635]], { vod: '4KtFi6SDRFc' }),
      k4('wr2a', 'WR2', 'Winners bracket, round 2', 3, '2021-11-20', 'luciocornelio', 'ersabo', [['Berbers', 'Teutons', 'a', '129382348'], ['Lithuanians', 'Magyars', 'a', '129384346']]),
      k4('wr2b', 'WR2', 'Winners bracket, round 2', 3, '2021-11-21', 'lezus', 'caronte', [['Magyars', 'Mayans', 'b', '129688412', 369], ['Berbers', 'Vikings', 'a', '129693325', 2105], ['Malians', 'Lithuanians', 'a', '129722958', 0, 'wYztLzFx3D8']], { vod: 'Y-EbIWOhHxI', parts: ['Y-EbIWOhHxI', 'wYztLzFx3D8'] }),
      k4('lb1a', 'LB1', 'Losers bracket, round 1', 3, '2021-11-23', 'caronte', 'cayusbonus', [['Aztecs', 'Bulgarians', 'a', '130039391'], ['Japanese', 'Berbers', 'a', '130043414']]),
      k4('wbf', 'WBF', 'Winners bracket final', 3, '2021-11-26', 'luciocornelio', 'lezus', [['Chinese', 'Bulgarians', 'a', '130457915'], ['Tatars', 'Huns', 'b', '130460438'], ['Ethiopians', 'Indians', 'a', '130465731']]),
      k4('lb1b', 'LB1', 'Losers bracket, round 1', 3, '2021-11-26', 'ersabo', 'menino', [], { score: { a: 'W', b: '-' }, walkover: true, woText: 'There is no game between ErSabo and Menino: ErSabo went through to the next round.', dateShort: 'Nov 2021', dateNote: 'not played, ErSabo went through' }),
      k4('lb2', 'LB2', 'Losers bracket, round 2', 5, '2021-12-13', 'caronte', 'ersabo', [['Mayans', 'Lithuanians', 'a', '133183373'], ['Japanese', 'Spanish', 'a', '133188364'], ['Huns', 'Vikings', 'a', '133191004']]),
      k4('lbf', 'LBF', 'Losers bracket final', 5, '2022-02-08', 'caronte', 'lezus', [['Japanese', 'Magyars', 'b', '143174988', 0, null, 'Only the end of this game is in the video.'], ['Persians', 'Malians', 'a', '143180294', 289], ['Britons', 'Bulgarians', 'a', '143187118', 2378], ['Vikings', 'Berbers', 'a', '143192121', 4056]], { vod: 'xqHZyO4vNzE' }),
      k4('final', 'GF', 'Grand final', 7, '2022-03-11', 'luciocornelio', 'caronte', [['Berbers', 'Turks', 'a', '148416390', null], ['Tatars', 'Huns', 'a', '148420330', 113], ['Burmese', 'Aztecs', 'a', '148423233', 1522], ['Indians', 'Mongols', 'a', '148425617', 2320]], { vod: 'XrQ7bxaHjmA', vodNote: 'Game 1 is not in the video, which starts with game 2.' }),
    ],
  },
];

export const getTournament = (id) => TOURNAMENTS.find((t) => t.id === id);
// Matches in the order they were played: by date, then by their place in the list
// League tournaments are listed in playing order (matchdays, then play-offs), and only some match dates are known
export const orderOf = (t, m) => `${t.format.startsWith('league') ? '' : m.date}#${String(t.matches.indexOf(m)).padStart(3, '0')}`;

// League table of a round robin: wins, losses and games won and lost, sorted by wins then game difference
// group: one group of a tournament with groups ({ ids }), only its players and its matches
export const isGroupMatch = (m) => !!(m.matchday || m.group);
export function leagueTable(t, group) {
  const ids = group ? group.ids : t.teams.map((x) => x.id);
  const rows = Object.fromEntries(ids.map((id) => [id, { id, w: 0, l: 0, gw: 0, gl: 0 }]));
  t.matches.filter((m) => isGroupMatch(m) && (!group || (ids.includes(m.a) && ids.includes(m.b)))).forEach((m) => {
    const s = scoreOf(m);
    const win = s.a > s.b ? m.a : m.b, lose = win === m.a ? m.b : m.a;
    rows[win].w += 1; rows[lose].l += 1;
    rows[m.a].gw += s.a; rows[m.a].gl += s.b; rows[m.b].gw += s.b; rows[m.b].gl += s.a;
  });
  return Object.values(rows).sort((x, y) => y.w - x.w || (y.gw - y.gl) - (x.gw - x.gl));
}

export const teamOf = (t, id) => t.teams.find((x) => x.id === id);

// Score of a match from its games: { a, b }
// Voided games (replayed after a dispute) do not count
export const scoreOf = (m) => m.score || ({
  a: m.games.filter((g) => !g.void && g.winner === m.a).length,
  b: m.games.filter((g) => !g.void && g.winner === m.b).length,
});
export const winnerOf = (m) => { const s = scoreOf(m); return s.a > s.b ? m.a : m.b; };

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmtDate = (m) => {
  if (m.dateShort) return m.dateShort;
  const [y, mo, d] = m.date.split('-').map(Number);
  return `${d} ${MONTHS[mo - 1]} ${y}`;
};

export const ytUrl = (vod, t) => `https://www.youtube.com/watch?v=${vod}${t ? `&t=${t}s` : ''}`;
export const fmtTime = (s) => {
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return h ? `${h}:${pad(m)}:${pad(sec)}` : `${m}:${pad(sec)}`;
};

// Civ icon file in public/civs (civs renamed since the games were played)
const CIV_FILE = { Indians: 'hindustanis' };
export const civIcon = (civ) => `/civs/${CIV_FILE[civ] || civ.toLowerCase()}.png`;
