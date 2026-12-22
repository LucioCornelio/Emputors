// Clan Roster (/clan/roster). One entry per player.
//   id         file name of the portraits in public/clan/roster/<id>_win.webp
//   name       name shown on the card; aka: other names (Discord, in game)
//   title      character of the portrait
//   role       optional badge (Team Captain)
//   active     false = shown under Inactive
//   bio        short description, impersonal (no narrator, no first person)
//   move       signature move: { name (English, shown in bold), text }
//   opening    favourite opening
//   quote      optional catchphrase (string, or array of lines)
// Player texts are in Spanish with the clan's own language (Javier's call); interface labels stay in English.
// No em dashes or ellipsis.

const IMG = '/clan/roster/';
const pics = (id) => ({ win: `${IMG}${id}_win.webp` });

export const ROSTER = [
  {
    id: 'ruizk', name: 'Ruizk', aka: ['ruizcanela'], role: 'Team Captain',
    title: 'Presidente del Club del Llanto', active: true,
    quote: 'Aquí me han follao.',
    bio: 'Capitán del equipo, presidente del Club del Llanto y fiel a una sola apertura, con la lealtad de quien sigue a un equipo que baja todos los años. El rival sabe lo que viene; Ruizk sabe que el rival lo sabe. Y aun así, ahí van las dos galerías. Lo que le mata no es el rival: es su propio muro.',
    move: { name: 'The Wall Trilogy', text: 'No-wall: no hay muro. Gold-wall: la muralla es la mina de oro, y el rival ya ha aparcado arqueros encima. Hole in the wall: hay muro, pero con un agujero de cortesía. Las tres le han costado más partidas que todos sus rivales juntos.' },
    opening: '22 pop, doble galería, arqueros. No hay plan B. Nunca lo hubo.',
  },
  {
    id: 'caronte', name: 'Caronte', aka: ['Latifundios Caronte'], title: 'Señor de los Latifundios', active: true,
    quote: 'No he dormido nada.',
    bio: 'Perro ladrador de WhatsApp: entre semana es el mejor, reta a quien haga falta y pregunta quién se atreve con él. Llega el día del partido, deja de ladrar y entra en fase excusa. Socio de honor del Club del Llanto, rompe a llorar a la primera presión. Sus muros no protegen una base: escrituran una finca. De ahí Latifundios Caronte, más que un apodo, un registro de la propiedad.',
    move: { name: 'The Pre-Game Excuse', text: 'Servida antes del primer aldeano, por si acaso. La de cabecera, vigente desde la pubertad: no ha dormido nada. Si gana, mérito doble.' },
    opening: 'Drush FC, y a vallar la finca.',
  },
  {
    id: 'costalceleste', name: 'CoSTaLCeLeSTe', title: 'El Costalero Cornetero', active: true,
    quote: '¡Ya están aquí!',
    bio: 'Costalero de cristos, con su costal celeste y su vara de nazareno al hombro. Tiene espalda para cargar con un paso entero, pero con sus aliados no carga ni de broma. Está 100% centrado en la geometría de sus granjas.',
    move: { name: 'The Air Raid Siren', text: 'Asoma un scout enemigo por su ángulo de visión y todo el Discord se entera: "¡Ya están aquí!". Es un scout. Uno. Pero el toque de corneta es el de una invasión mongola.' },
    opening: 'Scouts y boom profundo, de los de no ayudar a nadie.',
  },
  {
    id: 'ersabo', name: 'ErSabo', title: 'El Alquimista Blanco', active: true,
    quote: ['Por aquí todo bien.', 'Me han follao.'],
    bio: 'Alquimista, filósofo y optimista profesional. Célebre por tener al clan entero esperando para un TG mientras se negaba a rendirse en una ranked perdida, con una justificación digna de Séneca: "Quiero ver hasta dónde soy capaz de llegar". Hasta dónde llegó, nunca se supo. El TG, desde luego, no empezó a su hora.',
    move: { name: 'War Report', text: 'Primera consulta sobre su estado: "Por aquí todo bien". Segunda consulta, dos minutos después: "Me han follao".' },
    opening: 'Milicias into Men-at-Arms.',
  },
  {
    id: 'luciocornelio', name: 'LucioCornelio', aka: ['Sila "Felix"'], title: 'El Emperador sin Ejército', active: true,
    quote: '¿Dónde está tu ejército?',
    bio: 'Llega a caballo, con pose de emperador y una economía diseñada para ganar dentro de cuarenta minutos. El pequeño detalle es que las partidas duran veinte. Pregunta a sus aliados dónde está su ejército con una inquina admirable en alguien que tampoco tiene uno.',
    move: { name: 'Boom into Death', text: 'Boomea sin ayudar a nadie mientras sus aliados se desangran solos, y no levanta la vista de la economía hasta que le entran por la puerta. Muere solo, pero muere rico.' },
    opening: 'Scouts y boom into death.',
  },
  {
    id: 'ryzenvelos', name: 'Ryzenvelos', aka: ['Ryzen'], title: 'El Scout Kamikaze', active: true,
    quote: 'Perdí el scout contra el TC.',
    bio: 'Juega con el aplomo de un caballero y explora con la prudencia de un kamikaze. Su scout no explora el mapa: va directo a presentar sus respetos al TC enemigo, y de esa visita no vuelve nadie.',
    move: { name: 'Scout Express', text: 'Envío urgente del scout al TC rival, sin acuse de recibo. Llega siempre a su destino; la vuelta no entra en el servicio.' },
    opening: 'Men-at-Arms.',
  },
  {
    id: 'sarmadillo', name: 'Sarmadillo', aka: ['antoniosar69', 'Panete'], title: 'El Almirante Armadillo', active: true,
    quote: 'Pelitos para adentro.',
    bio: 'No tiene apertura, no tiene plan y en la early no le queda ni dignidad: se come todos los palos y todas las humillaciones del mapa. Pero el armadillo no muere. Se enrosca y espera.',
    move: { name: 'The Prolapse', text: 'Tras una early de castigo y humillación, y corto de aldeanos hasta el final, reaparece en el late con un ejército de 140 unidades. Solo hay un problema: para entonces sus compañeros suelen estar ya muertos.' },
    opening: 'Ninguna. Ni la ha tenido ni se la espera.',
  },
  {
    id: 'squadrano', name: 'Squadrano', aka: ['pacoseno'], title: 'El Estratega del Cartabón', active: true,
    bio: 'Líder de la squadra, armado con escuadra, cartabón y ondas de seno y coseno. Fuera del juego cambia de opinión cada cinco minutos; dentro, jamás: muros largos, un solo TC y una bola de arqueros que le dura toda la partida.',
    move: { name: 'Shotelai', text: 'Cuadre o no cuadre, venga a cuento o no, acaba haciendo shotelai.' },
    opening: 'Etíopes, muros largos, un TC y bola de arqueros.',
  },
  {
    id: 'cayusbonus', name: 'CayusBonus', title: 'El Centurión Ambicioso', active: false,
    bio: 'Centurión romano de barriga generosa y ambición más generosa todavía. Jura lealtad al César mientras le va midiendo la silla.',
  },
  {
    id: 'gatherchaos', name: 'Gatherchaos', title: 'El Acróbata Ingeniero', active: false,
    bio: 'Con una mano hace malabares con un diábolo de luces y con la otra cablea una esfera de LEDs en lo alto de la torre. Nadie le ha visto nunca sin la gorra.',
  },
  {
    id: 'lezus', name: 'Lezus', title: 'El Almirante Mediohombre', active: false,
    bio: 'Inspirado en Blas de Lezo, el Mediohombre: tuerto, manco, cojo y sin la menor intención de retirarse.',
  },
].map((p) => ({ ...p, ...pics(p.id) }));
