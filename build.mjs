// Genera la web en /public a partir de /datos y /src. Sin dependencias: node build.mjs
import { readFileSync as leer, writeFileSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { paginas } from './src/paginas.mjs';
import { documento, DOMINIO } from './src/plantilla.mjs';

rmSync('public', { recursive: true, force: true });
mkdirSync('public', { recursive: true });
cpSync('src/estatico', 'public', { recursive: true });
cpSync('src/js/web.js', 'public/web.js');

const css = leer('src/estilos.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '');
// Los navegadores guardan las imágenes un mes: la huella hace que un logo o mapa cambiado se vea al momento
const huella = (_, f) => `/img/${f}?v=${createHash('md5').update(leer(`src/estatico/img/${f}`)).digest('hex').slice(0, 8)}`;
for (const p of paginas) writeFileSync(`public/${p.archivo}.html`, documento(p, css).replace(/(?<=")\/img\/([\w-]+\.svg)(?=")/g, huella).replace(/\/img\/([\w.-]+x\.webp)/g, huella).replace(/(\d) (kg|kW|cc|CV|€|%|horas|puntos|cuotas)/g, '$1\u00a0$2').replace(/(<h[123][^>]*>[^<]*)PRL-ITC/g, '$1<span class="nowrap">PRL-ITC</span>'));

const indexables = paginas.filter((p) => !p.noindex);
writeFileSync('public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexables.map((p) => `  <url><loc>${DOMINIO}${p.url}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${DOMINIO}/sitemap.xml\n`);
console.log(`${paginas.length} páginas generadas`);
