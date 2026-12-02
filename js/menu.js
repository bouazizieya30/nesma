export function initMenu() {
  const nav = document.querySelector(".navbar");
  const liste = document.querySelector(".navbar__list");
  const barre = document.querySelector(".navbar__inner");
  if (!nav || !liste || !barre) {
    return;
  }

  liste.id = "menu-principal";
  liste.dataset.open = "false";
  nav.classList.add("navbar--js");

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "button button--secondary navbar__toggle";
  bouton.textContent = "Menu";
  bouton.setAttribute("aria-expanded", "false");
  bouton.setAttribute("aria-controls", "menu-principal");

  function definir(ouvert) {
    liste.dataset.open = String(ouvert);
    bouton.setAttribute("aria-expanded", String(ouvert));
  }

  bouton.addEventListener("click", () => {
    definir(bouton.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (evenement) => {
    if (evenement.key === "Escape" && bouton.getAttribute("aria-expanded") === "true") {
      definir(false);
      bouton.focus();
    }
  });

  barre.append(bouton);
}
