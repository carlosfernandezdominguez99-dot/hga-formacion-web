import { empresa, aracena, calanas, tel } from './plantilla.mjs';

const titular = `<ul><li>Titular: ${empresa.razonSocial}</li><li>NIF: ${empresa.nif}</li><li>Domicilio: ${aracena.direccion}, ${aracena.cp} ${aracena.localidad} (Huelva)</li><li>Teléfonos: <a href="tel:+34${aracena.telefono}">${tel(aracena.telefono)}</a> (Aracena) y <a href="tel:+34${calanas.telefono}">${tel(calanas.telefono)}</a> (Calañas)</li><li>Correo: <a href="mailto:${aracena.correo}">${aracena.correo}</a></li></ul>`;
const ext = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const actualizado = '<p>Última actualización: diciembre de 2026.</p>';

export const legales = [
  {
    archivo: 'aviso-legal', url: '/aviso-legal', miga: 'Aviso legal', titulo: 'Aviso legal | HGA Formación',
    descripcion: `Aviso legal de la web de ${empresa.razonSocial}, titular de HGA Formación (Aracena) y HGA Andévalo (Calañas).`,
    texto: 'Quién está detrás de esta web y en qué condiciones puedes usarla.',
    html: `<h2>Titular de la web</h2><p>En cumplimiento de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico, estos son los datos del titular de hgaformacion.es:</p>${titular}
<p>HGA Formación (Aracena) y HGA Andévalo (Calañas) son los nombres comerciales de los dos centros de la empresa.</p>
<h2>Para qué sirve esta web</h2><p>Es una web informativa sobre los cursos, los permisos de conducir y los centros de HGA. Aquí no se contrata ni se paga nada: las matrículas y los pagos se gestionan directamente con cada centro.</p>
<h2>Precios y fechas</h2><p>Los precios son orientativos y pueden cambiar. El importe final, las tasas incluidas, las fechas y las condiciones de cada curso son los que te confirme el centro antes de matricularte.</p>
<h2>Uso de la web</h2><p>Puedes navegar libremente. Te pedimos que hagas un uso lícito de los contenidos y que no intentes dañar el sitio ni impedir su funcionamiento.</p>
<h2>Propiedad intelectual</h2><p>Los textos, el diseño, los logotipos y las marcas HGA pertenecen a ${empresa.razonSocial} o se usan con autorización. No se pueden reproducir con fines comerciales sin permiso. Los mapas usan datos de ${ext('https://www.openstreetmap.org/copyright', '© colaboradores de OpenStreetMap')}, disponibles bajo licencia ODbL.</p>
<h2>Responsabilidad y enlaces</h2><p>Procuramos que la información esté al día, pero puede contener errores. Si ves alguno, avísanos. La web enlaza a servicios de terceros, como WhatsApp, Google Maps o redes sociales, que tienen sus propias condiciones y de cuyo contenido no respondemos.</p>
<h2>Ley aplicable</h2><p>Este aviso se rige por la ley española. Si surge un conflicto, serán competentes los juzgados que correspondan según la normativa; en el caso de consumidores, los de su domicilio.</p>${actualizado}`,
  },
  {
    archivo: 'politica-de-privacidad', url: '/politica-de-privacidad', miga: 'Política de privacidad', titulo: 'Política de privacidad | HGA Formación',
    descripcion: `Cómo trata tus datos ${empresa.razonSocial} cuando nos escribes por WhatsApp, por correo o nos llamas.`,
    texto: 'Qué hacemos con tus datos cuando nos contactas.',
    html: `<h2>Responsable de tus datos</h2>${titular}
<h2>Qué datos tratamos</h2><p>Esta web no tiene registro de usuarios ni guarda lo que escribes en ella. El formulario de contacto solo prepara un mensaje en tu dispositivo y abre WhatsApp para que lo envíes tú.</p><p>Si nos escribes por WhatsApp o por correo, o nos llamas, tratamos los datos que nos des: normalmente tu nombre, tu teléfono o correo y tu consulta.</p>
<h2>Para qué los usamos</h2><ul><li>Responder a tu consulta e informarte de cursos, precios y fechas.</li><li>Gestionar tu matrícula, si decides apuntarte. En ese caso el centro te dará la información específica sobre esos datos.</li></ul><p>No te enviaremos publicidad si no nos has dado tu permiso.</p>
<h2>Con qué base legal</h2><p>Tratamos tus datos para atender lo que nos pides, incluidas las gestiones previas a una posible matrícula, y con el consentimiento que das al contactarnos por iniciativa propia.</p>
<h2>Cuánto tiempo los guardamos</h2><p>El necesario para atender tu consulta y, si te matriculas, mientras dure la relación y los plazos que marque la ley. Después se eliminan.</p>
<h2>Quién más puede tratarlos</h2><p>No vendemos ni cedemos tus datos, salvo obligación legal. Intervienen proveedores que nos prestan servicio:</p><ul><li>Vercel Inc., que aloja la web y procesa datos técnicos de conexión, como la dirección IP, para servir las páginas y mantener la seguridad.</li><li>Google, que gestiona nuestro correo electrónico.</li><li>WhatsApp (Meta), si eliges ese canal, según su propia ${ext('https://www.whatsapp.com/legal/privacy-policy-eea', 'política de privacidad')}.</li></ul><p>Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo, con las garantías que exige el Reglamento General de Protección de Datos.</p>
<h2>Tus derechos</h2><p>Puedes pedirnos acceder a tus datos, corregirlos, borrarlos, limitar su uso, llevártelos u oponerte a que los tratemos, y retirar tu consentimiento cuando quieras. Escríbenos a <a href="mailto:${aracena.correo}">${aracena.correo}</a> o a la dirección postal de arriba. Si crees que no hemos atendido bien tu petición, puedes reclamar ante la ${ext('https://www.aepd.es', 'Agencia Española de Protección de Datos')}.</p>${actualizado}`,
  },
  {
    archivo: 'politica-de-cookies', url: '/politica-de-cookies', miga: 'Política de cookies', titulo: 'Política de cookies | HGA Formación',
    descripcion: 'Esta web no usa cookies propias ni de terceros. Te explicamos por qué no ves un aviso de cookies.',
    texto: 'Esta web no usa cookies.',
    html: `<h2>Por qué no ves un aviso</h2><p>Las cookies son pequeños archivos que una web guarda en tu dispositivo. Esta web no instala cookies, ni propias ni de terceros, y tampoco usa herramientas publicitarias ni de seguimiento. Por eso no te pedimos que aceptes nada.</p>
<h2>Enlaces a otros servicios</h2><p>Los mapas son imágenes alojadas en nuestra propia web. Si pulsas en «Abrir en Google Maps», en un botón de WhatsApp o en nuestras redes sociales, pasas a un servicio externo que puede usar sus propias cookies. Consulta la política de cada servicio en su web.</p>
<h2>Si esto cambia</h2><p>Si algún día añadimos cookies que necesiten tu permiso, te lo preguntaremos antes de instalarlas y actualizaremos esta página.</p>
<h2>Responsable</h2>${titular}${actualizado}`,
  },
];
