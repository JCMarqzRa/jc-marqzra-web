const boton = document.getElementById("boton-lector");
const menu = document.getElementById("menu-lector");

boton.addEventListener("click", () => {
    menu.hidden = !menu.hidden;
    boton.textContent = menu.hidden ? "Aa" : "×";
    boton.setAttribute("aria-expanded", String(!menu.hidden));
});
