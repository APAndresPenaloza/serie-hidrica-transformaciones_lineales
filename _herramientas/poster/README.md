# Póster del proyecto (90 × 120 cm, vertical)

Un solo póster para imprimir en litografía, en PowerPoint editable y en PDF: **Álgebra y Geometría Analítica · Álgebra Lineal Aplicada — Simulaciones 3D del agua**. Reúne la serie de simuladores hídricos 3D (ocho simuladores, del páramo al océano) y el simulador 9, el proyecto de Álgebra Lineal Aplicada (transformaciones lineales T1–T6 en R² y R³). Lleva la introducción, los nueve simuladores con su escena 3D y su código QR, cómo se usan, las matemáticas, el informe con código QR y, en el pie, los cuatro cursos con sus docentes.

Sale en `POSTER/` (raíz del repositorio):

| Archivo | Para qué |
|---|---|
| `Poster_Simulaciones_3D_del_Agua_90x120.pptx` | Editable en PowerPoint; también se puede abrir en Canva (Crear diseño → Importar archivo) |
| `Poster_Simulaciones_3D_del_Agua_90x120_imprenta.pdf` | Para la imprenta: 90 × 120 cm de tamaño final, 3 mm de sangrado por lado, marcas de corte, TrimBox y BleedBox |
| `Poster_Simulaciones_3D_del_Agua_90x120.pdf` | 90 × 120 cm exactos, para verlo en pantalla o imprimirlo sin cortar |
| `poster_vista.jpg` | Vista previa para la página del repositorio |

## Para cambiar un texto

- **Docentes**: están en el pie, un cuadro por curso («Docentes de Álgebra y Geometría Analítica», «Docentes de Álgebra Lineal Aplicada», «Docentes de Introducción a las Ciencias del Agua y a la Tecnología» y «Docentes de Introducción a la Ingeniería del Agua», con la profesora de química Katherine Obeid). Si se cambia un nombre en PowerPoint, hay que cambiarlo también en `poster.cjs` (lista `cursos`) para que no se pierda al regenerar.
- Los nombres de los objetos (panel Selección de PowerPoint) dicen qué es cada cosa: «Título del póster», «Texto de la introducción», «Franja de transformaciones lineales», «QR del simulador 9»…

## Para la imprenta

- Entregar `…_imprenta.pdf`. Tamaño final 90 × 120 cm (vertical); el fondo y las fotos llegan hasta el sangrado. Los textos del cuerpo quedan a 3.3 cm del corte, los de la portada a 2.8 cm y los del pie a 1.4 cm.
- Las fuentes (Calibri y Cambria, o sus equivalentes métricas Carlito y Caladea) van incrustadas en el PDF.
- Las escenas de la serie están a 1 500 × 1 000 px, las del simulador 9 (visor con la matriz) a 1 644 × 1 232 px y la portada a 3 600 × 1 800 px: suficiente para un póster que se mira a un metro. Los diez códigos QR (nueve simuladores y la página del repositorio) se dibujan de 4.5 a 7 cm con corrección de errores Q y se verificaron decodificando el PDF; conviene probarlos con el celular en la prueba de color.
- Los QR abren `https://apandrespenaloza.github.io/serie-h-drica_-_transformaciones_lineales/…`: el repositorio debe tener GitHub Pages activado (Settings → Pages → rama `main`, carpeta `/ (root)`).
- Color: el PDF va en RGB; la litografía lo convierte a CMYK con su perfil. Si piden CMYK, hay que pedir la prueba de color antes del tiraje (los azules del agua son los que más cambian).

## Cómo se arma

Con el repositorio servido (`python -m http.server 8765` desde la raíz):

```
node capturas.cjs http://localhost:8765/                 # escenas 3D de la serie sin panel (imagenes/<id>_<vista>.jpg y la portada)
node capturas_ala.cjs http://localhost:8765/             # visor del simulador 9 con T1–T6 (imagenes/ala_T1.jpg … ala_T6.jpg)
python3 qr.py                                            # códigos QR de los nueve simuladores y del repositorio
python3 -I imprenta.py                                   # PowerPoint, PDF exacto, PDF de imprenta y vista previa
```

`imprenta.py` corre `poster.cjs` dos veces (sin y con `--sangrado`) y exporta con LibreOffice. Si `soffice`
se queda colgado en la máquina, la variable `SOFFICE_PY` puede apuntar a un script que lo envuelva.
`imagenes/logo_usm.png` es el logo de la portada del informe de Ríos e `imagenes/informe_hoja.jpg`, la
primera hoja de un informe de ejemplo (pestaña Informe).

## Requisitos

- Node.js 18+ con `pptxgenjs`, `react`, `react-dom`, `react-icons` y `sharp`; Playwright con Chromium.
- Python 3 con `segno`, `pypdf`, `reportlab` y `Pillow`; LibreOffice y `poppler-utils`.
