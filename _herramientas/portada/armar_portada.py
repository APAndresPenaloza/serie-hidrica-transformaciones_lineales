# Arma el index.html del repositorio (la portada de GitHub Pages) a partir de plantilla.html: tarjetas de los
# simuladores con accesos a sus documentos, base de información (informes y manuales en PDF y Word) y
# galería de recorridos (videos con su portada y GIF). Los pesos de los archivos se leen del repositorio,
# así que conviene volver a correrlo después de regenerar documentos, videos o GIF.
# Uso (desde la raíz de la serie): python3 _herramientas/portada/armar_portada.py
# Portadas de los videos: VIDEOS/portadas/<nombre>.jpg (960×540, el cuadro 194 de cada grabación).
import os, sys
from urllib.parse import quote

AQUI = os.path.dirname(os.path.abspath(__file__))
R = sys.argv[1] if len(sys.argv) > 1 else os.path.abspath(os.path.join(AQUI, '..', '..'))

S = [  # n, corto, título, descripción, carpeta, archivo de documentos, nombre de medios
    (1, 'Lagunas', 'Laguna de alta montaña', 'Laguna glaciar del páramo: balance de agua, glaciar, regulación del páramo, calidad, sedimentos y amenazas.', 'Lagunas', 'Lagunas', '01_Lagunas'),
    (2, 'Lagos', 'Lago andino', 'Lago profundo de alta montaña: estratificación, viento, oxígeno, nutrientes (Vollenweider y Carlson), nivel y cultivo en jaulas de trucha o de peces nativos (capitán de la sabana y guapucha).', 'Lagos', 'Lagos', '02_Lagos'),
    (3, 'Ríos exorreicos', 'Río de la Sierra Nevada', 'El proyecto de referencia: lluvia, río, represa, captación, bombeo, tuberías, red, riego, huella, acuífero y arroyo.', 'Rios exorreicos', 'Rios_exorreicos', '03_Rios_exorreicos'),
    (4, 'Ciénagas', 'Ciénaga Grande', 'Laguna costera: caños con agua en los dos sentidos (el río la llena en la creciente y ella le devuelve agua en el estiaje), alisios, marea, salinidad, manglar, calidad del agua y sedimentos.', 'Cienagas', 'Cienagas', '04_Cienagas'),
    (5, 'Deltas', 'Delta del río grande', 'Desembocadura: canales, cuña salina, pluma, avance del delta, oleaje y dragado del canal de acceso.', 'Deltas', 'Deltas', '05_Deltas'),
    (6, 'Costas', 'Playa del Caribe', 'Playa de bahía: oleaje y rompiente, nivel del mar y remonte, perfil y regla de Bruun, arena y calidad del agua.', 'Costas', 'Costas', '06_Costas'),
    (7, 'Océanos', 'Mar Caribe', 'Mar abierto: olas, mareas, Ekman y afloramiento, bosque de niebla de la Serranía de Macuira, temperatura y coral, pluma, nivel del mar y acidificación.', 'Oceanos', 'Oceanos', '07_Oceanos'),
    (8, 'Sistema conectado', 'Del páramo al océano', 'Une los siete modelos: composición de funciones, matriz de la red, lazo de la costa, trazadores, clima y horizonte.', 'Sistema conectado', 'Sistema_Conectado', '08_Sistema_conectado'),
]

def ruta(carpeta, *partes):
    return '/'.join([f'simulador-hidrico-3D - {carpeta}', *partes])

def href(p):
    return quote(p, safe='/')

def peso(p):
    b = os.path.getsize(os.path.join(R, p))
    return f'{b / 1e6:.1f} MB' if b >= 1e5 else f'{b / 1e3:.0f} kB'

def docs(carpeta, archivo):
    inf_pdf = ruta(carpeta, 'documentos', f'Informe_Simulador_Hidrico_3D_{archivo}.pdf')
    inf_doc = ruta(carpeta, 'documentos', f'Informe_Simulador_Hidrico_3D_{archivo}.docx')
    man_pdf = ruta(carpeta, 'documentos', f'Manual_Simulador_Hidrico_3D_{archivo}.pdf')
    man_doc = ruta(carpeta, 'documentos', f'Manual_Simulador_Hidrico_3D_{archivo}.docx')
    if not os.path.exists(os.path.join(R, man_pdf)):           # Ríos: el manual está en la raíz del proyecto
        man_pdf = ruta(carpeta, f'Manual_Simulador_Hidrico_3D_{archivo}.pdf')
    for p in (inf_pdf, man_pdf):
        assert os.path.exists(os.path.join(R, p)), p
    tiene = lambda p: os.path.exists(os.path.join(R, p))
    return inf_pdf, (inf_doc if tiene(inf_doc) else None), man_pdf, (man_doc if tiene(man_doc) else None)

NUEVA = ' target="_blank" rel="noopener"'
tarjetas, filas, videos = [], [], []
for n, corto, titulo, desc, carpeta, archivo, medio in S:
    inf_pdf, inf_doc, man_pdf, man_doc = docs(carpeta, archivo)
    mp4, gif, poster = f'VIDEOS/{medio}.mp4', f'GIF/{medio}.gif', f'VIDEOS/portadas/{medio}.jpg'
    for p in (mp4, gif, poster):
        assert os.path.exists(os.path.join(R, p)), p
    clase = 'tarjeta sistema' if n == 8 else 'tarjeta'
    tarjetas.append(
        f'      <article class="{clase}">\n'
        f'        <a class="abrir" href="{href(ruta(carpeta))}/"><span class="n">{n} · {corto}</span><h3>{titulo}</h3><p>{desc}</p><span class="ir">Abrir el simulador →</span></a>\n'
        f'        <p class="accesos"><a href="{href(inf_pdf)}"{NUEVA}>Informe</a><a href="{href(man_pdf)}"{NUEVA}>Manual</a>'
        f'<a href="#recorrido-{n}">Video</a><a href="{href(gif)}"{NUEVA}>GIF</a></p>\n'
        f'      </article>')
    word = lambda p: f' · <a href="{href(p)}">Word</a> <span class="peso">{peso(p)}</span>' if p else ''
    filas.append(
        f'          <tr><th scope="row"><a href="{href(ruta(carpeta))}/">{n} · {corto}</a></th>'
        f'<td data-titulo="Informe técnico"><a href="{href(inf_pdf)}"{NUEVA}>PDF</a> <span class="peso">{peso(inf_pdf)}</span>{word(inf_doc)}</td>'
        f'<td data-titulo="Manual de uso"><a href="{href(man_pdf)}"{NUEVA}>PDF</a> <span class="peso">{peso(man_pdf)}</span>{word(man_doc)}</td>'
        f'<td data-titulo="Recorrido"><a href="#recorrido-{n}">Video</a> <span class="peso">{peso(mp4)}</span> · <a href="{href(gif)}"{NUEVA}>GIF</a> <span class="peso">{peso(gif)}</span></td></tr>')
    videos.append(
        f'      <figure id="recorrido-{n}">\n'
        f'        <video controls preload="none" playsinline width="960" height="540" poster="{href(poster)}"><source src="{href(mp4)}" type="video/mp4">Tu navegador no reproduce el video: <a href="{href(mp4)}">descárgalo</a>.</video>\n'
        f'        <figcaption><b>{n} · {corto}</b><a href="{href(mp4)}" download>Descargar el video</a> <span class="peso">{peso(mp4)}</span> <span class="sep">·</span> <a href="{href(gif)}"{NUEVA}>GIF</a> <span class="peso">{peso(gif)}</span></figcaption>\n'
        f'      </figure>')

# ── Simulador 9 · Transformaciones lineales en R² y R³ (proyecto de Álgebra Lineal Aplicada, carpeta propia) ──
AL = 'transformaciones-lineales-R2-R3'
D = f'{AL}/documentos'
AL_INF_PDF, AL_INF_DOC = f'{D}/Informe_Transformaciones_Lineales_R2_R3.pdf', f'{D}/Informe_Transformaciones_Lineales_R2_R3.docx'
AL_MAN_PDF = f'{D}/Manual_de_usuario_Simulador_Transformaciones.pdf'
AL_ESC_PDF, AL_ESC_DOC = f'{D}/Escrito_Importancia_Transformaciones_Lineales.pdf', f'{D}/Escrito_Importancia_Transformaciones_Lineales.docx'
AL_VIDEO, AL_PORTADA = f'{D}/video_recorrido.mp4', 'IMAGENES/ala_video.jpg'
AL_INF_WEB, AL_MAN_WEB, AL_ESC_WEB = f'{AL}/informe.html', f'{AL}/manual.html', f'{AL}/escrito.html'
for p_ in (AL_INF_PDF, AL_INF_DOC, AL_MAN_PDF, AL_ESC_PDF, AL_ESC_DOC, AL_VIDEO, AL_PORTADA, AL_INF_WEB, AL_MAN_WEB, AL_ESC_WEB, f'{AL}/index.html'):
    assert os.path.exists(os.path.join(R, p_)), p_
tarjetas.append(
    '      <article class="tarjeta algebra">\n'
    f'        <a class="abrir" href="{AL}/"><span class="n">9 · Transformaciones lineales</span><h3>Estaciones y cuenca en R² y R³</h3><p>Rotación, homotecia, cizallamiento, escalamiento y reflexión de dos estaciones hidrométricas y de dos puntos de una cuenca: cada matriz paso a paso, su determinante y lo que conserva o cambia en ingeniería del agua.</p><span class="ir">Abrir el simulador →</span></a>\n'
    f'        <p class="accesos"><a href="{AL_INF_WEB}">Informe</a><a href="{AL_MAN_WEB}">Manual</a><a href="{AL_ESC_WEB}">Escrito</a><a href="#recorrido-9">Video</a></p>\n'
    '      </article>')
filas.append(
    f'          <tr><th scope="row"><a href="{AL}/">9 · Transformaciones lineales</a></th>'
    f'<td data-titulo="Informe técnico"><a href="{href(AL_INF_PDF)}"{NUEVA}>PDF</a> <span class="peso">{peso(AL_INF_PDF)}</span> · <a href="{href(AL_INF_DOC)}">Word</a> <span class="peso">{peso(AL_INF_DOC)}</span> · <a href="{AL_INF_WEB}">Web</a><br>Escrito: <a href="{href(AL_ESC_PDF)}"{NUEVA}>PDF</a> <span class="peso">{peso(AL_ESC_PDF)}</span> · <a href="{href(AL_ESC_DOC)}">Word</a> <span class="peso">{peso(AL_ESC_DOC)}</span> · <a href="{AL_ESC_WEB}">Web</a></td>'
    f'<td data-titulo="Manual de uso"><a href="{href(AL_MAN_PDF)}"{NUEVA}>PDF</a> <span class="peso">{peso(AL_MAN_PDF)}</span> · <a href="{AL_MAN_WEB}">Web</a></td>'
    f'<td data-titulo="Recorrido"><a href="#recorrido-9">Video</a> <span class="peso">{peso(AL_VIDEO)}</span></td></tr>')
videos.append(
    '      <figure id="recorrido-9">\n'
    f'        <video controls preload="none" playsinline width="960" height="540" poster="{href(AL_PORTADA)}"><source src="{href(AL_VIDEO)}" type="video/mp4">Tu navegador no reproduce el video: <a href="{href(AL_VIDEO)}">descárgalo</a>.</video>\n'
    f'        <figcaption><b>9 · Transformaciones lineales</b><a href="{href(AL_VIDEO)}" download>Descargar el video</a> <span class="peso">{peso(AL_VIDEO)}</span></figcaption>\n'
    '      </figure>')
modulos = [
    ('T1', 'Rotación −α', 'R²', 'det&nbsp;A&nbsp;=&nbsp;1', 'Coordenadas del cauce: las dos estaciones quedan con n&nbsp;=&nbsp;4.3841&nbsp;km y Δs&nbsp;=&nbsp;7.0711&nbsp;km es el largo del tramo.'),
    ('T2', 'Homotecia k&nbsp;=&nbsp;2', 'R²', 'det&nbsp;A&nbsp;=&nbsp;4', 'Plano a escala 1:50&nbsp;000: las longitudes se duplican y las áreas se multiplican por 4.'),
    ('T3', 'Cizallamiento k&nbsp;=&nbsp;0.4', 'R²', 'det&nbsp;A&nbsp;=&nbsp;1', 'Flujo cortante: el área se conserva y la orilla no se mueve.'),
    ('T4', 'Rotación en z, θ&nbsp;=&nbsp;−α', 'R³', 'det&nbsp;A&nbsp;=&nbsp;1', 'Los dos puntos de la cuenca quedan en el plano del perfil longitudinal.'),
    ('T5', 'Escalamiento (1,&nbsp;1,&nbsp;2)', 'R³', 'det&nbsp;A&nbsp;=&nbsp;2', 'Exageración vertical 2:1: la pendiente dibujada se duplica.'),
    ('T6', 'Reflexión en el plano xy', 'R³', 'det&nbsp;A&nbsp;=&nbsp;−1', 'De cotas a profundidades: invierte la orientación del espacio.'),
]
modo = {'R²': 'r2', 'R³': 'r3'}
figs = '\n'.join(
    f'        <figure class="modulo"><a href="{AL}/#sim=1&amp;m={modo[esp]}&amp;t={t}"><img src="IMAGENES/ala_{t}.jpg" alt="Visor 3D con la transformación {t}" width="960" height="719" loading="lazy"></a><figcaption><b>{t} · {nombre} <span class="ec">{esp} · {det}</span></b>{d}</figcaption></figure>'
    for t, nombre, esp, det, d in modulos)
transformaciones = (
    '\n    <h2 id="transformaciones">Simulador 9 · Transformaciones lineales en R² y R³</h2>\n'
    '    <div class="tl">\n'
    '      <p>El proyecto de <b>Álgebra Lineal Aplicada</b>. Aplica seis transformaciones <b>T(x)&nbsp;=&nbsp;Ax</b> a dos estaciones hidrométricas en planta (conjunto U, en R²) y a dos puntos de una cuenca con su cota (conjunto V, en R³), y muestra cada matriz con su desarrollo paso a paso. El ángulo α&nbsp;=&nbsp;arctan(1/7)&nbsp;≈&nbsp;8.13° del tramo de río entre las estaciones alinea los ejes con el cauce; el módulo Composición muestra que C·R&nbsp;≠&nbsp;R·C en R², mientras que las tres transformaciones de R³ conmutan. Los resultados los calcula un núcleo C++ compilado a WebAssembly y los comprueba JavaScript: 353 pruebas del núcleo, 44 de los motores y 24 comprobaciones al abrir. Toca una imagen para abrir esa transformación:</p>\n'
    '      <div class="modulos">\n' + figs + '\n      </div>\n'
    f'      <p class="accesos"><a class="principal" href="{AL}/">Abrir el simulador</a><a href="{AL_INF_WEB}">Informe (APA 7)</a><a href="{AL_MAN_WEB}">Manual de usuario</a><a href="{AL_ESC_WEB}">Escrito</a><a href="#recorrido-9">Video</a><a href="{href(AL_INF_PDF)}"{NUEVA}>Informe en PDF</a><a href="{href(AL_MAN_PDF)}"{NUEVA}>Manual en PDF</a></p>\n'
    '    </div>')

# ── Relación con el curso Introducción a las Ciencias del Agua y a la Tecnología (icat.py) ──
import re
sys.path.insert(0, os.path.join(AQUI, '..', 'documentos'))
import icat  # noqa: E402
PID = {'Lagunas': 'lagunas', 'Lagos': 'lagos', 'Rios exorreicos': 'rios', 'Cienagas': 'cienagas', 'Deltas': 'deltas', 'Costas': 'costas', 'Oceanos': 'oceanos', 'Sistema conectado': 'sistema'}
donde = {c: [] for c, _ in icat.TEMAS_CURSO}
for n, corto, titulo, desc, carpeta, archivo, medio in S:
    for tema, como, pestana in icat.PROYECTOS[PID[carpeta]]['temas']:
        for c in re.findall(r'U1\.\d|B\d', tema):
            if c in donde:
                donde[c].append(f'<li title="{como}"><a href="{href(ruta(carpeta))}/">{corto}</a> <span class="pestana">{pestana}</span></li>')
todos = '<li class="todos">Los ocho simuladores (sección «Relación con el curso» de cada informe técnico)</li>'
curso = []
for c, tema in icat.TEMAS_CURSO:
    lista = donde[c] or [todos]
    if c in ('U1.1', 'U1.2'):
        lista = [todos] + donde[c]
    curso.append(f'          <tr><th scope="row"><span class="codigo">{c}</span>{tema}</th><td><ul>{"".join(lista)}</ul></td></tr>')
faltan = ''.join(f'<li>{re.sub(r"[*]", "", x)}</li>' for x in icat.COMUN_COMPLETAR[:2])

html = open(os.path.join(AQUI, 'plantilla.html'), encoding='utf8').read()
html = html.replace('{{TARJETAS}}', '\n'.join(tarjetas)).replace('{{FILAS}}', '\n'.join(filas)).replace('{{VIDEOS}}', '\n'.join(videos))
html = html.replace('{{CURSO}}', '\n'.join(curso)).replace('{{FALTAN}}', faltan).replace('{{TRANSFORMACIONES}}', transformaciones)

# ── Póster del proyecto (si ya está en POSTER/) ────────────────────────────
NP = 'POSTER/Poster_Simulaciones_3D_del_Agua_90x120'
PDF_P, IMP_P, PPTX_P, VISTA_P = f'{NP}.pdf', f'{NP}_imprenta.pdf', f'{NP}.pptx', 'POSTER/poster_vista.jpg'
poster = ''
if all(os.path.exists(os.path.join(R, x)) for x in (PDF_P, IMP_P, PPTX_P, VISTA_P)):
    poster = (
        '\n    <h2 id="poster">Póster del proyecto</h2>\n'
        '    <div class="poster">\n'
        f'      <a href="{href(PDF_P)}"{NUEVA}><img src="{href(VISTA_P)}" alt="Póster Álgebra y Geometría Analítica · Álgebra Lineal Aplicada: simulaciones 3D del agua" width="780" height="1040" loading="lazy"></a>\n'
        '      <div>\n'
        '        <p class="intro">Un solo póster vertical de <b>90 × 120 cm</b> para imprimir en litografía: la introducción, los ocho simuladores de la serie y el simulador 9 de transformaciones lineales con su código QR, cómo se usan, las matemáticas, la pestaña Informe y los cursos con sus docentes.</p>\n'
        '        <ul>\n'
        f'          <li><a href="{href(IMP_P)}"{NUEVA}>PDF para la imprenta</a> <span class="peso">{peso(IMP_P)}</span> · tamaño final 90 × 120 cm, con 3 mm de sangrado y marcas de corte.</li>\n'
        f'          <li><a href="{href(PDF_P)}"{NUEVA}>PDF a tamaño final</a> <span class="peso">{peso(PDF_P)}</span> · 90 × 120 cm, para verlo en pantalla o imprimirlo sin cortar.</li>\n'
        f'          <li><a href="{href(PPTX_P)}">PowerPoint editable</a> <span class="peso">{peso(PPTX_P)}</span> · una diapositiva de 90 × 120 cm; también se puede abrir en Canva (Crear diseño → Importar archivo).</li>\n'
        '        </ul>\n'
        '      </div>\n'
        '    </div>')
html = html.replace('{{POSTER}}', poster)
assert '{{' not in html
open(os.path.join(R, 'index.html'), 'w', encoding='utf8').write(html)
print('index.html:', len(html), 'caracteres')
