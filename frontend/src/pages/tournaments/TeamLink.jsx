import { Link } from 'react-router-dom';

// Team name (and optionally its crest) that opens the Teams tab of the tournament and highlights that team.
const teamUrl = (t, id) => `/tournaments/${t.id}?tab=teams#${id}`;

export default function TeamLink({ t, id, children, className = '' }) {
  return <Link className={'tlk ' + className} to={teamUrl(t, id)} title="Open the team">{children}</Link>;
}
