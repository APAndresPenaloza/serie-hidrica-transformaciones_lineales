// poster.cjs — Póster vertical de 90 × 120 cm «Álgebra y Geometría Analítica · Álgebra Lineal Aplicada: simulaciones 3D del agua»
// (PowerPoint editable).
// Reúne la serie de simuladores hídricos 3D (ocho simuladores) y el simulador de transformaciones lineales.
// Uso: node poster.cjs [--sangrado]   → POSTER/Poster_Simulaciones_3D_del_Agua_90x120.pptx
//      con --sangrado sale el lienzo de 90.6 × 120.6 cm (3 mm por lado) para el PDF de imprenta.
// Necesita las imágenes de imagenes/ (capturas.cjs, qr.py, el logo y la hoja del informe).
const pptxgen = require('pptxgenjs');
const path = require('path');
const fs = require('fs');
const React = require('react');
const ReactDOMServer = require('react-dom/server');
const sharp = require('sharp');
const fa = require('react-icons/fa6');

const NOMBRE = 'Poster_Simulaciones_3D_del_Agua_90x120';
const AQUI = __dirname;
const IMG = (n) => path.join(AQUI, 'imagenes', n);
const SANGRADO = process.argv.includes('--sangrado');
const B = SANGRADO ? 3 / 25.4 : 0;            // 3 mm en pulgadas
const W = 90 / 2.54, H = 120 / 2.54;           // 35.43 × 47.24 in
const M = 1.3;                                 // margen: los textos quedan a 3.3 cm del corte
const CW = W - 2 * M;
const SALIDA = SANGRADO ? path.join(AQUI, 'salida', `${NOMBRE}_sangrado.pptx`) : path.join(AQUI, '..', '..', 'POSTER', `${NOMBRE}.pptx`);

const C = { navy: '0B3A55', navy2: '082C42', ink: '12303B', agua: '1C86B8', cielo: '8FD3EE', ocre: 'B4823F', ocreClaro: 'E9C489', gris: '4B6670', tarjeta: 'EEF4F6', linea: 'C6D2D1', blanco: 'FFFFFF', verde: '2F7D5B', arena: 'F8F1E6', arenaLinea: 'E3CFAF', suave: 'C9DDE6' };
const F = { t: 'Calibri', m: 'Cambria' };

async function icono(Comp, color = 'FFFFFF') {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { size: 512, color: `#${color}` }));
  const png = await sharp(Buffer.from(svg)).resize(512, 512).png().toBuffer();
  return 'image/png;base64,' + png.toString('base64');
}

(async () => {
  const pres = new pptxgen();
  pres.defineLayout({ name: 'POSTER', width: W + 2 * B, height: H + 2 * B });
  pres.layout = 'POSTER';
  pres.title = 'Álgebra y Geometría Analítica · Álgebra Lineal Aplicada: simulaciones 3D del agua · Póster 90 × 120 cm';
  pres.author = 'Andrés Mauricio Peñaloza Fernández y Eliana Carolina María Wong Lubo';
  pres.subject = 'Serie de simuladores hídricos 3D y simulador de transformaciones lineales';
  pres.theme = { headFontFace: F.t, bodyFontFace: F.t };
  const s = pres.addSlide();
  s.background = { color: C.blanco };
  const X = (x) => x + B, Y = (y) => y + B;
  const txt = (texto, o) => s.addText(texto, { isTextBox: true, fontFace: F.t, color: C.ink, margin: 0, valign: 'top', ...o, x: X(o.x), y: Y(o.y) });
  const caja = (o, forma = pres.shapes.ROUNDED_RECTANGLE) => s.addShape(forma, { ...o, x: X(o.x), y: Y(o.y) });
  const img = (o) => s.addImage({ ...o, x: X(o.x), y: Y(o.y) });
  const titulo = (runs, x, y, w, n, color = C.agua) => {
    caja({ x, y: y + 0.07, w: 0.9, h: 0.9, fill: { color }, line: { color }, rectRadius: 0.45, objectName: `Marca ${n}` });
    txt(String(n), { x, y: y + 0.07, w: 0.9, h: 0.9, fontSize: 34, bold: true, color: C.blanco, align: 'center', valign: 'middle', objectName: `Número ${n}` });
    txt(runs, { x: x + 1.15, y, w: w - 1.15, h: 1.04, fontSize: 56, bold: true, color: C.navy, valign: 'middle', objectName: `Título ${n}` });
  };
  const nota = (texto, x, y, w) => txt(texto, { x, y: y + 0.2, w, h: 0.64, fontSize: 24, color: C.gris, align: 'right', valign: 'middle', italic: true });
  // Fórmulas con subíndices y exponentes de verdad
  const e = (t, o = {}) => ({ text: t, options: { fontFace: F.m, italic: true, ...o } });
  const sub = (t) => e(t, { subscript: true });
  const sup = (t) => e(t, { superscript: true });
  const n_ = (t, o = {}) => ({ text: t, options: { fontFace: F.t, ...o } });

  // ── Portada ────────────────────────────────────────────────────────────
  const HH = 10.3;
  s.addImage({ path: IMG('portada_red.jpg'), x: 0, y: 0, w: W + 2 * B, h: HH + B, sizing: { type: 'cover', w: W + 2 * B, h: HH + B }, objectName: 'Escena de la serie' });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: W + 2 * B, h: HH + B, fill: { color: C.navy2, transparency: 28 }, line: { color: C.navy2, transparency: 100 }, objectName: 'Velo de la portada' });
  txt('INSTITUCIÓN UNIVERSITARIA DE SANTA MARTA · INGENIERÍA DEL AGUA Y DESARROLLO SOSTENIBLE', { x: M, y: 1.1, w: 24.5, h: 0.55, fontSize: 25, bold: true, color: C.cielo, charSpacing: 2 });
  txt([
    { text: 'Álgebra y Geometría Analítica', options: { color: C.blanco, breakLine: true } },
    { text: 'Álgebra Lineal Aplicada', options: { color: C.cielo } },
  ], { x: M - 0.07, y: 1.72, w: 25.4, h: 3.5, fontSize: 108, bold: true, valign: 'middle', lineSpacingMultiple: 0.95, objectName: 'Título del póster' });
  txt([
    n_('Simulaciones 3D del agua: ', { bold: true, color: C.cielo }),
    n_('nueve simuladores web, del páramo al océano y del cauce a la cuenca, con funciones, matrices y transformaciones lineales '),
    e('T'), n_('('), e('x'), n_(')\u00A0=\u00A0'), e('A'), e('x', { bold: true }), n_(' en R²\u00A0y\u00A0R³'),
  ], { x: M, y: 5.5, w: 30.5, h: 1.4, fontSize: 36, color: C.blanco, lineSpacingMultiple: 1.0, objectName: 'Subtítulo' });
  txt([
    { text: 'Andrés Mauricio Peñaloza Fernández', options: { bold: true } },
    { text: '   ·   ', options: { color: C.cielo } },
    { text: 'Eliana Carolina María Wong Lubo', options: { bold: true } },
  ], { x: M, y: 7.3, w: 24, h: 0.62, fontSize: 33, color: C.blanco, objectName: 'Autores' });
  txt('Proyecto integrador de primer semestre · Santa Marta, 2026-II', { x: M, y: 7.95, w: 24, h: 0.5, fontSize: 26, color: C.cielo });
  // Logo en su tarjeta blanca
  caja({ x: W - M - 6.9, y: 1.1, w: 6.9, h: 2.95, fill: { color: C.blanco }, line: { color: C.blanco }, rectRadius: 0.24, objectName: 'Tarjeta del logo' });
  img({ path: IMG('logo_usm.png'), x: W - M - 6.55, y: 1.4, w: 6.2, h: 6.2 * 672 / 1713, objectName: 'Logo de la USM' });
  // La cadena del agua y los tres módulos del simulador de transformaciones lineales
  const yc = 8.85, hc = 0.95, pw = 2.95, pg = 0.3;
  const cadena = ['Laguna', 'Lago', 'Río', 'Ciénaga', 'Delta', 'Océano', 'Playa'];
  cadena.forEach((n, k) => {
    const x = M + k * (pw + pg);
    caja({ x, y: yc, w: pw, h: hc, fill: { color: C.blanco, transparency: 82 }, line: { color: C.cielo, width: 1.5 }, rectRadius: 0.47, objectName: `Eslabón ${n}` });
    txt(n, { x, y: yc, w: pw, h: hc, fontSize: 28, bold: true, color: C.blanco, align: 'center', valign: 'middle' });
    if (k < cadena.length - 1) txt('›', { x: x + pw - 0.05, y: yc - 0.03, w: pg + 0.1, h: hc, fontSize: 36, bold: true, color: C.cielo, align: 'center', valign: 'middle' });
  });
  const xs = M + 7 * pw + 6 * pg;                     // fin de la cadena
  const xt = W - M - (3 * pw + 2 * pg);               // inicio de los módulos de transformaciones
  s.addShape(pres.shapes.LINE, { x: X((xs + xt) / 2), y: Y(yc + 0.1), w: 0, h: hc - 0.2, line: { color: C.cielo, width: 2 }, objectName: 'Separador' });
  ['Estaciones R²', 'Cuenca R³', 'Composición'].forEach((n, k) => {
    const x = xt + k * (pw + pg);
    caja({ x, y: yc, w: pw, h: hc, fill: { color: C.ocre, transparency: 55 }, line: { color: C.ocreClaro, width: 1.5 }, rectRadius: 0.47, objectName: `Módulo ${n}` });
    txt(n, { x, y: yc, w: pw, h: hc, fontSize: 28, bold: true, color: C.blanco, align: 'center', valign: 'middle' });
  });

  // ── 1. Introducción ─────────────────────────────────────────────────────
  let y = 10.85;
  titulo('Introducción', M, y, 19.5, 1);
  y += 1.22;
  txt([
    n_('El agua de Santa Marta y del Caribe colombiano viaja por una cadena: la laguna del páramo, el lago de la montaña, el río de la Sierra Nevada, la ciénaga, el delta del Magdalena, el mar y la playa. '),
    n_('Lo que pasa arriba llega abajo.', { bold: true, color: C.navy, breakLine: true }),
    n_(' ', { fontSize: 9, breakLine: true }),
    n_('El proyecto reúne nueve simuladores web en 3D. Ocho siguen esa cadena con funciones y matrices; el noveno rota, escala, refleja y deforma con transformaciones lineales '),
    e('T'), n_('('), e('x'), n_(')\u00A0=\u00A0'), e('A'), e('x', { bold: true }), n_(' las estaciones hidrométricas de un río y los puntos de su cuenca, en R² y R³.', { breakLine: true }),
    n_(' ', { fontSize: 9, breakLine: true }),
    n_('Objetivo: ', { bold: true, color: C.ocre }),
    n_('ver, mover y poner a prueba el álgebra lineal y la geometría analítica en problemas reales del agua.'),
  ], { x: M, y, w: 19.4, h: 4.1, fontSize: 31, lineSpacingMultiple: 1.03, objectName: 'Texto de la introducción' });
  // Cifras
  const cifras = [['9', 'simuladores web en 3D', C.agua], ['81', 'criterios de diseño', C.verde], ['749', 'pruebas y validaciones automáticas', C.agua],
    ['19', 'informes, manuales y escritos', C.agua], ['9', 'recorridos en video', C.agua], ['6', 'transformaciones lineales (T1\u00A0a\u00A0T6)', C.ocre]];
  const cx0 = M + 20.0, cw = CW - 20.0, tg = 0.35, tw3 = (cw - 2 * tg) / 3, th2 = 1.92;
  cifras.forEach(([n, et, col], k) => {
    const x = cx0 + (k % 3) * (tw3 + tg), yy = y + Math.floor(k / 3) * (th2 + 0.22);
    caja({ x, y: yy, w: tw3, h: th2, fill: { color: C.tarjeta }, line: { color: C.tarjeta }, rectRadius: 0.2, objectName: `Cifra ${et}` });
    txt(n, { x: x + 0.3, y: yy + 0.1, w: tw3 - 0.5, h: 0.98, fontSize: 60, bold: true, color: col });
    txt(et, { x: x + 0.3, y: yy + 1.08, w: tw3 - 0.45, h: 0.75, fontSize: 21, color: C.gris, lineSpacingMultiple: 0.95 });
  });

  // ── 2. Los ocho simuladores hídricos ────────────────────────────────────
  y = 16.6;
  titulo('Del páramo al océano: ocho simuladores hídricos', M, y, 20.5, 2);
  nota('Escanea el código de cada tarjeta para abrir el simulador en el celular', M + 20.5, y, CW - 20.5);
  y += 1.22;
  const sims = [
    ['lagunas', 'lagunas_general.jpg', '1 · Lagunas', 'Laguna glaciar del páramo: glaciar, páramo, balance del agua, calidad y amenazas.'],
    ['lagos', 'lagos_general.jpg', '2 · Lagos', 'Lago andino: capas por densidad, oxígeno, nutrientes y peces nativos en jaulas.'],
    ['rios', 'rios_general.jpg', '3 · Ríos exorreicos', 'Río de la Sierra Nevada: lluvia, acueducto, riego, acuífero y arroyos de la ciudad.'],
    ['cienagas', 'cienagas_palafitos.jpg', '4 · Ciénagas', 'Ciénaga Grande: caños en los dos sentidos, sal, manglar y pesca.'],
    ['deltas', 'deltas_general.jpg', '5 · Deltas', 'Delta del Magdalena: brazos del río, cuña salina, pluma y dragado.'],
    ['costas', 'costas_playa.jpg', '6 · Costas', 'Playa de El Rodadero: oleaje, corriente, arena y agua de baño.'],
    ['oceanos', 'oceanos_macuira.jpg', '7 · Océanos', 'Mar Caribe: olas, mareas, afloramiento, niebla de Macuira y coral.'],
    ['sistema', 'sistema_red.jpg', '8 · Sistema conectado', 'Los siete modelos en una red: matrices, trazadores, clima y horizonte.'],
  ];
  const cg = 0.5, tw = (CW - 3 * cg) / 4, th = 5.85, ih = 3.45, qr = 1.78;
  sims.forEach(([id, foto, nombre, desc], k) => {
    const x = M + (k % 4) * (tw + cg), yy = y + Math.floor(k / 4) * (th + 0.4);
    const sis = id === 'sistema';
    caja({ x, y: yy, w: tw, h: th, fill: { color: sis ? 'E3F0F6' : C.tarjeta }, line: { color: sis ? C.agua : C.tarjeta, width: sis ? 2 : 0.5 }, rectRadius: 0.22, objectName: `Tarjeta ${nombre}` });
    img({ path: IMG(foto), x: x + 0.2, y: yy + 0.2, w: tw - 0.4, h: ih, sizing: { type: 'cover', w: tw - 0.4, h: ih }, objectName: `Escena ${nombre}` });
    txt(nombre, { x: x + 0.35, y: yy + ih + 0.38, w: tw - 0.7, h: 0.62, fontSize: 32, bold: true, color: C.navy });
    txt(desc, { x: x + 0.35, y: yy + ih + 1.05, w: tw - qr - 0.7, h: 1.32, fontSize: 23, color: C.ink, lineSpacingMultiple: 0.98 });
    img({ path: IMG(`qr_${id}.png`), x: x + tw - qr - 0.2, y: yy + th - qr - 0.2, w: qr, h: qr, objectName: `QR ${nombre}` });
  });

  // ── 3. Simulador 9 · Transformaciones lineales en R² y R³ ──────────────
  y = 30.45;
  titulo('Simulador 9 · Transformaciones lineales en R² y R³', M, y, 21.5, 3, C.ocre);
  nota('α\u00A0=\u00A0arctan(1/7)\u00A0≈\u00A08.13°: el ángulo del tramo de río entre las estaciones', M + 21.5, y, CW - 21.5);
  y += 1.22;
  const hb = 5.95;
  caja({ x: M, y, w: CW, h: hb, fill: { color: C.arena }, line: { color: C.arenaLinea, width: 1.5 }, rectRadius: 0.24, objectName: 'Franja de transformaciones lineales' });
  const qcol = 4.7, pad = 0.3, pgap = 0.27;
  const pw6 = (CW - 2 * pad - qcol - 0.35 - 5 * pgap) / 6, ih6 = pw6 * 1232 / 1644;
  const trans = [
    ['T1', 'Rotación −α', 'R², estaciones U · det\u00A0A\u00A0=\u00A01', 'Coordenadas del cauce: las dos estaciones quedan con n\u00A0=\u00A04.3841\u00A0km y Δs\u00A0=\u00A07.0711\u00A0km es el largo del tramo.'],
    ['T2', 'Homotecia k\u00A0=\u00A02', 'R², estaciones U · det\u00A0A\u00A0=\u00A04', 'Plano a escala 1:50\u00A0000: las longitudes se duplican y las áreas se multiplican por 4.'],
    ['T3', 'Cizallamiento k\u00A0=\u00A00.4', 'R², estaciones U · det\u00A0A\u00A0=\u00A01', 'Flujo cortante: el área se conserva y la orilla no se mueve.'],
    ['T4', 'Rotación en z, θ\u00A0=\u00A0−α', 'R³, cuenca V · det\u00A0A\u00A0=\u00A01', 'Los dos puntos de la cuenca quedan en el plano del perfil longitudinal.'],
    ['T5', 'Escalamiento (1,\u00A01,\u00A02)', 'R³, cuenca V · det\u00A0A\u00A0=\u00A02', 'Exageración vertical 2:1: la pendiente dibujada se duplica.'],
    ['T6', 'Reflexión en el plano xy', 'R³, cuenca V · det\u00A0A\u00A0=\u00A0−1', 'De cotas a profundidades: invierte la orientación del espacio.'],
  ];
  trans.forEach(([clave, nombre, esp, texto], k) => {
    const x = M + pad + k * (pw6 + pgap);
    img({ path: IMG(`ala_${clave}.jpg`), x, y: y + pad, w: pw6, h: ih6, objectName: `Visor ${clave}` });
    txt([{ text: `${clave} · `, options: { color: C.ocre } }, { text: nombre }], { x, y: y + pad + ih6 + 0.14, w: pw6, h: 0.42, fontSize: 22, bold: true, color: C.navy, valign: 'middle', objectName: `Nombre ${clave}` });
    txt(esp, { x, y: y + pad + ih6 + 0.58, w: pw6, h: 0.34, fontSize: 17.5, color: C.ocre, italic: true, valign: 'middle' });
    txt(texto, { x, y: y + pad + ih6 + 0.97, w: pw6, h: 1.3, fontSize: 18, color: C.ink, lineSpacingMultiple: 0.97, objectName: `Lectura ${clave}` });
  });
  // Columna del código QR
  const xq = M + CW - pad - qcol;
  caja({ x: xq, y: y + pad, w: qcol, h: hb - 2 * pad, fill: { color: C.blanco }, line: { color: C.arenaLinea, width: 1 }, rectRadius: 0.2, objectName: 'Acceso al simulador 9' });
  const q9 = 2.5;
  img({ path: IMG('qr_ala.png'), x: xq + (qcol - q9) / 2, y: y + pad + 0.25, w: q9, h: q9, objectName: 'QR del simulador 9' });
  txt([
    { text: 'Escanea y abre el simulador 9', options: { bold: true, color: C.navy, breakLine: true } },
    { text: 'Composición: C·R\u00A0≠\u00A0R·C en R²; en R³ las tres matrices conmutan.', options: { color: C.ink, fontSize: 17.5, breakLine: true } },
    { text: 'Núcleo C++ y WebAssembly: 353 pruebas, 44 de los motores y 24 al abrir.', options: { color: C.gris, fontSize: 16.5, breakLine: true } },
    { text: 'Informe APA 7, manual, escrito y video.', options: { color: C.gris, fontSize: 16.5 } },
  ], { x: xq + 0.25, y: y + pad + q9 + 0.35, w: qcol - 0.5, h: 2.45, fontSize: 20, align: 'center', lineSpacingMultiple: 1.0, paraSpaceAfter: 5 });

  // ── 4. Cómo se usa · 5. Las matemáticas · 6. Informe con QR ──────────────
  y = 38.15;
  const c3 = (CW - 2 * 0.6) / 3;
  titulo('Cómo se usa', M, y, c3, 4);
  titulo('Las matemáticas', M + c3 + 0.6, y, c3, 5);
  titulo('Informe con código QR', M + 2 * (c3 + 0.6), y, c3, 6);
  y += 1.22;
  const usos = [
    [fa.FaCube, 'Escena 3D', 'Se gira, se acerca y cambia de vista.'],
    [fa.FaSliders, 'Controles, matrices y escenarios', 'Cada cambio recalcula todo el sistema.'],
    [fa.FaListCheck, 'Revisión del diseño', 'Verde se cumple; rojo, hay que corregir.'],
    [fa.FaFileExcel, 'Datos', 'Excel con fórmulas; CSV y JSON en el simulador 9.'],
    [fa.FaDiagramProject, 'Conexión', 'Cada simulador le pasa su frontera al vecino.'],
  ];
  for (const [k, [Ic, t1, t2]] of usos.entries()) {
    const yy = y + k * 0.8;
    caja({ x: M, y: yy + 0.04, w: 0.84, h: 0.84, fill: { color: C.navy }, line: { color: C.navy } }, pres.shapes.OVAL);
    img({ data: await icono(Ic), x: M + 0.2, y: yy + 0.24, w: 0.44, h: 0.44 });
    txt([{ text: t1, options: { bold: true, color: C.navy, breakLine: true } }, { text: t2, options: { color: C.ink } }], { x: M + 1.1, y: yy, w: c3 - 1.1, h: 0.78, fontSize: 21, lineSpacingMultiple: 0.95 });
  }
  const xm = M + c3 + 0.6;
  const mates = [
    ['Lineal', [e('T(z) = T'), sub('mar'), e(' − Γ·z')]],
    ['Cuadrática', [e('V(h) = A'), sub('u'), e('·h'), sup('2'), e('/(2·h'), sub('u'), e(')')]],
    ['Potencia', [e('Q = C·L·h'), sup('1.5')]],
    ['Exponencial', [e('Q(t) = Q'), sub('0'), e('·e'), sup('−t/k')]],
    ['Periódica', [e('Q(d) = Q̄·[1 + A·cos(2π(d − d'), sub('1'), e(')/365)]')]],
    ['Matrices', [e('A'), sup('2'), n_(' cuenta los caminos de la red')]],
    ['Sistemas', [e('(I − M)·F = B'), n_(' : trazadores de la red')]],
    ['Transformación', [e('T(x) = A·x'), n_(' : det A, autovalores y composición')]],
  ];
  caja({ x: xm, y: y - 0.02, w: c3, h: 4.0, fill: { color: C.tarjeta }, line: { color: C.tarjeta }, rectRadius: 0.2, objectName: 'Funciones y matrices' });
  mates.forEach(([tipo, runs], k) => {
    const yy = y + 0.14 + k * 0.465;
    txt(tipo, { x: xm + 0.35, y: yy, w: 2.75, h: 0.45, fontSize: 21, bold: true, color: k >= 5 ? C.agua : C.ocre, valign: 'middle' });
    txt(runs, { x: xm + 3.1, y: yy, w: c3 - 3.3, h: 0.45, fontSize: 21, color: C.ink, valign: 'middle' });
  });
  const xi = M + 2 * (c3 + 0.6);
  img({ path: IMG('informe_hoja.jpg'), x: xi, y: y - 0.02, w: 3.9, h: 3.9, objectName: 'Primera hoja de un informe' });
  txt([
    { text: 'En los nueve simuladores, ', options: { bold: true, color: C.ocre } },
    { text: 'la pestaña Informe arma un PDF de la simulación con un código QR. Al escanearlo se abre el simulador con los mismos valores.', options: { breakLine: true } },
    { text: ' ', options: { fontSize: 10, breakLine: true } },
    { text: 'Sirve para entregar talleres, comparar escenarios y repetir el caso de otro estudiante.', options: { color: C.gris, italic: true } },
  ], { x: xi + 4.15, y: y - 0.02, w: c3 - 4.15, h: 3.95, fontSize: 22, lineSpacingMultiple: 1.0, objectName: 'Texto del informe con QR' });

  // ── Pie: página del repositorio, cursos y docentes ──────────────────────
  const hp = 3.55, yp = H - hp;
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: Y(yp), w: W + 2 * B, h: hp + B, fill: { color: C.navy }, line: { color: C.navy }, objectName: 'Pie' });
  const qp = 2.3;
  caja({ x: M, y: yp + 0.55, w: qp + 0.12, h: qp + 0.12, fill: { color: C.blanco }, line: { color: C.blanco }, rectRadius: 0.08 });
  img({ path: IMG('qr_serie.png'), x: M + 0.06, y: yp + 0.61, w: qp, h: qp, objectName: 'QR del repositorio' });
  txt([
    { text: 'apandrespenaloza.github.io/', options: { bold: true, color: C.blanco, breakLine: true } },
    { text: 'serie-h-drica_-_transformaciones_lineales', options: { bold: true, color: C.blanco, breakLine: true } },
    { text: 'Simuladores, informes, manuales, videos y póster', options: { color: C.cielo, fontSize: 19, breakLine: true } },
    { text: 'Ingeniería del Agua y Desarrollo Sostenible · USM · 2026-II', options: { color: C.suave, fontSize: 16 } },
  ], { x: M + qp + 0.45, y: yp + 0.5, w: 6.75, h: 2.5, fontSize: 23, valign: 'middle', lineSpacingMultiple: 1.02, objectName: 'Página del repositorio' });
  const cursos = [
    ['Álgebra y Geometría Analítica', 'Luis Mario Duarte Sánchez', 'Rectas, parábolas, potencias, exponenciales y funciones periódicas, con los valores sustituidos.', 5.15],
    ['Álgebra Lineal Aplicada', 'Ellery Gregorio Chacuto López', 'Rotación, homotecia, cizallamiento, escalamiento y reflexión en R² y R³; la red como matriz y los trazadores.', 5.15],
    ['Introducción a las Ciencias del Agua y a la Tecnología', 'David\u00A0Ricardo\u00A0De\u00A0León\u00A0Pérez · Jaris\u00A0Jesid\u00A0González\u00A0Moreno', 'Ciclo hidrológico y balance P\u00A0=\u00A0ETR\u00A0+\u00A0Q\u00A0+\u00A0ΔS, cuencas, calidad y tecnologías del agua.', 5.95],
    ['Introducción a la Ingeniería del Agua', 'Katherine Obeid', 'Química del agua: oxígeno disuelto, DBO, pH, salinidad y nutrientes en lagunas, lagos, ríos, ciénagas y el mar.', 5.15],
  ];
  const gc = 0.4;
  let xc = W - M - cursos.reduce((a, c) => a + c[3], 0) - (cursos.length - 1) * gc;
  s.addShape(pres.shapes.LINE, { x: X(xc - 0.3), y: Y(yp + 0.55), w: 0, h: hp - 1.1, line: { color: '2D5C78', width: 1.5 }, objectName: 'Separador del pie' });
  cursos.forEach(([curso, docentes, aporte, w]) => {
    txt([
      { text: curso, options: { bold: true, color: C.cielo, breakLine: true } },
      { text: docentes, options: { bold: true, color: C.blanco, fontSize: 19, breakLine: true } },
      { text: aporte, options: { color: C.suave, fontSize: 17.5 } },
    ], { x: xc, y: yp + 0.45, w, h: hp - 0.9, fontSize: 20.5, valign: 'middle', lineSpacingMultiple: 1.0, paraSpaceAfter: 5, objectName: `Docentes de ${curso}` });
    xc += w + gc;
  });

  fs.mkdirSync(path.dirname(SALIDA), { recursive: true });
  await pres.writeFile({ fileName: SALIDA });
  // Sin las entradas de carpeta del ZIP (algunos servicios en la nube no abren el archivo con ellas)
  require('child_process').execFileSync('zip', ['-dq', SALIDA, '*/']);
  console.log('listo:', SALIDA);
})();
