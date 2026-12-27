import { useEffect, useMemo, useState } from 'react';

// Loads public/leat12.json (built by data_builder/leat12/build_leat12.py) and applies the patch cut:
// with "since" set to a patch, pro numbers (picks, wins, adjusted WR, VODs, verdict) use only games played from
// that patch on. Ladder numbers (AoE Buddy, last year) are not cut.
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

function cutMap(map, since, K) {
  const games = map.games.filter((g) => g.date >= since);
  const st = {};
  games.forEach((g) => {
    if (g.civ1 === g.civ2) return;
    ['1', '2'].forEach((s) => {
      const c = (st[g['civ' + s]] ||= { picks: 0, wins: 0, vods: 0 });
      c.picks += 1; if (g.winner === s) c.wins += 1; if (g.vod_url) c.vods += 1;
    });
  });
  const civs = map.civs.map((c) => {
    const p = st[c.civ] || { picks: 0, wins: 0, vods: 0 };
    const adj = Math.round(((p.wins + K / 2) / (p.picks + K)) * 1000) / 1000;
    const q = { ...p, adj };
    return { ...c, ...q, tag: tagFor(q, c.ladder_wr, c.ladder_games) };
  });
  return { ...map, since, games, civs, games_count: games.length, vod_count: games.filter((g) => g.vod_url).length };
}

export function useLeat12Data() {
  const [raw, setRaw] = useState(null);
  const [err, setErr] = useState(null);
  const since = useSince();
  useEffect(() => { fetch('/leat12.json').then((r) => r.json()).then(setRaw).catch((e) => setErr(String(e))); }, []);
  const db = useMemo(() => {
    if (!raw) return null;
    if (!since) return raw;
    return { ...raw, maps: raw.maps.map((m) => (since > m.since ? cutMap(m, since, raw.shrink_k) : m)) };
  }, [raw, since]);
  return { db, err, since, raw };
}

// Changes of the last year for one civ, newest first: [{ id, date, url, lines }]
export function civPatches(patches, civ) {
  return (patches || []).filter((p) => p.civs[civ]).map((p) => ({ id: p.id, date: p.date, url: p.url, lines: p.civs[civ] })).reverse();
}
