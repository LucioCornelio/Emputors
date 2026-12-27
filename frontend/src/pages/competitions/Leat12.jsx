import { useEffect, useState } from 'react';
import { supabase } from '../../supabaseClient';
import { useCinzel } from '../showmatches/common';
import '../showmatches/showmatches.css';
import './competitions.css';
import MembersOnly from './MembersOnly';
import MapPrep from './leat12/MapPrep';
import CivPool from './leat12/CivPool';
import CivAnalyzer from './leat12/CivAnalyzer';
import MapPlan from './leat12/MapPlan';

// LEAT 12: Liga Española de AoE2, season 12 (external 1v1 league). Facts from the official Handbook T12.
const MAPS = [
  ['Dzong', 'dzong'], ['Crownwood', 'crownwood'], ['Monocle', 'monocle'], ['Bedouins', 'bedouins'],
  ['Vale da Selva', 'vale-da-selva'], ['Fernando de Noronha', 'fernando-de-noronha'], ['Coastarena', 'coastarena'],
];

const DATES = [
  ['Registration', '18 Dec 2026 to 17 Jan 2027, 23:59 (Spain)'],
  ['Start', 'Wednesday 20 Jan 2027'],
  ['Group stage', '7 matchdays, until 9 Mar 2027'],
  ['Playoffs', 'Promotion and relegation, Bo5, until 23 Mar 2027'],
  ['Matchdays', 'A new one starts every Wednesday and lasts 14 days'],
];

const DRAFTS = [
  {
    title: 'Group stage map draft (PA3)', link: 'https://aoe2cm.net/preset/AESnL',
    steps: ['Home map P1', 'Home map P2', 'Home map P2', 'Home map P1', 'Ban P2', 'Ban P1', 'The map left is the neutral map', 'Snipe P1', 'Snipe P2'],
    order: 'Game 1 on the neutral map, then the loser of game 1 picks, then the remaining map.',
  },
  {
    title: 'Group stage civ draft (PA3)', link: 'https://aoe2cm.net/preset/PbzKO',
    steps: ['Ban P1', 'Ban P2', 'Hidden pick P1 and P2', 'Reveal hidden picks', 'Picks P1, P2, P2, P1, P1, P2, P2, P1', 'One simultaneous snipe each'],
    order: 'Each player ends with 4 civs for the 3 games.',
  },
  {
    title: 'Playoff drafts (Bo5)', link: 'https://aoe2cm.net/preset/SHVpp', link2: 'https://aoe2cm.net/preset/eYwhC',
    steps: ['Home map P1', 'Home map P2', 'Home map P2', 'Home map P1', 'Ban P2', 'Ban P1', 'Neutral map from the rest'],
    order: 'Neutral map first, then the loser of each game picks a drafted map not yet played, and the last home map closes the series.',
  },
];

const RULES = [
  ['Format', '9 divisions (Paladin to Spearman), groups of 8, round robin, Play All 3: every map won is 1 point.'],
  ['Tiebreakers', 'Points, fewer admin losses, head to head, series difference, series won, map difference, then one extra game on a random map.'],
  ['Scheduling', 'Contact the rival within 3 days and fix the date before the second Wednesday. Admin slots: Sunday to Tuesday, 18:00 to 20:00 or 21:00 to 23:00.'],
  ['Results', 'Results on the league website and the 3 recs plus draft links on Discord, at the latest 24 h after the matchday ends. Otherwise 0-0 and an admin loss for both. Two admin losses mean disqualification.'],
  ['Lobby', 'Public, hidden civs, spectators with at least 2 min delay, West Europe or UK West, Tiny (2 players), 200 pop, Conquest, lock speed, record game.'],
  ['In game', 'Max 2 h (more points wins). Restart only for a broken map or a wrong civ, before 5:00. Disconnection before 15:00: restore the game. Laming allowed. Both players in a voice channel of the Spanish community Discord.'],
];

// Tabs: Info is public; the prep tools are for clan members (Discord login + clan_roles)
const TABS = [['info', 'Info'], ['prep', 'Map Prep'], ['pool', 'Civ Pool'], ['civ', 'Civ Analyzer'], ['plan', 'Map Plan']];

export default function Leat12() {
  useCinzel();
  const [tab, setTab] = useState(() => new URLSearchParams(window.location.search).get('tab') || 'info');
  const go = (t) => { setTab(t); const u = new URL(window.location.href); if (t === 'info') u.searchParams.delete('tab'); else u.searchParams.set('tab', t); window.history.replaceState(null, '', u); };
  return (
    <div className="smx comp">
      <h1 className="pt">LEAT 12</h1>
      <p className="sub">Liga Española de AoE2, season 12. External 1v1 league of the Spanish community.</p>
      <div className="tabs">{TABS.map(([id, label]) => <button key={id} className={tab === id ? 'on' : ''} onClick={() => go(id)}>{label}</button>)}</div>
      {tab === 'info' ? <Info /> : <MembersOnly>{tab === 'pool' ? <CivPool /> : tab === 'civ' ? <CivAnalyzer /> : tab === 'plan' ? <MapPlanWithBuilds /> : <MapPrep />}</MembersOnly>}
    </div>
  );
}

// Build titles come from Supabase (build_orders is readable by everyone)
function MapPlanWithBuilds() {
  const [titles, setTitles] = useState({});
  useEffect(() => {
    supabase.from('build_orders').select('id,title').then(({ data }) => {
      if (data) setTitles(Object.fromEntries(data.map((b) => [b.id, b.title])));
    });
  }, []);
  return <MapPlan buildTitles={titles} />;
}

function Info() {
  return (
    <>

      <h2 className="sec" style={{ marginTop: 0 }}>Key dates</h2>
      <div className="ckv">{DATES.map(([k, v]) => <div key={k}><b>{k}</b><span>{v}</span></div>)}</div>

      <h2 className="sec">Map pool</h2>
      <div className="cmaps">
        {MAPS.map(([name, file]) => (
          <figure key={file}><img src={`/maps/leat12/${file}.webp`} alt={name} loading="lazy" /><figcaption>{name}</figcaption></figure>
        ))}
      </div>
      <p className="note">The maps come in the mod "LEA Liga Española T12".</p>

      <h2 className="sec">Drafts</h2>
      <div className="drafts">
        {DRAFTS.map((d) => (
          <div className="dcard" key={d.title}>
            <h3>{d.title}</h3>
            <ol>{d.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
            <p>{d.order}</p>
            <p className="links">
              <a href={d.link} target="_blank" rel="noreferrer">{d.link2 ? 'Map preset' : 'aoe2cm preset'}</a>
              {d.link2 && <> · <a href={d.link2} target="_blank" rel="noreferrer">Civ preset</a></>}
            </p>
          </div>
        ))}
      </div>

      <h2 className="sec">Rules</h2>
      <div className="ckv">{RULES.map(([k, v]) => <div key={k}><b>{k}</b><span>{v}</span></div>)}</div>

      <p className="note">Official website: <a href="https://ligaespanolaaoe2.netlify.app" target="_blank" rel="noreferrer">ligaespanolaaoe2.netlify.app</a></p>
    </>
  );
}
