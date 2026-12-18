// Control panel for the show match overlay: record each game (winner + civs), undo, stickers, start time.
// Writes need an admin session (RLS on showmatch_state); overlays update live through Supabase Realtime.
import { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';
import './showmatch.css';
import {
  useShowmatchState, useStreamPage, PLAYERS, score, matchWinner, civsUsed, CIVS, civIcon, DEFAULT_STATE, WINS_NEEDED,
} from './showmatchState';

const SCENES = [
  ['soon', 'Starting Soon (cuenta atrás)'],
  ['tape', 'Cara a cara'],
  ['ingame', 'In Game (placa sobre CaptureAge)'],
  ['break', 'Entre games'],
  ['victory', 'Victoria (automática según el marcador)'],
];

export default function ShowmatchControl() {
  useStreamPage();
  const { state, save, source } = useShowmatchState();
  const [user, setUser] = useState(null);
  const [civR, setCivR] = useState('');
  const [civC, setCivC] = useState('');
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    document.body.style.background = '#121318';
    supabase.auth.getSession().then(({ data: { session } }) => setUser(session?.user ?? null));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => setUser(session?.user ?? null));
    return () => subscription.unsubscribe();
  }, []);

  const login = () => supabase.auth.signInWithOAuth({ provider: 'discord', options: { redirectTo: window.location.href } });

  const s = score(state);
  const winner = matchWinner(state);
  const usedR = civsUsed(state, 'r').map((u) => u.civ);
  const usedC = civsUsed(state, 'c').map((u) => u.civ);
  const gameNo = state.games.length + 1;

  const commit = async (next) => {
    setBusy(true);
    setErr('');
    const e = await save(next);
    setBusy(false);
    if (e) setErr('No se ha guardado en la base de datos: ' + e + '. ¿Has iniciado sesión como admin?');
  };

  const addGame = (w) => {
    if (!civR || !civC) { setErr('Elige la civ de cada jugador antes de marcar el ganador.'); return; }
    commit({ ...state, games: [...state.games, { winner: w, civR, civC }] });
    setCivR('');
    setCivC('');
  };

  const undo = () => state.games.length && commit({ ...state, games: state.games.slice(0, -1) });
  const reset = () => {
    if (window.confirm('¿Borrar todos los games y dejar el marcador a 0-0?')) commit({ ...state, games: [] });
  };

  const origin = window.location.origin;

  return (
    <div className="smc">
      <h1>Show Match · Panel</h1>
      <div className="muted">
        Ruizk vs Caronte · Bo5 · {source === 'db' ? 'conectado a la base de datos' : 'sin conexión a la base de datos (solo este navegador)'}
      </div>
      {!user && (
        <div className="card">
          <div style={{ marginBottom: 10 }}>Inicia sesión con Discord (admin) para guardar cambios.</div>
          <button className="win-r" onClick={login}>Login con Discord</button>
        </div>
      )}

      <div className="card">
        <div className="score">
          <span>RUIZK</span><span style={{ fontSize: 44 }}>{s.r}-{s.c}</span><span className="sm-gold">CARONTE</span>
        </div>
        <div className="muted" style={{ textAlign: 'center', marginTop: 4 }}>
          {winner ? `Ganador: ${PLAYERS[winner].name}. La escena Victoria ya lo muestra.` : `Siguiente: game ${gameNo} (gana quien llegue a ${WINS_NEEDED})`}
        </div>
      </div>

      {!winner && (
        <div className="card">
          <div style={{ fontWeight: 700, marginBottom: 10 }}>Game {gameNo}: civs</div>
          <div className="row">
            <select value={civR} onChange={(e) => setCivR(e.target.value)} style={{ flex: 1 }}>
              <option value="">Civ de Ruizk</option>
              {CIVS.filter((c) => !usedR.includes(c)).map((c) => <option key={c}>{c}</option>)}
            </select>
            <select value={civC} onChange={(e) => setCivC(e.target.value)} style={{ flex: 1 }}>
              <option value="">Civ de Caronte</option>
              {CIVS.filter((c) => !usedC.includes(c)).map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="row" style={{ marginTop: 10 }}>
            <button className="win-r" disabled={busy} onClick={() => addGame('r')}>Gana RUIZK</button>
            <button className="win-c" disabled={busy} onClick={() => addGame('c')}>Gana CARONTE</button>
          </div>
        </div>
      )}

      <div className="card games">
        <div style={{ fontWeight: 700, marginBottom: 6 }}>Games jugados</div>
        {state.games.length === 0 && <div className="muted">Ninguno todavía.</div>}
        {state.games.map((g, i) => (
          <div key={i}>
            <b style={{ width: 70 }}>Game {i + 1}</b>
            <img src={civIcon(g.civR)} alt="" /> {g.civR}
            <span className="muted">vs</span>
            <img src={civIcon(g.civC)} alt="" /> {g.civC}
            <span style={{ marginLeft: 'auto', fontWeight: 700 }}>{PLAYERS[g.winner].name}</span>
          </div>
        ))}
        <div className="row" style={{ marginTop: 10 }}>
          <button className="ghost" disabled={busy || !state.games.length} onClick={undo}>Deshacer último</button>
          <button className="ghost" disabled={busy || !state.games.length} onClick={reset}>Reiniciar 0-0</button>
        </div>
      </div>

      <div className="card">
        <div style={{ fontWeight: 700, marginBottom: 8 }}>Ajustes</div>
        <div className="muted">Hora de inicio (cuenta atrás)</div>
        <div className="row">
          <input type="datetime-local" defaultValue={toLocalInput(state.startAt)} key={state.startAt}
            onBlur={(e) => e.target.value && commit({ ...state, startAt: new Date(e.target.value).toISOString() })} />
        </div>
        <div className="muted" style={{ marginTop: 10 }}>Sticker si pierde Ruizk (vacío = Remazo de honor)</div>
        <input style={{ width: '100%' }} defaultValue={state.stickers?.r || ''} key={'r' + state.stickers?.r}
          onBlur={(e) => commit({ ...state, stickers: { ...DEFAULT_STATE.stickers, ...state.stickers, r: e.target.value.trim() } })} />
        <div className="muted" style={{ marginTop: 10 }}>Sticker si pierde Caronte (vacío = Canelazo de honor)</div>
        <input style={{ width: '100%' }} defaultValue={state.stickers?.c || ''} key={'c' + state.stickers?.c}
          onBlur={(e) => commit({ ...state, stickers: { ...DEFAULT_STATE.stickers, ...state.stickers, c: e.target.value.trim() } })} />
      </div>

      <div className="card links">
        <div style={{ fontWeight: 700, marginBottom: 6 }}>URLs para Streamlabs (Browser Source 1920x1080)</div>
        {SCENES.map(([k, label]) => (
          <div key={k} style={{ marginBottom: 6 }}>
            <div className="muted">{label}</div>
            <a href={`/stream/showmatch/${k}`} target="_blank" rel="noreferrer">{origin}/stream/showmatch/{k}</a>
          </div>
        ))}
      </div>
      {err && <div className="err">{err}</div>}
    </div>
  );
}

function toLocalInput(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const off = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - off).toISOString().slice(0, 16);
}
