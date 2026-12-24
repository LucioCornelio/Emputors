import { Link, useNavigate } from 'react-router-dom';

// Team name (and optionally its crest) that opens the Teams tab of the tournament and highlights that team.
const teamUrl = (t, id) => `/tournaments/${t.id}?tab=teams#${id}`;

export default function TeamLink({ t, id, children, inLink = false, className = '' }) {
  const navigate = useNavigate();
  const to = teamUrl(t, id);
  const cls = 'tlk ' + className;
  // Inside a match box (already a link) a nested <a> is not valid: use a span that navigates on click
  if (inLink) {
    const go = (e) => { e.preventDefault(); e.stopPropagation(); navigate(to); };
    return (
      <span className={cls} role="link" tabIndex={0} title="Open the team"
        onClick={go} onKeyDown={(e) => { if (e.key === 'Enter') go(e); }}>{children}</span>
    );
  }
  return <Link className={cls} to={to} title="Open the team">{children}</Link>;
}
