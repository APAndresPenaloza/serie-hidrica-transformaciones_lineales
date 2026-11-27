# Simulaciones 3D del agua · Álgebra y Geometría Analítica · Álgebra Lineal Aplicada

Nueve simuladores web en 3D para estudiar el agua de Colombia con álgebra y geometría analítica y álgebra lineal aplicada. Los ocho de la **serie hídrica** van del páramo al océano (laguna, lago, río, ciénaga, delta, costa, océano y el sistema conectado que los une) y el **simulador 9**, el proyecto de Álgebra Lineal Aplicada, aplica transformaciones lineales **T(x) = Ax** en R² y R³ a las estaciones hidrométricas de un río y a los puntos de su cuenca. Cada simulador trae su informe, su manual de uso y la pestaña Informe con código QR; el repositorio incluye además los recorridos en video y el póster de 90 × 120 cm.

**Página del proyecto:** https://apandrespenaloza.github.io/serie-h-drica_-_transformaciones_lineales/

## Los simuladores

| # | Simulador | Qué modela | Carpeta |
|---|---|---|---|
| 1 | Lagunas | Laguna glaciar del páramo: glaciar, páramo, balance del agua, calidad y amenazas | `simulador-hidrico-3D - Lagunas/` |
| 2 | Lagos | Lago andino: capas por densidad, oxígeno, nutrientes y peces nativos en jaulas | `simulador-hidrico-3D - Lagos/` |
| 3 | Ríos exorreicos | Río de la Sierra Nevada: lluvia, acueducto, riego, acuífero y arroyos de la ciudad | `simulador-hidrico-3D - Rios exorreicos/` |
| 4 | Ciénagas | Ciénaga Grande: caños en los dos sentidos, sal, manglar y pesca | `simulador-hidrico-3D - Cienagas/` |
| 5 | Deltas | Delta del Magdalena: brazos del río, cuña salina, pluma y dragado | `simulador-hidrico-3D - Deltas/` |
| 6 | Costas | Playa de El Rodadero: oleaje, corriente, arena y agua de baño | `simulador-hidrico-3D - Costas/` |
| 7 | Océanos | Mar Caribe: olas, mareas, afloramiento, niebla de Macuira y coral | `simulador-hidrico-3D - Oceanos/` |
| 8 | Sistema conectado | Los siete modelos en una red: matrices, trazadores, clima y horizonte | `simulador-hidrico-3D - Sistema conectado/` |
| 9 | Transformaciones lineales en R² y R³ | Rotación, homotecia, cizallamiento, escalamiento y reflexión (T1–T6) de dos estaciones hidrométricas y dos puntos de una cuenca, y su composición | `transformaciones-lineales-R2-R3/` |

En el simulador 9, el ángulo α = arctan(1/7) ≈ 8.13° del tramo de río entre las estaciones alinea los ejes con el cauce: la rotación T1 deja las dos estaciones con n = 4.3841 km y muestra que el tramo mide Δs = 7.0711 km; la homotecia (det 4), el cizallamiento (det 1), la exageración vertical (det 2) y la reflexión (det −1) se leen en términos de ingeniería del agua, y el módulo Composición muestra que C·R ≠ R·C en R².

## Qué hay en el repositorio

| Carpeta o archivo | Contenido |
|---|---|
| `index.html` | Página del proyecto: tarjetas de los nueve simuladores, base de información, recorridos, relación con el curso y póster |
| `simulador-hidrico-3D - …/` | Los ocho simuladores de la serie, cada uno autónomo, con `documentos/` (informe técnico y manual en PDF y Word) y `tests/` |
| `transformaciones-lineales-R2-R3/` | El simulador 9 con su núcleo C++ y WebAssembly, los scripts de Python, el informe (APA 7, web, PDF y Word), el manual de usuario (web y PDF), el escrito y el video del recorrido (ver su `README.md`) |
| `POSTER/` | Póster de 90 × 120 cm: PowerPoint editable, PDF a tamaño final y PDF para la imprenta con sangrado y marcas de corte |
| `VIDEOS/` y `GIF/` | Recorridos de cerca de un minuto por cada simulador de la serie (el del simulador 9 está en su carpeta `documentos/`) |
| `IMAGENES/` | Imágenes de la página del proyecto |
| `_nucleo/` | Código común de la serie (se copia a cada simulador con `_herramientas/sincronizar.mjs`) |
| `_herramientas/` | Documentos, grabación de recorridos, portada y póster (`_herramientas/poster/README.md`) |

## Publicar el sitio

En **Settings → Pages** elija **Deploy from a branch**, rama `main`, carpeta `/ (root)` y pulse **Save**. En uno o dos minutos el sitio queda en `https://apandrespenaloza.github.io/serie-h-drica_-_transformaciones_lineales/`; los códigos QR del póster y de la pestaña Informe apuntan ahí.

## Usarlo en el computador

Los simuladores de la serie usan módulos de JavaScript, así que se abren con un servidor local y no con doble clic:

```
python -m http.server 8000
```

y luego `http://localhost:8000/` en el navegador. El simulador 9 también funciona abriendo directamente el `index.html` de su carpeta.

## Pruebas

Cada simulador de la serie tiene sus pruebas automáticas (328 en total, con valores calculados a mano):

```
cd "simulador-hidrico-3D - Lagunas"
node --test tests/*.test.js
```

El simulador 9 tiene 353 pruebas del núcleo C++ (`cd transformaciones-lineales-R2-R3/cpp && make pruebas`), 44 de los motores JavaScript y WebAssembly (`node transformaciones-lineales-R2-R3/pruebas/motores.test.js`) y 24 comprobaciones que repite cada vez que se abre.

## Autores y docentes

Proyecto integrador de primer semestre, Santa Marta, 2026-II · Institución Universitaria de Santa Marta (USM) · Programa de Ingeniería del Agua y Desarrollo Sostenible.

- **Autores:** Andrés Mauricio Peñaloza Fernández y Eliana Carolina María Wong Lubo.
- **Álgebra y Geometría Analítica:** Luis Mario Duarte Sánchez.
- **Álgebra lineal aplicada:** Ellery Gregorio Chacuto López.
- **Introducción a las Ciencias del Agua y a la Tecnología:** David Ricardo De León Pérez y Jaris Jesid González Moreno.
- **Introducción a la Ingeniería del Agua:** Katherine Obeid.

## Cómo citar

Peñaloza Fernández, A. M., y Wong Lubo, E. C. M. (2026). *Simulaciones 3D del agua: álgebra y geometría analítica y álgebra lineal aplicada* [Software]. GitHub. https://apandrespenaloza.github.io/serie-h-drica_-_transformaciones_lineales/

## Bibliotecas de terceros

Three.js (licencia MIT), Chart.js (licencia MIT), KaTeX (licencia MIT) y qrcode-generator de Kazuhiko Arase (licencia MIT), incluidas en las carpetas de cada simulador (ver `transformaciones-lineales-R2-R3/lib/LICENCIAS.md`). «QR Code» es una marca registrada de DENSO WAVE INCORPORATED.

## Origen

Este repositorio reúne dos proyectos que antes estaban separados: [serie-simulador-hidrico-3D](https://github.com/APAndresPenaloza/serie-simulador-hidrico-3D) y [PROYECTOS_DE_ALGEBRA_LINEAL](https://github.com/APAndresPenaloza/PROYECTOS_DE_ALGEBRA_LINEAL_Programa_de-Ingenieria_del_Agua_y_Desarrollo_Sostenible) (transformaciones lineales en R² y R³). Las direcciones y los códigos QR de este repositorio ya apuntan a su propio sitio.
