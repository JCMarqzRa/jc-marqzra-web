// Punto de entrada: conecta los componentes con su comportamiento.
import { cargarComponente } from './components.js';
import { iniciarHeader } from './header.js';
import { iniciarFooter } from './footer.js';

await Promise.all([
  cargarComponente('header-container', 'header', iniciarHeader),
  cargarComponente('footer-container', 'footer', iniciarFooter),
  cargarComponente('lector-container', 'lector', async contenedor => {
    const { iniciarLector } = await import('./lector.js');
    iniciarLector(contenedor);
  })
]);
