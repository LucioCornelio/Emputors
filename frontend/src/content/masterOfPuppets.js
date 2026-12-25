// Master of Puppets: internal 2v2 tournament (Puppeteer + Puppet) played now, with its results in Supabase.
// Teams: table leat11_team_members (team, discord_username, display_name, slot 1 = Puppeteer, 2 = Puppet).
// Results: table match_results, one row per match: team_a, team_b, score_a, score_b, stage ('group', 'third', 'final'),
//   played_on (date), youtube_link, games [{ map, winner (team name), t (seconds in the VOD or null), civs }].
//   civs: group stage (1v1 with live coaching) { team name: civ }, play-offs (2v2) { player name: civ }.
//   Old rows (before 25 Dec 2026) only have map_1_data..map_3_data { map, civA, civB, winner 'A' or 'B' }.
// buildMop() turns both tables into the same tournament object as content/tournaments.js, so the page,
// the bracket and the match pages are the same for every internal tournament.
import { ROSTER } from './roster';

export const MOP_ID = 'master-of-puppets';

// Group stage order of play (team names as in leat11_team_members), two matches per matchday
export const GROUP_SCHEDULE = [
  ['CostalCanela', 'RaiSquad'],
  ['Sabaronte', 'SarCornelio'],
  ['CostalCanela', 'Sabaronte'],
  ['RaiSquad', 'SarCornelio'],
  ['CostalCanela', 'SarCornelio'],
  ['RaiSquad', 'Sabaronte'],
];
export const MAP_POOL = ['Arabia', 'Arena'];
// Best of per stage. Group stage = Play All 3 (all three games are played)
export const BO = { group: 3, third: 3, final: 5 };
export const PLAY_ALL = { group: true };

const base = {
  id: MOP_ID,
  name: 'Master of Puppets',
  tagline: 'Pulling the strings. Carrying the dead weight.',
  format: 'groups-4-finals',
  summary: '2v2 · Puppeteer + Puppet · Arabia and Arena',
  dates: 'Dates to be confirmed',
  banner: '/fondo_torneo.webp',
  live: true,
  points: true,
  roles: ['Puppeteer', 'Puppet'],
  rules: [
    'Teams of two: a Puppeteer and a Puppet.',
    'Group stage: 1v1 with live coaching, round robin. Format Play All 3: all three maps are played.',
    'Points: 1 point for every map won, plus 1 bonus point for winning the series (a 2-1 gives 3 points to the winner and 1 to the loser).',
    'Play-offs, played 2v2 as Puppeteer + Puppet: Duel of Dwarves (3rd vs 4th of the group) is a Best of 3, the Grand final (1st vs 2nd) is a Best of 5.',
    'The first map is always Arabia. The loser of each game picks the next map: Arabia or Arena.',
    'Free civ choice (no draft), and no civ can be repeated during the whole series.',
    'Repeated civ: if noticed before minute 10 of the game, the game is restarted and the opponent picks the civ of the offending player. If noticed after minute 10, that map is lost.',
  ],
};

const rosterId = (name) => {
  const n = (name || '').toLowerCase();
  const r = ROSTER.find((x) => x.id === n || x.name.toLowerCase() === n || (x.aka || []).some((a) => a.toLowerCase() === n));
  return r ? r.id : null;
};
const tid = (name) => (name || '').toLowerCase();

// YouTube id from a full link (watch?v=, youtu.be/, live/, shorts/) or a bare id
export const ytId = (link) => {
  if (!link) return null;
  const m = link.match(/(?:v=|youtu\.be\/|live\/|shorts\/|embed\/)([\w-]{11})/);
  if (m) return m[1];
  return /^[\w-]{11}$/.test(link.trim()) ? link.trim() : null;
};

// Games of a row, always as [{ map, winner (team name), t, civs }]
export function rowGames(row) {
  if (Array.isArray(row.games)) return row.games;
  return [row.map_1_data, row.map_2_data, row.map_3_data].filter((g) => g && g.map && g.civA !== 'Admin').map((g) => ({
    map: g.map, winner: g.winner === 'A' ? row.team_a : row.team_b, t: null,
    civs: { [row.team_a]: g.civA, [row.team_b]: g.civB },
  }));
}

const sameTeams = (row, a, b) => (row.team_a === a && row.team_b === b) || (row.team_a === b && row.team_b === a);
export const findRow = (rows, stage, a, b) => rows.find((r) => (r.stage || 'group') === stage && (a && b ? sameTeams(r, a, b) : true));

// One match of the page from the fixture and its row (null = not played yet)
function toMatch({ id, tag, round, stage, matchday, a, b, row, placeholder }) {
  const m = { id, tag, round, stage, matchday, bo: BO[stage], a: tid(a), b: tid(b), names: { a, b }, placeholder, row: row || null, vod: null, games: [], coached: stage === 'group' };
  if (!row) return { ...m, pending: true, date: null };
  const flip = row.team_a !== a;
  const games = rowGames(row).map((g) => ({
    map: g.map, winner: tid(g.winner), t: g.t ?? null,
    civs: stage === 'group' ? Object.fromEntries(Object.entries(g.civs || {}).map(([k, v]) => [tid(k), v])) : (g.civs || {}),
  }));
  return {
    ...m, date: row.played_on || null, dateShort: row.played_on ? null : 'Date not set', vod: ytId(row.youtube_link), games,
    score: { a: flip ? row.score_b : row.score_a, b: flip ? row.score_a : row.score_b },
    walkover: games.length === 0,
  };
}

// Points table of the group stage: maps won + 1 per series won; ties by map difference, then name
export function groupTable(teams, matches) {
  const rows = Object.fromEntries(teams.map((x) => [x.id, { id: x.id, w: 0, l: 0, gw: 0, gl: 0, pts: 0, played: 0 }]));
  matches.filter((m) => m.matchday && !m.pending).forEach((m) => {
    const s = m.score;
    if (!rows[m.a] || !rows[m.b]) return;
    const win = s.a > s.b ? m.a : m.b, lose = win === m.a ? m.b : m.a;
    rows[win].w += 1; rows[lose].l += 1;
    rows[m.a].gw += s.a; rows[m.a].gl += s.b; rows[m.b].gw += s.b; rows[m.b].gl += s.a;
    rows[m.a].played += 1; rows[m.b].played += 1;
  });
  Object.values(rows).forEach((r) => { r.pts = r.gw + r.w; });
  return Object.values(rows).sort((x, y) => y.pts - x.pts || (y.gw - y.gl) - (x.gw - x.gl) || teams.find((t) => t.id === x.id).name.localeCompare(teams.find((t) => t.id === y.id).name));
}

export function buildMop(teamRows, matchRows) {
  const names = [...new Set(teamRows.map((r) => r.team))].sort((a, b) => a.localeCompare(b));
  const teams = names.map((name) => ({
    id: tid(name), name, logo: `/teams/${tid(name)}.webp`,
    players: teamRows.filter((r) => r.team === name).sort((x, y) => x.slot - y.slot)
      .map((r) => ({ name: r.display_name, roster: rosterId(r.display_name) || rosterId(r.discord_username), discord: (r.discord_username || '').toLowerCase(), role: base.roles[r.slot - 1] })),
  }));
  const group = GROUP_SCHEDULE.map(([a, b], i) => toMatch({
    id: `g${i + 1}`, tag: `MD${Math.floor(i / 2) + 1}`, round: `Group stage, matchday ${Math.floor(i / 2) + 1}`, stage: 'group',
    matchday: Math.floor(i / 2) + 1, a, b, row: findRow(matchRows, 'group', a, b),
  }));
  const table = groupTable(teams, group);
  const groupDone = group.every((m) => !m.pending);
  const nameOf = (i) => (groupDone ? teams.find((x) => x.id === table[i].id)?.name : null);
  // Play-offs: teams come from the logged row if there is one, otherwise from the final group table
  const po = (id, tag, round, stage, i, j) => {
    const row = findRow(matchRows, stage);
    return toMatch({ id, tag, round, stage, slot: tag, a: row ? row.team_a : nameOf(i), b: row ? row.team_b : nameOf(j), row, placeholder: [`${i + 1}${['st', 'nd', 'rd', 'th'][i]} of the group`, `${j + 1}${['st', 'nd', 'rd', 'th'][j]} of the group`] });
  };
  const third = { ...po('third', 'DUEL', 'Duel of Dwarves', 'third', 2, 3), slot: '3RD' };
  const final = { ...po('final', 'FINAL', 'Grand final', 'final', 0, 1), slot: 'GF' };
  const finished = !third.pending && !final.pending;
  const winnerId = (m) => (m.score.a > m.score.b ? m.a : m.b);
  const loserId = (m) => (m.score.a > m.score.b ? m.b : m.a);
  return {
    ...base, teams, matches: [...group, third, final], table, groupDone, finished,
    champion: finished ? winnerId(final) : null,
    standings: finished ? [winnerId(final), loserId(final), winnerId(third), loserId(third)] : [],
  };
}
