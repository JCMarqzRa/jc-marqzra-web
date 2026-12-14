// Comportamiento del pie, después de cargar su HTML.
export function iniciarFooter(contenedor) {
  if (contenedor.dataset.social === 'false') {
    contenedor.querySelector('.social-links')?.remove();
  }

  const year = contenedor.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
}
