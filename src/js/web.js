// Menú en móvil
const boton = document.querySelector('.menu-boton');
const menu = document.getElementById('menu');
if (boton && menu) {
  const abrir = (si) => {
    menu.classList.toggle('abierto', si);
    boton.setAttribute('aria-expanded', String(si));
    boton.querySelector('.txt').textContent = si ? 'Cerrar' : 'Menú';
  };
  boton.addEventListener('click', () => abrir(!menu.classList.contains('abierto')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('abierto')) { abrir(false); boton.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (!menu.contains(e.target) && !boton.contains(e.target)) abrir(false);
  });
}

// Las convocatorias ya empezadas se ocultan solas, aunque nadie actualice la web
const hoy = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Madrid' });
document.querySelectorAll('[data-convocatorias]').forEach((zona) => {
  const filas = [...zona.querySelectorAll('[data-inicio]')];
  filas.filter((f) => f.dataset.inicio < hoy).forEach((f) => f.remove());
  if (!zona.querySelector('[data-inicio]')) {
    zona.querySelector('.convos')?.remove();
    zona.querySelector('.convo-generica')?.removeAttribute('hidden');
  }
});

// Consulta: prepara el mensaje y lo abre en WhatsApp. La web no guarda ni envía nada.
const consulta = document.getElementById('consulta');
if (consulta) {
  consulta.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(consulta);
    const nombre = (d.get('nombre') || '').trim();
    const mensaje = (d.get('mensaje') || '').trim();
    const texto = `Hola${nombre ? `, soy ${nombre}` : ''}. Me interesa: ${d.get('tema')}.${mensaje ? ` ${mensaje}` : ''}`;
    window.open(`https://wa.me/34${d.get('centro')}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener');
  });
}
