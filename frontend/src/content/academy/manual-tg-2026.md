# Manual Estratégico Maestro de Team Games (Base 3v3 + Adaptaciones 2v2 y 4v4) — Age of Empires II: Definitive Edition (Meta 2025–2026)

> [!IMPORTANT]
> **Enfoque de este Manual:** Guía integral de referencia para clanes y equipos competitivos desde nivel iniciación hasta **1800+ ELO de TG**. Todo el documento toma el **`3v3` (2 flancos + 1 *Pocket* central)** como formato base de referencia —añadiendo notas específicas cuando algo cambia en `2v2` o `4v4`—, emplea el **spanglish competitivo real de España** y está actualizado a los parches y expansiones de **2025–2026** (*The Three Kingdoms*, *The Last Chieftains* + *Naval Warfare Overhaul* y *The Viking Sagas*, con **57 civilizaciones en Ranked**, pollos —*Chickens*— en mapas abiertos, **Balística** en escorpiones, *buffs* a infantería y el nuevo triángulo naval).

---

## 0. Mini-Glosario Rápido de Equipo `[Importancia: Media]`

*(Referencia rápida para unificar el idioma del clan en Discord).*

| Término | Significado práctico en partida |
| :--- | :--- |
| **Flanco (*Flank*) / Pocket** | **Flanco:** Jugador en los extremos del mapa, pegado al enemigo; juega unidades de rango (arqueros → ballesteros → arbalestas). **Pocket:** Jugador central protegido entre sus dos flancos; juega movilidad (*Scouts* → jinetes → *Cavalier*/paladín). |
| **Doble Oro (*Double Gold*)** | Composición base de TG donde el flanco juega oro de rango (arbalestas/artilleros) y el *Pocket* juega oro móvil (*Cavalier*/paladines), sustentados en *Late Game* por el comercio (*Trade*). |
| **Trash** | Unidades "basura" que **no cuestan oro** (guerrilleros/*guerris*, lanceros/piqueros/alabarderos, ligera/húsares). En TG temprano son **veneno** si se hacen por defecto porque dejan vendido al compañero. |
| **Straight Archers** | Abrir directo a arquerías en Feudal → ballesteros (*Xbows*) en Castillos → arbalestas (*Arbs*) en Imperial. |
| **Lanzapiedras (*Trebs*) / Cañones (*BBC*)** | Las dos herramientas clave de Imperial para tumbar castillos desde lejos (*Trebuchets* y *Bombard Cannons*). |
| **Call / Shotcaller / Backseating** | **Call:** Decisión táctica o aviso cantado por voz. **Shotcaller:** El capitán que coordina la estrategia global. **Backseating** *(conducir desde el asiento trasero)*: Error de intentar microgestionar cada clic del compañero en vez de darle un objetivo claro. |
| **Uptime / En el pase** | **Uptime:** Minuto exacto en que se sube de edad. **En el pase:** Los ~2 minutos mientras se investiga la siguiente edad donde se reordenan aldeanos y se mueve el ejército. |
| **Power Spike / Timing** | **Power Spike** *(pico de poder)*: Ventana corta donde tu ejército es muy superior al rival (ej. tener ballesteros + el `+2` de flecha 45s antes). **Timing:** El momento exacto para golpear antes de que ese pico caduque. |
| **Strong Side / Weak Side** | **Strong Side** *(lado fuerte)*: El lado donde el *Pocket* se junta con un flanco para hacer **2v1**. **Weak Side** *(lado débil)*: El lado donde el otro flanco aguanta en **1v2** comprando tiempo sin morir. |
| **Pocket Rotation** | Rotación del *Pocket* desde un lado del mapa hacia el otro (o hacia la economía enemiga) leyendo dónde genera más impacto su caballería. |
| **Boomear / Flotear / Overqueue** | **Boomear:** Meter 3–4 *TCs* (Centros Urbanos) y escalar aldeanos. **Flotear:** Acumular recursos en el banco sin gastarlos. **Overqueue:** Encolar 8 unidades en un edificio en vez de levantar más edificios. |
| **Attack Move / Stand Ground / Split** | **Attack Move / Patrol** *(atacar moviendo / patrullar)*: Orden para que la caballería rodee y pegue sin atascarse. **Stand Ground** *(posición firme)*: Postura obligatoria en arqueros para no adelantarse solos ni estorbar el paso (*bodyblock*). **Split:** Abrir formación en dos con una tecla para esquivar proyectiles de área. |
| **Reloj del Minimapa (`12h/3h/6h/9h`)** | El minimapa tiene forma de rombo con 4 puntas que se leen como un reloj: **`12h` = esquina superior**, **`3h` = esquina derecha**, **`6h` = esquina inferior**, **`9h` = esquina izquierda**. |
| **Team Wall / Trade / Sling** | **Team Wall:** Conectar muros entre aliados de borde a borde. **Trade:** Ruta de carretas de esquina a esquina. **Sling:** Tributar recursos masivamente a un aliado (con *Coinage* y *Banking* en el mercado). |

---

## Parte 1: Matriz Completa de todos los Dominios del TG (Base 3v3)

En 1v1 ganas tomando mejores intercambios que una sola persona; en **Team Games** ganas **concentrando más fuerza que el rival en el punto exacto del mapa en el segundo exacto**, mientras tu lado débil cede menos tiempo y economía que el suyo.

```mermaid
flowchart LR
    A["Sala & Team Positions (1-3-5)"] --> B["Alta: Scouting + Elección de Lado"]
    B --> C["En el Pase a Feudal: Cierre Corto"]
    C --> D["Feudal: Sinergia Scouts + Arqueros"]
    D --> E["Castillos: 2v1 / 2v2+1v1 / Weak Side"]
    E --> F["Late Castillos: Team Wall + Mercados (min 28)"]
    F --> G["Imperial: Doble Oro + Trebs/BBC + Producción Forward"]
```

### 1.1 Configuración de Sala, Colores y *Team Positions* `[Importancia: Crítica]`
- **Team Positions SIEMPRE activado:** En *Ranked* viene forzado, pero en salas personalizadas es el despiste n.º 1. Sin *Team Positions*, los colores salen desordenados y destruyen la geometría de flancos y *Pocket*.
- **Estándar *Impares vs Pares* en `3v3` (y adaptación a `2v2` / `4v4`):**
  - **Por defecto en *Ranked*:** El juego reparte **Equipo 1 = Impares** y **Equipo 2 = Pares**, ordenando las bases en arco de menor a mayor número:
    - **En `3v3` (Formato Base):** **Equipo 1 = `1 Azul (Flanco)` — `3 Verde (Pocket central)` — `5 Cian (Flanco)`** contra **Equipo 2 = `2 Rojo (Flanco)` — `4 Amarillo (Pocket central)` — `6 Rosa (Flanco)`**. El número intermedio (`3` o `4`) es **SIEMPRE el Pocket**.
    - *Adaptación `2v2`:* No existe *Pocket* central; ambos son flancos (`1 y 3` vs `2 y 4`), pero **uno juega Rango (arqueros) y el otro Caballería (*Scouts* → jinetes)** exactamente con la misma sinergia.
    - *Adaptación `4v4`:* Se añaden `7 Gris` y `8 Naranja`. Los extremos (`1 Azul` y `7 Gris`) son flancos, y los dos centrales (`3 Verde` y `5 Cian`) son **dos *Pockets***, cada uno emparejado de inicio con su flanco vecino (`3 con 1`, `5 con 7`).
  - *Hábito de Clan:* Pre-seleccionar siempre el mismo color impar (o par) para cada miembro del grupo permite asociar al instante **voz = color = posición en el minimapa**.
- **Colores de Amigo/Enemigo (`Alt + G`):** Conviene dominar ambos modos: colores individuales para cantar *"15 jinetes del Amarillo rotando hacia Cian"*, y alternar `Alt+G` un segundo para revisar huecos en el *Team Wall* o infiltrados en la base.

### 1.2 Protocolo Maestro de Comunicación de Voz y *Flares* `[Importancia: Crítica]`

En un 3v3 o 4v4 hay 6–8 ejércitos moviéndose a la vez: si todos narran emociones en voz alta, Discord se bloquea. Un equipo competitivo habla en **telegrafía corta, separando información de frustración**. *(En todos los ejemplos del manual asumimos nuestro 3v3 en **Impares `1 Azul - 3 Verde - 5 Cian`** contra **Pares `2 Rojo - 4 Amarillo - 6 Rosa`**).*

#### A. La Gramática Obligatoria del *Call* en Clan (Fórmula de 3 Piezas)
- **Voz conocida = Cero autopresentación:** En un clan fijo ya se reconoce quién habla al instante; decir *"soy Azul"* sobra si cada jugador mantiene su color habitual. Solo se dice el nombre/color **del destinatario** cuando se lanza una orden o aviso directo a otro compañero.
- **Prohibido decir *"arriba / abajo / izquierda / derecha"*:** Obligan a los demás a despegar la vista para buscar quién cayó arriba en ese mapa. **Toda dirección se ancla al jugador/color destino** (*"hacia Cian"*, *"por el hueco entre Azul y Verde"*) o, si es una esquina/zona neutral, al **reloj del minimapa (`12h` punta superior, `3h` derecha, `6h` inferior, `9h` izquierda)**.

> **`[Amenaza: N.º + Unidad + Color rival]` + `[Destino concreto / Estado del muro]` + `[Qué pides o margen en segundos]`**

| ❌ Ruido o Dirección Vaga | ✅ Call Quirúrgico en Clan (`1800+ ELO`) | Por qué funciona |
| :--- | :--- | :--- |
| *"¡Tengo caballos aquí, ayudadme!"* | *"6 jinetes del Amarillo pegando a mi muro de oro; aguanto 30s, ¿rotas o meto monje?"* + **1 Flare** | Cero relleno: recurso exacto, cuenta atrás real (`30s`) y dos opciones para que el *Pocket* (**Verde**) conteste *"Voy"* o *"Defiende solo"*. |
| *"8 jinetes cruzando por el centro hacia arriba"* | *"8 jinetes del Amarillo cruzando el centro hacia Cian, llegan a tu frente en 25s"* + **1 Flare** | **Cian** sabe al milisegundo que van a por él sin mirar el minimapa, y **Verde** decide si le sigue o castiga el otro lado. |
| *"Me voy un momento a mi base"* | *"Retiro mis jinetes 45s para curar y meter el +2; Azul, NO asomes fuera del muro"* | **El aviso más olvidado en `<1600`:** nombras a tu flanco antes de desconectarte para que no pelee creyendo que estás detrás. |
| *"¡No tengo nada, estoy muerto, gg!"* | *"Perdí mi TC y madera contra Rojo y Amarillo; Verde, evacúo 22 aldeanos al fondo de tu base"* | Convierte una derrota emocional en protocolo frío de *reboom* indicando adónde van los aldeanos. |
| *"¡Pégale a esos, cuidado el onagro!"* | *"Foco. Arbalestas en Stand Ground a los alabarderos, yo rodeo el onagro por la banda de las 9h"* | Reparte tareas y carril de entrada sin pisarse. |

#### B. Semáforo de Urgencia
1. **🟢 Nivel Verde — *Info / Radar* (No pide ayuda, solo alimenta el mapa mental):**
   - *"Rosa tiene sus 2 oros forward hacia Cian"*, *"Rojo va 2 arquerías sin herrería aún"*, *"Amarillo cierra muro hacia Rojo, el centro sigue abierto"*.
2. **🟡 Nivel Ámbar — *Ventana Táctica* (Pide decisión —*call*— de rotación en `20–45s`):**
   - Todavía hay muro o distancia de por medio: *"Rojo planta taller forward en mi oro, en 30s sale mangonel; Verde, ¿vienes con jinetes o meto mangonel defensivo?"*.
3. **🔴 Nivel Rojo — *Contacto Letal / Brecha Abierta* (Decisión en `<5s`):**
   - El rival **ya está dentro**. El *Pocket* contesta al instante: ***"Entro ya (aguanta bajo TC)"*** o ***"No llego, evacúa aldeanos y salva tus ballesteros"***.

> [!TIP]
> **¿Segundos del Juego (`F11`) o Segundos Reales? ¿Y cómo se miden a ojo?**
> - **En voz (Discord) SIEMPRE son SEGUNDOS REALES; en *Build Orders* (`19:30`) SIEMPRE es Reloj `F11`:** *Ranked* va a velocidad `1.7x` (`1s real = 1,7s de F11`; `25s reales ≈ 42s de reloj del juego`).
> - **Dos reglas visuales instantáneas (sin cronómetro):**
>   1. **Distancia = "Anchos de Pantalla" (zoom ~50–60%, ~30 casillas):** **1 pantalla** = **`~12s reales` en jinetes** (`~18s` en arqueros). De la base del *Pocket* a su flanco vecino (~2 pantallas) = **`~25s reales` en jinetes** (`~38s` en ballesteros). De flanco a flanco cruzando un 3v3/4v4 entero = **`~75–90s reales`**.
>   2. **Aguante de Muro (contra ~6 jinetes pegando):** *Empalizada sola* = **`~8–10s reales`** | *Casa detrás (`House-wall`)* = **`~22–25s reales`** | *Mercado / Arquería / Taller detrás* = **`~45–60s reales`**.
> - **Atajo verbal sin números:** **`"A 1 pantalla"`** (`~12s`), **`"Tengo casa detrás / medio camino"`** (`~25s`) o **`"Al otro lado"`** (`>45s`, no llegas).

#### C. Guion Cronológico de *Calls* Obligatorias y Código de *Flares* (`Alt + F`)
1. **Pantalla de Carga (`00:00`):** Confirmar roles (`1-3-5`), aperturas y posible *Strong Side* inicial.
2. **Minutos `05:00 – 08:30`:** Cantar dónde están el oro/madera *forward* rivales y si hay cuartel temprano (*Drush/MAA*), aldeanos en piedra (*Trush*) o *FC* desnudo.
3. **Al `65–70%` de cada Pase (*Sync Call*):** Confirmar si el camino es seguro para salir juntos o si se espera detrás de muros.
4. **Antes de Separarse (*Disconnect Call*):** Obligatorio avisar **10s antes** de retirar los *Scouts*/jinetes del lado de tu flanco.
5. **Minutos `26:00 – 30:00`:** Acordar quién pica Imperial primero en el lado (y si necesita `150 de oro` tributados) y levantar mercados en las esquinas (`12h/6h` o `3h/9h` según orientación del mapa).
6. **Palabra de Corte (`"Foco"`):** Silencia bromas o charlas secundarias durante 15 segundos en micro crítica.
7. **Código de *Flares*:** **1 *Flare* + voz** = enemigo u objetivo; **1 *Flare* en colina/oro + *"Castillo"*** = reserva de posición; **Doble *Flare* rápido en el borde trasero** = **¡Alerta Roja: *Raid* entrando al comercio!**.

---

### 1.3 Leyes Físicas del TG vs 1v1 y el Meta de *Doble Oro* `[Importancia: Crítica]`
1. **Por qué muere el mental de 1v1 en TG:** En 1v1, abrir 1 arquería de *guerris* contra arqueros es estándar. **En TG abierto, si un flanco abre solo *guerris*, mata a su propio equipo:** no amenaza muros ni aldeanos, muere gratis contra 3 *Scouts* y libera al *Pocket* rival para hacer un *2v1* impune donde quiera.
2. **Movilidad + Rango (*Doble Oro*):** Dos ejércitos de arqueros mueren contra mangoneles/escorpiones y tardan una vida en rotar; dos de jinetes se estorban en pasillos y se frenan en seco ante piqueros + monjes tras casas. **Ballesteros/Arbalestas + Jinetes/Paladines** cubre todas las debilidades mutuas.
3. **Oro Infinito Virtual:** En TG existe el **comercio (*Trade*)**. Ahorrar 3.000 de oro jugando solo *Trash* en mapa abierto mientras el rival quema su oro en paladín + arbalesta y empalma con 50 carretas es derrota segura.

---

### 1.3.B ¿Cuándo SÍ se hacen *Trash Units* Teniendo Acceso al Oro? `[Importancia: Alta]`

> [!IMPORTANT]
> *"No jugar Trash en TG"* significa **no sustituir tu núcleo de oro por Trash pasiva**. Incluso con minas de oro o 55 carretas activas, hay **8 escenarios competitivos** donde añadir *Trash* es óptimo:

| # | Escenario (Con Oro Disponible) | Qué *Trash* y Cuánta | Lógica Táctica (`1800+ ELO`) |
| :--- | :--- | :--- | :--- |
| **1** | **Early Feudal contra `18p Scouts` con tu Pocket en el otro lado** | **1–2 lanceros** puntuales del flanco. | En 3v3 tu *Pocket* solo puede abrir en una banda; 1–2 lanceros escoltando tus primeros arqueros evitan que 3 *Scouts* te limpien antes de cerrar en cortito. |
| **2** | **Flanco en *Weak Side* confirmado o cruce muy duro** | **Mix `70% arqueros + 30% guerris`** (4–6 *guerris*). | Detrás de muros con el `+1` de flecha contra Britanos, Etíopes o Shu en *1v2*, absorben flechas y salvan tu masa de arqueros. |
| **3** | **Pasillos estrechos y Mapas Cerrados (*Alabardero + Asedio/Pólvora*)** | **Spam de alabarderos** de 8–12 cuarteles delante. | En *BF*, *Arena* o embudos, **`alabardero + onagro de asedio / escorpión pesado (con Balística) / Houfnice / BBC`** tritura a paladín puro concentrando todo el oro en el asedio. |
| **4** | **Escolta de Lanzapiedras/*BBC* en *Early Imp* (`min 29–32`)** | **10–15 piqueros / alabarderos** pegados al asedio. | Si el flanco sube a Imp antes que su *Pocket*, todo su oro va a arbalestas + lanzapiedras; meter piqueros con comida sobrante impide que 20 *Cavaliers* snipeen los *Trebs*. |
| **5** | **Raideo Paralelo al Comercio en *Post-Imp*** | **Oleadas de 10–20 húsares** por las bandas. | Con `80 aldeanos + 50 carretas` siempre sobran miles de comida; quemarla en húsares contra las carretas enemigas cuesta **0 de oro** de tu ejército principal. |
| **6** | **Lucha de Reliquias y Anti-Monjes en *Arena*** | **6–10 *Scouts* / ligera** en Feudal/Castillos. | Resisten conversión, tienen bono contra monjes, dan visión y ahorran todo el oro para monjes propios, castillo o *Fast Imp*. |
| **7** | **"Ventana Puente" del Minuto `28–35` (Coste de las Carretas)** | **Relleno temporal de alabardero/húsar** (3–4 min). | Sacar `50 carretas` exige pagar **`2.500 de oro` por adelantado** justo cuando se secan las minas iniciales; rellenar con *Trash* sostiene la población militar mientras arranca el retorno. |
| **8** | ***Sling* o Unidades "Super-Trash" contra Doble Rango** | *Trash* en el *Slinger*; o *Guerri Imperial / Genitour / Leva Forzosa*. | Contra combos de doble rango (*Mangudai* + arbalestas), un colchón de *Guerrillero Imperial* (Vietnamitas) o *Genitours* (Bereberes) delante de cañones anula a dos rivales de oro a la vez. |

---

### 1.4 Aperturas Estándar Modernas (2025–2026) por Rol `[Importancia: Crítica]`
> [!NOTE]
> **Ciervos vs Pollos (*Chickens*):** Con ciervos empujables se juega la marcha rápida (`18–19 pop`); si el mapa genera pollos (exigen molino y no se empujan), sube 1 aldeano el pase (`19–20 pop`) antes que comerte *Idle TC* o quedarte sin madera para arquería/establo.

- **Flanco — `19–20 Pop Straight Archers`:**
  - *En el pase a Feudal:* `9–10 en madera` (2 madereros) y `3–4 a oro`.
  - *Variante de Tempo (`1600+`):* **1 arquería inmediata + herrería rápida → el `+1` de flecha → 2.ª arquería**. Permite ganar cualquier intercambio en `10:30–11:30` junto a los *Scouts* aliados frente a quien abrió 2 arquerías lentas sin `+1`.
- **Pocket — `18–20 Pop Scouts` hacia Pureza (*Bloodlines*) y Jinetes:**
  - *Función real en Feudal:* Dar visión de los 3 rivales, negar el centro al flanco enemigo y habilitar el *2v1* con uno de tus flancos.
  - *Bifurcación min 12–13:* ¿Hay pelea abierta rentable? → Metes **el `+1` de defensa + Pureza** y subes a 6–8 *Scouts*. ¿Están cerrados en cortito? → Paras en 3–4 *Scouts* vivos, plantas `15–17 granjas` con collera y clicas Castillos en `16:15–17:00` para salir de **2 establos de jinetes**.

### 1.4.B Flanco en Arabia: `19p` Doble Arquería Directa vs `19p` 1 Arquería → `+1` → 2.ª Arquería `[Importancia: Alta]`
En `1v1` la doble arquería directa casi ha desaparecido porque el rival la frena gratis con 1 arquería de guerris. En TG no pasa: el flanco rival no puede quedarse solo en guerris sin morir contra los *Scouts* de tu *Pocket*, así que la doble arquería directa sigue siendo igual o más fuerte en masa bruta. En nivel alto conviven las dos aperturas, porque cada una gana en un minuto distinto y sacrifica algo diferente:

| Qué comparas | A. `19p` Doble Arquería Directa (estilo Hera / Dragonstar) | B. `19p` 1 Arquería → `+1` → 2.ª Arquería (tempo y economía limpia) |
| :--- | :--- | :--- |
| **El peaje oculto en Feudal** | Hay que ahorrar `350 de madera` en el pase, saltarse el hacha los primeros `90 s` de Feudal, meter `7 al oro` de golpe y retrasar muchísimo las granjas (y el cierre corto). | Pagas el hacha en el segundo 0, sobra madera para cerrarte en cortito con calma y plantas granjas minuto y medio antes. |
| **Min `10:45–11:30` (primer choque)** | **Más débil:** `5–6 arqueros` sin `+1` (aún juntando madera para la herrería). Si te fuerzan pelea ahí, toca recular. | **Gana aquí:** `4 arqueros` ya con `+1` (rango 5) + los *Scouts* de tu *Pocket*. Echas al rival de su madera o de su muro antes de que tenga herrería. |
| **Min `12:30–15:30` (bola de nieve en Feudal)** | **Gana de calle:** `4–5 arqueros` MÁS en campo (`16 vs 11`) ya con `+1`. En un choque abierto 2v2 a mitad de Feudal, esos 5 arqueros extra arrollan. | Vas 4 arqueros por debajo en masa; no conviene chocar de frente si el otro ya igualó el `+1`. |
| **Pase a Castillos (`16:30–19:30`)** | Llegas con `20–24 arqueros`, pero tan corto de granjas que casi siempre obliga a levantar mercado y vender los `200 de piedra` para clicar a tiempo (atado a jugar **1 TC** en Castillos). | Subes antes de forma natural con `15–18 arqueros` y conservas los `200 de piedra` intactos (vital para meter el 2.º TC inmediato o una torre de guardia si te cae el *2v1*). |

**Regla práctica para Arabia 3v3:**

- **Abrir Doble Arquería Directa cuando:**
  - Llevas una civilización con bono temprano de madera, oro o comida que paga ese segundo edificio sin ahogarte: **Dravídicos** (`+200 de madera` al pisar Feudal, la mejor para esta apertura), **Etíopes** (`+100 C / +100 O`), Mayas, Britanos, Tupíes, Portugueses o Japoneses.
  - Hay ciervos empujables, eres *Strong Side* confirmado y el plan ya es ir a degüello a **1 TC** vendiendo la piedra para llegar a Castillos con `22 ballesteros`.
- **Abrir 1 Arquería → `+1` rápido → 2.ª Arquería cuando:**
  - Llevas una civilización sin bono inmediato en el min 9 (Vietnamitas, Coreanos, Italianos, Bizantinos, Chinos) o el mapa es de pollos (sacar `350 de madera` en `19p` sin ciervos deja el TC o las arquerías parados).
  - Sospechas que vas a ser *Weak Side* (*1v2*): necesitas madera desde el min `9:30` para cerrarte en cortito, tener el `+1` pronto para disparar detrás de la empalizada y no malvender la piedra, que vas a necesitar para torre o castillo defensivo.
  - Para los compañeros del clan por debajo de `1350 ELO`, **1 → 2 arquerías es mucho mejor escuela**: cuando un jugador de 1100 intenta la doble arquería directa en `19p`, acaba con las 2 arquerías paradas la mitad del tiempo, sin hacha hasta el min 15 y con 0 granjas.

> [!TIP]
> **Builds en la Academia:** [A. 18 Vils | Any | Arabia | 2-Range Archer Flank](/academy/build-orders/any-any-18-2-range-archer-flank-tg) · [B. 18 Vils | Any | Arabia | Archers Flank (1 to 2 Ranges)](/academy/build-orders/any-arabia-18-archers-flank-1-to-2-ranges)

### 1.5 *Scouting* Compartido y Hábitos *En los Pases* + *Outposts* `[Importancia: Crítica]`
1. **Reparto de exploración (min `04:45 – 07:00`):** Cada flanco explora a su espejo; el *Pocket* localiza al *Pocket* central enemigo y revisa qué flanco rival tiene el **oro *forward* más castigable** para cantar dónde irá el *Strong Side*.
2. **Rebalanceo y Pre-posicionamiento *en el pase* (cuando es seguro):**
   - Al clicar Castillos: el flanco ajusta a `~11 madera, 8–9 oro, 12–14 granjas` para pagar de golpe `ballestero + el +2 + la sierra`; el *Pocket* asegura `16–18 granjas y 12–14 en oro` para sostener 2 establos + `el +2 de defensa`.
   - **Si tenéis la iniciativa de Feudal**, salid al **65–70% del pase** para que las mejoras entren a 8 casillas de la base rival *(si vais en desventaja militar feudal, **se aborta esta salida**; ver Sección 2.3.B)*.
3. **Guardia Urbana + *Outposts* (`25 madera / 5 piedra`):** En `3v3`, donde un único *Pocket* enemigo bascula de izquierda a derecha por el centro, clavar **2 *Outposts* con Guardia Urbana en los pasillos centrales** elimina el factor sorpresa toda la partida.

### 1.6 *SimCity* de Equipo y *Team Walling* en 2 Fases `[Importancia: Alta]`
- **Fase 1 — *Early Feudal* (`min 08:30 – 12:30`): Cerrarse en cortito.** Cierre económico pegado a tus bosques y recursos cercanos al TC con casas y empalizadas para no malgastar madera ni regalar aldeanos lejos.
- **Fase 2 — *Pase a Castillos y Castillos* (`min 16:00 – 24:00`): Expandir al *Team Wall*.** Prohibido quedarse en el "huevito" individual toda la partida:
  1. Cada **flanco** cierra desde su bosque exterior hasta el **borde negro del mapa**.
  2. Cada **flanco conecta muro continuo con el *Pocket*** incluyendo **2 puertas juntas** para que la caballería rote sin atascos.
  3. **Pasillo Sagrado del Comercio (Espalda del Mapa):** Cero granjas, casas, *TCs* o castillos pegados al borde trasero; la línea de fondo queda despejada de esquina a esquina para 50–60 carretas por jugador.

---

### 1.7 Playbook Maestro de *Strong Side* vs *Weak Side* (De Feudal a *Post-Imp*) `[Importancia: Crítica]`

En **3v3** solo hay **1 *Pocket***: en el instante en que tu *Pocket* elige apoyar a Azul, Azul + Verde pasan a ser **Strong Side (`2v1`)** y Cian pasa automáticamente a ser **Weak Side (`1v2`)** si el *Pocket* rival atacó por allí *(si ambos Pockets van al mismo lado, se forma un `2v2` + `1v1`; ver Sección 2.3.C)*.

#### A. Orden de Prioridad para Elegir qué Lado es *Strong Side* (Min `06:00`)
1. **Generación de Mapa:** Donde el flanco enemigo tenga **oro y madera *forward* vendidos** (y dejar en *Weak Side* a vuestro flanco con mapa más fácil de cerrar).
2. **Cruce de Civilizaciones:** Donde tengáis mayor pico temprano (ej. Etíopes + Francos contra un Cumano/Español) y dejar en *Weak Side* a vuestra civilización más defensiva (Mayas, Britanos, Bizantinos).

#### B. Cómo Juega el *WEAK SIDE* (`1v2` — Comprar Tiempo Barato por Orden de Prioridad)
- **1. Feudal (`09:00 – 16:00`):** **(1)** Cerrar en cortito antes del `11:00` asegurando 1 madera y 1 oro traseros (no morir por un oro delantero imposible) → **(2)** Conservar el **100% de tus arqueros + el `+1`** detrás del muro en `Stand Ground`, mezclando `4–6 guerris` si te tiran doble rango → **(3)** Poner 2 *Outposts* para cantar al segundo si el *Pocket* enemigo se marcha → **(4)** Clicar Castillos cuanto antes sin alargar Feudal.
- **2. Pase y Early Castillos (`16:00 – 23:00`):** **(1)** Levantar **segunda muralla real con casas, mercado y herrería** detrás de la empalizada antes de que pisen Castillos → **(2)** Investigar **`ballestero + el +2` ANTES de meter ningún TC** → **(3)** Sacar **taller (1–2 mangoneles defensivos)** contra presión de ballesteros/asedio o **torre de guardia** en tu oro/madera → **(4)** *Defensa elástica*: ceder casas exteriores retrocediendo al TC sin regalar jamás tu bola de 20 ballesteros.
- **3. Mid/Late Castillos (`23:00 – 30:00`):** **(1)** Mandar **6–7 aldeanos a piedra → Castillo defensivo bisagra** cubriendo TC y oro trasero (congela en seco el *2v1* hasta Imperial) → **(2)** Añadir 2.º y 3.er TC **hacia atrás** (hacia tu *Pocket*) → **(3)** Si la base cae antes del castillo, evacuar 25 aldeanos con frialdad al fondo del *Pocket* (*Refugee Reboom*).
- **4. Early Imp y Post-Imp (`30:00+`):** **(1)** Reparar castillo / sacar `10–15 piqueros` delante para impedir *dives* de caballería a tus lanzapiedras, o escalonar un **2.º castillo 12 casillas atrás** salvando la esquina del comercio → **(2)** Anclarse como esponja coste-eficiente (`arbalestas + alabarderos + cañones/onagros`) mientras vuestro *Strong Side* gana la partida.

#### C. Cómo Juega el *STRONG SIDE* (`2v1` — Demolición Rápida por Orden de Prioridad)
- **1. Feudal (`09:00 – 16:00`):** **(1)** Juntar `Scouts + arqueros con +1` en el `10:30` para cazar aldeanos walleando y negar bayas/oro *forward* → **(2)** Cero estampadas bajo TC → **(3)** Sincronizar el clic a Castillos entre flanco y *Pocket*.
- **2. Pase y Early Castillos (`16:00 – 23:00`):** **(1)** Pisar su muro al 100% del pase con `ballesteros +2` y `jinetes +2` → **(2)** **POSPONER *TCs* extra y llevar 2 aldeanos a taller *forward*** (mangonel/ariete) para reventar su doble muro en `<60s` → **(3)** Al abrir brecha, jinetes directo a granjas/maderas traseras y ballesteros a la colina principal.
- **3. Mid/Late Castillos (`23:00 – 30:00`):** **(1)** **Cortar el *Overstay*** en cuanto el flanco rival pierde ~15–20 aldeanos o queda encerrado en 1 TC → **(2)** El flanco ganador se queda pisándole el cuello (castillo *forward* o 3 *TCs* hacia *Fast Imp*) y el **Pocket libera sus 15–20 jinetes** hacia las granjas del *Pocket* rival o en pinza al otro lado → **(3)** Dejar cerrado vuestro propio *Team Wall*.
- **4. Early Imp y Post-Imp (`30:00+`):** **(1)** Pasar 1–2 min antes a Imp en ese borde (con tributo de oro si hace falta) y borrar su último castillo con `arbalestas +3 + 3 lanzapiedras/BBC` → **(2)** Levantar **10–12 edificios *forward* sobre las ruinas del flanco caído** → **(3)** **Seguir recto por el borde trasero directo a degollar sus 150 carretas** (nunca girar al embudo de castillos del centro).

---

### 1.8 Uso Táctico de Monjes y Asedio en Equipo: Cuándo son Trampa vs Cuándo Destrozan `[Importancia: Alta]`

A menudo parece que monjes y asedio mueren rápido contra *Doble Oro*, pero usados en su ventana exacta **rompen partidas estancadas que jinetes y ballesteros solos no pueden abrir**:

#### A. ¿Se invierte en Monjes en TG? ¿En qué Fase Exacta?
| Fase | ¿Cuántos Monjes? | Cuándo SÍ Rentan una Barbaridad | Cuándo NO Hacerlos |
| :--- | :--- | :--- | :--- |
| **1. Early Castillos (`min 19–22`) — Defensa** | **1 a 2 monjes** (detrás de muros/casas). | Si te entran 6–8 jinetes y aún no tienes masa: 2 monjes detrás de una casa impiden que piquen el muro y fuerzan retirada inmediata por solo `200 de oro`. | En mitad del campo abierto o si hay 18 ballesteros rivales con rango para fusilarlos sobre el muro. |
| **2. Mid Castillos (`min 22–26`) — El Monasterio del Pocket** | **2 monjes en base** (`175 madera + 200 oro`). | **Inversión obligatoria de `1800 ELO`:** Tras los primeros choques, el *Pocket* suele tener **10–14 jinetes heridos al 15% de vida**. Curarlos en 35s con 2 monjes equivale a **ahorrarse `720 de comida + 900 de oro`**, y acto seguido esos 2 monjes recogen las **reliquias**. | Si tu caballería murió entera (no queda nada vivo que curar) o estás en un *all-in* donde 200 de oro deciden sacar 3 jinetes más en el frente. |
| **3. Contra Unidades Pesadas Caras / Cerrados** | **4 a 10+ monjes** (con Santidad / Redención). | Contra elefantes, *Boyardos* o jinetes sin Pureza/Fe, y en *Arena / Selva Negra* para pelear reliquias o empujar con lanzapiedras tempranos. | Contra *Pocket* que ya transicionó a *Scouts*/ligera masiva o ejércitos de `40+` unidades en Imperial abierto. |

#### B. El Rol Real del Asedio en Equipo (Y el Secreto de los Arietes *Forward*)
1. **Por qué un taller *forward* con Arietes (*Rams*) "va limpiando como quien no quiere la cosa":**
   - Un ariete tiene **180 de armadura anti-proyectil** (190–195 mejorado): **recibe solo `1` de daño de ballesteros, arbalestas, *TCs* y castillos**.
   - Si en un choque estancado (`ballesteros + jinetes` vs `ballesteros + jinetes`) plantas un taller silencioso en un lateral y mandas **2–3 arietes pegando a sus arquerías, establos o TC mientras tu ejército escolta a 4 casillas detrás**, pones al rival en jaque mate táctico:
     - Sus ballesteros **no le hacen cosquillas** al ariete (y encima si no lleva `Stand Ground`, desperdician salvas enteras disparándole al ariete en vez de a tus tropas).
     - Para romper los arietes, el rival está **obligado a meter sus jinetes o aldeanos cuerpo a cuerpo**, momento exacto en que **tus ballesteros los acribillan gratis** sin que ellos puedan tocarte.
   - En **Early Imp**, meter `4–6 Arietes Cubiertos / de Asedio` delante de tus arbalestas absorbe miles de flechas rivales y derriba un frente de castillos y producción en 30 segundos.
2. **Mangonel en Castillos (`min 19–25`):** En defensa (*Weak Side*), 1 mangonel detrás de muro detiene a 25 ballesteros; en ataque (*Strong Side*), 1–2 mangoneles en taller *forward* derriban casas/empalizadas reparadas por aldeanos e impiden que el rival repare su TC.
3. **Escorpiones Pesados (con Balística en 2025–2026) y *Rocket Carts*:** Letales en masa (`15–25`) en pasillos de *Late Castillos / Imperial* (Jemeres, Celtas, Romanos, Chinos, Wei/Shu/Wu) escoltados por caballería o alabarderos; exigen respuesta inmediata de cañones (*BBC*) u onagro.

---

### 1.9 Rotaciones, Comercio (*Trade*), Tributos, Producción *Forward* y Mapas `[Importancia: Crítica]`
- **Las 3 salidas tras ganar el *Strong Side* (Cero *Overstay*):** (1) Invadir las granjas abiertas del *Pocket* rival, (2) cruzar en pinza a la espalda de quienes presionan a vuestro *Weak Side*, o (3) curar los jinetes con tus 2 monjes mientras metes 3–4 *TCs* hacia un Imperial temprano.
- **Matemática y Reglas del Comercio:** El oro por viaje crece de forma superlineal con la distancia:
  $$\text{Oro por viaje} \approx 0.46 \times d \times \left(\frac{d}{\text{Ancho del Mapa}} + 0.3\right)$$
  Un mercado a mitad de mapa pierde ~35% de oro/min por carreta. **Reglas fijas:** Levantar mercados pegados al borde negro en **min 26–30** (nunca esperar a tener `0` de oro), investigar **Caravana** antes de la 5.ª carreta, talar arbolitos estorbando en la esquina, cerrar accesos laterales con muro de piedra + *Outposts*, y estabilizar en *Post-Imp* **`45–55 carretas + 75–85 aldeanos = 65–75 pop militar`**.
- **Micro-tributos vs *Sling*:** Como en AoE2: DE **no ves el banco aliado**, en los minutos `16:30` y `26:30` pregunta *"¿Cuánto te falta para Castillos / Imp?"* y manda `100–200 de oro/comida` con `Alt + D` asumiendo el 30% de impuesto. Solo se investigan **Coinage** (20%) y **Banking** (0%) si se va a hacer *Sling* dedicado enviando **más de ~3.000 recursos**.
- **Producción *Forward* y Oros Centrales:** Al cruzar medio mapa en Imperial, 5 aldeanos levantan **1 castillo en colina + 8–12 establos/arquerías/talleres pegados al frente**; asegurar los oros neutrales del centro cubre el bache de oro de los minutos 28–36.
- **Resumen por Arquetipos de Mapa (2025–2026):**
  - *Abiertos (Arabia, Atacama, Land Madness):* `19–20p arqueros` + `18–20p Scouts → jinetes` (o *CA* en *Pocket* solo si el mapa es hiperabierto y el flanco ganó Feudal).
  - *Cerrados (Arena, Selva Negra, Fortaleza):* En *Arena*, pelea de reliquias (ligera + monjes) o *Castle Drop* en flancos + *boom* 4 TCs en *Pocket*; en *BF*, ganar el muro del cuello (*choke*) en minuto 1 con aldeanos + Telar.
  - *Nómadas (Nomad, Claro Africano):* Muelle min `0:05` + pesqueros, TC en madera + oro/caza interior y lectura rápida por cercanía (*Castle Drop* si naces encajonado vs *boom*/jinetes si naces libre).
  - *Híbridos y Agua (Mediterráneo, Báltico, Cuatro Lagos):* Nuevo triángulo naval 2026 (**Hulk → War Hulk → Carrack** a melé contra **brulotes**, **brulotes** contra **galeras**, **galeras** kiteando **Hulks**) + **Catapult Galleon** en Castillos para demoler muelles y costas.

---

## Parte 2: Currículo Progresivo, Árboles de Decisión y Situaciones Asimétricas

### 2.1 Escalera de Progresión del Clan (De Nivel 0 a 1800+ ELO TG) `[Importancia: Crítica]`

#### Nivel 0: Iniciación (`<850 ELO TG`) `[Importancia: Crítica]`
- **Foco:** `0 Idle TC` en Alta (`H + Q`), *Hotkeys* básicas (`Q+Q` casa, `Q+A` granja), identificar rol por color (`1/5` flancos = arqueros, `3` *Pocket* = *Scouts* → jinetes), meter **Telar** antes de salir y hacer el `+1` de flecha o Pureza + `+1` de defensa.
- **Ignorar aún:** Empujar ciervos, *Quickwalls*, *Split* contra mangoneles, monjes ofensivos.
- **Graduación:** Feudal `21 pop` en `<10:15` (`<30s Idle TC`) sacando la unidad de su rol sin hacer lanceros/*guerris* por pánico.

#### Nivel 1: Fundamentos de Rol (`850 – 1050 ELO TG`) `[Importancia: Crítica]`
- **Foco:** Clavar `20 pop Straight Archers` y `20 pop Scouts`, gastar la madera en granjas/herrería sin *flotear* 800 en banco, cerrarse en cortito antes del min 12 y escalar a `100–120 aldeanos` con 3 *TCs* en Castillos.
- **Ignorar aún:** `18 pop Scouts`, `1 arquería + +1 rápido`, cambios dobles de unidad en *Post-Imp*.
- **Graduación:** Castillos en `20:30–21:45` con `12–16 arqueros vivos` o `4–5 Scouts + 2 establos`, y `<60s Idle TC` al min 20.

#### Nivel 2: Conexión del Binomio (`1050 – 1250 ELO TG`) `[Importancia: Crítica]`
- **Foco:** Prohibido pelear separados (`Scouts` siempre a 5 casillas de sus arqueros o aviso 10s antes de irse), meter en el segundo 0 de Castillos `ballestero + el +2 + sierra` (flanco) y `el +2 de defensa` (*Pocket*), y expandir el cierre corto a *Team Wall*.
- **Ignorar aún:** *Sling*, *CA* de *Pocket*, cortes con onagro.
- **Graduación:** Pisar con ballesteros y jinetes la misma pantalla rival en `20:00–21:00` en 3 de cada 5 partidas.

#### Nivel 3: Macro Competitiva, *Weak Side* y Comercio (`1250 – 1450 ELO TG`) `[Importancia: Alta]`
- **Foco:** Bajar *Uptimes* a `19–20p arqueros` (`09:10–09:35`) y `19p Scouts` (`08:50–09:15`), sobrevivir el *Weak Side* con mangonel/torre + castillo defensivo sin regalar los ballesteros, levantar mercados de esquina en `min 28–30` y subir a `8–12 edificios militares` en Imperial.
- **Graduación:** Aguantar 5 minutos de *1v2* perdiendo `<6 aldeanos` y llegar a `130 pop eco` sin apagón de oro en min 32.

#### Nivel 4: Sincronización Fina, Árbol de Castillos y Tempo (`1450 – 1650 ELO TG`) `[Importancia: Crítica]`
- **Foco:** Hábitos *en el pase* (rebalanceo + salida al 70% cuando se lleva iniciativa), dominar el **Árbol de Decisión del minuto `19:30`** (`1 TC taller forward/Balística` vs `2 TCs presión` vs `3 TCs`), ganar colinas con castillos + *Imp* temprano (`29:30–31:00`), curar jinetes con 2 monjes en *Mid Castillos* y lanzar micro-tributos preguntando cuánto falta en minutos clave.
- **Graduación:** `<25s Idle TC` hasta Castillos, Castillos en `19:00–19:45` tras Feudal activa, lectura limpia del `2v2 + 1v1` y cero *Overstay*.

#### Nivel 5: Maestría de Alto Nivel (`1650 – 1800+ ELO TG`) `[Importancia: Alta]`
- **Foco:** Rastreo total de ejércitos rivales (*Outposts* + lectura de puntuaciones), apertura `1 arquería → herrería (+1) → 2.ª arquería`, rotaciones invisibles congelando un `2v2` para emboscar el `1v1`, arietes *forward* de ruptura y gestión implacable de `200 pop` (*deletear* aldeanos sobrantes con `55 carretas` + producción *forward* + húsares a la ruta rival).
- **Graduación:** Sostener `1800+ ELO` contra clanes coordinados con banco casi a cero antes de `200 pop`.

---

### 2.2 Cronograma Táctico Minuto a Minuto: Flanco vs *Pocket* en 3v3 `[Importancia: Crítica]`

| Reloj `F11` | **FLANCO (`Straight Archers`)** | **POCKET (`Scouts → Jinetes`)** | Coordinación de Equipo (`3v3`) |
| :--- | :--- | :--- | :--- |
| **`00:00 – 07:00` (*Alta*)** | 6 ovejas, 3–4 madera, caza, bayas; empuja 1–2 ciervos (si no hay pollos) y explora a su espejo en `04:45`. Clica `19–20p`. | 6 ovejas, 3 madera, caza; empuja 2–3 ciervos si hay, pero **sale al mapa en `05:15`**. Clica `18–19p`. | Cantar dónde tienen oro/madera *forward* los rivales y elegir qué banda será **Strong Side**. |
| **`07:00 – 09:30` (*Pase Feudal*)** | Cuartel al 60%; pasa a `9–10 madera` (2 madereros) y `3–4 oro`. Empieza cierre corto con casas. | Cuartel al 60%; deja `7–8 madera` y resto comida para **establo + hacha + collera**. | Confirmar si se presiona en `10:30` sobre el *Strong Side* y avisar al otro flanco de cerrar pronto. |
| **`09:30 – 14:30` (*Feudal*)** | `1 arquería + herrería (+1) → 2.ª arquería` (`7–8 en oro`). En *Weak Side*, arqueros tras muro + `Outposts`. | `3–5 Scouts`. Se pega a los arqueros de su *Strong Side* para negar muros y oro rival. | *Scouts* delante tapando *guerris*/*Scouts*; arqueros pegando detrás. |
| **`14:30 – 17:30` (*Click Castillos*)** | `12–14 granjas`, cierre corto completo, `14–20 arqueros vivos`, clic a Castillos (`16:30–17:30`). | Si no hay Feudal total, `15–17 granjas`, `7–8 a oro`, herrería + Pureza y clic a Castillos (`16:15–17:00`). | Evaluar si hay ventaja militar para caminar al 70% del pase o si toca esperar tras muros. Empezar *Team Wall*. |
| **`19:00 – 23:00` (*Early Castillos*)** | `Ballestero + el +2 + sierra` al segundo 0. Aplicar **Árbol de Decisión `19:30`** (ver 2.3.A). | `El +2 de defensa + sierra` y **2 establos constantes** (`12–14 en oro`). | *Strong Side*: taller *forward* y ruptura rápida. *Weak Side*: 2.ª pared + mangonel/torre antes que *TCs*. |
| **`23:00 – 29:00` (*Mid/Late Castillos*)** | Escala a `75–90 aldeanos` (3 *TCs*), **Dactilera**, piedra para castillo frontal (o defensivo en *Weak Side*) y mercado de esquina. | **Monasterio (2 monjes curan jinetes + reliquias)**, `85–100 aldeanos` (3–4 *TCs*), 3.er–4.º establo y mercado de esquina. | *Team Wall* 100% cerrado con pasillo trasero libre. Cortar *Overstay* y rotar o picar Imp. |
| **`29:00 – 35:00+` (*Imp y Post-Imp*)** | `Arbalesta + el +3 + Química + 2–3 lanzapiedras/BBC`, `8–10 arquerías` y `45–50 carretas`. | `Cavalier → paladín + el +4 de defensa + Alto Horno`, `10–14 establos` (mitad *forward*) y `45–55 carretas`. | Empujar colinas protegiendo *Trebs/BBC* o entrar por el corredor del flanco roto directo a sus carretas. |

---

### 2.3 Árbol de Decisiones en Castillos (`19:30`), Juego en Desventaja y Optimización del `2v2 + 1v1` `[Importancia: Crítica]`

#### A. El Dilema del Minuto `19:30`: ¿`1 TC Matar`, `2 TCs Presión` o `3 TCs Boom`?
Meter 3 *TCs* por costumbre automática en el minuto 20 arruina la mitad de las ventajas de Feudal (consume `550 de madera + 200 de piedra` y `18 granjas` solo para sostener aldeanos, dejándote sin madera para **universidad/Balística, taller *forward* o 3.er establo**). La decisión depende de **5 variables objetivas**:

```mermaid
flowchart TD
    A["Pisas Castillos (~19:00 - 20:00)"] --> B{"¿Qué situación tienes delante?"}
    B -->|"1. Subiste >45s antes O muro rival débil O sois 2v1"| C["RUTA A: 1 TC Matar (Tempo Máximo)<br/>Flanco: Taller Forward / Universidad + Balística<br/>Pocket: 3 Establos (o 2 + Monasterio/Asedio)"]
    B -->|"2. Igualdad 2v2 / Rival cerrado pero presionable"| D["RUTA B: 2 TCs Presión Sostenida (Estándar 1800)<br/>Flanco: 2 Arquerías + Balística → 2.º TC en oro<br/>Pocket: 2 Establos + 2.º TC → 3.er TC min 23"]
    B -->|"3. Rival tras Muro de Piedra / Mangonel + Monjes<br/>sin hueco ni en centro ni en flanco"| E["RUTA C: 3 TCs Boom + Mapa<br/>Ambos: 3 TCs + Reliquias + Team Wall<br/>Objetivo: Ganar el timing de Imperial (29:30)"]
```

| Variable que Manda | Cuándo elegir **`1 TC Tempo`** | Cuándo elegir **`2 TCs Híbrido`** *(La más estable)* | Cuándo elegir **`3 TCs Boom`** |
| :--- | :--- | :--- | :--- |
| **1. Ventaja de *Uptime*** | Subisteis `40–60s` antes que la pareja rival. | Subís a la par (`±20s`). | Subisteis igual y nadie puede romper a nadie. |
| **2. Calidad del Muro Rival** | Empalizada simple o un solo parche de casas sin mangonel detrás. | Doble capa de casas, pero oro/madera secundarios alcanzables por rango. | Muro de piedra (*Arena/cerrado*), castillo temprano o mangonel + monjes en colina estrecha. |
| **3. Número de Jugadores** | Estáis en **2v1 claro (*Strong Side*)**. | Estáis en **2v2 equilibrado** o **1v1 lateral**. | Solo si tu *Team Wall* ya es impenetrable *(¡en Weak Side 1v2 NUNCA metas 3 TCs antes de asegurar mangonel/castillo!)*. |
| **4. Masa Viva de Feudal** | Conservas `16–20 arqueros` listos para evolucionar a ballestero. | Conservas `10–14 arqueros` + `4 Scouts`. | Ambos bandos perdieron sus ejércitos en Feudal y el mapa está grande y cerrado. |
| **5. Escalado de Civs** | El rival os gana de largo en *Late Imp* (ej. jugáis contra Españoles/Jemeres/Cumanos: **hay que cobrar sangre ya**). | Cruce equilibrado de civilizaciones meta. | Vuestra composición de Imperial es superior y tenéis mejor comercio. |

---

#### B. Protocolo de Juego en Desventaja (Cómo Reaccionar cuando el Plan Sale Mal) `[Importancia: Crítica]`

Los cronogramas ideales asumen una Feudal limpia, pero en el 50% de las partidas reales alguien empieza por detrás. Así se frena la hemorragia en cada caso:

1. **Caso Clásico de Transición: *"Mi Pocket paró en 3–4 Scouts para pasar rápido a Castillos, pero el Pocket rival sigue spameando `8–12 Scouts` con Pureza y `+1` (*Full Feudal*)"***:
   - **¿Se aborta la salida al 70% del pase? SÍ, ROTUNDAMENTE.** Si el flanco sale al medio del mapa con 15 arqueros solos mientras su *Pocket* aún está subiendo con 3 *Scouts* débiles, los 10 *Scouts* con Pureza + arqueros rivales os envuelven y **perdéis todo el ejército 20 segundos antes de llegar a Castillos**.
   - **Reacción exacta del binomio:**
     1. **Cero pisar fuera del muro** durante esos 90 segundos de inferioridad; reforzar empalizadas con casas detrás.
     2. El flanco guarda sus 16 arqueros pegados a su TC/oro; en cuanto entra `ballestero + el +2` y asoman los **primeros 3–4 jinetes con `+2`** de vuestro *Pocket* (vosotros ya estáis en Castillos y el rival se gastó 800 de comida en *Scouts* feudales, así que va **2 minutos tarde**), salís juntos: **4 jinetes + 16 ballesteros masacran a 12 *Scouts* feudales en segundos** y le entráis hasta la cocina antes de que pise Castillos.
2. **Desventaja en *Alta / Pase a Feudal* (Robo de jabalí, aldeano muerto al jabalí o subida 45s tarde):**
   - Prohibido abrir agresivo ni mandar tus primeros 3 arqueros delante. Cierras en cortito con prioridad absoluta, metes `Telar`, plantas una torre si tu oro está vendido o juegas `arqueros + 4 guerris` pegado a tu herrería hasta igualar en Castillos.
3. **Desventaja en *Feudal* (Perdiste tu masa de arqueros o te acampan el oro):**
   - **Nunca mandes aldeanos en fila a morir al oro acampado** ni saques arqueros de 1 en 1 hacia el enemigo (pon el punto de reunión **dentro** del TC o arquería hasta juntar 10).
   - **Uso salvavidas del Mercado:** Si te tienen encerrado sin oro en `750 comida / 600 madera`, levanta **mercado**, vende madera/comida para comprar los `100–150 de oro` que te faltan, clica Castillos y recupera tu oro con `mangonel` o `torre de guardia` al subir.
4. **Desventaja en *Castillos* (El rival subió 1:30 min antes o perdiste toda tu bola de ballesteros en un mal choque):**
   - Acepta al instante que perdiste el centro del mapa. Cierra segunda muralla interna con edificios grandes, mete **taller (mangonel defensivo)** antes de reponer arquerías, pide a tu *Pocket* que no se estampe solo en `1v2` y busca llegar vivo a un **castillo defensivo** en piedra trasera.
5. **Desventaja en *Imperial* (Ellos llegan 1–2 min antes a Arbalesta + Lanzapiedras):**
   - No regales tu ejército de Castillos peleando contra unidades de Imperial (`ballesteros +2` contra `arbalestas +3` hacen 1 de daño por flecha). Cede las estructuras exteriores e incluso el primer castillo si no llegas a tiempo, levanta un **2.º castillo más atrás** protegiendo las granjas/comercio, y manda **8–10 jinetes del *Pocket* a raidear los lados del rival** para obligarles a dividir la atención hasta que entre tu propio Imperial.

---

#### C. El Escenario Reina del `3v3`: `2v2` en un Lado y `1v1` en el Otro — ¿Cómo se Optimiza? `[Importancia: Crítica]`

En **3v3**, más de la mitad de las partidas no son dos *2v1* cruzados: ambos *Pockets* acuden al mismo lado formando un **`2v2`**, mientras los otros dos flancos quedan aislados en la otra punta jugando un **`1v1`**. Los equipos de `<1500` juegan ambos lados por inercia; un equipo de `1800` lo explota con **3 reglas**:

1. **Diagnóstico inmediato en el lado `1v1`:**
   - **Si tu flanco gana el 1v1** (por habilidad o por cruce de civ, ej. Mayas vs Francos/Turcos): vuestro *Pocket* **se queda fijando al *Pocket* rival en el `2v2`** para garantizar que nadie moleste a vuestro flanco ganador. El flanco del `1v1` solo debe clavar **1 *Outpost* con Guardia Urbana hacia el centro** para ver con 25s de antelación si el *Pocket* enemigo intenta cruzar a emboscarle.
   - **Si tu flanco pierde el 1v1:** juega cerrado tras muros con mercado/mangonel a empatar tiempo y avisa al *Pocket* para preparar la jugada n.º 2.
2. **La Jugada Maestra de `1800 ELO` ("Congelar el `2v2` y Emboscar el `1v1`"):**
   - En Castillos, muchos `2v2` se atascan frente a muros, casas y 2 mangoneles donde **ningún *Pocket* está matando nada**.
   - En ese instante, tu *Pocket* le canta a su flanco del `2v2`: *"Azul, quédate tras muro con tu mangonel 60 segundos sin asomar"*. Y **cruza en línea recta por la niebla con 12–15 jinetes hacia el lado del `1v1`**.
   - Como el flanco enemigo del `1v1` creía estar jugando una isla tranquila, suele tener sus 20 ballesteros **en mitad del mapa lejos de sus muros**: lo pilláis en sándwich entre vuestro flanco y los 15 jinetes, **le borráis el ejército entero y 15 aldeanos en 30 segundos**, y cuando el *Pocket* rival reacciona ya habéis roto el mapa.
3. *Nota para `4v4`:* Exactamente el mismo principio aplica cuando una mitad del mapa está estancada en `2v2`: uno de los dos *Pockets* congela su lado tras muros y salta al centro del otro lado creando un **`3v2` repentino** que parte la línea rival.

---

### 2.4 Micro Combinada en Pantalla: Por qué `Stand Ground`, Cero *Overkill* y Cero Choques `[Importancia: Crítica]`

Uno de los saltos más decisivos de `1500` a `1800 ELO` es cómo conviven jinetes y arqueros en una misma batalla sin regalarse a mangoneles ni bloquearse entre sí:

#### A. ¿Por qué SIN `Stand Ground` tus arqueros se comen de lleno los Mangoneles?
En postura agresiva o defensiva por defecto, el motor del juego activa la **persecución automática (*auto-aggro*)**:
1. Basta con que un solo *Scout*, jinete o *guerri* rival entre un instante en el borde de visión y retroceda para que **tus 25 ballesteros rompan formación, se apelotonen en una bola minúscula y caminen solos hacia adelante** persiguiéndolo.
2. Justo detrás de ese *Scout* cebo asoma el mangonel enemigo: como tus ballesteros están caminando hacia adelante agrupados en una baldosa, **entran directos en la trayectoria del disparo** antes de que puedas reaccionar.
3. En cambio, en **`Stand Ground` *(posición firme)*** tus ballesteros quedan **clavados en el suelo**: jamás dan un paso en falso detrás de un cebo, mantienen su anchura y responden al milisegundo cuando pulsas `Split` o clic atrás.

#### B. ¿Cómo hacer *Focus* a unidades que van detrás (Piqueros / Alabarderos / Monjes) SIN hacer *Overkill* ni suicidarse?
Hacer clic derecho directo con **35 arbalestas** sobre 1 alabardero o monje que está en segunda fila tiene **dos castigos fatales**: (1) si 10 de tus arbalestas no llegan por rango, **caminarán hacia adelante aunque estén en `Stand Ground`** metiéndose en boca de los jinetes rivales, y (2) lanzar 35 flechas de 10 de ataque contra un piquero de 55 HP desperdicia **más de 20 flechas al aire (*overkill*)**. Se resuelve con **3 técnicas reales**:

1. **El Amague del *Pocket* ("Sacar los Alabarderos a Primera Fila"):**
   - En vez de que tus arbalestas caminen hacia adelante buscando a los alabarderos enemigos, **tu *Pocket* acerca sus jinetes al frente y tira 4 casillas hacia atrás o en diagonal**.
   - Como la infantería rival va en agresivo/patrulla, **los alabarderos enemigos corren solos hacia adelante adelantando a su propia caballería y asedio**, entrando de lleno como primera fila en el rango de tus arbalestas.
2. **Tecla `Stop` (`Parar`) en Rango en vez de Clic Derecho Individual:**
   - Una vez que esa cortina de piqueros/alabarderos está dentro de tu rango, **NO hagas clic derecho uno por uno con 35 arbalestas**: dales **`Stop` (o `Attack Move` en el sitio) manteniendo `Stand Ground`**. El motor reparte los disparos entre varios blancos cercanos del frente reduciendo drásticamente el *overkill* y sin dar ni medio paso adelante.
3. **Regla del Subgrupo de `18 Unidades` (Para snipear Monjes o Cañones atrás):**
   - A partir de **16–18 ballesteros/arbalestas** ya matas de una sola salva a un monje, piquero o jinete tocado. Cuando tengas `35–40 arbalestas` y necesites hacer *focus* manual a 2 monjes concretos, **arrastra media caja (~18 arbalestas)** para clicar al monje mientras las otras 20 siguen disparando en automático al frente con `Stop`.

#### C. Novedad 2025–2026: Escorpiones Pesados con Balística y *Rocket Carts*
Desde que **Balística** aplica a los escorpiones, bailar de lado con arbalestas ya no esquiva masas de 20 escorpiones (Jemeres, Celtas, Romanos, Chinos). **Prohibido pelearles con rango:** el flanco se repliega tras colina o bosque y espera a tener cañones (*BBC*), onagro o una envolvente abierta del *Pocket*.

---

### 2.5 Cuándo Romper las Reglas y Protocolo de *Refugee Reboom* `[Importancia: Media]`
1. **Pocket a Arqueros a Caballo (*CA*: Hunos, Tártaros, Magiares, Wei, Kitán, Mongoles, Japoneses) `[Baja-Situacional]`:**
   - *El peligro real del Doble Proyectil:* Como el flanco ya juega arqueros, si el *Pocket* también va a *CA*, **ambos hacéis daño perforante**: en un choque frontal estático o mapa cerrable, el rival saca **`guerris de élite + mangoneles/escorpiones + jinetes`** y os barre a los dos a la vez por falta de escudo cuerpo a cuerpo.
   - *¿Cuándo y cómo funciona entonces en `1700+`?* Solo en mapas **imposibles de cerrar** (*Land Madness, Atacama*) y cumpliendo dos condiciones: **(1) jamás pelear de frente contra *guerris*** (los *CA* corren a `1.54` y los *guerris* andan a `0.96`: esquivas a los *guerris* en 5s y entras a matar 15 aldeanos en el otro lado dejando a sus *guerris* caminando en tierra de nadie), y **(2) gastar toda la comida sobrante en un escudo delantero de `ligera / húsares`** (como los *CA* solo cuestan madera y oro, en Castillos tardío/Imp te sobra comida para spamear húsares que limpian *guerris* y mangoneles por ti). Si el mapa es estándar o tu flanco sufre en Feudal, **jinetes siempre es superior**.
2. **Cambio de Rol (Flanco a Caballería / *Pocket* a Rango):** Reservado a *Nomad*, post-*Douche* o 2v2 con civilizaciones híbridas cuando un jugador nace completamente abierto y el otro cerrado de fábrica.
3. **Protocolo de *Refugee Reboom* (Cómo remontar cuando cae un flanco) `[Importancia: Alta]`:**
   - Cuando una base de flanco es insalvable en min 23–26, **antes de que caiga el TC se evacúan los 20–35 aldeanos supervivientes al fondo seguro del *Pocket* o a la esquina del comercio**.
   - El *Pocket* tributa `275 de madera + 100 de piedra` si faltan, el flanco levanta **2 *TCs* en bosques/oros traseros aliados**, reboomea tranquilo hasta `85–90 aldeanos + carretas` y aporta `alabarderos + cañones/asedio` junto a los paladines del *Pocket*. El equipo rival suele relajarse o hacer *Overstay* en las ruinas vacías y acaba perdiendo en Imperial.

---

### 2.6 Catálogo de Sinergias de Civilizaciones y Drafts (Meta 2025–2026, Foco 3v3) `[Importancia: Alta]`

#### A. Tríos `3v3` y Parejas "Escuela" (Sólidos y sin mecánicas raras)
1. **Britanos (flanco) + Francos (*Pocket*) + Etíopes (flanco):**
   - *Britanos* da `+1/+2` rango gratis y **arquerías +10% rápidas para los dos flancos**; *Etíopes* regala `+100 comida/oro` por edad para un *Strong Side* explosivo; *Francos* aporta bayas rápidas, granjas mejoradas gratis, Pureza de serie y `+2` visión en jinetes.
2. **Mayas (flanco *Weak Side*) + Persas (*Pocket*) + Vietnamitas (flanco *Strong Side*):**
   - *Vietnamitas* revela los 3 *TCs* enemigos en el segundo 1; *Mayas* rebaja los muros al -50% para todo el equipo facilitando aguantar el *Weak Side*; *Persas* vuela en economía y da `+2` ataque a jinetes contra arqueros.

#### B. Composiciones *S-Tier Meta* `1800+ ELO` (2025–2026)
| Formato / Mapa | Draft Recomendado | Clave Competitiva |
| :--- | :--- | :--- |
| **3v3 Abierto (*Arabia*)** | **Britanos / Mayas (flanco 1) + Wei / Persas / Kitán (*Pocket*) + Portugueses / Shu / Tupíes (flanco 2)** | Con 1 solo *Pocket* cubriendo dos bandas, **Wei**, **Persas** o **Kitán** (pastos sin gasto de madera) dan el *Uptime* y movilidad más rápidos del juego, mientras **Mayas** o **Tupíes** (`+25` recursos iniciales) sostienen solos el lado débil. |
| **2v2 Abierto** | **Portugueses / Shu (flanco) + Francos / Wei (*Pocket*)** | Máximo tempo en Feudal y descuento de oro portugués (-20%) para ganar la carrera a Imperial + cañones (*BBC*). |
| **4v4 Abierto** | **Flancos:** *Etíopes + Britanos* <br> **Pockets:** *Francos/Georgianos + Indostaníes/Varegos* | Combinar 1 *Pocket* de paladín puro con 1 *Pocket* anticaballería (**Indostaníes** con Camello Imperial o **Varegos** con `+50% en Pureza y Caravana`) barre el choque de caballerías y dispara el comercio. |
| **Cerrados (*Arena / BF*)** | **Españoles + Bohemios + Jemeres** *(+ Celtas/Borgoñones en 4v4)* | **Españoles** (+25% oro de comercio global) + **Bohemios** (*Houfnice* + mercados rápidos) + **Jemeres** (escorpiones pesados con doble virote y **Balística**). |
| **Híbrido / Agua 2026** | **Vikingos + Wu + Daneses / Portugueses** | Dominio total del nuevo triángulo naval (*Hulk / Brulote / Galera*) y presión costera en Castillos con *Catapult Galleons*. |

#### C. "Roles y Civilizaciones Trampa" a Evitar en Aprendizaje
- ❌ **Godos en mapa abierto** (sin muros de piedra ni bono eco temprano; acribillados por ballesteros).
- ❌ **Cumanos haciendo `2 TCs en Feudal` sin pactarlo** (condena a su flanco a morir en *1v2* antes del minuto 18).
- ❌ **Turcos / Españoles / Sicilianos de flanco en Arabia** (sin acceso a ballesteros o con rango pobre, vendiendo la Feudal entera).
- ❌ **Chinos o Hunos en iniciación** (arranque complejo en Chinos; vicio de no poner casas nunca en Hunos).

---

## Parte 3: Guía de Desatasco en Team Games (Por Franjas de ELO y Roles)

> [!TIP]
> Casi todos los equipos diagnostican **el síntoma del minuto 28**, cuando la causa real ocurrió **entre el minuto 09:00 y el 20:00**. Esta tabla traduce las sensaciones de partida a su corrección real.

### 3.1 Matriz de Diagnóstico: Síntoma Percibido vs Causa Raíz vs Solución `[Importancia: Crítica]`

| Franja ELO | Rol | Síntoma Percibido | Causa Raíz Real (`CaptureAge`) | Solución Práctica |
| :--- | :--- | :--- | :--- | :--- |
| **`< 900`** | **Flanco** | *"Entran 15 caballos y me matan todo sin tiempo a nada"* | `2:30 min` de *Idle TC* en Alta → Feudal en `12:00`, sin Telar ni cierre corto, sacando lanceros sueltos. | Tic de `H+Q`, Telar antes de clicar Feudal y cierre en cortito con casas/empalizadas en min 11. |
| **`< 900`** | **Pocket** | *"Cuando salgo con 10 paladines en min 32 mi equipo ya murió"* | *Pocket* granjero en 3 *TCs* con `0 ejército` hasta min 28 vendiendo a sus dos flancos. | Prohibido *FC* en abierto: `20p Scouts` obligatorio y pisar base rival antes del `11:30`. |
| **`< 900`** | **Equipo** | *"Nos entran por todos lados y no sabemos quién va dónde"* | Sala sin *Team Positions* o sin fijar colores `1-3-5`. | Activar *Team Positions* siempre y cantar roles en pantalla de carga. |
| **`900 – 1150`** | **Flanco** | *"Tenía el doble de arqueros que yo y me pasó por encima"* | 2 arquerías con solo `4 en oro`, *housed* dos veces y pelea sin el `+1` de flecha o lejos de sus *Scouts*. | `7–8 en oro` fijos en Feudal, meter el `+1` antes de cruzar y no pisar campo abierto solo. |
| **`900 – 1150`** | **Pocket** | *"Mis jinetes mueren contra piqueros y monjes sin matar nada"* | Entra en Castillos sin el `+2` de defensa y sin esperar a sus ballesteros aliados. | Investigar el `+2` de defensa antes de pisar base rival y pelear junto al flanco. |
| **`900 – 1150`** | **Equipo** | *"Aguantamos hasta Imperial pero en Late Game nos arrollan"* | Paran *TCs* en `70 aldeanos`, flotean `3.500 de madera`, tienen 2 edificios militares y 0 carretas. | No parar *TCs* hasta `125–130 pop eco`, abrir mercados en min 28 y meter `10+` edificios militares. |
| **`1150 – 1400`** | **Flanco** | *"Siempre me cae el 2v1 y mi Pocket nunca llega"* | Pelea por delante de su muro en *Weak Side* y **regala sus 18 arqueros en 10 segundos**. | Conservar la masa de ballesteros tras el TC + segunda pared de casas + mangonel o torre de guardia. |
| **`1150 – 1400`** | **Pocket** | *"Corro de un flanco a otro y no hago daño en ninguno"* | **Efecto Limpiaparabrisas:** gira dos veces a mitad de mapa reaccionando tarde a gritos. | O rompes de verdad el *Strong Side* con taller *forward*, o congelas un lado y cruzas decidido; prohibido girar dos veces. |
| **`1150 – 1400`** | **Equipo** | *"Matamos a un flanco pero se alarga y nos remontan"* | *Overstay* de 6 minutos sobre ruinas mientras muere el otro lado y abren comercio en min 42. | Al dejar al flanco rival en 1 TC sin oro, el *Pocket* rota al centro/otro lado + mercados en min `28–30`. |
| **`1400 – 1600`** | **Flanco** | *"Subo bien a Castillos pero me frenan con 1 mangonel y pasan antes a Imp"* | Mete 3 *TCs* por inercia en el `19:30` perdiendo todo el tempo, o camina al 70% cuando iba en desventaja y pierde el ejército. | Aplicar el **Árbol de Decisión del `19:30`** (`1 TC taller forward/Balística` vs `2 TCs` vs `3 TCs`) y abortar salida si el rival hizo *Full Feudal*. |
| **`1400 – 1600`** | **Pocket** | *"Buenos Scouts y jinetes, pero me diluyo entre min 23 y 32"* | Granjas lentas en Feudal, no mete **monasterio (2 monjes)** para curar 12 jinetes tocados y se atasca en un `2v2` estéril. | Collera + granjas cada 60 de madera; curar jinetes en min 23; congelar el `2v2` para emboscar el `1v1`. |
| **`1400 – 1600`** | **Equipo** | *"Rompemos nuestro 2v1 igual de lento que cae nuestro Weak Side"* | El *Strong Side* no lleva aldeanos para taller *forward* (tarda 4 min en abrir casas) y el *Weak Side* no mina piedra para castillo. | `2 aldeanos forward` (mangonel/arietes) en el *Strong Side*; `6 en piedra` min 22 para castillo defensivo en el *Weak Side*. |
| **`1600 – 1800+`** | **Flanco** | *"Pierdo el pulso en Feudal y Early Imp por segundos"* | Retraso en el `+1` por abrir 2 arquerías pesadas; pierde la colina de Imperial por 25s y hace *overkill* contra alabarderos. | Apertura `1 arquería → +1 rápido → 2.ª arquería`; pedir `150 de oro` en min 27 para Imp temprano; usar `Stop` y subgrupos de 18. |
| **`1600 – 1800+`** | **Pocket** | *"Mis Cavaliers se funden en choques grandes sin rentar"* | Choca con sus propias arbalestas (*bodyblock*), entra en embudos contra alabarderos o no saca grupo de raideo lateral. | Maniobrar por carril exterior (en "L"), amagar para sacar alabarderos al rango aliado y mandar 8 húsares/*Cavaliers* al comercio rival. |
| **`1600 – 1800+`** | **Equipo** | *"Caemos por desgaste entre los minutos 35 y 45"* | Bache de oro en min 32, producir desde la base inicial y no *deletear* aldeanos sobrantes a `200 pop`. | Mercados en el pase a Imp, `12 edificios forward` sobre el flanco caído y entrar recto al pasillo trasero de carretas. |

---

## Parte 4: Protocolo Sistemático de Revisión de Partidas en `CaptureAge`

> [!WARNING]
> **Regla de Oro para el Ambiente del Clan:** Tras una derrota en caliente, una auditoría de 35 minutos señalando errores individuales quema al grupo. En sesión conjunta se aplica siempre el **Protocolo de 5 Minutos**, dejando la **Auditoría Profunda de 7 Saltos** para análisis en frío.

### 4.1 Protocolo Exprés de 5 Minutos en Grupo `[Importancia: Alta]`
Repetición a **`x4` / `x8`** sin niebla de guerra con **3 únicas paradas**:
1. **Minuto `11:00` (60s):** Revisar **Idle TC** (`<45s`) y si los *Scouts* y arqueros del *Strong Side* ya estaban juntos.
2. **El *First Domino Mistake* (2 min):** Parar a `x2` en la primera rotura grave de la partida (`min 17–23`) analizándola como **fallo de coordinación del sistema**, nunca buscando un culpable individual (*"Aquí Rojo y Amarillo doblaron a Azul: nos faltó el Outpost central y avisar que no llegábamos"*).
3. **"1 Medalla + 1 Misión" (90s):** Un acierto real de cada jugador hoy + un único foco concreto para la siguiente partida.

### 4.2 Auditoría Profunda por Saltos de Reloj (`1500 – 1800+ ELO`) `[Importancia: Crítica]`

1. **Salto 1 (`09:30` — Salida a Feudal):** `Idle TC < 10s`, madera exacta para edificios + mejoras económicas y *Scout* vivo leyendo base rival.
2. **Salto 2 (`13:00` — Sinergia Feudal):** Suma de valor militar del binomio frente al rival, cero peleas `1v2` regaladas y banco por debajo de `300` recursos.
3. **Salto 3 (`18:00` — Decisiones *En el Pase a Castillos*):**
   - *Si llevabais iniciativa:* ¿Salisteis juntos al 70% del pase con eco rebalanceada para mejoras instantáneas?
   - *Si el rival fue Full Feudal:* ¿Abortasteis a tiempo la salida resguardando los arqueros tras muros hasta tener ballesteros + primeros jinetes?
4. **Salto 4 (`20:30` — Ejecución de Castillos):** ¿Elegisteis bien entre `1 TC taller forward`, `2 TCs` o `3 TCs` según las 5 variables de la Sección 2.3.A? ¿Cobrasteis daño real si subisteis antes?
5. **Salto 5 (`25:00` — *Pocket Rotation*, Monjes y *Team Wall*):** ¿Cuánto tiempo estuvieron quietos los jinetes? ¿Levantó el *Pocket* su **monasterio con 2 monjes** para curar los 10–12 jinetes tocados y recoger reliquias? ¿Congeló el `2v2` si estaba atascado para cruzar al `1v1`?
6. **Salto 6 (`30:30` — Imperial, Colinas y Mercados):** ¿Quién ganó la colina clave con castillo + lanzapiedras? ¿Había ya mercados pegados a las esquinas antes de agotar el oro?
7. **Salto 7 (`37:00+` — *Post-Imp*):** Proporción `~125–130 eco / 70–75 militar`, banco sin acumular miles de recursos gracias a `10+ edificios forward` y cero estampadas en embudos.

---

## Parte 5: Sistema Práctico de Entrenamiento de Equipo (*Drills*)

Dedicar **15 minutos a un *Drill* en sala privada** antes de buscar *Ranked* automatiza mecánicas diez veces más rápido que jugar partidas sueltas de 50 minutos.

### Drill 1: *Co-op* Compartiendo Color ("Piloto y Copiloto") `[Importancia: Crítica en iniciación]`
- **Sala:** Dos compañeros eligen **el mismo número de color** (ej. ambos en `1 Azul`) contra IA *Extrema*.
- **Variante Macro:** Un jugador lleva solo economía/edificios y el otro solo *Scout*/ejército pidiendo qué recursos necesita 30s antes.
- **Variante Micro:** Un jugador sostiene la macro perfecta detrás y el compañero solo micrea arqueros o jinetes junto a otro aliado para soltar manos sin estrés.

### Drill 2: El Examen del Minuto `20:30` (*Sincronización Flanco + Pocket*) `[Importancia: Crítica]`
- **Sala:** *Arabia*, `2 Humanos` vs `2 IAs Extremas` (con `110%–120%` de Hándicap para la IA si se busca exigencia alta). Se reinicia en el `21:30`.
- **Aprobado si en `20:30` (`F11`) se cumplen los 4 puntos:** (1) Ambos en Castillos con `<30s` de desfase, (2) **`16 ballesteros +2` y `6 jinetes +2` en la misma pantalla** frente al oro rival, (3) `<30s Idle TC`, y (4) *Sync Call* cantada al 70% del pase.

### Drill 3: Supervivencia en *Weak Side* (`1 Humano vs 2 IAs Extremas`) `[Importancia: Alta]`
- **Sala:** *Arabia*, 1 jugador solo contra 2 IAs *Extremas* (Britanos + Francos).
- **Aprobado:** Llegar vivo al minuto **`26:00`** con `55+ aldeanos` y el TC inicial en pie aplicando cierre corto → doble pared de edificios → mangonel/torre de guardia → castillo defensivo, sin perder la bola de ballesteros.

### Drill 4: Contrarreloj de *Team Wall* + Pasillo de Comercio `[Importancia: Media]`
- **Sala:** *Arabia* 3v3 a velocidad **Rápida (`x2.0`)** contra IA moderada.
- **Aprobado:** En el minuto `19:00`, frente cerrado de borde a borde uniendo a los 3 aliados con **dobles puertas** y el **borde trasero de esquina a esquina 100% libre** de granjas, casas y campamentos.

### Drill 5: Laboratorio Visual de Micro sin Choques ("Geometría de Dos Carriles / en L") `[Importancia: Alta]`
- **¿Qué es exactamente "el choque" (*bodyblock*) que arruina peleas en TG?**
  - Ocurre cuando las arbalestas aliadas van caminando en bloque por el centro y los jinetes aliados intentan **atravesar por en medio de sus propias arbalestas** (para huir de alabarderos o alcanzar un onagro): ambos ejércitos se enganchan físicamente, los jinetes se quedan girando atascados sin moverse y los alabarderos u onagros rivales los masacran.
- **Cómo se configura el laboratorio (3 min en el Editor de Escenarios):**
  - Mapa llano. **Equipo 1 (2 jugadores):** Jugador A tiene `35 arbalestas + 3 cañones (BBC)`; Jugador B tiene `30 Cavaliers`. **Equipo 2 (IA):** `35 alabarderos + 35 arbalestas + 4 onagros`.
- **Cómo se ejecuta sin chocar jamás (Regla de los Dos Carriles o en "L"):**
  1. **Carril Central (Fijo):** Las 35 arbalestas se plantan en **`Stand Ground`** y no se mueven hacia los lados; los 3 cañones apuntan a los onagros desde atrás.
  2. **Carril Exterior (Móvil):** Los 30 *Cavaliers* **se abren siempre por fuera (formando una "L" a un costado de sus arbalestas, nunca cruzando por encima ni justo delante de ellas)**.
  3. Cuando los alabarderos enemigos corren hacia los *Cavaliers*, el *Pocket* tira de sus caballos hacia afuera/atrás por su propio carril lateral: los alabarderos quedan vendidos de costado recibiendo lluvia limpia de las 35 arbalestas, y en cuanto asoma un hueco los *Cavaliers* entran por fuera a rematar onagros y arbalestas rivales. Diez rondas de 90 segundos graban este movimiento para siempre.

### Drill 6: Ejercicio de la "Crisis del Minuto 28" (Comercio + Producción *Forward*) `[Importancia: Media]`
- **Sala:** Empezar en **Castillos con Recursos Altos** (o cargar una partida guardada en min `26:00`).
- **Aprobado en 8 minutos reales:** Subir a Imperial, plantar **12 edificios militares *forward***, pegar **3 mercados a la esquina** con Caravana y sostener **`50 carretas` + `190–200 pop`** sin acumular más de `1.000` en banco.

---

## Parte 6: Guía del Rol de Capitán / Shotcaller y Gestión de Brecha de ELO en el Clan

Cuando en un mismo grupo conviven jugadores veteranos (ej. `1500+ ELO`) con compañeros en aprendizaje (`850–1250 ELO`), el *matchmaking* empareja contra bloques homogéneos intermedios (`~1250–1380 ELO`). Para competir de tú a tú y que **todos disfruten y progresen a la vez**, el clan aplica estas reglas de estructura.

### 6.1 Reparto Óptimo de Posiciones con Brecha de Nivel `[Importancia: Crítica]`

| Formato | Asignación Recomendada en el Clan | Lógica Estratégica |
| :--- | :--- | :--- |
| **`3v3` (Formato Base)** | **Jugador de mayor ELO = Pocket Central OBLIGATORIO (`3 Verde`)** <br> **Compañeros = Ambos Flancos (`1 Azul` y `5 Cian`)** con civs sólidas (Britanos, Mayas, Etíopes). | Solo el *Pocket* central tiene movilidad para leer ambos lados del minimapa, abrir brecha rápida en el *Strong Side* y rotar a tiempo a sostener al otro flanco. Si el jugador más fuerte se esconde en una esquina en 3v3, ganará su lado pero los otros dos compañeros caerán en un `2v2` desigual. |
| **`2v2`** | **Jugador de mayor ELO = Caballería (`Scouts → jinetes`)** <br> **Compañero = Rango (`Straight Archers`)**. | El jugador con más lectura lleva la unidad móvil para controlar el mapa, limpiar mangoneles/*Scouts* y marcar cuándo avanzar con la bola de arqueros. |
| **`4v4`** | **Mayor ELO = Pocket junto al flanco más nuevo** <br> **2.º mayor ELO = El otro Pocket** <br> **Intermedio = El otro Flanco (civ búnker)**. | Un solo *Pocket* no abarca un mapa de 4v4; repartir un veterano en cada mitad equilibra ambos binomios. *(En partidas de entrenamiento conviene rotar roles ocasionalmente para que todos pulan ambos puestos).* |

---

### 6.2 Las 5 Leyes del *Shotcalling* Limpio (Cero *Backseating*) `[Importancia: Crítica]`

> [!NOTE]
> **¿Qué es el *Backseating* y por qué destruye equipos?** Literalmente *"conducir desde el asiento de atrás"*: ocurre cuando un jugador veterano intenta dirigir en vivo cada clic, aldeano y movimiento del ratón de su compañero durante una pelea. Lejos de ayudar, **satura la memoria de trabajo del compañero, lo bloquea mecánicamente y genera frustración**. El buen *Shotcaller* da **misiones tácticas simples ("qué y dónde")** y deja que cada jugador ejecute el "cómo".

1. **Prohibido auditar el pasado en mitad de la partida:** Frases como *"¿Por qué no cerraste ahí hace 3 minutos?"* restan concentración y no levantan ningún muro. En partida solo existe **el siguiente minuto**: *"Saca esos 12 aldeanos por la puerta hacia Verde y levanta un TC en la madera trasera"*.
2. **Cantar "QUÉ y DÓNDE", nunca microgestionar clics ("CÓMO"):**
   - ❌ *Backseating* bloqueante: *"¡Mueve los arqueros atrás, ahí no, haz split, mete casa, tienes el TC parado!"*
   - ✅ *Call* limpia de Capitán: *"Azul, pon tus ballesteros en Stand Ground detrás de mis jinetes y dispara solo a piqueros"*.
3. **Avisos Preventivos de Reloj (*Macro-Calls Globales* cada ~4 min):** El *Shotcaller* actúa como metrónomo tranquilo para todo el equipo:
   - Min `08:30`: *"Recordad Telar antes de salir y mirad dónde va vuestro cierre corto"*.
   - Min `16:30`: *"En el pase a Castillos revisad madera para la sierra y mejora de herrería; ¿a alguien le faltan 100 de oro?"*.
   - Min `27:00`: *"Id plantando mercados en la punta de Azul y en la de Cian para no llegar tarde al comercio"*.
4. **Desbloqueo en *Late Game* con Misiones Únicas:** Si en el minuto 35 a `200 pop` un compañero se satura, una sola tarea concreta le devuelve el impacto máximo: *"Cian, olvídate del centro: planta 10 establos detrás de nuestra esquina de las 12h (punta superior del minimapa) y cuela húsares sin parar al comercio de Rosa"*.
5. **Palabra `"Foco"` para Silencio de Radio:** En los 12 segundos críticos de un choque contra mangoneles o cañones, decir *"Foco"* despeja el canal de voz.

---

### 6.3 Cómo Equilibrar Partidas Internas (*In-Houses*) y Calcular el Hándicap Exacto `[Importancia: Alta]`

Para que las partidas internas del clan sean disputadas **sin que los veteranos jueguen a medio gas cogiendo malos hábitos** (y para que todos entrenen aperturas reales a máxima exigencia), se utilizan estos tres métodos:

#### A. Tabla Práctica para Calcular el Hándicap Nativo de DE
El selector de **Hándicap** en sala privada sube de `5%` en `5%` (`100%, 105%, 110%...`): acelera la recolección, construcción y vida de edificios base del jugador con menor ELO **sin alterar el ataque ni la armadura de las unidades**, de modo que los *counters* de combate siguen siendo 100% reales y el jugador veterano se ve obligado a jugar a ritmo de `1700–1800 ELO` (`0 Idle TC`, *timings* finos y buena micro) para imponerse.

- **Fórmula base orientativa:** Sumar **`+5%` de Hándicap por cada `~100 – 120 puntos de ELO` de diferencia** respecto al jugador de referencia de la sala (que juega siempre al `100%`):

| Diferencia de ELO respecto al Veterano (`100%`) | Hándicap Inicial Recomendado | Efecto Práctico en la Sala |
| :--- | :--- | :--- |
| **`0 – 100 ELO`** | **`100%`** (Sin hándicap) | Igualdad real; se equilibra solo repartiendo parejas. |
| **`150 – 250 ELO`** *(ej. `1300` vs `1550`)* | **`105% – 110%`** | Compensa pequeños *Idle TC* e iguala *Uptimes* de Feudal/Castillos. |
| **`300 – 450 ELO`** *(ej. `1150` vs `1550`)* | **`115% – 120%`** | El jugador intermedio planta masas militares y tiempos muy serios en Castillos. |
| **`500 – 650 ELO`** *(ej. `950` vs `1550`)* | **`125% – 130%`** | Compensa menor velocidad de granjeo y gestión en *Mid/Late Game*. |
| **`700+ ELO`** *(Iniciación `<850` vs `1550`)* | **`135% – 145%`** | Permite a un recién llegado sostener producción constante sin quedarse fuera de la partida en min 15. |

- **Regla de Auto-Ajuste del Clan (`±5%`):** No hace falta acertar al milímetro el primer día; si un jugador o pareja gana **2 internas seguidas con claridad**, en la siguiente partida baja un escalón (`-5%`) o el rival sube `+5%`. En dos sesiones cada miembro del clan tiene su número exacto calibrado.

#### B. Asimetría Numérica y Retos Silenciosos para los Veteranos
- **Formato `2v3` (Veterano + Iniciación vs 3 Intermedios):** Obliga al veterano a entrenar visión constante de minimapa, cero ejército parado y cierres rápidos antes de *Post-Imp*.
- **Retos Técnicos Personales (Sin Hándicap):** El jugador de mayor ELO juega al `100%` con civilizaciones genéricas (Sarracenos, Bizantinos, Magiares) imponiéndose condiciones técnicas internas (*`<15s Idle TC` al min 20* y *nunca flotear `>500` recursos antes de Imperial*).

---

### 6.4 Rutina Ideal de Sesión de Clan (`75 – 90 Minutos`) `[Importancia: Media]`

- **`00:00 – 05:00` (5 min) — Colores Fijos y Un Solo Foco Colectivo:** Asignar `1-3-5` (o `1-3-5-7`), elegir *Draft* y pactar **UN ÚNICO hábito obligatorio** para toda la sesión *(ej. "Hoy nadie se desconecta sin avisar 10s antes y abrimos mercados en el min 28")*.
- **`05:00 – 20:00` (15 min) — Calentamiento con 1 *Drill*:** Una ronda del **Drill 2 (Examen del `20:30`)** o del **Drill 5 (Dos Carriles 80v80)** para activar dedos y comunicación.
- **`20:00 – 75:00` (55 min) — 2 Partidas de *Ranked TG*:** Aplicando fórmula corta de 3 piezas y avisos de reloj del *Shotcaller*.
- **`75:00 – 85:00` (10 min) — Revisión Exprés de 5 Minutos en `CaptureAge`:** Solo de la partida más disputada (`11:00`, *First Domino Mistake* y *"1 Medalla + 1 Misión"*).
