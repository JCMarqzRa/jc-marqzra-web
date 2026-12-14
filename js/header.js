// Comportamiento de la cabecera, después de cargar su HTML.
export function iniciarHeader(contenedor) {
  const marca = contenedor.querySelector('.brand');
  if (contenedor.dataset.title) marca.textContent = contenedor.dataset.title;

  contenedor.querySelectorAll('nav a').forEach(enlace => {
    if (enlace.href === window.location.href) {
      enlace.setAttribute('aria-current', 'page');
    }
  });
}
