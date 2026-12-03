# NESMA – Escapades en Tunisie

Site web touristique pour découvrir des lieux en Tunisie : mer, nature, culture et détente.
Projet pédagogique réalisé à l'École Supérieure de Commerce de Sfax (année universitaire 2026-2027), sous l'encadrement de Mme Nouha Chaabane.

## Équipe

- Eya Bouazizi
- Nouha Ben Abdallah
- Narjes Msalmi

## Technologies

HTML5, CSS3 et JavaScript (modules ES) natifs. Aucun framework, aucune bibliothèque, aucun backend : les données sont dans un fichier JSON.

## Pages

| Page | Fichier | Contenu |
|---|---|---|
| Accueil | `index.html` | Hero, destinations populaires |
| Destinations | `destinations.html` | Grille de cartes avec filtre par catégorie |
| Détail | `detail.html?id=...` | Fiche d'une destination chargée depuis le JSON |
| À propos | `about.html` | Présentation du projet et de l'équipe |
| Contact | `contact.html` | Formulaire avec validation accessible |

## Structure du projet

```
nesma/
├── index.html, destinations.html, detail.html, about.html, contact.html
├── css/
│   ├── main.css          (ordre des @layer et imports)
│   ├── tokens.css        (design tokens sur deux niveaux, mode sombre)
│   ├── reset.css, base.css, layout.css
│   └── components/       (button, badge, card, navbar, footer, field, hero)
├── js/
│   ├── main.js           (point d'entrée)
│   ├── theme.js, menu.js, filter.js, form.js, detail.js
├── data/destinations.json
└── assets/               (images optimisées et crédits)
```

## Design system

- **Tokens** sur deux niveaux : valeurs brutes puis rôles (`--color-primary`, etc.), avec une redéfinition pour le mode sombre.
- **Couches CSS** : `@layer reset, tokens, base, layout, components, utilities`.
- **BEM** pour le nommage et **nesting CSS** pour l'imbrication.
- **Composants réutilisables** : bouton, badge, carte, barre de navigation, pied de page, champ de formulaire, hero.
- **Responsive mobile-first** : Flexbox, Grid, unités fluides (`clamp`), container query sur la carte.
- **Médias** : `picture`, `srcset`, WebP avec repli JPG, `loading="lazy"`.

## Accessibilité (WCAG 2.2 AA)

Navigation complète au clavier, lien d'évitement, focus visible, balises sémantiques, `aria-live` (compteur du filtre, statut du formulaire), `aria-expanded` (menu), `aria-pressed` (thème et filtres), `aria-invalid` (formulaire), respect de `prefers-reduced-motion` et `prefers-color-scheme`.

## Lancer le site en local

Le site utilise des modules JavaScript et `fetch` : il doit être servi par un serveur (l'ouverture directe du fichier ne suffit pas).

```
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000/index.html`. On peut aussi utiliser l'extension Live Server de VS Code.

## Travail collaboratif

Branches `main` (stable), `dev` (intégration) et `feature/...` (une par tâche), avec Pull Requests relues par un autre membre.

## Crédits photos

Photos libres de droits issues d'Unsplash : Ayoub Chebbi, Ferdaous Fellah et Amal Bourkhis.

## Usage de l'IA

Documenté dans le rapport d'intégration de l'IA.

**Site en ligne :** https://bouazizieya30.github.io/nesma/