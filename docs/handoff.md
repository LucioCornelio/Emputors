# Handoff: status and pending work

Last update: 9 Dec 2026 (Team Games manual audit, Step 4).

## How Javier works

- Talks in Spanish; the website is in English.
- Sets the pace: one request at a time. Likes to see a screenshot or mockup before big visual changes, and asks "a producción" when he wants a change live.
- Judges visual work hard: clean, quiet, consistent. Loud or cluttered elements get rejected ("cantoso", "sucio"). Information density is welcome if it is tidy.

## Done in December 2026

- Show Matches section and new Tournaments menu (20 Dec 2026): "Show Matches" in the menu: one main page with every show match (next announced on top, then the full list) and one page per match (preview, then live, then result, with the head to head between the two players). No title holder: Javier wants each match to record only who won. The register is the file `frontend/src/content/showmatches.js` (no table yet): to add a show match, append an entry there (fields documented at the top). Styles in `pages/showmatches/showmatches.css`. First entry: Ruizk vs Caronte, 19 Dec 2026, Caronte won 3-0 (VOD link and game durations pending). Tournaments menu is now Emputors Cups (internal, format to be defined in its own thread), Clan Participations (external: LEAT 11, CW7) and Hall of Fame. Javier decided LEAT and CW7 are external tournaments and stay out of Show Matches.
- Show match stream overlay (18 Dec 2026): Streamlabs scenes for Ruizk vs Caronte (Bo5, Arabia) under `/stream/showmatch/...` and a control panel at `/stream/showmatch/control`, state in the new table `showmatch_state` (Javier approved it). Javier casts with CaptureAge, so the in-game scene is only a small plate bottom left (CaptureAge shows names, civs and score). Portraits made by Javier with Nano Banana; material in his Drive folder AoE_II_DE/02_Tournaments/01_Internal_Tournaments/2026_Show_Match_Ruizk_vs_Caronte.

- Academy menu (2 Dec 2026): "Build Orders" became an "Academy" dropdown (Build Orders + guides from `src/content/academy/guides.js`). First guide: Team Games Guide (`/academy/guides/team-games`), with the Quick Panel (3v3 timings, from Javier's `Panfleto_Visual_Tiempos_TG_3v3.html`) and the Master Manual (`Manual_Maestro_TG_AoE2_2026.md`, stored unaltered). Public, no login. New dependencies: `react-markdown`, `remark-gfm` (loaded only on the manual tab). Handicap calculator uses typed ELOs only: Supabase has no member ELOs. Second guide (3 Dec 2026): 1v1 Guide (`/academy/guides/1v1`), Master Manual only, from Javier's `guia_estrategica_aoe2_de.md` stored unaltered as `manual-1v1-2026.md` (updated version of 3 Dec 2026).
- Team Games manual, multi-AI audit (9 Dec 2026): section 1.4.B (two 19-20 pop flank openings) rewritten with Javier's text. Then Step 4 of the audit applied the approved change list (Carbon, Step 3) to `manual-tg-2026.md`: corrections with wiki sources, new sections 1.2.D-F, 1.5.B, 1.6.B, 1.7.D-E, 1.8.C, 1.9.B, 2.3.D-E, 2.4.D-F, 2.6.D, 3.2-3.3, 4.3-4.5, Drills 7-15 with a route by level, 6.5-6.6 and Part 7 (2v2 and 4v4). The manual is no longer "stored unaltered": it carries the approved edits. Audit reports in project files `audits/`.
- Navigation (11 Dec 2026): F5 keeps the scroll position on every page (`scrollMemory.js`) and the navbar hides on scroll down and slides back in on scroll up (sticky parts of the guides follow it through `--nav-h`). See architecture.md, Shared.
- Guide cross references (11 Dec 2026): references in the manuals are clickable, with a floating Back button and browser back to return. Not linked: "Ejercicio N" (no heading per exercise) and words like "Nivel Verde" or "Protocolo Anti-Throw".
- Guide tables (16 Dec 2026): on a computer every table of the manuals fits next to the index (tables with 4 or more columns use a compact style, 6 or more a denser one, short code chips such as times do not wrap). When a table is still wider than the text (always on a phone) it scrolls sideways with the first column fixed, a fade on the cut edge and the hint "Scroll sideways to see all N columns". Checked at 1024 to 1920: no table scrolls.

## Done in November 2026

- Build order JSON standard applied to all builds (tasks, texts, icons, phase names, reorganisations split one move per row, checkpoint rows with NEW ECO). Backup of the previous data in `backup.build_orders_20261112`.
- Real game icons (aoe2techtree) in build orders; custom resource art (food under TC, berries, deer, fish, fishing ship); wood, gold and stone icons always on their resource colour.
- Notes: advice behind an (i) tooltip (hover or tap), hidden in Game Mode; hidden actions turned into their own steps.
- Villager columns in BuildOrderDetail:
  - cyan in-game style counter (villager portraits icon) = villagers you see in game when the step starts; only on steps that add villagers; start count fixed at 3;
  - total after the step: gold "→ N" when villagers grow, grey "= N" on moves, gold on age up rows;
  - fishing ships shown apart ("+N"), never counted as villagers (the in-game counter does not count them).
- Age up rows: same height and number size as other rows, text in bold gold.
- Subtle horizontal guides between steps.
- Build Drill ("Practice" button, `/drill` route) removed on 13 Nov 2026 at Javier's request.
- New build `any-hybrid-21-4-fire-galleys-archers` (21+4 Vils, Any, Hybrid, Fire Galleys into Archers).
- 6 builds imported from Javier's Excel (12 Nov 2026): `khmer-any-22pop-fc-knights`, `any-arena-26pop-fc-scouts-monks`, `hindustanis-any-24pop-fc-camels`, `any-any-24pop-fc-boom`, `any-arena-25pop-castle-drop`, `any-any-27pop-drush-fc`. Backups `backup.build_orders_20261112_excel`, `_excel2`, `_excel3`. Title rule: `N+M Vils` = N villagers at the Feudal Age click, M villagers added before the Castle Age click. Builds that do not depend on a map use map `Any`, drawn by `public/maps/Any.png` (Castle Age shield). Drush FC moves during the advance to Feudal were filled in by Claude at Javier's request (no source data).
- Build order audit (12 Nov 2026): 13 checks of the build-orders skill run on the 10 builds and every finding fixed with Javier's data (villager counts in every phase, buildings in text and icon, no default icons, res only on villager steps, NEW ECO only on global redistributions). Backups `backup.build_orders_20261112_scouts`, `_std9`, `_round3`, `_round4`. Age up steps accept `vil_label` (e.g. "75-80") to show a target instead of the last counted total (Burgundians Imperial Age).
- Tres Leches build (13 Nov 2026): clone of Hybrid with 9 starting villagers. Steps with `"start": true` are the villagers the game starts with (maps that start with more than 3): no in-game counter and they set the starting total. Map image `public/maps/Tres Leches.png`. Backup `backup.build_orders_20261113_tresleches`. When the start total is not 3, a cyan "N Vils Start" badge shows on the list card and the detail header (helper `startVils` in `data/buildOrderFilters.js`). Since 21 Nov 2026 the badge is hidden for 6 villager starts too (`showStartBadge`): 6 is the standard Chinese start.
- Build order detail for big screens (13 Nov 2026): page up to 1200px with a proportional zoom of the whole build (auto 1.0 up to 1366px, about 1.26 at 1920px); navbar and title card take the same width as the content (`html[data-page-w]` sets `#root` width); A- / A+ control next to Game Mode (80% to 150%, stored in localStorage `bo-size-v2`). Game Mode scrolls the Dark Age header to the top and shows tall blinking page down bars at mid height on both sides (the 4th visible line from the bottom becomes the top line). Mobile layout unchanged.
- Game mode (23 Nov 2026): column `build_orders.game_mode` ('1v1' default, 'Team Game'), backup `backup.build_orders_20261123_gamemode`. Team Game builds: Dragonstar 2-Range Archer Flank, Socotra 2-Range Archers Flank, Grand Bara FC Knights, Tres Leches. Purple "Team Game" badge in the detail header and pill on list cards (click filters), "All Modes" filter in the list (`?mode=`), selector in the admin editor. Team game goes in this field, never as "TG" in the title or strategy.
- Build order list filters (13 Nov 2026): new column `build_orders.strategy_groups` (jsonb array; Fast Castle, Militia Rush (Drush), Scout Rush, Archer Rush, Men-at-Arms Rush, Hybrid; Drush FC is in two groups). The strategy filter uses the groups; the detailed strategy stays in the title and the card tag (clicking it filters by the build's first group). "With VOD" checkbox shows only builds with a video. Admin editor requires at least one group. Backup `backup.build_orders_20261113_filters`. A closed list of traits was proposed and rejected by Javier.
- Grand Bara FC Knights into Boom build (20 Nov 2026): `any-grand-bara-24-2-fc-knights-boom`, 9 starting villagers, 24+2, tag Under Construction while Javier tests it. Map image `public/maps/Grand Bara.png` (copy of `Grand_Bara.png`, which CW7 pages use). Backup `backup.build_orders_20261120_grandbara`.
- Hera builds (20-21 Nov 2026), from "Hera's Build Orders (2025).pdf" in Javier's Google Drive, author Hera, Hera's analysis appended at the end of `whats_next` as items titled "... (Hera):": `georgians-any-16-healing-scout-rush`, `chinese-any-20-fast-feudal` (steps flagged `start`, 6 villagers), `any-any-18-1-stable-scouts`, `any-any-18-double-stable-scouts`. Feudal villager counts not given by Hera were filled in by Claude. Backups `backup.build_orders_20261120_georgians*`, `_chinese*`, `backup.build_orders_20261121_herascouts`.
- `any-any-18-2-range-archer-flank-tg` (23 Nov 2026): Dragonstar's 2-Range Archer Flank for team games, pasted from aoebuddy.com, video linked, group Archer Rush, Dark Age to Imperial Age. Dragonstar's notes appended to `whats_next` as items titled "... (Dragonstar):". Villager counts after 7 on gold in Feudal Age (stragglers, berries, farms, Castle Age wood and gold) were filled in by Claude. Backup `backup.build_orders_20261123_archerflank`; source in project files `archer-flank-tg/`.
- Rival Scouting map drafts (13 Nov 2026): Register / Profile views; Profile analyses map drafts (picks, bans, snipes, starting map) per rival. No database change. See `cw7-draft-tool.md`.
- Repo cleanup: Supabase client is now a dependency of `frontend/`, committed root `node_modules` removed, unused files removed, icon scripts in `scripts/`.

## Pending, in suggested order

0. **Clan Wars VII finished (3 Dec 2026):** global audit of the tool in `docs/cw7-audit.md` (organisation, bugs and risks, improvements, how to archive it). Archived the same day at Javier's request: menu entry moved from Tools to Legacy (route and data unchanged), archive copies `backup.cw7_*_20261203_archive`, the only match renamed "CW7 vs DKalentando el Bingo". Still pending: Map Draft clan base out of localStorage, and generalise the tool when the next tournament is announced. Read it before starting any new tournament tool.

1. **Security:** RLS by role applied in Supabase on 12 Nov 2026 (see architecture.md). Web changes (teams from `leat11_team_members`, CW7 login notice, Sabaronte schedule fix) on branch `claude/project-thread-facz6b`, pending Javier's review and "a producción". Next step suggested: store the numeric Discord ID in `clan_roles` so roles survive nickname changes.
2. **Build order audit:** done (see above).
3. **Hybrid build:** assumptions from his Excel confirmed by Javier on 12 Nov 2026.
4. **More visual adjustments to build order rows:** Javier announced more; wait for his list.
5. Start villager count is fixed at 3; civs that start with more villagers would need a field in the build.
6. Placeholders without content: Past Events, Hall of Fame, Roster, About.
7. `TODO.md`: tag cloud in Advanced Search, clean old icons, bold numbers and keywords (done for build orders).

## Ideas para más adelante

Ideas noted by Javier on 13 Nov 2026. Not started: do not implement until he asks.

**Status 15 Nov 2026:** the calculation module is built (`frontend/src/eco/`, see architecture.md) with tests and the Hybrid into Men-at-Arms test case. Variant published as build `any-hybrid-20-4-maa-fire-galleys-archers` (20+4, tag "Under Construction" shown as an orange dashed badge on the list card and the detail header; helper `underConstruction` in `data/buildOrderFilters.js`). Next: Javier reviews the variant, then the build-order-variants skill is written, then the Eco Calculator page. Design document: https://claude.ai/artifact/PmENS4GMLdv5MxHERYgTQA. Data source decided by Javier: Survivalist only (its public repo), aoe2techtree only for age ups and buildings.

1. **Build order variants by differences (main goal).** Not a full simulator: start from a build that already works and calculate only the effect of a change, because the existing build already includes the real walking times and building placement. It must answer questions such as:
   - "Can I do this build with one villager less?": resources missing or left over at the age up click, seconds the click moves earlier, and which reorganization compensates.
   - "I want constant ship production from the dock and a single archery range instead of 3 galleys and 2 archery ranges": difference in consumption per resource, villagers needed on each resource and in which steps to move them.

   Key rule: every change is calculated with all its effects, not only the obvious one. Example: one villager less means about 60 food less gathered, but also 50 food not spent on creating it (net about 10 less), and it also frees TC time that moves the click earlier and reduces what the other villagers gather until then. Results are estimates and are shown with their assumptions.

   The maths is done by a deterministic module (costs, production times, gather rates, economy upgrades). The build-orders skill uses it and returns the modified build in the standard format. First test case: Hybrid with constant ship production and 1 archery range.

2. **Eco Calculator.** Its own section of the website, equivalent to https://aoe2-de-tools.herokuapp.com/villagers-required/ (villagers required for constant production, with economy and civilization bonuses), with a better design and using the same calculation module. Data: costs and times from the aoe2techtree data we already use; gather rates measured by Survivalist (credit Survivalist on the page). To do first: find out exactly where that page gets its data.

   Gather rates (clarified by Javier on 13 Nov 2026): calculations use the effective rates (walking included) measured by Survivalist. The page shows a visible citation crediting Survivalist with a link to the tool (https://aoe2-de-tools.herokuapp.com/villagers-required/). Raw in-game rates (Age of Empires wiki on Fandom) are only a reference or fallback.
