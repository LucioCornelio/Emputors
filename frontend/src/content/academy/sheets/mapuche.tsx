import React, { useState, useEffect } from 'react';
import {
  Shield,
  Swords,
  AlertTriangle,
  Clock,
  Target,
  Crosshair,
  Zap,
  Check,
  X,
  GitBranch,
  ChevronRight,
  Pickaxe,
  Ban,
  Activity,
  Flame,
  Compass,
  Layers,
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
 * CONFIGURACIÓN CENTRALIZADA: MAPUCHE (AoE2: DE)
 * Edita este objeto para actualizar stats de parches, timings o nuevos matchups
 * sin modificar la estructura de la interfaz.
 */
const MAPUCHE_CONFIG = {
  meta: {
    civ: 'MAPUCHE',
    subtitle: 'MANUAL TÁCTICO AoE2: DE',
    elo: '~1.400 ELO',
    patchNote: 'Datos Castle Age · Formato 2 s',
  },

  // =========================================================================
  // PESTAÑA 1: IDENTIDAD, PUNTOS CIEGOS Y TIMINGS
  // =========================================================================
  blindSpots: [
    {
      id: 'no-stable',
      badge: 'SIN ESTABLO',
      severity: 'rose',
      detail: 'Sin Knights ni Light Cav para limpiar asedio.',
    },
    {
      id: 'no-redemption',
      badge: 'SIN REDENCIÓN',
      severity: 'rose',
      detail: 'Monjes no convierten Mangonels a rango 9 (vs Aztecas/Incas/Muiscas/Tupís).',
    },
    {
      id: 'no-squires',
      badge: 'SIN SQUIRES',
      severity: 'amber',
      detail: 'Guerrero Champi limitado a 1,10 vel. (no alcanza CA a 1,54).',
    },
  ],

  structuralRule: {
    title: 'REGLA ESTRUCTURAL MAPUCHE',
    headline: 'El Castillo (Kona) ES tu Establo y tu Redención.',
    subtext:
      'Sin Castillo no tienes unidad rápida ni Monje para limpiar 3–4 Mangonels escoltados por Mass CA.',
  },

  civBonuses: [
    { label: '+10 HP en Castle', detail: 'Slinger 45 HP · Skirm 45 HP · Champi 65 HP' },
    { label: 'Malón (Tech Única)', detail: '30% daño perforante (potencia Slingers en Late)' },
    { label: 'Kona (14 s)', detail: '125 HP · 1,55 vel. · 0/3 arm. · Más rápido que CA' },
  ],

  timings: [
    {
      id: 'stone-math',
      tag: 'PIEDRA CASTILLO',
      value: '450 piedra',
      sub: 'Empiezas con 200 → faltan 450 (650 total)',
      extra: '~21,6/min base · ~24,8/min con Stone Mining',
      tone: 'sky',
    },
    {
      id: 'stone-trigger',
      tag: 'DISPARADOR ANTI-CA',
      value: '5 ald. · 19:30',
      sub: 'Meter 5 aldeanos a piedra en min 19:30–20:00',
      extra: 'Castillo listo en ~3,5 min → min 23:00–23:30',
      tone: 'emerald',
    },
    {
      id: 'enemy-window',
      tag: 'VENTANA RIVAL CA + MANGOS',
      value: 'Min 23:00–27:00',
      sub: '15–20 CA (600–800W, 900–1.200G) + 3–4 Mangos',
      extra: 'Coste ~2.500–3.000 rec. (nunca llega en 19:30)',
      tone: 'amber',
    },
    {
      id: 'kona-spike',
      tag: 'SPIKE DE KONAS',
      value: '8–10 en 2:00',
      sub: '14 s por unidad desde 1 solo Castillo',
      extra: 'Coste 65F 40G · Limpia asedio y caza CA',
      tone: 'emerald',
    },
  ],

  gameplan: [
    {
      phase: 'EARLY CASTLE',
      time: '18:00–22:00',
      tone: 'sky',
      points: [
        'Bolas Riders móviles (1,45) o Skirms solo vs CA puros.',
        'Al ver Mass CA: 5 aldeanos a piedra (19:30–20:00).',
      ],
    },
    {
      phase: 'MID CASTLE',
      time: '23:00–27:00',
      tone: 'emerald',
      points: [
        'Castillo defensivo / 2.ª línea → spam Kona (65F 40G).',
        'Bolas Riders en raid lateral a madera/oro rival.',
      ],
    },
    {
      phase: 'LATE / IMPERIAL',
      time: '30:00+',
      tone: 'amber',
      points: [
        'Konas + Malón (30% daño perforante).',
        'Trash wars sin oro: Slinger vs Champs/Halbs y Trebs/BBC.',
      ],
    },
  ],

  // =========================================================================
  // PESTAÑA 2: ARSENAL DE UNIDADES Y GRÁFICOS
  // =========================================================================
  units: [
    {
      id: 'kona',
      name: 'Kona',
      building: 'Castillo',
      role: 'Establo + Redención',
      badgeTone: 'emerald',
      cost: '65F 40G',
      trainTime: '14 s',
      hp: '125',
      speed: '1,55',
      armor: '0 / 3',
      range: 'Melee',
      keyMetric: '25 flechas CA · Más rápido que CA (1,55 vs 1,54)',
      notes: '8–10 Konas en 2:00 min desde 1 Castillo. Sobrevive impacto central de Mangonel (85 HP rest.).',
      si: [
        'Limpiar 3–4 Mangonels escoltados por Mass CA.',
        'Cazar CA en campo abierto (1,55 vs 1,54 vel.).',
        'Eje principal del mid-game Mapuche.',
      ],
      no: [
        'Esperar Castillo sin plan B de Champi o Mercado.',
        'Construir el Castillo en la cara de los Mangonels.',
      ],
    },
    {
      id: 'champi',
      name: 'Guerrero Champi',
      building: 'Cuartel',
      role: 'Anti-asedio de emergencia',
      badgeTone: 'amber',
      cost: '50F 25G',
      trainTime: '26 s',
      hp: '65',
      speed: '1,10',
      armor: '2 / 5',
      range: 'Melee',
      keyMetric: '4 golpes vs Mangonel (13 daño) · 22 flechas CA',
      notes: '9 + 1 (Forging) + 3 asedio = 13 daño. Tras 1 piedrazo central (38 daño) queda a 27 HP.',
      si: [
        'Emergencia sin Castillo sobre Mangonels adelantados.',
        'Entrar en formación Staggered tras raid de Bolas.',
        'Comerse un piedrazo y romper el asedio.',
      ],
      no: [
        'Perseguir CA en campo abierto (1,10 vs 1,54, sin Squires).',
        'Sustituir al Castillo como plan principal.',
      ],
    },
    {
      id: 'bolas',
      name: 'Bolas Rider',
      building: 'Galería',
      role: 'Raid y presión móvil',
      badgeTone: 'sky',
      cost: 'Madera + Oro',
      trainTime: 'Galería',
      hp: 'Móvil',
      speed: '1,45',
      armor: 'Rango',
      range: 'Rango',
      keyMetric: '1 daño a Mangonel (50 tiros) · Vel. 1,45 vs 0,6',
      notes: 'Push rival con Mangonels avanza a 0,6. Usa 10–12 Bolas por lateral para separar sus CA.',
      si: [
        'Raid lateral a madera/oro rival para dividir su combo.',
        'Presión móvil en Early Castle.',
      ],
      no: [
        'Pelear de frente contra 3–4 Mangonels + Mass CA.',
        'Jugar Full Bolas olvidando minar piedra.',
      ],
    },
    {
      id: 'skirm',
      name: 'Elite Skirmisher',
      building: 'Galería',
      role: 'Trash anti-CA aislado',
      badgeTone: 'amber',
      cost: 'Trash (0G)',
      trainTime: 'Galería',
      hp: '45',
      speed: '0,96',
      armor: '2 melee',
      range: '7',
      keyMetric: '23 flechas CA · 1 daño a Mangonel (50 tiros)',
      notes: 'Impacto central Mangonel = 38 daño (queda a 7 HP). Mismo rango 7 que Mangonel.',
      si: [
        'Early Castle contra CA puros sin asedio (ahorra oro).',
        'Defendiendo bajo Castillo propio (rango 10 vs 7).',
      ],
      no: [
        'Frente a 3–4 Mangonels + CA (15 borrados en 1 s).',
        'Pelear en campo abierto contra asedio (vel. 0,96).',
      ],
    },
    {
      id: 'slinger',
      name: 'Slinger (Hondero)',
      building: 'Galería',
      role: 'Trash anti-inf/monje/asedio',
      badgeTone: 'sky',
      cost: '50F 25W (0G)',
      trainTime: '25 s (PUP 22 s)',
      hp: '45 (50 Imp)',
      speed: '0,96',
      armor: '2 / 2',
      range: '7 (mín 1)',
      keyMetric: '17 pedradas vs Mangonel · Muere en 8 flechas CA',
      notes: 'Atk 6 (4+2), recarga 2,0 s, prec. 90%. Bonus: +4 Inf (+1 Lancero), +4 Monjes (+2 resist.), +3 Asedio. 20 = 1.000F 500W.',
      si: [
        'Push Infantería + Mangonel + Monjes (3-en-1 sin oro).',
        'Snipear 1 Mangonel o 1–2 Scorpions aislados (18–20 = 1 volea).',
        'Late Imp trash wars (Malón 30% perf.) vs Champs/Halbs/Trebs/BBC.',
      ],
      no: [
        'Mass CA + 3–4 Mangonels (se derrite 3x más rápido que Skirm).',
        'Vaciar banco de comida (1.000F) que necesitas para Konas.',
      ],
    },
  ],

  charts: {
    survivabilityArrows: [
      { unit: 'Kona', value: 25, color: '#10b981', formula: '125 HP ÷ (8 - 3 arm.) = 25 flechas', verdict: 'Óptimo vs CA' },
      { unit: 'E. Skirm', value: 23, color: '#38bdf8', formula: '45 HP ÷ 2 daño = 23 flechas', verdict: 'Bueno solo vs CA puros' },
      { unit: 'Champi', value: 22, color: '#f59e0b', formula: '65 HP ÷ (8 - 5 arm.) = 22 flechas', verdict: 'Aguanta, pero lento (1,10)' },
      { unit: 'Slinger', value: 8, color: '#f43f5e', formula: '45 HP ÷ (8 - 2 arm.) = 8 flechas', verdict: 'TRAMPA vs Mass CA (3x peor)' },
    ],
    survivabilityMango: [
      { unit: 'Kona', value: 85, color: '#10b981', formula: '125 HP - 40 daño = 85 HP rest.', verdict: 'Sobrevive con margen' },
      { unit: 'Champi', value: 27, color: '#f59e0b', formula: '65 HP - (40 - 2) = 27 HP rest.', verdict: 'Aguanta 1 piedrazo central' },
      { unit: 'E. Skirm', value: 7, color: '#f43f5e', formula: '45 HP - (40 - 2) = 7 HP rest.', verdict: 'Muere en salva doble' },
      { unit: 'Slinger', value: 7, color: '#f43f5e', formula: '45 HP - (40 - 2) = 7 HP rest.', verdict: 'Muere en salva doble' },
    ],
    antiSiege: [
      { unit: 'Champi', value: 4, color: '#10b981', dmg: '13 daño/golpe', formula: '9 + 1 Forging + 3 asedio = 13 → 4 golpes', verdict: 'Mejor rompe-asedio sin Castillo' },
      { unit: 'Slinger', value: 17, color: '#f59e0b', dmg: '3 daño/tiro', formula: 'máx(0, 6-6) + 3 asedio = 3 → 17 pedradas', verdict: 'Solo vs 1 Mangonel aislado' },
      { unit: 'E. Skirm', value: 50, color: '#f43f5e', dmg: '1 daño/tiro', formula: '5 atk vs 6 arm. = 1 daño → 50 tiros', verdict: 'Inútil contra Mangonels' },
      { unit: 'Bolas', value: 50, color: '#f43f5e', dmg: '1 daño/tiro', formula: '1 daño mínimo → 50 tiros', verdict: 'Usar solo para raid lateral' },
    ],
  },

  // =========================================================================
  // PESTAÑA 3: ÁRBOL DE DECISIONES INTERACTIVO
  // =========================================================================
  decisionTree: [
    {
      id: 'base',
      label: 'Setup Base Mapuche (Early Castle)',
      tag: 'INICIO',
      tone: 'sky',
      depth: 0,
      escenario: 'Entras a Castle Age (min 18:00–19:30). Scouting activo sobre composición rival.',
      macro: 'Empiezas con 200 piedra (faltan 450). Prepara transición a 5 aldeanos en piedra en cuanto detectes Mass CA.',
      militar: 'Bolas Riders móviles (1,45) para presión/raid o Elite Skirms si el rival abre CA puros sin taller.',
      trampa: 'Jugar Full Bolas (madera + oro) sin minar piedra. Sin Establo ni Redención, llegarás desnudo al min 23:00.',
    },
    {
      id: 'ca-puros',
      label: 'CA Puros (Sin Asedio · Min 19–22)',
      tag: 'RAMA A',
      tone: 'emerald',
      depth: 1,
      escenario: 'Rival acumula CA sin Taller de Asedio todavía. Ventana previa al bloque de Mangonels.',
      macro: 'Mete 5 aldeanos a piedra en min 19:30–20:00 (~21,6/min). Tendrás el Castillo en min 23:00–23:30.',
      militar: 'Elite Skirmishers (aguantan 23 flechas, 0 oro) para defender barato mientras sube tu economía y piedra.',
      trampa: 'Confiarte con los Skirms y no minar piedra: en cuanto aparezcan 3–4 Mangonels, esos Skirms quedan obsoletos.',
    },
    {
      id: 'ca-mangos',
      label: 'Mass CA + 3–4 Mangonels (Min 23–27)',
      tag: 'RAMA B',
      tone: 'amber',
      depth: 1,
      escenario: 'Combo completo rival (~2.500–3.000 rec.): 15–20 CA + 3–4 Mangonels avanzando juntos a vel. 0,6.',
      macro: 'Evalúa tu piedra al instante: ¿Tienes Castillo en pie o te faltan 200–300 de piedra?',
      militar: 'Bifurcación crítica abajo: elige CON Castillo (Kona) o SIN Castillo (Emergencia Champi + Raid).',
      trampa: 'Pelear de frente con unidades de Galería (Skirms, Bolas o Slingers). Es regalar recursos gratis.',
    },
    {
      id: 'con-castillo',
      label: 'CON Castillo en pie',
      tag: 'B1 · ÓPTIMO',
      tone: 'emerald',
      depth: 2,
      escenario: 'Tu Castillo defensivo (rango 10) está operativo protegiendo recursos clave frente a Mangonels (rango 7).',
      macro: 'Producción ininterrumpida de Konas (65F 40G, 14 s). En 2:00 min juntas 8–10 Konas desde 1 Castillo.',
      militar: 'Konas (125 HP, 1,55 vel., 25 flechas CA) limpian Mangonels y cazan CA. Skirms solo bajo el Castillo.',
      trampa: 'Dejar el Castillo inactivo o pelear con los Skirms fuera del rango 10 de protección del Castillo.',
    },
    {
      id: 'sin-castillo',
      label: 'SIN Castillo (Emergencia · Faltan 200–300 piedra)',
      tag: 'B2 · STOP',
      tone: 'rose',
      depth: 2,
      escenario: 'Ya asomaron 3–4 Mangonels + CA y aún te faltan 200–300 de piedra. Cero tiempo para especular.',
      macro: 'Compra piedra en Mercado. Planta el Castillo EN SEGUNDA LÍNEA (media pantalla atrás) cubriendo oro/madera interior.',
      militar: 'CERO Galería en defensa. Manda 10–12 Bolas en raid lateral (vel. 1,45 vs 0,6). Si debes saltar al asedio: Champi en Staggered (4 golpes/Mango).',
      trampa: 'Levantar el Castillo en su cara (matan aldeanos), sacar Skirms/Slingers o suicidar ejército por un edificio adelantado.',
    },
    {
      id: 'inf-mango-monk',
      label: 'Push Infantería + Mangonel + Monjes',
      tag: 'RAMA C',
      tone: 'emerald',
      depth: 1,
      escenario: 'Push clásico de Aztecas, Incas, Muiscas, Romanos, Celtas o Pikes + Siege. Sin masa de CA ni caballería.',
      macro: 'Economía de comida y madera (50F 25W por Slinger, 0 oro) desde Galerías de Tiro.',
      militar: 'Slinger (Hondero) 3-en-1: +4 vs Infantería (+1 Lancero), +4 vs Monjes (+2 resist. conv.), +3 vs Asedio.',
      trampa: 'Gastar oro innecesario en unidades caras cuando una sola unidad trash contrarresta las 3 piezas a la vez.',
    },
    {
      id: 'siege-suelto',
      label: '1 Mangonel o 1–2 Scorpions Aislados',
      tag: 'RAMA D',
      tone: 'sky',
      depth: 1,
      escenario: 'Asedio suelto sin escolta de Mass CA ni caballería pesada delante.',
      macro: 'No gastes oro; aprovecha Slingers ya existentes o saca Champis de Cuartel.',
      militar: '18–20 Slingers snipean 1 Mangonel de 1 sola volea a rango 7 (17 pedradas, 3 daño/tiro) o Champis (4 golpes).',
      trampa: 'Intentar derribar el Mangonel con Bolas Riders o Skirms (1 daño/tiro = 50 disparos).',
    },
    {
      id: 'late-trash',
      label: 'Late Imperial / Trash Wars (Sin Oro)',
      tag: 'RAMA E',
      tone: 'amber',
      depth: 1,
      escenario: 'Partida larga sin oro en el mapa. El rival spamea Champions/Halberdiers con Trebs o Bombard Cannons.',
      macro: 'Investiga Malón (30% daño perforante) y sostén granjas + madera para producción masiva de Galería.',
      militar: 'Slinger Mapuche (50 HP Imp, 0 oro, Malón) destroza Champions/Halbs y hace carreras baratas para snipear Trebs/BBC.',
      trampa: 'Pelear trash wars sin investigar Malón o regalar Slingers contra arqueros/caballería aún activos.',
    },
  ],

  // =========================================================================
  // PESTAÑA 4: TRAMPAS FATALES Y MATRIZ RÁPIDA
  // =========================================================================
  traps: [
    {
      id: 'trap-skirm',
      title: 'STOP · Skirms vs 3–4 Mangonels + CA',
      body: 'Vel. 0,96 y mismo rango 7. Un segundo mirando tu base = 15 Skirms borrados (7 HP tras 1 piedrazo).',
      metric: '50 tiros/Mango',
    },
    {
      id: 'trap-slinger',
      title: 'STOP · Slingers vs Mass CA + Asedio',
      body: 'Muere en 8 flechas CA (armadura 2). Se agrupa a rango 7 (salva doble) y quema 1.000F 500W por 20 uds.',
      metric: '3x más frágil',
    },
    {
      id: 'trap-stone',
      title: 'STOP · Full Bolas sin minar piedra',
      body: 'Eco en madera/oro sin piedra te deja desnudo en min 23:00 (sin Establo ni Redención).',
      metric: '5 ald. en 19:30',
    },
    {
      id: 'trap-castle',
      title: 'STOP · Castillo en primera línea',
      body: 'Mangonels rango 7 matan constructores. Cede edificios exteriores y levanta el Castillo en 2.ª línea.',
      metric: '2.ª línea siempre',
    },
  ],

  matrix: [
    {
      threat: 'CA Puros (sin asedio)',
      unit: 'Elite Skirmisher',
      macro: '5 ald. a piedra en min 19:30–20:00',
      stop: 'Ignorar piedra',
      tone: 'emerald',
    },
    {
      threat: 'Mass CA + 3–4 Mangos (Con Castillo)',
      unit: 'Kona (8–10 en 2 min) + Bolas raid',
      macro: '1 Castillo constante (14 s/Kona)',
      stop: 'Pelear de frente con Galería',
      tone: 'emerald',
    },
    {
      threat: 'Mass CA + 3–4 Mangos (Sin Castillo)',
      unit: 'Champi (Staggered) + Bolas raid',
      macro: 'Comprar piedra · Castillo 2.ª línea',
      stop: 'Skirms, Slingers, Castillo frontal',
      tone: 'rose',
    },
    {
      threat: 'Infantería + Mangonel + Monjes',
      unit: 'Slinger (0 oro · 3-en-1)',
      macro: 'Galería tras eco comida/madera',
      stop: 'Gastar oro innecesario',
      tone: 'emerald',
    },
    {
      threat: '1 Mangonel / 1–2 Scorpions sueltos',
      unit: '18–20 Slingers (1 volea) o Champi',
      macro: 'Snipe a rango 7 (17 pedradas)',
      stop: 'Atacar con Bolas/Skirms (50 tiros)',
      tone: 'sky',
    },
    {
      threat: 'Late Imperial / Trash Wars',
      unit: 'Slinger + Malón (30% perf.)',
      macro: 'Spam trash + snipe Trebs/BBC',
      stop: 'Chocar sin Malón',
      tone: 'amber',
    },
  ],
};

// Utilidad de colores semánticos
const TONE_STYLES = {
  emerald: {
    border: 'border-emerald-500/40',
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    dot: 'bg-emerald-400',
  },
  amber: {
    border: 'border-amber-500/40',
    bg: 'bg-amber-500/10',
    text: 'text-amber-400',
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    dot: 'bg-amber-400',
  },
  rose: {
    border: 'border-rose-500/40',
    bg: 'bg-rose-500/10',
    text: 'text-rose-400',
    badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    dot: 'bg-rose-400',
  },
  sky: {
    border: 'border-sky-500/40',
    bg: 'bg-sky-500/10',
    text: 'text-sky-400',
    badge: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    dot: 'bg-sky-400',
  },
};

// Tooltip personalizado para Recharts
const TacticalTooltip = ({ active, payload, unitLabel }) => {
  if (!active || !payload || !payload.length) return null;
  const item = payload[0].payload;
  return (
    <div className="bg-slate-950/95 border border-slate-700 rounded-lg px-3 py-2 shadow-xl text-xs max-w-[240px]">
      <div className="font-bold text-slate-100 flex items-center justify-between gap-2 mb-1">
        <span>{item.unit}</span>
        <span className="tabular-nums font-mono text-sky-300">
          {item.value} {unitLabel}
        </span>
      </div>
      <div className="text-slate-300 text-[11px] leading-snug">{item.formula}</div>
      {item.verdict && (
        <div className="mt-1 pt-1 border-t border-slate-800 text-[11px] font-semibold text-emerald-300">
          {item.verdict}
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState(1);
  const [selectedUnitId, setSelectedUnitId] = useState(MAPUCHE_CONFIG.units[0].id);
  const [survChartMode, setSurvChartMode] = useState('arrows'); // 'arrows' | 'mango'
  const [selectedNodeId, setSelectedNodeId] = useState('sin-castillo');

  // Atajos de teclado 1, 2, 3, 4 para cambio instantáneo en partida
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        setActiveTab(Number(e.key));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const selectedUnit =
    MAPUCHE_CONFIG.units.find((u) => u.id === selectedUnitId) || MAPUCHE_CONFIG.units[0];
  const selectedNode =
    MAPUCHE_CONFIG.decisionTree.find((n) => n.id === selectedNodeId) ||
    MAPUCHE_CONFIG.decisionTree[0];

  const tabs = [
    { id: 1, label: 'Identidad y Timings', icon: Compass },
    { id: 2, label: 'Arsenal y Números', icon: Swords },
    { id: 3, label: 'Árbol de Decisiones', icon: GitBranch },
    { id: 4, label: 'Trampas y Matriz', icon: AlertTriangle },
  ];

  return (
    <div className="h-full w-full overflow-hidden flex flex-col bg-slate-950 text-slate-100 font-sans select-none">
      {/* BARRA SUPERIOR FIJA COMPACTA */}
      <header className="shrink-0 h-12 px-3 bg-slate-900/95 border-b border-slate-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-md bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="leading-tight truncate">
            <div className="flex items-center gap-2">
              <span className="font-extrabold tracking-wide text-sm text-slate-50">
                {MAPUCHE_CONFIG.meta.civ} · {MAPUCHE_CONFIG.meta.subtitle}
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/30 tabular-nums">
                {MAPUCHE_CONFIG.meta.elo}
              </span>
            </div>
          </div>
        </div>

        {/* 4 PESTAÑAS FIJAS CON ATAJOS */}
        <nav className="flex items-center gap-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors border cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-sm'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200 hover:bg-slate-800/80'
                }`}
              >
                <span
                  className={`text-[10px] font-mono px-1 rounded ${
                    isActive ? 'bg-emerald-500/30 text-emerald-200' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {tab.id}
                </span>
                <Icon className="w-3.5 h-3.5 hidden md:block" />
                <span className="whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* CONTENEDOR PRINCIPAL SIN SCROLL VERTICAL */}
      <main className="flex-1 min-h-0 overflow-hidden p-2.5">
        {/* =============================================================== */}
        {/* PESTAÑA 1: IDENTIDAD, PUNTOS CIEGOS Y TIMINGS                   */}
        {/* =============================================================== */}
        {activeTab === 1 && (
          <div className="h-full grid grid-rows-[auto_1fr_auto] gap-2.5">
            {/* FILA 1: PUNTOS CIEGOS + REGLA ESTRUCTURAL */}
            <div className="grid grid-cols-12 gap-2.5">
              {/* Puntos ciegos */}
              <div className="col-span-12 lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 flex flex-col justify-between gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <Ban className="w-3.5 h-3.5 text-rose-400" />
                    Puntos Ciegos del Árbol Mapuche
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">VERIFICADO</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {MAPUCHE_CONFIG.blindSpots.map((spot) => {
                    const st = TONE_STYLES[spot.severity];
                    return (
                      <div
                        key={spot.id}
                        className={`rounded-md p-2 border ${st.border} ${st.bg} flex flex-col gap-1`}
                      >
                        <span
                          className={`text-[10px] font-extrabold tracking-wide px-1.5 py-0.5 rounded border self-start ${st.badge}`}
                        >
                          {spot.badge}
                        </span>
                        <p className="text-xs text-slate-200 leading-snug">{spot.detail}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Regla estructural + Bonus */}
              <div className="col-span-12 lg:col-span-5 bg-emerald-950/30 border border-emerald-500/40 rounded-lg p-2.5 flex flex-col justify-between gap-2">
                <div>
                  <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 mb-1">
                    <Zap className="w-3.5 h-3.5" />
                    {MAPUCHE_CONFIG.structuralRule.title}
                  </div>
                  <div className="text-sm font-extrabold text-emerald-200 leading-tight">
                    {MAPUCHE_CONFIG.structuralRule.headline}
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-snug">
                    {MAPUCHE_CONFIG.structuralRule.subtext}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-1.5 pt-1.5 border-t border-emerald-500/20">
                  {MAPUCHE_CONFIG.civBonuses.map((b, i) => (
                    <div key={i} className="bg-slate-950/60 rounded px-2 py-1 border border-slate-800">
                      <div className="text-[10px] font-bold text-emerald-300">{b.label}</div>
                      <div className="text-[10px] text-slate-400 leading-tight">{b.detail}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FILA 2: TIMINGS MACRO OBLIGATORIOS */}
            <div className="bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 flex flex-col justify-between min-h-0">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-sky-400" />
                  Timings Macro Obligatorios y Matemática de Piedra
                </span>
                <span className="text-[11px] font-semibold text-emerald-400">
                  Regla de oro: vs Mass CA, minar piedra pronto NO es opcional
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2.5 flex-1">
                {MAPUCHE_CONFIG.timings.map((t) => {
                  const st = TONE_STYLES[t.tone];
                  return (
                    <div
                      key={t.id}
                      className={`rounded-lg p-3 border ${st.border} ${st.bg} flex flex-col justify-between`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className={`text-[10px] font-extrabold tracking-wider ${st.text}`}>
                          {t.tag}
                        </span>
                        <Pickaxe className={`w-3.5 h-3.5 ${st.text} opacity-80`} />
                      </div>
                      <div className="text-xl font-black text-slate-50 tabular-nums tracking-tight my-1">
                        {t.value}
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs text-slate-200 font-medium leading-snug">{t.sub}</p>
                        <p className="text-[11px] text-slate-400 tabular-nums leading-snug">
                          {t.extra}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* FILA 3: PLAN DE JUEGO EARLY / MID / LATE */}
            <div className="grid grid-cols-3 gap-2.5">
              {MAPUCHE_CONFIG.gameplan.map((g) => {
                const st = TONE_STYLES[g.tone];
                return (
                  <div
                    key={g.phase}
                    className="bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-extrabold tracking-wide ${st.text}`}>
                        {g.phase}
                      </span>
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded border tabular-nums ${st.badge}`}
                      >
                        {g.time}
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {g.points.map((pt, idx) => (
                        <li key={idx} className="text-xs text-slate-300 flex items-start gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${st.dot}`} />
                          <span className="leading-snug">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* =============================================================== */}
        {/* PESTAÑA 2: ARSENAL DE UNIDADES Y NÚMEROS CLAVE                  */}
        {/* =============================================================== */}
        {activeTab === 2 && (
          <div className="h-full grid grid-cols-12 gap-2.5 min-h-0">
            {/* COLUMNA IZQUIERDA (7): SELECTOR + DETALLE DE UNIDAD */}
            <div className="col-span-7 flex flex-col gap-2.5 min-h-0">
              {/* 5 Tarjetas compactas clicables */}
              <div className="grid grid-cols-5 gap-1.5 shrink-0">
                {MAPUCHE_CONFIG.units.map((u) => {
                  const isSel = u.id === selectedUnit.id;
                  const st = TONE_STYLES[u.badgeTone];
                  return (
                    <button
                      key={u.id}
                      onClick={() => setSelectedUnitId(u.id)}
                      className={`text-left p-2 rounded-lg border transition-all cursor-pointer flex flex-col justify-between gap-1 ${
                        isSel
                          ? 'bg-slate-800 border-emerald-500/70 ring-1 ring-emerald-500/40'
                          : 'bg-slate-900/90 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-extrabold text-slate-100 truncate">
                          {u.name}
                        </span>
                      </div>
                      <span className={`text-[10px] font-semibold truncate ${st.text}`}>
                        {u.building}
                      </span>
                      <div className="text-[10px] font-mono text-slate-400 tabular-nums">
                        {u.cost}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Panel de Detalle de la Unidad Seleccionada */}
              <div className="flex-1 min-h-0 bg-slate-900/90 border border-slate-800 rounded-lg p-3 flex flex-col justify-between gap-2">
                {/* Cabecera + Stats Grid */}
                <div>
                  <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-base font-black text-slate-50">{selectedUnit.name}</h2>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                            TONE_STYLES[selectedUnit.badgeTone].badge
                          }`}
                        >
                          {selectedUnit.role}
                        </span>
                      </div>
                      <p className="text-xs text-sky-300 font-semibold mt-0.5 tabular-nums">
                        {selectedUnit.keyMetric}
                      </p>
                    </div>
                    <div className="text-right font-mono text-xs text-slate-300 tabular-nums">
                      <div>{selectedUnit.cost}</div>
                      <div className="text-[10px] text-slate-400">{selectedUnit.trainTime}</div>
                    </div>
                  </div>

                  {/* Stats Chips */}
                  <div className="grid grid-cols-4 gap-2 my-2">
                    {[
                      { label: 'HP (Castle)', val: selectedUnit.hp },
                      { label: 'Velocidad', val: selectedUnit.speed },
                      { label: 'Armadura', val: selectedUnit.armor },
                      { label: 'Rango', val: selectedUnit.range },
                    ].map((s) => (
                      <div
                        key={s.label}
                        className="bg-slate-950/80 border border-slate-800 rounded px-2.5 py-1.5"
                      >
                        <div className="text-[10px] text-slate-400 uppercase">{s.label}</div>
                        <div className="text-sm font-bold text-slate-100 tabular-nums">{s.val}</div>
                      </div>
                    ))}
                  </div>

                  <p className="text-xs text-slate-300 bg-slate-950/50 border border-slate-800/80 rounded px-2.5 py-1.5 leading-snug tabular-nums">
                    {selectedUnit.notes}
                  </p>
                </div>

                {/* Cuándo SÍ / Cuándo NO */}
                <div className="grid grid-cols-2 gap-2.5 flex-1 min-h-0">
                  <div className="bg-emerald-500/10 border border-emerald-500/35 rounded-lg p-2.5 flex flex-col gap-1.5">
                    <div className="text-[11px] font-extrabold text-emerald-400 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> CUÁNDO SÍ
                    </div>
                    <ul className="space-y-1">
                      {selectedUnit.si.map((item, idx) => (
                        <li key={idx} className="text-xs text-slate-200 flex items-start gap-1.5">
                          <span className="text-emerald-400 font-bold">·</span>
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-rose-500/10 border border-rose-500/35 rounded-lg p-2.5 flex flex-col gap-1.5">
                    <div className="text-[11px] font-extrabold text-rose-400 flex items-center gap-1">
                      <X className="w-3.5 h-3.5" /> CUÁNDO NO
                    </div>
                    <ul className="space-y-1">
                      {selectedUnit.no.map((item, idx) => (
                        <li key={idx} className="text-xs text-slate-200 flex items-start gap-1.5">
                          <span className="text-rose-400 font-bold">·</span>
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* COLUMNA DERECHA (5): 2 GRÁFICOS INTERACTIVOS RECHARTS */}
            <div className="col-span-5 flex flex-col gap-2.5 min-h-0">
              {/* Gráfico 1: Supervivencia con toggle */}
              <div className="flex-1 min-h-0 bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-1.5 shrink-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-emerald-400" />
                    Supervivencia (Mayor = Mejor)
                  </span>
                  <div className="flex bg-slate-950 rounded p-0.5 border border-slate-800">
                    <button
                      onClick={() => setSurvChartMode('arrows')}
                      className={`px-2 py-0.5 text-[10px] font-bold rounded cursor-pointer ${
                        survChartMode === 'arrows'
                          ? 'bg-sky-500/25 text-sky-300'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      Flechas CA
                    </button>
                    <button
                      onClick={() => setSurvChartMode('mango')}
                      className={`px-2 py-0.5 text-[10px] font-bold rounded cursor-pointer ${
                        survChartMode === 'mango'
                          ? 'bg-amber-500/25 text-amber-300'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      HP tras Mango
                    </button>
                  </div>
                </div>
                <div className="text-[10px] text-slate-400 mb-1 shrink-0">
                  {survChartMode === 'arrows'
                    ? 'Flechas de CA Bodkin (8 atk) para morir'
                    : 'HP restante tras 1 impacto central de Mangonel (40 daño)'}
                </div>
                <div className="flex-1 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={
                        survChartMode === 'arrows'
                          ? MAPUCHE_CONFIG.charts.survivabilityArrows
                          : MAPUCHE_CONFIG.charts.survivabilityMango
                      }
                      layout="vertical"
                      margin={{ top: 4, right: 32, left: 4, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                      <XAxis type="number" hide />
                      <YAxis
                        type="category"
                        dataKey="unit"
                        width={58}
                        tick={{ fill: '#cbd5e1', fontSize: 11, fontWeight: 600 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(148,163,184,0.08)' }}
                        content={
                          <TacticalTooltip
                            unitLabel={survChartMode === 'arrows' ? 'flechas' : 'HP'}
                          />
                        }
                      />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={18}>
                        {(survChartMode === 'arrows'
                          ? MAPUCHE_CONFIG.charts.survivabilityArrows
                          : MAPUCHE_CONFIG.charts.survivabilityMango
                        ).map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                        <LabelList
                          dataKey="value"
                          position="right"
                          fill="#f8fafc"
                          fontSize={11}
                          fontWeight={700}
                        />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Gráfico 2: Eficiencia Anti-Mangonel */}
              <div className="flex-1 min-h-0 bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 flex flex-col">
                <div className="flex items-center justify-between mb-1 shrink-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Crosshair className="w-3.5 h-3.5 text-amber-400" />
                    Anti-Mangonel (50 HP · Menor = Mejor)
                  </span>
                </div>
                <div className="text-[10px] text-slate-400 mb-1 shrink-0">
                  Golpes o disparos necesarios para destruir 1 Mangonel
                </div>
                <div className="flex-1 min-h-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={MAPUCHE_CONFIG.charts.antiSiege}
                      layout="vertical"
                      margin={{ top: 4, right: 36, left: 4, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                      <XAxis type="number" hide domain={[0, 56]} />
                      <YAxis
                        type="category"
                        dataKey="unit"
                        width={58}
                        tick={{ fill: '#cbd5e1', fontSize: 11, fontWeight: 600 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(148,163,184,0.08)' }}
                        content={<TacticalTooltip unitLabel="golpes/tiros" />}
                      />
                      <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={18}>
                        {MAPUCHE_CONFIG.charts.antiSiege.map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                        <LabelList
                          dataKey="value"
                          position="right"
                          fill="#f8fafc"
                          fontSize={11}
                          fontWeight={700}
                        />
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =============================================================== */}
        {/* PESTAÑA 3: ÁRBOL DE DECISIONES INTERACTIVO                      */}
        {/* =============================================================== */}
        {activeTab === 3 && (
          <div className="h-full grid grid-cols-12 gap-2.5 min-h-0">
            {/* COLUMNA IZQUIERDA (5): ÁRBOL CLICABLE */}
            <div className="col-span-5 bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 flex flex-col min-h-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 mb-2 shrink-0">
                <GitBranch className="w-3.5 h-3.5 text-sky-400" />
                Flujo de Matchups y Emergencias
              </div>
              <div className="flex-1 flex flex-col justify-between gap-1.5 min-h-0">
                {MAPUCHE_CONFIG.decisionTree.map((node) => {
                  const isSel = node.id === selectedNode.id;
                  const st = TONE_STYLES[node.tone];
                  const indentClass =
                    node.depth === 0 ? 'ml-0' : node.depth === 1 ? 'ml-3' : 'ml-7';
                  return (
                    <button
                      key={node.id}
                      onClick={() => setSelectedNodeId(node.id)}
                      className={`${indentClass} text-left px-2.5 py-2 rounded-md border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        isSel
                          ? `${st.bg} ${st.border} ring-1 ring-inset ring-white/15`
                          : 'bg-slate-950/60 border-slate-800 hover:bg-slate-800/70'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${st.dot}`} />
                        <div className="truncate">
                          <span
                            className={`text-[9px] font-extrabold uppercase tracking-wider mr-1.5 px-1 py-0.5 rounded border ${st.badge}`}
                          >
                            {node.tag}
                          </span>
                          <span
                            className={`text-xs font-semibold ${
                              isSel ? 'text-slate-50' : 'text-slate-300'
                            }`}
                          >
                            {node.label}
                          </span>
                        </div>
                      </div>
                      <ChevronRight
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSel ? st.text : 'text-slate-600'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* COLUMNA DERECHA (7): 4 BLOQUES FIJOS DE DETALLE */}
            <div className="col-span-7 flex flex-col gap-2.5 min-h-0">
              {/* Cabecera del nodo */}
              <div className="shrink-0 bg-slate-900/90 border border-slate-800 rounded-lg px-3 py-2 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded border ${
                      TONE_STYLES[selectedNode.tone].badge
                    }`}
                  >
                    {selectedNode.tag}
                  </span>
                  <h2 className="text-sm font-extrabold text-slate-50">{selectedNode.label}</h2>
                </div>
                <span className="text-[10px] font-mono text-slate-500">4 REGLAS FIJAS</span>
              </div>

              {/* Grid 2x2 con los 4 bloques fijos */}
              <div className="flex-1 min-h-0 grid grid-cols-2 grid-rows-2 gap-2.5">
                {/* Bloque 1: Escenario / Señal */}
                <div className="bg-slate-900/90 border-l-4 border-sky-500 border-y border-r border-y-slate-800 border-r-slate-800 rounded-lg p-3 flex flex-col gap-1.5">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-sky-400 flex items-center gap-1.5">
                    <Target className="w-3.5 h-3.5" /> 1. Escenario / Señal
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed tabular-nums">
                    {selectedNode.escenario}
                  </p>
                </div>

                {/* Bloque 2: Plan Macro / Edificios */}
                <div className="bg-slate-900/90 border-l-4 border-amber-500 border-y border-r border-y-slate-800 border-r-slate-800 rounded-lg p-3 flex flex-col gap-1.5">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" /> 2. Plan Macro / Edificios
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed tabular-nums">
                    {selectedNode.macro}
                  </p>
                </div>

                {/* Bloque 3: Respuesta Militar */}
                <div className="bg-slate-900/90 border-l-4 border-emerald-500 border-y border-r border-y-slate-800 border-r-slate-800 rounded-lg p-3 flex flex-col gap-1.5">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                    <Swords className="w-3.5 h-3.5" /> 3. Respuesta Militar (Bajo Micro)
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed tabular-nums">
                    {selectedNode.militar}
                  </p>
                </div>

                {/* Bloque 4: Trampa / Error Fatal */}
                <div className="bg-rose-950/25 border-l-4 border-rose-500 border-y border-r border-y-rose-900/50 border-r-rose-900/50 rounded-lg p-3 flex flex-col gap-1.5">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                    <Flame className="w-3.5 h-3.5" /> 4. Trampa / Error Fatal a Evitar
                  </div>
                  <p className="text-xs sm:text-sm text-rose-100 leading-relaxed tabular-nums">
                    {selectedNode.trampa}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =============================================================== */}
        {/* PESTAÑA 4: TRAMPAS DE LA CIV Y MATRIZ RÁPIDA                    */}
        {/* =============================================================== */}
        {activeTab === 4 && (
          <div className="h-full flex flex-col gap-2.5 min-h-0">
            {/* ZONA SUPERIOR: 4 TARJETAS DE ALERTA ROJA (REGLAS STOP) */}
            <div className="shrink-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5 mb-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                Reglas STOP: Trampas Fatales Mapuche
              </div>
              <div className="grid grid-cols-4 gap-2.5">
                {MAPUCHE_CONFIG.traps.map((trap) => (
                  <div
                    key={trap.id}
                    className="bg-rose-950/30 border border-rose-500/45 rounded-lg p-2.5 flex flex-col justify-between gap-1.5"
                  >
                    <div className="flex items-start justify-between gap-1">
                      <span className="text-xs font-extrabold text-rose-300 leading-tight">
                        {trap.title}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-200 leading-snug tabular-nums">
                      {trap.body}
                    </p>
                    <div className="pt-1 border-t border-rose-500/20">
                      <span className="text-[10px] font-mono font-bold text-rose-300 bg-rose-500/15 px-1.5 py-0.5 rounded tabular-nums">
                        {trap.metric}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ZONA INFERIOR: MATRIZ RÁPIDA DE RESPUESTAS */}
            <div className="flex-1 min-h-0 bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 flex flex-col">
              <div className="flex items-center justify-between mb-2 shrink-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-emerald-400" />
                  Matriz Rápida de Respuestas (Lectura en 2 segundos)
                </span>
                <span className="text-[10px] text-slate-500 font-mono">
                  Teclas 1 · 2 · 3 · 4 para navegar
                </span>
              </div>

              <div className="flex-1 min-h-0 flex flex-col justify-between">
                <table className="w-full h-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-slate-800 text-[10px] uppercase tracking-wider text-slate-400">
                      <th className="py-1.5 px-2 w-[26%]">Amenaza Rival</th>
                      <th className="py-1.5 px-2 w-[26%] text-emerald-400">Unidad Óptima</th>
                      <th className="py-1.5 px-2 w-[26%] text-sky-400">Plan Macro / Regla Clave</th>
                      <th className="py-1.5 px-2 w-[22%] text-rose-400">Evitar (STOP)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-xs">
                    {MAPUCHE_CONFIG.matrix.map((row, idx) => {
                      const st = TONE_STYLES[row.tone];
                      return (
                        <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-1.5 px-2 font-semibold text-slate-100">
                            <span className="inline-flex items-center gap-1.5">
                              <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${st.dot}`} />
                              {row.threat}
                            </span>
                          </td>
                          <td className="py-1.5 px-2 font-bold text-emerald-300 tabular-nums">
                            {row.unit}
                          </td>
                          <td className="py-1.5 px-2 text-slate-300 tabular-nums">{row.macro}</td>
                          <td className="py-1.5 px-2 font-semibold text-rose-300 tabular-nums">
                            {row.stop}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}