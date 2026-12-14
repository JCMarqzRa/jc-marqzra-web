// La raíz se calcula desde este módulo para admitir subcarpetas y GitHub Pages.
const raiz = new URL('../', import.meta.url);

export async function cargarComponente(id, archivo, iniciar) {
  const contenedor = document.getElementById(id);
  if (!contenedor) return;

  try {
    const respuesta = await fetch(new URL(`components/${archivo}.html`, raiz));
    if (!respuesta.ok) throw new Error(`No se pudo cargar ${archivo}: ${respuesta.status}`);
    const plantilla = document.createElement('template');
    plantilla.innerHTML = await respuesta.text();
    plantilla.content.querySelectorAll('[data-href]').forEach(enlace => {
      enlace.href = new URL(enlace.dataset.href, raiz).href;
    });
    contenedor.replaceChildren(plantilla.content);
    await iniciar?.(contenedor);
  } catch (error) {
    console.error(error);
  }
}

