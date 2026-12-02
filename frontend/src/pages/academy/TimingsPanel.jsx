import { useState } from 'react';
import useNarrow from '../../useNarrow';
import useMinWidth from './useMinWidth';
import { C, AGE_COLOR, TONE } from './theme';
import {
  header, controls, ruler, clock, rows, trafficLight, realSeconds, minimapHandicap, lMicro,
} from '../../content/academy/timings-tg-3v3';

// Quick Panel of the Team Games guide (second monitor mode). Texts come from content/academy/timings-tg-3v3.ts.

const Html = ({ html, as, style }) => {
  const Tag = as || 'span';
  return <Tag style={style} dangerouslySetInnerHTML={{ __html: html }} />;
};

// Shift MM:SS by +seconds (open ended times such as "34:00+" never move)
const addSec = (mmss, extra) => {
  if (!extra || mmss.includes('+')) return mmss;
  const [m, s] = mmss.split(':').map(n => parseInt(n, 10));
  const total = m * 60 + s + extra;
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
};

const card = { background: C.card, border: `1px solid ${C.border}`, borderRadius: '10px', boxSizing: 'border-box' };
const cardTitle = { margin: 0, fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', color: C.textH, paddingBottom: '8px', borderBottom: `1px solid ${C.border}` };
const inner = { background: C.bg, border: `1px solid ${C.border}`, borderRadius: '8px' };
const mono = 'ui-monospace, Consolas, monospace';

const PRINT_CSS = `
@media print {
  nav, .no-print { display: none !important; }
  html, body, #root { background: #fff !important; }
  .print-avoid { break-inside: avoid; page-break-inside: avoid; }
  @page { size: A4 landscape; margin: 8mm; }
}`;

const TimingsPanel = () => {
  const narrow = useNarrow();
  const wide = useMinWidth(1024);
  const [tier, setTier] = useState('meta');
  const [chickens, setChickens] = useState(false);
  const [role, setRole] = useState('all');
  const [eloRef, setEloRef] = useState(String(minimapHandicap.handicap.refDefault));
  const [eloAlly, setEloAlly] = useState(String(minimapHandicap.handicap.allyDefault));

  const extra = chickens ? controls.chickensSeconds : 0;
  const t = ruler.times[tier];
  const tFeudal = addSec(t.feudal, extra), tCastle = addSec(t.castle, extra), tImp = t.imp;
  const rulerText = { dark: `00:00 → ${tFeudal}`, feudal: `${tFeudal} → ${tCastle}`, castle: `${tCastle} → ${tImp}`, imp: `${tImp}+` };
  const showFlanco = role !== 'pocket', showPocket = role !== 'flanco';

  // Handicap, same rule as the original panel: +5% per ~110 ELO of gap, capped at 200%
  const h = minimapHandicap.handicap;
  const ref = parseInt(eloRef || '1500', 10) || 0;
  const ally = parseInt(eloAlly || '1000', 10) || 0;
  const diff = Math.max(0, ref - ally);
  const hc = Math.min(h.maxPct, 100 + Math.round(diff / h.eloPerStep) * h.stepPct);
  const hcNote = diff < h.equalBelow ? h.equalText : h.gapText(diff, hc);

  const ctrlBox = { display: 'inline-flex', alignItems: 'center', border: `1px solid ${C.border}`, borderRadius: '8px', background: C.bg, fontSize: '13px' };
  const segBtn = (on) => ({ padding: '7px 12px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', fontWeight: on ? 800 : 600, background: on ? C.gold : 'transparent', color: on ? '#161920' : C.textDim });
  const numInput = { width: '74px', padding: '5px 8px', borderRadius: '6px', border: `1px solid ${C.border}`, background: C.bg, color: C.textH, fontFamily: mono, fontSize: '14px' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'left' }}>
      <style>{PRINT_CSS}</style>

      {/* Header and controls */}
      <header style={{ ...card, padding: '16px 18px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '12px' }}>
        <div>
          <Html html={header.kicker} as="div" style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', color: C.gold }} />
          <Html html={header.title} as="div" style={{ fontSize: narrow ? '20px' : '24px', fontWeight: 800, color: C.textH, marginTop: '2px' }} />
          <Html html={header.subtitle} as="div" style={{ fontSize: '13px', color: C.textDim, marginTop: '2px' }} />
        </div>
        <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
          <div style={{ ...ctrlBox, padding: '2px' }}>
            {['meta', 'base'].map(k => (
              <button key={k} type="button" onClick={() => setTier(k)} style={segBtn(tier === k)} dangerouslySetInnerHTML={{ __html: controls.tiers[k] }} />
            ))}
          </div>
          <label style={{ ...ctrlBox, gap: '6px', padding: '6px 10px', color: C.text, cursor: 'pointer', userSelect: 'none' }}>
            <input type="checkbox" checked={chickens} onChange={e => setChickens(e.target.checked)} style={{ accentColor: C.gold, margin: 0 }} />
            <span>{controls.chickens}</span>
          </label>
          <select value={role} onChange={e => setRole(e.target.value)} style={{ ...ctrlBox, padding: '7px 10px', color: C.text, fontWeight: 600 }}>
            {controls.roles.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
          </select>
          <button type="button" onClick={() => window.print()} style={{ ...ctrlBox, padding: '7px 12px', color: C.text, fontWeight: 700, cursor: 'pointer', background: '#2a2d36' }}>{controls.print}</button>
        </div>
      </header>

      {/* Proportional age bar */}
      <section className="print-avoid" style={{ ...card, padding: '14px 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', fontSize: '12px', marginBottom: '10px' }}>
          <span style={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', color: C.textDim }}>{ruler.title}</span>
          {!narrow && <span style={{ color: C.textMute }}>{ruler.hint}</span>}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: ruler.ages.map(a => `${a.cols}fr`).join(' '), border: `1px solid ${C.border}`, borderRadius: '8px', overflow: 'hidden' }}>
          {ruler.ages.map((a, i) => (
            <div key={a.age} style={{ background: C.bg, borderRight: i < ruler.ages.length - 1 ? `1px solid ${C.border}` : 'none', borderTop: `3px solid ${AGE_COLOR[a.age]}`, padding: '8px 4px', textAlign: 'center' }}>
              <div style={{ fontSize: narrow ? '10px' : '12px', fontWeight: 800, color: AGE_COLOR[a.age] }}>{a.label}</div>
              <div style={{ fontFamily: mono, fontSize: narrow ? '11px' : '15px', fontWeight: 700, color: C.textH, marginTop: '2px' }}>{rulerText[a.age]}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Master clock: the 10 anchor minutes */}
      <section className="print-avoid" style={{ ...card, overflow: 'hidden' }}>
        <div style={{ padding: '12px 16px', borderBottom: `1px solid ${C.border}`, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <h3 style={{ ...cardTitle, border: 'none', padding: 0 }}>{clock.title}</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '12px', color: C.textDim }}>
            {clock.legend.map(l => (
              <span key={l.age} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: AGE_COLOR[l.age] }} />{l.label}
              </span>
            ))}
          </div>
        </div>
        {narrow ? (
          <div>
            {rows[tier].map(r => {
              const col = AGE_COLOR[r.age];
              const line = (head, html) => (
                <div style={{ fontSize: '13px', color: C.textDim, lineHeight: 1.45, marginTop: '4px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 800, color: C.textMute, textTransform: 'uppercase' }}>{head}</span>{' '}<Html html={html} />
                </div>
              );
              return (
                <div key={r.time} style={{ borderTop: `1px solid ${C.border}`, borderLeft: `4px solid ${col}`, padding: '10px 12px' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                    <span style={{ fontFamily: mono, fontSize: '26px', fontWeight: 900, color: col, fontVariantNumeric: 'tabular-nums' }}>{r.shift ? addSec(r.time, extra) : r.time}</span>
                    <span style={{ fontWeight: 800, color: C.textH, fontSize: '14px' }}>{r.label}</span>
                  </div>
                  {showFlanco && line(clock.columns.flanco, r.flanco)}
                  {showPocket && line(clock.columns.pocket, r.pocket)}
                  {line(clock.columns.team, r.team)}
                </div>
              );
            })}
          </div>
        ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: narrow ? '13px' : '14px' }}>
            <thead>
              <tr style={{ background: C.bg, color: C.textMute, fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.6px' }}>
                <th style={{ ...th, width: '120px', textAlign: 'center' }}>{clock.columns.time}</th>
                <th style={{ ...th, width: '150px' }}>{clock.columns.label}</th>
                {showFlanco && <th style={th}>{clock.columns.flanco}</th>}
                {showPocket && <th style={th}>{clock.columns.pocket}</th>}
                <th style={th}>{clock.columns.team}</th>
              </tr>
            </thead>
            <tbody>
              {rows[tier].map(r => {
                const col = AGE_COLOR[r.age];
                return (
                  <tr key={r.time} style={{ borderTop: `1px solid ${C.border}` }}>
                    <td style={{ ...td, textAlign: 'center', whiteSpace: 'nowrap', borderLeft: `4px solid ${col}`, background: `${col}12` }}>
                      <span style={{ fontFamily: mono, fontSize: narrow ? '22px' : '30px', fontWeight: 900, color: col, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.5px' }}>
                        {r.shift ? addSec(r.time, extra) : r.time}
                      </span>
                    </td>
                    <td style={{ ...td, whiteSpace: 'nowrap' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontWeight: 800, color: C.textH, fontSize: '13px' }}>
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: col }} />{r.label}
                      </span>
                    </td>
                    {showFlanco && <Html as="td" html={r.flanco} style={tdText} />}
                    {showPocket && <Html as="td" html={r.pocket} style={tdText} />}
                    <Html as="td" html={r.team} style={tdText} />
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        )}
      </section>

      {/* Cards: traffic light, real seconds, minimap and handicap */}
      <div className="print-avoid" style={{ display: 'grid', gridTemplateColumns: wide ? '5fr 4fr 3fr' : '1fr', gap: '16px' }}>
        <section style={{ ...card, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Html as="h3" html={trafficLight.title} style={cardTitle} />
          {trafficLight.items.map(it => (
            <div key={it.tag} style={{ ...inner, padding: '9px 10px', display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '13px' }}>
              <span style={{ fontFamily: mono, fontWeight: 900, fontSize: '15px', color: TONE[it.tone], flexShrink: 0, minWidth: '40px' }}>{it.tag}</span>
              <div>
                <Html as="div" html={it.head} style={{ fontWeight: 800, color: C.textH }} />
                <Html as="div" html={it.body} style={{ color: C.textDim, marginTop: '2px' }} />
              </div>
            </div>
          ))}
        </section>

        <section style={{ ...card, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Html as="h3" html={realSeconds.title} style={cardTitle} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {realSeconds.distances.map(d => (
              <div key={d.label} style={{ ...inner, padding: '8px 6px', textAlign: 'center' }}>
                <div style={{ fontFamily: mono, fontSize: '20px', fontWeight: 900, color: C.gold }}>{d.value}</div>
                <div style={{ fontSize: '12px', fontWeight: 800, color: C.textH }}>{d.label}</div>
                <div style={{ fontSize: '12px', color: C.textMute }}>{d.note}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', color: C.textMute, paddingTop: '4px' }}>{realSeconds.wallsTitle}</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {realSeconds.walls.map(w => (
              <div key={w.label} style={{ ...inner, padding: '8px 6px', textAlign: 'center' }}>
                <div style={{ fontFamily: mono, fontSize: '17px', fontWeight: 900, color: TONE[w.tone] }}>{w.value}</div>
                <div style={{ fontSize: '12px', color: C.text }}>{w.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section style={{ ...card, padding: '14px 16px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '10px' }}>
          <div>
            <Html as="h3" html={minimapHandicap.title} style={cardTitle} />
            <MinimapClock hours={minimapHandicap.hours} />
          </div>
          <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: '10px', fontSize: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '6px' }}>
              <input type="number" step="25" value={eloRef} title={h.refTitle} aria-label={h.refTitle} onChange={e => setEloRef(e.target.value)} style={numInput} />
              <span style={{ color: C.textMute }}>vs</span>
              <input type="number" step="25" value={eloAlly} title={h.allyTitle} aria-label={h.allyTitle} onChange={e => setEloAlly(e.target.value)} style={numInput} />
              <span style={{ fontFamily: mono, fontWeight: 900, fontSize: '20px', color: C.gold }}>{hc}%</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: C.textMute, fontSize: '11px', marginTop: '3px', paddingRight: '52px' }}>
              <span>{h.refTitle}</span><span>{h.allyTitle}</span>
            </div>
            <div style={{ color: C.textDim, marginTop: '6px' }} title={h.note}>{hcNote}</div>
          </div>
        </section>
      </div>

      {/* Two lanes / L micro */}
      <section className="print-avoid" style={{ ...card, padding: '14px 16px', display: 'flex', flexDirection: wide ? 'row' : 'column', gap: '16px', alignItems: wide ? 'center' : 'stretch' }}>
        <div style={{ flex: wide ? '0 0 300px' : 'none' }}>
          <LMicroSvg central={lMicro.centralLane} outer={lMicro.outerLane} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', borderBottom: `1px solid ${C.border}`, paddingBottom: '8px' }}>
            <Html as="h3" html={lMicro.title} style={{ ...cardTitle, border: 'none', padding: 0 }} />
            <span style={{ fontSize: '11px', color: C.textMute }}>{lMicro.source}</span>
          </div>
          <ol style={{ margin: '10px 0 0', paddingLeft: '20px', fontSize: '13px', color: C.textDim, display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li><strong style={{ color: C.textH }}>{lMicro.centralLane}:</strong> <Html html={lMicro.rules[0]} /></li>
            <li><strong style={{ color: C.textH }}>{lMicro.outerLane}:</strong> <Html html={lMicro.rules[1]} /></li>
          </ol>
        </div>
      </section>
    </div>
  );
};

const th = { padding: '10px 12px', fontWeight: 800, textAlign: 'left' };
const td = { padding: '10px 12px', verticalAlign: 'middle' };
const tdText = { ...td, color: C.textDim, lineHeight: 1.45 };

// Minimap rhombus read as a clock, with team 1 (1-3-5) bottom left and team 2 (2-4-6) top right
const MinimapClock = ({ hours }) => (
  <svg viewBox="0 0 220 115" style={{ width: '100%', maxWidth: '210px', display: 'block', margin: '8px auto 0' }} role="img" aria-label="Minimap clock">
    <polygon points="110,14 198,58 110,102 22,58" fill="none" stroke={C.borderLt} strokeWidth="2" />
    <text x="110" y="10" textAnchor="middle" fill={C.gold} fontSize="12" fontWeight="bold">{hours[0]}</text>
    <text x="214" y="62" textAnchor="end" fill={C.gold} fontSize="12" fontWeight="bold">{hours[1]}</text>
    <text x="110" y="114" textAnchor="middle" fill={C.gold} fontSize="12" fontWeight="bold">{hours[2]}</text>
    <text x="6" y="62" textAnchor="start" fill={C.gold} fontSize="12" fontWeight="bold">{hours[3]}</text>
    <circle cx="56" cy="68" r="5.5" fill="#3b82f6" />
    <circle cx="84" cy="82" r="5.5" fill="#22c55e" />
    <circle cx="112" cy="94" r="5.5" fill="#06b6d4" />
    <circle cx="108" cy="26" r="5" fill="#ef4444" />
    <circle cx="136" cy="40" r="5" fill="#eab308" />
    <circle cx="164" cy="54" r="5" fill="#ec4899" />
  </svg>
);

// Two lanes: the arbalest line stays fixed in the centre, the cavaliers open on the outside forming an L
const LMicroSvg = ({ central, outer }) => {
  const arb = '#66b2ff', cav = C.gold, enemy = '#ef4444';
  const dots = (x0, y0, cols, rowsN, gap, color, r = 3) => {
    const out = [];
    for (let i = 0; i < cols; i++) for (let j = 0; j < rowsN; j++) out.push(<circle key={`${x0}-${i}-${j}`} cx={x0 + i * gap} cy={y0 + j * gap} r={r} fill={color} />);
    return out;
  };
  return (
    <svg viewBox="0 0 300 170" style={{ width: '100%', maxWidth: '300px', display: 'block', margin: '0 auto' }} role="img" aria-label="Two lanes micro">
      <defs>
        <marker id="lm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={cav} />
        </marker>
      </defs>
      {/* enemy front */}
      <rect x="20" y="8" width="200" height="22" rx="4" fill={`${enemy}22`} stroke={enemy} strokeDasharray="4 3" />
      {dots(32, 19, 15, 1, 13, enemy)}
      {/* central lane: arbalests in Stand Ground + bombard cannons behind */}
      <rect x="20" y="88" width="200" height="40" rx="4" fill={`${arb}14`} stroke={arb} />
      {dots(32, 98, 15, 3, 13, arb)}
      {[80, 120, 160].map(x => <rect key={x} x={x - 5} y="138" width="10" height="10" rx="2" fill="#94a3b8" />)}
      <text x="120" y="164" textAnchor="middle" fill={C.textDim} fontSize="10" fontWeight="bold">{central}</text>
      {/* outer lane: cavaliers on the side, forming the L */}
      <rect x="236" y="46" width="44" height="82" rx="4" fill={`${cav}14`} stroke={cav} />
      {dots(246, 56, 3, 6, 12, cav)}
      <path d="M258 42 C 258 30, 245 34, 228 34" fill="none" stroke={cav} strokeWidth="2" markerEnd="url(#lm-arrow)" />
      <text x="258" y="142" textAnchor="middle" fill={C.textDim} fontSize="10" fontWeight="bold">{outer.split(' (')[0]}</text>
      <text x="258" y="154" textAnchor="middle" fill={C.textMute} fontSize="9">({outer.split(' (')[1]}</text>
    </svg>
  );
};

export default TimingsPanel;
