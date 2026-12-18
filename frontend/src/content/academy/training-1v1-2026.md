# Manual de Entrenamiento 1v1 en AoE2 DE: De Perfil Economist a Presión Competitiva (1350-1500 Elo)

**Perfil base:** `Economist` | **Elo 1v1 de referencia:** ~1370 (`Gameplay Elo` 1464 frente a `Strategy Elo` 1323) | **Meta competitivo:** 2025-2026

---

## Diagnóstico Táctico: La Paradoja del Minuto 23

La brecha de +141 puntos entre tu ejecución mecánica de base (`1464`) y tu rendimiento estratégico (`1323`) responde a una cadena causal concreta que explica por qué tus derrotas se deciden alrededor del minuto 23 con ventaja económica pero inferioridad militar:

1. **El espejismo del gasto limpio (`Unspent res` 7,5):** No acumular recursos es una fortaleza propia de niveles superiores, pero entre los minutos 18 y 23 ese gasto se desvía hacia economía diferida: nuevos `Town Centers`, `Villagers` (`50 Food`) y `Farms` (`60 Wood`). Llegar al minuto 23 con +11 `Villagers` respecto al rival implica haber inmovilizado entre 1.400 y 1.600 recursos (sumando `Farms` y un `Town Center` adicional) que tardan cerca de 4 minutos desde su creación en amortizarse. Cuando el rival invierte ese mismo presupuesto a 1 o 2 `Town Centers` en tropas y mejoras, impacta en la ventana de los minutos 21 a 23 con esos +413 de valor de ejército que rompen la partida.
2. **Fijación visual en la propia base (`Rhythm` 3,6 y `Camera` 4,3):** Con 0,7 recuperaciones de `Control Groups` por minuto (frente a 1,1 en tu rango de Elo), la cámara permanece anclada sembrando `Farms` y pierdes tanto la iniciativa en el centro del mapa como el seguimiento del ejército enemigo.
3. **Bloqueo reactivo bajo ataque (`Defense` 4,4, `Multitasking` 4,8 y `Counters` 5,0):** Una latencia media de 15 s ante ataques enemigos supone perder de 2 a 3 `Villagers` antes de intervenir. Al defender tarde, con -413 de ejército y sin la unidad de contra preparada con antelación, tus edificios militares dejan de producir mientras intentas salvar la economía.

| Métrica o indicador en AoE Buddy | Valor inicial | Meta a 14 días | Impacto táctico directo |
| :--- | :--- | :--- | :--- |
| `Rhythm` (`Control groups recalled / min`) | 3,6 (`0,7 / min`) | `>= 5,2` (SIN VERIFICAR) (`>= 1,2 / min`) | Ejército activo y rotación continua entre frente y base |
| Balance en minuto 23 (en derrotas) | `+11 Villagers` y `-413` ejército | `0 a +5 Villagers` y `>= 0` ejército | Elimina el sobre-boom prematuro antes de estabilizar `Castle Age` |
| `Camera` | 4,3 | `>= 5,4` (SIN VERIFICAR) | Corta la visión de túnel sobre tu economía |
| `Defense` (reacción a ataques) | 4,4 (`15 s`) | `>= 5,5` (SIN VERIFICAR) (`< 5 s`) | Reduce bajas económicas sin paralizar toda la base |
| `Multitasking` | 4,8 | `>= 5,5` (SIN VERIFICAR) | Mantiene colas militares y de `Town Centers` activas durante batallas |
| `Counters` | 5,0 | `>= 5,6` (SIN VERIFICAR) | Anticipa la transición militar `90 s` antes del choque decisivo |
| `Unspent res` | 7,5 | Mantener `>= 7,4` | Conserva tu capacidad de gasto redirigida hacia valor militar |

*Nota metodológica:* La fórmula exacta con la que AoE Buddy pondera sus puntuaciones internas de 0 a 10 no es pública, por lo que las equivalencias en esa escala figuran como SIN VERIFICAR. Todos los criterios de superación de los drills emplean métricas objetivas verificables en partida y repetición.

---

## 1. Catálogo de 8 Drills Ordenados por Impacto

| Prioridad | Drill | Métrica principal en AoE Buddy | Entorno | Duración real |
| :---: | :--- | :--- | :--- | :---: |
| **1** | Metrónomo de `Control Groups` y producción ciega | `Rhythm` (3,6) y `Camera` (4,3) | `Skirmish` vs `Extreme AI` | 15 min |
| **2** | Presupuesto militar del minuto 23 (freno al 3er `Town Center`) | Déficit `-413` ejército y `Military production` | `Ranked 1v1` (previo vs `AI`) | 20 min |
| **3** | Ciclo triangular de cámara (Frente, Minimapa, Base) | `Camera` (4,3) | `Skirmish` vs `Extreme AI` | 12 min |
| **4** | Respuesta antirraid en `< 4 s` con `Seek Shelter` | `Defense` (4,4 / `15 s`) | `Scenario Editor` | 10 min |
| **5** | Macro ciega durante micro de combate continua | `Multitasking` (4,8) y `Military production` | `Skirmish` vs `Extreme AI` | 15 min |
| **6** | Presión en doble frente (Ejército principal + Raid lateral) | `Multitasking` (4,8), `Rhythm` (3,6) y `Camera` | `Skirmish` vs `AI` y `Ranked 1v1` | 15 min |
| **7** | Escaneo obligatorio del minuto 16 y pivote de `Counters` | `Counters` (5,0) y `Scouting` | `Ranked 1v1` | 20 min |
| **8** | Disciplina de posturas, colinas y micro pre-choque | `Fights` (5,0, lectura de captura SIN VERIFICAR) y `Counters` | `Scenario Editor` | 10 min |

### Fichas Técnicas de los 8 Drills

#### Drill 1: Metrónomo de Control Groups y producción ciega

| Campo | Especificación |
| :--- | :--- |
| **Objetivo** | Elevar la recuperación activa de `Control Groups` de `0,7` a más de `1,2` por minuto y producir unidades sin desplazar la cámara a tu base. |
| **Métrica de AoE Buddy** | `Rhythm` (`Control groups recalled / min`) y `Camera`. |
| **Cómo se hace** | Partida `Skirmish` 1v1 contra `Extreme AI` en `Arabia` a velocidad `Normal` (`1.7x`). Activa un metrónomo externo con `1` pulso guía cada `3 s`. Asigna tu `Scout Cavalry` a `Control Group 1` desde el inicio y tu segunda fuerza de `Feudal Age` a `Control Group 2`. En cada pulso ejecuta una acción del bucle: (1) `1-1` o `2-2` (doble pulsación: selecciona el grupo y centra la cámara) y orden táctica, (2) `Select all Town Centers` + `Q`, (3) `Select all Archery Ranges` o `Select all Stables` + unidad, ajustando `Set Gather Point` (`T`). **No añadas refuerzos lejanos con `Shift + 1` al salir del edificio:** intégralos con `Double Click` o caja en pantalla + `Ctrl + 1` cuando la oleada ya haya llegado junto a tu ejército. Corta al minuto `22:00` del reloj (`F11`). |
| **Duración** | `15 min` reales (`22-24 min` de reloj interno). |
| **Criterio de superación** | `>= 1,3` recuperaciones de `Control Groups` por minuto (o `>= 28` selecciones con orden táctica real entre los minutos 8 y 22 en repetición) y `< 15 s` de `Town Center` inactivo antes del minuto 20. |
| **Error más típico** | Inflar pulsaciones en `Dark Age` con el `Scout Cavalry` y abandonar los `Control Groups` al entrar en `Castle Age` (minutos 18 a 22) por quedarte sembrando `Farms`, o meter refuerzos desde tu base con `Shift + 1` descolocando el centrado de cámara. |

#### Drill 2: Presupuesto militar del minuto 23 (freno al sobre-boom)

| Campo | Especificación |
| :--- | :--- |
| **Objetivo** | Canalizar tu gasto limpio (`Unspent res` 7,5) hacia edificios y unidades militares entre los minutos 19 y 25 para eliminar el déficit de `-413` de ejército. |
| **Métrica de AoE Buddy** | Valor militar en el punto de giro (minuto 23), `Military production` y `Strategy Elo`. |
| **Cómo se hace** | En `Ranked 1v1` (tras una toma previa contra `Extreme AI`) en mapa abierto. Al llegar a `Castle Age`, tienes prohibido levantar el segundo `Town Center` hasta tener `3` edificios militares produciendo sin pausa y las mejoras clave de `Blacksmith` en curso (`Bodkin Arrow` para `Crossbowmen`, o `Chain Barding Armor` y `Bloodlines` para `Knights`). Prohibido construir el tercer `Town Center` antes del minuto `23:30` (`F11`) y antes de contar con `5` edificios militares activos (incluyendo `Siege Workshop` o `Monastery`). |
| **Duración** | `20 min` reales (partida estándar). |
| **Criterio de superación** | Al minuto `23:00` en la repetición: `>= 5` edificios militares terminados, banco total `< 450` recursos acumulados y diferencia de valor de ejército `>= 0` frente al rival. |
| **Error más típico** | Colocar `6-8 Farms` seguidas nada más entrar en `Castle Age`, quedándote sin `Wood` para levantar el `Siege Workshop`, el tercer `Archery Range` o `University` + `Ballistics`. |

#### Drill 3: Ciclo triangular de cámara (Frente, Minimapa, Base)

| Campo | Especificación |
| :--- | :--- |
| **Objetivo** | Eliminar la fijación visual en tu economía limitando cada visita de cámara a la base a menos de `3 s`. |
| **Métrica de AoE Buddy** | `Camera` y `Defense`. |
| **Cómo se hace** | Partida `Skirmish` 1v1 contra `Extreme AI` en `Arabia`. Tu vista por defecto es siempre tu ejército adelantado (`1-1`). Solo puedes mirar tu base tras completar la secuencia: Frente (`2-3 s`), lectura consciente del minimapa (`0,5 s`, alternando `Alt + C` si necesitas resaltar unidades militares) y salto puntual a base con `H` (`Go to Town Center`) exclusivamente para construir `Houses`, `Farms` o reubicar `Set Gather Point` (`T`), regresando al frente con `1-1` en menos de `3 s`. Prohibido arrastrar la cámara por el borde de la pantalla para cruzar el mapa. |
| **Duración** | `12 min` reales (hasta el minuto `20:00` de reloj `F11`). |
| **Criterio de superación** | `0` unidades perdidas bajo fuego del `Town Center` rival por desatención y `>= 10` cambios limpios frente-base por minuto entre los minutos 10 y 20 en la repetición. |
| **Error más típico** | Quedarte observando cómo los `Villagers` levantan un edificio o reordenando leñadores uno a uno durante `10-15 s` con el ejército desatendido en campo abierto. |

#### Drill 4: Respuesta antirraid en menos de 4 segundos con Seek Shelter

| Campo | Especificación |
| :--- | :--- |
| **Objetivo** | Reducir tu tiempo de reacción defensiva de `15 s` a `< 4 s` erradicando el uso de `Town Bell`. |
| **Métrica de AoE Buddy** | `Defense` (latencia de reacción a ataques y `Villagers` perdidos en raids). |
| **Cómo se hace** | En `Scenario Editor`, monta una base propia en `Castle Age` con `2 Town Centers`, `45 Villagers` repartidos en `2 Lumber Camps`, `1 Mining Camp` en `Gold`, `14 Farms` y `2 Outposts` laterales. Coloca para la `AI` `5` patrullas separadas (`3 Knights` o `6 Crossbowmen`) a distintas distancias con orden `Patrol` hacia tus recursos para que ataquen cada `40-50 s` mientras intentas subir a `70 Villagers` y producir tropas. Al sonar la alarma: pulsa `Go to Last Notification` (`Middle Mouse Button` o `Home`), encuadra solo a los `Villagers` amenazados, pulsa `F` (`Seek Shelter`), resuelve con tu defensa y devuélvelos al trabajo con `G` (`Back to Work`) o `V` (`All Back to Work`). |
| **Duración** | `10 min` por sesión. |
| **Criterio de superación** | Reaccionar desde la alarma sonora hasta pulsar `Seek Shelter` en `< 4 s` en al menos `9` de `10` incursiones, perder `<= 2 Villagers` en total y registrar `0` usos de `Town Bell`. |
| **Error más típico** | Hacer `Right Click` en el suelo para que los `Villagers` huyan antes de guarecerlos, borrando su tarea previa en memoria e impidiendo que `Back to Work` los devuelva solos a su recurso. |

#### Drill 5: Macro ciega durante micro de combate continua

| Campo | Especificación |
| :--- | :--- |
| **Objetivo** | Sostener la producción de `Town Centers` y edificios militares al `100%` sin apartar la cámara de una batalla activa. |
| **Métrica de AoE Buddy** | `Multitasking` y `Military production`. |
| **Cómo se hace** | Partida `Skirmish` 1v1 contra `Extreme AI` en `Arabia` abriendo a `2 Archery Ranges`. Entre los minutos `11:00` y `23:00` presiona sin descanso la base de la `AI` con tus `Archers` y `Crossbowmen`. Mientras dure cualquier intercambio de disparos, tienes prohibido mover la cámara a tu base para producir: cada `2` descargas de flechas (usando `Stand Ground` en `D` y `Patrol` en `Q` o `Stop`), inserta a ciegas `Select all Town Centers` + `Q` y `Select all Archery Ranges` + `Q`. |
| **Duración** | `15 min` reales (cortar en el minuto `23:00` de reloj). |
| **Criterio de superación** | `< 20 s` de `Town Center` inactivo acumulado al minuto `20:00`, `0` parones superiores a `15 s` en tus `Archery Ranges` durante combates y ratio de bajas causadas frente a pérdidas propias `>= 1,3`. |
| **Error más típico** | Encolar `6-10` unidades de golpe con `Shift + Q` en un mismo edificio por miedo a olvidarte, congelando `400` recursos en cola pasiva en vez de levantar otro edificio militar. |

#### Drill 6: Presión en doble frente (Ejército principal + Raid lateral)

| Campo | Especificación |
| :--- | :--- |
| **Objetivo** | Dividir la atención activa entre dos grupos militares independientes y tu macroeconomía sin regalar unidades. |
| **Métrica de AoE Buddy** | `Multitasking`, `Rhythm` y `Camera`. |
| **Cómo se hace** | Primero en `Skirmish` contra `Extreme AI` y después en `Ranked 1v1`. Al entrar en `Castle Age` (minutos `19-20`), mantén tu bloque principal en `Control Group 1` presionando el frente y envía un destacamento móvil (`2-3 Knights`, `3 Light Cavalry` o `4 Crossbowmen`) en `Control Group 2` por un lateral hacia un `Lumber Camp` o `Gold` secundario enemigo. Antes de saltar la cámara del grupo `1` al `2`, deja siempre el grupo saliente fuera de rango de `Town Center` en `Stand Ground` (`D`, unidades a distancia) o `Defensive Stance` (`S`, caballería e infantería). |
| **Duración** | `15 min` reales (tramo de minutos 12 a 28 de reloj). |
| **Criterio de superación** | Conservar operativos ambos grupos a la vez durante al menos `4` minutos continuos de `Castle Age`, lograr `>= 4 Villagers` rivales eliminados con el `Control Group 2` y alcanzar `>= 1,4` recuperaciones de `Control Groups` por minuto. |
| **Error más típico** | Olvidar uno de los grupos en `Aggressive Stance` (`A`), haciendo que persiga a un `Villager` hasta suicidarse bajo un `Town Center` o `Castle` mientras microgestionas el otro frente. |

#### Drill 7: Escaneo obligatorio del minuto 16 y pivote de Counters

| Campo | Especificación |
| :--- | :--- |
| **Objetivo** | Leer la transición rival antes de `Castle Age` y tener la contramedida lista `90 s` antes del choque del minuto 21-23. |
| **Métrica de AoE Buddy** | `Counters` y `Scouting`. |
| **Cómo se hace** | En partidas `Ranked 1v1` con reloj visible (`F11`). Al marcar `16:00`, mete obligatoriamente tu `Scout Cavalry` o una unidad exploradora al perímetro rival para contar edificios y haz `Left Click` sobre una unidad enemiga para verificar sus mejoras de `Blacksmith`. Ejecuta el pivote antes del minuto `18:30`: ante `2+ Stables`, levanta `Monastery` (`2-3 Monks`) o prepara `Pikeman`; ante `2-3 Archery Ranges`, levanta `Siege Workshop` (`Mangonel`) o prepara `Elite Skirmisher` con `Leather Archer Armor`; ante `Siege Workshop` adelantado con `Monastery`, produce `Light Cavalry` y tu propio `Mangonel`. |
| **Duración** | Integrado en cada partida `Ranked 1v1` (`20-25 min` reales). |
| **Criterio de superación** | En `3` partidas `Ranked 1v1` consecutivas, iniciar el edificio o tecnología de contra en `< 45 s` tras el avistamiento (y siempre antes del minuto `19:30`), evitando derrotas en el minuto 23 ante composiciones predecibles. |
| **Error más típico** | Producir la unidad de contra sin sus mejoras esenciales (por ejemplo, `Skirmishers` sin subir a `Elite Skirmisher` ni `Bodkin Arrow` frente a `Crossbowmen` mejorados). |

#### Drill 8: Disciplina de posturas, colinas y micro pre-choque

| Campo | Especificación |
| :--- | :--- |
| **Objetivo** | Dejar de aceptar peleas desfavorables en los minutos 19 a 24 y rentabilizar enfrentamientos en igualdad o ligera inferioridad numérica. |
| **Métrica de AoE Buddy** | `Fights` y `Counters`. |
| **Cómo se hace** | En `Scenario Editor`, guarda un escenario con `3` duelos de `Castle Age` para reiniciar rápido: (A) `16 Crossbowmen` en colina contra `18 Crossbowmen + 1 Mangonel` de la `AI`; (B) `7 Knights + 3 Monks` contra `11 Knights` de la `AI`; (C) `10 Knights` contra `18 Crossbowmen` de la `AI`. En (A) usa `Stand Ground` (`D`) alternando `Flank Formation` (`V`) y `Line Formation` (`Z`) para esquivar disparos de `Mangonel`. En (B) asigna `Monks` a `Control Groups` `4, 5, 6` (o selecciónalos juntos y deselecciona de uno en uno con `Ctrl + Left Click`) para convertir `3 Knights` distintos sin solapar conversiones. En (C) rodea primero fuera de fuego y entra con `Patrol` (`Q`) en `Defensive Stance` (`S`). |
| **Duración** | `10 min` por sesión (`10-12` repeticiones). |
| **Criterio de superación** | Ganar `>= 8` de `10` combates conservando al menos el `35%` de tus efectivos iniciales. |
| **Error más típico** | Atacar cuesta abajo (sufriendo la penalización de `-25%` de daño recibido adicional y `+25%` de daño a favor del rival en altura) o hacer `Right Click` con toda tu caballería sobre un único objetivo bloqueando el paso del resto. |

---

### Guía Extendida de Ejecución para el Drill 1 (Configuración, Metrónomo y Guion Mental)

#### A. Parámetros exactos de la sala (`Single Player`, modo `Skirmish`)

| Ajuste en sala | Valor | Justificación práctica |
| :--- | :--- | :--- |
| `Game Mode` / `Location` / `Map Size` | `Random Map` / `Arabia` / `Tiny (2 player)` | Reproduce distancias, tiempos de refuerzo y apertura real de `Ranked 1v1`. |
| `AI Difficulty` | `Extreme` (`AI` actual) | Castiga ejércitos quietos en `Feudal Age` y `Castle Age` (usa `Hardest` solo en tu primera toma si acabas de cambiar teclas). |
| `Civilization` | Fija y estándar (`Franks` o `Magyars` para `Scout Cavalry` y `Knights`; `Britons` o `Ethiopians` para `Archers` y `Crossbowmen`) | Automatiza el inicio para dedicar toda tu atención consciente al pulso y los grupos. |
| `Resources` / `Population` / `Victory` | `Standard` / `200` / `Conquest` | Reglas oficiales de escalera competitiva. |
| `Game Speed` / `Reveal Map` / `Starting Age` | `Normal` (`1.7x`) / `Normal` / `Standard` (`Dark Age`) | Velocidad exacta de competición (`1 min` interno equivale a `~35,3 s` reales) y niebla de guerra real. |
| `Record Game` | Activado | Obligatorio para auditar `Town Center` inactivo y actividad de grupos en repetición. *(La subida manual de repeticiones `Skirmish` a AoE Buddy está SIN VERIFICAR; AoE Buddy lee automáticamente tus partidas `Ranked`).* |

#### B. Cómo obtener y configurar el metrónomo (1 pulso cada 3 segundos)

Muchos metrónomos limitan su mínimo a `30` o `40 BPM`, y algunos navegadores silencian pestañas minimizadas detrás del juego. Cualquiera de estas tres configuraciones entrega el mismo pulso exacto cada `3,0 s`:

| Soporte | Configuración exacta | Detalle operativo |
| :--- | :--- | :--- |
| **Aplicación gratuita de metrónomo en el móvil (recomendado)** | Si admite `20 BPM`: pon `20 BPM` en compás `1/4`. Si su mínimo es `40 BPM`: pon `40 BPM` en compás `2/4` con acento en el tiempo `1` y silencia (o ignora) el tiempo `2`. Alternativa con cuenta interna: `60 BPM` en compás `3/4` con acento solo en el tiempo `1`. | Coloca el móvil bajo el monitor a volumen suave para que nunca tape la alarma sonora de ataque del juego. |
| **Metrónomo en navegador web del PC** | Si usas el widget integrado de un buscador (mínimo `40 BPM`), ponlo a `40 BPM` y actúa solo en los clics impares (`1, 3, 5...`). | No minimices la ventana del navegador y ejecuta el juego en modo `Borderless Fullscreen` para evitar cortes de audio en segundo plano. |
| **Temporizador deportivo de intervalos** | Crea un intervalo único de `3 s` en bucle durante `250-300` repeticiones (`12,5 a 15 min` reales). | Usa un tono corto y seco ("clic" o "madera") para no saturar el oído. |

#### C. Aplicación en Dark Age y Guion Cognitivo por Tramos (00:00 a 22:00)

El drill **sí aplica desde `Dark Age`**, pero sin forzar teclas de edificios militares inexistentes ni hacer spam vacío. El metrónomo automatiza la producción en tus dedos para que tu mente consciente sostenga **una sola pregunta táctica por tramo** (el peso interno que AoE Buddy otorga a `Dark Age` frente a `Castle Age` dentro de `Rhythm` está SIN VERIFICAR):

| Tramo (reloj `F11` / tiempo real) | Secuencia de manos al metrónomo (`1` pulso cada `3 s`) | Foco mental único (pensamiento consciente) | Trampa mental a cortar |
| :--- | :--- | :--- | :--- |
| **1. Apertura `Dark Age`** (`00:00 - 04:30` / `0 a 2,5 min` reales) | Ciclo binario de `2` pulsos: Pulso impar `1-1` (curva del `Scout Cavalry`); Pulso par `Select all Town Centers` + `Q` (o salto puntual `H` para `House`, `Lumber Camp`, `Mill` y caza de `Boar`). | *"Localizar mis `8 Sheep` y `2 Boars` manteniendo al `Scout Cavalry` en movimiento continuo."* | Quedarte `10 s` mirando cómo `6 Villagers` abaten al `Boar` bajo el `Town Center`. |
| **2. Exploración rival y subida** (`04:30 - 10:15` / `2,5 a 6 min` reales) | Ciclo de `2-3` pulsos: `1-1` (orbitar base enemiga), `Control Group 2` temporal en el constructor de `Barracks` al clicar `Feudal Age`, y `H` para ajustar `Wood` y `Gold` + `Loom`. | *"Identificar dónde están el `Gold` y la `Wood` adelantados del rival sin regalar mi `Scout Cavalry` a su `Town Center`."* | Perder el `Scout Cavalry` en el minuto `09:30` por mirar tu base mientras colocas tu primer `Archery Range` o `Stable`. |
| **3. Presión en `Feudal Age`** (`10:15 - 18:00` / `6 a 10,5 min` reales) | Ciclo de `3` pulsos: (1) `1-1` y postura segura, (2) `Select all Town Centers` + `Q` y chequeo de `Period (.)`, (3) `Select all` militar + unidad. Integra refuerzos por oleadas con `Ctrl + 1` solo cuando lleguen a pantalla. | *"Producir a ciegas sin quitar los ojos de las escaramuzas y dejar mis tropas en `Stand Ground` o `Defensive Stance` antes de cambiar de vista."* | Abandonar el ritmo durante `90 s` tras recibir un ataque temprano de la `Extreme AI`. |
| **4. Examen `Early Castle Age`** (`18:00 - 22:00` / `10,5 a 13 min` reales) | Ciclo de `4` pulsos: (1) `1-1` frente, (2) `2-2` o `3-3` apoyo o `Mangonel`, (3) `Select all Town Centers` + `Q` y `Select all` militar, (4) salto `H` de `< 2,5 s` para plantar `1` edificio militar o `2 Farms`. | *"Regla de oro: tengo prohibido pasar dos pulsos seguidos (`> 3 s`) mirando mi propia base."* | El secuestro del `Economist`: gastar `25 s` sembrando `Farms` al entrar en `Castle Age` con tus `Crossbowmen` o `Knights` parados en mitad del mapa. |

**Protocolo de resincronización:** Si un micro-combate crítico (como esquivar un `Mangonel`) exige `5 s` continuos y pierdes `2` pulsos, no reinicies ni te aceleres. Termina la acción urgente, espera el siguiente clic y **reengancha siempre por `Select all Town Centers` + `Q`**, seguido de edificios militares y regreso al ejército con `1-1`.

---

## 2. Drill de Hotkeys, Control Groups y Gestión Profesional de Refuerzos

### Esquema de Teclas Recomendado (Grid `Definitive` Optimizado)

El esquema por defecto obliga a cruzar la mano izquierda hasta `H, B, L, K, Y` para usar `Select all`. Esta configuración mantiene la mano fija a la izquierda y asigna a `Select all` la misma posición de cuadrícula con la que construyes cada edificio militar:

| Función | Comando en el menú (en inglés) | Por defecto (`Definitive`) | Recomendado competitivo | Propósito táctico |
| :--- | :--- | :--- | :--- | :--- |
| **Grupo principal** | `Create` / `Select Control Group 1` | `Ctrl + 1` / `1` | `Ctrl + 1` / `1` | `Scout Cavalry` inicial; luego bloque ofensivo principal |
| **Grupo secundario** | `Create` / `Select Control Group 2` | `Ctrl + 2` / `2` | `Ctrl + 2` / `2` | Destacamento de raid lateral o unidad de apoyo (`Pikeman` / `Elite Skirmisher`) |
| **Grupo de asedio** | `Create` / `Select Control Group 3` | `Ctrl + 3` / `3` | `Ctrl + 3` / `3` | `Mangonel`, `Bombard Cannon` o `Trebuchet` |
| **Grupos especiales** | `Create` / `Select Control Group 4-5` | `Ctrl + 4-5` / `4-5` | `Ctrl + 4-5` / `4-5` | `Monks` individuales o pelotón defensivo en base |
| **Añadir en cercanía** | `Append to Control Group 1-3` | `Shift + 1-3` | `Shift + 1-3` | Añadir unidades recién llegadas a la misma pantalla con tropas mezcladas |
| **TC sin mover cámara** | `Select all Town Centers` | `Ctrl + Shift + H` | `Mouse Button 4` o `Caps Lock` | Pulsar + `Q` para encolar `Villagers` manteniendo la vista en la pelea |
| **Salto puntual a base** | `Go to Town Center` | `H` | `H` o `` Backtick (`) `` | Ir a base solo para edificar `Farms`, `Houses` o defensas |
| **Ocioso individual** | `Go to Next Idle Villager` | `Period (.)` | `Mouse Button 5` o `Period (.)` | Limpiar `Villagers` parados en `< 1 s` |
| **Todos los ociosos** | `Select all Idle Villagers` | `Shift + Period (.)` | `Shift + Mouse Button 5` o `Shift + Period (.)` | Recuperar supervivientes dispersos tras un raid |
| **Militar ocioso** | `Go to Next Idle Military Unit` | `Comma (,)` | `Comma (,)` o `Alt + Q` | Localizar unidades olvidadas en el mapa |
| **Centrar selección** | `Go to Selected Object` | `Space` | `Space` | Centra la cámara al instante sobre una unidad, un edificio o una selección suelta sin `Control Group` (o como alternativa opcional a la doble pulsación) |
| **Centrar grupo** | Doble pulsación de `Select Control Group 1-3` | `1-1` / `2-2` / `3-3` | `1-1` / `2-2` / `3-3` | Una pulsación (`1`) selecciona el grupo sin mover la cámara (útil si ya ves la batalla); la doble (`1-1`) lo selecciona y clava la cámara en él |
| **Última alerta** | `Go to Last Notification` | `Home` / `Middle Mouse Button` | `Middle Mouse Button` o `Alt + Space` | Saltar al foco de un ataque enemigo en `< 1 s` |
| **`Barracks` a ciegas** | `Select all Barracks` | `Ctrl + Shift + B` | `Ctrl + Shift + Q` (o `F1`*) | Espejo de construcción (`W` + `Q`) sin mover cámara |
| **`Archery Ranges` a ciegas** | `Select all Archery Ranges` | `Ctrl + Shift + A` | `Ctrl + Shift + W` (o `F2`*) | Espejo de construcción (`W` + `W`) sin mover cámara |
| **`Stables` a ciegas** | `Select all Stables` | `Ctrl + Shift + L` | `Ctrl + Shift + E` (o `F3`*) | Espejo de construcción (`W` + `E`) sin mover cámara |
| **`Siege Workshops` a ciegas** | `Select all Siege Workshops` | `Ctrl + Shift + K` | `Ctrl + Shift + R` (o `F4`*) | Espejo de construcción (`W` + `R`) sin mover cámara; dentro, `Q` crea `Battering Ram`, `W` crea `Mangonel` y `E` crea `Scorpion` |
| **`Castles` y `Monasteries`** | `Select all Castles` / `Monasteries` | `Ctrl + Shift + V` / `Y` | `Ctrl + Shift + V` / `T` (o `F5` / `F6`) | Encolar unidad única, `Trebuchet` o `Monks` desde el frente |
| **Mejoras a ciegas** | `Select all Blacksmiths` / `Universities` | `Ctrl + Shift + S` / `U` | `Ctrl + S` / `Ctrl + U` | Investigar `Bodkin Arrow`, armaduras o `Ballistics` sin volver a base |
| **Órdenes de combate** | `Patrol` / `Attack Move` / `Stop` | `Q` / `Tab` / `F` (o `G` según preset, SIN VERIFICAR) | `Q` / `Tab` / `F` | Evitar atascos de unidades cuerpo a cuerpo y ejecutar *kiting* |
| **Posturas y filas** | `Stand Ground` / `Defensive` / `Line` / `Flank` | `D` / `S` / `Z` / `V` | `D` / `S` / `Z` / `V` | Control de aggro bajo `Town Centers` y esquiva de `Mangonels` |

*\*Si asignas `F1-F4` a edificios militares, mueve `Extended Tooltips` (`F1`), `Technology Tree` (`F2`), `Pause Game` (`F3`) y `Display Statistics` (`F4`) a `F7-F10` o `Alt + F1-F4`.*

### Mecánica Profesional de Refuerzos: Por Qué No Usar Shift + 1 a Larga Distancia

A diferencia de otros RTS, en este motor **nunca debes añadir con `Shift + 1` unidades recién creadas en tu base a un `Control Group` que está peleando lejos**:
1. La doble pulsación (`1-1`) centra la cámara en el **punto medio geométrico** del grupo: una sola unidad en tu base hace que la cámara salte a mitad del mapa vacío en pleno combate. Y si usas `Go to Selected Object` (`Space`), la cámara salta a la última unidad añadida o creada, es decir, hacia atrás a tu base en vez de al frente.
2. Las órdenes de movimiento de más de `30` casillas o cambios de formación provocan que el ejército delantero retroceda o se frene para **reagruparse en columna** con el refuerzo lejano.
3. Cada clic hacia atrás al hacer *kiting* en el frente hace que el refuerzo que venía a mitad de mapa también camine hacia atrás, sin llegar nunca.

*(Nota técnica: en `Options`, pestaña `Game`, existe la casilla `Shift Group Appending`; qué porcentaje exacto de profesionales la lleva activada frente a desactivada está SIN VERIFICAR, ya que al desactivarla `Shift + número` permite seleccionar dos grupos juntos temporalmente sin fusionarlos).*

| Contexto de la partida | Método profesional real para integrar refuerzos | Ejecución limpia |
| :--- | :--- | :--- |
| **Sin control de mapa o con `Archers` frágiles** | **Oleadas en base (`Wave Massing`)** | Deja `Set Gather Point` (`T`) dentro de tu base (o dentro del edificio con `Alt + T`). Reúne `4-6` unidades antes de salir para que no las cacen sueltas; cuando la oleada alcance a tu grupo principal, haz `Double Click` o caja en pantalla y sobrescribe con `Ctrl + 1`. |
| **Con control de mapa y presión activa** | **`Set Gather Point` adelantado + `Ctrl + 1` en pantalla** | Selecciona tus edificios con `Select all` y fija `Set Gather Point` (`T`) en zona segura a `10-12` casillas detrás de tu ejército (nunca sobre una unidad). Los refuerzos viajan sin grupo; cuando entran en tu pantalla de batalla, haz `Double Click` o caja y pulsa `Ctrl + 1`. |
| **Unidades mezcladas en la misma pantalla** | **Uso quirúrgico de `Shift + 1` en corta distancia** | Cuando los refuerzos **ya están en el borde de tu pantalla**, pero junto a tu ejército hay `Monks`, `Mangonels` o `Elite Skirmishers` que no quieres meter al grupo con una caja o `Double Click`, selecciona solo esos refuerzos cercanos y pulsa `Shift + 1` (con `Shift Group Appending` activo). |

### Rutina de 10 Minutos para Memorizar el Esquema

Protocolo operativo completo en cuatro fases: montaje previo con el cronómetro parado (Fase 0) y `10:00` minutos reales de práctica (Fases A, B y C).

#### Fase 0: Configuración de sala y montaje previo (2 minutos con el cronómetro parado)

| Ajuste en `Single Player` (modo `Skirmish`) | Valor | Motivo |
| :--- | :--- | :--- |
| `Location` / `Map Size` | `Arena` / `Tiny (2 player)` | Las `Stone Walls` aíslan la base y dejan una llanura central limpia. |
| `AI Difficulty` | `Easiest` | `AI` pasiva, sin interrupciones. |
| `Civilization` | `Huns` | No necesitan `Houses`: empiezan con el máximo de población fijado en el lobby (`500` con el ajuste de abajo), así que nunca te atascas por población en los `10` minutos de la rutina. |
| `Resources` / `Population` | `Infinite` / `500` | Producción sin límites de recursos ni de población. |
| `Starting Age` | `Castle Age` | Todos los edificios militares disponibles desde el primer minuto. |
| `Game Speed` | `Normal` (`1.7x`) | Velocidad real de `Ranked 1v1`. |
| `Reveal Map` | `All Visible` | Permite ver el centro y los flancos sin explorar, conservando el vacío negro exterior fuera de los bordes del mapa para la Fase A. |

Pasos previos antes de iniciar el cronómetro de `10:00` minutos reales:

1. Construye con los `Villagers` iniciales la estructura `3/3/3/3`: `2 Town Centers` adicionales (total `3 Town Centers`), `3 Archery Ranges`, `3 Stables` y `3 Siege Workshops`, más `2 Barracks`. Cada edificio admite como máximo `15` unidades en cola: con un solo `Siege Workshop`, la cola de `Mangonel` se llenaría en menos de `1` minuto de repetición.
2. Al terminar los `3 Archery Ranges`, pulsa `Select all Archery Ranges` + `A` una vez para investigar `Crossbowman` (el inicio en `Castle Age` solo trae investigadas las tecnologías de edades previas).
3. Fija el `Set Gather Point` inicial: `Select all Town Centers` + `Right Click` en un árbol del bosque interior (`Woodline`); los edificios militares, con `Set Gather Point` (`T`) en el césped abierto justo fuera de la `Gate`.
4. Inicia un cronómetro externo de `10:00` minutos reales.

#### Fase A: Mano izquierda aislada y encolado ciego (00:00 a 03:00 reales)

**Posición física:** Mueve la cámara al vacío negro fuera del borde del mapa (cero edificios o unidades en pantalla), suelta el ratón apoyando la mano derecha en la mesa y mira exclusivamente la cola global de producción arriba a la izquierda. Prohibido mirar el teclado físico.

Cadencia objetivo: `1` ciclo completo cada `3 s` reales (`~60` ciclos en los `3:00` minutos reales), sin machacar teclas a ciegas. Así no llenas el tope de `45` huecos de cola (`15` x `3` edificios) de los `Siege Workshops` y entrenas el mismo ritmo limpio que usarás en el Drill 1. Cada ciclo, con toques sueltos (sin `Shift`, `1` unidad por edificio):

1. `Select all Town Centers` + `Q, Q, Q` (`3` toques sueltos para `3 Town Centers`).
2. `Select all Archery Ranges` + `Q, Q, Q` (`3` toques sueltos para `3 Archery Ranges`).
3. `Select all Stables` + `W, W, W` (`3` toques sueltos de `Knight` para `3 Stables`).
4. `Select all Siege Workshops` + `W, W, W` (`3` toques sueltos de `Mangonel` para `3 Siege Workshops`). En la cuadrícula `Definitive` del `Siege Workshop`, `Q` crea `Battering Ram`, `W` crea `Mangonel` y `E` crea `Scorpion`.

#### Fase B: Dos frentes, doble pulsación frente a toque simple y oleadas de refuerzo (03:00 a 07:00 reales)

**Preparación en `03:00` (`25 s`):** Limpia sobrantes con `Shift + Delete` dejando unos `10 Crossbowmen`, `6 Knights` y `2 Mangonels` (`60-80/200` de población). Haz `Double Click` en `Crossbowmen`, pulsa `Ctrl + 1`, pon `D` (`Stand Ground`) y envíalos al centro del mapa. Selecciona los `2 Mangonels`, pulsa `Ctrl + 3` y sitúalos `4` casillas detrás del grupo `1`. Haz `Double Click` en `Knights`, pulsa `Ctrl + 2`, pon `S` (`Defensive Stance`) y envíalos a un flanco lejano (`30-40` casillas del centro, fuera de la pantalla del grupo `1`).

Bucle de 4 pasos de `03:25` a `07:00`:

| Paso | Ejecución |
| :--- | :--- |
| **B1: `Set Gather Point` de oleada** | Centra con `1-1`, pulsa `Select all Archery Ranges` + `T` (`Set Gather Point`) y clica `8` casillas detrás de los `Crossbowmen`. Salta con `2-2` al flanco, pulsa `Select all Stables` + `T` y clica `8` casillas detrás de los `Knights`. |
| **B2: Encolado ciego** | `Select all Archery Ranges` + `Q, Q, Q` y `Select all Stables` + `W, W`, sin meter esos refuerzos en ningún `Control Group` mientras cruzan el mapa. |
| **B3: Micro mientras viaja la oleada (`20-25 s`)** | Salta con `1-1` al centro y mueve los `Crossbowmen` `3` casillas alternando `Flank Formation` (`V`) y `Line Formation` (`Z`). Pulsa `3` una sola vez (sin doble pulsación, ya están en pantalla) para acompañar con los `Mangonels` sin tirones de cámara. Salta con `2-2` al flanco y mueve los `Knights` con `Patrol` (`Q`). |
| **B4: Fusión al llegar a pantalla** | Vuelve con `1-1` cuando los `3 Crossbowmen` nuevos estén a `8` casillas detrás. En vueltas impares, intégralos con `Double Click` + `Ctrl + 1` (sobrescritura limpia). En vueltas pares, acerca antes los `Mangonels`, encuadra solo a los `3` recién llegados con caja pequeña y pulsa `Shift + 1` (con `Shift Group Appending` activo en `Options`, pestaña `Game`). Salta con `2-2` y une los `2 Knights` nuevos con `Double Click` + `Ctrl + 2`. Si la población llega a `185/200`, borra `15-20` unidades con `Shift + Delete`. |

#### Fase C: Circuito real con generador automático de Idle Villagers (07:00 a 10:00 reales)

**Ajuste en `07:00` (`10 s`):** Pulsa `H` (`Go to Town Center`), borra unos `25 Villagers` del bosque con `Shift + Delete` y cambia el `Set Gather Point` (`T`) de `Select all Town Centers` a césped vacío sin recursos. Así nacen `2 Idle Villagers` reales en cada ciclo para entrenar su detección.

Circuito continuo de 6 pasos (`07:10 a 10:00`):

| Paso | Tiempo | Ejecución |
| :--- | :---: | :--- |
| **C1** | `2,0 s` | `1-1` al centro, mueve los `Crossbowmen` en `Stand Ground` (`D`), un toque a `3` y recoloca los `Mangonels`. |
| **C2** | `2,0 s` | `2-2` al flanco lejano, orden corta de `Patrol` (`Q`) con los `Knights` en `Defensive Stance` (`S`). |
| **C3** | `1,0 s` | Sin mover la cámara del flanco, `Select all Town Centers` + `Q, Q`. |
| **C4** | `1,5 s` | Sin mover la cámara del flanco, `Select all Archery Ranges` + `Q, Q, Q` y `Select all Stables` + `W, W`. |
| **C5** | `1,5-2,5 s` | Pulsa `Go to Next Idle Villager` (`Period (.)` o `Mouse Button 5`). Si no nació ninguno, la cámara no se mueve y pasas a C6. Si salta a base, pulsa `Shift + Period (.)` (`Select all Idle Villagers`) y haz `Right Click` a un árbol en `< 2 s` sin quedarte mirando cómo caminan. |
| **C6** | `2,0 s` | Regresa con `1-1` al centro, absorbe la oleada si llegó (`Double Click` + `Ctrl + 1`) y repite. |

#### Criterios medibles de superación

* **Vueltas:** `>= 15` vueltas completas `C1-C6` entre `07:10` y `10:00` (`<= 12 s` por vuelta).
* **Panel inferior:** `0` clics de ratón en los iconos de unidades del panel inferior en los `10` minutos.
* **Cámara:** `0` saltos accidentales de cámara a la base en `C3-C4` y `0` saltos a mitad del mapa vacío al pulsar `1-1` o `2-2`.
* **Error más típico:** Confundir `Go to Archery Range` (`Ctrl + A`) con `Select all Archery Ranges`, arrancando la cámara del frente en cada ciclo.

---

## 3. Drill para Convertir la Eco en Ejército (Minutos 20-25)

### Matemática de Sostenimiento en Castle Age

Cada línea de producción continua exige esta cantidad aproximada de `Villagers` recolectando:
* **`1 Town Center` (`Villager`, `50 Food` cada `25 s`):** `6 Villagers` en `Farms` (más `120-145 Wood/min` constantes para construir nuevas `Farms` a los `Villagers` que van saliendo).
* **`1 Archery Range` (`Crossbowman`, `25 Wood` y `45 Gold` cada `27 s`):** `~7 Villagers` (`2-3` en `Wood` y `4-5` en `Gold`).
* **`1 Stable` (`Knight`, `60 Food` y `75 Gold` cada `30 s`):** `~13 Villagers` (`6` en `Farms` y `7` en `Gold`).

Con `40-44 Villagers` al entrar en `Castle Age` (minuto `19:30`), abrir directamente `3 Town Centers` consume `18 Farms` y casi toda tu `Wood` disponible: es matemáticamente imposible financiar un ejército competitivo al mismo tiempo, originando tu déficit de `-413` en el minuto 23.

### Cuándo Dejar de Sacar Villagers o Limitar Town Centers

| Escenario táctico | Disparador objetivo | Decisión exacta sobre `Villagers` y `Town Centers` |
| :--- | :--- | :--- |
| **Techo económico estándar en 1v1 (`200` pop)** | Llegar a `125 - 135 Villagers` | Cortar por completo la creación de `Villagers`. Si pasaste de `140` en `late Imperial Age`, usa `Delete` sobre `5-10 Villagers` para asegurar `65-75` espacios de ejército y asedio. |
| **Defensa ante `1-TC All-in` (`Siege` + `Monk` o triple edificio)** | Minutos `18-23`: el rival no añade segundo `Town Center` y presiona tu `Gold` o tus `Palisade Walls` | Mantente en `1` o máximo `2 Town Centers`. Si en un ciclo solo dispones de `100 Food`, **gasta ese `Food` en `Knight`, `Pikeman` o `Light Cavalry` antes que en `Villager`** durante los `60-90 s` del choque crítico. |
| **Bloqueo de `Wood` en transición militar** | Minutos `19-22`: tienes `< 150 Wood` y te falta `Siege Workshop` (`200 Wood`) o `Ballistics` | Prohibido sembrar `Farms` nuevas o levantar otro `Town Center` (`275 Wood`); manda los nuevos `Villagers` a `Wood` o `Gold` hasta completar el edificio militar. |
| **Ventana de clic a `Imperial Age`** | Minutos `25-29` (`85-105 Villagers`): carrera por `Trebuchet` o `Arbalester` + `Bracer` en posición clave | Pausar los `3 Town Centers` durante `40-50 s` ahorra `300 Food` inmediatos y adelanta el clic a `Imperial Age` casi un minuto; reanuda `Villagers` justo después de clicar. |

### Edificios Militares Activos Requeridos entre los Minutos 20 y 25

| Reloj (`F11`) | `Villagers` orientativos | Plan `1-TC` Agresivo | Plan `2-TC` Estándar (tu estándar recomendado) | Plan `3-TC` Boom (solo tras ventaja clara o mapa cerrado) |
| :---: | :---: | :--- | :--- | :--- |
| **Min 20:00** | `40 - 48` | **`3 - 4` edificios** (`3 Archery Ranges` o `2 Stables` + `1 Siege Workshop` o `Monastery`) | **`3` edificios** (`2 Archery Ranges` o `2 Stables` + `1 Monastery` o `Siege Workshop`) | **`2` edificios** mínimo (`1-2` principales + `1 Siege Workshop` o `Monastery` defensivo) |
| **Min 22:30 - 23:00** | `52 - 66` | **`5 - 6` edificios** produciendo sin pausa | **`5` edificios** (`3` de unidad principal + `1` de apoyo + `1 Siege Workshop` o `Monastery`). *Recién al cumplir esto se autoriza el 3er `Town Center`.* | **`3 - 4` edificios** activos obligatorios para sostener el minuto 23 |
| **Min 25:00** | `68 - 85` | **`6 - 8` edificios** o `Castle` ofensivo | **`6 - 7` edificios** (preparando `Castle` o `2` edificios adicionales de unidad sin `Gold` hacia `Imperial Age`) | **`5 - 6` edificios** terminados para convertir el boom en control de mapa |

### Ficha del Drill: Conversión Forzada 2-TC a 5 Edificios

| Campo | Especificación |
| :--- | :--- |
| **Objetivo** | Alcanzar el minuto `23:00` con `5` edificios militares operativos y superioridad de ejército manteniendo tu gasto limpio (`Unspent res >= 7,4`). |
| **Métrica de AoE Buddy** | Valor militar en minuto 23, `Military production` y `Unspent res`. |
| **Cómo se hace** | Juega apertura estándar en `Arabia` (primero contra `Extreme AI`, luego en `Ranked 1v1`). Durante la subida a `Castle Age` deja listo tu segundo edificio militar y `Blacksmith`. Al entrar en `Castle Age`, añade **un solo `Town Center` extra** (total `2 Town Centers`) y tu tercer edificio militar. **Regla del gatillo de `200 Wood` (minutos 20 a 24):** cada vez que tu banco supere `200 Wood`, si tienes menos de `5` edificios militares construidos, tienes prohibido gastar esa `Wood` en `Farms` o en un tercer `Town Center`; estás obligado a levantar primero un edificio militar (`Archery Range`, `Stable`, `Barracks`, `Siege Workshop` o `Monastery`). |
| **Duración** | `16 min` reales (evaluación en el minuto `25:00` de reloj `F11`). |
| **Criterio de superación** | En el minuto `23:00`: `<= 2 Town Centers`, `>= 5` edificios militares terminados, `>= 28` población militar viva en campo y `< 450` recursos totales en banco. En el minuto `25:00`: `6-7` edificios militares y tercer `Town Center` funcionando. |
| **Error más típico** | Poner `8 Farms` de golpe alrededor del segundo `Town Center` en el minuto `20:30` (`480 Wood`), retrasando los edificios militares cuarto y quinto más allá del minuto 24. |

---

## 4. Drill de Reacción y Defensa: Cámara, TC, Idle Villager y Seek Shelter

### Ciclo Defensivo-Económico de Cámara (Cada 6 a 8 Segundos)

| Orden | Acción y tecla (en inglés) | Tiempo máximo | Qué verificas |
| :---: | :--- | :---: | :--- |
| **1** | **Frente:** `1-1` (doble pulsación del `Control Group`) | `3,0 s` | Posición segura del ejército en `Stand Ground` (`D`) o `Defensive Stance` (`S`) antes de retirar la vista. |
| **2** | **Radar:** Mirada al minimapa (`Alt + C` opcional) | `0,5 s` | Flancos de tus `Lumber Camps`, `Mining Camps` y centro del mapa antes de que salte cualquier alarma. |
| **3** | **Cola de TC:** `Select all Town Centers` + `Q` | `0,5 s` | Producción constante de `Villagers` sin sacar la cámara del frente. |
| **4** | **Barrido de ociosos:** `Period (.)` o `Mouse Button 5` (`Go to Next Idle Villager`) | `0,5 - 1,5 s` | Si la cámara no salta, confirmas `0` ociosos. Si salta a un `Villager` parado, reasígnalo al instante y pulsa `1-1`. |
| **5** | **Obras en base:** `H` (`Go to Town Center`) *solo 1 vez cada 3 ciclos* | `2,5 s` | Plantar `Houses`, `2-3 Farms` o mover `Set Gather Point` (`T`); regreso inmediato al frente con `1-1`. |

### Protocolo de Guarnición: Seek Shelter Frente a Town Bell

El botón `Town Bell` (`B`) paraliza a todos los `Villagers` en un radio de `25` casillas, dejando inactivos a `25-35` recolectores que estaban a salvo al otro lado de tu base. Sustitúyelo por `Seek Shelter` (`F` por defecto con `Villagers` seleccionados):

| Tipo de ataque recibido | Secuencia exacta de respuesta | Ventaja económica y defensiva |
| :--- | :--- | :--- |
| **Raid localizado (`2-4 Knights`, `Scout Cavalry` o `5-8 Archers` en un recurso)** | (1) `Middle Mouse Button` o `Home` (`Go to Last Notification`), (2) caja de ratón únicamente sobre los `4-8 Villagers` amenazados, (3) pulsar `F` (`Seek Shelter`), (4) al limpiar la zona, seleccionar el edificio y pulsar `G` (`Back to Work`) o `V` / `Shift + G` (`All Back to Work`). | Solo se guarecen los `Villagers` en riesgo en el `Town Center`, `Watch Tower` o `Castle` más próximo; el `85%` restante de tu economía sigue trabajando sin interrupción. |
| **`Crossbowmen` disparando por detrás de una `Woodline`** | (1) `Go to Last Notification`, (2) caja sobre los recolectores de ese `Lumber Camp`, (3) `Right Click` directo sobre un árbol de otro `Lumber Camp` seguro (sin usar `Seek Shelter` si eso les haría cruzar hacia las flechas). | Anula las bajas mientras llega un `Mangonel` o `Elite Skirmisher` sin regalar tiempo inactivo global. |
| **Supervivientes parados tras múltiples alertas o `Quickwalls`** | Pulsar `Shift + Period (.)` (`Select all Idle Villagers`) para reasignar en bloque, o seleccionar tu `Town Center` central y pulsar `V` (`All Back to Work`). | Recoge de una vez a los `Villagers` que quedaron fuera de un refugio lleno o terminaron una `Palisade Wall` / `House` de emergencia. |
| **Invasión masiva (`15+ Knights`) dentro del anillo central de `Farms` entre varios `Town Centers`** | *Única excepción para `Town Bell` (`B`):* `Select all Town Centers` + `B` durante `5-8 s` para fuego simultáneo de todos los `Town Centers`, seguido de `B` o `V` (`All Back to Work`) nada más frenar el impacto. | Maximiza el daño de flechas en emergencia crítica limitando el parón global a menos de `8 s`. |

* **Regla técnica de memoria en `Back to Work` (`G`):** Nunca hagas primero `Right Click` en el suelo para alejar a los `Villagers` y después los metas al edificio; al hacerlo, su última orden pasa a ser "caminar" y `Back to Work` los dejará ociosos al salir. Selecciónalos trabajando y pulsa directamente `F` (`Seek Shelter`) o `G` (`Garrison`) sobre el `Town Center`.

### Ficha del Drill: Defensa Quirúrgica Multi-flanco

| Campo | Especificación |
| :--- | :--- |
| **Objetivo** | Bajar tu latencia de reacción de `15 s` a `< 4 s` y mantener `0` `Villagers` olvidados en guarnición o parados tras un ataque. |
| **Métrica de AoE Buddy** | `Defense` y `Camera`. |
| **Cómo se hace** | Desvincula temporalmente `Town Bell` (`B`) en el menú `Hotkeys`. Juega una partida `Skirmish` 1v2 en `Arabia` tú solo contra **`2 Hard AI`** en equipo rival (o usa el escenario del Drill 4 en `Scenario Editor`). Prohibido atacar las bases enemigas hasta el minuto `22:00`; deja al menos `2` entradas abiertas en tus `Palisade Walls` a propósito, coloca `Outposts` con `Town Watch` y defiende combinando tropas móviles, `Seek Shelter` (`F`), `All Back to Work` (`V`) y barridos de `Period (.)`. |
| **Duración** | `14 min` reales (hasta el minuto `23:00` de reloj `F11`). |
| **Criterio de superación** | Llegar al minuto `23:00` con `>= 55 Villagers` activos, `<= 3 Villagers` perdidos en toda la sesión, reacción `< 4 s` tras cada alerta, `0` usos de `Town Bell` y ningún bloque de `> 3 Idle Villagers` durante más de `5 s`. |
| **Error más típico** | Ejecutar bien `Seek Shelter` (`F`) en `3 s`, saltar al frente con `1-1` y dejar a `8 Villagers` encerrados dentro del `Town Center` durante un minuto entero por no rematar la jugada con `V` (`All Back to Work`) + `Period (.)`. |

---

## 5. Calendario de 2 Semanas (Sesiones de 30 a 45 Minutos)

*Equivalencia temporal:* A velocidad `Normal` (`1.7x`), `23` minutos de reloj interno (`F11`) son `13,5` minutos reales, y una partida `Ranked 1v1` completa de `30-35` minutos internos dura entre `18` y `21` minutos reales. Cada sesión diaria encaja en **30 a 45 minutos reales**.

### Semana 1: Reprogramación Mecánica (Rhythm, Camera y Defense)

*Directriz de la Semana 1:* Ignora el Elo ganado o perdido en `Ranked 1v1`; evalúa cada sesión exclusivamente por el cumplimiento del objetivo mecánico del día.

| Día | Tiempo real | Bloque 1: Drill técnico | Bloque 2: Partidas `Ranked 1v1` o Auditoría | Foco único en partida |
| :---: | :---: | :--- | :--- | :--- |
| **Día 1** | `35 min` | `10 min` configurar `Hotkeys` (Sección 2) + `10 min` Rutina de memorización (Fases A-C) | `15 min` Drill 1 (Metrónomo vs `Extreme AI` hasta min 22) | Producción ciega con `Select all` y refuerzos por oleadas con `Ctrl + 1` en pantalla |
| **Día 2** | `40 min` | `5 min` Rutina `Hotkeys` Fase C + `12 min` Drill 3 (Ciclo triangular de cámara vs `Extreme AI`) | `1` partida `Ranked 1v1` (`~23 min`) | Visitas a base de `< 3 s` regresando siempre con `1-1` |
| **Día 3** | `40 min` | `15 min` Drill 4 / Sección 4 (`Seek Shelter` con `Town Bell` desvinculada) | `1` partida `Ranked 1v1` (`~25 min`) sin `Town Bell` | Reacción `< 4 s` con `Go to Last Notification` + `F` (`Seek Shelter`) |
| **Día 4** | `45 min` | `10 min` Drill 1 (Metrónomo hasta min 18 de reloj `F11`) | `1 a 2` partidas `Ranked 1v1` (`35 min`; si la 1.ª se alarga, `1` partida + `5 min` repetición) | Mantener `>= 1,1` recuperaciones de `Control Groups` por minuto incluso en `Castle Age` |
| **Día 5** | `38 min` | `15 min` Drill 5 (Macro ciega durante micro continua de `Archers` vs `Extreme AI`) | `1` partida `Ranked 1v1` (`~23 min`) abriendo agresión en `Feudal Age` | Encolar `Villagers` y tropas en pleno combate sin mover la cámara a tu base |
| **Día 6** | `45 min` | `10 min` Drill de Sección 4 (Defensa multi-flanco + barrido de `Period (.)`) | `1 a 2` partidas `Ranked 1v1` (`35 min`) | Cero `Villagers` olvidados en guarnición y chequeo constante de `Idle Villager` |
| **Día 7** | `35 min` | `20 min`: `1` partida `Ranked 1v1` de test sin metrónomo | `15 min`: Auditoría de Semana 1 en AoE Buddy + revisión del tramo `18:00-23:00` en `1` derrota | Confirmar subida de `Rhythm`, `Camera` y `Defense` antes de la Semana 2 |

### Semana 2: Conversión Eco-Ejército, Multitasking y Counters (Dominar el Minuto 23)

| Día | Tiempo real | Bloque 1: Drill técnico | Bloque 2: Partidas `Ranked 1v1` o Auditoría | Foco único en partida |
| :---: | :---: | :--- | :--- | :--- |
| **Día 8** | `38 min` | `16 min` Drill de Sección 3 / Drill 2 (`2-TC` hacia `5` edificios militares vs `Extreme AI`) | `1` partida `Ranked 1v1` (`~22 min`) | Prohibido el 3er `Town Center` antes de tener `5` edificios militares produciendo |
| **Día 9** | `40 min` | `15 min` Drill 6 (Doble frente: `Control Group 1` + `Control Group 2` raid vs `Extreme AI`) | `1` partida `Ranked 1v1` (`~25 min`) | Mantener activo un grupo de raid lateral (`Control Group 2`) en `Castle Age` |
| **Día 10** | `40 min` | `10 min` Drill 8 (Posturas, colinas, `Flank`/`Line` y `Monks` en `Scenario Editor`) | `1 a 2` partidas `Ranked 1v1` (`30 min`) aplicando Drill 7 | Escaneo obligatorio en `16:00` (`F11`) y edificio de contra antes de `19:00` |
| **Día 11** | `45 min` | `5 min` calentamiento `Hotkeys` Fase C | `2` partidas `Ranked 1v1` (`40 min`) | Llegar al minuto `23:00` con diferencia de valor de ejército `>= 0` |
| **Día 12** | `35 min` | `12 min` refuerzo en tu métrica más rezagada (Drill 4 para defensa o Drill 6 para ritmo) | `1` partida `Ranked 1v1` (`~23 min`) | Ejecución integrada: `Seek Shelter` + `5` edificios militares + `Counters` |
| **Día 13** | `45 min` | `5 min` Drill 8 (calentamiento rápido de micro y formaciones) | `2` partidas `Ranked 1v1` seguidas en ritmo de competición (`40 min`) | Aceptar batallas solo con ventaja de colina o igualdad militar |
| **Día 14** | `35 min` | `20 min`: `1` partida `Ranked 1v1` de cierre de ciclo | `15 min`: Auditoría Final de Semana 2 en AoE Buddy frente a tus datos iniciales | Validar cierre de brecha entre `Gameplay Elo` y `Strategy Elo` |

### Matriz de Revisión Semanal en AoE Buddy

| Indicador en AoE Buddy | Línea base | Meta fin Semana 1 | Meta fin Semana 2 | Ajuste inmediato si no se alcanza la meta |
| :--- | :--- | :--- | :--- | :--- |
| `Rhythm` (`Control groups recalled / min`) | `3,6` (`0,7 / min`) | `>= 1,0 / min` (`~4,6+` SIN VERIFICAR) | `>= 1,2 / min` (`~5,2+` SIN VERIFICAR) | Añadir `5 min` de Drill 1 con metrónomo como calentamiento fijo antes de jugar `Ranked` |
| `Camera` | `4,3` | `>= 4,9` (SIN VERIFICAR) | `>= 5,4` (SIN VERIFICAR) | Verificar que no usas `Go to` en edificios militares; usar solo `Select all` y `1-1` |
| `Defense` (reacción a ataques) | `4,4` (`15 s`) | `<= 7 s` (`~5,0+` SIN VERIFICAR) | `< 5 s` (`~5,5+` SIN VERIFICAR) | Mantener `Town Bell` desvinculada otra semana y repetir Drill 4 dos sesiones seguidas |
| `Multitasking` | `4,8` | `>= 5,0` (SIN VERIFICAR) | `>= 5,5` (SIN VERIFICAR) | Repetir Drill 5 y Drill 6; comprobar en repetición si tus colas se vacían durante los combates |
| `Counters` | `5,0` | Mantener `>= 5,0` | `>= 5,6` (SIN VERIFICAR) | Revisar en tus últimas `3` repeticiones si entraste a ver edificios rivales en el minuto `16:00` |
| `Game by game` (en derrotas, punto de giro) | Min `23`: `+11 Villagers` y `-413` ejército | Brecha militar `> -250` | Brecha militar `> -100` (o positiva) y `<= +5 Villagers` en min `23` | Forzar `3` partidas seguidas con la regla estricta de `200 Wood` del Drill 2 (Sección 3) |
| `Unspent res` (control de regresión) | `7,5` | `>= 7,0` (margen de adaptación a teclas) | `>= 7,4` volcado en ejército | Si baja de `7,0`, te faltan edificios de producción (`5-7` al min `25`) para gastar tu flujo |
| Brecha `Gameplay Elo` vs `Strategy Elo` | `1464` vs `1323` (`141` pts) | `< 110` pts de diferencia | `< 70` pts y subida de `Strategy Elo` a `1380+` | Contar en repetición al minuto `20:30` cuántas `Farms` pusiste antes del 4.º y 5.º edificio militar |
