// Show match overlay scenes for Streamlabs (browser sources, 1920x1080, transparent background).
// Text is in Spanish on purpose: the stream is for a Spanish audience (Javier's choice, 18 Dec 2026).
// Routes: /stream/showmatch/{soon|tape|ingame|break|victory}
import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import './showmatch.css';
import {
  useShowmatchState, useStreamPage, PLAYERS, DEFAULT_STICKERS, score, matchWinner, civIcon, BEST_OF,
} from './showmatchState';

const IMG = (n) => `/stream/showmatch/${n}.webp`;

function useScale() {
  const calc = () => Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
  const [s, setS] = useState(calc);
  useEffect(() => {
    const on = () => setS(calc());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return s;
}

function Embers({ n = 28 }) {
  const list = useMemo(
    () => Array.from({ length: n }, (_, i) => ({
      left: (i * 73) % 1920,
      dur: 9 + ((i * 37) % 9),
      delay: -((i * 53) % 17),
      dx: (((i * 29) % 160) - 80) + 'px',
      size: 3 + (i % 3),
    })),
    [n]
  );
  return list.map((e, i) => (
    <div key={i} className="sm-ember" style={{
      left: e.left, width: e.size, height: e.size, animationDuration: e.dur + 's', animationDelay: e.delay + 's', '--dx': e.dx,
    }} />
  ));
}

const Logo = ({ style }) => <img className="sm-logo" src={IMG('logo')} alt="" style={style} />;

function Countdown({ startAt }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, []);
  const left = Math.max(0, new Date(startAt).getTime() - now);
  const h = Math.floor(left / 3600000);
  const m = Math.floor((left % 3600000) / 60000);
  const s = Math.floor((left % 60000) / 1000);
  const pad = (x) => String(x).padStart(2, '0');
  if (left === 0) return <div className="sm-count" style={{ fontSize: 80 }}>¡EMPEZAMOS!</div>;
  return <div className="sm-count">{h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`}</div>;
}

function SceneSoon({ state }) {
  return (
    <>
      <div className="sm-bg" /><div className="sm-vign" /><Embers />
      <Logo style={{ left: 40, top: 30, width: 150 }} />
      <div className="sm-ss">
        <div className="sm-title" style={{ fontSize: 120 }}>SHOW MATCH</div>
        <div className="sub">EL ENFRENTAMIENTO HISTÓRICO · SE JUEGAN EL HONOR</div>
        <div className="sm-versus">
          <div className="sm-name sm-plate">RUIZK</div>
          <div className="sm-vs">VS</div>
          <div className="sm-name sm-plate sm-gold">CARONTE</div>
        </div>
        <div className="sm-chips">
          <div className="sm-chip sm-plate">AL MEJOR DE 5</div>
          <div className="sm-chip sm-plate">ARABIA ONLY</div>
          <div className="sm-chip sm-plate">NO REPEAT CIVS</div>
        </div>
        <div className="sm-tag" style={{ marginTop: 50 }}>EMPEZAMOS EN</div>
        <Countdown startAt={state.startAt} />
      </div>
    </>
  );
}

// AoE Buddy comparison, 20 latest ranked 1v1 games, analysed 18 Dec 2026
const TAPE = [
  ['Elo 1v1 ranked', 1367, 1186],
  ['Gameplay Elo', 1258, 1147],
  ['Macro', 1106, 1149],
  ['Economía', 1302, 1348],
  ['Micro', 1226, 1097],
  ['Velocidad', 1316, 1051],
  ['Control del ejército', 1327, 1391],
  ['Multitarea', 1508, 1113],
  ['Control de mapa', 1728, 1064],
];

function SceneTape() {
  return (
    <>
      <div className="sm-bg" /><div className="sm-dim" style={{ background: 'rgba(0,0,0,.55)' }} />
      <Logo style={{ left: 40, top: 30, width: 120 }} />
      <div className="sm-title" style={{ position: 'absolute', top: 50, left: 0, right: 0, textAlign: 'center', fontSize: 64 }}>CARA A CARA</div>
      <div className="sm-tape sm-plate">
        <div className="sm-tape-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            <div className="sm-portrait" style={{ width: 110, height: 130, backgroundImage: `url(${IMG('ruizk_win')})` }} />
            <div><div className="sm-cinzel" style={{ fontWeight: 900, fontSize: 50 }}>RUIZK</div><div style={{ color: '#cdbb95' }}>ruizcanela · [EmPut]</div></div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div className="sm-tag" style={{ fontSize: 16 }}>PROBABILIDAD (AOE BUDDY)</div>
            <div className="sm-cinzel" style={{ fontWeight: 900, fontSize: 40 }}>65% · 35%</div>
            <div className="sm-bar"><div style={{ width: '65%', background: '#3b6fd1' }} /><div style={{ width: '35%', background: '#c0392b' }} /></div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 22, justifyContent: 'flex-end', textAlign: 'right' }}>
            <div><div className="sm-cinzel sm-gold" style={{ fontWeight: 900, fontSize: 50 }}>CARONTE</div><div style={{ color: '#cdbb95' }}>Caronte</div></div>
            <div className="sm-portrait" style={{ width: 110, height: 130, backgroundImage: `url(${IMG('caronte_win')})` }} />
          </div>
        </div>
        {TAPE.map(([k, r, c]) => (
          <div className="sm-tape-row" key={k}>
            <div className={'v ' + (r >= c ? 'sm-hi' : 'sm-lo')}>{r}</div>
            <div className="k">{k}</div>
            <div className={'v ' + (c > r ? 'sm-hi' : 'sm-lo')} style={{ textAlign: 'right' }}>{c}</div>
          </div>
        ))}
      </div>
    </>
  );
}

function SceneInGame() {
  return (
    <div className="sm-ig sm-plate">
      <img src={IMG('logo')} alt="" style={{ width: 64 }} />
      <div>
        <div className="sm-title" style={{ fontSize: 26, letterSpacing: 2, lineHeight: 1 }}>SHOW MATCH</div>
        <div className="sm-cinzel" style={{ fontWeight: 800, fontSize: 15, color: '#e9dcc0', letterSpacing: 2, marginTop: 4 }}>
          RUIZK <span style={{ color: '#ff9a4a' }}>VS</span> CARONTE · ARABIA
        </div>
      </div>
    </div>
  );
}

function GamesList({ state }) {
  const games = state.games || [];
  if (games.length === 0) return null;
  return (
    <div className="sm-games">
      {games.map((g, i) => (
        <div className="sm-grow sm-plate" key={i}>
          <div className={'side l ' + (g.winner === 'r' ? 'w' : 'x')}>
            <span className="civn">{g.civR}</span>
            <img src={civIcon(g.civR)} alt="" />
          </div>
          <div className="mid">
            <div className="gno">GAME {i + 1}</div>
            <div className="arrow">{g.winner === 'r' ? '◀ GANA' : 'GANA ▶'}</div>
          </div>
          <div className={'side r ' + (g.winner === 'c' ? 'w' : 'x')}>
            <img src={civIcon(g.civC)} alt="" />
            <span className="civn">{g.civC}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function SceneBreak({ state }) {
  const s = score(state);
  const n = state.games.length;
  const title = n === 0 ? 'PREVIA' : `TRAS EL GAME ${n}`;
  return (
    <>
      <div className="sm-bg" /><div className="sm-dim" style={{ background: 'rgba(0,0,0,.45)' }} /><Embers n={18} />
      <Logo style={{ left: 40, top: 30, width: 120 }} />
      <div className="sm-title" style={{ position: 'absolute', top: 50, left: 0, right: 0, textAlign: 'center', fontSize: 60 }}>{title}</div>
      <div className="sm-big">
        <div className="sm-portrait" style={{ width: 340, height: 420, backgroundImage: `url(${IMG('ruizk_win')})` }} />
        <div className="sm-bignum">{s.r}</div>
        <div className="sm-vs" style={{ fontSize: 70 }}>-</div>
        <div className="sm-bignum">{s.c}</div>
        <div className="sm-portrait" style={{ width: 340, height: 420, backgroundImage: `url(${IMG('caronte_win')})` }} />
      </div>
      <GamesList state={state} />
    </>
  );
}

function SceneVictory({ state, forced }) {
  const s = score(state);
  const w = forced || matchWinner(state) || (s.c > s.r ? 'c' : 'r');
  const l = w === 'r' ? 'c' : 'r';
  const sticker = state.stickers?.[l] || DEFAULT_STICKERS[l];
  return (
    <>
      <div className="sm-vwin" style={{ backgroundImage: `url(${IMG(PLAYERS[w].win)})` }} />
      <div className="sm-vlose" style={{ backgroundImage: `url(${IMG(PLAYERS[l].lose)})` }} />
      <div className="sm-crack" />
      <div className="sm-slash" />
      <div className="sm-ko">DERROTA</div>
      {sticker && (
        <div className="sm-stickerbox">
          <div className="sm-unlock">NEW STICKER UNLOCKED!</div>
          <img className="sm-sticker" src={sticker} alt="" />
        </div>
      )}
      <div className="sm-champ">
        <svg width="120" height="78" viewBox="0 0 120 78" style={{ display: 'block', marginBottom: 6, filter: 'drop-shadow(0 0 14px rgba(255,140,40,.55)) drop-shadow(0 3px 2px rgba(0,0,0,.9))' }}>
          <defs>
            <linearGradient id="smCrown" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff3d6" /><stop offset=".45" stopColor="#e8c27a" /><stop offset="1" stopColor="#9a6a2a" />
            </linearGradient>
          </defs>
          <path d="M8 66 L4 18 L32 40 L60 6 L88 40 L116 18 L112 66 Z" fill="url(#smCrown)" stroke="#5a3d17" strokeWidth="2" strokeLinejoin="round" />
          <rect x="8" y="64" width="104" height="10" rx="2" fill="url(#smCrown)" stroke="#5a3d17" strokeWidth="2" />
          <circle cx="4" cy="16" r="4" fill="#e8c27a" /><circle cx="60" cy="5" r="5" fill="#e8c27a" /><circle cx="116" cy="16" r="4" fill="#e8c27a" />
          <circle cx="60" cy="48" r="6" fill="#8e1b14" stroke="#5a3d17" strokeWidth="1.5" />
          <circle cx="34" cy="54" r="4" fill="#8e1b14" stroke="#5a3d17" strokeWidth="1.5" /><circle cx="86" cy="54" r="4" fill="#8e1b14" stroke="#5a3d17" strokeWidth="1.5" />
        </svg>
        <div className="n sm-title">{PLAYERS[w].name}</div>
        <div className="t">CAMPEÓN VIGENTE</div>
        <div className="s">{Math.max(s.r, s.c)} - {Math.min(s.r, s.c)} · AL MEJOR DE {BEST_OF} · ARABIA</div>
      </div>
      <Logo style={{ left: 40, top: 30, width: 110 }} />
    </>
  );
}

export default function Showmatch() {
  useStreamPage();
  const { scene } = useParams();
  const [qs] = useSearchParams();
  const { state } = useShowmatchState();
  const scale = useScale();
  const forced = qs.get('winner') === 'ruizk' ? 'r' : qs.get('winner') === 'caronte' ? 'c' : null;

  let body;
  if (scene === 'soon') body = <SceneSoon state={state} />;
  else if (scene === 'tape') body = <SceneTape />;
  else if (scene === 'ingame') body = <SceneInGame />;
  else if (scene === 'break') body = <SceneBreak state={state} />;
  else if (scene === 'victory') body = <SceneVictory state={state} forced={forced} />;
  else body = <div style={{ padding: 40, fontSize: 30 }}>Escena desconocida: {scene}</div>;

  return (
    <div className="sm-root">
      <div className="sm-stage" style={{ transform: `scale(${scale})` }}>{body}</div>
    </div>
  );
}
