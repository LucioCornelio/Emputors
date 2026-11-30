// Match plan for the Execution Draft: brings a Civ Planner match (cw7_civ_scenarios) into the
// live civ draft. Pure functions, no React.
//
// - The scenario is chosen by the maps of the draft: a scenario with exactly the same maps wins.
//   Otherwise every map takes the scenario that shares the most maps with the draft (ties: first
//   scenario). A map planned in no scenario keeps its existing plan from Plan Creator.
// - Plan A civ of a role = the civ assigned in the Civ Planner for that map, plan and role. It
//   leads the role's priority list. A civ is Plan A on one map only: maps of the scenario that
//   covers most of the draft keep theirs.
// - Roles without a Plan A civ push the Plan A civs of the other maps to the end of their list,
//   so an unplanned map is filled around what the planned maps already need.
// - Match-only list edits (role_edits, key map|plan|role) replace the Plan Creator list.

export const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const scenarioLetter = (i) => LETTERS[i] || String(i + 1);

const sameMaps = (a, b) => a.length === b.length && a.every(m => b.includes(m));

// Which scenario each map of the draft comes from. forcedIdx (number) uses that scenario only.
export function resolveScenarios(match, maps, forcedIdx = null) {
    const scenarios = (match?.scenarios || []).map((sc, idx) => ({ sc, idx, maps: sc?.maps || [] }));
    const source = {};
    let exact = null;
    if (forcedIdx !== null && scenarios[forcedIdx]) {
        const f = scenarios[forcedIdx];
        maps.forEach(m => { source[m] = f.maps.includes(m) ? f.idx : null; });
        return { source, exact: sameMaps(f.maps, maps) ? f.idx : null };
    }
    const ex = scenarios.find(s => maps.length > 0 && sameMaps(s.maps, maps));
    if (ex) {
        maps.forEach(m => { source[m] = ex.idx; });
        return { source, exact: ex.idx };
    }
    const overlap = (s) => s.maps.filter(m => maps.includes(m)).length;
    const ranked = [...scenarios].sort((a, b) => overlap(b) - overlap(a) || a.idx - b.idx);
    maps.forEach(m => {
        const hit = ranked.find(s => s.maps.includes(m));
        source[m] = hit ? hit.idx : null;
    });
    return { source, exact };
}

// Plan suggested for each map by its scenario (only maps whose scenario names a valid plan).
export function scenarioPlans(match, source, draftPlans) {
    const plans = {};
    Object.entries(source).forEach(([map, idx]) => {
        if (idx === null) return;
        const p = match.scenarios[idx]?.plans?.[map];
        if (p && draftPlans[map]?.[p]) plans[map] = p;
    });
    return plans;
}

// Plan A civs per map and role for the chosen plans, with no civ used twice.
export function planACivs(match, source, maps, planOf) {
    const planA = {};
    const players = {};
    const usedOn = {};
    const dropped = [];
    // Maps of the scenario that covers most of the draft claim their Plan A civs first
    const count = {};
    maps.forEach(m => { const i = source[m]; if (i !== null && i !== undefined) count[i] = (count[i] || 0) + 1; });
    const rank = (m) => (source[m] === null || source[m] === undefined) ? [Infinity, Infinity] : [-count[source[m]], source[m]];
    const ordered = [...maps].sort((a, b) => { const ra = rank(a), rb = rank(b); return ra[0] - rb[0] || ra[1] - rb[1]; });
    ordered.forEach(map => {
        planA[map] = {};
        players[map] = {};
        const idx = source[map];
        if (idx === null || idx === undefined) return;
        const sc = match.scenarios[idx] || {};
        const plan = planOf(map);
        Object.entries(((sc.assigned || {})[map] || {})[plan] || {}).forEach(([role, civ]) => {
            if (!civ) return;
            if (usedOn[civ]) { dropped.push({ civ, map, role, keptOn: usedOn[civ] }); return; }
            usedOn[civ] = map;
            planA[map][role] = civ;
        });
        Object.entries(sc.players || {}).forEach(([key, name]) => {
            const [m, role] = key.split('|');
            if (m === map && String(name || '').trim()) players[map][role] = String(name).trim();
        });
    });
    return { planA, players, usedOn, dropped };
}

// Roles of a map as the draft uses them: match edits applied, Plan A civ first, Plan A civs of
// other maps moved to the end of roles that have no Plan A civ.
export function effectiveRoles(roles, { map, plan, roleEdits, planA, usedOn }) {
    return (roles || []).map(r => {
        const edit = roleEdits?.[`${map}|${plan}|${r.role}`];
        let priority = Array.isArray(edit) ? [...edit] : [...(r.priority || [])];
        const a = planA?.[map]?.[r.role] || null;
        if (a) {
            priority = [a, ...priority.filter(c => c !== a)];
        } else if (usedOn) {
            const reserved = priority.filter(c => usedOn[c] && usedOn[c] !== map);
            priority = [...priority.filter(c => !reserved.includes(c)), ...reserved];
        }
        return { ...r, priority, planA: a, edited: Array.isArray(edit) };
    });
}
