import React, { useState, useEffect, useMemo } from 'react';
import {
  Shield,
  Swords,
  AlertTriangle,
  Ban,
  Check,
  X,
  GitBranch,
  ChevronRight,
  Pickaxe,
  Compass,
  Crosshair,
  Map as MapIcon,
  Trophy,
  Coins,
  Eye,
  Wheat,
  Home,
  Flame,
  Zap,
  Target,
  Layers,
  Filter,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
  LabelList,
} from 'recharts';

/**
 * ============================================================================
 * MAPUCHE_CONFIG: MANUAL MAESTRO MAPUCHE (AoE2: DE)
 * Todos los números salen de la Guía Maestra Mapuche. Edita aquí costes,
 * tiempos o textos tras un parche o un entrenamiento: el JSX no cambia.
 * Tonos: emerald = fortaleza, sky = info/tempo, amber = condicional, rose = STOP.
 * ============================================================================
 */
const MAPUCHE_CONFIG = {
  meta: {
    civ: 'MAPUCHE',
    subtitle: 'MANUAL MAESTRO AoE2: DE',
    scope: 'Cualquier nivel · Cualquier mapa',
  },

  tabs: [
    { id: 1, label: 'Identidad y Economía', icon: 'Compass' },
    { id: 2, label: 'Aperturas y Victoria', icon: 'Trophy' },
    { id: 3, label: 'Arsenal y Matemáticas', icon: 'Swords' },
    { id: 4, label: 'Árbol de Decisiones', icon: 'GitBranch' },
    { id: 5, label: 'STOP y Matriz', icon: 'AlertTriangle' },
  ],

  // ==========================================================================
  // PESTAÑA 1: IDENTIDAD Y ECONOMÍA
  // ==========================================================================
  blindSpots: [
    { badge: 'SIN ESTABLO', tone: 'rose', detail: 'Sin Scout/Light Cav/Hussar ni Knights. Sin Bloodlines, Husbandry ni Barding (Scale/Chain/Plate).' },
    { badge: 'SIN REDENCIÓN', tone: 'rose', detail: 'Monjes sin Redemption, Block Printing, Illumination ni Fervor: nunca convierten asedio ni edificios.' },
    { badge: 'SIN SQUIRES', tone: 'amber', detail: 'Sin Squires ni línea de Milicia: Champi a 1,10 y Piquero a 1,0 (un 10% más lentos).' },
    { badge: 'SIN ARBALESTER / BRACER / THUMB RING', tone: 'amber', detail: 'Tampoco Parthian, CA ni Hand Cannoneer. El Xbow caduca: escala con Elite Bolas, Elite Skirm y Slinger.' },
    { badge: 'SIN BBC / SIEGE ONAGER / SIEGE RAM', tone: 'amber', detail: 'Sí: Onager, Heavy Scorpion, Capped Ram, Trebuchet, Siege Engineers y Bombard Tower.' },
    { badge: 'ECO Y MUELLE', tone: 'sky', detail: 'Solo faltan Two-Man Saw y Guilds. Muelle 20/23: sin Dry Dock, Shipwright, Heavy Demo ni Incendiaries.' },
  ],

  structuralRule: {
    title: 'REGLA ESTRUCTURAL MAESTRA',
    headline: 'El Castillo (Kona) ES simultáneamente tu Establo y tu Redención.',
    subtext:
      'Sin caballería de Establo, sin Redención y sin Squires: una Edad de los Castillos larga sin planificar los 650 de piedra te deja indefenso ante 3–4 Mangonels o Scorpions escoltados por unidades a distancia.',
  },

  stoneClock: [
    { tag: 'PIEDRA INICIAL', value: '200 → faltan 450', sub: 'Castillo = 650S', tone: 'sky' },
    { tag: 'RITMO POR ALDEANO', value: '~21,6/min', sub: '~24,8/min con Stone Mining', tone: 'sky' },
    { tag: 'DISPARADOR', value: '5 ald. · 19:30–20:00', sub: 'Castillo en ~3,5 min → min 23:00–23:30', tone: 'emerald' },
    { tag: 'SPIKE DE KONAS', value: '8–10 en 2:00', sub: '14 s por Kona desde 1 Castillo', tone: 'emerald' },
  ],

  engine: [
    { icon: 'Wheat', label: 'Bayas +25%', value: '937,5F en 6 arbustos', detail: '+187,5F gratis sobre 750F: retrasa ~3 granjas en Feudal (180W) o acelera Fast Castle.', tone: 'emerald' },
    { icon: 'Home', label: 'Asentamiento', value: '125W · 3x3 · +5 pob.', detail: 'Depósito universal, 40 s. Cuenta como los 2 edificios para Feudal. Ahorra 20 s de aldeano frente a Campamento + Casa.', tone: 'emerald' },
    { icon: 'Layers', label: 'Trash desde Asentamiento', value: '2,15x / 1,6125x / 1,0x', detail: 'Lancero y Hostigador. Feudal 47,3 s / 55,9 s · Castillos 35,5 s · Imperial 22 s.', tone: 'sky' },
    { icon: 'Shield', label: 'HP extra', value: '+5 / +10 / +15 HP', detail: 'Infantería, Honderos y Hostigadores en Feudal / Castillos / Imperial.', tone: 'emerald' },
    { icon: 'Coins', label: 'Botín montado', value: '+3G por baja militar', detail: 'Unidades montadas. No cuenta aldeanos ni edificios.', tone: 'amber' },
    { icon: 'Eye', label: 'Castillos revelados', value: 'Castillos enemigos visibles', detail: 'En cuanto terminan: sin sorpresas de Castle drop.', tone: 'sky' },
    { icon: 'Eye', label: 'Bonus de equipo', value: '+2 LoS', detail: 'Líneas de Lancero y Hostigador (Skirm LoS 8→9).', tone: 'sky' },
    { icon: 'Flame', label: 'Malón (UT Castillos)', value: '300F 350G · 40 s', detail: 'Bolas, Slingers y Skirms: 30% de daño perforante. El slow -15% del Bolas afecta a todo lo que atraviesa.', tone: 'emerald' },
    { icon: 'Coins', label: 'Butalmapu (UT Imperial)', value: '500F 450G · 45 s', detail: '-15% a UUs de Castillo de todo el equipo y a Bolas: Elite Bolas 43W 47G, Elite Kona 55F 34G.', tone: 'emerald' },
  ],

  // ==========================================================================
  // PESTAÑA 2: APERTURAS Y CONDICIONES DE VICTORIA
  // ==========================================================================
  openings: [
    {
      id: 'open',
      label: 'Abiertos',
      maps: 'Arabia · Atacama · Dry Arabia · Serengeti',
      tone: 'amber',
      variants: [
        {
          code: 'A1',
          name: 'Galería estándar → Archers o puente a Bolas',
          pop: '19–20 pop Feudal',
          execution: '6 ovejas → 3–4 madera (1.er Asentamiento) → jabalíes + 4–5 bayas (2.º Asentamiento). Cuartel durante la subida, Galería al llegar.',
          units: 'Presión: 2 Galerías de Archers + Fletching. Contra Scouts: 1 Galería + Herrería + 1–2 Spearmen y muros cortos.',
          castle: 'Pico de Xbow temprano y transición a Bolas o Castillo + Konas (nunca Xbow a Imperial). Contra caballería: 2 Galerías de Bolas + Bodkin.',
        },
        {
          code: 'A2',
          name: 'Presión Champi Scout / Runner',
          pop: 'Pre-Mill o Feudal temprano',
          execution: '1 Asentamiento ya habilita el clic a Feudal: Cuartel en Alta Edad Media y 2–3 Champi Scouts (50F 25G, +2 vs caballería en Dark Age, construyen Outposts).',
          units: 'Champi Runner al pisar Feudal: 45 HP, 5 atk, 0/2, vel. 1,10. Gana a arqueros tempranos.',
          castle: 'Forzar muros, castigar arqueros y transicionar a Galería o Fast-ish Castle.',
        },
      ],
    },
    {
      id: 'semi',
      label: 'Semi-cerrados',
      maps: 'Hideout · Crownwood · Fortified Clearing · Lombardía',
      tone: 'emerald',
      variants: [
        {
          code: 'B1',
          name: 'Defensa de Asentamientos (Zero-Barracks Early Feudal)',
          pop: '27–29 aldeanos al clic a Castillos',
          execution: 'Pasos estrechos cerrados con empalizadas y casas. Las 350W de Cuartel + Galería van a granjas tempranas.',
          units: 'Si presionan tus muros: 1–2 Spearmen (50 HP) o 2–4 Skirmishers (35 HP) desde los Asentamientos.',
          castle: 'Cuartel + Galería (o Herrería + Mercado) justo antes de Castillos: llegas 25–40 s antes que un Feudal militar estándar, con Bolas o Konas.',
        },
      ],
    },
    {
      id: 'closed',
      label: 'Cerrados',
      maps: 'Arena · Fortress',
      tone: 'sky',
      variants: [
        {
          code: 'C1',
          name: 'Fast Castle control de reliquias',
          pop: 'Fast Castle',
          execution: 'Spearmen de Asentamientos + Slingers (0 oro, +4 vs Monjes, +2 resistencia a conversión) o Champi con Outposts vigilando reliquias.',
          units: 'Monjes propios con Sanctity y Atonement contra Light Cav, Eagles o Monks rivales.',
          castle: 'Control de reliquias y transición a Konas.',
        },
        {
          code: 'C2',
          name: 'Fast Castle Boom (3 TCs) + lectura de Castillos',
          pop: 'Fast Castle 3 TCs',
          execution: 'Ves cada Castillo rival en cuanto se termina: sabes si prepara Castle drop en tu muro o lo puso atrás.',
          units: 'Boom seguro y piedra para 1–2 Castillos propios (Malón + Butalmapu).',
          castle: 'Early Imperial con Trebuchets + Elite Bolas / Elite Konas.',
        },
      ],
    },
    {
      id: 'water',
      label: 'Híbridos y Agua',
      maps: 'Four Lakes · Mediterranean · Islands',
      tone: 'sky',
      variants: [
        {
          code: 'D1',
          name: 'Muelle + Bayas +25%',
          pop: 'Agua',
          execution: 'El ahorro de aldeano del Asentamiento (125W con población) y las bayas +25% pagan la comida de aldeanos mientras la madera va a Pesqueros y Galeras/Brulotes.',
          units: 'Tarde: Galleon + Carrack (Blast Furnace +4 melee) + Catapult Galleon (225W 100G, 140 HP, rango 12, 13 con Siege Engineers, sin Chemistry).',
          castle: 'En tierra, raid con Bolas Riders.',
        },
      ],
    },
  ],

  winConditions: [
    {
      code: 'WC1',
      title: 'Snowball móvil y oro en Castillos',
      tone: 'emerald',
      formula: 'Bolas -15% slow + Konas + 3G/baja',
      how: '2 Galerías de Bolas con Bodkin + Ballistics. 5 aldeanos a piedra en min 19:30–20:30 → Castillo en min 23:00–24:00 y Konas.',
      why: 'Contra Mapuche no se puede huir: una salva de boleadoras frena al ejército y los Konas lo limpian entero, con +3G por baja.',
    },
    {
      code: 'WC2',
      title: 'Deathball perforante imperial',
      tone: 'sky',
      formula: 'Elite Bolas 43W 47G rango 7 + Elite Kona 55F 34G / Halb + Malón + Butalmapu + Trebs',
      how: '25–35 Elite Bolas (arm. 3/6, 30% perforante) + pantalla de Elite Konas (145 HP, 0/5) o Halberdiers (75 HP) + 3–4 Trebuchets.',
      why: 'El Elite Bolas pasa de rango 4 a 5 y llega a 7 con Bodkin (como un Heavy CA con Bracer). Malón ralentiza y desangra toda la formación.',
    },
    {
      code: 'WC3',
      title: 'Triángulo trash 0 oro (Late Imperial)',
      tone: 'amber',
      formula: 'Halb 75 HP + Elite Skirm 50 HP + Slinger 50 HP · Malón · 22 s',
      how: 'Halb contra Hussar/caballería, Elite Skirm con Malón contra arqueros/CA, Slinger (50F 25W) contra Champions y para snipear Trebs, Onagers y BBC (+3 vs asedio).',
      why: 'Producción a 22 s desde todos los Asentamientos, anclada con Bombard Towers en colinas y sabiendo dónde está cada Castillo enemigo.',
    },
    {
      code: 'WC4',
      title: 'Multiplicador de Team Games',
      tone: 'sky',
      formula: 'Butalmapu -15% a UUs de Castillo aliadas + 2 LoS',
      how: 'Flank o pocket móvil que sobrevive a Imperial e investiga Butalmapu.',
      why: 'Abarata Mangudai, Conquistador, Monaspa o Cañón de Salvas aliados y decide el Imperial tardío de comercio.',
    },
  ],

  // ==========================================================================
  // PESTAÑA 3: ARSENAL Y MATEMÁTICAS
  // castle = Edad de los Castillos; imp = Imperial con Élite y Butalmapu.
  // ==========================================================================
  units: [
    {
      id: 'bolas',
      name: 'Bolas Rider',
      building: 'Galería',
      tone: 'sky',
      castle: { cost: '50W 55G', time: '34 s', hp: '55', atk: '6 (7 máx.) · +2 vs Cab/Camellos y Arietes', arm: '0/1', rng: '4 (6 máx.)', spd: '1,45' },
      imp: { cost: '43W 47G (Butalmapu)', time: '28 s', hp: '65', atk: '9 máx. · +3 vs Cab/Camellos', arm: '3/6 máx.', rng: '7 máx.', spd: '1,50' },
      key: 'Cada 30 s tiro cargado +2 (+3) atk y -15% vel. durante 10 s (no vs asedio). +3G/baja. Malón 30%.',
      trap: {
        title: 'Trampa del tooltip: Bolas PIERDE 0–10 contra CA mejorados',
        detail: 'Bonus y slow anulan caballería melee, no el DPS a rango 6. A 2.000 rec.: 19 Bolas (1.045 HP, 2,0 s, 90% prec., 11,1 tiros = 20,2 s por CA) contra 20 CA FU (1.400 HP, +34%, 1,8 s, 100% prec., 11 flechas = 18,0 s por Bolas, 1,54 vs 1,45). Quedan ~7/20 CA vivos. Solo antes de Bloodlines + Thumb Ring las Bolas empatan.',
      },
      si: [
        'Contra caballería y camellos: bonus +2/+3 y slow -15%.',
        'Raidear madera/oro rival mientras su push avanza a 0,6.',
        'Frenar ejércitos para que los Konas los envuelvan.',
      ],
      no: [
        'Tiroteo directo contra CA mejorados: pierden 0–10 a igualdad de recursos.',
        'Contra Mangonels: 1 de daño (50 tiros) y la carga no se activa vs asedio.',
        'De frente sin pantalla contra 40 Arbalesters (rango 8 vs 7).',
        'Contra Genoese Crossbowmen o Rattan Archers.',
      ],
    },
    {
      id: 'kona',
      name: 'Kona',
      building: 'Castillo',
      tone: 'emerald',
      castle: { cost: '65F 40G', time: '14 s', hp: '125', atk: '9 (11 máx.) · +1 por 15% de vida perdida (hasta +6)', arm: '0/3 (fija)', rng: 'Melee', spd: '1,55' },
      imp: { cost: '55F 34G (Butalmapu)', time: '14 s (10,5 s Conscription)', hp: '145', atk: '11 (15 máx.) · hasta 21 con la pasiva', arm: '0/5 (fija)', rng: 'Melee', spd: '1,55' },
      key: '+5 vs Pólvora. +3G/baja. Corre más que el CA (1,55 vs 1,54). Sobrevive 3 impactos centrales de Mangonel (120 < 125).',
      si: [
        'Romper 3–4 Mangonels escoltados por Mass CA (4 golpes cada uno).',
        'Contra pólvora: Hand Cannoneers, Janissaries, Conquistadors, Organ Guns.',
        'Contra Eagles Mayas de 100 HP en melee.',
      ],
      no: [
        'Esperar el Castillo sin plan de piedra a min 19:30.',
        'Plantar el Castillo en la cara de los Mangonels.',
      ],
    },
    {
      id: 'champi',
      name: 'Línea Champi',
      building: 'Cuartel',
      tone: 'amber',
      castle: { cost: '50F 25G', time: '26 s (Warrior)', hp: '65', atk: '9 · +3 vs Asedio, +2/+3 Edificios', arm: '0/3 (2/5 con Herrería)', rng: 'Melee', spd: '1,10' },
      imp: { cost: '50F 25G', time: '21 s (Élite)', hp: '80', atk: '11 (15 máx.)', arm: '3/8 máx.', rng: 'Melee', spd: '1,10' },
      key: 'Mejoras: Runner 120F 60G (40 s), Warrior 150F 175G (50 s), Élite 650F 450G (50 s). Construye Outposts (25W 5S).',
      si: [
        'Emergencia sin Castillo: romper Mangonels adelantados en Staggered (4 golpes).',
        'Comerse un piedrazo central (queda a 27 HP) y llegar al asedio.',
        'Contra Genoese o Rattan Archers (3/8 en Imperial).',
      ],
      no: [
        'Perseguir CA en campo abierto (1,10 vs 1,54, sin Squires).',
        'Sustituir al Castillo como plan principal anti-asedio.',
      ],
    },
    {
      id: 'slinger',
      name: 'Slinger (Hondero)',
      building: 'Galería',
      tone: 'sky',
      castle: { cost: '50F 25W (0G)', time: '25 s', hp: '45', atk: '6 máx. · +4 Inf, +4 Monjes, +3 Asedio', arm: '0/0', rng: '7 máx. (mín. 1)', spd: '0,96' },
      imp: { cost: '50F 25W (0G)', time: '25 s', hp: '50', atk: '7 máx.', arm: '3/4 máx.', rng: '7 (mín. 1)', spd: '0,96' },
      key: 'Sin versión Élite. +2 resistencia a conversión. Malón. 3 de daño neto a Mangonel: 17 pedradas.',
      si: [
        'Contra infantería, Champions y Monk + Siege push (0 oro).',
        'Snipear Trebs, Onagers y BBC en trash war.',
        'Asedio suelto o escoltado por infantería.',
        'Contra Huskarls y Ghulams: +4 vs infantería, les gana.',
      ],
      no: [
        'Contra CA/Arqueros + varios Mangonels: muere en 8 flechas de CA.',
      ],
    },
    {
      id: 'skirm',
      name: 'Elite Skirmisher',
      building: 'Galería y Asentamiento',
      tone: 'emerald',
      castle: { cost: '25F 35W (0G)', time: '22 s (Asent. 35,5 s)', hp: '45', atk: '5 máx. · +4 Arqueros, +4 Lanceros, +2 CA', arm: '2/6 con Herrería', rng: '7 (mín. 1)', spd: '0,96' },
      imp: { cost: '25F 35W (0G)', time: '22 s (Asent. 22 s)', hp: '50', atk: '6 máx.', arm: '3/8 máx.', rng: '7 (mín. 1)', spd: '0,96' },
      key: '+2 LoS de equipo. Malón 30%. Recibe 1 de daño por flecha de Crossbowman.',
      si: [
        'Contra Crossbowmen y CA en Early Castle.',
        'Pantalla delante de los Bolas contra Xbow + caballería.',
        'Pata anti-arquero del triángulo trash 0 oro.',
      ],
      no: [
        'De frente contra 3–4 Mangonels: 1 de daño al asedio, 50 tiros.',
      ],
    },
    {
      id: 'pike',
      name: 'Pikeman / Halberdier',
      building: 'Cuartel y Asentamiento',
      tone: 'amber',
      castle: { cost: '35F 25W (0G)', time: '22 s (Asent. 35,5 s)', hp: '65', atk: '4 · +22 Cab, +18 Camellos, +25 Elefantes', arm: '0/0', rng: 'Melee', spd: '1,00' },
      imp: { cost: '35F 25W (0G)', time: '22 s (Asent. 22 s)', hp: '75', atk: '6 (10 máx.) · +32 Cab, +26 Camellos, +28 Elefantes', arm: '3/4 máx.', rng: 'Melee', spd: '1,00' },
      key: '+2 LoS de equipo. Producción local en cada Asentamiento contra raids.',
      si: [
        'Contra Knights, Paladins, Steppe Lancers y Camellos.',
        'Contra Shrivamsha Riders (anulan el slow) y Savars / Hauberk Cavaliers.',
        'Contra elefantes junto a Monjes con Sanctity + Theocracy.',
      ],
      no: [
        'Investigar Pikeman contra Crossbowmen + Caballería: los Xbow los derriten.',
      ],
    },
    {
      id: 'galleon',
      name: 'Catapult Galleon',
      building: 'Muelle',
      tone: 'sky',
      naval: true,
      castle: { cost: '225W 100G', time: 'Muelle', hp: '140', atk: 'Asedio naval', arm: 'Naval', rng: '12', spd: 'Naval' },
      imp: { cost: '225W 100G', time: 'Muelle', hp: '140', atk: 'Asedio naval', arm: 'Naval', rng: '13 (Siege Engineers)', spd: 'Naval' },
      key: 'No necesita Chemistry para desbloquearse. Va con Galleon + Carrack (Blast Furnace +4 melee).',
      si: ['Agua tardía junto a Galleons y Carracks.', 'Atacar costa a rango 12–13.'],
      no: ['Contar con Dry Dock, Shipwright, Heavy Demo o Incendiaries: no existen.'],
    },
  ],

  charts: {
    survival: {
      caBodkin: {
        label: 'Flechas CA Bodkin',
        unitLabel: 'flechas',
        note: 'Castillos: CA con Bodkin = 8 de ataque. Mayor = mejor.',
        data: [
          { unit: 'Kona', value: 25, color: '#10b981', formula: '125 HP / (8 - 3) = 25 flechas', verdict: 'Eje anti CA + Mangonel.' },
          { unit: 'Elite Skirm', value: 23, color: '#38bdf8', formula: '45 HP / (8 - 6) = 22,5 → 23 flechas', verdict: 'Aguanta bien contra CA solos.' },
          { unit: 'Champi', value: 22, color: '#f59e0b', formula: '65 HP / (8 - 5) = 21,7 → 22 flechas', verdict: 'Solo para romper asedio.' },
          { unit: 'Slinger', value: 8, color: '#f43f5e', formula: '45 HP / (8 - 2) = 7,5 → 8 flechas', verdict: 'STOP contra CA + Mangonels.' },
        ],
      },
      arbalester: {
        label: 'Flechas Arbalester FU',
        unitLabel: 'flechas',
        note: 'Imperial: Arbalester con todas las mejoras = 10 de ataque. Mayor = mejor.',
        data: [
          { unit: 'Elite Champi', value: 40, color: '#10b981', formula: '80 HP / (10 - 8) = 40 flechas', verdict: 'Muro contra arqueros.' },
          { unit: 'Elite Kona', value: 29, color: '#10b981', formula: '145 HP / (10 - 5) = 29 flechas', verdict: 'Resistencia oculta: 0/5 de serie.' },
          { unit: 'Elite Skirm', value: 25, color: '#38bdf8', formula: '50 HP / (10 - 8) = 25 flechas', verdict: 'Counter natural del Arbalester.' },
          { unit: 'Elite Bolas', value: 17, color: '#f59e0b', formula: '65 HP / (10 - 6) = 16,25 → 17 flechas', verdict: 'Nunca de frente sin pantalla.' },
          { unit: 'Halberdier', value: 13, color: '#f43f5e', formula: '75 HP / (10 - 4) = 12,5 → 13 flechas', verdict: 'Solo contra caballería.' },
          { unit: 'Slinger', value: 9, color: '#f43f5e', formula: '50 HP / (10 - 4) = 8,3 → 9 flechas', verdict: 'No contra arqueros en masa.' },
        ],
      },
      mangonel: {
        label: 'HP tras 1 Mangonel',
        unitLabel: 'HP',
        note: 'HP restante tras 1 impacto central de Mangonel (40 de daño melee). Mayor = mejor.',
        data: [
          { unit: 'Kona', value: 85, color: '#10b981', formula: '125 - (40 - 0) = 85 HP', verdict: 'Aguanta 3 impactos seguidos.' },
          { unit: 'Champi', value: 27, color: '#f59e0b', formula: '65 - (40 - 2) = 27 HP', verdict: 'Llega al Mangonel en Staggered.' },
          { unit: 'Pikeman', value: 25, color: '#f59e0b', formula: '65 - (40 - 0) = 25 HP', verdict: 'No es una unidad anti-asedio.' },
          { unit: 'Bolas Rider', value: 15, color: '#f43f5e', formula: '55 - (40 - 0) = 15 HP', verdict: 'Raidea, no pelees bajo Mangonel.' },
          { unit: 'Elite Skirm', value: 5, color: '#f43f5e', formula: '45 - (40 - 0) = 5 HP', verdict: 'Staggered o fuera de rango.' },
          { unit: 'Slinger', value: 5, color: '#f43f5e', formula: '45 - (40 - 0) = 5 HP', verdict: 'Staggered o fuera de rango.' },
        ],
      },
    },
    antiMangonel: {
      unitLabel: 'golpes',
      note: 'Mangonel de 50 HP y 0/6. Menor = mejor.',
      data: [
        { unit: 'Kona', value: 4, color: '#10b981', formula: '9 + 1 Forging + pasiva de vida perdida → 4 golpes', verdict: 'Respuesta principal con Castillo.' },
        { unit: 'Champi', value: 4, color: '#10b981', formula: '9 + 1 Forging + 3 vs asedio = 13 → 4 golpes', verdict: 'Respuesta sin Castillo.' },
        { unit: 'Slinger', value: 17, color: '#f59e0b', formula: 'max(0, 6 - 6) + 3 = 3 → 17 pedradas', verdict: 'Una volea de 18–20, sin CA cerca.' },
        { unit: 'Elite Skirm', value: 50, color: '#f43f5e', formula: '5 atk vs 6 arm = 1 → 50 tiros', verdict: 'Inútil contra asedio.' },
        { unit: 'Bolas Rider', value: 50, color: '#f43f5e', formula: '7 atk vs 6 arm = 1 → 50 tiros (sin carga vs asedio)', verdict: 'Inútil contra Mangonels.' },
      ],
    },
  },

  // ==========================================================================
  // PESTAÑA 4: ÁRBOL GLOBAL DE DECISIONES
  // cat: cav | arch | ca | inf | gun | gold | map (todas en "Todos")
  // ==========================================================================
  treeFilters: [
    { id: 'all', label: 'Todos' },
    { id: 'cav', label: 'Caballería/Camellos' },
    { id: 'arch', label: 'Arqueros' },
    { id: 'ca', label: 'CA y Asedio' },
    { id: 'inf', label: 'Infantería/Monjes' },
    { id: 'gun', label: 'Pólvora/Imperial' },
    { id: 'gold', label: 'Doble Oro' },
  ],

  tree: [
    {
      id: 'start', depth: 0, cat: 'map', tone: 'sky', label: 'Inicio: lectura de mapa y rival',
      scenario: ['Arquetipo de mapa: abierto, semi-cerrado, cerrado o híbrido/agua.', 'Civ rival y su unidad principal.'],
      macro: ['Abierto: Feudal 19–20 pop (Galería o Champi Runner).', 'Semi-cerrado: muros + trash desde Asentamientos → Castillos rápido.', 'Cerrado: FC reliquias o Boom 3 TCs. Agua: bayas + Asentamientos → Muelle.'],
      response: ['Entrar en Castillos leyendo al rival para elegir rama.'],
      trap: ['Jugar Castillos largos sin plan de piedra.'],
    },
    {
      id: 'cav', depth: 0, cat: 'cav', tone: 'emerald', label: 'Caballería pesada / Lancers / Camellos',
      scenario: ['Knights → Paladin, Steppe Lancers o Camels.', 'Tu mejor emparejamiento natural.'],
      macro: ['2 Galerías de Bolas.', 'Piqueros desde Cuarteles y Asentamientos.', '2–3 Monks con Sanctity en Castillos temprano.'],
      response: ['Bolas (+2/+3 bonus, slow -15%) escoltados por Pikemen/Halberdiers (65/75 HP).', 'Contra Camellos: Piqueros delante; sufren bonus y slow y tienen 0 de armadura proyectil.'],
      trap: ['El Camel Rider gana al Bolas si llega al contacto: Piqueros siempre delante.'],
    },
    {
      id: 'cav-shriv', depth: 1, cat: 'cav', tone: 'rose', label: 'Excepción: Shrivamsha Riders',
      scenario: ['Gurjaras con Shrivamsha Riders.'],
      macro: ['Producción continua de Piqueros/Halbs desde Asentamientos.'],
      response: ['Pikemen/Halberdiers (65/75 HP) y Konas.'],
      trap: ['Su escudo absorbe el tiro cargado y anula el slow -15%.'],
    },
    {
      id: 'cav-cata', depth: 1, cat: 'cav', tone: 'rose', label: 'Excepción: Cataphracts',
      scenario: ['Bizantinos con Cataphracts.'],
      macro: ['Oro para Heavy Scorpions o masa de disparos con Malón.'],
      response: ['Bolas para frenarlos (el slow sí funciona) y rematar con Malón o Heavy Scorpions.'],
      trap: ['Niegan el bonus anticaballería de las boleadoras.'],
    },
    {
      id: 'cav-savar', depth: 1, cat: 'cav', tone: 'amber', label: 'Excepción: Savars / Hauberk Cavaliers',
      scenario: ['Savars o Hauberk Cavaliers cerrando distancia.'],
      macro: ['Halberdiers desde Cuarteles y Asentamientos.'],
      response: ['Muro de Halberdiers de 75 HP siempre delante de los Bolas.'],
      trap: ['Aguantan mucho proyectil si llegan al cuerpo a cuerpo.'],
    },
    {
      id: 'arch', depth: 0, cat: 'arch', tone: 'amber', label: 'Arqueros a pie (Xbow → Arbalester)',
      scenario: ['Civ de arqueros: Crossbowmen que irán a Arbalester + Bracer.'],
      macro: ['Early Castle: piedra mientras aguantas con Skirms + Mangonel.', 'Mid Castle: Castillo y Konas.'],
      response: ['Early: Elite Skirms (45 HP, 2/6: 1 de daño por flecha de Xbow) + 1–2 Mangonels.', 'Mid → Imp: Konas → Elite Konas (145 HP, 0/5) + Elite Skirms con Malón u Onager con Siege Engineers (rango 9).'],
      trap: ['Bolas de frente sin pantalla contra 40 Arbalesters: rango 8 contra tu 7.'],
    },
    {
      id: 'arch-uu', depth: 1, cat: 'arch', tone: 'rose', label: 'Excepción: Genoese / Rattan',
      scenario: ['Genoese Crossbowmen (bonus anticaballería masivo) o Rattan Archers (10 de armadura proyectil Élite).'],
      macro: ['Galerías de Skirms y Taller para Onagers.'],
      response: ['Elite Skirmishers + Onagers / Champi Warriors (3/8 en Imperial).'],
      trap: ['Usar Bolas contra ellos.'],
    },
    {
      id: 'ca', depth: 0, cat: 'ca', tone: 'amber', label: 'Arqueros a caballo (CA)',
      scenario: ['CA puros → CA + caballería → CA + 3–4 Mangonels.', '¿Tiene ya 3–4 Mangonels?'],
      macro: ['En cuanto confirmes Mass CA: 5 aldeanos a piedra (min 19:30–20:00).'],
      response: ['Elige la rama según los Mangonels y tu Castillo.'],
      trap: ['Retrasar la piedra.'],
    },
    {
      id: 'ca-pure', depth: 1, cat: 'ca', tone: 'sky', label: 'Fase 1: CA solos (min 19–22) · NO Bolas vs CA',
      scenario: ['CA solos o CA + Knights/Light Cav.'],
      macro: ['5 aldeanos a piedra OBLIGATORIOS (min 19:30–20:00).', 'Elite Skirms desde Galería y Asentamientos.'],
      response: ['Elite Skirms (45 HP, 0 oro, +6 de bonus total vs CA, rango 7 vs 6) + Ballistics.', 'Si ya tenías 4–6 Bolas o el rival mezcla Knights/Light Cav: úsalas solo para frenar (-15%) a esa caballería melee o raidar madera/oro.'],
      trap: ['NO masifiques Bolas para cambiar flechas con CA: con Bloodlines + Thumb Ring pierden 0–10 a igualdad de recursos.', 'Quedarte sin piedra para la Fase 2.'],
    },
    {
      id: 'ca-castle', depth: 1, cat: 'ca', tone: 'emerald', label: 'Fase 2: Mass CA + 3–4 Mangos CON Castillo',
      scenario: ['Min 23–27: Mass CA + 3–4 Mangonels y tu Castillo en pie.'],
      macro: ['Castillo (rango 10 con Bodkin) bloquea a los Mangonels (rango 7).'],
      response: ['Konas sin pausa: 8–10 en 2 min, más rápidos que el CA, 25 flechas o 3 piedrazos, 4 golpes por Mangonel.', '10–12 Bolas raidean los costados mientras su push avanza a 0,6.'],
      trap: ['Parar la producción de Konas.'],
    },
    {
      id: 'ca-nocastle', depth: 1, cat: 'ca', tone: 'rose', label: 'Fase 2: Mass CA + 3–4 Mangos SIN Castillo',
      scenario: ['Emergencia: llega el timing de Mangonels y no tienes Castillo.'],
      macro: ['Compra en el Mercado la piedra que falte.', 'Castillo en segunda línea.'],
      response: ['Bolas existentes a raidar su madera/oro para obligar al CA a volver.', 'Champi Warriors en Staggered para romper Mangonels adelantados (65 HP, 2/5, 4 golpes).'],
      trap: ['STOP: sacar Skirms, Slingers o más Bolas de frente: los tres mueren a rango 7.'],
    },
    {
      id: 'inf', depth: 0, cat: 'inf', tone: 'emerald', label: 'Infantería / choque / espejos americanos',
      scenario: ['Champions, Woads, Varangians, Temple Guards, Eagles, Champi.'],
      macro: ['Galerías de Slingers (0 oro) + Galería de Bolas.'],
      response: ['Slingers (50F 25W, +4 vs infantería, Malón) + 8–10 Bolas: el slow impide que la infantería llegue al cuerpo a cuerpo.'],
      trap: ['Ver la excepción de infantería anti-arquero.'],
    },
    {
      id: 'inf-anti', depth: 1, cat: 'inf', tone: 'rose', label: 'Excepción: Huskarls / Ghulams / Eagles 100 HP',
      scenario: ['Huskarls Godos, Ghulams Indostanos o Eagles Mayas de 100 HP.'],
      macro: ['Galerías de Slingers (0 oro) y Castillo para Konas.'],
      response: ['Huskarls y Ghulams: Slingers (+4 vs infantería) les ganan.', 'Eagles de 100 HP: Kona / Elite Kona (11+4 = 15 melee, hasta +6 por vida perdida, +3G por baja) con Champi o Slingers detrás.'],
      trap: ['Bolas Riders: ignoran casi todo su daño proyectil.'],
    },
    {
      id: 'inf-monk', depth: 1, cat: 'inf', tone: 'amber', label: 'Monk + Siege Push (Arena Smush / Fast Imp)',
      scenario: ['All-in de Monjes + asedio, o Fast Imp Monk-Treb.'],
      macro: ['2–3 Galerías de Slingers.', 'Monasterio para guerra de monjes.'],
      response: ['Slingers: +4 vs Monjes, +2 resistencia a conversión, +3 vs asedio y +4 vs los Pikemen de escolta.', 'Atonement (325G), Devotion (100F 200G), Heresy (1000G).'],
      trap: ['Gastar oro en unidades convertibles.'],
    },
    {
      id: 'gold', depth: 0, cat: 'gold', tone: 'amber', label: 'Doble unidad de oro (1 TC push)',
      scenario: ['Rival a 1 TC con dos unidades de oro.'],
      macro: ['Quédate a 1 TC. Los Asentamientos son edificios militares gratis.', 'Expande TCs solo tras frenar la primera embestida.'],
      response: ['1 unidad de oro (Bolas) + 1 counter (Skirm 45 HP o Pike 65 HP) + Monks o Mangonel.'],
      trap: ['STOP: 3 TCs ciegos al pisar Castillos.'],
    },
    {
      id: 'gun', depth: 0, cat: 'gun', tone: 'emerald', label: 'Pólvora y cañones',
      scenario: ['Hand Cannoneers, Conquistadors, Janissaries, Organ Guns, Hussite Wagons.'],
      macro: ['Castillo pronto: el Kona es tu respuesta.'],
      response: ['Konas: +5 vs pólvora, 1,55 de velocidad, 125/145 HP y 3/5 de armadura proyectil.'],
      trap: ['Pensar como Incas, Muiscas o Tupís: Mapuche no sufre aquí.'],
    },
    {
      id: 'gun-bbc', depth: 1, cat: 'gun', tone: 'amber', label: 'Pólvora + BBC',
      scenario: ['Bombard Cannons apoyando la pólvora.'],
      macro: ['Sin BBC propio ni Redemption.'],
      response: ['Flanqueo de Konas en campo abierto, o oleadas de Slingers (0 oro, +3 vs asedio) en espacios cerrados.'],
      trap: ['Arriesgar oro de frente contra el BBC.'],
    },
    {
      id: 'gun-halbso', depth: 1, cat: 'gun', tone: 'rose', label: 'Halb + Siege Onager / Heavy Scorpion',
      scenario: ['Deathball pesado cerrado, típico de mapas cerrados.'],
      macro: ['Movilidad multi-frente: Konas + Bolas rompiendo muros laterales.'],
      response: ['Si toca frente: Onager propio con Siege Engineers (rango 9) + río de Slingers dispersos con Malón.'],
      trap: ['Meterte en el embudo frontal.'],
    },
    {
      id: 'gun-eles', depth: 1, cat: 'gun', tone: 'amber', label: 'Elefantes',
      scenario: ['Battle, War o Ballista Elephants.'],
      macro: ['Asentamientos delanteros para Halberdiers.'],
      response: ['Monks (Sanctity + Theocracy) + Halberdiers (75 HP, +28 vs elefantes) + Bolas manteniendo el slow.'],
      trap: ['Dejar que lleguen sin slow.'],
    },
    {
      id: 'imp', depth: 0, cat: 'gun', tone: 'sky', label: 'Cierre en Imperial',
      scenario: ['Condición de cierre según oro, rival y mapa.'],
      macro: ['Malón + Butalmapu investigados.'],
      response: ['Elige: Deathball, anti-pólvora o Trash War.'],
      trap: ['Rendirte o maljugar el Imperial tardío sin oro.'],
    },
    {
      id: 'imp-gold', depth: 1, cat: 'gun', tone: 'emerald', label: 'Ventaja de oro / tempo: Deathball',
      scenario: ['Tienes ventaja de oro o de tempo.'],
      macro: ['Butalmapu: Elite Bolas 43W 47G, Elite Kona 55F 34G.'],
      response: ['Elite Bolas + Elite Kona/Halb + Malón + Butalmapu + Trebs.'],
      trap: ['Olvidar la pantalla delantera.'],
    },
    {
      id: 'imp-gun', depth: 1, cat: 'gun', tone: 'emerald', label: 'Rival pólvora / BBC / Organ Guns',
      scenario: ['Imperial contra pólvora y cañones.'],
      macro: ['Castillos produciendo Elite Konas.'],
      response: ['Elite Konas (+5 vs pólvora, 0/5) + flanqueo de Slingers contra BBC.'],
      trap: ['Bolas de frente contra Organ Guns.'],
    },
    {
      id: 'imp-trash', depth: 1, cat: 'gold', tone: 'amber', label: 'Oro agotado: Trash War',
      scenario: ['Late Imperial sin oro.'],
      macro: ['Producción a 22 s desde todos los Asentamientos + Bombard Towers.'],
      response: ['Triángulo 0 oro: Halb 75 HP + Skirm 50 HP + Slinger 50 HP con Malón.'],
      trap: ['Pensar que las civs americanas mueren sin oro: Mapuche gana por desgaste.'],
    },
  ],

  // ==========================================================================
  // PESTAÑA 5: REGLAS STOP Y MATRIZ GLOBAL
  // ==========================================================================
  stopRules: [
    { title: 'Bolas en tiroteo directo contra CA mejorados', metric: '19 Bolas vs 20 CA = 0–10', detail: 'El slow no resta DPS a rango 6. Con Bloodlines + Thumb Ring: 1.045 HP, 2,0 s, 90% contra 1.400 HP, 1,8 s, 100%. Contra CA: Elite Skirms (45 HP) → Castillo + Konas.' },
    { title: 'Castillos sin tocar la piedra frente a rango o asedio', metric: '5 ald. · min 19:30–20:30', detail: 'Sin Establo ni Redención llegas indefenso al timing de 3–4 Mangonels (min 23:00+).' },
    { title: 'Skirms o Slingers de frente vs Mangos + CA', metric: '1 dmg · 8 flechas', detail: 'Caminan a 0,96 y comparten rango 7 con el Mangonel: el Skirm hace 1 de daño y el Slinger muere en 8 flechas de CA.' },
    { title: 'Pikeman contra Xbow + Caballería', metric: 'Skirm 45 HP delante', detail: 'Los Xbow derriten a los Pikemen. Elite Skirms delante y los Bolas detrás como anticaballería.' },
    { title: 'Quedarte en Crossbowmen hacia Imperial', metric: 'Sin TR / Arb / Bracer', detail: 'El Xbow Mapuche caduca a mitad de Castillos: pico de tempo y pivota a Bolas / Konas.' },
    { title: 'Castillo en la cara de los Mangonels', metric: 'Mangonel rango 7', detail: 'Mata a tus constructores. Si llegas tarde, Castillo en segunda línea cubriendo oro/madera interior.' },
    { title: '3 TCs ciegos vs doble oro (1 TC push)', metric: '1 TC primero', detail: 'Defiende a 1 TC con los Asentamientos como edificios militares y expande tras frenar la embestida.' },
    { title: 'Acampar pasivo con ejército montado', metric: '+3G/baja · slow -15%', detail: 'Desperdicias tus dos ventajas de bola de nieve.' },
    { title: 'Rendir el Late Imperial sin oro', metric: '22 s · Malón', detail: 'Halbs 75 HP + Skirms 50 HP + Slingers 50 HP desde Asentamientos ganan por desgaste.' },
  ],

  matrixFilters: [
    { id: 'all', label: 'Todos' },
    { id: 'cav', label: 'Caballería' },
    { id: 'arch', label: 'Arqueros' },
    { id: 'ca', label: 'CA y Asedio' },
    { id: 'inf', label: 'Infantería/Monjes' },
    { id: 'gun', label: 'Pólvora/Imperial' },
    { id: 'gold', label: 'Doble Oro/Trash' },
  ],

  matrix: [
    { cat: 'cav', threat: 'Knights / Paladin / Steppe Lancers', comp: 'Bolas + Pikemen/Halbs (65/75 HP) + 2–3 Monks con Sanctity', macro: '2 Galerías de Bolas · Piqueros desde Asentamientos', avoid: 'Bolas sin Piqueros delante' },
    { cat: 'cav', threat: 'Camellos', comp: 'Piqueros delante + Bolas (+2/+3 anticamello, slow)', macro: 'Cuarteles y Asentamientos produciendo Piqueros', avoid: 'Dejar que el Camel toque a los Bolas' },
    { cat: 'cav', threat: 'Shrivamsha Riders', comp: 'Pikemen/Halberdiers + Konas', macro: 'Castillo y Asentamientos', avoid: 'Fiarlo todo al slow (lo anulan)' },
    { cat: 'cav', threat: 'Cataphracts', comp: 'Bolas para frenar + Malón o Heavy Scorpions', macro: 'Oro a Taller y Galería', avoid: 'Contar con el bonus anticaballería' },
    { cat: 'arch', threat: 'Crossbowmen → Arbalesters', comp: 'Elite Skirms + 1–2 Mangonels → Elite Konas + Skirms con Malón / Onager', macro: 'Piedra en Early Castle para Konas', avoid: 'Bolas de frente contra 40 Arbalesters' },
    { cat: 'arch', threat: 'Genoese / Rattan Archers', comp: 'Elite Skirms + Onagers / Champi Warriors', macro: 'Galerías de Skirms + Taller', avoid: 'Bolas Riders' },
    { cat: 'ca', threat: 'CA solos (min 19–22)', comp: 'Elite Skirms 45 HP + Ballistics (Bolas solo para frenar caballería melee o raidar)', macro: '5 ald. a piedra en 19:30–20:00', avoid: 'Masificar Bolas contra CA (0–10)' },
    { cat: 'ca', threat: 'Mass CA + 3–4 Mangos (con Castillo)', comp: 'Spam de Konas + raid lateral de 10–12 Bolas', macro: 'Castillo rango 10 bloquea Mangonels', avoid: 'Parar la producción de Konas' },
    { cat: 'ca', threat: 'Mass CA + 3–4 Mangos (sin Castillo)', comp: 'Raid de Bolas + Champi Warriors en Staggered', macro: 'Piedra del Mercado · Castillo en 2.ª línea', avoid: 'Skirms, Slingers o Bolas de frente' },
    { cat: 'inf', threat: 'Champions / Eagles / Temple Guards / Champi', comp: 'Slingers (0 oro, +4 Inf, Malón) + 8–10 Bolas', macro: 'Galerías de Slingers', avoid: 'Pelear en melee sin slow' },
    { cat: 'inf', threat: 'Huskarls / Ghulams / Eagles 100 HP', comp: 'Slingers (+4 Inf) vs Huskarls/Ghulams · Kona / Elite Kona vs Eagles 100 HP', macro: 'Galerías de Slingers + Castillo', avoid: 'Bolas como núcleo' },
    { cat: 'inf', threat: 'Monk + Siege push', comp: 'Slingers (+4 Monk, +2 resist., +3 asedio) + Atonement', macro: '2–3 Galerías de Slingers', avoid: 'Unidades caras convertibles' },
    { cat: 'gun', threat: 'HC / Janissaries / Conquistadors / Organ Guns', comp: 'Konas / Elite Konas (+5 vs pólvora)', macro: 'Castillo pronto', avoid: 'Jugar como Incas, Muiscas o Tupís' },
    { cat: 'gun', threat: 'Bombard Cannons', comp: 'Flanqueo de Konas u oleadas de Slingers', macro: 'Sin BBC ni Redemption propios', avoid: 'Arriesgar oro de frente' },
    { cat: 'gun', threat: 'Halb + Siege Onager / Heavy Scorpion', comp: 'Onager con Siege Engineers (rango 9) + Slingers dispersos', macro: 'Multi-frente con Konas + Bolas', avoid: 'El embudo frontal' },
    { cat: 'gun', threat: 'Elefantes', comp: 'Monks (Sanctity + Theocracy) + Halbs (+28) + Bolas', macro: 'Asentamientos delanteros', avoid: 'Dejarlos llegar sin slow' },
    { cat: 'gold', threat: 'Doble unidad de oro a 1 TC', comp: 'Bolas + Skirm 45 HP o Pike 65 HP + Monks/Mangonel', macro: 'Quédate a 1 TC', avoid: '3 TCs ciegos' },
    { cat: 'gold', threat: 'Late Imperial sin oro', comp: 'Halb 75 HP + Skirm 50 HP + Slinger 50 HP con Malón', macro: '22 s desde Asentamientos + Bombard Towers', avoid: 'Rendirte' },
  ],
};

// ============================================================================
// SISTEMA SEMÁNTICO DE TONOS
// ============================================================================
const TONE_STYLES = {
  emerald: { border: 'border-emerald-500/40', bg: 'bg-emerald-500/10', text: 'text-emerald-400', badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40', dot: 'bg-emerald-400' },
  sky: { border: 'border-sky-500/40', bg: 'bg-sky-500/10', text: 'text-sky-400', badge: 'bg-sky-500/20 text-sky-300 border-sky-500/40', dot: 'bg-sky-400' },
  amber: { border: 'border-amber-500/40', bg: 'bg-amber-500/10', text: 'text-amber-400', badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40', dot: 'bg-amber-400' },
  rose: { border: 'border-rose-500/40', bg: 'bg-rose-500/10', text: 'text-rose-400', badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40', dot: 'bg-rose-400' },
};

const ICONS = { Compass, Trophy, Swords, GitBranch, AlertTriangle, Wheat, Home, Layers, Shield, Coins, Eye, Flame };

const Panel = ({ title, icon: Icon, tone = 'sky', right, className = '', children }) => (
  <section className={`bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 flex flex-col min-h-0 ${className}`}>
    {title && (
      <div className="flex items-center justify-between gap-2 mb-2 shrink-0">
        <h2 className="flex items-center gap-1.5 text-[15px] font-bold uppercase tracking-wider text-slate-300">
          {Icon && <Icon className={`w-3.5 h-3.5 ${TONE_STYLES[tone].text}`} />}
          {title}
        </h2>
        {right}
      </div>
    )}
    {children}
  </section>
);

const Bullets = ({ items, tone }) => (
  <ul className="space-y-1">
    {items.map((t, i) => (
      <li key={i} className="flex gap-1.5 text-[18px] leading-snug text-slate-200">
        <span className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${TONE_STYLES[tone].dot}`} />
        <span>{t}</span>
      </li>
    ))}
  </ul>
);

const Toggle = ({ options, value, onChange }) => (
  <div className="flex flex-wrap gap-1 bg-slate-950 border border-slate-800 rounded p-0.5">
    {options.map((o) => (
      <button
        key={o.id}
        onClick={() => onChange(o.id)}
        className={`px-2 py-0.5 rounded text-[13px] font-semibold transition-colors ${value === o.id ? 'bg-sky-500/20 text-sky-200' : 'text-slate-400 hover:text-slate-200'}`}
      >
        {o.label}
      </button>
    ))}
  </div>
);

const TacticalTooltip = ({ active, payload, unitLabel }) => {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  return (
    <div className="bg-slate-950/95 border border-slate-700 rounded-lg px-3 py-2 shadow-xl text-xs max-w-[340px]">
      <div className="font-bold text-slate-100 flex items-center justify-between gap-2 mb-1">
        <span>{item.unit}</span>
        <span className="tabular-nums font-mono text-sky-300">{item.value} {unitLabel}</span>
      </div>
      <div className="text-slate-300 text-[15px] leading-snug font-mono">{item.formula}</div>
      {item.verdict && <div className="mt-1 pt-1 border-t border-slate-800 text-[15px] font-semibold text-emerald-300">{item.verdict}</div>}
    </div>
  );
};

const HBar = ({ data, unitLabel }) => (
  <ResponsiveContainer width="100%" height="100%">
    <BarChart data={data} layout="vertical" margin={{ top: 4, right: 36, bottom: 4, left: 4 }}>
      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
      <XAxis type="number" tick={{ fill: '#64748b', fontSize: 13 }} axisLine={{ stroke: '#334155' }} tickLine={false} />
      <YAxis type="category" dataKey="unit" width={110} tick={{ fill: '#cbd5e1', fontSize: 14, fontWeight: 600 }} axisLine={false} tickLine={false} />
      <Tooltip cursor={{ fill: 'rgba(148,163,184,0.08)' }} content={<TacticalTooltip unitLabel={unitLabel} />} />
      <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
        {data.map((d, i) => <Cell key={i} fill={d.color} />)}
        <LabelList dataKey="value" position="right" style={{ fill: '#e2e8f0', fontSize: 14, fontWeight: 700 }} />
      </Bar>
    </BarChart>
  </ResponsiveContainer>
);

// ============================================================================
// PESTAÑAS
// ============================================================================
const TabIdentity = () => {
  const C = MAPUCHE_CONFIG;
  return (
    <div className="h-full min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-2 overflow-y-auto lg:overflow-hidden">
      <Panel title="Puntos ciegos del árbol" icon={Ban} tone="rose" className="lg:col-span-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 overflow-y-auto min-h-0">
          {C.blindSpots.map((b) => (
            <div key={b.badge} className={`rounded-md border ${TONE_STYLES[b.tone].border} ${TONE_STYLES[b.tone].bg} p-2`}>
              <span className={`inline-block px-1.5 py-0.5 rounded border text-[13px] font-bold ${TONE_STYLES[b.tone].badge}`}>{b.badge}</span>
              <p className="mt-1 text-[18px] leading-snug text-slate-200">{b.detail}</p>
            </div>
          ))}
        </div>
      </Panel>

      <div className="lg:col-span-7 flex flex-col gap-2 min-h-0">
        <Panel className="border-emerald-500/40 shrink-0">
          <div className="flex items-start gap-2">
            <Zap className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-[13px] font-bold tracking-wider text-emerald-400">{C.structuralRule.title}</div>
              <div className="text-lg font-extrabold text-emerald-200">{C.structuralRule.headline}</div>
              <p className="text-[18px] text-slate-300 leading-snug mt-0.5">{C.structuralRule.subtext}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-1.5 mt-2">
            {C.stoneClock.map((s) => (
              <div key={s.tag} className={`rounded-md border ${TONE_STYLES[s.tone].border} bg-slate-950/60 p-2`}>
                <div className={`flex items-center gap-1 text-[13px] font-bold tracking-wider ${TONE_STYLES[s.tone].text}`}>
                  <Pickaxe className="w-3 h-3" /> {s.tag}
                </div>
                <div className="text-xl font-extrabold tabular-nums text-slate-50 leading-tight mt-0.5">{s.value}</div>
                <div className="text-[15px] text-slate-400 leading-snug">{s.sub}</div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Motor Mapuche y tecnologías únicas" icon={Flame} tone="emerald" className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-1.5 overflow-y-auto min-h-0">
            {C.engine.map((e) => {
              const Icon = ICONS[e.icon] || Shield;
              return (
                <div key={e.label} className={`rounded-md border ${TONE_STYLES[e.tone].border} bg-slate-950/60 p-2`}>
                  <div className={`flex items-center gap-1 text-[13px] font-bold uppercase tracking-wider ${TONE_STYLES[e.tone].text}`}>
                    <Icon className="w-3 h-3" /> {e.label}
                  </div>
                  <div className="text-[19px] font-bold tabular-nums text-slate-50 mt-0.5">{e.value}</div>
                  <div className="text-[15px] text-slate-400 leading-snug">{e.detail}</div>
                </div>
              );
            })}
          </div>
        </Panel>
      </div>
    </div>
  );
};

const TabOpenings = () => {
  const C = MAPUCHE_CONFIG;
  const [archId, setArchId] = useState(C.openings[0].id);
  const arch = C.openings.find((o) => o.id === archId) || C.openings[0];
  return (
    <div className="h-full min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-2 overflow-y-auto lg:overflow-hidden">
      <Panel title="Aperturas por arquetipo de mapa" icon={MapIcon} tone="amber" className="lg:col-span-6">
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-1 mb-2 shrink-0">
          {C.openings.map((o) => {
            const on = o.id === archId;
            return (
              <button
                key={o.id}
                onClick={() => setArchId(o.id)}
                className={`text-left rounded-md border px-2 py-1.5 transition-colors ${on ? `${TONE_STYLES[o.tone].border} ${TONE_STYLES[o.tone].bg}` : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'}`}
              >
                <div className={`text-[18px] font-bold ${on ? TONE_STYLES[o.tone].text : 'text-slate-200'}`}>{o.label}</div>
                <div className="text-[13px] text-slate-400 leading-tight">{o.maps}</div>
              </button>
            );
          })}
        </div>
        <div className="flex-1 min-h-0 overflow-y-auto space-y-2">
          {arch.variants.map((v) => (
            <div key={v.code} className={`rounded-md border ${TONE_STYLES[arch.tone].border} bg-slate-950/60 p-2.5`}>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className={`px-1.5 py-0.5 rounded border text-[13px] font-mono font-bold ${TONE_STYLES[arch.tone].badge}`}>{v.code}</span>
                  <span className="text-[19px] font-bold text-slate-50">{v.name}</span>
                </div>
                <span className="text-[13px] font-mono text-slate-400 whitespace-nowrap">{v.pop}</span>
              </div>
              <div className="grid grid-cols-1 gap-1.5 mt-2">
                {[
                  ['Ejecución', v.execution, 'sky'],
                  ['Unidades iniciales', v.units, 'amber'],
                  ['Transición a Castillos', v.castle, 'emerald'],
                ].map(([k, t, tone]) => (
                  <div key={k} className="text-[18px] leading-snug text-slate-200">
                    <span className={`text-[13px] font-bold uppercase tracking-wider ${TONE_STYLES[tone].text}`}>{k}: </span>
                    {t}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel title="Las 4 condiciones de victoria" icon={Trophy} tone="emerald" className="lg:col-span-6">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-1.5 flex-1 min-h-0 overflow-y-auto">
          {C.winConditions.map((w) => (
            <div key={w.code} className={`rounded-md border ${TONE_STYLES[w.tone].border} bg-slate-950/60 p-2 flex flex-col`}>
              <div className="flex items-center gap-1.5">
                <span className={`px-1.5 py-0.5 rounded border text-[13px] font-mono font-bold ${TONE_STYLES[w.tone].badge}`}>{w.code}</span>
                <span className="text-[19px] font-bold text-slate-50">{w.title}</span>
              </div>
              <div className={`mt-1 text-[15px] font-mono font-semibold ${TONE_STYLES[w.tone].text}`}>{w.formula}</div>
              <p className="mt-1.5 text-[18px] leading-snug text-slate-200"><span className="text-[13px] font-bold uppercase text-slate-400">Cómo: </span>{w.how}</p>
              <p className="mt-1 text-[18px] leading-snug text-slate-300"><span className="text-[13px] font-bold uppercase text-slate-400">Por qué: </span>{w.why}</p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
};

const TabArsenal = () => {
  const C = MAPUCHE_CONFIG;
  const [unitId, setUnitId] = useState(C.units[0].id);
  const [age, setAge] = useState('castle');
  const [survMode, setSurvMode] = useState('caBodkin');
  const unit = C.units.find((u) => u.id === unitId) || C.units[0];
  const s = unit[age];
  const surv = C.charts.survival[survMode];
  const chips = [
    ['Coste', s.cost],
    ['Creación', s.time],
    ['HP Mapuche', s.hp],
    ['Ataque / Bonus', s.atk],
    ['Armadura', s.arm],
    ['Rango', s.rng],
    ['Velocidad', s.spd],
  ];
  return (
    <div className="h-full min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-2 overflow-y-auto lg:overflow-hidden">
      <div className="lg:col-span-7 flex flex-col gap-2 min-h-0">
        <div className="grid grid-cols-3 sm:grid-cols-4 xl:grid-cols-7 gap-1 shrink-0">
          {C.units.map((u) => {
            const on = u.id === unitId;
            return (
              <button
                key={u.id}
                onClick={() => setUnitId(u.id)}
                className={`text-left rounded-md border px-2 py-1.5 transition-colors ${on ? `${TONE_STYLES[u.tone].border} ${TONE_STYLES[u.tone].bg}` : 'border-slate-800 bg-slate-900/90 hover:border-slate-700'}`}
              >
                <div className="text-[18px] font-bold text-slate-50 leading-tight">{u.name}</div>
                <div className={`text-[13px] ${TONE_STYLES[u.tone].text}`}>{u.building}</div>
              </button>
            );
          })}
        </div>

        <Panel
          className="shrink-0"
          title={unit.name}
          icon={Crosshair}
          tone={unit.tone}
          right={
            <Toggle
              options={[{ id: 'castle', label: 'Castillos' }, { id: 'imp', label: 'Imperial (Élite + Butalmapu)' }]}
              value={age}
              onChange={setAge}
            />
          }
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-1.5">
            {chips.map(([k, v]) => (
              <div key={k} className="rounded-md border border-slate-800 bg-slate-950/70 px-2 py-1.5">
                <div className="text-[12px] font-bold uppercase tracking-wider text-slate-500">{k}</div>
                <div className="text-[18px] font-bold tabular-nums text-slate-50 leading-snug">{v}</div>
              </div>
            ))}
          </div>
          <div className={`mt-2 rounded-md border ${TONE_STYLES[unit.tone].border} bg-slate-950/60 px-2 py-1.5 text-[18px] text-slate-200 leading-snug`}>
            {unit.key}
          </div>
          {unit.trap && (
            <div className="mt-1.5 rounded-md border border-rose-500/50 bg-rose-500/10 px-2 py-1.5">
              <div className="flex items-center gap-1 text-[15px] font-bold text-rose-300"><AlertTriangle className="w-3.5 h-3.5" /> {unit.trap.title}</div>
              <div className="text-[15px] text-slate-200 leading-snug mt-0.5">{unit.trap.detail}</div>
            </div>
          )}
        </Panel>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1 min-h-0">
          <Panel title="Cuándo sí" icon={Check} tone="emerald" className="border-emerald-500/40 overflow-y-auto">
            <Bullets items={unit.si} tone="emerald" />
          </Panel>
          <Panel title="Cuándo no" icon={X} tone="rose" className="border-rose-500/40 overflow-y-auto">
            <Bullets items={unit.no} tone="rose" />
          </Panel>
        </div>
      </div>

      <div className="lg:col-span-5 flex flex-col gap-2 min-h-0">
        <Panel
          title="Supervivencia"
          icon={Shield}
          tone="sky"
          className="flex-1 min-h-[220px]"
          right={
            <Toggle
              options={[
                { id: 'caBodkin', label: 'CA Bodkin' },
                { id: 'arbalester', label: 'Arbalester FU' },
                { id: 'mangonel', label: 'HP tras Mango' },
              ]}
              value={survMode}
              onChange={setSurvMode}
            />
          }
        >
          <div className="text-[15px] text-slate-400 mb-1 shrink-0">{surv.note}</div>
          <div className="flex-1 min-h-0"><HBar data={surv.data} unitLabel={surv.unitLabel} /></div>
        </Panel>
        <Panel title="Eficiencia anti-Mangonel" icon={Target} tone="amber" className="flex-1 min-h-[200px]">
          <div className="text-[15px] text-slate-400 mb-1 shrink-0">{C.charts.antiMangonel.note}</div>
          <div className="flex-1 min-h-0"><HBar data={C.charts.antiMangonel.data} unitLabel={C.charts.antiMangonel.unitLabel} /></div>
        </Panel>
      </div>
    </div>
  );
};

const TabTree = () => {
  const C = MAPUCHE_CONFIG;
  const [filter, setFilter] = useState('all');
  const [nodeId, setNodeId] = useState('ca-nocastle');
  const nodes = useMemo(() => {
    if (filter === 'all') return C.tree;
    return C.tree.filter((n) => n.cat === filter);
  }, [filter, C.tree]);
  const node = C.tree.find((n) => n.id === nodeId) || C.tree[0];
  const cards = [
    ['Escenario / señal de scouting', node.scenario, 'sky', Eye],
    ['Plan macro / TCs / piedra / edificios', node.macro, 'amber', Pickaxe],
    ['Respuesta militar y sinergia', node.response, 'emerald', Swords],
    ['Trampa o excepción crítica', node.trap, 'rose', AlertTriangle],
  ];
  return (
    <div className="h-full min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-2 overflow-y-auto lg:overflow-hidden">
      <Panel title="Árbol global de decisiones" icon={GitBranch} tone="sky" className="lg:col-span-5">
        <div className="flex flex-wrap items-center gap-1 mb-2 shrink-0">
          <Filter className="w-3 h-3 text-slate-500" />
          {C.treeFilters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-2 py-0.5 rounded border text-[13px] font-semibold ${filter === f.id ? 'border-sky-500/50 bg-sky-500/15 text-sky-200' : 'border-slate-800 text-slate-400 hover:text-slate-200'}`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="flex-1 min-h-0 overflow-y-auto space-y-1 pr-1">
          {nodes.map((n) => {
            const on = n.id === node.id;
            return (
              <button
                key={n.id}
                onClick={() => setNodeId(n.id)}
                style={{ marginLeft: `${n.depth * 16}px`, width: `calc(100% - ${n.depth * 16}px)` }}
                className={`flex items-center justify-between gap-2 text-left rounded-md border px-2 py-1.5 transition-colors ${on ? `${TONE_STYLES[n.tone].border} ${TONE_STYLES[n.tone].bg}` : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'}`}
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${TONE_STYLES[n.tone].dot}`} />
                  <span className={`${n.depth ? 'text-[15px]' : 'text-[18px] font-bold'} text-slate-100 leading-snug`}>{n.label}</span>
                </span>
                <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${on ? TONE_STYLES[n.tone].text : 'text-slate-600'}`} />
              </button>
            );
          })}
        </div>
      </Panel>

      <div className="lg:col-span-7 flex flex-col gap-2 min-h-0">
        <div className={`shrink-0 rounded-lg border ${TONE_STYLES[node.tone].border} bg-slate-900/90 px-3 py-2`}>
          <div className="text-lg font-extrabold text-slate-50">{node.label}</div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 sm:grid-rows-2 gap-2 flex-1 min-h-0">
          {cards.map(([title, items, tone, Icon]) => (
            <div key={title} className={`rounded-lg border-t-2 border ${TONE_STYLES[tone].border} bg-slate-900/90 p-2.5 min-h-0 overflow-y-auto`}>
              <div className={`flex items-center gap-1.5 text-[15px] font-bold uppercase tracking-wider mb-1.5 ${TONE_STYLES[tone].text}`}>
                <Icon className="w-3.5 h-3.5" /> {title}
              </div>
              <Bullets items={items} tone={tone} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const TabStop = () => {
  const C = MAPUCHE_CONFIG;
  const [filter, setFilter] = useState('all');
  const rows = useMemo(() => (filter === 'all' ? C.matrix : C.matrix.filter((r) => r.cat === filter)), [filter, C.matrix]);
  return (
    <div className="h-full min-h-0 flex flex-col gap-2 overflow-y-auto lg:overflow-hidden">
      <Panel title="Las 9 reglas STOP universales" icon={AlertTriangle} tone="rose" className="shrink-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-1.5">
          {C.stopRules.map((r, i) => (
            <div key={r.title} className="rounded-md border border-rose-500/40 bg-rose-500/10 p-2">
              <div className="flex items-start justify-between gap-2">
                <span className="text-[18px] font-bold text-rose-200 leading-snug">
                  <span className="font-mono text-rose-400">STOP {i + 1} · </span>{r.title}
                </span>
              </div>
              <div className="mt-0.5 text-[15px] font-mono font-semibold tabular-nums text-amber-300">{r.metric}</div>
              <div className="mt-0.5 text-[15px] text-slate-300 leading-snug">{r.detail}</div>
            </div>
          ))}
        </div>
      </Panel>

      <Panel
        title="Matriz rápida global de respuestas"
        icon={Layers}
        tone="sky"
        className="flex-1 min-h-[260px]"
        right={<Toggle options={C.matrixFilters} value={filter} onChange={setFilter} />}
      >
        <div className="flex-1 min-h-0 overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-slate-900">
              <tr className="text-[13px] uppercase tracking-wider text-slate-400">
                <th className="py-1.5 px-2 border-b border-slate-800">Amenaza / arquetipo rival</th>
                <th className="py-1.5 px-2 border-b border-slate-800 text-emerald-400">Composición óptima Mapuche</th>
                <th className="py-1.5 px-2 border-b border-slate-800 text-amber-400">Regla macro / piedra / TCs</th>
                <th className="py-1.5 px-2 border-b border-slate-800 text-rose-400">Evitar (STOP)</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.threat} className="text-[18px] leading-snug hover:bg-slate-800/40">
                  <td className="py-1.5 px-2 border-b border-slate-800/70 font-bold text-slate-50">{r.threat}</td>
                  <td className="py-1.5 px-2 border-b border-slate-800/70 text-emerald-200">{r.comp}</td>
                  <td className="py-1.5 px-2 border-b border-slate-800/70 text-amber-200">{r.macro}</td>
                  <td className="py-1.5 px-2 border-b border-slate-800/70 text-rose-200">{r.avoid}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
};

// ============================================================================
// APP
// ============================================================================
export default function App() {
  const [activeTab, setActiveTab] = useState(1);

  // Atajos 1 a 5 para cambiar de pestaña en partida
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (['1', '2', '3', '4', '5'].includes(e.key)) setActiveTab(Number(e.key));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="h-full w-full overflow-hidden flex flex-col bg-slate-950 text-slate-100 font-sans select-none">
      <header className="shrink-0 h-12 px-3 bg-slate-900/95 border-b border-slate-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-md bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="leading-tight min-w-0">
            <div className="font-extrabold tracking-wide text-sm text-slate-50 truncate">
              {MAPUCHE_CONFIG.meta.civ} · {MAPUCHE_CONFIG.meta.subtitle}
            </div>
            <div className="text-[13px] text-slate-400 truncate">
              {MAPUCHE_CONFIG.meta.scope} · Teclas <span className="font-mono text-slate-300">[1–5]</span>
            </div>
          </div>
        </div>
        <nav className="flex items-center gap-1 overflow-x-auto">
          {MAPUCHE_CONFIG.tabs.map((t) => {
            const Icon = ICONS[t.icon];
            const on = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-[15px] xl:text-sm font-semibold whitespace-nowrap transition-colors ${on ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200' : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'}`}
              >
                <span className={`font-mono text-[13px] px-1 rounded ${on ? 'bg-emerald-500/25 text-emerald-200' : 'bg-slate-800 text-slate-500'}`}>{t.id}</span>
                <Icon className="w-3.5 h-3.5 hidden md:block" />
                <span className="hidden sm:inline">{t.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 min-h-0 overflow-hidden p-2">
        {activeTab === 1 && <TabIdentity />}
        {activeTab === 2 && <TabOpenings />}
        {activeTab === 3 && <TabArsenal />}
        {activeTab === 4 && <TabTree />}
        {activeTab === 5 && <TabStop />}
      </main>
    </div>
  );
}
