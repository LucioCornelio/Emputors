import { Link } from 'react-router-dom';

// A player of a tournament team: opens their profile (/clan/roster/<id>). "now" = current nick when they played under another one.
export default function PlayerLink({ p }) {
  // Player without a profile in the Clan Roster: name only
  if (!p.roster) return <span className="plk"><b>{p.name}</b>{p.now && <small>now {p.now}</small>}</span>;
  return (
    <Link className="plk" to={`/clan/roster/${p.roster}`} title="Open the player profile">
      <b>{p.name}</b>
      {p.now && <small>now {p.now}</small>}
    </Link>
  );
}
