# Proceso de Desarrollo e Implementación con Apoyo de IA y Vibecoding

**Proyecto:** *El «Impuesto Premier League»: por qué los clubes ingleses pagan un 30% de sobreprecio en el mercado de fichajes (2005–2026)*  
**Entrega:** Entrega 06 — Webstory Final  
**Integrantes:** Juan Tapia, Valeria Trujillo y Diego Valenzuela  

---

## 1. Especificación de la Webstory: Qué debe comunicar y cómo debe comportarse

### Objetivo Comunicativo
La webstory tiene como propósito demostrar empíricamente que el encarecimiento del mercado de fichajes de la Premier League entre 2005 y 2026 (**€19.841,9M** pagados frente a **€15.286,8M** de valor real estimado, es decir, **+€4.555,1M** de sobreprecio neto o **+29,8%**) no obedece a la inflación macroeconómica europea (**2,14% promedio anual** según el índice HICP del Banco Central Europeo), sino a una burbuja especulativa interna impulsada por la liquidez televisiva y el ingreso de capitales extranjeros, cuyas consecuencias generan una brecha desigual entre los gigantes del *Big Six* y los clubes de mitad de tabla.

### Especificación de Comportamiento e Interacción
1. **Flujo de lectura continuo (*Scrollytelling* vertical con hilo conductor):** El lector recorre la historia desde el planteamiento del hallazgo general (Hero Banner + Buscador interactivo de datos + Tarjetas de ejes temáticos + Bloque de 4 KPIs) hacia una metáfora visual lúdica (la balanza de los dos arcos de fútbol y el podio histórico) y luego profundiza en los tres capítulos periodísticos individuales unidos mediante **franjas de pausa editorial** (Sección 01: Sobreprecio por club y eficiencia de puntajes; Sección 02: Inflación HICP del BCE vs. Recargo Premier; Sección 03: Evolución desigual del patrimonio 2005–2025), cerrando con la tabla metodológica auditable de los 20 clubes y el cierre narrativo global.
2. **Visualizaciones atómicas e interactivas:** Se combinan visualizaciones generadas en **Python + Altair** con gráficos vectoriales dinámicos en SVG renderizados desde `docs/script.js`, respondiendo tanto a eventos de cursor (`mouseenter`, `mousemove`) en escritorio como a toques táctiles (`click`, `touchstart`) en teléfonos móviles.
3. **Separación estricta de capas:**
   - [`docs/index.html`](../docs/index.html): Estructura semántica (`<header>`, `<main>`, `<section>`, `<figure>`, `<table>`, `<footer>`), textos periodísticos completos de las tres crónicas, conectores narrativos y atributos de accesibilidad (`aria-label`, `aria-live`, `role`).
   - [`docs/style.css`](../docs/style.css): Sistema de diseño completo basado en tokens CSS (`:root`), estética de galería nocturna financiera (*Origin Financial* dark theme), tipografía de tres voces y grillas *responsive*.
   - [`docs/script.js`](../docs/script.js): Matrices de datos depurados de las 997 operaciones, serie HICP 2005–2026 y puntajes acumulados de liga, motor de consulta en lenguaje natural, animación de arcos de fútbol, renderizado vectorial SVG de los gráficos interactivos y tabla ordenable/filtrable.

---

## 2. Relación entre Hipótesis, Datos, Visualizaciones, Textos, Wireframe e Implementación Web

| Etapa del Proyecto | Decisión Editorial / Investigativa | Traducción en la Implementación Web (`docs/`) |
|:-------------------|:-----------------------------------|:----------------------------------------------|
| **Hipótesis y Datos (Entregas 01–02)** | Cruce de 997 traspasos de Transfermarkt (`Transfers_cleaned2.csv`) con el HICP del BCE (`INFLACION_LIMPIA.csv`), valoración de clubes (`Valor_Neto_Premier_League.csv`) y puntajes acumulados de la Premier League (2005–2025). | Las series consolidadas están integradas en estructuras JSON/arrays dentro de `docs/script.js` (`CLUB_DATA`, `YEAR_DATA`, `CLUB_SERIES`, `HICP`), alimentando todos los módulos de la página sin latencia externa. |
| **Visualizaciones Atómicas (Entrega 03 → 06)** | Gráficos desarrollados en Python (`pandas` + `altair`) para auditar y comunicar cada dimensión de la hipótesis, incluyendo el cruce entre gasto y puntos obtenidos en liga. | Integración de visualización generada con Python + Altair junto con módulos SVG interactivos (`#chart01Wrap`, `#chart02Wrap`, `#chart03Wrap`) con conmutadores de vista, filtros por club, *tooltips* flotantes e inspector de fichajes. |
| **Personas, User Journey y Wireframes (Entrega 04)** | Diseño pensado para **Matías «El Hincha»** (22 años, lectura móvil rápida, metáforas visuales e interacción táctil) y **Claudia «La Economista»** (35 años, rigor metodológico, contraste con el BCE y tabla completa). | Para **Matías** se implementaron la barra de navegación fija con progreso de lectura, el consultor rápido, la balanza animada de balones en dos arcos, el podio interactivo y los botones de compartir. Para **Claudia** se implementaron los conmutadores de tasas HICP vs. BCE, las notas metodológicas y la tabla completa buscable y ordenable. |
| **Sistema de Diseño y Consolidación (Entregas 05–06)** | Estética de galería financiera nocturna (*Origin Financial*): lienzo `#0f1011` (Obsidian), tarjetas cromáticas `#847dff` / `#dd90d8` / `#90b8f0`, señal de datos en `#00b3dd` (Cyan Signal) y bloques invertidos `#cacaca` (Silver). | Implementado íntegramente mediante variables CSS en `docs/style.css`, combinando titulares serif de peso ligero (`Cormorant Garamond` 300), cuerpo `Inter` (`#9f9fa0`) y etiquetas técnicas en mayúsculas (`Roboto Mono`). |

---

## 3. Registro de Encargos Realizados a Herramientas de IA y Vibecoding

Siguiendo los lineamientos del curso, las herramientas de IA (Google AI Studio Build y asistente de programación) se emplearon exclusivamente como soporte técnico de implementación front-end a partir de los textos, datos y bocetos producidos por el equipo, operando como una herramienta de forma y no de fondo.

1. **Encargo 01 — Del boceto a mano al prototipo interactivo (Tarea 03 / Build de Google AI Studio):**
   - *Insumo entregado por el equipo:* Fotografía del boceto dibujado a mano (ver `diseno-historia/recursos/wireframe.pdf`), resumen de las 997 operaciones de Transfermarkt, serie anual del HICP del BCE y estructura de 8 bloques del wireframe de Miro.
   - *Instrucción técnica:* Generar una estructura HTML/CSS/JS que implementara la metáfora dibujada en el boceto (dos arcos de fútbol donde cada balón representa un tramo de millones de euros en gastos vs. valor real, seguidos por el podio interactivo `1° CH`, `2° MU`, `3° MC` y los gráficos del equipo).
2. **Encargo 02 — Separación en tres capas (`index.html`, `style.css`, `script.js`) y arquitectura modular:**
   - *Instrucción técnica:* Refactorizar el código preliminar en tres archivos independientes dentro de `/docs` (`index.html`, `style.css`, `script.js`) e integrar tanto las visualizaciones en Python/Altair como el motor propio de gráficos vectoriales SVG en JavaScript puro (`renderChart01`, `renderChart02`, `renderChart03`).
3. **Encargo 03 — Aplicación del Sistema de Diseño *Origin Financial* e integración de crónicas completas:**
   - *Instrucción técnica:* Aplicar la paleta de tokens de superficie (`#0f1011` Obsidian, `#090a0b` Abyss, `#2e2e2e` Graphite, `#cacaca` Silver invertido), las tres tarjetas cromáticas de categoría (`#847dff`, `#dd90d8`, `#90b8f0` con `border-radius: 30px`), la señal de datos en `#00b3dd` (Cyan Signal), la jerarquía tipográfica de tres voces y las franjas de transición editorial entre capítulos.

---

## 4. Cambios Realizados por el Equipo sobre el Código Generado

El equipo auditó, corrigió y enriqueció el código sugerido en siete aspectos fundamentales:
1. **Restitución íntegra y edición periodística de las tres crónicas:** En el primer prototipo de vibecoding los textos de cada sección habían quedado reducidos a resúmenes breves. El equipo reincorporó y pulió los textos completos redactados por **Diego Valenzuela** (Sección 01), **Juan Tapia** (Sección 02: *"El doble discurso de la Premier"*) y **Valeria Trujillo** (Sección 03: *"Veinte años de crecimiento desigual en la Premier League"*).
2. **Creación del hilo conductor y transiciones editoriales:** Para evitar que los capítulos se leyeran como bloques desconectados, el equipo redactó e insertó conectores narrativos (franjas de pausa editorial) que enlazan el síntoma (sobreprecio), la coartada (inflación BCE) y la estructura (brecha patrimonial), rematando con una tesis global unificada.
3. **Incorporación del gráfico de Puntajes Acumulados Premier League (2005–2025) y ajuste del *Big Six*:** Se integró una nueva visualización para contrastar el sobreprecio pagado con los resultados deportivos reales en cancha, y se depuró la sección de casos récord para mostrar exactamente a los 6 clubes del *Big Six* mencionados en el relato (corrigiendo una lista preliminar de 7 equipos y eliminando instrucciones de clic inactivas).
4. **Corrección de la navegación y enlaces institucionales:** Se añadió el enlace directo a la sección de inflación (`#inflacion`) en la barra de navegación superior y en el menú móvil, y se verificó que el pie de página incluya los nombres de los integrantes, año, semestre, curso y enlace al repositorio oficial (`https://github.com/diegovalz/Proyecto_webstory`).
5. **Verificación matemática de cifras y unidades:** Se validó que los totales del bloque de KPIs (`€19.841,9M` pagados, `€15.286,8M` tasados, `€4.555,1M` de sobreprecio neto, `272,8%` recargo promedio del Manchester United y `2,14%` inflación promedio del BCE) coincidieran exactamente con los scripts de Python.
6. **Eliminación de scripts residuales:** Se eliminó la etiqueta `<script src="/_aistudio-iframe.js">` que generaba un error 404 en consola al desplegarse en GitHub Pages.
7. **Contraste cromático y legibilidad sin sombras:** Siguiendo las reglas del sistema de diseño, se eliminaron las sombras decorativas en las tarjetas, diferenciando niveles únicamente por escalones de color (`#0f1011` → `#2e2e2e` → `#cacaca`).

---

## 5. Decisiones Tomadas Directamente por los Integrantes (Sin IA)

Para asegurar la autoría intelectual y periodística del proyecto, las siguientes decisiones fueron tomadas íntegramente por el equipo:
- **Selección del tema, preguntas de investigación e hipótesis:** La definición del concepto de «Impuesto Premier League» y el contraste específico contra el índice HICP del Banco Central Europeo como grupo de control macroeconómico.
- **Recolección, limpieza y cruce estadístico de datos:** Todo el procesamiento en Python (`pandas`) de los 997 traspasos de Transfermarkt, las 258 mediciones mensuales del BCE, las valoraciones de Forbes/Deloitte y los registros históricos de puntajes de la Premier League.
- **Diseño de las visualizaciones y selección de métricas:** La elección de variables (sobreprecio neto vs. recargo porcentual promedio, doble eje Y para inflación vs. sobrecosto y trayectoria de valor neto 2005–2025) y la generación de las gráficas en Python + Altair.
- **Redacción de textos, titular, bajadas y arquitectura narrativa:** Todas las crónicas, análisis de casos (Chelsea, Manchester United, Manchester City, Southampton, Everton, Newcastle), transiciones y conclusiones fueron escritas y editadas manualmente por los integrantes.
- **Identidad visual y arquitectura UX:** La definición de los arquetipos (*Matías* y *Claudia*), el mapa de viaje, el boceto inicial en papel y la selección de la estética financiera oscura.

---

## 6. Problemas Encontrados y Soluciones Aplicadas

- **Problema 1 — Escala dispar entre el gasto de toda la liga y el de un club individual en la balanza de los arcos:** Cuando un balón equivalía a `€250M` (adecuado para los `€19.841,9M` de la liga, equivalente a 79 balones), al filtrar por un club como Newcastle (`€1.173,6M`) aparecían muy pocos balones en el arco.
  - *Solución:* Se programó una escala adaptativa en `renderGoals()` que ajusta automáticamente la equivalencia a `1 balón = €50M` para los clubes del *Big Six* y `1 balón = €10M` para Newcastle, actualizando en vivo la etiqueta `1 BALÓN = €...M`.
- **Problema 2 — Doble escala en el Gráfico 02 (Inflación HICP vs. Sobrecosto Premier):** La inflación europea oscila entre `-0,6%` y `8,4%`, mientras que el sobrecosto anual de la Premier League alcanza hasta `260%` en muestras pequeñas o `68,1%` en 2017. Graficarlos en un mismo eje Y aplanaba visualmente la curva del BCE.
  - *Solución:* Se implementó una visualización de doble eje Y (eje izquierdo en `#00b3dd` de `0%` a `10%` para el HICP con la línea punteada de la meta del `2,0%` del BCE, y eje derecho en `#847dff` para el sobrecosto porcentual de la Premier), además de añadir dos vistas complementarias (`Pagado vs. Tasación (€M)` y `Zoom BCE 2006–2017`).
- **Problema 3 — Sobrecarga visual al mostrar las 20 líneas simultáneamente en el Gráfico 03:** Mostrar las 20 trayectorias de clubes al mismo tiempo dificultaba distinguir las pendientes en pantallas pequeñas.
  - *Solución:* Se configuró por defecto el filtro preestablecido `Top 6 mayor sobreprecio` y se agregaron botones de grupos (`Los 20 clubes`, `Clubes de media tabla`) junto con píldoras individuales para activar o aislar cualquier club a elección del lector.

---

## 7. Pruebas Finales Realizadas (Contenido, Cifras, Interacción y Responsive)

1. **Verificación de despliegue en GitHub Pages (`main → /docs`):** Comprobación de carga limpia sin errores 404 de hojas de estilo (`style.css`), scripts (`script.js`), visualizaciones ni fuentes tipográficas (`Cormorant Garamond`, `Inter`, `Roboto Mono`).
2. **Auditoría final de cifras y fuentes:** Revisión cruzada entre los párrafos de las tres crónicas, los *tooltips* de los gráficos y los archivos CSV almacenados en `Entrega_06/visualizaciones/base_datos/`.
3. **Pruebas de diseño *responsive* en tres puntos de quiebre:**
   - *Móvil (`375px` — iPhone SE / 14):* El menú superior colapsa en el botón hamburguesa (`#menuToggle`), las tarjetas cromáticas y los dos arcos de fútbol se apilan en 1 columna vertical, los gráficos escalan proporcionalmente y la tabla de 20 clubes habilita desplazamiento horizontal fluido (`overflow-x: auto`).
   - *Tablet (`768px` — iPad):* La tira de KPIs dentro de la tarjeta invertida `#cacaca` se organiza en 4 columnas y los dos arcos se sitúan frente a frente.
   - *Escritorio (`1200px+`):* La grilla de 3 tarjetas cromáticas (`#847dff`, `#dd90d8`, `#90b8f0`), las franjas de transición editorial y el layout de doble columna entre la balanza de arcos y el podio interactivo despliegan toda la jerarquía editorial.
4. **Pruebas de accesibilidad e interacción:** Revisión de navegación por teclado (`:focus-visible`), atributos `aria-live="polite"` en paneles dinámicos y contraste AAA (21:1) en los botones de acción principales (`#ffffff` sobre `#000000`).
