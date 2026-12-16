// Cabecera compartida y panel de navegación móvil.
export function iniciarHeader(contenedor) {
  const marca = contenedor.querySelector('.brand');
  const boton = contenedor.querySelector('.menu-toggle');
  const menu = contenedor.querySelector('#menu-movil');
  const movil = window.matchMedia('(max-width: 1000px)');
  const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  let cierre;

  function actualizarMarca() {
    marca.textContent = movil.matches
      ? 'J.C. MARQZRA'
      : (contenedor.dataset.title || 'J.C. MARQZRA');
  }

  contenedor.querySelectorAll('nav a').forEach(enlace => {
    if (enlace.href === window.location.href) {
      enlace.setAttribute('aria-current', 'page');
    }
  });

  function cerrar(inmediato = false) {
    if (!menu.open) return;
    clearTimeout(cierre);
    if (inmediato || movimientoReducido.matches) {
      menu.close();
    } else {
      menu.classList.add('menu-saliendo');
      cierre = setTimeout(() => menu.close(), 200);
    }
  }

  boton.addEventListener('click', () => {
    clearTimeout(cierre);
    menu.classList.remove('menu-saliendo');
    menu.showModal();
    boton.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('menu-abierto');
  });

  menu.querySelector('.menu-cerrar').addEventListener('click', () => cerrar());
  menu.addEventListener('cancel', evento => {
    evento.preventDefault();
    cerrar();
  });
  menu.addEventListener('click', evento => {
    if (evento.target === menu) {
      const rect = menu.getBoundingClientRect();
      if (evento.clientX < rect.left || evento.clientX > rect.right) cerrar();
    }
    if (evento.target.closest('a')) cerrar(true);
  });
  menu.addEventListener('close', () => {
    clearTimeout(cierre);
    menu.classList.remove('menu-saliendo');
    boton.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('menu-abierto');
    if (movil.matches) boton.focus();
  });
  movil.addEventListener('change', () => {
    actualizarMarca();
    if (!movil.matches) cerrar(true);
  });
  actualizarMarca();
}
