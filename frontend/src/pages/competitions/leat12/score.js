// Map score per civ: blend of the pro adjusted WR and the ladder WR at 1200-1800.
// Pros are the base; the ladder only weighs in where the substitute map is close enough.
export const LADDER_WEIGHT = { 'vale-da-selva': 0.2 }; // Socotra is a loose substitute
const DEFAULT_LADDER_WEIGHT = 0.4;
export const MIN_PICKS = 3;
export const MIN_LADDER_GAMES = 300;

export function civScore(map, c) {
  if (!c) return null;
  const p = (c.eff ?? c.picks) >= MIN_PICKS ? c.adj : null;
  const l = c.ladder_wr != null && c.ladder_games >= MIN_LADDER_GAMES ? c.ladder_wr / 100 : null;
  let s;
  if (p != null && l != null) { const w = LADDER_WEIGHT[map.id] ?? DEFAULT_LADDER_WEIGHT; s = (1 - w) * p + w * l; }
  else s = p ?? l;
  if (s == null) return null;
  if (c.tag === 'Trap') s = Math.min(s, 0.45);
  return s;
}

// Greedy pool: each map wants three good options (main plan + two backups), so the value of a pool is the sum over maps
// of its best three civ scores (weights 1, 0.9, 0.8). Locked civs always stay in.
export function suggestPool(db, size, locked = []) {
  const civs = [...new Set(db.maps.flatMap((m) => m.civs.map((c) => c.civ)))];
  const sc = {};
  db.maps.forEach((m) => m.civs.forEach((c) => { (sc[c.civ] ||= {})[m.id] = civScore(m, c) ?? 0.45; }));
  const value = (pool) => db.maps.reduce((tot, m) => {
    const v = pool.map((c) => sc[c]?.[m.id] ?? 0.45).sort((a, b) => b - a);
    // three options per map (main plan and two backups for bans, snipes or the rival taking the civ)
    return tot + (v[0] ?? 0.45) + 0.9 * (v[1] ?? 0.45) + 0.8 * (v[2] ?? 0.45);
  }, 0);
  const pool = locked.filter((c) => civs.includes(c)).slice(0, size);
  while (pool.length < size) {
    let best = null, bestV = -1;
    civs.forEach((c) => { if (!pool.includes(c)) { const v = value([...pool, c]); if (v > bestV) { bestV = v; best = c; } } });
    if (!best) break;
    pool.push(best);
  }
  return { pool, scores: sc };
}
