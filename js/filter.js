const CATEGORIES = [
  { id: "toutes", label: "Toutes" },
  { id: "mer", label: "Mer" },
  { id: "nature", label: "Nature" },
  { id: "culture", label: "Culture" },
  { id: "detente", label: "Détente" },
];

export function initFilter() {
  const liste = document.getElementById("liste");
  const compteur = document.getElementById("compteur");
  if (!liste || !compteur) {
    return;
  }

  const cartes = liste.querySelectorAll(".destination");

  const groupe = document.createElement("div");
  groupe.className = "filters";
  groupe.setAttribute("role", "group");
  groupe.setAttribute("aria-label", "Filtrer par catégorie");

  function filtrer(categorie) {
    let visibles = 0;
    cartes.forEach((element) => {
      const carte = element.querySelector(".card");
      const afficher = categorie === "toutes" || carte.dataset.categorie === categorie;
      element.hidden = !afficher;
      if (afficher) {
        visibles += 1;
      }
    });
    compteur.textContent = `${visibles} ${visibles > 1 ? "destinations" : "destination"}`;
  }

  CATEGORIES.forEach((categorie) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "button button--secondary";
    bouton.textContent = categorie.label;
    bouton.dataset.categorie = categorie.id;
    bouton.setAttribute("aria-pressed", String(categorie.id === "toutes"));

    bouton.addEventListener("click", () => {
      groupe.querySelectorAll("button").forEach((autre) => {
        autre.setAttribute("aria-pressed", String(autre === bouton));
      });
      filtrer(categorie.id);
    });

    groupe.append(bouton);
  });

  compteur.before(groupe);
}