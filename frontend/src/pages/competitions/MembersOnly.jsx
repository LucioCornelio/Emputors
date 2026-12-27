import { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';

// Shows its children only to clan members (admin or member in clan_roles, via Discord login)
export default function MembersOnly({ children }) {
  const [access, setAccess] = useState(null); // null | 'anon' | 'member' | 'other'
  useEffect(() => {
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session?.user) { setAccess('anon'); return; }
      const { data: role } = await supabase.rpc('current_clan_role');
      setAccess(role === 'admin' || role === 'member' ? 'member' : 'other');
    })();
  }, []);
  if (access === null) return <p className="note">Checking access.</p>;
  if (access === 'member') return children;
  return (
    <div className="dcard" style={{ maxWidth: 460, margin: '30px auto', textAlign: 'center' }}>
      <h3>Clan members only</h3>
      {access === 'anon' ? (
        <>
          <p>Log in with Discord to open the preparation tools.</p>
          <p><button className="cbtn" onClick={() => supabase.auth.signInWithOAuth({ provider: 'discord', options: { redirectTo: window.location.href } })}>Login with Discord</button></p>
        </>
      ) : <p>Your Discord account is not registered as an Emputors member.</p>}
    </div>
  );
}
