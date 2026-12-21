// Vehículos dibujados a mano en SVG, todos a la misma escala y mirando a la derecha.
// Colores: --chapa (carrocería), --marca (franja y logotipo).
const N = '#1D1A20';
const rueda = (x, r = 24, y = 200 - r) => `<g class="rueda" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${r}" fill="${N}"/><circle cx="${x}" cy="${y}" r="${r * 0.52}" fill="#E4E9EA"/><path d="M${x - r * 0.42} ${y}h${r * 0.84}M${x} ${y - r * 0.42}v${r * 0.84}" stroke="#8C979A" stroke-width="${r * 0.14}"/></g>`;
const hueco = (x, r = 29, y = 176) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${N}"/>`;
const logo = (x, y, h) => `<image href="/img/simbolo.svg" x="${x}" y="${y}" width="${h * 0.632}" height="${h}"/>`;
const V = '#28333A';
const brillo = '#5B6D75';

const coche = (x = 0) => `<g transform="translate(${x} 0)">
<path fill="var(--chapa)" d="M8 178V142q0-14 13-18l50-9 40-37q8-7 20-7h74q12 0 22 8l46 37 38 8q17 4 17 20v28q0 6-7 6H15q-7 0-7-6Z"/>
<path fill="var(--marca)" d="M8 158h310v14q0 12-7 12H15q-7 0-7-7Z"/>
<path fill="${V}" d="m88 114 31-29q5-4 13-4h26v33Zm80-33h34q9 0 15 5l35 28h-84Z"/>
<path fill="${brillo}" d="m112 114 28-33h12l-28 33Zm84 0 20-24 8 6-15 18Z"/>
<path fill="#F5B004" d="M300 132h16q2 4 2 12h-14Z"/><path fill="#D8452E" d="M8 136h11v12H8Z"/>
<path fill="${N}" opacity=".35" d="M196 126h18v4h-18Zm-78 0h18v4h-18Z"/>
${logo(152, 120, 32)}${hueco(74)}${hueco(256)}${rueda(74)}${rueda(256)}</g>`;

const remolque = (x, w, alto) => `<g transform="translate(${x} 0)">
<path fill="${N}" d="M${w - 4} 164h54v7h-54Z"/>
<path fill="var(--chapa)" d="M0 ${168 - alto}q0-7 7-7h${w - 14}q7 0 7 7v${alto}q0 6-6 6H6q-6 0-6-6Z"/>
<path fill="var(--marca)" d="M0 150h${w}v18q0 6-6 6H6q-6 0-6-6Z"/>
<path fill="#D8452E" d="M0 132h7v13H0Z"/></g>`;

const cabina = (x) => `<g transform="translate(${x} 0)">
<path fill="var(--chapa)" d="M0 176V40q0-10 10-10h58q14 0 18 13l20 64q3 8 3 17v46q0 6-6 6Z"/>
<path fill="var(--marca)" d="M0 140h109v24q0 12-6 12H0Z"/>
<path fill="${V}" d="M22 50h42q6 0 8 6l15 50H22Z"/><path fill="${brillo}" d="m34 106 24-56h9l-24 56Z"/>
<path fill="${N}" d="M96 60h8v32h-8Z"/><path fill="#F5B004" d="M96 146h13v13H96Z"/>
<path fill="${N}" opacity=".35" d="M22 118h18v5H22Z"/></g>`;

const caja = (x, w, y = 14) => `<path fill="var(--chapa)" d="M${x} ${y + 7}q0-7 7-7h${w - 14}q7 0 7 7v${150 - y}H${x}Z"/><path fill="var(--marca)" d="M${x} 138h${w}v19H${x}Z"/><path fill="${N}" d="M${x} 157h${w + 12}v14H${x}Z"/>${Array.from({ length: Math.floor(w / 52) - 1 }, (_, i) => `<path stroke="#1D1A20" stroke-opacity=".1" stroke-width="3" d="M${x + (i + 1) * w / Math.floor(w / 52)} ${y + 8}v${120 - y}"/>`).join('')}`;

const moto = (carenado) => `
<path fill="none" stroke="${N}" stroke-width="9" stroke-linecap="round" d="m46 164 62-8M196 164 164 88"/>
<path fill="${N}" d="m92 126 56-4 14 34-20 18H98l-16-18Z"/><path fill="#8C979A" d="M104 138h32v8h-32Zm0 14h32v8h-32Z"/>
<path fill="${N}" d="M30 98q26-2 46 8l34 4-4 14-46-3q-20-6-32-15Z"/>
<path fill="var(--chapa)" d="M98 110q6-26 34-28h30q8 0 10 8l4 18q-14 18-40 20h-24q-14-2-14-18Z"/>
<path fill="var(--marca)" d="M99 112h76q-14 16-40 17h-22q-13-2-14-17Z"/>
${carenado ? `<path fill="var(--chapa)" d="M154 78q20-16 34 6l14 28q-4 22-30 28l-14-22Z"/><path fill="${V}" d="m152 80 14-26q16 6 22 28Z"/>` : `<path fill="var(--chapa)" d="m172 84 16 2q8 6 8 16l-18 4Z"/>`}
<path fill="none" stroke="${N}" stroke-width="7" stroke-linecap="round" d="m166 84-8-20-20-3"/>
<path fill="#F5B004" d="M188 90q10 2 10 12h-9Z"/><path fill="#D8452E" d="M26 96h9v9h-9Z"/>
${rueda(46, 36)}${rueda(196, 36)}`;

const ventanas = [28, 92, 156, 220, 284].map((x) => `<rect x="${x}" y="46" width="56" height="50" rx="5" fill="${V}"/><path fill="${brillo}" d="m${x + 14} 96 20-50h9l-20 50Z"/>`).join('');

export const vehiculos = {
  B: { w: 326, s: coche() },
  A1: { w: 236, s: moto(false) },
  A2: { w: 236, s: moto(false) },
  A: { w: 236, s: moto(true) },
  B96: { w: 510, s: remolque(0, 130, 46) + rueda(65, 20) + coche(178) },
  'B+E': { w: 590, s: remolque(0, 208, 92) + rueda(84, 21) + rueda(130, 21) + coche(256) },
  C: { w: 360, s: caja(0, 238) + logo(98, 40, 70) + cabina(246) + rueda(60, 27) + rueda(120, 27) + rueda(302, 27) },
  'C+E': { w: 640, s: caja(0, 500, 4) + logo(222, 30, 80) + `<path fill="${N}" d="M440 157h110v14H440Z"/>` + cabina(526) + [56, 114, 172, 470, 584].map((x) => rueda(x, 27)).join('') },
  D: { w: 476, s: `<path fill="var(--chapa)" d="M0 40q0-16 16-16h404q22 0 28 20l22 70q2 8 2 14v42q0 8-8 8H8q-8 0-8-8Z"/><path fill="var(--marca)" d="M0 136h472v34q0 8-8 8H8q-8 0-8-8Z"/>${ventanas}<rect x="350" y="46" width="42" height="122" rx="5" fill="${V}"/><path stroke="${brillo}" stroke-width="4" d="M371 48v118"/><path fill="${V}" d="M404 46h16q8 0 10 7l16 53h-42Z"/><path fill="#F5B004" d="M456 144h16v13h-16Z"/><path fill="#D8452E" d="M0 118h8v14H0Z"/>${hueco(92, 32, 174)}${hueco(304, 32, 174)}${rueda(92, 27)}${rueda(304, 27)}` },
  casco: { w: 250, s: `<path fill="var(--marca)" d="M28 160q0-104 97-104t97 104Z"/><path fill="var(--chapa)" d="M103 160V52q0-8 8-8h28q8 0 8 8v108Z"/><path fill="${N}" opacity=".16" d="M66 160q0-56 22-84l8 5q-18 30-18 79Zm118 0q0-56-22-84l-8 5q18 30 18 79Z"/><rect x="8" y="156" width="234" height="22" rx="11" fill="${N}"/>` },
  puntos: { w: 290, s: `<rect x="6" y="22" width="278" height="172" rx="18" fill="var(--chapa)"/><path fill="var(--marca)" d="M6 62V40q0-18 18-18h242q18 0 18 18v22Z"/><rect x="28" y="82" width="70" height="88" rx="10" fill="#D5DDDF"/><circle cx="63" cy="112" r="16" fill="${V}"/><path fill="${V}" d="M35 170q0-34 28-34t28 34Z"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${130 + (i % 4) * 38}" cy="${106 + Math.floor(i / 4) * 40}" r="13" fill="${i < 4 ? '#29ACBE' : 'none'}" stroke="${i < 4 ? '#29ACBE' : '#8C979A'}" stroke-width="4"${i < 4 ? '' : ' stroke-dasharray="6 5"'}/>`).join('')}` },
  tractor: { w: 300, s: `<path fill="${V}" d="M74 24h92l14 84H66Z"/><path fill="${brillo}" d="m96 108 30-84h14l-30 84Z"/><path fill="var(--marca)" d="M62 14q0-6 6-6h106q6 0 7 6l1 12H62Z"/><path fill="var(--chapa)" d="M54 104h122l92 6q14 2 14 16v36H54Z"/><path fill="var(--marca)" d="M176 136h106v20H176Z"/><path fill="${N}" d="M214 64h9v46h-9ZM60 156h210v12H60Z"/><path fill="#F5B004" d="M270 116h11v14h-11Z"/><path fill="var(--marca)" d="M28 118q14-40 62-40 44 2 58 44l-10 6Q90 78 38 124Z"/>${rueda(86, 58)}${rueda(240, 34)}` },
};
export const vehiculo = (k, clase = '') => `<svg class="vehiculo ${clase}" viewBox="0 0 ${vehiculos[k].w} 202" style="--w:${vehiculos[k].w}" aria-hidden="true">${vehiculos[k].s}</svg>`;
