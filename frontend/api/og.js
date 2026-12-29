// Link previews (WhatsApp, Discord, Telegram...). Those bots do not run JavaScript, so they only see
// the tags of index.html. vercel.json sends their requests for a page here (by user agent); this
// function serves index.html with the block between <!--og--> and <!--/og--> rewritten for that page.
// People never go through it. Every page uses the general image /og-image.jpg.
import { SHOW_MATCHES, scoreOf, winnerOf, statusOf } from '../src/content/showmatches.js';
import { ROSTER } from '../src/content/roster.js';
import { TOURNAMENTS, teamOf } from '../src/content/tournaments.js';

const SITE = 'Emputors';
const ORIGIN = 'https://emputors.vercel.app';
const DEFAULT_DESC = 'Age of Empires II clan: build orders, guides, tournaments and show matches.';
const SUPABASE_URL = 'https://aqxleorkndmencmjczfx.supabase.co';
// public anon key, the same one the web uses (src/supabaseClient.js)
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFxeGxlb3JrbmRtZW5jbWpjemZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2MzY0NTEsImV4cCI6MjA5NjIxMjQ1MX0.yLsVABBxacO5t9mAoAS6IaTCFpsWYLDlXdbAsW2kKfw';

// Fixed pages. Guides are listed here by hand (src/content/academy/guides.js loads Markdown with ?raw,
// which a serverless function cannot import): add a line when a guide is added.
const FIXED = {
  '/': [SITE, DEFAULT_DESC],
  '/academy': ['Academy', 'Build orders, guides and quick sheets of the Emputors clan.'],
  '/academy/build-orders': ['Build Orders', 'Age of Empires II build orders, step by step, by the Emputors clan.'],
  '/academy/guides/team-games': ['Team Games Guide', '3v3 base, with 2v2 and 4v4 notes. Meta 2025-2026.'],
  '/academy/guides/1v1': ['1v1 Guide', 'Individual play from 0 to 1800 ELO: curriculum, training and mentoring.'],
  '/academy/guides/training-1v1': ['1v1 Training Guide', 'Drills and a 2-week plan to turn a strong economy into army (1350 to 1500 ELO).'],
  '/academy/guides/skirms-vs-cav-archers': ['Cheat Sheet: Elite Skirmishers vs Cavalry Archers', 'One screen tactical HUD for ~1400 ELO: base plan, numbers, scouting tree and STOP rules.'],
  '/academy/guides/mapuche': ['Mapuche Tactical Manual', 'Mapuche in Castle Age at ~1400 ELO: blind spots, timings, units and matchups.'],
  '/tournaments': ['Tournaments', 'Emputors internal tournaments and trophy cabinet.'],
  '/tournaments/master-of-puppets': ['Master of Puppets', 'Internal 2v2 tournament (Puppeteer + Puppet). Arabia and Arena.'],
  '/competitions': ['Competitions', 'External tournaments played by Emputors members.'],
  '/competitions/leat-12': ['LEAT 12', 'Liga Española de AoE2, season 12.'],
  '/show-matches': ['Show Matches', 'Every Emputors show match, with results and VODs.'],
  '/clan/roster': ['Clan Roster', 'The members of the Emputors clan.'],
  '/clan/about': ['About', 'About the Emputors clan.'],
  '/tools/advanced-search': ['Advanced Search', null],
  '/tools/clan-wars-vii': ['Clan Wars VII Assistant', null],
  '/tools/leat11': ['LEAT 11 Draft', null],
};

const fmtDay = (iso) => {
  if (!iso) return '';
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00Z` : iso);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/Madrid' });
};

async function buildOrderMeta(id) {
  const url = `${SUPABASE_URL}/rest/v1/build_orders?id=eq.${encodeURIComponent(id)}&select=map,civ,pop_count,strategy,author,game_mode,is_deleted`;
  const r = await fetch(url, { headers: { apikey: SUPABASE_ANON, Authorization: `Bearer ${SUPABASE_ANON}` } });
  if (!r.ok) return null;
  const [b] = await r.json();
  if (!b || b.is_deleted) return null;
  const mode = b.game_mode === 'Team Game' ? 'Team game' : '1v1';
  return {
    title: `${b.map} | ${b.civ} | ${b.pop_count} Vils | ${b.strategy}`,
    desc: `${mode} build order${b.author ? ` by ${b.author}` : ''}, step by step.`,
  };
}

function showMatchMeta(id) {
  const m = SHOW_MATCHES.find((x) => x.id === id);
  if (!m) return null;
  const [a, b] = m.players;
  const parts = [`Best of ${m.bestOf}`, [...new Set(m.maps || [])].join(', '), fmtDay(m.startAt)].filter(Boolean);
  let result = '';
  if (statusOf(m) === 'finished') {
    const s = scoreOf(m);
    const w = winnerOf(m);
    const hi = Math.max(...s), lo = Math.min(...s);
    if (w != null) result = ` ${m.players[w].name} won ${hi}-${lo}.`;
  }
  return { title: `${m.label ? `${m.label}: ` : ''}${a.name} vs ${b.name}`, desc: `Show match. ${parts.join(' · ')}.${result}` };
}

function tournamentMeta(tid, mid) {
  const t = TOURNAMENTS.find((x) => x.id === tid);
  if (!t) return null;
  const name = `${t.name}${t.edition ? ` ${t.edition}` : ''}`;
  if (!mid) return { title: name, desc: [t.summary, t.dates].filter(Boolean).join(' · ') };
  const m = (t.matches || []).find((x) => x.id === mid);
  if (!m) return null;
  const A = teamOf(t, m.a), B = teamOf(t, m.b);
  if (!A || !B) return null;
  return { title: `${A.name} vs ${B.name}`, desc: [name, m.round, fmtDay(m.date)].filter(Boolean).join(' · ') };
}

function playerMeta(id) {
  const p = ROSTER.find((x) => x.id === id);
  if (!p) return null;
  return { title: p.name, desc: [p.title, p.role, 'Emputors clan member'].filter(Boolean).join(' · ') };
}

export async function metaFor(path) {
  const clean = (path || '/').split('?')[0].replace(/\/+$/, '') || '/';
  if (FIXED[clean]) {
    const [title, desc] = FIXED[clean];
    return { title, desc: desc || DEFAULT_DESC, path: clean };
  }
  const seg = clean.split('/').filter(Boolean).map((s) => decodeURIComponent(s));
  let hit = null;
  try {
    if (seg[0] === 'academy' && seg[1] === 'build-orders' && seg[2]) hit = await buildOrderMeta(seg[2]);
    else if (seg[0] === 'show-matches' && seg[1]) hit = showMatchMeta(seg[1]);
    else if (seg[0] === 'tournaments' && seg[1]) hit = tournamentMeta(seg[1], seg[2]);
    else if (seg[0] === 'clan' && seg[1] === 'roster' && seg[2]) hit = playerMeta(seg[2]);
  } catch {
    hit = null;
  }
  if (!hit) return { title: SITE, desc: DEFAULT_DESC, path: clean };
  return { title: hit.title, desc: hit.desc, path: clean };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// og:title is the bare name (the preview already shows the site); <title> keeps the tab format
export function tagsFor({ title, desc, path }) {
  const tab = title === SITE ? SITE : `${title} | ${SITE}`;
  const url = `${ORIGIN}${path === '/' ? '/' : path}`;
  return [
    `<title>${esc(tab)}</title>`,
    `<meta name="description" content="${esc(desc)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${SITE}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(desc)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${ORIGIN}/og-image.jpg" />`,
    '<meta property="og:image:type" content="image/jpeg" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="Emputors logo" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="theme-color" content="#161920" />',
  ].join('\n    ');
}

export const inject = (html, tags) => html.replace(/<!--og-->[\s\S]*?<!--\/og-->/, `<!--og-->\n    ${tags}\n    <!--/og-->`);

export default async function handler(req, res) {
  const path = typeof req.query.path === 'string' ? req.query.path : '/';
  const meta = await metaFor(path);
  const tags = tagsFor(meta);
  let html;
  try {
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    const r = await fetch(`https://${host}/index.html`);
    html = r.ok ? await r.text() : null;
  } catch {
    html = null;
  }
  // index.html unreachable: a bare page with the tags is enough for a link preview
  if (!html || !html.includes('<!--og-->')) html = `<!doctype html><html lang="en"><head><meta charset="UTF-8" /><!--og--><!--/og--></head><body></body></html>`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=600, stale-while-revalidate=86400');
  res.status(200).send(inject(html, tags));
}
