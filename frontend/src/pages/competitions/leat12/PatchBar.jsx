import { setSince, useLeat12Data, useOverrides } from './data';

// Patch cut shared by every prep tab: count pro games only from a given patch on
const fmt = (d) => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function PatchBar() {
  const { raw, since } = useLeat12Data();
  const local = useOverrides();
  const nOv = Object.keys(local).length;
  if (!raw?.patches) return null;
  const cut = since && since !== 'raw';
  const games = raw.maps.reduce((a, m) => a + m.games.filter((g) => !cut || g.date >= since).length, 0);
  return (
    <div className="patchbar">
      <label>Pro games
        <select value={since} onChange={(e) => setSince(e.target.value)}>
          <option value="">All, older games weigh less after patches that changed the civ</option>
          <option value="raw">All, every game counts the same</option>
          {raw.patches.map((p) => <option key={p.id} value={p.date}>Since update {p.id} ({fmt(p.date)})</option>)}
        </select>
      </label>
      <span className="dim">{games} pro games on the 7 maps.{!since ? ' Older games count less after each patch that changed their civ, more so where the civ\'s results on that map changed.' : ''} Ladder numbers are not affected.</span>
      {nOv > 0 && <span className="dim">{nOv} manual correction{nOv > 1 ? 's' : ''} saved in this browser. <button className="linkbtn" onClick={() => navigator.clipboard.writeText(JSON.stringify(local, null, 1))}>Copy them</button></span>}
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
