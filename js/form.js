const MESSAGES = {
  nom: "Veuillez saisir votre nom.",
  email: "Veuillez saisir votre e-mail.",
  emailFormat: "Veuillez saisir une adresse e-mail valide.",
  sujet: "Veuillez choisir un sujet.",
  message: "Veuillez saisir votre message.",
};

function messageErreur(champ) {
  if (champ.validity.valueMissing) {
    return MESSAGES[champ.name];
  }
  if (champ.validity.typeMismatch) {
    return MESSAGES.emailFormat;
  }
  return "";
}

function relier(champ, id, ajouter) {
  const ids = (champ.getAttribute("aria-describedby") || "")
    .split(" ")
    .filter((valeur) => valeur && valeur !== id);
  if (ajouter) {
    ids.push(id);
  }
  if (ids.length > 0) {
    champ.setAttribute("aria-describedby", ids.join(" "));
  } else {
    champ.removeAttribute("aria-describedby");
  }
}

function afficher(champ, texte) {
  const id = `${champ.id}-erreur`;
  let element = document.getElementById(id);

  if (texte) {
    if (!element) {
      element = document.createElement("p");
      element.className = "field__error";
      element.id = id;
      champ.closest(".field").append(element);
    }
    element.textContent = texte;
    champ.setAttribute("aria-invalid", "true");
    relier(champ, id, true);
  } else {
    if (element) {
      element.remove();
    }
    champ.removeAttribute("aria-invalid");
    relier(champ, id, false);
  }
}

export function initForm() {
  const formulaire = document.getElementById("form-contact");
  const statut = document.getElementById("form-statut");
  if (!formulaire || !statut) {
    return;
  }

  formulaire.noValidate = true;
  const champs = formulaire.querySelectorAll("input, select, textarea");

  champs.forEach((champ) => {
    champ.addEventListener("input", () => {
      if (champ.getAttribute("aria-invalid") === "true") {
        afficher(champ, messageErreur(champ));
      }
    });
  });

  formulaire.addEventListener("submit", (evenement) => {
    evenement.preventDefault();
    statut.textContent = "";

    let premierInvalide = null;
    champs.forEach((champ) => {
      const texte = messageErreur(champ);
      afficher(champ, texte);
      if (texte && !premierInvalide) {
        premierInvalide = champ;
      }
    });

    if (premierInvalide) {
      premierInvalide.focus();
      statut.textContent = "Le formulaire contient des erreurs. Veuillez les corriger.";
      return;
    }

    formulaire.reset();
    statut.textContent = "Merci, votre message a été envoyé.";
  });
}