import React, { useState, useEffect, useMemo } from 'react';
import {
  GitBranch,
  Clock,
  RotateCcw,
  ChevronRight,
  AlertTriangle,
  Check,
  Castle,
  Crown,
  Filter,
  ListChecks,
  Trophy,
  Ban,
  Swords,
  Target,
} from 'lucide-react';

/**
 * ============================================================================
 * MAPUCHE_TREE: ÁRBOL MAESTRO DE DECISIONES (1v1 · MAPA ABIERTO)
 * Parte I: árbol cronológico en 5 etapas. Cada etapa es un árbol navegable:
 *   node = { q: pregunta, opts: [{ label, tone, result?: { title, text[] }, next?: node }] }
 * Parte II: respuestas a las 14 composiciones más comunes.
 * Edita aquí los textos: el JSX no cambia.
 * ============================================================================
 */
const MAPUCHE_TREE = {
  meta: { title: 'MAPUCHE · ÁRBOL DE DECISIONES', scope: '1v1 · Mapa abierto (Arabia)' },

  stages: [
    {
      id: 1,
      key: '1',
      short: 'Etapa 1',
      nav: 'Mapa y arquetipo',
      time: '00:00–07:05',
      title: 'Generación de mapa × arquetipo rival → decisión inicial',
      intro: 'En los primeros 6 minutos cruzas dos variables: lo fácil que es cerrar tu base y la apertura Feudal más probable del rival (lo que ve tu Champi Scout).',
      tree: {
        q: '¿Apertura Feudal más probable del rival?',
        opts: [
          {
            label: 'Infantería Feudal + rango (HdA → Skirms/Archers)',
            tone: 'sky',
            result: { title: 'PLAN 3 · Defensivo anti-HdA (19+17 ald.)', text: ['3–4 a oro → 5–6 Archers + 8 Skirms (Galería + Asentamientos).'] },
          },
          {
            label: 'Caballería (apertura estándar de Scouts)',
            tone: 'amber',
            next: {
              q: '¿Cómo es la generación de tu base?',
              opts: [
                {
                  label: 'Muy abierta, recursos expuestos: quieres iniciativa',
                  tone: 'amber',
                  result: { title: 'PLAN 1 · Proactivo Champi', text: ['2 Champi pre-Feudal → 3–4 Runners (09:55) + 1 Spear (50 HP) a SU base.'] },
                },
                {
                  label: 'Cerrable en corto: prefieres pase rápido a Castillos',
                  tone: 'emerald',
                  result: { title: 'PLAN 4 · Puente limpio (19+13 = 32 ald.)', text: ['1 Galería defensiva + 1–2 Spears → Castillos a las 18:35.'] },
                },
              ],
            },
          },
          {
            label: 'Arqueros a pie (Straight Archers)',
            tone: 'emerald',
            next: {
              q: '¿Ritmo de arranque Feudal del rival y geometría?',
              opts: [
                {
                  label: 'Arranque estándar o lento + mapa abierto',
                  tone: 'amber',
                  result: { title: 'PLAN 1 · Proactivo Champi', text: ['3–4 Runners en su oro (09:55) SIN Scale Mail + Outpost → transición.'] },
                },
                {
                  label: 'Galería explosiva (18–19 pop) o tu base es cerrable',
                  tone: 'emerald',
                  result: { title: 'PLAN 2 · Económico 0 oro (19+15 = 34 ald.)', text: ['100G = Telar + Fletching → 1 Galería de Skirms de 35 HP.'] },
                },
              ],
            },
          },
        ],
      },
      sideTitle: 'Tus 4 planes base',
      side: [
        { tag: 'Plan 1 · Proactivo', tone: 'amber', text: '2 Champi Scouts (42 s) subiendo a Feudal → 3–4 Runners a las 09:55 (45 HP, 0/2, 1,10). Sin Herrería ni Scale Mail (ahorras 150W + 100F): fuerzas muros, sacas aldeanos, 1–2 Outposts y transicionas.' },
        { tag: 'Plan 2 · Económico', tone: 'emerald', text: '19+15 = 34 ald. + Carretilla. 100G = Telar + Fletching, 0 en oro hasta min 13:00, 5 granjas a las 09:35, 8–10 Skirms (Padded antes que Fletching). Castillos 1,5–2 min antes (19:25).' },
        { tag: 'Plan 3 · Defensivo', tone: 'sky', text: '19+17 = 36 ald. + Carretilla. 3→4 en oro para 5–6 Archers sin pausa (foco a infantería). 2 Asentamientos sacan 4 Skirms (11:15→13:07) y la Galería otros 4.' },
        { tag: 'Plan 4 · Puente', tone: 'emerald', text: '19+13 = 32 ald. + Carretilla. Bases cerrables contra aperturas pasivas o Scouts moderados: 0 comida en unidades, Asentamientos + 3–5 Archers, Castillos a las 18:35.' },
      ],
    },
    {
      id: 2,
      key: '2',
      short: 'Etapa 2',
      nav: 'Apertura rival',
      time: '06:30–14:30',
      title: 'Scouting de la apertura rival y adaptaciones en Feudal',
      intro: 'Entre 06:30 y 09:45 tu Champi Scout mira tres señales: ¿Cuartel temprano (<06:30)? ¿Cuántos aldeanos en oro? ¿Establo o 1–2 Galerías al pisar Feudal?',
      tree: {
        q: '¿Qué ejecuta realmente el rival?',
        opts: [
          {
            label: 'Milicias / HdA + Galería detrás',
            tone: 'rose',
            result: { title: 'PROHIBIDO Champi Runner', text: ['Cierre con Casas + 5–6 Archers (foco HdA) detrás de 8 Skirms (35 HP).'] },
          },
          {
            label: 'All-in de infantería Feudal + Arson + Skirms',
            tone: 'rose',
            result: { title: 'Igual que contra HdA', text: ['Opcional: 1 Watch Tower (125S) blindando tu oro con 4 empalizadas.'] },
          },
          {
            label: 'Establo: Scouts (1 o 2 Establos)',
            tone: 'amber',
            next: {
              q: '¿Cuál era tu plan inicial?',
              opts: [
                {
                  label: 'Plan 1 (Champi Runner)',
                  tone: 'amber',
                  result: { title: 'Runners + Spears a su base', text: ['Manda 1–2 Spearmen (50 HP) con tus 3–4 Runners a SU base + 1 Spear de Asentamiento en tus recursos.'] },
                },
                {
                  label: 'Galería (Plan 2 o 4)',
                  tone: 'emerald',
                  result: { title: 'Small-wall + Spears', text: ['Small-wall en bayas/madera/oro + 2 Spearmen (50 HP) desde Asentamientos/Cuartel. Ahorra comida.'] },
                },
              ],
            },
          },
          {
            label: '1–2 Galerías: Straight Archers',
            tone: 'emerald',
            next: {
              q: '¿Cuál era tu plan inicial?',
              opts: [
                {
                  label: 'Plan 1 (Champi Runner)',
                  tone: 'amber',
                  next: {
                    q: '¿Su oro sigue abierto en el min 10:30?',
                    opts: [
                      {
                        label: 'Cierra con muros cortos o junta 12+ Archers',
                        tone: 'sky',
                        result: { title: 'Corta en 4 Runners', text: ['NO pagues Scale Mail, planta Outpost, retíralos vivos y pon 1 Galería de Skirms.'] },
                      },
                      {
                        label: 'Oro expuesto o inamurallable',
                        tone: 'amber',
                        result: { title: 'Único caso para Scale Mail (100F)', text: ['Alarga a 7–8 Runners asfixiando su oro.'] },
                      },
                    ],
                  },
                },
                {
                  label: 'Plan 2 (0 oro, Skirms)',
                  tone: 'emerald',
                  result: { title: '1 Galería de Skirms (35 HP)', text: ['Padded ANTES que Fletching. Sombrea el centro con el +2 LoS.'] },
                },
              ],
            },
          },
          {
            label: 'Rival 100% cerrado temprano (full-wall)',
            tone: 'sky',
            result: { title: 'NO estampes Champi contra muros', text: ['+0 vs edificios: Outpost + granjas a tope → Castillos rápido.'] },
          },
        ],
      },
      sideTitle: 'Micro-adaptaciones en Feudal',
      side: [
        { tag: 'Scouts en mapa muy abierto', tone: 'amber', text: 'No gastes la madera en murallas largas: small-wall de 3–4 empalizadas apoyado en los Asentamientos (3x3, 1.200 HP), 1 Spearman en oro y otro en bayas/madera desde los mismos Asentamientos, y sube antes.' },
        { tag: 'Scouts + 1 Galería detrás', tone: 'sky', text: '2 Spearmen (50 HP) en actitud defensiva encima de tus Skirms/Archers. No persigas Scouts fuera de posición.' },
        { tag: 'Ibas a Champi y ves HdA', tone: 'rose', text: 'No investigues Runner (90F 60G) ni tomes peleas melee (el HdA gana 8 golpes a 9 y sale en 21 s vs 34 s). Deja 1 Outpost frente a su Galería y defiende con 1 Galería en casa.' },
        { tag: 'Mataste sus 3–4 HdA', tone: 'emerald', text: 'Si se queda solo con 8–10 Skirms, 2–3 Champi Runners limpian esa masa recibiendo 1–2 de daño por jabalina.' },
      ],
    },
    {
      id: 3,
      key: '3',
      short: 'Etapa 3',
      nav: 'Salida de Feudal',
      time: '14:30–20:30',
      title: '¿Cómo quedó Feudal? + segundo scouting → entrada a Castillos',
      intro: 'Durante el cierre de Feudal y los 160 s de subida evalúas tu diferencial de tempo y lo que muestra el 2.º scouting (Outposts, +2 LoS de Skirms/Spears y Castillos enemigos revelados).',
      tree: null, // se completa abajo con stage3
      sideTitle: 'Reglas del segundo scouting (16:00–19:30)',
      side: [
        { tag: 'Lectura de la piedra rival', tone: 'sky', text: 'Todo Castillo enemigo se revela al 100%. Si ves su cantera minada y no salta ningún Castillo, invierte en TCs, torres o fortificaciones menores.' },
        { tag: 'Cobra la ventana de 90 s', tone: 'emerald', text: 'Si llegaste 1,5–2 min antes tras defender con Skirms: Elite Skirmisher + Bodkin al instante y sal a destruir su bola de 15–20 Archers, levantando a la vez lo que pide su pivote (2.ª Galería + Monasterio si mete Establo; 5 a piedra si mete Taller).' },
        { tag: 'No salgas ciego a Bolas', tone: 'rose', text: 'Si conserva una masa de Skirmishers Feudales, límpiala o zonifícala primero con Mangonel o Champi.' },
      ],
    },
    {
      id: 4,
      key: '4',
      short: 'Etapa 4',
      nav: 'Macro en Castillos',
      time: '20:30–32:00',
      title: 'Lectura macro en Castillos: ¿1 TC, 2 TCs o 3+ TCs?',
      intro: 'Cuenta sus TCs entre el min 21 y el 24: decide si te quedas, igualas o castigas.',
      tree: {
        q: '¿Cuántos TCs juega el rival en Castillos (min 21–24)?',
        opts: [
          {
            label: '1 TC: all-in militar (doble oro, Mass CA + Mangos, Monk-Siege)',
            tone: 'rose',
            result: { title: 'Quédate a 1 TC', text: ['Prohibido meter TCs extra hasta frenar la 1.ª gran embestida.', 'Trash desde Asentamientos (0 madera en edificios) + Castillo en 2.ª línea → contraataque.'] },
          },
          {
            label: '2 TCs: presión de mapa + economía equilibrada',
            tone: 'emerald',
            result: { title: 'Iguala 2 TCs + 5 aldeanos a piedra', text: ['1.er Castillo en colina clave (min 23–25).', 'Dupla Bolas (-15% slow) + Konas (1,55, +3G/baja): cada pelea en campo abierto es un wipe rival.'] },
          },
          {
            label: '3 TCs: boom codicioso',
            tone: 'amber',
            next: {
              q: '¿Su economía exterior está expuesta o protegida por Castillo?',
              opts: [
                {
                  label: 'Expuesta (sin Castillo)',
                  tone: 'emerald',
                  result: { title: 'Castiga: cierre WC1', text: ['Quédate a 1–2 TCs: niega oros externos, raids dobles de Bolas/Konas y toma reliquias.'] },
                },
                {
                  label: 'Protegida con Castillo defensivo',
                  tone: 'sky',
                  result: { title: 'Flanco opuesto', text: ['Tu minimapa revela dónde puso su Castillo: ataca o planta Castillo en el flanco opuesto → Fast Imp Trebs (WC2) o 3 TCs (WC3).'] },
                },
              ],
            },
          },
        ],
      },
      sideTitle: 'Cómo jugar cada escenario de TCs',
      side: [
        { tag: 'Rival a 1 TC', tone: 'rose', text: 'Ni piedra ni madera de granjas en TCs: reserva la piedra para un Castillo defensivo en 2.ª línea (650S) si viene asedio pesado. Asentamientos como edificios militares (35,5 s por Pikeman o Elite Skirm). Tras frenar el all-in, tus montados cazan su retirada (+3G por baja).' },
        { tag: 'Rival a 2 TCs (óptimo)', tone: 'emerald', text: 'Producción militar constante + 5 mineros en piedra. Con Bolas + Konas en campo abierto, el slow elimina su capacidad de retirarse.' },
        { tag: 'Rival a 3 TCs', tone: 'amber', text: 'Regala la iniciativa. Sin Castillo: castiga maderas/oros laterales en dos frentes. Con Castillo: presiona el lado sin cobertura y sube antes con Trebuchets. Si igualas 3 TCs, Asentamientos en oros/maderas externos como productores de Pikemen/Halbs.' },
      ],
    },
    {
      id: 5,
      key: '5',
      short: 'Etapa 5',
      nav: 'Cierre de partida',
      time: '30:00+',
      title: 'Las 3 Winning Conditions en 1v1 mapa abierto',
      intro: 'Según cómo llegues al minuto 28–32, ejecuta un cierre.',
      wcs: [
        { code: 'WC1', tone: 'emerald', when: 'Dominio de campo abierto en Castillos: ganaste una pelea central o encerraste un boom.', title: 'Snowball montado de Castillos (Bolas + Konas)', exec: '2–3 Galerías de Bolas (Bodkin + Ballistics) + 1 Castillo de Konas (14 s, 1,55) + Mangonels/Rams delante. El slow impide retiradas y cada baja militar te da +3G.' },
        { code: 'WC2', tone: 'sky', when: 'Ventaja de tiempo a Imperial o control de colinas y oros centrales.', title: 'Deathball perforante de Early/Mid Imperial', exec: '25–35 Elite Bolas (rango 7, arm. 3/6, 43W 47G con Butalmapu) + pantalla de Elite Konas (55F 34G, 145 HP, 0/5) o Halberdiers (75 HP) + Malón + Chemistry + 3–4 Trebuchets.' },
        { code: 'WC3', tone: 'amber', when: 'Partida larga igualada donde se agota el oro del mapa.', title: 'Supremacía trash 0 oro + Bombard Towers', exec: 'Halberdier (75 HP) vs Hussar + Elite Skirm (50 HP, Malón) vs CA/Arbs + Slinger (50 HP, Malón) anulando Champions y snipeando Trebs/Onagers, a 22 s desde cada Asentamiento + Bombard Towers en colinas.' },
      ],
    },
  ],

  // Árbol de la etapa 3 (dos preguntas encadenadas)
  stage3: {
    tempo: [
      { label: 'VENTAJA: +1 a +2,5 min antes a Castillos', tone: 'emerald', result: { title: 'Sal al centro a cobrar esos 90 s', text: ['PROHIBIDO boomear pasivo perdonando su ejército Feudal.'] } },
      { label: 'IGUALDAD: ±30 s', tone: 'sky', result: { title: 'Transición limpia', text: ['A tu composición principal según la lectura de sus edificios.'] } },
      { label: 'DESVENTAJA: 1–2 min tarde o perdiste aldeanos', tone: 'rose', result: { title: 'Supervivencia a 1 TC', text: ['Cero TCs extra. Defiende con Asentamientos + Monasterio o Mangonel pegado al TC.'] } },
    ],
    scout2: {
      q: '2. ¿Qué confirma el 2.º scouting en su base?',
      opts: [
        { label: '2 Establos: caballería melee (Knights / Lancers / Camels)', tone: 'emerald', result: { title: 'Bolas + Pikemen + Monks', text: ['2 Galerías de Bolas (-15% slow + Bodkin) + Pikemen 65 HP (Asentamientos) + 2 Monks.'] } },
        { label: '2–3 Galerías: Cavalry Archers', tone: 'rose', result: { title: 'STOP Bolas vs CA', text: ['Elite Skirms 45 HP + Ballistics + 5 aldeanos a piedra OBLIGATORIOS (19:30 → Konas).'] } },
        { label: '2 Galerías: Crossbowmen (+ posible Taller)', tone: 'amber', result: { title: 'Caza su masa', text: ['Elite Skirms 45 HP + Bodkin + 1–2 Mangonels → 5 a piedra (Castillo de Konas).'] } },
        { label: 'Infantería (Long Sword / Eagles / Champi) + Skirms', tone: 'sky', result: { title: 'Mangonels + Slingers', text: ['Taller (1–2 Mangonels vs Skirms) + tope de 6–8 Slingers (0G vs infantería) → piedra.'] } },
        { label: 'Caballería melee + Elite Skirms', tone: 'rose', result: { title: 'Apaga la Galería', text: ['Cuartel + Asentamientos: Pikemen 65 HP + Champi Warriors 65 HP + Monks/Mangonel.'] } },
        { label: 'Doble unidad de oro a 1 TC (Xbow + Cav o CA + Cav)', tone: 'amber', result: { title: 'Quédate a 1 TC', text: ['1 unidad de oro (Bolas) + 1 counter trash (Skirm 45 HP o Pike 65 HP) + Monks.'] } },
        { label: '4–6 aldeanos en piedra o salta un Castillo revelado', tone: 'sky', result: { title: 'Lee su Castillo en el minimapa', text: ['Ubicación exacta → adapta contra su Unidad Única.'] } },
      ],
    },
  },

  // ==========================================================================
  // PARTE II: 14 COMPOSICIONES
  // fam: cav | arch | ca | inf | other
  // ==========================================================================
  compFilters: [
    { id: 'all', label: 'Todas' },
    { id: 'cav', label: 'Caballería' },
    { id: 'arch', label: 'Arqueros' },
    { id: 'ca', label: 'CA' },
    { id: 'inf', label: 'Infantería' },
    { id: 'other', label: 'Pólvora y otros' },
  ],

  readingRule: 'Lee primero "PROHIBIDO": la mayoría de derrotas con Mapuche vienen de counters por intuición (Bolas vs CA, Bolas/Slingers frente a Skirms, Skirms frente a Mangonels, Champi frente a Milicia o caballería pesada).',

  comps: [
    { n: 1, fam: 'cav', name: 'Knights / Steppe Lancers / Light Cav puros', no: 'Champi (pierde 7 vs 18 golpes y no alcanza raids)', castle: 'Bolas Riders (-15%) + Pikemen 65 HP (Asent.) + Monks', imp: 'Elite Bolas (Malón + Butalmapu) + Halbs 75 HP', group: 'cav' },
    { n: 2, fam: 'cav', name: 'Camels (Camel → Heavy Camel)', no: 'Chocar Konas o Bolas cuerpo a cuerpo sin pantalla', castle: 'Pikemen 65 HP delante + Bolas (+2 bonus y slow)', imp: 'Halbs 75 HP + Elite Bolas (+3 vs Camello + Malón)', group: 'cav' },
    { n: 3, fam: 'cav', name: 'Knights / Lancers + Elite Skirms', no: 'Bolas o Slingers (el Elite Skirm les mete 8 y 7)', castle: 'Pikemen 65 HP + Champi 65 HP (+ Monks). Con Castillo: Pike + Kona', imp: 'Halbs 75 HP + Elite Champi 80 HP / Elite Kona + Onager', group: 'cav' },
    { n: 4, fam: 'arch', name: 'Crossbowmen → Arbalesters (o + Hussar)', no: 'Bolas sin tanque en Imperial (rango 7 vs 8)', castle: 'Elite Skirms 45 HP + 1–2 Mangonels → 5 a piedra', imp: 'Elite Konas (145 HP, 0/5 = 29 flechas) + Skirms 50 HP / Halbs', group: 'arch' },
    { n: 5, fam: 'arch', name: 'Crossbowmen + Knights / Lancers (doble oro)', no: 'Investigar Pikeman o meter 3 TCs', castle: '1 TC: Elite Skirms 45 HP delante + Bolas detrás + Monks', imp: 'Elite Skirms + Elite Bolas + Halbs / Elite Konas', group: 'arch' },
    { n: 6, fam: 'arch', name: 'Crossbowmen / Arbs + Mangonels / Onagers', no: 'Acampar con Skirms frente a Mangonels', castle: '5 a piedra → Castillo → Konas (puente: Mangonel propio)', imp: 'Elite Konas (flanqueo a 1,55) + Onager con Siege Engineers (rango 9)', group: 'arch' },
    { n: 7, fam: 'ca', name: 'Cavalry Archers solos', no: 'Bolas Riders (pierden 0–10 contra CA FU)', castle: 'Elite Skirms 45 HP (0G, rango 7) + 5 a piedra (19:30)', imp: 'Elite Konas (cazan CA a 1,55) + Elite Skirms 50 HP (Malón)', group: 'ca' },
    { n: 8, fam: 'ca', name: 'Cavalry Archers + Knights / Light Cav', no: 'Pikemen expuestos al fuego de CA', castle: 'Elite Skirms 45 HP + 4–6 Bolas (solo snare a la caballería) + Monks → piedra', imp: 'Halbs 75 HP + Elite Skirms 50 HP + Elite Konas', group: 'ca' },
    { n: 9, fam: 'ca', name: 'Mass Cavalry Archers + 3–4 Mangonels', no: 'Skirms, Slingers o Bolas de frente', castle: 'Con Castillo: spam de Konas + raid de Bolas. Sin él: piedra del Mercado (2.ª línea) + Champi en Staggered', imp: 'Elite Konas + Onagers (SE) + Elite Skirms (tras limpiar el asedio)', group: 'ca' },
    { n: 10, fam: 'inf', name: 'HdA / Long Swordsman / Champion + Skirms', no: 'Champi contra la línea de Milicia; Slingers sin anti-Skirm', castle: 'Feudal: 5–6 Archers + 8 Skirms. Castillos: 1–2 Mangos + 6–8 Slingers (0G) → Konas', imp: 'Slingers 50 HP (0G, Malón) + Onagers / Heavy Scorpions + Elite Konas', group: 'inf' },
    { n: 11, fam: 'inf', name: 'Long Swordsman / Champion + Knights', no: 'Champi (pierde en melee contra ambos)', castle: 'Pikemen 65 HP + Slingers (0G) + 4–6 Bolas (slow)', imp: 'Halbs 75 HP + Slingers 50 HP (Malón) + Elite Bolas', group: 'inf' },
    { n: 12, fam: 'inf', name: 'Eagle Warriors / Champi e infantería anti-proyectil', no: 'Depender solo de proyectiles contra alta armadura', castle: 'Vs Eagles/Champi: Slingers (0G) + Bolas (o Champi). Vs anti-arquero extremo: Konas', imp: 'Elite Konas (15–21 atk melee + 3G/baja) + Slingers / Champi', group: 'inf' },
    { n: 13, fam: 'other', name: 'Unidades de pólvora + Bombard Cannons', no: 'Infantería lenta a campo abierto', castle: 'Konas (+5 vs pólvora, 1,55) + Slingers contra el asedio', imp: 'Elite Konas (145 HP, 0/5, +5 vs pólvora) + flanqueo Konas/Slingers vs BBC', group: 'other' },
    { n: 14, fam: 'other', name: '1 TC Monk + Siege · Halb + Onager · Elefantes', no: 'Konas sin Heresy contra Monks; choque estrecho contra Onager', castle: 'Vs Monk-Siege: Slingers 0G (+4 Monk, +2 resist., +3 asedio) + Atonement. Vs Elefantes: Monks + Pikes + Bolas', imp: 'Vs Halb + Onager: multi-frente Konas/Bolas + Onager (rango 9 SE) + Slingers. Vs Elefantes: Halbs 75 HP + Bolas', group: 'other' },
  ],

  // Desglose táctico por grupo de composiciones
  breakdown: {
    cav: {
      title: '1–3 · Caballería cuerpo a cuerpo',
      points: [
        'Sin escolta anti-arquero: Bolas (+2/+3 contra Caballería y Camellos, slow que baja al Knight de 1,485 a 1,26 y anula el hit-and-run del Steppe Lancer) + Pikemen 65 HP de Asentamientos + 2–3 Monks. El Camel (0 armadura proyectil) se derrite detrás de tus Pikemen.',
        'Escudo que absorbe proyectiles: anula el slow → Pikemen + Konas. Armadura que ignora el bonus: sí se ralentiza → Bolas + Heavy Scorpions o masa con Malón.',
        'Con Elite Skirms detrás: el Bolas tiene clases Archer y Cavalry Archer, recibe +4 +2 = +6 (8 por jabalina, muere en 7). Apaga la Galería y juega Pikemen 65 HP + Champi Warriors 65 HP + Monks/Mangonel.',
        'El Champi (2/5 en Castillos, 3/8 en Imp) recibe 1 por jabalina (65 jabalinas en Castillos, 80 en Imp) y mata cada Skirm en 4 golpes (3 en Imp). Mueve Pikes + Champi en un bloque; con Castillo, Pikemen + Konas (reciben 2 del Skirm).',
      ],
    },
    arch: {
      title: '4–6 · Arqueros a pie',
      points: [
        'Xbow + Knights a 1 TC: nunca Pikeman ni 3 TCs. Elite Skirms 45 HP delante (reciben 1 del Xbow) + Bolas detrás (bonus y slow sin exponerse) + 2–3 Monks.',
        'Arbalester con Bracer: rango 8 contra el 7 de tu Elite Bolas. Evita Bolas contra arqueros únicos anticaballería o de 10 de armadura proyectil.',
        'Línea frontal en Imperial: Elite Kona (145 HP, 0/5 fija: 29 flechas de Arbalester FU, 55F 34G con Butalmapu) + Elite Skirms 50 HP con Malón u Onagers con Siege Engineers (rango 9).',
      ],
    },
    ca: {
      title: '7–9 · Arqueros a caballo',
      points: [
        'La trampa del 0–10: antes de Bloodlines + Thumb Ring (CA de 50 HP y 50% de puntería) las primeras Bolas parecen pelear bien; con mejoras, 19 Bolas (1.045 HP, 2,0 s, 90%) pierden 0–10 contra 20 CA (1.400 HP, 1,8 s, 100%).',
        'Fase 1: Elite Skirms (45 HP, 0 oro, +6 vs CA, rango 7 vs 6) + 5 a piedra en 19:30–20:00. Si mezcla Knights/Light Cav: solo 4–6 Bolas o Pikemen protegidos.',
        'Con Castillo a tiempo (min 23:00): Konas sin pausa (14 s, 125 HP, 1,55 > 1,54): aguantan 3 impactos de Mangonel (125 > 120), rompen cada Mangonel en 4 golpes y cazan CA mientras un grupo raidea.',
        'Sin Castillo: prohibido Skirms, Slingers o Bolas de frente (1 de daño al Mangonel; el Slinger muere en 8 flechas). Piedra del Mercado, Castillo en 2.ª línea, raids laterales para separar sus CA de sus Mangonels (0,6) y Champi en Staggered (4 golpes).',
      ],
    },
    inf: {
      title: '10–12 · Infantería',
      points: [
        'HdA / Long Sword / Champion + Skirms: el Champi pierde contra la línea de Milicia y el Slinger tiene clase Archer (muere en 7 jabalinas). Divide tareas: 1–2 Mangonels (luego flanqueo de Konas) contra sus Skirms y Slingers (45 HP, 6 de daño neto incluso con Gambesons + Chain Mail, Malón) contra la infantería, con 4–5 Bolas ralentizando.',
        'Tope preventivo de 6–8 Slingers al pisar Castillos hasta confirmar que no pivota a Knights.',
        'Eagles estándar (55–60 HP, 3–4 de armadura proyectil) y Champi: Slingers (+4 vs infantería) + Bolas (o Champi propios de 65/80 HP).',
        'Armadura proyectil extrema (Elite Eagles de 100 HP o UUs anti-arquero, que bajan a 1 el daño): Kona / Elite Kona los aplasta en melee (15 a 21 de ataque) con +3G por baja. Contra Huskarls y Ghulams los Slingers sí ganan.',
      ],
    },
    other: {
      title: '13–14 · Pólvora, Monk + Siege, Halb + Onager y elefantes',
      points: [
        'Pólvora + BBC: el Kona (1,55, 0/3 → 0/5, +5 vs pólvora) arrolla la línea de fuego. BBC escoltados por Halbs: flanquea con Konas o volea barata de Slingers (0 oro, +3 vs asedio, rango 7).',
        '1 TC Monk + Siege: Slingers de 0 oro desde 2–3 Galerías (+4 vs Monjes, +2 resistencia a conversión, +3 vs asedio, +5 total vs Spearmen) + Atonement (325G) si hay duelo de Monjes.',
        'Halb + Onager: movilidad en dos frentes (Konas + Bolas) y centro con Onager propio con Siege Engineers (rango 9) + Slingers dispersos con Malón.',
        'Battle Elephants / Elephant Archers: Monks (Sanctity + Theocracy) + Pikemen/Halbs (+25/+28) desde Asentamientos + Bolas con el slow permanente. Contra Elephant Archers: Elite Skirms + Halbs.',
      ],
    },
  },
};

// Etapa 3: la pregunta de tempo lleva siempre al 2.º scouting
MAPUCHE_TREE.stages[2].tree = {
  q: '1. ¿Cómo quedaste al salir de Feudal?',
  opts: MAPUCHE_TREE.stage3.tempo.map((o) => ({ ...o, next: MAPUCHE_TREE.stage3.scout2 })),
};

// ============================================================================
// TONOS Y PIEZAS
// ============================================================================
const TONE = {
  emerald: { border: 'border-emerald-500/50', bg: 'bg-emerald-500/10', text: 'text-emerald-300', dot: 'bg-emerald-400', solid: 'bg-emerald-500/25' },
  sky: { border: 'border-sky-500/50', bg: 'bg-sky-500/10', text: 'text-sky-300', dot: 'bg-sky-400', solid: 'bg-sky-500/25' },
  amber: { border: 'border-amber-500/50', bg: 'bg-amber-500/10', text: 'text-amber-300', dot: 'bg-amber-400', solid: 'bg-amber-500/25' },
  rose: { border: 'border-rose-500/50', bg: 'bg-rose-500/10', text: 'text-rose-300', dot: 'bg-rose-400', solid: 'bg-rose-500/25' },
};

const FAM_TONE = { cav: 'emerald', arch: 'amber', ca: 'rose', inf: 'sky', other: 'amber' };

const Panel = ({ title, icon: Icon, tone = 'sky', right, className = '', children }) => (
  <section className={`bg-slate-900/90 border border-slate-800 rounded-lg p-3 flex flex-col min-h-0 ${className}`}>
    {title && (
      <div className="flex items-center justify-between gap-2 mb-2 shrink-0">
        <h2 className="flex items-center gap-1.5 text-[15px] font-bold uppercase tracking-wider text-slate-300">
          {Icon && <Icon className={`w-4 h-4 ${TONE[tone].text}`} />}
          {title}
        </h2>
        {right}
      </div>
    )}
    {children}
  </section>
);

// Árbol navegable: muestra el camino elegido nivel a nivel
const FlowTree = ({ root }) => {
  const [path, setPath] = useState([]);
  useEffect(() => setPath([]), [root]);

  const levels = [];
  let node = root;
  let depth = 0;
  while (node) {
    const chosen = path[depth];
    levels.push({ node, depth, chosen });
    if (chosen === undefined) break;
    const opt = node.opts[chosen];
    node = opt.next || null;
    depth += 1;
  }
  const pick = (d, i) => setPath([...path.slice(0, d), i]);

  return (
    <div className="flex flex-col gap-3">
      {levels.map(({ node: n, depth: d, chosen }) => {
        const opt = chosen !== undefined ? n.opts[chosen] : null;
        return (
          <div key={d} className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-[19px] font-bold text-slate-50">
              <span className="w-7 h-7 rounded-full bg-slate-800 border border-slate-700 text-[14px] font-mono flex items-center justify-center text-slate-300 shrink-0">{d + 1}</span>
              {n.q}
            </div>
            <div className={`grid gap-2 ${n.opts.length > 3 ? 'sm:grid-cols-2' : n.opts.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
              {n.opts.map((o, i) => {
                const on = chosen === i;
                const dim = chosen !== undefined && !on;
                const t = TONE[o.tone || 'sky'];
                return (
                  <button
                    key={i}
                    onClick={() => pick(d, i)}
                    className={`text-left rounded-md border px-3 py-2 text-[17px] leading-snug transition-all flex items-start gap-2 ${on ? `${t.border} ${t.solid} text-slate-50 font-semibold` : `border-slate-800 bg-slate-950/60 text-slate-200 hover:border-slate-600`} ${dim ? 'opacity-45' : ''}`}
                  >
                    <span className={`mt-2 w-2 h-2 rounded-full shrink-0 ${t.dot}`} />
                    <span className="flex-1">{o.label}</span>
                    <ChevronRight className={`w-4 h-4 mt-1 shrink-0 ${on ? t.text : 'text-slate-600'}`} />
                  </button>
                );
              })}
            </div>
            {opt && opt.result && (
              <div className={`rounded-lg border-l-4 border ${TONE[opt.tone || 'sky'].border} ${TONE[opt.tone || 'sky'].bg} px-3 py-2`}>
                <div className={`flex items-center gap-1.5 text-[18px] font-extrabold ${TONE[opt.tone || 'sky'].text}`}>
                  <Check className="w-4 h-4" /> {opt.result.title}
                </div>
                {opt.result.text.map((t, k) => (
                  <p key={k} className="text-[17px] text-slate-100 leading-snug mt-0.5">{t}</p>
                ))}
              </div>
            )}
          </div>
        );
      })}
      {path.length > 0 && (
        <button onClick={() => setPath([])} className="self-start flex items-center gap-1.5 text-[14px] font-semibold text-slate-400 hover:text-slate-200">
          <RotateCcw className="w-3.5 h-3.5" /> Volver a empezar
        </button>
      )}
    </div>
  );
};

const SideCards = ({ title, items }) => (
  <Panel title={title} icon={ListChecks} tone="amber" className="h-full">
    <div className="flex flex-col gap-2 overflow-y-auto min-h-0">
      {items.map((s) => (
        <div key={s.tag} className={`rounded-md border ${TONE[s.tone].border} bg-slate-950/60 px-3 py-2`}>
          <div className={`text-[14px] font-bold uppercase tracking-wider ${TONE[s.tone].text}`}>{s.tag}</div>
          <p className="text-[17px] text-slate-200 leading-snug mt-0.5">{s.text}</p>
        </div>
      ))}
    </div>
  </Panel>
);

const StageView = ({ stage }) => {
  if (stage.wcs) {
    return (
      <div className="h-full min-h-0 flex flex-col gap-2 overflow-y-auto">
        <div className="text-[17px] text-slate-300 shrink-0">{stage.intro}</div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 flex-1 min-h-0">
          {stage.wcs.map((w) => (
            <div key={w.code} className={`rounded-lg border ${TONE[w.tone].border} bg-slate-900/90 p-3 flex flex-col gap-2`}>
              <div className="flex items-center gap-2">
                <Trophy className={`w-5 h-5 ${TONE[w.tone].text}`} />
                <span className={`px-2 py-0.5 rounded font-mono font-bold text-[15px] ${TONE[w.tone].solid} ${TONE[w.tone].text}`}>{w.code}</span>
              </div>
              <div className="rounded-md bg-slate-950/70 border border-slate-800 px-3 py-2">
                <div className="text-[13px] font-bold uppercase tracking-wider text-slate-400">Cómo llegas al min 28–32</div>
                <p className="text-[17px] text-slate-200 leading-snug mt-0.5">{w.when}</p>
              </div>
              <div className={`text-[20px] font-extrabold leading-tight ${TONE[w.tone].text}`}>{w.title}</div>
              <div>
                <div className="text-[13px] font-bold uppercase tracking-wider text-slate-400">Ejecución de cierre</div>
                <p className="text-[17px] text-slate-100 leading-snug mt-0.5">{w.exec}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="h-full min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-2 overflow-y-auto lg:overflow-hidden">
      <Panel title="Árbol de decisión" icon={GitBranch} tone="sky" className="lg:col-span-7">
        <p className="text-[17px] text-slate-300 leading-snug mb-3 shrink-0">{stage.intro}</p>
        <div className="flex-1 min-h-0 overflow-y-auto pr-1">
          <FlowTree root={stage.tree} />
        </div>
      </Panel>
      <div className="lg:col-span-5 min-h-0">
        <SideCards title={stage.sideTitle} items={stage.side} />
      </div>
    </div>
  );
};

const CompsView = () => {
  const T = MAPUCHE_TREE;
  const [filter, setFilter] = useState('all');
  const [sel, setSel] = useState(7);
  const rows = useMemo(() => (filter === 'all' ? T.comps : T.comps.filter((c) => c.fam === filter)), [filter, T.comps]);
  const comp = T.comps.find((c) => c.n === sel) || T.comps[0];
  const br = T.breakdown[comp.group];
  return (
    <div className="h-full min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-2 overflow-y-auto lg:overflow-hidden">
      <Panel
        title="14 composiciones rivales"
        icon={Target}
        tone="sky"
        className="lg:col-span-5"
        right={
          <div className="flex flex-wrap items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-slate-500" />
            {T.compFilters.map((f) => (
              <button key={f.id} onClick={() => setFilter(f.id)} className={`px-2 py-0.5 rounded border text-[13px] font-semibold ${filter === f.id ? 'border-sky-500/50 bg-sky-500/15 text-sky-200' : 'border-slate-800 text-slate-400 hover:text-slate-200'}`}>
                {f.label}
              </button>
            ))}
          </div>
        }
      >
        <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-1 pr-1">
          {rows.map((c) => {
            const on = c.n === comp.n;
            const t = TONE[FAM_TONE[c.fam]];
            return (
              <button key={c.n} onClick={() => setSel(c.n)} className={`text-left rounded-md border px-2.5 py-1.5 flex items-center gap-2 transition-colors ${on ? `${t.border} ${t.solid}` : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'}`}>
                <span className={`w-8 shrink-0 text-center font-mono font-bold text-[15px] ${t.text}`}>{c.n}</span>
                <span className="text-[17px] text-slate-100 leading-snug flex-1">{c.name}</span>
                <ChevronRight className={`w-4 h-4 shrink-0 ${on ? t.text : 'text-slate-600'}`} />
              </button>
            );
          })}
        </div>
      </Panel>

      <div className="lg:col-span-7 flex flex-col gap-2 min-h-0">
        <div className={`shrink-0 rounded-lg border ${TONE[FAM_TONE[comp.fam]].border} bg-slate-900/90 px-3 py-2 flex items-center gap-2`}>
          <span className={`font-mono font-bold text-[18px] ${TONE[FAM_TONE[comp.fam]].text}`}>#{comp.n}</span>
          <span className="text-[20px] font-extrabold text-slate-50">{comp.name}</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 shrink-0">
          {[
            ['PROHIBIDO hacer', comp.no, 'rose', Ban],
            ['Tu respuesta en Castillos', comp.castle, 'emerald', Castle],
            ['Tu escalado en Imperial', comp.imp, 'sky', Crown],
          ].map(([k, v, tone, Icon]) => (
            <div key={k} className={`rounded-lg border-t-2 border ${TONE[tone].border} bg-slate-900/90 px-3 py-2`}>
              <div className={`flex items-center gap-1.5 text-[14px] font-bold uppercase tracking-wider ${TONE[tone].text}`}><Icon className="w-4 h-4" /> {k}</div>
              <p className="text-[18px] text-slate-100 leading-snug mt-1">{v}</p>
            </div>
          ))}
        </div>
        <Panel title={`Desglose táctico · ${br.title}`} icon={Swords} tone="amber" className="flex-1">
          <ul className="flex-1 min-h-0 overflow-y-auto space-y-2 pr-1">
            {br.points.map((p, i) => (
              <li key={i} className="flex gap-2 text-[17px] leading-snug text-slate-200">
                <span className="mt-2 w-2 h-2 rounded-full shrink-0 bg-amber-400" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </Panel>
        <div className="shrink-0 flex items-start gap-2 rounded-md border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-[15px] text-rose-100 leading-snug">
          <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0 text-rose-300" /> {T.readingRule}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// APP
// ============================================================================
export default function App() {
  const T = MAPUCHE_TREE;
  const [view, setView] = useState(1); // 1..5 etapas, 6 composiciones

  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (['1', '2', '3', '4', '5', '6'].includes(e.key)) setView(Number(e.key));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const stage = T.stages.find((s) => s.id === view);

  return (
    <div className="h-full w-full overflow-hidden flex flex-col bg-slate-950 text-slate-100 font-sans select-none">
      <header className="shrink-0 px-3 py-2 bg-slate-900/95 border-b border-slate-800 flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-md bg-sky-500/20 border border-sky-500/40 flex items-center justify-center shrink-0">
              <GitBranch className="w-4 h-4 text-sky-300" />
            </div>
            <div className="leading-tight min-w-0">
              <div className="font-extrabold tracking-wide text-lg text-slate-50">{T.meta.title}</div>
              <div className="text-[13px] text-slate-400">{T.meta.scope} · Teclas <span className="font-mono text-slate-300">[1–6]</span></div>
            </div>
          </div>
          <button
            onClick={() => setView(6)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-[15px] font-semibold whitespace-nowrap ${view === 6 ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200' : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'}`}
          >
            <span className={`font-mono text-[12px] px-1 rounded ${view === 6 ? 'bg-emerald-500/25' : 'bg-slate-800 text-slate-500'}`}>6</span>
            <Target className="w-4 h-4" /> Parte II · 14 composiciones
          </button>
        </div>

        {/* Línea temporal: Parte I en 5 etapas */}
        <nav className="grid grid-cols-5 gap-1">
          {T.stages.map((s) => {
            const on = view === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setView(s.id)}
                className={`relative text-left rounded-md border px-2.5 py-1.5 transition-colors ${on ? 'border-sky-500/60 bg-sky-500/15' : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'}`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className={`text-[14px] font-bold ${on ? 'text-sky-200' : 'text-slate-300'}`}>
                    <span className="font-mono text-[12px] text-slate-500 mr-1">{s.key}</span>{s.short}
                  </span>
                  <span className="flex items-center gap-1 text-[12px] font-mono text-slate-400 whitespace-nowrap"><Clock className="w-3 h-3" />{s.time}</span>
                </div>
                <div className={`text-[13px] leading-tight mt-0.5 ${on ? 'text-slate-100' : 'text-slate-400'}`}>{s.nav}</div>
                {on && <span className="absolute left-2 right-2 -bottom-px h-0.5 bg-sky-400 rounded" />}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 min-h-0 overflow-hidden p-2">
        {view === 6 ? (
          <CompsView />
        ) : (
          <div className="h-full min-h-0 flex flex-col gap-2">
            <div className="shrink-0 text-[20px] font-extrabold text-slate-50 px-1">
              <span className="text-sky-300 font-mono mr-2">{stage.time}</span>{stage.title}
            </div>
            <div className="flex-1 min-h-0"><StageView stage={stage} /></div>
          </div>
        )}
      </main>
    </div>
  );
}
