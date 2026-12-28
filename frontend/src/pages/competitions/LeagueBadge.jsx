// Small shield that says which edition of the league a page belongs to (LEAT 11, LEAT 12...)
export default function LeagueBadge({ edition, title }) {
  return (
    <span title={title || `LEAT ${edition}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, flexShrink: 0, marginRight: 10 }}>
      <svg width="34" height="40" viewBox="0 0 34 40" aria-hidden="true">
        <path d="M17 1 L32 6 V19 C32 29 25 35 17 39 C9 35 2 29 2 19 V6 Z" fill="#1e212b" stroke="#d4a94a" strokeWidth="1.6" />
        <text x="17" y="14" textAnchor="middle" fill="#d4a94a" fontSize="7" fontWeight="700" letterSpacing="0.8" fontFamily="Segoe UI, Arial, sans-serif">LEAT</text>
        <text x="17" y="30" textAnchor="middle" fill="#ffd700" fontSize="15" fontWeight="700" fontFamily="Cinzel, serif">{edition}</text>
      </svg>
    </span>
  );
}
