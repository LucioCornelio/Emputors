// Shared state of the show match overlay (Ruizk vs Caronte, Bo5).
// Stored in Supabase table showmatch_state (one row per match, public read, admin write)
// and pushed to every open overlay through Supabase Realtime.
// If the table is not reachable, it falls back to localStorage (same browser only).
import { useEffect, useState, useCallback } from 'react';
import { supabase } from '../../supabaseClient';

export const MATCH_ID = 'ruizk-caronte-2026';
const LS_KEY = 'showmatch-state-' + MATCH_ID;

export const PLAYERS = {
  r: { key: 'r', name: 'RUIZK', handle: 'ruizcanela', win: 'ruizk_win', lose: 'ruizk_lose' },
  c: { key: 'c', name: 'CARONTE', handle: 'Caronte', win: 'caronte_win', lose: 'caronte_lose' },
};

export const BEST_OF = 5;

// Built-in stickers made by Javier, keyed by the loser: Remazo (Caronte wins), Canelazo (Ruizk wins)
export const DEFAULT_STICKERS = {
  r: '/stream/showmatch/sticker_remazo.webp',
  c: '/stream/showmatch/sticker_canelazo.webp',
};
export const WINS_NEEDED = 3;

export const DEFAULT_STATE = {
  // Saturday 19 Dec 2026, 21:30 Madrid time
  startAt: '2026-12-19T21:30:00+01:00',
  // finished games: { winner: 'r' | 'c', civR, civC }
  games: [],
  // stickers shown on the defeat screen (URL of an image), per loser; empty = built-in sticker
  stickers: { r: '', c: '' },
};

export function score(state) {
  const s = { r: 0, c: 0 };
  for (const g of state.games || []) if (g.winner === 'r' || g.winner === 'c') s[g.winner] += 1;
  return s;
}

export function matchWinner(state) {
  const s = score(state);
  if (s.r >= WINS_NEEDED) return 'r';
  if (s.c >= WINS_NEEDED) return 'c';
  return null;
}

export function civsUsed(state, side) {
  const key = side === 'r' ? 'civR' : 'civC';
  return (state.games || [])
    .map((g) => ({ civ: g[key], won: g.winner === side }))
    .filter((x) => x.civ);
}

export const CIVS = [
  'Armenians', 'Aztecs', 'Bengalis', 'Berbers', 'Bohemians', 'Britons', 'Bulgarians', 'Burgundians', 'Burmese',
  'Byzantines', 'Celts', 'Chinese', 'Cumans', 'Dravidians', 'Ethiopians', 'Franks', 'Georgians', 'Goths', 'Gurjaras',
  'Hindustanis', 'Huns', 'Incas', 'Italians', 'Japanese', 'Jurchens', 'Khitans', 'Khmer', 'Koreans', 'Lithuanians',
  'Magyars', 'Malay', 'Malians', 'Mapuche', 'Mayans', 'Mongols', 'Muisca', 'Persians', 'Poles', 'Portuguese', 'Romans',
  'Saracens', 'Saxons', 'Shu', 'Sicilians', 'Slavs', 'Spanish', 'Tatars', 'Teutons', 'Tupi', 'Turks', 'Varangians',
  'Vietnamese', 'Vikings', 'Wei', 'Wu',
];

export const civIcon = (civ) => `/civs/${String(civ).toLowerCase()}.png`;

function readLocal() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? { ...DEFAULT_STATE, ...JSON.parse(raw) } : DEFAULT_STATE;
  } catch {
    return DEFAULT_STATE;
  }
}

// Stream pages: noindex, web fonts and transparent background for Streamlabs
export function useStreamPage() {
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex, nofollow';
    document.head.appendChild(meta);
    const font = document.createElement('link');
    font.rel = 'stylesheet';
    font.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@600;800;900&family=Cinzel+Decorative:wght@900&family=Inter:wght@400;600;800&display=swap';
    document.head.appendChild(font);
    const prevBg = document.body.style.background;
    document.body.style.background = 'transparent';
    document.documentElement.style.background = 'transparent';
    const root = document.getElementById('root');
    if (root) root.style.borderInline = 'none';
    return () => {
      meta.remove();
      font.remove();
      document.body.style.background = prevBg;
      document.documentElement.style.background = '';
      if (root) root.style.borderInline = '';
    };
  }, []);
}

export function useShowmatchState() {
  const [state, setState] = useState(readLocal);
  const [source, setSource] = useState('local');

  useEffect(() => {
    let alive = true;
    supabase
      .from('showmatch_state')
      .select('state')
      .eq('id', MATCH_ID)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!alive || error) return;
        setSource('db');
        if (data?.state) setState({ ...DEFAULT_STATE, ...data.state });
      });

    const channel = supabase
      .channel('showmatch-' + MATCH_ID)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'showmatch_state', filter: `id=eq.${MATCH_ID}` },
        (payload) => {
          if (payload.new?.state) setState({ ...DEFAULT_STATE, ...payload.new.state });
        }
      )
      .subscribe();

    // Polling as a safety net in case Realtime drops during the stream
    const poll = setInterval(() => {
      supabase
        .from('showmatch_state')
        .select('state')
        .eq('id', MATCH_ID)
        .maybeSingle()
        .then(({ data, error }) => {
          if (alive && !error && data?.state) setState({ ...DEFAULT_STATE, ...data.state });
        });
    }, 5000);

    const onStorage = (e) => {
      if (e.key === LS_KEY) setState(readLocal());
    };
    window.addEventListener('storage', onStorage);

    return () => {
      alive = false;
      clearInterval(poll);
      supabase.removeChannel(channel);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const save = useCallback(async (next) => {
    setState(next);
    localStorage.setItem(LS_KEY, JSON.stringify(next));
    const { error } = await supabase
      .from('showmatch_state')
      .upsert({ id: MATCH_ID, state: next, updated_at: new Date().toISOString() });
    return error ? error.message : null;
  }, []);

  return { state, save, source };
}
