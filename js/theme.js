const CLE = "nesma-theme";

function appliquer(theme) {
  document.documentElement.dataset.theme = theme;
}

function themeInitial() {
  try {
    const sauve = localStorage.getItem(CLE);
    if (sauve === "dark" || sauve === "light") {
      return sauve;
    }
  } catch (erreur) {
    // localStorage indisponible : on continue sans mémoire
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function initTheme() {
  const barre = document.querySelector(".navbar__inner");
  if (!barre) {
    return;
  }

  let theme = themeInitial();
  appliquer(theme);

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "button button--secondary";
  bouton.textContent = "Mode sombre";
  bouton.setAttribute("aria-pressed", String(theme === "dark"));

  bouton.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    appliquer(theme);
    bouton.setAttribute("aria-pressed", String(theme === "dark"));
    try {
      localStorage.setItem(CLE, theme);
    } catch (erreur) {
      // on ignore : le thème marche quand même pour cette page
    }
  });

  barre.append(bouton);
}