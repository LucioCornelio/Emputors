import { Link } from 'react-router-dom';

// A player of a tournament team: opens their card in the Clan Roster. "now" = current nick when they played under another one.
export default function PlayerLink({ p }) {
  return (
    <Link className="plk" to={`/clan/roster#${p.roster}`} title="Open in the Clan Roster">
      <b>{p.name}</b>
      {p.now && <small>now {p.now}</small>}
    </Link>
  );
}
