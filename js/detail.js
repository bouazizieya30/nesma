const CATEGORIES = {
  mer: "Mer",
  nature: "Nature",
  culture: "Culture",
  detente: "Détente",
};

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

function afficherErreur() {
  document.getElementById("d-nom").textContent = "Destination introuvable";
  document.getElementById("d-resume").textContent =
    "Cette destination n’existe pas. Retournez à la liste pour en choisir une autre.";
}

async function charger() {
  try {
    const reponse = await fetch("data/destinations.json");
    if (!reponse.ok) {
      throw new Error("Fichier introuvable");
    }
    const destinations = await reponse.json();
    const d = destinations.find((element) => element.id === id);

    if (!d) {
      afficherErreur();
      return;
    }

    document.title = `${d.nom} – NESMA`;
    document.getElementById("d-fil").textContent = d.nom;
    document.getElementById("d-categorie").textContent = CATEGORIES[d.categorie] || d.categorie;
    document.getElementById("d-nom").textContent = d.nom;
    document.getElementById("d-resume").textContent = d.resume;
    document.getElementById("d-description").textContent = d.description;
    document.getElementById("d-region").textContent = d.region;
    document.getElementById("d-periode").textContent = d.periode;
    document.getElementById("d-duree").textContent = d.duree;
  } catch (erreur) {
    afficherErreur();
  }
}

charger();