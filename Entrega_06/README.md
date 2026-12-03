# Entrega 06: Webstory 

**Titular del Reportaje:** *El «Impuesto Premier League»: por qué los clubes ingleses pagan un 30% de sobreprecio en el mercado de fichajes (2005–2026)*  
**Integrantes:** Juan Tapia, Valeria Trujillo y Diego Valenzuela  
**Curso:** Narración Gráfica — Pontificia Universidad Católica de Chile (Segundo Semestre, 2026)  

---

## Enlaces del Proyecto
- **Webstory Publicada (GitHub Pages):** https://diegovalz.github.io/Proyecto_webstory/docs/  
- **Repositorio Principal:** https://github.com/diegovalz/Proyecto_webstory  
- **Código Fuente de la Webstory (`docs/`):** [`docs/index.html`](../docs/index.html) · [`docs/style.css`](../docs/style.css) · [`docs/script.js`](../docs/script.js)

---

## 1. Resumen del Reportaje: ¿De qué se trata la historia?
En las últimas dos décadas, la inyección masiva de capital extranjero, el ingreso de fondos soberanos y los multimillonarios contratos de derechos televisivos otorgaron a la **Premier League** inglesa una liquidez financiera sin precedentes en el deporte mundial. Sin embargo, este superávit produjo una distorsión estructural en el mercado europeo: cada vez que un club británico negocia por un futbolista, el precio exigido se multiplica sistemáticamente por encima de su tasación real de mercado, tomando como referencia los registros de **Transfermarkt**.

Para evitar tres capítulos aislados, la *webstory* se articula mediante un **hilo conductor único** (conectado por franjas de pausa editorial entre secciones) que avanza desde el **síntoma**, pasa por la **coartada** y desemboca en la **estructura** del mercado:

1. **El Síntoma — El «Impuesto Premier» y la eficiencia deportiva (Sección 01):** Auditamos **997 operaciones de traspaso** realizadas por los **20 clubes más estables del fútbol inglés entre 2005 y 2026**. Los equipos ingleses desembolsaron **€19.841,9 millones** por futbolistas tasados previamente en **€15.286,8 millones**, acumulando **€4.555,1 millones en sobreprecio neto (+29,8% de recargo estructural)**. Al cruzar estos rankings con los **puntajes acumulados y títulos obtenidos en la Premier League**, demostramos que gastar más no garantiza éxito deportivo: aunque el **Chelsea FC** lidera en sobreprecio absoluto (€837,2M) y el **Manchester United** en recargo porcentual promedio (+272,8%), clubes como el **Manchester City** han capitalizado con mayor eficiencia sus inversiones en la cancha.
2. **La Coartada — El doble discurso de la inflación (Sección 02):** Contrastamos las 997 operaciones con las **258 mediciones mensuales del Índice Armonizado de Precios de Consumo (HICP)** del **Banco Central Europeo (BCE / Eurostat)**. Mientras la inflación real de la Eurozona promedió apenas un **2,14% anual** en veinte años, el sobrecosto ponderado de la Premier League superó el **60%** tras el macro-contrato televisivo de 2016/17 (alcanzando un pico de **68,1%** en 2017), desmintiendo que el encarecimiento responda a la economía global.
3. **La Estructura — Veinte años de crecimiento desigual (Sección 03):** Analizamos la evolución del valor neto de los clubes (**Forbes & Deloitte Football Money League**) entre 2005 y 2025. Mientras potencias como **Chelsea** (multiplicó su valor por 12,8 hasta €3.200M) y **Manchester City** (+820% hasta €829,3M) dispararon su patrimonio, instituciones de medianía como **Everton** (€240M) quedaron rezagadas, evidenciando una brecha estructural donde todos pagan el mismo peaje inflacionario con espaldas financieras opuestas.

---

## 2. Análisis de Hipótesis: Evolución y Verificación Empírica

### ¿Logramos demostrar nuestra hipótesis inicial?
**Sí, la hipótesis fue demostrada cuantitativa y estadísticamente**, evolucionando desde una premisa general sobre el sobrepago hacia un hallazgo estructural sobre la desigualdad competitiva en Inglaterra:

- **Hipótesis Inicial (Entregas 01 y 02):** Planteábamos que la lluvia de millones por derechos televisivos provocaba que los clubes de la Premier League pagaran precios muy superiores al valor de mercado de los jugadores, y que la inflación macroeconómica europea no justificaba esa escalada.
- **Refinamiento Metodológico (Entregas 03 y 04):** Al depurar y cruzar en Python (`pandas` y `altair`) las bases de fichajes (`Transfers_cleaned2.csv`), la serie mensual del BCE (`INFLACION_LIMPIA.csv`) y las valoraciones institucionales (`Valor_Neto_Premier_League.csv`), logramos aislar la magnitud exacta del fenómeno: el «Impuesto Premier» equivale a **casi un tercio del gasto total (+29,8% o €4.555,1 millones)** y se intensificó de forma endógena tras cada renovación televisiva.
- **Hallazgo Definitivo en la Entrega Final (Entregas 05 y 06):** Al integrar la dimensión de rendimiento deportivo (puntajes acumulados 2005–2025) y el crecimiento patrimonial comparativo, confirmamos que el sobreprecio es una **cuota sistémica e irreversible** que afecta transversalmente a toda la liga, pero con consecuencias asimétricas: el *Big Six* absorbe las pérdidas de sus "malas compras" dentro de un modelo que multiplica su valor institucional, mientras los clubes de mitad de tabla (como **Southampton**, **Everton** o **Newcastle**) asumen recargos porcentuales equivalentes apenas como un peaje de supervivencia para evitar el descenso.

---

## 3. Tabla de Autoría del Equipo

La *webstory* y su documentación final fueron desarrolladas colaborativamente por los tres integrantes del equipo, respetando la arquitectura en tres capas (`index.html`, `style.css`, `script.js`) y articulando cada investigación bajo un hilo narrativo común:

| Elemento de la Webstory y Documentación | Juan Tapia | Valeria Trujillo | Diego Valenzuela |
|:----------------------------------------|:----------:|:----------------:|:----------------:|
| **Recolección y limpieza de datos HICP (BCE / Eurostat)** | ✅ Autor principal | — | — |
| **Recolección y limpieza de datos de Valoración de Clubes (Forbes / Deloitte)** | — | ✅ Autora principal | — |
| **Recolección y limpieza de datos de Fichajes, Sobreprecio y Puntajes (Transfermarkt / Premier League)** | — | — | ✅ Autor principal |
| **Crónica Sección 01 (*El Impuesto Premier: Sobreprecio y eficiencia deportiva*)** | Edición | — | ✅ Autor principal |
| **Crónica Sección 02 (*El doble discurso de la inflación: HICP del BCE*)** | ✅ Autor principal | — | Edición |
| **Crónica Sección 03 (*Veinte años de crecimiento desigual en la Premier League*)** | — | ✅ Autora principal | - |
| **Hilo conductor, transiciones editoriales y cierre narrativo global** | Coautor | Coautora | ✅ Autor principal |
| **Visualización 01 (Brecha de sobreprecio, Cuadrantes, Rankings y Puntajes Premier)** | Integración web | — | ✅ Autor principal |
| **Visualización 02 (Serie HICP del BCE vs. Sobrecosto Premier en Python/Altair)** | ✅ Autor principal | — | Apoyo datos |
| **Visualización 03 (Trayectoria longitudinal de valor neto 2005–2025 y gasto acumulado)** | Integración web | ✅ Autora principal | Apoyo datos |
| **Wireframes, Arquetipos de Usuario, Mapa de Viaje e Identidad Visual** | ✅ Autor principal | ✅ Coautora | ✅ Coautor |
| **Implementación Front-End (`docs/index.html`, `style.css`, `script.js`)** | ✅ Autor principal | ✅ Revisión y pruebas | ✅ Coautor |
| **Documentación final (`README.md`, `proceso_desarrollo_y_uso_ia.md` y análisis)** | ✅ Coautor | ✅ Coautora | ✅ Autor principal |

---

## 4. Estructura de la Carpeta `Entrega_06/`

```text
Entrega_06/
├── README.md                              # Resumen general, análisis de hipótesis y tabla de autoría
├── proceso_desarrollo_y_uso_ia.md         # Trazabilidad técnica, prompts de IA, iteraciones y pruebas finales
├── visualizaciones/
│   ├── analisis_visualizaciones.md        # Análisis narrativo de gráficos y fichas técnicas de CSV
│   ├── codigo/                            # Scripts y notebooks (.py / .ipynb) de Python y Altair
│   ├── base_datos/                        # Bases de datos depuradas en formato CSV
│   └── imagenes/                          # Capturas referenciales de cada visualización
└── diseno-historia/
    ├── analisis_diseno.md                 # Diseño de información, interacción, textos e identidad visual
    └── recursos/                          # PDFs de Identidad Visual, Arquetipos, Mapa de Viaje y Wireframe
