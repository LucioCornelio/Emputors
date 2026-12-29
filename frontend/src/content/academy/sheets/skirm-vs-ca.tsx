import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
  Legend,
} from "recharts";
import {
  Shield,
  Crosshair,
  AlertTriangle,
  OctagonAlert,
  Eye,
  Swords,
  Castle,
  TrendingUp,
  ChevronRight,
  Coins,
  Timer,
  Compass,
  Flame,
  CheckCircle2,
  Skull,
  ArrowRight,
  Zap,
  Sparkles,
  Layers,
} from "lucide-react";

/**
 * ============================================================================
 * CENTRALIZED TACTICAL CONFIG (Edit here for post-game or patch tweaks)
 * Age of Empires II: DE
 * ============================================================================
 */
const CHEAT_SHEET_CONFIG = {
  meta: {
    title: "ELITE SKIRM vs CAVALRY ARCHER",
    subtitle: "~1400 ELO Tactical HUD",
    patch: "",
    date: "Oct 27, 2026",
  },

  tabs: [
    { id: 1, key: "1", label: "Base Plan & Civs", icon: "Shield" },
    { id: 2, key: "2", label: "Units & Numbers", icon: "Crosshair" },
    { id: 3, key: "3", label: "Scouting Tree", icon: "Compass" },
    { id: 4, key: "4", label: "STOP & Win Cons", icon: "OctagonAlert" },
  ],

  // --------------------------------------------------------------------------
  // TAB 1: BASE PLAN, UPGRADES, BENCHMARKS & CIV VARIANTS
  // --------------------------------------------------------------------------
  tab1: {
    paradoxCards: [
      {
        id: "speed",
        title: "Speed Deficit (46–60% Slower)",
        tone: "amber",
        metric: "0.96 vs 1.40 / 1.54",
        unit: "tiles/s",
        bullets: [
          "Never chase across Arabia (~35s cross vs ~20s flank).",
          "CA dictates every fight, angle, and flank switch.",
        ],
      },
      {
        id: "siege",
        title: "Zero Siege Threat",
        tone: "rose",
        metric: "1 dmg / 3s",
        unit: "vs 9P bldgs",
        bullets: [
          "25 Skirms cannot break a House or palisade.",
          "Zero threat to vils behind walls; zero APM tax.",
        ],
      },
      {
        id: "job",
        title: "Silent Gold Mass = Real Job",
        tone: "emerald",
        metric: "100% CA Kept",
        unit: "20–25 mass",
        bullets: [
          "Opponent kites & banks every CA for a switch.",
          "Skirms buy time, gold & boom, NOT victory.",
        ],
      },
    ],

    feudalEdgeStrip: {
      routes: "Routes: A) Scouts → 2–3 Ranges CA  |  B) Feudal Range → CA",
      edges: [
        "Stable Paid (175W 50s)",
        "Bloodlines 2× Value (150F 100G: Scouts + CA 50→70 HP)",
        "16–18 Farms Free (CA=0F vs Skirm=25F)",
        "2–4 Scouts Own Vision",
      ],
    },

    benchmarks: [
      {
        label: "Skirm Cap",
        value: "18–24 Alive",
        tone: "emerald",
        detail: "20 = ~162 dmg/volley (2 CA/3s). Refill <16–18.",
      },
      {
        label: "6-Tile Rule",
        value: "5–6 Tiles Out",
        tone: "amber",
        detail: "Ahead of wall/hill, never mid (40t) or TC-passive.",
      },
      {
        label: "Vision Check",
        value: "14 LoS",
        tone: "sky",
        detail: "2 Outposts (25W 5S) + Town Watch (75F) 10–12t out (~15s warn).",
      },
      {
        label: "Stone Timing",
        value: "20:00–21:00",
        tone: "emerald",
        detail: "5–6 vils to safe Stone (post 12–15 Skirms+Pike) → 650S 1st.",
      },
      {
        label: "Relic Window",
        value: "19:00–24:00",
        tone: "sky",
        detail: "Grab 3–4 Relics (30G/m; pays 100G Monk in 3m20s). 2S+1Sp.",
      },
      {
        label: "Bloat Penalty",
        value: "+20 = 500F 700W",
        tone: "rose",
        detail: "½ Imp food / 12 farms dealing 1 dmg to Knights & Siege.",
      },
    ],

    upgradeOrder: [
      {
        step: 1,
        name: "Elite Skirmisher",
        cost: "230W 130G",
        time: "50s",
        effect: "+2 vs CA · Rng 5→7 · 26s→22s · 14→8 hits",
      },
      {
        step: 2,
        name: "Bodkin Arrow",
        cost: "200F 100G",
        time: "35s",
        effect: "+1 Atk / +1 Rng (Rng 7 outranges CA 6)",
      },
      {
        step: 3,
        name: "Leather Archer Arm",
        cost: "150F 150G",
        time: "55s",
        effect: "6P arm: 18 CA arrows vs 12 (+50% life)",
      },
      {
        step: 4,
        name: "Ballistics",
        cost: "Uni 200W + 300W 175G",
        time: "60s+60s",
        effect: "Mandatory vs 1.40–1.54 spd (7t/s = ~0.9s travel)",
      },
    ],

    traps: [
      {
        title: "SKIP THUMB RING (300F 250W)",
        detail: "0% RoF for Skirms (3.0s, +11% DPS vs +122% CA). Never stay Feudal Skirm (14 hits, 0 CA bonus).",
      },
      {
        title: "CHAIN MAIL PIKE TRAP (200F 100G)",
        detail: "Pikes STILL die in 7 CA arrows (8×7=56 > 55 HP). Only Scale Mail (100F) shifts 6→7!",
      },
    ],

    civVariants: [
      {
        id: "huns",
        name: "Huns",
        tag: "Opp CA",
        bonuses: "CA -10% Castle (36W 54G), -20% Imp (32W 48G); no Houses (-100W); Stables +20% faster.",
        threat: "Faster CA mass & surprise Knight / Light Cav timing from boosted Stables.",
        adjustment: "No Ring Archer Armor → dominate late trash war; scout Stables early.",
      },
      {
        id: "magyars",
        name: "Magyars",
        tag: "Opp CA",
        bonuses: "CA train +25% (29.6s vs 37s); Scouts -15%; free Forging/IC/BF; full CA + Imp Recurve Bow (+1 rng/atk).",
        threat: "Cheap Light Cav switch w/ free Forging + deadly late-Imp Recurve CA.",
        adjustment: "Prep Pikes early for Light Cav; close via Early Imp Treb before Recurve Bow.",
      },
      {
        id: "tatars",
        name: "Tatars",
        tag: "Opp CA",
        bonuses: "Free instant Thumb Ring & Parthian; +50% hill dmg; +2 sheep/TC; +2 CA LoS; Silk Armor (+1/+1 → 3/3).",
        threat: "Instant max-DPS CA + lethal hill trades (9 Skirm shots vs Silk Armor).",
        adjustment: "NEVER fight downhill; lock main hill with Outposts & first defensive Castle.",
      },
      {
        id: "mongols",
        name: "Mongols",
        tag: "Opp CA",
        bonuses: "CA fire +25% (1.6s base, 1.44s TR); +40% hunters; Light Cav / Steppe Lancers +20%/+30% HP (72/92 HP).",
        threat: "Fast Castle timing + tanky Steppe Lancer / Light Cav raids.",
        adjustment: "No Ring Archer Armor → win late trash; treat Steppe Lancers like Knights (Pikes ON Skirms).",
      },
      {
        id: "japanese",
        name: "Japanese",
        tag: "Opp CA",
        bonuses: "CA +2 atk vs foot archers (excl. Skirms); 100% full CA tree (BL, TR, Bracer, RAA, PT).",
        threat: "Pure Crossbow loses direct trades; scales fully into Imperial Age.",
        adjustment: "Mandatory Elite Skirm umbrella early; pivot to Early Imp timing or Siege/Tech switch.",
      },
      {
        id: "khitans",
        name: "Khitans",
        tag: "Opp CA",
        bonuses: "Castle HCA -50% (450F 250G 50s → 60 HP, 7→9 atk, 80% acc, 1/0, 30s); 2× Forging/IC; NO BL/Knt/Mang (Rocket Cart).",
        threat: "HCA kills Skirm in 12 arrows (not 18); Pastures LC boom; Rocket Cart (8×5 true dmg).",
        adjustment: "7 Skirm shots kill HCA (no BL); snipe Rocket Carts w/ fast Cav or Redemption; scout Pastures.",
      },
      {
        id: "patch185872",
        name: "Meta Note",
        tag: "Meta",
        bonuses: "12 Euro civs replaced CA with Mounted Crossbowman. Chinese lost HCA. Vietnamese +20% HP = foot archers/Skirms only.",
        threat: "Outdated muscle memory prepping anti-CA against civs that no longer field CA.",
        adjustment: "Verify opponent tech tree on loading screen before committing to anti-CA gameplan.",
      },
      {
        id: "your_archer",
        name: "Your Civ: Archer/Inf",
        tag: "Player",
        bonuses: "Britons, Ethiopians, Vikings, Dravidians, Bohemians, Koreans, Celts, Saxons.",
        threat: "No Camels & weak/incomplete Knights; pure Xbow loses mobility & trades vs CA.",
        adjustment: "Play Elite Skirm (18–24 cap) + Pikes/Monks → Early Imp Arb + Bracer + Chem + Treb.",
      },
      {
        id: "your_meso",
        name: "Your Civ: Meso/Amer",
        tag: "Player",
        bonuses: "Aztecs, Maya (Eagle Warrior); Incas, Mapuche, Muisca, Tupi (Champi Warrior).",
        threat: "Early Castle lacks mass/armor to chase CA in open fields.",
        adjustment: "Open Elite Skirm umbrella → hide 3–4 Barracks → pop 12–15 Eagles/Champis (+2 arm, 5P).",
      },
    ],
  },

  // --------------------------------------------------------------------------
  // TAB 2: UNIT STAT CARDS & INTERACTIVE CHARTS
  // --------------------------------------------------------------------------
  tab2: {
    unitGroups: {
      core: [
        {
          name: "Elite Skirmisher",
          tone: "emerald",
          cost: "25F 35W (60)",
          upgrade: "230W 130G · 50s",
          train: "22s",
          hp: "35",
          atk: "3→5 (+4 Arch, +2 CA, +4 Sp)",
          arm: "0/4 → 2/6",
          rng: "5→7 (min 1)",
          rof: "3.0s (0.52s del · 90%)",
          spd: "0.96 (Lith 1.056)",
          note: "Feudal Skirm: 26s, 30 HP, 0 CA bonus, rng 4→6 (14 hits!).",
        },
        {
          name: "Cavalry Archer",
          tone: "rose",
          cost: "40W 60G (100) · Hun 36/54",
          upgrade: "Khitan HCA: 450F 250G",
          train: "37s (Mag 29.6s)",
          hp: "50 / 70 BL (HCA 60)",
          atk: "6→8 (HCA 7→9 · +2 Sp)",
          arm: "0/0 → 2/2 (Tatar 3/3)",
          rng: "4→6",
          rof: "2.0s (1.8s TR · Mon 1.44s)",
          spd: "1.40 / 1.54 Husb",
          note: "0.91s delay · 50%→100% acc w/ TR (HCA base 80%).",
        },
        {
          name: "Pikeman",
          tone: "amber",
          cost: "35F 25W (60)",
          upgrade: "160F 90G · 35s",
          train: "22s",
          hp: "55",
          atk: "4 (+22 vs Cav)",
          arm: "0/0 → 2/2",
          rng: "Melee",
          rof: "3.0s",
          spd: "1.00",
          note: "4 hits vs Light Cav (3 no BL). Dies in 6 / 7 / 7 CA arrows (0/+1/+2).",
        },
        {
          name: "Knight / Light Cav",
          tone: "sky",
          dual: true,
          subA: {
            title: "Knight",
            cost: "60F 75G · 30s",
            stats: "100/120 HP · 10 atk · 2/2→4/4 · 1.35/1.485 spd",
            note: "Takes 1 dmg from Skirm (120 hits); kills Skirm in 5 (4 w/ IC).",
          },
          subB: {
            title: "Light Cav (Upg 150F 50G 45s)",
            cost: "80F 0G · 30s",
            stats: "60/80 HP (Mon 72/92) · 7 (+10 Monk) · 0/2→2/4 · 1.50/1.65",
            note: "19% conv resist (8–10s). Takes 1 dmg from Skirm (80 hits).",
          },
        },
      ],
      siege: [
        {
          name: "Monk + Key Techs",
          tone: "sky",
          cost: "100G (Monastery 175W 40s)",
          upgrade: "Sanctity 175G 60s",
          train: "51s",
          hp: "30 → 45 Sanctity",
          atk: "Convert (Rng 9)",
          arm: "0/0",
          rng: "9",
          rof: "n/a",
          spd: "0.70",
          note: "Redemption (475G 50s): converts Mang/Scorp/RC at rng 9. Survives 1 Mang shot w/ Sanctity.",
        },
        {
          name: "Mangonel / Rocket Cart",
          tone: "rose",
          dual: true,
          subA: {
            title: "Mangonel (WS 200W 40s)",
            cost: "160W 135G · 46s",
            stats: "50 HP · 40 atk (+35 bldg, +12 siege, -1 Monk) · 0/6 · Rng 7 · 0.60",
            note: "Outranges TC (6). Walled Mangonel kills Ram in 4 shots (55 dmg).",
          },
          subB: {
            title: "Rocket Cart (Chn/Jur/Khi/Kor)",
            cost: "135W 155G · 40s",
            stats: "45 HP · 8×5 true dmg (ignores non-siege armor) · Rng 7",
            note: "Replaces Mangonel; snipe w/ fast Cav or Redemption (rng 9).",
          },
        },
        {
          name: "Scorpion / Battering Ram",
          tone: "amber",
          dual: true,
          subA: {
            title: "Scorpion",
            cost: "75W 75G · 30s",
            stats: "40 HP · 11 pierce pass-thru · 0/7 · Rng 7 (10) · 0.65 spd",
            note: "Affected by Ballistics. Use Staggered.",
          },
          subB: {
            title: "Battering Ram",
            cost: "160W 75G · 36s",
            stats: "175 HP · +150 bldg, +40 siege · -3/180 arm · LoS 5 · 0.60 spd",
            note: "Skirms deal 1 dmg! Loom Vil deals 6 dmg/hit (3 - (-3)).",
          },
        },
        {
          name: "Anti-CA Breakers",
          tone: "emerald",
          dual: true,
          subA: {
            title: "Camel Rider",
            cost: "55F 60G · 22s",
            stats: "100/120 HP · 6 (+9 Cav) · 1.45 / 1.595 Husb",
            note: "Priority vs 6+ Knights if civ has Camels (BL + Scale/Chain).",
          },
          subB: {
            title: "Eagle / Champi Warrior",
            cost: "Eagle 20F 50G · Champi 50F 25G",
            stats: "55 HP (65 Map) · 3+2 = 5P arm · +3 Siege · 1.10–1.265 spd",
            note: "Take 3 dmg from CA. Hide 3–4 Barracks → pop 12–15 +2 arm.",
          },
        },
      ],
    },

    charts: {
      breakpoints: {
        skirmToCA: [
          {
            label: "0-Arm No-BL",
            shots: 5,
            color: "#10b981",
            formula: "(5 - 0) + 6 = 11 dmg → ⌈50/11⌉ = 5 shots",
            note: "Early Castle window before opp gets Padded/BL.",
          },
          {
            label: "Full No-BL",
            shots: 6,
            color: "#10b981",
            formula: "(5 - 2) + 4 + 2 = 9 dmg → ⌈50/9⌉ = 6 shots",
            note: "Standard Castle upgrades vs 50 HP CA.",
          },
          {
            label: "Khitan HCA",
            shots: 7,
            color: "#38bdf8",
            formula: "(5 - 2) + 6 = 9 dmg → ⌈60/9⌉ = 7 shots",
            note: "Khitans lack Bloodlines (60 HP HCA, 2P arm).",
          },
          {
            label: "Full Castle BL",
            shots: 8,
            color: "#f59e0b",
            formula: "(5 - 2) + 4 + 2 = 9 dmg → ⌈70/9⌉ = 8 shots",
            note: "Standard mid-Castle benchmark (70 HP CA).",
          },
          {
            label: "Tatar Silk Arm",
            shots: 9,
            color: "#f59e0b",
            formula: "(5 - 3) + 6 = 8 dmg → ⌈70/8⌉ = 9 shots",
            note: "Silk Armor (+1/+1 → 3/3) + avoid downhill!",
          },
          {
            label: "TRAP: Feudal",
            shots: 14,
            color: "#f43f5e",
            formula: "(4 - 2) + 3 + 0 = 5 dmg → ⌈70/5⌉ = 14 shots",
            note: "No Elite = 0 CA bonus, rng 6, ~2× shots!",
          },
        ],
        caToTarget: [
          {
            label: "Pike 0/0",
            shots: 6,
            color: "#f43f5e",
            formula: "8 + 2 bonus = 10 dmg → ⌈55/10⌉ = 6 arrows",
            note: "Pikes melt in open field; keep ON Skirms.",
          },
          {
            label: "Pike +1 / +2",
            shots: 7,
            color: "#f43f5e",
            formula: "+1: 9 dmg (7) | +2: 8 dmg (7×8=56 > 55 HP!)",
            note: "TRAP: Chain Mail (+2) gives 0 extra arrows vs CA!",
          },
          {
            label: "Skirm 0-Arm",
            shots: 9,
            color: "#f59e0b",
            formula: "8 - 4 = 4 dmg → ⌈35/4⌉ = 9 arrows",
            note: "Half effective HP without archer armor.",
          },
          {
            label: "Skirm +1 / HCA",
            shots: 12,
            color: "#f59e0b",
            formula: "8 - 5 = 3 dmg (or Khitan 9 - 6 = 3) → 12 arrows",
            note: "Missing Leather costs -33% survival (12 vs 18).",
          },
          {
            label: "Full +2 Skirm",
            shots: 18,
            color: "#10b981",
            formula: "8 - 6 = 2 dmg → ⌈35/2⌉ = 18 arrows",
            note: "Target Castle breakpoint (Leather Archer Armor).",
          },
          {
            label: "Knight +2 BL",
            shots: 30,
            color: "#38bdf8",
            formula: "8 - 4 = 4 dmg → ⌈120/4⌉ = 30 arrows",
            note: "Hidden late-Castle Knight switch tanks CA.",
          },
          {
            label: "Imp / No-Bodk",
            shots: 35,
            color: "#10b981",
            formula: "8 - 8 (or 7 - 6) = 1 dmg → 35 arrows",
            note: "Bracer+RAA Skirm (rng 8) takes 1 dmg from Castle CA.",
          },
        ],
      },
      resources: {
        imperialBill: [
          {
            label: "Arb+Bracer",
            Food: 625,
            Wood: 0,
            Gold: 450,
            total: 1075,
            note: "Ready 50s into Imp (Xbow researched on way up).",
          },
          {
            label: "Skirm Imp Core",
            Food: 850,
            Wood: 0,
            Gold: 650,
            total: 1500,
            note: "Bracer + Chemistry + Ring Archer Armor.",
          },
          {
            label: "Full Arb+Core",
            Food: 1475,
            Wood: 0,
            Gold: 1100,
            total: 2575,
            note: "Complete Arb + Bracer + Chem + RAA package.",
          },
          {
            label: "Opp: HCA+Huss",
            Food: 2450,
            Wood: 0,
            Gold: 2000,
            total: 4450,
            note: "HCA + Bracer + Chem + Parthian + RAA + Hussar.",
          },
          {
            label: "Opp: +Cav Arm",
            Food: 3050,
            Wood: 0,
            Gold: 2350,
            total: 5400,
            note: "Includes Chain + Plate Barding (600F 350G).",
          },
        ],
        castleValue: [
          {
            label: "10 Elite Skirms",
            Food: 250,
            Wood: 350,
            Gold: 0,
            total: 600,
            note: "0 Gold · 220s range-time · wins direct fight vs 6 CA.",
          },
          {
            label: "6 Cav Archers",
            Food: 0,
            Wood: 240,
            Gold: 360,
            total: 600,
            note: "360 Gold · 222s range-time · 0 Food (free boom).",
          },
          {
            label: "+20 Bloat Skirms",
            Food: 500,
            Wood: 700,
            Gold: 0,
            total: 1200,
            note: "Wasted: ½ Imp food / 12 farms dealing 1 dmg to Siege/Knt.",
          },
        ],
      },
    },
  },

  // --------------------------------------------------------------------------
  // TAB 3: INTERACTIVE SCOUTING DECISION TREE
  // --------------------------------------------------------------------------
  tab3: {
    tree: [
      {
        id: "base",
        code: "BASE",
        label: "Base Setup (18–24 Skirms)",
        sub: "Bodkin/Leather/Ballistics · 2 Outposts",
        tone: "emerald",
        children: [],
      },
      {
        id: "3a",
        code: "3a",
        label: "CA + Knights (or Steppe Lancers)",
        sub: "Uses Feudal Stable · Heavy Gold",
        tone: "amber",
        children: [
          {
            id: "3a-1",
            code: "3a-1",
            label: "2–5 Support Knights",
            sub: "Monks (Rng 9) + Sanctity",
            tone: "sky",
          },
          {
            id: "3a-2",
            code: "3a-2",
            label: "6+ Mass Knights",
            sub: "Camels OR Defensive Pikes ON Skirms",
            tone: "rose",
          },
        ],
      },
      {
        id: "3b",
        code: "3b",
        label: "CA + Light Cavalry",
        sub: "0G Food Spam · 2:1 Trash + 3 TCs",
        tone: "emerald",
        children: [],
      },
      {
        id: "3c",
        code: "3c",
        label: "CA + Forward Siege Push",
        sub: "1 TC All-In · Pause Ballistics!",
        tone: "rose",
        children: [
          {
            id: "3c-1",
            code: "3c-1",
            label: "Battering Rams",
            sub: "Stand Ground + Vils / Melee / Walled Mang",
            tone: "amber",
          },
          {
            id: "3c-2",
            code: "3c-2",
            label: "Mangonels / Scorpions / Rocket Carts",
            sub: "Staggered + 3 Low-APM Anti-Siege Paths",
            tone: "rose",
          },
        ],
      },
      {
        id: "3d",
        code: "3d",
        label: "Double-Flank Raids & Forward Castle",
        sub: "Short Funnel Walls + Stone Race",
        tone: "amber",
        children: [
          {
            id: "3d-1",
            code: "3d-1",
            label: "Spotted Early (Vils / Foundation)",
            sub: "6-Tile Trap · Shift-Click Builders",
            tone: "sky",
          },
          {
            id: "3d-2",
            code: "3d-2",
            label: "Emergency: Castle 70–80% Up",
            sub: "Pull 11 Tiles + Counter-Castle + Imp Treb",
            tone: "rose",
          },
        ],
      },
    ],

    nodes: {
      base: {
        title: "BASE SETUP: Elite Skirmisher Umbrella",
        badge: "DEFAULT STANCE",
        tone: "emerald",
        mathPills: [
          "Cap: 18–24 Skirms",
          "20 Skirms = 2 CA / 3s",
          "2 Outposts + TW = 14 LoS",
          "Stone: 5–6 vils @ 20–21m",
        ],
        tell: [
          "2–4 Feudal Scouts patrolling outside your walls.",
          "Opponent hits Castle w/ 16–18 farms + 2–3 Ranges.",
          "No immediate Stable/Stone/Siege spike spotted yet.",
        ],
        eco: [
          "2–3 TCs depending on pressure; only 4–5 Gold vils.",
          "Send 5–6 vils to safe Stone at min 20–21 for 650S.",
          "Bank saved Gold for fast Imperial or hidden switch.",
        ],
        response: [
          "Strict order: Elite → Bodkin → Leather → Ballistics.",
          "Hold 18–24 Skirms 5–6 tiles ahead of wall/hill.",
          "Place 2 Outposts 10–12 tiles out; grab 3–4 Relics (19–24m).",
        ],
        mistake: [
          "Chasing CA across Arabia ('dog chasing car', 0.96 vs 1.54).",
          "Overproducing 35–50 Skirms (+20 burns 500F 700W).",
        ],
      },

      "3a": {
        title: "3a. CA + Knights (or Steppe Lancers)",
        badge: "DOUBLE-GOLD PRESSURE",
        tone: "amber",
        mathPills: [
          "Knight: 60F 75G · 120 HP · 4/4 arm",
          "Skirm deals 1 dmg (120 hits)",
          "Needs 14–15 Gold vils (1 TC)",
        ],
        tell: [
          "14–16+ farms + early 2nd Gold Mining Camp.",
          "Click Feudal Scout: +1 Scale Barding Armor researched.",
          "Heavy gold drain → opponent almost always 1 TC.",
        ],
        eco: [
          "Max 2 TCs (TC1 + safe wood/gold TC).",
          "Stay 1 TC for 90–120s vs early 2-Stable all-in.",
          "Delay 3rd TC until first Knight wave is stopped.",
        ],
        response: [
          "Scout Knight count immediately to choose sub-branch.",
          "2–5 Knights → 2–3 Monks + Sanctity behind walls.",
          "6+ Knights → Camels (BL+Arm) OR Pikes ON Skirms.",
        ],
        mistake: [
          "Dropping blind 3rd TC against 1-TC double-gold push.",
          "Letting Skirms auto-fire at 4-armor Knights (1 dmg).",
        ],
      },

      "3a-1": {
        title: "3a-1. 2–5 Support Knights",
        badge: "MONK COUNTER",
        tone: "sky",
        mathPills: [
          "Monastery: 175W 40s",
          "Monk: 100G · Rng 9",
          "Sanctity: 175G (+15 → 45 HP)",
        ],
        tell: [
          "Single Stable active; 2–5 Knights probing walls.",
          "CA hovering behind Knights to snipe exposed units.",
        ],
        eco: [
          "2 TCs (TC1 + safe wood/gold TC).",
          "Spend 175W on Monastery + house walls BEFORE 3rd TC.",
        ],
        response: [
          "Elite → Bodkin → Leather → Monastery (2–3 Monks) → Sanctity → Ballistics.",
          "Skirms (rng 7) zone CA (rng 6) away from your Monks.",
          "Convert Knights at rng 9 if they hit walls/houses.",
        ],
        mistake: [
          "Exposing 30 HP Monks without Sanctity (45 HP) to CA volleys.",
          "Walking Monks outside your Skirms' rng 7 protective umbrella.",
        ],
      },

      "3a-2": {
        title: "3a-2. 6+ Mass Knights",
        badge: "DEFENSIVE PIKE / CAMEL",
        tone: "rose",
        mathPills: [
          "Pikeman: 160F 90G 35s",
          "Scale Mail (100F): 6→7 CA arrows",
          "Chain Mail (200F 100G): STILL 7!",
        ],
        tell: [
          "2 Stables pumping + Chain Barding Armor.",
          "1-TC opponent investing 14–15 vils on Gold.",
        ],
        eco: [
          "Hold 2 TCs (or 1 TC vs all-in); cut Skirms at cap.",
          "Send 5–6 Stone vils at 20–21m to win first Castle.",
        ],
        response: [
          "If Camels: Bloodlines + Scale/Chain Barding + Camels.",
          "No Camels: Pikeman → Scale Mail → Ballistics (delay Chain Mail!).",
          "Park Pikes in Defensive Stance ONTOP of Skirms (zero chasing).",
        ],
        mistake: [
          "Chasing forward w/ Pikes (CA +2 bonus kills in 6–7 arrows).",
          "Rushing Chain Mail before Ballistics (0 extra arrows vs CA!).",
        ],
      },

      "3b": {
        title: "3b. CA + Light Cavalry",
        badge: "BOOM & TRASH WAR",
        tone: "emerald",
        mathPills: [
          "Light Cav: 80F 0G · 80 HP BL",
          "Pike: 24 dmg = 4 hits (3 no BL)",
          "Ratio: 2 Skirms : 1 Pike",
        ],
        tell: [
          "20–26+ farms (or Khitan Pastures) + 2nd Stable + extra TCs.",
          "Forging or Scale Barding clicked on Scouts mid-Castle.",
          "Requires 1000W+ setup, NOT an immediate all-in.",
        ],
        eco: [
          "Wall cleanly and boom to 3 TCs immediately.",
          "Research Hand Cart; bank 100% Gold for fast Imperial.",
        ],
        response: [
          "Bodkin + Leather → Pikeman → Scale Mail → Ballistics → Hand Cart.",
          "Play 2:1 trash (20 Skirms + 10–12 Pikes); park 2 Pikes Defensive per wood/gold.",
          "Stop combat Monks (19% conv, +10 LC bonus); Relics/heal only.",
        ],
        mistake: [
          "Staying 1 TC (opponent outbooms you with 0G Light Cav).",
          "Keeping Monks in front against Light Cav (+10 bonus).",
        ],
      },

      "3c": {
        title: "3c. CA + Forward Siege Push",
        badge: "1-TC ALL-IN ALERT",
        tone: "rose",
        mathPills: [
          "Workshop: 200W 40s",
          "Pause Ballistics (500 res!)",
          "HARD 1 TC (cancel 3rd TC)",
        ],
        tell: [
          "2–4 forward vils crossing mid escorted by CA (spotted by Outposts).",
          "CA stop raiding flanks and camp static at front wall.",
          "Opponent score stalls (spent wood on Workshop, no TCs).",
        ],
        eco: [
          "HARD 1 TC (if 2 TCs up, cancel/delay 3rd TC immediately).",
          "Survive with TC alive = you win eco automatically.",
        ],
        response: [
          "Pause Ballistics (500 res doesn't kill Rams or Mangonels).",
          "Cut Skirms → divert Gold/Wood to anti-siege branch (3c-1 / 3c-2).",
        ],
        mistake: [
          "Blind 3 TCs at min 19 (#1 instant loss @ 1400 ELO).",
          "Open-field Mangonel duel vs 1.54 spd CA (loses 295 res free).",
        ],
      },

      "3c-1": {
        title: "3c-1. CA + Battering Rams",
        badge: "MELEE / VIL RESPONSE",
        tone: "amber",
        mathPills: [
          "Ram: 175 HP · -3 / 180 arm",
          "Loom Vil = 6 dmg/hit",
          "Walled Mangonel = 4 shots (55 dmg)",
        ],
        tell: [
          "Forward Workshop pushing Rams (160W 75G) at walls/TC.",
          "CA hovering behind Ram to snipe defenders.",
        ],
        eco: [
          "Hold 1–2 TCs; keep 5–6 repair/pop-out vils near front wall.",
        ],
        response: [
          "Put Skirms on Stand Ground: manual focus CA at rng 7 ONLY.",
          "Kill Ram w/ 5–6 Loom vils (6 dmg/hit), 3–4 Knights/LC/Pikes, OR 1 walled Mangonel.",
        ],
        mistake: [
          "Leaving Skirms on Attack Move (they auto-shoot 180-armor Ram for 1 dmg!).",
        ],
      },

      "3c-2": {
        title: "3c-2. Mangonels / Scorpions / Rocket Carts",
        badge: "3 LOW-APM PATHS",
        tone: "rose",
        mathPills: [
          "Mang/Scorp/RC: Rng 7",
          "Redemption: 475G (Rng 9)",
          "Castle: Rng 10 w/ Bodkin",
        ],
        tell: [
          "Mangonel (50 HP), Scorpion (40 HP, Ballistics), or Khitan Rocket Cart (8×5 true dmg).",
        ],
        eco: [
          "1 TC (max 2); pause Ballistics → fund chosen anti-siege path immediately.",
        ],
        response: [
          "Always Staggered Formation + pick ONE clean path:",
          "1) Back Stable: 4–5 Knights/LC (or 5–6 Eagles/Champis +3 siege) flank siege.",
          "2) Redemption (475G) + Sanctity (175G): convert from behind wall at rng 9.",
          "3) Walled def Mangonel (anti-Mang only) OR def Castle (rng 10).",
        ],
        mistake: [
          "Eating 1–2 Mangonel shots in Box formation.",
          "Walking Mangonel into open field vs 1.54 spd CA.",
        ],
      },

      "3d": {
        title: "3d. Double-Flank Raids & Forward Castle",
        badge: "POSITIONAL TRAP",
        tone: "amber",
        mathPills: [
          "Castle: 650S · Rng 10 (Bodk)",
          "Stone Wall: 5S · 1800 HP",
          "Town Watch (75F) = 14 LoS",
        ],
        tell: [
          "4–7 enemy vils on Stone; no 3rd TC.",
          "Double-flank feint: 5–6 CA poke left wood + 5–6 CA right wood simultaneously.",
        ],
        eco: [
          "2 TCs + early 4–6 vils on Stone (post 12 Skirms).",
          "Do NOT burn starting 200S on 3rd TC if enemy mines Stone!",
        ],
        response: [
          "Town Watch → Bodkin → Leather → Ballistics → 650S Castle.",
          "Replace huge perimeter walls w/ short TC-to-woodline Stone/House funnel walls.",
          "Park single Skirm mass center/front hill; never chase 5 CA side-to-side.",
        ],
        mistake: [
          "Pulling entire Skirm mass to flank raids while 10 vils walk mid.",
          "Forgetting Stone mining → enemy Castle lands 4 min before yours.",
        ],
      },

      "3d-1": {
        title: "3d-1. Castle Spotted Early: The 6-Tile Trap",
        badge: "DENY FOUNDATION",
        tone: "sky",
        mathPills: [
          "6v=75s · 8v=60s · 10v=50s",
          "14 Skirms = 1 Vil dead / 3s",
          "Span/Sic: 33–46s build!",
        ],
        tell: [
          "2 Outposts (14 LoS) spot 8–10 vils ~15s before foundation drops.",
          "Enemy macro limit: cannot afford mass CA + 6+ Knt + 650S before min 25–28.",
        ],
        eco: [
          "Maintain 2 TCs + 5–6 Stone vils to drop your own hill Castle next.",
        ],
        response: [
          "Step 18–20 Skirms + 8–10 Pikes (Defensive ON Skirms) 5–6 tiles out.",
          "Shift-right-click builders w/ Skirms (rng 7): kills 1 vil/3s (10 vils die <50%).",
          "Forces CA into rng 7 (2 CA/volley) & Knights straight into your Pikes!",
        ],
        mistake: [
          "Waiting passively behind walls while Castle goes up free.",
          "Sending Pikes forward onto foundation (CA melts Pikes in 7 arrows).",
        ],
      },

      "3d-2": {
        title: "3d-2. Emergency: Castle Already 70–80% Up",
        badge: "DO NOT SUICIDE",
        tone: "rose",
        mathPills: [
          "Castle Rng: 10 (Pull 11t)",
          "4800 HP · 11×5 arrows",
          "Treb Rng: 16 (200W 200G)",
        ],
        tell: [
          "Missed Outpost; Castle already 75%+ under 15 CA + 8 Knights + 10 vils.",
        ],
        eco: [
          "Evacuate exposed wood/gold vils back immediately.",
          "Spend banked trash Gold to click Fast Imperial BEFORE opponent.",
        ],
        response: [
          "ZERO SUICIDE! Pull Skirms & Pikes 11 tiles back (outside rng 10).",
          "Drop your own counter-Castle 11–12 tiles away covering core eco.",
          "Hit Imp first → Trebuchet (rng 16) turns his 650S + 2m vil walk into rubble.",
        ],
        mistake: [
          "Diving Skirms & Pikes under an 80% Castle and throwing the game.",
        ],
      },
    },
  },

  // --------------------------------------------------------------------------
  // TAB 4: STOP SIGNALS & CANONICAL WIN CONDITIONS
  // --------------------------------------------------------------------------
  tab4: {
    magicCap: {
      headline: "MAGIC CAP: 18–24 ELITE SKIRMS ALIVE",
      math: "20 Skirms = ~162 dmg/volley (2 CA / 3s)",
      rule: "CUT QUEUES AT 20 · REFILL ONLY <16–18 · 35–50 SKIRMS = AUTO-LOSS (+20 BURNS 500F 700W)",
    },

    stopSignals: [
      {
        num: "STOP #1",
        trigger: "2 Active Stables OR +1/+2 Cav Armor",
        action: "Cut Skirms cold → route ALL Food/Wood into Pikemen (or Camels/Monks).",
        metric: "Pikeman: 160F 90G 35s",
      },
      {
        num: "STOP #2",
        trigger: "Forward Vils OR Siege Workshop",
        action: "Cut Skirms & pause Ballistics (500 res) → fund Stable Cav, Redemption+Sanctity, or Def Mang/Castle.",
        metric: "HARD 1 TC · Staggered",
      },
      {
        num: "STOP #3",
        trigger: "CA Stop Front Pressure + Short Walls Done",
        action: "Hold Skirm cap → pour Food into 3 TCs + Hand Cart + 650 Stone + Imp Click.",
        metric: "Target: 75–85 Vils",
      },
      {
        num: "STOP #4",
        trigger: "~60s to Imp Click OR Clicked Imperial",
        action: "Spend 0 more Food on Skirms → mass gold closer (Xbow→Arb, Knt→Cav, Eagle/Champi, UU) for Trebs.",
        metric: "190s Up → 15–20 Gold Units",
      },
    ],

    winConditions: [
      {
        id: "wc1",
        title: "Win Con 1: Early Imp Timing Push",
        badge: "GOLD STANDARD @ 1400 ELO",
        tone: "emerald",
        steps: [
          {
            label: "Eco Edge",
            text: "Saved Castle Gold → click Imp 2–4 min earlier (1000F 800G, 190s) on 3 TCs (75–85 vils) + Def Castle.",
          },
          {
            label: "190s Transit",
            text: "Add 3–4 Ranges (+2–3 Barracks for Halbs 300F 600G); tech Xbow (175F 100G) & mass 15–20 behind Skirms.",
          },
          {
            label: "50s Imp Spike",
            text: "Click Bracer + Arb + Chem + 2–3 Trebs (200W 200G, rng 16). Costs 625F 450G vs opp's 4,450–5,400 HCA+Huss bill!",
          },
          {
            label: "Zero-Micro Close",
            text: "Treb front Castle/TC; park Arb+Skirm+Pike Stand Ground (rng 8, 8P arm = 1 dmg from Castle CA).",
          },
        ],
      },
      {
        id: "wc2",
        title: "Win Con 2: Hidden Late-Castle Tech Switch",
        badge: "SURPRISE KNOCKOUT",
        tone: "amber",
        steps: [
          {
            label: "Trigger",
            text: "Long Castle vs Light Cav/Siege (no Pikes or stone walls at home) + 800+ banked Gold.",
          },
          {
            label: "Secret Setup",
            text: "Hide 2–3 Stables (3–4 Barracks Meso) in back corner. Tech BL + +2 Arm (120 HP, 4P = 30 CA arrows) OR Eagle/Champi +2 (5P = 3 dmg).",
          },
          {
            label: "Execution",
            text: "Show 0 units until 8–10 Knights +2 or 12–15 Eagles/Champis +2 ready → slam eco/siege while Skirms pin CA mid.",
          },
          {
            label: "Castle UU Closers",
            text: "Huskarl (Goths), Ghulam (Hindustanis), Camel Archer (Berbers), Rattan (Viet), War Wagon (Koreans), Plumed (Maya).",
          },
        ],
      },
      {
        id: "wc3",
        title: "Win Con 3: Hills, Relics & Gold Starvation",
        badge: "ATTRITION STRANGLE",
        tone: "sky",
        steps: [
          {
            label: "Min 19–24 Relics",
            text: "Grab 3–4 of 5 Relics (30G/min each = 90–120G/min infinite; pays 100G Monk in 3m20s). Escort 2 Skirms + 1 Spear.",
          },
          {
            label: "Hill Castles",
            text: "Drop 650S Castles on hills (+25% dealt / -25% taken; -40% Georgians) locking enemy 2nd/3rd & neutral golds.",
          },
          {
            label: "Endgame Collapse",
            text: "Every dead CA burns 60G forever. Your 0G Halb + Bracer/RAA Skirm shreds Hussars (Huns/Mongols lack RAA!).",
          },
          {
            label: "Infinite Siege",
            text: "Relics fund endless Trebuchets, Bombard Cannons, or Arbs/Champions once mines run dry.",
          },
        ],
      },
    ],
  },
};

// ============================================================================
// SEMANTIC STYLE HELPERS
// ============================================================================
const TONE_STYLES = {
  emerald: {
    border: "border-emerald-500/40",
    topBorder: "border-t-2 border-t-emerald-400",
    leftBorder: "border-l-2 border-l-emerald-400",
    bgSoft: "bg-emerald-500/10",
    text: "text-emerald-400",
    badge: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/30",
  },
  amber: {
    border: "border-amber-500/40",
    topBorder: "border-t-2 border-t-amber-400",
    leftBorder: "border-l-2 border-l-amber-400",
    bgSoft: "bg-amber-500/10",
    text: "text-amber-400",
    badge: "bg-amber-500/15 text-amber-300 border border-amber-500/30",
  },
  rose: {
    border: "border-rose-500/40",
    topBorder: "border-t-2 border-t-rose-500",
    leftBorder: "border-l-2 border-l-rose-500",
    bgSoft: "bg-rose-500/10",
    text: "text-rose-400",
    badge: "bg-rose-500/15 text-rose-300 border border-rose-500/30",
  },
  sky: {
    border: "border-sky-500/40",
    topBorder: "border-t-2 border-t-sky-400",
    leftBorder: "border-l-2 border-l-sky-400",
    bgSoft: "bg-sky-500/10",
    text: "text-sky-400",
    badge: "bg-sky-500/15 text-sky-300 border border-sky-500/30",
  },
};

const TAB_ICONS = {
  Shield,
  Crosshair,
  Compass,
  OctagonAlert,
};

// Custom Dark-Mode Tooltip for Breakpoints Chart
const BreakpointTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-slate-950/95 border border-slate-600 rounded px-2.5 py-2 shadow-xl max-w-[240px]">
      <div className="text-[11px] font-bold text-slate-100 flex items-center justify-between gap-2">
        <span>{d.label}</span>
        <span className="font-mono text-amber-400">{d.shots} hits</span>
      </div>
      <div className="font-mono text-[10px] text-sky-300 mt-1">{d.formula}</div>
      <div className="text-[10px] text-slate-300 mt-1 leading-tight">{d.note}</div>
    </div>
  );
};

// Custom Dark-Mode Tooltip for Resource Asymmetry Chart
const ResourceTooltip = ({ active, payload }) => {
  if (!active || !payload || !payload.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-slate-950/95 border border-slate-600 rounded px-2.5 py-2 shadow-xl max-w-[240px]">
      <div className="text-[11px] font-bold text-slate-100 flex items-center justify-between gap-2">
        <span>{d.label}</span>
        <span className="font-mono text-emerald-400">{d.total.toLocaleString()} res</span>
      </div>
      <div className="flex gap-2 font-mono text-[10px] mt-1">
        <span className="text-rose-300">F: {d.Food}</span>
        <span className="text-amber-300">W: {d.Wood}</span>
        <span className="text-yellow-300">G: {d.Gold}</span>
      </div>
      <div className="text-[10px] text-slate-300 mt-1 leading-tight">{d.note}</div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const [activeTab, setActiveTab] = useState(1);
  const [selectedCivId, setSelectedCivId] = useState("huns");
  const [unitGroup, setUnitGroup] = useState("core");
  const [bpMode, setBpMode] = useState("skirmToCA");
  const [resMode, setResMode] = useState("imperialBill");
  const [selectedNodeId, setSelectedNodeId] = useState("base");

  // Hotkeys 1-4 for instant tab switching on second monitor
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.key >= "1" && e.key <= "4") {
        setActiveTab(Number(e.key));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const selectedCiv =
    CHEAT_SHEET_CONFIG.tab1.civVariants.find((c) => c.id === selectedCivId) ||
    CHEAT_SHEET_CONFIG.tab1.civVariants[0];

  const activeNode =
    CHEAT_SHEET_CONFIG.tab3.nodes[selectedNodeId] ||
    CHEAT_SHEET_CONFIG.tab3.nodes.base;

  return (
    <div className="h-full w-full overflow-hidden flex flex-col bg-[#0f172a] text-slate-100 select-none font-sans">
      {/* ================================================================== */}
      {/* TOP NAVIGATION BAR (~48px)                                         */}
      {/* ================================================================== */}
      <header className="h-12 shrink-0 bg-slate-950/90 border-b border-slate-700/80 px-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="leading-tight truncate">
            <div className="flex items-center gap-2">
              <h1 className="text-xs sm:text-sm font-extrabold tracking-wide text-slate-100 truncate">
                {CHEAT_SHEET_CONFIG.meta.title}
              </h1>
            </div>
            <p className="text-[10px] text-slate-400 font-medium">
              {CHEAT_SHEET_CONFIG.meta.subtitle} · Keys{" "}
              <span className="font-mono text-slate-300">[1–4]</span>
            </p>
          </div>
        </div>

        {/* 4-Tab Nav */}
        <nav className="flex items-center gap-1.5">
          {CHEAT_SHEET_CONFIG.tabs.map((tab) => {
            const IconComp = TAB_ICONS[tab.icon];
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[11px] sm:text-xs font-bold transition-all cursor-pointer border ${
                  isActive
                    ? "bg-slate-800 text-emerald-300 border-emerald-500/60 shadow-[0_0_10px_rgba(16,185,129,0.18)]"
                    : "bg-slate-900/60 text-slate-400 border-slate-700/70 hover:text-slate-200 hover:border-slate-600"
                }`}
              >
                <span
                  className={`font-mono text-[10px] px-1 rounded ${
                    isActive
                      ? "bg-emerald-500/20 text-emerald-300"
                      : "bg-slate-800 text-slate-500"
                  }`}
                >
                  {tab.key}
                </span>
                <IconComp className="w-3.5 h-3.5 hidden sm:block" />
                <span className="whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </header>

      {/* ================================================================== */}
      {/* MAIN CONTENT VIEWPORT (flex-1 min-h-0)                             */}
      {/* ================================================================== */}
      <main className="flex-1 min-h-0 p-2.5 flex flex-col gap-2 overflow-y-auto lg:overflow-hidden">
        {/* ================================================================ */}
        {/* TAB 1: BASE PLAN & CIV VARIANTS                                  */}
        {/* ================================================================ */}
        {activeTab === 1 && (
          <div className="flex-1 min-h-0 flex flex-col gap-2">
            {/* ROW 1: Core Rule / Paradox (55%) + Benchmarks (45%) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 flex-[1.15] min-h-0">
              {/* Left: Paradox Cards + Feudal Strip */}
              <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700 rounded-lg p-2 flex flex-col justify-between gap-1.5 min-h-0">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    Core Rule &amp; Tempo Paradox
                  </span>
                  <span className="text-[10px] font-mono text-slate-400">
                    Skirms = Umbrella, Not Closer
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 flex-1 min-h-0">
                  {CHEAT_SHEET_CONFIG.tab1.paradoxCards.map((card) => {
                    const st = TONE_STYLES[card.tone];
                    return (
                      <div
                        key={card.id}
                        className={`bg-slate-900/80 border border-slate-700/80 ${st.topBorder} rounded p-2 flex flex-col justify-between`}
                      >
                        <div>
                          <div className={`text-[11px] font-bold ${st.text} leading-tight`}>
                            {card.title}
                          </div>
                          <div className="mt-1 flex items-baseline gap-1">
                            <span className="font-mono font-bold text-sm text-slate-100 tabular-nums">
                              {card.metric}
                            </span>
                            <span className="text-[10px] text-slate-400">{card.unit}</span>
                          </div>
                        </div>
                        <ul className="mt-1.5 space-y-0.5 text-[10.5px] text-slate-300 leading-snug">
                          {card.bullets.map((b, i) => (
                            <li key={i} className="flex items-start gap-1">
                              <span className={`${st.text} font-bold`}>•</span>
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>

                {/* Mini Feudal Edge Footer Strip */}
                <div className="bg-slate-950/70 border border-slate-700/70 rounded px-2 py-1 flex flex-wrap items-center justify-between gap-1 text-[10px]">
                  <span className="font-bold text-sky-300">
                    {CHEAT_SHEET_CONFIG.tab1.feudalEdgeStrip.routes}
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {CHEAT_SHEET_CONFIG.tab1.feudalEdgeStrip.edges.map((edge, idx) => (
                      <span
                        key={idx}
                        className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 font-mono text-[9.5px]"
                      >
                        {edge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Fixed Timings & Benchmarks (2x3 Grid) */}
              <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700 rounded-lg p-2 flex flex-col gap-1.5 min-h-0">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                    <Timer className="w-3.5 h-3.5 text-emerald-400" />
                    Fixed Timings &amp; Benchmarks
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400">
                    Castle Age Targets
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 flex-1 min-h-0">
                  {CHEAT_SHEET_CONFIG.tab1.benchmarks.map((bm, i) => {
                    const st = TONE_STYLES[bm.tone];
                    return (
                      <div
                        key={i}
                        className={`bg-slate-900/80 border border-slate-700/80 ${st.leftBorder} rounded p-1.5 flex flex-col justify-between`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-bold uppercase text-slate-400">
                            {bm.label}
                          </span>
                        </div>
                        <div className={`font-mono font-bold text-xs ${st.text} tabular-nums my-0.5`}>
                          {bm.value}
                        </div>
                        <div className="text-[10px] text-slate-300 leading-tight">
                          {bm.detail}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ROW 2: Mandatory Upgrade Order + 2 Rose Trap Badges */}
            <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-2 shrink-0">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                  Mandatory Upgrade Order (Strict Sequence)
                </span>
                <span className="text-[10px] font-mono text-rose-400 font-bold">
                  AVOID THE 2 UPGRADE TRAPS →
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-1.5 items-stretch">
                {/* 4 Steps */}
                <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {CHEAT_SHEET_CONFIG.tab1.upgradeOrder.map((u) => (
                    <div
                      key={u.step}
                      className="bg-slate-900/90 border border-amber-500/30 rounded p-1.5 flex flex-col justify-between relative"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-300 font-mono font-bold text-[10px] flex items-center justify-center">
                          {u.step}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                          {u.time}
                        </span>
                      </div>
                      <div className="text-[11.5px] font-bold text-slate-100 mt-0.5 leading-tight">
                        {u.name}
                      </div>
                      <div className="font-mono text-[10px] font-bold text-amber-300 tabular-nums">
                        {u.cost}
                      </div>
                      <div className="text-[10px] text-slate-300 leading-tight mt-0.5">
                        {u.effect}
                      </div>
                    </div>
                  ))}
                </div>

                {/* 2 Rose Trap Badges */}
                <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5">
                  {CHEAT_SHEET_CONFIG.tab1.traps.map((trap, i) => (
                    <div
                      key={i}
                      className="bg-rose-950/50 border border-rose-500/50 rounded px-2 py-1.5 flex items-start gap-1.5"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                      <div className="leading-tight">
                        <div className="text-[10.5px] font-mono font-bold text-rose-300">
                          TRAP: {trap.title}
                        </div>
                        <div className="text-[10px] text-rose-100/85 mt-0.5">
                          {trap.detail}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ROW 3: Interactive Civ / Variant Selector */}
            <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-2 flex-1 min-h-0 flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                  Interactive Civ &amp; Matchup Variants
                </span>
                <div className="flex flex-wrap gap-1">
                  {CHEAT_SHEET_CONFIG.tab1.civVariants.map((civ) => {
                    const active = civ.id === selectedCiv.id;
                    return (
                      <button
                        key={civ.id}
                        onClick={() => setSelectedCivId(civ.id)}
                        className={`px-2 py-1 rounded text-[10.5px] font-bold transition-all cursor-pointer border ${
                          active
                            ? "bg-sky-500/20 text-sky-200 border-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.2)]"
                            : "bg-slate-900/70 text-slate-400 border-slate-700 hover:text-slate-200 hover:border-slate-500"
                        }`}
                      >
                        {civ.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic 3-Column Tactical Readout */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 flex-1 min-h-0">
                <div className="bg-slate-900/80 border border-slate-700/80 border-l-2 border-l-sky-400 rounded p-2 flex flex-col justify-center">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
                      Bonuses &amp; Key Stats
                    </span>
                    <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                      {selectedCiv.tag}
                    </span>
                  </div>
                  <p className="text-xs text-slate-100 leading-snug font-medium">
                    {selectedCiv.bonuses}
                  </p>
                </div>

                <div className="bg-slate-900/80 border border-slate-700/80 border-l-2 border-l-rose-500 rounded p-2 flex flex-col justify-center">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 mb-1">
                    Primary Threat / Constraint
                  </span>
                  <p className="text-xs text-slate-100 leading-snug font-medium">
                    {selectedCiv.threat}
                  </p>
                </div>

                <div className="bg-slate-900/80 border border-slate-700/80 border-l-2 border-l-emerald-400 rounded p-2 flex flex-col justify-center">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 mb-1">
                    Exact Tactical Adjustment
                  </span>
                  <p className="text-xs text-slate-100 leading-snug font-medium">
                    {selectedCiv.adjustment}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 2: UNITS & KEY NUMBERS                                       */}
        {/* ================================================================ */}
        {activeTab === 2 && (
          <div className="flex-1 min-h-0 flex flex-col gap-2">
            {/* TOP HALF: Compact Unit Stat Cards with Filter Toggle */}
            <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-2 flex flex-col gap-2 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Swords className="w-3.5 h-3.5 text-emerald-400" />
                  Castle Age Unit Stat Cards
                </span>
                <div className="flex bg-slate-900 p-0.5 rounded border border-slate-700">
                  <button
                    onClick={() => setUnitGroup("core")}
                    className={`px-2.5 py-0.5 rounded text-[10.5px] font-bold cursor-pointer transition-colors ${
                      unitGroup === "core"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Core Duel &amp; Anti-Cav
                  </button>
                  <button
                    onClick={() => setUnitGroup("siege")}
                    className={`px-2.5 py-0.5 rounded text-[10.5px] font-bold cursor-pointer transition-colors ${
                      unitGroup === "siege"
                        ? "bg-sky-500/20 text-sky-300"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Siege, Monk &amp; Breakers
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {CHEAT_SHEET_CONFIG.tab2.unitGroups[unitGroup].map((u, idx) => {
                  const st = TONE_STYLES[u.tone];
                  if (u.dual) {
                    return (
                      <div
                        key={idx}
                        className={`bg-slate-900/90 border border-slate-700/90 ${st.topBorder} rounded p-2 flex flex-col justify-between gap-1.5`}
                      >
                        <div className={`text-xs font-extrabold ${st.text}`}>
                          {u.name}
                        </div>
                        <div className="bg-slate-950/60 rounded p-1.5 border border-slate-800">
                          <div className="flex justify-between items-center text-[10.5px] font-bold text-slate-200">
                            <span>{u.subA.title}</span>
                            <span className="font-mono text-amber-300 text-[10px]">
                              {u.subA.cost}
                            </span>
                          </div>
                          <div className="font-mono text-[9.5px] text-slate-300 mt-0.5">
                            {u.subA.stats}
                          </div>
                          <div className="text-[9.5px] text-slate-400 mt-0.5 leading-tight">
                            {u.subA.note}
                          </div>
                        </div>
                        <div className="bg-slate-950/60 rounded p-1.5 border border-slate-800">
                          <div className="flex justify-between items-center text-[10.5px] font-bold text-slate-200">
                            <span>{u.subB.title}</span>
                            <span className="font-mono text-amber-300 text-[10px]">
                              {u.subB.cost}
                            </span>
                          </div>
                          <div className="font-mono text-[9.5px] text-slate-300 mt-0.5">
                            {u.subB.stats}
                          </div>
                          <div className="text-[9.5px] text-slate-400 mt-0.5 leading-tight">
                            {u.subB.note}
                          </div>
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div
                      key={idx}
                      className={`bg-slate-900/90 border border-slate-700/90 ${st.topBorder} rounded p-2 flex flex-col justify-between gap-1`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className={`text-xs font-extrabold ${st.text}`}>
                          {u.name}
                        </span>
                        <span className="font-mono text-[10px] font-bold text-amber-300 tabular-nums">
                          {u.cost}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-[10px] font-mono bg-slate-950/60 rounded p-1.5 border border-slate-800">
                        <div>
                          <span className="text-slate-500">HP:</span>{" "}
                          <span className="text-slate-100 font-bold">{u.hp}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">TRN:</span>{" "}
                          <span className="text-slate-100 font-bold">{u.train}</span>
                        </div>
                        <div className="col-span-2">
                          <span className="text-slate-500">ATK:</span>{" "}
                          <span className="text-slate-100 font-bold">{u.atk}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">ARM:</span>{" "}
                          <span className="text-slate-100 font-bold">{u.arm}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">RNG:</span>{" "}
                          <span className="text-slate-100 font-bold">{u.rng}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">SPD:</span>{" "}
                          <span className="text-slate-100 font-bold">{u.spd}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">ROF:</span>{" "}
                          <span className="text-slate-100 font-bold">{u.rof}</span>
                        </div>
                      </div>

                      <div className="text-[10px] text-slate-300 leading-tight">
                        <span className="font-mono text-sky-300 font-bold">Upg:</span>{" "}
                        {u.upgrade} · {u.note}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* BOTTOM HALF: 2 Side-by-Side Interactive Recharts Bar Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 flex-1 min-h-[250px]">
              {/* Chart 1: Combat Breakpoints */}
              <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-2.5 flex flex-col min-h-0">
                <div className="flex items-center justify-between gap-2 mb-1.5 shrink-0">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-200">
                      Combat Breakpoints (Shots / Arrows to Kill)
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Hover bars for exact damage formula &amp; upgrade impact
                    </div>
                  </div>
                  <div className="flex bg-slate-900 p-0.5 rounded border border-slate-700 shrink-0">
                    <button
                      onClick={() => setBpMode("skirmToCA")}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                        bpMode === "skirmToCA"
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      Skirm → CA
                    </button>
                    <button
                      onClick={() => setBpMode("caToTarget")}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                        bpMode === "caToTarget"
                          ? "bg-rose-500/20 text-rose-300"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      CA → Target
                    </button>
                  </div>
                </div>

                <div className="flex-1 min-h-0 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={CHEAT_SHEET_CONFIG.tab2.charts.breakpoints[bpMode]}
                      margin={{ top: 8, right: 12, left: -18, bottom: 4 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                      <XAxis
                        dataKey="label"
                        tick={{ fill: "#cbd5e1", fontSize: 10 }}
                        axisLine={{ stroke: "#475569" }}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: "#94a3b8", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip content={<BreakpointTooltip />} cursor={{ fill: "rgba(148,163,184,0.08)" }} />
                      <Bar dataKey="shots" radius={[4, 4, 0, 0]} maxBarSize={42}>
                        {CHEAT_SHEET_CONFIG.tab2.charts.breakpoints[bpMode].map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Chart 2: Resource Asymmetry */}
              <div className="bg-[#1e293b] border border-slate-700 rounded-lg p-2.5 flex flex-col min-h-0">
                <div className="flex items-center justify-between gap-2 mb-1.5 shrink-0">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-200">
                      Cost &amp; Resource Asymmetry (F / W / G)
                    </div>
                    <div className="text-[10px] text-slate-400">
                      Stacked resource bill: why Early Imp crushes CA
                    </div>
                  </div>
                  <div className="flex bg-slate-900 p-0.5 rounded border border-slate-700 shrink-0">
                    <button
                      onClick={() => setResMode("imperialBill")}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                        resMode === "imperialBill"
                          ? "bg-amber-500/20 text-amber-300"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      Imp Bill
                    </button>
                    <button
                      onClick={() => setResMode("castleValue")}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                        resMode === "castleValue"
                          ? "bg-sky-500/20 text-sky-300"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      Castle Value
                    </button>
                  </div>
                </div>

                <div className="flex-1 min-h-0 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={CHEAT_SHEET_CONFIG.tab2.charts.resources[resMode]}
                      margin={{ top: 8, right: 12, left: -10, bottom: 4 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                      <XAxis
                        dataKey="label"
                        tick={{ fill: "#cbd5e1", fontSize: 10 }}
                        axisLine={{ stroke: "#475569" }}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fill: "#94a3b8", fontSize: 10 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip content={<ResourceTooltip />} cursor={{ fill: "rgba(148,163,184,0.08)" }} />
                      <Legend wrapperStyle={{ fontSize: "10px", paddingTop: "2px" }} />
                      <Bar dataKey="Food" stackId="a" fill="#f43f5e" maxBarSize={44} />
                      <Bar dataKey="Wood" stackId="a" fill="#f59e0b" maxBarSize={44} />
                      <Bar dataKey="Gold" stackId="a" fill="#eab308" radius={[4, 4, 0, 0]} maxBarSize={44} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 3: INTERACTIVE SCOUTING DECISION TREE                        */}
        {/* ================================================================ */}
        {activeTab === 3 && (
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-2.5">
            {/* LEFT COLUMN (5 cols): Interactive Visual Decision Flow Tree */}
            <div className="lg:col-span-5 bg-[#1e293b] border border-slate-700 rounded-lg p-2.5 flex flex-col min-h-0 overflow-y-auto">
              <div className="flex items-center justify-between mb-2 shrink-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                  <Compass className="w-3.5 h-3.5 text-sky-400" />
                  Opponent Adaptation Tree (Click Node)
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  4 Branches + Sub-Paths
                </span>
              </div>

              <div className="flex-1 flex flex-col justify-between gap-1.5">
                {CHEAT_SHEET_CONFIG.tab3.tree.map((branch) => {
                  const isBranchSelected = selectedNodeId === branch.id;
                  const st = TONE_STYLES[branch.tone];
                  return (
                    <div key={branch.id} className="flex flex-col gap-1">
                      <button
                        onClick={() => setSelectedNodeId(branch.id)}
                        className={`w-full text-left px-2.5 py-1.5 rounded border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          isBranchSelected
                            ? `bg-slate-800 ${st.border} ${st.leftBorder} shadow-md`
                            : "bg-slate-900/80 border-slate-700/80 hover:border-slate-500"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${st.badge}`}
                            >
                              {branch.code}
                            </span>
                            <span className="text-xs font-bold text-slate-100 truncate">
                              {branch.label}
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5 truncate">
                            {branch.sub}
                          </div>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 ${
                            isBranchSelected ? st.text : "text-slate-600"
                          }`}
                        />
                      </button>

                      {/* Nested Sub-Branches */}
                      {branch.children && branch.children.length > 0 && (
                        <div className="pl-4 ml-2.5 border-l border-slate-600/70 flex flex-col gap-1">
                          {branch.children.map((sub) => {
                            const isSubSelected = selectedNodeId === sub.id;
                            const subSt = TONE_STYLES[sub.tone];
                            return (
                              <button
                                key={sub.id}
                                onClick={() => setSelectedNodeId(sub.id)}
                                className={`w-full text-left px-2 py-1 rounded border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                                  isSubSelected
                                    ? `bg-slate-800 ${subSt.border} ${subSt.leftBorder}`
                                    : "bg-slate-950/60 border-slate-800 hover:border-slate-600"
                                }`}
                              >
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5">
                                    <span
                                      className={`font-mono text-[9.5px] font-bold px-1 rounded ${subSt.badge}`}
                                    >
                                      {sub.code}
                                    </span>
                                    <span className="text-[11px] font-bold text-slate-200 truncate">
                                      {sub.label}
                                    </span>
                                  </div>
                                  <div className="text-[9.5px] text-slate-400 truncate">
                                    {sub.sub}
                                  </div>
                                </div>
                                <ChevronRight
                                  className={`w-3.5 h-3.5 shrink-0 ${
                                    isSubSelected ? subSt.text : "text-slate-600"
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN (7 cols): Dynamic Detail Panel (4 Fixed 2x2 Blocks) */}
            <div className="lg:col-span-7 bg-[#1e293b] border border-slate-700 rounded-lg p-3 flex flex-col gap-2.5 min-h-0">
              {/* Top Strip: Active Node Title + Key Math Pills */}
              <div className="bg-slate-950/75 border border-slate-700/80 rounded-lg p-2.5 shrink-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-extrabold text-slate-100">
                    {activeNode.title}
                  </h2>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                      TONE_STYLES[activeNode.tone].badge
                    }`}
                  >
                    {activeNode.badge}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {activeNode.mathPills.map((pill, i) => (
                    <span
                      key={i}
                      className="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded bg-slate-800 text-amber-300 border border-slate-700 tabular-nums"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              {/* EXACTLY 4 FIXED 2x2 BLOCKS */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 flex-1 min-h-0">
                {/* Block 1: Scouting Tell */}
                <div className="bg-slate-900/90 border border-sky-500/40 border-t-2 border-t-sky-400 rounded-lg p-2.5 flex flex-col">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Eye className="w-4 h-4 text-sky-400" />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">
                      1. Scouting Tell (60–90s Early)
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-200 leading-snug">
                    {activeNode.tell.map((item, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-sky-400 font-bold">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Block 2: Target Economy / TCs */}
                <div className="bg-slate-900/90 border border-emerald-500/40 border-t-2 border-t-emerald-400 rounded-lg p-2.5 flex flex-col">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Coins className="w-4 h-4 text-emerald-400" />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                      2. Target Economy / TCs
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-200 leading-snug">
                    {activeNode.eco.map((item, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-emerald-400 font-bold">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Block 3: Low-APM Military & Upgrade Response */}
                <div className="bg-slate-900/90 border border-amber-500/40 border-t-2 border-t-amber-400 rounded-lg p-2.5 flex flex-col">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Swords className="w-4 h-4 text-amber-400" />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                      3. Low-APM Military &amp; Upgrade Response
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-200 leading-snug">
                    {activeNode.response.map((item, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-amber-400 font-bold">▸</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Block 4: Fatal Mistake to Avoid */}
                <div className="bg-rose-950/35 border border-rose-500/50 border-t-2 border-t-rose-500 rounded-lg p-2.5 flex flex-col">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Skull className="w-4 h-4 text-rose-400" />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-rose-300">
                      4. Fatal Mistake to Avoid
                    </span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-rose-100 leading-snug">
                    {activeNode.mistake.map((item, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-rose-400 font-bold">✕</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 4: STOP SIGNALS & WIN CONDITIONS                             */}
        {/* ================================================================ */}
        {activeTab === 4 && (
          <div className="flex-1 min-h-0 flex flex-col gap-2.5">
            {/* TOP ROW (~42%): Magic Cap Banner + 4 High-Visibility STOP Cards */}
            <div className="bg-[#1e293b] border border-rose-500/40 rounded-lg p-2.5 flex flex-col gap-2 flex-[0.85] min-h-0">
              {/* Magic Cap Banner */}
              <div className="bg-rose-950/60 border border-rose-500/60 rounded px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 shrink-0">
                <div className="flex items-center gap-2">
                  <OctagonAlert className="w-4 h-4 text-rose-400 shrink-0" />
                  <span className="font-mono font-extrabold text-xs text-rose-200">
                    {CHEAT_SHEET_CONFIG.tab4.magicCap.headline}
                  </span>
                  <span className="hidden sm:inline-block font-mono text-[10.5px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-200">
                    {CHEAT_SHEET_CONFIG.tab4.magicCap.math}
                  </span>
                </div>
                <span className="font-mono text-[10px] font-bold text-amber-300">
                  {CHEAT_SHEET_CONFIG.tab4.magicCap.rule}
                </span>
              </div>

              {/* 4 STOP Alert Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 flex-1 min-h-0">
                {CHEAT_SHEET_CONFIG.tab4.stopSignals.map((sig, i) => (
                  <div
                    key={i}
                    className="bg-slate-900/95 border border-rose-500/45 border-t-2 border-t-rose-500 rounded-lg p-2 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <span className="font-mono text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300">
                          {sig.num}
                        </span>
                        <span className="font-mono text-[10px] text-amber-300 font-bold">
                          {sig.metric}
                        </span>
                      </div>
                      <div className="text-xs font-extrabold text-rose-200 leading-tight">
                        {sig.trigger}
                      </div>
                    </div>
                    <div className="text-[11px] text-slate-200 leading-snug mt-1.5 pt-1.5 border-t border-slate-800">
                      <span className="text-emerald-400 font-bold">→ </span>
                      {sig.action}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BOTTOM ROW (~58%): 3 Canonical Win Conditions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5 flex-[1.15] min-h-0">
              {CHEAT_SHEET_CONFIG.tab4.winConditions.map((wc) => {
                const st = TONE_STYLES[wc.tone];
                return (
                  <div
                    key={wc.id}
                    className={`bg-[#1e293b] border border-slate-700 ${st.topBorder} rounded-lg p-2.5 flex flex-col gap-2 min-h-0`}
                  >
                    <div className="flex items-center justify-between gap-2 shrink-0">
                      <h3 className={`text-xs font-extrabold ${st.text} leading-tight`}>
                        {wc.title}
                      </h3>
                      <span className={`font-mono text-[9.5px] font-bold px-1.5 py-0.5 rounded shrink-0 ${st.badge}`}>
                        {wc.badge}
                      </span>
                    </div>

                    <div className="flex-1 flex flex-col justify-between gap-1.5 min-h-0">
                      {wc.steps.map((step, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-900/85 border border-slate-700/80 rounded px-2 py-1.5 flex items-start gap-2"
                        >
                          <span
                            className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 mt-0.5 ${st.badge}`}
                          >
                            {idx + 1}. {step.label}
                          </span>
                          <p className="text-[11px] text-slate-200 leading-snug">
                            {step.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}