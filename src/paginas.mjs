import { empresa, centros, cursos, convocatorias, aracena, calanas, esc, tel, wa, iWa, iTel, botonesWa, img, urlCentro } from './plantilla.mjs';
import { vehiculo, vehiculos } from './vehiculos.mjs';
import { legales } from './legales.mjs';

const hoy = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' });
const horario = (c) => c.horario || 'Escríbenos o llámanos y te decimos cuándo pasarte';

// Paisaje con carretera y vehículo
const SIERRA = '<svg class="sierra" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true"><path d="M0 260V150q90-70 170-40 70 26 130-30Q400-10 500 60q60 42 120 20 110-60 200-10 70 40 130 10 130-66 250 20v160Z"/></svg>';
const escena = (k, oro = false) => `<div class="escena${oro ? ' oro' : ''}">${SIERRA}${vehiculo(k)}</div>`;
const PESADOS = ['C', 'C+E', 'D'];

const interior = ({ miga, h1, texto, extra = '', clase = '', vista = '', mas = '' }) => `<section class="interior"><div class="caja"><div class="marco ${clase}${vista ? '' : ' solo'}"><div class="dicho"><p class="migas"><a href="/">Inicio</a> / ${miga}</p>${extra}<h1>${h1}</h1><p class="entradilla">${texto}</p>${mas}</div>${vista ? `<div class="vista">${vista}</div>` : ''}</div></div></section>`;

// ---------- piezas ----------
const fotoCentro = {
  aracena: img('coche-lado', [640, 1080], 'Coche de prácticas de HGA Formación', 1080, 645, '(max-width: 860px) 100vw, 610px', 'fetchpriority="high"'),
  calanas: img('mina', [640, 1100], 'Trabajadora con casco y chaleco delante de un camión de mina', 1100, 1100, '(max-width: 860px) 100vw, 610px', 'fetchpriority="high"'),
};
const puerta = (c) => `<article class="puerta ${c.id}"><div class="foto-c"><div class="foto">${fotoCentro[c.id]}</div>${c.aviso ? `<span class="aviso">${c.aviso}</span>` : ''}</div>
<div class="pie-p"><div><h2><a href="${urlCentro(c)}">${c.localidad}</a></h2><p class="dir">${c.nombre} · ${c.direccion}</p></div>
<div class="fila"><a class="boton" href="${wa(c)}" target="_blank" rel="noopener" aria-label="WhatsApp ${c.localidad}">${iWa}WhatsApp</a><a class="boton hueco" href="tel:+34${c.telefono}">${iTel}${tel(c.telefono)}</a></div></div></article>`;

const lista = (area) => `<div class="lista"><h2>${cursos[area].nombre}</h2><ul>${cursos[area].cursos.map((k) => `<li><a href="${cursos[area].url}#${k.id}"><span class="n">${k.nombre}<small>${k.resumen}</small></span><span class="p">${k.precio}</span></a></li>`).join('')}</ul></div>`;
const tarjetas = (area) => `<div class="tarjetas">${cursos[area].cursos.map((k) => `<a href="${cursos[area].url}#${k.id}"><h3>${k.nombre}</h3><p>${k.resumen}</p><span class="p">${k.precio}</span></a>`).join('')}</div>`;

// Selector de carnés: funciona solo con HTML y CSS
const idR = (k) => `ver-${k.id}`;
const selector = (ks) => `<style>${ks.map((k) => `.selector:has(#${idR(k)}:checked) .f-${k.id}`).join(',')}{display:block}</style>
<fieldset class="selector"><legend class="saltar">Elige un permiso</legend><div class="letras">${ks.map((k, i) => `<label><input type="radio" name="permiso" id="${idR(k)}" aria-label="${k.nombre}: ${k.resumen}"${i ? '' : ' checked'}>${k.codigo}</label>`).join('')}</div>
${ks.map((k) => `<div class="escena ficha f-${k.id}${PESADOS.includes(k.codigo) ? ' oro' : ''}" style="--esc:${Math.min(1.6, 800 / vehiculos[k.codigo].w).toFixed(2)}">${SIERRA}<div class="cima"><div><h3>${k.nombre}</h3><p class="res">${k.resumen}</p></div><div class="lado"><p class="p">${k.precio}</p><div class="fila"><a class="boton" href="/autoescuela#${k.id}" aria-label="Ver qué incluye el ${k.nombre}">Ver qué incluye</a></div></div></div>${vehiculo(k.codigo)}</div>`).join('')}</fieldset>`;

const curso = (k) => `<article class="curso" id="${k.id}">
${k.codigo || k.id === 'recuperacion-de-puntos' ? escena(k.codigo || 'B', PESADOS.includes(k.codigo)) : ''}
<div class="cuerpo"><div class="alto"><h2>${k.nombre}</h2><p class="p">${k.precio}</p></div><p class="res">${k.resumen}</p><p class="tex">${k.texto}</p>${k.detalles.length ? `<ul class="detalles">${k.detalles.map((d) => `<li>${d}</li>`).join('')}</ul>` : ''}
<div class="preg">Preguntar por WhatsApp<div class="fila">${botonesWa(`quiero información sobre: ${k.nombre}.`)}</div></div></div>
</article>`;
const fichas = (area) => `<div class="cursos">${cursos[area].cursos.map(curso).join('')}</div>`;
const notaPrecios = '<p class="nota">Precios orientativos por persona. Antes de matricularte te confirmamos el importe final, qué tasas incluye y las clases prácticas que necesitas.</p>';

const activas = convocatorias.filter((c) => c.inicio >= hoy).sort((a, b) => a.inicio.localeCompare(b.inicio));
const fecha = (f) => new Date(`${f}T12:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
const filaConvo = (c) => {
  const ce = centros.find((x) => x.id === c.centro);
  if (!ce) throw new Error(`convocatorias.json: el centro "${c.centro}" no existe. Usa "aracena" o "calanas".`);
  const texto = `Hola, quiero reservar plaza en ${c.curso}, que empieza el ${fecha(c.inicio)}.`;
  return `<li data-inicio="${c.inicio}"><time datetime="${c.inicio}">${fecha(c.inicio)}</time><div><h3>${esc(c.curso)}</h3><p>${[ce.localidad, c.duracion, c.horario, c.nota].filter(Boolean).map(esc).join(' · ')}</p></div><a class="boton ${ce.id}" href="${wa(ce, texto)}" target="_blank" rel="noopener">${iWa}Reservar plaza</a></li>`;
};
const bloqueConvos = (max) => `<div data-convocatorias>
${activas.length ? `<ul class="convos">${activas.slice(0, max).map(filaConvo).join('')}</ul>` : ''}
<div class="convo-generica"${activas.length ? ' hidden' : ''}><p class="entradilla">El CAP, el ADR y los cursos agroganaderos empiezan por grupos y con plazas limitadas. Consúltanos las próximas fechas y te guardamos sitio.</p><div class="fila">${botonesWa('quiero saber las próximas fechas de los cursos.', true)}</div></div>
</div>`;

const franja = (max) => `<div class="franja"><h2>Próximas convocatorias</h2>${bloqueConvos(max)}</div>`;

const mapa = (c) => `<div class="mapa-c"><a class="mapa" href="${c.maps}" target="_blank" rel="noopener"><img src="/img/mapa-${c.id}.svg" width="800" height="460" alt="Mapa de ${c.localidad} con la situación de ${c.nombre}, en ${c.direccion}" loading="lazy"><span class="boton">Abrir en Google Maps</span></a><p class="osm">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></p></div>`;
const datos = (c) => `<dl class="datos"><div><dt>Dirección</dt><dd>${c.direccion}, ${c.cp} ${c.localidad} (Huelva)</dd></div><div><dt>Teléfono</dt><dd><a href="tel:+34${c.telefono}">${tel(c.telefono)}</a></dd></div><div><dt>Correo</dt><dd><a href="mailto:${c.correo}">${c.correo}</a></dd></div><div><dt>Horario</dt><dd>${horario(c)}</dd></div></dl>`;
const llamadaCentro = (c) => `<div class="fila"><a class="boton" href="${wa(c)}" target="_blank" rel="noopener" aria-label="WhatsApp ${c.localidad}">${iWa}WhatsApp</a><a class="boton hueco" href="tel:+34${c.telefono}">${iTel}${tel(c.telefono)}</a></div>`;
const centro = (c, enlace = true) => `<article class="centro fondo-${c.id}" id="${c.id}"><div class="info"><img class="marca" src="/img/${c.id === 'aracena' ? 'hga-formacion' : 'hga-andevalo'}-negro.svg" width="127" height="54" alt="${c.nombre}"><h2>${c.localidad}</h2>${datos(c)}${llamadaCentro(c)}${enlace ? `<p style="margin-top:18px"><a class="enlace" href="${urlCentro(c)}">Conocer el centro de ${c.localidad}</a></p>` : ''}</div>${mapa(c)}</article>`;

const faqs = [
  ['¿Qué se imparte en cada centro?', 'Lo mismo en los dos: autoescuela, transporte profesional, formación agroganadera y PRL-ITC. En Calañas damos prioridad al transporte: CAP, ADR, camión, tráiler y autobús.'],
  ['¿Cada cuánto hay que renovar el CAP?', 'Cada cinco años, con un curso de 35 horas. No lo dejes para el último mes: las plazas son limitadas y hay épocas en las que se llenan.'],
  ['Se me ha caducado el CAP, ¿puedo renovarlo?', 'Sí, con el mismo curso de renovación. Mientras esté caducado no puedes trabajar como conductor profesional, así que escríbenos con tu fecha de caducidad y buscamos el grupo más cercano.'],
  ['¿Qué necesito para sacarme el ADR?', 'Tener el permiso de conducir en vigor, hacer el curso y aprobar el examen oficial. Al ADR básico se le pueden sumar cisternas, explosivos y radiactivos.'],
  ['¿Qué permisos necesito para trabajar con un camión?', 'El permiso C para el camión rígido y el C+E para el tráiler. Si vas a transportar mercancías como profesión, también el CAP inicial. Si ya tienes alguno, cuéntanoslo y te decimos por dónde seguir.'],
  ['¿Los precios incluyen las tasas?', 'Depende del curso. El permiso B incluye tasas y gestión del expediente. El CAP y el ADR no incluyen las tasas oficiales. En cada curso lo indicamos, y antes de matricularte te lo confirmamos.'],
  ['¿Se puede pagar a plazos?', 'El CAP inicial se puede pagar en tres cuotas y el de ampliación también admite pago fraccionado. Pregúntanos por el resto.'],
  ['¿Mi empresa puede bonificar la formación?', 'En la mayoría de los cursos sí, con los créditos de formación de FUNDAE. Nosotros hacemos la gestión.'],
  ['He perdido puntos del carné, ¿qué hago?', 'Con el curso de sensibilización y reeducación vial recuperas hasta 4 puntos si todavía te queda alguno. Si te has quedado sin ninguno, te ayudamos a recuperar el permiso.'],
];
const faqHtml = (l) => `<div class="preguntas">${l.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
const faqSchema = (l) => ({ '@type': 'FAQPage', mainEntity: l.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

// ---------- páginas ----------
const permisos = cursos.autoescuela.cursos.filter((k) => k.codigo);

const CABINA = img('conductora-cabina', [480, 900], 'Conductora profesional sonriendo desde la cabina de su camión', 900, 945, '(max-width: 860px) 100vw, 600px').replace('<img ', '<img class="foto-h" ');
const CAMIONES = img('conductora-camiones', [640, 1200], 'Trabajadora con casco delante de varios camiones de obra', 1200, 800, '(max-width: 860px) 140vw, 850px').replace('<img ', '<img class="foto-h" ');
const CASCO = img('casco', [640, 1200], 'Trabajadora con casco, gafas y ropa de alta visibilidad', 1200, 800, '(max-width: 860px) 160vw, 900px');
const corto = { 'bienestar-animal-transporte': 'Bienestar animal en transporte', 'bienestar-animal-porcino': 'Porcino', 'bienestar-animal-rumiantes': 'Rumiantes', fitosanitarios: 'Fitosanitarios', biocidas: 'Biocidas' };
const areas = `<div class="tarjetas areas">${[['autoescuela', 'Coche, moto, remolque, camión, tráiler y autobús.'], ['transporte', 'CAP inicial, renovación y ampliación, y ADR.'], ['agroganadera', 'Bienestar animal, fitosanitarios y biocidas.'], ['prl', 'Prevención de riesgos y formación bonificada para empresas.']].map(([a, d]) => `<a href="${cursos[a].url}"><h3>${cursos[a].nombre}</h3><p>${d}</p></a>`).join('')}</div>`;

const inicio = {
  archivo: 'index', url: '/', centros,
  titulo: 'Autoescuela y formación en Aracena y Calañas (Huelva) | HGA',
  descripcion: 'Autoescuela en Aracena y en Calañas: carné de coche, moto, camión, tráiler y autobús, CAP y ADR en Huelva, formación agroganadera y PRL-ITC. Escríbenos.',
  precarga: '<link rel="preload" as="image" type="image/webp" imagesrcset="/img/coche-lado-640.webp 640w, /img/coche-lado-1080.webp 1080w" imagesizes="(max-width: 860px) 100vw, 610px" fetchpriority="high">',
  cuerpo: `<section class="portada"><div class="caja">
<div class="cabeza"><h1>Sácate el carné en Aracena o en Calañas</h1><p class="entradilla">Coche, moto, camión, tráiler y autobús. Y también CAP, ADR y la formación que piden el campo y tu empresa.</p></div>
<div class="puertas">${puerta(aracena)}${puerta(calanas)}</div>
</div></section>

<section class="seccion"><div class="caja">
<div class="cabeza"><h2>¿Qué quieres conducir?</h2><a class="enlace" href="/cursos">Todos los cursos y precios</a></div>
${selector(permisos)}
</div></section>

<section class="seccion suave"><div class="caja">
<div class="duo"><div><h2>Si vives de la carretera, esto es para ti</h2><div class="entradilla"><p>CAP y ADR en la Sierra y en el Andévalo, sin bajar a Huelva ni a Sevilla.</p><p>Cursos concentrados para que pierdas los menos días de trabajo posibles. Y el CAP inicial lo puedes pagar en tres cuotas.</p></div><div class="fila"><a class="boton" href="/transporte-profesional">Ver CAP y ADR</a></div></div>
${CABINA}</div>
${tarjetas('transporte')}
</div></section>

<section class="seccion"><div class="caja">
<div class="mitades">
<div class="mitad escena"><h2>La formación que pide el campo</h2><p class="entradilla">Certificados para trabajar con ganado y aplicar tratamientos.</p><div class="pastillas">${cursos.agroganadera.cursos.map((k) => `<a href="/formacion-agroganadera#${k.id}">${corto[k.id] || k.nombre}</a>`).join('')}</div>${SIERRA}${vehiculo('tractor')}</div>
<div class="mitad prl oscuro">${CASCO}<h2>Prevención y formación para empresas</h2><p class="entradilla">Cursos de PRL-ITC según tu actividad. Si la formación se puede bonificar con FUNDAE, del papeleo nos encargamos nosotros.</p><a class="boton aracena" href="/prl-itc">Ver PRL-ITC</a></div>
</div>
${franja(3)}
</div></section>

<section class="seccion union"><div class="caja duo">
<div><h2>Carbajo Gento y HGA, juntos en Calañas</h2><div class="entradilla"><p>La autoescuela de siempre en Calañas se ha unido a HGA. De ahí nace HGA Andévalo.</p><p>Se imparte lo mismo que en Aracena, con el transporte profesional por delante: CAP, ADR, camión, tráiler y autobús.</p></div><div class="fila"><a class="boton" href="/autoescuela-calanas">Conocer HGA Andévalo</a></div></div>
${CAMIONES}
</div></section>
<div style="height:clamp(64px,9vw,128px)"></div>`,
};

const autoescuela = {
  archivo: 'autoescuela', url: '/autoescuela', miga: 'Autoescuela', centros,
  titulo: 'Autoescuela en Aracena y Calañas: carnés y precios | HGA',
  descripcion: 'Carné de coche, moto, remolque, camión, tráiler y autobús en Aracena y Calañas (Huelva). Precios orientativos de cada permiso y consultas por WhatsApp.',
  cuerpo: interior({ miga: 'Autoescuela', h1: 'Todos los carnés, de la moto al tráiler', texto: 'Coche, moto, remolque, camión y autobús, en Aracena y en Calañas. Prácticas adaptadas a tu horario, y puedes empezar cualquier mes.', vista: escena('B') })
    + `<section class="seccion"><div class="caja">${fichas('autoescuela')}${notaPrecios}</div></section>`,
};

const transporte = {
  archivo: 'transporte-profesional', url: '/transporte-profesional', miga: 'Transporte profesional', centros,
  titulo: 'CAP y ADR en Huelva: cursos en Aracena y Calañas | HGA',
  descripcion: 'CAP inicial, renovación y ampliación, y ADR de mercancías peligrosas en Huelva. Cursos en Aracena y Calañas para conductores profesionales.',
  cuerpo: interior({ miga: 'Transporte profesional', h1: 'CAP y ADR para conductores profesionales', texto: 'La formación que te exige el sector, en Aracena y en Calañas. Clases con casos reales de tacógrafo y tiempos de conducción.', vista: escena('C+E', true) })
    + `<section class="seccion"><div class="caja">${fichas('transporte')}${notaPrecios}</div></section>
<section class="seccion suave"><div class="caja"><div class="cabeza"><h2>Los carnés que van con el CAP</h2><a class="enlace" href="/autoescuela">Ver todos los permisos</a></div>
${selector(permisos.filter((k) => PESADOS.includes(k.codigo)))}${franja(4)}</div></section><div style="height:clamp(64px,9vw,128px)"></div>`,
};

const agro = {
  archivo: 'formacion-agroganadera', url: '/formacion-agroganadera', miga: 'Formación agroganadera', centros,
  titulo: 'Bienestar animal, fitosanitarios y biocidas en Huelva | HGA',
  descripcion: 'Cursos de bienestar animal en transporte y explotaciones, aplicador de fitosanitarios y biocidas en Aracena y Calañas (Huelva). Precios y próximas fechas.',
  cuerpo: interior({ miga: 'Formación agroganadera', h1: 'La formación que pide el campo', texto: 'Bienestar animal, fitosanitarios y biocidas para ganaderos, agricultores y transportistas de la Sierra y el Andévalo.', vista: escena('tractor') })
    + `<section class="seccion"><div class="caja">${fichas('agroganadera')}${notaPrecios}${franja(4)}</div></section>`,
};

const prl = {
  archivo: 'prl-itc', url: '/prl-itc', miga: 'PRL-ITC', centros,
  titulo: 'Cursos PRL-ITC y formación bonificada en Huelva | HGA',
  descripcion: 'Cursos de prevención de riesgos laborales e ITC para empresas en Aracena y Calañas (Huelva). Formación bonificada con FUNDAE: hacemos la gestión.',
  cuerpo: interior({ miga: 'PRL-ITC', h1: 'Prevención a la medida de tu empresa', texto: 'Cada actividad tiene sus riesgos y su normativa. Preparamos el curso según lo que hacéis, en Aracena o en Calañas.', vista: CASCO })
    + `<section class="seccion"><div class="caja">${fichas('prl')}</div></section>
<section class="seccion suave"><div class="caja duo"><h2>Formación bonificada con FUNDAE</h2><div><div class="entradilla" style="margin:0"><p>Las empresas con trabajadores en plantilla disponen cada año de un crédito para formación. Con él se puede cubrir gran parte del curso, y a veces todo.</p><p>Nos encargamos de la gestión. Sirve para PRL, y también para el CAP, el ADR o los cursos agroganaderos de tu equipo.</p></div><div class="fila">${botonesWa('tengo una empresa y quiero información sobre formación bonificada.', true)}</div></div></div></section><div style="height:clamp(64px,9vw,128px)"></div>`,
};

const precios = {
  archivo: 'cursos', url: '/cursos', miga: 'Cursos y precios', centros,
  titulo: 'Cursos y precios en Aracena y Calañas | HGA Formación',
  descripcion: 'Lista de cursos y precios orientativos de HGA en Aracena y Calañas: permisos de conducir, CAP, ADR, bienestar animal, fitosanitarios, biocidas y PRL-ITC.',
  cuerpo: interior({ miga: 'Cursos y precios', h1: 'Cursos y precios', texto: 'Todo lo que impartimos en nuestros dos centros, con su precio orientativo. Entra en cada curso para ver qué incluye.' })
    + `<section class="seccion"><div class="caja"><div class="listas">${['autoescuela', 'transporte', 'agroganadera', 'prl'].map(lista).join('')}</div>${notaPrecios}</div></section>`,
};

const convos = {
  archivo: 'convocatorias', url: '/convocatorias', miga: 'Convocatorias', centros,
  titulo: 'Próximos cursos de CAP, ADR y agroganaderos en Huelva | HGA',
  descripcion: 'Próximas convocatorias de CAP, ADR, bienestar animal y fitosanitarios en Aracena y Calañas (Huelva). Consulta fechas y reserva plaza por WhatsApp.',
  cuerpo: interior({ miga: 'Convocatorias', h1: 'Próximas convocatorias', texto: 'Los permisos de conducir puedes empezarlos cualquier mes. El resto de cursos sale por grupos.' })
    + `<section class="seccion"><div class="caja">${bloqueConvos()}<div class="listas" style="margin-top:clamp(40px,5vw,72px)">${lista('transporte')}${lista('agroganadera')}</div></div></section>`,
};

const nuestros = {
  archivo: 'nuestros-centros', url: '/nuestros-centros', miga: 'Nuestros centros', centros,
  titulo: 'Nuestros centros en Aracena y Calañas (Huelva) | HGA',
  descripcion: 'HGA Formación en Aracena (Av. de Andalucía, 47) y HGA Andévalo en Calañas (Calle Don Rodrigo, 12). Teléfono, WhatsApp, correo y cómo llegar.',
  sinCierre: true,
  cuerpo: interior({ miga: 'Nuestros centros', h1: 'Dos centros, el mismo equipo', texto: 'Elige el que te pille más cerca. En los dos encuentras los mismos cursos y te atendemos en persona, por teléfono o por WhatsApp.' })
    + `<section class="zona-centros"><div class="caja">${centros.map((c) => centro(c)).join('')}</div></section>`,
};

const pagAracena = {
  archivo: 'autoescuela-aracena', url: '/autoescuela-aracena', miga: 'Aracena', centros: [aracena],
  titulo: 'Autoescuela en Aracena: carnés, CAP y ADR | HGA Formación',
  descripcion: 'Autoescuela en Aracena, Av. de Andalucía, 47: coche, moto, camión, autobús, CAP, ADR y formación agroganadera. WhatsApp 617 76 23 85.',
  sinCierre: true,
  cuerpo: interior({ miga: '<a href="/nuestros-centros">Nuestros centros</a> / Aracena', clase: 'fondo-aracena', extra: '<img class="marca" src="/img/hga-formacion-negro.svg" width="130" height="56" alt="HGA Formación">', h1: 'Tu autoescuela en Aracena', texto: 'Formamos a conductores y profesionales de toda la Sierra de Aracena y Picos de Aroche, sin que tengan que bajar a Huelva o a Sevilla.', mas: llamadaCentro(aracena), vista: fotoCentro.aracena })
    + `<section class="seccion"><div class="caja"><h2>Qué puedes hacer en Aracena</h2>${areas}</div></section>
<section class="zona-centros"><div class="caja">${centro(aracena, false)}<p class="otro">¿Te queda más cerca Calañas? <a class="enlace" href="/autoescuela-calanas">Ver HGA Andévalo</a></p></div></section>`,
};

const pagCalanas = {
  archivo: 'autoescuela-calanas', url: '/autoescuela-calanas', miga: 'Calañas', centros: [calanas],
  titulo: 'Autoescuela en Calañas: camión, CAP y ADR | HGA Andévalo',
  descripcion: 'Autoescuela en Calañas, Calle Don Rodrigo, 12: camión, tráiler, autobús, CAP, ADR, coche y moto. Ya estamos abiertos. WhatsApp 617 34 06 58.',
  sinCierre: true,
  cuerpo: interior({ miga: '<a href="/nuestros-centros">Nuestros centros</a> / Calañas', clase: 'fondo-calanas', extra: '<img class="marca" src="/img/hga-andevalo-negro.svg" width="134" height="56" alt="HGA Andévalo"><p class="aviso">Ya estamos abiertos</p>', h1: 'Tu autoescuela en Calañas', texto: 'HGA Andévalo nace de la unión de la autoescuela Carbajo Gento con HGA: el trato de siempre en el pueblo y toda la formación de HGA.', mas: llamadaCentro(calanas), vista: fotoCentro.calanas })
    + `<section class="seccion"><div class="caja duo"><div><h2>Especialistas en transporte profesional</h2><div class="entradilla"><p>Camión, tráiler, autobús, CAP y ADR son nuestra prioridad en Calañas.</p><p>¿Estás pensando en trabajar con un camión en la mina? Prepara el teórico del permiso C en un curso intensivo de 5 días en Calañas, con examen en Aracena.</p></div><div class="fila"><a class="boton" href="/transporte-profesional">Ver CAP y ADR</a></div></div>${CAMIONES}</div></section>
<section class="seccion suave"><div class="caja"><h2>Todo lo que puedes hacer en Calañas</h2>${areas}</div></section>
<section class="zona-centros con-aire"><div class="caja">${centro(calanas, false)}<p class="otro">¿Te queda más cerca Aracena? <a class="enlace" href="/autoescuela-aracena">Ver HGA Formación</a></p></div></section>`,
};

const preguntas = {
  archivo: 'preguntas-frecuentes', url: '/preguntas-frecuentes', miga: 'Preguntas frecuentes', centros, schema: [faqSchema(faqs)],
  titulo: 'Preguntas frecuentes sobre carnés, CAP y ADR | HGA',
  descripcion: 'Resolvemos las dudas más habituales sobre CAP, ADR, carnés de camión, tasas, bonificación FUNDAE y recuperación de puntos en Aracena y Calañas.',
  cuerpo: interior({ miga: 'Preguntas frecuentes', h1: 'Las dudas que más nos llegan', texto: 'Si no encuentras la tuya, escríbenos por WhatsApp y te la resolvemos.' }) + `<section class="seccion"><div class="caja">${faqHtml(faqs)}</div></section>`,
};

const temas = ['Permiso de conducir', 'Camión, tráiler o autobús', 'CAP', 'ADR', 'Formación agroganadera', 'PRL-ITC o formación para mi empresa', 'Recuperación de puntos', 'Otra cosa'];
const contacto = {
  archivo: 'contacto', url: '/contacto', miga: 'Contacto', centros,
  titulo: 'Contacto: autoescuela en Aracena y Calañas | HGA',
  descripcion: 'Contacta con HGA Formación en Aracena (617 76 23 85) o con HGA Andévalo en Calañas (617 34 06 58) por WhatsApp, teléfono o correo.',
  sinCierre: true,
  cuerpo: interior({ miga: 'Contacto', h1: 'Habla con nosotros', texto: 'Lo más rápido es WhatsApp. También puedes llamar, escribir un correo o venir al centro.' })
    + `<section class="zona-centros"><div class="caja">${centros.map((c) => centro(c, false)).join('')}</div></section>
<section class="seccion suave"><div class="caja duo arriba"><div><h2>Prepara tu consulta</h2><p class="entradilla">Rellena esto y se abrirá WhatsApp con el mensaje ya escrito. Solo tienes que enviarlo. La web no guarda tus datos.</p></div>
<form class="formulario" id="consulta">
<fieldset class="campo"><legend>¿A qué centro escribes?</legend><div class="opciones">${centros.map((c, i) => `<label class="${i ? 'c' : 'a'}"><input type="radio" name="centro" value="${c.telefono}" required>${c.localidad}</label>`).join('')}</div></fieldset>
<div class="campo"><label for="tema">¿Qué te interesa?</label><select id="tema" name="tema">${temas.map((t) => `<option>${t}</option>`).join('')}</select></div>
<div class="campo"><label for="nombre">Tu nombre (opcional)</label><input id="nombre" name="nombre" type="text" autocomplete="given-name"></div>
<div class="campo"><label for="mensaje">Tu consulta (opcional)</label><textarea id="mensaje" name="mensaje" rows="4"></textarea></div>
<div><button class="boton" type="submit">${iWa}Abrir WhatsApp</button></div>
<p class="mini">Más información en la <a href="/politica-de-privacidad">política de privacidad</a>.</p>
</form></div></section>`,
};

const e404 = {
  archivo: '404', url: '/404', miga: 'Página no encontrada', noindex: true,
  titulo: 'Página no encontrada | HGA', descripcion: 'Esta página no existe o ha cambiado de sitio.',
  cuerpo: interior({ miga: 'Página no encontrada', h1: 'Te has salido de la carretera', texto: 'Esta página no existe o ha cambiado de sitio. Puedes volver al inicio, mirar los cursos o escribirnos.', mas: '<div class="fila"><a class="boton" href="/">Ir al inicio</a><a class="boton hueco" href="/cursos">Ver cursos y precios</a></div>', vista: escena('B') }) + '<div style="height:clamp(64px,9vw,128px)"></div>',
};

const legalesPag = legales.map((l) => ({ ...l, sinCierre: true, cuerpo: interior({ miga: l.miga, h1: l.miga, texto: l.texto }) + `<section class="seccion"><div class="caja"><div class="legal">${l.html}</div></div></section>` }));

export const paginas = [inicio, autoescuela, transporte, agro, prl, precios, convos, nuestros, pagAracena, pagCalanas, preguntas, contacto, ...legalesPag, e404];
