// Clan Roster (/clan/roster). One entry per player.
//   id         file name of the portraits in public/clan/roster/<id>_win.webp and <id>_lose.webp
//   name       name shown on the card; aka: other names (Discord, in game)
//   title      character of the portrait
//   role       optional badge (Team Captain)
//   active     false = shown under Inactive
//   bio        short description; move: signature move; opening: favourite opening
//   quote      optional catchphrase
// Text is in English, without em dashes or ellipsis.

const IMG = '/clan/roster/';
const pics = (id) => ({ win: `${IMG}${id}_win.webp`, lose: `${IMG}${id}_lose.webp` });

export const ROSTER = [
  {
    id: 'ruizk', name: 'Ruizk', aka: ['ruizcanela'], role: 'Team Captain',
    title: 'President of the Crying Club', active: true,
    bio: 'Leads the team, chairs the Crying Club and owns exactly one build order. Opponents know what is coming. It still works, unless his wall has a door nobody asked for.',
    quote: 'They got me over here.',
    move: 'The Wall Trilogy: No-Wall, Gold-Wall (the wall budget goes into something shinier) and the Hole in the Wall, which has cost him more games than any opponent.',
    opening: '22 pop double Archery Range Archers. The only one. There is no plan B.',
  },
  {
    id: 'caronte', name: 'Caronte', aka: ['Latifundios Caronte'], title: 'Lord of the Endless Walls', active: true,
    bio: 'Member of the Crying Club: apply a little pressure and the tears arrive on schedule. Walls so much land that his base qualifies as a country estate, hence his title, Latifundios Caronte.',
    quote: 'I didn\'t sleep at all.',
    move: 'The Pre-Game Excuse: every game starts with one. The classic, in use since puberty, is the lack of sleep.',
    opening: 'Drush into Fast Castle.',
  },
  {
    id: 'costalceleste', name: 'CoSTaLCeLeSTe', title: 'The Sky Blue Costalero', active: true,
    bio: 'Carries a sky blue sack, a Nazarene staff over his shoulder and enough chain mail for two. Strong enough to carry a float, too busy booming to carry his allies.',
    quote: 'They\'re here!',
    move: 'The Early Warning System: the moment a single enemy scout crosses his line of sight, the whole team hears the alarm as if an army had arrived.',
    opening: 'Scouts into a deep boom, with helping the team as an optional extra.',
  },
  {
    id: 'ersabo', name: 'ErSabo', title: 'The White Alchemist', active: true,
    bio: 'Mixes potions, mixes strategies and never stops experimenting. Once kept the whole team waiting for a team game because he would not leave a ranked match, explaining with deep philosophy: "I want to see how far I can go."',
    quote: 'All good over here.',
    move: 'The Status Report: ask him how it is going and the answer is "All good over here". Ask again two minutes later and the answer is "They got me".',
    opening: 'Militia into Men-at-Arms.',
  },
  {
    id: 'luciocornelio', name: 'LucioCornelio', aka: ['Sila "Felix"'], title: 'The Horseman of the Long Boom', active: true,
    bio: 'Rides into every game on a black horse with an economy plan for the next forty minutes. On Arena the plan is so long that the game usually ends first.',
    move: 'The Lonely Boom: builds the economy of a lifetime on Arena while his allies fight alone, and keeps booming right up to the moment he dies with it.',
    opening: 'Scouts, then boom into death.',
  },
  {
    id: 'ryzenvelos', name: 'Ryzenvelos', aka: ['Ryzen'], title: 'The Fearless Scout Master', active: true,
    bio: 'Plays with the confidence of a knight and the scouting style of a kamikaze. His scout explores the enemy Town Center from very close, and rarely comes back to tell the tale.',
    move: 'The Scout Delivery: loses the scout to the enemy Town Center, a gift the opponent never asked for.',
    opening: 'Men-at-Arms.',
  },
  {
    id: 'sarmadillo', name: 'Sarmadillo', aka: ['antoniosar69', 'Panete'], title: 'The Armadillo Admiral', active: true,
    bio: 'Curls into his armour when the early game hurts, and it always hurts. Spends the first half of the game short on villagers and the second half proving that it did not matter.',
    quote: 'Tuck those little hairs back in.',
    move: 'The Prolapse: after a long early game of damage and humiliation, he shows up in the late game with 140 units, provided his allies are still alive to see it.',
    opening: 'None. Openings are for people with plans.',
  },
  {
    id: 'squadrano', name: 'Squadrano', aka: ['pacoseno'], title: 'The Set Square Strategist', active: true,
    bio: 'Leader of la squadra, armed with a set square and riding the sine and cosine waves. Changes his mind as often as a wave changes direction.',
    move: 'To be revealed.',
    opening: 'To be revealed.',
  },
  {
    id: 'cayusbonus', name: 'CayusBonus', title: 'The Ambitious Centurion', active: false,
    bio: 'A Roman centurion with a big belly and bigger plans: officially loyal to Caesar, secretly measuring the throne.',
  },
  {
    id: 'gatherchaos', name: 'Gatherchaos', title: 'The Acrobat Engineer', active: false,
    bio: 'Juggles a light-up diabolo with one hand and wires a sphere of lights on top of his tower with the other. Never seen without his cap.',
  },
  {
    id: 'lezus', name: 'Lezus', title: 'The Unbreakable Admiral', active: false,
    bio: 'Inspired by Blas de Lezo, the admiral who kept fighting with half a body. Missing pieces were never a reason to retreat.',
  },
].map((p) => ({ ...p, ...pics(p.id) }));
