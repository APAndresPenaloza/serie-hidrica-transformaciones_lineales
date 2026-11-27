// capturas_ala.cjs — Visor 3D del simulador de transformaciones lineales en R² y R³ para el póster (T1–T6),
// con el cajetín de la matriz y sin los botones, la línea de tiempo ni el aviso del motor.
// Uso: node capturas_ala.cjs [base] [salida]   (con el repositorio servido en base)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const BASE = (process.argv[2] || 'http://localhost:8765/') + 'transformaciones-lineales-R2-R3/';
const OUT = process.argv[3] || path.join(__dirname, 'imagenes');
const CSS = `#visor-herr, .linea-tiempo, #motor-estado, #aviso, .subtitulo { display: none !important; }`;
const T = [['r2', 'T1'], ['r2', 'T2'], ['r2', 'T3'], ['r3', 'T4'], ['r3', 'T5'], ['r3', 'T6']];
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1500, height: 1000 }, deviceScaleFactor: 1.5 });
  const avisos = [];
  for (const [m, t] of T) {
    await p.goto(`${BASE}#sim=1&m=${m}&t=${t}`, { waitUntil: 'load' });
    await p.waitForTimeout(7000);                       // animación de 4 s desde la identidad y el núcleo WebAssembly
    if (!avisos.length) avisos.push(await p.evaluate(() => (document.getElementById('aviso') || {}).textContent || ''));
    await p.addStyleTag({ content: CSS });
    await p.waitForTimeout(400);
    const n = path.join(OUT, `ala_${t}.jpg`);
    await p.locator('#visor').screenshot({ path: n, type: 'jpeg', quality: 92 });
    console.log('  ', path.basename(n));
  }
  console.log('aviso:', avisos[0].trim().slice(0, 200));
  await b.close();
})();
