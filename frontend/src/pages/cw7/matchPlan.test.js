// node --test src/pages/cw7/matchPlan.test.js
import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveScenarios, planACivs, effectiveRoles } from './matchPlan.js';

const match = {
  scenarios: [
    { maps: ['M1', 'M2', 'M3'], plans: {}, assigned: { M1: { P: { R: 'Franks' } }, M2: { P: { R: 'Huns' } }, M3: { P: { R: 'Mayans' } } }, players: { 'M1|R': 'Lucio' } },
    { maps: ['M1', 'M2', 'M4'], plans: {}, assigned: { M4: { P: { R: 'Franks' } } }, players: {} },
  ],
  role_edits: { 'M5|P|R': ['Huns', 'Britons', 'Franks'] },
};
const planOf = () => 'P';

test('exact scenario wins', () => {
  const r = resolveScenarios(match, ['M3', 'M2', 'M1']);
  assert.equal(r.exact, 0);
  assert.deepEqual(r.source, { M3: 0, M2: 0, M1: 0 });
});

test('unplanned map falls back to the plans and the closest scenario covers the rest', () => {
  const r = resolveScenarios(match, ['M1', 'M2', 'M5']);
  assert.equal(r.exact, null);
  assert.deepEqual(r.source, { M1: 0, M2: 0, M5: null });
});

test('a civ is Plan A on one map only, the main scenario keeps it', () => {
  const r = resolveScenarios(match, ['M4', 'M1', 'M3']);
  const pa = planACivs(match, r.source, ['M4', 'M1', 'M3'], planOf);
  assert.equal(pa.planA.M1.R, 'Franks');
  assert.equal(pa.planA.M4.R, undefined);
  assert.equal(pa.dropped[0].map, 'M4');
  assert.equal(pa.players.M1.R, 'Lucio');
});

test('match edits apply and reserved civs go to the end', () => {
  const r = resolveScenarios(match, ['M1', 'M2', 'M5']);
  const pa = planACivs(match, r.source, ['M1', 'M2', 'M5'], planOf);
  const [role] = effectiveRoles([{ role: 'R', priority: ['Goths'] }], { map: 'M5', plan: 'P', roleEdits: match.role_edits, planA: pa.planA, usedOn: pa.usedOn });
  assert.deepEqual(role.priority, ['Britons', 'Huns', 'Franks']);
  const [m1] = effectiveRoles([{ role: 'R', priority: ['Goths', 'Franks'] }], { map: 'M1', plan: 'P', roleEdits: {}, planA: pa.planA, usedOn: pa.usedOn });
  assert.deepEqual(m1.priority, ['Franks', 'Goths']);
  assert.equal(m1.planA, 'Franks');
});
