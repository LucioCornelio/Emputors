import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';
import { getTournament } from '../../content/tournaments';
import { MOP_ID, buildMop } from '../../content/masterOfPuppets';

// Tournament by URL id: historical ones from content/tournaments.js, Master of Puppets live from Supabase.
// Returns { t, loading, reload, rows, role, nick } (rows, role and nick only for the live tournament).
export default function useTournament(id) {
  const live = id === MOP_ID;
  const [state, setState] = useState({ teams: null, rows: null });
  const [who, setWho] = useState({ role: null, nick: '' });

  // Both tables in one read; the state is set only when the answer arrives
  const load = useCallback(async () => {
    const [tm, mr] = await Promise.all([
      supabase.from('leat11_team_members').select('team, discord_username, display_name, slot'),
      supabase.from('match_results').select('*'),
    ]);
    if (tm.error) console.error('Error fetching teams:', tm.error);
    if (mr.error) console.error('Error fetching matches:', mr.error);
    return { teams: tm.data || [], rows: mr.data || [] };
  }, []);
  const reload = useCallback(() => load().then(setState), [load]);

  useEffect(() => {
    if (!live) return undefined;
    let on = true;
    load().then((d) => { if (on) setState(d); });
    return () => { on = false; };
  }, [live, load]);

  // Role of the logged-in user (clan_roles, matched to the Discord nick): the Log match tab is for admins and members
  useEffect(() => {
    if (!live) return;
    supabase.auth.getSession().then(async ({ data: { session } }) => {
      if (!session?.user) return;
      const raw = session.user.user_metadata.preferred_username || session.user.user_metadata.name || '';
      const nick = raw.split('#')[0].toLowerCase();
      const { data } = await supabase.from('clan_roles').select('role').ilike('discord_username', nick).single();
      setWho({ role: data?.role || null, nick });
    });
  }, [live]);

  if (!live) return { t: getTournament(id), loading: false };
  if (!state.teams) return { t: null, loading: true, reload };
  return { t: buildMop(state.teams, state.rows), loading: false, reload, rows: state.rows, role: who.role, nick: who.nick };
}
