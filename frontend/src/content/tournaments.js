// Emputors Tournaments (internal tournaments of the clan): one entry per edition, historical data kept in this file.
//   id          URL slug: /tournaments/<id>
//   format      'double-elim-4' (4 teams, winners and losers bracket, grand final)
//   teams       id, name, logo, players [{ name as played, roster id in content/roster.js, now: current nick }]
//   matches     id (URL /tournaments/<id>/<match id>), slot, round label, date, a/b team ids, vod (YouTube id),
//               games [{ map, winner (team id), t (seconds in the VOD, null = not in the video),
//               civs { player name: civ } (empty = not recorded), insights (AoE2 Insights match id) }]
//   dateNote    optional note when the date is approximate
// Only facts given by Javier. Civ names as they were called when the games were played (Indians).

const IMG = '/tournaments/thd2020/';

export const TOURNAMENTS = [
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
    videos: [{ label: 'Draw of the tournament', vod: '3Y8631l2euk' }],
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
        id: 'm5', slot: 'LBF', round: 'Losers bracket final', date: '2021-01-17', dateNote: 'January 2021, exact day unknown', a: 'lechazoceleste', b: 'cayonte', vod: null,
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
];

export const getTournament = (id) => TOURNAMENTS.find((t) => t.id === id);
export const teamOf = (t, id) => t.teams.find((x) => x.id === id);

// Score of a match from its games: { a, b }
export const scoreOf = (m) => ({
  a: m.games.filter((g) => g.winner === m.a).length,
  b: m.games.filter((g) => g.winner === m.b).length,
});
export const winnerOf = (m) => { const s = scoreOf(m); return s.a > s.b ? m.a : m.b; };

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmtDate = (m) => {
  if (m.dateNote) return m.dateNote.startsWith('January 2021') ? 'Jan 2021' : m.dateNote;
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
