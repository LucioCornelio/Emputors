import { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';

// Cinzel (titles of the show match look) is only loaded on these pages
export function useCinzel() {
  useEffect(() => {
    const id = 'smx-cinzel';
    if (document.getElementById(id)) return;
    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800;900&display=swap';
    document.head.appendChild(link);
  }, []);
}

export function useNow(ms = 1000) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(t);
  }, [ms]);
  return now;
}

// Live games from the stream overlay state (showmatch_state), mapped to the register format.
// In the overlay, side r is players[0] and side c is players[1].
export function useLiveGames(stateId, enabled, map = 'Arabia') {
  const [games, setGames] = useState(null);
  useEffect(() => {
    if (!stateId || !enabled) return undefined;
    let alive = true;
    const load = () =>
      supabase.from('showmatch_state').select('state').eq('id', stateId).maybeSingle().then(({ data, error }) => {
        if (!alive || error || !data?.state) return;
        setGames((data.state.games || []).map((g) => ({
          map, civs: [g.civR, g.civC], winner: g.winner === 'r' ? 0 : g.winner === 'c' ? 1 : null, duration: '',
        })));
      });
    load();
    const t = setInterval(load, 10000);
    return () => { alive = false; clearInterval(t); };
  }, [stateId, enabled, map]);
  return games;
}

// Civs renamed since the game was played keep their old name in the data (Indians) and use the current icon
const CIV_FILE = { indians: 'hindustanis' };
export const civIcon = (civ) => { const c = String(civ).toLowerCase(); return `/civs/${CIV_FILE[c] || c}.png`; };

// YouTube id from a watch, live or youtu.be link
export function youtubeId(url) {
  if (!url) return null;
  const m = url.match(/(?:v=|youtu\.be\/|\/live\/|\/embed\/)([\w-]{11})/);
  return m ? m[1] : null;
}
