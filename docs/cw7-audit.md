# Auditoría de la herramienta Clan Wars VII (3v3)

Fecha: 3 dic 2026, al terminar la Clan Wars VII. Código revisado: `main` f2cd470. Supabase revisado en solo lectura.
Objetivo: dejar por escrito el estado de la herramienta para el próximo torneo (qué hay, qué falla, qué mejorar y cómo archivarla).
Descripción funcional completa: `cw7-draft-tool.md`. Arquitectura general: `architecture.md`.

## 1. Resumen

- La herramienta funciona y cubre el ciclo completo de un partido: scouting del rival, draft de mapas, planificación de civs por escenario y draft en vivo con previsión del rival.
- Los motores con lógica delicada (draft de mapas, carga de partido en el Execution Draft) tienen tests y pasan (10 de 10). El seguimiento del draft en vivo (`processEvents`) y la previsión de picks (`forecast.js`) no tienen tests.
- Seguridad correcta: todas las tablas `cw7_*` tienen RLS por rol (miembros leen, admin escribe; scouting lo escriben los miembros).
- El problema principal de cara al futuro es que todo está atado a CW7 (mapas, civs, formato, nombres de tablas y ruta). Para el próximo torneo conviene generalizar, no copiar.
- Riesgo operativo más alto en un partido real: si se recarga la página durante un draft en vivo se pierden las civs confirmadas y los esenciales marcados.

## 2. Inventario

### Pestañas (ruta `/tools/clan-wars-vii`)

| Pestaña | Archivo | Quién la usa | Datos |
|---|---|---|---|
| Execution Draft | `pages/ClanWarsVII.jsx` (líneas 565 a 1310 aprox.) | miembros | aoe2cm (socket), `cw7_draft_plans`, `cw7_civ_scenarios`, `cw7_rival_drafts`, `cw7_rival_profiles` |
| Civ Planner | `pages/cw7/CivPlanner.jsx` | miembros leen, admin edita | `cw7_civ_scenarios`, sandbox en localStorage |
| Map Draft | `pages/cw7/MapDraftPlanner.jsx` + `mapDraftEngine.js` | miembros leen, admin edita | `cw7_civ_scenarios.map_draft`, `cw7_rival_drafts`, base del clan en localStorage |
| Meta Explorer | dentro de `ClanWarsVII.jsx` | público | `public/db_3v3.json` (0,8 MB) |
| Plan Creator | `pages/admin/DraftPlanCreator.jsx` (también en `/admin/draft-plan-creator`) | admin | `cw7_draft_plans` |
| Rival Scouting | `pages/cw7/RivalScouting.jsx`, `MapDraftsView.jsx`, `mapDrafts.js`, `matchPage.js` | miembros | `cw7_rival_drafts`, `cw7_rival_profiles`, aoe2cm |

Tamaño del código: unas 3.900 líneas (ClanWarsVII.jsx 1.340, CivPlanner 581, DraftPlanCreator 441, RivalScouting 384, MapDraftPlanner 377, resto en módulos pequeños).

### Datos en Supabase (3 dic 2026, 296 kB en total)

| Tabla | Filas | Contenido |
|---|---|---|
| `cw7_draft_plans` | 8 | Planes por mapa: Colosseum y Socotra "Gladiadores Alados", Crescent "Marea y Martillo", Fortress "Operación Testudo" y "Pax Romana", Grand Bara "Vasallaje", Nomad "Leviatán Errante", Tres Leches "4 leches" |
| `cw7_rival_drafts` | 23 | Drafts de 5 rivales: DKalentando el Bingo (8), DKmino a la Titofneta (6), Potassium (6), Pnal (2), Conquis E (1) |
| `cw7_rival_profiles` | 3 | Estadísticas de mapas de Conquis E, DKmino a la Titofneta, DKalentando el Bingo |
| `cw7_civ_scenarios` | 1 | Un partido: "New match" vs DKalentando el Bingo, BO5, 30 nov 2026, 2 escenarios y setup de Map Draft |
| `backup.cw7_*` | 4 | Copias del 12 nov (RLS) y del 18 nov (`cw7_civ_scenarios`) |

Datos que solo viven en el navegador (no se archivan con Supabase): sandbox del Civ Planner (`cw7-civ-planner-v1`), base de % de victoria del clan por mapa y % por rival del Map Draft (`cw7-map-draft-v1`), último partido elegido en cada pestaña.

## 3. Organización del código

| # | Hallazgo | Impacto | Propuesta |
|---|---|---|---|
| O1 | `ClanWarsVII.jsx` mezcla la carcasa de la página, el Execution Draft completo, el Meta Explorer y la conexión al socket (1.340 líneas). | Difícil de tocar sin romper algo. | Separar en `ExecutionDraft.jsx`, `MetaExplorer.jsx` y un módulo puro `draftState.js` (`processEvents`, `evaluateRole`, cola de picks) con tests. |
| O2 | `MAP_POOL` y la lista de 56 civs están copiadas en `ClanWarsVII.jsx` y `DraftPlanCreator.jsx`; la base de % por mapa en `MapDraftPlanner.jsx`; los mapas en español en `matchPage.js`. | Cambiar de torneo o salir una civ nueva obliga a tocar varios sitios. | Un único archivo de configuración del torneo (ver sección 6). La lista de civs puede salir de `public/techtree.json` (ya tiene las 56). |
| O3 | Los partidos de `cw7_civ_scenarios` se cargan por separado en tres sitios (Execution Draft, Civ Planner, Map Draft), cada uno con su copia. | Ver F2. | Un hook común (`useMatches`) con recarga al volver a la pestaña. |
| O4 | Los planes se cargan dos veces con el mismo código (`fetchData` y `refreshPlans`). | Menor. | Una sola función. |
| O5 | Tests: `mapDraftEngine.test.js` (6) y `matchPlan.test.js` (4) pasan. Sin tests: `processEvents` (lo más crítico en vivo), `forecast.js`, `matchPage.js` (parseo de la web de resultados). | Un cambio en aoe2cm o en la web de resultados se detectaría en pleno partido. | Guardar 2 o 3 drafts reales como fixtures (ya están en `cw7_rival_drafts`) y testear `processEvents` y el parseo. |
| O6 | Lint en CW7: 2 errores en `DraftPlanCreator.jsx` (función usada antes de declararse, variable `error` sin usar) y 1 aviso en `ClanWarsVII.jsx`. | Ninguno funcional. | Arreglar al refactorizar. |
| O7 | `cw7-draft-tool.md` no describe la pestaña Meta Explorer. | Documentación incompleta. | Añadir una línea al tocarla. |

## 4. Funcionalidad: fallos y riesgos

Ordenados por importancia para un partido real.

| # | Hallazgo | Gravedad | Detalle y arreglo |
|---|---|---|---|
| F1 | El estado del draft en vivo no se guarda. | Alta | Civs confirmadas (✓), esenciales marcados con Ctrl+clic, rol Host/Guest y mapas se pierden con F5, al cerrar la pestaña o si el navegador se cuelga. Arreglo: guardar en localStorage por id de draft y restaurar al reconectar. |
| F2 | El Execution Draft carga los partidos del Civ Planner una sola vez al abrir la página. | Media | Si el admin cambia un escenario en el Civ Planner, el Execution Draft sigue con la versión vieja hasta pulsar F5 (Civ Planner y Map Draft sí recargan al cambiar de pestaña). Arreglo: recargar al entrar en la pestaña (O3). |
| F3 | Map Draft solo sabe PA3, pero el único partido guardado es BO5. | Media | Para BO5 hace falta el orden de turnos real del draft de mapas (`PA3_TURNS` en `mapDraftEngine.js`) y revisar cómo se leen los mapas finales en Rival Scouting. |
| F4 | La base de % de victoria del clan por mapa (Map Draft) vive solo en el navegador de quien la escribe. | Media | Otro miembro u otro ordenador ve los valores por defecto. Para el próximo torneo debería guardarse en Supabase (por torneo). |
| F5 | Se puede guardar dos veces el mismo draft para el mismo rival. | Baja | La interfaz avisa pero no lo impide y la tabla no tiene restricción única (`rival_name`, `draft_id`). Un duplicado contaría doble en la previsión. Hoy no hay duplicados. |
| F6 | Nombre de equipo mal leído en las estadísticas de equipo. | Baja | `parseTeamStats` toma la primera línea pegada como nombre: DKalentando el Bingo quedó con `team_name` ">SOCOTRA". Los mapas y civs sí se leyeron bien. |
| F7 | La pestaña Plan Creator se muestra a todos (también a visitantes). | Baja | No es un agujero (RLS impide guardar y el aviso de error sale), pero confunde. Mostrarla solo al admin. |
| F8 | Colores de Guest incoherentes. | Baja | El botón GUEST es rojo; en el tablero, Map Draft y la documentación el guest es dorado. |
| F9 | Estilo con una constante que no existe (`C.borderMed`). | Trivial | La tarjeta "Captains Mode Sync" se queda sin borde. |
| F10 | Guardado con retardo de 0,7 s en Civ Planner y Map Draft. | Baja | Si se cierra la pestaña justo después de un cambio, ese último cambio se pierde. Avisar con `beforeunload` si hay cambios pendientes. |
| F11 | Al abrir la página se espera a cargar todo (meta 0,8 MB y 4 consultas en serie) antes de mostrar nada; los errores de carga de scouting y partidos se ignoran en silencio. | Baja | Consultas en paralelo y aviso visible si algo falla. |
| F12 | Nombre del partido sin rellenar ("New match"). | Datos | Renombrarlo antes de archivar para que el archivo se entienda (por ejemplo "CW7 vs DKalentando el Bingo"). |
| F13 | Los nombres de planes están en español ("Pax Romana", "Vasallaje"...). | Criterio | Se muestran en la web. Son nombres propios del clan, así que se pueden dejar; solo se señala por la norma de textos en inglés. |
| F14 | CW7 no es usable en móvil. | Conocido | Descartado en noviembre (solo Build Orders). |

Comprobado sin problemas: RLS de las 4 tablas (14 políticas), imágenes de las 56 civs y de los 7 mapas, avisos de seguridad de Supabase (solo los esperados: funciones de rol `security definer` y dos tablas de backup sin políticas).

## 5. Mejoras posibles

Para el próximo torneo, por orden de valor:

1. **Generalizar la herramienta** (sección 6). Es lo que más trabajo ahorra.
2. **Draft en vivo a prueba de F5** (F1) y recarga de partidos (F2).
3. **Registro de resultados propios**: hoy no se guarda qué civs y mapas jugamos ni si ganamos (`match_results` es de LEAT 11 y está vacía). Con eso la base de % por mapa del Map Draft saldría de datos reales y se podría hacer un repaso post torneo.
4. **Base del clan y % por rival en Supabase** (F4), por torneo.
5. **Map Draft para BO5** si el próximo formato lo usa (F3).
6. **"Plan health" en el Execution Draft** (idea C del 30 nov, descartada entonces): avisar en vivo cuando un plan A ya no es viable en ningún escenario y proponer el replanteo.
7. **Scouting más cómodo**: impedir duplicados (F5), arreglar el nombre de equipo (F6) y permitir corregir el lado de un draft sin borrarlo.
8. **Tests de `processEvents` y del parseo** (O5) antes de cada torneo, con drafts reales como fixtures.

## 6. Archivar en "Legacy" o generalizar

### Cómo funciona hoy el Legacy de LEAT 11

"Legacy" es solo un grupo del menú (`components/Navbar.jsx`, en escritorio y en el menú móvil) con un enlace a `/tools/leat11`. La página `Leat11Draft.jsx` (1.800 líneas, motor propio `engine.js`) sigue funcionando igual y sus datos siguen en su sitio. No hay congelación ni modo solo lectura: es un cambio de ubicación en el menú.

Lección de LEAT 11: cuando llegó la CW7 se hizo una herramienta nueva desde cero en vez de reutilizar la anterior. Resultado: dos motores de draft distintos, dos conexiones a aoe2cm con nombres de espectador distintos, y `public/db.json` (9,5 MB, solo lo usa LEAT 11) se sigue publicando en cada despliegue de Vercel.

### ¿Pasar CW7 a Legacy es buen modo de archivar?

Sí como paso inmediato, con matices:

- **Qué hace:** mover "Clan Wars VII (3v3)" de Tools a Legacy en el menú. La ruta, la página y los datos no cambian. Es reversible en un minuto.
- **Qué no hace:** no protege los datos. Siguen editables por el admin y los miembros (scouting) y nada impide borrarlos por error. Tampoco guarda lo que vive en el navegador (base de % por mapa).
- **Para que sea un archivo de verdad** (requiere tu aprobación, son cambios en Supabase):
  1. Copia de las 4 tablas en `backup` con fecha (`backup.cw7_*_20261203_archive`).
  2. Exportar a la carpeta del proyecto la base de % del Map Draft de tu navegador (o pasarla a Supabase).
  3. Renombrar el partido "New match" (F12).
  4. Opcional: un aviso en la página "Clan Wars VII finished. Archive." para que nadie la confunda con un torneo activo.

### Recomendación para el próximo torneo: generalizar, no copiar

El 80 % de la herramienta no depende de CW7: motor de draft en vivo, previsión del rival, Civ Planner, Map Draft, scouting. Lo específico es poco:

| Específico de CW7 | Dónde está | Pasaría a |
|---|---|---|
| Nombre, ruta y título | `App.jsx`, `Navbar.jsx`, `ClanWarsVII.jsx` | Configuración del torneo |
| Mapas (7) y su nombre en la web de resultados | `MAP_POOL` x2, `matchPage.js` | Configuración del torneo |
| Formatos PA3 / BO5 y huecos de picks (12 / 19) | `ClanWarsVII.jsx`, `CivPlanner.jsx`, `mapDraftEngine.js` | Configuración del torneo |
| Tamaño de equipo (3 roles) | `DraftPlanCreator.jsx` | Configuración del torneo |
| Estadísticas meta 3v3 | `public/db_3v3.json` | Un archivo por torneo |
| Tablas `cw7_*` | Supabase | Mismas tablas con una columna `tournament` (o una tabla `tournaments`) |

Propuesta en dos fases:

- **Ahora:** mover a Legacy en el menú + copia de seguridad (puntos 1 a 3 de arriba). Sin tocar código de la herramienta.
- **Cuando se anuncie el próximo torneo:** convertir la página en "Tournament Draft Tool" con un archivo de configuración por torneo y la columna `tournament` en las 4 tablas (los datos actuales quedarían como `cw7`). La CW7 seguiría consultable eligiendo el torneo en un selector, sin mantener dos páginas. Requiere aprobar el cambio de estructura de las tablas y las políticas RLS asociadas. Aprovechar para resolver F1 a F5 y O1 a O3.

No conviene borrar ni vaciar las tablas `cw7_*`: el scouting de rivales (DKalentando, DKmino, Potassium...) puede servir si se repiten rivales.

## 7. Decisiones

3 dic 2026: Javier eligió "Legacy + copia de archivo". Hecho: CW7 movida al menú Legacy, copias `backup.cw7_draft_plans_20261203_archive` (8), `backup.cw7_rival_drafts_20261203_archive` (23), `backup.cw7_rival_profiles_20261203_archive` (3), `backup.cw7_civ_scenarios_20261203_archive` (1), y partido renombrado a "CW7 vs DKalentando el Bingo".

3 dic 2026, fase 1 de mejoras (robustez en vivo): resueltos F1, F2, F7, F8, F9, F10 y F11.

Pendiente:

1. Guardar la base de % del Map Draft fuera del navegador.
2. Cuándo generalizar la herramienta (recomendado: al anunciarse el próximo torneo).
