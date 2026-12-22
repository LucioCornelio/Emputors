// Clan Roster (/clan/roster). One entry per player.
//   id         file name of the portraits in public/clan/roster/<id>_win.webp
//   name       name shown on the card; aka: other names (Discord, in game)
//   title      character of the portrait
//   role       optional badge (Team Captain)
//   active     false = shown under Inactive
//   bio        short description; move: signature move; opening: favourite opening
//   quote      optional catchphrase
// Player texts are in Spanish with the clan's own language (Javier's call); interface labels stay in English.
// No em dashes or ellipsis.

const IMG = '/clan/roster/';
const pics = (id) => ({ win: `${IMG}${id}_win.webp` });

export const ROSTER = [
  {
    id: 'ruizk', name: 'Ruizk', aka: ['ruizcanela'], role: 'Team Captain',
    title: 'Presidente del Club del Llanto', active: true,
    bio: 'Capitán del equipo y presidente del Club del Llanto. Tiene una sola apertura y todo el mundo sabe cuál es. Aun así funciona, hasta que el muro le juega una mala pasada.',
    quote: 'Aquí me han follao.',
    move: 'La trilogía del muro: no-wall, gold-wall (el oro del muro se va a otra cosa) y hole in the wall, el agujero que le ha hecho perder más partidas que cualquier rival.',
    opening: '22 pop doble galería de tiro, arqueros. La única. No hay plan B.',
  },
  {
    id: 'caronte', name: 'Caronte', aka: ['Latifundios Caronte'], title: 'Señor de los Latifundios', active: true,
    bio: 'Miembro de pleno derecho del Club del Llanto: en cuanto recibe un poco de presión, llora. Famoso por sus muros, que cierran tanto terreno que su base parece un cortijo, de ahí lo de Latifundios Caronte.',
    quote: 'No he dormido nada.',
    move: 'La excusa previa: cada partida empieza con una. La más usada, desde la pubertad, es que no ha dormido nada.',
    opening: 'Drush FC.',
  },
  {
    id: 'costalceleste', name: 'CoSTaLCeLeSTe', title: 'El Costalero Celeste', active: true,
    bio: 'Costal celeste, vara de nazareno al hombro y cota de malla para dar y regalar. Tiene fuerza para cargar un paso entero, pero está demasiado ocupado boomeando para cargar con sus aliados.',
    quote: '¡Ya están aquí!',
    move: 'La alarma: en cuanto un scout enemigo asoma por su ángulo de visión, grita "¡ya están aquí!" como si llegara el ejército entero.',
    opening: 'Scouts y luego boom profundo, de los de no ayudar a nadie.',
  },
  {
    id: 'ersabo', name: 'ErSabo', title: 'El Alquimista Blanco', active: true,
    bio: 'Experimenta con todo. Una vez nos tuvo a todos esperando para un TG porque no se retiraba de una ranked, y lo justificó con filosofía profunda: "quiero ver hasta dónde soy capaz de llegar".',
    quote: 'Por aquí todo bien.',
    move: 'El parte de guerra: le preguntamos "¿cómo va?" y responde "por aquí todo bien". Pocos minutos después volvemos a preguntar y la respuesta es "me han follao".',
    opening: 'Milicias into Men-at-Arms.',
  },
  {
    id: 'luciocornelio', name: 'LucioCornelio', aka: ['Sila "Felix"'], title: 'El Jinete del Boom Eterno', active: true,
    bio: 'Llega a cada partida a caballo y con una economía planificada para cuarenta minutos. En Arena el plan es tan largo que la partida suele acabar antes.',
    move: 'El boom solitario: en Arena boomea sin ayudar a nadie mientras sus aliados se pegan solos, y sigue boomeando hasta que se muere con toda la economía puesta.',
    opening: 'Scouts y boom hasta la muerte.',
  },
  {
    id: 'ryzenvelos', name: 'Ryzenvelos', aka: ['Ryzen'], title: 'El Explorador Kamikaze', active: true,
    bio: 'Juega con la confianza de un caballero y explora como un kamikaze. Su scout se acerca tanto al TC enemigo que rara vez vuelve para contarlo.',
    move: '"Perdí el scout contra el TC." Un regalo que el rival nunca pidió.',
    opening: 'Men-at-Arms.',
  },
  {
    id: 'sarmadillo', name: 'Sarmadillo', aka: ['antoniosar69', 'Panete'], title: 'El Almirante Armadillo', active: true,
    bio: 'No tiene ningún tipo de apertura. Recibe palos y humillación toda la early, llega corto de aldeanos al late y aun así se presenta a la batalla.',
    quote: 'Hay que meter los pelitos para adentro.',
    move: 'El prolapso: después de comerse todo el daño y la humillación de la early, aparece en el late con un ejército de 140 unidades, si sus compañeros no han muerto antes.',
    opening: 'Ninguna.',
  },
  {
    id: 'squadrano', name: 'Squadrano', aka: ['pacoseno'], title: 'El Estratega del Cartabón', active: true,
    bio: 'Líder de la squadra, con escuadra, cartabón y ondas de seno y coseno. Muros largos, un solo TC y una bola de arqueros que le dura toda la partida. Siempre etíopes.',
    move: 'El shotel: cuadre o no cuadre, siempre acaba haciendo shotelai.',
    opening: 'Etíopes, muros largos, un TC y bola de arqueros.',
  },
  {
    id: 'cayusbonus', name: 'CayusBonus', title: 'El Centurión Ambicioso', active: false,
    bio: 'Centurión romano con barriga y muchas ambiciones: oficialmente leal al César, en secreto conspirando para quitarle el puesto.',
  },
  {
    id: 'gatherchaos', name: 'Gatherchaos', title: 'El Acróbata Ingeniero', active: false,
    bio: 'Hace malabares con un diábolo de luces con una mano y cablea una esfera de LEDs en lo alto de su torre con la otra. Nunca se quita la gorra.',
  },
  {
    id: 'lezus', name: 'Lezus', title: 'El Almirante Mediohombre', active: false,
    bio: 'Inspirado en Blas de Lezo, el almirante que siguió peleando con medio cuerpo. Que le faltaran piezas nunca fue motivo para retirarse.',
  },
].map((p) => ({ ...p, ...pics(p.id) }));
