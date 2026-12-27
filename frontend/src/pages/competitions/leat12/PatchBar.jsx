import { setSince, useLeat12Data } from './data';

// Patch cut shared by every prep tab: count pro games only from a given patch on
const fmt = (d) => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function PatchBar() {
  const { raw, since } = useLeat12Data();
  if (!raw?.patches) return null;
  const games = raw.maps.reduce((a, m) => a + m.games.filter((g) => !since || g.date >= since).length, 0);
  return (
    <div className="patchbar">
      <label>Pro games
        <select value={since} onChange={(e) => setSince(e.target.value)}>
          <option value="">All (2025-26 window)</option>
          {raw.patches.map((p) => <option key={p.id} value={p.date}>Since update {p.id} ({fmt(p.date)})</option>)}
        </select>
      </label>
      <span className="dim">{games} pro games on the 7 maps{since ? '. Ladder numbers are not cut by patch.' : '.'}</span>
    </div>
  );
}

export function PatchNotes({ list, compact }) {
  if (!list.length) return null;
  return (
    <div className={'patchnotes' + (compact ? ' compact' : '')}>
      {list.map((p) => (
        <div key={p.id}>
          <a href={p.url} target="_blank" rel="noreferrer">Update {p.id}, {fmt(p.date)}</a>
          <ul>{p.lines.map((l, i) => <li key={i}>{l}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}
