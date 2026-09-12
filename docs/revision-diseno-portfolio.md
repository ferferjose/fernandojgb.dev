# Revisión del portfolio y propuestas de diseño

**Objetivo del encargo:** auditar el portfolio personal y proponer direcciones de diseño modernas que reposicionen a Fernando como **desarrollador backend** y, de cara al futuro, como perfil de **inteligencia artificial y Big Data**. Es una auditoría y propuesta: **no se modifica la web** en esta entrega.

---

## 0. Alcance y honestidad de la revisión

- **Qué se revisó:** el código fuente real del repositorio en esta rama (`index.html`, `assets/css/common.css`, `assets/css/index.css`, `assets/js/*.js`, `assets/img/`). Todo lo que aparece marcado como *verificado* sale de leer esos archivos.
- **Qué NO se pudo hacer:** abrir la web en un navegador (escritorio y móvil) en este entorno. Por tanto, **no hay verificación visual directa**: los juicios sobre render, contraste percibido, fluidez de animaciones y comportamiento real en móvil son **inferencias a partir del CSS/HTML**, no observaciones. Donde la distinción importa, se indica con *(inferido del código)*.
- **`AGENTS.md` no existe** en el repositorio, pese a que el encargo pedía consultarlo. Tampoco había carpeta `docs/` (se crea con este informe). Se documenta como hallazgo, no se inventa su contenido.
- **Regla mantenida en todo el informe:** no se atribuye a Fernando experiencia, tecnologías dominadas, métricas, clientes ni proyectos de IA que el repositorio no evidencie. La única señal de IA/Big Data en el código es un máster **en curso** (ver §1.1); se trata siempre como *formación*, no como dominio.

---

## 1. Diagnóstico

### 1.1 Jerarquía y mensaje (el problema central)

- El hero se presenta como **"Desarrollador Full Stack | Especialista en backend"** (`index.html:92`). **No menciona IA ni Big Data** por ningún lado del contenido principal, que es justo el posicionamiento que se pide reforzar.
- La **única** evidencia de IA/Big Data en toda la página es una entrada de la línea de tiempo: *"Master de especialización de Inteligencia artificial y Big Data"*, IES Augustóbirga, **"Octubre 2025 – Actualmente"** (`index.html:340-349`). Es decir, **formación en curso**, no experiencia aplicada. El texto cita Python, TensorFlow, Spark y nube (`index.html:347`) como contenido del máster, no como stack usado en proyectos.
- Consecuencia: hay un **hueco de coherencia** entre el objetivo (posicionarse en backend/IA/datos) y lo que la página demuestra (trabajo web full-stack con Laravel). El "Sobre mí" refuerza backend y bases de datos (`index.html:98`), pero los tres proyectos visibles son web (§1.8). Ningún bloque muestra arquitectura de sistemas, APIs, pipelines de datos ni sistemas de IA.

### 1.2 Composición y uso del espacio

- `.mainContainer { width: 50%; margin: 0 auto; }` (`common.css:457-460`): en escritorio el contenido ocupa **la mitad del ancho** de la ventana, centrado. *(Inferido del código)* esto desaprovecha espacio horizontal y fuerza una sola columna estrecha en pantallas grandes, obligando a scroll vertical largo.
- Layout de una sola columna de arriba a abajo (hero → sobre mí → tecnologías → proyectos → experiencia), sin zonas de respiro ni cambios de ritmo compositivo. Toda la página tiene el mismo "peso" visual.
- El hero (`#mainInfo`, `index.css:1-18`) es una columna centrada con foto circular de 150×170 px; es convencional y no comunica el perfil técnico más allá del subtítulo.

### 1.3 Color

- Paleta dominada por **morado** `#4A148C` como `--primary-color` (`common.css:15`), con **`radial-gradient`** de fondo (`common.css:8-13`) y **glassmorphism** omnipresente (`--surface-glass-bg`, `backdrop-filter: blur()` en botones, nav, dots de timeline: `common.css:18-20`, `index.css:23-28,111-116,578-592`).
- Los **tres temas** (oscuro, claro, rojo-negro: `common.css:3-122`) repiten exactamente el mismo patrón: gradiente radial + superficie glass + sombra difusa. Cambian los hex, no el lenguaje visual.
- Esto cae de lleno en el cliché que el encargo pide **evitar**: "gradientes morados, brillos y tarjetas repetidas". El morado + glass es hoy una estética de plantilla; no diferencia ni comunica "ingeniería".
- Detalle de accesibilidad *(inferido)*: texto sobre superficies glass semitransparentes encima de un gradiente puede no garantizar contraste AA de forma consistente; habría que medirlo con la web abierta.

### 1.4 Tipografía

- Una sola familia: **Poppins**, importada con **los 18 pesos/itálicas** (`common.css:1`). Varios bloques usan pesos *thin/italic* (`--font-thin: 100`, `common.css:5`; `h2` en `index.css:76-77`; subtítulos de sección en `index.css:144-146`).
- **No hay fuente monoespaciada.** Para un perfil de backend/datos, una mono (para endpoints, nombres de servicio, fragmentos de esquema, métricas) es el recurso tipográfico que más "lenguaje técnico" aporta y aquí está ausente.
- Importar los 18 pesos de Poppins penaliza la carga sin que la página use esa variedad de forma intencional.

### 1.5 Interacción y movimiento

- Animación **`shine` infinita** en el badge "Disponible para trabajar" (`index.css:39-56,63-70`): un brillo que recorre el botón cada 2.5 s **en bucle permanente**. Llama la atención pero distrae y, sin control de movimiento, molesta.
- Uso extendido de `transition: all` (`index.css:121,176`), que anima todas las propiedades en lugar de las necesarias.
- **No existe `@media (prefers-reduced-motion: reduce)`** en ningún archivo propio (verificado con grep sobre `index.html`, `common.css`, `index.css`, los JS). Es un fallo de accesibilidad: usuarios con sensibilidad al movimiento no tienen escape al bucle de `shine` ni a las transiciones.

### 1.6 Accesibilidad

- Los elementos de stack son `<button>` **sin acción asociada** (`index.html:134-228`): son etiquetas decorativas, pero se anuncian a lectores de pantalla como botones interactivos y son focalizables. Deberían no ser interactivos (p. ej. `<span>`/`<li>` o `role` adecuado).
- En THB los "tech" son `<a href="#" aria-disabled="true" tabindex="-1">` (`index.html:272-280`): `aria-disabled` no desactiva la navegación del enlace; el patrón es inconsistente con los `<button>` usados en los otros dos proyectos.
- `lang="es"` está bien puesto (`index.html:2`). Se respeta bastante el uso de `aria-*` en el dropdown de tema (`index.html:21-27`), que es lo mejor resuelto de la página en accesibilidad.
- Contraste real: **pendiente de verificar en navegador** (§0).

### 1.7 Responsive

- Breakpoints **dispersos y sin sistema**: 576 (`common.css:378`), 762 (`common.css:466`, `index.css:157`), 768 (`index.css:564`), 992 (`common.css:461`, `index.css:80`), 1280 (`index.css:422`). Conviven 762 y 768 para cosas distintas, lo que delata crecimiento por parches.
- El `mainContainer` pasa de 50% → 75% (≤992) → 95% (≤762) (`common.css:457-470`): en el tramo intermedio el contenido sigue estrecho.
- Hay un fix reciente del overflow del nav en móvil (commit `d212959`, con `overflow-x: auto` en `.navLinks`, `common.css:386-404`) — señal de que el responsive se ha ido ajustando reactivamente.

### 1.8 Presentación del trabajo técnico

- **Tecnologías como botones repetidos** sin jerarquía real (`index.html:131-229`): agrupadas por Frontend/Backend/Otras/Aprendiendo/Metodologías, pero todas con el mismo peso visual y sin indicar nivel ni contexto de uso.
- **Incoherencia stack vs. objetivo:** Python aparece solo en "Aprendiendo actualmente" (`index.html:207-213`) y **TensorFlow/Spark no aparecen** en el stack aunque se citan en el máster (`index.html:347`). Es correcto no inflarlos —son formación—, pero deja el objetivo IA/datos sin soporte visual.
- **Los tres proyectos son web/Laravel** y ninguno muestra arquitectura, API, datos ni IA:
  - **FC Klassic Cars** (`index.html:234-265`): web freelance, Bootstrap/JS/Laravel, con preview público.
  - **THB Hotels · Plataforma interna** (`index.html:266-300`): mantenimiento de plataforma Laravel; sin preview ni código (privado).
  - **Rivo** (`index.html:301-332`): TFG de gestión financiera, Laravel, con repo público.
  - Ninguno incluye **métricas** (usuarios, rendimiento, volumen de datos, latencias), ni diagrama, ni rol técnico detallado más allá del párrafo narrativo.
- **Quick-wins detectados en el código (bajo esfuerzo):**
  - Typo **"Pyton"** → "Python" (`index.html:211`).
  - Clase CSS equivocada: el botón de **C#** usa `class="tech-button tailwind"` (`index.html:165`), por lo que hereda el color de Tailwind (`#38BDF8`, `index.css:298-304`).
  - **Falta `<meta name="description">` y Open Graph** (`index.html:3-11`): mala previsualización al compartir el enlace y SEO pobre.
  - `background-position: 20;` sin unidad en `.myImage` (`index.css:13`) — valor inválido.
  - El enlace freelance apunta a `href="fcklassic.com"` sin protocolo (`index.html:397`), que el navegador interpreta como ruta relativa, no como URL externa.

### 1.9 Rendimiento

- **Font Awesome completo por CDN** (`index.html:6`) + **Poppins con 18 pesos** (`common.css:1`): dos descargas grandes para el puñado de iconos y pesos que se usan.
- Imágenes mezcladas (`.png`, `.jpg`, una `.webp`): falta uniformar a formatos modernos y `loading="lazy"` solo está en algunas (`index.html:273-279`).

---

## 2. Tres direcciones visuales

Cada dirección evita deliberadamente el morado + glow + tarjetas repetidas y propone un lenguaje distinto para mostrar **arquitecturas, APIs, pipelines y sistemas de IA**. Las paletas cumplen, como objetivo de diseño, contraste AA sobre fondo (a validar en implementación); todas incorporan `prefers-reduced-motion`.

### Dirección A — "Blueprint / Sistema"

- **Concepto:** el portfolio como **diagrama de arquitectura vivo**. Fernando no "tiene tecnologías", diseña sistemas; la página lo demuestra dibujándolos.
- **Paleta (modo oscuro base):**
  - Fondo `#0E1116` (tinta azulada), superficie `#161B22`.
  - Texto `#E6EDF3`, texto atenuado `#8B949E`.
  - Acento primario **`#3FB950`** (verde "señal/OK", lenguaje de consola/healthcheck) y acento frío **`#58A6FF`** para enlaces de flujo.
  - Líneas de diagrama `#30363D`.
- **Tipografía:** titulares en **Space Grotesk** (geométrica, técnica pero cálida); cuerpo en **Inter**; **JetBrains Mono** para endpoints, nombres de servicio y etiquetas de nodo.
- **Portada:** en lugar de foto grande, un **diagrama esquemático** (cliente → API → servicio → base de datos → cache) dibujado en SVG, con el titular a la izquierda. Foto pequeña y secundaria.
- **Proyectos como "fichas de sistema":** cada proyecto es una tarjeta-esquema con *stack*, *rol de Fernando*, *decisiones técnicas* y un mini-diagrama del flujo, no un párrafo narrativo.
- **Interacción distintiva:** al pasar el cursor (o al enfocar con teclado) sobre un nodo del diagrama, se **resalta el flujo de datos** que lo atraviesa (las aristas conectadas se iluminan en secuencia). Con `prefers-reduced-motion`, el resaltado es instantáneo sin animación de recorrido.

### Dirección B — "Data / Observabilidad"

- **Concepto:** estética de **panel de observabilidad / terminal**. Comunica afinidad con datos y sistemas en producción.
- **Paleta (oscuro):**
  - Fondo `#0B0F14`, panel `#11161D`.
  - Texto `#D7E0EA`, atenuado `#6E7B8A`.
  - Acentos de serie: **ámbar `#F2A900`**, **cian `#22D3EE`**, **magenta sobrio `#C026D3`** (usados como colores de serie de datos, no de marca).
  - Verde estado `#34D399`, rojo alerta `#F87171`.
- **Tipografía:** **IBM Plex Sans** para texto, **IBM Plex Mono** para métricas y ejes. La mono domina más que en A.
- **Portada:** un **panel tipo dashboard** con la propuesta de valor y tarjetas de estado. **Importante:** nada de números inventados — los "widgets" muestran datos honestos (años de experiencia, nº de proyectos, tecnologías) o quedan como marcadores de "dato a aportar".
- **Proyectos como grafo de pipeline:** presentar el trabajo de datos/backend como una cadena **ingesta → proceso → modelo/lógica → salida**, con cada etapa etiquetada.
- **Interacción distintiva:** una **línea de tiempo de un request o de un pipeline** que el usuario puede recorrer etapa a etapa (scrub) para entender el flujo. Con movimiento reducido, se muestra estática con las etapas ya expandidas.

### Dirección C — "Editorial técnico"

- **Concepto:** **contenido y legibilidad** por encima de efectos. Posiciona a Fernando como alguien que piensa y explica sistemas, no solo que los programa. Es la más sobria y la más fácil de mantener honesta.
- **Paleta (clara base, con modo oscuro):**
  - Fondo `#FBFAF7` (hueso), texto `#1A1A1A`.
  - Acento único **`#B3471F`** (terracota técnica) para enlaces y destacados.
  - Gris estructural `#D8D4CC`. Modo oscuro: fondo `#17150F`, texto `#EDEAE2`.
- **Tipografía:** titulares en **serif** con carácter (p. ej. **Fraunces** o **Newsreader**), cuerpo en **Inter**, **mono** discreta para términos técnicos. El contraste serif/mono da el tono "editorial + ingeniería".
- **Portada:** **propuesta de valor textual fuerte** (un párrafo de posicionamiento claro), mucho blanco, sin diagrama ni dashboard; la jerarquía la marca la tipografía.
- **Proyectos como casos de estudio:** estructura **problema → arquitectura → resultado**, cada uno como una pieza leíble.
- **Interacción distintiva:** **scroll reveal** sobrio (aparición suave de secciones al entrar en viewport) que respeta `prefers-reduced-motion` desactivándose por completo. Sin brillos ni bucles.

---

## 3. Dirección recomendada

**Recomendada: A — "Blueprint / Sistema"**, con préstamos de C (estructura problema→arquitectura→resultado en los proyectos).

**Motivos:**
- Resuelve el problema central del §1.1: comunica *backend e ingeniería de sistemas* **visualmente**, mostrando arquitecturas y flujos, sin necesidad de inventar experiencia en IA. El diagrama dice "yo diseño sistemas" mejor que cualquier lista de botones.
- Se diferencia con claridad del cliché morado/glass y es original sin caer en efectos gratuitos.
- Da un lugar natural para crecer hacia IA/Big Data cuando Fernando tenga proyecto real: un pipeline de datos o un sistema de IA encajan como un diagrama más, sin rediseñar nada.

**Tradeoffs:**
- **Más trabajo de ilustración/SVG:** los diagramas hay que diseñarlos y mantenerlos; no salen de una plantilla de tarjetas. Es el coste principal.
- **Riesgo de vacío:** un diagrama es tan bueno como el sistema que representa. Si los proyectos actuales no tienen arquitectura interesante que dibujar, el formato queda forzado. Mitigación: empezar con el proyecto que más dé de sí (THB o Rivo) y dejar el resto como fichas más simples.
- La dirección **B** es la apuesta más fuerte *si y cuando* Fernando tenga trabajo real de datos/IA; hoy sería prometer más de lo que el contenido sostiene. **C** es el plan B más seguro y barato de mantener si el tiempo es el limitante.

---

## 4. Esquema de página y copy (orientado a backend / IA / Big Data)

> El copy reconoce la IA/Big Data como **formación en curso** y el foco actual en **backend**. No afirma dominio de lo que aún se está aprendiendo.

**Estructura propuesta:**

1. **Hero** — titular + propuesta de valor + diagrama de arquitectura.
   - Titular: *"Fernando González · Desarrollador backend"*
   - Subtítulo honesto: *"Construyo sistemas backend estables y escalables con PHP/Laravel y bases de datos. Actualmente me especializo en Inteligencia Artificial y Big Data."*
   - CTA: *"Ver sistemas"* · *"Descargar CV"*
2. **Sistemas / Arquitectura** (sustituye a "Proyectos") — fichas de sistema con diagrama, rol y decisiones.
   - Microcopy de ficha: *"Rol: desarrollo backend y refactor · Stack: Laravel, PHP, MySQL · Reto: [problema] · Decisión: [qué y por qué]"*
3. **Datos & IA (formación)** — sección explícita que encuadra el máster como trayectoria, sin simular experiencia.
   - Copy: *"En formación: modelos de IA, aprendizaje automático y procesamiento de grandes volúmenes de datos (Python, TensorFlow, Spark). Objetivo: aplicar IA en sistemas empresariales y financieros."*
4. **Stack técnico** — agrupado por dominio y por nivel honesto (sólido / en uso / aprendiendo), no botones planos.
5. **Sobre mí** — versión condensada del actual (`index.html:98-105`).
6. **Experiencia** — timeline (ya existe, `index.html:336-400`), mejorable con resultados concretos.
7. **Contacto** — email, LinkedIn, GitHub, CV (ya existen, `index.html:108-125`).

**Cómo mostrar lo técnico de forma comprensible:**
- **Arquitecturas/APIs:** diagramas SVG de nodos y flechas (cliente→API→servicio→DB), con etiquetas en mono. Endpoints de ejemplo como `GET /api/reservas` presentados como código, no prosa.
- **Pipelines de datos:** cadena de etapas ingesta→proceso→salida, cada una con una línea de qué hace.
- **Sistemas de IA:** diagrama entrada→modelo→predicción→uso, marcado claramente como formación/experimento hasta que haya proyecto real.

---

## 5. Mejoras priorizadas y contenido que falta

### Priorización (impacto × esfuerzo)

| # | Mejora | Impacto | Esfuerzo | Cuándo |
|---|--------|---------|----------|--------|
| 1 | Corregir typo "Pyton" (`index.html:211`) y clase `tailwind` en C# (`index.html:165`) | Medio | Mínimo | Ya |
| 2 | Añadir `<meta name="description">` + Open Graph (`index.html:3-11`) | Medio | Mínimo | Ya |
| 3 | Añadir `@media (prefers-reduced-motion: reduce)` que frene `shine` y transiciones | Medio (a11y) | Bajo | Ya |
| 4 | Ampliar `mainContainer` en escritorio (≠ 50%) y unificar breakpoints (`common.css:457-470`) | Alto | Bajo | Corto plazo |
| 5 | Reescribir hero para incluir posicionamiento IA/datos honesto (`index.html:91-92`) | **Alto** | Bajo | Corto plazo |
| 6 | Stack `<button>` → elementos no interactivos; coherencia en THB (`index.html:134-228,272-280`) | Medio (a11y) | Bajo | Corto plazo |
| 7 | Añadir métricas reales y rol técnico a cada proyecto (`index.html:234-332`) | **Alto** | Medio (necesita datos) | Medio plazo |
| 8 | Reducir peso: iconos en vez de Font Awesome completo; subset de Poppins + mono | Medio | Medio | Medio plazo |
| 9 | Rediseño según dirección A (diagramas de sistema) | **Alto** | Alto | Proyecto aparte |

### Contenido real que Fernando necesita aportar (evidencias que faltan)

- **Al menos un caso de backend con profundidad:** arquitectura, decisiones, rol concreto y, si existen, métricas reales (peticiones, volumen de datos, mejora de rendimiento medida). Hoy **no hay ninguna métrica** en la página.
- **Diagramas de arquitectura** de sus proyectos (dibujados por él; no inventar la arquitectura).
- **Aclarar el estado de IA/Big Data:** qué ha hecho ya en el máster vs. qué está aprendiendo. Sin un proyecto real de datos/IA, esa parte debe quedar como formación.
- **Repos públicos o capturas** que respalden los proyectos privados (THB) dentro de lo que el acuerdo de confidencialidad permita.
- **Confirmar la lista real de tecnologías** con nivel honesto (evitar listar lo que no se domina).

**No inventar:** clientes, métricas, proyectos de IA ni tecnologías dominadas. Cuando falte el dato, la salida honesta es dejar el hueco marcado como "pendiente de aportar", no rellenarlo.

---

## 6. Restricciones mantenidas en todas las propuestas

- **Accesibilidad:** contraste AA como objetivo, foco visible, elementos no interactivos que no se anuncien como botones, `prefers-reduced-motion` respetado.
- **Rendimiento:** sin dependencias nuevas; reducir el peso actual (iconos y fuentes), no aumentarlo.
- **Movimiento reducido:** toda animación (incluida la distintiva de cada dirección) tiene su versión estática.
- **Sin dependencias nuevas** y **sin tocar la web** en esta entrega: es auditoría y propuesta.
