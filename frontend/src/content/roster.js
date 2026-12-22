// Clan Roster (/clan/roster). One entry per player.
//   id         file name of the portraits in public/clan/roster/<id>_win.webp
//   name       name shown on the card; aka: other names (Discord, in game)
//   title      character of the portrait
//   role       optional badge (Team Captain)
//   active     false = shown under Inactive
//   bio        short description; move: signature move; opening: favourite opening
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
    bio: 'Capitán del equipo, presidente del Club del Llanto y dueño de una sola apertura. El rival sabe lo que viene, Ruizk sabe que el rival lo sabe, y aun así sale con sus dos galerías como quien va a misa. Lo que le mata no es el rival: es su propio muro.',
    move: 'La trilogía del muro. No-wall: no hay muro. Gold-wall: el oro del muro se ha ido a otra cosa. Hole in the wall: hay muro, pero con un agujero por el que cabe el ejército enemigo entero. Esta última le ha costado más partidas que todos sus rivales juntos.',
    opening: '22 pop, doble galería, arqueros. No hay plan B. Nunca lo hubo.',
  },
  {
    id: 'caronte', name: 'Caronte', aka: ['Latifundios Caronte'], title: 'Señor de los Latifundios', active: true,
    quote: 'No he dormido nada.',
    bio: 'Antes del primer aldeano ya tiene la excusa preparada, y lleva desde la pubertad tirando de la misma. Socio de honor del Club del Llanto: le metes un poco de presión y llora como un crío. Eso sí, amuralla como un terrateniente, y por eso le llaman Latifundios Caronte.',
    move: 'La excusa previa. Se sirve antes de empezar, por si acaso. Y si al final gana, mérito doble, que no había dormido nada.',
    opening: 'Drush FC, y a cerrar con muro media comarca.',
  },
  {
    id: 'costalceleste', name: 'CoSTaLCeLeSTe', title: 'El Costalero Celeste', active: true,
    quote: '¡Ya están aquí!',
    bio: 'Costalero de cristos, con su costal celeste y su vara de nazareno al hombro. Tiene espalda para cargar con un paso entero, pero con sus aliados no carga ni de broma: él está a lo suyo, boomeando en lo más hondo de su base.',
    move: 'La sirena antiaérea. Asoma un scout enemigo por su ángulo de visión y el Discord entero se entera: "¡Ya están aquí!". Es un scout. Uno. Pero él lo vive como si llegaran los mongoles.',
    opening: 'Scouts y boom profundo, de los de no ayudar a nadie.',
  },
  {
    id: 'ersabo', name: 'ErSabo', title: 'El Alquimista Blanco', active: true,
    quote: ['Por aquí todo bien.', 'Me han follao.'],
    bio: 'Alquimista, filósofo y optimista profesional. Una vez nos tuvo a todos esperando para un TG porque no había manera de que se retirase de una ranked. Cuando le pedimos explicaciones, nos regaló filosofía profunda: "Quiero ver hasta dónde soy capaz de llegar". Hasta ahí llegó.',
    move: 'El parte de guerra. Le preguntas "¿cómo va?" y contesta, sereno: "Por aquí todo bien". Dos minutos después vuelves a preguntar: "Me han follao". No hay término medio. Nunca lo ha habido.',
    opening: 'Milicias into Men-at-Arms.',
  },
  {
    id: 'luciocornelio', name: 'LucioCornelio', aka: ['Sila "Felix"'], title: 'El Jinete del Boom Eterno', active: true,
    bio: 'Sale a caballo, con cara de emperador y una economía pensada para dentro de cuarenta minutos. En Arena el plan es tan largo que la partida termina antes que el boom. Sus aliados aprendieron hace tiempo a no esperarle.',
    move: 'El boom hasta la muerte. En Arena boomea sin ayudar a nadie mientras sus aliados se desangran solos, y no levanta la vista de la economía hasta que le entran por la puerta. Muere solo, pero muere rico.',
    opening: 'Scouts y boom into death.',
  },
  {
    id: 'ryzenvelos', name: 'Ryzenvelos', aka: ['Ryzen'], title: 'El Explorador Kamikaze', active: true,
    quote: 'Perdí el scout contra el TC.',
    bio: 'Juega con el aplomo de un caballero y explora con la prudencia de un kamikaze. Su scout no explora el mapa: va directo a saludar al TC enemigo, y de esa visita no vuelve nadie.',
    move: 'La entrega a domicilio. Scout pegado al TC rival, flechazo tras flechazo, y adiós scout. Al rival le sale gratis y a Ryzen le toca jugar a ciegas.',
    opening: 'Men-at-Arms.',
  },
  {
    id: 'sarmadillo', name: 'Sarmadillo', aka: ['antoniosar69', 'Panete'], title: 'El Almirante Armadillo', active: true,
    quote: 'Hay que meter los pelitos para adentro.',
    bio: 'No tiene apertura, no tiene plan y en la early no le queda ni dignidad: se come todos los palos y todas las humillaciones del mapa. Pero el armadillo no muere. Se enrosca y espera.',
    move: 'El prolapso. Tras una early de castigo y humillación, y corto de aldeanos hasta el final, reaparece en el late con un ejército de 140 unidades. Solo hay un problema: para entonces sus compañeros suelen estar ya muertos.',
    opening: 'Ninguna. Ni la ha tenido ni se la espera.',
  },
  {
    id: 'squadrano', name: 'Squadrano', aka: ['pacoseno'], title: 'El Estratega del Cartabón', active: true,
    bio: 'Líder de la squadra, armado con escuadra, cartabón y ondas de seno y coseno. Fuera del juego cambia de opinión cada cinco minutos; dentro, jamás: muros largos, un solo TC, una bola de arqueros que le dura toda la partida y, por supuesto, etíopes. Siempre etíopes.',
    move: 'El shotelai. Cuadre o no cuadre, venga a cuento o no, acaba haciendo shotelai.',
    opening: 'Etíopes, muros largos, un TC y bola de arqueros. Siempre.',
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
