import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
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
    subtitle: 'MANUAL MAESTRO 1v1 · MAPA ABIERTO',
    scope: 'Estándar Arabia',
  },

  tabs: [
    { id: 1, label: 'Identidad y Economía', icon: 'Compass' },
    { id: 2, label: 'Aperturas y Victoria', icon: 'Trophy' },
    { id: 3, label: 'Arsenal y Matemáticas', icon: 'Swords' },
    { id: 4, label: 'Arquetipos Rivales', icon: 'GitBranch' },
    { id: 5, label: 'Reglas STOP', icon: 'AlertTriangle' },
  ],

  // ==========================================================================
  // PESTAÑA 1: IDENTIDAD Y ECONOMÍA
  // ==========================================================================
  blindSpots: [
    { badge: 'SIN ESTABLO', tone: 'rose', detail: 'Sin Scout/Light Cav/Hussar ni Knights. Sin Bloodlines, Husbandry ni Barding (Scale/Chain/Plate).' },
    { badge: 'SIN REDENCIÓN', tone: 'rose', detail: 'Monjes sin Redemption, Block Printing, Illumination ni Fervor: nunca convierten asedio ni edificios. Sí: Sanctity, Atonement, Devotion, Faith, Heresy, Theocracy, Herbal Medicine.' },
    { badge: 'SIN SQUIRES', tone: 'amber', detail: 'Sin Squires ni línea de Milicia: Champi a 1,10 y Piquero a 1,0 (un 10% más lentos).' },
    { badge: 'SIN ARBALESTER / BRACER / THUMB RING', tone: 'amber', detail: 'Tampoco Parthian, CA ni Hand Cannoneer. El Xbow caduca: escala con Elite Bolas (+1 de rango al subir a Élite), Elite Skirm y Slinger.' },
    { badge: 'SIN BBC / SIEGE ONAGER / SIEGE RAM', tone: 'amber', detail: 'Sí: Onager, Heavy Scorpion, Capped Ram, Trebuchet, Siege Engineers (+1 rango, +20% a edificios) y Bombard Tower (sin Keep, Fortified Wall ni Heated Shot).' },
    { badge: 'ECONOMÍA TERRESTRE', tone: 'sky', detail: 'Hand Cart, Heavy Plow, Crop Rotation, Gold/Stone Shaft Mining. Solo faltan Two-Man Saw y Guilds.' },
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
    { icon: 'Wheat', label: 'Bayas +25%', value: '937,5F · 23,25 F/min', detail: '6 arbustos (750F base) dan +187,5F gratis: ahorra granjas tempranas y acelera la subida a Castillos.', tone: 'emerald' },
    { icon: 'Home', label: 'Asentamiento', value: '125W · 3x3 · +5 pob.', detail: '40 s, depósito universal, cuenta como los 2 edificios para Feudal. Ahorra 20 s de aldeano frente a Campamento + Casa.', tone: 'emerald' },
    { icon: 'Layers', label: 'Trash desde Asentamiento', value: '2,15x / 1,6125x / 1,0x', detail: 'Lancero y Hostigador. Feudal 47,3 s / 55,9 s (dobla Skirms sin 2.ª Galería) · Castillos 35,5 s · Imperial 22 s.', tone: 'sky' },
    { icon: 'Shield', label: 'HP extra', value: '+5 / +10 / +15 HP', detail: 'Infantería, Honderos y Hostigadores. Castillos: Skirm y Slinger 45 HP, Pike y Champi 65 HP.', tone: 'emerald' },
    { icon: 'Coins', label: 'Botín montado', value: '+3G por baja militar', detail: 'Unidades montadas. No cuenta aldeanos ni edificios: premia cazar unidades heridas en retirada.', tone: 'amber' },
    { icon: 'Eye', label: 'Castillos revelados', value: 'Castillos enemigos visibles', detail: 'Al terminar: muestra qué flanco u oro externo quedó sin cobertura para presionar por el lado opuesto.', tone: 'sky' },
    { icon: 'Eye', label: '+2 LoS', value: 'Lanceros y Hostigadores', detail: 'Skirm LoS 8→9 con Fletching: ves rotaciones de arqueros y asedio 2 casillas antes.', tone: 'sky' },
    { icon: 'Flame', label: 'Malón (UT Castillos)', value: '300F 350G · 40 s', detail: 'Bolas, Slingers y Skirms: 30% de daño perforante. El slow -15% del Bolas afecta a todo lo que atraviesa.', tone: 'emerald' },
    { icon: 'Coins', label: 'Butalmapu (UT Imperial)', value: '500F 450G · 45 s', detail: '-15% a UUs de Castillo y Bolas: Elite Bolas 43W 47G, Elite Kona 55F 34G.', tone: 'emerald' },
  ],

  settlementRules: [
    'Primer Asentamiento en bayas, por la cara plana: 5 recolectores dan 23,25 F/min sin gastar madera en granjas.',
    'Usa el 3x3 (1.200 HP) como ancla de small-wall: Asentamientos de madera y oro cerrando huecos a Scouts o HdA.',
    'Asentamientos tardíos en expansiones expuestas: producen Piqueros/Halbs locales contra raids.',
  ],

  // ==========================================================================
  // PESTAÑA 2: LAS 4 APERTURAS CANÓNICAS Y LAS 3 CONDICIONES DE VICTORIA
  // ==========================================================================
  openings: [
    {
      id: 'p1',
      label: 'Plan 1 · Proactivo',
      maps: 'Champi Runner · 19–20 pop',
      tone: 'amber',
      variants: [
        {
          code: 'P1',
          name: 'Proactiva Champi Runner',
          pop: 'Iniciativa en generaciones abiertas',
          execution: '1 Asentamiento ya habilita el clic a Feudal: Cuartel temprano y 2 Champi Scouts (50F 25G, 42 s) mientras subes. En Feudal (09:15) Champi Runner (90F 60G, 40 s) y entras en su oro/bayas a las 09:55 con 3–4 Runners (45 HP, 0/2, 1,10).',
          units: 'Por defecto sin Herrería temprana ni Scale Mail (ahorras 150W + 100F = 2,5 granjas en min 10:00). Contra Scouts, 1 Spearman (50 HP). 1–2 Outposts con los Champi.',
          castle: 'Corta en 4–5 Runners y transiciona. Scale Mail solo si el oro del Archer es inamurallable y alargas Feudal a 7–8 Runners.',
        },
      ],
    },
    {
      id: 'p2',
      label: 'Plan 2 · Económico',
      maps: '0 oro anti-Straight Archers · 19+15',
      tone: 'emerald',
      variants: [
        {
          code: 'P2',
          name: 'Económica 0 oro anti-Straight Archers',
          pop: '19+15 = 34 ald. + Carretilla',
          execution: 'Confirmas 1–2 Galerías de Straight Archers sin HdA. Los 100G iniciales pagan Telar (50G) + Fletching (50G): 0 mineros en oro hasta min 13:00, ahorras el Asentamiento de oro (1 Casa extra tras la Galería) y 5 granjas a las 09:35.',
          units: '1 Galería de Skirms (35 HP, +2 LoS) con Padded antes que Fletching, + 2 Skirms de Asentamientos si el rival exprime 2 Galerías.',
          castle: 'Castillos a las 19:25 (1,5–2 min antes que él): Elite Skirm + Bodkin a cazar su masa Feudal.',
        },
      ],
    },
    {
      id: 'p3',
      label: 'Plan 3 · Defensivo',
      maps: 'Anti-HdA + Skirms · 19+17',
      tone: 'sky',
      variants: [
        {
          code: 'P3',
          name: 'Defensiva anti-HdA + Skirms',
          pop: '19+17 = 36 ald. + Carretilla',
          execution: '3 a oro subiendo a Feudal + el 4.º en el aldeano 24 para sostener 5–6 Archers continuos en la 1.ª Galería (foco exclusivo a la infantería).',
          units: '2 Asentamientos sacan los primeros 4 Skirms (11:15→13:07) y la Galería otros 4: 8 Skirms de 35 HP con Fletching + Padded.',
          castle: 'Contra all-in largo de infantería con Arson: 1 Watch Tower (125S) abrazada con 4 empalizadas en tu oro → clic con 37 ald.',
        },
      ],
    },
    {
      id: 'p4',
      label: 'Plan 4 · Puente',
      maps: 'Puente limpio a Bolas · 19+13',
      tone: 'emerald',
      variants: [
        {
          code: 'P4',
          name: 'Puente limpio a Bolas Riders',
          pop: '19+13 = 32 ald. + Carretilla',
          execution: 'Generación fácil de cerrar en corto contra Scouts: 1 Galería (3–6 Archers disuasorios) + 1–2 Spearmen (50 HP) protegiendo recursos.',
          units: '0 comida gastada en unidades. Defensa con Asentamientos.',
          castle: 'Clic a Castillos a las 15:55 (Castillos 18:35) directo a 2 Galerías de Bolas Riders + Bodkin Arrow.',
        },
      ],
    },
  ],

  winConditions: [
    {
      code: 'WC1',
      title: 'Snowball montado en Castillos',
      tone: 'emerald',
      formula: 'Bolas (Bodkin + Ballistics) + Konas + 3G/baja',
      how: '2 Galerías de Bolas. Mientras hostigas y ralentizas, 5 aldeanos a piedra en min 19:30–20:30 → Castillo en min 23:00–24:00 y Konas.',
      why: 'En mapa abierto casi siempre se huye de una mala pelea central; contra Mapuche no. Una salva de boleadoras frena al rival y los Konas limpian la masa.',
    },
    {
      code: 'WC2',
      title: 'Deathball perforante imperial',
      tone: 'sky',
      formula: 'Elite Bolas 43W 47G rango 7 + Elite Kona 55F 34G / Halb + Malón + Butalmapu + Trebs',
      how: '25–35 Elite Bolas (arm. 3/6, 30% perforante) + pantalla de Elite Konas (145 HP, 0/5) o Halberdiers (75 HP) + 3–4 Trebuchets.',
      why: 'El Elite Bolas sube de rango 4 a 5 y llega a 7 con Bodkin (como un Heavy CA con Bracer). Malón ralentiza y desangra toda la formación.',
    },
    {
      code: 'WC3',
      title: 'Trash 0 oro y control de colinas',
      tone: 'amber',
      formula: 'Halb 75 HP + Elite Skirm 50 HP + Slinger 50 HP · Malón · 22 s',
      how: 'Halb contra Hussar/caballería, Elite Skirm con Malón contra arqueros/CA, Slinger (50F 25W) anulando al Champion y snipeando Trebs, Onagers y BBC (+3 vs asedio).',
      why: 'Producción a 22 s desde cada Asentamiento del mapa, anclada con Bombard Towers en colinas centrales y sabiendo dónde está cada Castillo enemigo.',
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
      key: 'Cada 30 s tiro cargado +2 (+3) atk y -15% vel. durante 10 s (no vs asedio). +3G/baja. Malón 30%. Tiene clases Archer y Cavalry Archer.',
      trap: {
        title: 'Trampa del tooltip: Bolas PIERDE 0–10 contra CA mejorados',
        detail: 'Bonus y slow anulan caballería melee, no el DPS a rango 6. A 2.000 rec.: 19 Bolas (1.045 HP, 2,0 s, 90% prec., 11,1 tiros = 20,2 s por CA) contra 20 CA FU (1.400 HP, +34%, 1,8 s, 100% prec., 11 flechas = 18,0 s por Bolas, 1,54 vs 1,45). Quedan ~7/20 CA vivos. Solo antes de Bloodlines + Thumb Ring las Bolas empatan.',
      },
      si: [
        'Contra caballería y camellos: bonus +2/+3 y slow -15% (Knight de 1,485 a 1,26).',
        'Raidear y frenar para que los Konas envuelvan al rival.',
        'Detrás de Elite Skirms contra Xbow + caballería.',
      ],
      no: [
        'Tiroteo directo contra CA mejorados: pierden 0–10 a igualdad de recursos.',
        'Contra Elite Skirms: le meten 8 por jabalina (7 tiros para matarlo).',
        'Contra Mangonels: 1 de daño (50 tiros) y la carga no se activa vs asedio.',
        'De frente contra Arbalesters con Bracer (rango 8 vs 7).',
      ],
    },
    {
      id: 'kona',
      name: 'Kona',
      building: 'Castillo',
      tone: 'emerald',
      castle: { cost: '65F 40G', time: '14 s', hp: '125', atk: '9 (11 máx.) · +1 por 15% de vida perdida (hasta +6)', arm: '0/3 (fija)', rng: 'Melee', spd: '1,55' },
      imp: { cost: '55F 34G (Butalmapu)', time: '14 s (10,5 s Conscription)', hp: '145', atk: '11 (15 máx.) · hasta 21 con la pasiva', arm: '0/5 (fija)', rng: 'Melee', spd: '1,55' },
      key: '+5 vs Pólvora. +3G/baja. Corre más que el CA (1,55 vs 1,54). Sobrevive 3 impactos centrales de Mangonel (120 < 125). Recibe 2 de daño del Skirm.',
      si: [
        'Romper 3–4 Mangonels escoltados por Mass CA (4 golpes cada uno).',
        'Contra pólvora y contra infantería anti-proyectil extrema.',
        'Con Pikemen contra caballería + Elite Skirms.',
      ],
      no: [
        'Esperar el Castillo sin plan de piedra a min 19:30.',
        'Plantar el Castillo en la cara de los Mangonels.',
        'Contra Monjes sin Heresy.',
      ],
    },
    {
      id: 'champi',
      name: 'Línea Champi',
      building: 'Cuartel',
      tone: 'amber',
      castle: { cost: '50F 25G', time: '26 s (Warrior)', hp: '65', atk: '9 · +3 vs Asedio, +2/+3 Edificios', arm: '0/3 (2/5 con Herrería)', rng: 'Melee', spd: '1,10' },
      imp: { cost: '50F 25G', time: '21 s (Élite)', hp: '80', atk: '11 (15 máx.)', arm: '3/8 máx.', rng: 'Melee', spd: '1,10' },
      key: 'Mejoras: Runner 90F 60G (40 s), Warrior 150F 175G (50 s), Élite 650F 450G (50 s). Construye Outposts (25W 5S). Sin clase Archer ni Spearman.',
      si: [
        'Contra Elite Skirms: recibe 1 de daño por jabalina y los mata en 4 golpes (3 en Imp).',
        'Emergencia sin Castillo: romper Mangonels en Staggered (4 golpes, queda a 27 HP tras un piedrazo).',
        'Espejo Champi y Eagles estándar.',
      ],
      no: [
        'Contra la línea de Milicia o caballería pesada en melee.',
        'Perseguir CA en campo abierto (1,10 vs 1,54, sin Squires).',
        'Estamparlo contra muros (+0 vs edificios en Feudal).',
      ],
    },
    {
      id: 'slinger',
      name: 'Slinger (Hondero)',
      building: 'Galería',
      tone: 'sky',
      castle: { cost: '50F 25W (0G)', time: '25 s', hp: '45', atk: '6 máx. · +4 Inf, +4 Monjes, +3 Asedio', arm: '0/0', rng: '7 máx. (mín. 1)', spd: '0,96' },
      imp: { cost: '50F 25W (0G)', time: '25 s', hp: '50', atk: '7 máx.', arm: '3/4 máx.', rng: '7 (mín. 1)', spd: '0,96' },
      key: 'Sin versión Élite. +2 resistencia a conversión. Malón. 3 de daño neto a Mangonel: 17 pedradas. 6 de daño neto a infantería incluso con Gambesons + Chain Mail.',
      si: [
        'Contra infantería, Champions y Monk + Siege push (0 oro).',
        'Contra Huskarls y Ghulams: +4 vs infantería, les gana.',
        'Snipear Trebs, Onagers y BBC en trash war.',
      ],
      no: [
        'Contra CA/Arqueros + varios Mangonels: muere en 8 flechas de CA.',
        'Frente a Elite Skirms: tiene clase Archer y muere en 7 jabalinas.',
      ],
    },
    {
      id: 'skirm',
      name: 'Elite Skirmisher',
      building: 'Galería y Asentamiento',
      tone: 'emerald',
      castle: { cost: '25F 35W (0G)', time: '22 s (Asent. 35,5 s)', hp: '45', atk: '5 máx. · +4 Arqueros, +4 Lanceros, +2 CA', arm: '2/6 con Herrería', rng: '7 (mín. 1)', spd: '0,96' },
      imp: { cost: '25F 35W (0G)', time: '22 s (Asent. 22 s)', hp: '50', atk: '6 máx.', arm: '3/8 máx.', rng: '7 (mín. 1)', spd: '0,96' },
      key: '+2 LoS. Malón 30%. Recibe 1 de daño por flecha de Crossbowman.',
      si: [
        'Contra CA (+6 de bonus total, rango 7 vs 6) y Crossbowmen.',
        'Delante de los Bolas contra Xbow + caballería.',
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
      key: '+2 LoS. Producción local en cada Asentamiento contra raids.',
      si: [
        'Contra Knights, Steppe Lancers y Camellos.',
        'Con Champi Warriors contra caballería + Elite Skirms (moverlos en un solo bloque).',
        'Contra elefantes junto a Monjes con Sanctity + Theocracy.',
      ],
      no: [
        'Investigar Pikeman contra Crossbowmen + Caballería: los Xbow los derriten.',
        'Exponerlos al fuego de CA.',
      ],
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
          { unit: 'Elite Skirm', value: 23, color: '#38bdf8', formula: '45 HP / (8 - 6) = 22,5 → 23 flechas', verdict: 'La defensa contra CA.' },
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
          { unit: 'Elite Bolas', value: 17, color: '#f59e0b', formula: '65 HP / (10 - 6) = 16,25 → 17 flechas', verdict: 'Nunca sin tanque delante.' },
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
  // PESTAÑA 4: ADAPTACIÓN CONTRA LOS 7 ARQUETIPOS RIVALES
  // cat: cav | arch | ca | inf | gun | imp (todas en "Todos")
  // ==========================================================================
  treeFilters: [
    { id: 'all', label: 'Todos' },
    { id: 'cav', label: 'Caballería' },
    { id: 'arch', label: 'Arqueros' },
    { id: 'ca', label: 'CA y Asedio' },
    { id: 'inf', label: 'Infantería/Monjes' },
    { id: 'gun', label: 'Pólvora/Pesados' },
    { id: 'imp', label: 'Cierre Imperial' },
  ],

  tree: [
    {
      id: 'cav', depth: 0, cat: 'cav', tone: 'emerald', label: '1) Caballería melee sola',
      scenario: ['Knights → Paladin, Steppe Lancers o Camels sin escolta anti-arquero.', 'Tu mejor emparejamiento natural.'],
      macro: ['2 Galerías de Bolas.', 'Piqueros desde Cuarteles y Asentamientos.', '2–3 Monks con Sanctity en Castillos temprano.'],
      response: ['Bolas (+2/+3 bonus, slow -15%) escoltados por Pikemen/Halberdiers (65/75 HP).', 'El Camel Rider sufre bonus y slow y tiene 0 de armadura proyectil base: se derrite detrás de tus Pikemen.'],
      trap: ['Escudo que absorbe proyectiles: anula el slow → Pikemen + Konas.', 'Armadura que ignora el bonus anticaballería: sí queda ralentizada → frena con Bolas y remata con Heavy Scorpions o masa con Malón.'],
    },
    {
      id: 'cav-skirm', depth: 1, cat: 'cav', tone: 'rose', label: 'Caballería melee + Elite Skirms',
      scenario: ['Knights / Lancers con Elite Skirmishers detrás.'],
      macro: ['Apaga la Galería: deja sin objetivos a sus Skirms.', 'Herrería de infantería compartida, Cuartel y Asentamientos.'],
      response: ['Pikemen 65 HP + Champi Warriors 65 HP + Monks/Mangonel.', 'El Champi recibe 1 de daño por jabalina y mata cada Skirm en 4 golpes.', 'Con Castillo: Pikemen + Konas (1,55, reciben 2 del Skirm).'],
      trap: ['Bolas o Slingers: el Elite Skirm les mete 8 y 7 de daño.', 'Champi aislados: muévelos en un bloque con los Pikes.'],
    },
    {
      id: 'arch', depth: 0, cat: 'arch', tone: 'amber', label: '2) Arqueros a pie (Xbow → Arbalester)',
      scenario: ['Crossbowmen que irán a Arbalester + Bracer.'],
      macro: ['Early Castle: 1–2 Mangonels mientras minas piedra.', 'Mid Castle: Castillo y Konas.'],
      response: ['Early: Elite Skirms (45 HP, 2/6: 1 de daño por flecha de Xbow) + 1–2 Mangonels.', 'Mid → Imp: Konas → Elite Konas (0/5 fija = 29 flechas de Arbalester) + Elite Skirms 50 HP con Malón u Onager con Siege Engineers (rango 9).'],
      trap: ['Elite Bolas rango 7 contra Arbalester con Bracer rango 8.', 'Bolas contra arqueros únicos anticaballería o de armadura proyectil extrema.'],
    },
    {
      id: 'arch-gold', depth: 1, cat: 'arch', tone: 'rose', label: 'Doble oro: Xbow + Knights a 1 TC',
      scenario: ['Crossbowmen + Knights/Lancers, rival a 1 TC.'],
      macro: ['Quédate a 1 TC.', 'Expande solo tras frenar la embestida.'],
      response: ['Elite Skirms 45 HP delante + Bolas detrás (bonus y slow sin exponerse) + 2–3 Monks.'],
      trap: ['Investigar Pikeman: los Xbow los matan antes del contacto.', 'Meter 3 TCs.'],
    },
    {
      id: 'ca', depth: 0, cat: 'ca', tone: 'amber', label: '3) Arqueros a caballo (CA)',
      scenario: ['CA puros → CA + caballería → CA + 3–4 Mangonels.', '¿Tiene ya 3–4 Mangonels?'],
      macro: ['En cuanto confirmes Mass CA: 5 aldeanos a piedra (min 19:30–20:00).'],
      response: ['Elige la rama según los Mangonels y tu Castillo.'],
      trap: ['Retrasar la piedra.'],
    },
    {
      id: 'ca-pure', depth: 1, cat: 'ca', tone: 'sky', label: 'Fase 1: CA solos (min 19–22) · NO Bolas vs CA',
      scenario: ['CA solos o CA + Knights/Light Cav.'],
      macro: ['5 aldeanos a piedra OBLIGATORIOS (min 19:30–20:00).'],
      response: ['Elite Skirms (45 HP, 0 oro, +6 de bonus vs CA, rango 7 vs 6) + Ballistics.', 'Un grupo corto de Bolas solo para frenar caballería melee mezclada o raidar.'],
      trap: ['Masificar Bolas para cambiar flechas con CA: 0–10 con Bloodlines + Thumb Ring.'],
    },
    {
      id: 'ca-castle', depth: 1, cat: 'ca', tone: 'emerald', label: 'Fase 2: Mass CA + 3–4 Mangos CON Castillo',
      scenario: ['Min 23–27: Mass CA + 3–4 Mangonels y tu Castillo en pie.'],
      macro: ['El Castillo (rango 10 con Bodkin) bloquea a los Mangonels (rango 7).'],
      response: ['Konas sin pausa: 8–10 en 2 min, más rápidos que el CA, 3 piedrazos centrales, 4 golpes por Mangonel.', '8–10 Bolas raidean los costados del rival.'],
      trap: ['Parar la producción de Konas.'],
    },
    {
      id: 'ca-nocastle', depth: 1, cat: 'ca', tone: 'rose', label: 'Fase 2: Mass CA + 3–4 Mangos SIN Castillo',
      scenario: ['Emergencia: llega el timing de Mangonels y no tienes Castillo.'],
      macro: ['Compra piedra en el Mercado.', 'Castillo en segunda línea.'],
      response: ['Raids laterales a su madera/oro para que el CA retroceda y deje solos a sus Mangonels (0,6).', 'Champi Warriors en Staggered (65 HP, 4 golpes por Mangonel).'],
      trap: ['STOP: Skirms, Slingers o más Bolas de frente.'],
    },
    {
      id: 'inf', depth: 0, cat: 'inf', tone: 'emerald', label: '4) Infantería, Eagles y Champi',
      scenario: ['Línea de Milicia, Eagle Warriors (55–60 HP) o espejo Champi.'],
      macro: ['Galerías de Slingers (0 oro). Tope preventivo de 6–8 Slingers al pisar Castillos hasta confirmar que no pivota a Knights.'],
      response: ['Slingers (+4 vs infantería, Malón) + 6–10 Bolas (slow para impedir el contacto).', 'Si acompaña con Elite Skirms: 1–2 Mangonels o flanqueo de Konas para proteger a tus Slingers.'],
      trap: ['Champi contra la línea de Milicia (pierde en melee).', 'Slingers sin nada contra sus Skirms (mueren en 7 jabalinas).'],
    },
    {
      id: 'inf-anti', depth: 1, cat: 'inf', tone: 'rose', label: 'Infantería anti-proyectil extrema',
      scenario: ['Elite Eagles de 100 HP o UUs anti-arquero de armadura extrema.'],
      macro: ['Castillo y Konas como producción principal.'],
      response: ['Kona / Elite Kona (15 a 21 de ataque melee, +3G por baja) apoyado por Champi o Slingers.', 'Contra Huskarls y Ghulams los Slingers sí ganan (+4 vs infantería).'],
      trap: ['Depender solo de Bolas contra alta armadura proyectil.'],
    },
    {
      id: 'monk', depth: 1, cat: 'inf', tone: 'amber', label: '6) All-in 1 TC de Monjes + Asedio',
      scenario: ['Monjes + asedio con escolta de Spearmen/Pikemen.'],
      macro: ['2–3 Galerías de Slingers.', 'Monasterio si busca duelo de Monjes.'],
      response: ['Slingers 0 oro: +4 vs Monjes, +2 resistencia a conversión, +3 vs asedio y +5 total vs Spearmen.', 'Atonement (325G), Devotion (100F 200G), Heresy (1000G).'],
      trap: ['Konas sin Heresy contra Monjes.'],
    },
    {
      id: 'gun', depth: 0, cat: 'gun', tone: 'emerald', label: '5) Pólvora y cañones',
      scenario: ['Hand Cannoneers, UUs de pólvora y Bombard Cannons.'],
      macro: ['Castillo pronto: el Kona es tu respuesta.'],
      response: ['Konas: +5 vs pólvora, 1,55, 125/145 HP y 3/5 de armadura proyectil.', 'BBC: flanqueo de Konas o voleas de Slingers (0 oro, +3 vs asedio, rango 7).'],
      trap: ['Infantería lenta a campo abierto.'],
    },
    {
      id: 'heavy', depth: 1, cat: 'gun', tone: 'rose', label: '7) Halb + Onager / Heavy Scorpion',
      scenario: ['Empuje pesado de Halberdiers con Onagers o Heavy Scorpions.'],
      macro: ['Castiga los flancos con movilidad.'],
      response: ['Flancos: Konas + Bolas.', 'Frente: Onager propio con Siege Engineers (rango 9) + flujo de Slingers dispersos con Malón.'],
      trap: ['Choque estrecho contra el Onager.'],
    },
    {
      id: 'eles', depth: 1, cat: 'gun', tone: 'amber', label: '7) Battle Elephants / Elephant Archers',
      scenario: ['Battle Elephants o Elephant Archers.'],
      macro: ['Asentamientos produciendo Piqueros/Halbs.'],
      response: ['Monks (Sanctity + Theocracy) + Pikemen/Halbs (+25/+28 vs elefantes) + Bolas manteniendo el slow.', 'Contra Elephant Archers: Elite Skirms + Halbs.'],
      trap: ['Dejarlos llegar sin slow.'],
    },
    {
      id: 'imp', depth: 0, cat: 'imp', tone: 'sky', label: 'Cierre en Imperial',
      scenario: ['Condición de cierre según oro, tempo y rival.'],
      macro: ['Malón + Butalmapu investigados.'],
      response: ['Elige: Deathball (WC2), anti-pólvora o trash 0 oro (WC3).'],
      trap: ['Rendirte o maljugar el Imperial tardío sin oro.'],
    },
    {
      id: 'imp-gold', depth: 1, cat: 'imp', tone: 'emerald', label: 'Ventaja de oro / tempo: Deathball',
      scenario: ['Tienes ventaja de oro o de tiempo a Imperial.'],
      macro: ['Butalmapu: Elite Bolas 43W 47G, Elite Kona 55F 34G.'],
      response: ['Elite Bolas + Elite Kona/Halb + Malón + Butalmapu + Trebs.'],
      trap: ['Olvidar la pantalla delantera.'],
    },
    {
      id: 'imp-gun', depth: 1, cat: 'imp', tone: 'emerald', label: 'Rival pólvora / BBC',
      scenario: ['Imperial contra pólvora y cañones.'],
      macro: ['Castillos produciendo Elite Konas.'],
      response: ['Elite Konas (+5 vs pólvora, 0/5) + flanqueo contra BBC.'],
      trap: ['Bolas de frente contra la línea de pólvora.'],
    },
    {
      id: 'imp-trash', depth: 1, cat: 'imp', tone: 'amber', label: 'Oro agotado: Trash War',
      scenario: ['Late Imperial sin oro.'],
      macro: ['22 s desde todos los Asentamientos + Bombard Towers en colinas.'],
      response: ['Triángulo 0 oro: Halb 75 HP + Skirm 50 HP + Slinger 50 HP con Malón.'],
      trap: ['Pensar que Mapuche muere sin oro: gana por desgaste.'],
    },
  ],

  // ==========================================================================
  // PESTAÑA 5: LAS 9 REGLAS STOP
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
          <div className="mb-2 rounded-md border border-emerald-500/30 bg-slate-950/60 p-2 shrink-0">
            <div className="text-[13px] font-bold uppercase tracking-wider text-emerald-400 mb-1">3 reglas de colocación del Asentamiento</div>
            <Bullets items={C.settlementRules} tone="emerald" />
          </div>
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
      <Panel title="Las 4 aperturas canónicas en mapa abierto" icon={MapIcon} tone="amber" className="lg:col-span-6">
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

      <Panel title="Las 3 condiciones de victoria en 1v1" icon={Trophy} tone="emerald" className="lg:col-span-6">
        <div className="grid grid-cols-1 gap-1.5 flex-1 min-h-0 overflow-y-auto">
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
  return (
    <div className="h-full min-h-0 flex flex-col gap-2 overflow-y-auto lg:overflow-hidden">
      <Panel title="Las 9 reglas STOP universales" icon={AlertTriangle} tone="rose" className="flex-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 xl:grid-rows-3 gap-2 flex-1 min-h-0">
          {C.stopRules.map((r, i) => (
            <div key={r.title} className="rounded-md border border-rose-500/40 bg-rose-500/10 p-3 flex flex-col">
              <span className="text-[19px] font-bold text-rose-200 leading-snug">
                <span className="font-mono text-rose-400">STOP {i + 1} · </span>{r.title}
              </span>
              <div className="mt-1 text-[17px] font-mono font-semibold tabular-nums text-amber-300">{r.metric}</div>
              <div className="mt-1 text-[17px] text-slate-300 leading-snug">{r.detail}</div>
            </div>
          ))}
        </div>
      </Panel>
      <Link to="?tab=tree" className="shrink-0 flex items-center justify-between gap-2 rounded-lg border border-sky-500/40 bg-sky-500/10 px-3 py-2 hover:bg-sky-500/20">
        <span className="flex items-center gap-2 text-[17px] font-bold text-sky-200"><GitBranch className="w-4 h-4" /> Árbol cronológico de decisiones y respuestas a las 14 composiciones más comunes</span>
        <ChevronRight className="w-5 h-5 text-sky-300" />
      </Link>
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
      <header className="shrink-0 px-3 py-1.5 bg-slate-900/95 border-b border-slate-800 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-md bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="leading-tight min-w-0">
            <div className="font-extrabold tracking-wide text-sm text-slate-50 whitespace-nowrap">
              {MAPUCHE_CONFIG.meta.civ} · {MAPUCHE_CONFIG.meta.subtitle}
            </div>
            <div className="text-[13px] text-slate-400 whitespace-nowrap">
              {MAPUCHE_CONFIG.meta.scope} · Teclas <span className="font-mono text-slate-300">[1–5]</span>
            </div>
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-1">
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
