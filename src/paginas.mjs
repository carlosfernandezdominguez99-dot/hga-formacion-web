import { empresa, centros, cursos, convocatorias, aracena, calanas, esc, tel, wa, iWa, iTel, botonesWa, img, cierre, urlCentro } from './plantilla.mjs';
import { legales } from './legales.mjs';

const hoy = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' });
const horario = (c) => c.horario || 'Escríbenos o llámanos y te decimos cuándo pasarte';

const interior = ({ miga, h1, texto, extra = '', clase = '' }) => `<section class="interior ${clase || 'oscuro'}"><div class="caja"><p class="migas"><a href="/">Inicio</a> / ${miga}</p>${extra}<h1>${h1}</h1><p class="entradilla">${texto}</p>`;
const fin = '</div></section>';

// ---------- piezas ----------
const panel = (c) => `<div class="panel ${c.id}">
<img class="marca" src="/img/${c.id === 'aracena' ? 'hga-formacion-negro' : 'hga-andevalo-negro'}.svg" width="108" height="46" alt="${c.nombre}">
<div><h2 class="sitio">${c.localidad}${c.aviso ? `<span class="aviso">${c.aviso}</span>` : ''}</h2><p class="dir">${c.direccion} · <a href="${urlCentro(c)}">Ver el centro</a></p></div>
<div class="fila"><a class="boton" href="${wa(c)}" target="_blank" rel="noopener" aria-label="WhatsApp ${c.localidad}">${iWa}WhatsApp</a><a class="boton hueco" href="tel:+34${c.telefono}">${iTel}${tel(c.telefono)}</a></div>
</div>`;

const lista = (area, conRes = true) => `<ul class="precios">${cursos[area].cursos.map((k) => `<li><a href="${cursos[area].url}#${k.id}"><span class="n">${k.nombre}${conRes ? `<small>${k.resumen}</small>` : ''}</span><span class="p">${k.precio}</span></a></li>`).join('')}</ul>`;

const tablero = (ks) => `<div class="tablero">${ks.map((k) => `<a href="/autoescuela#${k.id}"><span class="cod${k.codigo.length > 2 ? ' largo' : ''}">${k.codigo}</span><span class="que">${k.resumen}</span><span class="pre">${k.precio}</span></a>`).join('')}</div>`;

const curso = (k) => `<article class="curso${k.codigo ? '' : ' sin'}" id="${k.id}">
${k.codigo ? `<p class="cod${k.codigo.length > 2 ? ' largo' : ''}" aria-hidden="true">${k.codigo}</p>` : ''}
<div><h2>${k.nombre}</h2><p class="res">${k.resumen}</p><p class="tex">${k.texto}</p></div>
<div class="lado"><p class="p">${k.precio}</p>${k.detalles.length ? `<ul>${k.detalles.map((d) => `<li>${d}</li>`).join('')}</ul>` : ''}
<div class="preg">Preguntar por WhatsApp<div class="fila">${botonesWa(`quiero información sobre: ${k.nombre}.`)}</div></div></div>
</article>`;
const fichas = (area) => cursos[area].cursos.map(curso).join('');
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

const mapa = (c) => `<div><a class="mapa" href="${c.maps}" target="_blank" rel="noopener"><img src="/img/mapa-${c.id}.svg" width="800" height="460" alt="Mapa de ${c.localidad} con la situación de ${c.nombre}, en ${c.direccion}" loading="lazy"><span>Abrir en Google Maps</span></a><p class="osm">Mapa: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a></p></div>`;
const datos = (c) => `<dl class="datos"><div><dt>Dirección</dt><dd>${c.direccion}, ${c.cp} ${c.localidad} (Huelva)</dd></div><div><dt>Teléfono</dt><dd><a href="tel:+34${c.telefono}">${tel(c.telefono)}</a></dd></div><div><dt>Correo</dt><dd><a href="mailto:${c.correo}">${c.correo}</a></dd></div><div><dt>Horario</dt><dd>${horario(c)}</dd></div></dl>`;
const acciones = (c) => `<div class="fila"><a class="boton ${c.id}" href="${wa(c)}" target="_blank" rel="noopener">${iWa}WhatsApp ${c.localidad}</a><a class="boton hueco" href="tel:+34${c.telefono}">${iTel}Llamar</a></div>`;
const centro = (c, enlace = true) => `<article class="centro" id="${c.id}"><div><img class="marca" src="/img/${c.id === 'aracena' ? 'hga-formacion' : 'hga-andevalo'}.svg" width="136" height="58" alt="${c.nombre}"><h2>${c.localidad}</h2>${datos(c)}${acciones(c)}${enlace ? `<p style="margin-top:20px"><a class="enlace" href="${urlCentro(c)}">Conocer el centro de ${c.localidad}</a></p>` : ''}</div>${mapa(c)}</article>`;
const llamadaCentro = (c) => `<div class="fila"><a class="boton" href="${wa(c)}" target="_blank" rel="noopener">${iWa}Escribir por WhatsApp</a><a class="boton hueco" href="tel:+34${c.telefono}">${iTel}${tel(c.telefono)}</a></div>`;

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

const inicio = {
  archivo: 'index', url: '/', centros,
  titulo: 'Autoescuela y formación en Aracena y Calañas (Huelva) | HGA',
  descripcion: 'Autoescuela en Aracena y en Calañas: carné de coche, moto, camión, tráiler y autobús, CAP y ADR en Huelva, formación agroganadera y PRL-ITC. Escríbenos.',
  precarga: '<link rel="preload" as="image" type="image/webp" href="/img/coche-hga-640.webp" imagesrcset="/img/coche-hga-640.webp 640w, /img/coche-hga-1000.webp 1000w, /img/coche-hga-1600.webp 1600w" imagesizes="(max-width: 800px) 145vw, 100vw" fetchpriority="high">',
  cuerpo: `<section class="portada oscuro">
<div class="caja"><div class="texto"><h1>Autoescuela y formación profesional en <em class="a">Aracena</em> y <em class="c">Calañas</em></h1>
<p class="entradilla">Desde el carné de coche hasta el CAP, el ADR, el camión o el tráiler. Y también la formación que pide el campo y la que pide tu empresa.</p></div></div>
<div class="foto">${img('coche-hga', [640, 1000, 1600], 'Coche de prácticas de la autoescuela HGA Formación', 1600, 645, '(max-width: 800px) 145vw, 100vw', 'fetchpriority="high"')}</div>
</section>
<section class="paneles" aria-label="Nuestros dos centros">${panel(aracena)}${panel(calanas)}</section>

<section class="seccion"><div class="caja">
<div class="cabeza"><h2>¿Qué carné necesitas?</h2><a class="enlace" href="/cursos">Todos los cursos y precios</a></div>
${tablero(permisos)}
</div></section>

<section class="partido oscuro">
<picture>${img('al-volante', [640, 1000, 1600], 'Conductora al volante de un camión', 1600, 1067, '(max-width: 860px) 100vw, 60vw')}</picture>
<div class="dentro"><h2>CAP y ADR en Huelva, sin irte a la capital</h2><p class="entradilla">Si vives de la carretera, tu tiempo cuenta. Damos toda la formación del conductor profesional en la Sierra y en el Andévalo.</p>
${lista('transporte')}<a class="boton aracena" href="/transporte-profesional">Ver transporte profesional</a></div>
</section>

<section class="seccion"><div class="caja dos">
<div><h2>Formación agroganadera</h2><p class="entradilla">Los certificados obligatorios para trabajar con ganado y aplicar tratamientos.</p>${lista('agroganadera', false)}<a class="enlace" href="/formacion-agroganadera">Ver formación agroganadera</a></div>
<div><h2>PRL-ITC y empresas</h2><p class="entradilla">Prevención de riesgos laborales a la medida de tu actividad. Si tienes una empresa, la formación de tu equipo puede salir bonificada a través de FUNDAE: del papeleo nos encargamos nosotros.</p>${lista('prl')}<p><a class="enlace" href="/prl-itc">Ver PRL-ITC y bonificación</a></p></div>
</div></section>

<section class="seccion suave"><div class="caja"><h2>Próximas convocatorias</h2>${bloqueConvos(3)}</div></section>

<section class="seccion"><div class="caja"><div class="historia">
<div><p class="antetitulo" style="color:var(--ocre)">De la Sierra al Andévalo</p><h2>Carbajo Gento y HGA, ahora juntos en Calañas</h2>
<div class="entradilla"><p>La autoescuela Carbajo Gento, la de siempre en Calañas, se ha unido a HGA. De esa unión nace HGA Andévalo, en la calle Don Rodrigo.</p><p>Se imparte lo mismo que en Aracena, con el transporte profesional por delante: CAP, ADR, camión, tráiler y autobús.</p></div>
<p style="margin-top:26px"><a class="enlace" href="/autoescuela-calanas">Conocer HGA Andévalo</a></p></div>
${img('conductora-cabina', [480, 900], 'Conductora profesional sonriendo desde la cabina de su camión', 900, 945, '(max-width: 860px) 100vw, 45vw').replace('<img ', '<img class="foto-r" ')}
</div>
<div class="motivos"><div><h3>Profesores con oficio</h3><p>Conocen el sector por dentro, no solo el temario del examen.</p></div><div><h3>Horarios que encajan</h3><p>Cursos concentrados para que pierdas los menos días de trabajo posibles.</p></div><div><h3>Pago en cuotas</h3><p>El CAP inicial se puede pagar en tres veces. Pregúntanos por el resto de cursos.</p></div></div>
</div></section>
${cierre}`,
};

const autoescuela = {
  archivo: 'autoescuela', url: '/autoescuela', miga: 'Autoescuela', centros,
  titulo: 'Autoescuela en Aracena y Calañas: carnés y precios | HGA',
  descripcion: 'Carné de coche, moto, remolque, camión, tráiler y autobús en Aracena y Calañas (Huelva). Precios orientativos de cada permiso y consultas por WhatsApp.',
  cuerpo: interior({ miga: 'Autoescuela', h1: 'Todos los carnés, en Aracena y en Calañas', texto: 'Coche, moto, remolque, camión, tráiler y autobús, con vehículos propios y prácticas adaptadas a tu horario. Puedes empezar cualquier mes.' }) + fin
    + `<section class="seccion"><div class="caja">${fichas('autoescuela')}${notaPrecios}</div></section>${cierre}`,
};

const transporte = {
  archivo: 'transporte-profesional', url: '/transporte-profesional', miga: 'Transporte profesional', centros,
  titulo: 'CAP y ADR en Huelva: cursos en Aracena y Calañas | HGA',
  descripcion: 'CAP inicial, renovación y ampliación, y ADR de mercancías peligrosas en Huelva. Cursos en Aracena y Calañas para conductores profesionales.',
  cuerpo: interior({ miga: 'Transporte profesional', h1: 'CAP y ADR para conductores profesionales', texto: 'La formación que te exige el sector, en Aracena y en Calañas. Clases con casos reales de tacógrafo y tiempos de conducción.' }) + fin
    + `<section class="seccion"><div class="caja">${fichas('transporte')}${notaPrecios}</div></section>
<section class="seccion suave"><div class="caja"><div class="cabeza"><h2>Los carnés que van con el CAP</h2><a class="enlace" href="/autoescuela">Ver todos los permisos</a></div>
${tablero(permisos.filter((k) => ['C', 'C+E', 'D'].includes(k.codigo)))}</div></section>
<section class="seccion"><div class="caja"><h2>Próximas convocatorias</h2>${bloqueConvos(4)}</div></section>`,
};

const agro = {
  archivo: 'formacion-agroganadera', url: '/formacion-agroganadera', miga: 'Formación agroganadera', centros,
  titulo: 'Bienestar animal, fitosanitarios y biocidas en Huelva | HGA',
  descripcion: 'Cursos de bienestar animal en transporte y explotaciones, aplicador de fitosanitarios y biocidas en Aracena y Calañas (Huelva). Precios y próximas fechas.',
  cuerpo: interior({ miga: 'Formación agroganadera', h1: 'La formación que pide el campo', texto: 'Bienestar animal, fitosanitarios y biocidas para ganaderos, agricultores y transportistas de la Sierra y el Andévalo.' }) + fin
    + `<section class="seccion"><div class="caja">${fichas('agroganadera')}${notaPrecios}</div></section><section class="seccion suave"><div class="caja"><h2>Próximas convocatorias</h2>${bloqueConvos(4)}</div></section>`,
};

const prl = {
  archivo: 'prl-itc', url: '/prl-itc', miga: 'PRL-ITC', centros,
  titulo: 'Cursos PRL-ITC y formación bonificada en Huelva | HGA',
  descripcion: 'Cursos de prevención de riesgos laborales e ITC para empresas en Aracena y Calañas (Huelva). Formación bonificada con FUNDAE: hacemos la gestión.',
  cuerpo: interior({ miga: 'PRL-ITC', h1: 'Prevención de riesgos a la medida de tu empresa', texto: 'Cada actividad tiene sus riesgos y su normativa. Preparamos el curso según lo que hacéis, en Aracena o en Calañas.' }) + fin
    + `<section class="seccion"><div class="caja">${fichas('prl')}</div></section>
<section class="seccion suave"><div class="caja dos"><div><h2>Formación bonificada con FUNDAE</h2><p class="entradilla">Las empresas con trabajadores en plantilla disponen cada año de un crédito para formación. Con él se puede cubrir gran parte del curso, y a veces todo.</p></div><div><h3>Qué hacemos nosotros</h3><p class="entradilla" style="margin-top:8px">Nos encargamos de la gestión de la bonificación. Sirve para PRL, y también para el CAP, el ADR o los cursos agroganaderos de tu equipo.</p><div class="fila" style="margin-top:24px">${botonesWa('tengo una empresa y quiero información sobre formación bonificada.', true)}</div></div></div></section>`,
};

const bloque = (a) => `<div class="bloque"><h2>${cursos[a].nombre}</h2>${lista(a)}</div>`;
const precios = {
  archivo: 'cursos', url: '/cursos', miga: 'Cursos y precios', centros,
  titulo: 'Cursos y precios en Aracena y Calañas | HGA Formación',
  descripcion: 'Lista de cursos y precios orientativos de HGA en Aracena y Calañas: permisos de conducir, CAP, ADR, bienestar animal, fitosanitarios, biocidas y PRL-ITC.',
  cuerpo: interior({ miga: 'Cursos y precios', h1: 'Cursos y precios', texto: 'Todo lo que impartimos en nuestros dos centros, con su precio orientativo. Entra en cada curso para ver qué incluye.' }) + fin
    + `<section class="seccion"><div class="caja dos"><div>${bloque('autoescuela')}</div><div>${bloque('transporte')}${bloque('agroganadera')}${bloque('prl')}</div></div><div class="caja">${notaPrecios}</div></section>${cierre}`,
};

const convos = {
  archivo: 'convocatorias', url: '/convocatorias', miga: 'Convocatorias', centros,
  titulo: 'Próximos cursos de CAP, ADR y agroganaderos en Huelva | HGA',
  descripcion: 'Próximas convocatorias de CAP, ADR, bienestar animal y fitosanitarios en Aracena y Calañas (Huelva). Consulta fechas y reserva plaza por WhatsApp.',
  cuerpo: interior({ miga: 'Convocatorias', h1: 'Próximas convocatorias', texto: 'Los permisos de conducir puedes empezarlos cualquier mes. El resto de cursos sale por grupos.' }) + fin
    + `<section class="seccion"><div class="caja">${bloqueConvos()}</div></section>
<section class="seccion suave"><div class="caja dos"><div>${bloque('transporte')}</div><div>${bloque('agroganadera')}</div></div></section>`,
};

const nuestros = {
  archivo: 'nuestros-centros', url: '/nuestros-centros', miga: 'Nuestros centros', centros,
  titulo: 'Nuestros centros en Aracena y Calañas (Huelva) | HGA',
  descripcion: 'HGA Formación en Aracena (Av. de Andalucía, 47) y HGA Andévalo en Calañas (Calle Don Rodrigo, 12). Teléfono, WhatsApp, correo y cómo llegar.',
  cuerpo: interior({ miga: 'Nuestros centros', h1: 'Dos centros, el mismo equipo', texto: 'Elige el que te pille más cerca. En los dos encuentras los mismos cursos y te atendemos en persona, por teléfono o por WhatsApp.' }) + fin
    + `<section class="zona-centros"><div class="caja">${centros.map((c) => centro(c)).join('')}</div></section>`,
};

const pagAracena = {
  archivo: 'autoescuela-aracena', url: '/autoescuela-aracena', miga: 'Aracena', centros: [aracena],
  titulo: 'Autoescuela en Aracena: carnés, CAP y ADR | HGA Formación',
  descripcion: 'Autoescuela en Aracena, Av. de Andalucía, 47: coche, moto, camión, autobús, CAP, ADR y formación agroganadera. WhatsApp 617 76 23 85.',
  cuerpo: interior({ miga: '<a href="/nuestros-centros">Nuestros centros</a> / Aracena', clase: 'de-aracena', extra: '<img class="marca" src="/img/hga-formacion-negro.svg" width="130" height="56" alt="HGA Formación">', h1: 'Tu autoescuela en Aracena', texto: 'Formamos a conductores y profesionales de toda la Sierra de Aracena y Picos de Aroche, sin que tengan que bajar a Huelva o a Sevilla.' }) + llamadaCentro(aracena) + fin
    + `<section class="seccion"><div class="caja historia"><div><h2>Qué puedes hacer en Aracena</h2><div class="entradilla"><p>Todos los permisos de conducir, del coche al autobús, con los vehículos de cada carné.</p><p>También CAP, ADR, bienestar animal, fitosanitarios, biocidas y PRL-ITC.</p></div><p style="margin-top:26px"><a class="enlace" href="/cursos">Ver cursos y precios</a></p></div>${img('coche-hga', [640, 1000, 1600], 'Coche de prácticas rotulado de HGA Formación', 1600, 645, '(max-width: 860px) 165vw, 75vw').replace('<img ', '<img class="foto-r" style="aspect-ratio:1.5;object-position:80% 50%" ')}</div></section>
<section class="suave"><div class="caja">${centro(aracena, false)}</div></section>
<section class="cierre"><div class="caja"><div><h2>¿Te queda más cerca Calañas?</h2><p>En HGA Andévalo se imparten los mismos cursos.</p></div><a class="boton calanas" href="/autoescuela-calanas">Ver el centro de Calañas</a></div></section>`,
};

const pagCalanas = {
  archivo: 'autoescuela-calanas', url: '/autoescuela-calanas', miga: 'Calañas', centros: [calanas],
  titulo: 'Autoescuela en Calañas: camión, CAP y ADR | HGA Andévalo',
  descripcion: 'Autoescuela en Calañas, Calle Don Rodrigo, 12: camión, tráiler, autobús, CAP, ADR, coche y moto. Ya estamos abiertos. WhatsApp 617 34 06 58.',
  cuerpo: interior({ miga: '<a href="/nuestros-centros">Nuestros centros</a> / Calañas', clase: 'de-calanas', extra: '<img class="marca" src="/img/hga-andevalo-negro.svg" width="134" height="56" alt="HGA Andévalo"><p class="aviso">Ya estamos abiertos</p>', h1: 'Tu autoescuela en Calañas', texto: 'HGA Andévalo nace de la unión de la autoescuela Carbajo Gento con HGA: el trato de siempre en el pueblo y toda la formación de HGA.' }) + llamadaCentro(calanas) + fin
    + `<section class="seccion"><div class="caja historia"><div><h2>Especialistas en transporte profesional</h2><div class="entradilla"><p>Camión, tráiler, autobús, CAP y ADR son nuestra prioridad en Calañas. Y si lo que buscas es el carné de coche o de moto, la formación agroganadera o la PRL-ITC, también la tienes aquí.</p><p>¿Estás pensando en trabajar con un camión en la mina? Prepara el teórico del permiso C en un curso intensivo de 5 días en Calañas, con examen en Aracena.</p></div><p style="margin-top:26px"><a class="enlace" href="/transporte-profesional">Ver CAP y ADR</a></p></div>${img('conductora-camiones', [640, 1200], 'Trabajadora con casco delante de varios camiones de obra', 1200, 800, '(max-width: 860px) 100vw, 45vw').replace('<img ', '<img class="foto-r" style="aspect-ratio:1.35" ')}</div></section>
<section class="suave"><div class="caja">${centro(calanas, false)}</div></section>
<section class="cierre"><div class="caja"><div><h2>¿Te queda más cerca Aracena?</h2><p>En HGA Formación se imparten los mismos cursos.</p></div><a class="boton aracena" href="/autoescuela-aracena">Ver el centro de Aracena</a></div></section>`,
};

const preguntas = {
  archivo: 'preguntas-frecuentes', url: '/preguntas-frecuentes', miga: 'Preguntas frecuentes', centros, schema: [faqSchema(faqs)],
  titulo: 'Preguntas frecuentes sobre carnés, CAP y ADR | HGA',
  descripcion: 'Resolvemos las dudas más habituales sobre CAP, ADR, carnés de camión, tasas, bonificación FUNDAE y recuperación de puntos en Aracena y Calañas.',
  cuerpo: interior({ miga: 'Preguntas frecuentes', h1: 'Las dudas que más nos llegan', texto: 'Si no encuentras la tuya, escríbenos por WhatsApp y te la resolvemos.' }) + fin + `<section class="seccion"><div class="caja">${faqHtml(faqs)}</div></section>${cierre}`,
};

const temas = ['Permiso de conducir', 'Camión, tráiler o autobús', 'CAP', 'ADR', 'Formación agroganadera', 'PRL-ITC o formación para mi empresa', 'Recuperación de puntos', 'Otra cosa'];
const contacto = {
  archivo: 'contacto', url: '/contacto', miga: 'Contacto', centros,
  titulo: 'Contacto: autoescuela en Aracena y Calañas | HGA',
  descripcion: 'Contacta con HGA Formación en Aracena (617 76 23 85) o con HGA Andévalo en Calañas (617 34 06 58) por WhatsApp, teléfono o correo.',
  cuerpo: interior({ miga: 'Contacto', h1: 'Habla con nosotros', texto: 'Lo más rápido es WhatsApp. También puedes llamar, escribir un correo o venir al centro.' }) + fin
    + `<section class="zona-centros"><div class="caja">${centros.map((c) => centro(c, false)).join('')}</div></section>
<section class="seccion suave"><div class="caja dos"><div><h2>Prepara tu consulta</h2><p class="entradilla">Rellena esto y se abrirá WhatsApp con el mensaje ya escrito. Solo tienes que enviarlo. La web no guarda tus datos.</p></div>
<form class="formulario" id="consulta">
<fieldset class="campo"><legend>¿A qué centro escribes?</legend><div class="opciones">${centros.map((c, i) => `<label class="${i ? 'c' : 'a'}"><input type="radio" name="centro" value="${c.telefono}" required>${c.localidad}</label>`).join('')}</div></fieldset>
<div class="campo"><label for="tema">¿Qué te interesa?</label><select id="tema" name="tema">${temas.map((t) => `<option>${t}</option>`).join('')}</select></div>
<div class="campo"><label for="nombre">Tu nombre (opcional)</label><input id="nombre" name="nombre" type="text" autocomplete="given-name"></div>
<div class="campo"><label for="mensaje">Tu consulta (opcional)</label><textarea id="mensaje" name="mensaje" rows="4"></textarea></div>
<div><button class="boton" type="submit">${iWa}Abrir WhatsApp</button></div>
<p class="osm">Más información en la <a href="/politica-de-privacidad">política de privacidad</a>.</p>
</form></div></section>`,
};

const e404 = {
  archivo: '404', url: '/404', miga: 'Página no encontrada', noindex: true,
  titulo: 'Página no encontrada | HGA', descripcion: 'Esta página no existe o ha cambiado de sitio.',
  cuerpo: interior({ miga: 'Página no encontrada', h1: 'Esta página no existe o ha cambiado de sitio', texto: 'Puedes volver al inicio, mirar los cursos o escribirnos directamente.' }) + '<div class="fila"><a class="boton aracena" href="/">Ir al inicio</a><a class="boton calanas" href="/cursos">Ver cursos y precios</a></div>' + fin,
};

const legalesPag = legales.map((l) => ({ ...l, cuerpo: interior({ miga: l.miga, h1: l.miga, texto: l.texto }) + fin + `<section class="seccion"><div class="caja"><div class="legal">${l.html}</div></div></section>` }));

export const paginas = [inicio, autoescuela, transporte, agro, prl, precios, convos, nuestros, pagAracena, pagCalanas, preguntas, contacto, ...legalesPag, e404];
