import { useEffect, useMemo, useState } from 'react';

// Loads public/leat12.json (built by data_builder/leat12/build_leat12.py) and applies the patch handling to pro numbers
// (ladder numbers, AoE Buddy last year, are never touched):
// - weighted (default): each game is multiplied, for every later patch that changed its civ (see patches.json no_decay),
//   by mapDecay(): close to 1 if the civ did the same on that map before and after, down to MIN_DECAY if it changed
// - raw: every game counts 1
// - a patch date: only games from that patch on
// picks and wins stay raw counts; eff is the weighted number of games; adj and the verdict use the weights.
const SINCE_KEY = 'leat12-since';
const EVENT = 'leat12-since';

export function getSince() { return localStorage.getItem(SINCE_KEY) || ''; }
export function setSince(v) {
  if (v) localStorage.setItem(SINCE_KEY, v); else localStorage.removeItem(SINCE_KEY);
  window.dispatchEvent(new Event(EVENT));
}
export function useSince() {
  const [since, set] = useState(getSince);
  useEffect(() => { const h = () => set(getSince()); window.addEventListener(EVENT, h); return () => window.removeEventListener(EVENT, h); }, []);
  return since;
}

// Manual corrections per civ x map x patch: 'yes' (the patch changed the civ on that map) or 'no' (it did not).
// They override mapDecay(). Kept in this browser; shared defaults can go in patches.json "overrides".
const OV_KEY = 'leat12-overrides';
const OV_EVENT = 'leat12-overrides';
export const ovKey = (mapId, civ, patchId) => `${mapId}|${civ}|${patchId}`;
export function getOverrides() { try { return JSON.parse(localStorage.getItem(OV_KEY) || '{}'); } catch { return {}; } }
export function setOverride(key, value) {
  const o = getOverrides();
  if (value) o[key] = value; else delete o[key];
  localStorage.setItem(OV_KEY, JSON.stringify(o));
  window.dispatchEvent(new Event(OV_EVENT));
}
export function useOverrides() {
  const [o, set] = useState(getOverrides);
  useEffect(() => { const h = () => set(getOverrides()); window.addEventListener(OV_EVENT, h); return () => window.removeEventListener(OV_EVENT, h); }, []);
  return o;
}
// Weight kept by the older games of a civ on a map for one patch, after manual corrections
export function patchFactor(map, civ, patch, overrides) {
  const o = overrides[ovKey(map.id, civ, patch.id)];
  if (o === 'yes') return { f: MIN_DECAY, measured: true, manual: 'yes' };
  if (o === 'no') return { f: 1, measured: true, manual: 'no' };
  return { ...mapDecay(map, civ, patch.date), manual: '' };
}

// Same rules as tag() in build_leat12.py
export function tagFor(p, ladderWr, ladderGames) {
  const lw = ladderWr != null && ladderGames >= 100 ? ladderWr : null;
  const proStrong = p.picks >= 6 && p.adj >= 0.55;
  const proWeak = p.picks >= 8 && p.adj <= 0.45;
  const ladStrong = lw != null && lw >= 53;
  const ladWeak = lw != null && lw <= 47;
  if (proWeak && !ladStrong) return 'Trap';
  if (proStrong && ladStrong) return 'Strong in both';
  if (proStrong && ladWeak) return 'Pros only';
  if (proStrong) return 'Strong with pros';
  if (ladStrong && p.picks >= 3 && !proWeak) return 'Ladder only';
  return '';
}

// Patch in force on a date (the latest patch released on or before it), or null if older than every patch listed
export function patchOf(patches, date) {
  let cur = null;
  for (const p of patches) if (p.date <= date) cur = p;
  return cur;
}

export const DECAY = 0.5; // weight kept when a patch's effect on a map cannot be measured (too few games after it)
const MIN_DECAY = 0.25; // weight kept when the civ clearly changed on that map

// How much a patch changed a civ on one map, from the games on that map: win rate (pulled to 50%) and pick share
// before and after the patch. Returns the weight kept by the older games (MIN_DECAY..1), or DECAY when unmeasurable.
export function mapDecay(map, civ, date) {
  const has = (g) => g.civ1 !== g.civ2 && (g.civ1 === civ || g.civ2 === civ);
  const won = (g) => g.winner === (g.civ1 === civ ? '1' : '2');
  const before = map.games.filter((g) => g.date < date); const after = map.games.filter((g) => g.date >= date);
  const pb = before.filter(has); const pa = after.filter(has);
  if (after.length < 8 || pb.length < 3) return { f: DECAY, measured: false };
  const wr = (l) => (l.filter(won).length + 2) / (l.length + 4);
  const wrSignal = pa.length >= 3 ? Math.abs(wr(pa) - wr(pb)) / 0.2 : 0;
  const sb = (pb.length + 0.5) / (before.length + 1); const sa = (pa.length + 0.5) / (after.length + 1);
  const pickSignal = Math.abs(Math.log(sa / sb)) / Math.log(3);
  const signal = Math.min(1, Math.max(wrSignal, pickSignal));
  return { f: Math.round((1 - (1 - MIN_DECAY) * signal) * 100) / 100, measured: true };
}

// Patches that changed a civ enough to make its older games count less (no_decay lists the exceptions)
function decayDates(patches, civ) {
  return patches.filter((p) => p.civs[civ] && !(p.no_decay || []).includes(civ)).map((p) => p.date);
}

// mode: 'weighted' (default), 'raw' (every game counts 1), or a date (only games from that date on)
function transformMap(map, mode, K, patches, overrides) {
  const cut = mode !== 'weighted' && mode !== 'raw';
  const games = cut ? map.games.filter((g) => g.date >= mode) : map.games;
  const dd = {};
  const ff = {};
  const st = {};
  const n = (c) => (st[c] ||= { picks: 0, wins: 0, vods: 0, ep: 0, ew: 0 });
  games.forEach((g) => {
    if (g.civ1 === g.civ2) return;
    ['1', '2'].forEach((s) => {
      const civ = g['civ' + s];
      const d = (dd[civ] ||= decayDates(patches, civ));
      const fs = (ff[civ] ||= Object.fromEntries(d.map((x) => [x, patchFactor(map, civ, patches.find((p) => p.date === x), overrides).f])));
      const w = mode === 'weighted' ? d.filter((x) => x > g.date).reduce((acc, x) => acc * fs[x], 1) : 1;
      const c = n(civ);
      c.picks += 1; c.ep += w;
      if (g.winner === s) { c.wins += 1; c.ew += w; }
      if (g.vod_url) c.vods += 1;
    });
  });
  // Pick trend on this map: share of games with the civ before and after its last relevant patch
  const trend = (civ) => {
    const d = (dd[civ] ||= decayDates(patches, civ)).filter((x) => x > map.games[map.games.length - 1]?.date && x <= map.games[0]?.date).pop();
    if (!d) return null;
    const has = (g) => g.civ1 === civ || g.civ2 === civ;
    const before = map.games.filter((g) => g.date < d); const after = map.games.filter((g) => g.date >= d);
    if (before.length < 8 || after.length < 8) return null;
    const b = before.filter(has).length / before.length; const a = after.filter(has).length / after.length;
    const patch = patches.find((p) => p.date === d);
    if (Math.max(a, b) < 0.08 || (a < b * 1.6 && b < a * 1.6)) return null;
    return { dir: a > b ? 'up' : 'down', before: b, after: a, nb: before.length, na: after.length, patch: patch.id };
  };
  const civs = map.civs.map((c) => {
    const p = st[c.civ] || { picks: 0, wins: 0, vods: 0, ep: 0, ew: 0 };
    const prior = c.ladder_wr != null ? c.ladder_wr / 100 : 0.5; // pulled towards the civ's ladder WR on this map
    const adj = Math.round(((p.ew + K * prior) / (p.ep + K)) * 1000) / 1000;
    const q = { picks: p.picks, wins: p.wins, vods: p.vods, eff: Math.round(p.ep * 10) / 10, adj };
    return { ...c, ...q, trend: trend(c.civ), tag: tagFor({ picks: q.eff, adj }, c.ladder_wr, c.ladder_games) };
  });
  return { ...map, since: cut && mode > map.since ? mode : map.since, games, civs, games_count: games.length, vod_count: games.filter((g) => g.vod_url).length };
}

export function useLeat12Data() {
  const [raw, setRaw] = useState(null);
  const [err, setErr] = useState(null);
  const since = useSince();
  const local = useOverrides();
  useEffect(() => { fetch('/leat12.json').then((r) => r.json()).then(setRaw).catch((e) => setErr(String(e))); }, []);
  const db = useMemo(() => {
    if (!raw) return null;
    const mode = since || 'weighted';
    const overrides = { ...(raw.overrides || {}), ...local };
    const ex = raw.excluded || {};
    const maps = raw.maps.map((m) => {
      const t = transformMap(m, mode, raw.shrink_k, raw.patches || [], overrides);
      const out = ex[m.id] || {};
      return { ...t, civs: t.civs.filter((c) => !out[c.civ]), excluded: out };
    });
    return { ...raw, mode, overrides, maps };
  }, [raw, since, local]);
  return { db, err, since, raw };
}

// Changes of the last year for one civ, newest first: [{ id, date, url, lines }]
export function civPatches(patches, civ) {
  return (patches || []).filter((p) => p.civs[civ]).map((p) => ({ id: p.id, date: p.date, url: p.url, lines: p.civs[civ] })).reverse();
}
