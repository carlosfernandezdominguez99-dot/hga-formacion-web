import { empresa, centros, cursos, convocatorias, aracena, calanas, esc, tel, wa, iWa, iTel, botonesWa, img, urlCentro, logoCentro } from './plantilla.mjs';
import { legales } from './legales.mjs';

const hoy = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' });
const horario = (c) => c.horario || 'Escríbenos o llámanos y te decimos cuándo pasarte';

const interior = ({ miga, h1, texto, extra = '', mas = '', foto = '' }) => `<section class="interior"><div class="caja${foto ? ' con-foto' : ''}"><div><p class="migas"><a href="/">Inicio</a> / ${miga}</p>${extra}<h1>${h1}</h1><p class="sub">${texto}</p>${mas}</div>${foto}</div></section>`;

// ---------- piezas ----------
const ico = (d) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const AREAS = [
  ['autoescuela', ico('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M5.500 18.200l4.200-4.200M18.500 18.200 14.300 14"/>'), 'Coche, moto, remolque, camión y autobús, con prácticas adaptadas a tu horario.', [['/autoescuela#coche', 'Coche'], ['/autoescuela#moto', 'Moto'], ['/autoescuela#remolque', 'Remolque'], ['/autoescuela#camion', 'Camión, tráiler y autobús'], ['/autoescuela#recuperacion-de-puntos', 'Recuperar puntos']]],
  ['transporte', ico('<path d="M2 6h12v10H2zM14 9.500h4l4 3.500v3h-8z"/><circle cx="6.500" cy="17.500" r="2" fill="#fff"/><circle cx="17.500" cy="17.500" r="2" fill="#fff"/>'), 'La formación que te exige el sector para trabajar como conductor profesional.', [['/transporte-profesional#cap-inicial', 'CAP inicial'], ['/transporte-profesional#cap-renovacion', 'Renovar el CAP'], ['/transporte-profesional#cap-ampliacion', 'Ampliar el CAP'], ['/transporte-profesional#adr', 'ADR']]],
  ['agroganadera', ico('<circle cx="7.500" cy="15.500" r="4.500"/><circle cx="7.500" cy="15.500" r="1"/><circle cx="19" cy="17.500" r="2.500"/><path d="M5 11V4h7l2 7h6.500v4M12 16h4.500M17 11V7"/>'), 'Los certificados que piden en el campo y en el transporte de animales.', [['/formacion-agroganadera#bienestar-animal-transporte', 'Bienestar animal'], ['/formacion-agroganadera#fitosanitarios', 'Fitosanitarios'], ['/formacion-agroganadera#biocidas', 'Biocidas']]],
  ['prl', ico('<path d="M12 3l7 3v5c0 5-3.200 7.600-7 9.700C8.200 18.600 5 16 5 11V6l7-3z"/><path d="M9 12l2 2 4-4"/>'), 'Prevención de riesgos para cumplir con la normativa de tu actividad.', [['/prl-itc', 'Cursos para empresas'], ['/prl-itc#bonificada', 'Formación bonificada']]],
];
const euros = (p) => Number((p.match(/[\d.]+(?= €)/) || ['0'])[0].replace('.', ''));
const desde = (a) => { const n = cursos[a].cursos.map((k) => euros(k.precio)).filter(Boolean); return n.length ? `<span>desde</span> ${Math.min(...n)} €` : '<span>Precio a consultar</span>'; };
const areas = `<div class="grid-4">${AREAS.map(([a, i, d, l]) => `<article class="tile">${i}<h3><a href="${cursos[a].url}">${cursos[a].nombre}</a></h3><p>${d}</p><ul>${l.map(([u, n]) => `<li><a href="${u}">${n}</a></li>`).join('')}</ul><p class="from">${desde(a)}</p></article>`).join('')}</div>`;

const SUBAREA = { autoescuela: 'Permisos de conducir', transporte: 'CAP y ADR', agroganadera: 'Certificados obligatorios del sector', prl: 'Prevención de riesgos laborales' };
const tabla = (area, h = 'h2') => `<section class="tabla"><div class="tabla-cab"><${h}><a href="${cursos[area].url}">${cursos[area].nombre}</a></${h}><span>${SUBAREA[area]}</span></div><ul>${cursos[area].cursos.map((k) => `<li><a href="${cursos[area].url}#${k.id}"><span class="n">${k.nombre}<small>${k.resumen}</small></span><span class="p">${k.precio}</span></a></li>`).join('')}</ul></section>`;

const curso = (k) => `<article class="curso" id="${k.id}"><div><h3>${k.nombre}</h3><p class="res">${k.resumen}</p><p class="tex">${k.texto}</p>${k.detalles.length ? `<ul class="detalles">${k.detalles.map((d) => `<li>${d}</li>`).join('')}</ul>` : ''}</div>
<div class="lado"><p class="p">${k.precio}</p><p class="preg">Preguntar por WhatsApp</p><div class="fila">${botonesWa(`quiero información sobre: ${k.nombre}.`)}</div></div></article>`;
const grupoCursos = (n, ks, id = '') => `<section class="tabla"${id ? ` id="${id}"` : ''}><div class="tabla-cab"><h2>${n}</h2></div>${ks.map(curso).join('')}</section>`;
const notaPrecios = '<p class="nota">Precios orientativos por persona. Antes de matricularte te confirmamos el importe final, qué tasas incluye y las clases prácticas que necesitas.</p>';

const activas = convocatorias.filter((c) => c.inicio >= hoy).sort((a, b) => a.inicio.localeCompare(b.inicio));
const fecha = (f) => new Date(`${f}T12:00:00`).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });
const filaConvo = (c) => {
  const ce = centros.find((x) => x.id === c.centro);
  if (!ce) throw new Error(`convocatorias.json: el centro "${c.centro}" no existe. Usa "aracena" o "calanas".`);
  const texto = `Hola, quiero reservar plaza en ${c.curso}, que empieza el ${fecha(c.inicio)}.`;
  const [d, m] = [new Date(`${c.inicio}T12:00:00`).getDate(), new Date(`${c.inicio}T12:00:00`).toLocaleDateString('es-ES', { month: 'short' })];
  return `<li class="convo" data-inicio="${c.inicio}"><time datetime="${c.inicio}"><b>${d}</b>${m}</time><div><h3>${esc(c.curso)}</h3><p>${[ce.localidad, c.duracion, c.horario, c.nota].filter(Boolean).map(esc).join(' · ')}</p></div><a class="boton ${ce.id}" href="${wa(ce, texto)}" target="_blank" rel="noopener">${iWa}Reservar plaza</a></li>`;
};
const porFechas = ['transporte', 'agroganadera'].flatMap((a) => cursos[a].cursos.map((k) => ({ ...k, area: cursos[a].nombre })));
const bloqueConvos = `<div data-convocatorias>
${activas.length ? `<ul class="convos">${activas.map(filaConvo).join('')}</ul>` : ''}
<p class="nota convo-generica"${activas.length ? ' hidden' : ''}>Ahora mismo no hay fechas cerradas. Escríbenos con el curso que te interesa y te guardamos sitio en el próximo grupo.</p>
</div>
<h2 class="mas-convos">Cursos que salen por grupos</h2>
<ul class="convos">${porFechas.map((k) => `<li class="convo"><span class="tbd">Fecha a consultar</span><div><p class="label">${k.area}</p><h3>${k.nombre}</h3><p>${k.resumen}</p></div><div class="fila">${botonesWa(`quiero saber la próxima fecha de: ${k.nombre}.`)}</div></li>`).join('')}</ul>`;
const banner = `<div class="banner"><div class="caja"><div data-convocatorias>
${activas.length ? `<ul class="convos">${activas.map((c) => `<li data-inicio="${c.inicio}"><span class="label">Próxima convocatoria</span> <b>${esc(c.curso)}</b> <span>Empieza el ${fecha(c.inicio)} en ${centros.find((x) => x.id === c.centro).localidad}</span></li>`).join('')}</ul>` : ''}
<p class="convo-generica"${activas.length ? ' hidden' : ''}><span class="label">Próximas convocatorias</span> <b>CAP, ADR y cursos agroganaderos</b> <span>Grupos con plazas limitadas</span></p>
</div><a class="boton linea" href="/convocatorias">Ver convocatorias</a></div></div>`;

const mapa = (c) => `<div class="mapa-c"><a class="mapa" href="${c.maps}" target="_blank" rel="noopener"><img src="/img/mapa-${c.id}.svg" width="800" height="460" alt="Mapa de ${c.localidad} con la situación de ${c.nombre}, en ${c.direccion}" loading="lazy"><span class="boton">Abrir en Google Maps</span></a><p class="osm">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></p></div>`;
const llamadaCentro = (c) => `<div class="fila"><a class="boton ${c.id}" href="${wa(c)}" target="_blank" rel="noopener" aria-label="WhatsApp ${c.localidad}">${iWa}WhatsApp</a><a class="boton claro" href="tel:+34${c.telefono}">${iTel}${tel(c.telefono)}</a></div>`;
const dato = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
const tarjetaCentro = (c, { completa = false, enlace = true, h = 'h3' } = {}) => `<article class="info oscuro de-${c.id}"><${h}>${logoCentro(c, '', '-negativo', `${c.nombre}, ${c.localidad}`)}</${h}>${c.aviso ? `<p class="aviso">${c.aviso}</p>` : ''}
<dl>${dato('Dónde estamos', `${c.direccion}<br>${c.cp} ${c.localidad} (Huelva)<br><a href="${c.maps}" target="_blank" rel="noopener">Cómo llegar</a>`)}${completa ? dato('Correo', `<a href="mailto:${c.correo}">${c.correo}</a>`) + dato('Horario', horario(c)) : ''}</dl>
${llamadaCentro(c)}${enlace ? `<p class="ver"><a href="${urlCentro(c)}">Conocer el centro de ${c.localidad}</a></p>` : ''}</article>`;
const centro = (c, enlace = true) => `<div class="centro" id="${c.id}">${tarjetaCentro(c, { completa: true, enlace, h: 'h2' })}${mapa(c)}</div>`;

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

const CABINA = img('conductora-cabina', [480, 900], 'Conductora sonriendo al volante de su vehículo', 900, 945, '(max-width: 900px) 100vw, 540px', 'fetchpriority="high"');
const CASCO = img('casco', [640, 1200], 'Trabajadora con casco, gafas y ropa de alta visibilidad', 1200, 800, '(max-width: 900px) 100vw, 540px', 'fetchpriority="high"');
const GRUPOS = [['coche', 'Coche', ['B']], ['moto', 'Moto', ['A1', 'A2', 'A']], ['remolque', 'Remolque', ['B96', 'B+E']], ['camion', 'Camión, tráiler y autobús', ['C', 'C+E', 'D']]];

const MINA = (carga) => img('mina', [640, 1100], 'Trabajadora con casco y chaleco delante de un camión de mina', 1100, 1100, '(max-width: 900px) 100vw, 60vw', carga === 'lazy' ? '' : 'fetchpriority="high"');
const COCHE = '<picture><source media="(max-width: 900px)" srcset="/img/cabecera-movil-520.webp 520w, /img/cabecera-movil-900.webp 900w" sizes="100vw"><img src="/img/cabecera-1200.webp" srcset="/img/cabecera-1200.webp 1200w, /img/cabecera-1976.webp 1976w" sizes="130vw" width="1976" height="796" alt="Coche de la autoescuela HGA" fetchpriority="high"></picture>';
const hero = ({ foto, etiqueta, h1, texto, ctas, extra = '', clase = '', migas = '' }) => `<section class="hero oscuro ${clase}">${foto}<div class="caja">${migas}${etiqueta}<h1>${h1}</h1><p class="sub">${texto}</p>${ctas}${extra}</div></section>`;

const RUTA = [['/autoescuela', 'Autoescuela', 'Coche, moto, camión y autobús'], ['/transporte-profesional', 'Transporte profesional', 'CAP y ADR'], ['/formacion-agroganadera', 'Agroganadera', 'Bienestar animal y aplicadores'], ['/prl-itc', 'PRL-ITC', 'Prevención de riesgos']];

const inicio = {
  archivo: 'index', url: '/', centros,
  titulo: 'Autoescuela y formación en Aracena y Calañas (Huelva) | HGA',
  descripcion: 'Autoescuela en Aracena y en Calañas: carné de coche, moto, camión, tráiler y autobús, CAP y ADR en Huelva, formación agroganadera y PRL-ITC. Escríbenos.',
  cuerpo: hero({
    foto: COCHE, etiqueta: '<p class="label">Aracena · Calañas</p>',
    h1: 'Los centros de formación de <em>la Sierra</em> y <em class="oro">el Andévalo</em> para conducir y trabajar',
    texto: 'Autoescuela, transporte profesional, formación agroganadera y PRL-ITC. Cuatro áreas, dos centros y un mismo equipo.',
    ctas: `<div class="fila"><a class="boton aracena" href="/cursos">Ver cursos y precios</a>${centros.map((c) => `<a class="boton claro" href="tel:+34${c.telefono}">${iTel}Llamar a ${c.localidad}</a>`).join('')}</div>`,
    extra: `<ul class="ruta">${RUTA.map(([u, n, d]) => `<li><a href="${u}"><b>${n}</b><span>${d}</span></a></li>`).join('')}</ul>`,
  }) + `${banner}
<section class="seccion"><div class="caja"><div class="head"><p class="label">Formación</p><h2>Qué puedes sacarte con nosotros</h2><p>Desde el primer permiso hasta la formación obligatoria de tu profesión. Entra directo a lo que necesitas.</p></div>${areas}</div></section>

<section class="andevalo oscuro">${MINA('lazy')}<div class="caja"><div>${logoCentro(calanas, ' loading="lazy"', '-negativo')}<h2>La autoescuela Carbajo Gento ya es HGA</h2><p class="sub">Seguimos en Calañas, con todo lo que se imparte en Aracena y el transporte profesional por delante. Ya estamos abiertos.</p>
<ul class="accesos"><li><a href="/transporte-profesional">CAP y ADR</a></li><li><a href="/autoescuela#camion">Camión, tráiler y autobús</a></li><li><a href="/autoescuela">Coche, moto y remolque</a></li></ul>
<div class="fila"><a class="boton calanas" href="${wa(calanas)}" target="_blank" rel="noopener">${iWa}WhatsApp Calañas</a><a class="boton claro" href="/autoescuela-calanas">Ver el centro</a></div></div></div></section>

<section class="seccion suave"><div class="caja"><div class="head"><p class="label">Nuestros centros</p><h2>Elige el que te pille más cerca</h2><p>Los mismos cursos en Aracena y en Calañas. Escribe o llama directamente al tuyo.</p></div><div class="grid-2">${centros.map((c) => tarjetaCentro(c)).join('')}</div></div></section>

<section class="seccion"><div class="caja grid-2 ancha"><div><p class="label">Por qué HGA</p><h2>Formación seria, trato de pueblo</h2><p class="sub">Formamos a conductores y profesionales de toda la comarca. Sabemos que el tiempo de un transportista vale dinero, así que organizamos los cursos para que encajen con el trabajo, no al revés.</p><div class="fila"><a class="boton" href="/nuestros-centros">Conocer los centros</a></div></div>
<ol class="razones"><li><h3>Dos centros, los mismos cursos</h3><p>En Aracena y en Calañas, sin desplazarte a Huelva o Sevilla para sacarte el CAP o renovar el ADR.</p></li><li><h3>Especialistas en transporte</h3><p>Camión, tráiler, autobús, CAP y ADR, con prioridad en el centro de Calañas.</p></li><li><h3>Prácticas a tu horario</h3><p>Los permisos de conducir puedes empezarlos cualquier mes.</p></li><li><h3>Formación bonificable</h3><p>Si eres empresa, gran parte de la formación puede bonificarse. Te ayudamos con la gestión.</p></li></ol></div></section>`,
};

const CORTO = { 'cap-inicial': 'CAP inicial', 'cap-renovacion': 'Renovación', 'cap-ampliacion': 'Ampliación', adr: 'ADR', 'bienestar-animal-transporte': 'Bienestar animal: transporte', 'bienestar-animal-porcino': 'Porcino', 'bienestar-animal-rumiantes': 'Rumiantes', fitosanitarios: 'Fitosanitarios', biocidas: 'Biocidas' };
const saltos = (a) => `<nav class="saltos" aria-label="Ir a un curso">${cursos[a].cursos.map((k) => `<a href="#${k.id}">${CORTO[k.id] || k.nombre}</a>`).join('')}</nav>`;

const autoescuela = {
  archivo: 'autoescuela', url: '/autoescuela', miga: 'Autoescuela', centros,
  titulo: 'Autoescuela en Aracena y Calañas: carnés y precios | HGA',
  descripcion: 'Carné de coche, moto, remolque, camión, tráiler y autobús en Aracena y Calañas (Huelva). Precios orientativos de cada permiso y consultas por WhatsApp.',
  cuerpo: interior({ miga: 'Autoescuela', h1: 'Todos los carnés, de la moto al tráiler', texto: 'Coche, moto, remolque, camión y autobús, en Aracena y en Calañas. Prácticas adaptadas a tu horario, y puedes empezar cualquier mes.', mas: `<nav class="saltos" aria-label="Ir a un carné">${GRUPOS.map(([id, n]) => `<a href="#${id}">${n}</a>`).join('')}<a href="#recuperacion-de-puntos">Recuperar puntos</a></nav>` })
    + `<section class="cuerpo"><div class="caja">${GRUPOS.map(([id, n, cs]) => grupoCursos(n, permisos.filter((k) => cs.includes(k.codigo)), id)).join('')}${grupoCursos('Puntos', cursos.autoescuela.cursos.filter((k) => !k.codigo))}${notaPrecios}</div></section>`,
};

const transporte = {
  archivo: 'transporte-profesional', url: '/transporte-profesional', miga: 'Transporte profesional', centros,
  titulo: 'CAP y ADR en Huelva: cursos en Aracena y Calañas | HGA',
  descripcion: 'CAP inicial, renovación y ampliación, y ADR de mercancías peligrosas en Huelva. Cursos en Aracena y Calañas para conductores profesionales.',
  cuerpo: interior({ miga: 'Transporte profesional', h1: 'CAP y ADR para conductores profesionales', texto: 'La formación que te exige el sector, en Aracena y en Calañas. Clases con casos reales de tacógrafo y tiempos de conducción.', mas: saltos('transporte'), foto: `<div class="foto">${CABINA}</div>` })
    + `<section class="cuerpo"><div class="caja">${grupoCursos('Cursos', cursos.transporte.cursos)}${grupoCursos('Los carnés que van con el CAP', permisos.filter((k) => ['C', 'C+E', 'D'].includes(k.codigo)).map((k) => ({ ...k, id: `con-${k.id}` })))}${notaPrecios}</div></section>`,
};

const agro = {
  archivo: 'formacion-agroganadera', url: '/formacion-agroganadera', miga: 'Formación agroganadera', centros,
  titulo: 'Bienestar animal, fitosanitarios y biocidas en Huelva | HGA',
  descripcion: 'Cursos de bienestar animal en transporte y explotaciones, aplicador de fitosanitarios y biocidas en Aracena y Calañas (Huelva). Precios y próximas fechas.',
  cuerpo: interior({ miga: 'Formación agroganadera', h1: 'La formación que pide el campo', texto: 'Bienestar animal, fitosanitarios y biocidas para ganaderos, agricultores y transportistas de la Sierra y el Andévalo.', mas: saltos('agroganadera') })
    + `<section class="cuerpo"><div class="caja">${grupoCursos('Cursos', cursos.agroganadera.cursos)}${notaPrecios}</div></section>`,
};

const prl = {
  archivo: 'prl-itc', url: '/prl-itc', miga: 'PRL-ITC', centros,
  titulo: 'Cursos PRL-ITC y formación bonificada en Huelva | HGA',
  descripcion: 'Cursos de prevención de riesgos laborales e ITC para empresas en Aracena y Calañas (Huelva). Formación bonificada con FUNDAE: hacemos la gestión.',
  cuerpo: interior({ miga: 'PRL-ITC', h1: 'Prevención a la medida de tu empresa', texto: 'Cada actividad tiene sus riesgos y su normativa. Preparamos el curso según lo que hacéis, en Aracena o en Calañas.', foto: `<div class="foto">${CASCO}</div>` })
    + `<section class="cuerpo"><div class="caja">${grupoCursos('Cursos', cursos.prl.cursos)}</div></section>
<section class="seccion suave" id="bonificada"><div class="caja grid-2 ancha"><div><p class="label">Para empresas</p><h2>Formación bonificada con FUNDAE</h2></div><div><p>Las empresas con trabajadores en plantilla disponen cada año de un crédito para formación. Con él se puede cubrir gran parte del curso, y a veces todo.</p><p>Nos encargamos de la gestión. Sirve para PRL, y también para el CAP, el ADR o los cursos agroganaderos de tu equipo.</p><div class="fila">${botonesWa('tengo una empresa y quiero información sobre formación bonificada.', true)}</div></div></div></section>`,
};

const precios = {
  archivo: 'cursos', url: '/cursos', miga: 'Cursos y precios', centros,
  titulo: 'Cursos y precios en Aracena y Calañas | HGA Formación',
  descripcion: 'Lista de cursos y precios orientativos de HGA en Aracena y Calañas: permisos de conducir, CAP, ADR, bienestar animal, fitosanitarios, biocidas y PRL-ITC.',
  cuerpo: interior({ miga: 'Cursos y precios', h1: 'Todo lo que ofrecemos, con su precio', texto: 'Los mismos cursos en nuestros dos centros. Entra en cada uno para ver qué incluye.', mas: `<nav class="saltos fuera" aria-label="Ir a un área">${AREAS.map(([a]) => `<a href="${cursos[a].url}">${cursos[a].nombre}</a>`).join('')}</nav>` })
    + `<section class="cuerpo"><div class="caja">${['autoescuela', 'transporte', 'agroganadera', 'prl'].map((a) => tabla(a)).join('')}${notaPrecios}</div></section>`,
};

const convos = {
  archivo: 'convocatorias', url: '/convocatorias', miga: 'Convocatorias', centros,
  titulo: 'Próximos cursos de CAP, ADR y agroganaderos en Huelva | HGA',
  descripcion: 'Próximas convocatorias de CAP, ADR, bienestar animal y fitosanitarios en Aracena y Calañas (Huelva). Consulta fechas y reserva plaza por WhatsApp.',
  cuerpo: interior({ miga: 'Convocatorias', h1: 'Próximas convocatorias', texto: 'Los permisos de conducir puedes empezarlos cualquier mes. El resto de cursos sale por grupos.' })
    + `<section class="cuerpo"><div class="caja">${bloqueConvos}</div></section>`,
};

const nuestros = {
  archivo: 'nuestros-centros', url: '/nuestros-centros', miga: 'Nuestros centros', centros,
  titulo: 'Nuestros centros en Aracena y Calañas (Huelva) | HGA',
  descripcion: 'HGA Formación en Aracena (Av. de Andalucía, 47) y HGA Andévalo en Calañas (Calle Don Rodrigo, 12). Teléfono, WhatsApp, correo y cómo llegar.',
  sinCierre: true,
  cuerpo: interior({ miga: 'Nuestros centros', h1: 'Dos centros, el mismo equipo', texto: 'Elige el que te pille más cerca. En los dos encuentras los mismos cursos y te atendemos en persona, por teléfono o por WhatsApp.' })
    + `<section class="cuerpo"><div class="caja">${centros.map((c) => centro(c)).join('')}</div></section>`,
};

const pagAracena = {
  archivo: 'autoescuela-aracena', url: '/autoescuela-aracena', miga: 'Aracena', centros: [aracena],
  titulo: 'Autoescuela en Aracena: carnés, CAP y ADR | HGA Formación',
  descripcion: 'Autoescuela en Aracena, Av. de Andalucía, 47: coche, moto, camión, autobús, CAP, ADR y formación agroganadera. WhatsApp 617 76 23 85.',
  sinCierre: true,
  cuerpo: hero({ foto: COCHE, migas: '<p class="migas"><a href="/">Inicio</a> / <a href="/nuestros-centros">Nuestros centros</a> / Aracena</p>', etiqueta: logoCentro(aracena, '', '-negativo'), h1: 'Tu autoescuela en <em>Aracena</em>', texto: 'Formamos a conductores y profesionales de toda la Sierra de Aracena y Picos de Aroche, sin que tengan que bajar a Huelva o a Sevilla.', ctas: llamadaCentro(aracena) })
    + `<section class="seccion"><div class="caja"><div class="head"><p class="label">Formación</p><h2>Qué puedes sacarte en Aracena</h2></div>${areas}</div></section>
<section class="seccion suave"><div class="caja">${centro(aracena, false)}<p class="otro">¿Te queda más cerca Calañas? <a href="/autoescuela-calanas">${logoCentro(calanas, ' loading="lazy"')}</a></p></div></section>`,
};

const pagCalanas = {
  archivo: 'autoescuela-calanas', url: '/autoescuela-calanas', miga: 'Calañas', centros: [calanas],
  titulo: 'Autoescuela en Calañas: camión, CAP y ADR | HGA Andévalo',
  descripcion: 'Autoescuela en Calañas, Calle Don Rodrigo, 12: camión, tráiler, autobús, CAP, ADR, coche y moto. Ya estamos abiertos. WhatsApp 617 34 06 58.',
  sinCierre: true,
  cuerpo: hero({ clase: 'calanas', foto: MINA(), migas: '<p class="migas"><a href="/">Inicio</a> / <a href="/nuestros-centros">Nuestros centros</a> / Calañas</p>', etiqueta: logoCentro(calanas, '', '-negativo'), h1: 'Tu autoescuela en <em class="oro">Calañas</em>', texto: 'HGA Andévalo nace de la unión de la autoescuela Carbajo Gento con HGA: el trato de siempre en el pueblo y toda la formación de HGA. Ya estamos abiertos.', ctas: llamadaCentro(calanas) })
    + `<section class="seccion"><div class="caja"><div class="head"><p class="label">Formación</p><h2>Qué puedes sacarte en Calañas</h2><p>Todo lo que se imparte en Aracena, con prioridad para el transporte profesional.</p></div>${areas}</div></section>
<section class="seccion suave"><div class="caja grid-2 ancha"><div><p class="label">Transporte profesional</p><h2>¿Quieres trabajar con un camión en la mina?</h2><p class="sub">Prepara el teórico del permiso C en un curso intensivo de 5 días en Calañas, con examen en Aracena. Y sigue con el CAP y el ADR en el mismo centro.</p><div class="fila"><a class="boton" href="/transporte-profesional">Ver CAP y ADR</a><a class="boton linea" href="/autoescuela#camion">Ver carnés de camión</a></div></div><ol class="razones"><li><h3><a href="/autoescuela#permiso-c">Permiso C</a></h3><p>El camión rígido. Es el primer paso.</p></li><li><h3><a href="/autoescuela#permiso-c-e">Permiso C+E</a></h3><p>El tráiler. Se saca después del C.</p></li><li><h3><a href="/transporte-profesional#cap-inicial">CAP inicial</a></h3><p>Si vas a transportar mercancías como profesión.</p></li><li><h3><a href="/transporte-profesional#adr">ADR</a></h3><p>Para llevar combustible, gases o productos químicos.</p></li></ol></div></section>
<section class="seccion"><div class="caja">${centro(calanas, false)}<p class="otro">¿Te queda más cerca Aracena? <a href="/autoescuela-aracena">${logoCentro(aracena, ' loading="lazy"')}</a></p></div></section>`,
};

const preguntas = {
  archivo: 'preguntas-frecuentes', url: '/preguntas-frecuentes', miga: 'Preguntas frecuentes', centros, schema: [faqSchema(faqs)],
  titulo: 'Preguntas frecuentes sobre carnés, CAP y ADR | HGA',
  descripcion: 'Resolvemos las dudas más habituales sobre CAP, ADR, carnés de camión, tasas, bonificación FUNDAE y recuperación de puntos en Aracena y Calañas.',
  cuerpo: interior({ miga: 'Preguntas frecuentes', h1: 'Las dudas que más nos llegan', texto: 'Si no encuentras la tuya, escríbenos por WhatsApp y te la resolvemos.' }) + `<section class="cuerpo"><div class="caja">${faqHtml(faqs)}</div></section>`,
};

const temas = ['Permiso de conducir', 'Camión, tráiler o autobús', 'CAP', 'ADR', 'Formación agroganadera', 'PRL-ITC o formación para mi empresa', 'Recuperación de puntos', 'Otra cosa'];
const contacto = {
  archivo: 'contacto', url: '/contacto', miga: 'Contacto', centros,
  titulo: 'Contacto: autoescuela en Aracena y Calañas | HGA',
  descripcion: 'Contacta con HGA Formación en Aracena (617 76 23 85) o con HGA Andévalo en Calañas (617 34 06 58) por WhatsApp, teléfono o correo.',
  sinCierre: true,
  cuerpo: interior({ miga: 'Contacto', h1: 'Habla con nosotros', texto: 'Lo más rápido es WhatsApp. También puedes llamar, escribir un correo o venir al centro.' })
    + `<section class="cuerpo"><div class="caja"><div class="grid-2">${centros.map((c) => tarjetaCentro(c, { completa: true, h: 'h2' })).join('')}</div></div></section>
<section class="seccion suave"><div class="caja grid-2 ancha"><div><p class="label">Consulta</p><h2>Cuéntanos qué necesitas</h2><p class="sub">Rellena esto y se abrirá WhatsApp con el mensaje ya escrito. Solo tienes que enviarlo. La web no guarda tus datos.</p></div>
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
  cuerpo: interior({ miga: 'Página no encontrada', h1: 'Te has salido de la carretera', texto: 'Esta página no existe o ha cambiado de sitio. Puedes volver al inicio, mirar los cursos o escribirnos.', mas: '<div class="fila"><a class="boton" href="/">Ir al inicio</a><a class="boton linea" href="/cursos">Ver cursos y precios</a></div>' }) + '<div class="hueco-404"></div>',
};

const legalesPag = legales.map((l) => ({ ...l, sinCierre: true, cuerpo: interior({ miga: l.miga, h1: l.miga, texto: l.texto }) + `<section class="cuerpo"><div class="caja"><div class="legal">${l.html}</div></div></section>` }));

export const paginas = [inicio, autoescuela, transporte, agro, prl, precios, convos, nuestros, pagAracena, pagCalanas, preguntas, contacto, ...legalesPag, e404];
