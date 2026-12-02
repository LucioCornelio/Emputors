import { Fragment } from 'react';
import { C } from './theme';

// Light renderers for the two non text blocks of the manual, so the bundle does not carry KaTeX or Mermaid.

// ---- Formula: the LaTeX subset used by the guides (\text, \times, \approx, \frac, \left( \right), ^, _) ----
const SYMBOLS = { times: '×', approx: '≈', cdot: '·', le: '≤', ge: '≥', pm: '±', div: '÷', rightarrow: '→' };

const parseLatex = (src) => {
  let i = 0;
  const group = () => { // reads {...} or a single char
    if (src[i] === '{') {
      let depth = 0, start = i + 1;
      for (; i < src.length; i++) {
        if (src[i] === '{') depth++;
        else if (src[i] === '}' && --depth === 0) break;
      }
      const inner = src.slice(start, i);
      i++;
      return inner;
    }
    return src[i++] || '';
  };
  const nodes = [];
  let text = '';
  const flush = () => { if (text) { nodes.push(text); text = ''; } };
  while (i < src.length) {
    const ch = src[i];
    if (ch === '\\') {
      const m = /^\\([a-zA-Z]+)/.exec(src.slice(i));
      if (!m) { text += src[i + 1] || ''; i += 2; continue; }
      i += m[0].length;
      const cmd = m[1];
      if (cmd === 'text' || cmd === 'mathrm') { flush(); nodes.push({ t: 'text', v: group() }); }
      else if (cmd === 'frac') { flush(); const a = group(); const b = group(); nodes.push({ t: 'frac', a: parseLatex(a), b: parseLatex(b) }); }
      else if (cmd === 'left' || cmd === 'right') { text += src[i] === '.' ? '' : src[i]; i++; }
      else if (SYMBOLS[cmd]) text += ` ${SYMBOLS[cmd]} `;
      else text += cmd;
    } else if (ch === '^' || ch === '_') {
      i++; flush(); nodes.push({ t: ch === '^' ? 'sup' : 'sub', v: parseLatex(group()) });
    } else if (ch === '{' || ch === '}') { i++; }
    else { text += ch; i++; }
  }
  flush();
  return nodes;
};

const renderLatex = (nodes) => nodes.map((n, k) => {
  if (typeof n === 'string') return <span key={k} style={{ fontStyle: 'italic' }}>{n}</span>;
  if (n.t === 'text') return <span key={k}>{n.v}</span>;
  if (n.t === 'sup') return <sup key={k}>{renderLatex(n.v)}</sup>;
  if (n.t === 'sub') return <sub key={k}>{renderLatex(n.v)}</sub>;
  return (
    <span key={k} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', margin: '0 4px', fontSize: '0.92em' }}>
      <span style={{ padding: '0 4px 2px' }}>{renderLatex(n.a)}</span>
      <span style={{ borderTop: `1px solid ${C.text}`, padding: '2px 4px 0', alignSelf: 'stretch', textAlign: 'center' }}>{renderLatex(n.b)}</span>
    </span>
  );
});

export const Formula = ({ latex }) => (
  <span style={{ display: 'block', margin: '10px 0', padding: '12px 16px', background: '#12141a', border: `1px solid ${C.border}`, borderLeft: `3px solid ${C.gold}`, borderRadius: '6px', textAlign: 'center', color: C.textH, fontFamily: "Cambria, 'Times New Roman', serif", fontSize: '17px', overflowX: 'auto' }}>
    {renderLatex(parseLatex(latex))}
  </span>
);

// ---- Flowchart: the Mermaid "flowchart LR / TD" subset (nodes A["x"], B{"x"}, edges -->, |"label"|) ----
const NODE = String.raw`([A-Za-z0-9_]+)\s*(?:\[\s*"([^"]*)"\s*\]|\{\s*"([^"]*)"\s*\}|\(\s*"([^"]*)"\s*\))?`;
const EDGE_RE = new RegExp(String.raw`^\s*${NODE}\s*-->\s*(?:\|\s*"?([^|"]*)"?\s*\|\s*)?${NODE}\s*;?\s*$`);
const NODE_RE = new RegExp(String.raw`^\s*${NODE}\s*;?\s*$`);

const parseFlowchart = (code) => {
  const lines = code.split('\n').map(l => l.trim()).filter(Boolean);
  const head = /^(?:flowchart|graph)\s+(LR|RL|TD|TB|BT)/i.exec(lines[0] || '');
  if (!head) return null;
  const dir = head[1].toUpperCase();
  const nodes = new Map(), edges = [];
  const add = (id, rect, diamond, round) => {
    const n = nodes.get(id) || { id, label: id, shape: 'rect' };
    const label = rect ?? diamond ?? round;
    if (label != null) { n.label = label; n.shape = diamond != null ? 'decision' : 'rect'; }
    nodes.set(id, n);
    return n;
  };
  for (const line of lines.slice(1)) {
    let m = EDGE_RE.exec(line);
    if (m) {
      add(m[1], m[2], m[3], m[4]);
      add(m[6], m[7], m[8], m[9]);
      edges.push({ from: m[1], to: m[6], label: m[5] ? m[5].trim() : null });
      continue;
    }
    m = NODE_RE.exec(line);
    if (m) add(m[1], m[2], m[3], m[4]);
    else return null; // unsupported syntax: caller shows the source
  }
  // level = longest path from a root
  const level = new Map([...nodes.keys()].map(k => [k, 0]));
  for (let pass = 0; pass < nodes.size; pass++) {
    edges.forEach(e => { if (level.get(e.to) < level.get(e.from) + 1) level.set(e.to, level.get(e.from) + 1); });
  }
  const rows = [];
  nodes.forEach(n => { const l = level.get(n.id); (rows[l] = rows[l] || []).push(n); });
  const incoming = (id) => edges.find(e => e.to === id && e.label)?.label || null;
  return { dir, rows: rows.filter(Boolean), incoming };
};

const Lines = ({ text }) => text.split(/<br\s*\/?>/i).map((t, i, a) => <Fragment key={i}>{t}{i < a.length - 1 && <br />}</Fragment>);

const FlowNode = ({ node, compact }) => {
  const decision = node.shape === 'decision';
  const [first, ...rest] = node.label.split(/<br\s*\/?>/i);
  return (
    <div style={{
      background: decision ? 'rgba(255,215,0,0.08)' : C.cardAlt,
      border: `1px solid ${decision ? C.gold : '#3a3e4a'}`,
      borderRadius: decision ? '18px' : '8px',
      padding: compact ? '8px 10px' : '10px 14px',
      color: C.textH, fontSize: '13px', lineHeight: 1.4, textAlign: rest.length ? 'left' : 'center',
      fontWeight: decision ? 700 : 500, boxSizing: 'border-box', width: '100%',
    }}>
      <div style={{ fontWeight: rest.length ? 800 : undefined, color: rest.length ? C.gold : undefined, textAlign: rest.length ? 'left' : 'center' }}>{first}</div>
      {rest.length > 0 && <div style={{ marginTop: '4px', color: C.text, fontWeight: 400 }}><Lines text={rest.join('<br/>')} /></div>}
    </div>
  );
};

const Arrow = ({ down }) => (
  <div aria-hidden="true" style={{ color: C.gold, fontSize: '18px', lineHeight: 1, textAlign: 'center', padding: down ? '6px 0' : '0 4px', alignSelf: 'center' }}>{down ? '↓' : '→'}</div>
);

export const Flowchart = ({ code, narrow }) => {
  const g = parseFlowchart(code);
  if (!g) return <pre style={{ whiteSpace: 'pre-wrap', fontSize: '12px', color: C.textDim }}>{code}</pre>;
  const chain = g.rows.every(r => r.length === 1);
  const horizontal = (g.dir === 'LR' || g.dir === 'RL') && chain && !narrow;
  const box = { margin: '14px 0', padding: '14px', background: '#12141a', border: `1px solid ${C.border}`, borderRadius: '10px' };

  if (horizontal) {
    const items = g.rows.map(r => r[0]);
    return (
      <div style={{ ...box, display: 'flex', flexWrap: 'wrap', alignItems: 'stretch', rowGap: '10px' }}>
        {items.map((n, i) => (
          <Fragment key={n.id}>
            <div style={{ flex: '1 1 120px', maxWidth: '170px', display: 'flex', alignItems: 'stretch' }}>
              <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}><FlowNode node={n} compact /></div>
            </div>
            {i < items.length - 1 && <Arrow />}
          </Fragment>
        ))}
      </div>
    );
  }
  return (
    <div style={box}>
      {g.rows.map((row, i) => (
        <Fragment key={i}>
          {i > 0 && <Arrow down />}
          <div style={{ display: 'grid', gridTemplateColumns: narrow ? '1fr' : `repeat(${row.length}, minmax(0, 1fr))`, gap: '10px', maxWidth: row.length === 1 ? '460px' : undefined, margin: '0 auto' }}>
            {row.map(n => (
              <div key={n.id} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {g.incoming(n.id) && (
                  <div style={{ fontSize: '12px', color: C.gold, fontWeight: 700, background: 'rgba(255,215,0,0.06)', border: '1px dashed rgba(255,215,0,0.35)', borderRadius: '6px', padding: '5px 8px' }}>
                    <Lines text={g.incoming(n.id)} />
                  </div>
                )}
                <FlowNode node={n} />
              </div>
            ))}
          </div>
        </Fragment>
      ))}
    </div>
  );
};
