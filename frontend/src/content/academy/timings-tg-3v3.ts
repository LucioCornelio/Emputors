// Data of the "Quick Panel" (3v3 timings) of the Team Games guide.
// Source: Panfleto_Visual_Tiempos_TG_3v3.html (Dec 2026). Texts kept exactly as written by the clan:
// edit them here, the panel (src/pages/academy/TimingsPanel.jsx) only draws them.
// Strings may use <strong>, <em> and &lt; (they are rendered as HTML).

export type Age = 'dark' | 'feudal' | 'castle' | 'imp';
export type Tier = 'meta' | 'base';

export interface ClockRow {
  time: string;      // MM:SS on the F11 clock ("34:00+" for open ended)
  shift: boolean;    // true: +25s when the map has chickens
  age: Age;
  label: string;
  flanco: string;
  pocket: string;
  team: string;
}

export const header = {
  kicker: 'Panel Rápido del Clan · Base 3v3 (1 Azul · 3 Verde · 5 Cian)',
  title: 'Los 10 Minutos Ancla del Team Game',
  subtitle: '<strong>Tabla principal = Reloj F11 (1.7x)</strong> · <strong>Avisos en Discord = Segundos Reales</strong>',
};

export const controls = {
  tiers: { meta: 'Meta (1500–1800+)', base: 'Escuela (&lt;1300)' } as Record<Tier, string>,
  chickens: 'Mapa con Pollos (+25s)',
  chickensSeconds: 25,
  roles: [
    { value: 'all', label: 'Columnas: Flanco + Pocket' },
    { value: 'flanco', label: 'Solo Flanco (Rango)' },
    { value: 'pocket', label: 'Solo Pocket (Caballería)' },
  ],
  print: 'Imprimir / PDF',
};

// Proportional age bar (12 columns in total)
export const ruler = {
  title: 'Proporción Real de una Partida (0 a 36 min F11)',
  hint: 'Fíjate en lo cortas que son las ventanas de Feudal y Early Castillos',
  ages: [
    { age: 'dark' as Age, label: 'ALTA (DARK)', cols: 3 },
    { age: 'feudal' as Age, label: 'FEUDAL', cols: 3 },
    { age: 'castle' as Age, label: 'CASTILLOS', cols: 4 },
    { age: 'imp' as Age, label: 'IMPERIAL', cols: 2 },
  ],
  // Age up times per tier. Feudal and Castle move with the chickens toggle, Imperial does not.
  times: {
    meta: { feudal: '09:00', castle: '19:30', imp: '30:30' },
    base: { feudal: '10:00', castle: '21:00', imp: '32:30' },
  } as Record<Tier, { feudal: string; castle: string; imp: string }>,
};

export const clock = {
  title: '1. Reloj Maestro Minuto a Minuto (F11)',
  legend: [
    { age: 'dark' as Age, label: 'Alta' },
    { age: 'feudal' as Age, label: 'Feudal' },
    { age: 'castle' as Age, label: 'Castillos' },
    { age: 'imp' as Age, label: 'Imperial' },
  ],
  columns: {
    time: 'Minuto F11',
    label: 'Fase / Hito',
    flanco: '🏹 Flanco (Arqueros)',
    pocket: '🐎 Pocket (Caballería)',
    team: '🤝 Regla de Equipo',
  },
};

export const rows: Record<Tier, ClockRow[]> = {
  meta: [
    { time: "05:00", shift: false, age: "dark", label: "Scouting", flanco: "Explorar espejo (<strong>04:45</strong>)", pocket: "Salir al mapa (<strong>05:15</strong> tope)", team: "Cantar oros <em>forward</em> y elegir <strong>Strong Side</strong>" },
    { time: "09:00", shift: true,  age: "feudal", label: "Pisar Feudal", flanco: "<strong>09:15</strong> Feudal (19–20p) → 1 Arquería + Herrería", pocket: "<strong>08:55</strong> Feudal (18–19p) → Establo + Hacha + Collera", team: "En el pase: empezar cierre corto con casas" },
    { time: "10:30", shift: true,  age: "feudal", label: "Fusión & +1", flanco: "<strong>+1 Flecha</strong> terminado + Cierre en cortito", pocket: "<strong>3–4 Scouts</strong> pegados a tus arqueros", team: "Strong Side: negar muros/oro · Weak Side: <strong>2 Outposts</strong>" },
    { time: "16:30", shift: true,  age: "feudal", label: "Clic Castillos", flanco: "Clicar con <strong>12–14 granjas</strong> y <strong>16+ arqueros</strong>", pocket: "Clicar con <strong>16 granjas</strong>, 8 oro y <strong>Pureza</strong>", team: "Iniciar Fase 2 de muros (<strong>Team Wall</strong>)" },
    { time: "18:00", shift: true,  age: "castle", label: "70% del Pase", flanco: "Rebalancear (11M / 8O) y avanzar ejército", pocket: "Escoltar delante a los arqueros aliados", team: "⚠️ <strong>ABORTAR salida</strong> si el rival hizo <em>Full Scouts</em>" },
    { time: "19:30", shift: true,  age: "castle", label: "Power Spike", flanco: "<strong>Ballestero +2 + Sierra</strong> al segundo 0", pocket: "<strong>+2 Defensa + 2 Establos</strong> constantes", team: "Elegir <strong>1 TC Taller Fwd</strong> / <strong>2 TCs</strong> / <strong>3 TCs</strong>" },
    { time: "22:30", shift: false, age: "castle", label: "Monjes & Piedra", flanco: "Weak Side: <strong>6 a piedra</strong> → Castillo defensivo", pocket: "<strong>Monasterio (2 monjes)</strong>: curar 12 jinetes + reliquias", team: "Cortar <em>Overstay</em>: rotar o emboscar el 1v1" },
    { time: "28:00", shift: false, age: "castle", label: "Mercados & Clic Imp", flanco: "<strong>Clic Imperial</strong> (pedir 150 oro si falta)", pocket: "Cerrar 3–4 TCs (95+ alds) y clicar Imperial", team: "Plantar <strong>Mercados en esquinas</strong> ANTES de secar oro" },
    { time: "30:30", shift: false, age: "imp", label: "Colina & Trebs", flanco: "<strong>Arbalesta +3 + Química + 3 Trebs/BBC</strong>", pocket: "<strong>Cavalier +4</strong> escoltando los lanzapiedras", team: "Tomar colina clave / borrar castillo frontal" },
    { time: "34:00+", shift: false, age: "imp", label: "Post-Imp 200p", flanco: "<strong>8–10 arquerías</strong> + 45–50 carretas (Caravana)", pocket: "<strong>12 establos forward</strong> + 50 carretas + húsares", team: "<strong>130 eco / 70 militar</strong> · Entrar recto a sus carretas" }
  ],
  base: [
    { time: "05:30", shift: false, age: "dark", label: "Telar & Mapa", flanco: "Localizar espejo + <strong>Telar</strong> antes de salir", pocket: "Localizar rivales (prohibido Fast Castle)", team: "Confirmar colores <strong>1-3-5</strong> y lados" },
    { time: "10:00", shift: true,  age: "feudal", label: "Pisar Feudal", flanco: "<strong>10:00</strong> Feudal (20–21p) → 2 Arquerías (8 en oro)", pocket: "<strong>09:50</strong> Feudal (20–21p) → Establo + Hacha", team: "Meta de iniciación: &lt;30s de Idle TC" },
    { time: "11:30", shift: true,  age: "feudal", label: "Juntarse & Muro", flanco: "<strong>+1 Flecha</strong> obligatorio antes de cruzar + cierre corto", pocket: "<strong>4–5 Scouts</strong> siempre a 5 casillas de tus arqueros", team: "Avisar 10s antes de retirar los Scouts" },
    { time: "18:00", shift: true,  age: "feudal", label: "Clic Castillos", flanco: "14 granjas + bola de arqueros viva → Clic", pocket: "16 granjas sin flotear madera → Clic", team: "En Weak Side: levantar 2.ª pared de casas" },
    { time: "19:30", shift: true,  age: "castle", label: "70% del Pase", flanco: "Preparar madera/oro para mejoras al subir", pocket: "Juntar Scouts con arqueros (o esperar tras muro)", team: "No regalar unidades sueltas antes de subir" },
    { time: "21:00", shift: true,  age: "castle", label: "Pisar Castillos", flanco: "<strong>Ballestero +2 + Sierra</strong> ANTES de meter TCs", pocket: "<strong>+2 Defensa</strong> ANTES de entrar bajo TCs rivales", team: "Weak Side: sacar <strong>1 mangonel o torre</strong>" },
    { time: "24:00", shift: false, age: "castle", label: "3 TCs & Monjes", flanco: "Subir a 3 TCs + minar piedra para castillo", pocket: "<strong>2 monjes</strong> (curar jinetes) + subir a 3 TCs", team: "Unir bases con <strong>Team Wall</strong> y doble puerta" },
    { time: "29:30", shift: false, age: "castle", label: "Mercados & Imp", flanco: "Llegar a 80+ alds y clicar Imperial", pocket: "Llegar a 90+ alds y clicar Imperial", team: "Levantar <strong>Mercados pegados a las esquinas</strong>" },
    { time: "32:30", shift: false, age: "imp", label: "Early Imperial", flanco: "<strong>Arbalesta +3 + Química + Lanzapiedras</strong>", pocket: "<strong>Cavalier / Paladín +4</strong>", team: "Empujar juntos alrededor de los lanzapiedras" },
    { time: "36:00+", shift: false, age: "imp", label: "Post-Imp 200p", flanco: "8–10 arquerías + <strong>45–50 carretas</strong>", pocket: "10 establos adelante + <strong>45–50 carretas</strong>", team: "No parar TCs en 70: llegar a <strong>125–130 pop eco</strong>" }
  ]
};

// Card 2: traffic light at ~19:30
export const trafficLight = {
  title: '2. Semáforo al Pisar Castillos (~19:30)',
  items: [
    { tag: '1 TC', tone: 'red', head: 'MATAR · Subes &gt;45s antes / Sois 2v1 / Muro blando', body: 'Flanco: <strong>2 alds Taller Forward</strong> + Balística · Pocket: <strong>3 Establos</strong>.' },
    { tag: '2 TC', tone: 'amber', head: 'PRESIÓN · Igualdad 2v2 o 1v1 con doble capa', body: 'Flanco: Balística → 2.º TC · Pocket: 2 Establos + <strong>2 Monjes</strong> + 2.º TC.' },
    { tag: '3 TC', tone: 'green', head: 'BOOM · Rival tras piedra / mangoneles sin hueco', body: 'Cerrar <em>Team Wall</em> y ganar el clic a Imperial (<strong>28:00</strong>). <em>En Weak Side: ¡nunca antes de tener mangonel/torre!</em>' },
  ],
};

// Card 3: real seconds for voice calls
export const realSeconds = {
  title: '3. Tiempos Reales en Voz (Discord)',
  distances: [
    { value: '12s', label: '1 Pantalla', note: 'Jinete (18s Arq.)' },
    { value: '25s', label: 'Pocket → Flanco', note: '~2 pantallas' },
    { value: '85s', label: 'Punta a Punta', note: 'Cruzar 3v3' },
  ],
  wallsTitle: '¿Cuánto aguanta mi muro contra 6 Jinetes?',
  walls: [
    { value: '8–10s', tone: 'red', label: 'Empalizada sola' },
    { value: '~25s', tone: 'amber', label: '1 Casa detrás' },
    { value: '~50s', tone: 'green', label: 'Mercado / Taller' },
  ],
};

// Card 4: minimap clock and handicap
export const minimapHandicap = {
  title: '4. Minimapa &amp; Hándicap',
  hours: ['12h', '3h', '6h', '9h'],
  handicap: {
    refDefault: 1540,
    allyDefault: 1050,
    refTitle: 'ELO Veterano',
    allyTitle: 'ELO Compañero',
    eloPerStep: 110,   // +5% per ~110 ELO of difference
    stepPct: 5,
    maxPct: 200,
    equalBelow: 90,    // a gap under this is "equal"
    note: 'Hándicap sala (+5% / ~110 ELO)',
    equalText: 'Igualdad real: jugar al 100%.',
    gapText: (diff: number, hc: number) => `Brecha ${diff} ELO → ${hc}% en sala (±5%).`,
  },
};

// Card 5: two lanes / L micro (Manual Maestro, Drill 5)
export const lMicro = {
  title: '5. Micro en "L" (Dos Carriles)',
  source: 'Manual Maestro · Drill 5',
  centralLane: 'Carril Central (Fijo)',
  outerLane: 'Carril Exterior (Móvil)',
  rules: [
    'Las 35 arbalestas se plantan en <strong>Stand Ground</strong> y no se mueven hacia los lados.',
    'Los 30 <em>Cavaliers</em> <strong>se abren siempre por fuera</strong> (formando una "L" a un costado de sus arbalestas, nunca cruzando por encima ni justo delante de ellas).',
  ],
};
