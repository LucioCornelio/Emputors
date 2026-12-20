import { mirrored } from '../../content/showmatches';

// Small shared pieces of the show match pages

// Portrait in its frame (the frame keeps the fade mask); the image is mirrored when it would look outwards.
// side: 0 = left, 1 = right
export function Portrait({ className, player, kind = 'win', side }) {
  return (
    <div className={className}>
      <i className="pimg" style={{ backgroundImage: `url(${player[kind]})`, transform: mirrored(player, side) ? 'scaleX(-1)' : undefined }} />
    </div>
  );
}

export function Countdown({ to, now }) {
  const left = Math.max(0, new Date(to).getTime() - now);
  const parts = [
    [Math.floor(left / 86400000), 'DAYS'],
    [Math.floor((left % 86400000) / 3600000), 'HOURS'],
    [Math.floor((left % 3600000) / 60000), 'MIN'],
    [Math.floor((left % 60000) / 1000), 'SEC'],
  ];
  return (
    <div className="cd">
      {parts.map(([v, k]) => <div key={k}><b>{String(v).padStart(2, '0')}</b><small>{k}</small></div>)}
    </div>
  );
}

export function Crown() {
  return (
    <svg width="64" height="44" viewBox="0 0 64 44" aria-hidden="true">
      <path d="M4 40 L8 10 L20 24 L32 4 L44 24 L56 10 L60 40 Z" fill="#d4a94a" stroke="#ffd700" strokeWidth="2" />
      <circle cx="32" cy="4" r="3.5" fill="#ffd700" /><circle cx="8" cy="10" r="3" fill="#ffd700" /><circle cx="56" cy="10" r="3" fill="#ffd700" />
    </svg>
  );
}

