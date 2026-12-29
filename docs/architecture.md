# Emputors: architecture

Website of the Emputors clan (Age of Empires II). Owner and only maintainer: Javier (in-game LucioCornelio), who is not a programmer and works through Claude.

## Stack and hosting

| Piece | What | Notes |
|---|---|---|
| Frontend | React 19 + Vite + react-router-dom, in `frontend/` | Inline styles only (no CSS framework, no CSS modules). Dark theme: background `#161920`, gold `#ffd700`. |
| Hosting | Vercel, project root `frontend/` | `main` = production (https://emputors.vercel.app, also the Website field of the GitHub repo). Every other branch gets a preview URL. `frontend/vercel.json` rewrites everything to `index.html` except `/api/*`. |
| Serverless | `frontend/api/draft.js` | Proxy to `https://aoe2cm.net/api/draft/{id}` (the browser cannot call aoe2cm directly). |
| Link previews | `frontend/api/og.js`, `public/og-image.jpg` | WhatsApp, Discord, Telegram and similar bots do not run JavaScript. `vercel.json` sends their page requests (matched by user agent) to `/api/og`, which serves `index.html` with the block between `<!--og-->` and `<!--/og-->` rewritten: title and description per build order (Supabase, anon read), show match, tournament and match, roster player and fixed page. Every page uses the general image `og-image.jpg` (1200x630, dark background with the logo). People never go through it. A new guide needs a line in `FIXED` in `og.js`. |
| Database and login | Supabase, project `aqxleorkndmencmjczfx` | Client in `frontend/src/supabaseClient.js` (public anon key). Login with Discord OAuth. |
| Live drafts | socket.io to `https://aoe2cm.net` | Spectator connection; finished drafts arrive once as a `replay` event. Spectator names: `Emputors` (Clan Wars VII tool), `LEAT11_Live` (legacy LEAT11 Draft tool). |

## Pages (menu order)

| Menu | Route | File | What it does | Data |
|---|---|---|---|---|
| Home | `/` | `pages/Home.jsx` + `home.css` (on the `.smx` palette) | Landing page (redesigned 29 Dec 2026): red moon hero with logo, lore motto and short line, number tiles, featured show match (next one if announced, else the last played), Competitions (LEAT 12 dates hard-coded from the Handbook, Master of Puppets planned, best show match win rate), The clan (faces of active members to their player pages), Champions (cups from `content/tournaments.js`), Academy (Build Orders plus every guide in `guides.js`). Everything reads the content files; only the build order count comes from Supabase | `build_orders` (count) |
| Master of Puppets (from the Emputors Tournaments card) | `/tournaments/master-of-puppets` (old `/tournaments/current` redirects here) and `/tournaments/master-of-puppets/<g1..g6, third, final>` | `pages/tournaments/TournamentPage.jsx` + `MatchPage.jsx` (same template as the historical tournaments, data from `pages/tournaments/useTournament.js` and `content/masterOfPuppets.js`); `LogMatch.jsx` | Internal 2v2 tournament, planned (team table still named `leat11_team_members`). Tabs Play-offs (Grand final Bo5 and Duel of Dwarves Bo3), Group stage (points table and crosstable), Teams (Puppeteer and Puppet), Rules, and Log match (admins and members, only while the tournament is not finished: date, VOD link, and per game map, civs, winner and minute in the VOD). Since 25 Dec 2026 `CurrentEvent.jsx` no longer exists. | `match_results`, `leat11_team_members`, `clan_roles`; schedule and map pool in `content/masterOfPuppets.js`; `public/techtree.json` |
| Tournaments (menu link, no dropdown) | `/tournaments` (old `/tournaments/internal`, `/tournaments/cups` and `/tournaments/hall-of-fame` redirect here) | `pages/showmatches/TournamentPages.jsx` (`Tournaments`) | One page: Trophy Cabinet on top (one cup per played tournament with the champion's crest on a shelf, a "?" slot per planned tournament, and Titles per player: every player of a champion team gets one title, current nick, links to `/clan/roster/<id>`), then the Emputors Tournaments cards: planned ones (`PLANNED`, Master of Puppets with `fondo_torneo.webp`) plus every played tournament (badge Finished, champion). Replaces the old Emputors Tournaments and Hall of Fame pages (27 Dec 2026). | `content/tournaments.js` |
| (from Emputors Tournaments) | `/tournaments/:tournamentId` | `pages/tournaments/TournamentPage.jsx` | Played internal tournament: hero with cup and champion, tabs Bracket (clickable double elimination bracket for 4 teams + final standings), Teams (crest, players linking to `/clan/roster/<id>`, `now` = current nick; the tab is in the URL, `?tab=teams#<teamId>` opens Teams and makes that team glow; team names in standings, hero and match pages link there (bracket boxes open the match) via `TeamLink.jsx`), Rules; "Sorteo" button in the hero opens the video of the draw (field `draw`). Two formats: `double-elim-4` (Two-Headed Dragon Cup 2020, images in `public/tournaments/thd2020/`) and `league-7-playoffs` with `solo: true` (1v1; tabs Play-offs (semi-finals, final, 3rd place, final standings), Group stage (league table + crosstable, each score opens the match), Players (roster portraits), Rules (with `poster`); round face avatars from `public/clan/roster/faces/`; King of the Desert 3, cup, background and poster in `public/tournaments/kotd3/`). Videos tab only when the tournament has videos that are not a match (draw). | `content/tournaments.js` |
| | `/tournaments/:tournamentId/:matchId` | `pages/tournaments/MatchPage.jsx` | One match (1v1: transparent win/defeat figures from `public/clan/roster/cutouts/` on the tournament background, framing per player in `DUEL` of `content/tournaments.js`; each figure is anchored to the outer edge of the hero and fades towards the centre, so the image edge never shows): score (or `score` only when the order of the games is not recorded), Best of from `bo`, one row per game (map, civ per player, winner, YouTube button at the second the game starts, or AoE2 Insights link when there is no video). | `content/tournaments.js` |
| Competitions (overview, no menu entry) | `/competitions` (old `/tournaments/participations` and `/tournaments/past-events` redirect here) | `pages/showmatches/TournamentPages.jsx` (`Competitions`) | External tournaments, individual or by teams: cards for LEAT 12 (active), Clan Wars VII and LEAT 11 (past, their draft tools) | |
| Competitions > Active > LEAT 12 | `/competitions/leat-12` | `pages/competitions/Leat12.jsx` + `competitions.css` | Liga Española de AoE2 season 12 (1v1): key dates, map pool (`public/maps/leat12/*.webp`), drafts, rules, from the official Handbook T12 . Tabs (`?tab=`): Info (public), and members only via `MembersOnly.jsx` (`current_clan_role`): Map Prep, Civ Pool, Civ Analyzer, Map Plan (`pages/competitions/leat12/`). Data: `public/leat12.json` from `data_builder/leat12/build_leat12.py` (Liquipedia exports + AoE Buddy CSVs); map score in `leat12/score.js`; Balance changes of the last year in `data_builder/leat12/patches.json` (copied into leat12.json): Δ marker and notes per civ, a "Pro games since update X" cut for every prep tab (`leat12/data.js`, `PatchBar.jsx`; ladder numbers are not cut), patch id on every game. Map Plan is Under Construction: VOD homework per map with notes in localStorage (key leat12-homework) | |
| Show Matches | `/show-matches` | `pages/showmatches/ShowMatches.jsx` | Single main page: next announced show match with countdown (or "No show match announced"), table of all show matches with filters, player records. No title concept (Javier, 20 Dec 2026): each match only says who won. | `content/showmatches.js` |
| | `/show-matches/:matchId` | `pages/showmatches/ShowMatchPage.jsx` | One show match: preview before the start (tale of the tape, odds, rules, casters), LIVE score bar while on (reads `showmatch_state` every 10 s through `stateId`), result after it (winner, games, civs, VOD embed, sticker); both show the head to head of every show match between the same two players | `content/showmatches.js`, `showmatch_state` |
| Academy (overview) | `/academy` | `pages/academy/AcademyHome.jsx` + `academy.css` (on the `.smx` palette) | Academy page: Build Orders (count and one chip per strategy group, to the filtered list), Guides and Quick Sheets cards from `guides.js` (`SECTIONS`, `guidesIn`). The Academy ▾ menu (desktop and phone) is built from `ACADEMY_MENU` in `guides.js`: Academy Overview, then one header per section | `build_orders` (`strategy_groups`) |
| Academy > Build Orders | `/academy/build-orders` | `pages/BuildOrders.jsx` | List with filters (civ, map, strategy group from `strategy_groups`, game mode from `game_mode`, difficulty, search, With VOD). Filters live in the URL and the last ones are kept in sessionStorage (`bo-list-query`): the back arrow on a build returns to the list with them (history back, so the scroll is kept too, when the build was opened from the list) | `build_orders` |
| | `/academy/build-orders/:buildId` | `pages/BuildOrderDetail.jsx` | Build order detail: age sections, step rows, in-game villager counter, resource badges, notes behind (i), Game Mode (starts at Dark Age, page down bars), wide layout with zoom and A- / A+ size control | `build_orders`, `clan_roles` |
| Academy > Team Games Guide, 1v1 Guide | `/academy/guides/team-games`, `/academy/guides/1v1` (`?tab=manual`) | `pages/academy/GuidePage.jsx` + `TimingsPanel.jsx`, `ManualView.jsx` (lazy), `MdVisuals.jsx`, `mdTools.js` | Academy guides, public. Tab "Quick Panel (3v3 Timings)": second monitor panel (age bar, anchor minutes, Meta / Escuela, chickens +25s, role filter, 19:30 traffic light, real seconds, minimap, handicap calculator, L micro, print). Tab "Master Manual": Markdown reader with sticky index and scroll spy, search, importance filter and badges, callouts, light flowchart and formula renderers (no Mermaid or KaTeX), shareable section links (every heading has a stable id from `mdTools.js`: "Nivel 1: ..." or "Parte 2: ..." give `#nivel-1` / `#parte-2`, other titles their slug, repeats get -2; opening the URL with that hash scrolls there after load; hover icon or tap on mobile copies the link; index clicks update the hash with replaceState; cross references in the text such as "(Nivel 2.A.2)", "Parte 5.1", "1.4.B", "Drill 5" are links: every heading gets a code in `mdTools.js` (`addCodes`, `refTable`, `resolveRef`, `remarkRefs`), unknown sub-points fall back to the nearest parent ("Nivel 6.D.3" to 6.D, "2.5.1" to 2.5), references to the section itself or an ancestor are not linked; each jump is a history entry that stores the return position (`acadY`), so the floating Back button and the browser back return to the click point; tables go through `WideTable` in `ManualView.jsx`: `rehypeTableCols` marks the column count, 4+ columns get a compact style on a computer so they fit, and any table still too wide scrolls sideways with a fixed first column, a fade and a hint) | `src/content/academy/`: `guides.js` (registry, also feeds the navbar), `manual-tg-2026.md` and `manual-1v1-2026.md` (kept exactly as delivered, Spanish; the 1v1 guide has only the Master Manual tab), `timings-tg-3v3.ts` (panel texts, Spanish) |
| Academy > Cheat Sheet: Skirms vs CA, Mapuche Tactical Manual | `/academy/guides/skirms-vs-cav-archers`, `/academy/guides/mapuche` | `pages/academy/GuidePage.jsx` + `SheetView.jsx` (lazy) + `sheets.css` | One screen tactical HUDs made by Javier with another AI (React + Tailwind + recharts + lucide-react), kept almost as delivered: only em dashes and patch/build numbers removed and the root sized to the page. Full screen button for a second monitor; number keys switch their tabs (1 to 4 Skirms, 1 to 5 Mapuche). The Mapuche one (2026-12-29) is the 5 tab master manual built by Claude from Javier's Mapuche master guide: all numbers in `MAPUCHE_CONFIG` at the top of the file. Tailwind is scoped: only `sheets.css`, no global preflight, classes generated only from `content/academy/sheets/`, reset under `.tw-sheet`. Mobile is not adapted | `src/content/academy/sheets/*.tsx` (texts inside each file: Skirms in English, Mapuche in Spanish) |
| Competitions > Past > Clan Wars VII (3v3) | `/tools/clan-wars-vii` | `pages/ClanWarsVII.jsx` + `pages/cw7/*` | Tournament draft tool (see `cw7-draft-tool.md`) | `cw7_draft_plans`, `cw7_civ_scenarios`, `cw7_rival_drafts`, `cw7_rival_profiles`, `public/db_3v3.json` |
| Tools > Advanced Search | `/tools/advanced-search` | `pages/AdvancedSearch.jsx` | Civ finder by tech tree: combinable filters (include, exclude, modes), civ tags (full cavalry, foot archer, cavalry archer), mark civs as used | `public/techtree.json`, `public/civtags.json` |
| Competitions > Past > LEAT 11 | `/tools/leat11` | `pages/Leat11Draft.jsx` + `engine.js` | LEAT 11 draft assistant: loads aoe2cm drafts (socket + `/api/draft`), suggests bans and picks (God tier, counters, roster killer, anti-flex, safe ban) | `public/db.json` (counters matrix, per-map stats from ladder and pro VODs) |
| Clan > Roster | `/clan/roster`, player page `/clan/roster/:id` | `pages/clan/Roster.jsx`, `PlayerPage.jsx` + `roster.css` | Player cards (win portrait, cups won, texts in Spanish by Javier's choice), active and inactive; each card opens the player page with the palmarès computed from `content/tournaments.js` | `src/content/roster.js`, `public/clan/roster/*.webp` (600x800) |
| Clan > About | `/clan/about` | `pages/clan/About.jsx` | Clan lore "The Harvest Moon" (also a short band on the Roster) | `src/content/lore.js` |
| (stream, no menu) | `/stream/showmatch/{soon,tape,ingame,break,victory}` | `pages/stream/Showmatch.jsx` | Streamlabs overlay scenes for the Ruizk vs Caronte show match (Dec 2026): 1920x1080 stage scaled to the window, transparent background, no navbar, noindex. Text in Spanish (stream audience). Images in `public/stream/showmatch/`. | `showmatch_state` |
| (stream, admin) | `/stream/showmatch/control` | `pages/stream/ShowmatchControl.jsx` | Control panel: record each game (winner + civs, no repeat civs), undo, start time, defeat stickers, scene URLs. Overlays update live (Realtime + 5 s polling). | `showmatch_state` |
| (admin) | `/admin/draft-plan-creator` | `pages/admin/DraftPlanCreator.jsx` | CW7 draft plan editor: per map, up to 3 roles with ordered civ priorities and essentials | `cw7_draft_plans` |

Shared: `components/Navbar.jsx` (menu, Discord login; on phones, up to 640px, it becomes a logo + menu button with the links in a panel; sticky bar that hides while scrolling down and slides back in on scroll up, stays shown while a dropdown or the phone menu is open; it writes `--nav-h` on `<html>` (its height while shown, 0 while hidden) so sticky parts of pages use `top: var(--nav-h)`; page jumps such as index links dispatch `window` event `nav:hide` so the bar does not cover the target), `scrollMemory.js` (F5 keeps the scroll position on every page: saved per path + query in sessionStorage, restored after a reload while late content loads, until the user scrolls; after a reload it wins over the section hash the page was loaded with, a fresh shared link with a hash still opens that section), `useNarrow.js` (hook for that 640px phone breakpoint: mobile-only layout changes hang from it so desktop stays untouched; used by Navbar and BuildOrderDetail, where step rows put the resource counters on a second line and Game Mode hides the page arrows), `data/iconPaths.js` (`ICON_MAP` + `iconPath()`), `data/aoeIcons.json` (game name to `/aoe/...` icon path).

## Supabase

| Table | Rows (Nov 2026) | Content |
|---|---|---|
| `clan_roles` | 9 (1 admin, 7 member, 1 guest) | `discord_username`, `role`. Matched with the Discord nickname of the session (case-insensitive). |
| `build_orders` | 16 | `id`, `title`, `civ`, `map`, `strategy`, `strategy_groups` (jsonb array, closed list in `src/data/buildOrderFilters.js`), `game_mode` (text, '1v1' default or 'Team Game', check constraint; Team Game shows a purple badge), `difficulty`, `pop_count`, `video`, `description`, `author`, `tags` (jsonb), `strategy_icons` (jsonb), `ages` (jsonb, the build itself), `whats_next` (jsonb), `is_deleted`. JSON standard: build-orders skill. Builds are created and edited only through Claude with guarded SQL (the web creator was removed 2026-12-24). |
| `match_results` | 0 | Master of Puppets results: `team_a`, `team_b`, score, `stage` (`group`, `third`, `final`), `played_on` (date), `youtube_link`, `games` (jsonb: `[{ map, winner (team name), t (seconds in the VOD), civs }]`, civs per team in the group stage and per player in the play-offs), `submitted_by`. `map_1_data`..`map_3_data` only in rows from before 25 Dec 2026 (columns `played_on` and `games` added that day, backup `backup.match_results_20261225_cols`). |
| `cw7_draft_plans` | 8 | `map_name`, `plan_name`, `roles` (jsonb: role, priority list, essential list). |
| `cw7_rival_drafts` | 3 | Rival drafts loaded from aoe2cm: `rival_name`, `draft_id`, `rival_side`, `events`, `turns`. |
| `cw7_civ_scenarios` | 0 | Civ Planner and Map Draft matches: `match_name`, `rival_name`, `mode`, `match_date`, `scenarios` (jsonb), `role_edits` (jsonb), `map_draft` (jsonb, Map Draft setup; added 18 Nov 2026, backup `backup.cw7_civ_scenarios_20261118`). |
| `cw7_rival_profiles` | 1 | `rival_name` (key), `team_name`, `map_stats` (civs played per map). |
| `showmatch_state` | 1 | Stream overlay state: `id` (match key, e.g. `ruizk-caronte-2026`), `state` (jsonb: `startAt`, `games` [{winner r/c, civR, civC}], `stickers` {r, c}), `updated_at`. In the `supabase_realtime` publication. Created 18 Dec 2026. |
| `backup.*` | | Copies taken before data migrations (schema not exposed to the API). |

### Permissions (RLS) and roles

Applied 12 Nov 2026 (`docs/sql/2026-11-12-rls-by-role.sql`, backups in `backup.*_20261112_rls`).

- Role check in the database: `current_discord_username()` reads the Discord username from `auth.identities` (written by Discord at login; `user_metadata` is NOT used because users can edit it), `current_clan_role()` matches it with `clan_roles` (case-insensitive). Helpers `is_admin()`, `is_member()` (member or admin), `is_team_player(team_a, team_b)`. All security definer, executable by `authenticated` only. Guest counts as a visitor.

| Table | Read | Write |
|---|---|---|
| `clan_roles` | logged-in users | admin |
| `build_orders` | public | insert/update admin (soft delete, no DELETE) |
| `cw7_draft_plans` | members | admin |
| `cw7_civ_scenarios` | members | admin |
| `cw7_rival_drafts` | members | insert/delete members |
| `cw7_rival_profiles` | members | insert/update members |
| `match_results` | public | insert: admin or a player of either team (`leat11_team_members`); update/delete: admin |
| `leat11_team_members` | public | admin |
| `showmatch_state` | public | insert/update admin (no DELETE) |

- TRUNCATE, REFERENCES and TRIGGER revoked from `anon` and `authenticated` on these tables (TRUNCATE ignores RLS).
- The interface still reads the role with `user_metadata` for display only; real protection is the RLS above. The CW7 page calls `rpc('current_clan_role')` to show "Log in to see the plans" to visitors.
- `leat11_team_members`: `discord_username` (lowercase, key), `team`, `display_name`, `slot` (1 = Puppeteer, 2 = Puppet). `useTournament.js` reads teams from here for Master of Puppets.
- Preview deployments: Supabase Auth has the redirect URL `https://*-luciocornelios-projects.vercel.app/**`, but each preview domain needs its own login.

## Static data and generators

| File | Generated by | Source |
|---|---|---|
| `public/techtree.json`, `public/civtags.json` | `data_builder/build_data.py` | aoe2techtree data |
| `public/db.json` | `data_builder/generar_db.py` | CSVs in `data_builder/data` (per-map stats, all games and VODs, counters matrix) |
| `public/db_3v3.json` | `data_builder/generar_db_3v3.py` | 3v3 stats |
| `public/aoe/**` + `src/data/aoeIcons.json` | downloaded from aoe2techtree (Nov 2026) | unit, tech, building, resource icons |
| `public/units`, `public/techs`, `public/buildings` | `scripts/icons/descargar_*.py` | AoE wiki icons (older set, still used by `ICON_MAP`) |
| `public/civs`, `public/maps`, `public/teams` | manual | civ emblems, map images, team logos |

`data_builder/main.py` is an old FastAPI engine, replaced by `frontend/src/engine.js` (runs in the browser).

## Eco module (`frontend/src/eco/`)

Deterministic economy calculations, base of the future Eco Calculator page and of the build order variants skill. Plain JavaScript, no React. Tests: `npm run test:eco` in `frontend/` (Node test runner, no extra dependency).

| File | What |
|---|---|
| `econData.json` | Generated by `data_builder/build_eco.py`. Gather rates, unit costs and train times, tech costs, times and gather effects, civ eco bonuses from Survivalist (https://github.com/PeterWhiteJavascript/aoe2-de-tools, `src/data.json`, `src/_data/gatherRates.js`, `src/data/ecoBonuses.json`); age ups and buildings from aoe2techtree. Stores the commit read from each source. |
| `rates.js` | `gatherRates({techs, shipSpot, civ})`: rate per second for every `res` key of a build step (underTC uses the shepherd rate). |
| `continuous.js` | Mode 1, `continuousProduction({production, techs})`: resources per second and villagers per resource to sustain constant production. |
| `parseBuild.js` | Reads `build_orders.ages` into actions: villagers (`vil`, `res`), buildings (icon + number in `desc`, one farm per new farmer), `Research X`, `Train N X`, `Click X Age`. |
| `simulate.js` | Mode 2 core: second by second run of a build (steps in order, TC trains villagers while a coming step needs them, Survivalist rates times calibration factor, buildings paid at their step, units paid when each starts). |
| `compare.js` | `calibrate(base)`: food factor so the base build has just enough food at the Feudal click with the TC never idle (wood and gold only raised if the base could not pay). `compareBuilds(base, variant)`: milestones (clicks, arrivals, each unit) and effects (gathered, spent by kind, click time) with the base calibration. |
| `fixtures/` | Hybrid (copy of 15 Nov 2026) and its Men-at-Arms variant, used by the tests. |

After a game patch: `cd data_builder && python build_eco.py`, review the diff of `econData.json`, run `npm run test:eco`. Survivalist must be credited (with a link) on any page that shows these numbers.

## Conventions

- All UI text in English. No em dashes, no truncating ellipsis. Exception: Academy guide content (`src/content/academy/`) is the clan's Spanish text, kept untouched at Javier's request; the page chrome around it is English.
- New Academy guide: add the Markdown to `src/content/academy/` and one entry in `guides.js` with its `section` (`guides` for long manuals, `sheets` for one screen quick sheets; it decides the menu header and the card on `/academy`) (tabs of kind `markdown` or `timings`). A one screen React HUD goes in `src/content/academy/sheets/` as a tab of kind `sheet` (`component: lazy(() => import(...))`).
- Inline styles, colour constants `C` per page.
- Build: `cd frontend && npx vite build`. Existing lint errors (not blockers): `BuildOrderDetail.jsx` unused `_` and reassignment in `AgeSections`; `ClanWarsVII.jsx` setState in effect.
- Git: feature branch, preview, then `main` only when Javier says so. Check deployments with `gh api repos/LucioCornelio/Emputors/deployments?sha=<SHA>&environment=Production`.
