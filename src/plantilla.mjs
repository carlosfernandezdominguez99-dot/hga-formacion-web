import { readFileSync } from 'node:fs';
const json = (f) => JSON.parse(readFileSync(new URL(`../datos/${f}.json`, import.meta.url), 'utf8'));
export const { empresa, centros } = json('centros');
export const cursos = json('cursos');
export const convocatorias = json('convocatorias').convocatorias;
export const [aracena, calanas] = centros;
export const DOMINIO = 'https://hgaformacion.es';
// La imagen para compartir usa el dominio que Vercel tenga en producción, para que se vea también antes de conectar el definitivo
const ORIGEN = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : DOMINIO;

export const esc = (t = '') => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const tel = (t) => t.replace(/(\d{3})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4');
export const wa = (c, texto) => `https://wa.me/34${c.telefono}?text=${encodeURIComponent(texto || `Hola, he visto la web de ${c.nombre} y quiero información.`)}`;

const ico = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="${d}"/></svg>`;
export const iWa = ico('M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8.200 8.200 0 0 1-4.200-1.150l-.3-.18-3 .78.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.25-.12-1.450-.72-1.680-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.17-.28.19-.53.06a6.700 6.700 0 0 1-3.350-2.930c-.25-.43.25-.4.72-1.340.08-.16.04-.3-.02-.43l-.75-1.800c-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3-.23.25-.86.85-.86 2.060 0 1.220.88 2.400 1 2.560.13.17 1.750 2.670 4.230 3.740 1.570.68 2.190.74 2.970.62.48-.07 1.450-.6 1.660-1.170.2-.57.2-1.060.14-1.170-.06-.1-.22-.16-.47-.28Z');
export const iTel = ico('M6.600 10.800a15 15 0 0 0 6.600 6.600l2.200-2.200a1 1 0 0 1 1-.25c1.120.37 2.330.57 3.600.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.500a1 1 0 0 1 1 1c0 1.250.2 2.450.57 3.570a1 1 0 0 1-.25 1.020l-2.220 2.210Z');

export const botonesWa = (texto, largo = false) => centros.map((c) =>
  `<a class="boton ${c.id}" href="${wa(c, texto && `Hola, ${texto}`)}" target="_blank" rel="noopener"${largo ? "" : ` aria-label="WhatsApp ${c.localidad}"`}>${iWa}${largo ? 'WhatsApp ' : ''}${c.localidad}</a>`).join('');

export const img = (n, anchos, alt, w, h, sizes, extra = '') =>
  `<img src="/img/${n}-${anchos[0]}.webp" srcset="${anchos.map((a) => `/img/${n}-${a}.webp ${a}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}" ${extra || 'loading="lazy" decoding="async"'}>`;

const MENU = [['/', 'Inicio'], ['/cursos', 'Cursos y precios'], ['/convocatorias', 'Convocatorias'], ['/nuestros-centros', 'Nuestros centros'], ['/preguntas-frecuentes', 'Preguntas frecuentes'], ['/contacto', 'Contacto']];
const DENTRO = { '/autoescuela': '/cursos', '/transporte-profesional': '/cursos', '/formacion-agroganadera': '/cursos', '/prl-itc': '/cursos', '/autoescuela-aracena': '/nuestros-centros', '/autoescuela-calanas': '/nuestros-centros' };
// Tamaño nativo de cada logo: a esta medida sus trazos caen en píxeles enteros y se ven nítidos
// Los logos van ya dibujados para cada densidad de pantalla: con aceleración gráfica, Chrome pinta los SVG pequeños con dientes de sierra
const logo = (f, w, h, alt, extra = '') => `<img src="/img/${f}-1x.webp" srcset="${[1, 1.25, 1.5, 1.75, 2, 3, 4].map((d) => `/img/${f}-${d}x.webp ${d}x`).join(', ')}" width="${w}" height="${h}" alt="${alt}"${extra}>`;
const LOGO = { aracena: ['hga-formacion', 200, 88], calanas: ['hga-andevalo', 200, 84] };
export const logoCentro = (c, extra = '', version = '', alt = c.nombre) => logo(LOGO[c.id][0] + version, LOGO[c.id][1], LOGO[c.id][2], alt, ` class="logo"${extra}`);

// Datos estructurados: una ficha por centro, colgando de la empresa
const idC = (c) => `${DOMINIO}/#${c.id}`;
const ficha = (c) => ({
  '@type': ['EducationalOrganization', 'LocalBusiness'], '@id': idC(c), name: c.nombre,
  description: `Autoescuela y centro de formación en ${c.localidad} (Huelva): permisos de conducir, CAP, ADR, formación agroganadera y PRL-ITC.`,
  url: `${DOMINIO}${urlCentro(c)}`, telephone: `+34${c.telefono}`, email: c.correo, image: `${DOMINIO}/img/og.jpg`,
  logo: `${DOMINIO}/img/${c.id === 'aracena' ? 'hga-formacion' : 'hga-andevalo'}.svg`,
  address: { '@type': 'PostalAddress', streetAddress: c.direccion, addressLocality: c.localidad, postalCode: c.cp, addressRegion: 'Huelva', addressCountry: 'ES' },
  geo: { '@type': 'GeoCoordinates', latitude: c.lat, longitude: c.lon }, hasMap: c.maps,
  parentOrganization: { '@id': `${DOMINIO}/#grupo` }, sameAs: [empresa.instagram, empresa.facebook],
});
export function urlCentro(c) { return c.id === 'aracena' ? '/autoescuela-aracena' : '/autoescuela-calanas'; }
const schema = (p) => {
  const g = [];
  if (p.centros) g.push({ '@type': 'Organization', '@id': `${DOMINIO}/#grupo`, name: 'Grupo HGA', legalName: empresa.razonSocial, taxID: empresa.nif, url: `${DOMINIO}/`, logo: `${DOMINIO}/img/grupo-hga.svg`, sameAs: [empresa.instagram, empresa.facebook, empresa.linkedin] }, ...p.centros.map(ficha));
  if (p.url !== '/' && !p.noindex) g.push({ '@type': 'BreadcrumbList', itemListElement: [['Inicio', '/'], [p.miga, p.url]].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: DOMINIO + u })) });
  if (p.schema) g.push(...p.schema);
  return g.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': g }).replace(/</g, '\\u003c')}</script>` : '';
};

export const cierre = `<section class="banda oscuro"><div class="caja"><div><h2>¿No sabes qué curso necesitas?</h2><p>Cuéntanos tu caso y te decimos exactamente qué te hace falta y cuándo es la próxima convocatoria.</p></div><div class="fila">${botonesWa('no sé qué curso necesito y quiero que me orientéis.', true)}</div></div></section>`;

const pieCentro = (c) => `<div><a class="lc" href="${urlCentro(c)}">${logoCentro(c, ' loading="lazy"')}</a><address>${c.direccion}<br>${c.cp} ${c.localidad} (Huelva)<br><a href="tel:+34${c.telefono}">${tel(c.telefono)}</a><br><a href="mailto:${c.correo}">${c.correo}</a></address></div>`;

export const documento = (p, css) => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(p.titulo)}</title>
<meta name="description" content="${esc(p.descripcion)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${DOMINIO}${p.url}">`}
<meta property="og:type" content="website">
<meta property="og:locale" content="es_ES">
<meta property="og:site_name" content="Grupo HGA">
<meta property="og:title" content="${esc(p.titulo)}">
<meta property="og:description" content="${esc(p.descripcion)}">
<meta property="og:url" content="${DOMINIO}${p.url}">
<meta property="og:image" content="${ORIGEN}/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Grupo HGA: autoescuela y formación en Aracena y Calañas">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#FFFFFF">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
${p.precarga || ''}
<style>${css}</style>
${schema(p)}
<script type="module" src="/web.js"></script>
</head>
<body>
<a class="saltar" href="#contenido">Ir al contenido</a>
<header class="cabecera"><div class="caja">
<a class="marcas" href="/" aria-label="Grupo HGA, inicio">${logo('grupo-hga', 88, 72, 'Grupo HGA')}</a>
<button class="menu-boton" type="button" aria-expanded="false" aria-controls="menu"><span class="txt">Menú</span><i aria-hidden="true"></i></button>
<nav id="menu" aria-label="Principal"><ul>${MENU.map(([u, t]) => `<li><a href="${u}"${u === p.url ? ' aria-current="page"' : u === DENTRO[p.url] ? ' aria-current="true"' : ''}>${t}</a></li>`).join('')}</ul></nav>
<div class="directo" aria-label="WhatsApp directo" role="group">${centros.map((c) => `<a class="boton ${c.id}" href="${wa(c)}" target="_blank" rel="noopener" aria-label="WhatsApp ${c.localidad}">${iWa}${c.localidad}</a>`).join('')}</div>
</div></header>
<main id="contenido">
${p.cuerpo}
${p.sinCierre ? '' : cierre}
</main>
<footer class="pie"><div class="caja">
<div class="cols">
<div>${logo('grupo-hga', 88, 72, 'Grupo HGA', ' class="grupo" loading="lazy"')}<p>Autoescuela, transporte profesional, formación agroganadera y PRL-ITC en Aracena y Calañas.</p></div>
${pieCentro(aracena)}
${pieCentro(calanas)}
<div><h2>Cursos</h2><ul><li><a href="/autoescuela">Autoescuela</a></li><li><a href="/transporte-profesional">CAP y ADR</a></li><li><a href="/formacion-agroganadera">Agroganadera</a></li><li><a href="/prl-itc">PRL-ITC</a></li><li><a href="/convocatorias">Convocatorias</a></li></ul></div>
<div><h2>Síguenos</h2><ul><li><a href="${empresa.instagram}" target="_blank" rel="noopener">Instagram</a></li><li><a href="${empresa.facebook}" target="_blank" rel="noopener">Facebook</a></li><li><a href="${empresa.linkedin}" target="_blank" rel="noopener">LinkedIn</a></li></ul></div>
</div>
<div class="base"><span>${empresa.razonSocial} · NIF\u00a0${empresa.nif}</span><a href="/aviso-legal">Aviso legal</a><a href="/politica-de-privacidad">Política de privacidad</a><a href="/politica-de-cookies">Política de cookies</a></div>
</div></footer>
<nav class="barra" aria-label="WhatsApp de cada centro">${centros.map((c) => `<a class="${c.id}" href="${wa(c)}" target="_blank" rel="noopener" >${iWa}WhatsApp ${c.localidad}</a>`).join('')}</nav>
</body>
</html>
`;
