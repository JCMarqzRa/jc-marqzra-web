// Comportamiento exclusivo de los ajustes y preferencias de lectura.
export function iniciarLector(contenedor) {
  const root = document.documentElement;

  const boton = contenedor.querySelector("#" + "boton-lector");
  const menu = contenedor.querySelector("#" + "menu-lector");
  const cerrar = contenedor.querySelector("#" + "cerrar-lector");

  const temas = contenedor.querySelectorAll(".tema");
  const automatico = contenedor.querySelector("#" + "tema-automatico");

  const reducir = contenedor.querySelector("#" + "reducir-letra");
  const aumentar = contenedor.querySelector("#" + "aumentar-letra");
  const tamanoActual = contenedor.querySelector("#" + "tamano-actual");

  const tipografia = contenedor.querySelector("#" + "tipo-letra");
  const restablecer = contenedor.querySelector("#" + "restablecer-lector");

  const sistema = window.matchMedia("(prefers-color-scheme: dark)");

  let tema = localStorage.getItem("lector-tema") || "auto";
  let tamano = Number(localStorage.getItem("lector-tamano")) || 19;
  let fuente = localStorage.getItem("lector-fuente") || "Georgia";


  // Abrir y cerrar el menú

  function mostrarMenu(visible) {
      menu.hidden = !visible;
      boton.textContent = visible ? "×" : "Aa";
      boton.setAttribute("aria-expanded", String(visible));
  }

  boton.addEventListener("click", () => {
      mostrarMenu(menu.hidden);
  });

  cerrar.addEventListener("click", () => {
      mostrarMenu(false);
  });


  // Guardar preferencias

  function guardar() {
      localStorage.setItem("lector-tema", tema);
      localStorage.setItem("lector-tamano", tamano);
      localStorage.setItem("lector-fuente", fuente);
  }


  // Aplicar los ajustes

  function actualizar() {

      const temaFinal = tema === "auto"
          ? (sistema.matches ? "dark" : "light")
          : tema;

      root.dataset.theme = temaFinal;

      root.style.setProperty("--font-size", tamano + "px");
      root.style.setProperty("--font-family", `"${fuente}", serif`);

      tamanoActual.textContent = tamano + " px";
      tipografia.value = fuente;

      automatico.checked = tema === "auto";

      temas.forEach(b => {
          const activo = b.dataset.theme === temaFinal;
          b.classList.toggle("activo", activo);
          b.setAttribute("aria-pressed", String(activo));
      });

      guardar();
  }


  // Cambiar apariencia

  temas.forEach(b => {
      b.addEventListener("click", () => {
          tema = b.dataset.theme;
          actualizar();
      });
  });


  // Apariencia automática

  automatico.addEventListener("change", () => {
      tema = automatico.checked ? "auto" : root.dataset.theme;
      actualizar();
  });

  sistema.addEventListener("change", () => {
      if (tema === "auto") actualizar();
  });


  // Cambiar tamaño de letra

  reducir.addEventListener("click", () => {
      tamano = Math.max(14, tamano - 1);
      actualizar();
  });

  aumentar.addEventListener("click", () => {
      tamano = Math.min(32, tamano + 1);
      actualizar();
  });


  // Cambiar tipografía

  tipografia.addEventListener("change", () => {
      fuente = tipografia.value;
      actualizar();
  });


  // Restablecer ajustes

  restablecer.addEventListener("click", () => {
      tema = "auto";
      tamano = 19;
      fuente = "Georgia";
      actualizar();
  });


  // Cerrar al pulsar fuera del menú

  document.addEventListener("click", e => {
      if (!menu.contains(e.target) && !boton.contains(e.target)) {
          mostrarMenu(false);
      }
  });

  document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
          mostrarMenu(false);
      }
  });


  // Aplicar preferencias al cargar la página

  actualizar();

}
